import { BsHouse, BsGrid, BsQuestionCircle, BsGear, BsX } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Gamepad2, Menu } from "lucide-react";
import React, { useState } from "react";

function IconBar(props) {
  const [shown, setShown] = useState(false);
  const token = localStorage.getItem("token");

  const handleToggle = () => {
    setShown(!shown);
  };

  const links = [
    { to: "/home", icon: <BsHouse />, label: "Home", color: props.home },
    { to: "/Games", icon: <BsGrid />, label: "Games", color: props.games },
    { to: "/favorite", icon: <FaHeart />, label: "Favorite", color: props.favorite },
  ];

  const staticLinks = [
    { icon: <BsQuestionCircle />, label: "Support" },
    { icon: <BsGear />, label: "Setting" },
  ];

  return (
    <>
      {/* زر القائمة */}
      <button
        className="fixed top-4 left-4 z-50 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 md:hidden hover:bg-white/20 transition-all"
        onClick={handleToggle}
      >
        {shown ? (
          <BsX className="text-3xl text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </button>

      {/* القائمة الجانبية المنزلقة */}
      {shown && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={handleToggle}
          ></div>

          {/* Sidebar */}
          <div className="fixed top-0 left-0 w-64 h-screen bg-slate-950/95 backdrop-blur-md border-r border-white/10 shadow-2xl z-50 md:hidden overflow-y-auto">
            <div className="flex flex-col h-full px-6 py-8 space-y-6">
              {/* Logo / Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-xl shadow-lg">
                  <Gamepad2 className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-white text-2xl font-bold">Game Store</h2>
              </div>

              {/* Links */}
              <div className="flex-1 space-y-2">
                {links.map((link, index) => (
                  <Link
                    key={index}
                    to={link.to}
                    onClick={handleToggle}
                    className={`flex items-center text-lg font-semibold px-4 py-3 rounded-xl transition-all duration-300 group ${
                      link.color === 'blue'
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="mr-3 text-2xl group-hover:scale-110 transition-transform duration-300">
                      {link.icon}
                    </span>
                    {link.label}
                  </Link>
                ))}

                <div className="border-t border-white/20 my-6"></div>

                {/* Static items (Support, Settings) */}
                {staticLinks.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center text-gray-300 text-lg font-medium px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:text-white group cursor-pointer"
                    onClick={handleToggle}
                  >
                    <span className="mr-3 text-2xl group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </span>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default IconBar;