import SideBar from "./sideBar";
import { useNavigate } from "react-router-dom";
import LeatestSection from "./leatestSe";
import CategorySection from "./categorySec";
import IconBar from "./iconBar";
import { Gamepad2 } from "lucide-react";
// json-server --watch games.json --port 8000
function Home() {
  const token = localStorage.getItem('token'); // أو "actual-token"
  const navigate=useNavigate()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* خلفيات متحركة شفافة */}
      <div className="fixed top-10 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: "0.8s" }}></div>
      <div className="fixed top-1/3 right-1/4 w-60 h-60 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: "1.5s" }}></div>

      <div className="relative flex min-h-screen">
        {/* Sidebar */}
        <div className="fixed hidden md:block bg-slate-950/70 backdrop-blur-md border-r border-white/10 w-64 h-screen py-8 shadow-2xl z-20 overflow-y-auto">
          <SideBar home="blue" />
        </div>

        {/* المحتوى الرئيسي */}
        <div className="flex-1 md:ml-64 flex flex-col min-h-screen z-10">
          <IconBar home="blue" />

          {/* Header Section */}
          <div
            className={`flex relative items-center px-6 md:px-12 mt-20 md:mt-8 ${
              token === "visitor" ? "justify-between" : "justify-start"
            }`}
          >
            <div>
              <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 drop-shadow-2xl">
                Games
              </h2>
              <h3 className="text-2xl md:text-4xl font-semibold text-white drop-shadow-lg mt-1">
                for Gamers
              </h3>
            </div>

            {/* أزرار الزوار */}
            {token === "visitor" && (
              <div className="flex gap-3">
                <button
                  className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-semibold text-white border border-purple-400/50 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 hover:border-transparent transition-all duration-300 shadow-lg backdrop-blur-md transform hover:scale-105"
                  onClick={() => navigate('/signup')}
                >
                  Sign Up
                </button>
                <button
                  className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-semibold text-white border border-blue-400/50 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 hover:border-transparent transition-all duration-300 shadow-lg backdrop-blur-md transform hover:scale-105"
                  onClick={() => navigate('/')}
                >
                  Login
                </button>
              </div>
            )}
          </div>

          {/* صورة الغلاف */}
          <div className="relative mt-8 px-4 md:px-10">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 group">
              <img
                className="w-full h-[300px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://cdn2.unrealengine.com/ac2-gamename-store-landscape-2560x1440-2560x1440-aa944fa0e8c6.jpg"
                alt="Featured Game"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 md:left-10 flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 md:p-3 rounded-xl shadow-xl">
                  <Gamepad2 className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </div>
                <h2 className="text-xl md:text-3xl font-bold text-white drop-shadow-2xl">
                  Explore the Next Level
                </h2>
              </div>
            </div>
          </div>

          {/* الأقسام */}
          <div className="relative z-10">
            <LeatestSection />
            <CategorySection />
          </div>

          {/* Footer */}
          <footer className="mt-auto bg-white/5 border-t border-white/10 text-white py-6 md:py-8 text-center backdrop-blur-md">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <p className="text-base md:text-lg font-semibold">
                Email: <span className="text-purple-300">Ghaith.hobbi@gmail.com</span>
              </p>
              <p className="text-base md:text-lg font-semibold">
                Mobile: <span className="text-blue-300">+963958927133</span>
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default Home;