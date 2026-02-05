import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InventoryStore } from './features/inventory/store/inventory.store';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Apexstock');
  readonly store = inject(InventoryStore);

  ngOnInit(){
    // This triggers the entire pipe: Loading -> Fetching -> Updating State
    this.store.loadAll();
  }
}
