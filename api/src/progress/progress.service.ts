import { Inject, Injectable, Optional } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { ProgressSyncItemDto } from './dto/sync-progress.dto'

@Injectable()
export class ProgressService {
  private records: any[] = []

  constructor(@Optional() @Inject(PrismaService) private readonly prisma?: PrismaService) {}

  findMine(userId?: number) {
    if (this.prisma && userId) {
      return this.prisma.lessonProgress.findMany({
        where: { userId },
        include: { lesson: true },
        orderBy: { updatedAt: 'desc' },
      })
    }
    return this.records
  }

  async sync(userIdOrItems: number | ProgressSyncItemDto[], maybeItems?: ProgressSyncItemDto[]) {
    if (!this.prisma) {
      const items = Array.isArray(userIdOrItems) ? userIdOrItems : (maybeItems || [])
      for (const item of items) {
        const index = this.records.findIndex((entry) => entry.lessonId === item.lessonId)
        const score = Math.max(0, Math.min(100, item.score || 0))
        const highest = index === -1 ? 0 : (this.records[index].bestScore || 0)
        const record = {
          lessonId: item.lessonId,
          score: Math.max(score, highest),
          completed: item.completed || index >= 0 && this.records[index].completed || score > 0,
          mastered: score >= 70 || (index >= 0 && this.records[index].mastered),
          bestScore: Math.max(score, highest),
          attemptsCount: (index === -1 ? 0 : this.records[index].attemptsCount || 0) + 1,
        }
        if (index === -1) this.records.push(record)
        else this.records[index] = record
      }
      return { synced: true, count: this.records.length }
    }

    const userId = userIdOrItems as number
    const items = maybeItems || []
    let count = 0
    for (const item of items) {
      const existing = await this.prisma.lessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: item.lessonId } },
      })
      const score = Math.max(0, Math.min(100, item.score || 0))
      const mastered = score >= 70 || existing?.mastered === true
      const bestScore = Math.max(existing?.bestScore || 0, score)
      await this.prisma.lessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId: item.lessonId } },
        create: {
          userId,
          lessonId: item.lessonId,
          completed: item.completed || score > 0,
          mastered,
          bestScore,
          attemptsCount: 1,
        },
        update: {
          completed: item.completed || existing?.completed || score > 0,
          mastered,
          bestScore,
          attemptsCount: (existing?.attemptsCount || 0) + 1,
        },
      })
      if (item.score !== undefined) {
        await this.prisma.quizAttempt.create({
          data: { userId, lessonId: item.lessonId, score, passed: score >= 70 },
        })
      }
      count++
    }
    return { synced: true, count }
  }

  /* Legacy in-memory support for focused unit tests. */
  syncLegacy(items: ProgressSyncItemDto[]) {
    for (const item of items) {
      const index = this.records.findIndex((entry) => entry.lessonId === item.lessonId)
      if (index === -1) this.records.push(item)
      else if ((item.bestScore || item.score || 0) > (this.records[index].bestScore || this.records[index].score || 0)) {
        this.records[index] = item
      }
    }
    return { synced: true, count: this.records.length }
  }
}
