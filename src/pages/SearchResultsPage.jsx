import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // Thêm import này
import ArticleCard from '../components/ArticleCard';

export default function SearchResultsPage() {
    const [searchParams] = useSearchParams();
    const { articles } = useAuth(); // Lấy articles từ context
    const query = searchParams.get('q') || '';

    const searchResults = query
        ? articles.filter(article =>
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.description.toLowerCase().includes(query.toLowerCase()) ||
            article.content.toLowerCase().includes(query.toLowerCase())
          )
        : [];

    return (
        <div>
            <h1 className="text-3xl font-bold font-baloo mb-8 text-gray-800">
                Kết quả tìm kiếm cho: <span className="text-[#FF8FAB]">{query}</span>
            </h1>
            {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {searchResults.map(article => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <SearchX className="mx-auto text-gray-400 w-16 h-16 mb-4" />
                    <p className="text-gray-500">Không tìm thấy kết quả nào cho từ khóa "{query}".</p>
                </div>
            )}
        </div>
    );
}