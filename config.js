/**
 * ============================================================================
 * CẤU HÌNH THIỆP CƯỚI LONG PHỤNG ĐỎ (V3)
 * Chỉ cần chỉnh sửa thông tin trong file này, giao diện sẽ tự động cập nhật!
 * ============================================================================
 */
window.WEDDING_CONFIG = {
  // Tiêu đề tab trình duyệt
  pageTitle: "P_P WEDDING",

  // Thông tin Cô Dâu & Chú Rể
  couple: {
    groomShortName: "Bích Phương",
    brideShortName: "Thiên Phước",
    groomFullName: "Nghiêm Thị Bích Phương",
    brideFullName: "Âu Thiên Phước",
    groomOrder: "QUÝ NỮ",
    brideOrder: "QUÝ NAM",
    // Ngày hiển thị trên bìa phong bì mở đầu
    coverDateText: "27 tháng 12, 2026",
    coverInviteLabel: "Thân Mời",
    coverButtonText: "Mở thiệp",
  },

  // Thông tin Hai Bên Gia Đình (Nhà Trai - Trái, Nhà Gái - Phải)
  families: {
    groom: {
      title: "Ông Bà",
      father: "Nghiêm Văn Toàn",
      mother: "Trịnh Thị Hải",
      address: "Trung Hiếu, Xuân Lộc, Đồng Nai",
    },
    bride: {
      title: "Ông Bà",
      father: "Âu Phương Chính",
      mother: "Hứa Thị Đào",
      address: "Thôn B'Đăng, Bảo Lâm 5, Lâm Đồng",
    },
  },

  // Thông tin Lễ Thành Hôn (Lễ Cưới)
  ceremony: {
    subtitle: "LỄ THÀNH HÔN ĐƯỢC CỬ HÀNH TẠI TƯ GIA",
    timeLabel: "VÀO LÚC 09:00",
    weekday: "CHỦ NHẬT",
    day: "27",
    monthText: "THÁNG 12",
    year: "2026",
    lunarDate: "(Tức ngày 19 tháng 11 năm Bính Ngọ)",
  },

  // Thông tin Tiệc Cưới & Lịch Tháng
  reception: {
    subtitle: "TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:",
    time: "11h00",
    weekday: "CHỦ NHẬT",
    day: "27",
    monthText: "THÁNG 12",
    lunarDate: "(Tức ngày 19 tháng 11 năm Bính Ngọ)",
    welcomeTime: "10:00",
    partyTime: "11:00",
    // Cấu hình Lịch Tháng tự động vẽ (month: 1-12)
    calendar: {
      year: 2026,
      month: 12,
      highlightDay: 27,
    },
    // Thông tin thêm vào Google Calendar (định dạng YYYYMMDDTHHMMSS)
    googleCalendar: {
      title: "Tiệc Cưới Bích Phương & Thiên Phước",
      start: "20261227T110000",
      end: "20261227T210000",
      details: "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại.",
    },
  },

  // Địa điểm tổ chức & Google Maps
  venue: {
    address: "Trung Hiếu, Xuân Lộc, Đồng Nai",
    // Tọa độ chính xác từ link Google Maps của bạn (10°57'44.8"N 107°27'43.7"E)
    mapQuery: "10.962433,107.462141",
    // Link chỉ đường Google Maps khi bấm nút "Chỉ đường"
    directionsUrl: "https://maps.app.goo.gl/k9YHDFgqe6Xuyj7K9",
  },

  // Lịch trình ngày cưới
  schedule: [
    { time: "10:00", title: "Đón khách" },
    { time: "11:00", title: "Khai tiệc" },
  ],

  // Ảnh chính (Hero) & Album Ảnh 3D Coverflow
  // Bạn có thể thay bằng đường dẫn ảnh trong thư mục assets/photos/ hoặc link URL ảnh
  heroPhoto: "assets/photos/photo-1.jpg",
  albumPhotos: [
    { src: "assets/photos/photo-1.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 1" },
    { src: "assets/photos/photo-2.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 2" },
    { src: "assets/photos/photo-3.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 3" },
    { src: "assets/photos/photo-4.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 4" },
    { src: "assets/photos/photo-5.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 5" },
    { src: "assets/photos/photo-6.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 6" },
    { src: "assets/photos/photo-7.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 7" },
    { src: "assets/photos/photo-8.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 8" },
    { src: "assets/photos/photo-9.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 9" },
    { src: "assets/photos/photo-10.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 10" },
    { src: "assets/photos/photo-11.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 11" },
    { src: "assets/photos/photo-12.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 12" },
    { src: "assets/photos/photo-13.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 13" },
    { src: "assets/photos/photo-14.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 14" },
    { src: "assets/photos/photo-15.jpg", alt: "Ảnh cưới Bích Phương & Thiên Phước 15" },
  ],

  // Nhạc nền (đặt file mp3 trong thư mục assets/)
  musicUrl: "assets/music.mp3",

  // URL Google Apps Script Web App để lưu Xác nhận tham dự & Sổ lưu bút về Google Sheet
  // (Xem hướng dẫn 5 bước trong file HUONG-DAN-GOOGLE-SHEET.md; để trống "" nếu chỉ chạy lưu tạm trên máy)
  googleSheetApiUrl: "https://script.google.com/macros/s/AKfycbwIi1fYME-qVSqtl9teXXI3Gq3o8WtedAVt40KpNhaa_yK30eDFS46Db6vLim3gGX_8/exec",

  // Sổ Lưu Bút: Lời chúc mặc định ban đầu (chỉ dùng dự phòng khi chưa nối Google Sheet)
  initialWishes: [
    {
      name: "Gia đình cô Lan",
      message: "Chúc hai cháu trăm năm hạnh phúc, sớm sinh quý tử!",
      time: "10:58:41 15/12/2026",
    },
    {
      name: "Bạn của cô dâu",
      message: "Chúc mừng hai bạn về chung một nhà. Mong hai bạn luôn yêu thương nhau như ngày đầu!",
      time: "10:58:41 11/12/2026",
    },
    {
      name: "Anh Minh",
      message: "Nhìn thiệp mà thấy ấm áp ghê. Chúc đám cưới thật trọn vẹn nhé!",
      time: "10:58:41 02/12/2026",
    },
  ],

  // Danh sách lời chúc gợi ý (khi bấm nút đũa thần 🪄)
  wishSuggestions: [
    "Chúc vợ chồng mới cưới luôn gặp may mắn, sức khỏe và thành công.",
    "Chúc hai bạn luôn tràn ngập yêu thương và hạnh phúc trong suốt quãng đời còn lại.",
    "Chúc hai bạn sớm có những thiên thần nhỏ làm cho mái nhà thêm rộn ràng.",
    "Mong rằng tình yêu của hai bạn là nguồn sức mạnh vượt qua mọi thử thách.",
    "Mong hai bạn xây dựng một mái ấm tràn đầy tiếng cười và niềm vui.",
    "Chúc hai bạn trăm năm hạnh phúc, thủy chung son sắt, đầu bạc răng long!",
    "Hạnh phúc viên mãn nhé đôi uyên ương! Chúc ngày vui thật lung linh và trọn vẹn.",
    "Chúc mừng hạnh phúc hai bạn! Mong cuộc sống hôn nhân luôn ngọt ngào như thuở ban đầu.",
    "Chúc cô dâu chú rể mãi nắm tay nhau đi qua mọi chặng đường bình an và rực rỡ.",
    "Một chương mới tuyệt đẹp đã mở ra. Chúc gia đình nhỏ luôn ấm áp, sum vầy và hạnh phúc!",
  ],

  // Hộp Quà Mừng (Tự động tạo VietQR theo mã ngân hàng + số tài khoản, hoặc điền customQrImage nếu có ảnh QR riêng)
  // Mã ngân hàng VietQR phổ biến: BIDV, VCB, TCB, MB, ACB, VPB, TPB, VIB, ICB (VietinBank), AGRB...
  giftBox: {
    bride: {
      heading: "Cô Dâu - BICH PHUONG",
      bankCode: "VBA",
      bankName: "Agribank",
      accountNumber: "6100205804885",
      accountName: "NGHIEM THI BICH PHUONG",
      customQrImage: "assets/images/qr-co-dau.png",
    },
  },

  // Lời kết chân trang
  footerText: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",
  footerCredit: "♡ Long Phụng Sum Vầy",
};
