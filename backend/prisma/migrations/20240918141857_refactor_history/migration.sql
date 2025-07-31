/*
  Warnings:

  - You are about to drop the column `createdAt` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `odometer` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `place` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `history_expense` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `odometer` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `place` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `totalCost` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `history_fuel` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `odometer` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `place` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `history_service` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `history_service` table. All the data in the column will be lost.
  - Added the required column `odometer` to the `history` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `history` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TimeType" AS ENUM ('Day', 'Month', 'Year');

-- AlterTable
ALTER TABLE "history" ADD COLUMN     "note" TEXT,
ADD COLUMN     "odometer" INTEGER NOT NULL,
ADD COLUMN     "place" TEXT,
ADD COLUMN     "price" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "history_expense" DROP COLUMN "createdAt",
DROP COLUMN "note",
DROP COLUMN "odometer",
DROP COLUMN "place",
DROP COLUMN "price",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "history_fuel" DROP COLUMN "createdAt",
DROP COLUMN "note",
DROP COLUMN "odometer",
DROP COLUMN "place",
DROP COLUMN "totalCost",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "history_service" DROP COLUMN "createdAt",
DROP COLUMN "note",
DROP COLUMN "odometer",
DROP COLUMN "place",
DROP COLUMN "price",
DROP COLUMN "updatedAt";
