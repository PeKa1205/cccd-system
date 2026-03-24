import React, { useState, useEffect } from 'react';
import { 
  Scan, History, LogOut, UserCheck, FileText, 
  ChevronLeft, Printer, Save, Trash2, X, CreditCard, Eye, RotateCcw
} from 'lucide-react';
import { mockCCCDData } from '../api/mockData';

// IMPORT CÁC BIỂU MẪU TỪ THƯ MỤC TEMPLATES
import HopDongLaoDong from '../templates/HopDongLaoDong';
import GiayUyQuyen from '../templates/GiayUyQuyen'; 
import ThoaThuanBaoMat from '../templates/ThoaThuanBaoMat'; 
import HopDongKhoanViec from '../templates/HopDongKhoanViec';
import ThoaThuanChamDut from '../templates/ThoaThuanChamDut'; // ĐÃ THÊM MẪU SỐ 5

// --- COMPONENT TRANG LỊCH SỬ ---
const HistoryView = ({ onViewRecord }) => {
  const [historyData, setHistoryData] = useState([]);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('scanHistory') || '[]');
    setHistoryData(data);
  }, []);

  const deleteRecord = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Bạn có chắc chắn muốn xóa bản ghi này?")) {
      const updated = historyData.filter(item => item.id !== id);
      setHistoryData(updated);
      localStorage.setItem('scanHistory', JSON.stringify(updated));
    }
  };

  const clearAllHistory = () => {
    if (window.confirm("Xóa TOÀN BỘ lịch sử?")) {
      setHistoryData([]);
      localStorage.removeItem('scanHistory');
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
        <h2 style={{ color: '#1e293b' }}>Lịch sử hệ thống</h2>
        {historyData.length > 0 && (
          <button onClick={clearAllHistory} style={{ color: '#ef4444', border: '1px solid #fca5a5', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' }}>
             Xóa tất cả
          </button>
        )}
      </div>
      <div style={{ backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f8f9fa' }}>
            <tr>
              <th style={{ padding: '15px' }}>Ngày lưu</th>
              <th style={{ padding: '15px' }}>Họ và Tên</th>
              <th style={{ padding: '15px' }}>Loại biểu mẫu</th>
              <th style={{ padding: '15px', textAlign: 'center' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {historyData.length > 0 ? historyData.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #eee', cursor: 'pointer' }} onClick={() => onViewRecord(item)}>
                <td style={{ padding: '15px' }}>{item.saveDate}</td>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{item.userName}</td>
                <td style={{ padding: '15px' }}>{item.templateName}</td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                    <Eye size={18} color="#2563eb" />
                    <Trash2 size={18} color="#ef4444" onClick={(e) => deleteRecord(item.id, e)} />
                  </div>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="4" style={{ padding: '30px', textAlign: 'center' }}>Chưa có lịch sử.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- COMPONENT CHÍNH ---
export default function Scanner() {
  const [view, setView] = useState('scan');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [data, setData] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [manualData, setManualData] = useState({});

  // CẬP NHẬT: ĐÃ CÓ ĐỦ 5 MẪU
  const templates = [
    { id: 1, title: "Hợp đồng lao động", description: "Mẫu chuẩn 2026", pages: 5 },
    { id: 2, title: "Giấy ủy quyền", description: "Mẫu hành chính", pages: 2 },
    { id: 3, title: "Thỏa thuận bảo mật", description: "Biên bản NDA", pages: 2 },
    { id: 4, title: "Hợp đồng khoán việc", description: "Hợp đồng part-time, CTV", pages: 2 }, 
    { id: 5, title: "Thỏa thuận chấm dứt HĐLĐ", description: "Biên bản nghỉ việc", pages: 2 }, // MẪU SỐ 5 ĐÂY
  ];
  
  const handleLogout = () => { localStorage.clear(); window.location.href = '/'; };

  const handleReset = () => {
    if (window.confirm("Bạn có muốn xóa toàn bộ thông tin để làm mới biểu mẫu?")) {
      setData({}); 
      setManualData({});
      const currentTmp = selectedTemplate;
      setSelectedTemplate(null);
      setTimeout(() => setSelectedTemplate(currentTmp), 50);
    }
  };

  const handleViewRecord = (record) => {
    const template = templates.find(t => t.title === record.templateName);
    setSelectedTemplate(template || templates[0]);
    setData(record);
    setView('scan');
  };

  const handleSave = () => {
    const hoTen = data?.hoTen || data?.userName;
    if (!hoTen) return alert("Vui lòng quét thẻ!");
    
    const existingHistory = JSON.parse(localStorage.getItem('scanHistory') || '[]');
    const recordToSave = {
      id: Date.now(),
      templateName: selectedTemplate.title,
      saveDate: new Date().toLocaleString('vi-VN'),
      userName: hoTen,
      hoTen: hoTen,
      soCCCD: data.soCCCD || data.userCCCD,
      diaChi: data.diaChi || data.userAddress,
      ngaySinh: data.ngaySinh || data.userBirth,
      ngayCap: data.ngayCap || data.userIssueDate,
      noiCap: data.noiCap || data.userNoiCap,
      gioiTinh: data.gioiTinh || data.userGender,
      ...manualData
    };
    localStorage.setItem('scanHistory', JSON.stringify([recordToSave, ...existingHistory]));
    alert("Đã lưu thành công tất cả thông tin!");
  };

  return (
    <div className="print-wrapper" style={{ display: 'flex', height: '100vh', backgroundColor: '#f0f2f5' }}>
      <aside className="no-print" style={{ width: '260px', backgroundColor: '#fff', borderRight: '1px solid #ddd', padding: '20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '40px', color: '#2563eb', fontWeight: 'bold', fontSize: '20px' }}><UserCheck size={28} /> CCCD SYSTEM</div>
        <nav style={{ flex: 1 }}>
          <div onClick={() => { setView('scan'); setSelectedTemplate(null); }} style={{ display: 'flex', gap: '10px', padding: '12px', borderRadius: '8px', cursor: 'pointer', backgroundColor: view === 'scan' ? '#eff6ff' : 'transparent', color: view === 'scan' ? '#2563eb' : '#64748b' }}> <Scan size={20} /> <strong>Quét thẻ mới</strong> </div>
          <div onClick={() => setView('history')} style={{ display: 'flex', gap: '10px', padding: '12px', borderRadius: '8px', cursor: 'pointer', backgroundColor: view === 'history' ? '#eff6ff' : 'transparent', color: view === 'history' ? '#2563eb' : '#64748b' }}> <History size={20} /> <strong>Lịch sử</strong> </div>
        </nav>
        <button onClick={handleLogout} style={{ padding: '12px', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}> <LogOut size={20} /> Đăng xuất </button>
      </aside>

      <main className="print-main" style={{ flex: 1, padding: '40px', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {view === 'history' ? (
          <HistoryView onViewRecord={handleViewRecord} />
        ) : !selectedTemplate ? (
          <div style={{ width: '100%', maxWidth: '900px' }}>
            <h2 style={{ marginBottom: '25px' }}>Chọn loại biểu mẫu</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
              {templates.map(tmp => (
                <div key={tmp.id} onClick={() => setSelectedTemplate(tmp)} style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
                  <FileText size={32} color="#2563eb" style={{ marginBottom: '10px' }} />
                  <h3>{tmp.title}</h3>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="print-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="no-print" style={{ width: '210mm', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <button onClick={() => setSelectedTemplate(null)} style={{ color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}> <ChevronLeft /> Quay lại</button>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleReset} style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}> 
                  <RotateCcw size={18} /> Xóa dữ liệu
                </button>
                <button onClick={() => setIsScanning(true)} style={{ padding: '10px 20px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}> 
                  <CreditCard size={18} /> Quét thẻ
                </button>
                <button onClick={handleSave} style={{ padding: '10px 20px', backgroundColor: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}> 
                  <Save size={18} /> Lưu</button>
                <button onClick={() => window.print()} style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}> 
                  <Printer size={18} /> In / Xuất PDF q </button>
              </div>
            </div>

            <div id="print-content" style={{ width: '210mm', backgroundColor: '#fff', padding: '20mm 15mm 20mm 25mm', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', boxSizing: 'border-box' }}>
              {selectedTemplate.id === 1 ? (
                <HopDongLaoDong data={data} onDataChange={(val) => setManualData(val)} />
              ) : selectedTemplate.id === 2 ? (
                <GiayUyQuyen data={data} onDataChange={(val) => setManualData(val)} />
              ) : selectedTemplate.id === 3 ? (
                <ThoaThuanBaoMat data={data} onDataChange={(val) => setManualData(val)} />
              ) : selectedTemplate.id === 4 ? (
                <HopDongKhoanViec data={data} onDataChange={(val) => setManualData(val)} />
              ) : selectedTemplate.id === 5 ? (
                <ThoaThuanChamDut data={data} onDataChange={(val) => setManualData(val)} />
              ) : (
                <div style={{ textAlign: 'center', marginTop: '100px', color: '#ccc' }}>Nội dung biểu mẫu đang cập nhật...</div>
              )}
            </div>
          </div>
        )}
      </main>

      {isScanning && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', width: '850px', borderRadius: '12px', padding: '35px', position: 'relative' }}>
            <button onClick={() => setIsScanning(false)} style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: 'none', cursor: 'pointer' }}><X size={28} /></button>
            <h2 style={{ textAlign: 'center', marginBottom: '35px', color: '#1e293b', fontWeight: 'bold' }}>Thông Tin Căn Cước Công Dân</h2>
            <div style={{ display: 'flex', gap: '30px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div style={{ borderBottom: '1px solid #334155', padding: '10px 0' }}>Số CCCD: <strong>{data?.soCCCD || data?.userCCCD || "..."}</strong></div>
                  <div style={{ borderBottom: '1px solid #334155', padding: '10px 0' }}>Họ và tên: <strong>{data?.hoTen || data?.userName || "..."}</strong></div>
                  <div style={{ borderBottom: '1px solid #334155', padding: '10px 0' }}>Ngày sinh: <strong>{data?.ngaySinh || data?.userBirth || "..."}</strong></div>
                  <div style={{ borderBottom: '1px solid #334155', padding: '10px 0' }}>Ngày cấp: <strong>{data?.ngayCap || data?.userIssueDate || "..."}</strong></div>
                </div>
              </div>
            </div>
            {(!data?.hoTen && !data?.userName) ? (
              <button onClick={() => setData({...mockCCCDData})} style={{ width: '100%', marginTop: '30px', padding: '15px', backgroundColor: '#22c55e', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>NHẤN ĐỂ GIẢ LẬP QUÉT THẺ</button>
            ) : (
              <button onClick={() => setIsScanning(false)} style={{ width: '100%', marginTop: '30px', padding: '15px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>XÁC NHẬN & ĐIỀN VÀO BIỂU MẪU</button>
            )}
          </div>
        </div>
      )}

      {/* STYLE CHỐNG TRANG TRẮNG VÀ ÉP MÀU CHỮ ĐEN */}
      <style>{`
        /* 1. ÉP MÀU ĐEN CHO MỌI TIÊU ĐỀ VÀ CHỮ TRONG TỜ GIẤY A4 */
        #print-content h2, #print-content h3, #print-content p, #print-content span, #print-content div, #print-content strong {
          color: #000 !important;
        }

        @media print {
          /* 2. Tắt Flexbox ở toàn bộ các khung bao bọc bên ngoài để chống trang trắng */
          .print-wrapper, .print-main, .print-container {
            display: block !important;
            height: auto !important;
            overflow: visible !important;
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          aside, .no-print, button, nav { display: none !important; }
          
          @page { 
            size: A4 portrait; 
            margin: 15mm 20mm 15mm 20mm !important; 
          }
          
          body, html { 
            height: auto !important; 
            background: white !important; 
            margin: 0 !important; 
            padding: 0 !important; 
          }
          
          #print-content { 
            width: 100% !important; 
            height: auto !important;
            padding: 0 !important; 
            margin: 0 !important; 
            box-shadow: none !important; 
            display: block !important;
          }
          
          /* Cho phép chữ ký nằm cùng trang với văn bản sát nhất */
          .signature-section { 
            margin-top: 30px !important; 
            page-break-inside: avoid !important; 
          }
        }
      `}</style>
    </div>
  );
}