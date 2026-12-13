import { Test } from '@nestjs/testing'
import { INestApplication, ValidationPipe } from '@nestjs/common'
import * as request from 'supertest'
import { AppModule } from '../src/app.module'
import { PrismaService } from '../src/prisma/prisma.service'
import * as bcrypt from 'bcryptjs'

describe('StraitLearn HTTP flow', () => {
  let app: INestApplication

  beforeAll(async () => {
    const studentHash = await bcrypt.hash('demo', 12)
    const mockPrisma = {
      user: {
        findUnique: jest.fn(({ where }: any) => {
          const email = where.email
          if (email === 'student@straitlearn.local') {
            return Promise.resolve({ id: 1, name: 'Student', email, passwordHash: studentHash, role: 'STUDENT', preferredLanguage: 'EN' })
          }
          return Promise.resolve(null)
        }),
      },
      lesson: {
        findUnique: jest.fn(() => Promise.resolve({
          id: 1,
          questions: [{ id: 1, prompt: 'Count fairly', options: ['2', '4'], correctOptionIndex: 1, remedialHint: 'Make equal piles.', translations: null }],
        })),
      },
      lessonProgress: {
        findUnique: jest.fn(() => Promise.resolve(null)),
        upsert: jest.fn(() => Promise.resolve({})),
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
  })
})
