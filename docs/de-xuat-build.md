# Đề xuất lối build theo số liệu — 28 tướng chưa có build

Nguồn: deadlock-api, 30 ngày gần nhất (đến 2026-12-01). Mỗi trận được gắn với build trong game người chơi chọn; 40 build phổ biến nhất của mỗi tướng được phân loại theo nội dung rồi gộp thành **lối build**.

- **Chọn trang bị**: kết hợp độ phổ biến *trong lối đó* với Δ (tỉ lệ thắng so với món cùng bậc giá mua cùng phút). Món phổ biến nhưng Δ ≤ −2 bị loại.
- **Phút mua / tỉ lệ bán**: tính riêng trên người chơi dùng build thuộc lối đó.
- **Phù phép**: kỹ năng mà phần lớn build của lối chọn cho món đó.
- **Nâng cấp**: món lớn có mảnh ghép thì mảnh được đưa vào khung trước, ghi “mảnh → món lớn”. Nâng cấp thay luôn mảnh, không tốn thêm ô.
- **Bán**: thứ tự theo phút bán trung bình của lối (bán sớm nhất trước).
- Tương quan, không phải nhân quả — nên đọc lại theo cảm nhận trong game trước khi công khai.

## Bebop

Thắng chung **48.3%** (hạng 26/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **66.2%** số trận dùng build · thắng **48.6%** (−0.0 so với trung bình các lối) · 18 build, 893,213 trận

Món đặc trưng: **Superior Cooldown**, **Spirit Burn**, **Mystic Reverb**, **Trophy Collector**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Echo Shard (Δ −2.6), Metal Skin (Δ −8.5), Bullet Resilience (Δ −2.1), Boundless Spirit (Δ −2.2), Cursed Relic (Δ −3.3), Plated Armor (Δ −2.7), Unstoppable (Δ −3.5), Refresher (Δ −6.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Sprint Boots (~6′) · Spirit Strike (~7′) · Trophy Collector (~7′) · Extra Spirit (~8′) | Mua lần lượt từ trái sang phải. Sprint Boots, Trophy Collector để trụ lane. Mystic Burst, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′) · Enchanter's Emblem (~12′) · Enduring Speed (~14′) · Spirit Snatch (~18′) · Veil Walker (~19′) · Compress Cooldown (~20′, phù phép 2) · Tankbuster (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~8′) → Improved Spirit (~11′), Mystic Burst (~3′) → Tankbuster (~21′), Spirit Strike (~7′) → Spirit Snatch (~18′), Sprint Boots (~6′) → Enduring Speed (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Mystic Reverb (~32′, phù phép 2, Δ +3.6) · Spirit Burn (~33′, Δ +3.4) · Witchmail (~34′, Δ +2.9) · Spellslinger (~38′, Δ +5.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~20′) → Superior Cooldown (~26′). |
| Món mạnh thay thế | Torment Pulse (~22′, Δ +2.2) · Phantom Strike (~35′, Δ +2.8) · Magic Carpet (~35′, Δ +4.9) · Diviner's Kevlar (~37′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~33′, Δ +1.8) · Healbane (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~28′) · Spellbreaker (~37′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~14′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Cú nổ đầu tiên của Bom Dính đau hơn hẳn ở lane. Rẻ, sau này nâng lên Tankbuster nên cứ giữ.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để rời lane đi gank và bám mục tiêu cho dễ dính bom. Nâng lên Trophy Collector hoặc Enduring Speed.
- **Spirit Strike** (Đi đường (0–10′)): Chèn một đòn cận chiến vào combo sau Cú Đấm Bộc Phá là trừ kháng phép, Bom Dính nổ đau hơn. Lên Spirit Snatch hoặc bán về sau.
- **Trophy Collector** (Đi đường (0–10′)): Có hạ gục hay hỗ trợ là được thêm tốc chạy, tầm chiêu và linh hồn, không mất khi chết. Phải chịu khó xoay đi đánh nhau, cuối game hết ô thì bán. Món riêng của lối AP, lối khác ít mua.
- **Extra Spirit** (Đi đường (0–10′)): Thêm sức mạnh phép cho Bom Dính và Tia Năng Lượng Tối Thượng. Mảnh rẻ, lên Improved Spirit hoặc Surge of Power.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP thẳng cho bom và ult. Muốn tăng sức mạnh sớm hơn thì có thể đổi hướng sang Surge of Power.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có thêm kháng phép và giảm hồi chiêu, rất hợp để quăng bom liên tục ở lane. Cuối game cần ô thì bán.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy ngay cả lúc đánh nhau, đỡ bị làm chậm nên dễ áp sát dính bom và móc. Lên Juggernaut được.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Kéo bằng Móc Câu Gắp Địch xong đấm cận chiến để cướp kháng phép và AP. Bom nổ sau đó đau hơn.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh, hợp để rình móc người. Trước khi có món này thì dùng Trophy Collector để xoay.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bom Dính: hồi chiêu ngắn hơn, mỗi trận ném được nhiều bom, cộng dồn sát thương nhanh. Nâng lên Superior Cooldown.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Đối thủ lên nhiều kháng phép thì mua, sát thương xuyên kháng và có hồi máu. Hợp nếu đã có Mystic Reverb.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ kỹ năng, móc, đấm, bom ra đều tay hơn. Tiếp tục nâng lên Transcendent Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Bom Dính để bom nổ thêm sát thương và có hút máu, ăn rất đậm lên tướng giấy. Dùng cho ult cũng mạnh. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Đánh nhau kéo dài hay đội bạn hồi máu nhiều thì mua để cắt hồi. Lên rồi thì bán Healbane, hợp sau Tankbuster khi địch trâu. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp đội nhiều sát thương phép như McGinnis, Victor thì lên. Ăn chiêu càng nhiều, bom hồi càng nhanh. Thắng nhiều hơn món cùng giá 2,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Hợp build Gun, xả xen giữa các chiêu. Thắng nhiều hơn món cùng giá 5,3%.
- **Torment Pulse** (Món mạnh thay thế): Tự gây sát thương phép lên hai kẻ gần nhất khi bạn lao vào. Build trâu dùng để cộng dồn Escalating Exposure. Thắng nhiều hơn món cùng giá 2,2%.
- **Phantom Strike** (Món mạnh thay thế): Nhảy tới và tước súng mục tiêu. Mua khi gặp tướng bay hay carry có Counterspell, né được móc của bạn. Thắng nhiều hơn món cùng giá 2,8%.
- **Magic Carpet** (Món mạnh thay thế): Bay đi tránh làm chậm, dùng để xoay hoặc chạy trốn. Không dùng chiêu được lúc đang gọi thảm nên đừng bật giữa combo. Thắng nhiều hơn món cùng giá 4,9%.
- **Diviner's Kevlar** (Món mạnh thay thế): Bật Tia Năng Lượng Tối Thượng là có khiên và thêm AP, đứng vận ult chắc hơn. Có thêm giảm hồi chiêu ult. Thắng nhiều hơn món cùng giá 2,7%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là trừ kháng hai loại và cắt hồi. Món đắt lại không thêm trâu, chỉ mua khi đội rất cần trừ kháng. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu nhiều thì lên sớm để cắt hồi. Khi có Spirit Burn thì bán.
- **Spirit Resilience** (Kháng phép): Gặp đội burst phép thì mua. Xuống máu là được thêm kháng phép, luôn có tác dụng thay vì thêm damage.
- **Spellbreaker** (Kháng phép): Chặn một phát phép lớn, mua khi đối thủ dồn burst phép hay khống chế như Paradox, Lady Geist.
- **Indomitable** (Kháng phép): Đối thủ chờ bạn hết Unstoppable mới khống chế, hoặc chỉ có một chiêu khống chế chính thì lên. Nâng từ Reactive Barrier.
- **Juggernaut** (Kháng đạn): Gặp làm chậm, đánh tay và carry bắn nhanh như Haze, Wraith, Vyper thì mua. Nâng từ Enduring Speed.
- **Battle Vest** (Kháng đạn): Lane gặp Haze hay Wraith thì lên để có kháng đạn lúc còn máu. Là món bán đầu tiên khi cần ô.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hay sát thương theo thời gian thì mua. Lên Unstoppable hoặc Spellbreaker sau.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng, trói hay câm lặng. Đổi máu với Wraith, Abrams, Infernus dễ hơn hẳn.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả sát thương theo thời gian và hất ngã. Mua khi gặp Infernus, Mirage hoặc bị khống chế quá nhiều.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **12.3%** số trận dùng build · thắng **47.8%** (−0.8 so với trung bình các lối) · 10 build, 165,928 trận

Món đặc trưng: **Fortitude**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Headhunter (Δ −2.1), Cursed Relic (Δ −3.3), Plated Armor (Δ −2.7), Metal Skin (Δ −8.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′) · Extra Regen (~3′, bán sau) · Spirit Strike (~6′) · Sprint Boots (~10′) · Extra Health (~13′) | Mua lần lượt từ trái sang phải. Extra Regen, Sprint Boots, Extra Health để trụ lane. Headshot Booster, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~12′) · Enchanter's Emblem (~13′) · Enduring Speed (~17′) · Spirit Snatch (~18′) · Fortitude (~19′) · Weakening Headshot (~22′, Δ +4.2) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Health (~13′) → Fortitude (~19′), Spirit Strike (~6′) → Spirit Snatch (~18′), Sprint Boots (~10′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Siphon Bullets (~29′) · Witchmail (~32′, Δ +2.9) · Juggernaut (~34′) · Colossus (~38′, Δ +3.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~17′) → Juggernaut (~34′), Extra Health (~13′) → Colossus (~38′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Spellslinger (~34′, Δ +5.3) · Lucky Shot (~36′, Δ +3.9) · Frenzy (~39′, Δ +4.6) · Cheat Death (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Crippling Headshot (~31′, Δ +1.8) · Healbane (~22′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~37′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~29′) · Reactive Barrier (~24′) · Dispel Magic (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Cấu máu rẻ ở lane trong lúc chờ Móc Câu Gắp Địch hồi. Chỉ đáng nếu bạn hay bắn trúng đầu.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu để trụ lane khi đang thua đường. Bán đầu tiên khi cần chỗ. Thường bán quanh phút 31.
- **Spirit Strike** (Đi đường (0–10′)): Chèn một đòn cận chiến vào combo sau Cú Đấm Bộc Phá là trừ kháng phép, Bom Dính nổ đau hơn. Lên Spirit Snatch hoặc bán về sau.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để rời lane đi gank và bám mục tiêu cho dễ dính bom. Nâng lên Trophy Collector hoặc Enduring Speed.
- **Extra Health** (Đi đường (0–10′)): Bebop là người lao vào trước nên thêm máu rẻ rất đáng. Sau ghép lên Fortitude hoặc Colossus.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Lane gặp Haze hay Wraith thì lên để có kháng đạn lúc còn máu. Là món bán đầu tiên khi cần ô.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có thêm kháng phép và giảm hồi chiêu, rất hợp để quăng bom liên tục ở lane. Cuối game cần ô thì bán.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy ngay cả lúc đánh nhau, đỡ bị làm chậm nên dễ áp sát dính bom và móc. Lên Juggernaut được.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Kéo bằng Móc Câu Gắp Địch xong đấm cận chiến để cướp kháng phép và AP. Bom nổ sau đó đau hơn.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Máu, hồi máu khi không bị đánh và chạy nhanh. Farm thoải mái, chạy khỏi trận rồi quay lại giúp đồng đội nhanh. Món riêng của lối Tank, lối khác ít mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu. Chỉ mua khi đi build Gun, sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 4,2%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Gặp đội burst phép thì mua. Xuống máu là được thêm kháng phép, luôn có tác dụng thay vì thêm damage.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Bắn là hút máu tối đa của đối thủ. Hợp khi gặp Abrams hay Viscous trâu bò ăn bom vẫn sống.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp đội nhiều sát thương phép như McGinnis, Victor thì lên. Ăn chiêu càng nhiều, bom hồi càng nhanh. Thắng nhiều hơn món cùng giá 2,9%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Gặp làm chậm, đánh tay và carry bắn nhanh như Haze, Wraith, Vyper thì mua. Nâng từ Enduring Speed.
- **Colossus** (Sức mạnh cuối trận (20′+)): Thêm máu nền nhiều, bật lên là to ra, trâu và làm chậm xung quanh. Coi chừng địch có Tankbuster hay Siphon Bullets. Thắng nhiều hơn món cùng giá 3,5%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần dùng chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Hợp build Gun, xả xen giữa các chiêu. Thắng nhiều hơn món cùng giá 5,3%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có tỉ lệ gây thêm sát thương. Chỉ hợp build Gun lúc cuối game khi tiền dư. Thắng nhiều hơn món cùng giá 3,9%.
- **Frenzy** (Món mạnh thay thế): Món súng cuối game cho build Gun, dùng khi đã đủ đồ trâu. Thắng nhiều hơn món cùng giá 4,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần, cuối game đánh nhau sát sườn thì có ích. Không phải món cốt lõi với Bebop. Thắng nhiều hơn món cùng giá 3,9%.
- **Spirit Burn** (Chống hồi máu): Đánh nhau kéo dài hay đội bạn hồi máu nhiều thì mua để cắt hồi. Lên rồi thì bán Healbane, hợp sau Tankbuster khi địch trâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là trừ kháng hai loại và cắt hồi. Món đắt lại không thêm trâu, chỉ mua khi đội rất cần trừ kháng. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu nhiều thì lên sớm để cắt hồi. Khi có Spirit Burn thì bán.
- **Spellbreaker** (Kháng phép): Chặn một phát phép lớn, mua khi đối thủ dồn burst phép hay khống chế như Paradox, Lady Geist.
- **Indomitable** (Kháng phép): Đối thủ chờ bạn hết Unstoppable mới khống chế, hoặc chỉ có một chiêu khống chế chính thì lên. Nâng từ Reactive Barrier.
- **Counterspell** (Kháng phép): Gạt chặn được choáng hay hất ngã đoán trước. Hợp khi gặp Lash, Wraith, Billy, nếu bạn gạt chuẩn.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hay sát thương theo thời gian thì mua. Lên Unstoppable hoặc Spellbreaker sau.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng, trói hay câm lặng. Đổi máu với Wraith, Abrams, Infernus dễ hơn hẳn.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả sát thương theo thời gian và hất ngã. Mua khi gặp Infernus, Mirage hoặc bị khống chế quá nhiều.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **11.2%** số trận dùng build · thắng **49.6%** (+1.0 so với trung bình các lối) · 5 build, 151,736 trận

Món đặc trưng: **Silencer**, **Berserker**, **Crippling Headshot**, **Bullet Resist Shredder**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Headhunter (Δ −2.1), Cursed Relic (Δ −3.3), Restorative Shot (Δ −2.5), Disarming Hex (Δ −9.7), Knockdown (Δ −4.7), Plated Armor (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′) · Spirit Strike (~5′) · Stalker (~8′) · Sprint Boots (~13′) · Rapid Rounds (~20′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Headshot Booster, Stalker, Rapid Rounds, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~10′, ⚠ Δ −1.9, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~10′) · Bullet Resist Shredder (~15′, Δ +1.7) · Veil Walker (~15′) · Spirit Snatch (~16′) · Enduring Speed (~17′) · Fleetfoot (~20′, Δ +2.3) · Weakening Headshot (~23′, Δ +4.2) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~5′) → Spirit Snatch (~16′), Sprint Boots (~13′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Siphon Bullets (~29′) · Berserker (~29′, Δ +2.8) · Crippling Headshot (~32′, Δ +1.8) · Silencer (~35′, Δ +4.0) · Spellslinger (~40′, Δ +5.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~23′) → Crippling Headshot (~32′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Hunter's Aura (~24′, Δ +3.3) · Witchmail (~34′, Δ +2.9) · Lucky Shot (~37′, Δ +3.9) · Frenzy (~39′, Δ +4.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Healbane (~18′) · Inhibitor (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~27′) · Spellbreaker (~35′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Cấu máu rẻ ở lane trong lúc chờ Móc Câu Gắp Địch hồi. Chỉ đáng nếu bạn hay bắn trúng đầu.
- **Spirit Strike** (Đi đường (0–10′)): Chèn một đòn cận chiến vào combo sau Cú Đấm Bộc Phá là trừ kháng phép, Bom Dính nổ đau hơn. Lên Spirit Snatch hoặc bán về sau.
- **Stalker** (Đi đường (0–10′)): Đánh ở tầm gần tạo vết thương, trừ kháng và lộ vị trí mục tiêu. Kéo người về rồi đuổi kết liễu rất ngon.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để rời lane đi gank và bám mục tiêu cho dễ dính bom. Nâng lên Trophy Collector hoặc Enduring Speed.
- **Rapid Rounds** (Đi đường (0–10′)): Tăng tốc bắn rẻ cho build Gun. Lên Burst Fire hoặc Swift Striker.
- **Monster Rounds** (Đi rừng & lên tiền): Chịu đòn lính tốt hơn và phá trụ nhanh. Mua khi bị lính quấy nhiều ở lane. Thường bán quanh phút 29. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Lane gặp Haze hay Wraith thì lên để có kháng đạn lúc còn máu. Là món bán đầu tiên khi cần ô.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Bom Dính với Cú Đấm Bộc Phá trúng là giảm kháng đạn mục tiêu, đồng đội bắn theo đau hơn. Mua khi đội nhiều súng. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh, hợp để rình móc người. Trước khi có món này thì dùng Trophy Collector để xoay.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Kéo bằng Móc Câu Gắp Địch xong đấm cận chiến để cướp kháng phép và AP. Bom nổ sau đó đau hơn.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy ngay cả lúc đánh nhau, đỡ bị làm chậm nên dễ áp sát dính bom và móc. Lên Juggernaut được.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Thêm tốc chạy, đổi vị trí lúc bắn nhanh hơn. Hợp build Gun. Thắng nhiều hơn món cùng giá 2,3%.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu. Chỉ mua khi đi build Gun, sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 4,2%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Bắn là hút máu tối đa của đối thủ. Hợp khi gặp Abrams hay Viscous trâu bò ăn bom vẫn sống.
- **Berserker** (Sức mạnh cuối trận (20′+)): Bebop luôn đánh ở tầm gần nên ăn đòn nhiều, chịu càng nhiều thì súng càng mạnh. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Bắn trúng đầu là trừ kháng hai loại và cắt hồi. Món đắt lại không thêm trâu, chỉ mua khi đội rất cần trừ kháng. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,8%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích dần câm lặng. Móc trúng một tướng phép rồi xả đạn là nó không đánh trả được. Mua khi đối thủ toàn phép. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,0%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Hợp build Gun, xả xen giữa các chiêu. Thắng nhiều hơn món cùng giá 5,3%.
- **Hunter's Aura** (Món mạnh thay thế): Mục tiêu bị Móc Câu Gắp Địch kéo về thường đứng một mình, aura ăn gấp đôi. Đồng đội có rồi thì thôi. Thắng nhiều hơn món cùng giá 3,3%.
- **Witchmail** (Món mạnh thay thế): Gặp đội nhiều sát thương phép như McGinnis, Victor thì lên. Ăn chiêu càng nhiều, bom hồi càng nhanh. Thắng nhiều hơn món cùng giá 2,9%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có tỉ lệ gây thêm sát thương. Chỉ hợp build Gun lúc cuối game khi tiền dư. Thắng nhiều hơn món cùng giá 3,9%.
- **Frenzy** (Món mạnh thay thế): Món súng cuối game cho build Gun, dùng khi đã đủ đồ trâu. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Chống hồi máu): Đánh nhau kéo dài hay đội bạn hồi máu nhiều thì mua để cắt hồi. Lên rồi thì bán Healbane, hợp sau Tankbuster khi địch trâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu nhiều thì lên sớm để cắt hồi. Khi có Spirit Burn thì bán.
- **Inhibitor** (Chống hồi máu): Cắt hồi và giảm sát thương mục tiêu. Hợp khi gặp Victor, Silver hay các tướng hút máu nhiều.
- **Spirit Resilience** (Kháng phép): Gặp đội burst phép thì mua. Xuống máu là được thêm kháng phép, luôn có tác dụng thay vì thêm damage.
- **Spellbreaker** (Kháng phép): Chặn một phát phép lớn, mua khi đối thủ dồn burst phép hay khống chế như Paradox, Lady Geist.
- **Indomitable** (Kháng phép): Đối thủ chờ bạn hết Unstoppable mới khống chế, hoặc chỉ có một chiêu khống chế chính thì lên. Nâng từ Reactive Barrier.
- **Juggernaut** (Kháng đạn): Gặp làm chậm, đánh tay và carry bắn nhanh như Haze, Wraith, Vyper thì mua. Nâng từ Enduring Speed.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hay sát thương theo thời gian thì mua. Lên Unstoppable hoặc Spellbreaker sau.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng, trói hay câm lặng. Đổi máu với Wraith, Abrams, Infernus dễ hơn hẳn.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả sát thương theo thời gian và hất ngã. Mua khi gặp Infernus, Mirage hoặc bị khống chế quá nhiều.

</details>

## Billy

Thắng chung **49.0%** (hạng 21/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **80.3%** số trận dùng build · thắng **49.5%** (+0.0 so với trung bình các lối) · 36 build, 1,111,561 trận

Món đặc trưng: **Stalker**, **Colossus**, **Melee Charge**, **Greater Expansion**

Kỹ năng: `3 3 1 2 3 2 4 2 1 1 1 3 2 4 4` · nâng tối đa 1. Nện Gậy → 3. Quẩy Tung → 2. Húc Bay → 4. Xích Cả Đám

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.0), Crushing Fists (Δ −2.7), Spirit Shielding (Δ −2.1), Extra Regen (Δ −2.1), Metal Skin (Δ −8.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~3′) · Close Quarters (~4′) · Spirit Strike (~12′) · Extra Charge (~18′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Close Quarters, Spirit Strike, Extra Charge để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Stalker (~9′) · Battle Vest (~12′) · Lifestrike (~16′) · Melee Charge (~16′) · Bullet Resist Shredder (~17′, Δ +1.5) · Spirit Snatch (~19′) · Extra Health (~21′, Δ +1.8) · Mystic Expansion (~23′, phù phép 1, Δ +2.3) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Melee Lifesteal (~3′) → Lifestrike (~16′), Spirit Strike (~12′) → Spirit Snatch (~19′). |
| Sức mạnh cuối trận (20′+) | Berserker (~28′, Δ +3.6) · Greater Expansion (~29′, Δ +4.3) · Colossus (~34′, Δ +2.2) · Frenzy (~37′, Δ +6.1) · Silencer (~39′, Δ +4.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~23′) → Greater Expansion (~29′), Extra Health (~21′) → Colossus (~34′). |
| Món mạnh thay thế | Superior Duration (~32′, Δ +4.3) · Phantom Strike (~35′, Δ +2.6) · Spellslinger (~41′, Δ +7.7) · Cheat Death (~44′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~34′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~24′) · Witchmail (~35′, Δ +1.7) · Indomitable (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) · Plated Armor (~36′) · Bullet Resilience (~30′, ⚠ Δ −1.6) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.8) · Unstoppable (~36′) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Billy suốt ngày đấm tay nên hồi máu đầu game rất ngon. Giữ để lên Lifestrike, lane khó kiểm soát thì mua Monster Rounds trước.
- **Close Quarters** (Đi đường (0–10′)): Billy lúc nào cũng đứng sát người nên thêm sát thương này coi như miễn phí. Hết ô thì bán món này trước.
- **Spirit Strike** (Đi đường (0–10′)): Nện Gậy cũng kích hoạt được, trừ kháng phép cả cụm. Chỉ mua khi định lên Spirit Snatch ngay sau.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Nện Gậy, đánh rift hay mục tiêu lớn rất có ích. Nâng lên Rapid Recharge.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính nhanh, bớt bị lính quấy. Mảnh của Cultist Sacrifice, cần ô thì bán.
- **Stalker** (Cốt lõi giữa trận (10–22′)): Mốc sức mạnh đầu tiên ở lane, đánh gần là gây vết thương và lộ vị trí, bắt đầu đi tìm mạng được. Về sau bán khi cần ô. Món riêng của lối Melee, lối khác ít mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Đầu game cần kháng đạn để sống mà lại thêm sát thương súng. Gặp lane súng hay đang ăn lane thì lên sớm.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đấm làm chậm và hồi máu, nhiều pha thắng khi chỉ còn chút máu nhờ nó. Cần Dispel Magic hay Warp Stone thì mua những món đó trước.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Đánh Cận Chiến Mạnh kế tiếp đau hơn, còn dùng như một cú lướt hay để dụ đối thủ gạt hụt. Lên Crushing Fists. Món riêng của lối Melee, lối khác ít mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là trừ kháng đạn đối thủ, thêm chút kháng đạn cho bạn. Đồng đội có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Nện Gậy ăn hiệu ứng theo vùng, cướp kháng phép và AP của cả cụm. Món cốt lõi cho build Melee, gặp đội phép càng ngon.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Billy trâu theo máu nên thêm máu rẻ không thừa. Sau ghép lên Colossus. Thắng nhiều hơn món cùng giá 1,8%.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nện Gậy để nện trúng nhiều người. Sắp có giao tranh lớn thì gắn vào Xích Cả Đám cũng được. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 2,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Ăn đòn là cộng dồn sát thương súng. Mua khi cần đánh to hơn và đã đủ đồ kháng. Thắng nhiều hơn món cùng giá 3,6%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Xích Cả Đám kéo được rộng hơn, Nện Gậy dễ trúng hơn, kèm thêm kháng phép. Rất hợp giao tranh tổng. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,3%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Billy hưởng lợi nhiều từ máu nên món này rất mạnh. Bật lên khi lao vào để vừa trâu vừa đấm khỏe hơn. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,2%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Billy hay đánh lúc thấp máu nên chỉ số của món này rất hợp. Lựa chọn súng thay cho Scourge. Thắng nhiều hơn món cùng giá 6,1%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Mua vì kháng phép và giảm sát thương phép mà Nện Gậy rải cả vùng, không phải vì câm lặng. Gặp Victor hay đội phép rất ngon. Thắng nhiều hơn món cùng giá 4,9%.
- **Superior Duration** (Món mạnh thay thế): Húc Bay đi xa hơn và hiệu ứng kéo dài hơn. Về sau giúp ult và các chiêu khác. Thắng nhiều hơn món cùng giá 4,3%.
- **Phantom Strike** (Món mạnh thay thế): Nhảy thẳng tới tướng bay như Vindicta, Grey Talon, Lash. Còn dùng để tước súng carry. Thắng nhiều hơn món cùng giá 2,6%.
- **Spellslinger** (Món mạnh thay thế): Dùng chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Mua khi đã đủ đồ kháng. Thắng nhiều hơn món cùng giá 7,7%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cho mấy pha lao sâu cuối game. Không phải món ưu tiên. Thắng nhiều hơn món cùng giá 3,6%.
- **Healbane** (Chống hồi máu): Món cắt hồi sớm nhất của Billy và cộng dồn được với đồng đội. Đội chưa ai mua cắt hồi thì bạn mua.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Không ưu tiên, chỉ mua nếu đã có Weakening Headshot hoặc đội chưa ai có.
- **Spirit Resilience** (Kháng phép): Món kháng phép chính, xuống máu càng trâu. Đối thủ có tướng phép là mua, đừng ngại lên sớm.
- **Witchmail** (Kháng phép): Gặp đội phép như Lady Geist, McGinnis thì hợp. Ăn chiêu là được giảm hồi chiêu, Húc Bay với Nện Gậy ra nhiều hơn. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Đối thủ nhiều khống chế như ult Mo, Wraith, Doorman thì lên từ Reactive Barrier. Tự chặn một chiêu khống chế cho bạn.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay đội bắn liên tục thì lên. Kháng làm chậm cao và giảm tốc bắn kẻ đánh bạn.
- **Plated Armor** (Kháng đạn): Gặp đội toàn súng như Vyper, Haze, Wraith, Infernus thì mua. Chặn được cả hiệu ứng từ đạn.
- **Bullet Resilience** (Kháng đạn): Kháng đạn dễ dùng hơn Escalating Resilience vì Billy chủ yếu đấm tay. Gặp tướng toàn súng thì cân nhắc Metal Skin. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay đội khống chế nhiều thì mua. Lên Unstoppable hoặc Spellbreaker sau. Thắng nhiều hơn món cùng giá 2,8%.
- **Unstoppable** (Giải khống chế): Đối thủ có choáng, câm lặng, ult Doorman để phạt bạn khi lao vào thì đây là món phải có. Bật trước khi lao.
- **Reactive Barrier** (Giải khống chế): Rất mạnh khi gặp Haze, Mo & Krill, Paige, Bebop. Có khiên mỗi khi bị khống chế, sau lên Indomitable.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **12.9%** số trận dùng build · thắng **49.4%** (+0.0 so với trung bình các lối) · 2 build, 178,079 trận

Món đặc trưng: **Enchanter's Emblem**, **Slowing Hex**

Kỹ năng: `3 3 1 2 3 2 4 2 1 1 1 2 3 4 4` · nâng tối đa 1. Nện Gậy → 2. Húc Bay → 3. Quẩy Tung → 4. Xích Cả Đám

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.0), Crushing Fists (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′) · Melee Lifesteal (~3′) · Spirit Strike (~14′) · Extra Charge (~16′) · Mystic Expansion (~20′, phù phép 1, Δ +2.3) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Close Quarters, Spirit Strike, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~14′) · Lifestrike (~15′) · Enchanter's Emblem (~16′, bán sau) · Spirit Snatch (~18′) · Slowing Hex (~21′) · Bullet Resist Shredder (~21′, Δ +1.5) · Extra Health (~26′, Δ +1.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~14′) → Spirit Snatch (~18′), Melee Lifesteal (~3′) → Lifestrike (~15′). |
| Sức mạnh cuối trận (20′+) | Rapid Recharge (~22′) · Spirit Resilience (~27′) · Greater Expansion (~28′, Δ +4.3) · Berserker (~30′, Δ +3.6) · Colossus (~34′, Δ +2.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~20′) → Greater Expansion (~28′), Extra Charge (~16′) → Rapid Recharge (~22′), Extra Health (~26′) → Colossus (~34′). Hết ô thì bán theo thứ tự: Enchanter's Emblem. |
| Món mạnh thay thế | Scourge (~33′, Δ +2.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~35′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′, Δ +1.7) · Indomitable (~34′) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~35′) · Bullet Resilience (~29′, ⚠ Δ −1.6) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.8) · Unstoppable (~37′) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Billy lúc nào cũng đứng sát người nên thêm sát thương này coi như miễn phí. Hết ô thì bán món này trước.
- **Melee Lifesteal** (Đi đường (0–10′)): Billy suốt ngày đấm tay nên hồi máu đầu game rất ngon. Giữ để lên Lifestrike, lane khó kiểm soát thì mua Monster Rounds trước.
- **Spirit Strike** (Đi đường (0–10′)): Nện Gậy cũng kích hoạt được, trừ kháng phép cả cụm. Chỉ mua khi định lên Spirit Snatch ngay sau.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Nện Gậy, đánh rift hay mục tiêu lớn rất có ích. Nâng lên Rapid Recharge.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Nện Gậy để nện trúng nhiều người. Sắp có giao tranh lớn thì gắn vào Xích Cả Đám cũng được. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 2,3%.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính nhanh, bớt bị lính quấy. Mảnh của Cultist Sacrifice, cần ô thì bán.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Đầu game cần kháng đạn để sống mà lại thêm sát thương súng. Gặp lane súng hay đang ăn lane thì lên sớm.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đấm làm chậm và hồi máu, nhiều pha thắng khi chỉ còn chút máu nhờ nó. Cần Dispel Magic hay Warp Stone thì mua những món đó trước.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Kháng phép và giảm hồi chiêu rẻ khi còn nhiều máu. Hợp nếu bỏ qua Lifestrike, cuối game thì bán. Thường bán quanh phút 35. Món riêng của lối AP, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Nện Gậy ăn hiệu ứng theo vùng, cướp kháng phép và AP của cả cụm. Món cốt lõi cho build Melee, gặp đội phép càng ngon.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và cấm kỹ năng di chuyển, gặp tướng cơ động là phải có. Đi cùng Spirit Snatch rất ngon. Món riêng của lối AP, lối khác ít mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là trừ kháng đạn đối thủ, thêm chút kháng đạn cho bạn. Đồng đội có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 1,5%.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Billy trâu theo máu nên thêm máu rẻ không thừa. Sau ghép lên Colossus. Thắng nhiều hơn món cùng giá 1,8%.
- **Rapid Recharge** (Sức mạnh cuối trận (20′+)): Thêm 1 đến 2 lượt Nện Gậy mỗi trận. Nện Gậy về sau gây sát thương lớn nên đây là món damage chính.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Món kháng phép chính, xuống máu càng trâu. Đối thủ có tướng phép là mua, đừng ngại lên sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Xích Cả Đám kéo được rộng hơn, Nện Gậy dễ trúng hơn, kèm thêm kháng phép. Rất hợp giao tranh tổng. Thắng nhiều hơn món cùng giá 4,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Ăn đòn là cộng dồn sát thương súng. Mua khi cần đánh to hơn và đã đủ đồ kháng. Thắng nhiều hơn món cùng giá 3,6%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Billy hưởng lợi nhiều từ máu nên món này rất mạnh. Bật lên khi lao vào để vừa trâu vừa đấm khỏe hơn. Thắng nhiều hơn món cùng giá 2,2%.
- **Scourge** (Món mạnh thay thế): Có kháng phép, kháng hiệu ứng và aura đốt máu theo % máu tối đa. Kèm Greater Expansion càng rộng, rất mạnh khi gặp đội trâu. Thắng nhiều hơn món cùng giá 2,4%.
- **Healbane** (Chống hồi máu): Món cắt hồi sớm nhất của Billy và cộng dồn được với đồng đội. Đội chưa ai mua cắt hồi thì bạn mua.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Không ưu tiên, chỉ mua nếu đã có Weakening Headshot hoặc đội chưa ai có.
- **Witchmail** (Kháng phép): Gặp đội phép như Lady Geist, McGinnis thì hợp. Ăn chiêu là được giảm hồi chiêu, Húc Bay với Nện Gậy ra nhiều hơn. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Đối thủ nhiều khống chế như ult Mo, Wraith, Doorman thì lên từ Reactive Barrier. Tự chặn một chiêu khống chế cho bạn.
- **Spellbreaker** (Kháng phép): Chặn bớt một phát phép lớn, kèm kháng hiệu ứng bất lợi. Mua khi đối thủ có burst phép hay Paradox, Lady Geist.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay đội bắn liên tục thì lên. Kháng làm chậm cao và giảm tốc bắn kẻ đánh bạn.
- **Plated Armor** (Kháng đạn): Gặp đội toàn súng như Vyper, Haze, Wraith, Infernus thì mua. Chặn được cả hiệu ứng từ đạn.
- **Bullet Resilience** (Kháng đạn): Kháng đạn dễ dùng hơn Escalating Resilience vì Billy chủ yếu đấm tay. Gặp tướng toàn súng thì cân nhắc Metal Skin. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay đội khống chế nhiều thì mua. Lên Unstoppable hoặc Spellbreaker sau. Thắng nhiều hơn món cùng giá 2,8%.
- **Unstoppable** (Giải khống chế): Đối thủ có choáng, câm lặng, ult Doorman để phạt bạn khi lao vào thì đây là món phải có. Bật trước khi lao.
- **Reactive Barrier** (Giải khống chế): Rất mạnh khi gặp Haze, Mo & Krill, Paige, Bebop. Có khiên mỗi khi bị khống chế, sau lên Indomitable.

