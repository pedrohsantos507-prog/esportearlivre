import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarCorridas } from './listarcorridas';

describe('Component', () => {
  let component: ListarCorridas;
  let fixture: ComponentFixture<ListarCorridas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarCorridas],
    }).compileComponents();

    fixture = TestBed.createComponent(ListarCorridas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(ListarCorridas).toBeTruthy();
  });
});
