import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Jardin } from '../jardin';
import { JardinService } from '../jardin.service';

@Component({
  selector: 'app-jardin-form',
  templateUrl: './jardin-form.component.html',
  styleUrl: './jardin-form.component.css'
})
export class JardinFormComponent implements OnInit {
  jardinForm: FormGroup;
  isEditMode = false;
  jardinId: string | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private jardinService: JardinService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.jardinForm = this.createForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.jardinId = params['id'];
        this.loadJardin();
      }
    });
  }

  createForm(): FormGroup {
    return this.fb.group({
      adresse: ['', [Validators.required, Validators.maxLength(5)]],
      surface: [0, [Validators.required, Validators.min(1), Validators.max(50)]],
      dateEntretien: [new Date(), Validators.required],
      status: [true, Validators.required]
    });
  }

  loadJardin(): void {
    if (!this.jardinId) return;

    this.isLoading = true;
    this.jardinService.getJardinById(this.jardinId).subscribe({
      next: (jardin) => {
        this.jardinForm.patchValue({
          adresse: jardin.adresse,
          surface: jardin.surface,
          dateEntretien: new Date(jardin.dateEntretien),
          status: jardin.status
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement du jardin';
        this.isLoading = false;
        console.error('Error loading jardin:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.jardinForm.invalid) {
      this.markFormGroupTouched(this.jardinForm);
      return;
    }

    this.isLoading = true;
    this.error = null;

    const jardinData: Jardin = {
      ...this.jardinForm.value,
      id: this.isEditMode ? this.jardinId! : ''
    };

    const operation = this.isEditMode 
      ? this.jardinService.updateJardin(this.jardinId!, jardinData)
      : this.jardinService.createJardin(jardinData);

    operation.subscribe({
      next: () => {
        this.router.navigate(['/jardins']);
      },
      error: (err) => {
        this.error = `Erreur lors de ${this.isEditMode ? 'la modification' : 'la création'} du jardin`;
        this.isLoading = false;
        console.error('Error saving jardin:', err);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/jardins']);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  get f() {
    return this.jardinForm.controls;
  }
}
