# Kịch bản chơi thử

Chơi trên bản build thật bằng trình duyệt (Chromium), cỡ điện thoại 390x844. Kết quả mong đợi lấy từ [PLAN.md](PLAN.md) mục 1 và "Quyết định trong engine", không lấy từ code.

**Trạng thái:** `chưa chạy`, `đạt`, `lỗi: <mô tả>`, `đạt sau sửa: <commit>`. Cột "Cũ" là kết quả trên bản production trước khi cấu trúc lại (`agent/local/build-old`). Cột "Mới" là bản đã cấu trúc lại (`build-new`); riêng C7 và K5 chạy trên `build-new2` (build-new cộng hai bản sửa đó); A9, mục M, K và L1 chạy lại trên `build-new3` (mọi thứ trên `develop`, có chặn bấm trong 400 ms sau khi màn đổi). Chạy ngày 2027-01-01.

Công cụ, ảnh mốc và dữ liệu mẫu nằm ở `agent/local/playtest/` (không commit): `serve.ts` (máy chủ tĩnh), `lib.mjs` (điều khiển app), `shots.mjs` (chụp và so ảnh, cố định `Math.random` và ngày), `replay.mjs` (chạy lại theo nhóm kịch bản), `long.mjs` (chữ dài nhất ở 320/360/390), `doubletap.mjs`, `strict.mjs` (chặn bấm không quá chặt), `upgrade.mjs` + `serve-switch.ts` (nâng cấp trên cùng origin), `fixtures.mjs` → `fixtures/*.json` (dữ liệu bản cũ lưu ở từng pha, và 2 nhóm + từ tự thêm + theme sáng + tiếng Việt), `old/`, `new/`, `deps/` (ảnh).

## A. Các cách thắng

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| A1 | 3 người, loại Gián điệp | Dân thường thắng, mỗi Dân 3 điểm | đạt | đạt |
| A2 | 5 người, Mũ trắng đoán đúng (khác hoa/thường, thừa khoảng trắng) | Mũ trắng thắng một mình, 7 điểm, người khác 0 | đạt | đạt |
| A3 | Đoán đúng chữ nhưng thiếu dấu tiếng Việt | Tính là sai | đạt | đạt |
| A4 | Mũ trắng đoán sai, ván còn kẻ xâm nhập | Hộp thoại "đoán sai", ván sang vòng 2; sau đó Dân thắng, chỉ Dân được điểm | đạt | đạt |
| A5 | Mũ trắng đoán sai và là kẻ xâm nhập cuối | Dân thường thắng ngay | đạt | đạt |
| A6 | Loại đến khi còn 1 Dân | Phe xâm nhập thắng; Gián điệp 9, Mũ trắng 7, cả người đã bị loại trong phe thắng | đạt | đạt |
| A7 | Người bị loại cuối cùng | Vẫn có hộp thoại loại người trước màn kết quả | đạt | đạt |
| A8 | Ván trọn vẹn 8 người và 20 người | Vai đúng bảng, ai cũng xem đúng từ/vai của mình, ván kết thúc đúng một người thắng | đạt | đạt |
| A9 | Ô đoán để trống hoặc chỉ khoảng trắng | Không mất lượt đoán (nút OK tắt) | lỗi: OK vẫn bấm được, mất lượt đoán duy nhất ("You got it wrong (—)") | đạt sau sửa (build-new3) |

## B. Số người, vai, lỗi thiết lập

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| B1 | Kéo thanh số người 3 → 20 | Vai gợi ý đúng bảng PLAN | đạt | đạt |
| B2 | Tăng vai tối đa ở 3, 4, 6, 7, 8, 20 người (cả hai thứ tự) | `u`, `w` ≤ floor((n-1)/2), `u+w` ≤ floor(n/2); nút + tắt ở giới hạn | đạt | đạt |
| B3 | 0 Gián điệp, 0 Mũ trắng | Báo "Cần ít nhất một…", không bắt đầu được | đạt | đạt |
| B4 | Các lỗi còn lại (số người, số không nguyên, quá nhiều) | Giao diện không cho tạo ra được | đạt | đạt |
| B5 | "Đặt lại theo gợi ý"; đổi số người sau khi chỉnh vai | Về vai gợi ý | đạt | đạt |

