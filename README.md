# ZYEON AI Real-Time Assistant

ZYEON is a voice-powered AI assistant that communicates using OpenAI GPT-3.5 and stores all conversations in MongoDB. A React frontend displays the conversation in a dark terminal-style interface while a Flask backend handles the AI logic and text-to-speech.

## Features
- Accepts text or microphone input
- Generates responses via OpenAI
- Speaks replies with `pyttsx3`
- Stores chat history in MongoDB
- Real-time chat interface built with React

## Setup
### Backend
1. Copy `backend/.env.example` to `backend/.env` and add your keys.
2. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Start the server:
   ```bash
   python backend/app.py
   ```

### Frontend
1. Navigate to `frontend` and install packages:
   ```bash
   npm install
   ```
2. Copy `frontend/.env.example` to `frontend/.env` and adjust if needed.
3. Run the React app:
   ```bash
   npm start
   ```

Visit `http://localhost:3000` to interact with ZYEON. Click the mic button to record a voice message or type into the input box.

## Deployment
Both the backend and frontend can be deployed to Render. Provide the environment variables `OPENAI_API_KEY`, `MONGO_URI`, and `REACT_APP_API_URL` in their respective services.

## License
This project is licensed under the MIT License.
