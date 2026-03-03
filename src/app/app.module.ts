import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JardinListComponent } from './jardin-list/jardin-list.component';
import { JardinFormComponent } from './jardin-form/jardin-form.component';
import { JardinDetailComponent } from './jardin-detail/jardin-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    JardinListComponent,
    JardinFormComponent,
    JardinDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
