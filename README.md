# TravelTrucks — Camper Rental

[Українська версія](#traveltrucks--оренда-кемперів) | [English version](#traveltrucks--camper-rental-1)

---

# TravelTrucks — оренда кемперів

## Про проєкт

TravelTrucks — це frontend частина вебзастосунку для компанії, яка займається орендою кемперів. Користувач може переглянути каталог кемперів, відфільтрувати його, відкрити детальну інформацію про кемпер і надіслати запит на бронювання.

Frontend взаємодіє з backend через REST API, забезпечуючи динамічне відображення даних та взаємодію користувача із системою.

Мета проєкту — створити зручний інтерфейс для пошуку та бронювання кемперів відповідно до макета в Figma.

## Репозиторій і backend

- Frontend: [Camper-Project](https://github.com/Dory-kr/Camper-Project)
- Backend API: https://campers-api.goit.study
- Документація API (Swagger UI): https://campers-api.goit.study/docs

## Основні технології

- **Next.js 16** (App Router) — React-фреймворк для створення вебзастосунків.
- **React 19** — бібліотека для побудови користувацьких інтерфейсів.
- **TypeScript** — типізована надбудова над JavaScript.
- **TanStack Query** — отримання, кешування та синхронізація серверних даних (`useInfiniteQuery` для пагінації).
- **Axios** — виконання HTTP-запитів до API.
- **Swiper** — галерея зображень зі свайпом та мініатюрами.
- **React Icons** — іконки.
- **React Hot Toast** — сповіщення.
- **CSS** — власні стилі (без UI-бібліотек).
- **ESLint** — перевірка якості коду.

## Основний функціонал

- **Головна сторінка** з банером і кнопкою **View Now**, що веде до каталогу.
- **Каталог кемперів** із фільтрацією на бекенді (query-параметри): за локацією, типом кузова, типом двигуна та трансмісією (по одному варіанту в кожній групі), кнопки **Search** і **Clear filters**.
- **Пагінація Load more**: довантаження ще 4 карток із урахуванням активних фільтрів.
- **Картка кемпера** з кнопкою **Show more**, що відкриває деталі в новій вкладці.
- **Сторінка деталей**: повна інформація про кемпер, галерея зображень (Swiper) зі свайпом, відгуки з п'ятизірковою оцінкою, форма бронювання.
- **Форма бронювання** з валідацією: ім'я (латиниця або кирилиця), email у форматі `example@gmail.com`, зведення введених даних до єдиного регістру, сповіщення про успішне надсилання.
- **Індикатор завантаження** під час асинхронних запитів і окремий екран, якщо кемперів не знайдено.
- Кнопка **Back** на сторінці деталей для повернення до каталогу.

## Демо

Frontend розгорнутий на платформі Vercel: **camper-project.vercel.app**.

## Як запустити проєкт локально

### Необхідні інструменти

Перед запуском переконайтеся, що у вас встановлені:

- Node.js
- npm
- Git

### Встановлення

1. Клонуйте репозиторій:

   **git clone https://github.com/Dory-kr/Camper-Project.git**

2. Перейдіть до директорії проєкту:

   **cd Camper-Project**

3. Встановіть залежності:

   **npm install**

4. За потреби створіть файл `.env` за зразком `.env.example` і вкажіть адресу backend API (за замовчуванням використовується `https://campers-api.goit.study`):

   **NEXT_PUBLIC_API_URL=https://campers-api.goit.study**

5. Запустіть сервер розробки:

   **npm run dev**

6. Відкрийте застосунок у браузері: [http://localhost:3000](http://localhost:3000)

### Доступні команди

| Команда         | Опис                           |
| --------------- | ------------------------------ |
| `npm run dev`   | Запуск у режимі розробки       |
| `npm run build` | Створення production-збірки    |
| `npm start`     | Запуск production-версії       |
| `npm run lint`  | Перевірка коду ESLint          |

## Розгортання (Deployment)

Frontend розгортається за допомогою Vercel:

1. Створіть проєкт на Vercel.
2. Підключіть GitHub-репозиторій.
3. Виберіть **Next.js** як Framework Preset.
4. За потреби додайте змінну середовища `NEXT_PUBLIC_API_URL`.
5. Запустіть Deployment.

Vercel автоматично створюватиме нове розгортання після оновлення підключеної гілки GitHub.

## Структура проєкту
```text
Camper-Project/
├── public/
│   └── hero.jpg                  # Фон банера
├── src/
│   ├── app/
│   │   ├── catalog/
│   │   │   ├── [camperId]/
│   │   │   │   └── page.tsx      # Сторінка деталей кемпера
│   │   │   └── page.tsx          # Сторінка каталогу
│   │   ├── globals.css           # Глобальні стилі
│   │   ├── layout.tsx            # Кореневий макет і шрифт
│   │   ├── page.tsx              # Головна сторінка
│   │   └── providers.tsx         # Провайдери (React Query, сповіщення)
│   ├── components/
│   │   ├── BookingForm.tsx       # Форма бронювання
│   │   ├── CamperCard.tsx        # Картка кемпера
│   │   ├── CamperDetails.tsx     # Деталі кемпера
│   │   ├── CatalogView.tsx       # Каталог: фільтри та пагінація
│   │   ├── EmptyState.tsx        # Екран «кемперів не знайдено»
│   │   ├── Features.tsx          # Бейджі характеристик
│   │   ├── FiltersPanel.tsx      # Панель фільтрів
│   │   ├── Gallery.tsx           # Галерея зображень (Swiper)
│   │   ├── Header.tsx            # Шапка з навігацією
│   │   ├── Loader.tsx            # Індикатор завантаження
│   │   └── Rating.tsx            # Зірки рейтингу
│   └── lib/
│       ├── api.ts                # Запити до API
│       ├── labels.ts             # Підписи та допоміжні функції
│       └── types.ts              # TypeScript типи
├── .env.example
├── .gitignore
├── next.config.ts                # Конфігурація Next.js
├── package.json                  # Залежності та команди
├── README.md
└── tsconfig.json                 # Конфігурація TypeScript
```

## Автор

**[GitHub](https://github.com/Dory-kr/) 
[LinkedIn](https://www.linkedin.com/in/daria-pozniakova-22b432435/)**

## Ліцензія

Проєкт розроблений з навчальною метою.

---

# TravelTrucks — Camper Rental

## About the Project

TravelTrucks is the frontend part of a web application for a camper rental company. Users can browse the camper catalog, filter it, open detailed information about a camper and send a booking request.

The frontend communicates with the backend through a REST API, providing dynamic data rendering and user interaction.

Project goal: to create a convenient interface for searching and booking campers according to the Figma design.

## Repository and Backend

- Frontend: [Camper-Project](https://github.com/Dory-kr/Camper-Project)
- Backend API: https://campers-api.goit.study
- API documentation (Swagger UI): https://campers-api.goit.study/docs

## Technologies

- **Next.js 16** (App Router) — React framework for building web applications.
- **React 19** — library for building user interfaces.
- **TypeScript** — typed superset of JavaScript.
- **TanStack Query** — server-state fetching, caching and synchronization (`useInfiniteQuery` for pagination).
- **Axios** — HTTP client for API requests.
- **Swiper** — image gallery with swipe and thumbnails.
- **React Icons** — icons.
- **React Hot Toast** — notifications.
- **CSS** — custom styles (no UI libraries).
- **ESLint** — code quality and linting.

## Main Features

- **Home page** with a banner and a **View Now** button leading to the catalog.
- **Camper catalog** with backend filtering (query parameters): by location, vehicle type, engine and transmission (one option per group), with **Search** and **Clear filters** buttons.
- **Load more pagination**: loads 4 more cards, respecting the active filters.
- **Camper card** with a **Show more** button that opens the details in a new tab.
- **Details page**: full camper information, a Swiper image gallery with swipe support, reviews with a five-star rating, a booking form.
- **Booking form** with validation: name (Latin or Cyrillic), email in the `example@gmail.com` format, input normalized to a single letter case, success notification after sending.
- **Loader** during asynchronous requests and a separate screen when no campers are found.
- **Back** button on the details page to return to the catalog.

## Live Demo

The frontend is deployed on Vercel: **camper-project.vercel.app**.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   **git clone https://github.com/Dory-kr/Camper-Project.git**

2. Navigate to the project directory:

   **cd Camper-Project**

3. Install dependencies:
   **npm install**

4. If required, create a `.env` file based on `.env.example` and set the backend API URL (`https://campers-api.goit.study` is used by default):

  **NEXT_PUBLIC_API_URL=https://campers-api.goit.study**
 

5. Start the development server:

  **npm run dev**

6. Open the application in your browser: [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Start the development server   |
| `npm run build` | Create a production build      |
| `npm start`     | Start the production server    |
| `npm run lint`  | Run ESLint checks              |

## Deployment

The frontend is deployed using Vercel:

1. Create a project on Vercel.
2. Connect your GitHub repository.
3. Select **Next.js** as the Framework Preset.
4. Add the `NEXT_PUBLIC_API_URL` environment variable if needed.
5. Deploy the application.

Vercel automatically creates a new deployment whenever the connected GitHub branch is updated.

## Project Structure

```text
Camper-Project/
├── public/
│   └── hero.jpg                  # Hero background
├── src/
│   ├── app/
│   │   ├── catalog/
│   │   │   ├── [camperId]/
│   │   │   │   └── page.tsx      # Camper details page
│   │   │   └── page.tsx          # Catalog page
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout and font
│   │   ├── page.tsx              # Home page
│   │   └── providers.tsx         # Providers
│   ├── components/
│   │   ├── BookingForm.tsx       # Booking form
│   │   ├── CamperCard.tsx        # Camper card
│   │   ├── CamperDetails.tsx     # Camper details
│   │   ├── CatalogView.tsx       # Catalog
│   │   ├── EmptyState.tsx        # "No campers found"
│   │   ├── Features.tsx          # Feature badges
│   │   ├── FiltersPanel.tsx      # Filters panel
│   │   ├── Gallery.tsx           # Image gallery
│   │   ├── Header.tsx            # Header
│   │   ├── Loader.tsx            # Loader
│   │   └── Rating.tsx            # Rating stars
│   └── lib/
│       ├── api.ts                # API requests
│       ├── labels.ts             # Helper functions
│       └── types.ts              # TypeScript types
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── README.md
└── tsconfig.json
```


## Author

**[GitHub](https://github.com/Dory-kr/)
[LinkedIn](https://www.linkedin.com/in/daria-pozniakova-22b432435/)**

## License

This project was developed for educational purposes.
