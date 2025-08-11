import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { register } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        if (register(name, email)) {
            alert('Đăng ký thành công! Vui lòng đăng nhập.');
            navigate('/login');
        } else {
            alert('Email này đã được sử dụng.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold font-baloo text-center mb-2">Tạo tài khoản mới</h2>
                <p className="text-center text-gray-500 mb-8">Tham gia cộng đồng của chúng tôi!</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Họ và tên</label>
                        <div className="mt-1 relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input type="text" name="name" id="name" className="w-full py-2 pl-10 pr-4 rounded-full border-2 border-[#AEC6CF] focus:outline-none focus:border-[#FF8FAB]" required />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Địa chỉ email</label>
                        <div className="mt-1 relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input type="email" name="email" id="email" className="w-full py-2 pl-10 pr-4 rounded-full border-2 border-[#AEC6CF] focus:outline-none focus:border-[#FF8FAB]" required />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mật khẩu</label>
                        <div className="mt-1 relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input type={showPassword ? 'text' : 'password'} name="password" id="password" className="w-full py-2 pl-10 pr-10 rounded-full border-2 border-[#AEC6CF] focus:outline-none focus:border-[#FF8FAB]" required />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-[#FF8FAB] text-white font-bold py-3 rounded-full hover:bg-[#FB6F92] transition-colors">Tạo tài khoản</button>
                </form>
                <div className="mt-6">
                    <p className="text-center text-sm text-gray-600">Đã có tài khoản? <Link to="/login" className="font-medium text-[#FF8FAB] hover:underline">Đăng nhập</Link></p>
                </div>
            </div>
        </div>
    );
}
