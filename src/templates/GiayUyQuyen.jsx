import React, { useState, useEffect } from 'react';

const GiayUyQuyen = ({ data, onDataChange }) => {
  // Khởi tạo state: Gộp nd1, nd2, nd3 thành 1 biến 'nd' duy nhất
  const [extra, setExtra] = useState({
    place: '', d: '', m: '', y: new Date().getFullYear().toString(),
    noiCapA: '', quocTichA: 'Việt Nam',
    tenB: '', dcB: '', cccdB: '', ngayCapB: '', noiCapB: '', quocTichB: 'Việt Nam',
    nd: '', // <-- Dùng 1 biến chung cho nội dung
    soBan: '02', soBanGiu: '01'
  });

  useEffect(() => {
    if (onDataChange) onDataChange(extra);
  }, [extra, onDataChange]);

  useEffect(() => {
    if (data) {
      setExtra(prev => ({ 
        ...prev, 
        ...data,
        noiCapA: data.noiCapA || data.noiCap || prev.noiCapA
      }));
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExtra(prev => ({ ...prev, [name]: value }));
  };

  const s = (name, minW) => ({
    border: 'none', 
    borderBottom: '1px dashed #444', 
    fontFamily: '"Times New Roman"',
    fontSize: '13pt', 
    padding: '0 2px', 
    backgroundColor: '#fff9c4', 
    outline: 'none',
    color: '#000 !important',
    width: extra[name] ? `${(String(extra[name]).length * 9.5) + 15}px` : `${minW}px`,
    minWidth: `${minW}px`, 
    display: 'inline-block', 
    verticalAlign: 'bottom'
  });

  return (
    <div className="document-container" style={{ fontFamily: '"Times New Roman"', textAlign: 'justify', lineHeight: '1.5', fontSize: '13pt', color: '#000' }}>
      <style>{`
        .document-container input, .document-container textarea { color: #000 !important; -webkit-text-fill-color: #000 !important; }
        /* Ẩn màu nền của cả input và textarea khi in */
        @media print { 
          input, textarea { background: none !important; border: none !important; resize: none !important; } 
        }
      `}</style>

      {/* ĐẦU TRANG */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong> <br />
        <strong style={{ textDecoration: 'underline' }}>Độc lập – Tự do – Hạnh phúc</strong> <br />
        <span style={{ display: 'inline-block', marginTop: '5px' }}>----------------- o0o -----------------</span>
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '16pt', marginTop: '20px', marginBottom: '5px' }}>GIẤY ỦY QUYỀN</h2>
      <div style={{ textAlign: 'center', fontSize: '13pt', marginBottom: '20px' }}>(Dành cho cá nhân)</div>

      <div style={{ fontStyle: 'italic', marginBottom: '15px' }}>
        - Căn cứ Bộ luật Dân sự nước Cộng hòa xã hội chủ nghĩa Việt Nam. <br />
        - Căn cứ vào các văn bản hiến pháp hiện hành.
      </div>

      <p style={{ textAlign: 'right', fontStyle: 'italic' }}>
        <input name="place" value={extra.place} placeholder="địa điểm..." onChange={handleChange} style={s('place', 120)} /> , 
        ngày <input name="d" value={extra.d} onChange={handleChange} style={s('d', 30)} /> 
        tháng <input name="m" value={extra.m} onChange={handleChange} style={s('m', 30)} /> 
        năm <input name="y" value={extra.y} onChange={handleChange} style={s('y', 40)} /> ; chúng tôi gồm có:
      </p>

      {/* I. BÊN ỦY QUYỀN */}
      <p><strong>I. BÊN ỦY QUYỀN:</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        Họ tên: <strong><span style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "......................................................................"}</span></strong><br />
        Địa chỉ: {data?.diaChi || data?.userAddress || "............................................................................................."}<br />
        Số CMND/CCCD: <strong>{data?.soCCCD || data?.userCCCD || "............................"}</strong> &nbsp;
        cấp ngày: {data?.ngayCap || data?.userIssueDate || "......................"} &nbsp;
        nơi cấp: <input name="noiCapA" value={extra.noiCapA} onChange={handleChange} style={s('noiCapA', 150)} /><br />
        Quốc tịch: <input name="quocTichA" value={extra.quocTichA} onChange={handleChange} style={s('quocTichA', 150)} />
      </div>

      {/* II. BÊN ĐƯỢC ỦY QUYỀN */}
      <p><strong>II. BÊN ĐƯỢC ỦY QUYỀN:</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        Họ tên: <input name="tenB" value={extra.tenB} onChange={handleChange} style={{...s('tenB', 250), fontWeight: 'bold', textTransform: 'uppercase'}} /><br />
        Địa chỉ: <input name="dcB" value={extra.dcB} onChange={handleChange} style={s('dcB', 400)} /><br />
        Số CMND: <input name="cccdB" value={extra.cccdB} onChange={handleChange} style={{...s('cccdB', 150), fontWeight: 'bold'}} /> &nbsp;
        cấp ngày: <input name="ngayCapB" value={extra.ngayCapB} onChange={handleChange} style={s('ngayCapB', 100)} /> &nbsp;
        nơi cấp: <input name="noiCapB" value={extra.noiCapB} onChange={handleChange} style={s('noiCapB', 150)} /><br />
        Quốc tịch: <input name="quocTichB" value={extra.quocTichB} onChange={handleChange} style={s('quocTichB', 150)} />
      </div>

      {/* III. NỘI DUNG ỦY QUYỀN - ĐÃ SỬA THÀNH TEXTAREA ĐỂ TỰ XUỐNG DÒNG */}
      <p><strong>III. NỘI DUNG ỦY QUYỀN:</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        <textarea 
          name="nd" 
          value={extra.nd} 
          onChange={handleChange} 
          rows="4" 
          placeholder=" Nội dung ủy quyền ..."
          style={{
            width: '100%',
            backgroundColor: '#fff9c4',
            border: 'none',
            borderBottom: '1px dashed #444',
            fontFamily: '"Times New Roman"',
            fontSize: '13pt',
            lineHeight: '1.8', // Dãn dòng cho dễ nhìn
            outline: 'none',
            resize: 'vertical', // Cho phép kéo dài ô nếu viết quá nhiều
            overflow: 'hidden',
            wordBreak: 'break-word', // Ép chữ dài phải rớt dòng
            whiteSpace: 'pre-wrap'
          }} 
        />
      </div>

      {/* IV. CAM KẾT */}
      <p><strong>IV. CAM KẾT</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        - Hai bên cam kết sẽ hoàn toàn chịu trách nhiệm trước Pháp luật về mọi thông tin ủy quyền ở trên.<br />
        - Mọi tranh chấp phát sinh giữa bên ủy quyền và bên được ủy quyền sẽ do hai bên tự giải quyết. <br /><br />
        Giấy ủy quyền trên được lập thành <input name="soBan" value={extra.soBan} onChange={handleChange} style={{...s('soBan', 30), textAlign: 'center'}} /> bản, 
        mỗi bên giữ <input name="soBanGiu" value={extra.soBanGiu} onChange={handleChange} style={{...s('soBanGiu', 30), textAlign: 'center'}} /> bản.
      </div>

      {/* KÝ TÊN */}
      <div className="signature-section" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '40px', pageBreakInside: 'avoid' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN ỦY QUYỀN</strong> <br />
          <span style={{ fontSize: '10pt' }}>(Ký, họ tên)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "...................................."}</strong>
        </div>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN ĐƯỢC ỦY QUYỀN</strong> <br />
          <span style={{ fontSize: '10pt' }}>(Ký, họ tên)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}><input name="tenB" value={extra.tenB} onChange={handleChange} style={{...s('tenB', 150), textAlign: 'center', fontWeight: 'bold'}} /></strong>
        </div>
      </div>

    </div>
  );
};

export default GiayUyQuyen;