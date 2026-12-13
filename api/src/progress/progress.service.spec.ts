import { ProgressService } from './progress.service'
import { PrismaService } from '../prisma/prisma.service'

describe('ProgressService', () => {
  it('preserves the highest score and merges duplicate offline items', async () => {
    const records = new Map<number, any>()
    const mockPrisma = {
      lessonProgress: {
        findUnique: jest.fn(({ where }) => Promise.resolve(records.get(where.userId_lessonId.lessonId) || null)),
        upsert: jest.fn(({ where, create, update }) => {
          const lessonId = where.userId_lessonId.lessonId
          const existing = records.get(lessonId)
          const record = existing
            ? { ...existing, ...update, attemptsCount: update.attemptsCount }
            : { ...create, id: lessonId }
          records.set(lessonId, record)
          return Promise.resolve(record)
        }),
        findMany: jest.fn(() => Promise.resolve(Array.from(records.values()))),
      },
      quizAttempt: { create: jest.fn(({ data }) => Promise.resolve({ id: 1, ...data })) },
    } as unknown as PrismaService

    const service = new ProgressService(mockPrisma)

    await service.sync(7, [
      { lessonId: 1, score: 50, completed: true },
      { lessonId: 1, score: 80, completed: true },
      { lessonId: 1, score: 40, completed: true },
    ])

    expect(records.size).toBe(1)
    expect(records.get(1).bestScore).toBe(80)
    expect(records.get(1).mastered).toBe(true)
    expect(records.get(1).attemptsCount).toBe(3)
    expect(mockPrisma.quizAttempt.create).toHaveBeenCalledTimes(3)
  })

  it('clamps a score to the 0-100 range and clamps attempts against a higher existing score', async () => {
    const mockPrisma = {
      lessonProgress: {
        findUnique: jest.fn(() => Promise.resolve({
          lessonId: 2,
          bestScore: 90,
          mastered: true,
          completed: true,
          attemptsCount: 4,
        })),
        upsert: jest.fn(({ create, update }) => Promise.resolve(update || create)),
      },
      quizAttempt: { create: jest.fn(() => Promise.resolve({})) },
    } as unknown as PrismaService

    const service = new ProgressService(mockPrisma)
    await service.sync(8, [{ lessonId: 2, score: 150 }])

    expect(mockPrisma.lessonProgress.upsert).toHaveBeenCalledWith(expect.objectContaining({
      update: expect.objectContaining({ bestScore: 100, mastered: true }),
    }))
  })

  it('supports in-memory offline deduplication for focused tests', async () => {
    const service = new ProgressService()
    await service.sync([{ lessonId: 3, score: 40 }])
    await service.sync([{ lessonId: 3, score: 80 }])
    await service.sync([{ lessonId: 3, score: 60 }])

    expect(service.findMine()).toHaveLength(1)
    expect(service.findMine()[0]).toEqual(expect.objectContaining({
      lessonId: 3,
      bestScore: 80,
      score: 80,
      mastered: true,
    }))
  })
})
