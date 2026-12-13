import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator'
import { Role } from '@prisma/client'

export class RegisterDto {
  @IsString()
  name: string

  @IsEmail()
  email: string

  @IsString()
  @MinLength(8)
  password: string

  @IsOptional()
  @IsEnum(Role)
  role?: Role

  @IsOptional()
  @IsEnum(['EN', 'IG', 'HA', 'YO', 'SW'])
  preferredLanguage?: 'EN' | 'IG' | 'HA' | 'YO' | 'SW'
}
