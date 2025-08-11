import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Download, Send } from 'lucide-react';
import { articles } from '../utils/data';
import Comment from '../components/Comment';
import DocumentReaderModal from '../components/DocumentReaderModal'; // Import component mới

export default function DetailPage() {
    const { id } = useParams();
    const { currentUser, comments, addComment } = useAuth();
    const [newComment, setNewComment] = useState('');
    const [isReading, setIsReading] = useState(false); // State để quản lý modal

    const article = articles.find(a => a.id === parseInt(id));
    const articleComments = comments.filter(comment => comment.articleId === parseInt(id));

    if (!article) return <div>Bài viết không tồn tại.</div>;

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (newComment.trim() === '') return;

        if (addComment(id, newComment)) {
            setNewComment('');
        }
    };

    return (
        <>
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-lg shadow-lg">
                <img src={article.imageUrl} alt={article.title} className="w-full h-64 md:h-96 object-cover rounded-xl mb-6" />
                <div className="flex justify-between items-center mb-4">
                    <div><span className="bg-[#FFD1DC] text-[#FF8FAB] font-bold py-1 px-3 rounded-full text-sm">{article.category}</span></div>
                    <span className="text-gray-500 text-sm">{article.date}</span>
                </div>
                <h1 className="text-4xl font-bold font-baloo text-gray-900 mb-6">{article.title}</h1>

                <div className="prose lg:prose-xl max-w-none text-gray-700 leading-relaxed space-y-4">
                    <p>{article.description}</p>
                    <div className="mt-8 flex space-x-4">
                        <button onClick={() => setIsReading(true)} className="bg-[#FF8FAB] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#FB6F92] transition-colors">
                            Đọc tài liệu
                        </button>
                        {currentUser.role === 'vip' && (
                             <button className="flex items-center space-x-2 bg-[#AEC6CF] text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-blue-300 transition-colors">
                                <Download size={20} />
                                <span>Tải về (VIP)</span>
                            </button>
                        )}
                    </div>
                </div>

                <div className="mt-16">
                    <h2 className="text-2xl font-bold mb-6">Bình luận ({articleComments.length})</h2>
                    {currentUser && currentUser.role !== 'guest' ? (
                        <div className="bg-gray-50 p-4 rounded-lg mb-8">
                            <form onSubmit={handleCommentSubmit} className="relative">
                                <textarea
                                    placeholder="Viết bình luận của bạn..."
                                    rows="4"
                                    className="w-full p-3 pr-16 rounded-md border-2 border-gray-200 focus:outline-none focus:border-[#AEC6CF]"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                ></textarea>
                                <button type="submit" className="absolute right-3 top-3 bg-[#FF8FAB] p-2 rounded-full text-white hover:bg-[#FB6F92]">
                                    <Send size={20} />
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="bg-gray-100 p-4 rounded-lg mb-8 text-center text-gray-600">
                            <p><Link to="/login" className="font-bold text-brand hover:underline">Đăng nhập</Link> để tham gia bình luận.</p>
                        </div>
                    )}
                    <div className="space-y-6">
                        {articleComments.length > 0 ? (
                            articleComments.map(comment => <Comment key={comment.id} comment={comment} />)
                        ) : (
                            <p className="text-gray-500">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
                        )}
                    </div>
                </div>
            </div>
            {isReading && <DocumentReaderModal article={article} onClose={() => setIsReading(false)} />}
        </>
    );
};