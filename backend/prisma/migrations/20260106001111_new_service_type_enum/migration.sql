/*
  Warnings:

  - The values [Insurances] on the enum `ExpenseType` will be removed. If these variants are still used in the database, this will fail.
  - The values [BreakSystem,Lubricants,Engine,Repair,Body] on the enum `ServiceType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ExpenseType_new" AS ENUM ('Other', 'Buy', 'Sell', 'Reimbursement', 'Fine', 'Tolls', 'Tax', 'Parking', 'Registration', 'CertificateRenewal', 'InsuranceSecondPerson', 'InsuranceBody', 'TechnicalInspection');
ALTER TABLE "history_expense" ALTER COLUMN "type" TYPE "ExpenseType_new" USING ("type"::text::"ExpenseType_new");
ALTER TABLE "reminder" ALTER COLUMN "expenseType" TYPE "ExpenseType_new" USING ("expenseType"::text::"ExpenseType_new");
ALTER TYPE "ExpenseType" RENAME TO "ExpenseType_old";
ALTER TYPE "ExpenseType_new" RENAME TO "ExpenseType";
DROP TYPE "public"."ExpenseType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "ServiceType_new" AS ENUM ('Other', 'EngineRepair', 'EngineOil', 'TimingBelt', 'CylinderHeadGasket', 'SparkPlug', 'GearboxRepair', 'GearboxOil', 'ClutchPlate', 'DifferentialOil', 'BodySmoothing', 'BodyPainting', 'BumperMaking', 'Glass', 'Wiper', 'CarWash', 'BodyCover', 'SeatRepair', 'Silencing', 'FrontSystem', 'AxlesSystem', 'SuspensionSystem', 'ExhaustSystem', 'Catalyst', 'FrontBrakePads', 'BackBrakePads', 'BrakeOil', 'Tires', 'Ring', 'SteeringRepair', 'HydraulicOil', 'RadiatorRepair', 'AirConditioning', 'Coolant', 'Thermostat', 'GasCharging', 'ElectricalRepair', 'Battery', 'Alternator', 'Lamp', 'VideoSound', 'Tuning');
ALTER TABLE "history_service" ALTER COLUMN "type" TYPE "ServiceType_new" USING ("type"::text::"ServiceType_new");
ALTER TABLE "reminder" ALTER COLUMN "serviceType" TYPE "ServiceType_new" USING ("serviceType"::text::"ServiceType_new");
ALTER TYPE "ServiceType" RENAME TO "ServiceType_old";
ALTER TYPE "ServiceType_new" RENAME TO "ServiceType";
DROP TYPE "public"."ServiceType_old";
COMMIT;
