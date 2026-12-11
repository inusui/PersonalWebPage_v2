import { Component, OnInit, ChangeDetectionStrategy, HostListener, signal } from '@angular/core';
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
  selected = signal<ICertificate | null>(null);

  constructor(private data: DataService) {}

  ngOnInit() {
    this.data.getImages().then((images: ICertificate[]) => {
      this.images.set(images);
    });
  }

  open(cert: ICertificate) {
    this.selected.set(cert);
  }

  @HostListener('document:keydown.escape')
  close() {
    this.selected.set(null);
  }
}
