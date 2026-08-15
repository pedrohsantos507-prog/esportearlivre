import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cadastrarcorrida } from './cadastrarcorrida';

describe('Cadastrarcorrida', () => {
  let component: Cadastrarcorrida;
  let fixture: ComponentFixture<Cadastrarcorrida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastrarcorrida],
    }).compileComponents();

    fixture = TestBed.createComponent(Cadastrarcorrida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
