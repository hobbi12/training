import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Sparkles, Gamepad2 } from "lucide-react";

function Login() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [pass, setPass] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = () => {
        setIsLoading(true);
        fetch(`http://localhost:5000/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name, pass
            })
        })
        .then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        })
        .then(data => {
            console.log(data);
            localStorage.setItem("token", data.token);
            localStorage.setItem("userName", data.user.name);
            return navigate(`/home`);
        })
        .catch((error) => {
            console.error('There was a problem with the fetch operation:', error);
            alert('User not found');
            setIsLoading(false);
        });
    };

    const handleGuestLogin = () => {
        localStorage.setItem("token", "visitor");
        navigate("/home");
    };

    return (
        <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            {/* Left Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative z-10">
                <div className="w-full max-w-md">
                    {/* Floating background elements */}
                    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                    <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '0.7s'}}></div>
                    
                    <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
                        {/* Logo/Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-2xl shadow-lg">
                                <Gamepad2 className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <h1 className="text-3xl font-bold text-white text-center mb-1">Welcome Back</h1>
                        <p className="text-gray-300 text-center mb-6 text-sm">Login to continue your gaming journey</p>

                        {/* Email Input */}
                        <div className="mb-4">
                            <label className="text-white text-xs font-semibold mb-1 block">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl h-12 pl-12 pr-4 text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="Enter your email"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="mb-4">
                            <label className="text-white text-xs font-semibold mb-1 block">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="password"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl h-12 pl-12 pr-4 text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="Enter your password"
                                    value={pass}
                                    onChange={(e) => setPass(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Login Button */}
                        <button
                            onClick={handleLogin}
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 text-sm rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="flex items-center justify-center">
                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                    Logging in...
                                </div>
                            ) : (
                                'Login'
                            )}
                        </button>

                        {/* Divider */}
                        <div className="flex items-center my-4">
                            <div className="flex-1 border-t border-white/20"></div>
                            <span className="px-3 text-gray-400 text-xs">OR</span>
                            <div className="flex-1 border-t border-white/20"></div>
                        </div>

                        {/* Guest Login */}
                        <button
                            onClick={handleGuestLogin}
                            className="w-full bg-white/5 border border-white/20 text-white text-sm font-semibold py-3 rounded-xl hover:bg-white/10 transition-all transform hover:scale-105 active:scale-95"
                        >
                            <div className="flex items-center justify-center">
                                <Sparkles className="w-4 h-4 mr-2" />
                                Continue as Guest
                            </div>
                        </button>

                        {/* Sign Up Link */}
                        <div className="text-center mt-4">
                            <span className="text-gray-300 text-sm">Don't have an account? </span>
                            <button
                                onClick={() => navigate('/signup')}
                                className="text-purple-400 text-sm font-semibold hover:text-purple-300 transition-colors"
                            >
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20"></div>
                <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: "url(https://i.pinimg.com/236x/b2/1c/eb/b21ceb408d063b4380944fb35edda57e.jpg)",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                ></div>
                
                {/* Floating game cards */}
                <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl opacity-80 animate-bounce shadow-2xl"></div>
                <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-80 animate-bounce shadow-2xl" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl opacity-80 animate-bounce shadow-2xl" style={{animationDelay: '2s'}}></div>

                {/* Content */}
                <div className="relative z-10 text-center">
                    <div className="mb-8">
                        <Gamepad2 className="w-24 h-24 text-white mx-auto mb-4 drop-shadow-2xl" />
                    </div>
                    <h2 className="text-6xl font-bold text-white mb-4 drop-shadow-2xl">
                        Welcome to
                    </h2>
                    <h2 className="text-6xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6">
                        Games Store
                    </h2>
                    <p className="text-2xl text-gray-200 drop-shadow-lg">
                        Your ultimate gaming destination
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;