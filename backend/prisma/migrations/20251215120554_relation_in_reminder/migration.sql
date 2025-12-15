/*
  Warnings:

  - Made the column `vehicleId` on table `reminder` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "reminder" ALTER COLUMN "vehicleId" SET NOT NULL;
