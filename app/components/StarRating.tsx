"use client"

import { useState } from "react";

export default function StarRating({ totalStars = 10 }) {
  const [rating, setRating] = useState(0);     // selected rating
  const [hover, setHover] = useState(0);       // hover preview

  return (
    <div style={{ display: "flex", gap: "5px", cursor: "pointer" }}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;

        return (
          <span
            key={index}
            onClick={() => setRating(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
            style={{
              fontSize: "30px",
              color: starValue <= (hover || rating) ? "#ffc107" : "#e4e5e9",
              transition: "color 0.2s ease-in-out",
            }}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}