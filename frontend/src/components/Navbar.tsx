"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

export default function Navbar() {
    const { user, login, logout, loading: authLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [showLogin, setShowLogin] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(email);
        setShowLogin(false);
        setEmail('');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="text-left">
                        <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-500">PocketDex Investor</Link>
                    </div>
                    <div className="text-right">
                        {authLoading ? (
                            <p className="text-gray-500">Loading...</p>
                        ) : user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-gray-700 hidden sm:inline">Welcome, {user.name}!</span>
                                <Link href="/dashboard" className="text-gray-700 hover:text-blue-500">Dashboard</Link>
                                <Link href="/collection" className="text-gray-700 hover:text-blue-500">Collection</Link>
                                <Link href="/watchlist" className="text-gray-700 hover:text-blue-500">Watchlist</Link>
                                <button onClick={logout} className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">Logout</button>
                            </div>
                        ) : (
                            <button onClick={() => setShowLogin(!showLogin)} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                                {showLogin ? 'Close' : 'Login'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
            {showLogin && !user && (
                <div className="container mx-auto px-4 pb-4 border-t">
                    <form onSubmit={handleLogin} className="flex justify-center items-center gap-2 pt-4">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="p-2 border border-gray-300 rounded-md text-black w-full max-w-xs"
                            required
                        />
                        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">
                            Login
                        </button>
                    </form>
                </div>
            )}
        </nav>
    );
}
