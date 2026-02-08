import { useState } from "react";

export default function ProposeDay() {
  const [yes, setYes] = useState(false);
  const [pos, setPos] = useState({ top: "60%", left: "50%" });

  const moveNo = () => {
    setPos({
      top: Math.random() * 80 + "%",
      left: Math.random() * 80 + "%",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 to-red-500 relative overflow-hidden">

      {!yes ? (
        <div className="bg-white p-8 rounded-2xl text-center shadow-2xl">
          <h1 className="text-3xl font-bold text-pink-500 mb-4">
            💍 Happy Propose Day
          </h1>
          <p className="mb-6">Mahi, will you be mine forever? 💖</p>

          <button
            onClick={() => setYes(true)}
            className="bg-pink-500 text-white px-6 py-2 rounded-full mr-4"
          >
            Yes 💕
          </button>

          <button
            onMouseEnter={moveNo}
            style={{ position: "absolute", ...pos }}
            className="bg-gray-200 px-6 py-2 rounded-full"
          >
            No 😅
          </button>
        </div>
      ) : (
        <h1 className="text-white text-4xl font-bold animate-bounce">
          I Love You Mahi 😍💖
        </h1>
      )}
    </div>
  );
}
