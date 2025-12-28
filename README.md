# AI Startup Factory

Turn a one-line startup idea into an investor-ready package in minutes.

## Features
- **AI Generation**: Powered by Mistral 7B via Hugging Face.
- **Visualizations**: System Architecture & Database Schema (React Flow).
- **Pitch Deck**: 8-slide investor deck.
- **UI Mockup**: HTML/Tailwind mockup preview.
- **Market Research**: TAM/SAM/SOM and Competitor Analysis.

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Copy `.env.example` to `.env` and fill in your keys:
    - `HF_API_KEY`: Hugging Face API Key (Read access).
    - `DATABASE_URL`: PostgreSQL connection string.

3.  **Database Setup**:
    ```bash
    npx prisma generate
    npx prisma db push
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

## Tech Stack
- Next.js 14
- Tailwind CSS
- Prisma
- React Flow
- Zod
- Lucide React
