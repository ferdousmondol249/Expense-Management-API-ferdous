import { Controller, Get, Query } from '@nestjs/common';
import { ReportsService } from '../service/report.service';
import { ReportQueryDto } from '../dto/report.dto';
import { ResponsePayload } from 'src/common/dto/response-payload.dto';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

   @Get('summary')
  async getSummary(@Query() query: ReportQueryDto): Promise<ResponsePayload<any>> {
    const { month, year, page = 1, pageSize = 10 } = query;

    const result = await this.reportsService.getMonthlySummary(month, year, page, pageSize);

    return {
      status: 'success',
      message: 'Monthly summary fetched successfully',
      data: result.data,
      meta: result.meta,
    };
  }
}
