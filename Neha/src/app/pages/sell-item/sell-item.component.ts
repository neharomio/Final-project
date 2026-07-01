import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-sell-item',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    SectionHeaderComponent
  ],
  templateUrl: './sell-item.component.html',
  styleUrls: ['./sell-item.component.css']
})
export class SellItemComponent implements OnInit {
  Math = Math;
  consignmentForm!: FormGroup;
  uploadedImages: string[] = [];
  
  isSubmitting = false;
  isSubmitted = false;
  dragOver = false;

  categories = ['handbags', 'watches', 'shoes', 'jewelry'];
  conditions = ['Pristine', 'Excellent', 'Very Good', 'Good'];
  brands = ['Chanel', 'Louis Vuitton', 'Hermes', 'Gucci', 'Prada', 'Dior', 'Balenciaga', 'Saint Laurent', 'Fendi', 'Rolex'];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.consignmentForm = this.fb.group({
      brand: ['', [Validators.required]],
      title: ['', [Validators.required, Validators.minLength(5)]],
      estimatedPrice: ['', [Validators.required, Validators.min(10)]],
      category: ['', [Validators.required]],
      condition: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.consignmentForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = true;
  }

  onDragLeave(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = false;
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragOver = false;
    if (e.dataTransfer && e.dataTransfer.files) {
      this.handleFiles(e.dataTransfer.files);
    }
  }

  onFileSelected(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(input.files);
    }
  }

  handleFiles(files: FileList): void {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.match('image.*')) {
        const reader = new FileReader();
        reader.onload = (event: any) => {
          this.uploadedImages.push(event.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }

  removeImage(index: number): void {
    this.uploadedImages.splice(index, 1);
  }

  onSubmit(): void {
    if (this.consignmentForm.invalid) {
      this.consignmentForm.markAllAsTouched();
      return;
    }

    if (this.uploadedImages.length === 0) {
      alert('Please upload at least one image of your designer item.');
      return;
    }

    this.isSubmitting = true;
    
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSubmitted = true;
      this.consignmentForm.reset();
      this.uploadedImages = [];
    }, 2000);
  }

  resetForm(): void {
    this.isSubmitted = false;
  }
}
