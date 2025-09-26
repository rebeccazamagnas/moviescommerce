import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { UploadService } from '../../../core/services/upload.service';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ps = inject(ProductService);
  private up = inject(UploadService);

  model: any = { title: '', description: '', price: 0, availableInStock: 0, imageLink: '' };
  id?: string;
  preview?: string;
  deleteMode = false;

  ngOnInit() {
    this.deleteMode = !!this.route.snapshot.data['deleteMode'];
    this.id = this.route.snapshot.paramMap.get('id') || undefined;
    if (this.id && !this.deleteMode) {
      this.ps.get(this.id).subscribe(p => { this.model = p; this.preview = p.imageLink; });
    }
    if (this.id && this.deleteMode) {
      if (confirm('Tem certeza que deseja remover este item?')) {
        this.ps.remove(this.id).subscribe(() => this.router.navigateByUrl('/'));
      } else {
        this.router.navigateByUrl('/');
      }
    }
  }

  onFile(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.preview = URL.createObjectURL(file);
    this.up.uploadImage(file).subscribe(({ imageUrl }) => this.model.imageLink = imageUrl);
  }

  save() {
    const req = this.id ? this.ps.update(this.id, this.model) : this.ps.create(this.model);
    req.subscribe(() => this.router.navigateByUrl('/'));
  }
}