</details>

## Calico

Thắng chung **48.3%** (hạng 27/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **69.7%** số trận dùng build · thắng **48.7%** (+0.1 so với trung bình các lối) · 25 build, 411,508 trận

Món đặc trưng: **Lifestrike**, **Juggernaut**, **Melee Charge**, **Enduring Speed**

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0), Silence Wave (Δ −2.6), Healbane (Δ −3.4), Metal Skin (Δ −10.4), Plated Armor (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′) · Spirit Strike (~5′) · Stalker (~6′) · Sprint Boots (~9′) · Extra Spirit (~21′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Sprint Boots để trụ lane. Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~10′) · Enduring Speed (~15′) · Melee Charge (~17′, Δ +1.7) · Hunter's Aura (~18′) · Lifestrike (~22′) · Improved Spirit (~22′) · Compress Cooldown (~26′, phù phép 4, Δ +2.8) · Reactive Barrier (~26′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~9′) → Enduring Speed (~15′), Melee Lifesteal (~2′) → Lifestrike (~22′), Extra Spirit (~21′) → Improved Spirit (~22′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′, Δ +3.3) · Spirit Burn (~35′, Δ +3.9) · Indomitable (~36′, Δ +3.5) · Juggernaut (~37′, Δ +2.0) · Ethereal Shift (~39′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~26′) → Superior Cooldown (~29′), Enduring Speed (~15′) → Juggernaut (~37′), Reactive Barrier (~26′) → Indomitable (~36′). |
| Món mạnh thay thế | Witchmail (~39′, Δ +4.4) · Diviner's Kevlar (~41′, Δ +5.5) · Divine Barrier (~43′, Δ +5.3) · Cheat Death (~44′, Δ +5.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +3.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~39′, Δ +2.2) · Counterspell (~25′) · Spirit Resilience (~31′, ⚠ Δ −1.8) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′, Δ +2.5) · Dispel Magic (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Món mở đầu quen thuộc: đấm lính ở lane để hồi máu, nhớ canh hồi chiêu rồi Nhảy Chém vào tướng hồi đậm. Hết ô thì bán đầu tiên. Sau này lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Thêm sát thương cho mỗi cú đấm, đổi máu ở lane bằng Nhảy Chém kèm đấm rất ngon. Sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là có thêm sát thương, tốc chạy và lộ vị trí mục tiêu xuyên tường. Rất mạnh cho Calico, cuối game hết ô mới bán.
- **Sprint Boots** (Đi đường (0–10′)): Cần để xoay lane và đi gank. Sau chọn lên Enduring Speed hoặc Trophy Collector.
- **Extra Spirit** (Đi đường (0–10′)): Bom U Ám và Về Với Bóng Tối đều ăn theo AP nên thêm mảnh này là đau hơn. Lên Improved Spirit.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thêm burst diện rộng và làm chậm, dọn lính nhanh. Món cốt lõi, sau nâng lên Arctic Blast.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy khi đánh nhau và đỡ bị làm chậm, dễ trúng nhát thứ hai của Về Với Bóng Tối. Không đi Trophy Collector thì mua sau Spirit Snatch. Sau này lên Juggernaut. Món riêng của lối Melee, lối khác ít mua.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Cú Đánh Cận Chiến Mạnh kế tiếp đau hơn hẳn. Dụ đối thủ gạt hụt rồi mới đấm, chưa quen cận chiến thì đừng mua. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đánh solo thì aura nhân đôi, giảm kháng đạn và tốc bắn đối thủ. Đồng đội có rồi thì thôi.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Dùng Đánh Cận Chiến Mạnh mỗi lần hồi chiêu là hồi máu liên tục để trụ lane. Làm chậm cộng dồn với Cold Front, ít bị gạt thì càng ngon. Món riêng của lối Melee, lối khác ít mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP thẳng cho bom và ult. Nâng lên Boundless Spirit.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Về Với Bóng Tối: ult hồi nhanh hơn, nhiều lần thoát thân và combo hơn. Lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,8%.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Gặp nhiều khống chế cứng thì lên, có khiên khi bị choáng hay câm lặng. Chỉ mua nếu định lên Indomitable, không thì lấy Spirit Shielding.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ. Đang ăn thì mua sớm để đi tìm mạng nhiều hơn, đang yếu thì để sau. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Thêm burst và cắt hồi. Với Calico giờ hơi yếu, chỉ mua khi đội chưa ai có cắt hồi. Thắng nhiều hơn món cùng giá 3,9%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Lên từ Reactive Barrier khi đối thủ ít khống chế để chặn đúng một chiêu quan trọng. Giúp sống sót cuối game. Thắng nhiều hơn món cùng giá 3,5%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Gặp làm chậm hay carry súng thì mua. Nếu chỉ cần chống đạn, Plated Armor thường tốt hơn. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,0%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bật để miễn sát thương một lúc, né ult hay khống chế đoán trước được. Đi với Transcendent Cooldown thì dùng rất thường xuyên. Thắng nhiều hơn món cùng giá 4,6%.
- **Witchmail** (Món mạnh thay thế): Chỉ mua khi đối thủ có sát thương phép rải liên tục như trụ McGinnis, Infernus, ult Warden, và bạn đã có Spirit Resilience. Thắng nhiều hơn món cùng giá 4,4%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần dùng Về Với Bóng Tối là có khiên to và thêm AP. Không quá mạnh nhưng dùng được. Thắng nhiều hơn món cùng giá 5,5%.
- **Divine Barrier** (Món mạnh thay thế): Thay Dispel Magic cuối game, có thể bật cho đồng đội. Hợp khi đội không có support. Thắng nhiều hơn món cùng giá 5,3%.
- **Cheat Death** (Món mạnh thay thế): Chỉ khi bạn gánh cả đội và quá giàu cuối game. Bình thường có món tốt hơn. Thắng nhiều hơn món cùng giá 5,8%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng hai loại và cắt hồi, cả đội đánh đau hơn. Mua khi đội cần trừ kháng. Thắng nhiều hơn món cùng giá 3,9%.
- **Spellbreaker** (Kháng phép): Gặp burst phép như Lash, Grey Talon thì rất mạnh. Chặn được cả Tankbuster hay Mystic Shot. Thắng nhiều hơn món cùng giá 2,2%.
- **Counterspell** (Kháng phép): Gặp ult mạnh khó né như của Lash hay Rem thì gạt chặn được. Thay cho món xóa hiệu ứng khi đối thủ ít debuff.
- **Spirit Resilience** (Kháng phép): Gặp đội phép thì mua. Calico đã có kháng phép từ đồ khác nên không bắt buộc. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay burst phép thì lên, sau nâng lên Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 2,5%.
- **Dispel Magic** (Giải khống chế): Xóa Slowing Hex và câm lặng, gặp những món đó là phải có. Đang ăn và không bị khống chế thì đổi món khác.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **25.4%** số trận dùng build · thắng **48.2%** (−0.4 so với trung bình các lối) · 10 build, 149,916 trận

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′) · Spirit Strike (~5′) · Stalker (~6′) · Sprint Boots (~8′) · Extra Spirit (~22′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Sprint Boots để trụ lane. Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Cold Front (~10′) · Enduring Speed (~13′) · Hunter's Aura (~18′) · Torment Pulse (~21′) · Dispel Magic (~22′) · Reactive Barrier (~25′) · Compress Cooldown (~27′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′), Sprint Boots (~8′) → Enduring Speed (~13′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′, Δ +3.3) · Scourge (~33′, Δ +3.1) · Spirit Burn (~35′, Δ +3.9) · Indomitable (~38′, Δ +3.5) · Ethereal Shift (~39′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~27′) → Superior Cooldown (~29′), Reactive Barrier (~25′) → Indomitable (~38′). |
| Món mạnh thay thế | Spellbreaker (~38′, Δ +2.2) · Witchmail (~40′, Δ +4.4) · Crippling Headshot (~40′, Δ +3.9) · Colossus (~41′, Δ +3.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Counterspell (~27′) · Spirit Resilience (~30′, ⚠ Δ −1.8) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′, Δ +2.5) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Món mở đầu quen thuộc: đấm lính ở lane để hồi máu, nhớ canh hồi chiêu rồi Nhảy Chém vào tướng hồi đậm. Hết ô thì bán đầu tiên.
- **Spirit Strike** (Đi đường (0–10′)): Thêm sát thương cho mỗi cú đấm, đổi máu ở lane bằng Nhảy Chém kèm đấm rất ngon. Sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là có thêm sát thương, tốc chạy và lộ vị trí mục tiêu xuyên tường. Rất mạnh cho Calico, cuối game hết ô mới bán.
- **Sprint Boots** (Đi đường (0–10′)): Cần để xoay lane và đi gank. Sau chọn lên Enduring Speed hoặc Trophy Collector.
- **Extra Spirit** (Đi đường (0–10′)): Bom U Ám và Về Với Bóng Tối đều ăn theo AP nên thêm mảnh này là đau hơn. Lên Improved Spirit.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Có hạ gục hay hỗ trợ là cộng dồn linh hồn, tầm chiêu, tốc chạy. Không thích thì sau Spirit Snatch đi Enduring Speed.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thêm burst diện rộng và làm chậm, dọn lính nhanh. Món cốt lõi, sau nâng lên Arctic Blast.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy khi đánh nhau và đỡ bị làm chậm, dễ trúng nhát thứ hai của Về Với Bóng Tối. Không đi Trophy Collector thì mua sau Spirit Snatch.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đánh solo thì aura nhân đôi, giảm kháng đạn và tốc bắn đối thủ. Đồng đội có rồi thì thôi.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Tự gây sát thương lên hai kẻ gần nhất, vừa trâu vừa farm. Mạnh khi gặp tướng đánh gần, yếu khi gặp tướng chạy nhanh như Mina.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Xóa Slowing Hex và câm lặng, gặp những món đó là phải có. Đang ăn và không bị khống chế thì đổi món khác.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Gặp nhiều khống chế cứng thì lên, có khiên khi bị choáng hay câm lặng. Chỉ mua nếu định lên Indomitable, không thì lấy Spirit Shielding.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Về Với Bóng Tối: ult hồi nhanh hơn, nhiều lần thoát thân và combo hơn. Lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,8%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ. Đang ăn thì mua sớm để đi tìm mạng nhiều hơn, đang yếu thì để sau. Thắng nhiều hơn món cùng giá 3,3%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Aura gây sát thương theo % máu tối đa, kèm kháng phép và kháng hiệu ứng. Đối thủ ít máu thì cân nhắc Focus Lens thay. Thắng nhiều hơn món cùng giá 3,1%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Thêm burst và cắt hồi. Với Calico giờ hơi yếu, chỉ mua khi đội chưa ai có cắt hồi. Thắng nhiều hơn món cùng giá 3,9%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Lên từ Reactive Barrier khi đối thủ ít khống chế để chặn đúng một chiêu quan trọng. Giúp sống sót cuối game. Thắng nhiều hơn món cùng giá 3,5%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bật để miễn sát thương một lúc, né ult hay khống chế đoán trước được. Đi với Transcendent Cooldown thì dùng rất thường xuyên. Thắng nhiều hơn món cùng giá 4,6%.
- **Spellbreaker** (Món mạnh thay thế): Gặp burst phép như Lash, Grey Talon thì rất mạnh. Chặn được cả Tankbuster hay Mystic Shot. Thắng nhiều hơn món cùng giá 2,2%.
- **Witchmail** (Món mạnh thay thế): Chỉ mua khi đối thủ có sát thương phép rải liên tục như trụ McGinnis, Infernus, ult Warden, và bạn đã có Spirit Resilience. Thắng nhiều hơn món cùng giá 4,4%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là trừ kháng hai loại và cắt hồi, cả đội đánh đau hơn. Mua khi đội cần trừ kháng. Thắng nhiều hơn món cùng giá 3,9%.
- **Colossus** (Món mạnh thay thế): Thêm máu, kháng và sát thương cận chiến khi bật. Chọn giữa món này và Ethereal Shift cho ô chủ động cuối. Thắng nhiều hơn món cùng giá 3,8%.
- **Counterspell** (Kháng phép): Gặp ult mạnh khó né như của Lash hay Rem thì gạt chặn được. Thay cho món xóa hiệu ứng khi đối thủ ít debuff.
- **Spirit Resilience** (Kháng phép): Gặp đội phép thì mua. Calico đã có kháng phép từ đồ khác nên không bắt buộc. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Gặp làm chậm hay carry súng thì mua. Nếu chỉ cần chống đạn, Plated Armor thường tốt hơn. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay burst phép thì lên, sau nâng lên Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 2,5%.

</details>

## Deadman Danny

Thắng chung **53.0%** (hạng 10/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **59.5%** số trận dùng build · thắng **54.5%** (+0.2 so với trung bình các lối) · 24 build, 489,846 trận

Món đặc trưng: **Compress Cooldown**

Kỹ năng: `1 1 2 3 1 2 4 2 4 2 1 4 4 3 3` · nâng tối đa 2. Ba Lô Phản Lực → 1. Mưa Tên Lửa → 4. Chốt Kèo → 3. Xả Nhiên Liệu

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Metal Skin (Δ −10.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Grit (~5′) · Extra Spirit (~7′) · Opening Rounds (~8′) · Mystic Burst (~9′) · Mystic Expansion (~12′, phù phép 2) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′) · Reactive Barrier (~14′) · Tankbuster (~16′) · Compress Cooldown (~17′, phù phép 2) · Healbane (~18′) · Greater Expansion (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~7′) → Improved Spirit (~11′), Mystic Expansion (~12′) → Greater Expansion (~21′), Mystic Burst (~9′) → Tankbuster (~16′), Grit (~5′) → Reactive Barrier (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~22′) · Dispel Magic (~26′, Δ +1.5) · Spirit Burn (~31′, Δ +2.2) · Mystic Reverb (~34′, phù phép 2, Δ +4.1) · Diviner's Kevlar (~37′, Δ +5.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~17′) → Superior Cooldown (~22′). |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +2.5) · Silencer (~40′, Δ +2.9) · Ethereal Shift (~41′, Δ +2.7) · Cheat Death (~44′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~21′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~40′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Danny bay chậm, món này giúp phát bắn tích lực trúng mục tiêu bị đánh dấu dễ hơn. Lên Opening Rounds hay Express Shot, về sau bán.
- **Grit** (Đi đường (0–10′)): Bật khiên trước khi lao xuống bằng Ba Lô Phản Lực để khỏi tự ăn sát thương. Cũng là cứu cánh khi lao hụt kẹt giữa đám địch. Sau này lên Reactive Barrier.
- **Extra Spirit** (Đi đường (0–10′)): Mưa Tên Lửa, cú lao xuống và cú phụt ngược của Xả Nhiên Liệu đều ăn AP. Chỉ có súng là không đủ, cần thêm mảnh này. Sau này lên Improved Spirit.
- **Opening Rounds** (Đi đường (0–10′)): Thêm sát thương súng lên mục tiêu còn trên nửa máu, phát bắn tích lực vào dấu đầu trận đánh đau hơn.
- **Mystic Burst** (Đi đường (0–10′)): Tích lực giữa các lần đổi máu, rồi Mưa Tên Lửa hoặc cú phụt của Xả Nhiên Liệu nổ đau hơn hẳn. Lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Tên Lửa để loạt tên lửa phủ rộng hơn, dễ đánh dấu nhiều người. Sau lên Greater Expansion.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Các chiêu của Danny ăn AP rất tốt, mảnh này cho thêm sát thương thẳng. Lên Boundless Spirit.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Danny bay nhiều nên hay bị choáng giữa trời. Có khiên khi bị khống chế, gặp lane choáng thì lên.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Burst lớn xuyên kháng phép, ăn theo cú lao xuống hoặc cú phụt ngược. Đủ mốc 4.8k phép.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Mưa Tên Lửa để ra tên lửa thường xuyên hơn, đánh dấu liên tục cho phát bắn tích lực. Lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi sớm, tên lửa và cú lao trúng là đối thủ hồi ít đi. Cộng dồn với đồng đội nên mua lúc nào cũng không phí.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Lúc này cần diện rộng hơn đánh đơn: tên lửa dài hơn, cú lao xuống to hơn, lửa phun xa hơn. Giao tranh tổng rất loạn cho đối thủ.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Tên lửa, ba lô và Xả Nhiên Liệu hồi nhanh hơn, mốc tăng sức mạnh lớn của build.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Xóa hất ngã và Slowing Hex. Đang bay mà dính làm chậm thì giải ngay để bay tiếp. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Danny dồn rất nhiều phép nên ai trúng cũng bị đốt và cắt hồi. Lên sớm được, có thể thay Healbane. Thắng nhiều hơn món cùng giá 2,2%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Ba Lô Phản Lực: cú lao xuống nổ thêm lần nữa, làm chậm và hồi máu cho bạn. Burst cộng hồi máu cực ngon. Thắng nhiều hơn món cùng giá 4,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tóm người bằng Chốt Kèo xong tiếp đất có khiên và thêm AP. Hay rơi vào thế kẹt sau ult nên rất cần. Thắng nhiều hơn món cùng giá 5,1%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi phát phép trúng thêm cộng dồn tăng sát thương phép. Đi với Toxic Bullets và Spirit Burn rất mạnh. Thắng nhiều hơn món cùng giá 2,5%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, cộng dồn nhanh nhờ Xả Nhiên Liệu. Cuối game rất có ích khi gặp tướng dồn chiêu. Thắng nhiều hơn món cùng giá 2,9%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc, đứng chờ ba lô hồi để chạy. Cần biết canh thời điểm. Thắng nhiều hơn món cùng giá 2,7%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cuối game. Danny hay lao sâu nên có lúc cứu được, nhưng không ưu tiên. Thắng nhiều hơn món cùng giá 3,9%.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích hoạt chảy máu ngay lập tức. Món cắt hồi thứ hai, có thể lấy thay Sharpshooter.
- **Spirit Resilience** (Kháng phép): Gặp từ hai tướng phép trở lên mà Enchanter's Emblem không đủ thì mua.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa không trung là hỏng cú lao. Món này chặn được, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Chặn một phát burst phép lớn và cả hiệu ứng bất lợi. Mua khi gặp Seven, Infernus.
- **Debuff Reducer** (Giải khống chế): Làm chậm khi đang bay, flask của Warden hay tia của Bebop hết nhanh hơn. Lên Spellbreaker.
- **Unstoppable** (Giải khống chế): Bật khi đang bay lên nếu đối thủ toàn khống chế đứng chờ bạn tiếp đất.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **26.6%** số trận dùng build · thắng **54.9%** (+0.6 so với trung bình các lối) · 7 build, 219,254 trận

Kỹ năng: `1 1 2 3 1 2 4 2 4 2 1 4 4 3 3` · nâng tối đa 2. Ba Lô Phản Lực → 1. Mưa Tên Lửa → 4. Chốt Kèo → 3. Xả Nhiên Liệu

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Bullet Resilience (Δ −4.2), Metal Skin (Δ −10.4), Plated Armor (Δ −4.5), Divine Barrier (Δ −2.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extra Spirit (~9′) · Grit (~9′) · Mystic Burst (~11′) · Mystic Expansion (~14′, phù phép 3) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~12′, Δ +1.8) · Express Shot (~13′) · Reactive Barrier (~14′) · Improved Spirit (~14′) · Healbane (~17′) · Tankbuster (~21′) · Compress Cooldown (~24′, phù phép 1) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~9′) → Improved Spirit (~14′), Mystic Burst (~11′) → Tankbuster (~21′), Grit (~9′) → Reactive Barrier (~14′), High-Velocity Rounds (~2′) → Express Shot (~13′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Dispel Magic (~25′, Δ +1.5) · Superior Cooldown (~27′) · Spirit Burn (~35′, Δ +2.2) · Diviner's Kevlar (~40′, Δ +5.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~14′) → Greater Expansion (~24′), Compress Cooldown (~24′) → Superior Cooldown (~27′). |
| Món mạnh thay thế | Escalating Exposure (~37′, Δ +2.5) · Mystic Reverb (~38′, phù phép 2, Δ +4.1) · Ethereal Shift (~38′, Δ +2.7) · Cheat Death (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~24′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~40′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Danny bay chậm, món này giúp phát bắn tích lực trúng mục tiêu bị đánh dấu dễ hơn. Lên Opening Rounds hay Express Shot, về sau bán.
- **Opening Rounds** (Đi đường (0–10′)): Thêm sát thương súng lên mục tiêu còn trên nửa máu, phát bắn tích lực vào dấu đầu trận đánh đau hơn.
- **Extra Spirit** (Đi đường (0–10′)): Mưa Tên Lửa, cú lao xuống và cú phụt ngược của Xả Nhiên Liệu đều ăn AP. Chỉ có súng là không đủ, cần thêm mảnh này. Sau này lên Improved Spirit.
- **Grit** (Đi đường (0–10′)): Bật khiên trước khi lao xuống bằng Ba Lô Phản Lực để khỏi tự ăn sát thương. Cũng là cứu cánh khi lao hụt kẹt giữa đám địch. Sau này lên Reactive Barrier.
- **Mystic Burst** (Đi đường (0–10′)): Tích lực giữa các lần đổi máu, rồi Mưa Tên Lửa hoặc cú phụt của Xả Nhiên Liệu nổ đau hơn hẳn. Lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Tên Lửa để loạt tên lửa phủ rộng hơn, dễ đánh dấu nhiều người. Sau lên Greater Expansion.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Đầu game chỉ số nào cũng quý, kháng phép còn bớt sát thương tự gây. Gặp lane phép thì lên khi còn trên 65% máu. Thắng nhiều hơn món cùng giá 1,8%.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Trừ kháng đạn bằng Xả Nhiên Liệu rồi bắn Express Shot, hai phát liền kích hai dấu cùng lúc. Rất đau với build Gun-AP.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Danny bay nhiều nên hay bị choáng giữa trời. Có khiên khi bị khống chế, gặp lane choáng thì lên.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Các chiêu của Danny ăn AP rất tốt, mảnh này cho thêm sát thương thẳng. Lên Boundless Spirit.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi sớm, tên lửa và cú lao trúng là đối thủ hồi ít đi. Cộng dồn với đồng đội nên mua lúc nào cũng không phí.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Burst lớn xuyên kháng phép, ăn theo cú lao xuống hoặc cú phụt ngược. Đủ mốc 4.8k phép.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Mưa Tên Lửa để ra tên lửa thường xuyên hơn, đánh dấu liên tục cho phát bắn tích lực. Lên Superior Cooldown.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Lúc này cần diện rộng hơn đánh đơn: tên lửa dài hơn, cú lao xuống to hơn, lửa phun xa hơn. Giao tranh tổng rất loạn cho đối thủ.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Xóa hất ngã và Slowing Hex. Đang bay mà dính làm chậm thì giải ngay để bay tiếp. Thắng nhiều hơn món cùng giá 1,5%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Tên lửa, ba lô và Xả Nhiên Liệu hồi nhanh hơn, mốc tăng sức mạnh lớn của build.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Danny dồn rất nhiều phép nên ai trúng cũng bị đốt và cắt hồi. Lên sớm được, có thể thay Healbane. Thắng nhiều hơn món cùng giá 2,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tóm người bằng Chốt Kèo xong tiếp đất có khiên và thêm AP. Hay rơi vào thế kẹt sau ult nên rất cần. Thắng nhiều hơn món cùng giá 5,1%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi phát phép trúng thêm cộng dồn tăng sát thương phép. Đi với Toxic Bullets và Spirit Burn rất mạnh. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Ba Lô Phản Lực: cú lao xuống nổ thêm lần nữa, làm chậm và hồi máu cho bạn. Burst cộng hồi máu cực ngon. Thắng nhiều hơn món cùng giá 4,1%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc, đứng chờ ba lô hồi để chạy. Cần biết canh thời điểm. Thắng nhiều hơn món cùng giá 2,7%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cuối game. Danny hay lao sâu nên có lúc cứu được, nhưng không ưu tiên. Thắng nhiều hơn món cùng giá 3,9%.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích hoạt chảy máu ngay lập tức. Món cắt hồi thứ hai, có thể lấy thay Sharpshooter.
- **Spirit Resilience** (Kháng phép): Gặp từ hai tướng phép trở lên mà Enchanter's Emblem không đủ thì mua.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa không trung là hỏng cú lao. Món này chặn được, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Chặn một phát burst phép lớn và cả hiệu ứng bất lợi. Mua khi gặp Seven, Infernus.
- **Debuff Reducer** (Giải khống chế): Làm chậm khi đang bay, flask của Warden hay tia của Bebop hết nhanh hơn. Lên Spellbreaker.
- **Unstoppable** (Giải khống chế): Bật khi đang bay lên nếu đối thủ toàn khống chế đứng chờ bạn tiếp đất.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **8.4%** số trận dùng build · thắng **52.7%** (−1.6 so với trung bình các lối) · 7 build, 69,288 trận

Món đặc trưng: **Lucky Shot**, **Silencer**, **Spiritual Overflow**, **Mystic Reverb**

Kỹ năng: `2 2 3 1 2 3 4 1 2 3 3 1 1 4 4` · nâng tối đa 2. Ba Lô Phản Lực → 3. Xả Nhiên Liệu → 1. Mưa Tên Lửa → 4. Chốt Kèo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Vampiric Burst (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Extra Spirit (~5′) · Grit (~8′) · Mystic Expansion (~10′, phù phép 1) · Mystic Burst (~11′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Extra Spirit, Mystic Expansion, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Opening Rounds (~8′) · Reactive Barrier (~11′) · Improved Spirit (~13′) · Compress Cooldown (~15′) · Express Shot (~16′) · Tankbuster (~21′) · Spirit Lifesteal (~23′, Δ +1.7) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~5′) → Improved Spirit (~13′), Mystic Burst (~11′) → Tankbuster (~21′), Grit (~8′) → Reactive Barrier (~11′), High-Velocity Rounds (~3′) → Opening Rounds (~8′), High-Velocity Rounds (~3′) → Express Shot (~16′). |
| Sức mạnh cuối trận (20′+) | Spiritual Overflow (~34′, Δ +1.5) · Spirit Burn (~35′, Δ +2.2) · Mystic Reverb (~36′, phù phép 2, Δ +4.1) · Lucky Shot (~37′, Δ +2.6) · Silencer (~38′, Δ +2.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~23′) → Spiritual Overflow (~34′). |
| Món mạnh thay thế | Ethereal Shift (~38′, Δ +2.7) · Diviner's Kevlar (~38′, Δ +5.1) · Spellslinger (~39′, Δ +4.5) · Cheat Death (~42′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~25′) · Healbane (~19′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~26′, Δ +1.5) · Debuff Reducer (~28′) · Unstoppable (~40′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Danny bay chậm, món này giúp phát bắn tích lực trúng mục tiêu bị đánh dấu dễ hơn. Lên Opening Rounds hay Express Shot, về sau bán.
- **Extra Spirit** (Đi đường (0–10′)): Mưa Tên Lửa, cú lao xuống và cú phụt ngược của Xả Nhiên Liệu đều ăn AP. Chỉ có súng là không đủ, cần thêm mảnh này. Sau này lên Improved Spirit.
- **Grit** (Đi đường (0–10′)): Bật khiên trước khi lao xuống bằng Ba Lô Phản Lực để khỏi tự ăn sát thương. Cũng là cứu cánh khi lao hụt kẹt giữa đám địch. Sau này lên Reactive Barrier.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Tên Lửa để loạt tên lửa phủ rộng hơn, dễ đánh dấu nhiều người. Sau lên Greater Expansion.
- **Mystic Burst** (Đi đường (0–10′)): Tích lực giữa các lần đổi máu, rồi Mưa Tên Lửa hoặc cú phụt của Xả Nhiên Liệu nổ đau hơn hẳn. Lên Tankbuster.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Thêm sát thương súng lên mục tiêu còn trên nửa máu, phát bắn tích lực vào dấu đầu trận đánh đau hơn.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Danny bay nhiều nên hay bị choáng giữa trời. Có khiên khi bị khống chế, gặp lane choáng thì lên.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Các chiêu của Danny ăn AP rất tốt, mảnh này cho thêm sát thương thẳng. Lên Boundless Spirit.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Mưa Tên Lửa để ra tên lửa thường xuyên hơn, đánh dấu liên tục cho phát bắn tích lực. Lên Superior Cooldown.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Trừ kháng đạn bằng Xả Nhiên Liệu rồi bắn Express Shot, hai phát liền kích hai dấu cùng lúc. Rất đau với build Gun-AP.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Burst lớn xuyên kháng phép, ăn theo cú lao xuống hoặc cú phụt ngược. Đủ mốc 4.8k phép.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Cú lao và ult tự làm bạn mất máu, hút máu phép từ tên lửa và vụ nổ bù lại. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 1,7%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Xả Nhiên Liệu kích nhanh, phát bắn tích lực vào dấu cũng tích nhanh. Bắn xen giữa các loạt tên lửa để chiêu sau đau và hồi máu hơn. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Danny dồn rất nhiều phép nên ai trúng cũng bị đốt và cắt hồi. Lên sớm được, có thể thay Healbane. Thắng nhiều hơn món cùng giá 2,2%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Ba Lô Phản Lực: cú lao xuống nổ thêm lần nữa, làm chậm và hồi máu cho bạn. Burst cộng hồi máu cực ngon. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,1%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Đạn có tỉ lệ gây thêm sát thương, rất đau cuối game cho lối Gun-AP. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, cộng dồn nhanh nhờ Xả Nhiên Liệu. Cuối game rất có ích khi gặp tướng dồn chiêu. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc, đứng chờ ba lô hồi để chạy. Cần biết canh thời điểm. Thắng nhiều hơn món cùng giá 2,7%.
- **Diviner's Kevlar** (Món mạnh thay thế): Tóm người bằng Chốt Kèo xong tiếp đất có khiên và thêm AP. Hay rơi vào thế kẹt sau ult nên rất cần. Thắng nhiều hơn món cùng giá 5,1%.
- **Spellslinger** (Món mạnh thay thế): Dùng chiêu là bắn và nạp nhanh hơn. Danny xả chiêu liên tục nên giữ cộng dồn dễ. Thắng nhiều hơn món cùng giá 4,5%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cuối game. Danny hay lao sâu nên có lúc cứu được, nhưng không ưu tiên. Thắng nhiều hơn món cùng giá 3,9%.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích hoạt chảy máu ngay lập tức. Món cắt hồi thứ hai, có thể lấy thay Sharpshooter.
- **Healbane** (Chống hồi máu): Cắt hồi sớm, tên lửa và cú lao trúng là đối thủ hồi ít đi. Cộng dồn với đồng đội nên mua lúc nào cũng không phí.
- **Spirit Resilience** (Kháng phép): Gặp từ hai tướng phép trở lên mà Enchanter's Emblem không đủ thì mua.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa không trung là hỏng cú lao. Món này chặn được, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Chặn một phát burst phép lớn và cả hiệu ứng bất lợi. Mua khi gặp Seven, Infernus.
- **Dispel Magic** (Giải khống chế): Xóa hất ngã và Slowing Hex. Đang bay mà dính làm chậm thì giải ngay để bay tiếp. Thắng nhiều hơn món cùng giá 1,5%.
- **Debuff Reducer** (Giải khống chế): Làm chậm khi đang bay, flask của Warden hay tia của Bebop hết nhanh hơn. Lên Spellbreaker.
- **Unstoppable** (Giải khống chế): Bật khi đang bay lên nếu đối thủ toàn khống chế đứng chờ bạn tiếp đất.

</details>

## The Doorman

Thắng chung **46.0%** (hạng 36/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Burst thì ít đồ trâu, dồn hết vào sát thương, nhớ đứng chỗ an toàn.*  
Chiếm **36.1%** số trận dùng build · thắng **46.3%** (+0.4 so với trung bình các lối) · 17 build, 220,974 trận

Món đặc trưng: **Enchanter's Emblem**, **Compress Cooldown**

Kỹ năng: `1 1 3 2 1 4 4 1 3 2 3 3 4 4 2` · nâng tối đa 1. Chuông Gọi → 3. Xe Đẩy Hành Lý → 4. Bắt Cóc Khách → 2. Cửa Đa Không Gian

Đã loại (nhiều build có nhưng thắng kém): Vortex Web (Δ −4.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~5′) · Mystic Burst (~5′) · Mystic Expansion (~7′, phù phép 2) · Grit (~7′) · Extra Spirit (~9′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. Extra Charge, Mystic Burst, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~14′) · Compress Cooldown (~18′) · Enchanter's Emblem (~18′) · Tankbuster (~18′) · Rapid Recharge (~19′) · Greater Expansion (~20′) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~5′) → Tankbuster (~18′), Mystic Expansion (~7′) → Greater Expansion (~20′), Extra Charge (~5′) → Rapid Recharge (~19′), Extra Spirit (~9′) → Improved Spirit (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′) · Cheat Death (~31′) · Spirit Burn (~31′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +4.1) · Witchmail (~43′, Δ +3.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~18′) → Superior Cooldown (~23′). |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.7) · Diviner's Kevlar (~41′, Δ +4.1) · Scourge (~41′, Δ +5.9) · Ethereal Shift (~45′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~40′) · Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~30′) · Divine Barrier (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~19′ (nâng cấp không tốn thêm ô). 85% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Cửa Đa Không Gian). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~20′ (nâng cấp không tốn thêm ô). 89% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~14′ (nâng cấp không tốn thêm ô). 68% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 69% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Burst — các lối khác hầu như không mua. Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~23′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP Burst — các lối khác hầu như không mua. 67% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 88% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 77% người chơi lối này mua.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Expansion mua trước đó. 85% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 65% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. 73% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Chuông Gọi). Thắng +4.1% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +5.9% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **57.1%** số trận dùng build · thắng **45.8%** (−0.1 so với trung bình các lối) · 17 build, 349,238 trận

Món đặc trưng: **Slowing Hex**, **Opening Rounds**, **Rapid Recharge**

Kỹ năng: `1 1 2 3 1 2 4 2 2 3 3 3 1 4 4` · nâng tối đa 2. Cửa Đa Không Gian → 3. Xe Đẩy Hành Lý → 1. Chuông Gọi → 4. Bắt Cóc Khách

Đã loại (nhiều build có nhưng thắng kém): Vortex Web (Δ −4.2), Dispel Magic (Δ −2.1), Plated Armor (Δ −3.4), Decay (Δ −2.9), Silence Wave (Δ −3.2), Disarming Hex (Δ −6.2), Bullet Resilience (Δ −4.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Extra Charge (~4′) · Mystic Burst (~5′) · Mystic Expansion (~8′, phù phép 2) · Sprint Boots (~8′) · Extra Spirit (~12′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. High-Velocity Rounds, Extra Charge, Mystic Burst, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Opening Rounds (~7′) · Trophy Collector (~11′) · Slowing Hex (~16′) · Improved Spirit (~17′) · Rapid Recharge (~18′) · Tankbuster (~21′) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~5′) → Tankbuster (~21′), Extra Charge (~4′) → Rapid Recharge (~18′), Extra Spirit (~12′) → Improved Spirit (~17′), High-Velocity Rounds (~3′) → Opening Rounds (~7′), Sprint Boots (~8′) → Trophy Collector (~11′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~34′, Δ +2.5) · Mystic Reverb (~35′, phù phép 1, Δ +4.1) · Magic Carpet (~37′, Δ +6.4) · Witchmail (~41′, Δ +3.9) · Scourge (~43′, Δ +5.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Heroic Aura (~27′, Δ +2.7) · Majestic Leap (~28′, Δ +3.5) · Hunter's Aura (~32′, Δ +3.0) · Ethereal Shift (~43′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~39′) · Battle Vest (~16′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~31′) · Divine Barrier (~31′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Opening Rounds: giữ lại, nâng lên Opening Rounds khoảng ~7′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~18′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~21′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Cửa Đa Không Gian). 96% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Trophy Collector: giữ lại, nâng lên Trophy Collector khoảng ~11′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~17′ (nâng cấp không tốn thêm ô). 67% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~25′).
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Nâng từ High-Velocity Rounds mua trước đó. 63% người chơi lối này mua.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. 66% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 80% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Nâng từ Extra Charge mua trước đó. 89% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 86% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Chuông Gọi). Thắng +4.1% so với món cùng giá mua cùng lúc. 63% người chơi lối này mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +6.4% so với món cùng giá mua cùng lúc.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +5.9% so với món cùng giá mua cùng lúc.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Majestic Leap** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Hunter's Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.0% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Dynamo

Thắng chung **51.4%** (hạng 16/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **58.2%** số trận dùng build · thắng **52.4%** (+0.5 so với trung bình các lối) · 21 build, 481,705 trận

Món đặc trưng: **Rapid Recharge**, **Crippling Headshot**, **Tankbuster**, **Scourge**

Kỹ năng: `1 1 3 2 1 4 1 2 2 2 3 3 3 4 4` · nâng tối đa 1. Xung Động Năng → 2. Hoá Lượng Tử → 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.1), Transcendent Cooldown (Δ −2.2), Rusted Barrel (Δ −5.0), Slowing Hex (Δ −2.1), Suppressor (Δ −3.1), Silence Wave (Δ −5.9), Counterspell (Δ −3.3), Knockdown (Δ −4.2), Cursed Relic (Δ −5.4), Disarming Hex (Δ −8.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′) · Extra Charge (~4′) · Mystic Burst (~8′) · Sprint Boots (~10′) · Mystic Expansion (~11′, phù phép 1) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Headshot Booster, Extra Charge, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Recharging Rush (~14′) · Enchanter's Emblem (~15′) · Rapid Recharge (~16′) · Compress Cooldown (~19′, phù phép 4) · Tankbuster (~20′) · Duration Extender (~22′, phù phép 4) · Weakening Headshot (~28′, Δ +2.4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~16′), Mystic Burst (~8′) → Tankbuster (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′) · Superior Duration (~28′, Δ +1.5) · Diviner's Kevlar (~38′, Δ +3.8) · Scourge (~40′, Δ +3.3) · Crippling Headshot (~40′, Δ +2.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~22′) → Superior Duration (~28′), Mystic Expansion (~11′) → Greater Expansion (~25′), Weakening Headshot (~28′) → Crippling Headshot (~40′). |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +6.2) · Spiritual Overflow (~38′, Δ +3.5) · Witchmail (~38′, Δ +4.2) · Cheat Death (~40′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +2.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~35′, Δ +2.2) · Spirit Resilience (~26′) · Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Plated Armor (~37′) · Battle Vest (~20′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~33′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 71% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~16′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Xung Động Năng). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~25′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 71% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Charge mua trước đó. 89% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay).
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Mystic Burst mua trước đó. 61% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~28′ (nâng cấp không tốn thêm ô).
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~40′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 77% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 75% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Weakening Headshot mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Magic Carpet** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +6.2% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Plated Armor** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **31.0%** số trận dùng build · thắng **50.9%** (−1.0 so với trung bình các lối) · 13 build, 256,966 trận

Món đặc trưng: **Diviner's Kevlar**, **Cheat Death**

Kỹ năng: `1 1 3 2 1 4 1 3 2 2 3 3 2 4 4` · nâng tối đa 1. Xung Động Năng → 3. Hào Quang Hồi Phục → 2. Hoá Lượng Tử → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.2), Dispel Magic (Δ −3.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~5′) · Sprint Boots (~6′) · Extra Stamina (~7′) · Extra Charge (~7′) · Mystic Expansion (~12′, phù phép 4) | Mua lần lượt từ trái sang phải. Sprint Boots, Extra Stamina để trụ lane. Headshot Booster, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Arcane Surge (~11′) · Compress Cooldown (~15′, phù phép 4) · Enchanter's Emblem (~17′) · Duration Extender (~18′, phù phép 4) · Warp Stone (~20′) · Superior Cooldown (~21′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~15′) → Superior Cooldown (~21′), Extra Stamina (~7′) → Arcane Surge (~11′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Superior Duration (~24′, Δ +1.5) · Diviner's Kevlar (~36′, Δ +3.8) · Witchmail (~37′, Δ +4.2) · Cheat Death (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~18′) → Superior Duration (~24′), Mystic Expansion (~12′) → Greater Expansion (~24′). |
| Món mạnh thay thế | Heroic Aura (~26′, Δ +2.7) · Indomitable (~35′, Δ +2.2) · Siphon Bullets (~36′, Δ +2.4) · Scourge (~40′, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′) · Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Plated Armor (~37′) · Battle Vest (~15′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~26′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 73% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~11′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 69% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). 91% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 76% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~21′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 62% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~24′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 76% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. 82% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 83% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 77% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +3.8% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Plated Armor** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **9.4%** số trận dùng build · thắng **51.7%** (−0.1 so với trung bình các lối) · 4 build, 77,578 trận

Món đặc trưng: **Opening Rounds**, **Ballistic Enchantment**, **Healing Booster**

Kỹ năng: `1 1 3 3 2 4 4 3 4 3 2 2 1 4 1` · nâng tối đa 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay → 1. Xung Động Năng → 2. Hoá Lượng Tử

Đã loại (nhiều build có nhưng thắng kém): Close Quarters (Δ −2.7), Point Blank (Δ −3.7), Transcendent Cooldown (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Stamina (~3′) · Arcane Surge (~5′) · Sprint Boots (~6′) · Trophy Collector (~7′) · Mystic Expansion (~11′, phù phép 4) | Mua lần lượt từ trái sang phải. Extra Stamina, Sprint Boots, Trophy Collector để trụ lane. Arcane Surge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~11′, phù phép 4) · High-Velocity Rounds (~11′) · Duration Extender (~13′, phù phép 4) · Healing Booster (~16′) · Opening Rounds (~17′) · Recharging Rush (~18′) · Warp Stone (~19′) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~11′) → Opening Rounds (~17′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~22′, Δ +1.5) · Greater Expansion (~22′) · Superior Cooldown (~23′) · Ballistic Enchantment (~28′, phù phép 4) · Witchmail (~35′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~13′) → Superior Duration (~22′), Mystic Expansion (~11′) → Greater Expansion (~22′), Compress Cooldown (~11′) → Superior Cooldown (~23′), Mystic Expansion (~11′) → Ballistic Enchantment (~28′). |
| Món mạnh thay thế | Diviner's Kevlar (~36′, Δ +3.8) · Spirit Burn (~36′, Δ +2.5) · Indomitable (~37′, Δ +2.2) · Cheat Death (~40′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~31′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~37′) · Battle Vest (~16′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.3) · Reactive Barrier (~30′, Δ +1.9) · Unstoppable (~33′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 88% người chơi lối này mua.
- **Arcane Surge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 90% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 84% người chơi lối này mua.
- **Trophy Collector** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 88% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Ballistic Enchantment: giữ lại, nâng lên Ballistic Enchantment khoảng ~28′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~23′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Opening Rounds: giữ lại, nâng lên Opening Rounds khoảng ~17′ (nâng cấp không tốn thêm ô).
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~22′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. 74% người chơi lối này mua.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Nâng từ High-Velocity Rounds mua trước đó. 78% người chơi lối này mua.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 74% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 80% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 86% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 88% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 88% người chơi lối này mua.
- **Ballistic Enchantment** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Nâng từ Mystic Expansion mua trước đó. 75% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Plated Armor** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

