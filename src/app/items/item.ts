export interface Item {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
}

export interface ItemsResponse {
  items: Item[];
}
