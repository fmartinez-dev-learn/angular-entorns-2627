import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouProducte } from './nou-producte';

describe('NouProducte', () => {
  let component: NouProducte;
  let fixture: ComponentFixture<NouProducte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NouProducte],
    }).compileComponents();

    fixture = TestBed.createComponent(NouProducte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