## Grey Talon

Thắng chung **48.1%** (hạng 28/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Burst thì ít đồ trâu, dồn hết vào sát thương, nhớ đứng chỗ an toàn.*  
Chiếm **43.8%** số trận dùng build · thắng **48.8%** (+0.3 so với trung bình các lối) · 20 build, 311,459 trận

Kỹ năng: `1 1 2 3 4 4 4 1 4 3 1 3 2 2 3` · nâng tối đa 4. Cú Săn Người → 1. Phát Bắn Tích Tụ → 3. Bẫy Trói Chân → 2. Mưa Tên

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.2), Weapon Shielding (Δ −4.4), Metal Skin (Δ −10.5), Plated Armor (Δ −3.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~2′, phù phép 1) · Extra Charge (~5′) · High-Velocity Rounds (~8′) · Extra Spirit (~8′) · Extra Stamina (~15′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. High-Velocity Rounds, Mystic Burst, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~12′) · Mystic Shot (~13′) · Compress Cooldown (~15′, phù phép 4) · Recharging Rush (~17′) · Tankbuster (~19′) · Rapid Recharge (~19′) · Stamina Mastery (~21′) · Reactive Barrier (~22′, Δ +2.0) · Spirit Lifesteal (~36′, Δ +4.5) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Extra Charge (~5′) → Rapid Recharge (~19′), Mystic Burst (~2′) → Tankbuster (~19′), Extra Spirit (~8′) → Improved Spirit (~12′), Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Mystic Reverb (~32′, phù phép 1, Δ +2.6) · Spirit Burn (~32′) · Indomitable (~38′, Δ +1.9) · Spiritual Overflow (~40′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~36′) → Spiritual Overflow (~40′), Reactive Barrier (~22′) → Indomitable (~38′), Compress Cooldown (~15′) → Superior Cooldown (~26′). |
| Món mạnh thay thế | Superior Duration (~35′, Δ +3.9) · Escalating Exposure (~39′, Δ +3.1) · Unstoppable (~45′, Δ +2.6) · Cheat Death (~46′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~42′, Δ +2.1) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~29′) · Spellbreaker (~41′) · Spirit Resilience (~31′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~14′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~33′) · Dispel Magic (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phát Bắn Tích Tụ). Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 63% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~12′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~21′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 93% người chơi lối này mua.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 76% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Cú Săn Người). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 77% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 95% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 95% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 82% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~38′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~40′ (nâng cấp không tốn thêm ô). Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 71% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Phát Bắn Tích Tụ). Thắng +2.6% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 80% người chơi lối này mua.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Món mạnh thay thế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Nâng từ Debuff Reducer mua trước đó. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Mảnh của Unstoppable: giữ lại, nâng lên Unstoppable khoảng ~45′ (nâng cấp không tốn thêm ô).
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **47.7%** số trận dùng build · thắng **48.4%** (−0.2 so với trung bình các lối) · 15 build, 339,042 trận

Món đặc trưng: **Spellbreaker**, **Compress Cooldown**, **Counterspell**

Kỹ năng: `1 1 2 3 1 2 4 2 4 4 1 4 3 3 3` · nâng tối đa 1. Phát Bắn Tích Tụ → 4. Cú Săn Người → 3. Bẫy Trói Chân → 2. Mưa Tên

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.2), Bullet Resilience (Δ −5.5), Plated Armor (Δ −3.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Extra Charge (~4′) · High-Velocity Rounds (~6′) · Extra Spirit (~7′) · Extra Stamina (~15′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. High-Velocity Rounds, Mystic Burst, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~10′) · Compress Cooldown (~12′, phù phép 4) · Enchanter's Emblem (~13′) · Tankbuster (~19′) · Rapid Recharge (~20′) · Stamina Mastery (~21′) · Reactive Barrier (~27′, Δ +2.0) · Debuff Reducer (~34′) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~3′) → Tankbuster (~19′), Extra Spirit (~7′) → Improved Spirit (~10′), Extra Charge (~4′) → Rapid Recharge (~20′), Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~24′) · Counterspell (~28′) · Mystic Reverb (~33′, phù phép 1, Δ +2.6) · Indomitable (~39′, Δ +1.9) · Spellbreaker (~41′) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Reactive Barrier (~27′) → Indomitable (~39′), Compress Cooldown (~12′) → Superior Cooldown (~24′), Debuff Reducer (~34′) → Spellbreaker (~41′). |
| Món mạnh thay thế | Superior Duration (~34′, Δ +3.9) · Escalating Exposure (~40′, Δ +3.1) · Spiritual Overflow (~42′, Δ +3.6) · Cheat Death (~46′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~32′) · Crippling Headshot (~42′, Δ +2.1) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~31′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~20′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô). 78% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 97% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Cú Săn Người). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~24′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 80% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 95% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 94% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 76% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~39′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Mảnh của Spellbreaker: giữ lại, nâng lên Spellbreaker khoảng ~41′ (nâng cấp không tốn thêm ô).
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 84% người chơi lối này mua.
- **Counterspell** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. 79% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Phát Bắn Tích Tụ). Thắng +2.6% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Nâng từ Debuff Reducer mua trước đó. 80% người chơi lối này mua.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 60% người chơi lối này mua.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Holliday

Thắng chung **48.7%** (hạng 22/44) · 2 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **51.2%** số trận dùng build · thắng **49.6%** (+0.9 so với trung bình các lối) · 11 build, 427,346 trận

Món đặc trưng: **Lucky Shot**, **Titanic Magazine**, **Spellslinger**, **Battle Vest**

Kỹ năng: `3 3 1 2 3 1 4 1 1 3 2 2 2 4 4` · nâng tối đa 1. Thùng Thuốc Súng → 3. Tay Súng Cừ Khôi → 2. Bệ Bật Nhảy → 4. Thòng Lọng Phép

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~2′) · Extra Charge (~6′) · Extra Health (~8′) · Extended Magazine (~13′) · Rapid Rounds (~16′) | Mua lần lượt từ trái sang phải. Extra Health để trụ lane. Headshot Booster, Extended Magazine, Rapid Rounds, Extra Charge để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′) · Long Range (~10′) · Rapid Recharge (~15′) · High-Velocity Rounds (~17′) · Swift Striker (~18′) · Sharpshooter (~19′) · Titanic Magazine (~20′) · Bullet Lifesteal (~30′, Δ +4.3) · Weakening Headshot (~31′, Δ +2.0) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~13′) → Titanic Magazine (~20′), Rapid Rounds (~16′) → Swift Striker (~18′), Long Range (~10′) → Sharpshooter (~19′), High-Velocity Rounds (~17′) → Sharpshooter (~19′), Extra Charge (~6′) → Rapid Recharge (~15′). |
| Sức mạnh cuối trận (20′+) | Burst Fire (~26′, Δ +2.4) · Lucky Shot (~32′) · Crippling Headshot (~35′) · Spellslinger (~36′, Δ +3.3) · Vampiric Burst (~37′, Δ +2.0) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Bullet Lifesteal (~30′) → Vampiric Burst (~37′), Weakening Headshot (~31′) → Crippling Headshot (~35′), Rapid Rounds (~16′) → Burst Fire (~26′). |
| Món mạnh thay thế | Hollow Point (~27′, Δ +3.3) · Armor Piercer (~39′, Δ +2.6) · Silencer (~39′, Δ +3.6) · Cheat Death (~42′, Δ +4.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~35′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~22′) · Debuff Reducer (~31′, Δ +1.6) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi cùng Tay Súng Cừ Khôi là cú cấu máu mạnh nhất đầu game của Holliday. Ai ngắm đầu tốt thì mua ở lane với bất kỳ ai, nhất là khi gặp Seven hay Krill.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Thùng Thuốc Súng để cấu và đổi máu ở lane. Nhảy lên rồi đánh cận chiến vào thùng cho nó nổ ngay khi chạm. Sau ghép lên Rapid Recharge.
- **Extra Health** (Đi đường (0–10′)): Máu rẻ cho lúc bị cấu tụt máu ở lane. Đứng trên cao khó bị bắn trúng hơn, cứ giữ món này để lên Fortitude.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn để cấu liên tục mà không hết băng giữa chừng. Lên Titanic Magazine sau.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, dễ chịu ở lane. Giữ để ghép Burst Fire, hoặc bỏ qua nếu muốn lên thẳng đồ lớn.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Món kháng đạn đầu game ngon nhất cho Holliday: có sát thương súng, tốc bắn, hồi máu. Giữ trên ngưỡng máu là chỉ số còn nguyên. Món riêng của lối Gun, lối khác ít mua.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Đứng xa cấu là ăn thêm sát thương súng. Cấu cho đối thủ tụt máu rồi mới lao vào kết liễu. Sau ghép lên Sharpshooter.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Cần cho cả bản AP lẫn bản súng: nhiều Bệ Bật Nhảy để đổi vị trí, nhiều Thùng Thuốc Súng để hất đối thủ lên mà bắn đầu. Đừng bỏ qua.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Đạn bay nhanh nên bắn đầu ở tầm xa dễ hơn, hợp với ai chơi theo Tay Súng Cừ Khôi. Cũng giúp ăn và chặn hồn ở lane. Sau này lên Armor Piercer.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn sớm, farm nhanh hơn hẳn. Về sau có thể bán đi để lên Spellslinger.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Đứng ngoài giao tranh ở cánh hoặc phía sau, giữ khoảng cách là ăn thêm rất nhiều sát thương súng. Lại gần là chết, dùng Bệ Bật Nhảy để giữ tầm.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Bản súng rất cần thêm băng đạn này, đừng coi thường. Về sau có thể thay bằng Mercurial Magnum. Món riêng của lối Gun, lối khác ít mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng súng cho giữa game nếu hay bị cấu. Lượng hồi chưa nhiều, chủ yếu để lên Vampiric Burst. Thắng nhiều hơn món cùng giá 4,3%.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn đầu bằng Tay Súng Cừ Khôi là trừ kháng đạn của mục tiêu, cả đội cùng đánh đau hơn. Giữ để lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,0%.
- **Burst Fire** (Sức mạnh cuối trận (20′+)): Trúng tướng là tăng tốc bắn và chạy nhanh, đổi máu được hung hơn nhưng vẫn phải giữ tầm. Bản rẻ hơn của Spellslinger. Thắng nhiều hơn món cùng giá 2,4%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cứ vài viên lại có một viên gây thêm sát thương, như tăng thêm đạn và damage cùng lúc. Đi chung Glass Cannon thì sát thương tăng vọt. Món riêng của lối Gun, lối khác ít mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Bắn đầu là xé kháng đạn, kháng phép và cắt hồi máu cho cả đội. Lên sớm khi gặp Victor, Shiv, Abrams hay team trâu nhiều kháng.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Thùng Thuốc Súng nhiều lượt nên cộng dồn món này liên tục, tốc bắn và tốc nạp đạn lên cao. Dùng để kết liễu carry nhanh trong giao tranh. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Vampiric Burst** (Sức mạnh cuối trận (20′+)): Bù đúng điểm yếu máu và đạn của Holliday. Mua ngay sau Glass Cannon nếu bị dồn chết nhanh, có thể trụ qua cả ult của Mina hay Geist. Thắng nhiều hơn món cùng giá 2,0%.
- **Hollow Point** (Món mạnh thay thế): Mua sau Fortitude khi không bị nhắm. Còn nhiều máu là súng đau hơn và trừ kháng đạn, farm rừng cũng nhanh. Thắng nhiều hơn món cùng giá 3,3%.
- **Armor Piercer** (Món mạnh thay thế): Đối thủ có Plated Armor, nhiều kháng đạn hoặc lá chắn to như Rat King thì mua sớm. Không có là súng thiếu sát thương lên tuyến trước. Thắng nhiều hơn món cùng giá 2,6%.
- **Silencer** (Món mạnh thay thế): Đối thủ dựa nhiều vào phép như Wraith, Mina, Graves thì mua. Bắn đủ là câm lặng, đi cùng Inhibitor thì sát thương phép của chúng tụt mạnh. Thắng nhiều hơn món cùng giá 3,6%.
- **Cheat Death** (Món mạnh thay thế): Đồ cuối game, khi trận kéo quá 40 phút. Có món này cứ lao vào giao tranh, sắp hết thì dùng Bệ Bật Nhảy bay ra. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Chống hồi máu): Cắt hồi máu kèm nổ phép cho bản AP. Giờ Healbane đã mạnh hơn nên chỉ mua khi cần thêm chống hồi máu cuối game.
- **Indomitable** (Kháng phép): Thay cho Counterspell khi đối thủ có nhiều khống chế ngắn như Bebop, Lash, Krill. Có lá chắn và giảm hồi chiêu đồ.
- **Spirit Resilience** (Kháng phép): Bị phép dồn chết liên tục thì mua. Xuống thấp máu là có thêm kháng phép để kịp chạy.
- **Spellbreaker** (Kháng phép): Mua khi hay bị một chiêu phép dồn chết, như Grey Talon, Lash hay phát bắn tỉa của Vindicta.
- **Dispel Magic** (Giải khống chế): Gặp Infernus, Shiv, Bebop hay Seven đang mạnh thì mua ngay. Xóa chậm và khống chế trên người để kịp bay đi.
- **Debuff Reducer** (Giải khống chế): Mua sớm khi gặp nhiều choáng hay sát thương theo thời gian. Mua riêng thì phí, nên ghép lên Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 1,6%.
- **Reactive Barrier** (Giải khống chế): Đối thủ có từ 2 chiêu khống chế trở lên như Wraith, Mo & Krill, Bebop, Abrams thì mua. Lá chắn cứu mạng ở lane, sau lên Indomitable.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **45.3%** số trận dùng build · thắng **47.7%** (−0.9 so với trung bình các lối) · 21 build, 378,011 trận

Món đặc trưng: **Superior Duration**, **Spirit Burn**, **Improved Spirit**, **Superior Cooldown**

