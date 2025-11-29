-- AlterTable
ALTER TABLE "reminder" ADD COLUMN     "byDistance" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "justOnceTime" BOOLEAN NOT NULL DEFAULT false;
