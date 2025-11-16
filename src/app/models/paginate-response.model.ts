export class PaginatedResponse<T> {
  items: T[] = [];
  currentPage: number = 1;
  lastPage: number = 1;
  perPage: number = 10;
  total: number = 0;

  constructor(init?: Partial<PaginatedResponse<T>>) {
    Object.assign(this, init);
  }


  /**
   * Append items from another PaginatedResponse<T>
   */
  appendFrom(response: PaginatedResponse<T>) {
    this.items = [...this.items, ...response.items];
    this.currentPage = response.currentPage;
    this.lastPage = response.lastPage;
    this.perPage = response.perPage;
    this.total = response.total;
  }

  // Si deseas agregar lógica adicional, puedes hacerlo aquí
  get hasNextPage(): boolean {
    return this.currentPage < this.lastPage;
  }

  get hasPreviousPage(): boolean {
    return this.currentPage > 1;
  }

  get itemIsEmpty (): boolean {
    return this.items.length <= 0;
  }
}
