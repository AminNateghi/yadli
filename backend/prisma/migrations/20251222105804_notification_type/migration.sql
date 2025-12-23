/*
  Warnings:

  - Made the column `type` on table `notification` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "notification" ALTER COLUMN "type" SET NOT NULL;
