import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import IconBar from "./iconBar";
import SideBar from "./sideBar";
import { Link, useParams } from 'react-router-dom';
import { Heart, LogIn } from "lucide-react";

function Favorite() {
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`http://localhost:5000/api/getFavoriteByName`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data =>{
         setFavorite(data)
        console.log(token)
        });
  }, [token]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 h-screen">
      {/* خلفيات متحركة */}
      <div className="fixed top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: "0.8s" }}></div>

      <div className="relative flex h-full">
        {/* Sidebar */}
        <div className="fixed bg-slate-950/70 backdrop-blur-md border-r border-white/10 w-64 h-screen py-8 shadow-2xl hidden md:block z-20">
          <SideBar favorite='blue' />
        </div>

        {/* المحتوى الرئيسي */}
        <div className="md:ml-64 w-screen h-full flex flex-col overflow-hidden z-10">
          <IconBar />

          <div className="flex-1 px-4 md:px-8 pt-20 md:pt-6 pb-8 overflow-y-auto">
            {token === "visitor" ? (
              <div className="flex h-full justify-center items-center">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 text-center">
                  <LogIn className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                  <h2 className="text-4xl md:text-5xl text-white font-bold mb-4">
                    You have to
                  </h2>
                  <Link
                    className="p-2 inline-block text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent hover:from-purple-300 hover:to-blue-300 transition-all"
                    to={'/'}
                  >
                    Login
                  </Link>
                </div>
              </div>
            ) : favorite.length === 0 ? (
              <div className="flex justify-center items-center h-full">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 text-center">
                  <Heart className="w-20 h-20 text-gray-400 mx-auto mb-6" />
                  <h2 className="text-3xl md:text-4xl text-gray-300 font-semibold">
                    You don't have any favorite game
                  </h2>
                  <p className="text-gray-400 mt-4 text-lg">
                    Start adding games to your favorites!
                  </p>
                </div>
              </div>
            ) : (
              <div>
                {/* العنوان */}
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-8 h-8 text-red-400 fill-red-400" />
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    My Favorites
                  </h2>
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {favorite.length}
                  </span>
                </div>

                {/* الألعاب المفضلة */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                  {favorite.map(elem => (
                    <Link
                      key={elem.id}
                      className="group relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-white/10 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                      to={`/games/${elem.title}`}
                    >
                      <div className="relative">
                        <img
                          className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                          src={elem.image}
                          alt={elem.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* أيقونة القلب */}
                        <div className="absolute top-3 right-3 bg-red-500/80 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Heart className="w-5 h-5 text-white fill-white" />
                        </div>

                        {/* عنوان اللعبة عند الـ hover */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-white font-bold text-sm md:text-base drop-shadow-lg truncate">
                            {elem.title}
                          </h3>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Favorite;