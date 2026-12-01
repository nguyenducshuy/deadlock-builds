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
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Grit (~5′) · Extra Spirit (~7′) · Opening Rounds (~8′) · Mystic Burst (~9′) · Mystic Expansion (~12′, phù phép 1) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′) · Reactive Barrier (~14′) · Tankbuster (~16′) · Compress Cooldown (~17′, phù phép 1) · Healbane (~18′) · Greater Expansion (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~7′) → Improved Spirit (~11′), Mystic Expansion (~12′) → Greater Expansion (~21′), Mystic Burst (~9′) → Tankbuster (~16′), Grit (~5′) → Reactive Barrier (~14′). |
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
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extra Spirit (~9′) · Grit (~9′) · Mystic Burst (~11′) · Mystic Expansion (~14′, phù phép 1) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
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
| Cốt lõi giữa trận (10–22′) | Opening Rounds (~8′) · Reactive Barrier (~11′) · Improved Spirit (~13′) · Compress Cooldown (~15′, phù phép 1) · Express Shot (~16′) · Tankbuster (~21′) · Spirit Lifesteal (~23′, Δ +1.7) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~5′) → Improved Spirit (~13′), Mystic Burst (~11′) → Tankbuster (~21′), Grit (~8′) → Reactive Barrier (~11′), High-Velocity Rounds (~3′) → Opening Rounds (~8′), High-Velocity Rounds (~3′) → Express Shot (~16′). |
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
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~14′) · Compress Cooldown (~18′, phù phép 2) · Enchanter's Emblem (~18′) · Tankbuster (~18′) · Rapid Recharge (~19′) · Greater Expansion (~20′) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~5′) → Tankbuster (~18′), Mystic Expansion (~7′) → Greater Expansion (~20′), Extra Charge (~5′) → Rapid Recharge (~19′), Extra Spirit (~9′) → Improved Spirit (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′) · Cheat Death (~31′) · Spirit Burn (~31′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +4.1) · Witchmail (~43′, Δ +3.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~18′) → Superior Cooldown (~23′). |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.7) · Diviner's Kevlar (~41′, Δ +4.1) · Scourge (~41′, Δ +5.9) · Ethereal Shift (~45′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~40′) · Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~30′) · Divine Barrier (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Chuông Gọi, cấu máu nhiều hơn ở lane. Ném chuông dọa người để giành linh hồn từ lính cũng hay. Lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Chuông Gọi dễ vượt mốc sát thương nên mỗi lần tích đầy là chuông sau nổ đau hơn. Sau lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cửa Đa Không Gian để đặt cửa xa hơn, dễ đi gank, cướp mục tiêu và chạy thoát. Sau này lên Greater Expansion.
- **Grit** (Đi đường (0–10′)): Khiên rẻ để đổi máu ở lane, đỡ một pha burst. Lên Reactive Barrier sau.
- **Extra Spirit** (Đi đường (0–10′)): Cả va chạm lẫn vụ nổ của Chuông Gọi đều ăn AP. Lane gặp đối thủ khó chịu thì cân nhắc đồ trâu trước. Sau này lên Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn bãi quái nhanh đầu game và chịu đòn lính tốt hơn. Giữa game lên Cultist Sacrifice nếu muốn farm rừng địch.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Chuông và Xe Đẩy Hành Lý đau hơn, có thêm chút hồi máu rất cần. Muốn mua đồ tiện ích thì bỏ qua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cửa Đa Không Gian vì cửa thiếu hồi chiêu nhất, gần như trận nào cũng có cửa. Đừng chạy ra xa khỏi cửa của mình. Sau này lên Superior Cooldown. Món riêng của lối AP Burst, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Lane gặp tướng phép thì lên trước. Còn khỏe là chuông ném nhanh và đau hơn. Món riêng của lối AP Burst, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Đẩy Xe Đẩy Hành Lý dập tường dễ vượt mốc, cứ vài giây là có thêm sát thương xuyên kháng. Đừng cố lên sớm khi đang thua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp chuông nhanh hơn, spam Chuông Gọi liên tục. Mốc phép chính cùng Greater Expansion.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Chuông nổ rộng hơn, Xe Đẩy Hành Lý và cửa đặt xa hơn. Ai dùng cửa nhiều thì rất hợp.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Chuông, xe đẩy và cửa ra liên tục. Cửa hết là đặt cửa mới ngay được.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chống chết một lần, rồi chạy qua cửa của bạn. Lúc nó kích hoạt thì đừng mơ đánh tiếp, chạy ngay.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chuông rồi Xe Đẩy Hành Lý là đủ kích đốt, ai trúng cũng bị cắt hồi. Lên rồi thì bán Healbane. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Chuông Gọi: làm chậm, hút máu và nổ thêm lần nữa quanh mục tiêu. Ném quanh người thay vì vào người để ăn vụ nổ. Thắng nhiều hơn món cùng giá 4,1%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Ăn phép là chuông hồi nhanh hơn. Hợp giữa và cuối game, lúc thủ nhà trước đội phép rất ngon. Thắng nhiều hơn món cùng giá 3,9%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho đồng đội và lính xung quanh, dắt cả đội qua cửa gank. Đồng đội như McGinnis có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 2,7%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần Bắt Cóc Khách là có khiên và thêm AP. Ult liên tục thì buff liên tục, đi rừng địch tìm mồi. Thắng nhiều hơn món cùng giá 4,1%.
- **Scourge** (Món mạnh thay thế): Bật cho tank hoặc carry đứng đầu của đội để họ có kháng phép và aura sát thương. Đội có tank tốt thì hợp. Thắng nhiều hơn món cùng giá 5,9%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc, chờ cửa hồi để chạy. Dùng khi bị lao vào đúng lúc hết chiêu. Thắng nhiều hơn món cùng giá 4,1%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm khi gặp đội hồi máu nhiều. Có Spirit Burn thì bán.
- **Indomitable** (Kháng phép): Bị choáng trước khi kịp đặt cửa là chết. Món này chặn cú choáng hay câm lặng đầu tiên, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Gặp tướng phép burst mạnh thì lên. Chặn bớt một phát lớn.
- **Counterspell** (Kháng phép): Sau khi Bắt Cóc Khách thường bị lao vào trả đũa. Gạt chặn rồi chạy qua cửa.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay súng bắn nhanh thì cân nhắc. Doorman hơi giấy nên không phải lúc nào cũng hợp.
- **Battle Vest** (Kháng đạn): Món xanh rẻ đầu game, kháng đạn khi còn khỏe. Đi cùng Fortitude để có mốc trâu sớm.
- **Reactive Barrier** (Giải khống chế): Doorman hay đứng sát đám địch, có khiên khi bị choáng hay trói rất hữu ích. Gặp tướng nhiều khống chế thì lên.
- **Debuff Reducer** (Giải khống chế): Giảm thời gian khống chế và hiệu ứng. Gặp Paradox, Lady Geist hay đối thủ nhiều trang bị chủ động thì mua.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng và cho khiên cho đồng đội, cứu carry khỏi ult Pocket hay burst. Cũng tự bật cho mình được.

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

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Doorman bay chậm, có món này last hit và bắn nổ chuông từ xa dễ hơn. Cuối game bán. Sau này lên Opening Rounds.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Chuông Gọi, cấu máu nhiều hơn ở lane. Ném chuông dọa người để giành linh hồn từ lính cũng hay. Lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Chuông Gọi dễ vượt mốc sát thương nên mỗi lần tích đầy là chuông sau nổ đau hơn. Sau lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cửa Đa Không Gian để đặt cửa xa hơn, dễ đi gank, cướp mục tiêu và chạy thoát.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh đi xoay lane và gank. Lên Trophy Collector ngay nếu muốn.
- **Extra Spirit** (Đi đường (0–10′)): Cả va chạm lẫn vụ nổ của Chuông Gọi đều ăn AP. Lane gặp đối thủ khó chịu thì cân nhắc đồ trâu trước. Sau này lên Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn bãi quái nhanh đầu game và chịu đòn lính tốt hơn. Giữa game lên Cultist Sacrifice nếu muốn farm rừng địch. Thường bán quanh phút 25.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Thêm sát thương súng lên mục tiêu còn nhiều máu. Nếu đi món này thì nên mua sớm, giữa game bán. Món riêng của lối AP Trâu, lối khác ít mua.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Đi cửa khắp bản đồ cả trận, mỗi lần hạ gục hay hỗ trợ là cộng dồn linh hồn và tầm. Thua lane nặng thì đừng mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Dùng ngay trước Bắt Cóc Khách để khách không kịp chạy tới thang máy, dễ ăn trả phòng trễ. Gặp tướng cơ động như Infernus, Dynamo thì lên sớm. Món riêng của lối AP Trâu, lối khác ít mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Chuông và Xe Đẩy Hành Lý đau hơn, có thêm chút hồi máu rất cần. Muốn mua đồ tiện ích thì bỏ qua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp chuông nhanh hơn, spam Chuông Gọi liên tục. Mốc phép chính cùng Greater Expansion. Món riêng của lối AP Trâu, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Đẩy Xe Đẩy Hành Lý dập tường dễ vượt mốc, cứ vài giây là có thêm sát thương xuyên kháng. Đừng cố lên sớm khi đang thua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chuông rồi Xe Đẩy Hành Lý là đủ kích đốt, ai trúng cũng bị cắt hồi. Lên rồi thì bán Healbane. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Chuông Gọi: làm chậm, hút máu và nổ thêm lần nữa quanh mục tiêu. Ném quanh người thay vì vào người để ăn vụ nổ. Thắng nhiều hơn món cùng giá 4,1%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Món vui là chính, bay đi xa. Muốn thắng thì đừng mua. Thắng nhiều hơn món cùng giá 6,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Ăn phép là chuông hồi nhanh hơn. Hợp giữa và cuối game, lúc thủ nhà trước đội phép rất ngon. Thắng nhiều hơn món cùng giá 3,9%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật cho tank hoặc carry đứng đầu của đội để họ có kháng phép và aura sát thương. Đội có tank tốt thì hợp. Thắng nhiều hơn món cùng giá 5,9%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho đồng đội và lính xung quanh, dắt cả đội qua cửa gank. Đồng đội như McGinnis có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 2,7%.
- **Majestic Leap** (Món mạnh thay thế): Bay lên cao lấy góc để Bắt Cóc Khách rồi dùng xe đẩy và cửa dẫn khách về phía đồng đội. Món tùy chọn. Thắng nhiều hơn món cùng giá 3,5%.
- **Hunter's Aura** (Món mạnh thay thế): Đứng gần một mục tiêu là giảm kháng đạn và tốc bắn nó gấp đôi. Hợp nếu bạn hay đi rình một mình. Thắng nhiều hơn món cùng giá 3,0%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc, chờ cửa hồi để chạy. Dùng khi bị lao vào đúng lúc hết chiêu. Thắng nhiều hơn món cùng giá 4,1%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm khi gặp đội hồi máu nhiều. Có Spirit Burn thì bán.
- **Indomitable** (Kháng phép): Bị choáng trước khi kịp đặt cửa là chết. Món này chặn cú choáng hay câm lặng đầu tiên, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Gặp tướng phép burst mạnh thì lên. Chặn bớt một phát lớn.
- **Counterspell** (Kháng phép): Sau khi Bắt Cóc Khách thường bị lao vào trả đũa. Gạt chặn rồi chạy qua cửa.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay súng bắn nhanh thì cân nhắc. Doorman hơi giấy nên không phải lúc nào cũng hợp.
- **Battle Vest** (Kháng đạn): Món xanh rẻ đầu game, kháng đạn khi còn khỏe. Đi cùng Fortitude để có mốc trâu sớm.
- **Reactive Barrier** (Giải khống chế): Doorman hay đứng sát đám địch, có khiên khi bị choáng hay trói rất hữu ích. Gặp tướng nhiều khống chế thì lên.
- **Debuff Reducer** (Giải khống chế): Giảm thời gian khống chế và hiệu ứng. Gặp Paradox, Lady Geist hay đối thủ nhiều trang bị chủ động thì mua.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng và cho khiên cho đồng đội, cứu carry khỏi ult Pocket hay burst. Cũng tự bật cho mình được.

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
| Đi đường (0–10′) | Headshot Booster (~3′) · Extra Charge (~4′) · Mystic Burst (~8′) · Sprint Boots (~10′) · Mystic Expansion (~11′, phù phép 4) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Headshot Booster, Extra Charge, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Recharging Rush (~14′) · Enchanter's Emblem (~15′) · Rapid Recharge (~16′) · Compress Cooldown (~19′, phù phép 4) · Tankbuster (~20′) · Duration Extender (~22′, phù phép 4) · Weakening Headshot (~28′, Δ +2.4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~16′), Mystic Burst (~8′) → Tankbuster (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′) · Superior Duration (~28′, Δ +1.5) · Diviner's Kevlar (~38′, Δ +3.8) · Scourge (~40′, Δ +3.3) · Crippling Headshot (~40′, Δ +2.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~22′) → Superior Duration (~28′), Mystic Expansion (~11′) → Greater Expansion (~25′), Weakening Headshot (~28′) → Crippling Headshot (~40′). |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +6.2) · Spiritual Overflow (~38′, Δ +3.5) · Witchmail (~38′, Δ +4.2) · Cheat Death (~40′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +2.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~35′, Δ +2.2) · Spirit Resilience (~26′) · Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Plated Armor (~37′) · Battle Vest (~20′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~33′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Cấu máu đầu game bằng phát bắn trúng đầu. Mảnh của Headhunter, đang ăn thì dồn tiền cho đồ phép luôn.
- **Extra Charge** (Đi đường (0–10′)): Thêm lượt Xung Động Năng, có nâng cấp thêm lượt là tung liên tục. Sát thương thật sự đến khi chiêu này lên cấp cao. Sau này lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Thêm burst ở lane, Xung Động Năng trúng đau hơn. Lên Tankbuster.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay đi gank. Lên Enduring Speed hoặc Trophy Collector.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút được cả cụm rộng hơn. Món cho mốc sức mạnh phép đầu tiên. Sau này lên Greater Expansion.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ sát thương là hồi thêm lượt Xung Động Năng. Bắn trúng đầu bằng Headhunter thì gần như được lượt miễn phí.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội phép mà ít khống chế thì lên. Còn khỏe là thêm kháng phép và giảm hồi chiêu.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Nhiều lượt và nạp nhanh cho Xung Động Năng, món cốt lõi không bao giờ bán. Đang thua thì có thể để sau. Món riêng của lối AP, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh hơn. Thường mua ngay sau lần ult đầu tiên.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Gặp tướng trâu trên 3k máu hay nhiều kháng phép thì rất đáng. Sát thương xuyên kháng. Món riêng của lối AP, lối khác ít mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để giữ đối thủ trong hố lâu hơn, cả đội có thêm thời gian dồn sát thương. Sau này lên Superior Duration.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Trúng đầu là trừ kháng đạn. Hợp khi đội bạn nhiều tướng súng. Sau này lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,4%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tầm và bán kính cho mọi chiêu và trang bị. Ult giữa hố boss giữa bản đồ là phủ hết, mua sớm được.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Ult kéo dài hơn và Hào Quang Hồi Phục cũng lâu hơn. Cần Refresher hay Unstoppable thì để sau. Thắng nhiều hơn món cùng giá 1,5%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Có khiên và AP khi bật Hố Đen Trong Tay, đứng vận ult chắc hơn. Thêm giảm hồi chiêu ult. Thắng nhiều hơn món cùng giá 3,8%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật cho mình trước khi ult hoặc cho tank đội. Mạnh cuối game khi gặp đội nhiều phép. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Trúng đầu là trừ kháng và cắt hồi. Mua cuối game khi đối thủ nhiều kháng hay có carry mạnh. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,2%.
- **Magic Carpet** (Món mạnh thay thế): Bay đi miễn làm chậm, thêm một cách chạy. Có thể thay Warp Stone. Thắng nhiều hơn món cùng giá 6,2%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích tốc bắn, AP và hút máu phép. Hợp lối Gun-AP. Thắng nhiều hơn món cùng giá 3,5%.
- **Witchmail** (Món mạnh thay thế): Ăn phép nhiều là chiêu hồi nhanh. Gặp Infernus thì đứng trong lửa là ult hồi rất nhanh. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần khi bị burst lúc đang ult. Cuối game rất có ích. Thắng nhiều hơn món cùng giá 4,2%.
- **Spirit Burn** (Chống hồi máu): Đủ sát thương phép là đốt và cắt hồi. Hợp cuối game cho build full AP. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Kháng phép): Bị choáng hay câm lặng nhiều thì lên, nâng từ Reactive Barrier. Đang gánh thì đi cùng Unstoppable, đang thua thì đừng. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Resilience** (Kháng phép): Ăn nhiều sát thương phép thì lên, có thể bán Enchanter's Emblem để thay.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon dồn phép vào bạn giữa lúc ult thì món này chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay đội bạn bị bắn nhiều thì lên. Hết ô cũng là món nâng dễ.
- **Plated Armor** (Kháng đạn): Chống súng và hiệu ứng từ đạn. Gặp Haze, Infernus, Wraith, Vyper thì rất ngon.
- **Battle Vest** (Kháng đạn): Gặp từ ba tướng súng trở lên thì mua sớm, đi cùng Return Fire là đầu game rất trâu. Có đồ chính rồi thì bán. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi Hoá Lượng Tử là hỏng pha mở giao tranh. Rất cần khi gặp Infernus, Shiv. Lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm lặng. Không muốn đi đồ xóa hiệu ứng thì mua, sau lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Unstoppable** (Giải khống chế): Bật để không bị ngắt khi vận Hố Đen Trong Tay. Gặp khống chế nhiều là món bắt buộc, nhất là cuối game.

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

- **Headshot Booster** (Đi đường (0–10′)): Cấu máu đầu game bằng phát bắn trúng đầu. Mảnh của Headhunter, đang ăn thì dồn tiền cho đồ phép luôn.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay đi gank. Lên Enduring Speed hoặc Trophy Collector.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt để vào vị trí ult. Mảnh của Arcane Surge.
- **Extra Charge** (Đi đường (0–10′)): Thêm lượt Xung Động Năng, có nâng cấp thêm lượt là tung liên tục. Sát thương thật sự đến khi chiêu này lên cấp cao.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút được cả cụm rộng hơn. Món cho mốc sức mạnh phép đầu tiên. Sau này lên Greater Expansion.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi dùng Hào Quang Hồi Phục hay Hố Đen Trong Tay là tăng tầm, thời gian và AP. Rất mạnh đầu game, nhưng có tiếng động báo hiệu.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh hơn. Thường mua ngay sau lần ult đầu tiên. Sau này lên Superior Cooldown.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội phép mà ít khống chế thì lên. Còn khỏe là thêm kháng phép và giảm hồi chiêu.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để giữ đối thủ trong hố lâu hơn, cả đội có thêm thời gian dồn sát thương. Sau này lên Superior Duration.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Dịch chuyển nhanh thêm kháng đạn, vào ult bất ngờ đối thủ không kịp phản ứng. Gặp tướng bay thì mua sớm.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giảm hồi chiêu cả bộ, Xung Động Năng và ult ra nhiều hơn. Cần Refresher hay Unstoppable thì để sau.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tầm và bán kính cho mọi chiêu và trang bị. Ult giữa hố boss giữa bản đồ là phủ hết, mua sớm được.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Ult kéo dài hơn và Hào Quang Hồi Phục cũng lâu hơn. Cần Refresher hay Unstoppable thì để sau. Thắng nhiều hơn món cùng giá 1,5%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Có khiên và AP khi bật Hố Đen Trong Tay, đứng vận ult chắc hơn. Thêm giảm hồi chiêu ult. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,8%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Ăn phép nhiều là chiêu hồi nhanh. Gặp Infernus thì đứng trong lửa là ult hồi rất nhanh. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chống chết một lần khi bị burst lúc đang ult. Cuối game rất có ích. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,2%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho đồng đội và lính quanh bạn. Đội nhiều súng thì càng hợp. Thắng nhiều hơn món cùng giá 2,7%.
- **Indomitable** (Món mạnh thay thế): Bị choáng hay câm lặng nhiều thì lên, nâng từ Reactive Barrier. Đang gánh thì đi cùng Unstoppable, đang thua thì đừng. Thắng nhiều hơn món cùng giá 2,2%.
- **Siphon Bullets** (Món mạnh thay thế): Bắn là hút máu tối đa đối thủ. Lựa chọn cho build Tank khi gặp đội trâu. Thắng nhiều hơn món cùng giá 2,4%.
- **Scourge** (Món mạnh thay thế): Bật cho mình trước khi ult hoặc cho tank đội. Mạnh cuối game khi gặp đội nhiều phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Chống hồi máu): Đủ sát thương phép là đốt và cắt hồi. Hợp cuối game cho build full AP. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Resilience** (Kháng phép): Ăn nhiều sát thương phép thì lên, có thể bán Enchanter's Emblem để thay.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon dồn phép vào bạn giữa lúc ult thì món này chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay đội bạn bị bắn nhiều thì lên. Hết ô cũng là món nâng dễ.
- **Plated Armor** (Kháng đạn): Chống súng và hiệu ứng từ đạn. Gặp Haze, Infernus, Wraith, Vyper thì rất ngon.
- **Battle Vest** (Kháng đạn): Gặp từ ba tướng súng trở lên thì mua sớm, đi cùng Return Fire là đầu game rất trâu. Có đồ chính rồi thì bán. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi Hoá Lượng Tử là hỏng pha mở giao tranh. Rất cần khi gặp Infernus, Shiv. Lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm lặng. Không muốn đi đồ xóa hiệu ứng thì mua, sau lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Unstoppable** (Giải khống chế): Bật để không bị ngắt khi vận Hố Đen Trong Tay. Gặp khống chế nhiều là món bắt buộc, nhất là cuối game.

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

- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt để vào vị trí ult. Mảnh của Arcane Surge.
- **Arcane Surge** (Đi đường (0–10′)): Lướt nhảy rồi dùng Hào Quang Hồi Phục hay Hố Đen Trong Tay là tăng tầm, thời gian và AP. Rất mạnh đầu game, nhưng có tiếng động báo hiệu.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay đi gank. Lên Enduring Speed hoặc Trophy Collector.
- **Trophy Collector** (Đi đường (0–10′)): Thêm tầm chiêu, tốc chạy và linh hồn mỗi khi có mạng hay hỗ trợ. Mua càng sớm càng tốt rồi chạy khắp các trận đánh.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút được cả cụm rộng hơn. Món cho mốc sức mạnh phép đầu tiên. Sau này lên Ballistic Enchantment.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh hơn. Thường mua ngay sau lần ult đầu tiên. Sau này lên Superior Cooldown.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Đạn bay nhanh hơn, dễ bắn trúng. Mảnh của Opening Rounds.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để giữ đối thủ trong hố lâu hơn, cả đội có thêm thời gian dồn sát thương. Sau này lên Superior Duration.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu cho bạn và đồng đội đứng trong Hào Quang Hồi Phục. Mua khi đang thua lane. Món riêng của lối Gun-AP, lối khác ít mua.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Dọn lính nhanh và thêm chút AP. Về sau bán để lên Armor Piercer. Món riêng của lối Gun-AP, lối khác ít mua.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ sát thương là hồi thêm lượt Xung Động Năng. Bắn trúng đầu bằng Headhunter thì gần như được lượt miễn phí.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Dịch chuyển nhanh thêm kháng đạn, vào ult bất ngờ đối thủ không kịp phản ứng. Gặp tướng bay thì mua sớm.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Ult kéo dài hơn và Hào Quang Hồi Phục cũng lâu hơn. Cần Refresher hay Unstoppable thì để sau. Thắng nhiều hơn món cùng giá 1,5%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tầm và bán kính cho mọi chiêu và trang bị. Ult giữa hố boss giữa bản đồ là phủ hết, mua sớm được.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ, Xung Động Năng và ult ra nhiều hơn. Cần Refresher hay Unstoppable thì để sau.
- **Ballistic Enchantment** (Sức mạnh cuối trận (20′+)): Phù phép vào Hố Đen Trong Tay để ult to hơn, hút trúng càng nhiều tướng thì súng càng mạnh. Món cốt lõi cho lối Gun-AP. Món riêng của lối Gun-AP, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Ăn phép nhiều là chiêu hồi nhanh. Gặp Infernus thì đứng trong lửa là ult hồi rất nhanh. Thắng nhiều hơn món cùng giá 4,2%.
- **Diviner's Kevlar** (Món mạnh thay thế): Có khiên và AP khi bật Hố Đen Trong Tay, đứng vận ult chắc hơn. Thêm giảm hồi chiêu ult. Thắng nhiều hơn món cùng giá 3,8%.
- **Spirit Burn** (Món mạnh thay thế): Đủ sát thương phép là đốt và cắt hồi. Hợp cuối game cho build full AP. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Món mạnh thay thế): Bị choáng hay câm lặng nhiều thì lên, nâng từ Reactive Barrier. Đang gánh thì đi cùng Unstoppable, đang thua thì đừng. Thắng nhiều hơn món cùng giá 2,2%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần khi bị burst lúc đang ult. Cuối game rất có ích. Thắng nhiều hơn món cùng giá 4,2%.
- **Spirit Resilience** (Kháng phép): Ăn nhiều sát thương phép thì lên, có thể bán Enchanter's Emblem để thay.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon dồn phép vào bạn giữa lúc ult thì món này chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay đội bạn bị bắn nhiều thì lên. Hết ô cũng là món nâng dễ.
- **Plated Armor** (Kháng đạn): Chống súng và hiệu ứng từ đạn. Gặp Haze, Infernus, Wraith, Vyper thì rất ngon.
- **Battle Vest** (Kháng đạn): Gặp từ ba tướng súng trở lên thì mua sớm, đi cùng Return Fire là đầu game rất trâu. Có đồ chính rồi thì bán. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi Hoá Lượng Tử là hỏng pha mở giao tranh. Rất cần khi gặp Infernus, Shiv. Lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm lặng. Không muốn đi đồ xóa hiệu ứng thì mua, sau lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Unstoppable** (Giải khống chế): Bật để không bị ngắt khi vận Hố Đen Trong Tay. Gặp khống chế nhiều là món bắt buộc, nhất là cuối game.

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

- **Mystic Burst** (Đi đường (0–10′)): Đi với Phát Bắn Tích Tụ là chuẩn bài, mỗi lần tích đầy thì phát tên kế tiếp nổ thêm sát thương. Sau lên Tankbuster.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Phát Bắn Tích Tụ để cấu máu ở lane trong lúc chưa có cú. Đang muốn dồn mạng sớm thì bỏ qua được. Sau này lên Rapid Recharge.
- **High-Velocity Rounds** (Đi đường (0–10′)): Tên và đạn bay nhanh hơn, dễ trúng hơn khi bắn xen giữa các phát tên. Lên Opening Rounds.
- **Extra Spirit** (Đi đường (0–10′)): Thêm AP rẻ, cả tên lẫn cú đều đau hơn. Gặp đội cơ động thì có thể lấy Slowing Hex thay. Sau này lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt. Talon chẳng có gì để chạy trước khi có Mưa Tên. Sau này lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ cho tên và Cú Săn Người. Định đi Surge of Power thì bỏ qua.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Viên đạn kế tiếp gây thêm phép, đi cùng Opening Rounds đầu game để chốt mạng.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Săn Người để thả cú thường xuyên hơn. Mốc phép quan trọng đầu game. Sau này lên Superior Cooldown.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ sát thương súng là hồi thêm lượt Phát Bắn Tích Tụ, rất dễ kích. Giao tranh có thêm một phát tên to.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát tên lớn xuyên kháng phép, đau hơn với tướng trâu. Nếu đã có Mystic Reverb thì không cần vội.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp nhanh cho Phát Bắn Tích Tụ. Cố có trước trận rift đầu tiên.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt né khi bị đuổi. Bị dí nhiều thì phải có, không thì mua sau Superior Cooldown.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có khiên khi bị choáng, trói hay câm lặng. Không phải trận nào cũng cần, thường mua trước để lên Indomitable. Thắng nhiều hơn món cùng giá 2,0%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ phép để trụ lâu hơn khi bắn tên từ xa. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 4,5%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cú, bẫy và Mưa Tên hồi nhanh hơn, ở trên trời nhiều hơn. Đi theo lối Mưa Tên thì càng nên lên sớm.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Phát Bắn Tích Tụ: phát tên nổ thêm lần nữa quanh mục tiêu. Món cốt lõi cuối game. Thắng nhiều hơn món cùng giá 2,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Phát tên to là đủ kích đốt, có luôn cắt hồi. Gần như trận nào cũng nên có.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chặn một lần khống chế cứng như hất ngã, thêm kháng. Gặp Haze hay đội bắt lẻ thì lên. Thắng nhiều hơn món cùng giá 1,9%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng là tích tốc bắn, AP và hút máu. Có thể thay một món súng rẻ, nhưng nên giữ Recharging Rush. Thắng nhiều hơn món cùng giá 3,6%.
- **Superior Duration** (Món mạnh thay thế): Mưa Tên kéo dài hơn, bay lâu hơn. Bẫy cũng nguyền lâu hơn nếu bạn hay dùng bẫy. Thắng nhiều hơn món cùng giá 3,9%.
- **Escalating Exposure** (Món mạnh thay thế): Bẫy, tên và cú cùng cộng dồn khuếch đại lên một mục tiêu, cú lao vào là chết. Hợp cuối game. Thắng nhiều hơn món cùng giá 3,1%.
- **Unstoppable** (Món mạnh thay thế): Chỉ khi bị hất ngã hay khống chế quá nhiều. Đa số trận Counterspell rẻ hơn mà đủ dùng. Thắng nhiều hơn món cùng giá 2,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần để kịp chạy hoặc làm một pha quan trọng. Hợp khi bạn đang gánh cuối game. Thắng nhiều hơn món cùng giá 4,1%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Món trừ kháng cuối game. Thắng nhiều hơn món cùng giá 2,1%.
- **Counterspell** (Kháng phép): Gạt chặn được hất ngã hay chiêu của Lash, Rem. Món trâu đáng mua nhất nếu bạn gạt chuẩn.
- **Spellbreaker** (Kháng phép): Cuối game có tiền mà vẫn bị dồn chết thì lên. Chặn bớt một phát phép lớn.
- **Spirit Resilience** (Kháng phép): Ăn burst phép nhiều quá thì mua. Xuống máu là thêm kháng phép. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Gặp lane súng hay đội nhiều súng thì lên. Còn khỏe là có kháng đạn và sát thương súng.
- **Debuff Reducer** (Giải khống chế): Gặp Shiv, Infernus, Mirage thì giảm thời gian hiệu ứng. Sau lên Unstoppable hoặc Spellbreaker.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, chủ yếu để chống Shiv, Infernus, Mirage.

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

