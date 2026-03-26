
'use client';

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { BookOpen, LogIn, LogOut, History, Pencil } from 'lucide-react';

const Header = () => {
    const { user, loginWithGoogle, logout } = useAuth();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
                <Link href="/" className="flex items-center space-x-2">
                    <BookOpen className="h-7 w-7 text-blue-600" />
                    <span className="text-xl font-bold text-gray-900">O‘zing O‘rgan</span>
                </Link>

                <div className="flex items-center space-x-4">
                    {user ? (
                        <>
                            <Link href="/test" className="hidden sm:flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                                <Pencil size={16} className="mr-2"/> Test Boshlash
                            </Link>
                             <Link href="/mistakes" className="hidden sm:flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                                <History size={16} className="mr-2"/> Xatolarim
                            </Link>
                            <div className="flex items-center space-x-3">
                                <img src={user.photoURL} alt={user.displayName} className="h-9 w-9 rounded-full" />
                                <span className="hidden md:inline font-semibold text-gray-700">{user.displayName.split(' ')[0]}</span>
                                <button onClick={logout} className="p-2 rounded-full text-gray-500 hover:bg-gray-100" title="Chiqish">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <button onClick={loginWithGoogle} className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700">
                            <LogIn size={16} className="mr-2" />
                            Google bilan kirish
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
