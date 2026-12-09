import { useState } from "react";
import "./index.css";

const IMAGES = [
  "https://picsum.photos/id/1015/400/260",
  "https://picsum.photos/id/1025/400/260",
  "https://picsum.photos/id/1035/400/260",
  "https://picsum.photos/id/1043/400/260",
  "https://picsum.photos/id/1050/400/260",
];

function getRandomIndex(excludeIndex) {
  if (IMAGES.length <= 1) return 0;
  let nextIndex = Math.floor(Math.random() * IMAGES.length);
  while (nextIndex === excludeIndex) {
    nextIndex = Math.floor(Math.random() * IMAGES.length);
  }
  return nextIndex;
}

function App() {
  const [index, setIndex] = useState(() =>
    Math.floor(Math.random() * IMAGES.length)
  );

  function handleNextImage() {
    setIndex((prev) => getRandomIndex(prev));
  }

  return (
    <div className="center">
      <div
        style={{
          maxWidth: "420px",
          width: "100%",
          background: "#161b22",
          color: "#f0f6fc",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.35)",
          textAlign: "center",
        }}
      >
        <img
          src={IMAGES[index]}
          alt="Random card visual"
          style={{
            width: "100%",
            height: "240px",
            objectFit: "cover",
            borderRadius: "10px",
            display: "block",
            marginBottom: "14px",
          }}
        />
        <h3 style={{ margin: "0 0 8px 0" }}>Random Image Card</h3>
        <p style={{ margin: "0 0 14px 0", fontSize: "14px", opacity: 0.85 }}>
          Image #{index + 1} of {IMAGES.length}
        </p>
        <button
          type="button"
          onClick={handleNextImage}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          New Random Image
        </button>
      </div>
    </div>
  );
}

export default App;