Kỹ năng: `1 1 3 2 1 4 1 2 4 4 4 2 2 3 3` · nâng tối đa 1. Thùng Thuốc Súng → 4. Thòng Lọng Phép → 2. Bệ Bật Nhảy → 3. Tay Súng Cừ Khôi

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −4.0), Transcendent Cooldown (Δ −2.3), Healbane (Δ −2.5), Cursed Relic (Δ −3.3), Slowing Hex (Δ −2.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Headshot Booster (~6′) · High-Velocity Rounds (~7′) · Extra Spirit (~8′) · Extra Stamina (~13′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Headshot Booster, High-Velocity Rounds, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′, ⚠ Δ −1.8) · Rapid Recharge (~12′) · Rapid Rounds (~14′) · Recharging Rush (~14′) · Extended Magazine (~16′) · Swift Striker (~17′) · Titanic Magazine (~19′) · Stamina Mastery (~22′) · Duration Extender (~23′, phù phép 1) · Compress Cooldown (~24′, phù phép 4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~12′), Extra Stamina (~13′) → Stamina Mastery (~22′), Extended Magazine (~16′) → Titanic Magazine (~19′), Rapid Rounds (~14′) → Swift Striker (~17′), Extra Spirit (~8′) → Improved Spirit (~11′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +1.9) · Superior Cooldown (~28′, Δ +1.9) · Spirit Burn (~34′) · Diviner's Kevlar (~39′, Δ +4.2) · Cheat Death (~43′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~23′) → Superior Duration (~26′), Compress Cooldown (~24′) → Superior Cooldown (~28′). |
| Món mạnh thay thế | Hollow Point (~25′, Δ +3.3) · Spellslinger (~35′, Δ +3.3) · Magic Carpet (~36′, Δ +2.3) · Spiritual Overflow (~41′, Δ +2.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~34′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~30′, Δ +1.6) · Reactive Barrier (~28′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Thùng Thuốc Súng để cấu và đổi máu ở lane. Nhảy lên rồi đánh cận chiến vào thùng cho nó nổ ngay khi chạm. Sau ghép lên Rapid Recharge.
- **Headshot Booster** (Đi đường (0–10′)): Đi cùng Tay Súng Cừ Khôi là cú cấu máu mạnh nhất đầu game của Holliday. Ai ngắm đầu tốt thì mua ở lane với bất kỳ ai, nhất là khi gặp Seven hay Krill.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh nên bắn đầu ở tầm xa dễ hơn, hợp với ai chơi theo Tay Súng Cừ Khôi. Cũng giúp ăn và chặn hồn ở lane.
- **Extra Spirit** (Đi đường (0–10′)): Cố ném Thùng Thuốc Súng trúng cả lính lẫn tướng mỗi đợt lính. AP nhỏ đầu game, sau ghép lên Surge of Power. Sau này lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm lượt lướt để bay lên ném thùng, bắn đầu trên không, hoặc rút lui nhanh. Lao vào kéo Thòng Lọng Phép cũng dễ hơn. Sau này lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP cho mọi kỹ năng. Nếu đã có khoảng 1.3k hồn thì để dành lên Rapid Recharge trước rồi quay lại mua món này. Món riêng của lối AP, lối khác ít mua. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Cần cho cả bản AP lẫn bản súng: nhiều Bệ Bật Nhảy để đổi vị trí, nhiều Thùng Thuốc Súng để hất đối thủ lên mà bắn đầu. Đừng bỏ qua.
- **Rapid Rounds** (Cốt lõi giữa trận (10–22′)): Tốc bắn rẻ, dễ chịu ở lane. Giữ để ghép Burst Fire, hoặc bỏ qua nếu muốn lên thẳng đồ lớn. Sau này lên Swift Striker.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Dồn đủ sát thương súng là hồi lại một lượt Thùng Thuốc Súng hoặc Bệ Bật Nhảy. Đang chạy mà bị đuổi thì ném thùng ra sau bệ, kẻ đuổi gần như chắc dính.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn để cấu liên tục mà không hết băng giữa chừng. Lên Titanic Magazine sau.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn sớm, farm nhanh hơn hẳn. Về sau có thể bán đi để lên Spellslinger.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Bản súng rất cần thêm băng đạn này, đừng coi thường. Về sau có thể thay bằng Mercurial Magnum.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Món di chuyển cứu mạng cho Holliday chơi súng. Nhảy lên rồi lướt chéo trên không để đổi vị trí nhanh.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Thùng Thuốc Súng: mỗi thùng cháy lâu hơn, nhiều thùng chồng nhau thì cộng dồn sát thương cháy. Sau lên Superior Duration.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Thòng Lọng Phép để kéo được thường xuyên hơn. Chủ yếu mua khi cần ô đồ phép rẻ. Sau này lên Superior Cooldown.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Thùng cháy lâu hơn, Thòng Lọng Phép giữ người lâu hơn cuối game. Bản súng có thể bỏ, nhưng bản AP thì gần như trận nào cũng nên có. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu nghĩa là ném thùng, đặt bệ, kéo lasso nhiều hơn. Mua sớm nếu bạn hay đi bắt lẻ hơn là ngồi farm. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cắt hồi máu kèm nổ phép cho bản AP. Giờ Healbane đã mạnh hơn nên chỉ mua khi cần thêm chống hồi máu cuối game. Món riêng của lối AP, lối khác ít mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng Thòng Lọng Phép là có lá chắn và thêm AP, hợp để bay vào kéo người. Đồ trận dài, mua thêm đồ thời gian hiệu lực thì càng ngon. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đồ cuối game, khi trận kéo quá 40 phút. Có món này cứ lao vào giao tranh, sắp hết thì dùng Bệ Bật Nhảy bay ra. Thắng nhiều hơn món cùng giá 4,6%.
- **Hollow Point** (Món mạnh thay thế): Mua sau Fortitude khi không bị nhắm. Còn nhiều máu là súng đau hơn và trừ kháng đạn, farm rừng cũng nhanh. Thắng nhiều hơn món cùng giá 3,3%.
- **Spellslinger** (Món mạnh thay thế): Thùng Thuốc Súng nhiều lượt nên cộng dồn món này liên tục, tốc bắn và tốc nạp đạn lên cao. Dùng để kết liễu carry nhanh trong giao tranh. Thắng nhiều hơn món cùng giá 3,3%.
- **Magic Carpet** (Món mạnh thay thế): Đồ di chuyển cuối game, bay qua bản đồ và miễn chậm. Đừng lên sớm. Thắng nhiều hơn món cùng giá 2,3%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng vài phát là có tốc bắn, AP và hút máu phép. Holliday dùng được hết các chỉ số này, cả súng lẫn chiêu đều đau hơn. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Chống hồi máu): Bắn đầu là xé kháng đạn, kháng phép và cắt hồi máu cho cả đội. Lên sớm khi gặp Victor, Shiv, Abrams hay team trâu nhiều kháng.
- **Indomitable** (Kháng phép): Thay cho Counterspell khi đối thủ có nhiều khống chế ngắn như Bebop, Lash, Krill. Có lá chắn và giảm hồi chiêu đồ.
- **Spirit Resilience** (Kháng phép): Bị phép dồn chết liên tục thì mua. Xuống thấp máu là có thêm kháng phép để kịp chạy.
- **Spellbreaker** (Kháng phép): Mua khi hay bị một chiêu phép dồn chết, như Grey Talon, Lash hay phát bắn tỉa của Vindicta.
- **Battle Vest** (Kháng đạn): Món kháng đạn đầu game ngon nhất cho Holliday: có sát thương súng, tốc bắn, hồi máu. Giữ trên ngưỡng máu là chỉ số còn nguyên.
- **Dispel Magic** (Giải khống chế): Gặp Infernus, Shiv, Bebop hay Seven đang mạnh thì mua ngay. Xóa chậm và khống chế trên người để kịp bay đi.
- **Debuff Reducer** (Giải khống chế): Mua sớm khi gặp nhiều choáng hay sát thương theo thời gian. Mua riêng thì phí, nên ghép lên Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 1,6%.
- **Reactive Barrier** (Giải khống chế): Đối thủ có từ 2 chiêu khống chế trở lên như Wraith, Mo & Krill, Bebop, Abrams thì mua. Lá chắn cứu mạng ở lane, sau lên Indomitable.

</details>

## Ivy

Thắng chung **51.5%** (hạng 13/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **54.8%** số trận dùng build · thắng **52.4%** (+0.1 so với trung bình các lối) · 22 build, 386,263 trận

Món đặc trưng: **Superior Duration**, **Mystic Vulnerability**, **Diviner's Kevlar**, **Slowing Hex**

Kỹ năng: `1 1 3 3 2 3 4 2 1 2 4 4 4 3 1` · nâng tối đa 4. Tiếp Viện Không Quân → 3. Hóa Đá → 1. Gai Trói → 2. Liên Kết Dây Leo

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −2.1), Rebuttal (Δ −2.2), Capacitor (Δ −3.0), Knockdown (Δ −3.9), Disarming Hex (Δ −5.6), Counterspell (Δ −2.7), Bullet Resilience (Δ −4.5), Cursed Relic (Δ −6.4), Spirit Shielding (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′) · Extra Regen (~6′, ⚠ Δ −1.6, bán sau) · Titanic Magazine (~7′) · Extra Charge (~9′) · Mystic Expansion (~12′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Extended Magazine, Titanic Magazine, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′) · Extra Spirit (~14′, Δ +1.6) · Healbane (~17′) · Slowing Hex (~18′) · Improved Spirit (~19′) · Mystic Slow (~20′) · Duration Extender (~21′, Δ +2.1) · Mystic Vulnerability (~22′, Δ +2.3) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~14′) → Improved Spirit (~19′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′, Δ +1.5) · Superior Duration (~27′, Δ +3.5) · Diviner's Kevlar (~33′, Δ +6.8) · Spirit Burn (~35′, Δ +5.4) · Scourge (~36′, Δ +6.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~27′), Mystic Expansion (~12′) → Greater Expansion (~25′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Torment Pulse (~18′, Δ +3.6) · Silencer (~35′, Δ +2.8) · Mystic Reverb (~37′, phù phép 1, Δ +4.7) · Refresher (~39′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~35′, Δ +2.9) · Toxic Bullets (~27′) · Decay (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~36′, Δ +3.0) · Spirit Resilience (~25′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~13′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~34′) · Dispel Magic (~24′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Ivy đầu game ít đạn nên thêm băng là cấu và dọn lính dễ hơn hẳn. Lúc Gai Trói đang hồi chiêu thì súng là thứ để cấu.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cho lane khó. Ô đồ cần chỗ thì bán món này trước. Thường bán quanh phút 30. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Titanic Magazine** (Đi đường (0–10′)): Băng đạn to, dọn lính thoải mái và thỉnh thoảng đổi máu bằng súng được. Mua rồi thì Tesla Bullets phát huy hơn nhiều.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Gai Trói để dọn lính và farm rừng. Cần đẩy lane nhanh thì mua, sau lên Rapid Recharge.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Liên Kết Dây Leo để nối với đồng minh từ xa hơn. Bản gai thì đặt vào Gai Trói, hoặc vào Hóa Đá, ult cho dễ trúng. Sau này lên Greater Expansion.
- **Monster Rounds** (Đi rừng & lên tiền): Đánh lính và quái rừng nhanh hơn, có ích khi gặp Rem. Cần ô đồ thì bán. Thường bán quanh phút 29.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Món súng mạnh nhất đầu và giữa game của Ivy. Tốc bắn cao nên giật điện liên tục, dọn rừng nhanh. Lane đang thua thì mua đồ khác trước.
- **Extra Spirit** (Cốt lõi giữa trận (10–22′)): Chút AP rẻ để gai đau hơn, góp vào mốc đồ phép lớn đầu tiên. Sau này lên Improved Spirit. Thắng nhiều hơn món cùng giá 1,6%.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đi gank sớm gặp tướng hồi máu thì mua. Không thì để cuối game lên Crippling Headshot, cần ô đồ thì bán.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và khóa đồ di chuyển của mục tiêu. Đối thủ ít cơ động thì để sau, giữ để lên Vortex Web. Món riêng của lối AP, lối khác ít mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ khi còn ô trống, sau lên Boundless Spirit. Muốn có Vortex Web sớm thì bỏ qua, mua Slowing Hex trước.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là làm chậm, chậm giờ ảnh hưởng cả lướt trên không. Chỉ mua khi dư ô hoặc muốn lên Lightning Scroll sớm.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào ult để câm lặng lâu hơn, hoặc vào Hóa Đá để choáng đủ lâu mà nối đòn cận chiến nặng. Vào Gai Trói thì bụi gai nằm lâu, farm rừng ngon. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,1%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Tesla Bullets kích được món này, trừ kháng phép lên mục tiêu. Không cộng dồn, đội có người mua rồi thì thôi. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mọi chiêu đều to hơn: Gai Trói trùm rộng, Hóa Đá dễ trúng nhiều người, ult nổ rộng. Thêm chút kháng phép. Thắng nhiều hơn món cùng giá 1,5%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Bất động lâu hơn, choáng lâu hơn, câm lặng lâu hơn. Cũng kéo dài cả Decay và đồ phép khác. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Dùng Tiếp Viện Không Quân là có lá chắn to và AP, ult cũng hồi nhanh hơn. Gần như luôn đáng mua cho Ivy. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,8%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu mạnh hơn Healbane, đủ để giết đối thủ ngay cả khi đang ở bệ hồi máu. Mua sau Transcendent Cooldown. Thắng nhiều hơn món cùng giá 5,4%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Ném lên tuyến trước như Abrams, Mo & Krill, Billy sau khi thả họ xuống bằng ult. Tự dùng cũng được để trâu hơn. Thắng nhiều hơn món cùng giá 6,5%.
- **Torment Pulse** (Món mạnh thay thế): Đồ tùy chọn, hợp khi đối thủ có nhiều tướng cận chiến như Billy, Calico. Đứng trong bụi Gai Trói của mình là cứ gây sát thương đều. Thắng nhiều hơn món cùng giá 3,6%.
- **Silencer** (Món mạnh thay thế): Đối thủ nhiều tướng phép như Lady Geist, Pocket thì mua. Tốc bắn cao nên câm lặng nhanh, nhưng không cho máu. Thắng nhiều hơn món cùng giá 2,8%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Gai Trói để làm chậm nặng hơn. Không thích thì thay bằng Echo Shard. Thắng nhiều hơn món cùng giá 4,7%.
- **Refresher** (Món mạnh thay thế): Làm mới mọi chiêu để ult hai lần liền hoặc trải Gai Trói lần nữa. Bấm khi giao tranh sắp nổ mà chiêu đang hồi. Thắng nhiều hơn món cùng giá 3,6%.
- **Crippling Headshot** (Chống hồi máu): Tốc bắn cao nên bắn đầu dễ, xé kháng và cắt hồi máu. Gặp Victor thì cứ bắn đầu lại sau khi hắn giải. Thắng nhiều hơn món cùng giá 2,9%.
- **Toxic Bullets** (Chống hồi máu): Bản rẻ hơn Crippling Headshot. Khi Liên Kết Dây Leo đủ mạnh thì tốc bắn đủ để dính lại sau khi bị giải. Mua khi gặp đội hồi máu.
- **Decay** (Chống hồi máu): Ném lên tướng nhiều máu, ở lane thì ném khi họ ăn lính hồi máu. Đối thủ có Dispel là phí.
- **Witchmail** (Kháng phép): Bị phép đánh nặng là một chiêu hồi nhanh hơn, có thể là Hóa Đá. Mua khi bạn hay bị Infernus, Shiv, Geist nhắm. Thắng nhiều hơn món cùng giá 3,0%.
- **Spirit Resilience** (Kháng phép): Gặp tướng phép dồn sát thương thì gần như trận nào cũng nên có. Đi cùng Siphon Bullets để trâu hơn.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Holliday, Paradox, Bebop thì mua cuối game. Có lá chắn to và giảm hồi chiêu.
- **Juggernaut** (Kháng đạn): Kháng đạn và chống làm chậm, mua khi đối thủ nhiều tướng súng hoặc cận chiến như Vyper.
- **Battle Vest** (Kháng đạn): Chỉ số thô rất tốt nếu giữ trên ngưỡng máu, mà Hóa Đá hồi máu nên giữ dễ. Mua khi đối thủ nhiều súng.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi và cho lá chắn để cứu đồng đội hoặc mình. Gặp Pocket là mua để giải chiêu của hắn.
- **Dispel Magic** (Giải khống chế): Giải các hiệu ứng tích dần của Infernus, Mirage, Spirit Burn hay choáng chậm. Mua khi bị một kiểu hiệu ứng bất lợi làm chết liên tục.
- **Reactive Barrier** (Giải khống chế): Gặp đội nhiều khống chế thì mua để có lá chắn khi bị choáng, câm lặng. Cuối game lên Indomitable.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **32.6%** số trận dùng build · thắng **52.2%** (−0.0 so với trung bình các lối) · 11 build, 229,899 trận

Món đặc trưng: **Swift Striker**, **Battle Vest**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Bullet Resilience (Δ −4.5), Plated Armor (Δ −5.3), Unstoppable (Δ −3.0), Metal Skin (Δ −11.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′) · Titanic Magazine (~7′) · Extra Health (~11′) · Sprint Boots (~11′) · Rapid Rounds (~15′) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots để trụ lane. Extended Magazine, Titanic Magazine, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′) · Battle Vest (~13′) · Active Reload (~15′) · Swift Striker (~18′) · Bullet Lifesteal (~19′) · Healing Booster (~19′) · Bullet Resist Shredder (~19′) · Weakening Headshot (~27′, Δ +3.2) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~15′) → Swift Striker (~18′). |
| Sức mạnh cuối trận (20′+) | Healing Tempo (~30′) · Siphon Bullets (~30′) · Blood Tribute (~31′, Δ +4.8) · Crippling Headshot (~35′, Δ +2.9) · Silencer (~35′, Δ +2.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~27′) → Crippling Headshot (~35′), Healing Booster (~19′) → Healing Tempo (~30′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Superior Duration (~27′, Δ +3.5) · Spirit Burn (~35′, Δ +5.4) · Witchmail (~36′, Δ +3.0) · Frenzy (~40′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~34′) · Healbane (~17′) · Toxic Bullets (~27′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~25′) · Spellbreaker (~35′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~24′) · Debuff Reducer (~28′) · Divine Barrier (~34′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Ivy đầu game ít đạn nên thêm băng là cấu và dọn lính dễ hơn hẳn. Lúc Gai Trói đang hồi chiêu thì súng là thứ để cấu.
- **Titanic Magazine** (Đi đường (0–10′)): Băng đạn to, dọn lính thoải mái và thỉnh thoảng đổi máu bằng súng được. Mua rồi thì Tesla Bullets phát huy hơn nhiều.
- **Extra Health** (Đi đường (0–10′)): Thêm máu rẻ để hoãn món trâu lớn mà vẫn không dễ chết. Hóa Đá hồi theo máu tối đa nên càng nhiều máu càng hồi nhiều.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay lane hỗ trợ đồng đội và dọn lính.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, Liên Kết Dây Leo cho bắn khi chạy nên cấu ở lane đau hơn. Lên Swift Striker là thấy khác.
- **Monster Rounds** (Đi rừng & lên tiền): Đánh lính và quái rừng nhanh hơn, có ích khi gặp Rem. Cần ô đồ thì bán. Thường bán quanh phút 29.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Món súng mạnh nhất đầu và giữa game của Ivy. Tốc bắn cao nên giật điện liên tục, dọn rừng nhanh. Lane đang thua thì mua đồ khác trước.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chỉ số thô rất tốt nếu giữ trên ngưỡng máu, mà Hóa Đá hồi máu nên giữ dễ. Mua khi đối thủ nhiều súng. Món riêng của lối Tank, lối khác ít mua.
- **Active Reload** (Cốt lõi giữa trận (10–22′)): Ivy nạp đạn nhanh nên canh nạp đúng nhịp dễ, có tốc bắn, hút máu, chạy nhanh. Cuối game cần ô thì bán.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn và chạy nhanh rẻ, cộng với tốc bắn từ Liên Kết Dây Leo. Đủ tốc bắn để Capacitor kích liên tục. Món riêng của lối Tank, lối khác ít mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu súng, Liên Kết Dây Leo còn nhân bản lượng hồi máu. Sau lên Leech hoặc Vampiric Burst.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Ivy hồi máu nhiều từ Hóa Đá và hút máu từ Liên Kết Dây Leo, món này làm mọi thứ hồi nhiều hơn. Sau lên Healing Tempo.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Tesla Bullets và Capacitor kích dễ, trừ kháng đạn cho cả đội. Đội nhiều tướng súng thì càng đáng.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Chỉ là mảnh để lên Crippling Headshot. Mua khi có ô trống và định lên món đó. Thắng nhiều hơn món cùng giá 3,2%.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Mỗi lần hồi máu cho mình hay đồng minh là có thêm tốc bắn, chạy nhanh. Rất hợp lối hỗ trợ carry súng khi đang thua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Đối thủ có nhiều tướng trâu nhiều máu thì chuyển sang. Mua khi máu đối thủ đã lên cao, giữa game trở đi.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên để hiến máu đổi lấy sát thương súng, kháng hiệu ứng và tốc chạy. Hóa Đá hồi máu nên bù lại được. Thắng nhiều hơn món cùng giá 4,8%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Tốc bắn cao nên bắn đầu dễ, xé kháng và cắt hồi máu. Gặp Victor thì cứ bắn đầu lại sau khi hắn giải. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đối thủ nhiều tướng phép như Lady Geist, Pocket thì mua. Tốc bắn cao nên câm lặng nhanh, nhưng không cho máu. Thắng nhiều hơn món cùng giá 2,8%.
- **Superior Duration** (Món mạnh thay thế): Bất động lâu hơn, choáng lâu hơn, câm lặng lâu hơn. Cũng kéo dài cả Decay và đồ phép khác. Thắng nhiều hơn món cùng giá 3,5%.
- **Spirit Burn** (Món mạnh thay thế): Chống hồi máu mạnh hơn Healbane, đủ để giết đối thủ ngay cả khi đang ở bệ hồi máu. Mua sau Transcendent Cooldown. Thắng nhiều hơn món cùng giá 5,4%.
- **Witchmail** (Món mạnh thay thế): Bị phép đánh nặng là một chiêu hồi nhanh hơn, có thể là Hóa Đá. Mua khi bạn hay bị Infernus, Shiv, Geist nhắm. Thắng nhiều hơn món cùng giá 3,0%.
- **Frenzy** (Món mạnh thay thế): Đồ súng cuối game cho Ivy xả đạn, mua khi đã đủ đồ trâu. Thắng nhiều hơn món cùng giá 4,2%.
- **Inhibitor** (Chống hồi máu): Tốc bắn cao nên dính nhanh, cắt hồi máu và giảm sát thương mục tiêu. Mua khi gặp carry như Victor.
- **Healbane** (Chống hồi máu): Đi gank sớm gặp tướng hồi máu thì mua. Không thì để cuối game lên Crippling Headshot, cần ô đồ thì bán.
- **Toxic Bullets** (Chống hồi máu): Bản rẻ hơn Crippling Headshot. Khi Liên Kết Dây Leo đủ mạnh thì tốc bắn đủ để dính lại sau khi bị giải. Mua khi gặp đội hồi máu.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Holliday, Paradox, Bebop thì mua cuối game. Có lá chắn to và giảm hồi chiêu.
- **Spirit Resilience** (Kháng phép): Gặp tướng phép dồn sát thương thì gần như trận nào cũng nên có. Đi cùng Siphon Bullets để trâu hơn.
- **Spellbreaker** (Kháng phép): Gặp phép dồn lớn hoặc Tankbuster thì mua. Có kháng phép và kháng hiệu ứng bất lợi cho cuối game. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Kháng đạn và chống làm chậm, mua khi đối thủ nhiều tướng súng hoặc cận chiến như Vyper.
- **Dispel Magic** (Giải khống chế): Giải các hiệu ứng tích dần của Infernus, Mirage, Spirit Burn hay choáng chậm. Mua khi bị một kiểu hiệu ứng bất lợi làm chết liên tục.
- **Debuff Reducer** (Giải khống chế): Gặp ult khống chế như Holliday, Mo & Krill thì mua. Ghép lên Spellbreaker hoặc Indomitable.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi và cho lá chắn để cứu đồng đội hoặc mình. Gặp Pocket là mua để giải chiêu của hắn.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **11.6%** số trận dùng build · thắng **51.6%** (−0.6 so với trung bình các lối) · 5 build, 81,474 trận

Món đặc trưng: **Spellslinger**, **Weakening Headshot**, **Silencer**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Plated Armor (Δ −5.3), Rebuttal (Δ −2.2), Fury Trance (Δ −6.2), Return Fire (Δ −5.3), Vampiric Burst (Δ −4.0), Sharpshooter (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′) · Titanic Magazine (~7′) · Extra Health (~11′) · Sprint Boots (~11′) · Mystic Expansion (~12′, phù phép 2) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots để trụ lane. Extended Magazine, Titanic Magazine, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′) · Active Reload (~15′) · Healbane (~17′) · Bullet Lifesteal (~19′) · Healing Booster (~19′) · Bullet Resist Shredder (~19′) · Weakening Headshot (~27′, Δ +3.2) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~31′, Δ +4.8) · Transcendent Cooldown (~33′) · Crippling Headshot (~35′, Δ +2.9) · Silencer (~35′, Δ +2.8) · Spellslinger (~36′, Δ +2.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Superior Cooldown (~26′) → Transcendent Cooldown (~33′), Weakening Headshot (~27′) → Crippling Headshot (~35′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.3) · Superior Cooldown (~26′, Δ +2.1) · Lucky Shot (~35′, Δ +2.6) · Witchmail (~36′, Δ +3.0) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~35′, Δ +5.4) · Inhibitor (~34′) · Toxic Bullets (~27′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~25′) · Spellbreaker (~35′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~13′) · Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′) · Divine Barrier (~34′) · Dispel Magic (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Ivy đầu game ít đạn nên thêm băng là cấu và dọn lính dễ hơn hẳn. Lúc Gai Trói đang hồi chiêu thì súng là thứ để cấu.
- **Titanic Magazine** (Đi đường (0–10′)): Băng đạn to, dọn lính thoải mái và thỉnh thoảng đổi máu bằng súng được. Mua rồi thì Tesla Bullets phát huy hơn nhiều.
- **Extra Health** (Đi đường (0–10′)): Thêm máu rẻ để hoãn món trâu lớn mà vẫn không dễ chết. Hóa Đá hồi theo máu tối đa nên càng nhiều máu càng hồi nhiều.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay lane hỗ trợ đồng đội và dọn lính.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Liên Kết Dây Leo để nối với đồng minh từ xa hơn. Bản gai thì đặt vào Gai Trói, hoặc vào Hóa Đá, ult cho dễ trúng.
- **Monster Rounds** (Đi rừng & lên tiền): Đánh lính và quái rừng nhanh hơn, có ích khi gặp Rem. Cần ô đồ thì bán. Thường bán quanh phút 29.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Món súng mạnh nhất đầu và giữa game của Ivy. Tốc bắn cao nên giật điện liên tục, dọn rừng nhanh. Lane đang thua thì mua đồ khác trước.
- **Active Reload** (Cốt lõi giữa trận (10–22′)): Ivy nạp đạn nhanh nên canh nạp đúng nhịp dễ, có tốc bắn, hút máu, chạy nhanh. Cuối game cần ô thì bán.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đi gank sớm gặp tướng hồi máu thì mua. Không thì để cuối game lên Crippling Headshot, cần ô đồ thì bán.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu súng, Liên Kết Dây Leo còn nhân bản lượng hồi máu. Sau lên Leech hoặc Vampiric Burst.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Ivy hồi máu nhiều từ Hóa Đá và hút máu từ Liên Kết Dây Leo, món này làm mọi thứ hồi nhiều hơn. Sau lên Healing Tempo.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Tesla Bullets và Capacitor kích dễ, trừ kháng đạn cho cả đội. Đội nhiều tướng súng thì càng đáng.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Chỉ là mảnh để lên Crippling Headshot. Mua khi có ô trống và định lên món đó. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,2%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên để hiến máu đổi lấy sát thương súng, kháng hiệu ứng và tốc chạy. Hóa Đá hồi máu nên bù lại được. Thắng nhiều hơn món cùng giá 4,8%.
- **Transcendent Cooldown** (Sức mạnh cuối trận (20′+)): Đồ xa xỉ cuối game, nhiều đồ kích hoạt thì càng đáng vì chạy cả Capacitor và Siphon Bullets nhanh hơn. Mua sớm thì phí.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Tốc bắn cao nên bắn đầu dễ, xé kháng và cắt hồi máu. Gặp Victor thì cứ bắn đầu lại sau khi hắn giải. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đối thủ nhiều tướng phép như Lady Geist, Pocket thì mua. Tốc bắn cao nên câm lặng nhanh, nhưng không cho máu. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,8%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối game dùng chiêu và đồ liên tục nên giữ cộng dồn dễ. Đồ xa xỉ cho bản súng. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Heroic Aura** (Món mạnh thay thế): Có carry súng trong đội thì mua để tăng kháng đạn cho cả nhóm, lính cũng đẩy lane mạnh hơn. Thắng nhiều hơn món cùng giá 2,3%.
- **Superior Cooldown** (Món mạnh thay thế): Gai Trói, Hóa Đá và ult đều về sớm hơn. Sau này lên Transcendent Cooldown. Thắng nhiều hơn món cùng giá 2,1%.
- **Lucky Shot** (Món mạnh thay thế): Thêm sát thương súng theo tỉ lệ, hợp khi đối thủ chưa nhiều kháng đạn. Thắng nhiều hơn món cùng giá 2,6%.
- **Witchmail** (Món mạnh thay thế): Bị phép đánh nặng là một chiêu hồi nhanh hơn, có thể là Hóa Đá. Mua khi bạn hay bị Infernus, Shiv, Geist nhắm. Thắng nhiều hơn món cùng giá 3,0%.
- **Spirit Burn** (Chống hồi máu): Chống hồi máu mạnh hơn Healbane, đủ để giết đối thủ ngay cả khi đang ở bệ hồi máu. Mua sau Transcendent Cooldown. Thắng nhiều hơn món cùng giá 5,4%.
- **Inhibitor** (Chống hồi máu): Tốc bắn cao nên dính nhanh, cắt hồi máu và giảm sát thương mục tiêu. Mua khi gặp carry như Victor.
- **Toxic Bullets** (Chống hồi máu): Bản rẻ hơn Crippling Headshot. Khi Liên Kết Dây Leo đủ mạnh thì tốc bắn đủ để dính lại sau khi bị giải. Mua khi gặp đội hồi máu.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Holliday, Paradox, Bebop thì mua cuối game. Có lá chắn to và giảm hồi chiêu.
- **Spirit Resilience** (Kháng phép): Gặp tướng phép dồn sát thương thì gần như trận nào cũng nên có. Đi cùng Siphon Bullets để trâu hơn.
- **Spellbreaker** (Kháng phép): Gặp phép dồn lớn hoặc Tankbuster thì mua. Có kháng phép và kháng hiệu ứng bất lợi cho cuối game. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Chỉ số thô rất tốt nếu giữ trên ngưỡng máu, mà Hóa Đá hồi máu nên giữ dễ. Mua khi đối thủ nhiều súng.
- **Juggernaut** (Kháng đạn): Kháng đạn và chống làm chậm, mua khi đối thủ nhiều tướng súng hoặc cận chiến như Vyper.
- **Debuff Reducer** (Giải khống chế): Gặp ult khống chế như Holliday, Mo & Krill thì mua. Ghép lên Spellbreaker hoặc Indomitable.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi và cho lá chắn để cứu đồng đội hoặc mình. Gặp Pocket là mua để giải chiêu của hắn.
- **Dispel Magic** (Giải khống chế): Giải các hiệu ứng tích dần của Infernus, Mirage, Spirit Burn hay choáng chậm. Mua khi bị một kiểu hiệu ứng bất lợi làm chết liên tục.

</details>

## Kelvin

Thắng chung **55.3%** (hạng 5/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **74.7%** số trận dùng build · thắng **56.3%** (−0.2 so với trung bình các lối) · 35 build, 429,683 trận

Món đặc trưng: **Mystic Reverb**, **Compress Cooldown**, **Witchmail**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Monster Rounds (Δ −2.9), Rescue Beam (Δ −3.4), Metal Skin (Δ −12.7), Counterspell (Δ −4.5), Dispel Magic (Δ −2.8), Slowing Hex (Δ −2.0), Knockdown (Δ −7.6), Disarming Hex (Δ −12.4), Divine Barrier (Δ −2.8), Cursed Relic (Δ −7.4), Bullet Resilience (Δ −7.6), Spirit Resilience (Δ −4.7), Plated Armor (Δ −5.0), Suppressor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Regen (~4′, ⚠ Δ −1.7, bán sau) · Extra Spirit (~5′) · Sprint Boots (~8′) · Mystic Expansion (~13′, phù phép 3, Δ +1.5) | Mua lần lượt từ trái sang phải. Extra Regen, Sprint Boots để trụ lane. Extra Charge, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~11′) · Healbane (~16′) · Mystic Vulnerability (~18′) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Compress Cooldown (~20′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′) · Superior Duration (~26′, Δ +2.1) · Spirit Burn (~32′, Δ +2.8) · Mystic Reverb (~35′, phù phép 1, Δ +5.3) · Witchmail (~38′, Δ +5.0) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~26′), Mystic Expansion (~13′) → Greater Expansion (~26′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Infuser (~36′, Δ +2.3) · Indomitable (~37′, Δ +3.7) · Scourge (~39′, Δ +4.3) · Cheat Death (~44′, Δ +3.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~28′, Δ +2.2) · Unstoppable (~40′) · Debuff Reducer (~30′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một trái Lựu Đạn Băng ở lane: đồng đội được hồi nhiều hơn, đối thủ bị chậm nhiều hơn. Sau lên Rapid Recharge.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cộng với lựu đạn, hợp lane bị ép. Hết ô thì bán đầu tiên. Thường bán quanh phút 29. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Extra Spirit** (Đi đường (0–10′)): Sát thương lẫn lượng hồi của Lựu Đạn Băng đều tăng theo AP. Mua rẻ đầu game, sau ghép lên Improved Spirit.
- **Sprint Boots** (Đi đường (0–10′)): Kelvin chạy chậm khi không đứng trên Tạo Đường Băng. Mua để đi lại nhanh, sau lên Trophy Collector.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Bắc Cực cho tia dài hơn, kẻ lùi ra vẫn bị đóng băng. Giữ đến khi lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,5%.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Kelvin hỗ trợ ăn rất nhiều hỗ trợ nhờ lựu đạn, mỗi lần là cộng dồn hồn, tốc chạy và tầm chiêu vĩnh viễn. Mua sớm để lăn cầu tuyết.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp Seven hay Infernus ở lane thì mua để có kháng phép. Còn nhiều máu là ném lựu đạn thường xuyên hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Tia Bắc Cực dính liên tục nên cắt hồi máu rất lâu, rất tốt khi gặp Abrams. Có Spirit Burn rồi thì bán.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Lựu đạn và tia dính lên mọi người nên trừ kháng phép cả đội đối thủ. Đáng mua khi đội bạn nhiều sát thương phép.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Tia Bắc Cực để chiếu lâu hơn, làm chậm và giảm tốc bắn cộng dồn sâu hơn. Sau lên Superior Duration. Thắng nhiều hơn món cùng giá 1,6%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lãnh Địa Băng Giá để có vòm thường xuyên hơn mà cứu đồng đội. Sau lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mây lựu đạn rộng hơn, tia dài hơn, vòm to hơn. Trúng cả đội thay vì một người.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Tia chiếu lâu hơn, đường băng dài hơn, vòm đứng lâu hơn. Một trong những món 3.2k tốt nhất cho Kelvin. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chiếu tia vài giây là nổ, đối thủ bị đốt và hồi máu kém hẳn. Đồ dồn sát thương và chống hồi máu cuối game, thay cho Healbane. Thắng nhiều hơn món cùng giá 2,8%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tia Bắc Cực để làm chậm thêm, hút máu và lan đòn thứ hai quanh mục tiêu. Làm chậm xong thì đuổi theo dễ. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,3%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp phép đánh đều như Infernus, Abrams, Shiv thì mua sớm. Ăn phép là hồi chiêu giảm, tia và đường băng gần như dùng nối nhau. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,0%.
- **Infuser** (Món mạnh thay thế): Bật lên trước khi chiếu Tia Bắc Cực để có AP và hút máu phép, đứng trụ lâu hơn hẳn. Mua sau Spirit Lifesteal. Thắng nhiều hơn món cùng giá 2,3%.
- **Indomitable** (Món mạnh thay thế): Chiếu tia làm bạn chạy chậm, dễ bị kéo hay choáng. Món này giải một lần khống chế và giảm hồi chiêu, mua khi đối thủ có chiêu bắt lẻ. Thắng nhiều hơn món cùng giá 3,7%.
- **Scourge** (Món mạnh thay thế): Tự dùng khi đứng trong Lãnh Địa Băng Giá để đốt đối thủ xung quanh, hoặc ném cho tuyến trước để họ trâu hơn. Thắng nhiều hơn món cùng giá 4,3%.
- **Cheat Death** (Món mạnh thay thế): Đồ cuối game. Kích hoạt rồi thì dùng Tạo Đường Băng ngay để chạy, nhưng gặp tướng đuổi giỏi thì ít tác dụng. Thắng nhiều hơn món cùng giá 3,7%.
- **Spellbreaker** (Kháng phép): Gặp combo phép dồn lớn như Paradox thì mua, đòn lớn đầu tiên sẽ bị giảm sát thương.
- **Juggernaut** (Kháng đạn): Chiếu tia làm bạn chậm nên dễ bị carry súng nhắm. Món này giảm tốc bắn kẻ đánh mình và chống làm chậm, mua khi gặp Vyper.
- **Battle Vest** (Kháng đạn): Kháng đạn và hồi máu ngoài giao tranh khi giữ được máu cao. Thường mua cùng Enchanter's Emblem khi đối thủ nhiều súng.
- **Reactive Barrier** (Giải khống chế): Có lá chắn khi bị choáng hay câm lặng. Mua khi đối thủ nhiều khống chế, sau lên Indomitable. Thắng nhiều hơn món cùng giá 2,2%.
- **Unstoppable** (Giải khống chế): Bấm ngay trước khi lao vào chiếu tia, khi đã bị choáng thì không bấm được. Mua khi gặp đội nhiều khống chế như Lash, Dynamo.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều khống chế hoặc sát thương theo thời gian như Paradox, Lady Geist thì mua. Ghép lên Unstoppable hoặc Spellbreaker.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **17.8%** số trận dùng build · thắng **57.0%** (+0.6 so với trung bình các lối) · 3 build, 102,418 trận

Món đặc trưng: **Torment Pulse**, **Scourge**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.1), Dispel Magic (Δ −2.8), Counterspell (Δ −4.5), Spirit Resilience (Δ −4.7), Bullet Resilience (Δ −7.6), Metal Skin (Δ −12.7), Divine Barrier (Δ −2.8), Plated Armor (Δ −5.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Regen (~4′, ⚠ Δ −1.7, bán sau) · Extra Spirit (~5′) · Sprint Boots (~8′) · Mystic Burst (~10′) · Mystic Expansion (~13′, phù phép 3, Δ +1.5) | Mua lần lượt từ trái sang phải. Extra Regen, Sprint Boots để trụ lane. Extra Charge, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~11′) · Torment Pulse (~16′) · Healbane (~16′) · Mystic Vulnerability (~18′) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Compress Cooldown (~20′, phù phép 4) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~24′) · Greater Expansion (~26′) · Superior Duration (~26′, Δ +2.1) · Spirit Burn (~32′, Δ +2.8) · Scourge (~39′, Δ +4.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~26′), Mystic Expansion (~13′) → Greater Expansion (~26′), Compress Cooldown (~20′) → Superior Cooldown (~24′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Mystic Reverb (~35′, phù phép 3, Δ +5.3) · Infuser (~36′, Δ +2.3) · Witchmail (~38′, Δ +5.0) · Diviner's Kevlar (~39′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~37′, Δ +3.7) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~40′) · Debuff Reducer (~30′) · Reactive Barrier (~28′, Δ +2.2) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một trái Lựu Đạn Băng ở lane: đồng đội được hồi nhiều hơn, đối thủ bị chậm nhiều hơn. Sau lên Rapid Recharge.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cộng với lựu đạn, hợp lane bị ép. Hết ô thì bán đầu tiên. Thường bán quanh phút 29. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Extra Spirit** (Đi đường (0–10′)): Sát thương lẫn lượng hồi của Lựu Đạn Băng đều tăng theo AP. Mua rẻ đầu game, sau ghép lên Improved Spirit.
- **Sprint Boots** (Đi đường (0–10′)): Kelvin chạy chậm khi không đứng trên Tạo Đường Băng. Mua để đi lại nhanh, sau lên Trophy Collector.
- **Mystic Burst** (Đi đường (0–10′)): Cứ vài giây lựu đạn lại đánh đau hơn, cấu rẻ ở lane. Muốn lên Tankbuster thì mua.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Bắc Cực cho tia dài hơn, kẻ lùi ra vẫn bị đóng băng. Giữ đến khi lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,5%.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Kelvin hỗ trợ ăn rất nhiều hỗ trợ nhờ lựu đạn, mỗi lần là cộng dồn hồn, tốc chạy và tầm chiêu vĩnh viễn. Mua sớm để lăn cầu tuyết.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp Seven hay Infernus ở lane thì mua để có kháng phép. Còn nhiều máu là ném lựu đạn thường xuyên hơn.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Tia Bắc Cực tầm ngắn nên bạn đứng đủ gần để món này cứ gây sát thương đều. Farm nhanh, cộng dồn Escalating Exposure dễ. Món riêng của lối Tank, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Tia Bắc Cực dính liên tục nên cắt hồi máu rất lâu, rất tốt khi gặp Abrams. Có Spirit Burn rồi thì bán.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Lựu đạn và tia dính lên mọi người nên trừ kháng phép cả đội đối thủ. Đáng mua khi đội bạn nhiều sát thương phép.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Tia Bắc Cực để chiếu lâu hơn, làm chậm và giảm tốc bắn cộng dồn sâu hơn. Sau lên Superior Duration. Thắng nhiều hơn món cùng giá 1,6%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lãnh Địa Băng Giá để có vòm thường xuyên hơn mà cứu đồng đội. Sau lên Superior Cooldown.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều lựu đạn hơn, nhiều tia hơn, nhiều đường băng hơn, cả vòm cũng về sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mây lựu đạn rộng hơn, tia dài hơn, vòm to hơn. Trúng cả đội thay vì một người.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Tia chiếu lâu hơn, đường băng dài hơn, vòm đứng lâu hơn. Một trong những món 3.2k tốt nhất cho Kelvin. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chiếu tia vài giây là nổ, đối thủ bị đốt và hồi máu kém hẳn. Đồ dồn sát thương và chống hồi máu cuối game, thay cho Healbane. Thắng nhiều hơn món cùng giá 2,8%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Tự dùng khi đứng trong Lãnh Địa Băng Giá để đốt đối thủ xung quanh, hoặc ném cho tuyến trước để họ trâu hơn. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,3%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tia Bắc Cực để làm chậm thêm, hút máu và lan đòn thứ hai quanh mục tiêu. Làm chậm xong thì đuổi theo dễ. Thắng nhiều hơn món cùng giá 5,3%.
- **Infuser** (Món mạnh thay thế): Bật lên trước khi chiếu Tia Bắc Cực để có AP và hút máu phép, đứng trụ lâu hơn hẳn. Mua sau Spirit Lifesteal. Thắng nhiều hơn món cùng giá 2,3%.
- **Witchmail** (Món mạnh thay thế): Gặp phép đánh đều như Infernus, Abrams, Shiv thì mua sớm. Ăn phép là hồi chiêu giảm, tia và đường băng gần như dùng nối nhau. Thắng nhiều hơn món cùng giá 5,0%.
- **Diviner's Kevlar** (Món mạnh thay thế): Không bắt buộc. Mỗi lần dựng Lãnh Địa Băng Giá là có lá chắn và AP, trâu hơn khi lao vào. Thắng nhiều hơn món cùng giá 4,2%.
- **Indomitable** (Kháng phép): Chiếu tia làm bạn chạy chậm, dễ bị kéo hay choáng. Món này giải một lần khống chế và giảm hồi chiêu, mua khi đối thủ có chiêu bắt lẻ. Thắng nhiều hơn món cùng giá 3,7%.
- **Spellbreaker** (Kháng phép): Gặp combo phép dồn lớn như Paradox thì mua, đòn lớn đầu tiên sẽ bị giảm sát thương.
- **Juggernaut** (Kháng đạn): Chiếu tia làm bạn chậm nên dễ bị carry súng nhắm. Món này giảm tốc bắn kẻ đánh mình và chống làm chậm, mua khi gặp Vyper.
- **Battle Vest** (Kháng đạn): Kháng đạn và hồi máu ngoài giao tranh khi giữ được máu cao. Thường mua cùng Enchanter's Emblem khi đối thủ nhiều súng.
- **Unstoppable** (Giải khống chế): Bấm ngay trước khi lao vào chiếu tia, khi đã bị choáng thì không bấm được. Mua khi gặp đội nhiều khống chế như Lash, Dynamo.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều khống chế hoặc sát thương theo thời gian như Paradox, Lady Geist thì mua. Ghép lên Unstoppable hoặc Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Có lá chắn khi bị choáng hay câm lặng. Mua khi đối thủ nhiều khống chế, sau lên Indomitable. Thắng nhiều hơn món cùng giá 2,2%.

</details>

## Lash

Thắng chung **51.5%** (hạng 12/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **78.0%** số trận dùng build · thắng **51.0%** (−0.4 so với trung bình các lối) · 32 build, 955,919 trận

Món đặc trưng: **Compress Cooldown**, **Majestic Leap**

Kỹ năng: `3 3 1 2 3 1 4 2 1 1 4 4 4 3 2` · nâng tối đa 1. Đạp Xuống Đất → 4. Cú Quật Tử Thần → 3. Quất Roi → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Spirit Shielding (Δ −2.5), Bullet Resilience (Δ −4.8), Refresher (Δ −3.4), Transcendent Cooldown (Δ −2.0), Rebuttal (Δ −2.6), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′) · Mystic Burst (~4′) · Extra Spirit (~5′) · Extra Charge (~8′) · Mystic Expansion (~13′, phù phép 4) | Mua lần lượt từ trái sang phải. Headshot Booster, Mystic Burst, Extra Spirit, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~10′) · Extra Stamina (~12′) · Enchanter's Emblem (~15′) · Tankbuster (~19′) · Stamina Mastery (~20′) · Compress Cooldown (~20′, phù phép 4) · Majestic Leap (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~12′) → Stamina Mastery (~20′), Mystic Burst (~4′) → Tankbuster (~19′), Extra Spirit (~5′) → Improved Spirit (~10′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Magic Carpet (~32′, Δ +7.6) · Spirit Burn (~32′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +3.7) · Silencer (~38′, Δ +6.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~13′) → Greater Expansion (~24′). |
| Món mạnh thay thế | Crippling Headshot (~35′, Δ +4.6) · Lucky Shot (~37′, Δ +4.9) · Spellslinger (~37′, Δ +9.5) · Diviner's Kevlar (~42′, Δ +4.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~16′) · Toxic Bullets (~27′, ⚠ Δ −1.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~40′, Δ +3.9) · Indomitable (~36′, Δ +2.1) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~16′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~40′, Δ +3.3) · Unstoppable (~36′) · Debuff Reducer (~29′, Δ +2.9) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 89% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 91% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 91% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 84% người chơi lối này mua.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~20′ (nâng cấp không tốn thêm ô). 76% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 78% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 91% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 99% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần).
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP — các lối khác hầu như không mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 100% người chơi lối này mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +7.6% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Đạp Xuống Đất). Thắng +3.7% so với món cùng giá mua cùng lúc. 75% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +6.7% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.9% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +9.5% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 79% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.9% so với món cùng giá mua cùng lúc.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **19.2%** số trận dùng build · thắng **53.2%** (+1.8 so với trung bình các lối) · 4 build, 234,749 trận

