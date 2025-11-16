import {Expose} from "class-transformer";

export class Breed {
  id: number = 0;
  name: string = '';
  created_at?: string;
  updated_at?: string;

  @Expose({ name: 'specie_id' })
  specieId : number = 0;

  get labelText (): string {
    return this.name
  }
}
