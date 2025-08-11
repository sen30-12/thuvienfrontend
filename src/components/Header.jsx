import { Link, useNavigate } from 'react-router-dom';
import { Search, LogIn, UserPlus, LogOut, BookCopy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
      e.preventDefault();
      const query = e.target.elements['search-input'].value;
      navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
                <BookCopy className="text-[#FF8FAB] w-8 h-8" />
                <span className="text-2xl font-baloo font-bold text-gray-800">My Awesome Library</span>
            </Link>
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
                <form onSubmit={handleSearch} className="relative w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input name="search-input" type="text" placeholder="Tìm tài liệu hoặc bài viết..." className="w-full py-2 pl-11 pr-4 rounded-full border-2 border-[#AEC6CF] focus:outline-none focus:border-[#FF8FAB] transition-colors"/>
                </form>
            </div>
            <nav className="flex items-center space-x-6">
                <Link to="/" className="text-gray-600 hover:text-[#FF8FAB] transition-colors">Trang chủ</Link>
                <Link to="/categories" className="text-gray-600 hover:text-[#FF8FAB] transition-colors">Thể loại</Link>
                {currentUser && currentUser.role !== 'guest' && <Link to="/me" className="text-gray-600 hover:text-[#FF8FAB] transition-colors">Tôi</Link>}
                <div className="flex items-center space-x-2">
                    {currentUser && currentUser.role === 'guest' ? (
                      <>
                        <Link to="/login" className="flex items-center space-x-1.5 bg-[#AEC6CF] text-gray-700 px-4 py-2 rounded-full hover:bg-blue-300 transition-colors">
                            <LogIn size={16} /><span>Đăng nhập</span>
                        </Link>
                        <Link to="/register" className="flex items-center space-x-1.5 bg-[#FF8FAB] text-white px-4 py-2 rounded-full hover:bg-[#FB6F92] transition-colors">
                            <UserPlus size={16} /><span>Đăng ký</span>
                        </Link>
                      </>
                    ) : (
                      <button onClick={handleLogout} className="flex items-center space-x-1.5 bg-gray-200 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-300 transition-colors">
                          <LogOut size={16} /><span>Đăng xuất</span>
                      </button>
                    )}
                </div>
            </nav>
        </div>
    </header>
  );
}
