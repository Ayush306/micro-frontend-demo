import { loadRemoteModule } from '@angular-architects/module-federation';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    children: [
      {
        path: 'mfe1',
        loadChildren: () =>import('mfe1/CounterModule').then((m) => m.CounterModule),
        outlet:'mfe1'
      },
      {
        path: 'mfe2',
        loadChildren: () =>
          loadRemoteModule({
            remoteEntry: 'http://localhost:4400/remoteEntry.js',
            remoteName: 'mfe2',
            exposedModule: './AppModule', // Replace with your module
          }).then((m) => m.AppModule),
          outlet:'mfe2'
      },
    ],
  },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

 }
