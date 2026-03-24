import React, { useState, useEffect, useRef } from 'react';

const HopDongKhoanViec = ({ data, onDataChange }) => {
  // Khởi tạo state cho các trường nhập liệu tay
  const [extra, setExtra] = useState({
    so: '', canCu: '', place: '', d: '', m: '', y: new Date().getFullYear().toString(),
    // BÊN A
    tenA: '', daiDienA: '', chucVuA: '', dcA: '', telA: '', mstA: '', stkA: '', nganHangA: '',
    // NỘI DUNG CÔNG VIỆC
    ndCV: '', noiLamViec: '',
    // TIẾN ĐỘ & THANH TOÁN
    soNgay: '', tuNgay: '', denNgay: '',
    tienSo: '', tienChu: '',
    // CHUNG
    soBan: '02', soBanGiu: '01'
  });

  const textareaRef1 = useRef(null);
  const textareaRef2 = useRef(null);

  // Gửi dữ liệu ra ngoài
  useEffect(() => {
    if (onDataChange) onDataChange(extra);
  }, [extra, onDataChange]);

  // Nhận dữ liệu từ ngoài vào
  useEffect(() => {
    if (data) setExtra(prev => ({ ...prev, ...data }));
  }, [data]);

  // Tự động điều chỉnh chiều cao textarea
  useEffect(() => {
    if (textareaRef1.current) {
      textareaRef1.current.style.height = 'auto';
      textareaRef1.current.style.height = textareaRef1.current.scrollHeight + 'px';
    }
    if (textareaRef2.current) {
      textareaRef2.current.style.height = 'auto';
      textareaRef2.current.style.height = textareaRef2.current.scrollHeight + 'px';
    }
  }, [extra.ndCV, extra.noiLamViec]);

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

  // Style dùng chung cho Textarea
  const textareaStyle = {
    width: '100%', backgroundColor: '#fff9c4', border: 'none', borderBottom: '1px dashed #444',
    fontFamily: '"Times New Roman"', fontSize: '13pt', lineHeight: '1.8', outline: 'none',
    resize: 'none', overflow: 'hidden', wordBreak: 'break-word', whiteSpace: 'pre-wrap'
  };

  return (
    <div className="document-container" style={{ fontFamily: '"Times New Roman"', textAlign: 'justify', lineHeight: '1.5', fontSize: '13pt', color: '#000' }}>
      <style>{`
        .document-container input, .document-container textarea { color: #000 !important; -webkit-text-fill-color: #000 !important; }
        @media print { 
          input, textarea { background: transparent !important; border: none !important; resize: none !important; }
          input::placeholder, textarea::placeholder { color: transparent !important; }
        }
      `}</style>

      {/* ĐẦU TRANG */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong> <br />
        <strong style={{ textDecoration: 'underline' }}>Độc lập - Tự do - Hạnh phúc</strong> <br />
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '16pt', marginTop: '20px', marginBottom: '5px' }}>HỢP ĐỒNG KHOÁN VIỆC</h2>
      <div style={{ textAlign: 'center', fontSize: '13pt', marginBottom: '20px' }}>
        (Số: <input name="so" value={extra.so} onChange={handleChange} style={{...s('so', 50), textAlign: 'center'}} /> /20{extra.y.slice(-2)} /HĐKV)
      </div>

      <div style={{ fontStyle: 'italic', marginBottom: '15px' }}>
        - Căn cứ Bộ Luật dân sự năm 2015 số 91/2015/QH13 ngày 24/11/2015; <br />
        - Căn cứ <input name="canCu" value={extra.canCu} placeholder="..." onChange={handleChange} style={s('canCu', 350)} />; <br />
        - Căn cứ nhu cầu và khả năng thực tế của các bên trong hợp đồng;
      </div>

      <p style={{ fontStyle: 'italic' }}>
        Hôm nay, ngày <input name="d" value={extra.d} onChange={handleChange} style={s('d', 30)} /> 
        tháng <input name="m" value={extra.m} onChange={handleChange} style={s('m', 30)} /> 
        năm <input name="y" value={extra.y} onChange={handleChange} style={s('y', 40)} />, 
        tại <input name="place" value={extra.place} placeholder="địa điểm..." onChange={handleChange} style={s('place', 200)} />
      </p>
      
      <p>Chúng tôi gồm:</p>

      {/* BÊN A */}
      <div style={{ marginBottom: '15px' }}>
        <strong>BÊN A (Bên giao khoán):</strong> <strong><input name="tenA" value={extra.tenA} onChange={handleChange} style={{...s('tenA', 350), fontWeight: 'bold', textTransform: 'uppercase'}} /></strong> <br />
        Đại diện: <strong><input name="daiDienA" value={extra.daiDienA} onChange={handleChange} style={{...s('daiDienA', 200), fontWeight: 'bold'}} /></strong> &nbsp;&nbsp;&nbsp;
        Chức vụ: <input name="chucVuA" value={extra.chucVuA} onChange={handleChange} style={s('chucVuA', 150)} /> <br />
        Địa chỉ: <input name="dcA" value={extra.dcA} onChange={handleChange} style={s('dcA', 400)} /> <br />
        Điện thoại: <input name="telA" value={extra.telA} onChange={handleChange} style={s('telA', 150)} /> &nbsp;&nbsp;&nbsp;
        Mã số thuế: <input name="mstA" value={extra.mstA} onChange={handleChange} style={s('mstA', 150)} /> <br />
        Số tài khoản: <input name="stkA" value={extra.stkA} onChange={handleChange} style={s('stkA', 150)} /> &nbsp;&nbsp;&nbsp;
        Tại Ngân hàng: <input name="nganHangA" value={extra.nganHangA} onChange={handleChange} style={s('nganHangA', 200)} />
      </div>

      {/* BÊN B */}
      <div style={{ marginBottom: '15px' }}>
        <strong>BÊN B (Bên nhận khoán):</strong> <strong><span style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "........................................................"}</span></strong> <br />
        Ngày tháng năm sinh: {data?.ngaySinh || data?.userBirth || ".............................."} <br />
        Địa chỉ: {data?.diaChi || data?.userAddress || ".................................................................................................."} <br />
        Số CMND/CCCD: <strong>{data?.soCCCD || data?.userCCCD || "............................"}</strong> &nbsp;&nbsp;&nbsp;
        Ngày cấp: {data?.ngayCap || data?.userIssueDate || "......................"} <br />
        Nơi cấp: Cục cảnh sát quản lý hành chính về trật tự xã hội
      </div>

      <p style={{ textIndent: '30px' }}>Sau khi thỏa thuận, hai bên đồng ý ký kết và thực hiện <strong>Hợp đồng khoán việc</strong> với các điều khoản sau đây:</p>

      {/* ĐIỀU 1 */}
      <p><strong>Điều 1. Nội dung công việc (1)</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        <textarea ref={textareaRef1} name="ndCV" value={extra.ndCV} onChange={handleChange} rows="3" placeholder="Nhập nội dung công việc khoán..." style={textareaStyle} />
      </div>

      {/* ĐIỀU 2 */}
      <p><strong>Điều 2. Nơi làm việc (2)</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        <textarea ref={textareaRef2} name="noiLamViec" value={extra.noiLamViec} onChange={handleChange} rows="2" placeholder="Nhập nơi làm việc..." style={textareaStyle} />
      </div>

      {/* ĐIỀU 3 */}
      <p><strong>Điều 3. Tiến độ thực hiện công việc</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        Bên B phải thực hiện công việc đã ghi tại Điều 1 trong vòng <input name="soNgay" value={extra.soNgay} onChange={handleChange} style={{...s('soNgay', 40), textAlign: 'center'}} /> ngày, 
        tính từ ngày <input name="tuNgay" value={extra.tuNgay} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('tuNgay', 100)} /> 
        đến ngày <input name="denNgay" value={extra.denNgay} placeholder="dd/mm/yyyy" onChange={handleChange} style={s('denNgay', 100)} />.
      </div>

      {/* ĐIỀU 4 */}
      <p><strong>Điều 4. Lương khoán</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        - Số tiền: <strong><input name="tienSo" value={extra.tienSo} placeholder="Số tiền..." onChange={handleChange} style={{...s('tienSo', 150), fontWeight: 'bold'}} /></strong> VNĐ.<br />
        &nbsp;&nbsp;&nbsp;Bằng chữ: <em><input name="tienChu" value={extra.tienChu} placeholder="Bằng chữ..." onChange={handleChange} style={{...s('tienChu', 350), fontStyle: 'italic'}} /></em><br />
        - Nghĩa vụ thuế thu nhập cá nhân: Tiền lương khoán nêu trên chưa bao gồm tiền thuế thu nhập cá nhân. Bên A có trách nhiệm nộp tiền thuế thu nhập cá nhân thay cho bên B.<br />
        - Thời hạn thanh toán: Sau khi bên B đã hoàn thành công việc ghi tại Điều 1.<br />
        - Hình thức thanh toán: Chuyển khoản/tiền mặt.
      </div>

      {/* ĐIỀU 5 */}
      <p><strong>Điều 5. Quyền và nghĩa vụ của Bên A</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        - Yêu cầu bên B thực hiện đúng phần công việc đã ghi tại Điều 1, trong thời gian tại Điều 3.<br />
        - Thanh toán đầy đủ số tiền lương khoán cho bên B theo Điều 4 khi bên B đã hoàn thành công việc ghi tại Điều 1.<br />
        - Các quyền và nghĩa vụ khác theo quy định của Hợp đồng này và quy định của pháp luật hiện hành.
      </div>

      {/* ĐIỀU 6 */}
      <p><strong>Điều 6. Quyền và nghĩa vụ của Bên B</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        - Được cấp phát vật tư, công cụ, dụng cụ để thực hiện công việc (nếu có) (4).<br />
        - Được trả lương theo Điều 4 sau khi hoàn thành công việc theo Điều 1 với thời hạn tại Điều 3.<br />
        - Thực hiện đúng công việc đã ghi tại Điều 1.<br />
        - Hoàn thành công việc đúng thời hạn đã ghi tại Điều 3.<br />
        - Các quyền và nghĩa vụ khác theo quy định của Hợp đồng này và quy định của pháp luật hiện hành.
      </div>

      {/* ĐIỀU 7 */}
      <p><strong>Điều 7. Điều khoản chung</strong></p>
      <div style={{ paddingLeft: '20px', marginBottom: '10px' }}>
        - Hai bên cam kết thi hành nghiêm chỉnh các điều khoản của hợp đồng này.<br />
        - Mọi tranh chấp phát sinh trong quá trình thực hiện hợp đồng sẽ được giải quyết trước tiên thông qua thương lượng. Trường hợp không thương lượng được thì tranh chấp sẽ do Tòa án có thẩm quyền giải quyết.<br />
        - Hợp đồng này có hiệu lực kể từ ngày ký và tự động thanh lý khi hai bên đã hoàn thành trách nhiệm với nhau.<br />
        - Hợp đồng này được lập thành <input name="soBan" value={extra.soBan} onChange={handleChange} style={{...s('soBan', 30), textAlign: 'center'}} /> bản có giá trị pháp lý như nhau, mỗi bên giữ <input name="soBanGiu" value={extra.soBanGiu} onChange={handleChange} style={{...s('soBanGiu', 30), textAlign: 'center'}} /> bản./.
      </div>

      {/* KÝ TÊN */}
      <div className="signature-section" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '40px', pageBreakInside: 'avoid' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN A</strong> <br />
          <span style={{ fontSize: '10pt' }}>(ký, ghi rõ họ tên, đóng dấu)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}><input name="daiDienA" value={extra.daiDienA} onChange={handleChange} style={{...s('daiDienA', 150), textAlign: 'center', fontWeight: 'bold'}} /></strong>
        </div>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>BÊN B</strong> <br />
          <span style={{ fontSize: '10pt' }}>(ký, ghi rõ họ tên)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "...................................."}</strong>
        </div>
      </div>

    </div>
  );
};

export default HopDongKhoanViec;