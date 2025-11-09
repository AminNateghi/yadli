-- CreateEnum
CREATE TYPE "VehicleType" AS ENUM ('Car', 'Motorcycle', 'Pickup', 'Bus', 'Agricultural', 'Cargo', 'Mining');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ExpenseType" ADD VALUE 'Buy';
ALTER TYPE "ExpenseType" ADD VALUE 'Sell';

-- AlterEnum
ALTER TYPE "ServiceType" ADD VALUE 'Body';

-- AlterTable
ALTER TABLE "vehicle" ADD COLUMN     "vehicleType" "VehicleType";
