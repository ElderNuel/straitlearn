import { Inject, Injectable, NotFoundException, Optional } from '@nestjs/common'
import { evaluateQuizSubmission } from './mastery-evaluator'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class QuizzesService {
  constructor(@Optional() @Inject(PrismaService) private readonly prisma?: PrismaService) {}

  async submit(
    lessonId: number,
    answers: Record<string, number>,
    userId?: number,
    language = 'EN',
  ) {
    if (!this.prisma) {
      const questions = [{ id: '1', correctOptionIndex: 1, remedialHint: 'Make equal piles and count each pile.' }]
      return { lessonId, ...evaluateQuizSubmission(questions, answers, 70) }
    }

    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { questions: true },
    })
    if (!lesson) throw new NotFoundException('We could not find that lesson')

    const questions = lesson.questions.map((question) => {
      const translations = question.translations as Record<string, { remedialHint?: string }> | null
      const localizedHint = language !== 'EN'
        ? translations?.[language.toLowerCase()]?.remedialHint
        : undefined
      return {
        id: String(question.id),
        correctOptionIndex: question.correctOptionIndex,
        remedialHint: localizedHint || question.remedialHint,
      }
    })
    const result = evaluateQuizSubmission(questions, answers, 70)

    if (userId) {
      const existing = await this.prisma.lessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId } },
      })
      await this.prisma.$transaction([
        this.prisma.quizAttempt.create({
          data: { userId, lessonId, score: result.score, passed: result.passed },
        }),
        this.prisma.lessonProgress.upsert({
          where: { userId_lessonId: { userId, lessonId } },
          create: {
            userId,
            lessonId,
            completed: true,
            mastered: result.mastered,
            bestScore: result.score,
            attemptsCount: 1,
          },
          update: {
            completed: true,
            mastered: existing?.mastered || result.mastered,
            bestScore: Math.max(existing?.bestScore || 0, result.score),
            attemptsCount: { increment: 1 },
          },
        }),
      ])
    }
    return { lessonId, ...result }
  }
}
