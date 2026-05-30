import { Bell, LogOut, Plus, Search, UserRound, Waves } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { closeSocket } from '../sockets/socket.js';
import { useAuth } from '../services/AuthContext.jsx';
import Avatar from './Avatar.jsx';
import ChatPanel from './ChatPanel.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    closeSocket();
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <nav className="sidebar">
        <div className="brand">
          <Waves />
          <span>PulseForum</span>
        </div>
        <NavLink to="/">
          <Search size={18} /> Explore
        </NavLink>
        <NavLink to="/create">
          <Plus size={18} /> New Thread
        </NavLink>
        <NavLink to="/profile">
          <UserRound size={18} /> Profile
        </NavLink>
        <div className="sidebar-user">
          <Avatar user={user} />
          <div>
            <strong>{user?.name}</strong>
            <span>@{user?.username}</span>
          </div>
        </div>
        <button className="ghost-button" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </nav>

      <main className="main-stage">
        <header className="topbar">
          <div>
            <p className="eyebrow">Community Command Center</p>
            <h1>Discussions, signals, and live chat in one place.</h1>
          </div>
          <button className="icon-button" aria-label="Notifications">
            <Bell size={19} />
          </button>
        </header>
        <Outlet />
      </main>

      <ChatPanel />
    </div>
  );
}

