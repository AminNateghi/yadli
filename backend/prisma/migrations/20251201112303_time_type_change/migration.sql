/*
  Warnings:

  - Made the column `timeType` on table `reminder` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "reminder" ALTER COLUMN "timeType" SET NOT NULL;
