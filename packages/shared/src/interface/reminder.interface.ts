export interface ReminderCreateDto {
  vehicleId: string;
  title: string;
  intervalKm?: number;
  intervalDays?: number;
  currentOdometer: number; // To set the initial anchor
  currentDate?: Date; // To set the initial anchor
}
