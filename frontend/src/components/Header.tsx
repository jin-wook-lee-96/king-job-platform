import { Baby, Bell, Search, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="sticky top-0 z-50 glass border-b border-primary-100/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo & Main Nav */}
                    <div className="flex items-center gap-10">
                        <Link to="/" className="flex items-center gap-2 cursor-pointer group">
                            <div className="bg-gradient-to-tr from-accent-500 to-accent-400 p-2 rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300">
                                <Baby className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-primary-700 transition-colors">
                                아이들림
                            </span>
                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/" className="text-[15px] font-medium text-slate-600 hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-200">
                                채용공고
                            </Link>
                            <Link to="/career" className="text-[15px] font-medium text-slate-600 hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-200">
                                커리어
                            </Link>
                            <Link to="/community" className="text-[15px] font-medium text-slate-600 hover:text-primary-600 hover:-translate-y-0.5 transition-all duration-200">
                                커뮤니티
                            </Link>
                        </nav>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="hidden sm:flex items-center gap-2 mr-2">
                            <button className="p-2.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-all">
                                <Search className="w-5 h-5" />
                            </button>
                            <button className="p-2.5 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-all relative">
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-accent-500 rounded-full ring-2 ring-white" />
                            </button>
                        </div>

                        <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

                        <div className="flex items-center gap-3">
                            <button className="hidden sm:block text-[14px] font-medium text-slate-500 hover:text-slate-900 transition-colors">
                                기업 서비스
                            </button>
                            <Link to="/login" className="hidden sm:block px-5 py-2 text-[14px] font-semibold text-white bg-slate-900 rounded-full hover:bg-slate-800 hover:shadow-lg transition-all transform active:scale-95">
                                로그인
                            </Link>
                        </div>

                        <button className="sm:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
