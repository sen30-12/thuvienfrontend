import React, { createContext, useState, useContext } from 'react';
import { users as initialUsers, comments as initialComments, articles as initialArticles } from '../utils/data';

const AuthContext = createContext({
    currentUser: null, users: [], comments: [], articles: [],
    login: () => {}, logout: () => {}, register: () => {}, updateUser: () => {},
    addComment: () => {}, addArticle: () => {}, updateArticle: () => {}, deleteArticle: () => {},
});

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(initialUsers);
  const [comments, setComments] = useState(initialComments);
  const [articles, setArticles] = useState(initialArticles);
  const [currentUser, setCurrentUser] = useState(users.find(u => u.role === 'guest'));

  const login = (email) => {
    const user = users.find(u => u.email === email);
    if (user) { setCurrentUser(user); return true; }
    return false;
  };
  const logout = () => { setCurrentUser(users.find(u => u.role === 'guest')); };
  const register = (name, email) => {
    if (users.find(u => u.email === email)) { return false; }
    const newUser = { id: Date.now(), name, email, role: 'user', upgradeStatus: null, savedArticles: [] };
    setUsers(prev => [...prev, newUser]);
    return true;
  };
  const updateUser = (userId, updates) => {
      setUsers(prev => prev.map(user => user.id === userId ? { ...user, ...updates } : user));
      if (currentUser && currentUser.id === userId) {
          setCurrentUser(prev => ({ ...prev, ...updates }));
      }
  };
  const addComment = (articleId, text) => {
    if (!currentUser || currentUser.role === 'guest') { alert('Vui lòng đăng nhập để bình luận.'); return false; }
    const newComment = { id: Date.now(), articleId: parseInt(articleId), userId: currentUser.id, userName: currentUser.name, text };
    setComments(prev => [...prev, newComment]);
    return true;
  };
  const addArticle = (articleData) => {
     const newArticle = {
         id: Date.now(),
         date: new Date().toLocaleDateString('vi-VN'),
         isHidden: false, // Mặc định bài viết mới sẽ hiển thị
         ...articleData,
         imageUrl: articleData.imageFile ? URL.createObjectURL(articleData.imageFile) : articleData.imageUrl,
     };
    delete newArticle.imageFile;
    setArticles(prev => [newArticle, ...prev]);
  };
  const updateArticle = (articleId, updatedData) => {
    setArticles(prevArticles =>
        prevArticles.map(article =>
            article.id === articleId ? { ...article, ...updatedData } : article
        )
    );
  };
  const deleteArticle = (articleId) => {
    setArticles(prevArticles => prevArticles.filter(article => article.id !== articleId));
  };

  const value = { currentUser, users, comments, articles, login, logout, register, updateUser, addComment, addArticle, updateArticle, deleteArticle };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) { throw new Error('useAuth must be used within an AuthProvider'); }
  return context;
};