# Code Explainer AI Assistant with React and OpenAI

A practical React application that explains code snippets using the OpenAI API.

## Key Features of the AI Assistant

* **Configurable AI Persona:** Tailor the AI's response by choosing a specific role, such as a "Senior Engineer," a "Technical Writer," or a "Beginner Teacher." This allows you to get explanations that match your expertise level and professional needs.
* **Adjustable Verbosity:** Control the length and detail of the explanation by selecting "Concise" for quick summaries or "Detailed" for in-depth, line-by-line breakdowns.
* **Targeted Focus:** Direct the AI's attention to specific aspects of the code, such as identifying potential bugs, suggesting performance improvements, or providing a general overview.

## How it's Built

This application is built with a modern React stack, showcasing best practices in web development:

* **React Hooks:** Uses `useState`, `useEffect`, and custom hooks (`useExplainCode`) for efficient state management and reusable logic.
* **Server State Management:** Implements `@tanstack/react-query` to handle API calls with built-in caching, loading states, and error handling.
* **Routing:** Utilizes `react-router-dom` to create a seamless single-page application experience.
* **Local Storage Integration:** Simulates a backend with a CRUD-like functionality for saving and managing code explanation history in the browser's `localStorage`.
* **TypeScript:** Ensures a robust and type-safe codebase, catching errors at compile time.
* **User Experience:** Includes a visual loader to indicate when the AI is processing the request, providing clear feedback to the user.


## Getting Started

### Prerequisites

* Node.js (v18 or higher recommended)
* An OpenAI API Key

### Installation

1.  Clone the repository:
    ```bash
    git clone <your_github_repo_url>
    cd generative-ai-app
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Configuration

1.  Create a `.env.local` file in the root of the project.
2.  Add your OpenAI API key to the file:
    ```
    VITE_OPENAI_API_KEY=your_openai_api_key_here
    ```

### Running the App

```bash
npm run dev
