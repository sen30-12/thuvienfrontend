import { useAuth } from '../../context/AuthContext';

export default function UserManagement() {
    const { users, updateUser } = useAuth();

    const handleUpgrade = (userId) => {
        updateUser(userId, { role: 'vip', upgradeStatus: 'completed' });
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold font-baloo mb-6">Quản lý người dùng</h1>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="p-3">Tên</th>
                            <th scope="col" className="p-3">Email</th>
                            <th scope="col" className="p-3">Vai trò</th>
                            <th scope="col" className="p-3">Trạng thái</th>
                            <th scope="col" className="p-3 text-right">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.filter(u => u.role !== 'guest').map(user => {
                            let actionButton = null;
                            if (user.role === 'user' && user.upgradeStatus === 'pending') {
                                actionButton = <button onClick={() => handleUpgrade(user.id)} className="bg-green-500 text-white px-3 py-1 rounded-full text-xs hover:bg-green-600">Duyệt VIP</button>;
                            } else if (user.role === 'user') {
                                actionButton = <button onClick={() => handleUpgrade(user.id)} className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs hover:bg-blue-600">Cấp VIP</button>;
                            }
                            return (
                                <tr key={user.id} className="border-b">
                                    <td className="p-3">{user.name}</td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3 capitalize">{user.role}</td>
                                    <td className="p-3">
                                        {user.upgradeStatus === 'pending' ? <span className="bg-yellow-200 text-yellow-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">Chờ duyệt</span> : ''}
                                    </td>
                                    <td className="p-3 text-right">{actionButton}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
