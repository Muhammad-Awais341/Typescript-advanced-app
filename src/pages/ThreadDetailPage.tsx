// src/pages/ThreadDetailPage.tsx
import { useParams } from "react-router-dom";
import { useForum } from "../context/ForumContext";
import { useUser } from "../context/UserContext";
import CommentForm from "../components/CommentForm";

const ThreadDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { threads, updateThread } = useForum();
  const { currentUser } = useUser();

  const thread = threads.find((t) => t.id === id);

  if (!thread) {
    return <p>Thread not found</p>;
  }

  // ✅ Lock thread handler
  const handleLockThread = () => {
    updateThread({ ...thread, locked: true });
  };

  return (
    <div className="thread-detail">
      <h2>{thread.title}</h2>
      <p>{thread.description || thread.content}</p>
      <p>
        <strong>Category:</strong> {thread.category}
      </p>

      {/* ✅ Show tags if available */}
      <p>
        <strong>Tags:</strong>{" "}
        {thread.tags && thread.tags.length > 0
          ? thread.tags.join(", ")
          : "No tags"}
      </p>

      <p>
        <strong>Creator:</strong> {thread.creator.userName}
      </p>
      <p>
        <strong>Date:</strong> {thread.creationDate}
      </p>

      {/* ✅ Only creator or moderator can lock */}
      {currentUser &&
        (currentUser.id === thread.creator.id || currentUser.isModerator) && (
          <button onClick={handleLockThread} disabled={thread.locked}>
            {thread.locked ? "Thread Locked" : "Lock Thread"}
          </button>
        )}

      <h3>Comments</h3>
      {/* ✅ If locked → block comments */}
      {thread.locked ? (
        <p>This thread is locked. No new comments allowed.</p>
      ) : (
        <CommentForm />
      )}

      <div className="comments-list">
        {thread.comments.map((comment) => (
          <div key={comment.id} className="comment">
            <p>
              <strong>{comment.creator.userName}</strong>: {comment.content}
            </p>

            {/* ✅ Show "Mark as Answer" if QNA and current user is creator */}
            {thread.category === "QNA" &&
              !thread.isAnswered &&
              currentUser &&
              currentUser.id === thread.creator.id && (
                <button
                  onClick={() =>
                    updateThread({
                      ...thread,
                      isAnswered: true,
                      commentAnswerId: comment.id,
                    })
                  }
                >
                  Mark as Answer
                </button>
              )}

            {/* ✅ Show accepted answer */}
            {thread.commentAnswerId === comment.id && (
              <p style={{ color: "green", fontWeight: "bold" }}>
                ✔ Accepted Answer
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreadDetailPage;
