import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZoneCentraleComponent } from './zone-centrale.component';

describe('ZoneCentraleComponent', () => {
  let component: ZoneCentraleComponent;
  let fixture: ComponentFixture<ZoneCentraleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZoneCentraleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZoneCentraleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
