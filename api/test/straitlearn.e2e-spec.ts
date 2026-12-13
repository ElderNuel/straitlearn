import { Test } from '@nestjs/testing'
import { INestApplication, ValidationPipe } from '@nestjs/common'
import * as request from 'supertest'
import { AppModule } from '../src/app.module'
import { PrismaService } from '../src/prisma/prisma.service'
import * as bcrypt from 'bcryptjs'

describe('StraitLearn HTTP flow', () => {
  let app: INestApplication
  let mockPrisma: any

  beforeAll(async () => {
    const studentHash = await bcrypt.hash('demo', 12)
    const educatorHash = await bcrypt.hash('teacher', 12)
    const users: Record<string, any> = {
      'student@straitlearn.local': { id: 1, name: 'Student', email: 'student@straitlearn.local', passwordHash: studentHash, role: 'STUDENT', preferredLanguage: 'EN' },
      'educator@straitlearn.local': { id: 2, name: 'Educator', email: 'educator@straitlearn.local', passwordHash: educatorHash, role: 'EDUCATOR', preferredLanguage: 'IG' },
    }
    mockPrisma = {
      user: {
        findUnique: jest.fn(({ where }: any) => {
          if (where.email) return Promise.resolve(users[where.email] || null)
          if (where.id) return Promise.resolve(Object.values(users).find((user: any) => user.id === where.id) || null)
          return Promise.resolve(null)
        }),
      },
      course: {
        create: jest.fn(({ data }: any) => Promise.resolve({ id: 10, ...data })),
      },
      lesson: {
        findUnique: jest.fn(() => Promise.resolve({
          id: 1,
          questions: [{ id: 1, prompt: 'Count fairly', options: ['2', '4'], correctOptionIndex: 1, remedialHint: 'Make equal piles.', translations: { IG: { remedialHint: 'Mee nha nha.' }, ig: { remedialHint: 'Mee nha nha.' } } }],
        })),
      },
      lessonProgress: {
        findUnique: jest.fn(() => Promise.resolve(null)),
        upsert: jest.fn(() => Promise.resolve({})),
        findMany: jest.fn(() => Promise.resolve([])),
      },
      quizAttempt: { create: jest.fn(() => Promise.resolve({})) },
      $transaction: jest.fn((operations: any[]) => Promise.all(operations)),
    }
    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .compile()
    app = module.createNestApplication()
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }))
    await app.init()
  })

  afterAll(async () => {
    if (app) await app.close()
  })

  it('rejects an unauthenticated progress request', async () => {
    await request(app.getHttpServer()).get('/progress/me').expect(401)
  })

  it('rejects a student course creation request', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'student@straitlearn.local', password: 'demo' })
    await request(app.getHttpServer())
      .post('/courses')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ title: 'A Story', subject: 'Literacy', gradeLevel: 'Primary 1-3', description: 'A simple story.' })
      .expect(403)
  })

  it('allows an educator course creation request', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'educator@straitlearn.local', password: 'teacher' })
    expect(login.body.user.preferredLanguage).toBe('IG')
    await request(app.getHttpServer())
      .post('/courses')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ title: 'A Story', subject: 'Literacy', gradeLevel: 'Primary 1-3', description: 'A simple story.' })
      .expect(201)
  })

  it('rejects malformed quiz and progress payloads with 400', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'student@straitlearn.local', password: 'demo' })
    await request(app.getHttpServer())
      .post('/quizzes/lessons/1/submit')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ answers: [] })
      .expect(400)

    await request(app.getHttpServer())
      .post('/progress/sync')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ items: [{ lessonId: '1', score: 80 }] })
      .expect(400)
  })

  it('allows quiz submission and returns helpful hints below 70 percent', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'student@straitlearn.local', password: 'demo' })
    const response = await request(app.getHttpServer())
      .post('/quizzes/lessons/1/submit')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ answers: { '1': 0 } })
      .expect(201)
    expect(response.body.passed).toBe(false)
    expect(response.body.unlockedRemedial).toBe(true)
    expect(response.body.remedialHints).toContain('Make equal piles.')
  })

  it('allows a passing quiz at 100 percent', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'student@straitlearn.local', password: 'demo' })
    const response = await request(app.getHttpServer())
      .post('/quizzes/lessons/1/submit')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ answers: { '1': 1 } })
      .expect(201)
    expect(response.body).toEqual(expect.objectContaining({
      score: 100,
      passed: true,
      mastered: true,
      unlockedRemedial: false,
      remedialHints: [],
    }))
  })

  it('syncs offline progress and accepts duplicate lesson batches', async () => {
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'student@straitlearn.local', password: 'demo' })
    const response = await request(app.getHttpServer())
      .post('/progress/sync')
      .set('Authorization', `Bearer ${login.body.access_token}`)
      .send({ items: [
        { lessonId: 1, score: 50, completed: true },
        { lessonId: 1, score: 80, completed: true },
      ] })
      .expect(201)
    expect(response.body).toEqual({ synced: true, count: 2 })
    expect(mockPrisma.lessonProgress.upsert).toHaveBeenCalled()
  })
})
