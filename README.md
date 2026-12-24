# Chữ Việt cổ · Ký hiệu Đông Sơn

Tra cứu 27 mục trong bảng do Lê Trọng Khánh đề xuất năm 1986. Bản vẽ kỹ thuật số có 31 dạng ký hiệu kể cả dạng phụ của P04, N01, N05 và N06. Đây là cách diễn giải còn tranh luận. Không dùng kết quả chuyển chữ như bằng chứng lịch sử.

**[Tải DongSon.html để mở trực tiếp trên trình duyệt](https://raw.githubusercontent.com/cryptofundsasia-code/chudongson/main/DongSon.html)** hoặc tải ZIP của kho, giải nén và mở index.html. Không cần máy chủ hay API. GitHub Pages dùng các tệp ở thư mục gốc.

| Phạm vi | Tra cứu | Bộ gõ | Phông |
| --- | --- | --- | --- |
| Giả thuyết của Lê Trọng Khánh | [27 mục](https://cryptofundsasia-code.github.io/chudongson/#bang) · [Đối chiếu](https://cryptofundsasia-code.github.io/chudongson/#doi) | [Ghép dấu](https://cryptofundsasia-code.github.io/chudongson/#viet) | Dong Son Study |
| Quy ước hiện đại của dự án | [178 mã](https://cryptofundsasia-code.github.io/chudongson/#ma) | [Viết 1:1](https://cryptofundsasia-code.github.io/chudongson/#song) | Dong Son Viet |

Đường dẫn một hình có dạng `#bang/N01/2` cho mục N01, dạng 2. Mã P hoặc N trong bảng mở rộng chỉ nguồn tham khảo hình dáng. Ví dụ, ký hiệu N01 được dùng để thiết kế các dạng o, ô, ơ. Không suy ngược rằng ba nguyên âm này có chung âm đọc trong quá khứ.

## Viết Quốc ngữ 1:1

![Tôi yêu tiếng Việt theo quy ước hiện đại](Toi-yeu-tieng-Viet.svg)

Mở [Viết 1:1](https://cryptofundsasia-code.github.io/chudongson/#song) để thử “Tôi yêu tiếng Việt”. Chọn từng tiếng để xem dạng chữ và điểm mã. Ô trái mã hóa, ô phải đọc ngược. Ví dụ CVNSS4.0 cố định được tính bằng bản 5.0.0-audit-safe do người dùng cung cấp (23 phép thử đạt, 56 nhóm trùng mã). Bộ chuyển đổi 1:1 hoạt động độc lập với CVNSS4.0.

- [DongSonViet.ttf](DongSonViet.ttf) và [DongSonViet.woff2](DongSonViet.woff2) là bộ mở rộng hiện đại, tách khỏi bảng nghiên cứu.
- [Viet178.csv](Viet178.csv) liệt kê 2 × (17 + 12 × 6) chữ từ U+E100 đến U+E1B1. Phông Dong Son Viet hiển thị chuỗi mã riêng được xuất từ ô phải.
- modern.py quy định nét bổ sung. parallel.js thực hiện mã hóa, đọc ngược và xuất SVG. Luôn giữ thứ tự các dòng viet-map.js khi nâng cấp.
- D(E(x)) = NFC(x) với văn bản nhập trong ô. Ký tự ngoài bảng được giữ nguyên. U+E1FF đứng trước mã riêng hoặc chính nó nếu xuất hiện trong đầu vào. Không cam kết giữ nguyên cách phân rã dấu hay kiểu xuống dòng của tệp gốc.
- Phông giao diện Google Fonts gồm Nunito Sans và Lora, phân phối qua Fontsource, lưu tại chỗ theo [OFL Nunito Sans](nunito-sans-OFL.txt) và [OFL Lora](lora-OFL.txt).
- Tư liệu in năm 1986, trang 31–33 (trang 32–34 bản PDF người dùng cung cấp), được diễn giải trong mục Tư liệu. Trang 33 bản in có ví dụ, không có toàn bộ bảng glyph. Phần mở rộng không phải bản dịch lịch sử.

## Tệp sử dụng

- [DongSon.ttf](DongSon.ttf) cài trên máy. Chọn phông Dong Son Study khi dán ký hiệu.
- [DongSon.woff2](DongSon.woff2) nhúng trên web bằng @font-face như trong style.css.
- [DongSon-SVG.zip](DongSon-SVG.zip) có 31 tệp SVG. Số sau dấu gạch là thứ tự dạng.
- [DongSon.csv](DongSon.csv) có nhãn, âm tương ứng, IPA hiện đại, ví dụ, ghi chú và mã riêng.

## Quy ước

P01–P18 dùng U+E000–E011. N01–N09 dùng U+E012–E01A. Các dạng thứ hai dùng U+E020–E023 theo thứ tự xuất hiện. Đây là vùng dùng riêng, có thể xung đột với bộ phông khác. Bàn phím ảo chèn đúng mã của dạng đã chọn. Khi cần chia sẻ độc lập với phông, xuất hình SVG.

Mục Đối chiếu có bảng đảo tra theo 29 chữ Quốc ngữ. Một chữ có thể chỉ xuất hiện trong một cụm. IPA gần đúng theo cách đọc Hà Nội hiện đại, bỏ thanh, không diễn tả mọi biến thể theo ngữ cảnh. Dấu phẩy trên của P02 và P12 được giữ ở nhãn. N05 không có nhãn đọc, N07 chưa chắc chắn, P08 tạm đọc t.

Mục Ghép dấu chuẩn hóa Unicode, bỏ năm dấu thanh nhưng giữ dấu chữ như ư, ê. Thay từ trái sang phải theo cụm dài nhất, ưu tiên hàng đầu tiên, giữ chữ chưa khớp sau chuẩn hóa. Ví dụ “thư” cho P04 và N03. Xếp ngang để thử glyph. Vị trí theo giả thuyết được minh họa riêng trong mục Tư liệu. Không tự suy diễn âm còn thiếu, thanh điệu hoặc ranh giới âm tiết.

## Phát triển

Sửa glyphs.txt (UTF-8). Sáu cột phân cách bằng | gồm nhãn, cụm Latinh, IPA, ví dụ, chú giải và đường SVG trong khung 100 × 100. Dùng dấu chấm phẩy phân cách các dạng nét. Giữ thứ tự để ổn định mã riêng.

```sh
python -m pip install -r requirements.txt
python modern.py
python standalone.py
python -m pip install playwright
python -m playwright install chromium
python test.py
```

modern.py chạy build.py để tạo phông, data.js, CSV và ZIP. Chạy standalone.py sau mọi thay đổi giao diện hoặc dữ liệu để đóng gói DongSon.html. Bộ kiểm thử dùng Chromium của Playwright hoặc đường dẫn trong biến CHROME.

## Tham khảo

- [Bảng hình 10](https://luocsutocviet.com/wp-content/uploads/2020/08/10-1.png?w=656) trong [Sự hình thành và phát triển chữ Việt cổ](https://luocsutocviet.com/2020/08/06/501-su-hinh-thanh-va-phat-trien-chu-viet-co/). Đường nét vẽ lại có điều chỉnh tỷ lệ và độ dày.
- [Trở lại giả thiết về chữ viết trong văn hóa Đông Sơn thời Hùng Vương ở Việt Nam](https://www.ngonnguvadoisong.vn/index.php/nnds/article/view/2749), Ngôn ngữ và Đời sống (2022).
- [James Kirby, Vietnamese (Hanoi Vietnamese)](https://thinkingasart.philograph.com/wp-content/uploads/2015/09/kirby2011vietnamese.pdf), 2011.