- **Mystic Burst** (Đi đường (0–10′)): Đi với Phát Bắn Tích Tụ là chuẩn bài, mỗi lần tích đầy thì phát tên kế tiếp nổ thêm sát thương. Sau lên Tankbuster.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Phát Bắn Tích Tụ để cấu máu ở lane trong lúc chưa có cú. Đang muốn dồn mạng sớm thì bỏ qua được. Sau này lên Rapid Recharge.
- **High-Velocity Rounds** (Đi đường (0–10′)): Tên và đạn bay nhanh hơn, dễ trúng hơn khi bắn xen giữa các phát tên. Lên Opening Rounds.
- **Extra Spirit** (Đi đường (0–10′)): Thêm AP rẻ, cả tên lẫn cú đều đau hơn. Gặp đội cơ động thì có thể lấy Slowing Hex thay. Sau này lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt. Talon chẳng có gì để chạy trước khi có Mưa Tên. Sau này lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ cho tên và Cú Săn Người. Định đi Surge of Power thì bỏ qua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Săn Người để thả cú thường xuyên hơn. Mốc phép quan trọng đầu game. Sau này lên Superior Cooldown. Món riêng của lối AP Trâu, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có thêm AP, kháng phép và giảm hồi chiêu. Món trâu được mua nhiều nhất, gặp đội phép thì càng nên có.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát tên lớn xuyên kháng phép, đau hơn với tướng trâu. Nếu đã có Mystic Reverb thì không cần vội.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp nhanh cho Phát Bắn Tích Tụ. Cố có trước trận rift đầu tiên.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt né khi bị đuổi. Bị dí nhiều thì phải có, không thì mua sau Superior Cooldown.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có khiên khi bị choáng, trói hay câm lặng. Không phải trận nào cũng cần, thường mua trước để lên Indomitable. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Gặp Shiv, Infernus, Mirage thì giảm thời gian hiệu ứng. Sau lên Unstoppable hoặc Spellbreaker.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cú, bẫy và Mưa Tên hồi nhanh hơn, ở trên trời nhiều hơn. Đi theo lối Mưa Tên thì càng nên lên sớm.
- **Counterspell** (Sức mạnh cuối trận (20′+)): Gạt chặn được hất ngã hay chiêu của Lash, Rem. Món trâu đáng mua nhất nếu bạn gạt chuẩn. Món riêng của lối AP Trâu, lối khác ít mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Phát Bắn Tích Tụ: phát tên nổ thêm lần nữa quanh mục tiêu. Món cốt lõi cuối game. Thắng nhiều hơn món cùng giá 2,6%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chặn một lần khống chế cứng như hất ngã, thêm kháng. Gặp Haze hay đội bắt lẻ thì lên. Thắng nhiều hơn món cùng giá 1,9%.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Cuối game có tiền mà vẫn bị dồn chết thì lên. Chặn bớt một phát phép lớn. Món riêng của lối AP Trâu, lối khác ít mua.
- **Superior Duration** (Món mạnh thay thế): Mưa Tên kéo dài hơn, bay lâu hơn. Bẫy cũng nguyền lâu hơn nếu bạn hay dùng bẫy. Thắng nhiều hơn món cùng giá 3,9%.
- **Escalating Exposure** (Món mạnh thay thế): Bẫy, tên và cú cùng cộng dồn khuếch đại lên một mục tiêu, cú lao vào là chết. Hợp cuối game. Thắng nhiều hơn món cùng giá 3,1%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích tốc bắn, AP và hút máu. Có thể thay một món súng rẻ, nhưng nên giữ Recharging Rush. Thắng nhiều hơn món cùng giá 3,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần để kịp chạy hoặc làm một pha quan trọng. Hợp khi bạn đang gánh cuối game. Thắng nhiều hơn món cùng giá 4,1%.
- **Spirit Burn** (Chống hồi máu): Phát tên to là đủ kích đốt, có luôn cắt hồi. Gần như trận nào cũng nên có.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Món trừ kháng cuối game. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Resilience** (Kháng phép): Ăn burst phép nhiều quá thì mua. Xuống máu là thêm kháng phép. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Gặp lane súng hay đội nhiều súng thì lên. Còn khỏe là có kháng đạn và sát thương súng.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, chủ yếu để chống Shiv, Infernus, Mirage.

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
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~11′) · Healbane (~16′) · Mystic Vulnerability (~18′) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Compress Cooldown (~20′, phù phép 4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′) · Superior Duration (~26′, Δ +2.1) · Spirit Burn (~32′, Δ +2.8) · Mystic Reverb (~35′, phù phép 3, Δ +5.3) · Witchmail (~38′, Δ +5.0) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~26′), Mystic Expansion (~13′) → Greater Expansion (~26′). Hết ô thì bán theo thứ tự: Extra Regen. |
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

- **Headshot Booster** (Đi đường (0–10′)): Cấu rẻ bằng súng khi Đạp Xuống Đất đang hồi. Muốn dồn hết vào sát thương dậm thì bỏ qua, mua rồi thì sau bán, không cần lên Headhunter.
- **Mystic Burst** (Đi đường (0–10′)): Món đầu tiên cho lối chơi dậm. Đạp Xuống Đất từ trên mái nhà hay Quất Roi trúng đủ mạnh là ăn thêm một cục sát thương. Sau lên Tankbuster.
- **Extra Spirit** (Đi đường (0–10′)): Mỗi cú dậm và roi đều đau hơn, Quất Roi cũng hồi nhiều hơn. AP rẻ đầu game, lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Móc Kéo. Móc làm mới nhảy trên không nên bay cao gấp đôi, dậm xuống đau hơn hẳn. Cuối game cần ô thì bán.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cú Quật Tử Thần cho tầm túm rộng hơn, quật được nhiều người. Cố có trước giao tranh Rift, sau lên Greater Expansion.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Đạp Xuống Đất và Quất Roi là phần lớn sát thương, cả hai đều ăn AP. Mua sau Quicksilver Reload để chạm mốc đồ phép đầu tiên.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Càng bay cao Đạp Xuống Đất càng đau. Thêm lượt lướt để lên cao hơn, sau ghép Stamina Mastery.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội nhiều phép thì mua để có kháng phép. Giữ trên ngưỡng máu là có thêm AP và giảm hồi chiêu.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Món sát thương tốt nhất cho bản AP, nhất là khi đối thủ có tướng nhiều máu như Abrams, Mo & Krill, Bebop. Đối thủ ít máu thì lên Boundless Spirit trước.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Nhảy ba lần, đi lại trên không cực tốt để lên cao dậm. Không mua Majestic Leap thì lấy món này.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Quật Tử Thần để có ult thường xuyên hơn. Ult sẵn thì đi tìm giao tranh, đang hồi thì chơi chậm lại. Món riêng của lối AP, lối khác ít mua.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Bật lên cao có lá chắn, rồi dậm xuống luôn. Ổn định nhưng Warp Stone thường tốt hơn. Món riêng của lối AP, lối khác ít mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Ult túm rộng hơn, chiêu lan rộng hơn, Spirit Burn dễ dính nhiều người.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Đồ di chuyển rất hợp Lash nếu dư ô, bay lên rồi dậm xuống. Chỉ mua sau món 6.4k đầu tiên. Thắng nhiều hơn món cùng giá 7,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu kèm sát thương nổ. Chọn món này hoặc Mystic Reverb, Reverb cho sát thương tổng cao hơn. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Đạp Xuống Đất để dậm nổ thêm một đợt sát thương lớn. Bản đồ mới khó dậm chuẩn nên tùy trận. Thắng nhiều hơn món cùng giá 3,7%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Gặp đội nhiều phép thì bắn cho chúng câm lặng, sát thương phép của chúng giảm hẳn. Thắng nhiều hơn món cùng giá 6,7%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu trước khi Đạp Xuống Đất để trừ kháng phép, cú dậm đau hơn. Gặp Victor, Yamato hay đội nhiều kháng thì mua. Thắng nhiều hơn món cùng giá 4,6%.
- **Lucky Shot** (Món mạnh thay thế): Thêm sát thương súng theo tỉ lệ, hợp khi chơi Lash lai súng cuối game. Thắng nhiều hơn món cùng giá 4,9%.
- **Spellslinger** (Món mạnh thay thế): Lash dùng chiêu liên tục nên giữ cộng dồn dễ. Đối thủ ít hồi máu thì món này cho Lash nhiều hơn Spirit Burn. Thắng nhiều hơn món cùng giá 9,5%.
- **Diviner's Kevlar** (Món mạnh thay thế): Hay bị dồn chết lúc đang vận ult thì mua để có lá chắn. Rất cuối game, thường thì Refresher tốt hơn. Thắng nhiều hơn món cùng giá 4,7%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu mạnh thì mua ngay, mỗi cú dậm và roi đều cắt hồi. Có Spirit Burn rồi thì bán.
- **Toxic Bullets** (Chống hồi máu): Gặp Shiv, Geist hay tướng hồi máu nhiều và bạn bắn trúng đều thì mua. Sau đợt giảm sức mạnh thì kém hơn trước. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Witchmail** (Kháng phép): Lash hồi chiêu ngắn nên mỗi lần ăn phép là có chiêu sớm hơn, đi cùng Superior Cooldown khi gặp đội nhiều phép như Seven. Thắng nhiều hơn món cùng giá 3,9%.
- **Indomitable** (Kháng phép): Cú Quật Tử Thần cần vận chiêu trọn vẹn. Món này giải lần choáng hay câm lặng đầu tiên, hợp khi đối thủ ít khống chế. Thắng nhiều hơn món cùng giá 2,1%.
- **Spellbreaker** (Kháng phép): Gặp phép dồn có thể bắn rơi bạn giữa trời như Pocket hay Dynamo thì mua, đòn lớn đầu tiên bị giảm hẳn.
- **Juggernaut** (Kháng đạn): Nâng từ Enduring Speed, chống súng khá. Đang thắng thì có món này lao vào bớt rủi ro hẳn.
- **Battle Vest** (Kháng đạn): Kháng đạn đầu game khi gặp lane súng.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi cho mình hoặc đồng đội, kèm lá chắn và tầm. Dùng khi cần bán bớt đồ mà vẫn muốn giải. Thắng nhiều hơn món cùng giá 3,3%.
- **Unstoppable** (Giải khống chế): Gần như bắt buộc ở món 6.4k thứ hai. Bấm ngay trước khi ult, nhất là khi Abrams hay Mo có Phantom Punch hoặc đối thủ nhiều Knockdown.
- **Debuff Reducer** (Giải khống chế): Gặp Holliday, Mo & Krill, Pocket thì mua. Ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,9%.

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

- **Mystic Burst** (Đi đường (0–10′)): Món đầu tiên cho lối chơi dậm. Đạp Xuống Đất từ trên mái nhà hay Quất Roi trúng đủ mạnh là ăn thêm một cục sát thương. Sau lên Tankbuster.
- **Extra Spirit** (Đi đường (0–10′)): Mỗi cú dậm và roi đều đau hơn, Quất Roi cũng hồi nhiều hơn. AP rẻ đầu game, lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Móc Kéo. Móc làm mới nhảy trên không nên bay cao gấp đôi, dậm xuống đau hơn hẳn. Cuối game cần ô thì bán.
- **Extra Stamina** (Đi đường (0–10′)): Càng bay cao Đạp Xuống Đất càng đau. Thêm lượt lướt để lên cao hơn, sau ghép Stamina Mastery.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cú Quật Tử Thần cho tầm túm rộng hơn, quật được nhiều người. Cố có trước giao tranh Rift, sau lên Greater Expansion.
- **Grit** (Đi đường (0–10′)): Bật lá chắn ngay trước khi lao vào dậm để đối thủ không phạt lại kịp. Sau nâng lên đồ lá chắn. Thắng nhiều hơn món cùng giá 1,8%.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Quất Roi: roi đau hơn nên hồi máu nhiều hơn, dùng xong là đầy đạn để bắn tiếp khi roi hồi chiêu. Đổi máu ở lane rất tốt.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Đạp Xuống Đất và Quất Roi là phần lớn sát thương, cả hai đều ăn AP. Mua sau Quicksilver Reload để chạm mốc đồ phép đầu tiên.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội nhiều phép thì mua để có kháng phép. Giữ trên ngưỡng máu là có thêm AP và giảm hồi chiêu.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu mạnh thì mua ngay, mỗi cú dậm và roi đều cắt hồi. Có Spirit Burn rồi thì bán. Món riêng của lối Tank, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Món sát thương tốt nhất cho bản AP, nhất là khi đối thủ có tướng nhiều máu như Abrams, Mo & Krill, Bebop. Đối thủ ít máu thì lên Boundless Spirit trước.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Nhảy ba lần, đi lại trên không cực tốt để lên cao dậm. Không mua Majestic Leap thì lấy món này.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Gặp choáng ở lane như Bebop, Haze thì mua. Có lá chắn khi bị khống chế, sau lên Indomitable.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn và chạy nhanh cho mình hoặc đồng đội, sau lên Divine Barrier.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Đồ di chuyển rất hợp Lash nếu dư ô, bay lên rồi dậm xuống. Chỉ mua sau món 6.4k đầu tiên. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 7,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu kèm sát thương nổ. Chọn món này hoặc Mystic Reverb, Reverb cho sát thương tổng cao hơn. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Đạp Xuống Đất để dậm nổ thêm một đợt sát thương lớn. Bản đồ mới khó dậm chuẩn nên tùy trận. Thắng nhiều hơn món cùng giá 3,7%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Cú Quật Tử Thần cần vận chiêu trọn vẹn. Món này giải lần choáng hay câm lặng đầu tiên, hợp khi đối thủ ít khống chế. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,1%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Xóa hiệu ứng bất lợi cho mình hoặc đồng đội, kèm lá chắn và tầm. Dùng khi cần bán bớt đồ mà vẫn muốn giải. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu trước khi Đạp Xuống Đất để trừ kháng phép, cú dậm đau hơn. Gặp Victor, Yamato hay đội nhiều kháng thì mua. Thắng nhiều hơn món cùng giá 4,6%.
- **Spiritual Overflow** (Món mạnh thay thế): Món gần cuối khi đã giàu: bán Mystic Shot đi rồi lấy món này, bắn trúng tướng để có AP, tốc bắn và hút máu phép. Thắng nhiều hơn món cùng giá 3,6%.
- **Witchmail** (Món mạnh thay thế): Lash hồi chiêu ngắn nên mỗi lần ăn phép là có chiêu sớm hơn, đi cùng Superior Cooldown khi gặp đội nhiều phép như Seven. Thắng nhiều hơn món cùng giá 3,9%.
- **Diviner's Kevlar** (Món mạnh thay thế): Hay bị dồn chết lúc đang vận ult thì mua để có lá chắn. Rất cuối game, thường thì Refresher tốt hơn. Thắng nhiều hơn món cùng giá 4,7%.
- **Spellbreaker** (Kháng phép): Gặp phép dồn có thể bắn rơi bạn giữa trời như Pocket hay Dynamo thì mua, đòn lớn đầu tiên bị giảm hẳn.
- **Counterspell** (Kháng phép): Rất tùy trận, dùng để chặn ult như Drifter hay Apollo. Thường Unstoppable tốt hơn.
- **Spirit Resilience** (Kháng phép): Nếu chỉ mua được một món kháng phép thì món này tốt hơn Spellbreaker. Mua khi bị phép dồn nhiều. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Unstoppable** (Giải khống chế): Gần như bắt buộc ở món 6.4k thứ hai. Bấm ngay trước khi ult, nhất là khi Abrams hay Mo có Phantom Punch hoặc đối thủ nhiều Knockdown.
- **Debuff Reducer** (Giải khống chế): Gặp Holliday, Mo & Krill, Pocket thì mua. Ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,9%.
- **Dispel Magic** (Giải khống chế): Gặp Knockdown, Infernus hay bom của Bebop thì mua để giải. Slowing Hex mạnh lên nên cần nhiều hơn.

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

- **Extra Charge** (Đi đường (0–10′)): Luôn có thêm một Trụ Súng Tí Hon sẵn sàng. Đặt dồn trụ để ép Guardian đối thủ, sau lên Rapid Recharge.
- **Intensifying Magazine** (Đi đường (0–10′)): Món súng mạnh nhất cho McGinnis: súng của bà vốn bắn càng lâu càng nhanh nên khoảng tăng dần không thành vấn đề. Đánh lính, tướng, Guardian đều đau, có thể bỏ Monster Rounds. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Extra Stamina** (Đi đường (0–10′)): McGinnis chỉ có 2 thanh thể lực nên thêm một lượt lướt khác hẳn ở lane, chạy thoát kẻ lao vào. Sau lên Arcane Surge.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Trụ Súng Tí Hon để trụ bắn từ xa hơn. Nếu nâng ult trước thì đặt vào Loạt Pháo Oanh Tạc cho bắn tới người đang lùi. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,7%.
- **Extra Spirit** (Đi đường (0–10′)): Thêm DPS cho trụ và tường nổ đau hơn. Đầu game chưa thấy nhiều, sang giữa game mới rõ, sau ghép Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Trụ đánh lính yếu, súng cần thêm sát thương lên lính để dọn lane nhanh đầu game. Thường bán quanh phút 28.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Bạn đứng sau trụ nên giữ trên ngưỡng máu dễ, Trụ Y Tế còn hồi máu. Có kháng phép, AP và giảm hồi chiêu gần như miễn phí.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Loạt Pháo Oanh Tạc để có ult thường xuyên hơn. Mua sau khi vừa ult vì đang hồi chiêu thì không giảm. Sau lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đạn trụ là sát thương phép nên kháng phép đối thủ luôn bị trừ, đồng đội cũng ăn theo. Món chính cho bản trụ, sau lên Escalating Exposure. Món riêng của lối AP, lối khác ít mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Trụ và tường làm chậm mọi người trúng phải, kẻ lao vào khó tới được bạn. Hợp khi gặp tướng chạy nhanh, sau lên Lightning Scroll. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Trụ, ult và tường đều cắt hồi máu liên tục. Gặp Victor, Geist hay tướng hút máu mà đội chưa ai có thì mua sớm.
- **Heroic Aura** (Cốt lõi giữa trận (10–22′)): Tăng kháng đạn và tốc bắn cho đồng đội lẫn trụ, DPS trụ tăng vọt. Đẩy mục tiêu và lính Rift rất tốt, hay bị nhắm thì mua Stamina Mastery trước. Thắng nhiều hơn món cùng giá 2,0%.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Có tổng cộng 5 trụ và hồi nhanh hơn. Mua sớm để giành Rift, giấu trụ ở góc chỉ bắn khi đối thủ bước vào vòng.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Loạt Pháo Oanh Tạc để bắn lâu hơn. Đi cùng Unstoppable hay Indomitable để ult không bị ngắt. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,8%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều trụ, nhiều tường, nhiều Trụ Y Tế hơn. Rất hợp khi đánh boss giữa hoặc thủ nhà. Món riêng của lối AP, lối khác ít mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tường dài hơn, hồi máu rộng hơn, ult phủ rộng hơn, trụ bắn xa hơn. Đối thủ khó nhảy ra khỏi vùng pháo. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Trụ đứng gần như mãi, dễ có nhiều trụ cùng lúc. Ult, tường, Trụ Y Tế và cả Unstoppable đều kéo dài. Thắng nhiều hơn món cùng giá 3,2%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Có hai trụ trên sân là kích Spirit Burn trong chớp mắt, đốt và cắt hồi máu cả đám. Mua khi đối thủ hồi máu nhiều và không có đồ giải. Thắng nhiều hơn món cùng giá 3,7%.
- **Lightning Scroll** (Sức mạnh cuối trận (20′+)): Ai trúng Loạt Pháo Oanh Tạc là choáng thêm một lần, không chạy ra được. Hợp nhất khi đối thủ có ult phải vận như Dynamo, Haze, Mo & Krill, Seven. Thắng nhiều hơn món cùng giá 1,8%.
- **Unstoppable** (Món mạnh thay thế): Luôn bật trước khi ult để không bị choáng ngắt. Gặp đội lao vào như Shiv, Abrams, Lash thì bật rồi cứ đánh cạnh trụ. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Món mạnh thay thế): Giải lần choáng đầu tiên từ ult của Rem, Lash, Mina, Paradox, Mo & Krill hay móc của Bebop. Khó mua cả món này lẫn Unstoppable, chọn một. Thắng nhiều hơn món cùng giá 2,9%.
- **Refresher** (Món mạnh thay thế): Đồ xa xỉ cuối game. Dùng hết trụ, Trụ Y Tế và ult rồi bấm để làm thêm một lượt khi đang phá nhà hoặc thủ nhà. Thắng nhiều hơn món cùng giá 3,7%.
- **Ethereal Shift** (Món mạnh thay thế): Nút hoảng loạn: miễn sát thương ngắn để sống sót khi bị lao vào. Thắng nhiều hơn món cùng giá 3,4%.
- **Crippling Headshot** (Chống hồi máu): Đội chưa ai có thì mua: trừ kháng cho súng, trụ và Mercurial Magnum, lại cắt hồi máu. Mua sớm khi đối thủ hồi nhiều hoặc kháng cao. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Witchmail** (Kháng phép): Gặp đội đánh phép đều thì mua, ăn phép là chiêu hồi nhanh hơn, cứ thế mà rải trụ và tường liên tục. Thắng nhiều hơn món cùng giá 1,9%.
- **Juggernaut** (Kháng đạn): Haze hay Wraith bắn bạn sẽ bị giảm tốc bắn, làm chậm cũng bớt dính. Mua khi dư tiền mà hết ô, gặp tướng cận chiến hay tốc bắn cao.
- **Debuff Reducer** (Giải khống chế): Mảnh để lên Unstoppable. Mua sớm thì khi bị Lash ult vẫn kịp dựng tường, cũng đỡ sát thương theo thời gian. Thắng nhiều hơn món cùng giá 2,4%.
- **Reactive Barrier** (Giải khống chế): Có lá chắn khi bị khống chế. Gặp đội nhiều choáng thì mua rồi lên Indomitable. Thắng nhiều hơn món cùng giá 2,4%.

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

- **Intensifying Magazine** (Đi đường (0–10′)): Món súng mạnh nhất cho McGinnis: súng của bà vốn bắn càng lâu càng nhanh nên khoảng tăng dần không thành vấn đề. Đánh lính, tướng, Guardian đều đau, có thể bỏ Monster Rounds. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Extra Stamina** (Đi đường (0–10′)): McGinnis chỉ có 2 thanh thể lực nên thêm một lượt lướt khác hẳn ở lane, chạy thoát kẻ lao vào. Sau lên Arcane Surge. Sau này lên Stamina Mastery.
- **Sprint Boots** (Đi đường (0–10′)): McGinnis chậm và hay bị đuổi. Đi một mình thì lên Trophy Collector, còn lại giữ lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Trụ đánh lính yếu, súng cần thêm sát thương lên lính để dọn lane nhanh đầu game. Thường bán quanh phút 28.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm để không bị kẹt xa trụ, quan trọng nhất là lúc ult vì bà tự bị chậm. Gần như bắt buộc cho bản ult. Món riêng của lối Gun, lối khác ít mua.
- **Heroic Aura** (Cốt lõi giữa trận (10–22′)): Tăng kháng đạn và tốc bắn cho đồng đội lẫn trụ, DPS trụ tăng vọt. Đẩy mục tiêu và lính Rift rất tốt, hay bị nhắm thì mua Stamina Mastery trước. Thắng nhiều hơn món cùng giá 2,0%.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Trụ và Mercurial Magnum kích được, trừ kháng đạn cho đồng đội súng như Wraith, Haze. Mua khi gặp tướng trâu. Món riêng của lối Gun, lối khác ít mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Trụ Y Tế hồi cho bạn nhiều hơn, sau lên Healing Tempo.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giờ bắn gì cũng trừ kháng đạn. Mua sớm nếu cần trừ kháng, sau lên Crippling Headshot. Món riêng của lối Gun, lối khác ít mua.
- **Stamina Mastery** (Sức mạnh cuối trận (20′+)): Kẻ lao vào rất thích bắt McGinnis. Thêm lượt lướt để chạy, leo nhà, kích Arcane Surge nhiều hơn. Thắng nhiều hơn món cùng giá 1,9%.
- **Warp Stone** (Sức mạnh cuối trận (20′+)): Dịch chuyển để leo nhà hoặc thoát khỏi chỗ hiểm. Tầm chiêu cao thì đi xa hơn.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên để có kháng hiệu ứng bất lợi và chạy nhanh, đỡ được các đòn choáng dài như lao của Abrams.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Ai đứng trong Trụ Y Tế cũng được tốc bắn và chạy nhanh. Chỉ đáng khi bạn nâng hồi máu trước ult.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Đội chưa ai có thì mua: trừ kháng cho súng, trụ và Mercurial Magnum, lại cắt hồi máu. Mua sớm khi đối thủ hồi nhiều hoặc kháng cao. Món riêng của lối Gun, lối khác ít mua. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Unstoppable** (Món mạnh thay thế): Luôn bật trước khi ult để không bị choáng ngắt. Gặp đội lao vào như Shiv, Abrams, Lash thì bật rồi cứ đánh cạnh trụ. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Món mạnh thay thế): Giải lần choáng đầu tiên từ ult của Rem, Lash, Mina, Paradox, Mo & Krill hay móc của Bebop. Khó mua cả món này lẫn Unstoppable, chọn một. Thắng nhiều hơn món cùng giá 2,9%.
- **Spirit Burn** (Chống hồi máu): Có hai trụ trên sân là kích Spirit Burn trong chớp mắt, đốt và cắt hồi máu cả đám. Mua khi đối thủ hồi máu nhiều và không có đồ giải. Thắng nhiều hơn món cùng giá 3,7%.
- **Healbane** (Chống hồi máu): Trụ, ult và tường đều cắt hồi máu liên tục. Gặp Victor, Geist hay tướng hút máu mà đội chưa ai có thì mua sớm.
- **Juggernaut** (Kháng đạn): Haze hay Wraith bắn bạn sẽ bị giảm tốc bắn, làm chậm cũng bớt dính. Mua khi dư tiền mà hết ô, gặp tướng cận chiến hay tốc bắn cao.
- **Debuff Reducer** (Giải khống chế): Mảnh để lên Unstoppable. Mua sớm thì khi bị Lash ult vẫn kịp dựng tường, cũng đỡ sát thương theo thời gian. Thắng nhiều hơn món cùng giá 2,4%.
- **Reactive Barrier** (Giải khống chế): Có lá chắn khi bị khống chế. Gặp đội nhiều choáng thì mua rồi lên Indomitable. Thắng nhiều hơn món cùng giá 2,4%.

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

- **Extra Spirit** (Đi đường (0–10′)): Món mua đầu tiên: Dù Khai Huyền Kết Liễu và cú cắn của Nụ Hôn Ma Cà Rồng đều đau hơn. Sau ghép Improved Spirit.
- **Mystic Burst** (Đi đường (0–10′)): Cú chém dù đủ mạnh để kích món này, cứ sạc đầy là có thêm một đòn nổ. Farm rừng nhanh hơn, sau lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Dù Khai Huyền Kết Liễu để chém xa hơn, đứng chỗ an toàn hơn mà vẫn trúng. Sau lên Greater Expansion.
- **Extra Stamina** (Đi đường (0–10′)): Mina chết khi không chạy được. Thêm một lượt lướt rẻ, sau lên Stamina Mastery.
- **Grit** (Đi đường (0–10′)): Lá chắn rẻ để đỡ một đợt dồn, đổi máu ở lane có lợi hơn. Sau nâng lên Reactive Barrier hoặc đồ lá chắn.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dù Khai Huyền Kết Liễu: sạc xong là cú chém đau hơn, nạp đầy đạn và bắn nhanh hơn. Giữ sát thương đều trong giao tranh dài.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mua ngay sau Quicksilver Reload. Đạn của Mina có sát thương phép từ Nụ Hôn Ma Cà Rồng nên AP cũng là sát thương súng.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lượt lướt trên không cộng với Biến Ảnh Đàn Dơi, rất khó bị bắt. Hết ô thì nâng đồ khác trước rồi mua sau.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú chém dù sạc đầy vượt ngưỡng sát thương nên cứ vài giây lại có một đòn bỏ qua kháng phép. Cần cho lối dồn sát thương lăn cầu tuyết.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn trừ kháng phép, cả đội được hút máu phép lên mục tiêu. Cú cắn của Nụ Hôn Ma Cà Rồng đau hơn hẳn, sau lên Spirit Rend.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có lá chắn miễn phí khi bị choáng hay câm lặng. Thường mua Dispel Magic trước, cái này để sau nếu đối thủ có chiêu khống chế khó đoán, rồi lên Indomitable.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Biến Ảnh Đàn Dơi để có chiêu thoát sớm hơn. Mua sớm nếu bạn hay bị bắt khi chiêu đang hồi. Sau này lên Superior Cooldown.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Hồi chiêu cực quan trọng với Mina: nhiều cú chém, nhiều lần bay, nhiều cú cắn hơn mỗi trận đánh.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chém dù cộng một cú cắn là đốt được mục tiêu và cắt hồi máu. Mua trước Boundless Spirit, farm cũng nhanh.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bất tử theo ý muốn: lao vào, khi bị quay lại đánh thì bật, ra ngoài bắn tiếp. Cũng dùng để câu giờ chờ chiêu hồi. Thắng nhiều hơn món cùng giá 4,1%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Mina luôn là người bị nhảy vào đầu tiên. Món này mua thêm thời gian để Biến Ảnh Đàn Dơi bay ra. Thắng nhiều hơn món cùng giá 6,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần thả Huyết Dạ Câm Lặng là có lá chắn và AP tạm thời, ult cũng hồi nhanh hơn. Thắng nhiều hơn món cùng giá 5,5%.
- **Spiritual Overflow** (Món mạnh thay thế): Nụ Hôn Ma Cà Rồng khiến Mina bắn suốt trận nên tích món này nhanh. AP từ đây quay lại làm cú chém dù đau hơn. Thắng nhiều hơn món cùng giá 3,0%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu tốt thì mua khi gặp tướng hồi máu, hoặc khi cả đội đối thủ đều lên kháng phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Siphon Bullets** (Món mạnh thay thế): Cuối game gặp đội nhiều tướng trâu máu cao thì mua, bắn là hút máu tối đa của chúng. Thắng nhiều hơn món cùng giá 3,1%.
- **Spellslinger** (Món mạnh thay thế): Mina dùng chiêu liên tục nên giữ cộng dồn dễ, tốc bắn và nạp đạn tăng để bắn kích Nụ Hôn Ma Cà Rồng. Thắng nhiều hơn món cùng giá 6,3%.
- **Toxic Bullets** (Chống hồi máu): Gặp đội nhiều tướng trâu hoặc tự hồi máu thì rất ngon: chảy máu theo máu tối đa và cắt hồi.
- **Indomitable** (Kháng phép): Đỡ lần choáng hay ru ngủ kế tiếp để còn kịp Biến Ảnh Đàn Dơi. Bán Extra Health để lấy món này nếu cần.
- **Spellbreaker** (Kháng phép): Mina rất mỏng khi Biến Ảnh Đàn Dơi đang hồi. Đòn phép lớn đầu tiên bị cắt bớt nên sống để bay tiếp.
- **Spirit Shielding** (Kháng phép): Gặp lane phép dồn mạnh thì mua. Thay cho đồ di chuyển giữa game nếu đối thủ toàn tướng nổ phép.
- **Dispel Magic** (Giải khống chế): Bị Slowing Hex, đốt, tước vũ khí thì giải rồi bay đi. Phần lớn trận nên có, có thể thay Extra Stamina.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều tước vũ khí, nguyền hay hiệu ứng bất lợi thì mua, sau lên Dispel Magic, Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 1,7%.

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

