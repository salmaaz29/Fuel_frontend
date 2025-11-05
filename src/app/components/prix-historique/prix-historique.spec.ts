import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixHistorique } from './prix-historique';

describe('PrixHistorique', () => {
  let component: PrixHistorique;
  let fixture: ComponentFixture<PrixHistorique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixHistorique]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrixHistorique);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
