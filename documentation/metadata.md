# Документація: робота з Metadata у Next.js

## 1. Загальна інформація

У проєкті використовується Next.js Metadata API для формування метаданих сторінок.

Метадані відповідають за:
- `title` — назву сторінки у вкладці браузера та пошуковій видачі.
- `description` — короткий опис сторінки.
- `canonical` — основну URL-адресу сторінки.
- `openGraph` — інформацію для попереднього перегляду посилань у соціальних мережах.
- `twitter` — налаштування карток для Twitter/X.
- `robots` — правила індексації сторінок пошуковими системами.

Усі загальні функції для формування метаданих зберігаються у файлі:

```text
data/metadata.ts
```

Метадані формуються на сервері за допомогою `generateMetadata()` або статичного експорту `metadata`.

## 2. Структура та допоміжні функції

У `data/metadata.ts` передбачено дві основні функції:

| Функція                | Призначення                                                            |
| ---------------------- | ---------------------------------------------------------------------- |
| `getPageMetadata()`    | Формування метаданих публічних сторінок із SEO-налаштуваннями          |
| `getPrivateMetadata()` | Формування `title` та `description` для приватних і службових сторінок |

Також у цьому файлі зберігається спільний тип `LocaleProps`:

```typescript
export type LocaleProps = {
  params: Promise<{ locale: Tlocale }>;
};
```

Він використовується для типізації параметрів сторінок, які отримують локаль через динамічний сегмент `[locale]`.

### 2.1. getPageMetadata()

Використовується для публічних сторінок, які можуть індексуватися пошуковими системами.

Функція отримує:
- `locale` — поточну локаль;
- `namespace` — шлях до відповідного розділу перекладів;
- `path` — шлях сторінки для формування canonical URL;
- `values` — необов'язкові значення для інтерполяції перекладів;
- `noindex` — необов'язковий параметр для заборони індексації.

Функція формує:
- `title`;
- `description`;
- `canonical`;
- `openGraph`;
- інші SEO-метадані, передбачені реалізацією helper.

### 2.2. getPrivateMetadata()

Використовується для приватних і службових сторінок, яким потрібні власні назва та опис, але не потрібні SEO-налаштування публічної сторінки.

Функція отримує:

```typescript
type PrivateMetadataOptions = {
  locale: Tlocale;
  namespace: string;
  robots?: Metadata['robots'];
  values?: Record<string, string | number>;
};
```

Повертає:
- `title`;
- `description`;
- `robots` — якщо параметр переданий явно.

Canonical та Open Graph для таких сторінок не формуються.

Параметр `robots` необов'язковий. Якщо він не переданий, сторінка успадковує відповідні налаштування від батьківського layout, якщо вони там визначені.

## 3. Де зберігати переклади

Усі тексти метаданих зберігаються в локалізованих JSON-файлах:

```text
messages/
├── en/
   ├── metadata.json
├── de/
   └── metadata.json

```

Для метаданих використовується окремий namespace `metadata`.

Приклад структури:

```json
{
  "account": {
    "title": "My Account | DoGood",
    "description": "Manage your DoGood account."
  },
  "resetPassword": {
    "title": "Reset Password | DoGood",
    "description": "Reset your account password."
  }
}
```

Усі ключі та структура повинні бути однаковими в усіх мовних файлах.

Для кожної нової сторінки, яка використовує локалізовані метадані, необхідно додати відповідні переклади в `metadata.json` папки `en` та `de`.

## 4. Створення метаданих для публічних сторінок

Для публічних сторінок використовується `getPageMetadata()`.

Приклад: `app/[locale]/about/page.tsx`

```tsx
import type { Metadata } from 'next';
import { getPageMetadata, type LocaleProps } from '@/data/metadata';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.about',
    path: '/about',
  });
}
```

У цьому випадку:
- переклади завантажуються з `metadata.about`;
- canonical формується відповідно до локалі та шляху сторінки;
- SEO-метадані формуються централізовано.

Для динамічних сторінок необхідно передавати фактичний шлях та значення для перекладу.

Наприклад:

```tsx
return getPageMetadata({
  locale,
  namespace: 'metadata.organization',
  path: `/organization/${id}`,
  values: {
    name: organization.name,
  },
});
```

Важливо: для динамічних маршрутів потрібно переконатися, що URL відповідає фактичній адресі сторінки.

## 5. Створення метаданих для приватних сторінок

Для приватних сторінок використовується `getPrivateMetadata()`.

Приклад: `app/[locale]/(protected)/account/page.tsx`