- **Extra Spirit** (Đi đường (0–10′)): Món mua đầu tiên: Dù Khai Huyền Kết Liễu và cú cắn của Nụ Hôn Ma Cà Rồng đều đau hơn. Sau ghép Improved Spirit.
- **Mystic Burst** (Đi đường (0–10′)): Cú chém dù đủ mạnh để kích món này, cứ sạc đầy là có thêm một đòn nổ. Farm rừng nhanh hơn, sau lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Dù Khai Huyền Kết Liễu để chém xa hơn, đứng chỗ an toàn hơn mà vẫn trúng. Sau lên Greater Expansion.
- **Extra Stamina** (Đi đường (0–10′)): Mina chết khi không chạy được. Thêm một lượt lướt rẻ, sau lên Stamina Mastery.
- **Grit** (Đi đường (0–10′)): Lá chắn rẻ để đỡ một đợt dồn, đổi máu ở lane có lợi hơn. Sau nâng lên Reactive Barrier hoặc đồ lá chắn. Sau này lên Spirit Shielding.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mua ngay sau Quicksilver Reload. Đạn của Mina có sát thương phép từ Nụ Hôn Ma Cà Rồng nên AP cũng là sát thương súng.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú chém dù sạc đầy vượt ngưỡng sát thương nên cứ vài giây lại có một đòn bỏ qua kháng phép. Cần cho lối dồn sát thương lăn cầu tuyết.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn trừ kháng phép, cả đội được hút máu phép lên mục tiêu. Cú cắn của Nụ Hôn Ma Cà Rồng đau hơn hẳn, sau lên Spirit Rend.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Gặp lane phép dồn mạnh thì mua. Thay cho đồ di chuyển giữa game nếu đối thủ toàn tướng nổ phép.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Bị Slowing Hex, đốt, tước vũ khí thì giải rồi bay đi. Phần lớn trận nên có, có thể thay Extra Stamina. Món riêng của lối AP Trâu, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có lá chắn miễn phí khi bị choáng hay câm lặng. Thường mua Dispel Magic trước, cái này để sau nếu đối thủ có chiêu khống chế khó đoán, rồi lên Indomitable.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Cú chém dù, đạn có Nụ Hôn Ma Cà Rồng và cú cắn đều là sát thương phép, làm gì cũng hồi máu. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Gặp nhiều tước vũ khí, nguyền hay hiệu ứng bất lợi thì mua, sau lên Dispel Magic, Spellbreaker hoặc Unstoppable. Món riêng của lối AP Trâu, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bất tử theo ý muốn: lao vào, khi bị quay lại đánh thì bật, ra ngoài bắn tiếp. Cũng dùng để câu giờ chờ chiêu hồi. Thắng nhiều hơn món cùng giá 4,1%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Nụ Hôn Ma Cà Rồng khiến Mina bắn suốt trận nên tích món này nhanh. AP từ đây quay lại làm cú chém dù đau hơn. Thắng nhiều hơn món cùng giá 3,0%.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Mina rất mỏng khi Biến Ảnh Đàn Dơi đang hồi. Đòn phép lớn đầu tiên bị cắt bớt nên sống để bay tiếp. Món riêng của lối AP Trâu, lối khác ít mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Mina luôn là người bị nhảy vào đầu tiên. Món này mua thêm thời gian để Biến Ảnh Đàn Dơi bay ra. Thắng nhiều hơn món cùng giá 6,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần thả Huyết Dạ Câm Lặng là có lá chắn và AP tạm thời, ult cũng hồi nhanh hơn. Món riêng của lối AP Trâu, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,5%.
- **Escalating Exposure** (Món mạnh thay thế): Dơi từ Huyết Dạ Câm Lặng trúng nhiều lần nên cộng dồn khuếch đại nhanh, ult đau hơn hẳn. Thắng nhiều hơn món cùng giá 2,6%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu tốt thì mua khi gặp tướng hồi máu, hoặc khi cả đội đối thủ đều lên kháng phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Siphon Bullets** (Món mạnh thay thế): Cuối game gặp đội nhiều tướng trâu máu cao thì mua, bắn là hút máu tối đa của chúng. Thắng nhiều hơn món cùng giá 3,1%.
- **Silencer** (Món mạnh thay thế): Đồ lăn cầu tuyết, chỉ mua khi đang thắng. Bắn trúng là đối thủ bị câm lặng và giảm sát thương phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Chống hồi máu): Chém dù cộng một cú cắn là đốt được mục tiêu và cắt hồi máu. Mua trước Boundless Spirit, farm cũng nhanh.
- **Toxic Bullets** (Chống hồi máu): Gặp đội nhiều tướng trâu hoặc tự hồi máu thì rất ngon: chảy máu theo máu tối đa và cắt hồi.
- **Indomitable** (Kháng phép): Đỡ lần choáng hay ru ngủ kế tiếp để còn kịp Biến Ảnh Đàn Dơi. Bán Extra Health để lấy món này nếu cần.
- **Counterspell** (Kháng phép): Gạt đúng chiêu khống chế hay bắt bạn giữa lúc bay. Rất mạnh khi gặp Lash hay Pocket.
- **Witchmail** (Kháng phép): Giao tranh dài ăn phép nhiều thì chiêu hồi nhanh hơn. Có thể thay bằng Refresher. Thắng nhiều hơn món cùng giá 2,5%.
- **Juggernaut** (Kháng đạn): Chống súng và làm chậm cho cuối game.
- **Divine Barrier** (Giải khống chế): Giải ult của Pocket hay hiệu ứng bất lợi, kèm lá chắn. Thay cho Dispel Magic khi cần. Thắng nhiều hơn món cùng giá 1,7%.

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

- **Mystic Regeneration** (Đi đường (0–10′)): Bọ Hung Lửa còn bám trên tướng địch là món này cứ hồi máu cho bạn. Hết ô thì bán, cùng lúc với Monster Rounds.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái rừng nhanh đầu game. Hết ô thì bán món này hoặc Mystic Regeneration trước. Thường bán quanh phút 30.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Viscous, Abrams, Mo & Krill, Kelvin, Rem hay đối thủ có đồ hút máu thì mua sớm. Cuối game có thể bán lấy đồ trâu lớn.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn và chút sát thương súng, mỗi băng tích được nhiều Dấu Ấn Thần Đèn hơn. Sau lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn, đầy dấu sớm hơn vài giây. Thực ra chỉ là bước đệm lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Kích nổ dấu là trừ kháng phép mục tiêu, cả đội ăn theo. Góp vào mốc đồ phép đầu tiên, sau lên Escalating Exposure.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Ricochet và Spiritual Overflow cho tốc bắn, món này cho đủ đạn để tích đầy Dấu Ấn Thần Đèn trong một băng.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Món rất mạnh khi đối thủ nhiều hiệu ứng bất lợi, giải ngay gần như mọi thứ. Gặp Infernus là mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Thả Bọ Hung Lửa, bắn tích dấu và chảy máu cùng lúc: đối thủ mất máu đều, hồi kém, bạn thì hồi nhờ Mystic Regeneration.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn đầu là trừ kháng đạn, chủ yếu để lên Crippling Headshot. Thắng nhiều hơn món cùng giá 5,1%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều Bọ Hung Lửa hơn, nhiều Lốc Cát hơn, kích nổ dấu nhanh hơn. Rất hợp Mirage.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Nếu hay dùng Lữ Khách bay thẳng vào giao tranh thì mua: có lá chắn và AP còn nguyên lúc đáp xuống. Thắng nhiều hơn món cùng giá 6,2%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Gặp Victor, Mo & Krill, Abrams hay tướng trâu hồi máu thì mua, có thể sớm hơn. Đi cùng Healbane và Bọ Hung Lửa là đối thủ gần như không đánh lại. Thắng nhiều hơn món cùng giá 2,7%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Mirage bắn một mục tiêu suốt trận nên tích câm lặng dễ. Gặp tướng phép như Lady Geist, Pocket thì mua thay hoặc cùng Inhibitor. Thắng nhiều hơn món cùng giá 4,4%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Bắn đầu tốt và đội chưa ai có thì mua: trừ kháng cả hai loại và cắt hồi máu. Thắng nhiều hơn món cùng giá 4,3%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Lốc Cát để lao thêm lần nữa: thêm cơ động, thêm sát thương, thêm né. Mua khi hay không thoát được. Thắng nhiều hơn món cùng giá 2,7%.
- **Spiritual Overflow** (Món mạnh thay thế): Chỉ cần bắn trúng tướng là có tốc bắn, AP và hút máu phép. Sát thương tăng gần như miễn phí. Thắng nhiều hơn món cùng giá 2,9%.
- **Glass Cannon** (Món mạnh thay thế): Sát thương súng lớn nếu đang có mạng và đối thủ ít kháng đạn. Chết nhiều thì mất cộng dồn, mua khi thiếu sát thương. Thắng nhiều hơn món cùng giá 2,5%.
- **Siphon Bullets** (Món mạnh thay thế): Thêm sát thương súng và hút máu tối đa trong giao tranh dài. Đi cùng Ricochet thì dính lên cả đám. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Chống hồi máu): Kích nổ Dấu Ấn Thần Đèn khi đầy dấu là đủ đốt đối thủ, cắt hồi máu luôn. Mua khi trận đang thuận. Thắng nhiều hơn món cùng giá 2,3%.
- **Indomitable** (Kháng phép): Bị choáng giữa lúc lao Lốc Cát lần hai là chết. Món này giải lần đó, cho lá chắn và giảm hồi chiêu, đỡ được ult của Mo & Krill hay Holliday.
- **Counterspell** (Kháng phép): Gạt các chiêu dễ đoán như của Lash, Abrams, Billy, Apollo hay Knockdown. Ai canh gạt tốt thì rất đáng.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều sát thương phép thì mua giữa game, sau đó có thể thêm Spellbreaker.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì mua. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Kháng đạn đầu game khi đối thủ nhiều súng. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Divine Barrier** (Giải khống chế): Khi ult của Pocket hay một hiệu ứng nặng đang lật trận thì mua. Thay Dispel Magic được.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc, nhiều móc và choáng thì mua. Sau lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Chủ yếu để đỡ Shiv và Infernus, giảm thời gian mọi hiệu ứng bất lợi.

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

- **Mystic Regeneration** (Đi đường (0–10′)): Bọ Hung Lửa còn bám trên tướng địch là món này cứ hồi máu cho bạn. Hết ô thì bán, cùng lúc với Monster Rounds.
- **Rusted Barrel** (Đi đường (0–10′)): Rất mạnh ở lane khi gặp tướng tốc bắn cao như Vyper: giảm tốc bắn và kháng đạn của nó. Lane hai súng khó thì thay Extra Spirit. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Opening Rounds** (Đi đường (0–10′)): Món súng đầu game rất tốt: thêm sát thương lên ai còn trên nửa máu, kèm chút AP.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lượt lướt, trước khi có Lốc Cát bạn gần như không có đường chạy.
- **Grit** (Đi đường (0–10′)): Lá chắn rẻ để đỡ một đợt dồn, sau nâng lên Reactive Barrier hay đồ lá chắn.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái rừng nhanh đầu game. Hết ô thì bán món này hoặc Mystic Regeneration trước. Thường bán quanh phút 30.
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Mỗi lần kích nổ Dấu Ấn Thần Đèn là giảm tốc bắn đối thủ, gần như liên tục. Rất khó chịu cho tướng súng, cuối game bán lấy đồ lớn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Viscous, Abrams, Mo & Krill, Kelvin, Rem hay đối thủ có đồ hút máu thì mua sớm. Cuối game có thể bán lấy đồ trâu lớn.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn và chút sát thương súng, mỗi băng tích được nhiều Dấu Ấn Thần Đèn hơn. Sau lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn, đầy dấu sớm hơn vài giây. Thực ra chỉ là bước đệm lên Superior Cooldown.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Ricochet và Spiritual Overflow cho tốc bắn, món này cho đủ đạn để tích đầy Dấu Ấn Thần Đèn trong một băng.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Món rất mạnh khi đối thủ nhiều hiệu ứng bất lợi, giải ngay gần như mọi thứ. Gặp Infernus là mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Thả Bọ Hung Lửa, bắn tích dấu và chảy máu cùng lúc: đối thủ mất máu đều, hồi kém, bạn thì hồi nhờ Mystic Regeneration.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng chiêu khi đang thua lane. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 1,8%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Nếu hay dùng Lữ Khách bay thẳng vào giao tranh thì mua: có lá chắn và AP còn nguyên lúc đáp xuống. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,2%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Gặp Victor, Mo & Krill, Abrams hay tướng trâu hồi máu thì mua, có thể sớm hơn. Đi cùng Healbane và Bọ Hung Lửa là đối thủ gần như không đánh lại. Thắng nhiều hơn món cùng giá 2,7%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Chỉ cần bắn trúng tướng là có tốc bắn, AP và hút máu phép. Sát thương tăng gần như miễn phí. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Mirage bắn một mục tiêu suốt trận nên tích câm lặng dễ. Gặp tướng phép như Lady Geist, Pocket thì mua thay hoặc cùng Inhibitor. Thắng nhiều hơn món cùng giá 4,4%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Thêm sát thương súng và hút máu tối đa trong giao tranh dài. Đi cùng Ricochet thì dính lên cả đám. Thắng nhiều hơn món cùng giá 3,6%.
- **Witchmail** (Món mạnh thay thế): Ăn phép là có thêm Lốc Cát và Bọ Hung Lửa sớm hơn. Mua khi đối thủ đánh phép đều. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu tốt và đội chưa ai có thì mua: trừ kháng cả hai loại và cắt hồi máu. Thắng nhiều hơn món cùng giá 4,3%.
- **Spirit Burn** (Chống hồi máu): Kích nổ Dấu Ấn Thần Đèn khi đầy dấu là đủ đốt đối thủ, cắt hồi máu luôn. Mua khi trận đang thuận. Thắng nhiều hơn món cùng giá 2,3%.
- **Indomitable** (Kháng phép): Bị choáng giữa lúc lao Lốc Cát lần hai là chết. Món này giải lần đó, cho lá chắn và giảm hồi chiêu, đỡ được ult của Mo & Krill hay Holliday.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều sát thương phép thì mua giữa game, sau đó có thể thêm Spellbreaker.
- **Counterspell** (Kháng phép): Gạt các chiêu dễ đoán như của Lash, Abrams, Billy, Apollo hay Knockdown. Ai canh gạt tốt thì rất đáng.
- **Juggernaut** (Kháng đạn): Gặp Haze, Infernus, Vindicta, Vyper, Wraith bắn nhanh thì mua: giảm tốc bắn của chúng và rũ làm chậm.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì mua. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Kháng đạn đầu game khi đối thủ nhiều súng. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Chủ yếu để đỡ Shiv và Infernus, giảm thời gian mọi hiệu ứng bất lợi.
- **Divine Barrier** (Giải khống chế): Khi ult của Pocket hay một hiệu ứng nặng đang lật trận thì mua. Thay Dispel Magic được.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc, nhiều móc và choáng thì mua. Sau lên Indomitable.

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

