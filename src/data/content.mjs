export const SITE_URL = 'https://www.leg15.com';
export const EMAIL = 'ryazhskikh.dima.76@gmail.com';
export const TELEGRAM_URL = 'https://t.me/dimka_ryaz';
export const GITHUB_URL = 'https://github.com/Leg15Coder';
export const CHANNEL_URL = 'https://t.me/leg15world';
export const DIGITAL_GARDEN_NOTES_URL =
  'https://github.com/Leg15Coder/Digital-garden/tree/master/%D0%9F%D0%BE%D0%BB%D0%BD%D1%8B%D0%B5%20%D0%BA%D0%BE%D0%BD%D1%81%D0%BF%D0%B5%D0%BA%D1%82%D1%8B%20%D0%BA%D1%83%D1%80%D1%81%D0%BE%D0%B2';

export const skillsDatabase = {
  math: [
    { nameRu: 'Матанализ', nameEn: 'Calculus', icon: 'fa-wave-square', tone: 'violet' },
    { nameRu: 'Линейная алгебра', nameEn: 'Linear Algebra', icon: 'fa-table-cells-large', tone: 'cyan' },
    { nameRu: 'Теория вероятностей', nameEn: 'Probability Theory', icon: 'fa-dice', tone: 'rose' },
    { nameRu: 'Дифференциальные уравнения', nameEn: 'Differential Equations', icon: 'fa-chart-line', tone: 'amber' },
    { nameRu: 'Матстатистика', nameEn: 'Mathematical Statistics', icon: 'fa-chart-pie', tone: 'emerald' }
  ],
  ml: [
    { nameRu: 'Классические модели', nameEn: 'Classical ML', icon: 'fa-sitemap', tone: 'amber' },
    { nameRu: 'NN: RNN / CNN / Transformers', nameEn: 'NN: RNN / CNN / Transformers', icon: 'fa-brain', tone: 'rose' },
    { nameRu: 'RL', nameEn: 'Reinforcement Learning', icon: 'fa-robot', tone: 'cyan' },
    { nameRu: 'RAG и VDB', nameEn: 'RAG & Vector DBs', icon: 'fa-database', tone: 'violet' },
    { nameRu: 'LLM и мультиагенты', nameEn: 'LLMs & Multi-Agent Systems', icon: 'fa-network-wired', tone: 'emerald' },
    { nameRu: 'Unsupervised learning', nameEn: 'Unsupervised Learning', icon: 'fa-arrows-to-circle', tone: 'orange' }
  ],
  dev: [
    { nameRu: 'Python', nameEn: 'Python', icon: 'fa-brands fa-python', tone: 'cyan' },
    { nameRu: 'FastAPI', nameEn: 'FastAPI', icon: 'fa-bolt', tone: 'emerald' },
    { nameRu: 'Flask', nameEn: 'Flask', icon: 'fa-flask', tone: 'amber' },
    { nameRu: 'Java / Spring', nameEn: 'Java / Spring', icon: 'fa-mug-hot', tone: 'rose' },
    { nameRu: 'C++ STL', nameEn: 'C++ STL', icon: 'fa-code', tone: 'violet' },
    { nameRu: 'Git', nameEn: 'Git', icon: 'fa-code-branch', tone: 'orange' },
    { nameRu: 'Docker', nameEn: 'Docker', icon: 'fa-brands fa-docker', tone: 'cyan' },
    { nameRu: 'Bash', nameEn: 'Bash', icon: 'fa-terminal', tone: 'emerald' }
  ]
};

