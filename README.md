# Code Explainer AI Assistant with React and OpenAI

A practical React application that explains code snippets using the OpenAI API.

## Features

* **Generative AI:** Integrates with the OpenAI API to provide clear explanations of code.
* **React Hooks:** Utilizes `useState`, `useEffect`, and a custom `useExplainCode` hook for managing state and API calls.
* **Routing:** Uses `react-router-dom` to navigate between the main explainer page and a history page.
* **Server State Management:** Implements `react-query` for efficient and clean handling of API calls, including loading and error states.
* **CRUD-like Functionality:** Simulates Create, Read, Update, and Delete operations for code explanation history using `localStorage`.
* **Type Safety:** Built with TypeScript to ensure a robust codebase.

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