- **Mystic Regeneration** (Đi đường (0–10′)): Bọ Hung Lửa còn bám trên tướng địch là món này cứ hồi máu cho bạn. Hết ô thì bán, cùng lúc với Monster Rounds.
- **Opening Rounds** (Đi đường (0–10′)): Món súng đầu game rất tốt: thêm sát thương lên ai còn trên nửa máu, kèm chút AP.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái rừng nhanh đầu game. Hết ô thì bán món này hoặc Mystic Regeneration trước. Thường bán quanh phút 30.
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Mỗi lần kích nổ Dấu Ấn Thần Đèn là giảm tốc bắn đối thủ, gần như liên tục. Rất khó chịu cho tướng súng, cuối game bán lấy đồ lớn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Viscous, Abrams, Mo & Krill, Kelvin, Rem hay đối thủ có đồ hút máu thì mua sớm. Cuối game có thể bán lấy đồ trâu lớn.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn và chút sát thương súng, mỗi băng tích được nhiều Dấu Ấn Thần Đèn hơn. Sau lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn, đầy dấu sớm hơn vài giây. Thực ra chỉ là bước đệm lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Kích nổ dấu là trừ kháng phép mục tiêu, cả đội ăn theo. Góp vào mốc đồ phép đầu tiên, sau lên Escalating Exposure.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Ricochet và Spiritual Overflow cho tốc bắn, món này cho đủ đạn để tích đầy Dấu Ấn Thần Đèn trong một băng.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Món rất mạnh khi đối thủ nhiều hiệu ứng bất lợi, giải ngay gần như mọi thứ. Gặp Infernus là mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Thả Bọ Hung Lửa, bắn tích dấu và chảy máu cùng lúc: đối thủ mất máu đều, hồi kém, bạn thì hồi nhờ Mystic Regeneration.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng chiêu khi đang thua lane. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 1,8%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều Bọ Hung Lửa hơn, nhiều Lốc Cát hơn, kích nổ dấu nhanh hơn. Rất hợp Mirage.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Nếu hay dùng Lữ Khách bay thẳng vào giao tranh thì mua: có lá chắn và AP còn nguyên lúc đáp xuống. Thắng nhiều hơn món cùng giá 6,2%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Chỉ cần bắn trúng tướng là có tốc bắn, AP và hút máu phép. Sát thương tăng gần như miễn phí. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Mirage bắn một mục tiêu suốt trận nên tích câm lặng dễ. Gặp tướng phép như Lady Geist, Pocket thì mua thay hoặc cùng Inhibitor. Thắng nhiều hơn món cùng giá 4,4%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Thêm sát thương súng và hút máu tối đa trong giao tranh dài. Đi cùng Ricochet thì dính lên cả đám. Thắng nhiều hơn món cùng giá 3,6%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Lốc Cát để lao thêm lần nữa: thêm cơ động, thêm sát thương, thêm né. Mua khi hay không thoát được. Thắng nhiều hơn món cùng giá 2,7%.
- **Inhibitor** (Món mạnh thay thế): Gặp Victor, Mo & Krill, Abrams hay tướng trâu hồi máu thì mua, có thể sớm hơn. Đi cùng Healbane và Bọ Hung Lửa là đối thủ gần như không đánh lại. Thắng nhiều hơn món cùng giá 2,7%.
- **Spirit Burn** (Món mạnh thay thế): Kích nổ Dấu Ấn Thần Đèn khi đầy dấu là đủ đốt đối thủ, cắt hồi máu luôn. Mua khi trận đang thuận. Thắng nhiều hơn món cùng giá 2,3%.
- **Glass Cannon** (Món mạnh thay thế): Sát thương súng lớn nếu đang có mạng và đối thủ ít kháng đạn. Chết nhiều thì mất cộng dồn, mua khi thiếu sát thương. Thắng nhiều hơn món cùng giá 2,5%.
- **Crippling Headshot** (Chống hồi máu): Bắn đầu tốt và đội chưa ai có thì mua: trừ kháng cả hai loại và cắt hồi máu. Thắng nhiều hơn món cùng giá 4,3%.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều sát thương phép thì mua giữa game, sau đó có thể thêm Spellbreaker.
- **Indomitable** (Kháng phép): Bị choáng giữa lúc lao Lốc Cát lần hai là chết. Món này giải lần đó, cho lá chắn và giảm hồi chiêu, đỡ được ult của Mo & Krill hay Holliday.
- **Spellbreaker** (Kháng phép): Cuối game nếu đối thủ dồn phép nhiều thì mua, đòn phép lớn đầu tiên bị giảm.
- **Juggernaut** (Kháng đạn): Gặp Haze, Infernus, Vindicta, Vyper, Wraith bắn nhanh thì mua: giảm tốc bắn của chúng và rũ làm chậm.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì mua. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Kháng đạn đầu game khi đối thủ nhiều súng. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Chủ yếu để đỡ Shiv và Infernus, giảm thời gian mọi hiệu ứng bất lợi.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc, nhiều móc và choáng thì mua. Sau lên Indomitable.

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
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Arcane Surge (~12′) · Quicksilver Reload (~14′, phù phép 1) · Improved Spirit (~18′) · Toxic Bullets (~19′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Spirit Lifesteal (~24′, Δ +2.9) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~5′) → Titanic Magazine (~9′), Extra Stamina (~8′) → Arcane Surge (~12′), Extra Spirit (~11′) → Improved Spirit (~18′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Cheat Death (~32′, Δ +2.8) · Spiritual Overflow (~35′, Δ +2.6) · Scourge (~36′, Δ +4.2) · Silencer (~39′, Δ +3.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~20′) → Superior Duration (~25′), Spirit Lifesteal (~24′) → Spiritual Overflow (~35′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Blood Tribute (~25′, Δ +2.7) · Spirit Burn (~31′, Δ +5.6) · Ethereal Shift (~34′, Δ +3.6) · Diviner's Kevlar (~38′, Δ +4.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′) · Healbane (~16′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~17′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~24′, Δ +3.5) · Unstoppable (~34′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Lane của Nurse kéo dài, chút hồi máu để khỏi phải về nhà. Không bị cấu nhiều thì bỏ, cần ô thì bán đầu tiên. Thường bán quanh phút 29. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Extended Magazine** (Đi đường (0–10′)): Mũi Tiêm Hồi Phục nạp nguyên một băng, băng to hơn là mỗi lượt dùng ra nhiều mũi hồi hơn. Rẻ, lên Titanic Magazine sau.
- **Extra Stamina** (Đi đường (0–10′)): Nurse không có chiêu chạy, thêm một lần lướt là toàn bộ kế hoạch khi bị lao vào. Mảnh để lên Arcane Surge hoặc Stamina Mastery.
- **Extra Spirit** (Đi đường (0–10′)): Đỉa, kim hồi máu và Nỗi Kinh Hoàng Rình Rập đều ăn AP. Mua rẻ cho đủ mốc, sau ghép lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Mũi Tiêm Hồi Phục, tức thêm nguyên một băng kim trước khi phải đánh để hồi lượt. Muốn hồi máu nhiều thì lấy.
- **Grit** (Đi đường (0–10′)): Bật lá chắn khi bị lao vào dồn trước. Lane gặp tướng burst thì mua, sau nâng lên lá chắn chuyên dụng. Thắng nhiều hơn món cùng giá 1,5%.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh và farm quái trên đường đi. Lên sớm rồi bán khi cần ô. Thường bán quanh phút 28.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn là gấp đôi số kim hồi máu mỗi lượt, bắn lâu hơn mới phải nạp. Không cần kích gì, lại làm Quicksilver Reload ngon hơn.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi ném Phác Đồ Rút Máu hoặc Hơi Thuốc Quỷ Ám để chiêu đó xa hơn, lâu hơn, mạnh hơn. Cuối trận dùng cho chiêu cuối để mở túi từ xa.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu: bắn gần hết băng kim cho đồng đội rồi ném đỉa là nạp đầy lại. Đầu trận đỉa đánh đau hơn mọi món cùng giá.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP để đỉa đánh đau và kim hồi to hơn. Giữ lại để lên Boundless Spirit. Món riêng của lối AP, lối khác ít mua.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Món chống hồi máu tốt nhất cho Nurse, sát thương lại cao. Đánh chủ yếu vào 1-2 đứa nên cắt hồi từ đạn là đủ, khỏi cần Healbane.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám để carry được hưng phấn lâu hơn. Tiêm kim cho nó trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ phép, đứng niệm chiêu cuối đỡ chết hơn. Rẻ và gọn ô, sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 2,9%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Hưng phấn lâu hơn, đỉa bám lâu hơn, chiêu cuối cũng kéo dài. Mốc tăng sức mạnh lớn cho Nurse. Thắng nhiều hơn món cùng giá 2,4%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chỉ mua khi cứ bị cả đội lao vào hoặc hay chết lúc đang niệm chiêu cuối. Nhớ dùng Hơi Thuốc Quỷ Ám lên chính mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng để tích tốc bắn, AP và hút máu phép, đỉa cũng đau theo. Chỉ hợp khi bắn địch nhiều hơn bắn kim cho đồng đội. Thắng nhiều hơn món cùng giá 2,6%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên tank hoặc carry để họ có kháng phép và hào quang đốt máu. Dùng Mũi Tiêm Hồi Phục kéo dài thêm hiệu ứng. Thắng nhiều hơn món cùng giá 4,2%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích dần câm lặng, khóa chiêu của đứa đang lao vào. Nurse bắn nhiều kim nên mua khi gặp tướng dựa vào chiêu. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,1%.
- **Blood Tribute** (Món mạnh thay thế): Đổi máu lấy sức mạnh, chỉ ổn khi Nurse có nhiều đỉa và hồi máu dày. Chưa nhặt được bao nhiêu đỉa thì đi Toxic Bullets. Thắng nhiều hơn món cùng giá 2,7%.
- **Spirit Burn** (Món mạnh thay thế): Burst cuối trận và cắt hồi máu cả đám khi mở chiêu cuối. Địch kháng phép cao thì khó kích, có khi phải lên Boundless Spirit trước. Thắng nhiều hơn món cùng giá 5,6%.
- **Ethereal Shift** (Món mạnh thay thế): Bấm để né cú dồn hoặc chờ chiêu hồi lại khi bị cả đội đè. Món sống sót cho lúc tuyệt vọng. Thắng nhiều hơn món cùng giá 3,6%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần mở chiêu cuối là có lá chắn và thêm AP. Chỉ đáng mua khi chơi xoay quanh Nỗi Kinh Hoàng Rình Rập. Thắng nhiều hơn món cùng giá 4,8%.
- **Inhibitor** (Chống hồi máu): Giảm sát thương và cắt hồi máu bằng đạn. Trận kéo dài, đã có Ricochet thì đạn nảy ra cả đám, hoặc khi chỉ 1-2 đứa hay lao vào mình.
- **Healbane** (Chống hồi máu): Chống hồi máu giữa trận rẻ và chắc. Cuối trận cần ô thì bán.
- **Indomitable** (Kháng phép): Giữ được Nỗi Kinh Hoàng Rình Rập qua cú choáng đầu tiên. Địch nhiều khống chế thì lên sớm, tùy trận có thể đi cùng Unstoppable.
- **Spirit Shielding** (Kháng phép): Seven hay Infernus nhắm vào Nurse thay vì carry thì món này đỡ cú dồn đầu. Hết ô thì bán.
- **Spellbreaker** (Kháng phép): Giảm mạnh cú phép lớn kế tiếp. Gặp đội burst phép nặng thì mua. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Chủ yếu là đường nâng cấp từ món giày đầu trận, cuối trận không nên mua thẳng.
- **Weapon Shielding** (Kháng đạn): Tướng súng lao vào hoặc lane bị bắn nhiều thì lấy, bị dồn là có lá chắn ngay. Đội súng không quá nặng thì Spirit Shielding đáng hơn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Lane gặp nhiều khống chế thì có lá chắn mỗi lần dính choáng. Sau lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi mở túi là thua pha đó, món này rút ngắn choáng và làm chậm để kịp mở. Gặp lane nhiều khống chế hay đốt máu thì lấy. Thắng nhiều hơn món cùng giá 3,5%.
- **Unstoppable** (Giải khống chế): Bật trước khi mở Nỗi Kinh Hoàng Rình Rập để không bị ngắt. Địch không quá nhiều khống chế thì Indomitable rẻ hơn.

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

- **Restorative Shot** (Đi đường (0–10′)): Viên đạn kế tiếp hồi máu cho mình. Mua khi lane khó, về sau còn kích được Healing Tempo lên chính Nurse. Thường bán quanh phút 31.
- **Extended Magazine** (Đi đường (0–10′)): Mũi Tiêm Hồi Phục nạp nguyên một băng, băng to hơn là mỗi lượt dùng ra nhiều mũi hồi hơn. Rẻ, lên Titanic Magazine sau.
- **Extra Stamina** (Đi đường (0–10′)): Nurse không có chiêu chạy, thêm một lần lướt là toàn bộ kế hoạch khi bị lao vào. Mảnh để lên Arcane Surge hoặc Stamina Mastery. Sau này lên Kinetic Dash.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Phác Đồ Rút Máu: vùng nổ rộng, đỉa bám được nhiều người hơn để farm ở lane. Bán cuối trận nếu không lên Greater Expansion.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, kim bắn ra nhanh hơn cho đồng đội. Mảnh để lên Swift Striker hoặc Burst Fire.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn là gấp đôi số kim hồi máu mỗi lượt, bắn lâu hơn mới phải nạp. Không cần kích gì, lại làm Quicksilver Reload ngon hơn.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Lướt nhảy là có tốc bắn và thêm đạn tới lần nạp sau, băng kim dùng được lâu hơn. Vừa cơ động vừa là món súng đầu tiên hợp lý.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi ném Phác Đồ Rút Máu hoặc Hơi Thuốc Quỷ Ám để chiêu đó xa hơn, lâu hơn, mạnh hơn. Cuối trận dùng cho chiêu cuối để mở túi từ xa.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Mỗi mũi kim hồi nhiều hơn, nên lên sớm. Sau ghép thành Healing Tempo.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Món chống hồi máu tốt nhất cho Nurse, sát thương lại cao. Đánh chủ yếu vào 1-2 đứa nên cắt hồi từ đạn là đủ, khỏi cần Healbane.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám để carry được hưng phấn lâu hơn. Tiêm kim cho nó trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ phép, đứng niệm chiêu cuối đỡ chết hơn. Rẻ và gọn ô, sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 2,9%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Hưng phấn lâu hơn, đỉa bám lâu hơn, chiêu cuối cũng kéo dài. Mốc tăng sức mạnh lớn cho Nurse. Thắng nhiều hơn món cùng giá 2,4%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Burst cuối trận và cắt hồi máu cả đám khi mở chiêu cuối. Địch kháng phép cao thì khó kích, có khi phải lên Boundless Spirit trước. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,6%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chỉ mua khi cứ bị cả đội lao vào hoặc hay chết lúc đang niệm chiêu cuối. Nhớ dùng Hơi Thuốc Quỷ Ám lên chính mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng để tích tốc bắn, AP và hút máu phép, đỉa cũng đau theo. Chỉ hợp khi bắn địch nhiều hơn bắn kim cho đồng đội. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần mở chiêu cuối là có lá chắn và thêm AP. Chỉ đáng mua khi chơi xoay quanh Nỗi Kinh Hoàng Rình Rập. Thắng nhiều hơn món cùng giá 4,8%.
- **Magic Carpet** (Món mạnh thay thế): Bay đi khỏi giao tranh và miễn làm chậm. Nurse không có chiêu chạy nên đây là đường thoát, nhưng lúc gọi thảm không bấm chiêu được. Thắng nhiều hơn món cùng giá 3,8%.
- **Lightning Scroll** (Món mạnh thay thế): Ai dính Nỗi Kinh Hoàng Rình Rập cũng bị choáng sau vài giây kèm thêm sát thương. Cần Mystic Slow trước, và đi lối chiêu cuối thì coi chừng thành bia đỡ đạn. Thắng nhiều hơn món cùng giá 2,9%.
- **Scourge** (Món mạnh thay thế): Bật lên tank hoặc carry để họ có kháng phép và hào quang đốt máu. Dùng Mũi Tiêm Hồi Phục kéo dài thêm hiệu ứng. Thắng nhiều hơn món cùng giá 4,2%.
- **Silencer** (Món mạnh thay thế): Đạn tích dần câm lặng, khóa chiêu của đứa đang lao vào. Nurse bắn nhiều kim nên mua khi gặp tướng dựa vào chiêu. Thắng nhiều hơn món cùng giá 3,1%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu giảm kháng và cắt hồi máu. Nurse đi Gun-AP bắn chuẩn thì lấy, không thì Toxic Bullets dễ hơn. Thắng nhiều hơn món cùng giá 3,1%.
- **Healbane** (Chống hồi máu): Chống hồi máu giữa trận rẻ và chắc. Cuối trận cần ô thì bán.
- **Inhibitor** (Chống hồi máu): Giảm sát thương và cắt hồi máu bằng đạn. Trận kéo dài, đã có Ricochet thì đạn nảy ra cả đám, hoặc khi chỉ 1-2 đứa hay lao vào mình.
- **Indomitable** (Kháng phép): Giữ được Nỗi Kinh Hoàng Rình Rập qua cú choáng đầu tiên. Địch nhiều khống chế thì lên sớm, tùy trận có thể đi cùng Unstoppable.
- **Spirit Shielding** (Kháng phép): Seven hay Infernus nhắm vào Nurse thay vì carry thì món này đỡ cú dồn đầu. Hết ô thì bán.
- **Spellbreaker** (Kháng phép): Giảm mạnh cú phép lớn kế tiếp. Gặp đội burst phép nặng thì mua. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Chủ yếu là đường nâng cấp từ món giày đầu trận, cuối trận không nên mua thẳng.
- **Weapon Shielding** (Kháng đạn): Tướng súng lao vào hoặc lane bị bắn nhiều thì lấy, bị dồn là có lá chắn ngay. Đội súng không quá nặng thì Spirit Shielding đáng hơn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Unstoppable** (Giải khống chế): Bật trước khi mở Nỗi Kinh Hoàng Rình Rập để không bị ngắt. Địch không quá nhiều khống chế thì Indomitable rẻ hơn.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi mở túi là thua pha đó, món này rút ngắn choáng và làm chậm để kịp mở. Gặp lane nhiều khống chế hay đốt máu thì lấy. Thắng nhiều hơn món cùng giá 3,5%.
- **Reactive Barrier** (Giải khống chế): Lane gặp nhiều khống chế thì có lá chắn mỗi lần dính choáng. Sau lên Indomitable.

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

- **Restorative Shot** (Đi đường (0–10′)): Viên đạn kế tiếp hồi máu cho mình. Mua khi lane khó, về sau còn kích được Healing Tempo lên chính Nurse. Thường bán quanh phút 31.
- **Extended Magazine** (Đi đường (0–10′)): Mũi Tiêm Hồi Phục nạp nguyên một băng, băng to hơn là mỗi lượt dùng ra nhiều mũi hồi hơn. Rẻ, lên Titanic Magazine sau.
- **Extra Stamina** (Đi đường (0–10′)): Nurse không có chiêu chạy, thêm một lần lướt là toàn bộ kế hoạch khi bị lao vào. Mảnh để lên Arcane Surge hoặc Stamina Mastery.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Phác Đồ Rút Máu: vùng nổ rộng, đỉa bám được nhiều người hơn để farm ở lane. Bán cuối trận nếu không lên Greater Expansion.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn là gấp đôi số kim hồi máu mỗi lượt, bắn lâu hơn mới phải nạp. Không cần kích gì, lại làm Quicksilver Reload ngon hơn.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Lướt nhảy là có tốc bắn và thêm đạn tới lần nạp sau, băng kim dùng được lâu hơn. Vừa cơ động vừa là món súng đầu tiên hợp lý.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi ném Phác Đồ Rút Máu hoặc Hơi Thuốc Quỷ Ám để chiêu đó xa hơn, lâu hơn, mạnh hơn. Cuối trận dùng cho chiêu cuối để mở túi từ xa.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Mỗi mũi kim hồi nhiều hơn, nên lên sớm. Sau ghép thành Healing Tempo.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu: bắn gần hết băng kim cho đồng đội rồi ném đỉa là nạp đầy lại. Đầu trận đỉa đánh đau hơn mọi món cùng giá.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP để đỉa đánh đau và kim hồi to hơn. Giữ lại để lên Boundless Spirit.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám để carry được hưng phấn lâu hơn. Tiêm kim cho nó trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu để ném hũ đỉa nhiều hơn, nhặt đỉa nhiều để nạp kim và kéo dài hoảng sợ. Có thể đặt vào chiêu cuối tùy trận. Sau này lên Superior Cooldown. Món riêng của lối Tank, lối khác ít mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Hưng phấn lâu hơn, đỉa bám lâu hơn, chiêu cuối cũng kéo dài. Mốc tăng sức mạnh lớn cho Nurse. Thắng nhiều hơn món cùng giá 2,4%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Đỉa và Hơi Thuốc Quỷ Ám lên lại sớm hơn, chiêu cuối hồi chiêu gốc rất dài nên cũng hưởng nhiều. Nối từ Compress Cooldown.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chỉ mua khi cứ bị cả đội lao vào hoặc hay chết lúc đang niệm chiêu cuối. Nhớ dùng Hơi Thuốc Quỷ Ám lên chính mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): Một trong mấy món chủ lực của Nurse, đẩy AP lên rất cao. Mua khi đã nhặt đỉa đủ nhiều để sát thương và hồi máu bật lên.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần mở chiêu cuối là có lá chắn và thêm AP. Chỉ đáng mua khi chơi xoay quanh Nỗi Kinh Hoàng Rình Rập. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Spirit Burn** (Món mạnh thay thế): Burst cuối trận và cắt hồi máu cả đám khi mở chiêu cuối. Địch kháng phép cao thì khó kích, có khi phải lên Boundless Spirit trước. Thắng nhiều hơn món cùng giá 5,6%.
- **Ethereal Shift** (Món mạnh thay thế): Bấm để né cú dồn hoặc chờ chiêu hồi lại khi bị cả đội đè. Món sống sót cho lúc tuyệt vọng. Thắng nhiều hơn món cùng giá 3,6%.
- **Scourge** (Món mạnh thay thế): Bật lên tank hoặc carry để họ có kháng phép và hào quang đốt máu. Dùng Mũi Tiêm Hồi Phục kéo dài thêm hiệu ứng. Thắng nhiều hơn món cùng giá 4,2%.
- **Mystic Reverb** (Món mạnh thay thế): Món phép cuối trận để tăng sức nổ chiêu. Mua khi đồ chính đã đủ và đang đi build AP. Thắng nhiều hơn món cùng giá 3,7%.
- **Toxic Bullets** (Chống hồi máu): Món chống hồi máu tốt nhất cho Nurse, sát thương lại cao. Đánh chủ yếu vào 1-2 đứa nên cắt hồi từ đạn là đủ, khỏi cần Healbane.
- **Healbane** (Chống hồi máu): Chống hồi máu giữa trận rẻ và chắc. Cuối trận cần ô thì bán.
- **Inhibitor** (Chống hồi máu): Giảm sát thương và cắt hồi máu bằng đạn. Trận kéo dài, đã có Ricochet thì đạn nảy ra cả đám, hoặc khi chỉ 1-2 đứa hay lao vào mình.
- **Indomitable** (Kháng phép): Giữ được Nỗi Kinh Hoàng Rình Rập qua cú choáng đầu tiên. Địch nhiều khống chế thì lên sớm, tùy trận có thể đi cùng Unstoppable.
- **Spellbreaker** (Kháng phép): Giảm mạnh cú phép lớn kế tiếp. Gặp đội burst phép nặng thì mua. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Witchmail** (Kháng phép): Bị đánh phép nặng là một kỹ năng hồi chiêu nhanh hơn. Gặp đội phép gây sát thương đều thì lấy để xả đỉa và kim liên tục.
- **Juggernaut** (Kháng đạn): Chủ yếu là đường nâng cấp từ món giày đầu trận, cuối trận không nên mua thẳng.
- **Weapon Shielding** (Kháng đạn): Tướng súng lao vào hoặc lane bị bắn nhiều thì lấy, bị dồn là có lá chắn ngay. Đội súng không quá nặng thì Spirit Shielding đáng hơn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi mở túi là thua pha đó, món này rút ngắn choáng và làm chậm để kịp mở. Gặp lane nhiều khống chế hay đốt máu thì lấy. Thắng nhiều hơn món cùng giá 3,5%.
- **Reactive Barrier** (Giải khống chế): Lane gặp nhiều khống chế thì có lá chắn mỗi lần dính choáng. Sau lên Indomitable.
- **Unstoppable** (Giải khống chế): Bật trước khi mở Nỗi Kinh Hoàng Rình Rập để không bị ngắt. Địch không quá nhiều khống chế thì Indomitable rẻ hơn.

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
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Battle Vest (~11′) · Fortitude (~18′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 4) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~5′) → Express Shot (~20′), Mystic Burst (~12′) → Tankbuster (~20′), Extra Health (~13′) → Fortitude (~18′). |
| Sức mạnh cuối trận (20′+) | Hollow Point (~24′) · Superior Cooldown (~27′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Lucky Shot (~41′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~21′) → Superior Cooldown (~27′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Divine Barrier (~40′, Δ +3.4) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~39′) · Counterspell (~26′) · Spellbreaker (~40′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Bị cấu ngay pha đổi máu đầu thì mua trước. Hồi máu đều ở lane, sau này bán đầu tiên cũng được. Thường bán quanh phút 34.
- **High-Velocity Rounds** (Đi đường (0–10′)): Sát thương rẻ kèm tốc đạn, phát Súng Tỉa Động Năng cũng có thời gian bay nên bay nhanh hơn dễ trúng hơn. Sau lên Sharpshooter hoặc Express Shot.
- **Opening Rounds** (Đi đường (0–10′)): Đánh mạnh lên đứa còn nhiều máu, hợp với phát mở màn bằng Súng Tỉa Động Năng. Có thể thay Headhunter, cuối trận bán lấy ô.
- **Mystic Burst** (Đi đường (0–10′)): Phát Súng Tỉa Động Năng kích được món này, lane có thêm cú nổ khá đau. Cuối trận yếu dần, sau ghép lên Tankbuster.
- **Extra Health** (Đi đường (0–10′)): Thêm máu rẻ, lên sớm khi gặp lane cận chiến hoặc lane nguy hiểm. Giữ lại vì sẽ ghép thành Fortitude.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Đứng xa là ăn thêm sát thương súng, mà Paradox vốn đánh từ xa nên gần như lúc nào cũng có. Súng thường lẫn phát tỉa đều được cộng, sau lên Sharpshooter.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có thêm sát thương, hồi máu và kháng đạn, cùng điều kiện với Hollow Point. Món xanh mặc định nếu chưa biết lấy gì.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Nhiều máu, thoát giao tranh là hồi nhanh, Paradox chơi kéo dài khoảng cách nên rất dễ kích. Có thể thay cho Stamina Mastery.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Chờ hồi xong rồi dùng cho phát Súng Tỉa Động Năng, bắn đôi với sát thương tăng mạnh. Mua cùng lúc nâng tỉa tối đa là đi săn được.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát Súng Tỉa Động Năng nổ thêm sát thương xuyên kháng phép. Hồi chiêu tỉa chạy từ lúc bắt đầu tụ lực, nên tính nhịp để giữ tụ tới cuối.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nghịch Lý Tráo Đổi để đổi chỗ thường hơn. Rẻ, cũng góp vào mốc AP đầu tiên. Sau này lên Superior Cooldown.
- **Hollow Point** (Sức mạnh cuối trận (20′+)): Còn khỏe là bắn đau hơn và giảm kháng đạn của mục tiêu, kích được bằng phát tỉa. Hợp lối chơi an toàn đứng xa của Paradox.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu mọi kỹ năng, nhưng thứ cần nhất là Súng Tỉa Động Năng. Đừng ưu tiên, dư tiền hẵng mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Phát tỉa cộng Lựu Đạn Xung là đủ kích, nổ thêm và cắt hồi máu. Đội địch không có healer thì cân nhắc Crippling Headshot. Thắng nhiều hơn món cùng giá 1,7%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần Nghịch Lý Tráo Đổi là có lá chắn và AP, đổi chỗ lao vào giữa địch đỡ chết hơn. Mua khi muốn chơi đổi chỗ hổ báo. Thắng nhiều hơn món cùng giá 6,0%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Tăng sát thương đạn thường đều tay cuối trận, ngang Glass Cannon mà không bị mất cộng dồn khi chết. Món chốt build súng. Thắng nhiều hơn món cùng giá 4,6%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là giảm kháng và cắt hồi máu, mạnh trong giao tranh dài. Trong đội đã có người mua thì đổi sang Lucky Shot hoặc Glass Cannon. Thắng nhiều hơn món cùng giá 2,7%.
- **Divine Barrier** (Món mạnh thay thế): Xóa được chiêu cuối của Pocket, cho lá chắn và tốc chạy. Cũng dùng để cứu carry của đội. Thắng nhiều hơn món cùng giá 3,4%.
- **Ethereal Shift** (Món mạnh thay thế): Bị nhắm bằng chiêu trò gì cuối trận thì bấm để miễn sát thương một nhịp. Paradox bắn tầm xa nên sống sót là còn kéo được trận. Thắng nhiều hơn món cùng giá 3,3%.
- **Cheat Death** (Món mạnh thay thế): Chết một lần không chết, rồi chạy. Đồ sống cuối trận khi hay bị lao vào dồn. Thắng nhiều hơn món cùng giá 4,2%.
- **Indomitable** (Kháng phép): Chặn khống chế cứng như Holliday, Mo, Phantom Strike, Abrams. Cuối trận gặp nhiều choáng thì rất đáng mua.
- **Counterspell** (Kháng phép): Gạt chiêu đúng lúc để chặn trọn, nhất là chiêu cuối diện rộng hay khóa mục tiêu như Lash, Mo. Gạt thành công còn được hồi máu nên đừng ngại gạt giữa giao tranh.
- **Spellbreaker** (Kháng phép): Lash hay một tướng phép đang feed dồn một phát là chết thì đây là món khắc chế số một.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi, kể cả trói chân tầm xa kiểu Vindicta. Gặp Infernus, Mirage, Haze, Venator nhiều đốt máu thì lấy.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng hay câm lặng, chủ yếu chống Bebop. Địch nhiều khống chế thì nâng lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi. Lane bị dính nhiều hiệu ứng khó chịu thì mua.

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
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Mystic Burst (~12′) · Sharpshooter (~12′, ⚠ Δ −1.6) · Duration Extender (~16′, phù phép 1) · Slowing Hex (~17′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 4) · Guardian Ward (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~5′) → Express Shot (~20′), Mystic Burst (~12′) → Tankbuster (~20′), Long Range (~8′) → Sharpshooter (~12′), High-Velocity Rounds (~5′) → Sharpshooter (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +2.2) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Divine Barrier (~40′, Δ +3.4) · Spellslinger (~45′, Δ +7.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~21′) → Divine Barrier (~40′), Duration Extender (~16′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +3.8) · Escalating Exposure (~36′, Δ +2.2) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~40′) · Witchmail (~41′, Δ +2.2) · Indomitable (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) · Juggernaut (~38′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Bị cấu ngay pha đổi máu đầu thì mua trước. Hồi máu đều ở lane, sau này bán đầu tiên cũng được. Thường bán quanh phút 34.
- **High-Velocity Rounds** (Đi đường (0–10′)): Sát thương rẻ kèm tốc đạn, phát Súng Tỉa Động Năng cũng có thời gian bay nên bay nhanh hơn dễ trúng hơn. Sau lên Sharpshooter hoặc Express Shot.
- **Opening Rounds** (Đi đường (0–10′)): Đánh mạnh lên đứa còn nhiều máu, hợp với phát mở màn bằng Súng Tỉa Động Năng. Có thể thay Headhunter, cuối trận bán lấy ô.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy và chút hồi máu, tiện đi nhặt hộp, farm quái giữa các đợt lính. Sau lên Shadow Weave.
- **Extra Stamina** (Đi đường (0–10′)): Thêm thể lực để giữ khoảng cách, không bị kéo vào tầm của tướng khác. Không bị đánh trúng thì khỏi cần đồ thủ.
- **Monster Rounds** (Đi rừng & lên tiền): Cần đẩy lính mạnh hơn hoặc muốn lao trụ thì mua, đỡ sát thương từ lính và trụ.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Đứng xa là ăn thêm sát thương súng, mà Paradox vốn đánh từ xa nên gần như lúc nào cũng có. Súng thường lẫn phát tỉa đều được cộng, sau lên Sharpshooter.
- **Mystic Burst** (Cốt lõi giữa trận (10–22′)): Phát Súng Tỉa Động Năng kích được món này, lane có thêm cú nổ khá đau. Cuối trận yếu dần, sau ghép lên Tankbuster.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Một trong mấy cú tăng sát thương lớn nhất cho Súng Tỉa Động Năng. Đứng xa là đánh rất đau, đổi lại hơi mất tốc chạy. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Xung: xung kéo dài, làm chậm lâu hơn, một trái dọn được cả bãi quái cấp 2. Sau này lên Superior Duration.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và câm lặng kỹ năng di chuyển, bắt người rất tốt. Gặp Mina, Mirage, Apollo, Calico hay tướng cơ động thì lấy.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Chờ hồi xong rồi dùng cho phát Súng Tỉa Động Năng, bắn đôi với sát thương tăng mạnh. Mua cùng lúc nâng tỉa tối đa là đi săn được.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát Súng Tỉa Động Năng nổ thêm sát thương xuyên kháng phép. Hồi chiêu tỉa chạy từ lúc bắt đầu tụ lực, nên tính nhịp để giữ tụ tới cuối.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nghịch Lý Tráo Đổi để đổi chỗ thường hơn. Rẻ, cũng góp vào mốc AP đầu tiên.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn cho bản thân hoặc đồng đội. Lane khó thì mua, sau lên Divine Barrier nếu địch nhiều hiệu ứng.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Mọi chiêu lẫn trang bị kéo dài hơn: Lựu Đạn Xung xung lâu, Tường Thời Gian đứng lâu. Mua khi đi build AP. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Phát tỉa cộng Lựu Đạn Xung là đủ kích, nổ thêm và cắt hồi máu. Đội địch không có healer thì cân nhắc Crippling Headshot. Thắng nhiều hơn món cùng giá 1,7%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần Nghịch Lý Tráo Đổi là có lá chắn và AP, đổi chỗ lao vào giữa địch đỡ chết hơn. Mua khi muốn chơi đổi chỗ hổ báo. Thắng nhiều hơn món cùng giá 6,0%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Xóa được chiêu cuối của Pocket, cho lá chắn và tốc chạy. Cũng dùng để cứu carry của đội. Thắng nhiều hơn món cùng giá 3,4%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần bấm chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Hợp lối Gun-AP xen chiêu với bắn. Thắng nhiều hơn món cùng giá 7,4%.
- **Magic Carpet** (Món mạnh thay thế): Bay đi khỏi giao tranh, miễn làm chậm. Dùng để chạy hoặc đổi vị trí bắn, lúc gọi thảm không bấm chiêu được. Thắng nhiều hơn món cùng giá 3,8%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi lần gây phép là tăng sát thương phép lên mục tiêu, Lựu Đạn Xung đánh nhiều nhịp nên cộng dồn nhanh. Ngang ngửa Crippling Headshot, chọn một. Thắng nhiều hơn món cùng giá 2,2%.
- **Ethereal Shift** (Món mạnh thay thế): Bị nhắm bằng chiêu trò gì cuối trận thì bấm để miễn sát thương một nhịp. Paradox bắn tầm xa nên sống sót là còn kéo được trận. Thắng nhiều hơn món cùng giá 3,3%.
- **Cheat Death** (Món mạnh thay thế): Chết một lần không chết, rồi chạy. Đồ sống cuối trận khi hay bị lao vào dồn. Thắng nhiều hơn món cùng giá 4,2%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và cắt hồi máu, mạnh trong giao tranh dài. Trong đội đã có người mua thì đổi sang Lucky Shot hoặc Glass Cannon. Thắng nhiều hơn món cùng giá 2,7%.
- **Spellbreaker** (Kháng phép): Lash hay một tướng phép đang feed dồn một phát là chết thì đây là món khắc chế số một.
- **Witchmail** (Kháng phép): Bị đánh phép nặng là một kỹ năng hồi chiêu nhanh hơn. Gặp đội phép thì đáng thử. Thắng nhiều hơn món cùng giá 2,2%.
- **Indomitable** (Kháng phép): Chặn khống chế cứng như Holliday, Mo, Phantom Strike, Abrams. Cuối trận gặp nhiều choáng thì rất đáng mua.
- **Battle Vest** (Kháng đạn): Còn khỏe là có thêm sát thương, hồi máu và kháng đạn, cùng điều kiện với Hollow Point. Món xanh mặc định nếu chưa biết lấy gì.
- **Juggernaut** (Kháng đạn): Khắc chế súng mạnh, đi cùng Plated Armor thì carry địch rất khó hạ bạn.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi, kể cả trói chân tầm xa kiểu Vindicta. Gặp Infernus, Mirage, Haze, Venator nhiều đốt máu thì lấy.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng hay câm lặng, chủ yếu chống Bebop. Địch nhiều khống chế thì nâng lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi. Lane bị dính nhiều hiệu ứng khó chịu thì mua.

</details>

### 3. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **7.3%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 1 build, 86,311 trận

Món đặc trưng: **Colossus**, **Mystic Slow**, **Enchanter's Emblem**, **Cold Front**

Kỹ năng: `1 1 3 2 1 3 4 3 4 4 2 2 1 3 4` · nâng tối đa 1. Lựu Đạn Xung → 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.2), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −6.1), Silence Wave (Δ −7.0), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Healbane (Δ −3.8), Decay (Δ −10.1), Toxic Bullets (Δ −3.7), Return Fire (Δ −11.1), Metal Skin (Δ −9.4), Echo Shard (Δ −2.2), Stalker (Δ −3.5), Capacitor (Δ −3.9), Spirit Strike (Δ −4.0), Extra Charge (Δ −4.4), Rusted Barrel (Δ −6.9), Suppressor (Δ −3.8), Melee Lifesteal (Δ −3.0), Spirit Shielding (Δ −3.1), Weapon Shielding (Δ −6.1), Bullet Resilience (Δ −4.9), Rescue Beam (Δ −5.8), Plated Armor (Δ −5.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~5′) · Close Quarters (~5′, bán sau) · Mystic Expansion (~12′, phù phép 1) · Mystic Burst (~12′) · Grit (~19′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Close Quarters, Mystic Expansion, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Health (~13′) · Duration Extender (~16′, phù phép 1) · Cold Front (~16′) · Enchanter's Emblem (~16′) · Compress Cooldown (~21′, phù phép 4) · Alchemical Fire (~21′) · Guardian Ward (~21′) · Mystic Slow (~21′, Δ +1.8) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~37′, Δ +6.0) · Colossus (~39′, Δ +3.5) · Divine Barrier (~40′, Δ +3.4) · Lucky Shot (~41′, Δ +4.6) · Cheat Death (~44′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~13′) → Colossus (~39′), Guardian Ward (~21′) → Divine Barrier (~40′). Hết ô thì bán theo thứ tự: Close Quarters. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Siphon Bullets (~41′, Δ +3.2) · Silencer (~42′, Δ +3.3) · Ethereal Shift (~42′, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) · Inhibitor (~42′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spellbreaker (~40′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~11′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′) · Reactive Barrier (~26′) · Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Sát thương rẻ kèm tốc đạn, phát Súng Tỉa Động Năng cũng có thời gian bay nên bay nhanh hơn dễ trúng hơn. Sau lên Sharpshooter hoặc Express Shot.
- **Close Quarters** (Đi đường (0–10′)): Thay Monster Rounds khi hay đánh gần, nhất là đi build Melee. Sau lên Point Blank. Thường bán quanh phút 28.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Lựu Đạn Xung để vùng xung rộng, địch khó đi ra khỏi. Mảnh lên Greater Expansion.
- **Mystic Burst** (Đi đường (0–10′)): Phát Súng Tỉa Động Năng kích được món này, lane có thêm cú nổ khá đau. Cuối trận yếu dần, sau ghép lên Tankbuster.
- **Grit** (Đi đường (0–10′)): Lá chắn nhanh để gồng đổi máu ở lane. Sau bán hoặc nâng lên lá chắn chuyên dụng.
- **Monster Rounds** (Đi rừng & lên tiền): Cần đẩy lính mạnh hơn hoặc muốn lao trụ thì mua, đỡ sát thương từ lính và trụ.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Thêm máu rẻ, lên sớm khi gặp lane cận chiến hoặc lane nguy hiểm. Giữ lại vì sẽ ghép thành Fortitude. Sau này lên Colossus.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Xung: xung kéo dài, làm chậm lâu hơn, một trái dọn được cả bãi quái cấp 2.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Burst kèm làm chậm rất nặng, dọn lính và bãi quái nhanh. Sau ghép lên Arctic Blast. Món riêng của lối Melee, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giảm hồi chiêu kèm kháng phép khi còn khỏe. Rẻ cho build phép. Món riêng của lối Melee, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nghịch Lý Tráo Đổi để đổi chỗ thường hơn. Rẻ, cũng góp vào mốc AP đầu tiên.
- **Alchemical Fire** (Cốt lõi giữa trận (10–22′)): Ném cùng Lựu Đạn Xung vào giao tranh: đốt máu và giảm kháng đạn để cả đội bắn đau hơn.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn cho bản thân hoặc đồng đội. Lane khó thì mua, sau lên Divine Barrier nếu địch nhiều hiệu ứng.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Dính phép là bị chậm, Lựu Đạn Xung trúng là địch khó chạy. Sau lên Lightning Scroll. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,8%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần Nghịch Lý Tráo Đổi là có lá chắn và AP, đổi chỗ lao vào giữa địch đỡ chết hơn. Mua khi muốn chơi đổi chỗ hổ báo. Thắng nhiều hơn món cùng giá 6,0%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Hóa to, lì và làm chậm xung quanh. Hợp khi hay Nghịch Lý Tráo Đổi lao vào giữa địch. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Xóa được chiêu cuối của Pocket, cho lá chắn và tốc chạy. Cũng dùng để cứu carry của đội. Thắng nhiều hơn món cùng giá 3,4%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Tăng sát thương đạn thường đều tay cuối trận, ngang Glass Cannon mà không bị mất cộng dồn khi chết. Món chốt build súng. Thắng nhiều hơn món cùng giá 4,6%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chết một lần không chết, rồi chạy. Đồ sống cuối trận khi hay bị lao vào dồn. Thắng nhiều hơn món cùng giá 4,2%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là giảm kháng và cắt hồi máu, mạnh trong giao tranh dài. Trong đội đã có người mua thì đổi sang Lucky Shot hoặc Glass Cannon. Thắng nhiều hơn món cùng giá 2,7%.
- **Siphon Bullets** (Món mạnh thay thế): Bắn ăn cắp máu tối đa, mua sớm thì cuối trận máu rất dày. Gặp đội tank nhiều máu thì gần như bắt buộc. Thắng nhiều hơn món cùng giá 3,2%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, lại giảm sát thương phép của địch. Gặp đội sống nhờ chiêu thì cực mạnh, còn phá được Indomitable. Thắng nhiều hơn món cùng giá 3,3%.
- **Ethereal Shift** (Món mạnh thay thế): Bị nhắm bằng chiêu trò gì cuối trận thì bấm để miễn sát thương một nhịp. Paradox bắn tầm xa nên sống sót là còn kéo được trận. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Chống hồi máu): Phát tỉa cộng Lựu Đạn Xung là đủ kích, nổ thêm và cắt hồi máu. Đội địch không có healer thì cân nhắc Crippling Headshot. Thắng nhiều hơn món cùng giá 1,7%.
- **Inhibitor** (Chống hồi máu): Giảm sát thương và cắt hồi máu bằng đạn. Đa số trận lấy món này hoặc Silencer.
- **Indomitable** (Kháng phép): Chặn khống chế cứng như Holliday, Mo, Phantom Strike, Abrams. Cuối trận gặp nhiều choáng thì rất đáng mua.
- **Spellbreaker** (Kháng phép): Lash hay một tướng phép đang feed dồn một phát là chết thì đây là món khắc chế số một.
- **Counterspell** (Kháng phép): Gạt chiêu đúng lúc để chặn trọn, nhất là chiêu cuối diện rộng hay khóa mục tiêu như Lash, Mo. Gạt thành công còn được hồi máu nên đừng ngại gạt giữa giao tranh.
- **Juggernaut** (Kháng đạn): Khắc chế súng mạnh, đi cùng Plated Armor thì carry địch rất khó hạ bạn.
- **Battle Vest** (Kháng đạn): Còn khỏe là có thêm sát thương, hồi máu và kháng đạn, cùng điều kiện với Hollow Point. Món xanh mặc định nếu chưa biết lấy gì.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi. Lane bị dính nhiều hiệu ứng khó chịu thì mua.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng hay câm lặng, chủ yếu chống Bebop. Địch nhiều khống chế thì nâng lên Indomitable.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi, kể cả trói chân tầm xa kiểu Vindicta. Gặp Infernus, Mirage, Haze, Venator nhiều đốt máu thì lấy.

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

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu ở lane mà vẫn đánh hổ được, gặp tướng to con thì hồi càng nhiều. Sau bán lấy ô. Thường bán quanh phút 29.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ và an toàn nhất ở lane. Cần ô thì bán, nhưng nhớ nâng Grit lên một món lá chắn trước. Thường bán quanh phút 29.
- **Mystic Burst** (Đi đường (0–10′)): Thêm cú nổ sớm để cướp quái và cấu máu, Áo Choàng Bay lần nào cũng kích được. Sau ghép lên Tankbuster.
- **Close Quarters** (Đi đường (0–10′)): Pocket hay áp sát nên ăn thêm sát thương súng ở tầm gần. Đi Restorative Shot thì lấy món này để chạm mốc sớm. Thường bán quanh phút 28.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Đạn cho vùng nổ rộng ra, ngắm dễ hơn hẳn. Mảnh lên Greater Expansion.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính và dọn quái đầu trận nhanh hơn. Giữ lại để lên Cultist Sacrifice.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để có thêm lượt dịch chuyển đánh và chạy. Sau lên Superior Cooldown.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú mở đầu nổ mạnh, xuyên kháng phép mà không tốn nhiều tiền. Lưu ý cộng dồn khuếch đại của Mưa Đạn không tăng phần sát thương này.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Lướt thẳng ra khỏi giao tranh kèm kháng đạn. Hợp khi Pocket đánh nhau liên tục và cần thêm đường thoát.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Bay lên cao rồi đáp vào giữa địch để mở Đọa Đày và cả combo. Hồi chiêu dài nên đừng phí để chạy lung tung.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để áo bay lâu hơn, dịch chuyển ra xa hơn khi cần thoát. Sau này lên Superior Duration.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Pocket đánh theo vòng hồi chiêu, chiêu lên lại nhanh là giao tranh liên tục được. Nối từ Compress Cooldown.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Đọa Đày lâu hơn, Áo Choàng Bay và buff súng của nó cũng lâu hơn, các món như Spirit Burn kéo dài theo. Có thể lấy sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm mọi chiêu, Đọa Đày phủ được nhiều người hơn. Thêm chút kháng phép, siêu cuối trận cần ô thì bán. Thắng nhiều hơn món cùng giá 2,0%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bấm để né cú dồn, chờ nạp đạn hoặc chờ chiêu hồi. Có món này Pocket rất khó chết. Thắng nhiều hơn món cùng giá 3,9%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần mở Đọa Đày là có lá chắn và thêm AP. Món giao tranh tổng cuối trận. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Sống qua cú dồn chí mạng khi lao vào cuối trận, rồi dùng Áo Choàng Bay hay Va Li Phù Thủy chạy về. Có thể lấy sớm nếu hay bị bắt. Thắng nhiều hơn món cùng giá 5,4%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng để có tốc bắn, AP và hút máu phép, chỉ tốn một ô. Thay được Spellslinger, stat đi kèm còn tốt hơn. Thắng nhiều hơn món cùng giá 3,2%.
- **Indomitable** (Món mạnh thay thế): Tự giải khống chế cứng. Gặp Mo & Krill hay chiêu khóa người nặng thì lấy. Thắng nhiều hơn món cùng giá 2,0%.
- **Divine Barrier** (Món mạnh thay thế): Lá chắn khi lao vào, kèm xóa hiệu ứng bất lợi. Siêu cuối trận thay cho Dispel Magic. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Burn** (Chống hồi máu): Đọa Đày và Mưa Đạn dễ kích lên nhiều đứa cùng lúc, đốt thêm và cắt hồi máu. Kích được cả đám là gần như thắng giao tranh. Có rồi thì bán Healbane. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và cắt hồi máu. Gặp đội nhiều kháng hay nhiều tank thì lấy.
- **Spellbreaker** (Kháng phép): Giảm mạnh cú dồn phép lớn tiếp theo. Gặp Holliday, Talon hay tướng burst phép thì lấy.
- **Counterspell** (Kháng phép): Va Li Phù Thủy là đường thoát, lúc nó đang hồi thì gạt chiêu địch ném vào mình. Chặn được cả choáng có thể đoán trước.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng. Lane gặp nhiều choáng thì thay Battle Vest bằng món này. Sau này lên Indomitable.
- **Dispel Magic** (Giải khống chế): Bị câm lặng hay Slowing Hex mà không chui va li được là chết. Món này xóa hết, gần như trận nào cũng đáng.
- **Debuff Reducer** (Giải khống chế): Làm chậm, câm lặng, choáng đều ngắn lại, sớm chui được vào Va Li Phù Thủy. Gặp Paradox, Lady Geist thì lấy, sau lên Unstoppable.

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

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu ở lane mà vẫn đánh hổ được, gặp tướng to con thì hồi càng nhiều. Sau bán lấy ô. Thường bán quanh phút 29.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ và an toàn nhất ở lane. Cần ô thì bán, nhưng nhớ nâng Grit lên một món lá chắn trước. Thường bán quanh phút 29.
- **Mystic Burst** (Đi đường (0–10′)): Thêm cú nổ sớm để cướp quái và cấu máu, Áo Choàng Bay lần nào cũng kích được. Sau ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Đạn cho vùng nổ rộng ra, ngắm dễ hơn hẳn. Mảnh lên Greater Expansion.
- **Grit** (Đi đường (0–10′)): Lá chắn để đổi máu và đỡ bị lao vào khi va li đang hồi. Sau nâng lên món lá chắn hợp trận. Thắng nhiều hơn món cùng giá 2,0%.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính và dọn quái đầu trận nhanh hơn. Giữ lại để lên Cultist Sacrifice.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Pocket sẵn kháng phép thấp, món này bù lại khi còn khỏe. Lane gặp tướng phép thì thay Battle Vest. Món riêng của lối AP Trâu, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để có thêm lượt dịch chuyển đánh và chạy. Sau lên Superior Cooldown.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú mở đầu nổ mạnh, xuyên kháng phép mà không tốn nhiều tiền. Lưu ý cộng dồn khuếch đại của Mưa Đạn không tăng phần sát thương này.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Lướt thẳng ra khỏi giao tranh kèm kháng đạn. Hợp khi Pocket đánh nhau liên tục và cần thêm đường thoát.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Bay lên cao rồi đáp vào giữa địch để mở Đọa Đày và cả combo. Hồi chiêu dài nên đừng phí để chạy lung tung.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để áo bay lâu hơn, dịch chuyển ra xa hơn khi cần thoát. Sau này lên Superior Duration.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Pocket đánh theo vòng hồi chiêu, chiêu lên lại nhanh là giao tranh liên tục được. Nối từ Compress Cooldown.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Đọa Đày lâu hơn, Áo Choàng Bay và buff súng của nó cũng lâu hơn, các món như Spirit Burn kéo dài theo. Có thể lấy sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm mọi chiêu, Đọa Đày phủ được nhiều người hơn. Thêm chút kháng phép, siêu cuối trận cần ô thì bán. Thắng nhiều hơn món cùng giá 2,0%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bấm để né cú dồn, chờ nạp đạn hoặc chờ chiêu hồi. Có món này Pocket rất khó chết. Thắng nhiều hơn món cùng giá 3,9%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần mở Đọa Đày là có lá chắn và thêm AP. Món giao tranh tổng cuối trận. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Sống qua cú dồn chí mạng khi lao vào cuối trận, rồi dùng Áo Choàng Bay hay Va Li Phù Thủy chạy về. Có thể lấy sớm nếu hay bị bắt. Thắng nhiều hơn món cùng giá 5,4%.
- **Torment Pulse** (Món mạnh thay thế): Tự đánh hai đứa gần nhất, bắt người và dọn lính khá ổn. Thích thì mua, không phải đồ chính. Thắng nhiều hơn món cùng giá 3,4%.
- **Phantom Strike** (Món mạnh thay thế): Kéo đứa đang bay xuống và tước vũ khí. Cuối trận gặp tướng bay hay carry súng thì thay Cultist Sacrifice. Thắng nhiều hơn món cùng giá 2,8%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng để có tốc bắn, AP và hút máu phép, chỉ tốn một ô. Thay được Spellslinger, stat đi kèm còn tốt hơn. Thắng nhiều hơn món cùng giá 3,2%.
- **Indomitable** (Món mạnh thay thế): Tự giải khống chế cứng. Gặp Mo & Krill hay chiêu khóa người nặng thì lấy. Thắng nhiều hơn món cùng giá 2,0%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và cắt hồi máu. Gặp đội nhiều kháng hay nhiều tank thì lấy.
- **Spirit Burn** (Chống hồi máu): Đọa Đày và Mưa Đạn dễ kích lên nhiều đứa cùng lúc, đốt thêm và cắt hồi máu. Kích được cả đám là gần như thắng giao tranh. Có rồi thì bán Healbane. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Witchmail** (Kháng phép): Bị đánh phép nặng là chiêu hồi nhanh hơn. Chỉ ổn cuối trận khi đi lối AP Trâu. Thắng nhiều hơn món cùng giá 2,7%.
- **Spellbreaker** (Kháng phép): Giảm mạnh cú dồn phép lớn tiếp theo. Gặp Holliday, Talon hay tướng burst phép thì lấy.
- **Counterspell** (Kháng phép): Va Li Phù Thủy là đường thoát, lúc nó đang hồi thì gạt chiêu địch ném vào mình. Chặn được cả choáng có thể đoán trước.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng. Lane gặp nhiều choáng thì thay Battle Vest bằng món này. Sau này lên Indomitable.
- **Dispel Magic** (Giải khống chế): Bị câm lặng hay Slowing Hex mà không chui va li được là chết. Món này xóa hết, gần như trận nào cũng đáng.
- **Divine Barrier** (Giải khống chế): Lá chắn khi lao vào, kèm xóa hiệu ứng bất lợi. Siêu cuối trận thay cho Dispel Magic. Thắng nhiều hơn món cùng giá 2,3%.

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
| Cốt lõi giữa trận (10–22′) | Swift Striker (~12′) · Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 3, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Mystic Expansion (~13′) → Ballistic Enchantment (~21′), Sprint Boots (~9′) → Enduring Speed (~15′), Extra Health (~7′) → Fortitude (~16′), Rapid Rounds (~9′) → Swift Striker (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′, Δ +1.9) · Spirit Resilience (~26′) · Siphon Bullets (~32′) · Spellslinger (~34′, Δ +2.8) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~19′) → Superior Cooldown (~25′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Hollow Point (~27′, Δ +4.2) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′) · Spellbreaker (~36′, ⚠ Δ −1.5) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Divine Barrier (~38′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Rat King bay chậm, có món này bắn trúng dễ hơn hẳn và cấu lane tốt hơn. Sau bán hoặc lên Opening Rounds.
- **Extra Regen** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia chỉ hứng đạn, không đỡ được mấy cú cấu lặt vặt. Lane bị ép thì mua, cần ô thì bán đầu tiên. Thường bán quanh phút 30.
- **Extra Health** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia cho lá chắn theo máu tối đa, máu càng nhiều giáp càng dày. Rẻ và luôn đáng, sau lên Fortitude.
- **Opening Rounds** (Đi đường (0–10′)): Bắn đau hơn lên đứa còn nhiều máu, cấu lane rất tốt. Hết ô thì bán.
- **Rapid Rounds** (Đi đường (0–10′)): Rat King bắn khá chậm, thêm chút tốc bắn là cảm giác khác hẳn. Sau lên Burst Fire hoặc Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Rat King đi chậm, cần tốc chạy để quay lại lane và đi đường hầm. Sau lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh và chịu ít sát thương từ lính hơn. Hết ô thì bán, không cần lên Cultist Sacrifice.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Thêm tốc bắn ở lane. Đang feed đi hướng súng thì giữ, không thì cuối trận bán.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu cho vùng nổ rộng ra, địch khó né và farm dễ hơn. Sau lên Ballistic Enchantment. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,9%.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng đạn và thêm sát thương, gặp lane súng thì lấy. Cuối trận bán khi thiếu ô.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Địch thoát khỏi Lựu Đạn Phế Liệu bằng cách làm chậm bạn. Món này cho tốc chạy và chống làm chậm, sau lên Juggernaut.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Thêm máu là giáp mỗi lần bật dày hơn, lại hồi máu giữa các pha. Đi roam và giao tranh liên tục rất sướng.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, trượt xa hơn, bấm lên để đuổi theo mục tiêu. Món súng hợp nhất sau mốc đồ xanh.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Giáp Chuột Hoàng Gia để bật giáp thường hơn, dội đạn ngược nhiều hơn. Mua sau Fortitude để trụ map lâu. Sau này lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,3%.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu: mỗi tướng bị nổ trúng cộng thêm sát thương súng một lúc. Thích Bầy Chuột hơn thì đặt vào đó cũng được.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột và giáp đều lên lại sớm hơn, giáp bật nhiều thì dội đạn nhiều. Lấy giữa trận, chiêu cuối cũng quay vòng nhanh. Thắng nhiều hơn món cùng giá 1,9%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Giáp chỉ dội đạn, không chặn phép. Gặp từ hai tướng phép trở lên hoặc đồ đốt máu kiểu Decay, Scourge thì lấy.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Món mạnh nhất của Rat King cho giao tranh tuyến đầu kéo dài. Bắn vào tank là hút máu tối đa của nó, có thể mua sớm.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột, giáp hồi chiêu ngắn nên bấm xen giữa các loạt bắn để giữ cộng dồn tốc bắn và nạp đạn. Rat King nạp đạn chậm nên rất dễ chịu. Thắng nhiều hơn món cùng giá 2,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số và hiệu ứng bất lợi hết nhanh hơn. Hợp kiểu đứng trước gồng đòn. Thắng nhiều hơn món cùng giá 4,2%.
- **Greater Expansion** (Món mạnh thay thế): Lựu đạn to hơn, vùng cờ rộng hơn, chuột chạy xa hơn. Dư tiền hoặc hay dùng Lựu Đạn Phế Liệu thì lên. Thắng nhiều hơn món cùng giá 3,4%.
- **Hollow Point** (Món mạnh thay thế): Bắn đau hơn khi còn khỏe và giảm kháng đạn của địch. Món súng cho lối Build Gun. Thắng nhiều hơn món cùng giá 4,2%.
- **Lucky Shot** (Món mạnh thay thế): Thêm sát thương súng đều tay. Mua khi đã đủ đồ chính và không biết lấy gì nữa. Thắng nhiều hơn món cùng giá 3,7%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, khóa chiêu đứa đang dồn mình. Gặp đội toàn tướng phép thì rất ngon. Thắng nhiều hơn món cùng giá 2,7%.
- **Inhibitor** (Chống hồi máu): Đứa đang bị bạn bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hoặc đội hồi nhiều như Victor thì lấy.
- **Witchmail** (Kháng phép): Lá chắn từ giáp không ăn kháng nên máu phía sau cần kháng phép. Bị dồn phép là hồi chiêu ngẫu nhiên, cứ xả Giáp Chuột Hoàng Gia liên tục.
- **Spellbreaker** (Kháng phép): Giáp không đỡ phép, món này cắt mạnh cú phép lớn kế tiếp. Gặp tướng nổ phép thì lấy. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Indomitable** (Kháng phép): Chặn khống chế nhắm thẳng vào mình. Gặp Lash hay một đứa chuyên khóa bạn thì lấy.
- **Juggernaut** (Kháng đạn): Món chống súng tốt nhất cho Rat King vì bạn muốn địch bắn vào giáp để dội đạn, không cần Plated Armor làm lệch đi. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu. Gặp đội nhiều hiệu ứng thì lấy, sau lên Unstoppable.
- **Divine Barrier** (Giải khống chế): Rat King đứng cạnh carry để che, ném cái này xóa hiệu ứng và cho lá chắn, dùng cho đồng đội còn hồi nhanh. Gặp Pocket thì lấy.
- **Dispel Magic** (Giải khống chế): Bị làm chậm văng khỏi tầm cờ thì xóa hiệu ứng rồi chạy về đứng dưới cờ. Không biết lấy món giải gì thì lấy món này. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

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
| Cốt lõi giữa trận (10–22′) | Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 3, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~9′) → Enduring Speed (~15′), Extra Health (~7′) → Fortitude (~16′), Mystic Expansion (~13′) → Ballistic Enchantment (~21′). |
| Sức mạnh cuối trận (20′+) | Berserker (~23′) · Superior Cooldown (~25′, Δ +1.9) · Spellslinger (~34′, Δ +2.8) · Colossus (~35′) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~19′) → Superior Cooldown (~25′), Extra Health (~7′) → Colossus (~35′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Mystic Reverb (~33′, phù phép 1, Δ +3.5) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′) · Spirit Burn (~37′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′) · Spirit Resilience (~26′) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~23′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Rat King bay chậm, có món này bắn trúng dễ hơn hẳn và cấu lane tốt hơn. Sau bán hoặc lên Opening Rounds.
- **Extra Regen** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia chỉ hứng đạn, không đỡ được mấy cú cấu lặt vặt. Lane bị ép thì mua, cần ô thì bán đầu tiên. Thường bán quanh phút 30.
- **Extra Health** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia cho lá chắn theo máu tối đa, máu càng nhiều giáp càng dày. Rẻ và luôn đáng, sau lên Fortitude. Sau này lên Colossus.
- **Opening Rounds** (Đi đường (0–10′)): Bắn đau hơn lên đứa còn nhiều máu, cấu lane rất tốt. Hết ô thì bán.
- **Sprint Boots** (Đi đường (0–10′)): Rat King đi chậm, cần tốc chạy để quay lại lane và đi đường hầm. Sau lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh và chịu ít sát thương từ lính hơn. Hết ô thì bán, không cần lên Cultist Sacrifice.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu cho vùng nổ rộng ra, địch khó né và farm dễ hơn. Sau lên Ballistic Enchantment. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,9%.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng đạn và thêm sát thương, gặp lane súng thì lấy. Cuối trận bán khi thiếu ô. Món riêng của lối Gun-AP, lối khác ít mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Địch thoát khỏi Lựu Đạn Phế Liệu bằng cách làm chậm bạn. Món này cho tốc chạy và chống làm chậm, sau lên Juggernaut.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Thêm máu là giáp mỗi lần bật dày hơn, lại hồi máu giữa các pha. Đi roam và giao tranh liên tục rất sướng.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, trượt xa hơn, bấm lên để đuổi theo mục tiêu. Món súng hợp nhất sau mốc đồ xanh.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Giáp Chuột Hoàng Gia để bật giáp thường hơn, dội đạn ngược nhiều hơn. Mua sau Fortitude để trụ map lâu. Sau này lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,3%.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu: mỗi tướng bị nổ trúng cộng thêm sát thương súng một lúc. Thích Bầy Chuột hơn thì đặt vào đó cũng được.
- **Berserker** (Sức mạnh cuối trận (20′+)): Bạn đứng trước hứng đòn, mỗi đòn nhận vào thành sát thương súng. Đi cùng Ballistic Enchantment trong giao tranh dài là bắn rất đau.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột và giáp đều lên lại sớm hơn, giáp bật nhiều thì dội đạn nhiều. Lấy giữa trận, chiêu cuối cũng quay vòng nhanh. Thắng nhiều hơn món cùng giá 1,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột, giáp hồi chiêu ngắn nên bấm xen giữa các loạt bắn để giữ cộng dồn tốc bắn và nạp đạn. Rat King nạp đạn chậm nên rất dễ chịu. Thắng nhiều hơn món cùng giá 2,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bật lúc lao vào để gồng khi bị dồn, làm chậm cả đám quanh mình. Máu tăng thì Giáp Chuột Hoàng Gia cũng dày theo.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số và hiệu ứng bất lợi hết nhanh hơn. Hợp kiểu đứng trước gồng đòn. Thắng nhiều hơn món cùng giá 4,2%.
- **Greater Expansion** (Món mạnh thay thế): Lựu đạn to hơn, vùng cờ rộng hơn, chuột chạy xa hơn. Dư tiền hoặc hay dùng Lựu Đạn Phế Liệu thì lên. Thắng nhiều hơn món cùng giá 3,4%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Lựu Đạn Phế Liệu: thêm sát thương, làm chậm và hồi máu cho mỗi lần nổ. Thắng nhiều hơn món cùng giá 3,5%.
- **Lucky Shot** (Món mạnh thay thế): Thêm sát thương súng đều tay. Mua khi đã đủ đồ chính và không biết lấy gì nữa. Thắng nhiều hơn món cùng giá 3,7%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, khóa chiêu đứa đang dồn mình. Gặp đội toàn tướng phép thì rất ngon. Thắng nhiều hơn món cùng giá 2,7%.
- **Crippling Headshot** (Chống hồi máu): Cuối trận địch có đủ kháng thì xuyên luôn bằng trúng đầu, kèm cắt hồi máu. Không có thì bạn thành túi máu cho đội địch.
- **Spirit Burn** (Chống hồi máu): Gây đủ phép là nổ và đốt kèm cắt hồi máu. Hợp lối Gun-AP khi Bầy Chuột với lựu đạn đánh đều.
- **Inhibitor** (Chống hồi máu): Đứa đang bị bạn bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hoặc đội hồi nhiều như Victor thì lấy.
- **Witchmail** (Kháng phép): Lá chắn từ giáp không ăn kháng nên máu phía sau cần kháng phép. Bị dồn phép là hồi chiêu ngẫu nhiên, cứ xả Giáp Chuột Hoàng Gia liên tục.
- **Spirit Resilience** (Kháng phép): Giáp chỉ dội đạn, không chặn phép. Gặp từ hai tướng phép trở lên hoặc đồ đốt máu kiểu Decay, Scourge thì lấy.
- **Indomitable** (Kháng phép): Chặn khống chế nhắm thẳng vào mình. Gặp Lash hay một đứa chuyên khóa bạn thì lấy.
- **Juggernaut** (Kháng đạn): Món chống súng tốt nhất cho Rat King vì bạn muốn địch bắn vào giáp để dội đạn, không cần Plated Armor làm lệch đi. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu. Gặp đội nhiều hiệu ứng thì lấy, sau lên Unstoppable.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn. Lane gặp nhiều choáng thì lấy, sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Bị làm chậm văng khỏi tầm cờ thì xóa hiệu ứng rồi chạy về đứng dưới cờ. Không biết lấy món giải gì thì lấy món này. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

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

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Rat King bay chậm, có món này bắn trúng dễ hơn hẳn và cấu lane tốt hơn. Sau bán hoặc lên Opening Rounds.
- **Close Quarters** (Đi đường (0–10′)): Đánh lane cận chiến rất ổn, kèm chút kháng cận chiến vì Rat King hay đứng sát. Mua cùng Restorative Shot thì bỏ qua Cultist.
- **Extra Health** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia cho lá chắn theo máu tối đa, máu càng nhiều giáp càng dày. Rẻ và luôn đáng, sau lên Fortitude. Sau này lên Colossus.
- **Opening Rounds** (Đi đường (0–10′)): Bắn đau hơn lên đứa còn nhiều máu, cấu lane rất tốt. Hết ô thì bán.
- **Rapid Rounds** (Đi đường (0–10′)): Rat King bắn khá chậm, thêm chút tốc bắn là cảm giác khác hẳn. Sau lên Burst Fire hoặc Swift Striker.
- **Extended Magazine** (Đi đường (0–10′)): Rat King là tướng súng, cần băng đạn dài. Sau lên Titanic Magazine, gặp đội nhiều súng thì lên Escalating Resilience.
- **Sprint Boots** (Đi đường (0–10′)): Rat King đi chậm, cần tốc chạy để quay lại lane và đi đường hầm. Sau lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh và chịu ít sát thương từ lính hơn. Hết ô thì bán, không cần lên Cultist Sacrifice.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Thêm tốc bắn ở lane. Đang feed đi hướng súng thì giữ, không thì cuối trận bán. Món riêng của lối Gun, lối khác ít mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu cho vùng nổ rộng ra, địch khó né và farm dễ hơn. Sau lên Ballistic Enchantment. Thắng nhiều hơn món cùng giá 1,9%.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Địch thoát khỏi Lựu Đạn Phế Liệu bằng cách làm chậm bạn. Món này cho tốc chạy và chống làm chậm, sau lên Juggernaut.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Thêm máu là giáp mỗi lần bật dày hơn, lại hồi máu giữa các pha. Đi roam và giao tranh liên tục rất sướng.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, trượt xa hơn, bấm lên để đuổi theo mục tiêu. Món súng hợp nhất sau mốc đồ xanh.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Giáp Chuột Hoàng Gia để bật giáp thường hơn, dội đạn ngược nhiều hơn. Mua sau Fortitude để trụ map lâu. Sau này lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,3%.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu: mỗi tướng bị nổ trúng cộng thêm sát thương súng một lúc. Thích Bầy Chuột hơn thì đặt vào đó cũng được.
- **Berserker** (Sức mạnh cuối trận (20′+)): Bạn đứng trước hứng đòn, mỗi đòn nhận vào thành sát thương súng. Đi cùng Ballistic Enchantment trong giao tranh dài là bắn rất đau.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột và giáp đều lên lại sớm hơn, giáp bật nhiều thì dội đạn nhiều. Lấy giữa trận, chiêu cuối cũng quay vòng nhanh. Thắng nhiều hơn món cùng giá 1,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột, giáp hồi chiêu ngắn nên bấm xen giữa các loạt bắn để giữ cộng dồn tốc bắn và nạp đạn. Rat King nạp đạn chậm nên rất dễ chịu. Thắng nhiều hơn món cùng giá 2,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bật lúc lao vào để gồng khi bị dồn, làm chậm cả đám quanh mình. Máu tăng thì Giáp Chuột Hoàng Gia cũng dày theo.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số và hiệu ứng bất lợi hết nhanh hơn. Hợp kiểu đứng trước gồng đòn. Thắng nhiều hơn món cùng giá 4,2%.
- **Hunter's Aura** (Món mạnh thay thế): Tướng súng đứng trong vùng dội đạn bị giảm kháng và bắn chậm đi, đấu tay đôi thì nhân đôi. Gặp từ ba tướng súng thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Heroic Aura** (Món mạnh thay thế): Bạn đằng nào cũng đứng trước, thêm kháng đạn cho cả đội. Bấm mỗi pha để có tốc bắn và tốc chạy, lấy khi không feed. Thắng nhiều hơn món cùng giá 2,3%.
- **Warp Stone** (Món mạnh thay thế): Lướt vào hoặc ra khỏi giao tranh, kèm kháng đạn. Món cơ động để luôn có mặt trong các pha. Thắng nhiều hơn món cùng giá 2,2%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, khóa chiêu đứa đang dồn mình. Gặp đội toàn tướng phép thì rất ngon. Thắng nhiều hơn món cùng giá 2,7%.
- **Crippling Headshot** (Chống hồi máu): Cuối trận địch có đủ kháng thì xuyên luôn bằng trúng đầu, kèm cắt hồi máu. Không có thì bạn thành túi máu cho đội địch.
- **Inhibitor** (Chống hồi máu): Đứa đang bị bạn bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hoặc đội hồi nhiều như Victor thì lấy.
- **Witchmail** (Kháng phép): Lá chắn từ giáp không ăn kháng nên máu phía sau cần kháng phép. Bị dồn phép là hồi chiêu ngẫu nhiên, cứ xả Giáp Chuột Hoàng Gia liên tục.
- **Spirit Resilience** (Kháng phép): Giáp chỉ dội đạn, không chặn phép. Gặp từ hai tướng phép trở lên hoặc đồ đốt máu kiểu Decay, Scourge thì lấy.
- **Spellbreaker** (Kháng phép): Giáp không đỡ phép, món này cắt mạnh cú phép lớn kế tiếp. Gặp tướng nổ phép thì lấy. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Còn khỏe là có kháng đạn và thêm sát thương, gặp lane súng thì lấy. Cuối trận bán khi thiếu ô.
- **Juggernaut** (Kháng đạn): Món chống súng tốt nhất cho Rat King vì bạn muốn địch bắn vào giáp để dội đạn, không cần Plated Armor làm lệch đi. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu. Gặp đội nhiều hiệu ứng thì lấy, sau lên Unstoppable.
- **Dispel Magic** (Giải khống chế): Bị làm chậm văng khỏi tầm cờ thì xóa hiệu ứng rồi chạy về đứng dưới cờ. Không biết lấy món giải gì thì lấy món này. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn. Lane gặp nhiều choáng thì lấy, sau lên Indomitable.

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

