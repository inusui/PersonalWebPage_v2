import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { BannerComponent } from './components/banner/banner.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { DataService } from './services/data-service.service';
import { ISkills } from './common/interfaces/ISkills';
import { CertificatesComponent } from "./components/certificates/certificates.component";

@Component({
    selector: 'app-root',
    imports: [
        BannerComponent,
        ProjectsComponent,
        ExperienceComponent,
        CertificatesComponent
    ],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  icons: ISkills[] = [];
  customIcons:ISkills[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getSkills().subscribe((data) => {
      this.icons = data;
    });
    this.dataService.getCustomSkils().subscribe((data) => {
      this.customIcons = data;
    })
  }

  navigate(url: string) {
    window.open(url, '_blank');
  }

  scrollToTop(event: Event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
