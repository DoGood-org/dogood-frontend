import { apiRoutes } from '../server/apiRoutes';

const PARAM_MARKER = '__SENTRY_PARAM_';

const staticRoutes: string[] = [];
const dynamicRoutes: string[] = [];

type RouteConfig = Record<string, unknown>;

const normalizePath = (path: string): string => {
  const pathname = path.split(/[?#]/)[0];

  if (!pathname) return '/';

  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
};

const buildRoutePatterns = (routes: RouteConfig): void => {
  Object.values(routes).forEach((value) => {
    if (typeof value === 'string') {
      staticRoutes.push(normalizePath(value));
      return;
    }

    if (typeof value === 'function') {
      try {
        // Генеруємо тестові значення для аргументів функції
        const args = Array.from(
          { length: value.length },
          (_, index) => `${PARAM_MARKER}${index}__`
        );

        const route = Reflect.apply(value, undefined, args);

        if (typeof route === 'string') {
          const pattern = normalizePath(route).replace(
            new RegExp(`${PARAM_MARKER}\\d+__`, 'g'),
            ':param'
          );

          dynamicRoutes.push(pattern);
        }
      } catch {
        // Ігноруємо маршрути, які не вдалося побудувати
      }

      return;
    }

    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      buildRoutePatterns(value as RouteConfig);
    }
  });
};

buildRoutePatterns(apiRoutes);

export const sanitizeApiEndpoint = (endpoint: string): string => {
  const normalizedEndpoint = normalizePath(endpoint);

  // 1. Спочатку шукаємо точний збіг зі статичними маршрутами
  if (staticRoutes.includes(normalizedEndpoint)) {
    return normalizedEndpoint;
  }

  // 2. Якщо статичного збігу немає, перевіряємо динамічні маршрути
  const endpointSegments = normalizedEndpoint.split('/');

  const matchedPattern = dynamicRoutes.find((pattern) => {
    const patternSegments = pattern.split('/');

    if (patternSegments.length !== endpointSegments.length) {
      return false;
    }

    return patternSegments.every((segment, index) => {
      if (segment === ':param') {
        return endpointSegments[index].length > 0;
      }

      return segment === endpointSegments[index];
    });
  });

  // 3. Якщо маршрут невідомий, не передаємо оригінальний URL
  return matchedPattern ?? '/unknown-route';
};