- **Restorative Shot** (Đi đường (0–10′)): Shiv lúc nào cũng muốn đánh nhau, bắn đúng lúc hồi chiêu là hồi máu đều. Ngắm không chắc tay thì lấy Extra Regen, lane êm thì bỏ. Thường bán quanh phút 29.
- **Close Quarters** (Đi đường (0–10′)): Lướt Chém kết thúc ngay sát mặt địch, bắn từ đó là ăn thêm sát thương tầm gần. Kèm chút kháng cận chiến ở lane. Thường bán quanh phút 28.
- **Extra Charge** (Đi đường (0–10′)): Thêm một con dao để cấu lane. Canh lúc ném hết dao rồi Lướt Chém vào all-in, sau lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Cú Lướt Chém đổi máu đau hơn hẳn đầu trận. Sau ghép lên Tankbuster. Thắng nhiều hơn món cùng giá 1,8%.
- **Monster Rounds** (Đi rừng & lên tiền): Shiv farm chậm thì lấy thay Close Quarters, quái chết nhanh và lính đánh mình nhẹ hơn. Hợp khi đồng đội lane cũng dọn lính kém. Thường bán quanh phút 24.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Đầu trận phần lớn sát thương là đạn, giữ trên ngưỡng máu là có thêm kháng và sát thương. Lane súng thì lấy thay Enchanter's Emblem. Món riêng của lối Tank, lối khác ít mua. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Sát thương thẳng để tích Cuồng Nộ kèm làm chậm. Cùng Lướt Chém nâng cấp 2 là mốc mạnh ở lane, sau lên Arctic Blast. Món riêng của lối Tank, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Món xanh nhiều chỉ số: kháng phép, AP, giảm hồi chiêu khi còn khỏe. Lấy sớm, gặp lane phép càng nên.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi máu, hạ được đứa đang dính thì hồi máu lớn, đi cùng Đòn Kết Liễu rất hợp. Gặp Mo, Abrams, Kelvin hay Geist thì lên sớm.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Đứng gần là đánh liên tục, giữ Cuồng Nộ luôn đầy và càng đau khi có Cuồng Nộ. Hợp giao tranh dài với tướng cận chiến. Thắng nhiều hơn món cùng giá 1,7%.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Xóa Decay, Slowing Hex, câm lặng và các cộng dồn hiệu ứng, kèm kháng phép. Địch mua đồ khống chế để bắt Shiv thì lấy.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giảm tác dụng làm chậm để bám mục tiêu. Gặp đội nhiều làm chậm thì lấy, sau lên Juggernaut. Thắng nhiều hơn món cùng giá 2,0%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Kháng phép mặc định khi gặp đội phép, hợp với gần như mọi đội hình. Đã có nhiều kháng phép từ đồ khác thì bỏ. Món riêng của lối Tank, lối khác ít mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bấm để miễn sát thương và xóa phần sát thương đang hoãn từ Trì Hoãn Sát Thương. Lúc hoãn đầy thì món này cứu mạng, xong quay lại đánh tiếp. Thắng nhiều hơn món cùng giá 3,5%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Kháng đạn, chống làm chậm, thêm hồi máu khi giao tranh. Giờ mặc định trước Plated Armor, trừ khi cần chặn hiệu ứng trên đạn. Món riêng của lối Tank, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Bị dồn phép là một chiêu hồi nhanh hơn, có thêm dao và Lướt Chém. Hợp đội địch gây phép đều tay chứ không burst một phát. Thắng nhiều hơn món cùng giá 2,7%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Thêm sát thương và kháng hiệu ứng bất lợi khi máu thấp, bị khống chế ngắn hơn. Thắng nhiều hơn món cùng giá 3,5%.
- **Greater Expansion** (Món mạnh thay thế): Lướt Chém xa hơn, Scourge và Torment Pulse rộng hơn, chiêu cuối cũng xa hơn để làm đường thoát. Mua cùng Scourge. Thắng nhiều hơn món cùng giá 6,0%.
- **Spirit Burn** (Món mạnh thay thế): Gặp đội hồi máu khủng cuối trận thì lấy thay Healbane. Riêng gặp Victor thì cứ giữ Healbane. Thắng nhiều hơn món cùng giá 4,2%.
- **Scourge** (Món mạnh thay thế): Ăn theo Cuồng Nộ nên đốt mạnh. Shiv là tank duy nhất phải lao vào đội nhiều choáng và phép thì lấy. Thắng nhiều hơn món cùng giá 4,4%.
- **Divine Barrier** (Món mạnh thay thế): Bản nâng của Dispel Magic. Lấy khi gặp Pocket hoặc siêu cuối trận cần giải mạnh hơn. Thắng nhiều hơn món cùng giá 4,1%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và cắt hồi máu. Lấy khi cần hạ một tướng kháng dày. Thắng nhiều hơn món cùng giá 2,5%.
- **Decay** (Chống hồi máu): Tích Cuồng Nộ đều và chắc, kể cả khi ném dao trượt. Món phép phổ biến nhất của Shiv, hay lấy sớm.
- **Inhibitor** (Chống hồi máu): Đạn làm địch đánh yếu và hồi ít. Gặp carry súng hồi máu nhiều thì lấy.
- **Counterspell** (Kháng phép): Chặn gần như mọi thứ nếu gạt đúng lúc. Gặp Lash hay tướng phép có chiêu nhắm thẳng thì rất đáng.
- **Spellbreaker** (Kháng phép): Cắt cú phép lớn kế tiếp. Gặp tướng nổ phép như Pocket, Paradox, Lady Geist đi phép thì lấy.
- **Indomitable** (Kháng phép): Một cú choáng hay ru ngủ trên đường lao vào là hỏng combo Lướt Chém. Món này giải cú đầu, kèm kháng.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng, ổn định hơn Warp Stone. Có thể thay bằng Metal Skin.
- **Weapon Shielding** (Kháng đạn): Bị dồn đạn là có lá chắn kèm kháng đạn. Lane gặp tướng súng thì lấy. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Kháng hiệu ứng lúc nào cũng có ích. Gặp nhiều Slowing Hex, Mo & Krill hay Infernus thì lấy ngay, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Unstoppable** (Giải khống chế): Miễn khống chế khi lao vào, cũng dùng để tranh Mid Boss. Bị nhắm bằng nhiều Slowing Hex, câm lặng hay khống chế thì lấy.
- **Reactive Barrier** (Giải khống chế): Dính khống chế cứng là có lá chắn. Đầu trận bị choáng nhiều thì lấy, sau lên Indomitable.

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

