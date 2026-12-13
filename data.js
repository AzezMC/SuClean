const CFG = { email: "", zalo: "" };

const PRODUCTS = [
  { id: "a", name: "Hộp 6 viên (≈74 g)", desc: "6 viên bọc màng PVA + túi zip sinh học + hộp kraft", price: 89000 },
  { id: "b", name: "Bộ khởi động", desc: "Chai xịt 500 ml dùng lại + hộp 6 viên + thẻ QR", price: 109000 },
  { id: "c", name: "Gói B2B (18 viên)", desc: "3 hộp 6 viên cho homestay, văn phòng (tiết kiệm 12%)", price: 235000 }
];

const USES = [
  {
    n: "Lau bếp (Chính)", ml: 500, r: "1 viên", sub: "cho chai xịt 500 ml nước ấm",
    s: [
      "Thả nguyên 1 viên bọc màng PVA vào chai xịt 500 ml nước ấm (35–40 °C).",
      "Chờ màng tan (≤ 3 phút) và sủi hết bọt rồi mới đậy nắp vòi xịt.",
      "Xịt lên mặt bếp, chờ 1–2 phút rồi lau sạch bằng khăn ẩm."
    ],
    t: "Vết dầu mỡ cũ: xịt 2 lượt cách nhau vài phút. Chi phí chỉ 14.833 đ/chai thay vì 32.000–34.000 đ."
  },
  {
    n: "Rửa chén", ml: 500, r: "50 ml", sub: "chiết từ chai xịt 500 ml đã pha (~10 lần rửa)",
    s: [
      "Lấy khoảng 50 ml dung dịch từ chai xịt 500 ml đã pha (tương đương ~0,2 g SLS).",
      "Tạo bọt trên miếng rửa chén ẩm và rửa như thông thường.",
      "Tráng kỹ lại lại bằng nước sạch."
    ],
    t: "1 viên 500 ml đáp ứng khoảng 10 lần rửa chén gia đình."
  },
  {
    n: "Lau nhà", ml: 4000, r: "1 viên", sub: "cho xô 3–5 lít nước ấm",
    s: [
      "Thả 1 viên vào xô chứa 3–5 lít nước ấm.",
      "Đợi viên sủi tan hoàn toàn (nồng độ SLS ~0,05%).",
      "Nhúng cây lau và lau sàn như thường, không cần lau lại bằng nước."
    ],
    t: "Tránh dùng cho sàn đá cẩm thạch hoặc đá tự nhiên."
  }
];

const ING = [
  ["Baking soda (NaHCO₃)", 6.6, "#0E7C86", "Nguồn sinh khí CO₂ khi gặp axit; phần dư (~2,66 g) tạo môi trường kiềm nhẹ hỗ trợ tẩy dầu mỡ."],
  ["Axit citric (C₆H₈O₇)", 3.0, "#F6D02F", "Phản ứng với baking soda tạo bọt sủi giúp viên tan nhanh; hỗ trợ tẩy cặn nước."],
  ["SLG (Sodium Lauroyl Glutamate)", 1.2, "#4DB6AC", "Chất hoạt động bề mặt dịu nhẹ gốc axit amin (60% hệ làm sạch), giảm kích ứng và giữ ẩm cho da tay."],
  ["SLS (Natri lauryl sulfat)", 0.8, "#7FD6CB", "Chất hoạt động bề mặt hỗ trợ tạo bọt và nhũ hóa nhanh vết dầu mỡ (40% hệ làm sạch)."],
  ["Tinh dầu tự nhiên", 0.4, "#9BB7C0", "Tạo hương thơm dễ chịu (Sả chanh, Cam hoặc Bưởi)."]
];

const LOTS = {
  "SC-2610-01": {
    date: "14/10/2026",
    exp: "14/01/2027",
    weight: "12,3 g (đã bọc PVA)",
    pva: "Tan hoàn toàn sau 2 phút 15 giây (38 °C)",
    ph: "8,2 (đạt chuẩn 7–9)",
    status: "Đạt 8/8 phép thử nội bộ (Cổng 1–3)"
  }
};