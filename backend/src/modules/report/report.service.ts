import { PrismaService } from '../_orm/prisma.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ExpenseType, HistoryType } from '@prisma/client';
import type { ReportSummaryDto } from '@shared/dist';
// import { ExpenseType, HistoryType } from '../_orm/generated';

@Injectable()
export class ReportService {
  constructor(private prisma: PrismaService) {}

  async Summary(vehicleId: string): Promise<ReportSummaryDto> {
    const now = new Date();
    const baseWhere = { vehicleId: vehicleId };
    const baseWhereExpense = {
      vehicleId: vehicleId,
      historyType: HistoryType.Expense,
    };

    // 1. Fetch Boundary Data (Odometer & Date)
    const boundaryData = await this.prisma.historyVehicle.aggregate({
      where: baseWhere,
      _min: { odometer: true, dateTime: true },
      _max: { odometer: true, dateTime: true },
      _count: { id: true },
    });

    const totalRecords = boundaryData._count.id;
    if (totalRecords === 0) {
      throw new NotFoundException(`No records found for vehicle ${vehicleId}`);
    }

    const minOdometer = boundaryData._min.odometer || 0;
    const maxOdometer = boundaryData._max.odometer || minOdometer;
    const totalDistanceKm = maxOdometer - minOdometer;

    const fromDate = boundaryData._min.dateTime || now;
    const toDate = boundaryData._max.dateTime || now;

    const totalDays = getDaysDifference(fromDate, toDate);
    const totalMonths = getMonthsDifference(fromDate, toDate);

    // 2. Aggregate Costs (Total, Fuel, Expense)
    const [buyStats, sellStats, expenseStats, allExpenses, fuelCostAgg, expenseCostAgg, fuelAgg, serviceStats] =
      await Promise.all([
        // 1. Buy Totals
        this.prisma.historyVehicle.findFirst({
          where: { ...baseWhereExpense, expense: { type: ExpenseType.Buy } },
          select: { price: true, dateTime: true },
        }),
        // 2. Sell Totals
        this.prisma.historyVehicle.findFirst({
          where: { ...baseWhereExpense, expense: { type: ExpenseType.Sell } },
          select: { price: true, dateTime: true },
        }),
        // 3. Total Cost Excluding Buy/Sell
        this.prisma.historyVehicle.aggregate({
          where: {
            ...baseWhereExpense,
            expense: { type: { notIn: [ExpenseType.Buy, ExpenseType.Sell] } },
          },
          _sum: { price: true },
        }),
        // 4. Fetch for grouping by type
        this.prisma.historyVehicle.findMany({
          where: baseWhereExpense,
          select: {
            price: true,
            expense: { select: { type: true } },
          },
        }),
        // 5. Fuel Costs (only HistoryType.Fuel)
        this.prisma.historyVehicle.aggregate({
          where: { ...baseWhere, historyType: 'Fuel' },
          _sum: { price: true },
          _count: { id: true },
        }),
        // 6. Expense Costs (only HistoryType.Expense)
        this.prisma.historyVehicle.aggregate({
          where: { ...baseWhere, historyType: 'Expense' },
          _sum: { price: true },
          _count: { id: true },
        }),
        // 7. Fuel Volume Aggregation
        this.prisma.historyFuel.aggregate({
          where: { history: baseWhere },
          _sum: { liters: true },
          _count: { id: true },
        }),
        // 8. Total Service Costs
        this.prisma.historyVehicle.aggregate({
          where: { ...baseWhere, historyType: 'Service' },
          _sum: { price: true },
          _count: { id: true },
        }),
      ]);

    const totalCost = (serviceStats._sum.price || 0) + (expenseStats._sum.price || 0);
    const fuelCost = fuelCostAgg._sum.price || 0;
    const expenseCost = expenseCostAgg._sum.price || 0;
    const serviceCost = serviceStats._sum.price || 0;
    const totalVolume = fuelAgg._sum.liters || 0;
    const fillUps = fuelAgg._count.id;
    const expenseCount = expenseCostAgg._count.id;

    // --- Derived Calculations ---
    const totalCostByDay = totalCost / totalDays;
    const totalCostByKm = totalDistanceKm > 0 ? totalCost / totalDistanceKm : 0;
    const dailyAverageKm = totalDistanceKm / totalDays;

    const refuelingByDay = fuelCost / totalDays;
    const refuelingByKm = totalDistanceKm > 0 ? fuelCost / totalDistanceKm : 0;
    const expenseByDay = expenseCost / totalDays;
    const expenseByKm = totalDistanceKm > 0 ? expenseCost / totalDistanceKm : 0;

    const serviceByDay = serviceCost / totalDays;
    const serviceByKm = totalDistanceKm > 0 ? serviceCost / totalDistanceKm : 0;

    const generalAverageLitersPer100Km = totalDistanceKm > 0 ? (totalVolume / totalDistanceKm) * 100 : 0;
    const distanceBetweenFillUps = fillUps > 0 ? totalDistanceKm / fillUps : 0;
    const fillUpsPerMonth = totalMonths > 0 ? fillUps / totalMonths : 0;

    // 3. Last Records
    const [lastFuelRecord, lastExpenseRecord] = await Promise.all([
      this.prisma.historyFuel.findFirst({
        where: { history: baseWhere },
        orderBy: { history: { dateTime: 'desc' } },
        include: { history: true },
      }),
      this.prisma.historyExpense.findFirst({
        where: { history: baseWhere },
        orderBy: { history: { dateTime: 'desc' } },
        include: { history: true },
      }),
    ]);

    // 4. Month-over-Month Comparison
    const currentMonthBounds = getMonthBounds(now, 0); // Current month (0 offset)
    const previousMonthBounds = getMonthBounds(now, -1); // Previous month (-1 offset)

    const [currentMonthData, previousMonthData] = await Promise.all([
      this.calculateMonthlyCosts(vehicleId, currentMonthBounds),
      this.calculateMonthlyCosts(vehicleId, previousMonthBounds),
    ]);

    // Group expenses by Type in memory
    const breakdownMap = new Map<ExpenseType, { total: number; count: number }>();

    allExpenses.forEach(record => {
      const type = record.expense?.type || ExpenseType.Other;
      const current = breakdownMap.get(type) || { total: 0, count: 0 };
      breakdownMap.set(type, {
        total: current.total + record.price,
        count: current.count + 1,
      });
    });

    const breakdownByType = Array.from(breakdownMap.entries()).map(([type, data]) => ({
      type,
      total: data.total,
      count: data.count,
    }));

    // Final: Build DTO
    return {
      totalRecords: totalRecords,
      fromDate: fromDate.toISOString().split('T')[0],
      toDate: toDate.toISOString().split('T')[0],

      cost: {
        totalCost: totalCost,
        byDay: Number(totalCostByDay.toFixed(0)),
        byMonth: Number((totalCost / totalMonths).toFixed(0)),
        byKm: Number(totalCostByKm.toFixed(2)),
      },
      distance: {
        total: totalDistanceKm,
        dailyAverageKm: Number(dailyAverageKm.toFixed(1)),
        MonthlyAverageKm: Number((totalDistanceKm / totalMonths).toFixed(1)),
      },
      refueling: {
        totalCost: fuelCost,
        byDay: Number(refuelingByDay.toFixed(0)),
        byMonth: Number((fuelCost / totalMonths).toFixed(0)),
        byKm: Number(refuelingByKm.toFixed(2)),
        fillUps: fillUps,
        totalVolume: totalVolume,
        generalAverage: Number(generalAverageLitersPer100Km.toFixed(2)),
        distanceBetweenFillUps: Number(distanceBetweenFillUps.toFixed(0)),
        fillUpsPerMonth: Number(fillUpsPerMonth.toFixed(1)),
      },
      expense: {
        totalCost: expenseStats._sum.price || 0,
        byDay: Number(expenseByDay.toFixed(0)),
        byKm: Number(expenseByKm.toFixed(2)),
        buy: {
          totalAmount: buyStats?.price || 0,
          date: buyStats?.dateTime ? buyStats.dateTime.toISOString() : '',
        },
        sell: {
          totalAmount: sellStats?.price || 0,
          date: sellStats?.dateTime ? sellStats.dateTime.toISOString() : '',
        },
        withType: breakdownByType,
      },
      service: {
        totalCost: serviceStats._sum.price || 0,
        byDay: Number(serviceByDay.toFixed(0)),
        byKm: Number(serviceByKm.toFixed(2)),
      },
      lastFuel: {
        price: lastFuelRecord?.history?.price || 0,
        perPrice: lastFuelRecord?.liters
          ? Number((lastFuelRecord?.history?.price! / lastFuelRecord.liters).toFixed(0))
          : 0,
        dateTime: lastFuelRecord?.history?.dateTime.toISOString() || '',
      },
      lastExpense: {
        price: lastExpenseRecord?.history?.price || 0,
        type: lastExpenseRecord?.type || ExpenseType.Other,
        dateTime: lastExpenseRecord?.history?.dateTime.toISOString() || '',
        count: expenseCount,
      },
      thisMonth: currentMonthData,
      previousMonth: previousMonthData,
    };
  }

  // --- Private Helper for Monthly Data ---
  private async calculateMonthlyCosts(vehicleId: string, bounds: { start: Date; end: Date }) {
    const monthlyData = await this.prisma.historyVehicle.groupBy({
      by: ['historyType'],
      where: {
        vehicleId: vehicleId,
        dateTime: { gte: bounds.start, lte: bounds.end },
      },
      _sum: { price: true },
      _count: { id: true },
    });

    const fuelCost = monthlyData.find(d => d.historyType === HistoryType.Fuel)?._sum.price || 0;
    const expenseCost = monthlyData.find(d => d.historyType === HistoryType.Expense)?._sum.price || 0;
    const totalCount = monthlyData.reduce((sum, item) => sum + item._count.id, 0);

    return {
      fuelCost: fuelCost,
      expenseCost: expenseCost,
      count: totalCount,
    };
  }
}

/** Calculates days difference between two dates. */
function getDaysDifference(startDate: Date, endDate: Date): number {
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

/** Calculates months difference between two dates. */
function getMonthsDifference(startDate: Date, endDate: Date): number {
  const totalMonths =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth());
  return Math.max(1, totalMonths);
}

/** Helper to get start/end of current month (for current/previous month comparison) */
function getMonthBounds(date: Date, offset: number): { start: Date; end: Date } {
  const year = date.getFullYear();
  const month = date.getMonth() + offset;
  return {
    start: new Date(year, month, 1),
    end: new Date(year, month + 1, 0, 23, 59, 59, 999),
  };
}
// ----------------------------