## C. Chọn thẻ và tên

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| C1 | Tên trống, chỉ khoảng trắng | Nút "Xem từ bí mật" tắt | đạt | đạt |
| C2 | Tên trùng khác hoa/thường và khoảng trắng | Báo trùng, Enter cũng không qua | đạt | đạt |
| C3 | Mũ trắng xem thẻ | "Bạn là Mũ trắng", không có từ | đạt | đạt |
| C4 | Đóng hộp thoại từ bằng Esc (chưa bấm OK) | Thẻ vẫn úp, chưa ghi vào ván | đạt | đạt |
| C5 | Chạm ra ngoài hộp thoại từ | Hộp thoại không đóng nhầm làm mất từ | đạt | đạt |
| C6 | Bấm OK, hoặc đóng hộp thoại tên/từ, với người không phải Mũ trắng | Trong lúc hộp thoại mờ đi không hiện chữ nào sai | lỗi: nhấp nháy "You are Mr. White" / "Bạn là Mũ trắng" khoảng 200 ms | đạt sau sửa |
| C7 | Tên dài 20 ký tự (có dấu) và 20 chữ W liền | Lưới và bảng điểm cắt chữ, hộp thoại không tràn | lỗi: tên không có khoảng trắng làm tràn hộp thoại "Loại …?" và hộp thoại đã bị loại, nút bị đẩy ra ngoài màn | đạt sau sửa (build-new2) |

## D. Vòng chơi

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| D1 | "Mô tả lại" (hòa phiếu) | Cùng vòng, không ai bị loại, giữ thứ tự nói | đạt | đạt |
| D2 | Mũ trắng mở đầu vòng (nhiều ván và nhiều vòng, 3 Mũ trắng) | Không bao giờ | đạt | đạt |
| D3 | Loại người giữa vòng | Giữ nguyên ô, xám, tâm ngắm + vai | đạt | đạt |
| D4 | Sang vòng mới | Người bị loại dồn xuống cuối lưới, số lượt đánh lại | đạt | đạt |
| D5 | Hủy hộp thoại loại người | Không loại ai | đạt | đạt |
| D6 | Nhìn hộp thoại xác nhận khi đang đóng | Tên vẫn giữ nguyên | lỗi: hiện "Eliminate ?" (mất tên) trong lúc mờ đi | đạt sau sửa |
| D7 | Nút Quay lại trên đầu màn → "Kết thúc" | Hỏi xác nhận; kết thúc thì bỏ ván | đạt | đạt |

## E. Đồng hồ và âm thanh

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| E1 | Đồng hồ 30 giây | Hiện người đang nói và đếm ngược | đạt | đạt |
| E2 | 5 giây cuối | Đổi màu, có tiếng tick | đạt | đạt |
| E3 | Hết giờ | "Đã hết giờ của <tên>" | đạt | đạt |
| E4 | "Tiếp" qua từng người; ở người cuối | Đếm lại cho người kế; nút tắt ở người cuối | đạt | đạt |
| E5 | Tắt âm thanh | Không phát tiếng nào | đạt | đạt |

## F. Nhóm

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| F1 | Ván đầu của bàn mới kết thúc | Tự tạo "Nhóm Mới 1", được chọn | đạt | đạt |
| F2 | Tạo nhóm, đổi tên, đổi màu, thêm/xóa thành viên, "Lưu" | Chỉ ghi khi bấm Lưu | đạt | đạt |
| F3 | Thoát trang sửa khi chưa lưu | Hỏi trước | đạt | đạt |
| F4 | Kéo thả bằng chuột/chạm và bằng bàn phím | Đổi đúng thứ tự | đạt | đạt |
| F5 | Thêm thành viên trùng tên, tên trống | Báo trùng; không thêm | đạt | đạt |
| F6 | Chọn nhóm rồi chơi | Gọi tên lần lượt, không phải nhập tên | đạt | đạt |
| F7 | Số người lớn hơn số thành viên | Người thêm nhập tên (không trùng), tự vào nhóm | đạt | đạt |
| F8 | Nhóm 21 người | Số người chơi dừng ở 20 | đạt | đạt |
| F9 | Hai ván liên tiếp | Điểm cộng dồn (3 rồi 12), lịch sử từ tăng | đạt | đạt |
| F10 | "Chơi không dùng nhóm", xóa nhóm (hủy và đồng ý) | Đúng như nhãn | đạt | đạt |

## G. Từ

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| G1 | Thêm cặp giống nhau, thiếu một từ | Báo phải khác; nút tắt | đạt | đạt |
| G2 | Thêm, tải lại, xóa cặp; xem ở ngôn ngữ kia | Lưu theo ngôn ngữ | đạt | đạt |
| G3 | Cặp tự thêm được bốc vào ván | Có thể bốc trúng | đạt | đạt |
| G4 | "Đổi từ khác" (hủy và đồng ý) | Hủy giữ nguyên; đồng ý ra từ và vai mới | đạt | đạt |
| G5 | Cặp bị bỏ bằng "Đổi từ khác" | Chỉ tính là đã dùng khi ván kết thúc; lần bốc kế tiếp không trúng lại (PLAN) | đạt | đạt |
| G6 | Đã dùng hết mọi cặp | Cảnh báo ở màn chọn thẻ, mất sau người đầu tiên | đạt | đạt |

