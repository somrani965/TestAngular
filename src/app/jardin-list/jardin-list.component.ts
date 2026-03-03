import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Jardin } from '../jardin';
import { JardinService } from '../jardin.service';

@Component({
  selector: 'app-jardin-list',
  templateUrl: './jardin-list.component.html',
  styleUrl: './jardin-list.component.css'
})
export class JardinListComponent implements OnInit {
  jardins: Jardin[] = [];
  isLoading = false;
  error: string | null = null;

  constructor(
    private jardinService: JardinService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadJardins();
  }

  loadJardins(): void {
    this.isLoading = true;
    this.error = null;
    this.jardinService.getAllJardins().subscribe({
      next: (data) => {
        this.jardins = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des jardins';
        this.isLoading = false;
        console.error('Error loading jardins:', err);
      }
    });
  }

  viewJardin(id: string): void {
    this.router.navigate(['/jardins', id]);
  }

  editJardin(id: string): void {
    this.router.navigate(['/jardins', id, 'edit']);
  }

  deleteJardin(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce jardin ?')) {
      this.jardinService.deleteJardin(id).subscribe({
        next: () => {
          this.loadJardins();
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression du jardin';
          console.error('Error deleting jardin:', err);
        }
      });
    }
  }

  toggleStatus(id: string): void {
    this.jardinService.toggleStatus(id).subscribe({
      next: () => {
        this.loadJardins();
      },
      error: (err) => {
        this.error = 'Erreur lors du changement de statut';
        console.error('Error toggling status:', err);
      }
    });
  }

  addNewJardin(): void {
    this.router.navigate(['/jardins/new']);
  }
}
