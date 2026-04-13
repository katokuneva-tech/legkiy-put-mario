# Лёгкий Путь — Mario Edition

8-bit интерактивная книга для отказа от курения по методу Аллана Карра.

## Что внутри

- **Next.js 16** + App Router + static export
- **Tailwind CSS v4** + кастомная тема (пиксельный стиль Super Mario)
- **Framer Motion** — анимации и переходы
- **canvas-confetti** — финальное празднование
- **TypeScript**, **localStorage** (без бэкенда)
- Персонализация по триггерам: стресс / скука / оба
- Шрифт Press Start 2P (пиксельный)

## Структура

```
src/
├── app/
│   ├── layout.tsx          # Шрифты, мета
│   ├── page.tsx            # Обложка (Mario стиль)
│   ├── globals.css         # Вся стилизация
│   ├── quiz/page.tsx       # Квиз триггеров
│   ├── chapters/[id]/
│   │   ├── page.tsx        # SSG wrapper (generateStaticParams)
│   │   └── ChapterClient.tsx  # Клиент-компонент глав
│   └── finale/page.tsx     # Финал с конфетти
├── content/chapters.ts     # Весь контент глав
├── components/
│   ├── ui/ProgressBar.tsx
│   └── chapters/           # Интерактивы
│       ├── MythShatter.tsx
│       ├── BreathingExercise.tsx
│       ├── StressToolkit.tsx
│       ├── ActivityDeck.tsx
│       └── HealingTimeline.tsx
└── lib/
    ├── store.ts            # localStorage wrapper
    └── types.ts            # TypeScript типы
```

## Быстрый старт

```bash
npm install
npm run dev
```

Открыть http://localhost:3000/legkiy-put

## Деплой на GitHub Pages

### 1. Создай репозиторий на GitHub

Например: `legkiy-put-mario`

### 2. Измени basePath в `next.config.ts`

Замени `"/legkiy-put"` на имя твоего репозитория:

```ts
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/legkiy-put-mario",  // <-- имя репозитория
  images: { unoptimized: true },
};
```

### 3. Инициализируй git и запушь

```bash
cd /Users/e.okuneva/Desktop/legkiy-put-mario
git init
git add -A
git commit -m "Initial commit: Mario edition"
git remote add origin https://github.com/YOUR_USERNAME/legkiy-put-mario.git
git branch -M main
git push -u origin main
```

### 4. Включи GitHub Pages

- Зайди в Settings > Pages
- Source: **GitHub Actions**
- Деплой запустится автоматически (`.github/workflows/pages.yml` уже настроен)

### 5. Готово

Сайт будет на: `https://YOUR_USERNAME.github.io/legkiy-put-mario/`

## Как сделать всё через Claude Code

Открой Claude Code в папке `legkiy-put-mario` и скажи:

```
Создай git-репозиторий, закоммить всё и задеплой на GitHub Pages.
Имя репозитория: legkiy-put-mario
```

Claude Code сделает:
1. `git init` + первый коммит
2. Создаст репозиторий через `gh repo create`
3. Запушит код
4. Включит Pages