- **Restorative Shot** (Đi đường (0–10′)): Shiv lúc nào cũng muốn đánh nhau, bắn đúng lúc hồi chiêu là hồi máu đều. Ngắm không chắc tay thì lấy Extra Regen, lane êm thì bỏ. Thường bán quanh phút 29.
- **Close Quarters** (Đi đường (0–10′)): Lướt Chém kết thúc ngay sát mặt địch, bắn từ đó là ăn thêm sát thương tầm gần. Kèm chút kháng cận chiến ở lane. Thường bán quanh phút 28.
- **Extra Charge** (Đi đường (0–10′)): Thêm một con dao để cấu lane. Canh lúc ném hết dao rồi Lướt Chém vào all-in, sau lên Rapid Recharge.
- **Mystic Regeneration** (Đi đường (0–10′)): Dao trúng tướng là hồi máu, trúng nhiều đứa càng nhiều. Sau lên Radiant Regeneration, món rất hợp Shiv.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Món xanh nhiều chỉ số: kháng phép, AP, giảm hồi chiêu khi còn khỏe. Lấy sớm, gặp lane phép càng nên.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi máu, hạ được đứa đang dính thì hồi máu lớn, đi cùng Đòn Kết Liễu rất hợp. Gặp Mo, Abrams, Kelvin hay Geist thì lên sớm.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giảm kháng phép của địch kèm kháng phép cho mình. Sau lên Escalating Exposure, món sát thương mạnh nhất cuối trận. Món riêng của lối AP, lối khác ít mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lướt Chém để lướt xa hơn. Thay được Extra Charge. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,5%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dao Găm Răng Cưa để có thêm dao, ném liên tục giữ chảy máu. Sau lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Đứng gần là đánh liên tục, giữ Cuồng Nộ luôn đầy và càng đau khi có Cuồng Nộ. Hợp giao tranh dài với tướng cận chiến. Thắng nhiều hơn món cùng giá 1,7%.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Xóa Decay, Slowing Hex, câm lặng và các cộng dồn hiệu ứng, kèm kháng phép. Địch mua đồ khống chế để bắt Shiv thì lấy.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Lướt Chém xa hơn, Scourge và Torment Pulse rộng hơn, chiêu cuối cũng xa hơn để làm đường thoát. Mua cùng Scourge. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,0%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Lướt Chém: thêm sát thương, làm chậm, tích Cuồng Nộ nhanh hơn và hồi nhiều máu hơn nếu có hút máu. Thắng nhiều hơn món cùng giá 2,8%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bấm để miễn sát thương và xóa phần sát thương đang hoãn từ Trì Hoãn Sát Thương. Lúc hoãn đầy thì món này cứu mạng, xong quay lại đánh tiếp. Thắng nhiều hơn món cùng giá 3,5%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Bị dồn phép là một chiêu hồi nhanh hơn, có thêm dao và Lướt Chém. Hợp đội địch gây phép đều tay chứ không burst một phát. Thắng nhiều hơn món cùng giá 2,7%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Ăn theo Cuồng Nộ nên đốt mạnh. Shiv là tank duy nhất phải lao vào đội nhiều choáng và phép thì lấy. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Superior Cooldown** (Món mạnh thay thế): Thêm dao, Lướt Chém hồi nhanh và nhiều cơ hội dùng Đòn Kết Liễu. Thường mua cuối để lên Transcendent Cooldown. Thắng nhiều hơn món cùng giá 2,5%.
- **Frenzy** (Món mạnh thay thế): Thêm sát thương và kháng hiệu ứng bất lợi khi máu thấp, bị khống chế ngắn hơn. Thắng nhiều hơn món cùng giá 3,5%.
- **Spirit Burn** (Món mạnh thay thế): Gặp đội hồi máu khủng cuối trận thì lấy thay Healbane. Riêng gặp Victor thì cứ giữ Healbane. Thắng nhiều hơn món cùng giá 4,2%.
- **Divine Barrier** (Món mạnh thay thế): Bản nâng của Dispel Magic. Lấy khi gặp Pocket hoặc siêu cuối trận cần giải mạnh hơn. Thắng nhiều hơn món cùng giá 4,1%.
- **Decay** (Chống hồi máu): Tích Cuồng Nộ đều và chắc, kể cả khi ném dao trượt. Món phép phổ biến nhất của Shiv, hay lấy sớm.
- **Counterspell** (Kháng phép): Chặn gần như mọi thứ nếu gạt đúng lúc. Gặp Lash hay tướng phép có chiêu nhắm thẳng thì rất đáng.
- **Spellbreaker** (Kháng phép): Cắt cú phép lớn kế tiếp. Gặp tướng nổ phép như Pocket, Paradox, Lady Geist đi phép thì lấy.
- **Spirit Resilience** (Kháng phép): Kháng phép mặc định khi gặp đội phép, hợp với gần như mọi đội hình. Đã có nhiều kháng phép từ đồ khác thì bỏ.
- **Juggernaut** (Kháng đạn): Kháng đạn, chống làm chậm, thêm hồi máu khi giao tranh. Giờ mặc định trước Plated Armor, trừ khi cần chặn hiệu ứng trên đạn.
- **Battle Vest** (Kháng đạn): Đầu trận phần lớn sát thương là đạn, giữ trên ngưỡng máu là có thêm kháng và sát thương. Lane súng thì lấy thay Enchanter's Emblem. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng, ổn định hơn Warp Stone. Có thể thay bằng Metal Skin.
- **Debuff Reducer** (Giải khống chế): Kháng hiệu ứng lúc nào cũng có ích. Gặp nhiều Slowing Hex, Mo & Krill hay Infernus thì lấy ngay, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Unstoppable** (Giải khống chế): Miễn khống chế khi lao vào, cũng dùng để tranh Mid Boss. Bị nhắm bằng nhiều Slowing Hex, câm lặng hay khống chế thì lấy.
- **Reactive Barrier** (Giải khống chế): Dính khống chế cứng là có lá chắn. Đầu trận bị choáng nhiều thì lấy, sau lên Indomitable.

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

- **Restorative Shot** (Đi đường (0–10′)): Súng của Silver làm món này hồi rất tốt, gần như luôn mua đầu tiên. Nhớ bắn trúng tướng, cuối trận bán lấy ô. Thường bán quanh phút 30.
- **Melee Lifesteal** (Đi đường (0–10′)): Đòn cận chiến kế tiếp hồi một cục máu, kích được bằng Cú Đá Bốt. Rẻ, sau lên Lifestrike.
- **Close Quarters** (Đi đường (0–10′)): Silver lúc nào cũng đánh gần, sát thương rẻ mà chắc. Gặp lane cận chiến như Billy, Abrams, Apollo, Calico thì lên trước Stalker. Sau này lên Point Blank.
- **Stalker** (Đi đường (0–10′)): Đánh gần là gây vết thương, địch bị lộ xuyên tường và bạn được tốc chạy. Cú Đá Bốt kích dễ, vào dạng sói bám người rất chặt.
- **Grit** (Đi đường (0–10′)): Thêm chút trụ lane. Lane dễ thì bỏ, còn không thì giữ để lên Spirit Shielding.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy, cuối trận bán khi thiếu ô.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Đạn tích làm chậm, vào dạng sói địch khó chạy thoát. Sau lên Weighted Shots.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu nhiều thì lấy, đồng đội đã có thì bỏ. Hạ được đứa đang dính còn được hồi máu lớn.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương súng chính của build cận chiến, đạn còn làm chậm. Dạng sói đánh gần nên gần như lúc nào cũng có.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Mốc giữa trận cho lối đánh gần: địch quanh mình giảm kháng đạn và bắn chậm, tay đôi còn nhân đôi. Có rồi thì đi bắt lẻ bằng chiêu cuối.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Làm chậm nặng hơn. Chỉ lấy khi đã có giày tốc chạy, vì đi chậm sẵn mà lấy món này thì khó đuổi.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để ở dạng sói lâu hơn. Mua khi Superior Duration còn xa. Thắng nhiều hơn món cùng giá 2,8%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Dạng sói to xác, lao vào đầu nên ăn đòn liên tục, mỗi đòn thành sát thương súng. Kèm kháng đạn, rất hợp. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chỉ lấy khi đội địch toàn tướng phép, vì build chính đã có khá nhiều kháng phép.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Dạng sói lâu hơn, hiệu ứng bất lợi lẫn mọi món đều kéo dài. Một trong những món ngon nhất của Silver. Thắng nhiều hơn món cùng giá 3,3%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số, đi cùng Lời Nguyền Người Sói vì ít máu là khát máu tích nhanh. Đội địch không quá nhiều khống chế thì lấy trước Unstoppable. Thắng nhiều hơn món cùng giá 2,6%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng. Gặp Lady Geist, Pocket, Shiv, Mina, Victor hay tướng sống nhờ chiêu thì rất mạnh. Thắng nhiều hơn món cùng giá 4,4%.
- **Superior Cooldown** (Món mạnh thay thế): Chiêu hồi nhanh hơn, giao tranh liên tục và đuổi người tốt hơn mà không cần hạ gục để làm mới. Thắng nhiều hơn món cùng giá 3,4%.
- **Heroic Aura** (Món mạnh thay thế): Kháng đạn cho cả đội, bấm lên để có tốc bắn và tốc chạy. Lấy khi chơi Silver giao tranh tổng. Thắng nhiều hơn món cùng giá 2,9%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần bấm chiêu hay món là bắn nhanh hơn, dạng sói xả nhanh cực kỳ. Giao tranh càng dài càng mạnh. Thắng nhiều hơn món cùng giá 3,4%.
- **Ricochet** (Món mạnh thay thế): Đòn nảy sang đứa bên cạnh mang theo mọi hiệu ứng trên đạn. Đội có Lash hay Dynamo gom địch thì rất đáng, nhưng để cuối cùng. Thắng nhiều hơn món cùng giá 2,8%.
- **Inhibitor** (Chống hồi máu): Cắt hồi máu và làm địch đánh yếu đi. Gặp Victor, Lady Geist, Nurse Harrow khó chịu thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu kèm thêm sát thương lên tank, khát máu cũng tích nhanh hơn.
- **Spellbreaker** (Kháng phép): Chặn cú phép lớn kế tiếp, gần như trận nào cũng đáng mua. Gặp tướng burst phép thì càng phải có.
- **Spirit Shielding** (Kháng phép): Bị dồn phép là có lá chắn kèm kháng phép. Lane gặp tướng phép burst thì nâng Grit lên món này.
- **Counterspell** (Kháng phép): Gạt các chiêu có độ trễ hoặc chiêu cuối lớn như của Lash, Infernus, Talon, Pocket, Billy. Gạt đúng là chặn trọn.
- **Juggernaut** (Kháng đạn): Chống làm chậm, chống cận chiến và carry bắn nhanh. Đi cùng Plated Armor khi gặp đội nhiều súng.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp Venator, Vindicta hay tướng súng burst thì đi kèm Plated Armor. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi, rất đáng tiền. Gặp Paradox, Lady Geist thì lấy, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 3,2%.
- **Dispel Magic** (Giải khống chế): Xóa khống chế và các cộng dồn như lửa của Infernus, dấu của Mirage. Món giải đa năng.
- **Unstoppable** (Giải khống chế): Bật trước khi lao vào ở dạng sói khi đội địch nhiều khống chế. Quá nhiều choáng thì lấy trước Frenzy, cuối cùng nên có cả hai. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.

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

- **Restorative Shot** (Đi đường (0–10′)): Súng của Silver làm món này hồi rất tốt, gần như luôn mua đầu tiên. Nhớ bắn trúng tướng, cuối trận bán lấy ô. Thường bán quanh phút 30.
- **Melee Lifesteal** (Đi đường (0–10′)): Đòn cận chiến kế tiếp hồi một cục máu, kích được bằng Cú Đá Bốt. Rẻ, sau lên Lifestrike.
- **Close Quarters** (Đi đường (0–10′)): Silver lúc nào cũng đánh gần, sát thương rẻ mà chắc. Gặp lane cận chiến như Billy, Abrams, Apollo, Calico thì lên trước Stalker. Sau này lên Point Blank.
- **Stalker** (Đi đường (0–10′)): Đánh gần là gây vết thương, địch bị lộ xuyên tường và bạn được tốc chạy. Cú Đá Bốt kích dễ, vào dạng sói bám người rất chặt.
- **Grit** (Đi đường (0–10′)): Thêm chút trụ lane. Lane dễ thì bỏ, còn không thì giữ để lên Spirit Shielding.
- **Spirit Strike** (Đi đường (0–10′)): Cận chiến thêm sát thương phép và giảm kháng phép, hợp Cú Đá Bốt và tốc đánh ở dạng sói. Bán hoặc lên Spirit Snatch.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn phép là có lá chắn kèm kháng phép. Lane gặp tướng phép burst thì nâng Grit lên món này. Món riêng của lối Melee, lối khác ít mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và câm lặng chiêu di chuyển, địch không chạy được. Gặp đội cơ động thì gần như món tốt nhất.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Gây phép là địch giảm kháng đạn, kèm kháng đạn cho mình. Không đi Hunter's Aura thì cần món này để xuyên giáp. Món riêng của lối Melee, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu nhiều thì lấy, đồng đội đã có thì bỏ. Hạ được đứa đang dính còn được hồi máu lớn.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương súng chính của build cận chiến, đạn còn làm chậm. Dạng sói đánh gần nên gần như lúc nào cũng có.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Mốc giữa trận cho lối đánh gần: địch quanh mình giảm kháng đạn và bắn chậm, tay đôi còn nhân đôi. Có rồi thì đi bắt lẻ bằng chiêu cuối.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để ở dạng sói lâu hơn. Mua khi Superior Duration còn xa. Thắng nhiều hơn món cùng giá 2,8%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Dạng sói to xác, lao vào đầu nên ăn đòn liên tục, mỗi đòn thành sát thương súng. Kèm kháng đạn, rất hợp. Thắng nhiều hơn món cùng giá 2,3%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Dạng sói lâu hơn, hiệu ứng bất lợi lẫn mọi món đều kéo dài. Một trong những món ngon nhất của Silver. Thắng nhiều hơn món cùng giá 3,3%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên khi ở dạng sói để tăng tốc đánh, kháng hiệu ứng và tốc chạy. Đi cùng Healing Booster và Frenzy thì gần như không chết, miễn là cắn trúng người. Thắng nhiều hơn món cùng giá 5,1%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần bấm chiêu hay món là bắn nhanh hơn, dạng sói xả nhanh cực kỳ. Giao tranh càng dài càng mạnh. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng. Gặp Lady Geist, Pocket, Shiv, Mina, Victor hay tướng sống nhờ chiêu thì rất mạnh. Thắng nhiều hơn món cùng giá 4,4%.
- **Greater Expansion** (Món mạnh thay thế): Cú Đá Bốt lướt xa hơn, các đòn diện rộng to hơn. Bay khắp map rất sướng. Thắng nhiều hơn món cùng giá 4,7%.
- **Superior Cooldown** (Món mạnh thay thế): Chiêu hồi nhanh hơn, giao tranh liên tục và đuổi người tốt hơn mà không cần hạ gục để làm mới. Thắng nhiều hơn món cùng giá 3,4%.
- **Frenzy** (Món mạnh thay thế): Dưới nửa máu thì bùng chỉ số, đi cùng Lời Nguyền Người Sói vì ít máu là khát máu tích nhanh. Đội địch không quá nhiều khống chế thì lấy trước Unstoppable. Thắng nhiều hơn món cùng giá 2,6%.
- **Inhibitor** (Món mạnh thay thế): Cắt hồi máu và làm địch đánh yếu đi. Gặp Victor, Lady Geist, Nurse Harrow khó chịu thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu kèm thêm sát thương lên tank, khát máu cũng tích nhanh hơn.
- **Spirit Burn** (Chống hồi máu): Gây đủ phép là nổ và đốt kèm cắt hồi máu. Hợp lối Gun-AP. Thắng nhiều hơn món cùng giá 1,9%.
- **Spirit Resilience** (Kháng phép): Chỉ lấy khi đội địch toàn tướng phép, vì build chính đã có khá nhiều kháng phép.
- **Counterspell** (Kháng phép): Gạt các chiêu có độ trễ hoặc chiêu cuối lớn như của Lash, Infernus, Talon, Pocket, Billy. Gạt đúng là chặn trọn.
- **Spellbreaker** (Kháng phép): Chặn cú phép lớn kế tiếp, gần như trận nào cũng đáng mua. Gặp tướng burst phép thì càng phải có.
- **Juggernaut** (Kháng đạn): Chống làm chậm, chống cận chiến và carry bắn nhanh. Đi cùng Plated Armor khi gặp đội nhiều súng.
- **Battle Vest** (Kháng đạn): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy, cuối trận bán khi thiếu ô.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp Venator, Vindicta hay tướng súng burst thì đi kèm Plated Armor. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi, rất đáng tiền. Gặp Paradox, Lady Geist thì lấy, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 3,2%.
- **Dispel Magic** (Giải khống chế): Xóa khống chế và các cộng dồn như lửa của Infernus, dấu của Mirage. Món giải đa năng.
- **Reactive Barrier** (Giải khống chế): Dính khống chế là có lá chắn dày. Biến sói trước khi lá chắn hết là lời to.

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

