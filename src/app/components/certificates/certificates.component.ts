import { Component, OnInit, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { DataService } from '../../services/data-service.service';

interface ICertificate {
  itemImageSrc: string;
  alt: string;
  title: string;
}

@Component({
    selector: 'app-certificates',
    imports: [],
    templateUrl: './certificates.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './certificates.component.scss'
})
export class CertificatesComponent implements OnInit {
  images = signal<ICertificate[]>([]);
  index = signal(0);
  current = computed(() => this.images()[this.index()]);

  constructor(private data: DataService) {}

  ngOnInit() {
    this.data.getImages().then((images: ICertificate[]) => {
      this.images.set(images);
    });
  }

  next() {
    const total = this.images().length;
    if (total) {
      this.index.update((i) => (i + 1) % total);
    }
  }

  prev() {
    const total = this.images().length;
    if (total) {
      this.index.update((i) => (i - 1 + total) % total);
    }
  }

  go(i: number) {
    this.index.set(i);
  }
}
