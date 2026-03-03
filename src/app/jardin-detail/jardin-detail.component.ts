import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Jardin } from '../jardin';
import { JardinService } from '../jardin.service';

@Component({
  selector: 'app-jardin-detail',
  templateUrl: './jardin-detail.component.html',
  styleUrl: './jardin-detail.component.css'
})
export class JardinDetailComponent implements OnInit {
  jardin: Jardin | null = null;
  isLoading = false;
  error: string | null = null;
  jardinId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private jardinService: JardinService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.jardinId = params['id'];
      if (this.jardinId) {
        this.loadJardin();
      }
    });
  }

  loadJardin(): void {
    if (!this.jardinId) return;

    this.isLoading = true;
    this.error = null;
    this.jardinService.getJardinById(this.jardinId).subscribe({
      next: (jardin) => {
        this.jardin = jardin;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement du jardin';
        this.isLoading = false;
        console.error('Error loading jardin:', err);
      }
    });
  }

  editJardin(): void {
    if (this.jardin) {
      this.router.navigate(['/jardins', this.jardin.id, 'edit']);
    }
  }

  deleteJardin(): void {
    if (this.jardin && confirm('Êtes-vous sûr de vouloir supprimer ce jardin ?')) {
      this.jardinService.deleteJardin(this.jardin.id).subscribe({
        next: () => {
          this.router.navigate(['/jardins']);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression du jardin';
          console.error('Error deleting jardin:', err);
        }
      });
    }
  }

  toggleStatus(): void {
    if (this.jardin) {
      this.jardinService.toggleStatus(this.jardin.id).subscribe({
        next: () => {
          this.loadJardin();
        },
        error: (err) => {
          this.error = 'Erreur lors du changement de statut';
          console.error('Error toggling status:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/jardins']);
  }
}
