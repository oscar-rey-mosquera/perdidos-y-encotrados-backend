import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesVistosPage } from './animales-vistos.page';

describe('Tab2Page', () => {
  let component: AnimalesVistosPage;
  let fixture: ComponentFixture<AnimalesVistosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnimalesVistosPage],
      imports: [IonicModule.forRoot(), ExploreContainerComponentModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AnimalesVistosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
