import { Route } from '@angular/router';
import { BaseLayout } from '@ottobock/remote-update/domain';
import { CreateFirmwarePackage } from '@ottobock/remote-update/feature-remote-update-dashboard';
import { RemoteUpdateDetailsComponent } from '@ottobock/remote-update/feature-remote-update-details';

export const appRoutes: Route[] = [
  {
    path: '',
    component: BaseLayout, // Assuming you have a Baselayout component for layout
    children: [
      {
        path: '',
        component: CreateFirmwarePackage
      },
      {
        path: 'details/:id',
        component: RemoteUpdateDetailsComponent
      }
    ]
  }
];
