import { Gem } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function VipUpgradeModal({ onClose, onConfirm }) {
    const { currentUser } = useAuth();
    const amount = 50000;
    const transactionId = `VIP${currentUser.id}${Date.now()}`;
    const qrData = `https://img.vietqr.io/image/970436-0987654321-compact.png?amount=${amount}&addInfo=${transactionId}&accountName=MY AWESOME LIBRARY`;

    const handleCopy = () => {
        navigator.clipboard.writeText(transactionId).then(() => {
            alert('Đã sao chép nội dung chuyển khoản!');
        });
    };

    return (
        // Lớp phủ toàn màn hình
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            {/* Bảng modal với chiều cao tối đa và layout flex-col */}
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg text-center transform transition-all flex flex-col max-h-[90vh]">

                {/* Khu vực nội dung có thể cuộn */}
                <div className="overflow-y-auto p-6">
                    <Gem className="mx-auto text-yellow-500 w-16 h-16 mb-4 shrink-0" />
                    <h2 className="text-2xl font-bold font-baloo text-gray-800 mb-2">Nâng cấp tài khoản VIP</h2>
                    <p className="text-gray-600 mb-4">Quét mã QR để thanh toán phí thành viên là <strong>{amount.toLocaleString('vi-VN')} VNĐ</strong>.</p>

                    {/* Giới hạn kích thước ảnh QR */}
                    <img src={qrData} alt="Mã QR thanh toán" className="mx-auto rounded-lg border-4 border-[#FF8FAB] shadow-lg w-full max-w-[280px] h-auto"/>

                    <div className="mt-4 bg-gray-100 p-3 rounded-lg">
                        <p className="text-sm">Nội dung chuyển khoản:</p>
                        <p className="font-bold text-lg text-[#FF8FAB] break-words">{transactionId}</p>
                        <button onClick={handleCopy} className="mt-2 text-xs bg-gray-200 px-2 py-1 rounded-md hover:bg-gray-300">Sao chép</button>
                    </div>
                    <p className="text-xs text-gray-500 mt-4">Sau khi hoàn tất chuyển khoản, vui lòng nhấn nút bên dưới.</p>
                </div>

                {/* Chân trang modal với các nút, nằm ngoài khu vực cuộn */}
                <div className="mt-auto p-6 pt-4 border-t flex flex-col sm:flex-row gap-3 justify-center shrink-0">
                    <button onClick={onConfirm} className="w-full sm:w-auto bg-green-500 text-white font-bold py-3 px-6 rounded-full hover:bg-green-600 transition-colors">Tôi đã hoàn tất thanh toán</button>
                    <button onClick={onClose} className="w-full sm:w-auto bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-full hover:bg-gray-300">Để sau</button>
                </div>
            </div>
        </div>
    );
}