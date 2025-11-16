import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { AnimalesEncontradosPage } from './animales-encontrados.page';

describe('Tab2Page', () => {
  let component: AnimalesEncontradosPage;
  let fixture: ComponentFixture<AnimalesEncontradosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnimalesEncontradosPage],
      imports: [IonicModule.forRoot(), ExploreContainerComponentModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AnimalesEncontradosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
