import { Controller, Get, Post, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { Roles } from '../auth/roles.decorator'
import { RolesGuard } from '../auth/roles.guard'
import { StorageService } from './storage.service'

@Controller('storage')
export class StorageController {
  constructor(private readonly storage: StorageService) {}

  @Get('status')
  status() {
    return this.storage.status()
  }

  @Post('verification')
  @Roles('EDUCATOR', 'ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  verification() {
    return this.storage.putVerificationObject()
  }
}
