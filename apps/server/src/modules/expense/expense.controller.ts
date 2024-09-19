import { Body, Controller, Delete, Get, Patch, Post, Query, Request } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { IRequestById, IRequestFormVehicleExpense, IRequestUpdateVehicleExpense } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('expense')
export class ExpenseController {
  constructor(private expenseService: ExpenseService) {}

  @Post('create')
  create(@Request() req, @Body() payload: IRequestFormVehicleExpense) {
    return this.expenseService.create(payload, req.user.sub);
  }

  @Patch('update')
  update(@Request() req, @Body() payload: IRequestUpdateVehicleExpense) {
    return this.expenseService.update(payload, req.user.sub);
  }

  @Get('view')
  view(@Request() req, @Query() payload: IRequestById) {
    return this.expenseService.findById(payload, req.user.sub);
  }

  @Delete('delete')
  delete(@Request() req, @Query() payload: IRequestById) {
    return this.expenseService.delete(payload, req.user.sub);
  }

  @Get('lastOdometer')
  lastOdometer(@Request() req) {
    return this.expenseService.lastOdometer(req.user.sub);
  }
}
