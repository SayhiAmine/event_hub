import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZoneCentrale } from './zone-centrale';

describe('ZoneCentrale', () => {
  let component: ZoneCentrale;
  let fixture: ComponentFixture<ZoneCentrale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZoneCentrale]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ZoneCentrale);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
