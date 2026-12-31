# Jokes-Viewer-Application

A React app that shows a random joke and loads a new one on click.

## Live Link

https://jokes-viewer-application-lemon.vercel.app/

## Tech stack

React 19, Vite, Fetch API, FreeAPI

## Features

- Random joke with its number
- Category tags when available
- "Next joke" button
- Loading state

## How it works

1. `useEffect` fetches a joke from the API.
2. The joke is stored with `useState`.
3. Clicking "Next joke" changes the `next` state.
4. Since `next` is in the dependency array, a new joke is fetched.

## Run locally

You need Node.js 22.13+ and pnpm.

```bash
git clone [https://github.com/HiteshChoudhary4554/Jokes-Viewer-Application.git](https://github.com/HiteshChoudhary4554/Jokes-Viewer-Application.git)
cd Jokes-Viewer-Application
pnpm install
pnpm dev
