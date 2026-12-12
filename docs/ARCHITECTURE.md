# Архитектура сайта-визитки `leg15-site`

## Назначение и цели
Сайт `www.leg15.com` представляет собой личную цифровую визитку Дмитрия Ряжских (ML Engineer / студент ВШПИ МФТИ). Главная архитектурная цель - совместить быструю, полностью индексируемую статическую разметку (SSG) с лёгким интерактивным интерфейсом (перетаскиваемые навыки, горизонтальная хронология, стеклянные модальные карточки проектов, фильтр конспектов).

## Компоненты системы

```plantuml
@startuml
actor "Посетитель / Бот" as User
cloud "Cloudflare Edge\n(SSL Full strict + leg15.com -> www)" as CF
node "vps-us-1 (<DEPLOY_HOST>)" {
  component "Caddy\n(/var/www/html)" as Caddy
  folder "Статика dist/" {
    file "index.html (RU)"
    file "en/index.html (EN)"
    file "404.html"
    file "cv.pdf, og-*.png"
    file "assets/styles.css, main.js"
  }
  folder "notes/ (~47 МБ)" {
    file "13 PDF конспектов\nиз Digital-garden"
  }
}
cloud "GitHub (Leg15Coder/Digital-garden)" as GH

User --> CF : HTTPS
CF --> Caddy : HTTPS (Full strict)
Caddy --> "Статика dist/"
Caddy --> "notes/ (~47 МБ)"
GH ..> "notes/ (~47 МБ)" : sync-notes.mjs / curl
@enduml
```

## Слои исходного кода (`src/`)
- `src/data/content.mjs` - структурированное содержимое RU/EN версий (контакты, профиль, обратная хронология с привязанными проектами, навыки, интересы).
- `src/data/notes.json` - манифест 13 PDF-конспектов из `Leg15Coder/Digital-garden` (категория, slug, размеры, описания RU/EN).
- `src/templates/page.mjs` - серверный генератор полного HTML для `/`, `/en/` и `/404.html`, включая SEO/Open Graph мета-теги и JSON-LD `Person`.
- `src/styles/input.css` - исходник стилей Tailwind CSS, glassmorphism-модалок, таймлайна и анимаций (`prefers-reduced-motion`).
- `src/client/main.js` - прогрессивная клиентская логика: фон supernova, scroll-reveal, модальные окна, фильтр конспектов, физика орбов навыков, копирование почты.
- `src/build.mjs` - сборщик `dist/`, который рендерит HTML, генерирует `robots.txt` и `sitemap.xml`, копирует `public/` и компилирует Tailwind CLI.
