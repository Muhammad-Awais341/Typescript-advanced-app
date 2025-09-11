// src/components/CommentForm.tsx
import { useState, type FormEvent } from "react";
import { useForum } from "../context/ForumContext";
import { useUser } from "../context/UserContext";
import type { Comment } from "../types/types";
import { useParams } from "react-router-dom";

const CommentForm = () => {
  const { addComment } = useForum();
  const { currentUser } = useUser();
  const { id } = useParams<{ id: string }>();

  const [content, setContent] = useState("");

  if (!id) {
    return <p>No thread ID found</p>;
  }

  // ✅ block if not logged in
  if (!currentUser) {
    return <p>You must be logged in to comment.</p>;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // ✅ Bad words filter
    const badWords = ["badword", "uglyword", "stupid"]; // add more if you want
    let cleanContent = content;
    badWords.forEach((word) => {
      const regex = new RegExp(word, "gi"); // match case-insensitive
      cleanContent = cleanContent.replace(regex, "***");
    });

    const comment: Comment = {
      id: crypto.randomUUID(),
      thread: id,
      content: cleanContent, // ✅ use censored content
      creator: currentUser,
      isAnswer: false,
      replies: [],
    };

    addComment(id, comment);
    setContent("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="comment-form-container">
        <div className="comment-form-header">
          <span className="commenting-as">
            Comment as {currentUser.userName}
          </span>
        </div>
        <div className="comment-form-input">
          <textarea
            placeholder="Delta i samtalet"
            className="input comment-textbox"
            id="comment"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>
        <button className="comment-submit-btn" type="submit">
          Comment
        </button>
      </form>
    </div>
  );
};

export default CommentForm;
