import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { enviroment } from './enviroments/enviroment';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));



if (enviroment.production) {
  console.log = () => {};
  console.warn = () => {};
  console.error = () => {};
  console.debug = () => {};
}
