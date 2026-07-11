# Todo App ReactJS

A responsive todo application built with React, TypeScript, Vite, Tailwind CSS, and DaisyUI.

## Overview

This project is a lightweight task manager with support for:

- Adding and removing todos
- Priority tags: `Urgente`, `Moyenne`, `Basse`
- Filter controls for all and priority-specific tasks
- Bulk completion for selected todos
- Persistent storage with `localStorage`
- Responsive layout for desktop and mobile

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- DaisyUI
- Lucide icons

## Features

- Add a task with priority selection
- Filter tasks by priority or view all tasks
- Select multiple tasks and mark them complete
- Delete individual tasks
- Responsive UI with mobile-friendly form controls
- Local persistence for task data

## Setup

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Open the provided local URL in your browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

- `src/App.tsx` — primary UI and task management logic
- `src/TodoItem.tsx` — reusable todo item component
- `src/index.css` — Tailwind and DaisyUI configuration imports
- `index.html` — application entry HTML
- `package.json` — dependencies and scripts

## Notes

- Todos are saved in browser `localStorage`, so they persist across reloads.
- The UI adapts to different screen sizes using responsive Tailwind classes.
- The app is designed to stay simple and easy to extend.

## License

This project is available under the MIT License.

