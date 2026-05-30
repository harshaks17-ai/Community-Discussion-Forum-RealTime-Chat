import { Send, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import Avatar from './Avatar.jsx';
import { api } from '../services/api.js';
import { useAuth } from '../services/AuthContext.jsx';
import { getSocket } from '../sockets/socket.js';

export default function ChatPanel({ room = 'global', title = 'Live Lounge' }) {
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [online, setOnline] = useState([]);
  const [body, setBody] = useState('');
  const [typing, setTyping] = useState('');
  const bottomRef = useRef(null);
  const socket = useMemo(() => (token ? getSocket(token) : null), [token]);

  useEffect(() => {
    let active = true;
    api.get(`/messages?channel=${encodeURIComponent(room)}`).then(({ data }) => active && setMessages(data));
    return () => {
      active = false;
    };
  }, [room]);

  useEffect(() => {
    if (!socket) return undefined;
    socket.emit('room:join', room);
    const onMessage = (message) => {
      if (message.channel === room) setMessages((items) => [...items, message]);
    };
    const onPresence = (users) => setOnline(users);
    const onTyping = ({ user }) => setTyping(user || '');

    socket.on('message:new', onMessage);
    socket.on('presence:update', onPresence);
    socket.on('typing:update', onTyping);
    return () => {
      socket.off('message:new', onMessage);
      socket.off('presence:update', onPresence);
      socket.off('typing:update', onTyping);
    };
  }, [socket, room]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function sendMessage(event) {
    event.preventDefault();
    if (!body.trim()) return;
    socket.emit('message:send', { room, body });
    socket.emit('typing:stop', { room });
    setBody('');
  }

  function handleChange(value) {
    setBody(value);
    socket.emit('typing:start', { room });
    window.clearTimeout(window.__typingTimer);
    window.__typingTimer = window.setTimeout(() => socket.emit('typing:stop', { room }), 900);
  }

  return (
    <aside className="chat-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Socket.IO Room</p>
          <h2>{title}</h2>
        </div>
        <Sparkles size={20} />
      </div>

      <div className="presence-strip" title="Online users">
        {online.slice(0, 5).map((member) => (
          <Avatar key={member._id} user={member} size={30} />
        ))}
        <span>{online.length || 1} online</span>
      </div>

      <div className="message-list">
        {messages.map((message) => (
          <div className="message" key={message._id}>
            <Avatar user={message.sender} size={32} />
            <div>
              <strong>{message.sender?.name}</strong>
              <p>{message.body}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <p className="typing-line">{typing ? `${typing} is typing...` : 'Real-time channel ready'}</p>

      <form className="chat-input" onSubmit={sendMessage}>
        <input value={body} onChange={(event) => handleChange(event.target.value)} placeholder="Send a live message" />
        <button type="submit" aria-label="Send message">
          <Send size={18} />
        </button>
      </form>
    </aside>
  );
}

