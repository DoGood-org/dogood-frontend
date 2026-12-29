// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: 'https://c50393bc6cc688f3aff5e2ba6eeab3c3@o4510405297176576.ingest.us.sentry.io/4510405298290688',

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  // sendDefaultPii: true,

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
    // console.log('[Sentry Edge Event Preview]', JSON.stringify(event, null, 2));
    // }

    return event;
  },
});
