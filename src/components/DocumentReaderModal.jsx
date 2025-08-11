import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function DocumentReaderModal({ article, onClose }) {
    const { currentUser } = useAuth();
    const isVip = currentUser.role === 'vip' || currentUser.role === 'admin';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col transform transition-all">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-xl font-bold font-baloo text-gray-800">{article.title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <X size={28} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 relative">
                    {!isVip && (
                        <>
                            {/* Watermark */}
                            <div className="absolute inset-0 grid grid-cols-3 gap-8 pointer-events-none z-10 opacity-5">
                                {Array(12).fill(0).map((_, i) => (
                                    <div key={i} className="flex items-center justify-center">
                                        <p className="text-5xl font-bold text-gray-500 transform -rotate-12">My Awesome Library</p>
                                    </div>
                                ))}
                            </div>
                            {/* Ad Banner */}
                            <div className="mb-6 p-4 bg-pastel-yellow rounded-lg text-center">
                                <p className="font-bold">Quảng cáo</p>
                                <p className="text-sm text-gray-700">Nâng cấp VIP để đọc không quảng cáo!</p>
                            </div>
                        </>
                    )}
                    <div className="prose lg:prose-xl max-w-none text-gray-700 leading-relaxed space-y-4">
                        <p>{article.content}</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
