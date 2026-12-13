import { IsOptional, IsString } from 'class-validator'

export class CreateCourseDto {
  @IsString()
  title: string

  @IsString()
  subject: string

  @IsString()
  gradeLevel: string

  @IsString()
  description: string

  @IsOptional()
  translations?: Record<string, unknown>
}
