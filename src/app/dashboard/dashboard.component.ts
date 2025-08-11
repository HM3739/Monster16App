import { Component, NgModule, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { Todo, WebService } from '../web.service';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatSidenavModule,
    MatPaginatorModule,
    MatSortModule,
    MatExpansionModule,
    MatDialogModule,
    MatInputModule,
    MatCardModule
  ],
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  dataSource = new MatTableDataSource<Todo>();
  
  //TODO add more colums, work out why it breaks when I try and add more
  displayedColumns = ['title'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  //TODO turn these into links
  imageFiles: string[] = [
    'store.png',
    'truck.png',
    'pen-nib.png',
    'chart-mixed.png',
    'messages.png'
  ];

  searchValue: string = '';

  constructor(private webService: WebService) {
    this.webService.getData().subscribe({
      next: (todos: Todo[]) => {
        this.dataSource.data = todos;
      },
      complete: () => {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  ngOnInit() {
    this.dataSource.filterPredicate = (data: Todo, filter: string) => {
      return data.title.toLowerCase().includes(filter)
        || data.id.toString().includes(filter)
        || data.userId.toString().includes(filter);
    };
  }

  applyFilter(value: string) {
    this.dataSource.filter = value.trim().toLowerCase();
  }
}