Món đặc trưng: **Indomitable**, **Divine Barrier**, **Magic Carpet**, **Healbane**

Kỹ năng: `1 1 3 3 2 3 4 1 1 3 2 4 4 4 2` · nâng tối đa 1. Đạp Xuống Đất → 3. Quất Roi → 4. Cú Quật Tử Thần → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Refresher (Δ −3.4), Bullet Resilience (Δ −4.8), Plated Armor (Δ −4.1), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Extra Spirit (~5′) · Extra Charge (~8′) · Extra Stamina (~12′) · Mystic Expansion (~13′, phù phép 4) · Grit (~17′, Δ +1.8) | Mua lần lượt từ trái sang phải. Extra Stamina, Grit để trụ lane. Mystic Burst, Extra Spirit, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~8′, phù phép 3) · Improved Spirit (~10′) · Enchanter's Emblem (~15′) · Healbane (~16′) · Tankbuster (~19′) · Stamina Mastery (~20′) · Reactive Barrier (~25′) · Guardian Ward (~25′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~12′) → Stamina Mastery (~20′), Mystic Burst (~4′) → Tankbuster (~19′), Extra Spirit (~5′) → Improved Spirit (~10′). |
| Sức mạnh cuối trận (20′+) | Magic Carpet (~32′, Δ +7.6) · Spirit Burn (~32′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +3.7) · Indomitable (~36′, Δ +2.1) · Divine Barrier (~40′, Δ +3.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~25′) → Divine Barrier (~40′), Reactive Barrier (~25′) → Indomitable (~36′). |
| Món mạnh thay thế | Crippling Headshot (~35′, Δ +4.6) · Spiritual Overflow (~39′, Δ +3.6) · Witchmail (~40′, Δ +3.9) · Diviner's Kevlar (~42′, Δ +4.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~28′) · Spirit Resilience (~31′, ⚠ Δ −1.7) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Unstoppable (~36′) · Debuff Reducer (~29′, Δ +2.9) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 99% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~20′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần). 88% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Thắng +1.8% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Quất Roi). 88% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 89% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 88% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 100% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~36′ (nâng cấp không tốn thêm ô).
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Divine Barrier: giữ lại, nâng lên Divine Barrier khoảng ~40′ (nâng cấp không tốn thêm ô).
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +7.6% so với món cùng giá mua cùng lúc. 99% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Đạp Xuống Đất). Thắng +3.7% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Reactive Barrier mua trước đó. Thắng +2.1% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Guardian Ward mua trước đó. Thắng +3.3% so với món cùng giá mua cùng lúc. 88% người chơi lối này mua.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 99% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 100% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## McGinnis

Thắng chung **50.4%** (hạng 18/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **81.6%** số trận dùng build · thắng **52.5%** (+0.8 so với trung bình các lối) · 27 build, 391,038 trận

Món đặc trưng: **Superior Cooldown**, **Mystic Vulnerability**, **Greater Expansion**, **Compress Cooldown**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

Đã loại (nhiều build có nhưng thắng kém): Spirit Resilience (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~5′) · Intensifying Magazine (~7′, ⚠ Δ −1.8) · Extra Stamina (~10′) · Mystic Expansion (~11′, phù phép 1, Δ +1.7) · Extra Spirit (~11′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Intensifying Magazine, Extra Charge, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Compress Cooldown (~16′, phù phép 4) · Mystic Vulnerability (~16′) · Mystic Slow (~17′, Δ +1.8) · Healbane (~17′) · Heroic Aura (~19′, Δ +2.0) · Rapid Recharge (~21′) · Duration Extender (~24′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~5′) → Rapid Recharge (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′) · Greater Expansion (~24′, Δ +1.6) · Superior Duration (~28′, Δ +3.2) · Spirit Burn (~34′, Δ +3.7) · Lightning Scroll (~34′, Δ +1.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~11′) → Greater Expansion (~24′), Compress Cooldown (~16′) → Superior Cooldown (~23′), Duration Extender (~24′) → Superior Duration (~28′), Mystic Slow (~17′) → Lightning Scroll (~34′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Unstoppable (~36′, Δ +2.5) · Indomitable (~36′, Δ +2.9) · Refresher (~39′, Δ +3.7) · Ethereal Shift (~42′, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~35′, ⚠ Δ −1.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~38′, Δ +1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.4) · Reactive Barrier (~24′, Δ +2.4) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~21′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Intensifying Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 71% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Trụ Súng Tí Hon). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~28′). 62% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 86% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Loạt Pháo Oanh Tạc). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~23′ (nâng cấp không tốn thêm ô). 86% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. 98% người chơi lối này mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Lightning Scroll: giữ lại, nâng lên Lightning Scroll khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 86% người chơi lối này mua.
- **Heroic Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Thắng +2.0% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 79% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Loạt Pháo Oanh Tạc). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~28′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Compress Cooldown mua trước đó. 100% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Mystic Expansion mua trước đó. Thắng +1.6% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +3.2% so với món cùng giá mua cùng lúc. 61% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.7% so với món cùng giá mua cùng lúc. 67% người chơi lối này mua.
- **Lightning Scroll** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Slow mua trước đó. Thắng +1.8% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Unstoppable** (Món mạnh thay thế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Nâng từ Debuff Reducer mua trước đó. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Refresher** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.5% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Mảnh của Unstoppable: giữ lại, nâng lên Unstoppable khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.

</details>

### 2. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **8.9%** số trận dùng build · thắng **46.8%** (−4.8 so với trung bình các lối) · 4 build, 42,647 trận

Món đặc trưng: **Crippling Headshot**, **Enduring Speed**, **Bullet Resist Shredder**, **Weakening Headshot**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

Đã loại (nhiều build có nhưng thắng kém): Extended Magazine (Δ −4.6), Rapid Rounds (Δ −3.7), Swift Striker (Δ −4.7), Quicksilver Reload (Δ −3.0), Battle Vest (Δ −4.0), Fleetfoot (Δ −3.1), Bullet Lifesteal (Δ −4.9), Vampiric Burst (Δ −5.7), Split Shot (Δ −2.7), Mercurial Magnum (Δ −3.2), Spirit Resilience (Δ −2.7), Escalating Resilience (Δ −3.4), Slowing Hex (Δ −3.7), Slowing Bullets (Δ −6.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Intensifying Magazine (~7′, ⚠ Δ −1.8) · Extra Stamina (~10′) · Sprint Boots (~10′) | Mua lần lượt từ trái sang phải. Extra Stamina, Sprint Boots để trụ lane. Intensifying Magazine để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enduring Speed (~17′) · Heroic Aura (~19′, Δ +2.0) · Bullet Resist Shredder (~20′) · Healing Booster (~21′) · Weakening Headshot (~25′) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~10′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Stamina Mastery (~25′, Δ +1.9) · Warp Stone (~26′) · Blood Tribute (~26′) · Healing Tempo (~34′) · Crippling Headshot (~35′, ⚠ Δ −1.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~25′) → Crippling Headshot (~35′), Healing Booster (~21′) → Healing Tempo (~34′), Extra Stamina (~10′) → Stamina Mastery (~25′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Unstoppable (~36′, Δ +2.5) · Indomitable (~36′, Δ +2.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.7) · Healbane (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng đạn | Juggernaut (~37′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.4) · Reactive Barrier (~24′, Δ +2.4) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Intensifying Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 72% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~25′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~17′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~28′). 72% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Sprint Boots mua trước đó. 100% người chơi lối này mua.
- **Heroic Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. 70% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Healing Tempo: giữ lại, nâng lên Healing Tempo khoảng ~34′ (nâng cấp không tốn thêm ô).
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~35′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Stamina Mastery** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Stamina mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Warp Stone** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Healing Booster mua trước đó.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Weakening Headshot mua trước đó. Lưu ý: thắng −1.5% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 97% người chơi lối này mua.
- **Unstoppable** (Món mạnh thay thế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Nâng từ Debuff Reducer mua trước đó. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Mảnh của Unstoppable: giữ lại, nâng lên Unstoppable khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.

</details>

## Mina

Thắng chung **44.8%** (hạng 42/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Burst thì ít đồ trâu, dồn hết vào sát thương, nhớ đứng chỗ an toàn.*  
Chiếm **47.0%** số trận dùng build · thắng **44.9%** (−0.0 so với trung bình các lối) · 20 build, 632,973 trận

Kỹ năng: `3 1 1 2 1 3 4 3 1 2 2 2 3 4 4` · nâng tối đa 1. Dù Khai Huyền Kết Liễu → 2. Biến Ảnh Đàn Dơi → 3. Nụ Hôn Ma Cà Rồng → 4. Huyết Dạ Câm Lặng

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Mystic Expansion (~9′, phù phép 1) · Extra Stamina (~10′) · Grit (~11′) | Mua lần lượt từ trái sang phải. Extra Stamina, Grit để trụ lane. Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~8′, phù phép 1) · Improved Spirit (~9′) · Stamina Mastery (~17′) · Tankbuster (~18′) · Spirit Shredder (~18′) · Reactive Barrier (~21′) · Compress Cooldown (~22′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~18′), Extra Spirit (~2′) → Improved Spirit (~9′), Extra Stamina (~10′) → Stamina Mastery (~17′), Grit (~11′) → Reactive Barrier (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Spirit Burn (~29′) · Ethereal Shift (~36′, Δ +4.1) · Cheat Death (~38′, Δ +6.1) · Diviner's Kevlar (~39′, Δ +5.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~22′) → Superior Cooldown (~26′). |
| Món mạnh thay thế | Spiritual Overflow (~36′, Δ +3.0) · Crippling Headshot (~39′, Δ +3.3) · Siphon Bullets (~40′, Δ +3.1) · Spellslinger (~41′, Δ +6.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~25′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~37′) · Spirit Shielding (~18′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~18′) · Debuff Reducer (~30′, Δ +1.7) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~9′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). 98% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~17′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). 89% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 90% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 90% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 82% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Biến Ảnh Đàn Dơi). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 100% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 99% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.1% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.1% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +5.5% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.0% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +6.3% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +1.7% so với món cùng giá mua cùng lúc.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **47.5%** số trận dùng build · thắng **45.2%** (+0.2 so với trung bình các lối) · 14 build, 640,502 trận

Món đặc trưng: **Spellbreaker**, **Debuff Reducer**, **Dispel Magic**, **Diviner's Kevlar**

Kỹ năng: `3 1 1 2 1 3 4 3 1 2 2 2 3 4 4` · nâng tối đa 1. Dù Khai Huyền Kết Liễu → 2. Biến Ảnh Đàn Dơi → 3. Nụ Hôn Ma Cà Rồng → 4. Huyết Dạ Câm Lặng

Đã loại (nhiều build có nhưng thắng kém): Cold Front (Δ −2.0), Healbane (Δ −3.4), Bullet Resilience (Δ −5.2), Spirit Resilience (Δ −2.4), Plated Armor (Δ −6.0), Weapon Shielding (Δ −2.0), Boundless Spirit (Δ −3.0), Slowing Hex (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Mystic Expansion (~9′, phù phép 1) · Extra Stamina (~10′) · Grit (~11′) | Mua lần lượt từ trái sang phải. Extra Stamina, Grit để trụ lane. Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~9′) · Tankbuster (~18′) · Spirit Shredder (~18′) · Spirit Shielding (~18′) · Dispel Magic (~18′) · Reactive Barrier (~21′) · Spirit Lifesteal (~25′, Δ +2.0) · Debuff Reducer (~30′, Δ +1.7) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~18′), Grit (~11′) → Reactive Barrier (~21′), Grit (~11′) → Spirit Shielding (~18′), Extra Spirit (~2′) → Improved Spirit (~9′). |
| Sức mạnh cuối trận (20′+) | Ethereal Shift (~36′, Δ +4.1) · Spiritual Overflow (~36′, Δ +3.0) · Spellbreaker (~37′) · Cheat Death (~38′, Δ +6.1) · Diviner's Kevlar (~39′, Δ +5.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′), Debuff Reducer (~30′) → Spellbreaker (~37′). |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +2.6) · Crippling Headshot (~39′, Δ +3.3) · Siphon Bullets (~40′, Δ +3.1) · Silencer (~42′, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~29′) · Toxic Bullets (~25′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Counterspell (~27′) · Witchmail (~40′, Δ +2.5) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~41′, Δ +1.7) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~9′ (nâng cấp không tốn thêm ô). 74% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). 70% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 74% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~18′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 74% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 96% người chơi lối này mua.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Grit mua trước đó. 70% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 74% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Mảnh của Spellbreaker: giữ lại, nâng lên Spellbreaker khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.1% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. Thắng +3.0% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Nâng từ Debuff Reducer mua trước đó. 100% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.1% so với món cùng giá mua cùng lúc. 67% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Thắng +5.5% so với món cùng giá mua cùng lúc. 95% người chơi lối này mua.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 74% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 60% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.7% so với món cùng giá mua cùng lúc.

</details>

## Mirage

Thắng chung **43.5%** (hạng 44/44) · 3 lối build

### 1. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **37.2%** số trận dùng build · thắng **43.2%** (−0.6 so với trung bình các lối) · 20 build, 155,123 trận

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Metal Skin (Δ −10.0), Unstoppable (Δ −4.3), Spirit Shielding (Δ −2.7), Plated Armor (Δ −4.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′) | Mua lần lượt từ trái sang phải. Mystic Regeneration để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3) · Mystic Vulnerability (~15′) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Weakening Headshot (~31′, Δ +5.1) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Diviner's Kevlar (~34′, Δ +6.2) · Inhibitor (~35′, Δ +2.7) · Silencer (~38′, Δ +4.4) · Crippling Headshot (~40′, Δ +4.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~13′) → Superior Cooldown (~25′), Weakening Headshot (~31′) → Crippling Headshot (~40′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Echo Shard (~35′, phù phép 2, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Glass Cannon (~38′, Δ +2.5) · Siphon Bullets (~38′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Counterspell (~22′) · Spirit Resilience (~28′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~38′) · Reactive Barrier (~26′) · Debuff Reducer (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 95% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 63% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 85% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 82% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 82% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 80% người chơi lối này mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 91% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~40′ (nâng cấp không tốn thêm ô). Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 98% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.2% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc. 88% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.4% so với món cùng giá mua cùng lúc. 86% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Echo Shard** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 2 (Lốc Cát). Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Glass Cannon** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 68% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 73% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 65% người chơi lối này mua.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 69% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **30.8%** số trận dùng build · thắng **43.5%** (−0.3 so với trung bình các lối) · 3 build, 128,387 trận

