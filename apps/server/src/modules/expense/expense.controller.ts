import { Body, Controller, Delete, Get, Patch, Post, Query } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { IRequestById, IRequestFormVehicleExpense, IRequestUpdateVehicleExpense } from '@yadli/domain';
import { AuthGuard, AuthType } from '../auth/jwt/auth-guard.decorator';
import { CurrentUser } from '../auth/jwt/user.decorator';

@AuthGuard(AuthType.Bearer)
@Controller('expense')
export class ExpenseController {
  constructor(private expenseService: ExpenseService) {}

  @Post('create')
  create(@CurrentUser() user: { email: string }, @Body() payload: IRequestFormVehicleExpense) {
    return this.expenseService.create(payload, user.email);
  }

  @Patch('update')
  update(@CurrentUser() user: { email: string }, @Body() payload: IRequestUpdateVehicleExpense) {
    return this.expenseService.update(payload, user.email);
  }

  @Get('view')
  view(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.expenseService.findById(payload, user.email);
  }

  @Delete('delete')
  delete(@CurrentUser() user: { email: string }, @Query() payload: IRequestById) {
    return this.expenseService.delete(payload, user.email);
  }
}
