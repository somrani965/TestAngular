import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JardinListComponent } from './jardin-list/jardin-list.component';
import { JardinDetailComponent } from './jardin-detail/jardin-detail.component';
import { JardinFormComponent } from './jardin-form/jardin-form.component';

const routes: Routes = [
  { path: 'jardins', component: JardinListComponent },
  { path: 'jardins/new', component: JardinFormComponent },
  { path: 'jardins/:id', component: JardinDetailComponent },
  { path: 'jardins/:id/edit', component: JardinFormComponent },
  { path: '', redirectTo: '/jardins', pathMatch: 'full' },
  { path: '**', redirectTo: '/jardins' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
