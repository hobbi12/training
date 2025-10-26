import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

function LeatestSection() {
  const Navigate = useNavigate();
  const [leatestGames, setLeatestGames] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/games`)
      .then(res => res.json())
      .then(data => {
        const games = data.map(elem => elem);
        setLeatestGames(games.slice(games.length - 6, games.length));
      });
  }, []);

  const handleDetails = (game) => {
    Navigate(`/games/${game}`);
  };

  return (
    <div className="leatest-sec py-8 px-4 md:px-8">
      {/* العنوان */}
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="w-7 h-7 text-purple-400" />
        <h3 className="text-white text-3xl md:text-4xl font-bold">Latest Games</h3>
      </div>

      {/* الألعاب */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {leatestGames.map((elem) => {
          return (
            <button
              key={elem.id}
              onClick={() => handleDetails(elem.title)}
              className="group relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              {/* Badge NEW */}
              <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-red-600 to-pink-600 rounded-full px-3 py-1 shadow-lg">
                <h3 className="text-white text-xs font-bold">NEW</h3>
              </div>

              {/* الصورة */}
              <div className="relative aspect-[3/4] w-full">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={elem.image}
                  alt={elem.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* عنوان اللعبة عند الـ hover */}
                <div className="absolute bottom-0 left-0 right-0 p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-xs md:text-sm drop-shadow-lg truncate">
                    {elem.title}
                  </h3>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* زر See More */}
      <button
        onClick={() => Navigate(`/Games`)}
        className="w-full flex items-center justify-center gap-2 bg-white/5 backdrop-blur-md border border-white/20 text-purple-400 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 hover:border-transparent font-semibold text-lg py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
      >
        See More
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}

export default LeatestSection;