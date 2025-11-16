export class TypeIdentification {
  id: number = 0;
  name: string = '';
  created_at?: string;
  updated_at?: string;

  get labelText (): string {
    return this.name;
  }
}
