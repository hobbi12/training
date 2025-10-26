import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SideBar from "./sideBar";
import Spinner from "./spinner";
import IconBar from "./iconBar";
import { Search } from "lucide-react";

function AllGames() {
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [gameSearch, setGameSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/games')
      .then(res => res.json())
      .then((data) => {
        setGames(data);
      });
  }, []);

  useEffect(() => {
    setSearchResult(games.filter(elem => elem.title.toLowerCase().slice(0, gameSearch.length) === gameSearch.toLowerCase()));
  }, [games, gameSearch]);

  const handlefilmClick = (game) => {
    navigate(`/games/${game.title}`);
  };

  return (
    <div className={`relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 ${searchResult.length <= 5 ? 'h-screen' : 'h-full'}`}>
      {/* خلفيات متحركة */}
      <div className="fixed top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: "0.8s" }}></div>

      <div className="relative flex h-full">
        {/* Sidebar */}
        <div className="fixed bg-slate-950/70 backdrop-blur-md border-r border-white/10 w-64 h-screen py-8 shadow-2xl hidden md:block z-20">
          <SideBar games='blue' />
        </div>

        {/* المحتوى الرئيسي */}
        <div className="main-container flex-1 w-full md:ml-64 flex flex-col items-center overflow-hidden z-10">
          <div className="w-full flex justify-between items-center px-4 md:px-8 pt-20 md:pt-6 pb-4">
            <IconBar />
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="search"
                placeholder="Search games..."
                className="w-64 md:w-72 h-12 text-base pl-11 pr-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                value={gameSearch}
                onChange={(e) => setGameSearch(e.target.value)}
              />
            </div>
          </div>

          {/* عرض الألعاب */}
          {searchResult.length === 0 ? (
            <div className="h-screen flex items-center">
              <Spinner />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 px-4 md:px-8 w-full pb-8">
              {searchResult.map(elem => {
                return (
                  <button
                    key={elem.id}
                    className="group relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                    onClick={() => handlefilmClick(elem)}
                  >
                    <div className="relative">
                      <img
                        className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                        src={elem.image}
                        alt={elem.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* عنوان اللعبة عند الـ hover */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-white font-bold text-sm md:text-base drop-shadow-lg truncate">
                          {elem.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AllGames;