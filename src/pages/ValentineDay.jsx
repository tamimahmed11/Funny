import Confetti from "react-confetti";

export default function ValentineDay() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-pink-600 text-white text-center relative overflow-hidden">
      
      <Confetti />

      <div className="bg-white/20 backdrop-blur p-10 rounded-3xl shadow-2xl z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
          ❤️ Happy Valentine’s Day
        </h1>
        <p className="text-xl md:text-2xl leading-relaxed">
          Mahi,<br />
          You are my today,<br />
          my tomorrow,<br />
          and my forever 💍💖
        </p>
      </div>

    </div>
  );
}
