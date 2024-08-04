-- CreateEnum
CREATE TYPE "HistoryType" AS ENUM ('Fuel', 'Service', 'Expense');

-- CreateEnum
CREATE TYPE "ServiceType" AS ENUM ('Other', 'AirConditioning', 'Battery', 'BreakSystem', 'CarWash', 'Lubricants', 'Tires', 'Coolant', 'SuspensionSystem', 'Engine', 'Repair');

-- CreateEnum
CREATE TYPE "ExpenseType" AS ENUM ('Fine', 'Rental', 'Insurances', 'Parking', 'Tax', 'Tolls');

-- CreateTable
CREATE TABLE "history" (
    "id" TEXT NOT NULL,
    "historyType" "HistoryType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "vehicleId" TEXT,

    CONSTRAINT "history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_fuel" (
    "id" TEXT NOT NULL,
    "odometer" INTEGER NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL,
    "price" INTEGER NOT NULL,
    "liters" INTEGER NOT NULL,
    "totalCost" INTEGER NOT NULL,
    "fillTank" BOOLEAN NOT NULL,
    "place" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "historyId" TEXT,

    CONSTRAINT "history_fuel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_service" (
    "id" TEXT NOT NULL,
    "odometer" INTEGER NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL,
    "price" INTEGER NOT NULL,
    "type" "ServiceType" NOT NULL,
    "place" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "historyId" TEXT,

    CONSTRAINT "history_service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_expense" (
    "id" TEXT NOT NULL,
    "odometer" INTEGER NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL,
    "price" INTEGER NOT NULL,
    "type" "ExpenseType" NOT NULL,
    "place" TEXT NOT NULL,
    "notes" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "historyId" TEXT,

    CONSTRAINT "history_expense_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "history" ADD CONSTRAINT "history_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_fuel" ADD CONSTRAINT "history_fuel_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_service" ADD CONSTRAINT "history_service_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_expense" ADD CONSTRAINT "history_expense_historyId_fkey" FOREIGN KEY ("historyId") REFERENCES "history"("id") ON DELETE SET NULL ON UPDATE CASCADE;
