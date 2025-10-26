import { BsHouse, BsGrid, BsCart, BsQuestionCircle, BsGear } from 'react-icons/bs';
import { FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Gamepad2 } from "lucide-react";

function SideBar(props) {
  const token = localStorage.getItem("token");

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
          >
            <span className="mr-3 text-2xl group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </span>
            {item.label}
          </div>
        ))}
      </div>

      {/* Footer */}
      {/* {token !== "visitor" && (
        <div className="mt-auto w-full text-center text-sm text-gray-400 border-t border-white/10 pt-4">
          <p className="text-xs opacity-80">Logged in as</p>
          <p className="text-purple-300 font-semibold">
            {localStorage.getItem("userName") || "User"}
          </p>
        </div>
      )} */}
    </div>
  );
}

export default SideBar;