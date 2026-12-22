import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';

import { ServiceNasabahService } from '../service-nasabah.service';
import { InternalTokenGuard } from './internal-token.guard';
import { CreditPointsDto } from './dto/credit-points.dto';
import { DebitPointsDto } from './dto/debit-points.dto';

@Controller('internal/nasabah')
@UseGuards(InternalTokenGuard)
export class InternalNasabahController {
  constructor(
    private readonly nasabahService: ServiceNasabahService,
  ) {}

  @Get('user/:userId')
  async getNasabahByUserId(
    @Param('userId', new ParseUUIDPipe()) userId: string,
  ) {
    const result = await this.nasabahService.getMyProfile(userId);

    return {
      id: result.data.id,
      status: 'OK',
    };
  }

  @Get(':id/verify')
  async verifyNasabah(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    await this.nasabahService.getNasabahById(id);

    return {
      message: 'Nasabah aktif',
      status: 'OK',
    };
  }

  @Post(':id/credit-points')
  async creditPoints(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: CreditPointsDto,
  ) {
    return this.nasabahService.creditPoints(id, dto);
  }

  @Post(':id/debit-points')
  async debitPoints(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: DebitPointsDto,
  ) {
    return this.nasabahService.debitPoints(id, dto);
  }
}
