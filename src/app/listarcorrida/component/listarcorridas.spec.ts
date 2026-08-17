import { ComponentFixture, TestBed } from '@angular/core/testing';

import { listarcorridas } from './listarcorridas';

describe('Component', () => {
  let component: listarcorridas;
  let fixture: ComponentFixture<listarcorridas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [listarcorridas],
    }).compileComponents();

    fixture = TestBed.createComponent(listarcorridas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(listarcorridas).toBeTruthy();
  });
});
