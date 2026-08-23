/**
 * ==============================================================================
 * WEDDING INVITATION CONFIGURATION (SaaS DYNAMIC DATA STORE)
 * ==============================================================================
 * Toàn bộ dữ liệu của thiệp cưới được cấu hình tập trung tại đây.
 * Để nhân bản template cho khách hàng mới, chỉ cần thay đổi các giá trị bên dưới.
 */

const WEDDING_CONFIG = {
  // 1. THÔNG TIN SEO & META
  meta: {
    title: "Thiệp Cưới Hải Đăng & Minh Nguyệt | Save The Date",
    description: "Trân trọng kính mời quý khách đến tham dự lễ thành hôn của Hải Đăng & Minh Nguyệt",
    favicon: "assets/heart.png"
  },

  // 2. HÌNH ẢNH (Hỗ trợ đường dẫn local assets/... hoặc CDN URL)
  images: {
    hero: "assets/anh-1.png",           // Ảnh bìa chính trên cùng (Hero Banner)
    groomAvatar: "assets/anh-chure.png", // Ảnh đại diện Chú Rể (khung gia đình nhà trai)
    brideAvatar: "assets/anh-codau.png", // Ảnh đại diện Cô Dâu (khung gia đình nhà gái)
    duoLeft: "assets/anh-2.jpg",        // Ảnh đôi dáng dọc cao (Khung trái)
    duoRight: "assets/anh-6.jpg",       // Ảnh đôi khung phải
    gallery: [                          // Album hình cưới (Grid)
      "assets/anh-3.jpg",
      "assets/anh-7.jpg",
      "assets/anh-8.jpg",
      "assets/anh-4.jpg"
    ],
    qrGroom: "assets/qr-chu-re.png",    // Ảnh QR chuyển khoản Chú Rể
    qrBride: "assets/qr-co-dau.png"     // Ảnh QR chuyển khoản Cô Dâu
  },

  // 2.5 HỌA TIẾT NHÁNH HOA VẼ TAY Ở GÓC (BOTANICAL CORNER ACCENTS)
  botanicalAccents: {
    saveTheDate: "assets/botanical-1.png",   // Góc trên bên phải phần Save The Date
    family: "assets/botanical-4.png",        // Góc dưới bên trái khối Đôi Bên Gia Đình
    venueTopRight: "assets/botanical-3.png", // Góc trên bên phải khối Nơi Diễn Ra Hôn Lễ
    venueBottomLeft: "assets/botanical-1.png"// Góc dưới bên trái khối Nơi Diễn Ra Hôn Lễ
  },

  // 3. ẢNH DỰ PHÒNG (Tự động kích hoạt khi đường dẫn ảnh chính bị lỗi hoặc chưa có file)
  fallbacks: {
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    groomAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    brideAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    duoLeft: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
    duoRight: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80"
    ],
    qrGroom: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=0987654321_MBBANK_NGUYEN_HAI_DANG",
    qrBride: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=1234567890_VIETCOMBANK_LE_MINH_NGUYET"
  },

  // 4. THÔNG TIN CÔ DÂU & CHÚ RỂ
  couple: {
    groom: {
      name: "Hải Đăng",
      role: "CHÚ RỂ",
      dad: "Nguyễn Văn Hùng",
      mom: "Trần Thị Mai",
      origin: "Quận 1, TP. Hồ Chí Minh",
      bank: {
        bankName: "MB Bank",
        accountNumber: "0987654321",
        accountHolder: "NGUYEN HAI DANG"
      }
    },
    bride: {
      name: "Minh Nguyệt",
      role: "CÔ DÂU",
      dad: "Lê Hoàng Nam",
      mom: "Phạm Thu Trang",
      origin: "Quận 3, TP. Hồ Chí Minh",
      bank: {
        bankName: "Vietcombank",
        accountNumber: "1234567890",
        accountHolder: "LE MINH NGUYET"
      }
    }
  },

  // 5. THỜI GIAN & ĐỊA ĐIỂM TỔ CHỨC
  event: {
    dayOfWeek: "Thứ 4",
    day: "20",
    month: "Tháng 01",
    year: "2027",
    time: "09:00",
    isoDateTime: "2027-01-20T09:00:00+07:00", // Định dạng chuẩn cho Countdown & Calendar (.ics)
    venueName: "TRUNG TÂM HỘI NGHỊ TIỆC CƯỚI GRAND PALACE",
    venueHall: "Sảnh Kim Cương (Lầu 2)",
    venueAddress: "142/18 Cộng Hòa, Phường 4, Quận Tân Bình, TP. Hồ Chí Minh",
    mapUrl: "https://maps.google.com/?q=Grand+Palace+142+Cong+Hoa+Tan+Binh"
  },

  // 6. LỜI NGỎ & THÔNG ĐIỆP
  invitation: {
    headerScript: "Save the Date",
    ornamentText: "Trân Trọng Kính Mời",
    title: "LỜI NGỎ",
    quote: "“Tình yêu không phải là nhìn về nhau, mà là cùng nhau nhìn về một hướng. Sau những năm tháng cùng sẻ chia ngọt bùi, chúng mình quyết định cùng nhau viết tiếp chương hạnh phúc nhất của cuộc đời.”",
    subMessage: "Sự hiện diện và lời chúc phúc của quý vị là niềm vinh hạnh to lớn cho gia đình chúng tôi!"
  },

  // 7. LỊCH TRÌNH TIỆC CƯỚI (TIMELINE)
  timeline: [
    { time: "08:30", title: "Đón Tiếp Khách Quý", icon: "fa-solid fa-camera" },
    { time: "09:00", title: "Lễ Thành Hôn", icon: "fa-solid fa-ring" },
    { time: "09:30", title: "Khai Tiệc Mừng", icon: "fa-solid fa-champagne-glasses" },
    { time: "11:30", title: "Chụp Ảnh Kỷ Niệm", icon: "fa-solid fa-heart" }
  ],

  // 7.5. GỢI Ý TRANG PHỤC (DRESSCODE)
  dresscode: {
    ornamentText: "Trang Phục",
    title: "GỢI Ý DRESSCODE",
    description: "Để hình ảnh kỷ niệm đám cưới thêm phần hài hòa & xinh xắn, bạn có thể ưu tiên chọn trang phục theo các tông màu gợi ý bên dưới nhé:",
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Beige", hex: "#E8D8C8" },
      { name: "Sage Green", hex: "#839958" },
      { name: "Pastel Pink", hex: "#FCA2A0" }
    ]
  },

  // 8. WEBHOOK FORM RSVP (Tích hợp Google Apps Script, Make, Zapier hoặc Backend API)
  webhook: {
    rsvpUrl: "https://wedding-invitation1-dee57-default-rtdb.asia-southeast1.firebasedatabase.app/dam-cuoi/dang-nguyet/rsvp.json"
  },

  // 9. NHẠC NỀN
  music: {
    url: "assets/bgm.mp3"
  },

  // 10. FOOTER
  footer: {
    thanksScript: "Thank You!",
    quote: "“Cảm ơn bạn đã luôn là một phần ý nghĩa trong hành trình yêu thương và trưởng thành của chúng mình.”"
  }
};