```tsx
import type { Metadata } from 'next';
import { getPrivateMetadata, type LocaleProps } from '@/data/metadata';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.account',
  });
}
```

Приватні сторінки також повинні мати власні `title` та `description`, щоб у вкладці браузера відображалася зрозуміла назва сторінки.

Для них не потрібно формувати canonical URL та Open Graph, якщо вони не мають окремої потреби в цих метаданих.

### 5.1. Налаштування robots для приватних розділів

Для приватних маршрутів використовується спільний `(protected)/layout.tsx`.

У серверному layout:

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};
```

Це правило успадковується вкладеними сторінками, зокрема:
- `/account`;
- `/chat`;
- `/admin`;
- усіма вкладеними маршрутами цих розділів.

Тому не потрібно повторювати `robots` у кожній приватній сторінці.

Якщо layout використовує директиву `'use client'`, експортувати з нього `metadata` не можна. У такому випадку необхідно розділити його на серверний `layout.tsx` та окремий клієнтський компонент.

## 6. Сторінки, які потребують окремого noindex

Деякі сторінки не повинні індексуватися пошуковими системами, навіть якщо вони не належать до приватного Route Group.

До них належать:

- `/reset-password`;
- `/reset-password/[token]`;
- `/verify`;
- `/verify/[code]`.

Для таких сторінок використовується `getPrivateMetadata()` з явним параметром `robots`.

Приклад:

```tsx
return getPrivateMetadata({
  locale,
  namespace: 'metadata.resetPassword',
  robots: {
    index: false,
    follow: false,
  },
});
```

Для сторінки з динамічним токеном або кодом верифікації:

```tsx
return getPrivateMetadata({
  locale,
  namespace: 'metadata.verify',
  robots: {
    index: false,
    follow: false,
  },
});
```

Canonical для цих сторінок не потрібен, оскільки URL може містити персональний токен або тимчасовий код.

**Важливо:** `noindex` не є механізмом захисту доступу. Сервер повинен самостійно перевіряти дійсність токенів, кодів та права доступу.

## 7. Структура title у проєкті

Базова структура назви задається в загальних метаданих:

```typescript
title: {
  default: title,
  template: '%s | DoGood Impact Inc.',
},
```

Це дозволяє автоматично додавати назву проєкту до заголовків дочірніх сторінок.

Наприклад:

```text
About Us | DoGood Impact Inc.
My Account | DoGood Impact Inc.
Reset Password | DoGood Impact Inc.
```

Для цього не потрібно вручну додавати `| DoGood Impact Inc.` у кожен переклад.

## 8. Основні правила роботи

| Правило                                             | Пояснення                                                                      |
| --------------------------------------------------- | ------------------------------------------------------------------------------ |
| Використовувати `getPageMetadata()`                 | Для публічних сторінок                                                         |
| Використовувати `getPrivateMetadata()`              | Для приватних та службових сторінок                                            |
| Не дублювати тип `LocaleProps`                      | Імпортувати його з `data/metadata.ts`                                          |
| Зберігати переклади в JSON                          | `messages/en/metadata.json`, `messages/de/metadata.json`                       |
| Не задавати canonical приватним сторінкам           | Якщо вони не призначені для індексації                                         |
| Задавати `robots` у спільному layout                | Для всього приватного розділу                                                  |
| Передавати `robots` явно                            | Для окремих сторінок, які потребують `noindex, nofollow`                       |
| Не використовувати Metadata API у Client Components | `metadata` та `generateMetadata()` повинні експортуватися із Server Components |
| Перевіряти динамічні URL                            | Canonical повинен відповідати реальному маршруту                               |

## 9. Чекліст для нової сторінки

Перед завершенням роботи над новою сторінкою перевірити:

- [ ] Визначено, чи є сторінка публічною або приватною.
- [ ] Вибрано правильний helper: `getPageMetadata()` або `getPrivateMetadata()`.
- [ ] Додано `generateMetadata()` у Server Component, якщо потрібні індивідуальні метадані.
- [ ] Додано `title` та `description` у всі мовні JSON-файли.
- [ ] Перевірено canonical для публічних сторінок.
- [ ] Перевірено `robots` для приватних та службових сторінок.
- [ ] Перевірено правильність динамічних URL.
- [ ] Переконанося, що приватні сторінки захищені серверною авторизацією, а не лише `noindex`.

---

**Головний принцип:** метадані формуються централізовано через helper-функції. Публічні сторінки отримують повний набір SEO-метаданих, приватні — локалізовані `title` та `description`, а правила індексації визначаються на рівні відповідного layout або окремої сторінки.
