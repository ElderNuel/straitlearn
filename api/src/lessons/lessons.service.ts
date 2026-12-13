import { Injectable, NotFoundException } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateLessonDto } from './dto/create-lesson.dto'

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: number) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: {
        questions: {
          select: { id: true, prompt: true, options: true, remedialHint: true, translations: true },
        },
      },
    })
    if (!lesson) throw new NotFoundException('We could not find that lesson')
    return {
      ...lesson,
      questions: lesson.questions.map(({ prompt, options, remedialHint, translations, id }) => ({
        id, prompt, options, remedialHint, translations,
      })),
    }
  }

  create(body: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: {
        courseId: body.courseId,
        orderIndex: body.orderIndex,
        title: body.title,
        storyScenario: body.storyScenario,
        explanationBody: body.explanationBody,
        everydayExample: body.everydayExample,
        estimatedMinutes: body.estimatedMinutes || 5,
        translations: body.translations as Prisma.InputJsonValue | undefined,
        questions: body.questions?.length ? {
          create: body.questions.map((question) => ({
            prompt: question.prompt,
            options: question.options,
            correctOptionIndex: question.correctOptionIndex,
            remedialHint: question.remedialHint,
            translations: question.translations as Prisma.InputJsonValue | undefined,
          })),
        } : undefined,
      },
      include: { questions: true },
    })
  }
}
