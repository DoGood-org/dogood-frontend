// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: 'https://c50393bc6cc688f3aff5e2ba6eeab3c3@o4510405297176576.ingest.us.sentry.io/4510405298290688',

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 0,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  // sendDefaultPii: true,

  // Do not collect personal or sensitive request data automatically.
  sendDefaultPii: false,

  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    urlQueryParams: false,
    httpBodies: [],
  },

  beforeSend(event) {
    if (event.request) {
      delete event.request.cookies;

      if (event.request.headers) {
        for (const key of Object.keys(event.request.headers)) {
          if (
            [
              'cookie',
              'set-cookie',
              'authorization',
              'proxy-authorization',
            ].includes(key.toLowerCase())
          ) {
            delete event.request.headers[key];
          }
        }
      }
    }

    // Тимчасова діагностика
    // if (event.message === 'API request failed') {
    // console.log(
    //   '[Sentry Server Event Preview]',
    //   JSON.stringify(event, null, 2)
    // );
    // }

    return event;
  },
});
