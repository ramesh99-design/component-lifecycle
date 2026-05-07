import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations'; // ✅ Add this
import { provideToastr } from 'ngx-toastr';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { authInterceptor } from './app/_interceptor/auth.interceptor';
import { errorInterceptor } from './app/_interceptor/error.interceptor';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    provideToastr({
      closeButton: true,
      positionClass: 'toast-bottom-right',
      timeOut: 3000,
      progressBar: true,
      preventDuplicates: true,
    }),
  ],
});
