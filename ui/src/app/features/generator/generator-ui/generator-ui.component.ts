import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GeneratorService } from '../../../core/generator/generator.service';

@Component({
  selector: 'app-generator-ui',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-5">
      <div class="card shadow">
        <div class="card-header bg-primary text-white">
          <h4 class="mb-0">Code Generator</h4>
        </div>
        <div class="card-body">
          <form [formGroup]="form" (ngSubmit)="generate()">
            <div class="mb-3">
              <label class="form-label">Resource Name</label>
              <input type="text" class="form-control" formControlName="name" placeholder="E.g. Product, Employee">
              <div class="form-text">This will generate Entity, Service, Controller, and DTOs.</div>
            </div>
            <div class="mb-3">
              <label class="form-label">Fields (Optional)</label>
              <input type="text" class="form-control" formControlName="fields" placeholder="E.g. email:string, age:number">
              <div class="form-text">Format: name:type (types: string, number, boolean, date). Comma separated.</div>
            </div>
            <button type="submit" class="btn btn-success" [disabled]="form.invalid || isLoading()">
              <span *ngIf="isLoading()" class="spinner-border spinner-border-sm me-2"></span>
              Generate Resource
            </button>
          </form>

          <div *ngIf="output()" class="mt-4 alert alert-secondary">
            <pre>{{ output() }}</pre>
          </div>
        </div>
      </div>
    </div>
  `
})
export class GeneratorUiComponent {
  private fb = inject(FormBuilder);
  private generatorService = inject(GeneratorService);

  public isLoading = signal(false);
  public output = signal('');

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]]
  });

  generate() {
    if (this.form.valid) {
      this.isLoading.set(true);
      this.output.set('');
      const name = this.form.value.name;

      this.generatorService.generateResource(name).subscribe({
        next: (res) => {
          this.isLoading.set(false);
          this.output.set(JSON.stringify(res, null, 2));
          this.form.reset();
        },
        error: (err) => {
          this.isLoading.set(false);
          this.output.set(`Error: ${err.message}`);
        }
      });
    }
  }
}
