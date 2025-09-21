# Project: Меню навигации для сайта гоночного такси

## Theme name: Маршрутизация на React Router

## Public

[![CI](https://github.com/NMYurchenko-max/nmy-ra-menu/actions/workflows/web.yml/badge.svg)](https://github.com/NMYurchenko-max/nmy-ra-menu/actions/workflows/web.yml)

[🚗💨-приложение](https://nmyurchenko-max.github.io/nmy-ra-menu/)

## Description task

[Netology.Task](https://github.com/netology-code/ra16-homeworks/tree/ra-51/router/menu)

### Structure

```plaintext
project/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├── App.css                   # стили для компонентов (menu, article, page)
   ├── App.tsx                   # точка входа приложения с роутингом
   ├── main.tsx                  # точка входа Vite
   ├── index.css                 # глобальные стили (html, body, media queries)
   └── components/
       ├── Menu.tsx              # навигационное меню с активным пунктом
       ├── HomePage.tsx          # главная страница
       ├── DriftPage.tsx         # страница дрифт-такси
       ├── TimeAttackPage.tsx    # страница time attack
       └── ForzaPage.tsx         # страница forza karting
```

Компоненты вынесены в отдельные файлы.

### Requirements

Необходимо реализовать меню для сайта гоночного такси с пунктами «Главная», 
«Дрифт-такси», «Time Attack» и «Forza Karting». 
При переходе на страницу соответствующий пункт меню должен подсветиться.

### Implementation

Компонент должен создавать HTML-разметку вида:
```html
<nav class="menu">
  <a class="menu__item" href="/">Главная</a>
  <a class="menu__item" href="/drift">Дрифт-такси</a>
  <a class="menu__item" href="/timeattack">Time Attack</a>
  <a class="menu__item" href="/forza">Forza Karting</a>
</nav>
```
Активный пункт меню помечается классом `menu__item-active`.

### Solution

Реализован компонент `Menu` с использованием React Router. 
Активный пункт меню определяется с помощью хука `useLocation()` и помечается классом `menu__item-active`.

#### Components

- **Menu.tsx** - навигационное меню с подсветкой активного пункта
- **HomePage.tsx** - главная страница с описанием гоночного такси
- **DriftPage.tsx** - страница с информацией о дрифт-такси
- **TimeAttackPage.tsx** - страница с описанием гонок Time Attack
- **ForzaPage.tsx** - страница с информацией о Forza Karting

#### Methods/ tools

- React Router v7 для навигации
- TypeScript для типизации
- CSS модули для стилизации
- Vite как инструмент сборки

## Usage this project

Clone this repository

```bash
git clone https://github.com/NMYurchenko-max/nmy-ra-menu.git
```

Install dependencies

```bash
yarn install
```

Start the development server

```bash
yarn dev
```

Build for production

```bash
yarn build
```

## Author

copyright (c) 2025 N.Yurchenko

[ISC License](LICENSE)

[NMYurchenko-max](https://github.com/NMYurchenko-max)
