import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common'
import { LessonsService } from './lessons.service'
import { CreateLessonDto } from './dto/create-lesson.dto'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { Roles } from '../auth/roles.decorator'
import { RolesGuard } from '../auth/roles.guard'

@Controller()
export class LessonsController {
  constructor(private readonly lessons: LessonsService) {}

  @Get('lessons/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lessons.findOne(id)
  }

  @Post('lessons')
  @Roles('EDUCATOR', 'ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() body: CreateLessonDto) {
    return this.lessons.create(body)
  }
}
