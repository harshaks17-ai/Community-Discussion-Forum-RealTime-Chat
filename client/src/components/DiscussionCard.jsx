import { MessageCircle, Pin, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Avatar from './Avatar.jsx';

export default function DiscussionCard({ discussion }) {
  return (
    <Link className="discussion-card" to={`/discussions/${discussion._id}`}>
      <div className="vote-pill">
        <ThumbsUp size={15} />
        {discussion.votes?.length ?? discussion.votesCount ?? 0}
      </div>
      <div className="discussion-main">
        <div className="card-topline">
          <Avatar user={discussion.author} size={34} />
          <span>{discussion.author?.name || 'Community member'}</span>
          {discussion.isPinned && <Pin size={15} className="pin" />}
          <span className={`status ${discussion.status}`}>{discussion.status}</span>
        </div>
        <h3>{discussion.title}</h3>
        <p>{discussion.body}</p>
        <div className="tag-row">
          {discussion.tags?.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </div>
      <div className="comment-count">
        <MessageCircle size={16} />
        {discussion.views || 0}
      </div>
    </Link>
  );
}

