# Тестирование сайта `leg15-site`

## Автоматические тесты (локально)
Запуск модульных проверок сборки:
```bash
npm run build
npm test
```

Проверяются:
- наличие всех выходных файлов в `dist/` (`index.html`, `en/index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `cv.pdf`, `og-ru.png`, `og-en.png`, `assets/styles.css`, `assets/main.js`, `assets/channel-avatar.jpg`);
- отсутствие `cdn.tailwindcss.com` и наличие скомпилированного `/assets/styles.css`;
- наличие мета-тегов `description`, `og:image`, `hreflang`;
- обратный хронологический порядок событий (от Сбера к рождению);
- наличие 13 уникальных конспектов в `src/data/notes.json` во всех трёх категориях (`math`, `ml`, `cs`).

## Сценарии проверки развёрнутого сайта

### Позитивные сценарии
1. `GET https://www.leg15.com/` -> `200`, `lang="ru"`, присутствуют резюме, хронология, конспекты и мета-теги.
2. `GET https://www.leg15.com/en/` -> `200`, `lang="en"`, английская версия.
3. `GET https://www.leg15.com/cv.pdf` -> `200`, `application/pdf`.
4. `GET https://www.leg15.com/notes/intro-to-ml.pdf` -> `200`, `application/pdf`.
5. `GET https://www.leg15.com/robots.txt` и `sitemap.xml` -> `200`, корректный текст/XML.

### Негативные сценарии
1. `GET https://www.leg15.com/nonexistent-check` -> `404` (а не `200` с главной страницей).
2. `GET https://leg15.com/` -> `301` редирект на `https://www.leg15.com/`.
