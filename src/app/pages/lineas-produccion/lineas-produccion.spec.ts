import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LineasProduccionComponent } from './lineas-produccion'; // ✅ nombre correcto

describe('LineasProduccionComponent', () => {
  let component: LineasProduccionComponent;
  let fixture: ComponentFixture<LineasProduccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineasProduccionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LineasProduccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

