/*
  Warnings:

  - You are about to drop the column `isEnabled` on the `reminder` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "reminder" DROP COLUMN "isEnabled",
ADD COLUMN     "disabled" BOOLEAN NOT NULL DEFAULT false;
