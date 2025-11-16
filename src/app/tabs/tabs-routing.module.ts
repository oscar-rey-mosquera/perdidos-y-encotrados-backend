import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import {HomePageModule} from "../home/home.module";

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'tab2',
        loadChildren: () => import('../tab2/tab2.module').then(m => m.Tab2PageModule)
      },
      {
        path: 'animales-perdidos',
        loadChildren: () => import('../animales-perdidos/animales-perdidos.module').then(m => m.AnimalesPerdidosPageModule)
      },
      {
        path: 'animales-vistos',
        loadChildren: () => import('../animales-vistos/animales-vistos.module').then(m => m.AnimalesVistosPageModule)
      },
      {
        path: 'animales-encontrados',
        loadChildren: () => import('../animales-encontrados/animales-encontrados.module').then(m => m.AnimalesEncontradosPageModule)
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