export const contentByLang = {
  ru: {
    lang: 'ru',
    locale: 'ru_RU',
    canonicalPath: '/',
    altPath: '/en/',
    notesPath: '/notes/',
    notesAltPath: '/en/notes/',
    altLabel: 'EN',
    altAriaLabel: 'Switch to English version',
    ogImage: `${SITE_URL}/og-ru.png`,
    metaTitle: 'Дмитрий Ряжских - Студент ВШПИ МФТИ · ML Engineer',
    metaDescription:
      'Цифровая визитка Дмитрия Ряжских: студент ВШПИ МФТИ, опыт стажировки ML Engineer в Управлении исследований и инноваций Сбера. Проекты в LLM, RAG и мультиагентах, резюме и 13 полных конспектов курсов.',
    name: 'Дмитрий Ряжских',
    role: 'Студент ВШПИ МФТИ · ML Engineer',
    statusBadge: 'Студент ВШПИ МФТИ',
    bio: 'Учусь в ВШПИ МФТИ, преподаю алгоритмы и развиваю проекты в LLM, RAG и мультиагентных системах. За плечами стажировка ML Engineer в Управлении исследований и инноваций Сбера.',
    cvSectionLabel: 'Резюме (CV)',
    cvOpenLabel: 'Открыть CV',
    cvDownloadLabel: 'Скачать PDF',
    cvDownloadFilename: 'Dmitry_Ryazhskikh_CV.pdf',
    contactsLabel: 'Контакты',
    emailLabel: 'Gmail',
    copiedTitle: 'Скопировано в буфер!',
    nav: [
      { href: '#roadmap', label: 'Путь' },
      { href: '#skills', label: 'Навыки' },
      { href: '#interests', label: 'Интересы' },
      { href: '#telegram', label: 'Блог' },
      { href: '/notes/', label: 'Конспекты', isPage: true }
    ],
    scrollCueAria: 'Перейти к хронологии',
    roadmap: {
      eyebrow: 'Хронология развития',
      title: 'Мой путь',
      subtitle: 'От недавней стажировки в Сбере и преподавания в МФТИ - к фундаменту и первым проектам. Нажмите на любую карточку, чтобы увидеть детали и проекты.',
      detailsHint: 'Подробнее',
      projectsLabel: (n) => (n === 1 ? '1 проект' : n < 5 ? `${n} проекта` : `${n} проектов`),
      modalProjectsTitle: 'Проекты и материалы периода',
      modalRepoLabel: 'Открыть на GitHub',
      closeModalAria: 'Закрыть окно',
      events: [
        {
          id: 'm-2026-sber',
          date: 'Август - Декабрь 2026',
          title: 'Стажировка ML Engineer в Сбере',
          description:
            'Стажировка на позиции ML Engineer в Управлении исследований и инноваций Центрального Аппарата Сбера. Работа с LLM, RAG и мультиагентными системами.',
          projects: [
            {
              name: 'FurnitureRecSysWithLLM',
              stack: ['Python', 'LLM', 'RecSys'],
              summary: 'Рекомендательная система для мебельного магазина на базе больших языковых моделей.',
              url: 'https://github.com/Leg15Coder/FurnitureRecSysWithLLM'
            },
            {
              name: 'Digital-garden',
              stack: ['Markdown', 'PDF', 'База знаний'],
              summary: 'Личная база знаний и 13 полных конспектов университетских курсов по математике, ML и CS.',
              url: 'https://github.com/Leg15Coder/Digital-garden'
            }
          ]
        },
        {
          id: 'm-2025-antwars',
          date: '11 Июля 2025',
          title: 'Участие в гейматоне AntWars',
          description:
            'Командная разработка игровой механики и проекта AntWars в сжатые сроки в рамках гейматона.',
          projects: [
            {
              name: 'AntWars',
              stack: ['GameDev', 'Teamwork'],
              summary: 'Соревновательный проект с командной разработкой игровых механик на гейматоне.',
              url: 'https://github.com/Leg15Coder/AntWars'
            }
          ]
        },
        {
          id: 'm-2025-game',
          date: 'Май 2025',
          title: 'Учебная веб-игра (Фронтенд)',
          description:
            'Разработка и успешная защита интерактивной браузерной игры в рамках итогового проекта по курсу фронтенда на 1 курсе МФТИ.',
          projects: [
            {
              name: 'FrontendGame',
              stack: ['JavaScript', 'HTML/CSS'],
              summary: 'Казуальная браузерная игра, созданная как итоговый проект курса фронтенда.',
              url: 'https://github.com/Leg15Coder/FrontendGame'
            }
          ]
        },
        {
          id: 'm-2025-aisd',
          date: 'Февраль 2025 - н. в.',
          title: 'Ассистент по АиСД в МФТИ',
          description:
            'Преподавательская практика в МФТИ: код-ревью и разбор домашних заданий по алгоритмам и структурам данных (Java) у студентов младших курсов.',
          projects: [
            {
              name: 'Algorithms_and_DS',
              stack: ['Java', 'Алгоритмы'],
              summary: 'Решения и учебные материалы по курсу алгоритмов и структур данных.',
              url: 'https://github.com/Leg15Coder/Algorithms_and_DS'
            },
            {
              name: 'WarehouseOptimization',
              stack: ['Python', 'Оптимизация'],
              summary: 'Учебный проект МФТИ по оптимизации складских процессов и логистики.',
              url: 'https://github.com/Leg15Coder/WarehouseOptimization'
            }
          ]
        },
        {
          id: 'm-2024-mipt',
          date: 'Август 2024',
          title: 'Поступление в ВШПИ МФТИ',
          description:
            'Зачисление на бюджет Высшей школы программной инженерии МФТИ. Углублённое изучение математики, алгоритмов, системного программирования и машинного обучения.',
          projects: []
        },
        {
          id: 'm-2024-ege',
          date: 'Июнь 2024',
          title: 'Результаты ЕГЭ (390 баллов)',
          description:
            'Успешная сдача выпускных экзаменов: 100 баллов по профильной математике, 98 по информатике, 98 по физике и 94 по русскому языку.',
          projects: []
        },
        {
          id: 'm-2023-olymp',
          date: 'Май - Декабрь 2023',
          title: 'Олимпиадные достижения',
          description:
            'Призёр заключительного этапа международного фестиваля «ТехноСтрелка» по профилю имитационного моделирования и победитель заключительного этапа физико-математической олимпиады МИЭТ.',
          projects: [
            {
              name: 'Lenina-Raynisa_optimize',
              stack: ['AnyLogic', 'Имитационное моделирование'],
              summary: 'Модель оптимизации дорожного трафика на перекрёстке пр. Ленина и ул. Райниса в Нижнем Новгороде.',
              url: 'https://github.com/Leg15Coder/Lenina-Raynisa_optimize'
            }
          ]
        },
        {
          id: 'm-2023-sport',
          date: 'Июнь 2023 - н. в.',
          title: 'Старт спортивного пути',
          description:
            'Начало регулярных тренировок в тренажёрном зале: системный прогресс, сила, выносливость и дисциплина.',
          projects: []
        },
        {
          id: 'm-2019-quant',
          date: '2019 - 2023',
          title: 'Детский технопарк «Кванториум»',
          description:
            'Дополнительное инженерное образование в «Кванториуме»: первые командные IT-проекты и веб-разработка.',
          projects: [
            {
              name: 'kvant-site',
              stack: ['Python', 'Django'],
              summary: 'Первый веб-сайт с бэкендом на Django для детского технопарка «Кванториум».',
              url: 'https://github.com/Leg15Coder/kvant-site'
            }
          ]
        },
        {
          id: 'm-2013',
          date: 'Сентябрь 2013 - Июнь 2024',
          title: 'Математическая школа №33',
          description:
            '11 лет обучения в ГОУ ЯО СШ №33 им. К. Маркса с углублённым изучением математики в Ярославле и участие в олимпиадах.',
          projects: []
        },
        {
          id: 'm-2006',
          date: 'Апрель 2006',
          title: 'Рождение в Ярославле',
          description: 'Родился 6 апреля 2006 года в Ярославле.',
          projects: []
        }
      ]
    },
    notesTeaser: {
      eyebrow: 'Digital Garden',
      title: 'Конспекты курсов МФТИ',
      description: 'Полные PDF-конспекты по математике, ML и CS вынесены на отдельную вкладку.',
      ctaLabel: 'Открыть вкладку'
    },
    notesPage: {
      metaTitle: 'Конспекты курсов МФТИ - Дмитрий Ряжских',
      metaDescription:
        'Полные PDF-конспекты курсов МФТИ по математике, машинному обучению и Computer Science из репозитория Digital-garden.',
      backToHomeLabel: 'На главную',
      searchPlaceholder: 'Поиск по названию или теме...',
      emptyLabel: 'По выбранному фильтру конспектов не найдено.'
    },
    notes: {
      eyebrow: 'База знаний · Digital Garden',
      title: 'Конспекты курсов',
      subtitle: 'Полные конспекты лекций и семинаров МФТИ в PDF. Можно открыть прямо в браузере или скачать.',
      repoLinkLabel: 'Открыть папку в Digital-garden',
      openPdfLabel: 'Открыть PDF',
      downloadPdfLabel: 'Скачать',
      categories: [
        { id: 'all', label: 'Все' },
        { id: 'math', label: 'Математика' },
        { id: 'ml', label: 'ML' },
        { id: 'cs', label: 'CS' }
      ],
      categoryNames: {
        math: 'Математика',
        ml: 'ML',
        cs: 'CS'
      }
    },
    skills: {
      eyebrow: 'Компетенции',
      title: 'Навыки и технологии',
      fieldAria: 'Интерактивное облако навыков - можно перетаскивать элементы',
      tabs: [
        { id: 'math', label: 'Математика', icon: 'fa-calculator' },
        { id: 'ml', label: 'ML & AI', icon: 'fa-brain' },
        { id: 'dev', label: 'Разработка', icon: 'fa-terminal' }
      ]
    },
    interests: {
      eyebrow: 'Баланс & Фокус',
      title: 'Личные интересы',
      items: [
        {
          icon: 'fa-dumbbell',
          tone: 'rose',
          title: 'Силовой тренинг & Мобильность',
          description:
            'Регулярные тренировки в зале, работа со свободными весами и собственным весом. Спорт развивает целеустремлённость, выносливость и системность, которые помогают в инженерных задачах.',
          tags: ['Силовой тренинг', 'Мобильность', 'Режим']
        },
        {
          icon: 'fa-brain',
          tone: 'purple',
          title: 'Самоанализ & Рефлексия',
          description:
            'Систематическая рефлексия, анализ личной эффективности и оптимизация мышления. Стремление к осознанности, непрерывному обучению и гармонии между работой и развитием.',
          tags: ['Осознанность', 'Систематизация', 'Рефлексия']
        }
      ]
    },
    promo: {
      title: '«Мир Через призму»',
      avatarAlt: 'Аватар Telegram-канала «Мир Через призму»',
      description: 'Мой личный блог, где я делюсь мыслями, инженерным опытом и подходами к жизни.',
      ctaLabel: 'Перейти в канал'
    },
    footer: '© 2026 Дмитрий Ряжских · www.leg15.com'
  },
  en: {
    lang: 'en',
    locale: 'en_US',
    canonicalPath: '/en/',
    altPath: '/',
    notesPath: '/en/notes/',
    notesAltPath: '/notes/',
    altLabel: 'RU',
    altAriaLabel: 'Переключиться на русскоязычную версию',
    ogImage: `${SITE_URL}/og-en.png`,
    metaTitle: 'Dmitry Ryazhskikh - MIPT HSPE Student · ML Engineer',
    metaDescription:
      'Personal website of Dmitry Ryazhskikh: Higher School of Software Engineering (MIPT) student, former ML Engineer Intern at Sber R&I. LLMs, RAG, multi-agent systems, GitHub projects, CV, and 13 full course PDF notes.',
    name: 'Dmitry Ryazhskikh',
    role: 'MIPT HSPE Student · ML Engineer',
    statusBadge: 'MIPT HSPE Student',
    bio: 'Studying at MIPT HSPE, teaching algorithms, and building projects in LLMs, RAG, and multi-agent systems. Previously interned as an ML Engineer at Sber Research & Innovation.',
    cvSectionLabel: 'Curriculum Vitae',
    cvOpenLabel: 'Open CV',
    cvDownloadLabel: 'Download PDF',
    cvDownloadFilename: 'Dmitry_Ryazhskikh_CV.pdf',
    contactsLabel: 'Contacts',
    emailLabel: 'Gmail',
    copiedTitle: 'Copied to clipboard!',
    nav: [
      { href: '#roadmap', label: 'Timeline' },
      { href: '#skills', label: 'Skills' },
      { href: '#interests', label: 'Interests' },
      { href: '#telegram', label: 'Blog' },
      { href: '/en/notes/', label: 'Notes', isPage: true }
    ],
    scrollCueAria: 'Scroll to timeline',
    roadmap: {
      eyebrow: 'Journey & Milestones',
      title: 'My Path',
      subtitle: 'From my recent Sber internship and MIPT teaching to academic foundations and early projects. Click any card to view details and repositories.',
      detailsHint: 'Details',
      projectsLabel: (n) => (n === 1 ? '1 project' : `${n} projects`),
      modalProjectsTitle: 'Projects & Artifacts',
      modalRepoLabel: 'Open on GitHub',
      closeModalAria: 'Close modal',
      events: [
        {
          id: 'm-2026-sber',
          date: 'August - December 2026',
          title: 'ML Engineer Internship at Sber',
          description:
            'Completed an ML Engineer internship in the Research & Innovation Directorate at Sber Headquarters, working on LLM, RAG, and multi-agent systems.',
          projects: [
            {
              name: 'FurnitureRecSysWithLLM',
              stack: ['Python', 'LLM', 'RecSys'],
              summary: 'LLM-powered recommender system for a furniture store.',
              url: 'https://github.com/Leg15Coder/FurnitureRecSysWithLLM'
            },
            {
              name: 'Digital-garden',
              stack: ['Markdown', 'PDF', 'Knowledge Base'],
              summary: 'Personal digital garden and 13 complete university course notes in math, ML, and CS.',
              url: 'https://github.com/Leg15Coder/Digital-garden'
            }
          ]
        },
        {
          id: 'm-2025-antwars',
          date: 'July 11, 2025',
          title: 'AntWars Gameathon',
          description:
            'Team-built game mechanics and the AntWars project during a fast-paced gameathon.',
          projects: [
            {
              name: 'AntWars',
              stack: ['GameDev', 'Teamwork'],
              summary: 'Competitive gameathon project built with a team.',
              url: 'https://github.com/Leg15Coder/AntWars'
            }
          ]
        },
        {
          id: 'm-2025-game',
          date: 'May 2025',
          title: 'Browser Game (Frontend Course)',
          description:
            'Designed and defended an interactive browser game as the final project for the 1st-year MIPT frontend course.',
          projects: [
            {
              name: 'FrontendGame',
              stack: ['JavaScript', 'HTML/CSS'],
              summary: 'Casual browser game created as a university frontend capstone.',
              url: 'https://github.com/Leg15Coder/FrontendGame'
            }
          ]
        },
        {
          id: 'm-2025-aisd',
          date: 'February 2025 - Present',
          title: 'Algorithms & DS Teaching Assistant at MIPT',
          description:
            'Reviewing homework assignments and guiding junior students in Algorithms & Data Structures (Java) at MIPT.',
          projects: [
            {
              name: 'Algorithms_and_DS',
              stack: ['Java', 'Algorithms'],
              summary: 'Course solutions and study materials on algorithms and data structures.',
              url: 'https://github.com/Leg15Coder/Algorithms_and_DS'
            },
            {
              name: 'WarehouseOptimization',
              stack: ['Python', 'Optimization'],
              summary: 'MIPT project focused on warehouse operations optimization.',
              url: 'https://github.com/Leg15Coder/WarehouseOptimization'
            }
          ]
        },
        {
          id: 'm-2024-mipt',
          date: 'August 2024',
          title: 'Enrolled at MIPT HSPE',
          description:
            'Admitted on a full state scholarship to the Higher School of Software Engineering at MIPT.',
          projects: []
        },
        {
          id: 'm-2024-ege',
          date: 'June 2024',
          title: 'Unified State Exam (390 / 400)',
          description:
            'Scored 100 in Mathematics, 98 in Computer Science, 98 in Physics, and 94 in Russian.',
          projects: []
        },
        {
          id: 'm-2023-olymp',
          date: 'May - December 2023',
          title: 'Olympiad Awards',
          description:
            'Prize-winner at the TechnoStrelka international festival (simulation modeling) and winner of the MIET Physics & Math Olympiad.',
          projects: [
            {
              name: 'Lenina-Raynisa_optimize',
              stack: ['AnyLogic', 'Simulation'],
              summary: 'Traffic intersection optimization model built with AnyLogic simulation tools.',
              url: 'https://github.com/Leg15Coder/Lenina-Raynisa_optimize'
            }
          ]
        },
        {
          id: 'm-2023-sport',
          date: 'June 2023 - Present',
          title: 'Strength Training Journey',
          description:
            'Started consistent gym training focused on strength, endurance, mobility, and discipline.',
          projects: []
        },
        {
          id: 'm-2019-quant',
          date: '2019 - 2023',
          title: 'Quantorium Technopark',
          description:
            'Extracurricular engineering and IT education: first team projects and web development.',
          projects: [
            {
              name: 'kvant-site',
              stack: ['Python', 'Django'],
              summary: 'First full-stack Django website built for the Quantorium technopark.',
              url: 'https://github.com/Leg15Coder/kvant-site'
            }
          ]
        },
        {
          id: 'm-2013',
          date: 'September 2013 - June 2024',
          title: 'Math School No. 33',
          description:
            '11 years of advanced mathematics schooling in Yaroslavl and active participation in academic olympiads.',
          projects: []
        },
        {
          id: 'm-2006',
          date: 'April 2006',
          title: 'Born in Yaroslavl',
          description: 'Born on April 6, 2006 in Yaroslavl, Russia.',
          projects: []
        }
      ]
    },
    notesTeaser: {
      eyebrow: 'Digital Garden',
      title: 'MIPT Course Notes',
      description: 'Full PDF lecture notes on mathematics, ML, and CS live in a dedicated tab.',
      ctaLabel: 'Open Notes Tab'
    },
    notesPage: {
      metaTitle: 'MIPT Course Notes - Dmitry Ryazhskikh',
      metaDescription:
        'Complete PDF lecture and seminar notes on mathematics, machine learning, and computer science from Digital-garden.',
      backToHomeLabel: 'Back to Home',
      searchPlaceholder: 'Search by title or topic...',
      emptyLabel: 'No course notes match the current filter.'
    },
    notes: {
      eyebrow: 'Knowledge Base · Digital Garden',
      title: 'Course Notes',
      subtitle: 'Complete MIPT lecture and seminar notes in PDF. Open directly in your browser or download.',
      repoLinkLabel: 'Open folder in Digital-garden',
      openPdfLabel: 'Open PDF',
      downloadPdfLabel: 'Download',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'math', label: 'Math' },
        { id: 'ml', label: 'ML' },
        { id: 'cs', label: 'CS' }
      ],
      categoryNames: {
        math: 'Math',
        ml: 'ML',
        cs: 'CS'
      }
    },
    skills: {
      eyebrow: 'Competencies',
      title: 'Skills & Technologies',
      fieldAria: 'Interactive skill orbs - drag to interact',
      tabs: [
        { id: 'math', label: 'Mathematics', icon: 'fa-calculator' },
        { id: 'ml', label: 'ML & AI', icon: 'fa-brain' },
        { id: 'dev', label: 'Engineering', icon: 'fa-terminal' }
      ]
    },
    interests: {
      eyebrow: 'Balance & Focus',
      title: 'Personal Interests',
      items: [
        {
          icon: 'fa-dumbbell',
          tone: 'rose',
          title: 'Strength Training & Mobility',
          description:
            'Consistent gym sessions with free weights and bodyweight training. Athletics builds focus, stamina, and a systematic mindset that carry over into engineering.',
          tags: ['Strength', 'Mobility', 'Routine']
        },
        {
          icon: 'fa-brain',
          tone: 'purple',
          title: 'Self-Analysis & Reflection',
          description:
            'Structured reflection, personal effectiveness tracking, and continuous learning to balance deep technical work with long-term growth.',
          tags: ['Mindfulness', 'Systems', 'Reflection']
        }
      ]
    },
    promo: {
      title: '"World Through a Prism"',
      avatarAlt: 'Avatar of Telegram channel World Through a Prism',
      description: 'My personal Telegram blog where I share ideas, engineering notes, and perspectives on life.',
      ctaLabel: 'Open Channel'
    },
    footer: '© 2026 Dmitry Ryazhskikh · www.leg15.com'
  }
};
