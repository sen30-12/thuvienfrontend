import { Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { useAuth } from '../context/AuthContext'; // Thay đổi ở đây

export default function HomePage() {
    const navigate = useNavigate();
    const { currentUser, articles } = useAuth(); // Lấy articles từ context
    
    const handleUpgradeClick = () => {
        if (currentUser.role === 'guest') {
            navigate('/login');
        } else {
            navigate('/me');
        }
    }

    return (
        <div className="space-y-12">
            <div className="bg-gradient-to-r from-[#FFFACD] to-[#FFD1DC] p-8 rounded-xl text-center shadow-lg">
                <Award className="mx-auto text-yellow-500 w-16 h-16 mb-4" />
                <h2 className="text-3xl font-bold font-baloo text-gray-800 mb-2">Trở thành thành viên VIP!</h2>
                <p className="text-gray-700 mb-4">Tải tài liệu không giới hạn, không quảng cáo và nhiều đặc quyền khác.</p>
                <button onClick={handleUpgradeClick} className="bg-[#FF8FAB] text-white font-bold py-2 px-6 rounded-full hover:bg-[#FB6F92] transition-transform hover:scale-105">
                  Nâng cấp ngay 🏆
                </button>
            </div>
            <div>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Đề xuất cho bạn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articles.map(article => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </div>
    );
}
