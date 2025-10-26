import { useEffect, useState } from "react";
import SideBar from "./sideBar";
import { useParams } from "react-router-dom";
import { FaStar, FaHeart } from "react-icons/fa";
import IconBar from "./iconBar";
import { Tag, Monitor } from "lucide-react";

function FilmDetails() {
  const {game} = useParams();
  const token = localStorage.getItem("token");
  
  const [games, setGames] = useState({});
  const [rate, setRate] = useState(0);
  const [isRed, setIsRed] = useState(false);

  const Rating = (rate) => {
    if (rate >= 9) return 4;
    else if (rate >= 6) return 3;
    else return 2;
  };

  // إضافة إلى المفضلة
  const favoriteButton = (title) => {
    fetch(`http://localhost:5000/api/addToFavoriteByName/${title}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then(() => setIsRed(true))
      .catch(console.error);
  };

  // حذف من المفضلة
  const deleteGameFromFavoriteByName = (title) => {
    fetch(`http://localhost:5000/api/deleteGameFromFavoriteByName/${title}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then(() => setIsRed(false))
      .catch(console.error);
  };

  // جلب تفاصيل اللعبة
  useEffect(() => {
    fetch(`http://localhost:5000/api/getGameDetails/${game}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        const averageRating = data.rating;
        setRate(Rating(averageRating));
      })
      .catch(console.error);
  }, [game, token]);

  // فحص إذا اللعبة بالمفضلة
  useEffect(() => {
    if (token === "visitor" || !games.title) return;

    fetch(`http://localhost:5000/api/getFavoriteByName`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        const exists = data.find((elem) => elem.title === games.title);
        setIsRed(!!exists);
      })
      .catch(console.error);
  }, [games, token]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* خلفيات متحركة */}
      <div className="fixed top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: "0.8s" }}></div>

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <div className="fixed bg-slate-950/70 backdrop-blur-md border-r border-white/10 w-64 h-screen py-8 shadow-2xl hidden md:block z-20">
          <SideBar />
        </div>

        {/* المحتوى الرئيسي */}
        <div className="flex-1 w-full md:ml-64 z-10">
          <IconBar />
          
          <div className="flex flex-col md:items-center px-4 md:px-8 pt-20 md:pt-10 pb-16" key={games.id}>
            {/* صورة اللعبة */}
            <div className="flex justify-center w-full mb-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl blur opacity-50 group-hover:opacity-75 transition duration-300"></div>
                <img
                  className="relative w-56 h-72 rounded-2xl shadow-2xl border-2 border-white/20 object-cover transition-transform duration-300 group-hover:scale-105"
                  src={games.image}
                  alt={games.title}
                />
              </div>
            </div>

            {/* معلومات اللعبة */}
            <div className="w-full max-w-4xl">
              {/* العنوان والقلب */}
              <div className="flex items-center justify-center md:justify-start mb-4 gap-4">
                <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-2xl text-center md:text-left">
                  {games.title}
                </h1>
                {token !== "visitor" && (
                  <button
                    className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                    onClick={() =>
                      !isRed
                        ? favoriteButton(games.title)
                        : deleteGameFromFavoriteByName(games.title)
                    }
                  >
                    <FaHeart
                      className="w-6 h-6 md:w-8 md:h-8 transition-all duration-300"
                      style={{ color: isRed ? "red" : "gray" }}
                    />
                  </button>
                )}
              </div>

              {/* التقييم */}
              <div className="flex justify-center md:justify-start py-2 mb-6">
                {Array.from({ length: rate }).map((_, index) => (
                  <FaStar key={index} className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 drop-shadow-lg" />
                ))}
              </div>

              {/* الوصف */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 mb-6">
                <h3 className="text-lg md:text-2xl text-gray-200 leading-relaxed">
                  {games.description}
                </h3>
              </div>

              {/* التفاصيل */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 backdrop-blur-md rounded-xl p-5 border border-purple-500/30 hover:border-purple-400/50 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="w-5 h-5 text-purple-400" />
                    <h4 className="text-lg font-semibold text-purple-300">Genre</h4>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{games.genre}</h3>
                </div>

                <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 backdrop-blur-md rounded-xl p-5 border border-blue-500/30 hover:border-blue-400/50 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Monitor className="w-5 h-5 text-blue-400" />
                    <h4 className="text-lg font-semibold text-blue-300">Platform</h4>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{games.platform}</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilmDetails;