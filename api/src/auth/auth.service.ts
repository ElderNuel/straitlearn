import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { LanguageCode, Role } from '@prisma/client'
import * as bcrypt from 'bcryptjs'
import { PrismaService } from '../prisma/prisma.service'
import { LoginDto } from './dto/login.dto'
import { RegisterDto } from './dto/register.dto'

@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService, private readonly prisma: PrismaService) {}

  async login(body: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: body.email.toLowerCase() } })
    if (!user || !(await bcrypt.compare(body.password, user.passwordHash))) {
      throw new UnauthorizedException('Email or password is not correct')
    }
    return this.makeLoginResult(user)
  }

  async register(body: RegisterDto) {
    const email = body.email.toLowerCase()
    if (await this.prisma.user.findUnique({ where: { email } })) {
      throw new ConflictException('An account already uses this email')
    }
    const role = body.role === Role.EDUCATOR ? Role.EDUCATOR : Role.STUDENT
    const user = await this.prisma.user.create({
      data: {
        name: body.name.trim(),
        email,
        passwordHash: await bcrypt.hash(body.password, 12),
        role,
        preferredLanguage: (body.preferredLanguage as LanguageCode) || LanguageCode.EN,
      },
    })
    return this.makeLoginResult(user)
  }

  private makeLoginResult(user: { id: number; name: string; email: string; role: Role; preferredLanguage: LanguageCode }) {
    const access_token = this.jwt.sign({ sub: user.id, role: user.role })
    const profile = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
    }
    return { access_token, user: profile }
  }
}
