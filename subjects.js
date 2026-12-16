// Mỗi câu gồm chủ đề, đề bài, đáp án đúng, ba phương án nhiễu và lời giải.
const subjects = {
  "co-ket-cau": {
    name: "Cơ kết cấu", accent: "#28624c", topics: "Phản lực gối · Nội lực thanh dàn · Biểu đồ Q, M",
    guides: [
      ["Tách nút 7 để tính N₃₋₇", "Dàn có các ô vuông cạnh L. Thanh 6–7 nằm ngang, thanh 3–7 nghiêng 45°. Nút 7 chịu tải P hướng xuống.",
       "Vẽ riêng nút 7. Giả sử hai thanh chịu kéo, đặt N₆₋₇ hướng sang trái (←), N₃₋₇ hướng xuống trái (↙), tải P hướng xuống (↓).",
       "Chiếu lên trục đứng hướng lên. −N₃₋₇ sin 45° − P = 0, suy ra N₃₋₇ = −√2 P. Thanh 3–7 chịu nén. Vẽ lại lực thực của thanh tác dụng lên nút 7 theo hướng lên phải (↗).",
       "Chiếu lên trục ngang hướng phải. −N₆₋₇ − N₃₋₇ cos 45° = 0, suy ra N₆₋₇ = P (kéo)."],
      ["Vẽ biểu đồ dầm đơn giản chịu tải đều", "Dầm AB dài 6 m, khớp tại A, con lăn tại B, tải đều 4 kN/m hướng xuống trên toàn nhịp.",
       "Thay tải bằng lực 24 kN đặt giữa nhịp để tính phản lực. Hai phản lực đứng cùng bằng 12 kN, hướng lên.",
       "Cắt dầm cách A một đoạn x. Trên phần bên trái, giữ tải phân bố từ A đến mặt cắt. Với mômen võng dương, Q(x) = 12 − 4x và M(x) = 12x − 2x².",
       "Vẽ Q là đoạn thẳng nối +12 tại A⁺ với −12 tại B⁻. Vẽ M là parabol qua hai gối có tung độ 0. Tại x = 3 m, Q = 0 và M đạt 18 kN·m."] ],
    questions: [
      ["Phản lực", "Dầm đơn giản dài 6 m, tải tập trung 12 kN cách gối trái 2 m. Phản lực đứng tại gối phải bằng bao nhiêu?", "4 kN", "6 kN", "8 kN", "12 kN", "Lấy mômen quanh gối trái. R phải × 6 = 12 × 2, nên R phải = 4 kN hướng lên."],
      ["Dàn", "Tại nút 7, thanh 6–7 nằm ngang, thanh 3–7 đi xuống trái góc 45°, tải P hướng xuống. Với kéo dương, N₃₋₇ bằng bao nhiêu?", "−√2 P", "+√2 P", "−P/√2", "+P/√2", "Giả sử kéo, lực thanh 3–7 hướng xuống trái. Cân bằng đứng cho −N₃₋₇ sin 45° − P = 0. Dấu âm biểu thị nén."],
      ["Dàn", "Sau khi giả sử lực thanh hướng ra khỏi nút, bạn tính được N₁₋₂ = −3P với P > 0. Khi vẽ lực thực tại nút 1 ở bên trái nút 2, mũi tên hướng nào?", "Sang trái, thanh chịu nén", "Sang phải, thanh chịu nén", "Sang trái, thanh chịu kéo", "Sang phải, thanh chịu kéo", "Tại nút 1, giả thiết kéo hướng về nút 2 (sang phải). Kết quả âm nên đảo chiều sang trái. Hai đầu thanh bị ép lại."],
      ["Mặt cắt", "Cắt qua ba thanh dàn. Hai đường tác dụng của hai lực chưa biết gặp nhau tại O. Chọn phương trình nào để tìm ngay lực thanh thứ ba có đường tác dụng không qua O?", "ΣM tại O = 0", "ΣFx = 0 luôn đủ", "ΣFy = 0 luôn đủ", "Tổng chuyển vị tại O = 0", "Hai lực đi qua O có cánh tay đòn bằng 0. Phương trình mômen quanh O chỉ còn tải đã biết và lực thanh cần tìm."],
      ["Lực cắt", "Dầm đơn giản dài 6 m chịu tải đều 4 kN/m trên toàn nhịp. Theo Q(x) = R trái − qx, Q tại x = 2 m bằng bao nhiêu?", "+4 kN", "−4 kN", "+8 kN", "+12 kN", "R trái = 4 × 6 / 2 = 12 kN. Do đó Q(2) = 12 − 4 × 2 = 4 kN."],
      ["Mômen", "Dầm đơn giản dài 6 m chịu tải đều 4 kN/m. Mômen võng lớn nhất là bao nhiêu?", "18 kN·m", "12 kN·m", "24 kN·m", "36 kN·m", "Q bằng 0 ở giữa nhịp. M lớn nhất = qL²/8 = 4 × 36/8 = 18 kN·m."],
      ["Công xôn", "Dầm công xôn dài 2 m có lực 5 kN hướng xuống ở đầu tự do. Độ lớn mômen tại ngàm là bao nhiêu?", "10 kN·m", "2,5 kN·m", "5 kN·m", "20 kN·m", "Lấy mômen quanh ngàm. Độ lớn bằng lực nhân khoảng cách vuông góc, tức 5 × 2 = 10 kN·m."],
      ["Biểu đồ", "Trên đoạn dầm không có tải phân bố, lực cắt Q không đổi và khác 0. Biểu đồ mômen trên đoạn đó có dạng nào?", "Đường thẳng nghiêng", "Đường nằm ngang", "Parabol bậc hai", "Bước nhảy ở mọi điểm", "Vì dM/dx = Q không đổi, M biến thiên tuyến tính. Chênh lệch hai tung độ M bằng diện tích đại số của biểu đồ Q."] ]
  },
  "nen-mong": {
    name: "Nền móng", accent: "#ae682d", topics: "Móng nông · Áp lực đáy móng · Móng cọc · Lún",
    resource: "https://drive.google.com/drive/folders/1TFiWkMwLYheRu0hgRIARD7sw89fS6JpO",
    guides: [
      ["Vẽ áp lực dưới móng lệch tâm", "Đáy móng B × L = 2 × 3 m. Hợp lực đứng tại đáy N = 600 kN và mômen M = 60 kN·m gây lệch tâm theo B. Giả thiết áp lực tuyến tính.",
       "Tính e = M/N = 0,10 m. So sánh với B/6 = 0,333 m. Hợp lực nằm trong lõi nên toàn đáy chịu nén.",
       "Áp lực trung bình N/(BL) = 100 kPa. Hai mép theo phương B có p = 100(1 ± 6 × 0,10/2), lần lượt bằng 130 và 70 kPa.",
       "Vẽ đáy móng nằm ngang, đặt tung độ 130 ở mép gần hợp lực và 70 ở mép xa. Nối hai đầu thành hình thang. Kiểm tra trung bình hai tung độ bằng 100 kPa."],
      ["Tính sức chịu tải cực hạn của một cọc", "Cọc vuông 0,30 m, chiều dài tính ma sát 10 m. Lấy sức kháng mũi đơn vị 2.000 kPa và ma sát bên đơn vị đều 30 kPa.",
       "Diện tích mũi A = 0,30² = 0,09 m², chu vi u = 4 × 0,30 = 1,20 m.",
       "Kháng mũi Qₚ = 2.000 × 0,09 = 180 kN. Kháng bên Qₛ = 30 × 1,20 × 10 = 360 kN.",
       "Cộng hai thành phần được Qᵤ = 540 kN. Nếu bài cho hệ số an toàn chung bằng 3 thì tải cho phép theo mô hình này bằng 180 kN."] ],
    questions: [
      ["Móng đơn", "Móng 2 × 3 m chịu tổng tải đứng đúng tâm tại đáy 900 kN. Áp lực trung bình bằng bao nhiêu?", "150 kPa", "100 kPa", "300 kPa", "450 kPa", "Diện tích bằng 6 m². Áp lực bằng 900/6 = 150 kN/m² = 150 kPa."],
      ["Lệch tâm", "Tại đáy móng có N = 500 kN và M = 75 kN·m. Độ lệch tâm của hợp lực là bao nhiêu?", "0,15 m", "0,075 m", "0,30 m", "6,67 m", "e = M/N = 75/500 = 0,15 m. Đơn vị kN triệt tiêu, còn mét."],
      ["Áp lực đáy", "Móng chữ nhật rộng B = 1,8 m. Nếu độ lệch tâm theo B bằng B/6, áp lực tuyến tính ở mép xa hợp lực bằng bao nhiêu?", "0", "Áp lực trung bình", "Hai lần áp lực trung bình", "Một nửa áp lực trung bình", "p nhỏ nhất = (N/A)(1 − 6e/B). Khi e = B/6, hệ số trong ngoặc bằng 0, biểu đồ là tam giác."],
      ["Móng băng", "Một mét dài móng băng chịu tải đứng đúng tâm 240 kN. Bề rộng đáy 1,6 m. Với áp lực đều, áp lực đáy là bao nhiêu?", "150 kPa", "240 kPa", "384 kPa", "120 kPa", "Xét đoạn dài 1 m, diện tích đáy 1,6 m². p = 240/1,6 = 150 kPa."],
      ["Móng cọc", "Cọc vuông cạnh 0,30 m có sức kháng mũi đơn vị 2.000 kPa. Riêng lực kháng mũi bằng bao nhiêu?", "180 kN", "600 kN", "2.400 kN", "18 kN", "Diện tích mũi 0,30² = 0,09 m². Lực kháng mũi = 2.000 × 0,09 = 180 kN."],
      ["Móng cọc", "Cọc có chu vi 1,2 m và chiều dài tiếp xúc với lớp đất 10 m. Ma sát bên đơn vị đều 30 kPa. Kháng bên trong lớp này bằng bao nhiêu?", "360 kN", "36 kN", "300 kN", "25 kN", "Diện tích bên là 1,2 × 10 = 12 m². Nhân với 30 kN/m² được 360 kN."],
      ["Lún", "Lớp đất dày 2 m có biến dạng nén đứng đều 0,8%. Độ lún của lớp là bao nhiêu?", "16 mm", "1,6 mm", "160 mm", "0,16 mm", "Đổi 0,8% thành 0,008. Độ lún = 0,008 × 2 = 0,016 m = 16 mm."],
      ["Cố kết", "Bấc thấm đứng kết hợp gia tải trước giúp nước lỗ rỗng thoát nhanh chủ yếu nhờ cơ chế nào?", "Rút ngắn đường thoát nước trong đất", "Tăng chiều dài đường thoát nước", "Chuyển mọi tải đứng sang cọc", "Triệt tiêu tải trọng gia tải", "Nước trong đất đi ngang một đoạn ngắn tới bấc rồi thoát dọc theo bấc. Áp lực nước lỗ rỗng dư tiêu tán nhanh hơn."] ]
  },
  "be-tong-cot-thep": {
    name: "Kết cấu bê tông cốt thép", accent: "#666ca1", topics: "Tiết diện dầm · Chiều cao làm việc · Cốt dọc và cốt đai",
    guides: [
      ["Từ hình tiết diện đến chiều cao làm việc", "Dầm chữ nhật cao h = 500 mm chịu mômen võng. Lớp bảo vệ đến mặt ngoài đai 25 mm, đai Ø8, cốt kéo một hàng Ø20.",
       "Vẽ hình chữ nhật, mép nén ở trên và hàng cốt kéo ở dưới. Đánh dấu tâm cốt kéo.",
       "Khoảng cách từ đáy đến tâm cốt kéo a = 25 + 8 + 20/2 = 43 mm.",
       "Đo từ mép nén đến tâm cốt kéo được h₀ = 500 − 43 = 457 mm. Nếu cốt kéo có nhiều hàng, cần xác định trọng tâm diện tích của cả nhóm."],
      ["Tìm cốt kéo từ cặp lực trong dầm", "Bài tính lý tưởng hóa cho M = 90 kN·m, cánh tay đòn nội lực z = 400 mm và ứng suất kéo trong thép 300 N/mm².",
       "Đổi mômen về N·mm để đồng nhất đơn vị. M = 90 × 10⁶ N·mm.",
       "Từ M = Tz suy ra T = 90 × 10⁶/400 = 225.000 N.",
       "Từ T = σₛAₛ suy ra Aₛ = 225.000/300 = 750 mm². Đây là diện tích theo các giả thiết đã cho của bài tập."] ],
    questions: [
      ["Vai trò vật liệu", "Ở giữa nhịp dầm đơn giản chịu tải đứng hướng xuống, cốt thép dọc chịu kéo chính thường đặt ở đâu?", "Gần mép dưới", "Gần mép trên", "Ngay trục trung hòa", "Chỉ ở hai mặt bên", "Mômen võng làm thớ dưới bị kéo dài. Cốt dọc đặt gần mép dưới để chịu lực kéo sau khi bê tông vùng kéo nứt."],
      ["Tiết diện", "Dầm cao 450 mm, tâm nhóm cốt kéo cách mép dưới 45 mm. Mép trên chịu nén. Chiều cao làm việc bằng bao nhiêu?", "405 mm", "450 mm", "495 mm", "45 mm", "h₀ đo từ mép bê tông chịu nén tới trọng tâm nhóm cốt chịu kéo. h₀ = 450 − 45 = 405 mm."],
      ["Cốt dọc", "Diện tích danh nghĩa của 4 thanh Ø16 gần giá trị nào nhất?", "804 mm²", "201 mm²", "402 mm²", "1.608 mm²", "Một thanh có A = π × 16²/4 ≈ 201 mm². Bốn thanh có tổng khoảng 804 mm²."],
      ["Lớp bảo vệ", "Lớp bảo vệ từ đáy dầm đến ngoài đai là 25 mm. Đai Ø8 và cốt dọc một hàng Ø20 nằm sát đai. Tâm cốt dọc cách đáy bao nhiêu?", "43 mm", "35 mm", "33 mm", "53 mm", "Đi từ đáy vào tâm thanh qua lớp bảo vệ, toàn bộ đai và nửa đường kính cốt dọc. a = 25 + 8 + 10 = 43 mm."],
      ["Cặp nội lực", "Tiết diện dầm có lực kéo trong thép 200 kN cân bằng với hợp lực nén. Cánh tay đòn 0,36 m. Mômen do cặp lực này bằng bao nhiêu?", "72 kN·m", "36 kN·m", "144 kN·m", "556 kN·m", "M = Tz = 200 × 0,36 = 72 kN·m. Hai lực tạo một ngẫu lực nên chỉ nhân một lực với cánh tay đòn."],
      ["Hàm lượng cốt thép", "Với b = 250 mm, h₀ = 400 mm và Aₛ = 1.000 mm², hàm lượng Aₛ/(bh₀) tính theo phần trăm là bao nhiêu?", "1,0%", "0,1%", "2,5%", "10%", "bh₀ = 100.000 mm². Lấy 1.000/100.000 × 100% = 1%."],
      ["Cốt đai", "Trong mô hình giàn sau khi dầm xuất hiện vết nứt xiên do cắt, cốt đai đứng cắt qua vết nứt chủ yếu làm việc thế nào?", "Chịu kéo", "Chịu nén như thanh chống bê tông", "Chỉ chịu xoắn thuần túy", "Chỉ truyền áp lực gối", "Đai đóng vai trò thanh kéo ngang qua vết nứt xiên. Bê tông giữa các vết nứt hình thành thanh chống nén nghiêng."],
      ["Cốt kéo", "Giả sử ứng suất thép đều 300 N/mm², cánh tay đòn 400 mm. Để tạo mômen 90 kN·m cần diện tích cốt kéo bao nhiêu?", "750 mm²", "75 mm²", "1.200 mm²", "7.500 mm²", "Đổi 90 kN·m = 90 × 10⁶ N·mm. Aₛ = M/(σₛz) = 90 × 10⁶/(300 × 400) = 750 mm²."] ]
  }
};