- **Restorative Shot** (Đi đường (0–10′)): Súng của Silver làm món này hồi rất tốt, gần như luôn mua đầu tiên. Nhớ bắn trúng tướng, cuối trận bán lấy ô. Thường bán quanh phút 30.
- **Melee Lifesteal** (Đi đường (0–10′)): Đòn cận chiến kế tiếp hồi một cục máu, kích được bằng Cú Đá Bốt. Rẻ, sau lên Lifestrike.
- **Close Quarters** (Đi đường (0–10′)): Silver lúc nào cũng đánh gần, sát thương rẻ mà chắc. Gặp lane cận chiến như Billy, Abrams, Apollo, Calico thì lên trước Stalker. Sau này lên Point Blank.
- **Stalker** (Đi đường (0–10′)): Đánh gần là gây vết thương, địch bị lộ xuyên tường và bạn được tốc chạy. Cú Đá Bốt kích dễ, vào dạng sói bám người rất chặt.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Đạn tích làm chậm, vào dạng sói địch khó chạy thoát. Sau lên Weighted Shots.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và câm lặng chiêu di chuyển, địch không chạy được. Gặp đội cơ động thì gần như món tốt nhất.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu nhiều thì lấy, đồng đội đã có thì bỏ. Hạ được đứa đang dính còn được hồi máu lớn.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương súng chính của build cận chiến, đạn còn làm chậm. Dạng sói đánh gần nên gần như lúc nào cũng có.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Mốc giữa trận cho lối đánh gần: địch quanh mình giảm kháng đạn và bắn chậm, tay đôi còn nhân đôi. Có rồi thì đi bắt lẻ bằng chiêu cuối.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Làm chậm nặng hơn. Chỉ lấy khi đã có giày tốc chạy, vì đi chậm sẵn mà lấy món này thì khó đuổi.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để ở dạng sói lâu hơn. Mua khi Superior Duration còn xa. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,8%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào chiêu cuối để vào dạng sói thường hơn. Hợp khi đội giao tranh liên tục và bạn đi bắt người nhiều. Sau này lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,4%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Dạng sói to xác, lao vào đầu nên ăn đòn liên tục, mỗi đòn thành sát thương súng. Kèm kháng đạn, rất hợp. Thắng nhiều hơn món cùng giá 2,3%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Dạng sói lâu hơn, hiệu ứng bất lợi lẫn mọi món đều kéo dài. Một trong những món ngon nhất của Silver. Thắng nhiều hơn món cùng giá 3,3%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Chiêu hồi nhanh hơn, giao tranh liên tục và đuổi người tốt hơn mà không cần hạ gục để làm mới. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Heroic Aura** (Sức mạnh cuối trận (20′+)): Kháng đạn cho cả đội, bấm lên để có tốc bắn và tốc chạy. Lấy khi chơi Silver giao tranh tổng. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng. Gặp Lady Geist, Pocket, Shiv, Mina, Victor hay tướng sống nhờ chiêu thì rất mạnh. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Blood Tribute** (Món mạnh thay thế): Bật lên khi ở dạng sói để tăng tốc đánh, kháng hiệu ứng và tốc chạy. Đi cùng Healing Booster và Frenzy thì gần như không chết, miễn là cắn trúng người. Thắng nhiều hơn món cùng giá 5,1%.
- **Frenzy** (Món mạnh thay thế): Dưới nửa máu thì bùng chỉ số, đi cùng Lời Nguyền Người Sói vì ít máu là khát máu tích nhanh. Đội địch không quá nhiều khống chế thì lấy trước Unstoppable. Thắng nhiều hơn món cùng giá 2,6%.
- **Inhibitor** (Món mạnh thay thế): Cắt hồi máu và làm địch đánh yếu đi. Gặp Victor, Lady Geist, Nurse Harrow khó chịu thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Scourge** (Món mạnh thay thế): Tự bật lên mình trong giao tranh để có kháng phép, kháng hiệu ứng và hào quang đốt theo máu tối đa. Hợp gặp đội nhiều máu. Thắng nhiều hơn món cùng giá 2,1%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu kèm thêm sát thương lên tank, khát máu cũng tích nhanh hơn.
- **Spirit Resilience** (Kháng phép): Chỉ lấy khi đội địch toàn tướng phép, vì build chính đã có khá nhiều kháng phép.
- **Witchmail** (Kháng phép): Gặp tướng đốt máu theo thời gian thì ổn, bị đánh phép là chiêu hồi nhanh hơn. Chiêu cuối đã cho kháng nên không phải lúc nào cũng cần.
- **Spirit Shielding** (Kháng phép): Bị dồn phép là có lá chắn kèm kháng phép. Lane gặp tướng phép burst thì nâng Grit lên món này.
- **Juggernaut** (Kháng đạn): Chống làm chậm, chống cận chiến và carry bắn nhanh. Đi cùng Plated Armor khi gặp đội nhiều súng.
- **Battle Vest** (Kháng đạn): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy, cuối trận bán khi thiếu ô.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp Venator, Vindicta hay tướng súng burst thì đi kèm Plated Armor. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Divine Barrier** (Giải khống chế): Tự bật để xóa làm chậm và Slowing Hex đang cản bạn áp sát, kèm lá chắn và tốc chạy. Gặp Pocket thì lấy.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi, rất đáng tiền. Gặp Paradox, Lady Geist thì lấy, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 3,2%.
- **Unstoppable** (Giải khống chế): Bật trước khi lao vào ở dạng sói khi đội địch nhiều khống chế. Quá nhiều choáng thì lấy trước Frenzy, cuối cùng nên có cả hai. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.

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
| Món mạnh thay thế | Superior Duration (~28′, Δ +3.6) · Mystic Reverb (~36′, phù phép 1, Δ +4.6) · Witchmail (~39′, Δ +3.5) · Cheat Death (~42′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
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

- **Mystic Burst** (Đi đường (0–10′)): Thêm dame cho Bắn Tóe Chất Nhầy khi cấu ở lane, cần chiêu có ít nhất một điểm nâng cấp. Sau ghép lên Tankbuster.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh, dễ ăn và cướp linh hồn ở lane. Sau ghép lên Express Shot.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Bắn Tóe Chất Nhầy cho cục nhớt nảy trúng nhiều hơn. Hay hụt Khối Lập Phương Hộ Vệ vì thiếu tầm thì đặt vào đó. Sau này lên Greater Expansion.
- **Spirit Strike** (Cốt lõi giữa trận (10–22′)): Thủy Thạch Thần Chưởng kích được món này. Đấm trước rồi mới ném Bắn Tóe Chất Nhầy để ăn trọn phần giảm kháng phép. Sau này lên Spirit Snatch.
- **Extra Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ, vừa tăng dame vừa tăng hồi máu của Khối Lập Phương Hộ Vệ. Sau ghép lên Improved Spirit.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Kháng phép, AP và giảm hồi chiêu khi còn nhiều máu. Giữ tới khi cần ô cho đồ kháng mạnh hơn, gặp đội phép thì càng hợp.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP cho dame và hồi máu từ khối. Bậc giữa trước Boundless Spirit. Món riêng của lối AP, lối khác ít mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Vào hoặc thoát giao tranh, có thêm kháng đạn. Dịch chuyển lên cao để chạy dễ hơn, hay lăn Linh Thạch Ma Cầu thì gần như phải có.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Khối Lập Phương Hộ Vệ để nhốt cứu đồng đội hoặc tự cứu dày hơn. Muốn đấm nhiều thì đặt vào Thủy Thạch Thần Chưởng. Sau này lên Superior Cooldown.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Thủy Thạch Thần Chưởng kích được: cướp kháng phép và AP của đối thủ. Đồng đội phép cũng ăn theo, đừng bán.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Thêm cú dame xuyên kháng phép, Bắn Tóe Chất Nhầy hoặc Linh Thạch Ma Cầu kích rất dễ. Mốc AP mạnh giữa trận.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ, khối và banh quay lại nhanh hơn. Sau ghép lên Transcendent Cooldown.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm cả bộ chiêu, cú đấm to hẳn, khối cũng đủ tầm cứu người. Gặp Bebop, Krill, Lash thì lên sớm, đừng bán.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Dame dồn của Viscous kích nổ dễ, kèm giảm hồi máu. Cuối trận thay vai trò của Healbane. Thắng nhiều hơn món cùng giá 1,7%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Hay lăn Linh Thạch Ma Cầu vào giữa trận thì mua cho khiên và AP. Đồ ngách, chủ yếu cho lối trâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Lăn vào giữa đội địch mà muốn có dame thì tự bật lên người. Đồng đội tank cần thì ném cho họ. Thắng nhiều hơn món cùng giá 4,4%.
- **Torment Pulse** (Món mạnh thay thế): Đốt đều hai kẻ địch gần nhất trong lúc bạn lăn banh câu giờ. Thường Scourge vẫn mạnh hơn. Thắng nhiều hơn món cùng giá 2,6%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Bắn Tóe Chất Nhầy: thêm burst, làm chậm mạnh và hút máu. Đi lối AP thì rất ổn. Thắng nhiều hơn món cùng giá 3,3%.
- **Witchmail** (Món mạnh thay thế): Cuối trận ăn dame phép nhiều nên giảm hồi chiêu liên tục, spam khối và đấm thoải mái. Đồ trâu tốt nếu chưa cần kháng đạn. Thắng nhiều hơn món cùng giá 4,5%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ mua sau khi đã có Spirit Burn. Cộng dồn dame của chính bạn lên mục tiêu, không phải của đồng đội. Thắng nhiều hơn món cùng giá 2,9%.
- **Healbane** (Chống hồi máu): Gặp đội hồi máu nhiều thì lên, dễ kích. Đồng đội có rồi thì có thể bỏ, cuối trận bán lấy ô.
- **Spirit Shielding** (Kháng phép): Có khiên khi bị dồn dame phép. Không bị phép ép thì chọn đồ xanh bậc 2 khác.
- **Spirit Resilience** (Kháng phép): Kháng phép khi máu thấp, hữu ích lúc không có banh. Bấm TAB thấy đội địch toàn phép thì mua.
- **Indomitable** (Kháng phép): Tự chặn khống chế, kể cả chiêu cuối của Lash. Gặp quá nhiều khống chế thì Unstoppable hợp hơn.
- **Juggernaut** (Kháng đạn): Gặp Haze, Drifter, Wraith, Vyper hay tướng sống bằng súng thì mua. Vừa chạy nhanh vừa làm yếu đạn của họ.
- **Battle Vest** (Kháng đạn): Kháng đạn, tốc bắn và dame khi máu còn nhiều. Lane gặp súng thì mua, giữa trận bán đổi kháng mạnh hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng, câm lặng và đốt của Infernus. Hợp khi bị khóa không lăn banh được, sau lên Spellbreaker hoặc Unstoppable.
- **Reactive Barrier** (Giải khống chế): Bị choáng, móc, trói là có khiên. Gặp lane Mo & Krill với Bebop thì gần như phải có, sau ghép Indomitable.
- **Divine Barrier** (Giải khống chế): Mạnh hơn Dispel Magic và dùng được cho đồng đội, gỡ cả hiệu ứng chiêu cuối như của Drifter, Pocket. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.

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

- **Mystic Burst** (Đi đường (0–10′)): Thêm dame cho Bắn Tóe Chất Nhầy khi cấu ở lane, cần chiêu có ít nhất một điểm nâng cấp. Sau ghép lên Tankbuster.
- **Melee Lifesteal** (Đi đường (0–10′)): Thủy Thạch Thần Chưởng trúng tướng là hồi máu. Hồi máu đầu trận ngon, sau lên Lifestrike. Thắng nhiều hơn món cùng giá 1,7%.
- **Close Quarters** (Đi đường (0–10′)): Thêm dame khi đứng gần, lane đánh gần nhiều nên dùng tốt. Cú đấm cũng ăn theo, sau ghép lên Point Blank. Thắng nhiều hơn món cùng giá 1,6%.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Thủy Thạch Thần Chưởng để hất đối thủ hoặc tự đấm mình di chuyển. Sau ghép lên Rapid Recharge.
- **Spirit Strike** (Đi đường (0–10′)): Thủy Thạch Thần Chưởng kích được món này. Đấm trước rồi mới ném Bắn Tóe Chất Nhầy để ăn trọn phần giảm kháng phép. Sau này lên Spirit Snatch.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Bắn Tóe Chất Nhầy cho cục nhớt nảy trúng nhiều hơn. Hay hụt Khối Lập Phương Hộ Vệ vì thiếu tầm thì đặt vào đó. Sau này lên Greater Expansion.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Khi Thủy Thạch Thần Chưởng đủ nâng cấp gây Đánh Cận Chiến Mạnh thì kích món này. Đồ chủ lực lối đấm, sau lên Crushing Fists. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Viscous khá mỏng trước khi có banh. Gặp lane cấu nhiều thì thêm máu, máu nhiều cũng ăn với kháng của Linh Thạch Ma Cầu. Sau này lên Colossus.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Cú đấm thêm hồi máu và làm chậm. Đồ trâu hàng đầu cho lối đấm tay. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Khối Lập Phương Hộ Vệ để nhốt cứu đồng đội hoặc tự cứu dày hơn. Muốn đấm nhiều thì đặt vào Thủy Thạch Thần Chưởng.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Đứng gần là súng và Thủy Thạch Thần Chưởng đau hơn, kèm làm chậm. Lối đấm tay cần áp sát nên rất hợp. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Thủy Thạch Thần Chưởng kích được: cướp kháng phép và AP của đối thủ. Đồng đội phép cũng ăn theo, đừng bán.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Thêm cú dame xuyên kháng phép, Bắn Tóe Chất Nhầy hoặc Linh Thạch Ma Cầu kích rất dễ. Mốc AP mạnh giữa trận.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm cả bộ chiêu, cú đấm to hẳn, khối cũng đủ tầm cứu người. Gặp Bebop, Krill, Lash thì lên sớm, đừng bán.
- **Colossus** (Sức mạnh cuối trận (20′+)): Hóa khổng lồ cực trâu, làm chậm kẻ địch xung quanh. Hợp lúc lao vào cận chiến, cùng Linh Thạch Ma Cầu thì khó chết. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Cuối trận ăn dame phép nhiều nên giảm hồi chiêu liên tục, spam khối và đấm thoải mái. Đồ trâu tốt nếu chưa cần kháng đạn. Thắng nhiều hơn món cùng giá 4,5%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích dần câm lặng, cú đấm cũng tính. Gặp đội nhiều tướng phép thì rất khó chịu cho họ. Thắng nhiều hơn món cùng giá 5,3%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Lăn vào giữa đội địch mà muốn có dame thì tự bật lên người. Đồng đội tank cần thì ném cho họ. Thắng nhiều hơn món cùng giá 4,4%.
- **Diviner's Kevlar** (Món mạnh thay thế): Hay lăn Linh Thạch Ma Cầu vào giữa trận thì mua cho khiên và AP. Đồ ngách, chủ yếu cho lối trâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần dùng chiêu là cộng tốc bắn và tốc nạp. Viscous dùng chiêu liên tục, đấm vài cú là đầy cộng dồn. Thắng nhiều hơn món cùng giá 5,4%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là giảm kháng và hồi máu. Gặp Victor hoặc đội lì đòn thì bắn đầu trước rồi mới ném Bắn Tóe Chất Nhầy. Thắng nhiều hơn món cùng giá 3,7%.
- **Frenzy** (Món mạnh thay thế): Lao vào giữa trận, nhất là ngay khi hết Linh Thạch Ma Cầu. Đối thủ nhiều hiệu ứng xấu thì đáng. Thắng nhiều hơn món cùng giá 5,4%.
- **Healbane** (Chống hồi máu): Gặp đội hồi máu nhiều thì lên, dễ kích. Đồng đội có rồi thì có thể bỏ, cuối trận bán lấy ô.
- **Spirit Burn** (Chống hồi máu): Dame dồn của Viscous kích nổ dễ, kèm giảm hồi máu. Cuối trận thay vai trò của Healbane. Thắng nhiều hơn món cùng giá 1,7%.
- **Inhibitor** (Chống hồi máu): Bắn vào là giảm dame và hồi máu đối thủ. Gặp Victor rất hiệu nghiệm.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Apollo, Bebop, Grey Talon, Lash, Mirage hay Paradox xây railgun thì mua.
- **Indomitable** (Kháng phép): Tự chặn khống chế, kể cả chiêu cuối của Lash. Gặp quá nhiều khống chế thì Unstoppable hợp hơn.
- **Spirit Resilience** (Kháng phép): Kháng phép khi máu thấp, hữu ích lúc không có banh. Bấm TAB thấy đội địch toàn phép thì mua.
- **Juggernaut** (Kháng đạn): Gặp Haze, Drifter, Wraith, Vyper hay tướng sống bằng súng thì mua. Vừa chạy nhanh vừa làm yếu đạn của họ.
- **Battle Vest** (Kháng đạn): Kháng đạn, tốc bắn và dame khi máu còn nhiều. Lane gặp súng thì mua, giữa trận bán đổi kháng mạnh hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Bị choáng, móc, trói là có khiên. Gặp lane Mo & Krill với Bebop thì gần như phải có, sau ghép Indomitable.
- **Divine Barrier** (Giải khống chế): Mạnh hơn Dispel Magic và dùng được cho đồng đội, gỡ cả hiệu ứng chiêu cuối như của Drifter, Pocket. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng, câm lặng và đốt của Infernus. Hợp khi bị khóa không lăn banh được, sau lên Spellbreaker hoặc Unstoppable.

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

- **Mystic Burst** (Đi đường (0–10′)): Thêm dame cho Bắn Tóe Chất Nhầy khi cấu ở lane, cần chiêu có ít nhất một điểm nâng cấp. Sau ghép lên Tankbuster.
- **Close Quarters** (Đi đường (0–10′)): Thêm dame khi đứng gần, lane đánh gần nhiều nên dùng tốt. Cú đấm cũng ăn theo, sau ghép lên Point Blank. Thắng nhiều hơn món cùng giá 1,6%.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay để lao vào hoặc rút ra. Không định ghép lên đồ khiên thì bỏ qua.
- **Spirit Strike** (Đi đường (0–10′)): Thủy Thạch Thần Chưởng kích được món này. Đấm trước rồi mới ném Bắn Tóe Chất Nhầy để ăn trọn phần giảm kháng phép. Sau này lên Spirit Snatch.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Bắn Tóe Chất Nhầy cho cục nhớt nảy trúng nhiều hơn. Hay hụt Khối Lập Phương Hộ Vệ vì thiếu tầm thì đặt vào đó. Sau này lên Greater Expansion.
- **Extra Charge** (Cốt lõi giữa trận (10–22′)): Thêm một lượt Thủy Thạch Thần Chưởng để hất đối thủ hoặc tự đấm mình di chuyển. Sau ghép lên Rapid Recharge.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Kháng phép, AP và giảm hồi chiêu khi còn nhiều máu. Giữ tới khi cần ô cho đồ kháng mạnh hơn, gặp đội phép thì càng hợp.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu của Khối Lập Phương Hộ Vệ, cú đấm và Lifestrike. Viscous không hẳn là healer nên không bắt buộc. Món riêng của lối Tank, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp đội hồi máu nhiều thì lên, dễ kích. Đồng đội có rồi thì có thể bỏ, cuối trận bán lấy ô.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Khối Lập Phương Hộ Vệ để nhốt cứu đồng đội hoặc tự cứu dày hơn. Muốn đấm nhiều thì đặt vào Thủy Thạch Thần Chưởng.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Thủy Thạch Thần Chưởng kích được: cướp kháng phép và AP của đối thủ. Đồng đội phép cũng ăn theo, đừng bán.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Thêm cú dame xuyên kháng phép, Bắn Tóe Chất Nhầy hoặc Linh Thạch Ma Cầu kích rất dễ. Mốc AP mạnh giữa trận.
- **Rapid Recharge** (Sức mạnh cuối trận (20′+)): Thêm nhiều lượt Thủy Thạch Thần Chưởng, nghĩa là thêm dame, thêm hất và thêm cơ động. Thắng nhiều hơn món cùng giá 1,7%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm cả bộ chiêu, cú đấm to hẳn, khối cũng đủ tầm cứu người. Gặp Bebop, Krill, Lash thì lên sớm, đừng bán.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Dame dồn của Viscous kích nổ dễ, kèm giảm hồi máu. Cuối trận thay vai trò của Healbane. Thắng nhiều hơn món cùng giá 1,7%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Hay lăn Linh Thạch Ma Cầu vào giữa trận thì mua cho khiên và AP. Đồ ngách, chủ yếu cho lối trâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Cuối trận ăn dame phép nhiều nên giảm hồi chiêu liên tục, spam khối và đấm thoải mái. Đồ trâu tốt nếu chưa cần kháng đạn. Thắng nhiều hơn món cùng giá 4,5%.
- **Phantom Strike** (Món mạnh thay thế): Gặp tướng bay như Vindicta thì ưu tiên mua, đấm không tới thì kéo xuống mà đấm. Thắng nhiều hơn món cùng giá 2,3%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Bắn Tóe Chất Nhầy: thêm burst, làm chậm mạnh và hút máu. Đi lối AP thì rất ổn. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Resilience** (Kháng phép): Kháng phép khi máu thấp, hữu ích lúc không có banh. Bấm TAB thấy đội địch toàn phép thì mua.
- **Indomitable** (Kháng phép): Tự chặn khống chế, kể cả chiêu cuối của Lash. Gặp quá nhiều khống chế thì Unstoppable hợp hơn.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Apollo, Bebop, Grey Talon, Lash, Mirage hay Paradox xây railgun thì mua.
- **Juggernaut** (Kháng đạn): Gặp Haze, Drifter, Wraith, Vyper hay tướng sống bằng súng thì mua. Vừa chạy nhanh vừa làm yếu đạn của họ.
- **Battle Vest** (Kháng đạn): Kháng đạn, tốc bắn và dame khi máu còn nhiều. Lane gặp súng thì mua, giữa trận bán đổi kháng mạnh hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Bị choáng, móc, trói là có khiên. Gặp lane Mo & Krill với Bebop thì gần như phải có, sau ghép Indomitable.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng, câm lặng và đốt của Infernus. Hợp khi bị khóa không lăn banh được, sau lên Spellbreaker hoặc Unstoppable.
- **Divine Barrier** (Giải khống chế): Mạnh hơn Dispel Magic và dùng được cho đồng đội, gỡ cả hiệu ứng chiêu cuối như của Drifter, Pocket. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.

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

- **Close Quarters** (Đi đường (0–10′)): Thêm dame khi đứng gần, hợp lane hay lao vào đánh nhau. Đừng áp sát quá, lane không đánh gần được thì bỏ, đi thẳng AP.
- **Extra Spirit** (Đi đường (0–10′)): Dao Găm Vặn Xoắn và Nọc Độc Kết Liễu đều đau hơn, burst độc ở lane ngon. Cần ô thì bán.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị dồn. Sau nâng lên loại khiên hợp với đối thủ lane và đội địch. Sau này lên Spirit Shielding.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, mảnh để lên Burst Fire.
- **Extra Health** (Đi đường (0–10′)): Thêm máu rẻ, hợp khi đang thắng lane. Sau ghép lên Fortitude.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Vừa hồi máu ở lane vừa tăng dame súng khi máu cao. Đáng mua, có thể thay Enduring Speed.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dao Găm Vặn Xoắn: ném dao là nạp đầy đạn, dame dao cũng to hơn. Ném trúng rồi chơi quanh Nọc Độc Kết Liễu, sau lên Mercurial Magnum.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Đạn bay nhanh, hợp khi đánh lane từ xa. Sau này lên Armor Piercer.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để né, mảnh cho Stamina Mastery. Có người mua cái này rồi lên thẳng Unstoppable.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Gặp Mina, Viscous, Apollo hay đội phép cấu nhiều thì mua. Có khiên khi bị dồn dame phép.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Bắn chùm trúng nhiều tướng để cộng dồn dame, farm quái di chuyển cũng dễ. Hay mua sau Tesla Bullets khi giao tranh tổng nhiều.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Bắn trúng tướng là tăng tốc bắn và tốc chạy, Vyper trơn hơn hẳn. Thiên về đi map, không giúp farm, giàu thì lên Mercurial Magnum trước.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt và thể lực, Vyper rất thích món này. Đi lane đơn gặp Shiv, Mirage, Infernus thì Dispel Magic hợp hơn.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Đạn có tỉ lệ nổ thêm dame. Cùng Glass Cannon thì gần như bắn một phát chết, nhưng đối thủ sẽ mua Metal Skin chống lại. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, gặp Lady Geist, Pocket hay tướng phép thì cực khó chịu cho họ. Cùng Ricochet thì câm lặng cả nhóm. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Đạn có lúc xuyên kháng đạn và xuyên người, farm nhanh hơn. Gặp đối thủ chất kháng đạn, Plated Armor thì mua, nhưng không chống được Metal Skin. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Hút máu, tốc bắn và mạnh hơn khi dưới nửa máu, kháng hiệu ứng tốt. Chỉ mua khi đã khá trâu, gặp Pocket, Holliday, Mo & Krill. Thắng nhiều hơn món cùng giá 8,5%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng chiêu hay đồ là cộng tốc bắn và tốc nạp. Đủ cộng dồn thì dps rất cao, hợp khi hay bị hất lên phải nạp đạn nhiều. Thắng nhiều hơn món cùng giá 7,8%.
- **Blood Tribute** (Món mạnh thay thế): Bật lên là đốt máu đổi tốc bắn, kháng hiệu ứng và tốc chạy. Phải có đồ hồi máu đi kèm, chú ý thanh máu. Thắng nhiều hơn món cùng giá 6,4%.
- **Glass Cannon** (Món mạnh thay thế): Món dame mạnh nhất của Vyper nhưng chết là mất cộng dồn. Chỉ mua khi đang rất giàu và chắc chắn đè được trận. Thắng nhiều hơn món cùng giá 4,0%.
- **Spiritual Overflow** (Món mạnh thay thế): Tốc bắn, AP và hút máu phép, ăn chung với Mercurial Magnum và Nọc Độc Kết Liễu. Có thể để sau nếu đang cần Unstoppable. Thắng nhiều hơn món cùng giá 3,9%.
- **Inhibitor** (Món mạnh thay thế): Giảm dame và hồi máu kẻ địch qua đạn. Gặp Victor, Warden, Celeste, Wraith hay ai tự hồi máu thì mua, đồng đội có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 3,2%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và hồi máu đối thủ. Chỉ mua khi đội chưa ai có, không cộng dồn. Thắng nhiều hơn món cùng giá 2,8%.
- **Toxic Bullets** (Chống hồi máu): Đạn gây chảy máu theo máu tối đa, kèm giảm hồi máu. Gặp đội nhiều tank như Abrams thì mua. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Spirit Resilience** (Kháng phép): Kháng phép khi máu thấp, đội địch thiên phép thì mua. Thường Spirit Shielding vẫn hợp hơn. Thắng nhiều hơn món cùng giá 2,2%.
- **Indomitable** (Kháng phép): Chặn hẳn một lần khống chế. Hợp khi chỉ có một tướng địch hay bắt bạn, mạnh hơn Unstoppable trong kèo một chọi một.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Paradox, Grey Talon, Mina, Mirage thì mua.
- **Unstoppable** (Giải khống chế): Gần như phải có. Bị hất tung là Vyper không trượt được nữa, nên đối thủ càng nhiều khống chế càng phải lên sớm. Thắng nhiều hơn món cùng giá 1,7%.
- **Debuff Reducer** (Giải khống chế): Bỏ qua mấy hiệu ứng lặt vặt của đối thủ. Có thể để sau, mua trước khi lên Unstoppable. Thắng nhiều hơn món cùng giá 4,5%.
- **Dispel Magic** (Giải khống chế): Gặp Shiv, Mirage, Infernus, Celeste hay đội nhiều hiệu ứng xấu thì mua. Hay bị gank sớm thì lên sớm. Thắng nhiều hơn món cùng giá 1,9%.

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

- **Close Quarters** (Đi đường (0–10′)): Thêm dame khi đứng gần, hợp lane hay lao vào đánh nhau. Đừng áp sát quá, lane không đánh gần được thì bỏ, đi thẳng AP.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu cho lane khó. Lane êm thì bỏ. Thường bán quanh phút 28.
- **Extra Spirit** (Đi đường (0–10′)): Dao Găm Vặn Xoắn và Nọc Độc Kết Liễu đều đau hơn, burst độc ở lane ngon. Cần ô thì bán.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị dồn. Sau nâng lên loại khiên hợp với đối thủ lane và đội địch. Sau này lên Reactive Barrier.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, mảnh để lên Burst Fire.
- **Monster Rounds** (Đi rừng & lên tiền): Lane thụ động, ít đánh nhau thì mua thay Close Quarters để dọn lính. Thường bán quanh phút 27.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để né, mảnh cho Stamina Mastery. Có người mua cái này rồi lên thẳng Unstoppable.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Gặp Mina, Viscous, Apollo hay đội phép cấu nhiều thì mua. Có khiên khi bị dồn dame phép.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Bắn chùm trúng nhiều tướng để cộng dồn dame, farm quái di chuyển cũng dễ. Hay mua sau Tesla Bullets khi giao tranh tổng nhiều.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Bắn trúng tướng là tăng tốc bắn và tốc chạy, Vyper trơn hơn hẳn. Thiên về đi map, không giúp farm, giàu thì lên Mercurial Magnum trước.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng đạn, mua khi đang thua lane. Sau ghép lên Vampiric Burst hoặc Leech. Món riêng của lối Tank, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Đội địch nhiều choáng như Abrams, Rem, Haze thì mua để có khiên lúc bị khóa. Sau ghép Indomitable.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt và thể lực, Vyper rất thích món này. Đi lane đơn gặp Shiv, Mirage, Infernus thì Dispel Magic hợp hơn.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Gặp Shiv, Mirage, Infernus, Celeste hay đội nhiều hiệu ứng xấu thì mua. Hay bị gank sớm thì lên sớm. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên là đốt máu đổi tốc bắn, kháng hiệu ứng và tốc chạy. Phải có đồ hồi máu đi kèm, chú ý thanh máu. Thắng nhiều hơn món cùng giá 6,4%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Kháng phép khi máu thấp, đội địch thiên phép thì mua. Thường Spirit Shielding vẫn hợp hơn. Thắng nhiều hơn món cùng giá 2,2%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, gặp Lady Geist, Pocket hay tướng phép thì cực khó chịu cho họ. Cùng Ricochet thì câm lặng cả nhóm. Thắng nhiều hơn món cùng giá 4,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Hút máu, tốc bắn và mạnh hơn khi dưới nửa máu, kháng hiệu ứng tốt. Chỉ mua khi đã khá trâu, gặp Pocket, Holliday, Mo & Krill. Thắng nhiều hơn món cùng giá 8,5%.
- **Glass Cannon** (Món mạnh thay thế): Món dame mạnh nhất của Vyper nhưng chết là mất cộng dồn. Chỉ mua khi đang rất giàu và chắc chắn đè được trận. Thắng nhiều hơn món cùng giá 4,0%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có tỉ lệ nổ thêm dame. Cùng Glass Cannon thì gần như bắn một phát chết, nhưng đối thủ sẽ mua Metal Skin chống lại. Thắng nhiều hơn món cùng giá 4,4%.
- **Spiritual Overflow** (Món mạnh thay thế): Tốc bắn, AP và hút máu phép, ăn chung với Mercurial Magnum và Nọc Độc Kết Liễu. Có thể để sau nếu đang cần Unstoppable. Thắng nhiều hơn món cùng giá 3,9%.
- **Inhibitor** (Món mạnh thay thế): Giảm dame và hồi máu kẻ địch qua đạn. Gặp Victor, Warden, Celeste, Wraith hay ai tự hồi máu thì mua, đồng đội có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 3,2%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và hồi máu đối thủ. Chỉ mua khi đội chưa ai có, không cộng dồn. Thắng nhiều hơn món cùng giá 2,8%.
- **Toxic Bullets** (Chống hồi máu): Đạn gây chảy máu theo máu tối đa, kèm giảm hồi máu. Gặp đội nhiều tank như Abrams thì mua. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn chiêu của Lash, Paige, Infernus, Yamato. Mua rồi thì nhớ mà dùng, thường Unstoppable vẫn hơn.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Paradox, Grey Talon, Mina, Mirage thì mua.
- **Indomitable** (Kháng phép): Chặn hẳn một lần khống chế. Hợp khi chỉ có một tướng địch hay bắt bạn, mạnh hơn Unstoppable trong kèo một chọi một.
- **Battle Vest** (Kháng đạn): Vừa hồi máu ở lane vừa tăng dame súng khi máu cao. Đáng mua, có thể thay Enduring Speed.
- **Unstoppable** (Giải khống chế): Gần như phải có. Bị hất tung là Vyper không trượt được nữa, nên đối thủ càng nhiều khống chế càng phải lên sớm. Thắng nhiều hơn món cùng giá 1,7%.
- **Debuff Reducer** (Giải khống chế): Bỏ qua mấy hiệu ứng lặt vặt của đối thủ. Có thể để sau, mua trước khi lên Unstoppable. Thắng nhiều hơn món cùng giá 4,5%.
- **Divine Barrier** (Giải khống chế): Gỡ chiêu cuối của Pocket hay Wraith khỏi mình hoặc đồng đội, kèm khiên và tốc chạy.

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

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Warden bay chậm, món này giúp bắn trúng từ xa hơn. Mua đầu tiên rồi ghép lên Opening Rounds. Sau này lên Armor Piercer.
- **Opening Rounds** (Đi đường (0–10′)): Thêm dame súng lên mục tiêu trên nửa máu, đúng lúc cấu lane và mở giao tranh. Cuối trận bán đổi Armor Piercer.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn, sau này mỗi lần nạp bằng Mercurial Magnum là thêm đạn phép. Ghép lên Titanic Magazine.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, mảnh để lên Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Xoay lane nhanh khi hết giai đoạn lane. Sau ghép Enduring Speed, hay hạ người thì đi Trophy Collector. Thắng nhiều hơn món cùng giá 1,6%.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, farm rừng và đẩy trụ nhanh hơn. Lúc nào mua cũng không phí. Thường bán quanh phút 24.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn, mốc sức mạnh súng đầu tiên. Ném Bình Thuốc Giả Kim nạp lại là đầy cả băng đạn phép, gần như không bán.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn quan trọng với Warden. Giữ tới cuối trận rồi đổi lấy Ricochet hay đồ bậc 4 khác.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bình Thuốc Giả Kim: ném bình là nạp đầy đạn, kèm dame phép. Lane dễ thì mua sớm, sau lên Mercurial Magnum và đừng bán.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Ý Chí Sắt Đá là cách duy nhất để áp sát. Món này giúp bám người và không sợ làm chậm.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bật lên kèm Ý Chí Sắt Đá để đuổi tới hàng sau. Mua rồi giữ luôn.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Bình Thuốc Giả Kim gây dame phép nên giảm kháng đạn ngay trước khi xả băng đạn. Gặp tank thì rất đáng, tham thì bỏ được. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giảm kháng phép mục tiêu khi trúng dame phép. Chỉ đáng nếu đi lối nhiều AP. Sau này lên Escalating Exposure. Thắng nhiều hơn món cùng giá 7,3%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên đốt máu đổi kháng hiệu ứng, tốc bắn và tốc chạy. Có thể thay Cultist Sacrifice, nhưng có đủ đồ dame rồi thì không cần. Thắng nhiều hơn món cùng giá 6,9%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Chỉ mua khi đã có Toxic Bullets hay nguồn dame phép liên tục, không thì gần như vô dụng. Bán Swift Striker lấy ô. Thắng nhiều hơn món cùng giá 6,4%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Lời Thề Ràng Buộc cộng câm lặng từ đạn là Seven hay Bebop không dùng chiêu thoát được. Gặp Lady Geist, Pocket thì mua. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,2%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Warden hay kết thúc giao tranh dưới nửa máu, món này cho chỉ số và rút ngắn hiệu ứng xấu đúng lúc đó. Gặp chiêu cuối Pocket, Decay thì mua. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,8%.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Đạn có lúc bỏ qua kháng đạn. Đối thủ chất nhiều kháng đạn thì bán Opening Rounds lấy món này. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Toxic Bullets** (Món mạnh thay thế): Đạn chảy máu theo máu tối đa và giảm hồi máu. Gặp đội nhiều tướng béo có hồi máu thì lên, rẻ hơn Inhibitor. Thắng nhiều hơn món cùng giá 4,5%.
- **Diviner's Kevlar** (Món mạnh thay thế): Tung Trận Chiến Cuối Cùng là có khiên và AP, chiêu cuối cũng mạnh và lâu hơn. Thắng nhiều hơn món cùng giá 5,4%.
- **Siphon Bullets** (Món mạnh thay thế): Bị tướng cận chiến đổi máu thì mua. Đạn cướp máu tối đa của họ trong lúc Trận Chiến Cuối Cùng đang chạy. Thắng nhiều hơn món cùng giá 3,5%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là giảm kháng và hồi máu. Lời Thề Ràng Buộc giữ mục tiêu đứng yên nên bắn đầu rất dễ. Thắng nhiều hơn món cùng giá 4,7%.
- **Healbane** (Chống hồi máu): Đội địch hồi máu nhiều thì mua giữa trận. Có Toxic Bullets rồi thì bán, đồng đội có rồi thì bỏ.
- **Inhibitor** (Chống hồi máu): Giảm dame và hồi máu đối thủ. Cùng Bình Thuốc Giả Kim giảm dame vũ khí nữa thì một chọi một gần như không thua.
- **Spirit Resilience** (Kháng phép): Trận Chiến Cuối Cùng chỉ cho kháng mấy giây, đội địch có hai tướng phép thì cần thêm kháng phép. Sau đổi lấy Witchmail hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,0%.
- **Witchmail** (Kháng phép): Lao vào đội phép bằng Trận Chiến Cuối Cùng, mỗi đòn phép trúng là giảm hồi chiêu. Hợp kèo dame theo thời gian như dao Shiv, lửa Infernus. Thắng nhiều hơn món cùng giá 4,2%.
- **Spellbreaker** (Kháng phép): Chặn một cú phép lớn như súng Paradox, bom Lady Geist. Thay Spirit Resilience cuối trận.
- **Juggernaut** (Kháng đạn): Lên từ Enduring Speed, chống làm chậm và đạn. Gặp Vyper hay đội nhiều súng thì nâng sớm.
- **Battle Vest** (Kháng đạn): Lane gặp Haze, Wraith thì mua: kháng đạn, khi còn nhiều máu xả băng đạn nhanh hơn. Bước đệm cho mốc đồ trâu, có thể thay bằng Fortitude.
- **Unstoppable** (Giải khống chế): Gặp Infernus gần như bắt buộc, cũng tốt khi gặp Dynamo, Mo & Krill. Bật trước khi niệm Trận Chiến Cuối Cùng nếu chiêu chưa nâng cấp cuối.
- **Dispel Magic** (Giải khống chế): Gỡ đốt, chảy máu, làm chậm, tước súng để tiếp tục đuổi. Không dùng được khi bị choáng nên bấm sớm.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hoặc dame theo thời gian như Shiv thì mua. Sau lên Unstoppable.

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

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Warden bay chậm, món này giúp bắn trúng từ xa hơn. Mua đầu tiên rồi ghép lên Opening Rounds.
- **Opening Rounds** (Đi đường (0–10′)): Thêm dame súng lên mục tiêu trên nửa máu, đúng lúc cấu lane và mở giao tranh. Cuối trận bán đổi Armor Piercer.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn, sau này mỗi lần nạp bằng Mercurial Magnum là thêm đạn phép. Ghép lên Titanic Magazine.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, mảnh để lên Swift Striker.
- **Extra Health** (Đi đường (0–10′)): Thêm máu cho lane bị cấu, cũng góp vào mốc đồ trâu. Trận kéo dài thì ghép Fortitude.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, farm rừng và đẩy trụ nhanh hơn. Lúc nào mua cũng không phí. Thường bán quanh phút 24.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Lane gặp Haze, Wraith thì mua: kháng đạn, khi còn nhiều máu xả băng đạn nhanh hơn. Bước đệm cho mốc đồ trâu, có thể thay bằng Fortitude.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn, mốc sức mạnh súng đầu tiên. Ném Bình Thuốc Giả Kim nạp lại là đầy cả băng đạn phép, gần như không bán.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn quan trọng với Warden. Giữ tới cuối trận rồi đổi lấy Ricochet hay đồ bậc 4 khác.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bình Thuốc Giả Kim: ném bình là nạp đầy đạn, kèm dame phép. Lane dễ thì mua sớm, sau lên Mercurial Magnum và đừng bán.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Đồ trâu bậc 3 được chọn nhiều nhất, hồi máu khi ra khỏi giao tranh. Có thể thay Battle Vest.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bật lên kèm Ý Chí Sắt Đá để đuổi tới hàng sau. Mua rồi giữ luôn.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ, đạn của Mercurial Magnum, bình thuốc và khiên Ý Chí Sắt Đá đều to hơn. Sau này lên Boundless Spirit. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Trận Chiến Cuối Cùng chỉ cho kháng mấy giây, đội địch có hai tướng phép thì cần thêm kháng phép. Sau đổi lấy Witchmail hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,0%.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): AP là chỉ số ngon nhất của Warden: đạn Mercurial Magnum, bình, khiên và chiêu cuối đều ăn theo. Thường là món lớn đầu tiên. Thắng nhiều hơn món cùng giá 1,8%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Trận Chiến Cuối Cùng là có khiên và AP, chiêu cuối cũng mạnh và lâu hơn. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Lao vào đội phép bằng Trận Chiến Cuối Cùng, mỗi đòn phép trúng là giảm hồi chiêu. Hợp kèo dame theo thời gian như dao Shiv, lửa Infernus. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,2%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Warden hay kết thúc giao tranh dưới nửa máu, món này cho chỉ số và rút ngắn hiệu ứng xấu đúng lúc đó. Gặp chiêu cuối Pocket, Decay thì mua. Thắng nhiều hơn món cùng giá 6,8%.
- **Toxic Bullets** (Món mạnh thay thế): Đạn chảy máu theo máu tối đa và giảm hồi máu. Gặp đội nhiều tướng béo có hồi máu thì lên, rẻ hơn Inhibitor. Thắng nhiều hơn món cùng giá 4,5%.
- **Siphon Bullets** (Món mạnh thay thế): Bị tướng cận chiến đổi máu thì mua. Đạn cướp máu tối đa của họ trong lúc Trận Chiến Cuối Cùng đang chạy. Thắng nhiều hơn món cùng giá 3,5%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là giảm kháng và hồi máu. Lời Thề Ràng Buộc giữ mục tiêu đứng yên nên bắn đầu rất dễ. Thắng nhiều hơn món cùng giá 4,7%.
- **Silencer** (Món mạnh thay thế): Lời Thề Ràng Buộc cộng câm lặng từ đạn là Seven hay Bebop không dùng chiêu thoát được. Gặp Lady Geist, Pocket thì mua. Thắng nhiều hơn món cùng giá 5,2%.
- **Healbane** (Chống hồi máu): Đội địch hồi máu nhiều thì mua giữa trận. Có Toxic Bullets rồi thì bán, đồng đội có rồi thì bỏ.
- **Inhibitor** (Chống hồi máu): Giảm dame và hồi máu đối thủ. Cùng Bình Thuốc Giả Kim giảm dame vũ khí nữa thì một chọi một gần như không thua.
- **Spellbreaker** (Kháng phép): Chặn một cú phép lớn như súng Paradox, bom Lady Geist. Thay Spirit Resilience cuối trận.
- **Indomitable** (Kháng phép): Bị choáng, câm lặng, ru ngủ liên tục thì mua. Chặn hẳn một lần khống chế.
- **Juggernaut** (Kháng đạn): Lên từ Enduring Speed, chống làm chậm và đạn. Gặp Vyper hay đội nhiều súng thì nâng sớm.
- **Dispel Magic** (Giải khống chế): Gỡ đốt, chảy máu, làm chậm, tước súng để tiếp tục đuổi. Không dùng được khi bị choáng nên bấm sớm.
- **Unstoppable** (Giải khống chế): Gặp Infernus gần như bắt buộc, cũng tốt khi gặp Dynamo, Mo & Krill. Bật trước khi niệm Trận Chiến Cuối Cùng nếu chiêu chưa nâng cấp cuối.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hoặc dame theo thời gian như Shiv thì mua. Sau lên Unstoppable.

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

