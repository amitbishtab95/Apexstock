import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed, inject, Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { InventoryService } from '../services/inventory';
// 1. Define the State
type InventoryState = {
  products: Product[];
  isLoading: boolean;
  error: string | null;
};

const initialState: InventoryState = {
  products: [],
  isLoading: false,
  error: null,
};

// 2. The store
export const InventoryStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  // 3. Selectore (Computed Signals)
  withComputed(({ products }) => ({
    productCount: computed(() => products().length),
    totalStockValue: computed(() =>
      products().reduce((acc, p) => acc + p.price * p.stockQuantity, 0),
    ),
    outOfStockItems: computed(() => products().filter((p) => p.stockQuantity == 0)),
  })),

  //4. Methods (Actions)
  withMethods((store, inventoryService = inject(InventoryService)) => ({
    // 1. A simple method for immediate state changes
    setError(error: string | null) {
      patchState(store, { error });
    },
    // 2. The RxMethod for the complex API logic
    loadAll: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() =>
          inventoryService.getProducts().pipe(
            tap({
              next: (products) => patchState(store, { products, isLoading: false }),
              error: (err) => {
                patchState(store, { error: err.message, isLoading: false });
                console.error('Failed to load products', err);
              },
            }),
          ),
        ),
      ),
    ),
  })),
);
