import {Component, inject, ViewChild} from '@angular/core';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {MatPaginator} from '@angular/material/paginator';

import {Ranking} from '../../model/ranking';

import {ActivatedRoute, Router} from '@angular/router';
import {RankingService} from '../../services/ranking-service';
import {Leccion} from '../../model/leccion';
import {NgClass, NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-ranking-listar-component',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatPaginator,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatTable,
    MatHeaderCellDef,
    NgClass,
    NgForOf,
    NgIf
  ],
  templateUrl: './ranking-listar-component.html',
  styleUrl: './ranking-listar-component.css'
})
export class RankingListarComponent {
  lista : Ranking[] = [];
  displayedColumns = ['id','username','puntos'];
  dataSource: MatTableDataSource<Ranking> = new MatTableDataSource<Ranking>();

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  rankingService: RankingService = inject(RankingService);
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  route: Router = inject(Router);

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit() {
    console.log("Cargando ngOnInit.....");
    console.log("Displayed Columns:", this.displayedColumns);
    this.loadLista();
  }

  constructor() {
    console.log('rankingListarComponent constructor');
  }

  loadLista(){
    this.rankingService.list().subscribe({
      next: (data: Ranking[]) => {
        console.log(data);
        this.dataSource.data = data;
      },
      error: (error) => console.log('Error al cargar la lista:', error),
    });
  }

  getRankClass(index: number): string {
    return index === 0 ? 'rank-gold' :
      index === 1 ? 'rank-silver' :
        index === 2 ? 'rank-bronze' : '';
  }

  getMedalIcon(index: number): string {
    return index === 0 ? '🥇' :
      index === 1 ? '🥈' :
        index === 2 ? '🥉' : '';
  }


}
