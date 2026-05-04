import React, { useState, useEffect } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  // Load from localStorage
  useEffect(() => {
    const savedLiked = localStorage.getItem("liked") === "true";
    const savedCount = parseInt(localStorage.getItem("count")) || 0;

    setLiked(savedLiked);
    setCount(savedCount);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("liked", liked);
    localStorage.setItem("count", count);
  }, [liked, count]);

  const handleClick = () => {
    setLiked(!liked);
    setCount(liked ? count - 1 : count + 1);
  };

  return (
    <div>
      <h2>Like Button</h2>

      <button
        onClick={handleClick}
        style={{
          fontSize: "50px",
          border: "none",
          background: "none",
          cursor: "pointer",
          transform: liked ? "scale(1.2)" : "scale(1)",
          transition: "0.2s"
        }}
      >
        {liked ? "❤️" : "🤍"}
      </button>

      <p>Likes: {count}</p>
    </div>
  );
}

export default LikeButton;