import { Body, Controller, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { Roles } from '../auth/roles.decorator'
import { RolesGuard } from '../auth/roles.guard'
import { CoursesService } from './courses.service'
import { CreateCourseDto } from './dto/create-course.dto'

@Controller('courses')
export class CoursesController {
  constructor(private readonly courses: CoursesService) {}
  @Get()
  findAll(@Query('subject') subject?: string, @Query('gradeLevel') gradeLevel?: string, @Query('search') search?: string) {
    return this.courses.findAll({ subject, gradeLevel, search })
  }

  @Get(':id/lessons')
  findLessons(@Param('id', ParseIntPipe) id: number) {
    return this.courses.findLessons(id)
  }

  @Post()
  @Roles('EDUCATOR', 'ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() body: CreateCourseDto) {
    return this.courses.create(body)
  }
}
