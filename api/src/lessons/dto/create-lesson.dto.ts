import { Type } from 'class-transformer'
import { IsArray, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator'

export class CreateQuizQuestionDto {
  @IsString()
  prompt: string

  @IsArray()
  @IsString({ each: true })
  options: string[]

  @IsInt()
  correctOptionIndex: number

  @IsString()
  remedialHint: string

  @IsOptional()
  translations?: Record<string, unknown>
}

export class CreateLessonDto {
  @IsInt()
  courseId: number

  @IsInt()
  orderIndex: number

  @IsString()
  title: string

  @IsString()
  storyScenario: string

  @IsString()
  explanationBody: string

  @IsString()
  everydayExample: string

  @IsOptional()
  translations?: Record<string, unknown>

  @IsOptional()
  @IsInt()
  estimatedMinutes?: number

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuizQuestionDto)
  questions?: CreateQuizQuestionDto[]
}
