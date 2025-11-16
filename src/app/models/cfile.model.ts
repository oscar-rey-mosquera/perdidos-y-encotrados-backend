


export class Cfile {
  file?: File | null = null;
  url?: string|null = null;

  constructor(init?: Partial<Cfile>) {
    if (init) {
      // ✅ Solo asignar file si realmente es un File
      this.file = init.file instanceof File ? init.file : null;
      this.url = this.file ? URL.createObjectURL(this.file) : null;
    }
  }

}
