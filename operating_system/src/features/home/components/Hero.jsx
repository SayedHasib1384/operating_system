import React, { useEffect, useState } from "react";

function Hero() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const date = now.toLocaleDateString([], {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-[#0000003a] backdrop-blur-2xl text-white w-3/10 h-5/12 mt-40 flex flex-col p-4 rounded-xl shadow-2xl">
      <h1 className="text-5xl">{time}</h1>
      <h2 className="text-3xl">{date}</h2>
      <p className="mt-4 text-md">Use Full Stack OS in Your Life </p>
    </div>
  );
}

export default Hero;
