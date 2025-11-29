/*
  Warnings:

  - You are about to drop the column `justOnceTime` on the `reminder` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "reminder" DROP COLUMN "justOnceTime",
ADD COLUMN     "justOneTime" BOOLEAN NOT NULL DEFAULT false;
