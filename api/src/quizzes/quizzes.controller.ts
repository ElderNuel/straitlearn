import { Body, Controller, Param, ParseIntPipe, Post, Request, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { QuizzesService } from './quizzes.service'
import { SubmitQuizDto } from './dto/submit-quiz.dto'

@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzes: QuizzesService) {}

  @Post('lessons/:lessonId/submit')
  @UseGuards(JwtAuthGuard)
  submit(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Request() request: any,
    @Body() body: SubmitQuizDto,
  ) {
    return this.quizzes.submit(lessonId, body.answers || {}, request.user.id, request.user.preferredLanguage)
  }
}
