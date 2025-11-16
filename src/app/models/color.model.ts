import { Expose } from 'class-transformer';

export class Color {
  id: number = 0;
  name: string = '';

  @Expose({ name: 'created_at' })
  createdAt?: string;

  @Expose({ name: 'updated_at' })
  updatedAt?: string;


  get labelText (): string {
    return this.name
  }
}
