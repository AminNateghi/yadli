-- CreateTable
CREATE TABLE "reminder" (
    "id" TEXT NOT NULL,
    "vehicleId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "intervalKm" INTEGER,
    "intervalDays" INTEGER,
    "lastServiceDate" TIMESTAMP(3) NOT NULL,
    "lastServiceOdometer" INTEGER NOT NULL,
    "dueDate" TIMESTAMP(3),
    "dueOdometer" INTEGER,
    "isEnabled" BOOLEAN NOT NULL DEFAULT true,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reminder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reminder" ADD CONSTRAINT "reminder_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "vehicle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
