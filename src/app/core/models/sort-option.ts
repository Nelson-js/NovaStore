export interface SortOption {
  id: string;
  label: string;
  sortBy: string;
  order: string;
}

export const SORTS: SortOption[] = [
  { id: 'relevance', label: 'Relevancia', sortBy: '', order: '' },
  { id: 'price-asc', label: 'Precio: menor a mayor', sortBy: 'price', order: 'asc' },
  { id: 'price-desc', label: 'Precio: mayor a menor', sortBy: 'price', order: 'desc' },
  { id: 'rating', label: 'Mejor valorados', sortBy: 'rating', order: 'desc' },
  { id: 'discount', label: 'Mayor descuento', sortBy: 'discountPercentage', order: 'desc' },
  { id: 'title', label: 'Nombre A–Z', sortBy: 'title', order: 'asc' },
];
