import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Item, ItemsResponse } from './item';

@Injectable({ providedIn: 'root' })
export class ItemService {
  private readonly http = inject(HttpClient);

  list(): Observable<Item[]> {
    return this.http.get<ItemsResponse>('/api/items').pipe(map((response) => response.items));
  }
}
