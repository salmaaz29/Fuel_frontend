import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrixFormComponent } from './prix-form'; // Notez le .component

describe('PrixFormComponent', () => { // Notez le Component
  let component: PrixFormComponent;
  let fixture: ComponentFixture<PrixFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrixFormComponent] // Ou imports selon votre configuration
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrixFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});