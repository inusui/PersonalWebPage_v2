import { Component, ChangeDetectionStrategy } from '@angular/core';
import { privateData } from '../../common/constans';

interface ISocialLink {
  url: string;
  icon: string;
}

@Component({
    selector: 'app-banner',
    imports: [],
    templateUrl: './banner.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './banner.component.scss'
})
export class BannerComponent {
  privateData = privateData;

  items: ISocialLink[] = [
    { url: 'https://github.com/inusui', icon: 'pi pi-github' },
    { url: 'https://twitter.com/InuSui', icon: 'pi pi-twitter' },
    { url: 'https://linkedin.com/in/inusui', icon: 'pi pi-linkedin' },
  ];
}
