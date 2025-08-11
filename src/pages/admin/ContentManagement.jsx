import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Edit, Trash2, PlusCircle, Eye, EyeOff } from 'lucide-react';
import AddArticleModal from '../../components/AddArticleModal';
import EditArticleModal from '../../components/EditArticleModal'; // Import component mới

export default function ContentManagement() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null); // State để quản lý việc sửa
    const { articles, addArticle, updateArticle, deleteArticle } = useAuth();

    const handleDelete = (articleId) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
            deleteArticle(articleId);
        }
    };

    const handleToggleVisibility = (article) => {
        updateArticle(article.id, { isHidden: !article.isHidden });
    };

    return (
        <>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold font-baloo">Quản lý nội dung</h1>
                    <button onClick={() => setIsAddModalOpen(true)} className="flex items-center space-x-2 bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark">
                        <PlusCircle size={20} />
                        <span>Thêm bài viết</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="p-3">Tiêu đề</th>
                                <th scope="col" className="p-3">Thể loại</th>
                                <th scope="col" className="p-3">Ngày đăng</th>
                                <th scope="col" className="p-3 text-right">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.map(article => (
                                <tr key={article.id} className={`border-b ${article.isHidden ? 'bg-gray-100 text-gray-400' : ''}`}>
                                    <td className="p-3 font-medium">{article.title}</td>
                                    <td className="p-3">{article.category}</td>
                                    <td className="p-3">{article.date}</td>
                                    <td className="p-3 text-right space-x-2">
                                        <button onClick={() => handleToggleVisibility(article)} className={`p-1 hover:text-gray-800 ${article.isHidden ? 'text-gray-400' : 'text-green-600'}`}>
                                            {article.isHidden ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                        <button onClick={() => setEditingArticle(article)} className="p-1 text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                                        <button onClick={() => handleDelete(article.id)} className="p-1 text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isAddModalOpen && <AddArticleModal onClose={() => setIsAddModalOpen(false)} onAddArticle={addArticle} />}
            {editingArticle && <EditArticleModal article={editingArticle} onClose={() => setEditingArticle(null)} onUpdateArticle={updateArticle} />}
        </>
    );
}