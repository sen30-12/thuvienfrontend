import { NavLink, useLocation } from 'react-router-dom';
import { User, Bookmark, History, MessageSquare, LayoutDashboard, FileText, Users, BarChart2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { currentUser } = useAuth();
    const location = useLocation();

    const commonLinks = [
        { icon: User, text: 'Hồ sơ người dùng', path: '/me' },
        { icon: Bookmark, text: 'Danh sách đã lưu', path: '/me#saved' },
        { icon: History, text: 'Lịch sử đọc', path: '/me#history' },
        { icon: MessageSquare, text: 'Bình luận của tôi', path: '/me#comments' },
    ];
    // Cập nhật các link của Admin
    const adminLinks = [
        { icon: LayoutDashboard, text: 'Bảng điều khiển', path: '/admin' },
        { icon: Users, text: 'Quản lý người dùng', path: '/admin/users' },
        { icon: FileText, text: 'Quản lý nội dung', path: '/admin/content' },
        { icon: BarChart2, text: 'Thống kê', path: '/admin/stats' },
    ];

    const links = currentUser.role === 'admin' ? adminLinks : commonLinks;
    const title = currentUser.role === 'admin' ? 'Bảng điều khiển Admin' : 'Tài khoản của tôi';

    return (
        <aside className="w-full md:w-64 shrink-0 bg-gray-50 p-4 rounded-lg shadow-sm self-start">
            <h3 className="font-bold text-lg mb-4 text-gray-700">{title}</h3>
            <nav className="space-y-2">
                {links.map((link, index) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <NavLink
                            key={index}
                            to={link.path}
                            end
                            className={`flex items-center space-x-3 p-2 rounded-md transition-colors text-gray-600 hover:bg-pastel-pink hover:text-brand ${isActive ? 'bg-pastel-pink text-brand font-bold' : ''}`}
                        >
                            <link.icon size={20} />
                            <span>{link.text}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
};
