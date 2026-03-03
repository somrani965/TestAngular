import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JardinFormComponent } from './jardin-form.component';

describe('JardinFormComponent', () => {
  let component: JardinFormComponent;
  let fixture: ComponentFixture<JardinFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JardinFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JardinFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
