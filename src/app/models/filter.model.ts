export class Filter {
  search: string = '';
  page: number = 1;
  pageSize: number = 10;
  sortBy: string = '';
  sortOrder: 'asc' | 'desc' = 'asc';
  status = 1;
  specie = 0;
  location = 0;

  // Filtros específicos dinámicos, ej: { colorId: 1, statusId: 2 }
  filters: Record<string, any> = {};

  constructor(init?: Partial<Filter>) {
    Object.assign(this, init);
  }

  // Convierte a query string para URL
  toQueryParams(): string {
    const params = new URLSearchParams();

    if (this.search) params.append('search', this.search);
    params.append('page', this.page.toString());
    params.append('pageSize', this.pageSize.toString());
    params.append('status', this.status.toString());
    params.append('specie', this.specie.toString());
    params.append('location', this.location.toString());
    if (this.sortBy) params.append('sortBy', this.sortBy);
    if (this.sortOrder) params.append('sortOrder', this.sortOrder);

    // Agrega filtros dinámicos
    for (const key in this.filters) {
      if (this.filters[key] !== undefined && this.filters[key] !== null) {
        params.append(key, this.filters[key].toString());
      }
    }

    return params.toString();
  }

  nextPage(): void {
    this.page += 1;
  }

  resetPage(): void {
    this.page = 1;
  }

  setSpecie(specieId: number): void {
    this.specie = specieId;
  }

  setLocation(locationId: number): void {
    this.location = locationId;
  }
}
