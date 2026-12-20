import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AndrewPage } from './andrew-page';

describe('AndrewPage', () => {
  let component: AndrewPage;
  let fixture: ComponentFixture<AndrewPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AndrewPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AndrewPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
