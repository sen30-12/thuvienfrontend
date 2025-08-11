

// Giữ nguyên mảng users và categories
export const users = [
    { id: 1, name: 'Khách', email: '', role: 'guest', upgradeStatus: null, savedArticles: [] },
    { id: 2, name: 'Thành Viên A', email: 'user@example.com', role: 'user', upgradeStatus: null, savedArticles: [2, 4] }, // Thêm sẵn vài bài đã lưu để test
    { id: 3, name: 'Thành Viên B', email: 'user2@example.com', role: 'user', upgradeStatus: 'pending', savedArticles: [] },
    { id: 4, name: 'VIP Member', email: 'vip@example.com', role: 'vip', upgradeStatus: 'completed', savedArticles: [1, 2, 3, 4] },
    { id: 5, name: 'Admin', email: 'admin@example.com', role: 'admin', upgradeStatus: null, savedArticles: [] },
];
export const categories = [
    { id: 1, name: 'Khoa học', slug: 'khoa-hoc', imageUrl: 'https://placehold.co/400x300/AEC6CF/FFFFFF?text=Khoa+học' },
    { id: 2, name: 'Lịch sử', slug: 'lich-su', imageUrl: 'https://placehold.co/400x300/FFD1DC/FFFFFF?text=Lịch+sử' },
    { id: 3, name: 'Phát triển bản thân', slug: 'phat-trien-ban-than', imageUrl: 'https://placehold.co/400x300/FFFACD/FFFFFF?text=Bản+thân' },
    { id: 4, name: 'Kỹ năng mềm', slug: 'ky-nang-mem', imageUrl: 'https://placehold.co/400x300/D3D3D3/FFFFFF?text=Kỹ+năng' },
];

export const comments = [
    { 
      id: 1, 
      articleId: 1, 
      userId: 2, 
      userName: 'Thành Viên A', 
      text: 'Bài viết rất hữu ích, cảm ơn bạn!' 
    },
    { 
      id: 2, 
      articleId: 1, 
      userId: 4, 
      userName: 'VIP Member', 
      text: 'Tuyệt vời! Rất mong chờ các bài viết tiếp theo.' 
    },
];


// Cập nhật lại mảng articles, thêm isHidden: false
export const articles = [
    { id: 1, title: 'Bí quyết học tập hiệu quả', description: 'Khám phá những phương pháp học tập đã được khoa học chứng minh...', date: '05/08/2025', category: 'Phát triển bản thân', imageUrl: 'https://placehold.co/600x400/AEC6CF/333333?text=Học+Tập', content: 'Nội dung chi tiết về bí quyết học tập hiệu quả...', isHidden: false },
    { id: 2, title: 'Cuộc du hành vào vũ trụ', description: 'Cùng tìm hiểu về các hành tinh trong hệ mặt trời...', date: '04/08/2025', category: 'Khoa học', imageUrl: 'https://placehold.co/600x400/FFFACD/333333?text=Vũ+Trụ', content: 'Nội dung chi tiết về cuộc du hành vào vũ trụ...', isHidden: false },
    { id: 3, title: 'Lịch sử hình thành Trái Đất', description: 'Trải qua hàng tỷ năm, hành tinh của chúng ta đã thay đổi như thế nào?', date: '03/08/2025', category: 'Lịch sử', imageUrl: 'https://placehold.co/600x400/FFD1DC/333333?text=Trái+Đất', content: 'Nội dung chi tiết về lịch sử hình thành Trái Đất...', isHidden: true }, // Giả lập một bài bị ẩn
    { id: 4, title: 'Nghệ thuật kể chuyện', description: 'Làm thế nào để câu chuyện của bạn trở nên hấp dẫn...', date: '02/08/2025', category: 'Kỹ năng mềm', imageUrl: 'https://placehold.co/600x400/D3D3D3/333333?text=Kể+Chuyện', content: 'Nội dung chi tiết về nghệ thuật kể chuyện...', isHidden: false },
];
