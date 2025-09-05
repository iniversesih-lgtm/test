# EcoAction

EcoAction is a gamified environmental education platform aimed at promoting ecological awareness and personal responsibility.

## Features

- **Personal Eco-Profile**: Dashboard for users to track their progress, including eco-score, completed quests, and environmental impact statistics.
- **Daily Eco-Tips**: AI-powered, personalized daily tips to encourage sustainable habits.
- **Localized Eco-Quests**: Interactive, location-specific challenges focused on regional environmental issues.
- **Rewards System**: Earn points and badges for completing quests.
- **Leaderboard**: Compete with others on local and global leaderboards.

## Architecture

This is a Next.js application built with the App Router, leveraging Server Components for performance.

- **Frontend**: Next.js with React, TypeScript, and Tailwind CSS for styling. Components from `shadcn/ui` are used for the UI.
- **AI**: Google's Gemini model via Genkit for generating personalized eco-tips. The flow is defined in `src/ai/flows/personalized-eco-tips.ts`.
- **Layout**: A responsive sidebar navigation layout is used for consistency across the application.
- **Data**: The application currently uses mock data located in `src/lib/data.ts`.

## Getting Started

To get started with development:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Project Structure

- `src/app/`: Contains all the pages of the application, following the Next.js App Router structure.
- `src/components/`: Shared React components.
  - `ui/`: UI components from `shadcn/ui`.
  - `dashboard/`, `quests/`, etc.: Feature-specific components.
- `src/lib/`: Utility functions, type definitions, and mock data.
- `src/ai/`: Contains the GenAI flows and configuration.
- `public/`: Static assets.
