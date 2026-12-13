import { Module } from '@nestjs/common'
import { AuthModule } from './auth/auth.module'
import { CoursesModule } from './courses/courses.module'
import { LessonsModule } from './lessons/lessons.module'
import { ProgressModule } from './progress/progress.module'
import { QuizzesModule } from './quizzes/quizzes.module'
import { PrismaModule } from './prisma/prisma.module'
import { ConfigModule } from '@nestjs/config'
import { StorageModule } from './storage/storage.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    CoursesModule,
    LessonsModule,
    ProgressModule,
    QuizzesModule,
    StorageModule,
  ],
})
export class AppModule {}
