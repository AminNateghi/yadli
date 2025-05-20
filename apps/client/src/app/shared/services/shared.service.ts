import { Injectable, signal } from '@angular/core';
import { IResponseUserVehicles } from '@yadli/domain';

@Injectable({ providedIn: 'root' })
export class SharedService {
  toolbarTitle = signal<string>('-');

  selectedVehicle = signal<IResponseUserVehicles>({
    id: '',
    brandName: '',
    name: '',
  });

  userVehicles = signal<IResponseUserVehicles[]>([]);
}
