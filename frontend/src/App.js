import React, { useState } from 'react';
import axios from 'axios';
import ChatWindow from './components/ChatWindow';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    const userMsg = { role: 'user', content: text };
    setMessages((m) => [...m, userMsg]);
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/chat`, { message: text });
      const botMsg = { role: 'assistant', content: res.data.response };
      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleVoice = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/voice`);
      const userMsg = { role: 'user', content: res.data.transcript };
      const botMsg = { role: 'assistant', content: res.data.response };
      setMessages((m) => [...m, userMsg, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>ZYEON Assistant</h1>
      <ChatWindow messages={messages} loading={loading} />
      <form onSubmit={handleSubmit} className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message"
        />
        <button type="submit">Send</button>
        <button type="button" onClick={handleVoice}>🎤</button>
      </form>
    </div>
  );
}

export default App;
