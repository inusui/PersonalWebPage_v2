import { Component, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';

import { DataService } from '../../services/data-service.service';
import { IProject } from '../../common/interfaces/IProject';

@Component({
    selector: 'app-projects',
    imports: [],
    templateUrl: './projects.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  products: IProject[] = [];
  private readonly expanded = signal<ReadonlySet<number>>(new Set());

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getProjects().subscribe((data) => {
      this.products = data;
    });
  }

  isOpen(index: number): boolean {
    return this.expanded().has(index);
  }

  toggle(index: number): void {
    const next = new Set(this.expanded());
    if (!next.delete(index)) {
      next.add(index);
    }
    this.expanded.set(next);
  }
}
