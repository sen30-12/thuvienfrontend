import { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import VipUpgradeModal from '../components/VipUpgradeModal';
import { ChevronRight } from 'lucide-react';

export default function ProfilePage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { currentUser, updateUser, articles } = useAuth(); // Lấy articles từ context
    const location = useLocation();
    const savedSectionRef = useRef(null);

//
const userInfo = {
        name: 'Nguyễn Văn A',
        email: 'nguyen.a@example.com',
        status: 'VIP'
    };

//

const [downloads, setDownloads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //
    useEffect(() => {
        const hash = location.hash;
        if (hash === '#saved' && savedSectionRef.current) {
            savedSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [location]);

    if (!currentUser || currentUser.role === 'guest') {
        return <div className="text-center p-8">Vui lòng đăng nhập để xem trang này.</div>;
    }

    const { role, name, upgradeStatus, savedArticles } = currentUser;
    const statusMap = { user: 'Thành viên thường', vip: 'Thành viên VIP', admin: 'Quản trị viên' };

    const savedArticleDetails = articles.filter(article => (savedArticles || []).includes(article.id));

    const handleConfirmPayment = () => {
        updateUser(currentUser.id, { upgradeStatus: 'pending' });
        setIsModalOpen(false);
        alert('Yêu cầu của bạn đã được gửi. Quản trị viên sẽ sớm xem xét và nâng cấp tài khoản cho bạn.');
    };

    let vipUpgradeHtml = '';
    if (role === 'user') {
        if (upgradeStatus === 'pending') {
            vipUpgradeHtml = (
                <div className="mt-8 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-r-lg" role="alert">
                    <p className="font-bold">Đang chờ duyệt</p>
                    <p>Yêu cầu nâng cấp VIP của bạn đang được xử lý. Vui lòng chờ quản trị viên xác nhận.</p>
                </div>
            );
        } else {
            vipUpgradeHtml = (
                <div className="mt-8 bg-gradient-to-r from-[#FFFACD] to-[#FFD1DC] p-6 rounded-lg text-center">
                    <h3 className="text-xl font-bold font-baloo">Nâng cấp tài khoản</h3>
                    <p className="mt-2 mb-4 text-gray-600">Mở khóa toàn bộ tính năng với tài khoản VIP.</p>
                    <button onClick={() => setIsModalOpen(true)} className="bg-[#FF8FAB] text-white font-bold py-2 px-5 rounded-full hover:bg-[#FB6F92]">Nâng cấp lên VIP</button>
                </div>
            );
        }
    }

    return (
        <>
            <div className="bg-white p-8 rounded-lg shadow-md space-y-10">
                <div>
                    <h1 className="text-3xl font-bold font-baloo mb-6">Hồ sơ của {name}</h1>
                    <p className="text-lg"><strong>Trạng thái:</strong> <span className="text-[#FF8FAB] font-bold">{statusMap[role]}</span></p>
                    {vipUpgradeHtml}
                </div>

                <div ref={savedSectionRef} id="saved" className="scroll-mt-20">
                    <h2 className="text-2xl font-bold font-baloo mb-4">Tài liệu đã lưu ({savedArticleDetails.length})</h2>
                    <div className="space-y-4">
                        {savedArticleDetails.length > 0 ? savedArticleDetails.map(article => (
                            <Link key={article.id} to={`/article/${article.id}`} className="flex items-center bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors">
                                <img src={article.imageUrl} alt={article.title} className="w-16 h-16 object-cover rounded-md mr-4" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800">{article.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">{article.category}</p>
                                </div>
                                <ChevronRight className="text-gray-400" />
                            </Link>
                        )) : (
                            <p className="text-gray-500 italic">Bạn chưa lưu tài liệu nào.</p>
                        )}
                    </div>
                </div>
            </div>
            {isModalOpen && <VipUpgradeModal onClose={() => setIsModalOpen(false)} onConfirm={handleConfirmPayment} />}
        </>


    );
}