Món đặc trưng: **Diviner's Kevlar**

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Unstoppable (Δ −4.3), Plated Armor (Δ −4.4), Metal Skin (Δ −10.0), Spirit Shielding (Δ −2.7), Disarming Hex (Δ −4.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′) · Rusted Barrel (~7′, ⚠ Δ −1.9) · Opening Rounds (~8′) · Extra Stamina (~12′) · Grit (~20′) | Mua lần lượt từ trái sang phải. Extra Stamina, Grit để trụ lane. Opening Rounds, Mystic Regeneration, Rusted Barrel để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Suppressor (~9′) · Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Spirit Lifesteal (~25′, Δ +1.8) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~34′, Δ +6.2) · Inhibitor (~35′, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Silencer (~38′, Δ +4.4) · Siphon Bullets (~38′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Witchmail (~36′, Δ +2.8) · Crippling Headshot (~40′, Δ +4.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spirit Resilience (~28′) · Counterspell (~22′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~25′) · Divine Barrier (~38′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 100% người chơi lối này mua.
- **Rusted Barrel** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 85% người chơi lối này mua.
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). 100% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 100% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +6.2% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.6% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 100% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 85% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 3. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **28.6%** số trận dùng build · thắng **44.8%** (+0.9 so với trung bình các lối) · 14 build, 119,090 trận

Kỹ năng: `1 1 3 2 1 3 4 3 2 2 4 3 1 2 4` · nâng tối đa 3. Dấu Ấn Thần Đèn → 1. Bọ Hung Lửa → 2. Lốc Cát → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′) · Opening Rounds (~8′) | Mua lần lượt từ trái sang phải. Opening Rounds, Mystic Regeneration để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Suppressor (~9′) · Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3) · Mystic Vulnerability (~15′) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Spirit Lifesteal (~25′, Δ +1.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Diviner's Kevlar (~34′, Δ +6.2) · Spiritual Overflow (~36′, Δ +2.9) · Silencer (~38′, Δ +4.4) · Siphon Bullets (~38′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′), Compress Cooldown (~13′) → Superior Cooldown (~25′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Echo Shard (~35′, phù phép 2, Δ +2.7) · Inhibitor (~35′, Δ +2.7) · Spirit Burn (~38′, Δ +2.3) · Glass Cannon (~38′, Δ +2.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~40′, Δ +4.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~28′) · Indomitable (~38′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~25′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 96% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 67% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′).
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 89% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 91% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô).
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 98% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 97% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 92% người chơi lối này mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 96% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 98% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.2% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.4% so với món cùng giá mua cùng lúc. 90% người chơi lối này mua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.6% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Echo Shard** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 2 (Lốc Cát). Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Glass Cannon** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 96% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Mo & Krill

Thắng chung **48.5%** (hạng 25/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **73.7%** số trận dùng build · thắng **48.5%** (−0.1 so với trung bình các lối) · 25 build, 392,220 trận

Món đặc trưng: **Trophy Collector**, **Spirit Burn**, **Superior Duration**, **Scourge**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.4), Bullet Resilience (Δ −3.2), Decay (Δ −6.9), Plated Armor (Δ −2.8), Metal Skin (Δ −9.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Mystic Expansion (~6′, phù phép 1) · Quicksilver Reload (~7′, phù phép 1) · Sprint Boots (~8′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Mystic Burst, Mystic Expansion, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Cold Front (~11′) · Extra Health (~13′) · Torment Pulse (~15′) · Healbane (~15′) · Compress Cooldown (~19′, phù phép 1) · Warp Stone (~19′) · Duration Extender (~20′, phù phép 4) · Mystic Vulnerability (~24′, Δ +3.5) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~24′, Δ +1.5) · Scourge (~31′, Δ +2.3) · Escalating Exposure (~32′, Δ +2.5) · Spirit Burn (~36′, Δ +4.8) · Colossus (~38′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~24′), Extra Health (~13′) → Colossus (~38′), Mystic Vulnerability (~24′) → Escalating Exposure (~32′). |
| Món mạnh thay thế | Greater Expansion (~27′, Δ +2.4) · Refresher (~37′, Δ +2.5) · Cheat Death (~39′, Δ +3.2) · Vortex Web (~39′, Δ +2.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~25′) · Witchmail (~34′, Δ +1.5) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~34′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) · Unstoppable (~38′) · Divine Barrier (~34′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Chưa có món này thì Khinh Bỉ đánh nhẹ, hồi cũng ít. Nâng Khinh Bỉ hai cấp rồi mới thấy rõ, sau ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ cho vòng quét rộng ra, trúng cả mấy đứa tưởng đã đứng ngoài tầm. Giữ lại để lên Greater Expansion.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ: đánh đau hơn nên hồi nhiều hơn, lại nạp đầy đạn mỗi lần bấm. Cần ô đồ thì bán nó trước.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy để xoay lane, đi roam, kèm chút hồi máu đầu trận. Gặp đội nhiều làm chậm như Kelvin thì lên Enduring Speed sớm. Sau này lên Trophy Collector.
- **Extra Spirit** (Đi đường (0–10′)): AP rẻ để chạm mốc sức mạnh phép đầu. Độn Thổ ăn hệ số AP rất cao nên cộng bao nhiêu cũng thấy, hết ô thì bán.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Mỗi hỗ trợ hay hạ gục cộng thêm tầm kỹ năng, Khinh Bỉ cứ thế xa dần. Mua rồi thì phải có mặt mọi pha giao tranh để cộng dồn. Món riêng của lối AP, lối khác ít mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Bung lúc đang Độn Thổ hoặc đang xoay để làm chậm, giữ địch trong vùng trước khi trồi lên. Kèm Khinh Bỉ là bãi quái nhỏ sạch trong một nhịp.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Máu rẻ để trụ lane, nhất là lúc lane đang thua. Sau ghép lên Fortitude hoặc Colossus nên không phí.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương thụ động duy nhất của Mo, tự đánh hai đứa gần nhất. Đang giữ người bằng Liên Hoàn Chưởng nó vẫn đánh đều, cộng thêm sát thương.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Meta nhiều hồi máu thì gần như phải có. Trúng phép là địch hồi ít đi, hạ được đứa đang dính thì Mo hồi một cục máu to.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Khinh Bỉ, chiêu bấm nhiều nhất giữa các pha. Rẻ, lát nữa lên Superior Cooldown.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Món cơ động ngon nhất của Mo: lao tới để bắt người bằng Liên Hoàn Chưởng hoặc để chạy. Dùng lúc Độn Thổ còn leo lên được mái nhà thấp.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Liên Hoàn Chưởng để giữ người lâu hơn. Chỉ mua khi chắc sẽ lên Superior Duration, không thì bỏ qua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giảm kháng phép của địch, cả đội cùng ăn theo, có thể thay Extra Spirit. Sau nâng lên Escalating Exposure. Thắng nhiều hơn món cùng giá 3,5%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Kéo dài cả Độn Thổ, Phun Cát lẫn Liên Hoàn Chưởng. Độn Thổ lâu hơn là xoay được thêm vài nhịp, vừa đánh vừa trụ. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,5%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên chính mình rồi Độn Thổ chui vào giữa đám địch, hào quang đốt theo máu tối đa. Có thêm kháng phép và kháng hiệu ứng nên rất hợp Mo. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Mỗi lần dính phép là địch yếu kháng phép thêm. Torment Pulse với Liên Hoàn Chưởng đánh liên tục nên cộng dồn nhanh, giao tranh càng dài càng đau. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cuối trận chỉ cần trồi lên từ Độn Thổ rồi Khinh Bỉ là kích, đốt cả đám và cắt hồi máu. Đang đè địch thì bán Healbane để lấy món này. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bấm lên là to ra, lì hẳn, làm chậm đám xung quanh. Mua khi Mo là tank duy nhất hoặc tank kia hay chết sớm. Thắng nhiều hơn món cùng giá 3,8%.
- **Greater Expansion** (Món mạnh thay thế): Tăng tầm mọi thứ của Mo, kể cả Warp Stone và Scourge. Khinh Bỉ rộng hơn thì trúng nhiều người, hồi nhiều máu hơn. Thắng nhiều hơn món cùng giá 2,4%.
- **Refresher** (Món mạnh thay thế): Xong một phát Liên Hoàn Chưởng thì bấm để giữ thêm đứa nữa. Chỉ đáng mua khi đội đủ sát thương hạ cả hai. Thắng nhiều hơn món cùng giá 2,5%.
- **Cheat Death** (Món mạnh thay thế): Mua sớm nếu cứ bị dồn chết trước khi kịp chạy. Đợi nó kích rồi Độn Thổ thoát, hoặc gồng tiếp cho xong Liên Hoàn Chưởng. Thắng nhiều hơn món cùng giá 3,2%.
- **Vortex Web** (Món mạnh thay thế): Độn Thổ lao vào, ném lưới gom địch rồi xoay. Báo team trước để cả đội dồn vào đám bị gom. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Resilience** (Kháng phép): Kháng phép gốc rất cao khi tụt máu. Gặp đội nặng phép thì mua, nhưng địch có Tankbuster thì nó bị xuyên.
- **Witchmail** (Kháng phép): Bị đánh phép dồn dập là một kỹ năng ngẫu nhiên giảm hồi chiêu, nên cứ xả chiêu liên tục. Hợp khi đội địch toàn tướng gây phép đều tay. Thắng nhiều hơn món cùng giá 1,5%.
- **Indomitable** (Kháng phép): Bản rẻ của Unstoppable. Cuối trận gặp chuỗi khống chế dày kiểu Seven, Bebop, Lash thì lên.
- **Juggernaut** (Kháng đạn): Đội địch toàn súng như Haze, Wraith, Infernus, Mirage thì lên. Vẫn chưa đủ thì thêm Plated Armor.
- **Dispel Magic** (Giải khống chế): Unstoppable cho người nghèo: xóa sạch hiệu ứng bất lợi. Gặp Warden, Shiv, Infernus, Mirage thì rất đáng tiền.
- **Unstoppable** (Giải khống chế): Cuối trận bật trước khi Liên Hoàn Chưởng, vì lúc giữ người Mo đứng im và dễ bị ngắt. Đếm số chiêu khống chế bên địch rồi hẵng quyết.
- **Divine Barrier** (Giải khống chế): Xóa được hiệu ứng từ chiêu cuối của Pocket hay Wraith, thêm lá chắn. Gặp hai đứa đó thì mua, không thì vẫn dùng để cứu đồng đội.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **25.7%** số trận dùng build · thắng **48.9%** (+0.3 so với trung bình các lối) · 14 build, 136,779 trận

Món đặc trưng: **Enduring Speed**, **Enchanter's Emblem**, **Diviner's Kevlar**, **Juggernaut**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.2), Metal Skin (Δ −9.6), Plated Armor (Δ −2.8), Transcendent Cooldown (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Quicksilver Reload (~7′, phù phép 1) · Sprint Boots (~8′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Mystic Burst, Quicksilver Reload để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~6′, ⚠ Δ −1.9, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~11′) · Extra Health (~13′) · Torment Pulse (~15′) · Healbane (~15′) · Enchanter's Emblem (~16′) · Enduring Speed (~17′) · Warp Stone (~19′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Scourge (~31′, Δ +2.3) · Juggernaut (~34′) · Spirit Burn (~36′, Δ +4.8) · Diviner's Kevlar (~36′, Δ +1.8) · Colossus (~38′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~13′) → Colossus (~38′), Enduring Speed (~17′) → Juggernaut (~34′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Greater Expansion (~27′, Δ +2.4) · Escalating Exposure (~32′, Δ +2.5) · Refresher (~37′, Δ +2.5) · Cheat Death (~39′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Witchmail (~34′, Δ +1.5) · Spirit Resilience (~25′) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Divine Barrier (~34′) · Reactive Barrier (~23′) · Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Chưa có món này thì Khinh Bỉ đánh nhẹ, hồi cũng ít. Nâng Khinh Bỉ hai cấp rồi mới thấy rõ, sau ghép lên Tankbuster.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ: đánh đau hơn nên hồi nhiều hơn, lại nạp đầy đạn mỗi lần bấm. Cần ô đồ thì bán nó trước.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy để xoay lane, đi roam, kèm chút hồi máu đầu trận. Gặp đội nhiều làm chậm như Kelvin thì lên Enduring Speed sớm.
- **Monster Rounds** (Đi rừng & lên tiền): Bị cấu máu lúc đẩy lính hoặc muốn lao trụ thì mua đầu tiên. Lane êm thì để dành tiền cho đồ phép. Thường bán quanh phút 26. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Bung lúc đang Độn Thổ hoặc đang xoay để làm chậm, giữ địch trong vùng trước khi trồi lên. Kèm Khinh Bỉ là bãi quái nhỏ sạch trong một nhịp.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Máu rẻ để trụ lane, nhất là lúc lane đang thua. Sau ghép lên Fortitude hoặc Colossus nên không phí.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương thụ động duy nhất của Mo, tự đánh hai đứa gần nhất. Đang giữ người bằng Liên Hoàn Chưởng nó vẫn đánh đều, cộng thêm sát thương.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Meta nhiều hồi máu thì gần như phải có. Trúng phép là địch hồi ít đi, hạ được đứa đang dính thì Mo hồi một cục máu to.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Rẻ mà cho kháng phép, hồi máu, AP và giảm hồi chiêu khi còn khỏe. Đánh đội nặng phép thì mua sớm. Món riêng của lối Tank, lối khác ít mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giảm tác dụng làm chậm và thêm tốc chạy. Gặp Kelvin, Viscous thì mua sớm, sau lên Juggernaut. Món riêng của lối Tank, lối khác ít mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Món cơ động ngon nhất của Mo: lao tới để bắt người bằng Liên Hoàn Chưởng hoặc để chạy. Dùng lúc Độn Thổ còn leo lên được mái nhà thấp.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên chính mình rồi Độn Thổ chui vào giữa đám địch, hào quang đốt theo máu tối đa. Có thêm kháng phép và kháng hiệu ứng nên rất hợp Mo. Thắng nhiều hơn món cùng giá 2,3%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Đội địch toàn súng như Haze, Wraith, Infernus, Mirage thì lên. Vẫn chưa đủ thì thêm Plated Armor. Món riêng của lối Tank, lối khác ít mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cuối trận chỉ cần trồi lên từ Độn Thổ rồi Khinh Bỉ là kích, đốt cả đám và cắt hồi máu. Đang đè địch thì bán Healbane để lấy món này. Thắng nhiều hơn món cùng giá 4,8%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng Liên Hoàn Chưởng là có lá chắn và thêm AP, đứng giữ người trâu hơn. Rẻ hơn combo Unstoppable với Cheat Death nhưng yếu hơn. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bấm lên là to ra, lì hẳn, làm chậm đám xung quanh. Mua khi Mo là tank duy nhất hoặc tank kia hay chết sớm. Thắng nhiều hơn món cùng giá 3,8%.
- **Greater Expansion** (Món mạnh thay thế): Tăng tầm mọi thứ của Mo, kể cả Warp Stone và Scourge. Khinh Bỉ rộng hơn thì trúng nhiều người, hồi nhiều máu hơn. Thắng nhiều hơn món cùng giá 2,4%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi lần dính phép là địch yếu kháng phép thêm. Torment Pulse với Liên Hoàn Chưởng đánh liên tục nên cộng dồn nhanh, giao tranh càng dài càng đau. Thắng nhiều hơn món cùng giá 2,5%.
- **Refresher** (Món mạnh thay thế): Xong một phát Liên Hoàn Chưởng thì bấm để giữ thêm đứa nữa. Chỉ đáng mua khi đội đủ sát thương hạ cả hai. Thắng nhiều hơn món cùng giá 2,5%.
- **Cheat Death** (Món mạnh thay thế): Mua sớm nếu cứ bị dồn chết trước khi kịp chạy. Đợi nó kích rồi Độn Thổ thoát, hoặc gồng tiếp cho xong Liên Hoàn Chưởng. Thắng nhiều hơn món cùng giá 3,2%.
- **Witchmail** (Kháng phép): Bị đánh phép dồn dập là một kỹ năng ngẫu nhiên giảm hồi chiêu, nên cứ xả chiêu liên tục. Hợp khi đội địch toàn tướng gây phép đều tay. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Resilience** (Kháng phép): Kháng phép gốc rất cao khi tụt máu. Gặp đội nặng phép thì mua, nhưng địch có Tankbuster thì nó bị xuyên.
- **Indomitable** (Kháng phép): Bản rẻ của Unstoppable. Cuối trận gặp chuỗi khống chế dày kiểu Seven, Bebop, Lash thì lên.
- **Divine Barrier** (Giải khống chế): Xóa được hiệu ứng từ chiêu cuối của Pocket hay Wraith, thêm lá chắn. Gặp hai đứa đó thì mua, không thì vẫn dùng để cứu đồng đội.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn ngay. Đỡ được pha húc của Abrams; gặp Bebop thì ít cần vì bị kéo vẫn Độn Thổ thoát được.
- **Dispel Magic** (Giải khống chế): Unstoppable cho người nghèo: xóa sạch hiệu ứng bất lợi. Gặp Warden, Shiv, Infernus, Mirage thì rất đáng tiền.

</details>

## Nurse Harrow

Thắng chung **51.4%** (hạng 15/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **58.6%** số trận dùng build · thắng **51.4%** (+0.4 so với trung bình các lối) · 26 build, 452,204 trận

Món đặc trưng: **Improved Spirit**, **Silencer**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −7.0), Rebuttal (Δ −2.5), Healing Tempo (Δ −2.3), Rescue Beam (Δ −2.1), Disarming Hex (Δ −9.1), Slowing Hex (Δ −3.9), Decay (Δ −3.2), Knockdown (Δ −4.9), Silence Wave (Δ −4.4), Dispel Magic (Δ −4.0), Counterspell (Δ −4.2), Cursed Relic (Δ −6.8), Transcendent Cooldown (Δ −2.5), Active Reload (Δ −2.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~3′, ⚠ Δ −1.6, bán sau) · Extended Magazine (~5′) · Extra Stamina (~8′) · Extra Spirit (~11′) · Extra Charge (~12′) · Grit (~15′, Δ +1.5) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Stamina, Grit để trụ lane. Extended Magazine, Extra Spirit, Extra Charge để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Arcane Surge (~12′) · Quicksilver Reload (~14′, phù phép 1) · Improved Spirit (~18′) · Toxic Bullets (~19′) · Duration Extender (~20′, phù phép 4, Δ +2.0) · Spirit Lifesteal (~24′, Δ +2.9) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~5′) → Titanic Magazine (~9′), Extra Stamina (~8′) → Arcane Surge (~12′), Extra Spirit (~11′) → Improved Spirit (~18′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Cheat Death (~32′, Δ +2.8) · Spiritual Overflow (~35′, Δ +2.6) · Scourge (~36′, Δ +4.2) · Silencer (~39′, Δ +3.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~25′), Spirit Lifesteal (~24′) → Spiritual Overflow (~35′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Blood Tribute (~25′, Δ +2.7) · Spirit Burn (~31′, Δ +5.6) · Ethereal Shift (~34′, Δ +3.6) · Diviner's Kevlar (~38′, Δ +4.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′) · Healbane (~16′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~17′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~24′, Δ +3.5) · Unstoppable (~34′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 70% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~18′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 64% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 99% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 76% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). 76% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Spirit mua trước đó. 67% người chơi lối này mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 76% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Nỗi Kinh Hoàng Rình Rập). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.4% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +2.8% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. Thắng +2.6% so với món cùng giá mua cùng lúc. 70% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +3.1% so với món cùng giá mua cùng lúc. 62% người chơi lối này mua.
- **Blood Tribute** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +5.6% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. 63% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 65% người chơi lối này mua.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **30.3%** số trận dùng build · thắng **50.7%** (−0.3 so với trung bình các lối) · 6 build, 233,949 trận

Món đặc trưng: **Spiritual Overflow**, **Spirit Burn**

Kỹ năng: `1 1 3 2 1 3 4 1 3 2 3 2 2 4 4` · nâng tối đa 1. Phác Đồ Rút Máu → 3. Mũi Tiêm Hồi Phục → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Healing Tempo (Δ −2.3), Counterspell (Δ −4.2), Dispel Magic (Δ −4.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~4′, bán sau) · Extended Magazine (~5′) · Extra Stamina (~8′) · Mystic Expansion (~10′, phù phép 1) · Rapid Rounds (~11′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Restorative Shot, Extended Magazine, Rapid Rounds, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Kinetic Dash (~10′) · Arcane Surge (~12′) · Healing Booster (~13′) · Toxic Bullets (~19′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Spirit Lifesteal (~24′, Δ +2.9) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~8′) → Arcane Surge (~12′), Extended Magazine (~5′) → Titanic Magazine (~9′), Extra Stamina (~8′) → Kinetic Dash (~10′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Spirit Burn (~31′, Δ +5.6) · Cheat Death (~32′, Δ +2.8) · Spiritual Overflow (~35′, Δ +2.6) · Diviner's Kevlar (~38′, Δ +4.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~24′) → Spiritual Overflow (~35′), Duration Extender (~20′) → Superior Duration (~25′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Magic Carpet (~30′, Δ +3.8) · Lightning Scroll (~35′, Δ +2.9) · Scourge (~36′, Δ +4.2) · Silencer (~39′, Δ +3.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +3.1) · Healbane (~16′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~17′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~34′) · Debuff Reducer (~24′, Δ +3.5) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~31′). 89% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Kinetic Dash: giữ lại, nâng lên Kinetic Dash khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). 99% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 100% người chơi lối này mua.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 100% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 99% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 90% người chơi lối này mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Hơi Thuốc Quỷ Ám). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc. 99% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Thắng +5.6% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +2.8% so với món cùng giá mua cùng lúc. 88% người chơi lối này mua.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Nâng từ Spirit Lifesteal mua trước đó. Thắng +2.6% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Magic Carpet** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Lightning Scroll** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.1% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 97% người chơi lối này mua.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 77% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **9.6%** số trận dùng build · thắng **50.1%** (−0.9 so với trung bình các lối) · 7 build, 74,151 trận

Món đặc trưng: **Diviner's Kevlar**, **Compress Cooldown**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): High-Velocity Rounds (Δ −2.3), Healing Tempo (Δ −2.3), Plated Armor (Δ −6.4), Transcendent Cooldown (Δ −2.5), Counterspell (Δ −4.2), Dispel Magic (Δ −4.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~4′, bán sau) · Extended Magazine (~5′) · Extra Stamina (~8′) · Mystic Expansion (~10′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Restorative Shot, Extended Magazine, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Kinetic Dash (~10′) · Arcane Surge (~12′) · Healing Booster (~13′) · Quicksilver Reload (~14′, phù phép 1) · Improved Spirit (~18′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Compress Cooldown (~20′, phù phép 1) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~5′) → Titanic Magazine (~9′), Extra Stamina (~8′) → Kinetic Dash (~10′), Extra Stamina (~8′) → Arcane Surge (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Superior Cooldown (~25′) · Cheat Death (~32′, Δ +2.8) · Boundless Spirit (~33′) · Diviner's Kevlar (~38′, Δ +4.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~25′), Compress Cooldown (~20′) → Superior Cooldown (~25′), Improved Spirit (~18′) → Boundless Spirit (~33′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Spirit Burn (~31′, Δ +5.6) · Ethereal Shift (~34′, Δ +3.6) · Scourge (~36′, Δ +4.2) · Mystic Reverb (~36′, Δ +3.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~19′) · Healbane (~16′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spellbreaker (~36′, ⚠ Δ −1.6) · Witchmail (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.5) · Reactive Barrier (~22′) · Unstoppable (~34′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~31′). 65% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). 77% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 100% người chơi lối này mua.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 85% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 68% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 100% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). 78% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Boundless Spirit: giữ lại, nâng lên Boundless Spirit khoảng ~33′ (nâng cấp không tốn thêm ô).
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Hơi Thuốc Quỷ Ám). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). 95% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.4% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 98% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +2.8% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Improved Spirit mua trước đó. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +4.8% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +5.6% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 73% người chơi lối này mua.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 76% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 76% người chơi lối này mua.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

## Paradox

Thắng chung **46.8%** (hạng 33/44) · 3 lối build

### 1. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **73.4%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 22 build, 862,579 trận

Kỹ năng: `3 3 1 1 2 4 4 3 3 4 2 2 1 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 2. Tường Thời Gian → 1. Lựu Đạn Xung → 4. Nghịch Lý Tráo Đổi

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Rebuttal (Δ −2.9), Transcendent Cooldown (Δ −2.1), Spirit Shielding (Δ −3.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · High-Velocity Rounds (~5′) · Opening Rounds (~8′) · Mystic Burst (~12′) · Extra Health (~13′) | Mua lần lượt từ trái sang phải. Extra Health để trụ lane. Restorative Shot, High-Velocity Rounds, Opening Rounds, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Battle Vest (~11′) · Fortitude (~18′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 3) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~5′) → Express Shot (~20′), Mystic Burst (~12′) → Tankbuster (~20′), Extra Health (~13′) → Fortitude (~18′). |
| Sức mạnh cuối trận (20′+) | Hollow Point (~24′) · Superior Cooldown (~27′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Lucky Shot (~41′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~21′) → Superior Cooldown (~27′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Divine Barrier (~40′, Δ +3.4) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~39′) · Counterspell (~26′) · Spellbreaker (~40′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~34′). 93% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Express Shot: giữ lại, nâng lên Express Shot khoảng ~20′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 63% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô). 86% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~18′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 88% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 88% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 85% người chơi lối này mua.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 100% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Súng Tỉa Động Năng). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~27′ (nâng cấp không tốn thêm ô). 84% người chơi lối này mua.
- **Hollow Point** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. 94% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 98% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 65% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 73% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 74% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **18.3%** số trận dùng build · thắng **46.4%** (−0.7 so với trung bình các lối) · 14 build, 214,903 trận

Kỹ năng: `1 1 3 3 2 3 4 2 2 4 4 3 4 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian → 1. Lựu Đạn Xung

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Transcendent Cooldown (Δ −2.1), Echo Shard (Δ −2.2), Healbane (Δ −3.8), Rebuttal (Δ −2.9), Spirit Shielding (Δ −3.1), Metal Skin (Δ −9.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · High-Velocity Rounds (~5′) · Opening Rounds (~8′) · Sprint Boots (~13′) · Extra Stamina (~15′) | Mua lần lượt từ trái sang phải. Sprint Boots, Extra Stamina để trụ lane. Restorative Shot, High-Velocity Rounds, Opening Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Mystic Burst (~12′) · Sharpshooter (~12′, ⚠ Δ −1.6) · Duration Extender (~16′, phù phép 1) · Slowing Hex (~17′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 3) · Guardian Ward (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~5′) → Express Shot (~20′), Mystic Burst (~12′) → Tankbuster (~20′), Long Range (~8′) → Sharpshooter (~12′), High-Velocity Rounds (~5′) → Sharpshooter (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +2.2) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Divine Barrier (~40′, Δ +3.4) · Spellslinger (~45′, Δ +7.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~21′) → Divine Barrier (~40′), Duration Extender (~16′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +3.8) · Escalating Exposure (~36′, Δ +2.2) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~40′) · Witchmail (~41′, Δ +2.2) · Indomitable (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) · Juggernaut (~38′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~34′).
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Sharpshooter: giữ lại, nâng lên Sharpshooter khoảng ~12′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Sharpshooter: giữ lại, nâng lên Sharpshooter khoảng ~12′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Mystic Burst** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 80% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Xung). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 81% người chơi lối này mua.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 78% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 75% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Súng Tỉa Động Năng). 63% người chơi lối này mua.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Divine Barrier: giữ lại, nâng lên Divine Barrier khoảng ~40′ (nâng cấp không tốn thêm ô).
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc. 83% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 81% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Guardian Ward mua trước đó. Thắng +3.4% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +7.4% so với món cùng giá mua cùng lúc.
- **Magic Carpet** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 73% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 3. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **7.3%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 1 build, 86,311 trận

Món đặc trưng: **Colossus**, **Mystic Slow**, **Enchanter's Emblem**, **Cold Front**

Kỹ năng: `1 1 3 2 1 3 4 3 4 4 2 2 1 3 4` · nâng tối đa 1. Lựu Đạn Xung → 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.2), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −6.1), Silence Wave (Δ −7.0), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Healbane (Δ −3.8), Decay (Δ −10.1), Toxic Bullets (Δ −3.7), Return Fire (Δ −11.1), Metal Skin (Δ −9.4), Echo Shard (Δ −2.2), Stalker (Δ −3.5), Capacitor (Δ −3.9), Spirit Strike (Δ −4.0), Extra Charge (Δ −4.4), Rusted Barrel (Δ −6.9), Suppressor (Δ −3.8), Melee Lifesteal (Δ −3.0), Spirit Shielding (Δ −3.1), Weapon Shielding (Δ −6.1), Bullet Resilience (Δ −4.9), Rescue Beam (Δ −5.8), Plated Armor (Δ −5.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~5′) · Close Quarters (~5′, bán sau) · Mystic Expansion (~12′) · Mystic Burst (~12′) · Grit (~19′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Close Quarters, Mystic Expansion, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Health (~13′) · Duration Extender (~16′, phù phép 1) · Cold Front (~16′) · Enchanter's Emblem (~16′) · Compress Cooldown (~21′, phù phép 4) · Alchemical Fire (~21′) · Guardian Ward (~21′) · Mystic Slow (~21′, Δ +1.8) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~37′, Δ +6.0) · Colossus (~39′, Δ +3.5) · Divine Barrier (~40′, Δ +3.4) · Lucky Shot (~41′, Δ +4.6) · Cheat Death (~44′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~13′) → Colossus (~39′), Guardian Ward (~21′) → Divine Barrier (~40′). Hết ô thì bán theo thứ tự: Close Quarters. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Siphon Bullets (~41′, Δ +3.2) · Silencer (~42′, Δ +3.3) · Ethereal Shift (~42′, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) · Inhibitor (~42′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spellbreaker (~40′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~11′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′) · Reactive Barrier (~26′) · Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 100% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 100% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 100% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 100% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~39′ (nâng cấp không tốn thêm ô).
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Xung). 100% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Nghịch Lý Tráo Đổi). 100% người chơi lối này mua.
- **Alchemical Fire** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 100% người chơi lối này mua.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Divine Barrier: giữ lại, nâng lên Divine Barrier khoảng ~40′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Thắng +1.8% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Extra Health mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Guardian Ward mua trước đó. Thắng +3.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.6% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.2% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 100% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 100% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 100% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.

</details>

## Pocket

Thắng chung **44.4%** (hạng 43/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Burst thì ít đồ trâu, dồn hết vào sát thương, nhớ đứng chỗ an toàn.*  
Chiếm **45.5%** số trận dùng build · thắng **43.7%** (−0.3 so với trung bình các lối) · 18 build, 308,290 trận

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Battle Vest (Δ −2.3), Cultist Sacrifice (Δ −2.8), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Extra Regen (~3′, bán sau) · Mystic Burst (~4′) · Close Quarters (~7′, bán sau) · Mystic Expansion (~15′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Restorative Shot, Close Quarters, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~17′, phù phép 2) · Tankbuster (~19′) · Warp Stone (~19′) · Majestic Leap (~20′) · Duration Extender (~21′, phù phép 2) · Superior Cooldown (~22′) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~17′) → Superior Cooldown (~22′), Mystic Burst (~4′) → Tankbuster (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′) · Greater Expansion (~27′, Δ +2.0) · Ethereal Shift (~35′, Δ +3.9) · Diviner's Kevlar (~38′, Δ +4.2) · Cheat Death (~38′, Δ +5.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~15′) → Greater Expansion (~27′), Duration Extender (~21′) → Superior Duration (~25′). Hết ô thì bán theo thứ tự: Close Quarters, Restorative Shot, Extra Regen. |
| Món mạnh thay thế | Spiritual Overflow (~37′, Δ +3.2) · Indomitable (~39′, Δ +2.0) · Divine Barrier (~41′, Δ +2.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~28′, ⚠ Δ −1.9) · Crippling Headshot (~39′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~28′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~25′) · Dispel Magic (~24′) · Debuff Reducer (~31′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′).
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 68% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Mưa Đạn). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~27′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 97% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~22′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 96% người chơi lối này mua.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 81% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). 81% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. 100% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. 97% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc. 99% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.9% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +5.4% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 100% người chơi lối này mua.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~39′ (nâng cấp không tốn thêm ô).
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **54.3%** số trận dùng build · thắng **44.2%** (+0.2 so với trung bình các lối) · 21 build, 367,944 trận

Món đặc trưng: **Enchanter's Emblem**

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.8), Battle Vest (Δ −2.3), Spirit Shielding (Δ −2.3), Metal Skin (Δ −11.9), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4), Unstoppable (Δ −2.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Extra Regen (~3′, bán sau) · Mystic Burst (~4′) · Mystic Expansion (~15′, phù phép 1) · Grit (~19′, Δ +2.0) | Mua lần lượt từ trái sang phải. Extra Regen, Grit để trụ lane. Restorative Shot, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Compress Cooldown (~17′, phù phép 2) · Tankbuster (~19′) · Warp Stone (~19′) · Majestic Leap (~20′) · Duration Extender (~21′, phù phép 2) · Superior Cooldown (~22′) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~19′), Compress Cooldown (~17′) → Superior Cooldown (~22′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′) · Greater Expansion (~27′, Δ +2.0) · Ethereal Shift (~35′, Δ +3.9) · Diviner's Kevlar (~38′, Δ +4.2) · Cheat Death (~38′, Δ +5.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~25′), Mystic Expansion (~15′) → Greater Expansion (~27′). Hết ô thì bán theo thứ tự: Restorative Shot, Extra Regen. |
| Món mạnh thay thế | Torment Pulse (~26′, Δ +3.4) · Phantom Strike (~36′, Δ +2.8) · Spiritual Overflow (~37′, Δ +3.2) · Indomitable (~39′, Δ +2.0) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~39′) · Spirit Burn (~28′, ⚠ Δ −1.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~40′, Δ +2.7) · Spellbreaker (~38′) · Counterspell (~28′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~25′) · Dispel Magic (~24′) · Divine Barrier (~41′, Δ +2.3) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 73% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 65% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Mưa Đạn). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~27′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 69% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. 84% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~22′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 99% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 87% người chơi lối này mua.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 99% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). 80% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. 88% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. 99% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc. 88% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.9% so với món cùng giá mua cùng lúc. 95% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.2% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +5.4% so với món cùng giá mua cùng lúc. 83% người chơi lối này mua.
- **Torment Pulse** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Phantom Strike** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 88% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 63% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~39′ (nâng cấp không tốn thêm ô). 79% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 96% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +2.3% so với món cùng giá mua cùng lúc.

</details>

## Rat King

Thắng chung **54.8%** (hạng 7/44) · 3 lối build

### 1. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **65.2%** số trận dùng build · thắng **55.6%** (+0.6 so với trung bình các lối) · 29 build, 876,599 trận

Kỹ năng: `1 1 3 2 1 3 4 3 2 3 2 1 2 4 4` · nâng tối đa 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu → 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm!

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.6), Plated Armor (Δ −2.1), Healbane (Δ −3.8), Counterspell (Δ −3.3), Bullet Resilience (Δ −3.9), Metal Skin (Δ −10.1), Return Fire (Δ −2.7), Unstoppable (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′) · Extra Regen (~6′, bán sau) · Extra Health (~7′) · Opening Rounds (~8′) · Rapid Rounds (~9′) · Sprint Boots (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~12′) · Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Mystic Expansion (~13′) → Ballistic Enchantment (~21′), Sprint Boots (~9′) → Enduring Speed (~15′), Extra Health (~7′) → Fortitude (~16′), Rapid Rounds (~9′) → Swift Striker (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′, Δ +1.9) · Spirit Resilience (~26′) · Siphon Bullets (~32′) · Spellslinger (~34′, Δ +2.8) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~19′) → Superior Cooldown (~25′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Hollow Point (~27′, Δ +4.2) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′) · Spellbreaker (~36′, ⚠ Δ −1.5) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Divine Barrier (~38′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 86% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 73% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~16′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 84% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 80% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 68% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~23′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 90% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 95% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 74% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó. 90% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 98% người chơi lối này mua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. 95% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.8% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Nâng từ Mystic Expansion mua trước đó. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Hollow Point** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 60% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. 69% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.5% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 71% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 86% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 66% người chơi lối này mua.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **17.5%** số trận dùng build · thắng **53.9%** (−1.2 so với trung bình các lối) · 5 build, 235,615 trận

Món đặc trưng: **Battle Vest**

Kỹ năng: `1 1 2 3 1 3 4 3 2 2 2 4 4 4 3` · nâng tối đa 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm! → 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Spirit Shielding (Δ −3.5), Cultist Sacrifice (Δ −2.6), Return Fire (Δ −2.7), Healbane (Δ −3.8), Rebuttal (Δ −3.2), Metal Skin (Δ −10.1), Bullet Resilience (Δ −3.9), Counterspell (Δ −3.3), Unstoppable (Δ −2.7), Plated Armor (Δ −2.1), Escalating Exposure (Δ −3.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′) · Extra Regen (~6′, bán sau) · Extra Health (~7′) · Opening Rounds (~8′) · Sprint Boots (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 4, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~9′) → Enduring Speed (~15′), Extra Health (~7′) → Fortitude (~16′), Mystic Expansion (~13′) → Ballistic Enchantment (~21′). |
| Sức mạnh cuối trận (20′+) | Berserker (~23′) · Superior Cooldown (~25′, Δ +1.9) · Spellslinger (~34′, Δ +2.8) · Colossus (~35′) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~19′) → Superior Cooldown (~25′), Extra Health (~7′) → Colossus (~35′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Mystic Reverb (~33′, phù phép 1, Δ +3.5) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′) · Spirit Burn (~37′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′) · Spirit Resilience (~26′) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~23′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 82% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 97% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~35′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô). 79% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 76% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~23′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. 97% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 100% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 100% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Chuột Quốc Muôn Năm!). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. 100% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.8% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. 100% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.2% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Nâng từ Mystic Expansion mua trước đó. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **17.3%** số trận dùng build · thắng **54.0%** (−1.0 so với trung bình các lối) · 6 build, 232,289 trận

Món đặc trưng: **Swift Striker**

Kỹ năng: `3 3 1 2 3 1 4 2 2 2 4 3 4 4 1` · nâng tối đa 2. Bầy Chuột → 3. Giáp Chuột Hoàng Gia → 4. Chuột Quốc Muôn Năm! → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.1), Counterspell (Δ −3.3), Cultist Sacrifice (Δ −2.6), Enchanter's Emblem (Δ −2.3), Metal Skin (Δ −10.1), Unstoppable (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′) · Close Quarters (~7′) · Extra Health (~7′) · Opening Rounds (~8′) · Rapid Rounds (~9′) · Extended Magazine (~9′) · Sprint Boots (~9′) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Close Quarters, Opening Rounds, Rapid Rounds, Extended Magazine để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~12′) · Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Enduring Speed (~15′) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 3, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~9′) → Swift Striker (~12′), Extra Health (~7′) → Fortitude (~16′), Sprint Boots (~9′) → Enduring Speed (~15′), Mystic Expansion (~13′) → Ballistic Enchantment (~21′). |
| Sức mạnh cuối trận (20′+) | Berserker (~23′) · Superior Cooldown (~25′, Δ +1.9) · Spellslinger (~34′, Δ +2.8) · Colossus (~35′) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~7′) → Colossus (~35′), Compress Cooldown (~19′) → Superior Cooldown (~25′). |
| Món mạnh thay thế | Hunter's Aura (~25′, Δ +2.1) · Heroic Aura (~25′, Δ +2.3) · Warp Stone (~28′, Δ +2.2) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′) · Spirit Resilience (~26′) · Spellbreaker (~36′, ⚠ Δ −1.5) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~13′) · Juggernaut (~31′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Dispel Magic (~28′, ⚠ Δ −2.0) · Reactive Barrier (~23′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 60% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 77% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~35′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 97% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 62% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 100% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Rapid Rounds mua trước đó. 98% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Ballistic Enchantment: giữ lại, nâng lên Ballistic Enchantment khoảng ~21′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 79% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 98% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 79% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Giáp Chuột Hoàng Gia). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó. 62% người chơi lối này mua.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. 99% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.8% so với món cùng giá mua cùng lúc. 60% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. 96% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.2% so với món cùng giá mua cùng lúc. 75% người chơi lối này mua.
- **Hunter's Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Warp Stone** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 77% người chơi lối này mua.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. 79% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 77% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.5% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 98% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 75% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −2.0% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 77% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Shiv

Thắng chung **45.9%** (hạng 37/44) · 2 lối build

### 1. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **73.7%** số trận dùng build · thắng **45.5%** (−0.0 so với trung bình các lối) · 24 build, 812,875 trận

Món đặc trưng: **Spirit Resilience**, **Juggernaut**, **Cold Front**, **Battle Vest**

