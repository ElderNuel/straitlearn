import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { ProgressService } from './progress.service'
import { SyncProgressDto } from './dto/sync-progress.dto'
import { Request } from '@nestjs/common'

@Controller('progress')
export class ProgressController {
  constructor(private readonly progress: ProgressService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  findMine(@Request() request: any) {
    return this.progress.findMine(request.user.id)
  }

  @Post('sync')
  @UseGuards(JwtAuthGuard)
  sync(@Request() request: any, @Body() body: SyncProgressDto) {
    return this.progress.sync(request.user.id, body.items)
  }
}
