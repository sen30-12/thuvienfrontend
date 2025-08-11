import { Users, FileText, DollarSign, BarChart2 } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
    const cardData = [
        { title: 'Người dùng mới', value: '1,200', icon: <Users className="text-blue-500" />, change: '+15%' },
        { title: 'Doanh thu tháng', value: '15,000,000đ', icon: <DollarSign className="text-green-500" />, change: '+8%' },
        { title: 'Bài viết mới', value: '85', icon: <FileText className="text-orange-500" />, change: '+20%' },
        { title: 'Lượt truy cập/ngày', value: '25,600', icon: <BarChart2 className="text-purple-500" />, change: '-2%' },
    ];

    const revenueData = {
        labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'],
        datasets: [{
            label: 'Doanh thu (triệu VNĐ)',
            data: [12, 19, 15, 22, 18, 25],
            borderColor: '#FF8FAB',
            backgroundColor: 'rgba(255, 143, 171, 0.2)',
            fill: true,
            tension: 0.4,
        }],
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold font-baloo">Bảng điều khiển</h1>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cardData.map((card, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">{card.title}</p>
                            <p className="text-2xl font-bold">{card.value}</p>
                            <p className={`text-xs ${card.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{card.change}</p>
                        </div>
                        <div className="bg-gray-100 p-3 rounded-full">
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>
            {/* Charts */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-4">Tổng quan doanh thu 6 tháng gần nhất</h2>
                <div className="h-80">
                    <Line data={revenueData} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
            </div>
        </div>
    );
}