## H. Tải lại, quay lại, rời ván

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| H1 | Tải lại khi đang mở hộp thoại tên hoặc từ | Thẻ úp, không thấy từ hay vai | đạt | đạt |
| H2 | Tải lại ở pha chọn thẻ, mô tả, bỏ phiếu, đoán, loại người, kết thúc | Đúng pha, không lộ từ; điểm không cộng lần hai | đạt | đạt |
| H3 | Nút quay lại của trình duyệt ở các pha | Không lộ từ hay vai | đạt | đạt |
| H4 | Về trang chủ rồi "Tiếp tục ván đang chơi" | Đúng chỗ đang dở | đạt | đạt |
| H5 | Ván đã kết thúc | Không còn nút "Tiếp tục" | đạt | đạt |
| H6 | Màn kết quả bấm "Trang chủ" | Về trang chủ | lỗi: đưa tới `/setup` | đạt sau sửa |

## I. Cài đặt, ngôn ngữ, giao diện

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| I1 | Theme sáng, tải lại | Giữ theme, `theme-color` đổi theo | đạt | đạt |
| I2 | Đổi ngôn ngữ giữa ván | Chữ đổi, từ đã chia giữ nguyên | đạt | đạt |
| I3 | Chơi trọn ván bằng tiếng Việt | Không còn khóa dịch thô | đạt | đạt |
| I4 | "Xóa dữ liệu ứng dụng" (hủy và đồng ý) | Hủy giữ nguyên; đồng ý sạch dữ liệu, về trang chủ, theme tối | đạt | đạt |
| I5 | Trang luật chơi EN/VI | Đúng luật, điểm 3/7/9 | đạt | đạt |

## K. Ngoại tuyến, trợ năng, địa chỉ lạ

| Mã | Kịch bản | Mong đợi | Cũ | Mới |
| --- | --- | --- | --- | --- |
| K1 | Tắt máy chủ sau lần tải đầu, mở mọi trang và chơi | Chạy được | đạt | đạt |
| K2 | Giảm chuyển động | Không trượt trang, hộp thoại không phóng | đạt | đạt |
| K3 | Chơi trọn ván chỉ bằng bàn phím | Tới được mọi nút, có viền focus | đạt (sau khi đóng hộp thoại từ, focus về `body`) | đạt |
| K4 | `/play` khi không có ván; `/groups/<id lạ>` | Chuyển về `/setup`; `/groups` | đạt | đạt |
| K5 | Địa chỉ không tồn tại (`/nope`) | Có trang hoặc chuyển về trang chủ | lỗi: màn trống, không có lối ra | đạt sau sửa (build-new2) |

## L. Nâng cấp từ dữ liệu production (một origin, service worker cũ còn đó)

Mất như dự kiến: ván đang chơi, nhóm, điểm, từ tự thêm. Còn: theme, ngôn ngữ, âm thanh, đồng hồ.

| Mã | Kịch bản | Mong đợi | Mới |
| --- | --- | --- | --- |
| L1 | Dữ liệu cũ ở từng pha (chọn thẻ, mô tả, bỏ phiếu, đoán, loại người, kết thúc): mở `/`, `/play`, `/groups`, `/setup`, chơi trọn ván, tải lại | Không trắng màn, không lỗi JS | đạt |
| L2 | Dữ liệu 2 nhóm + từ tự thêm + theme sáng + tiếng Việt | Giữ theme và ngôn ngữ | đạt |
| L3 | Âm thanh tắt, đồng hồ 60 giây | Giữ nguyên | đạt |
| L4 | Service worker cũ nâng lên bản mới | Lần tải đầu là bản cũ, tải lại lần nữa là bản mới (đôi khi đã mới ngay) | đạt |
| L5 | Tab cũ còn mở trong lúc bản mới đã ghi dữ liệu, rồi tải lại | Tab lên bản mới, dữ liệu mới còn nguyên | đạt |
| L6 | IndexedDB chứa JSON hỏng | Mở sạch, chơi được | đạt |

## M. Bấm đúp (cách nhau 80 ms và 250 ms, cùng một chỗ)

Mong đợi: kết quả như bấm một lần. Đã thử 27 nút kết thúc một hộp thoại hoặc một pha; trên `build-new3` thử cả chuột và cảm ứng giả lập, cả 54 lượt đều giống bấm một lần.