- **Extra Regen** (Đi đường (0–10′)): Hồi máu chậm cho lane khó, hợp khi bạn không bị dồn liên tục. Có thể thay Extra Health. Thường bán quanh phút 31.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật: ném bài là đầy băng đạn. Ở lane giữ bài lại để xả cả chồng vào tướng, dọn lính thì dùng Đụng Là Sấy.
- **Rapid Rounds** (Đi đường (0–10′)): Wraith sống nhờ tốc bắn: bắn nhanh hơn là ra bài nhanh hơn. Lane thắng rồi thì lên Tesla Bullets trước. Sau này lên Swift Striker.
- **Extra Health** (Đi đường (0–10′)): Wraith ít máu, món này giúp trụ lane. Giữ tới cuối hoặc ghép lên Fortitude.
- **Extra Spirit** (Đi đường (0–10′)): Bài và Đụng Là Sấy đau hơn. Thắng lane rồi thì ưu tiên Tesla Bullets trước, sau ghép Surge of Power.
- **Monster Rounds** (Đi rừng & lên tiền): Món đầu tiên ngon nhất: dọn lính, đánh quái nhanh. Cuối trận chật ô thì bán sau Extra Health. Thường bán quanh phút 29.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh hơn là ra bài nhiều hơn, Tesla Bullets kích dày hơn. Thay được cho Burst Fire.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Vừa farm vừa đánh nhau, một trong những nguồn dame lớn nhất của Wraith. Gặp Lash, Celeste, Vyper, Infernus thì nâng lên Capacitor. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Chạy map và farm nhanh hơn. Bắt đầu đánh nhau nhiều thì nâng lên Enduring Speed. Thắng nhiều hơn món cùng giá 1,7%.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phi Bài Ma Thuật: bài đau hơn, ném xong là tăng tốc chạy. Bắn, ném bài, trượt rồi lặp lại, từ đây Wraith hết yếu.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm, chạy nhanh cộng dồn với Surge of Power. Chủ yếu mua cho mốc đồ trâu.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Hồi máu khi ra khỏi giao tranh, farm rừng không phải lo máu thấp. Không ăn mạng nhiều thì bỏ được.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Gỡ dame theo thời gian của Shiv, Infernus, Mirage và các hiệu ứng khóa. Có nó là Tốc Biến Săn Mồi lúc nào cũng dùng được để thoát.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Trúng đầu giảm kháng đạn mục tiêu. Thường không cần, mua đồ kháng đạn còn có ích hơn. Sau này lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn giảm kháng phép, bài ném sau đó đau hơn, cả đội hút máu phép lên mục tiêu. Sau nâng Spirit Rend hoặc đi Spiritual Overflow. Thắng nhiều hơn món cùng giá 2,4%.
- **Spirit Rend** (Sức mạnh cuối trận (20′+)): Xóa mạnh kháng phép của mục tiêu cho cả đội. Mua khi dư tiền hoặc đối thủ chất Spirit Resilience. Thắng nhiều hơn món cùng giá 3,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đồ trâu tốt nhất của Wraith khi đang thắng. Đợi nó kích xong rồi Tốc Biến Săn Mồi chạy. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Tốc bắn Wraith cao nên câm lặng rất nhanh, đối thủ không dùng chiêu chạy được. Gặp Lady Geist, Pocket thì lên. Thắng nhiều hơn món cùng giá 5,3%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Một phát vào đầu là giảm kháng và hồi máu, không cần cộng dồn. Gặp Abrams, Billy, Mo & Krill, Victor thì mua, đồng đội có rồi thì thôi. Thắng nhiều hơn món cùng giá 3,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Bắn, ném bài, bắn nhanh hơn. Cùng Ricochet thì spam bài liên tục, cuối trận bán Burst Fire lấy món này. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 7,8%.
- **Toxic Bullets** (Món mạnh thay thế): Đối thủ hồi máu nhiều, nhất là Rat King, thì gần như luôn mua. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Escalating Exposure** (Món mạnh thay thế): Đồ dame xa xỉ cuối trận, cộng dồn khuếch đại phép trong giao tranh dài. Hợp khi đối thủ chất kháng phép. Thắng nhiều hơn món cùng giá 3,8%.
- **Inhibitor** (Món mạnh thay thế): Giảm dame và hồi máu đối thủ. Gặp Lady Geist, Shiv, Victor, Abrams thì có thể mua sớm. Thắng nhiều hơn món cùng giá 2,7%.
- **Frenzy** (Món mạnh thay thế): Mạnh hơn khi dưới nửa máu và rút ngắn hiệu ứng xấu. Có thể thay Surge of Power cuối trận. Thắng nhiều hơn món cùng giá 6,5%.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Grey Talon, Sinclair, Yamato dame phép nhiều thì mua.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Bị dame phép đè quá thì mua.
- **Spirit Shielding** (Kháng phép): Đồ xanh hàng đầu khi gặp đội phép. Lane gặp tướng burst phép mạnh như Mina thì lên sớm.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì có thể nâng từ Enduring Speed. Tốn một ô quý nên ít khi cần. Thắng nhiều hơn món cùng giá 1,5%.
- **Battle Vest** (Kháng đạn): Thêm tốc bắn và dame khi còn nhiều máu, kèm kháng đạn. Lane gặp tướng súng thì rất mạnh.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Gặp đội nhiều súng thì mua.
- **Unstoppable** (Giải khống chế): Đội địch nhiều khống chế, nhất là Dynamo, thì mua. Có thể thay Cultist Sacrifice. Thắng nhiều hơn món cùng giá 2,3%.
- **Debuff Reducer** (Giải khống chế): Choáng và làm chậm cắt nhịp ra bài của bạn. Món này rút ngắn chúng, sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,8%.
- **Reactive Barrier** (Giải khống chế): Wraith chủ yếu chết vì bị khóa, món này như thêm cả đống máu lúc bị choáng. Sau lên Indomitable.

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

- **Extra Regen** (Đi đường (0–10′)): Hồi máu chậm cho lane khó, hợp khi bạn không bị dồn liên tục. Có thể thay Extra Health. Thường bán quanh phút 31.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật: ném bài là đầy băng đạn. Ở lane giữ bài lại để xả cả chồng vào tướng, dọn lính thì dùng Đụng Là Sấy.
- **Rapid Rounds** (Đi đường (0–10′)): Wraith sống nhờ tốc bắn: bắn nhanh hơn là ra bài nhanh hơn. Lane thắng rồi thì lên Tesla Bullets trước. Sau này lên Swift Striker.
- **Extra Health** (Đi đường (0–10′)): Wraith ít máu, món này giúp trụ lane. Giữ tới cuối hoặc ghép lên Fortitude.
- **Extra Spirit** (Đi đường (0–10′)): Bài và Đụng Là Sấy đau hơn. Thắng lane rồi thì ưu tiên Tesla Bullets trước, sau ghép Surge of Power.
- **Monster Rounds** (Đi rừng & lên tiền): Món đầu tiên ngon nhất: dọn lính, đánh quái nhanh. Cuối trận chật ô thì bán sau Extra Health. Thường bán quanh phút 29.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh hơn là ra bài nhiều hơn, Tesla Bullets kích dày hơn. Thay được cho Burst Fire.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Thêm tốc bắn và dame khi còn nhiều máu, kèm kháng đạn. Lane gặp tướng súng thì rất mạnh.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phi Bài Ma Thuật: bài đau hơn, ném xong là tăng tốc chạy. Bắn, ném bài, trượt rồi lặp lại, từ đây Wraith hết yếu.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp lane phép thì có thể mua cho kháng phép và AP. Ít khi nằm trong build chính.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Hồi máu khi ra khỏi giao tranh, farm rừng không phải lo máu thấp. Không ăn mạng nhiều thì bỏ được.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Gỡ dame theo thời gian của Shiv, Infernus, Mirage và các hiệu ứng khóa. Có nó là Tốc Biến Săn Mồi lúc nào cũng dùng được để thoát.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Trúng đầu giảm kháng đạn mục tiêu. Thường không cần, mua đồ kháng đạn còn có ích hơn. Sau này lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,3%.
- **Toxic Bullets** (Sức mạnh cuối trận (20′+)): Đối thủ hồi máu nhiều, nhất là Rat King, thì gần như luôn mua. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đồ trâu tốt nhất của Wraith khi đang thắng. Đợi nó kích xong rồi Tốc Biến Săn Mồi chạy. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Tốc bắn Wraith cao nên câm lặng rất nhanh, đối thủ không dùng chiêu chạy được. Gặp Lady Geist, Pocket thì lên. Thắng nhiều hơn món cùng giá 5,3%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Một phát vào đầu là giảm kháng và hồi máu, không cần cộng dồn. Gặp Abrams, Billy, Mo & Krill, Victor thì mua, đồng đội có rồi thì thôi. Thắng nhiều hơn món cùng giá 3,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Bắn, ném bài, bắn nhanh hơn. Cùng Ricochet thì spam bài liên tục, cuối trận bán Burst Fire lấy món này. Thắng nhiều hơn món cùng giá 7,8%.
- **Spirit Rend** (Món mạnh thay thế): Xóa mạnh kháng phép của mục tiêu cho cả đội. Mua khi dư tiền hoặc đối thủ chất Spirit Resilience. Thắng nhiều hơn món cùng giá 3,5%.
- **Escalating Exposure** (Món mạnh thay thế): Đồ dame xa xỉ cuối trận, cộng dồn khuếch đại phép trong giao tranh dài. Hợp khi đối thủ chất kháng phép. Thắng nhiều hơn món cùng giá 3,8%.
- **Inhibitor** (Món mạnh thay thế): Giảm dame và hồi máu đối thủ. Gặp Lady Geist, Shiv, Victor, Abrams thì có thể mua sớm. Thắng nhiều hơn món cùng giá 2,7%.
- **Frenzy** (Món mạnh thay thế): Mạnh hơn khi dưới nửa máu và rút ngắn hiệu ứng xấu. Có thể thay Surge of Power cuối trận. Thắng nhiều hơn món cùng giá 6,5%.
- **Spirit Burn** (Chống hồi máu): Thêm chống hồi máu bằng phép. Wraith có lựa chọn chống hồi máu bằng súng mạnh hơn.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Grey Talon, Sinclair, Yamato dame phép nhiều thì mua.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Bị dame phép đè quá thì mua.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn một chiêu, nhất là chiêu cuối Lash. Thường Unstoppable hay Indomitable dễ dùng hơn.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì có thể nâng từ Enduring Speed. Tốn một ô quý nên ít khi cần. Thắng nhiều hơn món cùng giá 1,5%.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Gặp đội nhiều súng thì mua.
- **Unstoppable** (Giải khống chế): Đội địch nhiều khống chế, nhất là Dynamo, thì mua. Có thể thay Cultist Sacrifice. Thắng nhiều hơn món cùng giá 2,3%.
- **Divine Barrier** (Giải khống chế): Đồ rất xa xỉ. Chỉ mua khi gặp Pocket, Drifter mà đội không có tướng hỗ trợ giải. Thắng nhiều hơn món cùng giá 2,6%.
- **Debuff Reducer** (Giải khống chế): Choáng và làm chậm cắt nhịp ra bài của bạn. Món này rút ngắn chúng, sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,8%.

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

- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật: ném bài là đầy băng đạn. Ở lane giữ bài lại để xả cả chồng vào tướng, dọn lính thì dùng Đụng Là Sấy.
- **Rapid Rounds** (Đi đường (0–10′)): Wraith sống nhờ tốc bắn: bắn nhanh hơn là ra bài nhanh hơn. Lane thắng rồi thì lên Tesla Bullets trước. Sau này lên Swift Striker.
- **Extra Health** (Đi đường (0–10′)): Wraith ít máu, món này giúp trụ lane. Giữ tới cuối hoặc ghép lên Fortitude.
- **Extra Spirit** (Đi đường (0–10′)): Bài và Đụng Là Sấy đau hơn. Thắng lane rồi thì ưu tiên Tesla Bullets trước, sau ghép Surge of Power.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị lao vào lúc Tốc Biến Săn Mồi đang hồi. Sau lên Reactive Barrier để ghép Indomitable. Sau này lên Spirit Shielding. Thắng nhiều hơn món cùng giá 2,2%.
- **Monster Rounds** (Đi rừng & lên tiền): Món đầu tiên ngon nhất: dọn lính, đánh quái nhanh. Cuối trận chật ô thì bán sau Extra Health. Thường bán quanh phút 29.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh hơn là ra bài nhiều hơn, Tesla Bullets kích dày hơn. Thay được cho Burst Fire.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Đồ xanh hàng đầu khi gặp đội phép. Lane gặp tướng burst phép mạnh như Mina thì lên sớm. Món riêng của lối Tank, lối khác ít mua.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phi Bài Ma Thuật: bài đau hơn, ném xong là tăng tốc chạy. Bắn, ném bài, trượt rồi lặp lại, từ đây Wraith hết yếu.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp lane phép thì có thể mua cho kháng phép và AP. Ít khi nằm trong build chính.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Hồi máu khi ra khỏi giao tranh, farm rừng không phải lo máu thấp. Không ăn mạng nhiều thì bỏ được.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Gỡ dame theo thời gian của Shiv, Infernus, Mirage và các hiệu ứng khóa. Có nó là Tốc Biến Săn Mồi lúc nào cũng dùng được để thoát.
- **Toxic Bullets** (Sức mạnh cuối trận (20′+)): Đối thủ hồi máu nhiều, nhất là Rat King, thì gần như luôn mua. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đồ trâu tốt nhất của Wraith khi đang thắng. Đợi nó kích xong rồi Tốc Biến Săn Mồi chạy. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Tốc bắn Wraith cao nên câm lặng rất nhanh, đối thủ không dùng chiêu chạy được. Gặp Lady Geist, Pocket thì lên. Thắng nhiều hơn món cùng giá 5,3%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Bắn, ném bài, bắn nhanh hơn. Cùng Ricochet thì spam bài liên tục, cuối trận bán Burst Fire lấy món này. Thắng nhiều hơn món cùng giá 7,8%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Giảm dame và hồi máu đối thủ. Gặp Lady Geist, Shiv, Victor, Abrams thì có thể mua sớm. Thắng nhiều hơn món cùng giá 2,7%.
- **Spirit Rend** (Món mạnh thay thế): Xóa mạnh kháng phép của mục tiêu cho cả đội. Mua khi dư tiền hoặc đối thủ chất Spirit Resilience. Thắng nhiều hơn món cùng giá 3,5%.
- **Escalating Exposure** (Món mạnh thay thế): Đồ dame xa xỉ cuối trận, cộng dồn khuếch đại phép trong giao tranh dài. Hợp khi đối thủ chất kháng phép. Thắng nhiều hơn món cùng giá 3,8%.
- **Crippling Headshot** (Món mạnh thay thế): Một phát vào đầu là giảm kháng và hồi máu, không cần cộng dồn. Gặp Abrams, Billy, Mo & Krill, Victor thì mua, đồng đội có rồi thì thôi. Thắng nhiều hơn món cùng giá 3,9%.
- **Divine Barrier** (Món mạnh thay thế): Đồ rất xa xỉ. Chỉ mua khi gặp Pocket, Drifter mà đội không có tướng hỗ trợ giải. Thắng nhiều hơn món cùng giá 2,6%.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế. Gặp Holliday, Bebop, Doorman, Mo & Krill thì mua. Đối thủ nhiều khống chế liên tục thì Unstoppable hơn. Thắng nhiều hơn món cùng giá 1,6%.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Grey Talon, Sinclair, Yamato dame phép nhiều thì mua.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Bị dame phép đè quá thì mua.
- **Battle Vest** (Kháng đạn): Thêm tốc bắn và dame khi còn nhiều máu, kèm kháng đạn. Lane gặp tướng súng thì rất mạnh.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì có thể nâng từ Enduring Speed. Tốn một ô quý nên ít khi cần. Thắng nhiều hơn món cùng giá 1,5%.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Gặp đội nhiều súng thì mua.
- **Unstoppable** (Giải khống chế): Đội địch nhiều khống chế, nhất là Dynamo, thì mua. Có thể thay Cultist Sacrifice. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Wraith chủ yếu chết vì bị khóa, món này như thêm cả đống máu lúc bị choáng. Sau lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Choáng và làm chậm cắt nhịp ra bài của bạn. Món này rút ngắn chúng, sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,8%.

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

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu khi bắn, giờ bắn lính cũng hồi. Sau khi Đu Dây Tiếp Cận tới nơi thì bấm ngay chuột phải vào tướng. Thường bán quanh phút 28.
- **Melee Lifesteal** (Đi đường (0–10′)): Đu Dây Tiếp Cận gây dame cận chiến nên kích được món này, đổi máu ở lane có lời. Sau ghép Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đu Dây Tiếp Cận tính là cận chiến, nên kéo tới là ăn luôn dame phép và giảm kháng phép. Burst lane rất tốt, sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là tạo vết thương, kẻ địch lộ diện và chịu thêm dame, bạn chạy nhanh hơn. Ít dùng súng thì có thể bán.
- **Extra Spirit** (Đi đường (0–10′)): AP là dame chính của Yamato, ba chiêu đầu đều ăn theo. Gặp tướng cận chiến như Abrams, Billy thì Spirit Strike trước.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận tới nơi rồi bấm chuột phải là combo chuẩn. Dame phép của nó cũng kích Healbane.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đồ chủ lực: Đu Dây Tiếp Cận trúng là cướp kháng phép và AP của đối thủ. Đánh cận chiến nhẹ thì hiệu ứng yếu hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đồ trâu mạnh nhất đầu và giữa trận. Đu Dây Tiếp Cận kèm Spirit Strike là đối thủ dính giảm hồi máu ngay.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dame chiêu, mặc định rất ổn. Mua giữa trận hoặc bỏ nếu đã đủ hồi máu.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Không thấy hồi đủ thì mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Cận chiến hồi máu và làm chậm, Yamato đánh gần nên rất hợp. Không thích thì đổi sang Dispel Magic hoặc Spirit Resilience. Món riêng của lối Melee, lối khác ít mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tuyệt Kỹ Rút Kiếm: vận chiêu mất máu, chém trúng là nổ thêm dame và hồi lại máu. Món chính cho lối AP. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu mạnh, cuối trận thay Healbane. Dame dồn của Yamato kích rất dễ. Thắng nhiều hơn món cùng giá 3,5%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp dame phép đều đều không đủ giết bạn thì mua, mỗi lần ăn đòn là giảm hồi chiêu. Có thể thay bằng Refresher. Thắng nhiều hơn món cùng giá 3,4%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu, nhất là Hóa Thân Bóng Tối để miễn hiệu ứng thêm một lần. Gặp Dynamo, Pocket rất đáng. Thắng nhiều hơn món cùng giá 5,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối là có khiên và AP, trâu hơn mà dame cũng to hơn khi đang biến hình. Thắng nhiều hơn món cùng giá 4,6%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ mua sau Spirit Burn. Gặp đội nhiều tank thì cộng dồn khuếch đại phép rất to. Thắng nhiều hơn món cùng giá 3,2%.
- **Frenzy** (Món mạnh thay thế): Yamato hay đánh khi máu thấp, món này mạnh lên đúng lúc đó và rút ngắn hiệu ứng xấu. Thắng nhiều hơn món cùng giá 8,8%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Tuyệt Kỹ Rút Kiếm để có thêm một nhát chém. Chém xa trước rồi lao vào dọn dẹp, kèm chiêu cuối và Refresher là chém liền mấy phát. Thắng nhiều hơn món cùng giá 4,5%.
- **Scourge** (Món mạnh thay thế): Tự bật lên khi phải đứng giữa trận: kháng phép, kháng hiệu ứng và đốt kẻ địch xung quanh. Hợp với Witchmail, Colossus. Thắng nhiều hơn món cùng giá 3,2%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và hồi máu. Càng đi lai súng càng đáng.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Paradox, Lady Geist rất cần.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Gặp đội burst phép thì mua, Yamato hay xuống máu nên kích thường xuyên.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn chiêu lớn hay khống chế. Gặp Lash, Pocket, Rem thì rất mạnh.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Chống làm chậm, chống súng, không ai giữ được bạn.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Thường kém ưu tiên hơn Metal Skin, nhưng gặp khống chế cứng thì kháng luôn có sẵn lại tốt. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Đầu trận nhiều tướng phép vẫn bắn súng đau, món này đỡ được. Đi Stalker thì mua kèm.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, dame theo thời gian và hiệu ứng xấu. Gặp Infernus, Mirage hay đội ép bạn phải bật chiêu cuối sớm thì mua.
- **Debuff Reducer** (Giải khống chế): Rút ngắn dame theo thời gian và khống chế. Gặp Shiv, Mirage, Haze thì mua sớm. Thắng nhiều hơn món cùng giá 2,5%.
- **Divine Barrier** (Giải khống chế): Gỡ hiệu ứng xấu cho mình hoặc đồng đội, thêm khiên và tốc chạy. Thay Diviner's Kevlar khi cần.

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

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu khi bắn, giờ bắn lính cũng hồi. Sau khi Đu Dây Tiếp Cận tới nơi thì bấm ngay chuột phải vào tướng. Thường bán quanh phút 28.
- **Melee Lifesteal** (Đi đường (0–10′)): Đu Dây Tiếp Cận gây dame cận chiến nên kích được món này, đổi máu ở lane có lời. Sau ghép Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đu Dây Tiếp Cận tính là cận chiến, nên kéo tới là ăn luôn dame phép và giảm kháng phép. Burst lane rất tốt, sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là tạo vết thương, kẻ địch lộ diện và chịu thêm dame, bạn chạy nhanh hơn. Ít dùng súng thì có thể bán.
- **Extra Spirit** (Đi đường (0–10′)): AP là dame chính của Yamato, ba chiêu đầu đều ăn theo. Gặp tướng cận chiến như Abrams, Billy thì Spirit Strike trước.
- **Grit** (Cốt lõi giữa trận (10–22′)): Khiên bấm tay khi Đu Dây Tiếp Cận lao vào đầu trận. Lựa chọn đầu trận duy nhất dùng được lâu dài ngoài Debuff Reducer. Sau này lên Reactive Barrier.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận tới nơi rồi bấm chuột phải là combo chuẩn. Dame phép của nó cũng kích Healbane.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đồ trâu mạnh nhất đầu và giữa trận. Đu Dây Tiếp Cận kèm Spirit Strike là đối thủ dính giảm hồi máu ngay.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dame chiêu, mặc định rất ổn. Mua giữa trận hoặc bỏ nếu đã đủ hồi máu.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội phép thì mua sớm cho kháng phép, AP và giảm hồi chiêu khi còn nhiều máu. Món riêng của lối Tank, lối khác ít mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Không thấy hồi đủ thì mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Gặp Bebop, Haze, Abrams nhiều khống chế cứng thì mua. Tính lên Indomitable thì đi đường này.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tuyệt Kỹ Rút Kiếm: vận chiêu mất máu, chém trúng là nổ thêm dame và hồi lại máu. Món chính cho lối AP. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu mạnh, cuối trận thay Healbane. Dame dồn của Yamato kích rất dễ. Thắng nhiều hơn món cùng giá 3,5%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp dame phép đều đều không đủ giết bạn thì mua, mỗi lần ăn đòn là giảm hồi chiêu. Có thể thay bằng Refresher. Thắng nhiều hơn món cùng giá 3,4%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu, nhất là Hóa Thân Bóng Tối để miễn hiệu ứng thêm một lần. Gặp Dynamo, Pocket rất đáng. Thắng nhiều hơn món cùng giá 5,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối là có khiên và AP, trâu hơn mà dame cũng to hơn khi đang biến hình. Thắng nhiều hơn món cùng giá 4,6%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ mua sau Spirit Burn. Gặp đội nhiều tank thì cộng dồn khuếch đại phép rất to. Thắng nhiều hơn món cùng giá 3,2%.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Paradox, Lady Geist rất cần.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Gặp đội burst phép thì mua, Yamato hay xuống máu nên kích thường xuyên.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn chiêu lớn hay khống chế. Gặp Lash, Pocket, Rem thì rất mạnh.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Thường kém ưu tiên hơn Metal Skin, nhưng gặp khống chế cứng thì kháng luôn có sẵn lại tốt. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Chống làm chậm, chống súng, không ai giữ được bạn.
- **Battle Vest** (Kháng đạn): Đầu trận nhiều tướng phép vẫn bắn súng đau, món này đỡ được. Đi Stalker thì mua kèm.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, dame theo thời gian và hiệu ứng xấu. Gặp Infernus, Mirage hay đội ép bạn phải bật chiêu cuối sớm thì mua.
- **Debuff Reducer** (Giải khống chế): Rút ngắn dame theo thời gian và khống chế. Gặp Shiv, Mirage, Haze thì mua sớm. Thắng nhiều hơn món cùng giá 2,5%.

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

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu khi bắn, giờ bắn lính cũng hồi. Sau khi Đu Dây Tiếp Cận tới nơi thì bấm ngay chuột phải vào tướng. Thường bán quanh phút 28.
- **Melee Lifesteal** (Đi đường (0–10′)): Đu Dây Tiếp Cận gây dame cận chiến nên kích được món này, đổi máu ở lane có lời. Sau ghép Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đu Dây Tiếp Cận tính là cận chiến, nên kéo tới là ăn luôn dame phép và giảm kháng phép. Burst lane rất tốt, sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là tạo vết thương, kẻ địch lộ diện và chịu thêm dame, bạn chạy nhanh hơn. Ít dùng súng thì có thể bán.
- **Extra Spirit** (Đi đường (0–10′)): AP là dame chính của Yamato, ba chiêu đầu đều ăn theo. Gặp tướng cận chiến như Abrams, Billy thì Spirit Strike trước. Sau này lên Improved Spirit.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mốc AP giữa trận, cả ba chiêu đầu đều mạnh lên.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận tới nơi rồi bấm chuột phải là combo chuẩn. Dame phép của nó cũng kích Healbane.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đồ chủ lực: Đu Dây Tiếp Cận trúng là cướp kháng phép và AP của đối thủ. Đánh cận chiến nhẹ thì hiệu ứng yếu hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đồ trâu mạnh nhất đầu và giữa trận. Đu Dây Tiếp Cận kèm Spirit Strike là đối thủ dính giảm hồi máu ngay.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Không thấy hồi đủ thì mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn giảm kháng phép, cả đội hút máu phép lên mục tiêu. Hợp khi đi lai súng. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,1%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đối thủ chất kháng phép thì mua để giảm liên tục. Sau ghép Escalating Exposure. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu mạnh, cuối trận thay Healbane. Dame dồn của Yamato kích rất dễ. Thắng nhiều hơn món cùng giá 3,5%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Chỉ mua sau Spirit Burn. Gặp đội nhiều tank thì cộng dồn khuếch đại phép rất to. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,2%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp dame phép đều đều không đủ giết bạn thì mua, mỗi lần ăn đòn là giảm hồi chiêu. Có thể thay bằng Refresher. Thắng nhiều hơn món cùng giá 3,4%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu, nhất là Hóa Thân Bóng Tối để miễn hiệu ứng thêm một lần. Gặp Dynamo, Pocket rất đáng. Thắng nhiều hơn món cùng giá 5,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối là có khiên và AP, trâu hơn mà dame cũng to hơn khi đang biến hình. Thắng nhiều hơn món cùng giá 4,6%.
- **Hunter's Aura** (Món mạnh thay thế): Yamato toàn đánh gần và đơn lẻ, gặp một người thì món này giảm kháng đạn và tốc bắn gấp đôi. Đồng đội có rồi thì bỏ. Thắng nhiều hơn món cùng giá 2,7%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tuyệt Kỹ Rút Kiếm: vận chiêu mất máu, chém trúng là nổ thêm dame và hồi lại máu. Món chính cho lối AP. Thắng nhiều hơn món cùng giá 2,3%.
- **Scourge** (Món mạnh thay thế): Tự bật lên khi phải đứng giữa trận: kháng phép, kháng hiệu ứng và đốt kẻ địch xung quanh. Hợp với Witchmail, Colossus. Thắng nhiều hơn món cùng giá 3,2%.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế, nhất là khống chế tầm xa khó né. Mạnh với vài đội hình, gặp đội nhiều khống chế liên tục thì thôi.
- **Spirit Resilience** (Kháng phép): Thêm kháng phép khi máu thấp. Gặp đội burst phép thì mua, Yamato hay xuống máu nên kích thường xuyên.
- **Spellbreaker** (Kháng phép): Chặn một cú burst phép lớn. Gặp Paradox, Lady Geist rất cần.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Chống làm chậm, chống súng, không ai giữ được bạn.
- **Battle Vest** (Kháng đạn): Đầu trận nhiều tướng phép vẫn bắn súng đau, món này đỡ được. Đi Stalker thì mua kèm.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Thường kém ưu tiên hơn Metal Skin, nhưng gặp khống chế cứng thì kháng luôn có sẵn lại tốt. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Gặp Bebop, Haze, Abrams nhiều khống chế cứng thì mua. Tính lên Indomitable thì đi đường này.
- **Debuff Reducer** (Giải khống chế): Rút ngắn dame theo thời gian và khống chế. Gặp Shiv, Mirage, Haze thì mua sớm. Thắng nhiều hơn món cùng giá 2,5%.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, dame theo thời gian và hiệu ứng xấu. Gặp Infernus, Mirage hay đội ép bạn phải bật chiêu cuối sớm thì mua.

</details>
