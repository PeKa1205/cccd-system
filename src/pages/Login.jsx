import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Lock } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === '123456') {
      localStorage.setItem('token', 'authenticated_success');
      // Sử dụng window.location để reset trạng thái ứng dụng cho an toàn
      window.location.href = '/scanner'; 
    } else {
      alert("Sai tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon-circle"><ShieldCheck size={40} color="#007bff" /></div>
        <h1>HỆ THỐNG CCCD</h1>
        <p>Đăng nhập để tiếp tục quản lý</p>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <User className="input-icon" size={20} />
            <input type="text" placeholder="Tên đăng nhập" onChange={e => setUser(e.target.value)} required />
          </div>
          <div className="input-group">
            <Lock className="input-icon" size={20} />
            <input type="password" placeholder="Mật khẩu" onChange={e => setPass(e.target.value)} required />
          </div>
          <button type="submit" className="login-btn">ĐĂNG NHẬP</button>
        </form>
      </div>
    </div>
  );
}