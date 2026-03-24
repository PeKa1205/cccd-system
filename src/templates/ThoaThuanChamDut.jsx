import React, { useState, useEffect } from 'react';

const ThoaThuanChamDut = ({ data, onDataChange }) => {
  const currentYear = new Date().getFullYear().toString();
  
  // Khởi tạo state cho các trường nhập liệu tay
  const [extra, setExtra] = useState({
    // Header & Header Date
    tenCTYHeader: '', soVanBan: '',
    d: '', m: '', y: currentYear, diaDiem: '',
    
    // BÊN A
    tenCongTyA: '', msdnA: '', truSoA: '', telA: '', faxA: '', 
    daiDienA: '', sinhNgayA: '', chucDanhA: '',
    
    // BÊN B (Bổ sung ngoài CCCD)
    noiCap: 'Cục cảnh sát quản lý hành chính về trật tự xã hội', telB: '',
    
    // ĐIỀU 1
    soHDLD: '', ngayKyHD: '', ngayChamDut: '',
    
    // ĐIỀU 2 (Tài chính)
    tienLuong: '', tienPhep: '', troCap: '', tienKhac: '',
    
    // ĐIỀU 3
    ngayThanhToanNo: ''
  });

  // Gửi dữ liệu ra ngoài
  useEffect(() => {
    if (onDataChange) onDataChange(extra);
  }, [extra, onDataChange]);

  // Nhận dữ liệu từ ngoài vào
  useEffect(() => {
    if (data) setExtra(prev => ({ ...prev, ...data }));
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExtra(prev => ({ ...prev, [name]: value }));
  };

  // Hàm tính độ rộng ô nhập tự động
  const s = (name, minW) => ({
    border: 'none', borderBottom: '1px dashed #444', fontFamily: '"Times New Roman"',
    fontSize: '13pt', padding: '0 2px', backgroundColor: '#fff9c4', outline: 'none', color: '#000 !important',
    width: extra[name] ? `${(String(extra[name]).length * 9.5) + 15}px` : `${minW}px`,
    minWidth: `${minW}px`, display: 'inline-block', verticalAlign: 'bottom'
  });

  return (
    <div className="document-container" style={{ fontFamily: '"Times New Roman"', textAlign: 'justify', lineHeight: '1.5', fontSize: '13pt', color: '#000' }}>
      <style>{`
        .document-container input { color: #000 !important; -webkit-text-fill-color: #000 !important; }
        @media print { 
          input { background: transparent !important; border: none !important; }
          input::placeholder { color: transparent !important; }
        }
      `}</style>

      {/* ĐẦU TRANG - CHIA 2 CỘT */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', textAlign: 'center' }}>
        <div style={{ width: '40%' }}>
          <strong>CÔNG TY <input name="tenCTYHeader" value={extra.tenCTYHeader} placeholder="..." onChange={handleChange} style={{...s('tenCTYHeader', 150), fontWeight: 'bold', textAlign: 'center'}} /></strong><br/>
          Số: <input name="soVanBan" value={extra.soVanBan} onChange={handleChange} style={s('soVanBan', 100)} />
        </div>
        <div style={{ width: '55%' }}>
          <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br/>
          <strong style={{ textDecoration: 'underline' }}>Độc lập – Tự do – Hạnh phúc</strong><br/>
        </div>
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '16pt', marginTop: '30px', marginBottom: '15px' }}>THỎA THUẬN CHẤM DỨT HỢP ĐỒNG LAO ĐỘNG</h2>

      <div style={{ fontStyle: 'italic', marginBottom: '15px', paddingLeft: '30px' }}>
        - Căn cứ Bộ luật Lao động 2019;<br />
        - Căn cứ Nghị định 145/2020/NĐ-CP (đã được sửa đổi, bổ sung bởi Nghị định 35/2022/NĐ-CP);<br />
        - Căn cứ các văn bản pháp luật có liên quan;<br />
        - Căn cứ thỏa thuận của các bên,
      </div>

      <p style={{ fontStyle: 'italic' }}>
        Hôm nay, ngày <input name="d" value={extra.d} onChange={handleChange} style={{...s('d', 30), textAlign: 'center'}} /> 
        tháng <input name="m" value={extra.m} onChange={handleChange} style={{...s('m', 30), textAlign: 'center'}} /> 
        năm <input name="y" value={extra.y} onChange={handleChange} style={{...s('y', 40), textAlign: 'center'}} />, 
        tại trụ sở chính của Công ty <input name="tenCTYHeader" value={extra.tenCTYHeader} onChange={handleChange} style={s('tenCTYHeader', 150)} />, chúng tôi gồm có:
      </p>

      {/* BÊN A */}
      <p><strong>NGƯỜI SỬ DỤNG LAO ĐỘNG (BÊN A):</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>Công ty: <strong><input name="tenCongTyA" value={extra.tenCongTyA} onChange={handleChange} style={{...s('tenCongTyA', 350), fontWeight: 'bold', textTransform: 'uppercase'}} /></strong></div>
        <div style={{ marginBottom: '5px' }}>Mã số doanh nghiệp: <input name="msdnA" value={extra.msdnA} onChange={handleChange} style={s('msdnA', 200)} /></div>
        <div style={{ marginBottom: '5px' }}>Trụ sở chính: <input name="truSoA" value={extra.truSoA} onChange={handleChange} style={s('truSoA', 450)} /></div>
        <div style={{ marginBottom: '5px' }}>Điện thoại liên hệ: <input name="telA" value={extra.telA} onChange={handleChange} style={s('telA', 150)} /> &nbsp;&nbsp;&nbsp; Fax: <input name="faxA" value={extra.faxA} onChange={handleChange} style={s('faxA', 150)} /></div>
        <div style={{ marginBottom: '5px' }}>Người đại diện theo pháp luật (ông/bà): <strong><input name="daiDienA" value={extra.daiDienA} onChange={handleChange} style={{...s('daiDienA', 250), fontWeight: 'bold'}} /></strong></div>
        <div>Sinh ngày: <input name="sinhNgayA" value={extra.sinhNgayA} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('sinhNgayA', 100)} /> &nbsp;&nbsp;&nbsp; Chức danh: <input name="chucDanhA" value={extra.chucDanhA} onChange={handleChange} style={s('chucDanhA', 200)} /></div>
      </div>

      {/* BÊN B */}
      <p><strong>NGƯỜI LAO ĐỘNG (BÊN B):</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>Họ và tên: <strong><span style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "........................................................................"}</span></strong></div>
        <div style={{ marginBottom: '5px' }}>Sinh ngày: {data?.ngaySinh || data?.userBirth || "..........................................................."}</div>
        <div style={{ marginBottom: '5px' }}>CCCD/CMND/Hộ chiếu số: <strong>{data?.soCCCD || data?.userCCCD || "................................................"}</strong></div>
        
        {/* FLEXBOX CHO NGÀY CẤP / NƠI CẤP */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '15px', marginBottom: '5px' }}>
          <div style={{ whiteSpace: 'nowrap' }}>
            Ngày cấp: {data?.ngayCap || data?.userIssueDate || "......................"}
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'baseline' }}>
            <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>Nơi cấp:</span>
            <input name="noiCap" value={extra.noiCap} onChange={handleChange} style={{ ...s('noiCap', 100), flex: 1, width: '100%' }} />
          </div>
        </div>
        
        <div style={{ marginBottom: '5px' }}>Nơi đăng ký thường trú: {data?.diaChi || data?.userAddress || "........................................................................................"}</div>
        <div>Điện thoại liên hệ: <input name="telB" value={extra.telB} onChange={handleChange} style={s('telB', 150)} /></div>
      </div>

      <p style={{ textIndent: '30px', fontWeight: 'bold', fontStyle: 'italic' }}>Hai bên thỏa thuận và thống nhất các nội dung sau đây:</p>

      {/* ĐIỀU 1 */}
      <p><strong>Điều 1: Chấm dứt hợp đồng lao động</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>1.1. Hai bên thỏa thuận chấm dứt Hợp đồng lao động số <input name="soHDLD" value={extra.soHDLD} onChange={handleChange} style={s('soHDLD', 80)} /> ký kết ngày <input name="ngayKyHD" value={extra.ngayKyHD} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('ngayKyHD', 100)} /> giữa Công ty <input name="tenCongTyA" value={extra.tenCongTyA} onChange={handleChange} style={{...s('tenCongTyA', 150), fontWeight: 'bold'}} /> và ông (bà) <strong>{data?.hoTen || data?.userName || "........................................"}</strong> kể từ ngày <input name="ngayChamDut" value={extra.ngayChamDut} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('ngayChamDut', 100)} />.</div>
        <div>1.2. Tất cả quyền và nghĩa vụ của các bên liên quan đến Hợp đồng lao động nêu trên sẽ chấm dứt kể từ ngày <input name="ngayChamDut" value={extra.ngayChamDut} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('ngayChamDut', 100)} />.</div>
      </div>

      {/* ĐIỀU 2 */}
      <p><strong>Điều 2. Trách nhiệm của Bên A</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>2.1. Thanh toán đầy đủ các khoản tiền dưới đây cho Bên B theo đúng Hợp đồng lao động và các thỏa thuận khác (nếu có):</div>
        <div style={{ paddingLeft: '15px', marginBottom: '3px' }}>- Tiền lương: <input name="tienLuong" value={extra.tienLuong} onChange={handleChange} style={s('tienLuong', 200)} /> VNĐ</div>
        <div style={{ paddingLeft: '15px', marginBottom: '3px' }}>- Tiền ngày nghỉ hằng năm (chưa nghỉ hết): <input name="tienPhep" value={extra.tienPhep} onChange={handleChange} style={s('tienPhep', 200)} /> VNĐ</div>
        <div style={{ paddingLeft: '15px', marginBottom: '3px' }}>- Trợ cấp thôi việc: <input name="troCap" value={extra.troCap} onChange={handleChange} style={s('troCap', 200)} /> VNĐ</div>
        <div style={{ paddingLeft: '15px', marginBottom: '5px' }}>- Các khoản tiền khác (nếu có): <input name="tienKhac" value={extra.tienKhac} onChange={handleChange} style={s('tienKhac', 200)} /></div>
        <div style={{ marginBottom: '5px' }}>2.2. Hoàn thành thủ tục xác nhận thời gian đóng bảo hiểm xã hội, bảo hiểm thất nghiệp (nếu có) cho Bên B.</div>
        <div>2.3. Tạo điều kiện thuận lợi cho Bên B bàn giao công việc.</div>
      </div>

      {/* ĐIỀU 3 */}
      <p><strong>Điều 3. Trách nhiệm của Bên B</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>3.1. Thực hiện bàn giao công việc, tài sản (nếu có) cho Bên A theo đúng quy định.</div>
        <div style={{ marginBottom: '5px' }}>3.2. Thanh toán hết các khoản nợ (nếu có) cho Bên A trước ngày <input name="ngayThanhToanNo" value={extra.ngayThanhToanNo} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('ngayThanhToanNo', 100)} />.</div>
        <div>3.3. Bảo mật các thông tin của Bên A mà Bên B có được trong thời gian làm việc cho Bên A.</div>
      </div>

      {/* ĐIỀU 4 */}
      <p><strong>Điều 4. Thỏa thuận khác</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>4.1. Các bên đồng ý rằng, bằng sự hiểu biết của mình đã đọc, hiểu và đồng ý chịu sự ràng buộc bởi các điều khoản của Thoả thuận này.</div>
        <div>4.2. Thỏa thuận này được lập thành hai (02) bản có giá trị như nhau. Mỗi bên giữ một (01) bản để thực hiện.</div>
      </div>

      {/* KÝ TÊN */}
      <div className="signature-section" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', padding: '0 20px', pageBreakInside: 'avoid' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN A</strong> <br />
          <span style={{ fontSize: '11pt', fontStyle: 'italic' }}>(Ký tên; ghi rõ họ tên, chức danh và đóng dấu của Công ty)</span>
          <br /><br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}><input name="daiDienA" value={extra.daiDienA} onChange={handleChange} style={{...s('daiDienA', 150), textAlign: 'center', fontWeight: 'bold'}} /></strong>
        </div>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN B</strong> <br />
          <span style={{ fontSize: '11pt', fontStyle: 'italic' }}>(Ký và ghi rõ họ tên)</span>
          <br /><br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "...................................."}</strong>
        </div>
      </div>

    </div>
  );
};

export default ThoaThuanChamDut;