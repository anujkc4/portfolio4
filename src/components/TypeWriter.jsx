import React, { useState, useEffect } from "react";

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const letters = Array.from(
    new Intl.Segmenter().segment(words[index]),
    (s) => s.segment,
  );
  const isFull = !deleting && count === letters.length;

  useEffect(() => {
    const delay = isFull ? 1800 : deleting ? 150 : 180;

    const timeout = setTimeout(() => {
      if (isFull) {
        setDeleting(true);
      } else if (deleting && count === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setCount((c) => c + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [count, deleting, isFull, words.length]);
  return (
    <div>
      <span aria-hidden="true">
        {letters.slice(0, count).join("")}
        <span className="animate-pulse">|</span>
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </div>
  );
}

export default TypeWriter;
