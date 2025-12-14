import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratorUi } from './generator-ui';

describe('GeneratorUi', () => {
  let component: GeneratorUi;
  let fixture: ComponentFixture<GeneratorUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneratorUi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneratorUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
