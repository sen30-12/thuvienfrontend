import { Link } from 'react-router-dom';
import { categories } from '../utils/data';

export default function CategoriesPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-baloo mb-8 text-center text-gray-800">Khám phá các thể loại</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map(category => (
          <Link key={category.id} to={`/category/${category.slug}`} className="group block relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <img src={category.imageUrl} alt={category.name} className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold font-baloo group-hover:scale-110 transition-transform">{category.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
