import React, { useState, useEffect } from 'react';

const HopDongLaoDong = ({ data, onDataChange }) => {
  // Khởi tạo state với đầy đủ các trường
  const [extra, setExtra] = useState({
    c_ty: '', so: '', d: '', m: '', place: '',
    addrA: '', mst: '', rep: '', posA: '', telA: '', fax: '',
    noiCap: '', addrB: '', telB: '', salary: '',
    type: '', s_date: '', e_date: '', dept: '', work_p: '', job: '', desc: ''
  });

  // Gửi dữ liệu điền tay ra ngoài cho file Scanner
  useEffect(() => {
    if (onDataChange) onDataChange(extra);
  }, [extra, onDataChange]);

  // Nhận dữ liệu từ ngoài vào khi nhấn "Xem lại"
  useEffect(() => {
    if (data) {
      setExtra(prev => ({ 
        ...prev, 
        ...data, 
        addrB: data.addrB || data.diaChi || prev.addrB,
        noiCap: data.noiCap || prev.noiCap 
      }));
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExtra(prev => ({ ...prev, [name]: value }));
  };

  // Hàm tính độ dãn tự động của ô nhập
  const s = (name, minW) => ({
    border: 'none', borderBottom: '1px dashed #444', fontFamily: '"Times New Roman"',
    fontSize: '13pt', padding: '0 2px', backgroundColor: '#fff9c4', outline: 'none',
    width: extra[name] ? `${(String(extra[name]).length * 9.5) + 15}px` : `${minW}px`,
    minWidth: `${minW}px`, display: 'inline-block', verticalAlign: 'bottom'
  });

  const today = new Date();
  const year = today.getFullYear();

  return (
    <div className="document-container" style={{ fontFamily: '"Times New Roman"', textAlign: 'justify', lineHeight: '1.5', fontSize: '13pt', color: '#000' }}>
      <style>{`
        .document-container input { color: #000 !important; -webkit-text-fill-color: #000 !important; }
        @media print { 
          input { background: transparent !important; border: none !important; width: auto !important; }
          input::placeholder { color: transparent !important; }
        }
      `}</style>

      {/* ĐẦU TRANG */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong><input name="c_ty" value={extra.c_ty} placeholder="TÊN CÔNG TY..." onChange={handleChange} style={{...s('c_ty', 150), fontWeight: 'bold', textAlign: 'center'}} /></strong> <br />
          <span>Số: <input name="so" value={extra.so} onChange={handleChange} style={s('so', 30)} /> /HĐLĐ-{year}</span>
        </div>
        <div style={{ textAlign: 'center', width: '55%' }}>
          <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong> <br />
          <strong style={{ textDecoration: 'underline' }}>Độc lập – Tự do – Hạnh phúc</strong>
        </div>
      </div>

      <h2 style={{ textAlign: 'center', fontSize: '16pt', margin: '20px 0' }}>HỢP ĐỒNG LAO ĐỘNG</h2>

      <div style={{ fontStyle: 'italic', marginBottom: '15px' }}>
        - Bộ luật Lao động số 45/2019/QH14 ngày 20/11/2019; <br />
        - Căn cứ Bộ luật Dân sự số 91/2015/QH13 ngày 24/11/2015; <br />
        - Căn cứ vào nhu cầu và khả năng của Các Bên.
      </div>

      <p>Hôm nay ngày <input name="d" value={extra.d} onChange={handleChange} style={s('d', 25)} /> tháng <input name="m" value={extra.m} onChange={handleChange} style={s('m', 25)} /> năm {year}, tại <input name="place" value={extra.place} placeholder="địa điểm..." onChange={handleChange} style={s('place', 100)} />, chúng tôi gồm có:</p>

      {/* NGƯỜI SỬ DỤNG LAO ĐỘNG */}
      <p><strong>Người sử dụng lao động: <input name="c_ty" value={extra.c_ty} onChange={handleChange} style={{...s('c_ty', 150), fontWeight: 'bold', textTransform: 'uppercase'}} /></strong></p>
      
      {/* Đã thêm textAlign: 'left' để không bị giãn chữ */}
      <div style={{ paddingLeft: '20px', marginBottom: '10px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>Địa chỉ: <input name="addrA" value={extra.addrA} onChange={handleChange} style={s('addrA', 350)} /></div>
        <div style={{ marginBottom: '5px' }}>Mã số doanh nghiệp: <input name="mst" value={extra.mst} onChange={handleChange} style={s('mst', 150)} /></div>
        <div style={{ marginBottom: '5px' }}>Người đại diện: <input name="rep" value={extra.rep} onChange={handleChange} style={{...s('rep', 150), fontWeight: 'bold'}} /> ; Chức vụ: <input name="posA" value={extra.posA} onChange={handleChange} style={s('posA', 120)} /></div>
        <div style={{ marginBottom: '5px' }}>Số điện thoại: <input name="telA" value={extra.telA} onChange={handleChange} style={s('telA', 120)} /> ; Fax: <input name="fax" value={extra.fax} onChange={handleChange} style={s('fax', 100)} /></div>
        <div>(Sau đây gọi tắt là: “NSDLĐ” hoặc “Công ty”)</div>
      </div>

      <p>và</p>

      {/* NGƯỜI LAO ĐỘNG */}
      <p><strong>Người lao động: Ông/bà <span style={{fontWeight: 'bold', textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "..........................................................."}</span></strong></p>
      
      {/* Đã thêm textAlign: 'left' để không bị giãn chữ */}
      <div style={{ paddingLeft: '20px', marginBottom: '15px', textAlign: 'left' }}>
        <div style={{ marginBottom: '5px' }}>Ngày sinh: {data?.ngaySinh || data?.userBirth || "..........................................................."}</div>
        <div style={{ marginBottom: '5px' }}>Số CMND/CCCD: <strong>{data?.soCCCD || data?.userCCCD || "..........................................................."}</strong></div>
        
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '15px', marginBottom: '5px' }}>
          <div style={{ whiteSpace: 'nowrap' }}>
            Ngày cấp: {data?.ngayCap || data?.userIssueDate || "......................"}
          </div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'baseline' }}>
            <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>Nơi cấp:</span>
            <input name="noiCap" value={extra.noiCap} onChange={handleChange} style={{ ...s('noiCap', 100), flex: 1, width: '100%' }} />
          </div>
        </div>

        <div style={{ marginBottom: '5px' }}>Nơi đăng ký hộ khẩu thường trú: {data?.diaChi || data?.userAddress || "........................................................................................"}</div>
        
        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '5px' }}>
          <span style={{ whiteSpace: 'nowrap', marginRight: '5px' }}>Địa chỉ liên hệ:</span>
          <input name="addrB" value={extra.addrB} onChange={handleChange} style={{ ...s('addrB', 100), flex: 1, width: '100%' }} />
        </div>
        
        <div style={{ marginBottom: '5px' }}>Số điện thoại: <input name="telB" value={extra.telB} onChange={handleChange} style={s('telB', 150)} /></div>
        <div>(Sau đây gọi tắt là: “NLĐ”)</div>
      </div>

      <p style={{textIndent: '30px'}}>Người sử dụng lao động và Người lao động (sau đây gọi tắt là “hai Bên” hoặc “các Bên”) thỏa thuận ký kết hợp đồng lao động và cam kết thực đúng những điều khoản sau đây:</p>

      {/* ĐIỀU 1 */}
      <p><strong>Điều 1: Thời hạn và công việc hợp đồng</strong></p>
      <div style={{ paddingLeft: '20px' }}>
        1.1. Loại hợp đồng lao động: <input name="type" value={extra.type} placeholder="Xác định thời hạn..." onChange={handleChange} style={s('type', 150)} /> <br />
        1.2. Thời hạn từ ngày <input name="s_date" value={extra.s_date} onChange={handleChange} style={s('s_date', 80)} /> đến hết ngày <input name="e_date" value={extra.e_date} onChange={handleChange} style={s('e_date', 80)} /> <br />
        1.3. Đơn vị làm việc: <input name="dept" value={extra.dept} onChange={handleChange} style={s('dept', 150)} /> <br />
        1.4. Địa điểm làm việc: <input name="work_p" value={extra.work_p} onChange={handleChange} style={s('work_p', 150)} /> <br />
        1.5. Chức vụ/chức danh (nếu có): <input name="job" value={extra.job} onChange={handleChange} style={s('job', 150)} /> <br />
        1.6. Nội dung công việc/Mô tả công việc: <br />
        (i) Thực hiện công việc theo sự sắp xếp của lãnh đạo Công ty và các trưởng, phó bộ phận; <br />
        (ii) <input name="desc" value={extra.desc} placeholder="Mô tả nội dung công việc..." onChange={handleChange} style={s('desc', 400)} /> <br />
        (iii) Người lao động đồng ý rằng Người sử dụng lao động có thể quyết định một cách hợp lý chức vụ của Người lao động và việc thuyên chuyển Người lao động trong các phòng ban của Công ty phù hợp với chuyên môn và năng lực của Người lao động. <br />
        (iv) Hoàn thành tốt công việc được giao theo định mức sản lượng, thời gian công nghệ và đạt chất lượng theo quy định – chấp hành tốt nội quy kỷ luật, chấp hành nghiêm chỉnh quy trình vận hành, quy trình thao tác công nghệ, bảo quản thiết bị, quy trình an toàn lao động.
      </div>

      {/* ĐIỀU 2 */}
      <p><strong>Điều 2: Chế độ làm việc.</strong></p>
      <div style={{ paddingLeft: '20px' }}>
        2.1. Thời giờ làm việc: 8 tiếng/ngày, Buổi sáng : 8h00 – 12h00, Buổi chiều: 13h30 – 17h30; Ngày làm việc: từ ngày thứ 2 đến hết buổi sáng ngày thứ 7. <br />
        2.2. Do tính chất công việc, yêu cầu của tổ chức/bộ phận hoặc yêu cầu của khách hàng, Công ty có thể cho áp dụng thời gian làm việc linh hoạt. Những nhân viên được áp dụng thời gian làm việc linh hoạt có thể không tuân thủ lịch làm việc cố định bình thường mà làm theo thời gian cụ thể của công việc, nhưng vẫn phải đảm bảo đủ số giờ làm việc theo quy định. <br />
        2.3. Thiết bị và công cụ làm việc có thể được Công ty cấp phát (nếu cần thiết) tùy theo nhu cầu của công việc. <br />
        2.4. Điều kiện an toàn và vệ sinh lao động tại nơi làm việc theo quy định của pháp luật hiện hành. <br />
        2.5. Ngày nghỉ lễ, Tết, ngày nghỉ hưởng nguyên lương: Theo quy định của luật lao động và theo quy chế lương của Công ty.
      </div>

      {/* ĐIỀU 3 */}
      <p><strong>Điều 3: Quyền lợi và nghĩa vụ của Người lao động</strong></p>
      <div style={{ paddingLeft: '20px' }}>
        <strong>3.1. Quyền lợi</strong> <br />
        (i) Phương tiện đi lại làm việc: Người lao động tự túc. <br />
        (ii) Mức lương: <input name="salary" value={extra.salary} placeholder="Số tiền..." onChange={handleChange} style={{...s('salary', 150), fontWeight: 'bold'}} /> VNĐ <br />
        (iii) Các khoản phụ cấp: Theo quy định của Công ty; <br />
        (iv) Chế độ nâng lương: Theo quy định của pháp luật và Quy chế tiền lương của Công ty; <br />
        (v) Thưởng: Do Công ty quyết định tùy theo hiệu quả công việc và tình hình kinh doanh của Công ty; <br />
        (vi) Chế độ nghỉ ngơi (nghỉ hàng tuần, phép năm, lễ tết...): Theo Nội quy lao động của Công ty và quy định của pháp luật hiện hành; <br />
        (vii) Chế độ Bảo hiểm: Theo quy định của pháp luật hiện hành.; <br />
        (viii) Chế độ đào tạo : Theo quy định của Công ty; <br />
        (ix) Tiền lương làm thêm giờ: được tính theo quy định của Công ty hoặc theo quy đinh chung của Nhà nước; <br />
        (x) Được trang bị bảo hộ lao động gồm: Theo quy định của Công ty (nếu có). <br /><br />
        
        <strong>3.2. Nghĩa vụ</strong> <br />
        (i) Hoàn thành những công việc theo Hợp đồng lao động này. Tuân thủ sự phân công, bố trí, sắp xếp, điều hành, điều động, điều chuyển, phân cấp, ủy quyền của cán bộ quản lý trực tiếp, và/hoặc Ban điều hành Công ty (nếu có); <br />
        (ii) Chấp hành lệnh điều hành sản xuất kinh doanh, nội quy kỷ luật lao động, an toàn lao động và các quy định khác do Người sử dụng lao động ban hành tại từng thời điểm; <br />
        (iii) Giữ bí mật các thông tin được tiếp cận trong quá trình làm việc theo quy định tại Thỏa thuận bảo mật thông tin đính kèm Hợp đồng này; <br />
        (iv) Giữ gìn, bảo vệ tài sản của công ty, báo cáo kịp thời cho người có thẩm quyền khi phát hiện hành vi hủy hoại, trộm cắp hoặc chiếm dụng tài sản của Công ty; <br />
        (v) Kỷ luật lao động và trách nhiệm vật chất: Người sử dụng lao động có quyền xử lý kỷ luật và yêu cầu trách nhiệm vật chất theo quy định của Nội quy lao động và pháp luật lao động; <br />
        (vi) Trường hợp Người lao động đơn phương chấm dứt Hợp đồng lao động này phải báo trước bằng văn bản (Đơn xin nghỉ việc) cho Người sử dụng lao động, tuân thủ thời hạn báo trước theo quy định pháp luật. Người lao động có trách nhiệm bàn giao giấy tờ, văn bản, công việc cho người kế nhiệm hoặc người quản lý; có trách nhiệm cùng Người sử dụng lao động giải quyết các vấn đề vướng mắc trong quá trình chờ giải quyết chế độ nghỉ việc (nếu có); <br />
        (vii) Khi đơn phương chấm dứt hợp động trái pháp luật, người lao động không được trợ cấp thôi việc và phải bồi thường cho người sử dụng lao động nửa tháng tiền lương theo hợp đồng lao động. Nếu vi phạm về thời hạn báo trước, thì phải bồi thường cho người sử dụng lao động một khoản tiền tương ứng với tiền lương của người lao động trong những ngày không báo trước; <br />
        (viii) Tham dự đầy đủ, nhiệt tình các buổi huấn luyện, đào tạo, hội thảo do Bộ phận hoặc Công ty tổ chức; <br />
        (ix) Hoàn trả toàn bộ chi phí đào tạo theo Hợp đồng đào tạo (nếu có ký kết) cho Người sử dụng lao động khi đơn phương chấm dứt hợp động trái pháp luật; hoặc trường hợp Người lao động vi phạm bất kỳ điều khoản nào của Hợp đồng, Nội quy lao động, hướng dẫn, chính sách và/hoặc quy tắc của Công ty (đã được sửa đổi theo thời gian) dẫn đến việc Người lao động bị kỷ luật sa thải trong thời gian làm việc cho Người sử dụng lao động; <br />
        (x) Thực hiện công việc với sự tận tâm, tận lực và mẫn cán, đảm bảo hoàn thành công việc với hiệu quả cao nhất theo sự phân công, điều hành (bằng văn bản hoặc bằng miệng) của Ban Giám đốc trong Công ty (và các cá nhân được Ban Giám đốc bổ nhiệm hoặc ủy quyền phụ trách); <br />
        (xi) Thực hiện các nghĩa vụ về thuế; bảo hiểm xã hội và nghĩa vụ tài chính khác theo quy định pháp luật.
      </div>

      {/* ĐIỀU 4 */}
      <p><strong>Điều 4: Quyền hạn và nghĩa vụ của Người sử dụng lao động</strong></p>
      <div style={{ paddingLeft: '20px' }}>
        <strong>4.1. Quyền hạn</strong> <br />
        (i) Điều động người lao động hoàn thành công việc theo hợp đồng (bố trí, điều chuyển, tạm ngừng việc …); <br />
        (ii) Kiểm tra, giám sát, đánh giá hiệu quả thực hiện công việc của Người lao động phù hợp với từng vị trí làm việc và quyết định việc tăng lương theo tình hình sản xuất, kinh doanh thực tế của Công ty trên cơ sở quy định của pháp luật, nội quy lao động; <br />
        (iii) Có quyền áp dụng các hình thức xử lý kỷ luật lao động, yêu cầu bồi thường thiệt hại đối với Người lao động theo quy chế công ty và phù hợp quy định pháp luật; <br />
        (iv) Thực hiện các hành động, biện pháp nhằm ngăn chặn, hạn chế tối thiểu những rủi ro, thiệt hại từ các hành vi cố ý hủy hoại của Người lao động đến quyền lợi chính đáng của (v) Người sử dụng lao động trong phạm vi quyền hạn và quy định pháp luật; <br />
        (vi) Cung cấp đầy đủ điều kiện làm việc cho người lao động phù hợp với vị trí công việc được giao; <br />
        (vii) Tạm hoãn, chấm dứt hợp đồng lao động, kỷ luật người lao động theo quy định của pháp luật, thỏa ước lao động tập thể (nếu có) và nội quy lao động của doanh nghiệp. <br /><br />
        
        <strong>4.2. Nghĩa vụ</strong> <br />
        (i) Bảo đảm việc làm và thực hiện đầy đủ những điều đã cam kết trong hợp đồng lao động; <br />
        (ii) Thanh toán đầy đủ, đúng thời hạn các chế độ và quyền lợi cho người lao động theo hợp đồng lao động, thỏa ước lao động tập thể (nếu có).
      </div>

      {/* ĐIỀU 5 */}
      <p><strong>Điều 5: Điều khoản thi hành</strong></p>
      <div style={{ paddingLeft: '20px' }}>
        5.1. Hai Bên cam kết hoàn toàn tự nguyện khi ký kết và thực hiện nghiêm túc Hợp đồng lao động này. Mọi sự thay đổi, bổ sung chỉ có giá trị khi được sự đồng ý bằng văn bản của cả hai Bên. <br />
        5.2. Những vấn đề về lao động không ghi trong hợp đồng lao động này thì áp dụng quy định của Nội quy lao động, thỏa ước lao động tập thể, trường hợp thỏa ước lao động tập thể, nội quy lao động chưa có quy định thì áp dụng quy định của pháp luật lao động. <br />
        5.3. Thỏa thuận bảo mật và các phụ lục hợp đồng, (nếu có) là một bộ phận không thể tách rời của Hợp đồng này, có giá trị pháp lý ràng buộc các Bên liên quan. <br />
        5.4. Mọi tranh chấp phát sinh từ Hợp đồng này được giải quyết trên cơ sở thương lượng, thỏa thuận giữa hai bên. Trong trường hợp không thể thương lượng, thỏa thuận, các Bên có quyền yêu cầu Tòa án có thẩm quyền giải quyết theo quy định của pháp luật. <br />
        5.5. Hợp đồng này được lập thành 02 bản có giá trị pháp lý như nhau, mỗi bên giữ một bản và có hiệu lực từ ngày ký.
      </div>

      {/* KÝ TÊN */}
      <div className="signature-section" style={{ display: 'flex', justifyContent: 'space-around', marginTop: '60px' }}>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>NGƯỜI LAO ĐỘNG</strong> <br />
          <span style={{ fontSize: '10pt' }}>(Ký và ghi rõ họ tên)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}>{data?.hoTen || data?.userName || "......................................."}</strong>
        </div>
        <div style={{ textAlign: 'center', width: '45%' }}>
          <strong>NGƯỜI SỬ DỤNG LAO ĐỘNG</strong> <br />
          <span style={{ fontSize: '10pt' }}>(Ký tên, ghi rõ họ tên, đóng dấu)</span>
          <br /><br /><br /><br /><br />
          <strong style={{textTransform: 'uppercase'}}><input name="rep" value={extra.rep} onChange={handleChange} style={{...s('rep', 150), textAlign: 'center', fontWeight: 'bold'}} /></strong>
        </div>
      </div>
    </div>
  );
};

export default HopDongLaoDong;