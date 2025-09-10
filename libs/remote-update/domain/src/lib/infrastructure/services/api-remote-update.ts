import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { API_OPTIONS_TOKEN } from '../tokens/shared-tokens';

@Injectable({
  providedIn: 'root',
})
export class ApiRemoteUpdate {
  http = inject(HttpClient);
  options = inject(API_OPTIONS_TOKEN);

  getRemoteUpdates() {
    return this.http.get(`${this.options.baseUrl}/api/remote-updates`);
  }
}
