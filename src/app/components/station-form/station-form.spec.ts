import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StationFormComponent } from './station-form'; // Ajoutez .component

describe('StationFormComponent', () => { // Ajoutez Component
  let component: StationFormComponent;
  let fixture: ComponentFixture<StationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StationFormComponent] // Changez 'imports' par 'declarations'
    })
    .compileComponents();

    fixture = TestBed.createComponent(StationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});