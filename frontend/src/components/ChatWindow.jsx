import React from 'react';

function ChatWindow({ messages, loading }) {
  return (
    <div className="chat-window">
      {messages.map((msg, idx) => (
        <div key={idx} className={`msg ${msg.role}`}>{msg.content}</div>
      ))}
      {loading && <div className="msg">...</div>}
    </div>
  );
}

export default ChatWindow;
