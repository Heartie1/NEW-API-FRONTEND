import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Table } from './table/table';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Table,
    CommonModule,
    MatTableModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('my-app');
}
