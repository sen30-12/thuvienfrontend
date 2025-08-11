import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export default function Statistics() {
    const trafficData = {
        labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
        datasets: [{
            label: 'Lượt truy cập tuần',
            data: [1200, 1900, 1500, 2200, 1800, 2500, 2100],
            backgroundColor: '#AEC6CF',
        }],
    };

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
            <h1 className="text-3xl font-bold font-baloo">Thống kê chi tiết</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Lượt truy cập</h2>
                    <div className="h-80">
                        <Bar data={trafficData} options={{ responsive: true, maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Doanh thu</h2>
                    <div className="h-80">
                        <Line data={revenueData} options={{ responsive: true, maintainAspectRatio: false }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
