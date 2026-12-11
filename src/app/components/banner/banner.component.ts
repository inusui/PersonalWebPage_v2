import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ChipModule } from 'primeng/chip';
import { TooltipModule } from 'primeng/tooltip';
import { privateData } from '../../common/constans';

@Component({
    selector: 'app-banner',
    imports: [TabsModule, ChipModule, AvatarModule, TooltipModule],
    templateUrl: './banner.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './banner.component.scss'
})
export class BannerComponent implements OnInit {
  items: MenuItem[] | undefined;
  privateData = privateData;

  ngOnInit() {
    this.items = [
      { url: 'https://github.com/inusui', icon: 'pi pi-github' },
      { url: 'https://twitter.com/InuSui', icon: 'pi pi-twitter' },
      { url: 'https://linkedin.com/in/inusui', icon: 'pi pi-linkedin' },
    ];
  }
}
