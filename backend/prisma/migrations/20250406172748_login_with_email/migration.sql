-- AlterTable
ALTER TABLE "user" ALTER COLUMN "mobile" DROP NOT NULL,
ALTER COLUMN "password" DROP NOT NULL,
ALTER COLUMN "emailActivationToken" DROP NOT NULL;
