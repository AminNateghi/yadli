/*
  Warnings:

  - You are about to drop the column `lastHistoryId` on the `reminder` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "reminder" DROP COLUMN "lastHistoryId",
ADD COLUMN     "notificationSent" BOOLEAN NOT NULL DEFAULT false;
