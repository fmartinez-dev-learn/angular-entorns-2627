import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetallProducte } from './detall-producte';

describe('DetallProducte', () => {
  let component: DetallProducte;
  let fixture: ComponentFixture<DetallProducte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallProducte],
    }).compileComponents();

    fixture = TestBed.createComponent(DetallProducte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
