import { CheckCircle2, MessageSquarePlus, ThumbsUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Avatar from '../components/Avatar.jsx';
import ChatPanel from '../components/ChatPanel.jsx';
import { api, apiError } from '../services/api.js';

export default function DiscussionDetail() {
  const { id } = useParams();
  const [discussion, setDiscussion] = useState(null);
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      const { data } = await api.get(`/discussions/${id}`);
      setDiscussion(data.discussion);
      setComments(data.comments);
    } catch (err) {
      setError(apiError(err));
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function addComment(event) {
    event.preventDefault();
    if (!body.trim()) return;
    try {
      const { data } = await api.post(`/comments/${id}`, { body });
      setComments((items) => [...items, data]);
      setBody('');
    } catch (err) {
      setError(apiError(err));
    }
  }

  async function voteDiscussion() {
    const { data } = await api.post(`/discussions/${id}/vote`);
    setDiscussion({ ...discussion, votes: Array.from({ length: data.votes }) });
  }

  if (!discussion) return <div className="loading-panel">Loading discussion...</div>;

  return (
    <section className="detail-grid">
      <article className="thread-panel">
        {error && <div className="alert">{error}</div>}
        <div className="thread-header">
          <Avatar user={discussion.author} />
          <div>
            <p className="eyebrow">Posted by {discussion.author?.name}</p>
            <h2>{discussion.title}</h2>
          </div>
        </div>
        <p className="thread-body">{discussion.body}</p>
        <div className="tag-row">
          {discussion.tags?.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <button className="ghost-button compact" onClick={voteDiscussion}>
          <ThumbsUp size={17} /> {discussion.votes?.length || 0} votes
        </button>

        <div className="comment-section">
          <h3>{comments.length} comments</h3>
          {comments.map((comment) => (
            <div className="comment-card" key={comment._id}>
              <Avatar user={comment.author} size={34} />
              <div>
                <strong>{comment.author?.name}</strong>
                <p>{comment.body}</p>
                {comment.isAccepted && (
                  <span className="accepted">
                    <CheckCircle2 size={15} /> Accepted answer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <form className="comment-form" onSubmit={addComment}>
          <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Add a helpful answer or follow-up..." />
          <button className="primary-button">
            <MessageSquarePlus size={18} /> Comment
          </button>
        </form>
      </article>
      <ChatPanel room={`discussion:${id}`} title="Thread Room" />
    </section>
  );
}

