import { Link } from 'react-router-dom';

export default function ArticleCard({ article }) {
    return (
        <Link to={`/article/${article.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h3 className="text-xl font-bold font-baloo text-gray-800 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">{article.description}</p>
                <span className="text-xs text-gray-400">{article.date}</span>
            </div>
        </Link>
    );
};