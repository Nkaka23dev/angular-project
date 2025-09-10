import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideRemoteUpdateDomain } from '@ottobock/remote-update/domain';
import { ENV_CONFIG } from '@ottobock/shared/domain';

import { environment } from '../environments/environment';

import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideStore(),
    provideEffects(),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRemoteUpdateDomain({
      baseUrl: 'https://api.example.com' // Replace with your actual API base URL
    }), // Assuming this function is imported from the domain module
    provideRouter(appRoutes),
    { provide: ENV_CONFIG, useValue: environment }
  ]
};
