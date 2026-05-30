import { Award, Bell, Code2, Github } from 'lucide-react';
import { useEffect, useState } from 'react';
import Avatar from '../components/Avatar.jsx';
import { api } from '../services/api.js';
import { useAuth } from '../services/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get('/notifications').then(({ data }) => setNotifications(data));
  }, []);

  return (
    <section className="profile-grid">
      <div className="profile-card">
        <Avatar user={user} size={78} />
        <h2>{user?.name}</h2>
        <p>@{user?.username}</p>
        <div className="profile-meta">
          <span>
            <Award size={17} /> {user?.reputation} reputation
          </span>
          <span>
            <Code2 size={17} /> {user?.role}
          </span>
        </div>
      </div>

      <div className="proof-card">
        <p className="eyebrow">GitHub proof checklist</p>
        <h2>What this project demonstrates</h2>
        <div className="check-list">
          <span>JWT authentication with protected routes</span>
          <span>MongoDB data modeling with relationships</span>
          <span>Socket.IO chat, presence, and typing events</span>
          <span>Search, tags, votes, comments, notifications</span>
          <span>Beginner-friendly README and seed data</span>
        </div>
        <button className="ghost-button compact">
          <Github size={17} /> Portfolio-ready
        </button>
      </div>

      <div className="notification-card">
        <p className="eyebrow">
          <Bell size={15} /> Notifications
        </p>
        {notifications.length ? (
          notifications.map((item) => (
            <div className="notice" key={item._id}>
              <strong>{item.type}</strong>
              <p>{item.message}</p>
            </div>
          ))
        ) : (
          <p>No notifications yet.</p>
        )}
      </div>
    </section>
  );
}

