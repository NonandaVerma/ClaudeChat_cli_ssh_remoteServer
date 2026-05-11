# React Gemma Chat UI

A sleek and modern web-based chat interface designed to interact with a locally running instance of Google's Gemma model. It provides a user-friendly UI to send prompts and receive responses from the AI, leveraging a local server that wraps the model (e.g., via a CLI tool).
This project was created to provide a simple, self-hosted chat experience without relying on external cloud services for the AI model, ensuring privacy and full control over the AI.

##  Features
- **Intuitive Chat Interface:** A clean and simple UI for seamless conversations.
- **Real-time Interaction:** Send prompts and receive responses from your local Gemma model.
- **Responsive Design:** Built with Flowbite and Tailwind CSS for a great experience on any device.
- **Markdown Rendering:** Correctly displays formatted text and code blocks from the model's responses.
- **Terminal View**: Includes an integrated terminal view using Xterm.js.
- **Easy Setup:** Get up and running with just a few commands.

## Architecture Overview
-   **Frontend (This Repository):** A React application built with Vite that provides the chat interface. It communicates with a local API server to send prompts and receive responses.
-   **Backend Service:** The AI model (Gemma) runs on a remote server. A local API server (which this frontend connects to) acts as a bridge, managing an SSH connection to the remote server. On the remote server, users are provided with isolated, user-specific directories to interact with the model via a command-line interface.

This setup ensures that the core AI processing is handled remotely, while the user interacts with a fast and responsive local web interface.

## Tech Stack

- **Framework:** [React](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Routing:** [React Router](https://reactrouter.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Flowbite](https://flowbite.com/)
- **API Communication:** [Axios](https://axios-http.com/)
- **State Management:** [React Redux](https://react-redux.js.org/)
- **Routing:** [React Router DOM](https://reactrouter.com/)
- **Styling:**
    - [Tailwind CSS](https://tailwindcss.com/)
    - [Flowbite](https://flowbite.com/) & [Flowbite React](https://www.flowbite-react.com/)
- **API Communication:**
    - [Axios](https://axios-http.com/) for HTTP requests
    - [Socket.IO Client](https://socket.io/docs/v4/client-api/) for real-time communication
- **Terminal Emulation:** [Xterm.js](https://xtermjs.org/) & [xterm-addon-fit](https://www.npmjs.com/package/xterm-addon-fit)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)

##  Prerequisites

Before you begin, ensure you have the following installed and running:

1.  **Node.js:** Version 18.x or later is recommended.
2.  **Package Manager:** `npm`, `yarn`, or `pnpm`.
3.  **Local Backend API Server:** A locally running server that exposes the model's functionality through an API endpoint. This server is responsible for connecting to the remote Gemma instance or may be a local modal installed in your system

## Getting Started

Follow these steps to get the frontend application running on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/react-gemma-chat.git
cd react-gemma-chat
```

### 2. Install Dependencies

Install the required Node.js packages using your preferred package manager.

```bash
npm install
```

### 3. Configure Environment Variables

This project requires an environment variable to know where to send API requests. Create a `.env` file in the root of the project by copying the example file:

```bash
cp .env.example .env
```

Now, open the `.env` file and update the `VITE_API_BASE_URL` to point to your local model's API endpoint.

```env
# .env
VITE_API_BASE_URL=http://localhost:portnumber
```

### 4. Run the Development Server

Start the Vite development server.

```bash
npm run dev
```

The application will now be running. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:****`).

##  Building for Production

To create a production-ready build of the application, run the following command:

```bash
npm run build
```

This will create a `dist` folder in the project root containing the optimized static assets. You can then serve this `dist` folder with any static file server.

## License

This project is licensed under the MIT License.
