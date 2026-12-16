window.STUDY_UPDATES = {
  "subjects": {},
  "soil": [],
  "writtenConcrete": [
    {
      "id": "ci2139-hk1-2025-2026-01",
      "title": "CI2139 · Đề cuối kỳ mã 01",
      "note": "90 phút · 2 câu · 10 điểm. Đề luyện được diễn đạt lại từ tài liệu học kỳ 1 năm học 2025–2026.",
      "problems": [
        {
          "title": "Câu 1 · Dầm bê tông cốt thép (5 điểm)",
          "givens": [
            "Dầm đơn giản nhịp 8 m, chịu một lực 63 kN hướng xuống ở giữa nhịp. Tải đã kể trọng lượng bản thân. Tiết diện sườn b × h = 300 × 600 mm. Bản sàn trên đổ liền khối, cánh hữu hiệu rộng 1.200 mm và dày 100 mm.",
            "Thép kéo một hàng 3Ø20, thép nén một hàng 2Ø16, cốt giá 2Ø12, đai kín Ø8 hai nhánh bước 200 mm. Lớp bảo vệ đến mặt ngoài đai 25 mm. Lấy Rᵦ = 14,5 MPa, Rᵦₜ = 1,05 MPa, Rₛ = Rₛ꜀ = 350 MPa, Rₛw = 210 MPa, Eₛ = 200.000 MPa và ξᴿ = 0,533."
          ],
          "parts": [
            {
              "title": "1.1 · Kiểm tra uốn tiết diện chữ nhật (2 điểm)",
              "task": "Tính mômen giữa nhịp và kiểm tra khả năng chịu uốn của tiết diện cốt kép. Kiểm tra giả thiết về ứng suất thép nén.",
              "steps": [
                "Vẽ hai phản lực đứng cùng hướng lên. Do đối xứng, mỗi phản lực bằng 63/2 = 31,5 kN. Mômen giữa nhịp M = 31,5 × 4 = 126 kN·m.",
                "Tính Aₛ = 3π20²/4 = 942,5 mm² và A′ₛ = 2π16²/4 = 402,1 mm². Từ đáy tới tâm cốt kéo a = 25 + 8 + 10 = 43 mm. Từ mép trên tới tâm cốt nén a′ = 25 + 8 + 8 = 41 mm. Chiều cao làm việc h₀ = 600 − 43 = 557 mm.",
                "Giả sử cả hai lớp thép chảy. Cân bằng lực cho x = 350(942,5 − 402,1)/(14,5 × 300) = 43,5 mm. So với xᴿ = 0,533 × 557 ≈ 297 mm và x′ᴿ = 1,6 × 41 = 65,6 mm, điều kiện chảy của thép kéo thỏa, của thép nén chưa thỏa.",
                "Theo mô hình biến dạng của bài, σₛ꜀ = 700(1 − 32,8/x) MPa. Thay vào 14,5 × 300x + 402,1σₛ꜀ = 350 × 942,5. Lấy nghiệm dương được x ≈ 52,0 mm, σₛ꜀ ≈ 258 MPa.",
                "Lấy mômen quanh tâm thép kéo. Mᵤ = Rᵦbx(h₀ − x/2) + σₛ꜀A′ₛ(h₀ − a′) ≈ (120,0 + 53,6) × 10⁶ N·mm = 173,6 kN·m. Vì 126 < 173,6, dầm đạt điều kiện uốn của bài. Kiểm tra thêm μ = 942,5/(300 × 557) ≈ 0,56% và bước đai 200 mm ≤ 15 × 16 = 240 mm."
              ]
            },
            {
              "title": "1.2 · Xét sự làm việc của bản sàn (1 điểm)",
              "task": "Giải thích vì sao được tính dầm chữ T tại giữa nhịp. Xác định vùng nén nằm trong cánh hay lấn xuống sườn.",
              "steps": [
                "Vẽ sườn dầm ở giữa bản. Mômen võng giữa nhịp làm mép trên chịu nén nên bản sàn toàn khối tham gia chịu nén. Bề rộng hiệu dụng đề cho là 1.200 mm. Mỗi bên nhô (1.200 − 300)/2 = 450 mm, nhỏ hơn L/6 ≈ 1.333 mm.",
                "Khả năng chịu nén của toàn cánh theo khối ứng suất chữ nhật là 14,5 × 1.200 × 100 = 1.740 kN. Lực kéo của 3Ø20 khi chảy chỉ khoảng 329,9 kN.",
                "Bỏ qua lớp thép trên trong phép kiểm tra gần đúng, x = 329.900/(14,5 × 1.200) ≈ 19 mm < 100 mm. Khối nén nằm trong cánh. Trên hình tiết diện, tô dải nén ở mép trên; mômen kháng uốn gần đúng là 329,9 × (0,557 − 0,019/2) ≈ 180,6 kN·m."
              ]
            },
            {
              "title": "1.3 · Kiểm tra cắt và vẽ bố trí đai (2 điểm)",
              "task": "Kiểm tra dải bê tông nghiêng, tiết diện nghiêng và bước đai. Vẽ mặt cắt dọc kèm mặt cắt ngang.",
              "steps": [
                "Trên mỗi nửa nhịp, |Q| = 31,5 kN. Giới hạn dải nghiêng Q* = 0,3Rᵦbh₀ ≈ 727 kN. Riêng bê tông có Qᵦ,min = 0,5Rᵦₜbh₀ ≈ 87,7 kN. Cả hai giới hạn đều lớn hơn 31,5 kN.",
                "Tính hai nhánh đai Aₛw = 2π8²/4 ≈ 100,5 mm². Lực đai trên đơn vị chiều dài qₛw = 210 × 100,5/200 ≈ 105,6 N/mm, lớn hơn mức 0,25 × 1,05 × 300 ≈ 78,8 N/mm.",
                "Theo cách xét tiết diện nghiêng của đề, C₁ = √(2Rᵦₜbh₀²/qₛw) ≈ 1.361 mm > 2h₀; khoảng cách tải tới gối là 4.000 mm > 3h₀. So hai giá trị Qᵤ(0) ≈ 438,6 kN và Qᵤ(3h₀) = 87,7 + 1,5 × 105,6 × 557/1.000 ≈ 175,9 kN. Lấy giá trị nhỏ hơn, vẫn lớn hơn |Q|.",
                "Kiểm tra bố trí theo các giới hạn dùng trong bài: 0,5h₀ ≈ 279 mm ở đoạn gần gối, 0,75h₀ ≈ 418 mm ở đoạn giữa, và 15Ø16 = 240 mm để giữ cốt nén. Bước 200 mm thỏa các giới hạn này.",
                "Vẽ hai gối cách nhau 8.000 mm, mũi tên 63 kN ở giữa nhịp. Trên hình chiếu dọc, vẽ 3Ø20 phía dưới, 2Ø16 phía trên, đánh dấu đai đầu cách mép gối 50 mm và ghi Ø8@200 suốt nhịp. Bên cạnh, vẽ mặt cắt 300 × 600 mm với đai kín ôm các thanh dọc và ghi 2Ø12 cốt giá."
              ]
            }
          ]
        },
        {
          "title": "Câu 2 · Cột nén lệch tâm (5 điểm)",
          "givens": [
            "Cột khung siêu tĩnh, tiết diện b × h = 350 × 450 mm, uốn theo chiều cao h = 450 mm. Hai mặt đối diện mỗi mặt có 4Ø16. Đai Ø8, lớp bảo vệ đến mặt đai 40 mm. Chiều dài tính toán 3.500 mm.",
            "N = 2.200 kN, M = 25 kN·m. Phần dài hạn có Nₗ = 880 kN, Mₗ = 10 kN·m. Lấy γᵦ₃Rᵦ = 12,325 MPa, Rₛ = Rₛ꜀ = 350 MPa, Eᵦ = 30.000 MPa, Eₛ = 200.000 MPa và ξᴿ = 0,533."
          ],
          "parts": [
            {
              "title": "2.1 · Phân loại lệch tâm (1,5 điểm)",
              "task": "Với η = 1,10, tìm độ lệch tâm tính toán và chiều cao vùng nén của cột. Kết luận dạng nén lệch tâm.",
              "steps": [
                "Mỗi lớp có Aₛ = A′ₛ ≈ 804,2 mm². a = a′ = 40 + 8 + 16/2 = 56 mm, h₀ = 394 mm, khoảng cách từ trọng tâm đến mỗi lớp thép z = 225 − 56 = 169 mm.",
                "Tính e₁ = M/N ≈ 11,4 mm và eₐ = max(3.500/600, 450/30, 10) = 15 mm. Với khung siêu tĩnh lấy e₀ = max(e₁, eₐ) = 15 mm. Từ lực nén đến tâm thép phía xa, e = 1,10 × 15 + 169 = 185,5 mm.",
                "Thử cân bằng với hai lớp thép đều chảy cho x sơ bộ ≈ 2.200.000/(12,325 × 350) = 510 mm, vượt xᴿ ≈ 210 mm. Giải lại cân bằng cho trường hợp lệch tâm bé. Lấy kéo dương ở lớp thép xa, σₛ = 350[2(1 − x/394)/(1 − 0,533) − 1].",
                "Thay vào 2.200.000 = 12,325 × 350x + 350 × 804,2 − σₛ × 804,2. Giải được x ≈ 385,5 mm và σₛ ≈ −318 MPa. Vì x > xᴿ nên cột nén lệch tâm bé, thép phía xa cũng chịu nén."
              ]
            },
            {
              "title": "2.2 · Dựng biểu đồ tương tác (2,5 điểm)",
              "task": "Tính ít nhất năm điểm đặc trưng. Vẽ trục M nằm ngang (kN·m), N thẳng đứng (kN), quy ước nén dương.",
              "steps": [
                "Đặt Fᵦ = 12,325 × 350x (N). Lấy mômen quanh trọng tâm tiết diện, cánh tay đòn của Fᵦ là (450 − x)/2 mm. Mỗi lớp thép khi chảy có lực khoảng 281,5 kN và tạo mômen 281,5 × 0,169 ≈ 47,6 kN·m.",
                "Điểm 0, nén đúng tâm: M = 0 do đối xứng. N ≈ 12,325 × 350 × 450/1.000 + 2 × 281,5 ≈ 2.504 kN. Điểm 1, x = 0,8h₀ = 315,2 mm: thép phía xa có ứng suất bằng 0; N ≈ 1.641 kN, M ≈ 47,6 + 1.359,7 × (0,450 − 0,3152)/2 = 139,2 kN·m.",
                "Điểm 2, x = ξᴿh₀ ≈ 210 mm: lực kéo và lực nén của hai lớp thép bằng nhau nên N ≈ Fᵦ ≈ 906 kN. M ≈ 906 × (0,450 − 0,210)/2 + 2 × 47,6 ≈ 204 kN·m.",
                "Điểm 3, x = 1,6a′ = 89,6 mm: tính tương tự được (M, N) ≈ (164,8; 386,5). Điểm 4 ứng với uốn thuần túy: N = 0 và M ≈ 281,5 × (0,394 − 0,056) = 95,1 kN·m.",
                "Chọn thang ngang 50 kN·m mỗi vạch, thang đứng 500 kN mỗi vạch. Chấm lần lượt (0; 2.504), (139,2; 1.641), (203,9; 906), (164,8; 386,5), (95,1; 0). Nối theo thứ tự 0–1–2–3–4. Có thể kéo dài đến điểm kéo đúng tâm (0; −563)."
              ]
            },
            {
              "title": "2.3 · Kể uốn dọc và kiểm tra trên biểu đồ (1 điểm)",
              "task": "Tính lại hệ số η bằng độ cứng của cột. Kiểm tra điểm nội lực tại N = 2.200 kN trên đường bao vừa dựng.",
              "steps": [
                "Lấy δₑ = max(15/450, 0,15) = 0,15. Vì nội lực dài hạn trong đề bằng 40% tổng nội lực, φₗ = 1,4. Hệ số kᵦ = 0,15/[1,4(0,3 + 0,15)] ≈ 0,238.",
                "Tính Iᵦ = 350 × 450³/12 ≈ 2,658 × 10⁹ mm⁴ và Iₛ ≈ 2 × 804,2 × 169² ≈ 45,94 × 10⁶ mm⁴. Từ D = kᵦEᵦIᵦ + 0,7EₛIₛ được D ≈ 2,54 × 10¹³ N·mm².",
                "Ncr = π²D/3.500² ≈ 20.477 kN. Suy ra η = 1/(1 − 2.200/20.477) ≈ 1,12 và M* = 2.200 × 1,12 × 0,015 ≈ 37,0 kN·m.",
                "Trên hình, kẻ đường ngang N = 2.200 kN cắt đoạn 0–1. Nội suy Mgh = 139,2 × (2.504,2 − 2.200)/(2.504,2 − 1.641,2) ≈ 49,1 kN·m. Chấm điểm (37,0; 2.200) trên cùng đường ngang. Vì 37,0 < 49,1, điểm nằm trong đường bao và cột đạt theo phép kiểm tra của đề."
              ]
            }
          ]
        }
      ]
    }
  ]
};
