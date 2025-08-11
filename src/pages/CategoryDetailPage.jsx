import { useParams, Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { articles, categories } from '../utils/data';

export default function CategoryDetailPage() {
    const { slug } = useParams();
    const category = categories.find(c => c.slug === slug);
    if (!category) return <div>Thể loại không tồn tại.</div>;
    
    const categoryArticles = articles.filter(a => a.category === category.name);

    return (
        <div>
            <h1 className="text-3xl font-bold font-baloo mb-8 text-gray-800">Thể loại: {category.name}</h1>
            <div className="space-y-4">
                {categoryArticles.length > 0 ? categoryArticles.map(article => (
                    <Link key={article.id} to={`/article/${article.id}`} className="flex items-center bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                        <img src={article.imageUrl} alt={article.title} className="w-24 h-24 object-cover rounded-md mr-4" />
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-800">{article.title}</h3>
                            <p className="text-gray-500 text-sm mt-1 line-clamp-2">{article.description}</p>
                        </div>
                        <ChevronRight className="text-gray-400" />
                    </Link>
                )) : <p>Chưa có bài viết nào trong thể loại này.</p>}
            </div>
        </div>
    );
};