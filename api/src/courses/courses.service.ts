import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../prisma/prisma.service'
import { CreateCourseDto } from './dto/create-course.dto'

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  create(body: CreateCourseDto) {
    return this.prisma.course.create({
      data: {
        title: body.title,
        subject: body.subject,
        gradeLevel: body.gradeLevel,
        description: body.description,
        translations: body.translations as Prisma.InputJsonValue | undefined,
      },
    })
  }

  findAll(filters: { subject?: string; gradeLevel?: string; search?: string }) {
    const search = filters.search?.trim()
    return this.prisma.course.findMany({
      where: {
        ...(filters.subject ? { subject: filters.subject } : {}),
        ...(filters.gradeLevel ? { gradeLevel: filters.gradeLevel } : {}),
        ...(search ? { OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ] } : {}),
      },
      include: { lessons: { orderBy: { orderIndex: 'asc' }, select: { id: true, title: true, orderIndex: true, estimatedMinutes: true } } },
      orderBy: { id: 'asc' },
    })
  }

  findLessons(courseId: number) {
    return this.prisma.lesson.findMany({
      where: { courseId },
      orderBy: { orderIndex: 'asc' },
      include: {
        questions: { select: { id: true, prompt: true, options: true, translations: true } },
      },
    })
  }
}
