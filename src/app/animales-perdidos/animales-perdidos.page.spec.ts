import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesPerdidosPage } from './animales-perdidos.page';

describe('Tab2Page', () => {
  let component: AnimalesPerdidosPage;
  let fixture: ComponentFixture<AnimalesPerdidosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnimalesPerdidosPage],
      imports: [IonicModule.forRoot(), ExploreContainerComponentModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AnimalesPerdidosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
