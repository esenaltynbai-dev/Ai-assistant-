# AI Assistant

A responsive AI chat website built with **HTML, CSS, JavaScript, Node.js, Express, and the OpenAI API**.

## Features

- Clean, responsive chat interface
- AI responses through a server-side API
- Conversation context for recent messages
- Suggested starter prompts
- New chat button
- Connection status indicator
- API key kept on the server (not exposed in browser code)

## Requirements

- Node.js 18 or newer
- An OpenAI API key with API access and available billing/credits

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/ai-assistant.git
   cd ai-assistant
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and replace `your_api_key_here` with your own API key.

   **Never commit or share your `.env` file or API key.** The `.gitignore` file already excludes `.env`.

5. Start the server:

   ```bash
   npm start
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## Configuration

| Variable | Description | Default |
|---|---|---|
| `OPENAI_API_KEY` | API key used by the server | Required |
| `OPENAI_MODEL` | Model name for chat responses | `gpt-4o-mini` |
| `PORT` | Local server port | `3000` |

## Project structure

```text
ai-assistant/
├── public/
│   ├── app.js        # Browser-side chat logic
│   ├── index.html    # Main page
│   └── style.css     # Responsive styling
├── .env.example      # Example environment settings
├── .gitignore
├── package.json
├── README.md
└── server.js         # Express server and AI API endpoint
```

## API endpoints

- `GET /api/health` — reports server status and whether an API key is configured.
- `POST /api/chat` — accepts a `messages` array and returns an AI-generated `answer`.

Example request:

```json
{
  "messages": [
    { "role": "user", "content": "Hello! What can you do?" }
  ]
}
```

## Security notes

- Keep API keys in environment variables.
- Do not put secrets in frontend JavaScript.
- Do not commit `.env` to GitHub.
- For a public production deployment, add authentication, rate limiting, usage limits, and monitoring to protect the API endpoint from abuse.

## Roadmap

- [ ] Add conversation history saved by the user
- [ ] Add Markdown rendering with safe sanitization
- [ ] Add sign-in and per-user chat history
- [ ] Add rate limiting and production monitoring

## License

This project is provided under the MIT License. Add a `LICENSE` file if you want to publish it under that license.
