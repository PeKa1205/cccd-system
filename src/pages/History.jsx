import React, { useEffect, useState } from 'react';
import { Trash2, Eye, FileText, Calendar, User } from 'lucide-react';

export default function History() {
  const [historyData, setHistoryData] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('scanHistory') || '[]');
    setHistoryData(data);
  }, []);

  const deleteRecord = (id) => {
    if(window.confirm("Bạn có chắc chắn muốn xóa bản ghi này?")) {
      const updated = historyData.filter(item => item.id !== id);
      setHistoryData(updated);
      localStorage.setItem('scanHistory', JSON.stringify(updated));
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#333', margin: 0 }}>Lịch sử lưu trữ hệ thống</h2>
        <span style={{ backgroundColor: '#007bff', color: '#fff', padding: '5px 15px', borderRadius: '20px', fontSize: '14px' }}>
          Tổng cộng: {historyData.length} bản ghi
        </span>
      </div>

      <div style={{ backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: '#f8f9fa' }}>
            <tr>
              <th style={{ padding: '20px', color: '#666' }}><Calendar size={16} /> Ngày lưu</th>
              <th style={{ padding: '20px', color: '#666' }}><User size={16} /> Họ và Tên</th>
              <th style={{ padding: '20px', color: '#666' }}>Số CCCD</th>
              <th style={{ padding: '20px', color: '#666' }}><FileText size={16} /> Loại biểu mẫu</th>
              <th style={{ padding: '20px', color: '#666', textAlign: 'center' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {historyData.length > 0 ? historyData.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0', transition: '0.2s' }}>
                <td style={{ padding: '20px', fontSize: '14px', color: '#555' }}>{item.saveDate}</td>
                <td style={{ padding: '20px', fontWeight: 'bold', color: '#333' }}>{item.userName}</td>
                <td style={{ padding: '20px', color: '#555' }}>{item.userCCCD}</td>
                <td style={{ padding: '20px' }}>
                  <span style={{ backgroundColor: '#e7f1ff', color: '#007bff', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>
                    {item.templateName}
                  </span>
                </td>
                <td style={{ padding: '20px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                    <button style={{ color: '#28a745', background: 'none', border: 'none', cursor: 'pointer' }} title="Xem lại">
                      <Eye size={20} />
                    </button>
                    <button onClick={() => deleteRecord(item.id)} style={{ color: '#dc3545', background: 'none', border: 'none', cursor: 'pointer' }} title="Xóa">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ padding: '50px', textAlign: 'center', color: '#999' }}>
                  <div style={{ fontSize: '16px' }}>Chưa có dữ liệu nào được lưu.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}