Kỹ năng: `1 1 2 3 1 4 1 4 4 2 2 2 4 3 3` · nâng tối đa 1. Dao Găm Răng Cưa → 2. Lướt Chém → 4. Đòn Kết Liễu → 3. Trì Hoãn Sát Thương

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −9.6), Arctic Blast (Δ −2.1), Plated Armor (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Close Quarters (~5′, bán sau) · Extra Charge (~5′) · Mystic Burst (~7′, Δ +1.8) | Mua lần lượt từ trái sang phải. Restorative Shot, Close Quarters, Extra Charge, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′, ⚠ Δ −1.9) · Cold Front (~11′) · Enchanter's Emblem (~12′) · Healbane (~13′) · Torment Pulse (~21′, Δ +1.7) · Dispel Magic (~22′) · Enduring Speed (~23′, Δ +2.0) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Ethereal Shift (~35′, Δ +3.5) · Juggernaut (~35′) · Witchmail (~36′, Δ +2.7) · Frenzy (~38′, Δ +3.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~23′) → Juggernaut (~35′). Hết ô thì bán theo thứ tự: Monster Rounds, Close Quarters, Restorative Shot. |
| Món mạnh thay thế | Greater Expansion (~32′, Δ +6.0) · Spirit Burn (~39′, Δ +4.2) · Scourge (~39′, Δ +4.4) · Divine Barrier (~41′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~39′, Δ +2.5) · Decay (~15′) · Inhibitor (~41′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~24′) · Spellbreaker (~36′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Bullet Resilience (~29′) · Weapon Shielding (~16′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.3) · Unstoppable (~37′) · Reactive Barrier (~23′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 75% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′).
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 74% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 86% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 67% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 99% người chơi lối này mua.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 98% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Juggernaut: giữ lại, nâng lên Juggernaut khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.5% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Chống sát thương súng — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Enduring Speed mua trước đó. 78% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.7% so với món cùng giá mua cùng lúc. 67% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +6.0% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Decay** (Chống hồi máu): Khắc chế hồi máu: giảm 55% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 60% người chơi lối này mua.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 82% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 75% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. 74% người chơi lối này mua.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 73% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **19.6%** số trận dùng build · thắng **45.7%** (+0.2 so với trung bình các lối) · 13 build, 216,080 trận

Món đặc trưng: **Scourge**, **Compress Cooldown**, **Greater Expansion**, **Mystic Vulnerability**

Kỹ năng: `1 1 2 3 1 4 1 4 4 2 2 2 4 3 3` · nâng tối đa 1. Dao Găm Răng Cưa → 2. Lướt Chém → 4. Đòn Kết Liễu → 3. Trì Hoãn Sát Thương

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.0), Arctic Blast (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Close Quarters (~5′, bán sau) · Extra Charge (~5′) · Mystic Regeneration (~6′) | Mua lần lượt từ trái sang phải. Restorative Shot, Close Quarters, Extra Charge, Mystic Regeneration để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~12′) · Healbane (~13′) · Mystic Vulnerability (~16′) · Mystic Expansion (~19′, phù phép 2, Δ +1.5) · Compress Cooldown (~21′, phù phép 1, Δ +1.6) · Torment Pulse (~21′, Δ +1.7) · Dispel Magic (~22′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~32′, Δ +6.0) · Mystic Reverb (~32′, phù phép 2, Δ +2.8) · Ethereal Shift (~35′, Δ +3.5) · Witchmail (~36′, Δ +2.7) · Scourge (~39′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~19′) → Greater Expansion (~32′). Hết ô thì bán theo thứ tự: Close Quarters, Restorative Shot. |
| Món mạnh thay thế | Superior Cooldown (~26′, Δ +2.5) · Frenzy (~38′, Δ +3.5) · Spirit Burn (~39′, Δ +4.2) · Divine Barrier (~41′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Decay (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~24′) · Spellbreaker (~36′) · Spirit Resilience (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) · Battle Vest (~9′, ⚠ Δ −1.9) · Bullet Resilience (~29′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.3) · Unstoppable (~37′) · Reactive Barrier (~23′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 90% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 97% người chơi lối này mua.
- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 89% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 94% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. 92% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Lướt Chém). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~32′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 1 (Dao Găm Răng Cưa). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Thắng +1.7% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 86% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Mystic Expansion mua trước đó. Thắng +6.0% so với món cùng giá mua cùng lúc. 60% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 2 (Lướt Chém). Thắng +2.8% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.5% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.7% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +4.4% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Superior Cooldown** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Nâng từ Compress Cooldown mua trước đó. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Decay** (Chống hồi máu): Khắc chế hồi máu: giảm 55% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 83% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 84% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 81% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 84% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Silver

Thắng chung **46.6%** (hạng 35/44) · 3 lối build

### 1. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **67.1%** số trận dùng build · thắng **46.7%** (−0.1 so với trung bình các lối) · 19 build, 677,260 trận

Kỹ năng: `1 1 2 3 1 2 4 4 2 4 4 1 2 3 3` · nâng tối đa 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 2. Cú Đá Bốt → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −8.6), Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Stalker (~8′) · Grit (~9′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Grit để trụ lane. Restorative Shot, Close Quarters, Stalker để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~13′) · Slowing Bullets (~14′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Weighted Shots (~20′) · Duration Extender (~21′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Slowing Bullets (~14′) → Weighted Shots (~20′), Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Spirit Resilience (~26′) · Superior Duration (~26′, Δ +3.3) · Frenzy (~33′, Δ +2.6) · Silencer (~36′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Superior Cooldown (~29′, Δ +3.4) · Heroic Aura (~30′, Δ +2.9) · Spellslinger (~35′, Δ +3.4) · Ricochet (~35′, Δ +2.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′, Δ +2.1) · Toxic Bullets (~26′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~35′) · Spirit Shielding (~15′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~34′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.2) · Dispel Magic (~26′) · Unstoppable (~32′, ⚠ Δ −1.9) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 87% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 75% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~18′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 76% người chơi lối này mua.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Weighted Shots: giữ lại, nâng lên Weighted Shots khoảng ~20′ (nâng cấp không tốn thêm ô). 66% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Close Quarters mua trước đó. 74% người chơi lối này mua.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 100% người chơi lối này mua.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Slowing Bullets mua trước đó. 94% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Lời Nguyền Người Sói). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.3% so với món cùng giá mua cùng lúc. 97% người chơi lối này mua.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 83% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.4% so với món cùng giá mua cùng lúc. 62% người chơi lối này mua.
- **Superior Cooldown** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Ricochet** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 70% người chơi lối này mua.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. 60% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 60% người chơi lối này mua.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.2% so với món cùng giá mua cùng lúc. 83% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 72% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 85% người chơi lối này mua.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **20.0%** số trận dùng build · thắng **46.5%** (−0.3 so với trung bình các lối) · 18 build, 201,625 trận

Món đặc trưng: **Bullet Resist Shredder**, **Spellslinger**, **Spirit Shielding**

Kỹ năng: `1 1 2 3 1 4 4 4 2 2 2 4 1 3 3` · nâng tối đa 2. Cú Đá Bốt → 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Mystic Shot (Δ −2.3), Arctic Blast (Δ −3.7), Metal Skin (Δ −8.6), Vampiric Burst (Δ −4.8), Cursed Relic (Δ −7.8), Torment Pulse (Δ −2.1), Bullet Lifesteal (Δ −2.6), Crushing Fists (Δ −2.9), Restorative Locket (Δ −2.0), Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Stalker (~8′) · Grit (~9′) · Spirit Strike (~10′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Grit để trụ lane. Restorative Shot, Close Quarters, Stalker, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Spirit Shielding (~15′) · Slowing Hex (~15′) · Bullet Resist Shredder (~17′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Duration Extender (~21′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Grit (~9′) → Spirit Shielding (~15′), Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Superior Duration (~26′, Δ +3.3) · Blood Tribute (~29′, Δ +5.1) · Spellslinger (~35′, Δ +3.4) · Silencer (~36′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Greater Expansion (~28′, Δ +4.7) · Superior Cooldown (~29′, Δ +3.4) · Frenzy (~33′, Δ +2.6) · Inhibitor (~37′, Δ +2.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′) · Spirit Burn (~37′, Δ +1.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~26′) · Counterspell (~26′) · Spellbreaker (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~34′) · Battle Vest (~13′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.2) · Dispel Magic (~26′) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 80% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~18′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 77% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Grit mua trước đó. 100% người chơi lối này mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 85% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. 81% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 87% người chơi lối này mua.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Close Quarters mua trước đó. 99% người chơi lối này mua.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 94% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Lời Nguyền Người Sói). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.3% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +3.3% so với món cùng giá mua cùng lúc. 81% người chơi lối này mua.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 78% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 76% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 77% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 82% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 64% người chơi lối này mua.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 73% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 73% người chơi lối này mua.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **11.6%** số trận dùng build · thắng **48.3%** (+1.5 so với trung bình các lối) · 2 build, 117,282 trận

Món đặc trưng: **Superior Cooldown**, **Heroic Aura**, **Duration Extender**, **Silencer**

Kỹ năng: `1 1 2 3 1 2 4 4 2 4 4 1 2 3 3` · nâng tối đa 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 2. Cú Đá Bốt → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Stalker (~8′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Close Quarters, Stalker để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Slowing Bullets (~14′) · Slowing Hex (~15′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Weighted Shots (~20′) · Duration Extender (~21′, phù phép 4, Δ +2.8) · Compress Cooldown (~23′, Δ +2.4) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Slowing Bullets (~14′) → Weighted Shots (~20′), Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Superior Duration (~26′, Δ +3.3) · Superior Cooldown (~29′, Δ +3.4) · Heroic Aura (~30′, Δ +2.9) · Silencer (~36′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~23′) → Superior Cooldown (~29′), Duration Extender (~21′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Blood Tribute (~29′, Δ +5.1) · Frenzy (~33′, Δ +2.6) · Inhibitor (~37′, Δ +2.1) · Scourge (~39′, Δ +2.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~26′) · Witchmail (~37′) · Spirit Shielding (~15′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~34′) · Battle Vest (~13′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~37′) · Debuff Reducer (~24′, Δ +3.2) · Unstoppable (~32′, ⚠ Δ −1.9) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 100% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 94% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~18′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Weighted Shots: giữ lại, nâng lên Weighted Shots khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 94% người chơi lối này mua.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Close Quarters mua trước đó. 100% người chơi lối này mua.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 94% người chơi lối này mua.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Slowing Bullets mua trước đó. 94% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Lời Nguyền Người Sói). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~29′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.3% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +3.3% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Nâng từ Compress Cooldown mua trước đó. Thắng +3.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Heroic Aura** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Thắng +2.9% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Thắng +4.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Blood Tribute** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 100% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 94% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 100% người chơi lối này mua.

</details>

## Sinclair

Thắng chung **45.6%** (hạng 41/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **82.3%** số trận dùng build · thắng **45.0%** (−0.0 so với trung bình các lối) · 30 build, 332,385 trận

Kỹ năng: `2 1 1 3 1 2 4 1 2 4 4 4 3 3 3` · nâng tối đa 1. Tia Phép Định Hướng → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa → 2. Trợ Lý Trọn Đời

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.0), Cursed Relic (Δ −5.3), Knockdown (Δ −3.2), Transcendent Cooldown (Δ −2.1), Disarming Hex (Δ −9.3), Plated Armor (Δ −4.7), Cultist Sacrifice (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Spirit (~5′) · Extra Regen (~5′, bán sau) · Mystic Expansion (~13′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Extra Charge, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, ⚠ Δ −1.7) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~9′) · Rapid Recharge (~12′) · Enchanter's Emblem (~14′) · Veil Walker (~20′) · Duration Extender (~21′, phù phép 2) · Compress Cooldown (~22′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~5′) → Improved Spirit (~9′), Extra Charge (~4′) → Rapid Recharge (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′) · Magic Carpet (~31′, Δ +3.6) · Spirit Burn (~32′, Δ +1.7) · Mystic Reverb (~33′, phù phép 1, Δ +3.4) · Diviner's Kevlar (~35′, Δ +3.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Hunter's Aura (~27′, Δ +5.5) · Phantom Strike (~35′, Δ +3.3) · Cheat Death (~39′, Δ +5.7) · Scourge (~41′, Δ +3.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~20′, ⚠ Δ −1.6) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spellbreaker (~38′) · Counterspell (~25′, ⚠ Δ −1.7) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~26′) · Reactive Barrier (~21′) · Unstoppable (~37′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Tia Phép Định Hướng. Ở lane cứ giữ đủ hai lượt chờ lúc có Trợ Lý Trọn Đời rồi xả một lần, bắn lẻ là phí dame. Sau này lên Rapid Recharge.
- **Extra Spirit** (Đi đường (0–10′)): Món đầu ngon nhất cho lối bắn tia: tia to hơn, súng của Trợ Lý cũng bắt đầu đau. Sau ghép lên Improved Spirit.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu gốc của Sinclair rất kém. Lane bị ép thì mua, lane êm thì bỏ qua. Thường bán quanh phút 33.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Phép Định Hướng cho tia rộng hơn, dễ trúng. Farm camp rất nhanh: bắn vào giữa hoặc giữa hai con quái. Hay trượt tia thì mua trước Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Món súng gần như duy nhất đáng mua sớm. Dọn lính nhanh hơn, đẩy wave của họ trước để mình dùng chiêu thoải mái. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mốc sức mạnh phép lớn. Có nó là dọn được lane đối diện, nâng Gậy Ông Đập Lưng Ông rồi đi gank ngay.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Lên ba lượt tia, nạp nhanh hơn. Ghép đúng lúc tia lên cấp là đủ sức ép lane và xô trụ, nên giữ cả trận.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Mua liền nếu bạn thắng lane, cho kháng phép, AP và giảm hồi chiêu khi còn nhiều máu. Cuối trận có thể bán đổi đồ trâu khác.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh. Tiện xoay lane và gank, nhưng phụ thuộc bản đồ có nhiều màn che không.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Trợ Lý Trọn Đời: Trợ Lý ở lâu hơn, thêm lượt tia và đường đổi chỗ để thoát. Cũng tiện đổi chỗ lấy farm xa. Sau này lên Superior Duration.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Trợ Lý Trọn Đời để gọi Trợ Lý dày hơn, bắt nhịp với số lượt tia. Đi lối đấm tay thì phù phép vào Úm Ba La Thỏ Xì Bùa.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Úm Ba La Thỏ Xì Bùa kéo dài, Trợ Lý ở lâu, phần lớn chiêu cuối cướp được cũng lâu hơn. Cướp được chiêu Dynamo thì gần như phải có.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay vào giữa giao tranh để cướp chiêu cuối hoặc tung chiêu kiểu Lash, đi bắt wave khắp bản đồ cũng nhanh. Đắt, khó lên sớm. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Một tia là đủ kích nổ, thiêu và giảm hồi máu luôn. Gặp đội hồi máu nhiều thì lên, cộng dồn tốt với Escalating Exposure. Thắng nhiều hơn món cùng giá 1,7%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tia Phép Định Hướng cho tia nổ thêm lần nữa và làm chậm. Đứng sau Trợ Lý vài mét để hai tia trúng cùng lúc, dame gấp đôi. Thắng nhiều hơn món cùng giá 3,4%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Đống chỉ số to, lại thêm khiên và AP mỗi lần dùng chiêu cuối. Hợp nhất khi hay cướp chiêu Dynamo hoặc chiêu cuối hồi nhanh. Thắng nhiều hơn món cùng giá 3,1%.
- **Hunter's Aura** (Món mạnh thay thế): Giảm kháng đạn kẻ địch quanh mình, hợp lối đấm tay khi đối thủ đang hóa thỏ. Lối bắn tia ít khi cần. Thắng nhiều hơn món cùng giá 5,5%.
- **Phantom Strike** (Món mạnh thay thế): Bị Grey Talon hay Vindicta bay trên đầu quấy thì mua để kéo xuống. Kết hợp được với Úm Ba La Thỏ Xì Bùa hoặc chiêu cuối cướp cần áp sát. Thắng nhiều hơn món cùng giá 3,3%.
- **Cheat Death** (Món mạnh thay thế): Hay chết lúc vừa cướp chiêu cuối, máu thấp khi lao vào thì mua. Với Trợ Lý Trọn Đời đổi chỗ, sống thêm chút là đủ chạy. Thắng nhiều hơn món cùng giá 5,7%.
- **Scourge** (Món mạnh thay thế): Ném lên đồng đội tank đứng trước để vừa trâu vừa đốt kẻ địch. Sinclair nhiều thời gian và tầm nên món này mạnh hơn bình thường. Thắng nhiều hơn món cùng giá 3,5%.
- **Healbane** (Chống hồi máu): Gặp đội hồi máu nhiều thì lên. Chiêu trúng là giảm hồi máu, cộng dồn với Healbane của đồng đội. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Indomitable** (Kháng phép): Mua khi kẻ địch chủ yếu bắt bạn bằng kéo, khống chế. Có ích khi đang tung chiêu cuối cướp được mà sợ bị Bebop móc.
- **Spellbreaker** (Kháng phép): Chặn một cú dame phép lớn kế tiếp. Gặp Grey Talon, Bebop hay chiêu cuối Vindicta nuke thẳng mặt thì cân nhắc, thường kháng phép thường vẫn hơn.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn một chiêu. Hợp kèo với tướng lao vào burst như Calico, Lash, Pocket, nhưng phải gạt quen tay mới đáng. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Dispel Magic** (Giải khống chế): Đối thủ có làm chậm, câm lặng như Mina, Bebop, Paige thì mua. Giải xong là chạy hoặc đánh lại ngay.
- **Reactive Barrier** (Giải khống chế): Bị choáng hay câm lặng là có khiên, đủ để sống tới lúc đổi chỗ với Trợ Lý Trọn Đời. Sau ghép lên Indomitable.
- **Unstoppable** (Giải khống chế): Chỉ mua cuối trận khi bạn hay tung chiêu cuối kênh lâu kiểu Dynamo, Seven và đối thủ nhiều đòn ngắt.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **15.2%** số trận dùng build · thắng **45.5%** (+0.5 so với trung bình các lối) · 7 build, 61,477 trận

Món đặc trưng: **Lifestrike**, **Spirit Snatch**, **Juggernaut**, **Cheat Death**

Kỹ năng: `2 1 1 3 1 2 4 4 2 1 3 4 2 4 3` · nâng tối đa 1. Tia Phép Định Hướng → 2. Trợ Lý Trọn Đời → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa

Đã loại (nhiều build có nhưng thắng kém): Spirit Sap (Δ −2.9), Restorative Locket (Δ −2.3), Boundless Spirit (Δ −3.0), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −3.2), Refresher (Δ −2.4), Disarming Hex (Δ −9.3), Metal Skin (Δ −11.3), Bullet Resilience (Δ −4.6), Plated Armor (Δ −4.7), Suppressor (Δ −2.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Spirit (~5′) · Melee Lifesteal (~7′) · Spirit Strike (~10′) · Extra Stamina (~11′) · Mystic Burst (~11′) · Mystic Expansion (~13′, phù phép 1) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Extra Stamina để trụ lane. Extra Charge, Extra Spirit, Spirit Strike, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Arcane Surge (~14′) · Enduring Speed (~18′) · Lifestrike (~19′) · Veil Walker (~20′) · Duration Extender (~21′, phù phép 2) · Spirit Snatch (~22′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~10′) → Spirit Snatch (~22′), Melee Lifesteal (~7′) → Lifestrike (~19′), Extra Stamina (~11′) → Arcane Surge (~14′). |
| Sức mạnh cuối trận (20′+) | Magic Carpet (~31′, Δ +3.6) · Mystic Reverb (~33′, phù phép 1, Δ +3.4) · Diviner's Kevlar (~35′, Δ +3.1) · Juggernaut (~38′, Δ +3.1) · Cheat Death (~39′, Δ +5.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~18′) → Juggernaut (~38′). |
| Chống hồi máu | Spirit Burn (~32′, Δ +1.7) · Healbane (~20′, ⚠ Δ −1.6) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Spirit Resilience (~31′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~21′) · Debuff Reducer (~29′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Tia Phép Định Hướng. Ở lane cứ giữ đủ hai lượt chờ lúc có Trợ Lý Trọn Đời rồi xả một lần, bắn lẻ là phí dame.
- **Extra Spirit** (Đi đường (0–10′)): Món đầu ngon nhất cho lối bắn tia: tia to hơn, súng của Trợ Lý cũng bắt đầu đau. Sau ghép lên Improved Spirit.
- **Melee Lifesteal** (Đi đường (0–10′)): Mảnh cho lối đấm tay. Đòn cận chiến kế tiếp hồi máu, sau ghép lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đòn cận chiến trúng tướng thêm dame phép và giảm kháng phép. Hợp lối đấm tay, nhất là khi đối thủ đang là thỏ. Sau này lên Spirit Snatch.
- **Extra Stamina** (Đi đường (0–10′)): Thêm thể lực để né và chạy, rẻ mà lúc nào cũng có ích. Mua sớm còn đáng hơn Stamina Mastery. Sau này lên Arcane Surge.
- **Mystic Burst** (Đi đường (0–10′)): Thêm dame cho tia khi trúng đủ nặng, ăn camp cấp 1 nhanh. Sau ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Phép Định Hướng cho tia rộng hơn, dễ trúng. Farm camp rất nhanh: bắn vào giữa hoặc giữa hai con quái. Hay trượt tia thì mua trước Improved Spirit.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Mua liền nếu bạn thắng lane, cho kháng phép, AP và giảm hồi chiêu khi còn nhiều máu. Cuối trận có thể bán đổi đồ trâu khác.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt rồi tung Trợ Lý Trọn Đời là Trợ Lý tăng tầm, thời gian và sức mạnh. Ăn với lối Trợ Lý, lối chỉ bắn tia thì bỏ được.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm và chạy map nhanh hơn. Đối thủ nhiều đồ làm chậm thì mua, không thì có thể thay bằng đồ khác. Sau này lên Juggernaut.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đồ cho lối đấm tay. Chỉ mua khi bị tướng cận chiến khác đè lúc áp sát. Món riêng của lối Melee, lối khác ít mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh. Tiện xoay lane và gank, nhưng phụ thuộc bản đồ có nhiều màn che không.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Trợ Lý Trọn Đời: Trợ Lý ở lâu hơn, thêm lượt tia và đường đổi chỗ để thoát. Cũng tiện đổi chỗ lấy farm xa.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đấm trúng tướng là cướp kháng phép và AP. Combo tốt nhưng chỉ đáng khi đối thủ hay cho bạn gạt đòn miễn phí. Món riêng của lối Melee, lối khác ít mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay vào giữa giao tranh để cướp chiêu cuối hoặc tung chiêu kiểu Lash, đi bắt wave khắp bản đồ cũng nhanh. Đắt, khó lên sớm. Thắng nhiều hơn món cùng giá 3,6%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tia Phép Định Hướng cho tia nổ thêm lần nữa và làm chậm. Đứng sau Trợ Lý vài mét để hai tia trúng cùng lúc, dame gấp đôi. Thắng nhiều hơn món cùng giá 3,4%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Đống chỉ số to, lại thêm khiên và AP mỗi lần dùng chiêu cuối. Hợp nhất khi hay cướp chiêu Dynamo hoặc chiêu cuối hồi nhanh. Thắng nhiều hơn món cùng giá 3,1%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Lên từ Enduring Speed, chạy thẳng vào mặt địch mà không sợ làm chậm. Hợp lối đấm tay chịu đạn nhiều. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,1%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Hay chết lúc vừa cướp chiêu cuối, máu thấp khi lao vào thì mua. Với Trợ Lý Trọn Đời đổi chỗ, sống thêm chút là đủ chạy. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,7%.
- **Spirit Burn** (Chống hồi máu): Một tia là đủ kích nổ, thiêu và giảm hồi máu luôn. Gặp đội hồi máu nhiều thì lên, cộng dồn tốt với Escalating Exposure. Thắng nhiều hơn món cùng giá 1,7%.
- **Healbane** (Chống hồi máu): Gặp đội hồi máu nhiều thì lên. Chiêu trúng là giảm hồi máu, cộng dồn với Healbane của đồng đội. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Spellbreaker** (Kháng phép): Chặn một cú dame phép lớn kế tiếp. Gặp Grey Talon, Bebop hay chiêu cuối Vindicta nuke thẳng mặt thì cân nhắc, thường kháng phép thường vẫn hơn.
- **Spirit Resilience** (Kháng phép): Gặp đội dame phép như Grey Talon, Mina, Lash, Calico thì mua. Thường để cuối trận.
- **Indomitable** (Kháng phép): Mua khi kẻ địch chủ yếu bắt bạn bằng kéo, khống chế. Có ích khi đang tung chiêu cuối cướp được mà sợ bị Bebop móc.
- **Reactive Barrier** (Giải khống chế): Bị choáng hay câm lặng là có khiên, đủ để sống tới lúc đổi chỗ với Trợ Lý Trọn Đời. Sau ghép lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Giảm thời gian hiệu ứng xấu, hợp kèo Haze, Infernus, Paradox, Lady Geist. Định lên Unstoppable thì mua trước.
- **Dispel Magic** (Giải khống chế): Đối thủ có làm chậm, câm lặng như Mina, Bebop, Paige thì mua. Giải xong là chạy hoặc đánh lại ngay.

</details>

## Violet

Thắng chung **48.0%** (hạng 30/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **72.5%** số trận dùng build · thắng **47.4%** (−0.1 so với trung bình các lối) · 29 build, 481,584 trận

Món đặc trưng: **Rapid Recharge**, **Spirit Shielding**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Arctic Blast (Δ −4.2), Slowing Hex (Δ −2.3), Decay (Δ −4.1), Disarming Hex (Δ −2.8), Metal Skin (Δ −8.5), Cursed Relic (Δ −5.7), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Extra Spirit (~6′) · Extra Charge (~6′) · Rusted Barrel (~6′, ⚠ Δ −1.7) · Grit (~6′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. Restorative Shot, Extra Spirit, Extra Charge, Rusted Barrel để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~12′) · Spirit Shielding (~13′) · Healbane (~15′) · Enchanter's Emblem (~16′, Δ +2.1) · Rapid Recharge (~18′) · Reactive Barrier (~19′) · Compress Cooldown (~21′, phù phép 4) · Mystic Vulnerability (~23′, Δ +2.9) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~6′) → Rapid Recharge (~18′), Grit (~6′) → Spirit Shielding (~13′), Extra Spirit (~6′) → Improved Spirit (~12′), Grit (~6′) → Reactive Barrier (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, Δ +1.7) · Escalating Exposure (~33′, Δ +2.2) · Spirit Burn (~34′, Δ +3.3) · Diviner's Kevlar (~35′, Δ +4.4) · Ethereal Shift (~36′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~21′) → Superior Cooldown (~26′), Mystic Vulnerability (~23′) → Escalating Exposure (~33′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Superior Duration (~28′, Δ +3.6) · Mystic Reverb (~36′, phù phép 1, Δ +4.6) · Witchmail (~39′, Δ +3.5) · Silencer (~39′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~38′) · Counterspell (~26′, ⚠ Δ −1.5) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Weapon Shielding (~15′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) · Divine Barrier (~34′) · Debuff Reducer (~31′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Chút hồi máu cho lane, Mực Sống cũng kích được. Hết lane chật ô thì bán. Thường bán quanh phút 30.
- **Extra Spirit** (Đi đường (0–10′)): Mực, cọ và phác thảo đều ăn theo AP, cả lượng hồi từ Tranh Tĩnh Vật. Món mở đầu hợp lý, sau ghép lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Mực Sống. Trúng nhiều hơn là giảm hồi chiêu nhiều hơn, cấu máu đối thủ cũng dày hơn. Sau này lên Rapid Recharge.
- **Rusted Barrel** (Đi đường (0–10′)): Lane gặp tướng súng mạnh như Paige thì chĩa vào carry của họ: bắn chậm và ăn đạn đau hơn. Giữa trận lên Disarming Hex. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Grit** (Đi đường (0–10′)): Khiên rẻ cho lane. Violet hợp đồ khiên vì Mực Sống trúng là giảm hồi chiêu cả trang bị, sau ghép lên đồ xanh chính. Sau này lên Reactive Barrier.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP cho mọi chiêu. Bậc giữa trước khi lên Boundless Spirit.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn dame phép là có khiên và kháng phép, đổi máu có lợi. Một trong những đồ xanh hợp Violet nhất. Món riêng của lối AP, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Rem, Abrams hay đội hồi máu nhiều thì mua. Đối thủ không hồi máu mấy thì bỏ để lên Warp Stone sớm hơn.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Lane phép mà đối thủ ít burst súng thì mua. Có kháng để đứng vẽ Tranh Tĩnh Vật, máu cao còn hồi chiêu nhanh hơn. Thắng nhiều hơn món cùng giá 2,1%.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Max lượt Mực Sống để vừa cấu vừa vẽ chặn đường. Bắn trước một phát mở giao tranh, choáng bằng Tranh Tĩnh Vật xong là bắn tiếp được ngay. Món riêng của lối AP, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Hay mua nhất vì ghép từ Grit và lên được Indomitable. Lane cần khiên khác thì đổi.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cảnh Trừu Tượng để có chiêu cuối dày hơn. Nhiều người lại đặt vào Tranh Tĩnh Vật để choáng và nhặt phác thảo nhiều hơn. Sau này lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Mực chạm đâu là giảm kháng phép ở đó, cả đội đánh phép đau hơn. Sau ghép lên Escalating Exposure. Thắng nhiều hơn món cùng giá 2,9%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu cần giảm hồi chiêu, Mực Sống lại cắt thêm. Chuẩn bị đánh tổng mà chiêu cuối chưa sẵn thì mua ngay. Thắng nhiều hơn món cùng giá 1,7%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Tranh Tĩnh Vật tick dame liên tục nên cộng dồn rất nhanh. Đối thủ chất kháng phép thì càng nên lên. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu đều kích được, có luôn giảm hồi máu. Cần trụ hơn thì để sau Ethereal Shift. Thắng nhiều hơn món cùng giá 3,3%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Violet phải đứng giữa trận để tung Cảnh Trừu Tượng cho chuẩn. Món này cho khiên to và AP ngay lúc bật chiêu cuối. Thắng nhiều hơn món cùng giá 4,4%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Hóa hư ảo né burst hay chiêu cuối trong lúc chờ hồi chiêu. Mực Sống giảm hồi nên một trận dùng được hai lần. Thắng nhiều hơn món cùng giá 3,8%.
- **Superior Duration** (Món mạnh thay thế): Vòng mực của Cảnh Trừu Tượng và buff phép cho đồng đội kéo dài hơn. Hay bị xem nhẹ nhưng có giá trị. Thắng nhiều hơn món cùng giá 3,6%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Mực Sống: trúng là nổ thêm, kèm hút máu. Thay được Tankbuster khi không cần chống hồi máu. Thắng nhiều hơn món cùng giá 4,6%.
- **Witchmail** (Món mạnh thay thế): Ăn đòn phép là giảm hồi chiêu, cộng với Mực Sống thì chiêu gần như sẵn liên tục. Hợp khi giao tranh nhiều AoE. Thắng nhiều hơn món cùng giá 3,5%.
- **Silencer** (Món mạnh thay thế): Violet tích hiệu ứng bằng đạn rất nhanh, vài phát là câm lặng. Thay cho Opening Rounds nếu có đi súng. Thắng nhiều hơn món cùng giá 3,6%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu bằng đạn, Violet tích nhanh nên vài phát là có tác dụng. Đi kèm khi bắn súng nhiều.
- **Indomitable** (Kháng phép): Lên từ Reactive Barrier nên đa số trận đều mua. Chặn khống chế tầm xa, mà Mực Sống lại giảm hồi chiêu của nó.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Grey Talon, Lash thì mua.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn một chiêu hoặc đồ kích hoạt. Chọn giữa món này và Dispel Magic tùy tay bạn. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Haze hay Wraith xả đạn lúc bạn đang vẽ thì mua.
- **Dispel Magic** (Giải khống chế): Bị Vindicta, Drifter hay các tướng hiệu ứng xấu dí liên tục thì cần. Giải xong là đứng vẽ tiếp.
- **Divine Barrier** (Giải khống chế): Giải và che khiên cho carry bị bắt, dùng lên đồng đội hồi chiêu chỉ còn một nửa. Mực Sống bắn liên tục để giảm hồi thêm.
- **Debuff Reducer** (Giải khống chế): Đội địch nhiều khống chế và bạn định lên Unstoppable thì mua trước.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **25.8%** số trận dùng build · thắng **47.8%** (+0.2 so với trung bình các lối) · 8 build, 171,523 trận

Món đặc trưng: **Diviner's Kevlar**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −8.5), Bullet Resilience (Δ −2.8), Arctic Blast (Δ −4.2), Unstoppable (Δ −2.8), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~6′) · Extra Charge (~6′) · Mystic Regeneration (~6′) · Grit (~6′) · High-Velocity Rounds (~7′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Extra Spirit, Extra Charge, Mystic Regeneration để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Mystic Shot (~12′) · Spirit Shielding (~13′) · Healbane (~15′) · Enchanter's Emblem (~16′, Δ +2.1) · Spirit Lifesteal (~18′) · Rapid Recharge (~18′) · Mystic Vulnerability (~23′, Δ +2.9) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Charge (~6′) → Rapid Recharge (~18′), Grit (~6′) → Spirit Shielding (~13′). |
| Sức mạnh cuối trận (20′+) | Spiritual Overflow (~32′) · Escalating Exposure (~33′, Δ +2.2) · Spirit Burn (~34′, Δ +3.3) · Diviner's Kevlar (~35′, Δ +4.4) · Ethereal Shift (~36′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Vulnerability (~23′) → Escalating Exposure (~33′), Spirit Lifesteal (~18′) → Spiritual Overflow (~32′). |
| Món mạnh thay thế | Superior Duration (~28′, Δ +3.6) · Mystic Reverb (~36′, Δ +4.6) · Witchmail (~39′, Δ +3.5) · Cheat Death (~42′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~38′) · Spirit Resilience (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Weapon Shielding (~15′) · Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) · Divine Barrier (~34′) · Reactive Barrier (~19′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Mực, cọ và phác thảo đều ăn theo AP, cả lượng hồi từ Tranh Tĩnh Vật. Món mở đầu hợp lý, sau ghép lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Mực Sống. Trúng nhiều hơn là giảm hồi chiêu nhiều hơn, cấu máu đối thủ cũng dày hơn. Sau này lên Rapid Recharge.
- **Mystic Regeneration** (Đi đường (0–10′)): Mua đầu tiên rất ổn. Tranh Tĩnh Vật tick suốt lúc vẽ nên hồi máu chạy liên tục, Mực Sống trúng cũng cộng thêm.
- **Grit** (Đi đường (0–10′)): Khiên rẻ cho lane. Violet hợp đồ khiên vì Mực Sống trúng là giảm hồi chiêu cả trang bị, sau ghép lên đồ xanh chính. Sau này lên Spirit Shielding.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh hơn, dễ trúng Mực Sống và ăn linh hồn ở lane. Rẻ mà có ích đầu trận.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Viên đạn kế tiếp thêm dame phép, Mực Sống giảm hồi nên kích được liên tục. Món vàng đáng tiền nhất, dùng tới cuối trận.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn dame phép là có khiên và kháng phép, đổi máu có lợi. Một trong những đồ xanh hợp Violet nhất.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Rem, Abrams hay đội hồi máu nhiều thì mua. Đối thủ không hồi máu mấy thì bỏ để lên Warp Stone sớm hơn.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Lane phép mà đối thủ ít burst súng thì mua. Có kháng để đứng vẽ Tranh Tĩnh Vật, máu cao còn hồi chiêu nhanh hơn. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Phác thảo, vệt cọ và mực đều hút máu chút ít. Sau ghép lên Spiritual Overflow.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Max lượt Mực Sống để vừa cấu vừa vẽ chặn đường. Bắn trước một phát mở giao tranh, choáng bằng Tranh Tĩnh Vật xong là bắn tiếp được ngay.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Mực chạm đâu là giảm kháng phép ở đó, cả đội đánh phép đau hơn. Sau ghép lên Escalating Exposure. Thắng nhiều hơn món cùng giá 2,9%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Thêm tốc bắn, AP và hút máu phép, Violet dùng được hết. Mua nhiều khi muốn Mực Sống đánh kèm súng.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Tranh Tĩnh Vật tick dame liên tục nên cộng dồn rất nhanh. Đối thủ chất kháng phép thì càng nên lên. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu đều kích được, có luôn giảm hồi máu. Cần trụ hơn thì để sau Ethereal Shift. Thắng nhiều hơn món cùng giá 3,3%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Violet phải đứng giữa trận để tung Cảnh Trừu Tượng cho chuẩn. Món này cho khiên to và AP ngay lúc bật chiêu cuối. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Hóa hư ảo né burst hay chiêu cuối trong lúc chờ hồi chiêu. Mực Sống giảm hồi nên một trận dùng được hai lần. Thắng nhiều hơn món cùng giá 3,8%.
- **Superior Duration** (Món mạnh thay thế): Vòng mực của Cảnh Trừu Tượng và buff phép cho đồng đội kéo dài hơn. Hay bị xem nhẹ nhưng có giá trị. Thắng nhiều hơn món cùng giá 3,6%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Mực Sống: trúng là nổ thêm, kèm hút máu. Thay được Tankbuster khi không cần chống hồi máu. Thắng nhiều hơn món cùng giá 4,6%.
- **Witchmail** (Món mạnh thay thế): Ăn đòn phép là giảm hồi chiêu, cộng với Mực Sống thì chiêu gần như sẵn liên tục. Hợp khi giao tranh nhiều AoE. Thắng nhiều hơn món cùng giá 3,5%.
- **Cheat Death** (Món mạnh thay thế): Đang thắng thì mua làm bảo hiểm. Đang thua thì đừng, tiền dành cho món khác. Thắng nhiều hơn món cùng giá 3,6%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu bằng đạn, Violet tích nhanh nên vài phát là có tác dụng. Đi kèm khi bắn súng nhiều.
- **Indomitable** (Kháng phép): Lên từ Reactive Barrier nên đa số trận đều mua. Chặn khống chế tầm xa, mà Mực Sống lại giảm hồi chiêu của nó.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Grey Talon, Lash thì mua.
- **Spirit Resilience** (Kháng phép): Gặp đội dame phép nhiều thì mua. Cân nhắc cùng Metal Skin hoặc Fortitude tùy đối thủ.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Haze hay Wraith xả đạn lúc bạn đang vẽ thì mua.
- **Juggernaut** (Kháng đạn): Lối tank lì đòn chống súng và làm chậm. Đội địch toàn súng thì cân nhắc.
- **Dispel Magic** (Giải khống chế): Bị Vindicta, Drifter hay các tướng hiệu ứng xấu dí liên tục thì cần. Giải xong là đứng vẽ tiếp.
- **Divine Barrier** (Giải khống chế): Giải và che khiên cho carry bị bắt, dùng lên đồng đội hồi chiêu chỉ còn một nửa. Mực Sống bắn liên tục để giảm hồi thêm.
- **Reactive Barrier** (Giải khống chế): Hay mua nhất vì ghép từ Grit và lên được Indomitable. Lane cần khiên khác thì đổi.

</details>

## Viscous

Thắng chung **45.7%** (hạng 39/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **42.9%** số trận dùng build · thắng **44.2%** (−1.9 so với trung bình các lối) · 13 build, 191,270 trận

Món đặc trưng: **Improved Spirit**

Kỹ năng: `1 1 2 3 1 4 4 4 1 4 3 3 3 2 2` · nâng tối đa 1. Bắn Tóe Chất Nhầy → 4. Linh Thạch Ma Cầu → 3. Thủy Thạch Thần Chưởng → 2. Khối Lập Phương Hộ Vệ

Đã loại (nhiều build có nhưng thắng kém): Express Shot (Δ −2.4), Mystic Shot (Δ −2.2), Weapon Shielding (Δ −2.9), Rescue Beam (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · High-Velocity Rounds (~5′) · Mystic Expansion (~13′, phù phép 1) | Mua lần lượt từ trái sang phải. High-Velocity Rounds, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Spirit Strike (~12′) · Extra Spirit (~14′) · Enchanter's Emblem (~15′) · Improved Spirit (~17′) · Warp Stone (~20′) · Compress Cooldown (~20′, phù phép 4) · Spirit Snatch (~21′) · Tankbuster (~22′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~12′) → Spirit Snatch (~21′), Mystic Burst (~4′) → Tankbuster (~22′), Extra Spirit (~14′) → Improved Spirit (~17′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Greater Expansion (~26′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~34′, Δ +3.4) · Scourge (~40′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~13′) → Greater Expansion (~26′), Compress Cooldown (~20′) → Superior Cooldown (~26′). |
| Món mạnh thay thế | Torment Pulse (~26′, Δ +2.6) · Mystic Reverb (~34′, phù phép 1, Δ +3.3) · Witchmail (~38′, Δ +4.5) · Escalating Exposure (~39′, Δ +2.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~20′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Shielding (~16′) · Spirit Resilience (~30′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′) · Reactive Barrier (~24′) · Divine Barrier (~31′, ⚠ Δ −1.6) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 82% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 70% người chơi lối này mua.
- **Spirit Strike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~17′ (nâng cấp không tốn thêm ô).
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Spirit mua trước đó. 68% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 62% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Linh Thạch Ma Cầu). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 88% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 90% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 92% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 89% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 83% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Torment Pulse** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **39.4%** số trận dùng build · thắng **49.0%** (+2.9 so với trung bình các lối) · 19 build, 175,914 trận

Món đặc trưng: **Melee Charge**, **Lifestrike**, **Point Blank**, **Colossus**

Kỹ năng: `1 1 2 3 1 3 4 3 3 2 2 2 4 4 4` · nâng tối đa 3. Thủy Thạch Thần Chưởng → 2. Khối Lập Phương Hộ Vệ → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Weapon Shielding (Δ −2.9), Restorative Locket (Δ −2.4), Metal Skin (Δ −11.2), Cursed Relic (Δ −5.5), Unstoppable (Δ −2.2), Plated Armor (Δ −3.6), Ethereal Shift (Δ −9.5), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Melee Lifesteal (~6′, Δ +1.7) · Close Quarters (~6′, Δ +1.6) · Extra Charge (~11′) · Spirit Strike (~12′) · Mystic Expansion (~13′, phù phép 3) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Close Quarters, Mystic Burst, Extra Charge, Spirit Strike, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Melee Charge (~14′, Δ +2.6) · Extra Health (~16′) · Lifestrike (~20′, Δ +1.9) · Compress Cooldown (~20′, phù phép 3) · Point Blank (~20′, Δ +2.9) · Spirit Snatch (~21′) · Tankbuster (~22′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~12′) → Spirit Snatch (~21′), Melee Lifesteal (~6′) → Lifestrike (~20′), Mystic Burst (~4′) → Tankbuster (~22′), Close Quarters (~6′) → Point Blank (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′) · Colossus (~38′, Δ +4.8) · Witchmail (~38′, Δ +4.5) · Silencer (~40′, Δ +5.3) · Scourge (~40′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~16′) → Colossus (~38′), Mystic Expansion (~13′) → Greater Expansion (~26′). |
| Món mạnh thay thế | Diviner's Kevlar (~34′, Δ +3.4) · Spellslinger (~37′, Δ +5.4) · Crippling Headshot (~37′, Δ +3.7) · Frenzy (~39′, Δ +5.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~20′) · Spirit Burn (~34′, Δ +1.7) · Inhibitor (~40′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Indomitable (~37′) · Spirit Resilience (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~24′) · Divine Barrier (~31′, ⚠ Δ −1.6) · Debuff Reducer (~30′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~20′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~20′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 80% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 3 (Thủy Thạch Thần Chưởng). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Thắng +2.6% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Melee Lifesteal mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Thủy Thạch Thần Chưởng). 74% người chơi lối này mua.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Close Quarters mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc. 60% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 100% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 91% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 98% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Extra Health mua trước đó. Thắng +4.8% so với món cùng giá mua cùng lúc. 62% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.5% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.4% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 61% người chơi lối này mua.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 64% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 63% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 65% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 64% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 61% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **17.7%** số trận dùng build · thắng **44.3%** (−1.8 so với trung bình các lối) · 8 build, 79,105 trận

Món đặc trưng: **Healing Booster**

Kỹ năng: `3 3 2 2 1 2 4 2 1 4 3 3 4 4 1` · nâng tối đa 2. Khối Lập Phương Hộ Vệ → 3. Thủy Thạch Thần Chưởng → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Monster Rounds (Δ −2.8), Healing Nova (Δ −2.1), Weapon Shielding (Δ −2.9), Metal Skin (Δ −11.2), Unstoppable (Δ −2.2), Plated Armor (Δ −3.6), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Close Quarters (~6′, Δ +1.6) · Grit (~9′) · Spirit Strike (~12′) · Mystic Expansion (~13′, phù phép 1) | Mua lần lượt từ trái sang phải. Grit để trụ lane. Close Quarters, Mystic Burst, Spirit Strike, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Extra Charge (~11′) · Enchanter's Emblem (~15′) · Healing Booster (~19′) · Healbane (~20′) · Compress Cooldown (~20′, phù phép 2) · Spirit Snatch (~21′) · Tankbuster (~22′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~22′), Spirit Strike (~12′) → Spirit Snatch (~21′). |
| Sức mạnh cuối trận (20′+) | Rapid Recharge (~24′, Δ +1.7) · Greater Expansion (~26′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~34′, Δ +3.4) · Witchmail (~38′, Δ +4.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~13′) → Greater Expansion (~26′), Extra Charge (~11′) → Rapid Recharge (~24′). |
| Món mạnh thay thế | Phantom Strike (~33′, Δ +2.3) · Mystic Reverb (~34′, phù phép 1, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~37′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~30′) · Divine Barrier (~31′, ⚠ Δ −1.6) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 64% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 94% người chơi lối này mua.
- **Extra Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~24′ (nâng cấp không tốn thêm ô).
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 64% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 72% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 66% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Khối Lập Phương Hộ Vệ). 73% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 62% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 93% người chơi lối này mua.
- **Rapid Recharge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Extra Charge mua trước đó. Thắng +1.7% so với món cùng giá mua cùng lúc. 75% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 100% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 92% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.5% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Phantom Strike** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 75% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 73% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 73% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 66% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.

</details>

## Vyper

Thắng chung **46.6%** (hạng 34/44) · 2 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **81.7%** số trận dùng build · thắng **46.3%** (+0.1 so với trung bình các lối) · 26 build, 376,028 trận

Món đặc trưng: **Armor Piercer**, **Silencer**, **Lucky Shot**

Kỹ năng: `1 2 2 3 2 3 4 4 3 3 2 4 4 1 1` · nâng tối đa 3. Trườn Bò Cơ Động → 2. Nọc Độc Kết Liễu → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −3.4), Capacitor (Δ −4.2), Plated Armor (Δ −4.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′) · Extra Spirit (~5′) · Grit (~8′) · Rapid Rounds (~9′) · Extra Health (~12′) | Mua lần lượt từ trái sang phải. Grit, Extra Health để trụ lane. Close Quarters, Rapid Rounds, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~11′) · Quicksilver Reload (~13′, phù phép 1) · High-Velocity Rounds (~13′) · Extra Stamina (~15′) · Spirit Shielding (~15′) · Split Shot (~15′) · Burst Fire (~17′) · Stamina Mastery (~22′) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~9′) → Burst Fire (~17′), Extra Stamina (~15′) → Stamina Mastery (~22′), Grit (~8′) → Spirit Shielding (~15′). |
| Sức mạnh cuối trận (20′+) | Lucky Shot (~33′, Δ +4.4) · Silencer (~34′, Δ +4.8) · Armor Piercer (~37′, Δ +2.9) · Frenzy (~38′, Δ +8.5) · Spellslinger (~38′, Δ +7.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: High-Velocity Rounds (~13′) → Armor Piercer (~37′). |
| Món mạnh thay thế | Blood Tribute (~28′, Δ +6.4) · Glass Cannon (~30′, Δ +4.0) · Spiritual Overflow (~33′, Δ +3.9) · Inhibitor (~37′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +2.8) · Toxic Bullets (~27′, ⚠ Δ −1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~28′, Δ +2.2) · Indomitable (~35′) · Spellbreaker (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Unstoppable (~32′, Δ +1.7) · Debuff Reducer (~26′, Δ +4.5) · Dispel Magic (~27′, Δ +1.9) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 94% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 66% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Burst Fire: giữ lại, nâng lên Burst Fire khoảng ~17′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Dao Găm Vặn Xoắn). 78% người chơi lối này mua.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Armor Piercer: giữ lại, nâng lên Armor Piercer khoảng ~37′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~22′ (nâng cấp không tốn thêm ô).
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Grit mua trước đó.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 98% người chơi lối này mua.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 100% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 65% người chơi lối này mua.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +4.8% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ High-Velocity Rounds mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc. 86% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +8.5% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +7.8% so với món cùng giá mua cùng lúc.
- **Blood Tribute** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +6.4% so với món cùng giá mua cùng lúc.
- **Glass Cannon** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.0% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.8% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.2% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 60% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 79% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +1.7% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.9% so với món cùng giá mua cùng lúc.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **14.8%** số trận dùng build · thắng **46.7%** (+0.5 so với trung bình các lối) · 12 build, 68,019 trận

Món đặc trưng: **Bullet Lifesteal**, **Dispel Magic**

Kỹ năng: `1 1 2 3 3 1 4 3 3 4 4 4 2 2 1` · nâng tối đa 3. Trườn Bò Cơ Động → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn → 2. Nọc Độc Kết Liễu

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −4.2), Mercurial Magnum (Δ −3.4), Plated Armor (Δ −4.4), Juggernaut (Δ −2.7), Metal Skin (Δ −9.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′) · Extra Regen (~5′, bán sau) · Extra Spirit (~5′) · Grit (~8′) · Rapid Rounds (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Grit để trụ lane. Close Quarters, Rapid Rounds, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~6′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~15′) · Spirit Shielding (~15′) · Split Shot (~15′) · Burst Fire (~17′) · Bullet Lifesteal (~18′) · Reactive Barrier (~20′) · Stamina Mastery (~22′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~15′) → Stamina Mastery (~22′), Grit (~8′) → Spirit Shielding (~15′), Rapid Rounds (~9′) → Burst Fire (~17′), Grit (~8′) → Reactive Barrier (~20′). |
| Sức mạnh cuối trận (20′+) | Dispel Magic (~27′, Δ +1.9) · Blood Tribute (~28′, Δ +6.4) · Spirit Resilience (~28′, Δ +2.2) · Silencer (~34′, Δ +4.8) · Frenzy (~38′, Δ +8.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Glass Cannon (~30′, Δ +4.0) · Lucky Shot (~33′, Δ +4.4) · Spiritual Overflow (~33′, Δ +3.9) · Inhibitor (~37′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +2.8) · Toxic Bullets (~27′, ⚠ Δ −1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~27′) · Spellbreaker (~35′) · Indomitable (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~32′, Δ +1.7) · Debuff Reducer (~26′, Δ +4.5) · Divine Barrier (~37′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 75% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~20′ (nâng cấp không tốn thêm ô). 66% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Burst Fire: giữ lại, nâng lên Burst Fire khoảng ~17′ (nâng cấp không tốn thêm ô). 75% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~27′).
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~22′ (nâng cấp không tốn thêm ô).
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Grit mua trước đó. 82% người chơi lối này mua.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 88% người chơi lối này mua.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 84% người chơi lối này mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 72% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 62% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 74% người chơi lối này mua.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +1.9% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +6.4% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.2% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +8.5% so với món cùng giá mua cùng lúc.
- **Glass Cannon** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.0% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 93% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 74% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +1.7% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Warden

Thắng chung **51.9%** (hạng 11/44) · 2 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **49.2%** số trận dùng build · thắng **52.8%** (+0.7 so với trung bình các lối) · 20 build, 312,468 trận

Món đặc trưng: **Armor Piercer**, **Frenzy**, **Bullet Resist Shredder**, **Silencer**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Spirit Shielding (Δ −4.0), Counterspell (Δ −2.5), Bullet Resilience (Δ −3.8), Metal Skin (Δ −11.1), Vampiric Burst (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extended Magazine (~7′) · Rapid Rounds (~8′) · Sprint Boots (~12′, Δ +1.6) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds, Extended Magazine, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~10′) · Swift Striker (~10′) · Quicksilver Reload (~12′, phù phép 1) · Enduring Speed (~15′) · Fleetfoot (~16′) · Bullet Resist Shredder (~17′, Δ +1.6) · Mystic Vulnerability (~27′, Δ +7.3) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~12′) → Enduring Speed (~15′), Extended Magazine (~7′) → Titanic Magazine (~10′), Rapid Rounds (~8′) → Swift Striker (~10′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~30′, Δ +6.9) · Escalating Exposure (~34′, Δ +6.4) · Silencer (~36′, Δ +5.2) · Frenzy (~38′, Δ +6.8) · Armor Piercer (~38′, Δ +3.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: High-Velocity Rounds (~2′) → Armor Piercer (~38′), Mystic Vulnerability (~27′) → Escalating Exposure (~34′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Toxic Bullets (~26′, Δ +4.5) · Diviner's Kevlar (~34′, Δ +5.4) · Siphon Bullets (~34′, Δ +3.5) · Crippling Headshot (~36′, Δ +4.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~17′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~25′, Δ +2.0) · Witchmail (~36′, Δ +4.2) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~33′) · Battle Vest (~10′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~38′) · Dispel Magic (~26′) · Debuff Reducer (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Armor Piercer: giữ lại, nâng lên Armor Piercer khoảng ~38′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 90% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′).
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 99% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 82% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Bình Thuốc Giả Kim). 92% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 91% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 87% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +1.6% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Escalating Exposure: giữ lại, nâng lên Escalating Exposure khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +7.3% so với món cùng giá mua cùng lúc.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +6.9% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Vulnerability mua trước đó. Thắng +6.4% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +5.2% so với món cùng giá mua cùng lúc. 81% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +6.8% so với món cùng giá mua cùng lúc. 86% người chơi lối này mua.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ High-Velocity Rounds mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc. 88% người chơi lối này mua.
- **Toxic Bullets** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.0% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 69% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 83% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 67% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 80% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 63% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **43.8%** số trận dùng build · thắng **52.0%** (−0.1 so với trung bình các lối) · 12 build, 278,030 trận

Món đặc trưng: **Witchmail**, **Diviner's Kevlar**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Metal Skin (Δ −11.1), Return Fire (Δ −7.5), Bullet Resilience (Δ −3.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extended Magazine (~7′) · Rapid Rounds (~8′) · Extra Health (~8′) | Mua lần lượt từ trái sang phải. Extra Health để trụ lane. High-Velocity Rounds, Opening Rounds, Extended Magazine, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~10′) · Titanic Magazine (~10′) · Swift Striker (~10′) · Quicksilver Reload (~12′, phù phép 1) · Fortitude (~16′) · Fleetfoot (~16′) · Improved Spirit (~22′, Δ +2.5) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~7′) → Titanic Magazine (~10′), Rapid Rounds (~8′) → Swift Striker (~10′), Extra Health (~8′) → Fortitude (~16′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~25′, Δ +2.0) · Boundless Spirit (~31′, Δ +1.8) · Diviner's Kevlar (~34′, Δ +5.4) · Witchmail (~36′, Δ +4.2) · Frenzy (~38′, Δ +6.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Improved Spirit (~22′) → Boundless Spirit (~31′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Toxic Bullets (~26′, Δ +4.5) · Siphon Bullets (~34′, Δ +3.5) · Crippling Headshot (~36′, Δ +4.7) · Silencer (~36′, Δ +5.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~17′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~33′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~26′) · Unstoppable (~38′) · Debuff Reducer (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 98% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 99% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~10′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~10′ (nâng cấp không tốn thêm ô). 77% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~16′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′). 76% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 96% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 96% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 79% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Bình Thuốc Giả Kim). 99% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 78% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 97% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Boundless Spirit: giữ lại, nâng lên Boundless Spirit khoảng ~31′ (nâng cấp không tốn thêm ô). Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.0% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Improved Spirit mua trước đó. Thắng +1.8% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +5.4% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +4.2% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +6.8% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.2% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 82% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 82% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

## Wraith

Thắng chung **48.7%** (hạng 23/44) · 3 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **80.3%** số trận dùng build · thắng **50.1%** (−0.0 so với trung bình các lối) · 29 build, 977,453 trận

Món đặc trưng: **Spellslinger**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Healbane (Δ −4.2), Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~5′, bán sau) · Quicksilver Reload (~7′, phù phép 1) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health để trụ lane. Rapid Rounds, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Tesla Bullets (~13′, ⚠ Δ −1.7) · Sprint Boots (~15′, Δ +1.7) · Surge of Power (~17′, phù phép 1) · Enduring Speed (~18′) · Fortitude (~20′) · Dispel Magic (~20′) · Weakening Headshot (~22′, Δ +2.3) · Spirit Shredder (~24′, Δ +2.4) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~10′) → Surge of Power (~17′), Rapid Rounds (~8′) → Swift Striker (~13′), Sprint Boots (~15′) → Enduring Speed (~18′), Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Spirit Rend (~30′, Δ +3.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Crippling Headshot (~37′, Δ +3.9) · Spellslinger (~38′, Δ +7.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Shredder (~24′) → Spirit Rend (~30′), Weakening Headshot (~22′) → Crippling Headshot (~37′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Toxic Bullets (~27′, Δ +2.5) · Escalating Exposure (~35′, Δ +3.8) · Inhibitor (~38′, Δ +2.7) · Frenzy (~41′, Δ +6.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~37′) · Spirit Resilience (~30′) · Spirit Shielding (~16′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Battle Vest (~14′) · Weapon Shielding (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Debuff Reducer (~31′, Δ +2.8) · Reactive Barrier (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~31′). 68% người chơi lối này mua.
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). 89% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 87% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 98% người chơi lối này mua.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 84% người chơi lối này mua.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~18′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Nâng từ Extra Spirit mua trước đó. 97% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 67% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Spirit Rend: giữ lại, nâng lên Spirit Rend khoảng ~30′ (nâng cấp không tốn thêm ô). Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Spirit Rend** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Shredder mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +7.8% so với món cùng giá mua cùng lúc. 60% người chơi lối này mua.
- **Toxic Bullets** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +6.5% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 61% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 73% người chơi lối này mua.
- **Spirit Shielding** (Kháng phép): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **11.1%** số trận dùng build · thắng **50.2%** (+0.1 so với trung bình các lối) · 5 build, 135,044 trận

Kỹ năng: `1 1 3 2 1 4 1 3 3 4 2 3 2 2 4` · nâng tối đa 1. Phi Bài Ma Thuật → 3. Đụng Là Sấy → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~5′, bán sau) · Quicksilver Reload (~7′, phù phép 1) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health để trụ lane. Rapid Rounds, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Battle Vest (~14′) · Surge of Power (~17′, phù phép 1) · Enchanter's Emblem (~17′) · Fortitude (~20′) · Dispel Magic (~20′) · Weakening Headshot (~22′, Δ +2.3) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~10′) → Surge of Power (~17′), Rapid Rounds (~8′) → Swift Striker (~13′), Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Toxic Bullets (~27′, Δ +2.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Crippling Headshot (~37′, Δ +3.9) · Spellslinger (~38′, Δ +7.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~22′) → Crippling Headshot (~37′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Spirit Rend (~30′, Δ +3.5) · Escalating Exposure (~35′, Δ +3.8) · Inhibitor (~38′, Δ +2.7) · Frenzy (~41′, Δ +6.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~37′) · Spirit Resilience (~30′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Weapon Shielding (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Divine Barrier (~41′, Δ +2.6) · Debuff Reducer (~31′, Δ +2.8) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~31′). 65% người chơi lối này mua.
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). 100% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô). 94% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 100% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 100% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 94% người chơi lối này mua.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Nâng từ Extra Spirit mua trước đó. 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 91% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 71% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. Thắng +3.9% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +7.8% so với món cùng giá mua cùng lúc.
- **Spirit Rend** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +6.5% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 63% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 69% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 67% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.8% so với món cùng giá mua cùng lúc.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **8.6%** số trận dùng build · thắng **50.0%** (−0.1 so với trung bình các lối) · 6 build, 105,231 trận

Món đặc trưng: **Spirit Shielding**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.6), Metal Skin (Δ −10.2), Capacitor (Δ −3.6), Healbane (Δ −4.2), Infuser (Δ −2.4), Opening Rounds (Δ −3.9), Plated Armor (Δ −5.4), Cultist Sacrifice (Δ −5.4), Headhunter (Δ −3.7), Bullet Resilience (Δ −5.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Quicksilver Reload (~7′, phù phép 1) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) · Grit (~12′, Δ +2.2) | Mua lần lượt từ trái sang phải. Extra Health, Grit để trụ lane. Rapid Rounds, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Spirit Shielding (~16′) · Surge of Power (~17′, phù phép 1) · Enchanter's Emblem (~17′) · Fortitude (~20′) · Dispel Magic (~20′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~12′) → Spirit Shielding (~16′), Rapid Rounds (~8′) → Swift Striker (~13′), Extra Spirit (~10′) → Surge of Power (~17′), Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Toxic Bullets (~27′, Δ +2.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Spellslinger (~38′, Δ +7.8) · Inhibitor (~38′, Δ +2.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Spirit Rend (~30′, Δ +3.5) · Escalating Exposure (~35′, Δ +3.8) · Crippling Headshot (~37′, Δ +3.9) · Divine Barrier (~41′, Δ +2.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~36′, Δ +1.6) · Spellbreaker (~37′) · Spirit Resilience (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~14′) · Juggernaut (~38′, Δ +1.5) · Weapon Shielding (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Reactive Barrier (~24′) · Debuff Reducer (~31′, Δ +2.8) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). 100% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 95% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +2.2% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 100% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 100% người chơi lối này mua.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Grit mua trước đó. 94% người chơi lối này mua.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Nâng từ Extra Spirit mua trước đó. 95% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 80% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 84% người chơi lối này mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Toxic Bullets** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.5% so với món cùng giá mua cùng lúc. 92% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +6.0% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +7.8% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.7% so với món cùng giá mua cùng lúc. 97% người chơi lối này mua.
- **Spirit Rend** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.6% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 95% người chơi lối này mua.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 83% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.3% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 92% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.8% so với món cùng giá mua cùng lúc.

</details>

## Yamato

Thắng chung **47.3%** (hạng 32/44) · 3 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **52.5%** số trận dùng build · thắng **47.9%** (+0.2 so với trung bình các lối) · 24 build, 502,105 trận

Món đặc trưng: **Lifestrike**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Plated Armor (Δ −2.9), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′) · Spirit Strike (~6′) · Stalker (~8′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Mystic Shot (~14′) · Spirit Snatch (~15′) · Healbane (~15′) · Spirit Lifesteal (~15′) · Healing Booster (~17′) · Lifestrike (~19′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~6′) → Spirit Snatch (~15′), Melee Lifesteal (~4′) → Lifestrike (~19′). |
| Sức mạnh cuối trận (20′+) | Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Spirit Burn (~35′, Δ +3.5) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +3.2) · Frenzy (~37′, Δ +8.8) · Echo Shard (~37′, phù phép 1, Δ +4.5) · Scourge (~40′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~36′) · Spirit Resilience (~27′) · Counterspell (~25′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Bullet Resilience (~29′, ⚠ Δ −1.8) · Battle Vest (~16′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~27′, Δ +2.5) · Divine Barrier (~38′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 86% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~19′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~15′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 87% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 82% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 99% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 89% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 78% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 65% người chơi lối này mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Melee Lifesteal mua trước đó. 77% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Tuyệt Kỹ Rút Kiếm). Thắng +2.3% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.5% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.4% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Refresher** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +5.2% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.6% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +8.8% so với món cùng giá mua cùng lúc.
- **Echo Shard** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Tuyệt Kỹ Rút Kiếm). Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 68% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 62% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 60% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 63% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **34.2%** số trận dùng build · thắng **47.2%** (−0.4 so với trung bình các lối) · 4 build, 326,461 trận

Món đặc trưng: **Enchanter's Emblem**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Metal Skin (Δ −8.4), Plated Armor (Δ −2.9), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′) · Spirit Strike (~6′) · Stalker (~8′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Grit (~13′) · Mystic Shot (~14′) · Healbane (~15′) · Spirit Lifesteal (~15′) · Enchanter's Emblem (~17′) · Healing Booster (~17′) · Reactive Barrier (~21′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~13′) → Reactive Barrier (~21′). |
| Sức mạnh cuối trận (20′+) | Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Spirit Burn (~35′, Δ +3.5) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~36′) · Spirit Resilience (~27′) · Counterspell (~25′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Bullet Resilience (~29′, ⚠ Δ −1.8) · Juggernaut (~36′) · Battle Vest (~16′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~27′, Δ +2.5) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 100% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 100% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 99% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính.
- **Grit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 98% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 99% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 98% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Tuyệt Kỹ Rút Kiếm). Thắng +2.3% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.5% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.4% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Refresher** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +5.2% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.6% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. 98% người chơi lối này mua.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 100% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 100% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.5% so với món cùng giá mua cùng lúc.

</details>

### 3. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **12.4%** số trận dùng build · thắng **48.0%** (+0.3 so với trung bình các lối) · 9 build, 118,050 trận

Món đặc trưng: **Mystic Vulnerability**, **Escalating Exposure**, **Spirit Shredder**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′) · Spirit Strike (~6′) · Stalker (~8′) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~13′) · Mystic Shot (~14′) · Spirit Snatch (~15′) · Healbane (~15′) · Healing Booster (~17′) · Spirit Shredder (~19′, Δ +2.1) · Mystic Vulnerability (~24′, Δ +2.3) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~10′) → Improved Spirit (~13′), Spirit Strike (~6′) → Spirit Snatch (~15′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~35′, Δ +3.5) · Escalating Exposure (~36′, Δ +3.2) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Vulnerability (~24′) → Escalating Exposure (~36′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Hunter's Aura (~23′, Δ +2.7) · Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Scourge (~40′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~36′) · Spirit Resilience (~27′) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~16′) · Bullet Resilience (~29′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~21′) · Debuff Reducer (~27′, Δ +2.5) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 90% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 85% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~15′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 83% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~13′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. 97% người chơi lối này mua.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 100% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 88% người chơi lối này mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +2.1% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Mảnh của Escalating Exposure: giữ lại, nâng lên Escalating Exposure khoảng ~36′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc. 82% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.5% so với món cùng giá mua cùng lúc. 90% người chơi lối này mua.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Mystic Vulnerability mua trước đó. Thắng +3.2% so với món cùng giá mua cùng lúc. 90% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.4% so với món cùng giá mua cùng lúc. 91% người chơi lối này mua.
- **Refresher** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +5.2% so với món cùng giá mua cùng lúc. 92% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.6% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Hunter's Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Tuyệt Kỹ Rút Kiếm). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 88% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 81% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>
