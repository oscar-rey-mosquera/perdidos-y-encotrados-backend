import { Expose } from 'class-transformer';

export class Neighborhood {
  id: number = 0;
  name: string = '';

  @Expose({ name: 'created_at' })
  createdAt?: string;

  @Expose({ name: 'updated_at' })
  updatedAt?: string;

  @Expose({ name: 'location_id' })
  locationId: number = 0;

  get labelText (): string {
    return this.name
  }
}
