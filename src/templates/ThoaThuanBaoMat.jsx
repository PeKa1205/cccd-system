import React, { useState, useEffect } from 'react';

const ThoaThuanBaoMat = ({ data, onDataChange }) => {
  // Khởi tạo state cho các trường nhập liệu tay
  const [extra, setExtra] = useState({
    place: '', d: '', m: '', y: new Date().getFullYear().toString(),
    // BÊN A (Các trường bổ sung ngoài CCCD)
    choO: '', telA: '', boPhan: '', chucVuA: '', congTyA: '',
    // BÊN B (Công ty)
    tenB: '', msdnB: '', dcB: '', daiDienB: '', chucVuB: ''
  });

  // Gửi dữ liệu ra ngoài
  useEffect(() => {
    if (onDataChange) onDataChange(extra);
  }, [extra, onDataChange]);

  // Nhận dữ liệu từ ngoài vào
  useEffect(() => {
    if (data) {
      setExtra(prev => ({ ...prev, ...data }));
    }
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
        @media print { input { background: none !important; border: none !important; width: auto !important; } }
      `}</style>

      {/* ĐẦU TRANG */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong> <br />
        <strong style={{ textDecoration: 'underline' }}>Độc lập - Tự do - Hạnh phúc</strong> <br />
        <span style={{ display: 'inline-block', marginTop: '5px' }}>------------------</span>
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '16pt', marginTop: '20px', marginBottom: '5px' }}>BIÊN BẢN THỎA THUẬN</h2>
      <div style={{ textAlign: 'center', fontSize: '13pt', marginBottom: '20px', fontStyle: 'italic' }}>
        (Về việc không tiết lộ thông tin của công ty)
      </div>

      <div style={{ fontStyle: 'italic', marginBottom: '15px' }}>
        - Căn cứ quy định tại Bộ luật dân sự năm 2015; <br />
        - Căn cứ quy định tại Luật thương mại năm 2005; <br />
        - Căn cứ quy định tại Luật Sở hữu trí tuệ năm 2005, sửa đổi năm 2009; <br />
        - Theo sự thỏa thuận của các bên.
      </div>

      <p style={{ fontStyle: 'italic' }}>
        Hôm nay, ngày <input name="d" value={extra.d} onChange={handleChange} style={s('d', 30)} /> 
        tháng <input name="m" value={extra.m} onChange={handleChange} style={s('m', 30)} /> 
        năm <input name="y" value={extra.y} onChange={handleChange} style={s('y', 40)} />, 
        tại địa chỉ <input name="place" value={extra.place} placeholder="..." onChange={handleChange} style={s('place', 200)} /> chúng tôi gồm có:
      </p>

      {/* BÊN A */}
      <p><strong>BÊN A:</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        Họ và tên: <strong><span style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "........................................................"}</span></strong> &nbsp;&nbsp;&nbsp;
        Giới tính: <strong>{data?.gioiTinh || data?.userGender || ".............."}</strong> <br />
        Sinh ngày: <strong>{data?.ngaySinh || data?.userBirth || ".............................."}</strong> <br />
        Nơi đăng ký hộ khẩu thường trú: {data?.diaChi || data?.userAddress || "..................................................................................."} <br />
        Chỗ ở hiện tại: <input name="choO" value={extra.choO} onChange={handleChange} style={s('choO', 350)} /> <br />
        Điện thoại liên hệ: <input name="telA" value={extra.telA} onChange={handleChange} style={s('telA', 150)} /> <br />
        Bộ phận làm việc: <input name="boPhan" value={extra.boPhan} onChange={handleChange} style={s('boPhan', 150)} /> &nbsp;&nbsp;&nbsp;
        Chức vụ: <input name="chucVuA" value={extra.chucVuA} onChange={handleChange} style={s('chucVuA', 150)} /> <br />
        Thuộc công ty: <input name="congTyA" value={extra.congTyA} onChange={handleChange} style={s('congTyA', 300)} />
      </div>

      {/* BÊN B */}
      <p><strong>BÊN B:</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '15px' }}>
        Tên doanh nghiệp: <strong><input name="tenB" value={extra.tenB} onChange={handleChange} style={{...s('tenB', 300), fontWeight: 'bold', textTransform: 'uppercase'}} /></strong> <br />
        Mã số doanh nghiệp: <input name="msdnB" value={extra.msdnB} onChange={handleChange} style={s('msdnB', 150)} /> <br />
        Địa chỉ: <input name="dcB" value={extra.dcB} onChange={handleChange} style={s('dcB', 400)} /> <br />
        Đại diện bởi: <strong><input name="daiDienB" value={extra.daiDienB} onChange={handleChange} style={{...s('daiDienB', 200), fontWeight: 'bold'}} /></strong> &nbsp;&nbsp;&nbsp;
        Chức vụ: <input name="chucVuB" value={extra.chucVuB} onChange={handleChange} style={s('chucVuB', 150)} />
      </div>

      <p style={{ textIndent: '30px', marginTop: '15px' }}>Hai bên đã cùng nhau thỏa thuận và đi đến nhất trí với các nội dung biên bản như sau:</p>

      {/* ĐIỀU 1 */}
      <p><strong>Điều 1: Quy định chung</strong></p>
      <p style={{ textIndent: '30px' }}>Bên A và bên B cùng nhau nhất trí về việc bảo mật bí mật của nhau, theo đó:</p>
      <p style={{ paddingLeft: '20px' }}>
        - Bí mật kinh doanh và tài sản sở hữu trí tuệ: được hiểu là các thông tin, tài liệu, ý tưởng kinh doanh… thể hiện hoặc lưu trữ dưới các dạng như: văn bản, file máy tính, thư điện tử, hình ảnh, mã code phần mềm tin học… mà mỗi bên có được và thuộc quyền sở hữu hợp pháp của mình.
      </p>

      {/* ĐIỀU 2 */}
      <p><strong>Điều 2: Nội dung thực hiện bảo mật</strong></p>
      <p style={{ textIndent: '30px' }}>Hai bên cùng cam kết thực hiện nghiêm túc những nội dung sau đây:</p>
      <p style={{ paddingLeft: '20px' }}>
        - Không được phép sao chép, cung cấp một phần hay toàn bộ thông tin bảo mật cho bất kỳ bên thứ ba nào biết khi chưa có sự chấp thuận bằng văn bản của bên có quyền sở hữu đối với thông tin bảo mật.<br />
        - Không được sử dụng thông tin bảo mật mà các bên đã cung cấp cho nhau phục vụ cho các mục đích khác ngoài nội dung dự án hai bên thực hiện.<br />
        - Cam kết không vi phạm quyền sở hữu trí tuệ của nhau trong quá trình thực hiện dự án theo quy định của pháp luật.
      </p>

      {/* ĐIỀU 3 */}
      <p><strong>Điều 3: Cam kết chung</strong></p>
      <p style={{ paddingLeft: '20px' }}>
        - Hai bên cam kết hiểu rõ và thực hiện đúng các nội dung tại Bản thoả thuận này. Mọi sự thay đổi, bổ sung chỉ có giá trị khi được cả hai bên đồng ý bằng văn bản.<br />
        - Bên nào vi phạm sẽ phải bồi thường toàn bộ thiệt hại cho bên kia theo quy định của pháp luật, đồng thời cam kết phải trả thêm cho bên kia một khoản tiền phạt vi phạm tương đương 200 triệu đồng.<br />
        - Biên bản thỏa thuận có hiệu lực kể từ ngày ký.<br />
        - Bản thoả thuận này được lập thành 02 (hai) bản có giá trị pháp lý như nhau. Mỗi bên giữ 01 (một) bản.
      </p>

      {/* KÝ TÊN */}
      <div className="signature-section" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '40px', pageBreakInside: 'avoid' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN A</strong> <br />
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "...................................."}</strong>
        </div>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN B</strong> <br />
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}><input name="daiDienB" value={extra.daiDienB} onChange={handleChange} style={{...s('daiDienB', 150), textAlign: 'center', fontWeight: 'bold'}} /></strong>
        </div>
      </div>

    </div>
  );
};

export default ThoaThuanBaoMat;