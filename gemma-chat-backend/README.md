# Gemma Chat Backend

This project is the backend server for a real-time chat application designed to interface with a Gemma large language model (LLM) running on a remote server. It provides a WebSocket-based API for a chat frontend to connect to, enabling users to have interactive conversations with the AI model.

## About The Project

The core purpose of this backend is to act as a bridge between a web-based chat client and a local instance of the Gemma LLM. It's built with Node.js and is perfect for personal projects or prototypes where you want to create a custom chat experience powered by a model running on your own machine.

## Features

-   **Real-time Communication**: Utilizes WebSockets for instant, bidirectional message passing between the client and server.
-   **Remote LLM Integration**: Securely connects to a remote server via SSH to interact with the Gemma model.
-   **Scalable Foundation**: Built with popular and robust Node.js libraries, making it easy to extend.
-   **Developer-Friendly**: Includes features like hot-reloading for a smooth development workflow.

## How It Works

The backend is built with Node.js and uses Express for handling HTTP requests and Socket.IO for WebSocket connections. When a user sends a message from the chat frontend, the server receives it via a WebSocket event. This message is then forwarded to the Gemma model for processing.

A unique aspect of this project is its interaction with the model, which is hosted on a remote server. The backend uses the `ssh2` library to establish a secure shell connection to this server. This allows the backend to either forward requests through an SSH tunnel to the model's API endpoint or to directly execute a command-line interface (CLI) that wraps the model. The model's response is then streamed back to the server, which in turn sends it back to the correct user on the frontend via the WebSocket connection.

## Tech Stack

This project relies on several key Node.js packages:

*   **[Node.js](https://nodejs.org/)**: The JavaScript runtime environment.
*   **[Express](https://expressjs.com/)**: A minimal and flexible Node.js web application framework. (Assumed, as it's common with Socket.IO)
*   **[Socket.IO](https://socket.io/)**: Enables real-time, bidirectional and event-based communication for the chat functionality. (Inferred from `engine.io`)
*   **Axios**: A promise-based HTTP client used to communicate with the local LLM's API.
*   **Express**: A minimal and flexible Node.js web application framework for handling HTTP requests.
*   **Socket.IO**: Enables real-time, bidirectional and event-based communication for the chat functionality.
*   **CORS**: A Node.js package for providing a Connect/Express middleware that can be used to enable Cross-Origin Resource Sharing.
*   **Axios**: A promise-based HTTP client used to communicate with the LLM's API endpoint.
*   **ssh2**: An SSH2 client module for Node.js, used to securely connect and interact with the remote server hosting the Gemma model.
*   **ws**: A high-performance WebSocket implementation for Node.js, used as a dependency by Socket.IO.
*   **Dotenv**: A module to load environment variables from a `.env` file.
*   **Nodemon**: A utility that monitors for any changes in your source and automatically restarts your server. Used for development.

## Prerequisites

Before you begin, ensure you have the following installed and running:
*   Node.js (v18.x or later is recommended)
*   `npm` or `yarn` package manager
*   A remote server with SSH access where the Gemma model is installed and running.

## Getting Started

Follow these steps to get your development environment set up.

### 1. Clone the repository

```sh
git clone <your-repository-url>
cd gemma-chat-backend
```

### 2. Install Dependencies

```sh
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root of the project. This file will hold your configuration secrets and settings.

```ini
# .env

# Server Configuration
PORT=your_backend_port

# Local Gemma Model API Endpoint: This is the URL where the backend can send requests to your local model.
GEMMA_API_ENDPOINT=http://localhost:****/v1/chat/completions
# Remote Server SSH Credentials: Used to connect to the server where the Gemma model is running.
SSH_HOST=your_remote_server_ip
SSH_PORT=portNumber
SSH_USERNAME=your_ssh_username
# Use either a password or a private key file path. Do not use both.
SSH_PASSWORD=your_ssh_password
# SSH_PRIVATE_KEY_PATH=/path/to/your/private/key

# Gemma Model API Endpoint: This is the URL where the backend can send requests to your model. This might be a local port forwarded from the remote server via SSH.
GEMMA_API_ENDPOINT=http://localhost:your_model_port/v1/chat/completions
```

### 4. Running the Application

**For Development:**

To run the server in development mode with hot-reloading enabled via `nodemon`:

```sh
npm run dev
```

**For Production:**

To run the server in a production environment:

```sh
npm start
```

## WebSocket API

The server communicates with the client over WebSockets. Here are the main events:

*   **`connection`**: Fired when a client successfully connects to the server.
*   **`chat message` (client to server)**: The event a client should emit to send a message to the LLM. The payload should be the user's message as a string.
*   **`chat response` (server to client)**: The event the server emits to send the LLM's response back to the client.


