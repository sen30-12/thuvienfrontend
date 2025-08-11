import React, { useState } from 'react';
import axios from 'axios';

const DownloadButton = ({ articleId, isVip }) => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleDownload = async () => {
        // Giả định bạn có một hàm kiểm tra đã đăng nhập
        const isLoggedIn = checkUserLoggedIn();
        if (!isLoggedIn) {
            setMessage('Bạn cần đăng nhập để sử dụng chức năng này.');
            // Chuyển hướng đến trang đăng nhập
            return;
        }

        if (!isVip) {
            setMessage('Bạn cần nâng cấp tài khoản VIP để tải về tài liệu.');
            // Chuyển hướng đến trang nâng cấp VIP
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            // Gửi yêu cầu POST đến API backend để lưu vào danh sách tải về
            const response = await axios.post('https://your-api-url/api/user/downloads', {
                articleId: articleId
            }, {
                // Thêm token xác thực nếu có
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('authToken')}`
                }
            });

            if (response.status === 200) {
                setMessage('Tài liệu đã được thêm vào danh sách tải về của bạn.');
            }
        } catch (error) {
            setMessage('Có lỗi xảy ra, vui lòng thử lại.');
            console.error('Download error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button
                onClick={handleDownload}
                disabled={loading}
                style={{
                    padding: '10px 20px',
                    backgroundColor: isVip ? '#007bff' : '#ccc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                {loading ? 'Đang xử lý...' : 'Tải về (VIP)'}
            </button>
            {message && <p style={{ marginTop: '10px', color: 'red' }}>{message}</p>}
        </div>
    );
};

// Hàm giả định kiểm tra trạng thái đăng nhập
const checkUserLoggedIn = () => {
    // Thay thế bằng logic kiểm tra token hoặc session của bạn
    return localStorage.getItem('authToken') ? true : false;
};

export default DownloadButton;