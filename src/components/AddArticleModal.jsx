import { useState, useEffect } from 'react';
import { X, UploadCloud } from 'lucide-react';
import { categories } from '../utils/data';

export default function AddArticleModal({ onClose, onAddArticle }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState(categories[0]?.name || '');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => {
        // Tạo URL xem trước khi người dùng chọn file
        if (imageFile) {
            const objectUrl = URL.createObjectURL(imageFile);
            setImagePreview(objectUrl);
            // Dọn dẹp URL khi component bị hủy
            return () => URL.revokeObjectURL(objectUrl);
        }
    }, [imageFile]);

    const handleContentFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setContent(`(Nội dung từ file: ${file.name})\n\n${event.target.result}`);
            };
            reader.readAsText(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!imageFile) {
            alert('Vui lòng tải lên một hình ảnh đại diện.');
            return;
        }
        onAddArticle({ title, description, content, category, imageFile });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold font-baloo text-gray-800">Thêm bài viết mới</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><X size={28} /></button>
                </div>
                <form id="add-article-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tiêu đề</label>
                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Hình ảnh đại diện</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Xem trước" className="mx-auto h-24 w-auto rounded-md" />
                                ) : (
                                    <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                                )}
                                <div className="flex text-sm text-gray-600">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-brand hover:text-brand-dark focus-within:outline-none">
                                        <span>Tải file lên</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
                                    </label>
                                    <p className="pl-1">hoặc kéo và thả</p>
                                </div>
                                <p className="text-xs text-gray-500">PNG, JPG, GIF tối đa 10MB</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mô tả ngắn</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nội dung đầy đủ</label>
                        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows="6" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm" required></textarea>
                        <label htmlFor="content-file-upload" className="mt-2 text-sm text-brand hover:underline cursor-pointer">
                            Hoặc tải nội dung từ file (.txt)
                            <input id="content-file-upload" type="file" className="sr-only" accept=".txt" onChange={handleContentFileChange} />
                        </label>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Thể loại</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand sm:text-sm">
                            {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                        </select>
                    </div>
                </form>
                <div className="p-4 border-t flex justify-end">
                    <button type="submit" form="add-article-form" className="bg-brand text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-dark transition-colors">
                        Lưu bài viết
                    </button>
                </div>
            </div>
        </div>
    );
}