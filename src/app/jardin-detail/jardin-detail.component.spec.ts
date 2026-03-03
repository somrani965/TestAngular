import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JardinDetailComponent } from './jardin-detail.component';

describe('JardinDetailComponent', () => {
  let component: JardinDetailComponent;
  let fixture: ComponentFixture<JardinDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JardinDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JardinDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
