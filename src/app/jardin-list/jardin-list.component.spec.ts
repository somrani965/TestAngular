import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JardinListComponent } from './jardin-list.component';

describe('JardinListComponent', () => {
  let component: JardinListComponent;
  let fixture: ComponentFixture<JardinListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JardinListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JardinListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