| Mã | Nút | Bấm đúp thì | Cũ | Mới |
| --- | --- | --- | --- | --- |
| M1 | "Xem từ bí mật" | Lần 2 trúng "OK": thẻ được xác nhận, người chơi không kịp đọc từ | lỗi | đạt sau sửa (build-new3) |
| M2 | "Sang bỏ phiếu" / "Mô tả lại" | Nhảy sang rồi quay về ngay | lỗi | đạt sau sửa (build-new3) |
| M3 | "OK" sau khi đoán | Bỏ qua hộp thoại "Mũ trắng đã bị loại", sang thẳng vòng sau | lỗi | đạt sau sửa (build-new3) |
| M4 | "OK" của người bị loại cuối cùng | Bỏ qua màn chúc mừng | lỗi | đạt sau sửa (build-new3) |
| M5 | "Bỏ thay đổi" ở trang sửa nhóm | Quay lại hai lần, về `/setup` thay vì `/groups` | lỗi | đạt sau sửa (build-new3) |
| M6 | "Bắt đầu" | 250 ms: lần 2 trúng "Đổi từ khác", hiện hộp xác nhận | lỗi | đạt sau sửa (build-new3) |
| M7 | "Quay lại" trong ván; "Hủy" của đổi từ và của loại người | Mở rồi đóng lại, hoặc lần 2 trúng nút phía dưới và mở hộp khác | lỗi nhẹ | đạt sau sửa (build-new3) |
| M8 | "Trang chủ" ở màn kết quả | Như bấm một lần | lỗi: lần 2 trúng "Bắt đầu" | đạt sau sửa |
| M9 | Các nút còn lại (OK xem từ, Đổi từ, Loại, OK người bị loại, Chơi lại, Kết thúc, Hủy rời ván, Lưu, Thêm người, Xóa/Chọn nhóm, Quay lại ở thiết lập, Xóa dữ liệu, màn chúc mừng) | Như bấm một lần | đạt | đạt |

## N. Chặn bấm không quá chặt (`build-new3`, 390x844)

| Mã | Kịch bản | Mong đợi | Mới |
| --- | --- | --- | --- |
| N1 | Trọn ván 5 người có Mũ trắng bằng cảm ứng, mỗi thao tác cách nhau khoảng 500 ms | Không mất lần bấm nào | đạt |
| N2 | Trọn ván 5 người có Mũ trắng chỉ bằng bàn phím | Không mất phím nào | đạt |
| N3 | Vuốt cuộn trang luật ngay sau khi trang hiện | Cuộn được | đạt (0 ms: chưa cuộn vì trang đang trượt vào, bản cũ cũng vậy) |
| N4 | Thanh số người: kéo, chạm, phím mũi tên | Đổi đúng | đạt |
| N5 | Kéo thả thành viên bằng cảm ứng và bàn phím | Đổi đúng thứ tự | đạt |
| N6 | Gõ tên ngay khi hộp thoại mở, cả gõ tiếng Việt kiểu IME (composition) | Không mất chữ | đạt |
| N7 | Giữ Enter ở "Sang bỏ phiếu" | Chỉ tác động một lần | đạt |

Theo thiết kế: Enter, Escape, Space và lần chạm trong 400 ms đầu sau khi màn, pha hoặc hộp thoại hiện ra đều bị bỏ qua.

## So ảnh

318 ảnh (53 màn × 390 tối/sáng EN/VI, 1440 tối EN/VI), cùng seed, cùng bộ vai và từ.

**`deps` (chỉ nâng dependency) so với cũ**, và **`new` so với cũ**: khác nhau giống hệt nhau, đều do nâng dependency:

- Biểu tượng "nhóm người" (lucide) đổi hình: nút Nhóm ở trang thiết lập, biểu tượng phe Dân thường ở hộp chúc mừng.
- Font Geist mới: nét chữ khác ở mức dưới pixel, gần như mọi màn tiếng Việt; tiếng Anh chỉ ở chữ "Tiếng Việt". Bề rộng chữ lệch tối đa 1,3 px.
- Vài pixel ở thanh điểm màn kết quả.

Không có khác biệt nào do cấu trúc lại. `build-new2` so với `build-new` (390 tối EN): chỉ khác trang địa chỉ lạ và vài pixel.

Khác biệt cố ý đã kiểm trên bản mới: "Trang chủ" về trang chủ; hộp thoại giữ nội dung khi mờ đi và không nhận bấm; nhóm chưa đặt tên đổi tên theo ngôn ngữ sau khi sửa; nút màu có tên theo ngôn ngữ.

## Lỗi còn lại

Không còn lỗi nào đã biết trong các kịch bản trên.

Vặt: ở bề rộng 320, dòng cặp từ tự thêm quá dài chỉ hiện từ đầu; nút màu cuối ở trang sửa nhóm nằm sát mép (chưa so với bản cũ).

Chưa kiểm: điện thoại thật và bộ gõ tiếng Việt thật, nghe âm thanh bằng tai (chỉ đếm số lần phát), Lighthouse, cài PWA, so ảnh trên `build-new3`.
