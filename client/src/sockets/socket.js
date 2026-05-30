import { io } from 'socket.io-client';

let socket;

function defaultSocketUrl() {
  if (typeof window === 'undefined') return 'http://localhost:5000';
  const hostname = window.location.hostname || 'localhost';
  return `http://${hostname}:5000`;
}

export function getSocket(token) {
  if (socket?.connected) return socket;
  socket = io(import.meta.env.VITE_SOCKET_URL || defaultSocketUrl(), {
    auth: { token },
    autoConnect: true
  });
  return socket;
}

export function closeSocket() {
  if (socket) socket.disconnect();
  socket = null;
}
