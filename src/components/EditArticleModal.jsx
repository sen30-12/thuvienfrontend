import { useState } from 'react';
import { X } from 'lucide-react';
import { categories } from '../utils/data';

export default function EditArticleModal({ article, onClose, onUpdateArticle }) {
    const [title, setTitle] = useState(article.title);
    const [description, setDescription] = useState(article.description);
    const [content, setContent] = useState(article.content);
    const [category, setCategory] = useState(article.category);

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdateArticle(article.id, { title, description, content, category });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold font-baloo text-gray-800">Chỉnh sửa bài viết</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><X size={28} /></button>
                </div>
                <form id="edit-article-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mô tả ngắn</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nội dung đầy đủ</label>
                        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="6" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Thể loại</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm">
                            {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                        </select>
                    </div>
                </form>
                <div className="p-4 border-t flex justify-end">
                    <button type="submit" form="edit-article-form" className="bg-brand text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-dark transition-colors">
                        Lưu thay đổi
                    </button>
                </div>
            </div>
        </div>
    );
}
