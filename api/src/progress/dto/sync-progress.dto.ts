import { Type } from 'class-transformer'
import { IsArray, IsBoolean, IsInt, IsOptional, ValidateNested } from 'class-validator'

export class ProgressSyncItemDto {
  @IsInt()
  lessonId: number

  @IsOptional()
  @IsInt()
  score?: number

  @IsOptional()
  @IsBoolean()
  completed?: boolean

  @IsOptional()
  @IsBoolean()
  mastered?: boolean

  @IsOptional()
  @IsInt()
  bestScore?: number
}

export class SyncProgressDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProgressSyncItemDto)
  items: ProgressSyncItemDto[]
}
