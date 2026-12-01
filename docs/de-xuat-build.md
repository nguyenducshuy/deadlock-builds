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
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′) · Enchanter's Emblem (~12′) · Slowing Hex (~13′) · Spirit Snatch (~18′) · Compress Cooldown (~20′, phù phép 2) · Tankbuster (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~8′) → Improved Spirit (~11′), Mystic Burst (~3′) → Tankbuster (~21′), Spirit Strike (~7′) → Spirit Snatch (~18′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Mystic Reverb (~32′, phù phép 2, Δ +3.6) · Spirit Burn (~33′, Δ +3.4) · Witchmail (~34′, Δ +2.9) · Magic Carpet (~35′, Δ +4.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~20′) → Superior Cooldown (~26′). |
| Món mạnh thay thế | Torment Pulse (~22′, Δ +2.2) · Hunter's Aura (~24′, Δ +3.3) · Phantom Strike (~35′, Δ +2.8) · Spellslinger (~38′, Δ +5.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~33′, Δ +1.8) · Healbane (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~28′) · Spellbreaker (~37′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~14′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Phát Bom Dính đầu tiên ở lane nổ to hơn hẳn, cấu máu rất rát. Giữ lại vì sau này ghép lên Tankbuster.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để rời lane đi gank và bám người cho dễ dán bom. Giữ để ghép lên Trophy Collector.
- **Spirit Strike** (Đi đường (0–10′)): Cú Đấm Bộc Phá xong chèn một đòn cận chiến là trừ kháng phép, bom nổ theo đau hơn. Sau ghép lên Spirit Snatch.
- **Trophy Collector** (Đi đường (0–10′)): Có hạ gục hay hỗ trợ là cộng tốc chạy, tầm chiêu và linh hồn, chết không mất. Lối AP phải đi đánh nhau liên tục mới đầy cộng dồn. Món riêng của lối AP, lối khác ít mua.
- **Extra Spirit** (Đi đường (0–10′)): Thêm sức mạnh phép rẻ cho Bom Dính và ult. Mảnh để ghép lên Improved Spirit.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP thẳng cho bom và Tia Năng Lượng Tối Thượng, mỗi phát nổ đau thêm. Ghép từ Extra Spirit đã có sẵn.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữ máu cao là có kháng phép và giảm hồi chiêu, ném bom dày hơn. Cuối trận chật ô thì bán.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và cấm kỹ năng di chuyển của mục tiêu, nó khó né Móc Câu Gắp Địch. Móc trúng là combo nổ đủ bộ.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Móc người về, đấm cận chiến để cướp AP và kháng phép của nó. Bom nổ ngay sau đó đau hơn hẳn.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bom Dính cho hồi chiêu ngắn lại, mỗi trận ném nhiều bom và cộng dồn sát thương nhanh. Sau nâng lên Superior Cooldown.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Ghép từ Mystic Burst, phát chiêu lớn đầu tiên xuyên kháng phép và có hồi máu. Đối thủ lên kháng phép nhiều thì càng phải có.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cả bộ móc, đấm, bom đều hồi nhanh hơn, giao tranh nào cũng nổ được hai vòng chiêu. Nâng từ Compress Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Bom Dính để bom nổ thêm sát thương và hút máu. Tướng giấy dính một trái là gần như bay màu. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Bom với ult đủ sát thương là kích nổ thêm và thiêu đốt, mục tiêu bị cắt hồi. Lên món này thì bán Healbane. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp đội nhiều phép như McGinnis, Victor thì lên. Ăn chiêu càng nhiều thì bom hồi càng lẹ, vừa sống dai vừa nổ liên tục. Thắng nhiều hơn món cùng giá 2,9%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay đi né làm chậm, dùng để xoay đường hoặc thoát thân. Lúc gọi thảm không dùng chiêu được nên đừng bật giữa combo. Thắng nhiều hơn món cùng giá 4,9%.
- **Torment Pulse** (Món mạnh thay thế): Định kỳ tự gây sát thương lên hai kẻ gần nhất, Bebop vốn đứng sát nên lúc nào cũng trúng. Thêm sát thương đều giữa các lần ném bom. Thắng nhiều hơn món cùng giá 2,2%.
- **Hunter's Aura** (Món mạnh thay thế): Đứa bị móc về thường đứng một mình nên aura ăn gấp đôi, đồng đội bắn theo dễ hơn. Đội có người cầm rồi thì thôi. Thắng nhiều hơn món cùng giá 3,3%.
- **Phantom Strike** (Món mạnh thay thế): Nhảy tới tước súng và ghim mục tiêu xuống đất. Lấy khi gặp tướng bay hoặc đứa có Counterspell hay né móc. Thắng nhiều hơn món cùng giá 2,8%.
- **Spellslinger** (Món mạnh thay thế): Lối AP dùng chiêu liên tục nên cộng dồn tốc bắn rất nhanh. Xả thêm đạn vào lúc chờ bom hồi. Thắng nhiều hơn món cùng giá 5,3%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là trừ cả kháng đạn lẫn kháng phép và cắt hồi. Đắt, chỉ mua khi đội thật sự cần trừ kháng. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Chống hồi máu): Lane gặp đứa tự hồi nhiều thì lên sớm, bom trúng là nó hồi ít lại. Có Spirit Burn rồi thì bán.
- **Spirit Resilience** (Kháng phép): Gặp đội dồn phép thì lấy, xuống máu là có thêm kháng phép. Bebop AP giấy hơn nên cần món luôn bật như vậy.
- **Spellbreaker** (Kháng phép): Chặn bớt một phát phép lớn. Mua khi gặp Paradox, Lady Geist hay đội nổ chiêu vào bạn trước khi kịp ném bom.
- **Indomitable** (Kháng phép): Đối thủ chờ bạn hết Unstoppable mới khống chế, hoặc chỉ dựa vào một chiêu khống chế chính thì lên. Nâng từ Reactive Barrier.
- **Juggernaut** (Kháng đạn): Gặp carry bắn nhanh như Haze, Wraith, Vyper hay làm chậm nhiều thì mua. Đỡ bị đuổi chết lúc đang chờ chiêu hồi.
- **Battle Vest** (Kháng đạn): Lane gặp Haze hay Wraith thì lên để có kháng đạn khi còn máu. Cần ô thì bán món này đầu tiên.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hay sát thương theo thời gian thì mua để đỡ bị giữ chân. Sau lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Có khiên ngay khi bị choáng, trói, câm. Đổi máu với Wraith, Abrams, Infernus đỡ thiệt, giữ được combo bom.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả sát thương theo thời gian lẫn hất ngã. Gặp Infernus, Mirage hoặc bị khóa chiêu quá nhiều thì mua.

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
| Cốt lõi giữa trận (10–22′) | Battle Vest (~12′) · Enchanter's Emblem (~13′) · Enduring Speed (~17′) · Spirit Snatch (~18′) · Fortitude (~19′) · Weakening Headshot (~22′, Δ +4.2) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Health (~13′) → Fortitude (~19′), Sprint Boots (~10′) → Enduring Speed (~17′), Spirit Strike (~6′) → Spirit Snatch (~18′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Siphon Bullets (~29′) · Witchmail (~32′, Δ +2.9) · Juggernaut (~34′) · Colossus (~38′, Δ +3.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~17′) → Juggernaut (~34′), Extra Health (~13′) → Colossus (~38′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Spellslinger (~34′, Δ +5.3) · Phantom Strike (~34′, Δ +2.8) · Frenzy (~39′, Δ +4.6) · Cheat Death (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Crippling Headshot (~31′, Δ +1.8) · Healbane (~22′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~37′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~29′) · Reactive Barrier (~24′) · Dispel Magic (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Cấu máu rẻ bằng súng ở lane trong lúc chờ móc hồi. Lối Tank không cần nhiều sát thương, chỉ đáng khi bạn hay bắn trúng đầu.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu để lì lane khi bị ép. Đồ tạm, lên đồ trâu rồi thì bán đầu tiên. Thường bán quanh phút 31.
- **Spirit Strike** (Đi đường (0–10′)): Đòn cận chiến trừ kháng phép, giữ chút sát thương để vẫn đáng sợ khi lao vào. Sau ghép lên Spirit Snatch.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay lane và áp sát người. Giữ lại để ghép lên Enduring Speed.
- **Extra Health** (Đi đường (0–10′)): Bebop là đứa bước vào trước nên máu rẻ rất đáng tiền. Sau ghép lên Fortitude và Colossus.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có kháng đạn, lao vào đỡ đạn đầu trận đỡ hơn. Gặp lane súng như Haze, Wraith thì lên sớm.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Thêm kháng phép khi còn máu và giảm hồi chiêu, móc với đấm ra đều hơn. Giữ máu cao rồi mới mở giao tranh.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Đỡ bị làm chậm nên áp sát và bám người dễ hơn khi đang đánh nhau. Sau lên Juggernaut.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Móc về, đấm cận chiến cướp kháng phép của nó cho mình. Vừa trâu thêm vừa giữ được sát thương khi đứng giữa đám đông.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Thêm máu và hồi máu khi một lúc không bị đánh. Lao vào xong rút ra hồi lại rất nhanh, rồi quay lại giữ giao tranh. Món riêng của lối Tank, lối khác ít mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu cho đồng đội bắn theo. Lối Tank chỉ mua khi đội nhiều súng, sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 4,2%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Xuống máu là có thêm kháng phép, càng bị dồn càng khó chết. Hợp với việc đứng mũi chịu sào khi đội địch nhiều phép.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Đạn hút máu tối đa của đối thủ. Gặp Abrams hay Viscous trâu bò ăn bom vẫn sống thì lên để đấu trâu với chúng.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Đứng trước ăn chiêu nhiều thì chiêu của bạn hồi càng nhanh. Gặp McGinnis, Victor thì món này vừa trâu vừa cho móc liên tục. Thắng nhiều hơn món cùng giá 2,9%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Ghép từ Enduring Speed. Gặp làm chậm, đánh tay hay carry bắn nhanh như Haze, Wraith thì món này giữ bạn đứng vững trong giao tranh.
- **Colossus** (Sức mạnh cuối trận (20′+)): Thêm nhiều máu, bật lên là to ra, trâu hơn và làm chậm xung quanh. Coi chừng đội địch có Tankbuster hoặc Siphon Bullets. Thắng nhiều hơn món cùng giá 3,5%.
- **Spellslinger** (Món mạnh thay thế): Dùng chiêu hay trang bị là bắn nhanh hơn. Lối Tank chỉ lấy khi đã đủ trâu và muốn thêm sát thương súng. Thắng nhiều hơn món cùng giá 5,3%.
- **Phantom Strike** (Món mạnh thay thế): Nhảy tới ghim và tước súng mục tiêu, cho lối Tank thêm một cách lao vào. Mua khi gặp tướng bay hay đứa né móc giỏi. Thắng nhiều hơn món cùng giá 2,8%.
- **Frenzy** (Món mạnh thay thế): Món súng cuối trận, chỉ đổi vào khi đồ trâu đã đủ hết. Lối Tank không cần sớm. Thắng nhiều hơn món cùng giá 4,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần, hợp khi cuối trận giao tranh sát sườn. Không phải món chính với Bebop, đổi vào khi dư tiền. Thắng nhiều hơn món cùng giá 3,9%.
- **Spirit Burn** (Chống hồi máu): Gây đủ sát thương là thiêu đốt và cắt hồi mục tiêu. Lối Tank chỉ lấy khi đối thủ hồi máu quá lố, giao tranh kéo dài. Thắng nhiều hơn món cùng giá 3,4%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu trừ cả hai loại kháng và cắt hồi. Món đắt lại không thêm trâu, chỉ mua khi đội rất cần trừ kháng. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Chống hồi máu): Bom trúng là đối thủ hồi ít lại. Rẻ, lên sớm khi lane gặp đứa tự hồi, sau thay bằng món khác.
- **Spellbreaker** (Kháng phép): Chặn bớt một phát phép lớn. Bạn là đứa vào trước nên hay ăn burst đầu tiên, gặp Paradox, Lady Geist thì lên.
- **Indomitable** (Kháng phép): Đối thủ cứ chờ bạn hết Unstoppable mới khống chế, hoặc chỉ có một chiêu khống chế chính thì lên. Nâng từ Reactive Barrier.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn được choáng hay hất ngã đoán trước. Gặp Lash, Wraith, Billy mà bạn gạt chuẩn thì rất đáng.
- **Debuff Reducer** (Giải khống chế): Bị khống chế hay đốt máu nhiều khi lao vào thì mua để thoát nhanh hơn. Sau lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Bị choáng, trói, câm là có khiên ngay, lao vào trước đỡ bị bắt chết. Hợp khi gặp Wraith, Abrams, Infernus.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả đốt máu lẫn hất ngã. Gặp Infernus, Mirage hoặc bị khống chế mãi mỗi lần mở giao tranh thì mua.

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
| Cốt lõi giữa trận (10–22′) | Battle Vest (~10′) · Bullet Resist Shredder (~15′, Δ +1.7) · Veil Walker (~15′) · Enduring Speed (~17′) · Fleetfoot (~20′, Δ +2.3) · Swift Striker (~21′) · Weakening Headshot (~23′, Δ +4.2) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~20′) → Swift Striker (~21′), Sprint Boots (~13′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Hunter's Aura (~24′, Δ +3.3) · Berserker (~29′, Δ +2.8) · Crippling Headshot (~32′, Δ +1.8) · Silencer (~35′, Δ +4.0) · Spellslinger (~40′, Δ +5.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~23′) → Crippling Headshot (~32′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Escalating Resilience (~26′, Δ +2.9) · Mystic Reverb (~32′, phù phép 2, Δ +3.6) · Lucky Shot (~37′, Δ +3.9) · Frenzy (~39′, Δ +4.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Healbane (~18′) · Inhibitor (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~27′) · Witchmail (~34′, Δ +2.9) · Spellbreaker (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Phát bắn trúng đầu đầu tiên đau thêm, cấu máu lane bằng súng. Lối Gun nên tập nhắm đầu từ sớm.
- **Spirit Strike** (Đi đường (0–10′)): Đòn cận chiến trừ kháng phép, thêm chút sát thương khi đối thủ lao vào sát mặt. Lối Gun có thể bán về sau.
- **Stalker** (Đi đường (0–10′)): Bắn ở tầm gần là tạo vết thương, trừ kháng và lộ vị trí mục tiêu. Móc người về rồi xả đạn đuổi kết liễu rất ngon.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để đổi vị trí bắn và xoay lane. Giữ để ghép lên Enduring Speed.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, lính chết nhanh hơn ở lane. Giữ để ghép lên Swift Striker.
- **Monster Rounds** (Đi rừng & lên tiền): Chịu đòn lính tốt hơn, phá trụ nhanh. Đồ tạm khi bị lính quấy ở lane, hết ô thì bán. Thường bán quanh phút 29. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn máu là thêm kháng đạn và sát thương súng. Gặp lane Haze hay Wraith thì lên để đấu súng không thiệt.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Bom Dính với Cú Đấm Bộc Phá trúng là trừ kháng đạn mục tiêu, sau đó súng của bạn bắn vào đau hơn. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh. Rình góc khuất móc người rồi xả đạn.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy khi đang bắn nhau, đỡ bị làm chậm nên vẫn đổi vị trí được. Sau lên Juggernaut.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Thêm tốc chạy để vừa bắn vừa né. Lối Gun đứng ngoài xả đạn nên di chuyển nhanh rất quý. Thắng nhiều hơn món cùng giá 2,3%.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Ghép từ Rapid Rounds, tốc bắn cao hơn nữa. Món nền của lối Gun để xả đạn liên tục.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu, các phát sau đau hơn. Sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 4,2%.
- **Hunter's Aura** (Sức mạnh cuối trận (20′+)): Đứa bị móc về đứng một mình nên aura gấp đôi, nó vừa mất kháng đạn vừa bắn chậm lại. Đồng đội có rồi thì thôi. Thắng nhiều hơn món cùng giá 3,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Bebop vốn đánh ở tầm đấm nên ăn đòn nhiều, chịu càng nhiều thì súng càng mạnh. Đứng lì mà xả. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Ghép từ Weakening Headshot. Bắn trúng đầu trừ kháng đạn, kháng phép và cắt hồi, món chính để lối Gun giết tướng trâu. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,8%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích dần câm lặng. Móc trúng một tướng phép rồi xả đạn là nó không đánh trả được. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,0%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng móc, đấm, bom là bắn và nạp đạn nhanh hơn. Ném chiêu xen giữa các loạt đạn để giữ cộng dồn. Thắng nhiều hơn món cùng giá 5,3%.
- **Escalating Resilience** (Món mạnh thay thế): Đạn trúng tướng là thêm kháng đạn. Đấu súng càng lâu càng lì, hợp khi đối thủ cũng đi súng. Thắng nhiều hơn món cùng giá 2,9%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Bom Dính để bom nổ thêm và hút máu. Lối Gun lấy khi muốn thêm một cú nổ mở màn trước khi xả đạn. Thắng nhiều hơn món cùng giá 3,6%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có tỉ lệ được cường hóa, gây thêm sát thương. Đồ cuối cho lối Gun khi tiền dư. Thắng nhiều hơn món cùng giá 3,9%.
- **Frenzy** (Món mạnh thay thế): Món súng lớn cuối trận để xả đạn mạnh hơn nữa. Mua khi đã có đủ đồ súng chính. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Chống hồi máu): Bom và chiêu gây đủ sát thương là thiêu đốt và cắt hồi. Lối Gun chỉ lấy khi giao tranh kéo dài, đối thủ hồi nhiều. Thắng nhiều hơn món cùng giá 3,4%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu nhiều thì lên sớm để cắt hồi. Sau đổi sang Inhibitor cho hợp với súng.
- **Inhibitor** (Chống hồi máu): Đạn tích dần cắt hồi và giảm sát thương mục tiêu. Gặp Victor, Silver hay đứa hút máu nhiều thì lối Gun lấy món này.
- **Spirit Resilience** (Kháng phép): Xuống máu là được thêm kháng phép. Lối Gun đứng bắn lâu dễ bị nổ chiêu nên cần món luôn bật.
- **Witchmail** (Kháng phép): Gặp đội nhiều phép như McGinnis, Victor thì lên. Ăn chiêu là chiêu bạn hồi nhanh hơn, kéo theo Spellslinger cộng dồn đều. Thắng nhiều hơn món cùng giá 2,9%.
- **Spellbreaker** (Kháng phép): Chặn bớt một phát phép lớn. Gặp Paradox, Lady Geist hay đội nổ chiêu vào bạn lúc đang đứng xả đạn thì mua.
- **Juggernaut** (Kháng đạn): Gặp làm chậm, đánh tay hay carry bắn nhanh như Haze, Wraith, Vyper thì mua. Ghép từ Enduring Speed.
- **Debuff Reducer** (Giải khống chế): Bị khống chế nhiều thì mua để sớm được bắn tiếp. Sau lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng, trói, câm. Đấu súng với Wraith, Abrams, Infernus đỡ thiệt.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, cả đốt máu và hất ngã. Gặp Infernus, Mirage hay bị khóa liên tục không bắn được thì mua.

</details>

## Billy

Thắng chung **49.0%** (hạng 21/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **80.3%** số trận dùng build · thắng **49.5%** (+0.0 so với trung bình các lối) · 36 build, 1,111,561 trận

Món đặc trưng: **Stalker**, **Colossus**, **Melee Charge**, **Phantom Strike**

Kỹ năng: `3 3 1 2 3 2 4 2 1 1 1 3 2 4 4` · nâng tối đa 1. Nện Gậy → 3. Quẩy Tung → 2. Húc Bay → 4. Xích Cả Đám

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.0), Crushing Fists (Δ −2.7), Spirit Shielding (Δ −2.1), Extra Regen (Δ −2.1), Metal Skin (Δ −8.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~3′) · Close Quarters (~4′) · Rebuttal (~11′, ⚠ Δ −1.9, bán sau) · Spirit Strike (~12′) · Extra Charge (~18′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Rebuttal để trụ lane. Close Quarters, Spirit Strike, Extra Charge để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Stalker (~9′) · Battle Vest (~12′) · Sprint Boots (~15′, Δ +2.2) · Lifestrike (~16′) · Melee Charge (~16′) · Spirit Snatch (~19′) · Enduring Speed (~19′, Δ +2.0) · Extra Health (~21′, Δ +1.8) · Mystic Expansion (~23′, phù phép 1, Δ +2.3) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Melee Lifesteal (~3′) → Lifestrike (~16′), Spirit Strike (~12′) → Spirit Snatch (~19′), Sprint Boots (~15′) → Enduring Speed (~19′). |
| Sức mạnh cuối trận (20′+) | Berserker (~28′, Δ +3.6) · Greater Expansion (~29′, Δ +4.3) · Colossus (~34′, Δ +2.2) · Phantom Strike (~35′, Δ +2.6) · Frenzy (~37′, Δ +6.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~21′) → Colossus (~34′), Mystic Expansion (~23′) → Greater Expansion (~29′). Hết ô thì bán theo thứ tự: Rebuttal. |
| Món mạnh thay thế | Superior Duration (~32′, Δ +4.3) · Silencer (~39′, Δ +4.9) · Spellslinger (~41′, Δ +7.7) · Cheat Death (~44′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~34′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~24′) · Witchmail (~35′, Δ +1.7) · Indomitable (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) · Plated Armor (~36′) · Bullet Resilience (~30′, ⚠ Δ −1.6) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.8) · Unstoppable (~36′) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Billy đấm suốt nên mỗi cú đấm hồi máu là trụ lane rất lì. Giữ lại để ghép lên Lifestrike.
- **Close Quarters** (Đi đường (0–10′)): Billy lúc nào cũng đứng sát nên sát thương thêm này gần như cho không. Chật ô thì bán nó trước.
- **Rebuttal** (Đi đường (0–10′)): Gạt trúng đòn tướng địch là hồi máu và trả sát thương lại. Gặp lane đấm tay thì rất ngon, đồ tạm nên hết ô thì bán. Thường bán quanh phút 31. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Spirit Strike** (Đi đường (0–10′)): Nện Gậy cũng kích được, trừ kháng phép cả cụm. Chỉ mua khi chuẩn bị lên Spirit Snatch ngay sau.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Nện Gậy để vừa dọn lính vừa vồ người ở lane. Còn đánh rift, mục tiêu lớn rất tiện.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính nhanh, bớt bị lính quấy khi lao vào đấm. Chật ô thì bán.
- **Stalker** (Cốt lõi giữa trận (10–22′)): Mốc mạnh đầu tiên của lối Melee. Đánh gần là gây vết thương, trừ kháng và lộ vị trí, bắt đầu đi săn mạng được. Món riêng của lối Melee, lối khác ít mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn máu là có kháng đạn để áp sát, kèm thêm sát thương súng. Gặp lane súng thì lên sớm.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Chạy nhanh để xoay lane và áp sát người. Giữ để ghép lên Enduring Speed. Thắng nhiều hơn món cùng giá 2,2%.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đấm là làm chậm và hồi máu, rất nhiều pha thắng khi còn chút máu nhờ nó. Ghép từ Melee Lifesteal.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Cú Đánh Cận Chiến Mạnh kế tiếp đau hơn, còn dùng để lướt tới hoặc dụ đối thủ gạt hụt. Món riêng của lối Melee, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Nện Gậy rải hiệu ứng theo vùng, cướp kháng phép và AP của cả cụm. Món cốt của lối Melee, gặp đội phép càng ngon.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Đỡ bị làm chậm khi lao vào đấm, bám người dễ hơn. Sau lên Juggernaut. Thắng nhiều hơn món cùng giá 2,0%.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Billy trâu theo máu nên máu rẻ không bao giờ thừa. Giữ để ghép lên Colossus. Thắng nhiều hơn món cùng giá 1,8%.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nện Gậy để nện trúng nhiều người hơn. Sắp có giao tranh lớn thì gắn vào Xích Cả Đám cũng được. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 2,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Lao vào ăn đòn là cộng dồn sát thương súng, đánh càng lâu càng to. Mua khi đã đủ đồ kháng. Thắng nhiều hơn món cùng giá 3,6%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Xích Cả Đám kéo được rộng hơn, Nện Gậy dễ trúng hơn, kèm chút kháng phép. Rất hợp giao tranh tổng. Thắng nhiều hơn món cùng giá 4,3%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Billy ăn theo máu nên món này rất mạnh. Bật lên lúc lao vào để vừa to vừa trâu, làm chậm cả đám xung quanh. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,2%.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Nhảy thẳng tới tướng bay như Vindicta, Grey Talon, Lash rồi ghim xuống đất. Còn dùng để tước súng carry. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Billy hay đánh lúc thấp máu nên chỉ số của món này rất hợp. Thay cho Scourge khi muốn thêm sát thương súng. Thắng nhiều hơn món cùng giá 6,1%.
- **Superior Duration** (Món mạnh thay thế): Húc Bay đi xa hơn và hiệu ứng kéo dài hơn. Về sau ult với các chiêu khác cũng hưởng. Thắng nhiều hơn món cùng giá 4,3%.
- **Silencer** (Món mạnh thay thế): Lối Melee mua vì kháng phép và giảm sát thương phép mà Nện Gậy rải cả vùng. Gặp Victor hay đội phép rất ngon. Thắng nhiều hơn món cùng giá 4,9%.
- **Spellslinger** (Món mạnh thay thế): Dùng chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Lấy khi đồ kháng đã đủ và muốn đấm xen bắn. Thắng nhiều hơn món cùng giá 7,7%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cho mấy pha lao sâu cuối trận. Không ưu tiên. Thắng nhiều hơn món cùng giá 3,6%.
- **Healbane** (Chống hồi máu): Món cắt hồi sớm nhất của Billy, cộng dồn được với đồng đội. Đội chưa ai có cắt hồi thì bạn mua.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Lối Melee ít bắn nên không ưu tiên, chỉ lấy khi đội chưa ai có.
- **Spirit Resilience** (Kháng phép): Món kháng phép chính, càng xuống máu càng lì. Đối thủ có tướng phép là lên sớm luôn, không phí.
- **Witchmail** (Kháng phép): Gặp Lady Geist, McGinnis thì hợp. Ăn chiêu là được giảm hồi chiêu, Húc Bay và Nện Gậy ra nhiều hơn. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Đối thủ nhiều khống chế như ult Mo, Wraith, Doorman thì nâng từ Reactive Barrier. Tự chặn một chiêu khống chế cho bạn.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay đội bắn liên tục thì lên. Lao vào không bị ghìm chân, kẻ bắn bạn cũng chậm lại.
- **Plated Armor** (Kháng đạn): Gặp đội toàn súng như Vyper, Haze, Wraith, Infernus thì mua. Chặn cả hiệu ứng từ đạn nên áp sát đỡ bị bắn nát.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi xuống máu, dễ dùng hơn Escalating Resilience vì Billy chủ yếu đấm. Gặp đội toàn súng thì mua. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay đội nhiều khống chế thì mua. Sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,8%.
- **Unstoppable** (Giải khống chế): Đối thủ có choáng, câm lặng, ult Doorman để phạt bạn lúc lao vào thì phải có. Bật trước khi lao.
- **Reactive Barrier** (Giải khống chế): Bị khống chế là có khiên, rất mạnh khi gặp Haze, Mo & Krill, Paige, Bebop. Sau lên Indomitable.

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
| Cốt lõi giữa trận (10–22′) | Battle Vest (~14′) · Lifestrike (~15′) · Enchanter's Emblem (~16′, bán sau) · Spirit Snatch (~18′) · Slowing Hex (~21′) · Bullet Resist Shredder (~21′, Δ +1.5) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~14′) → Spirit Snatch (~18′), Melee Lifesteal (~3′) → Lifestrike (~15′). |
| Sức mạnh cuối trận (20′+) | Rapid Recharge (~22′) · Spirit Resilience (~27′) · Greater Expansion (~28′, Δ +4.3) · Berserker (~30′, Δ +3.6) · Scourge (~33′, Δ +2.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~20′) → Greater Expansion (~28′), Extra Charge (~16′) → Rapid Recharge (~22′). Hết ô thì bán theo thứ tự: Enchanter's Emblem. |
| Món mạnh thay thế | Hunter's Aura (~32′, Δ +2.3) · Colossus (~34′, Δ +2.2) · Siphon Bullets (~37′, Δ +2.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~35′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′, Δ +1.7) · Indomitable (~34′) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~35′) · Bullet Resilience (~29′, ⚠ Δ −1.6) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.8) · Unstoppable (~37′) · Reactive Barrier (~22′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Sát thương súng rẻ ở tầm gần để đánh lính và cấu lane. Lối AP chật ô thì bán đầu tiên.
- **Melee Lifesteal** (Đi đường (0–10′)): Đấm hồi máu để trụ lane trong lúc chờ Nện Gậy hồi. Giữ để ghép lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Nện Gậy kích được, trừ kháng phép cả cụm nên chiêu sau đau hơn. Mua khi chuẩn bị lên Spirit Snatch.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Nện Gậy, có chút sức mạnh phép. Giữ để ghép lên Rapid Recharge.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Nện Gậy để vùng nện to hơn, một phát trúng cả đám. Sau ghép lên Greater Expansion. Thắng nhiều hơn món cùng giá 2,3%.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh, đỡ bị lính quấy. Chật ô thì bán.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Đầu trận cần kháng đạn để sống khi đứng gần ném chiêu. Gặp lane súng thì lên sớm.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đấm làm chậm và hồi máu, giữ được máu giữa các lượt nện. Cần Dispel Magic hay Warp Stone thì mua những món đó trước.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có kháng phép và giảm hồi chiêu, Nện Gậy với Húc Bay ra dày hơn. Đồ tạm, cuối trận thì bán. Thường bán quanh phút 35. Món riêng của lối AP, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Một cú Nện Gậy cướp AP và kháng phép của cả cụm, chiêu sau càng đau. Món cốt của lối AP.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và cấm kỹ năng di chuyển, đối thủ không thoát khỏi vùng nện. Đi cùng Spirit Snatch là mốc mạnh lớn. Món riêng của lối AP, lối khác ít mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là trừ kháng đạn đối thủ, đồng đội bắn theo đau hơn. Đồng đội có rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 1,5%.
- **Rapid Recharge** (Sức mạnh cuối trận (20′+)): Thêm một hai lượt Nện Gậy mỗi giao tranh. Lúc này mỗi cú nện đã rất đau nên đây là món sát thương chính.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Kháng phép khi xuống máu. Billy AP phải đứng sát để nện nên gặp đội phép là lên sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Xích Cả Đám kéo rộng hơn, Nện Gậy phủ nhiều người hơn, thêm chút kháng phép. Giao tranh tổng là nổ cả đội. Thắng nhiều hơn món cùng giá 4,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Ăn đòn là cộng dồn sát thương súng. Lối AP chỉ lấy khi đồ kháng đã đủ và còn dư tiền. Thắng nhiều hơn món cùng giá 3,6%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Kháng phép, kháng hiệu ứng và aura đốt máu theo máu tối đa. Kèm Greater Expansion là vùng đốt rất rộng, gặp đội trâu cực mạnh. Thắng nhiều hơn món cùng giá 2,4%.
- **Hunter's Aura** (Món mạnh thay thế): Giảm kháng đạn và tốc bắn kẻ địch gần bạn, gặp đứa đứng một mình thì gấp đôi. Đổi vào khi đội nhiều súng. Thắng nhiều hơn món cùng giá 2,3%.
- **Colossus** (Món mạnh thay thế): Billy ăn theo máu nên to ra lúc lao vào vừa trâu vừa làm chậm cả đám. Lối AP đổi vào khi bị dồn chết quá nhanh. Thắng nhiều hơn món cùng giá 2,2%.
- **Siphon Bullets** (Món mạnh thay thế): Đạn hút máu tối đa của đối thủ trâu. Lối AP đổi vào khi gặp tướng quá nhiều máu, nện mãi không chết. Thắng nhiều hơn món cùng giá 2,4%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm, cộng dồn được với đồng đội. Đội chưa ai có món cắt hồi thì bạn mua.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Lối AP không ưu tiên, chỉ lấy khi đội chưa ai có.
- **Witchmail** (Kháng phép): Gặp Lady Geist, McGinnis thì hợp. Ăn chiêu là chiêu bạn hồi nhanh hơn, nện liên tục hơn. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Nâng từ Reactive Barrier khi gặp ult Mo, Wraith, Doorman. Chặn đúng cú khống chế mở giao tranh để bạn còn nện đủ combo.
- **Spellbreaker** (Kháng phép): Chặn bớt một phát phép lớn, kèm kháng hiệu ứng bất lợi. Gặp burst phép hay Paradox, Lady Geist thì mua.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay đội bắn liên tục thì lên. Vẫn chạy tới được để nện trúng người.
- **Plated Armor** (Kháng đạn): Gặp đội toàn súng như Vyper, Haze, Wraith thì mua. Chặn bớt đạn và hiệu ứng từ đạn khi đứng giữa giao tranh.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi xuống máu, dễ dùng với Billy vì ít bắn. Gặp đội nhiều súng thì mua. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay đội khống chế nhiều thì mua. Sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,8%.
- **Unstoppable** (Giải khống chế): Bật trước khi lao vào để không bị choáng, câm giữa chừng. Bị câm là mất cả combo chiêu nên lối AP rất cần.
- **Reactive Barrier** (Giải khống chế): Bị choáng, trói, câm là có khiên. Gặp Haze, Mo & Krill, Paige, Bebop thì rất ngon, sau lên Indomitable.

</details>

## Calico

Thắng chung **48.3%** (hạng 27/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **69.7%** số trận dùng build · thắng **48.7%** (+0.1 so với trung bình các lối) · 25 build, 411,508 trận

Món đặc trưng: **Lifestrike**, **Crushing Fists**, **Juggernaut**, **Melee Charge**

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0), Silence Wave (Δ −2.6), Healbane (Δ −3.4), Metal Skin (Δ −10.4), Plated Armor (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′) · Spirit Strike (~5′) · Stalker (~6′) · Sprint Boots (~9′) · Close Quarters (~9′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Sprint Boots để trụ lane. Stalker, Close Quarters, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~10′) · Cold Front (~10′) · Enduring Speed (~15′) · Melee Charge (~17′, Δ +1.7) · Hunter's Aura (~18′) · Lifestrike (~22′) · Reactive Barrier (~26′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Melee Lifesteal (~2′) → Lifestrike (~22′), Sprint Boots (~9′) → Enduring Speed (~15′), Sprint Boots (~9′) → Trophy Collector (~10′). |
| Sức mạnh cuối trận (20′+) | Crushing Fists (~29′) · Berserker (~30′, Δ +4.8) · Phantom Strike (~35′, Δ +2.2) · Indomitable (~36′, Δ +3.5) · Juggernaut (~37′, Δ +2.0) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Melee Charge (~17′) → Crushing Fists (~29′), Enduring Speed (~15′) → Juggernaut (~37′), Reactive Barrier (~26′) → Indomitable (~36′). |
| Món mạnh thay thế | Ethereal Shift (~39′, Δ +4.6) · Diviner's Kevlar (~41′, Δ +5.5) · Divine Barrier (~43′, Δ +5.3) · Cheat Death (~44′, Δ +5.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~35′, Δ +3.9) · Crippling Headshot (~37′, Δ +3.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~39′, Δ +4.4) · Spellbreaker (~39′, Δ +2.2) · Counterspell (~25′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′, Δ +2.5) · Dispel Magic (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Món đầu tiên luôn mua: đấm lính ở lane để hồi máu, canh hồi chiêu rồi Nhảy Chém vào tướng đấm một phát là hồi đậm. Giữ để ghép lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Mỗi cú đấm thêm sát thương và trừ kháng phép. Nhảy Chém vào kèm một đòn cận chiến là đổi máu lane rất lời.
- **Stalker** (Đi đường (0–10′)): Đánh gần là có vết thương, tốc chạy và lộ vị trí mục tiêu xuyên tường. Lối Melee đuổi đấm cực dính, cuối trận hết ô mới bán.
- **Sprint Boots** (Đi đường (0–10′)): Phải có để xoay lane và đi gank. Giữ để ghép lên Enduring Speed hoặc Trophy Collector.
- **Close Quarters** (Đi đường (0–10′)): Calico luôn đứng sát người nên sát thương súng cộng thêm này rẻ mà dùng được suốt.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Có hạ gục hay hỗ trợ là cộng tốc chạy, tầm chiêu và linh hồn, chết không mất. Lối Melee đi gank nhiều thì cộng dồn rất nhanh.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Luồng băng diện rộng gây sát thương và làm chậm, dọn lính nhanh. Đối thủ bị chậm thì lao vào đấm dễ dính hơn.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữ tốc chạy khi đánh nhau, đỡ bị làm chậm nên bám người đấm không rời. Sau ghép lên Juggernaut.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Cú Đánh Cận Chiến Mạnh kế tiếp đau hơn hẳn. Dụ đối thủ gạt hụt rồi mới đấm, sau ghép lên Crushing Fists. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đấu tay đôi thì aura nhân đôi, đối thủ mất kháng đạn và bắn chậm lại khi bạn áp sát. Đồng đội có rồi thì thôi.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đánh Cận Chiến Mạnh mỗi lần hồi chiêu là hồi máu liên tục, đứng đấm mãi không chết. Làm chậm cộng thêm với Cold Front. Món riêng của lối Melee, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có khiên khi bị choáng hay câm, lao vào đỡ bị bắt chết. Chỉ mua khi định lên Indomitable.
- **Crushing Fists** (Sức mạnh cuối trận (20′+)): Đấm là hồi đạn và trừ kháng đạn, đủ cộng dồn thì mục tiêu bị choáng. Món chốt của lối Melee khi đã quen gạt và dụ gạt. Món riêng của lối Melee, lối khác ít mua.
- **Berserker** (Sức mạnh cuối trận (20′+)): Lao vào ăn đòn là cộng dồn sát thương súng, đánh càng lâu càng mạnh. Hợp với kiểu đứng giữa đám đông mà đấm. Thắng nhiều hơn món cùng giá 4,8%.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Dịch chuyển tới mục tiêu, kéo nó xuống đất, làm chậm và tước súng. Thêm một cách áp sát cho lối Melee, nhất là với tướng bay. Thắng nhiều hơn món cùng giá 2,2%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Nâng từ Reactive Barrier khi đối thủ ít khống chế, chặn đúng một chiêu quan trọng lúc bạn lao vào. Sống dai hơn cuối trận. Thắng nhiều hơn món cùng giá 3,5%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Ghép từ Enduring Speed, gặp làm chậm hay carry súng thì mua. Nếu chỉ cần chống đạn thì Plated Armor thường tốt hơn. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,0%.
- **Ethereal Shift** (Món mạnh thay thế): Bật lên là miễn sát thương một lúc, né ult hay khống chế đoán trước được. Lao sâu xong vẫn có đường sống. Thắng nhiều hơn món cùng giá 4,6%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần dùng Về Với Bóng Tối là có khiên to và thêm AP. Không quá mạnh nhưng đổi vào được. Thắng nhiều hơn món cùng giá 5,5%.
- **Divine Barrier** (Món mạnh thay thế): Thay Dispel Magic cuối trận, bật được cho đồng đội. Hợp khi đội không có ai hỗ trợ. Thắng nhiều hơn món cùng giá 5,3%.
- **Cheat Death** (Món mạnh thay thế): Chỉ đáng khi bạn gánh cả đội và dư quá nhiều tiền cuối trận. Bình thường có món tốt hơn. Thắng nhiều hơn món cùng giá 5,8%.
- **Spirit Burn** (Chống hồi máu): Thêm sát thương và cắt hồi, nhưng với Calico giờ hơi yếu. Chỉ mua khi đội chưa ai có cắt hồi. Thắng nhiều hơn món cùng giá 3,9%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ cả hai loại kháng và cắt hồi, cả đội đánh đau theo. Mua khi đội cần trừ kháng. Thắng nhiều hơn món cùng giá 3,9%.
- **Witchmail** (Kháng phép): Chỉ mua khi đối thủ rải phép liên tục như trụ McGinnis, Infernus, ult Warden và bạn đã có đồ kháng phép khác. Thắng nhiều hơn món cùng giá 4,4%.
- **Spellbreaker** (Kháng phép): Gặp burst phép như Lash, Grey Talon thì rất mạnh. Chặn được cả Tankbuster hay Mystic Shot khi bạn lao vào. Thắng nhiều hơn món cùng giá 2,2%.
- **Counterspell** (Kháng phép): Gặp ult mạnh khó né như của Lash hay Rem thì gạt chặn được. Thay cho món xóa hiệu ứng khi đối thủ ít hiệu ứng bất lợi.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay burst phép thì lên để không bị giữ chân lâu. Sau ghép lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,5%.
- **Dispel Magic** (Giải khống chế): Xóa Slowing Hex và câm lặng, gặp mấy món đó thì phải có để còn đuổi người. Đang ăn và không bị khống chế thì đổi món khác.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **25.4%** số trận dùng build · thắng **48.2%** (−0.4 so với trung bình các lối) · 10 build, 149,916 trận

Món đặc trưng: **Mystic Vulnerability**

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′) · Spirit Strike (~5′) · Stalker (~6′) · Sprint Boots (~8′) · Extra Spirit (~22′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Sprint Boots để trụ lane. Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Cold Front (~10′) · Slowing Hex (~17′, ⚠ Δ −1.7) · Hunter's Aura (~18′) · Torment Pulse (~21′) · Dispel Magic (~22′) · Mystic Vulnerability (~23′) · Compress Cooldown (~27′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′, Δ +3.3) · Scourge (~33′, Δ +3.1) · Escalating Exposure (~34′, Δ +1.7) · Spirit Burn (~35′, Δ +3.9) · Ethereal Shift (~39′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~27′) → Superior Cooldown (~29′), Mystic Vulnerability (~23′) → Escalating Exposure (~34′). |
| Món mạnh thay thế | Indomitable (~38′, Δ +3.5) · Witchmail (~40′, Δ +4.4) · Crippling Headshot (~40′, Δ +3.9) · Colossus (~41′, Δ +3.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~38′, Δ +2.2) · Counterspell (~27′) · Spirit Resilience (~30′, ⚠ Δ −1.8) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′, Δ +2.5) · Reactive Barrier (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Đấm lính hồi máu để trụ lane trong lúc chờ chiêu. Lối AP hết ô thì bán đầu tiên.
- **Spirit Strike** (Đi đường (0–10′)): Trừ kháng phép mục tiêu khi đấm trúng, Bom U Ám ném ngay sau đó nổ đau hơn.
- **Stalker** (Đi đường (0–10′)): Đánh gần là lộ vị trí mục tiêu và có tốc chạy, dễ đuổi theo để nổ ult. Món mạnh ở lane, cuối trận mới bán.
- **Sprint Boots** (Đi đường (0–10′)): Phải có để xoay lane và đi gank. Giữ để ghép lên Trophy Collector.
- **Extra Spirit** (Đi đường (0–10′)): Bom U Ám và Về Với Bóng Tối đều ăn theo sức mạnh phép nên thêm mảnh này là nổ to hơn.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Có hạ gục hay hỗ trợ là cộng tầm chiêu, tốc chạy và linh hồn. Bom ném xa hơn, lối AP càng giết càng giàu.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thêm một phát nổ diện rộng kèm làm chậm, dọn lính nhanh. Cả đám dính chậm là ăn trọn Bom U Ám.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và cấm kỹ năng di chuyển, mục tiêu khó thoát khỏi Bom U Ám. Gặp tướng cơ động thì mua. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đánh solo thì aura nhân đôi, giảm kháng đạn và tốc bắn đối thủ. Đồng đội có rồi thì thôi.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Định kỳ tự gây sát thương lên hai kẻ gần nhất, thêm sát thương đều giữa các lần nổ chiêu. Mạnh khi gặp tướng đánh gần, yếu với tướng chạy nhanh như Mina.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Xóa Slowing Hex và câm lặng. Bị câm là lối AP mất hết bài nên gặp mấy món đó là phải có.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là trừ kháng phép mục tiêu, bom và ult đau hơn. Giữ để ghép lên Escalating Exposure. Món riêng của lối AP, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Về Với Bóng Tối để ult hồi nhanh hơn, nhiều lần thoát thân và nhiều lần nổ đủ combo. Sau nâng lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,8%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu hồi nhanh hơn, nổ chiêu được nhiều lượt hơn. Đang ăn thì mua sớm để đi tìm mạng, đang yếu thì để sau. Thắng nhiều hơn món cùng giá 3,3%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Aura đốt máu theo máu tối đa, kèm kháng phép và kháng hiệu ứng. Đối thủ ít máu thì cân nhắc món khác. Thắng nhiều hơn món cùng giá 3,1%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Mỗi phát phép trúng là cộng dồn tăng sát thương phép lên mục tiêu đó. Đi cùng Torment Pulse đánh lâu càng đau. Thắng nhiều hơn món cùng giá 1,7%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Đủ sát thương phép là nổ thêm và cắt hồi. Với Calico giờ hơi yếu, chỉ mua khi đội chưa ai có cắt hồi. Thắng nhiều hơn món cùng giá 3,9%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bật để miễn sát thương một lúc, né ult hay khống chế đoán trước được. Có giảm hồi chiêu nhiều thì dùng rất thường. Thắng nhiều hơn món cùng giá 4,6%.
- **Indomitable** (Món mạnh thay thế): Nâng từ Reactive Barrier khi đối thủ ít khống chế, chặn đúng một chiêu quan trọng. Giữ bạn sống để còn nổ chiêu. Thắng nhiều hơn món cùng giá 3,5%.
- **Witchmail** (Món mạnh thay thế): Chỉ đổi vào khi đối thủ rải phép liên tục như trụ McGinnis, Infernus, ult Warden. Ăn chiêu là chiêu bạn hồi nhanh hơn. Thắng nhiều hơn món cùng giá 4,4%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu trừ kháng hai loại và cắt hồi, cả đội cùng hưởng. Đổi vào khi đội cần trừ kháng. Thắng nhiều hơn món cùng giá 3,9%.
- **Colossus** (Món mạnh thay thế): Thêm máu và trâu khi bật. Lối AP chọn giữa món này và Ethereal Shift cho ô chủ động cuối. Thắng nhiều hơn món cùng giá 3,8%.
- **Spellbreaker** (Kháng phép): Gặp burst phép như Lash, Grey Talon thì rất mạnh. Calico AP vốn mỏng, chặn được một phát lớn là đủ sống để phản đòn. Thắng nhiều hơn món cùng giá 2,2%.
- **Counterspell** (Kháng phép): Gạt chặn ult khó né của Lash hay Rem, giữ Calico AP sống để nổ ult đáp trả. Đối thủ ít hiệu ứng bất lợi thì lấy thay món xóa hiệu ứng.
- **Spirit Resilience** (Kháng phép): Gặp đội phép thì mua, xuống máu là thêm kháng phép. Không bắt buộc vì đồ khác đã có chút kháng phép. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Gặp làm chậm hay carry súng thì mua. Nếu chỉ cần chống đạn thì Plated Armor thường tốt hơn. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Giải khống chế): Gặp Paradox, Lady Geist hay burst phép thì lên. Sau ghép lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,5%.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm lặng. Chỉ mua nếu định lên Indomitable.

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
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Grit (~5′) · Extra Spirit (~7′) · Mystic Burst (~9′) · Mystic Expansion (~12′, phù phép 1) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′) · Reactive Barrier (~14′) · Tankbuster (~16′) · Compress Cooldown (~17′, phù phép 1) · Greater Expansion (~21′) · Superior Cooldown (~22′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~17′) → Superior Cooldown (~22′), Mystic Expansion (~12′) → Greater Expansion (~21′), Extra Spirit (~7′) → Improved Spirit (~11′), Mystic Burst (~9′) → Tankbuster (~16′), Grit (~5′) → Reactive Barrier (~14′). |
| Sức mạnh cuối trận (20′+) | Dispel Magic (~26′, Δ +1.5) · Spirit Burn (~31′, Δ +2.2) · Mystic Reverb (~34′, phù phép 2, Δ +4.1) · Diviner's Kevlar (~37′, Δ +5.1) · Ethereal Shift (~41′, Δ +2.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +2.5) · Silencer (~40′, Δ +2.9) · Cheat Death (~44′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~18′) · Toxic Bullets (~21′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~40′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Danny bay chậm, món này cho phát bắn tích lực trúng mục tiêu bị đánh dấu dễ hơn ở lane. Về sau bán.
- **Grit** (Đi đường (0–10′)): Bật khiên trước khi lao xuống bằng Ba Lô Phản Lực để khỏi tự ăn sát thương. Lao hụt kẹt giữa đám địch cũng có cái đỡ. Sau này lên Reactive Barrier.
- **Extra Spirit** (Đi đường (0–10′)): Mưa Tên Lửa, cú lao xuống và cú phụt ngược đều ăn theo sức mạnh phép. Mảnh rẻ, ghép lên Improved Spirit.
- **Mystic Burst** (Đi đường (0–10′)): Tích lực giữa các lần đổi máu, rồi tên lửa hoặc cú phụt nổ đau hơn hẳn. Giữ để ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Tên Lửa để loạt tên lửa phủ rộng, đánh dấu được nhiều người. Sau ghép lên Greater Expansion.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Chiêu của Danny ăn sức mạnh phép rất tốt, mảnh này là sát thương thẳng cho cả bộ. Ghép từ Extra Spirit.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Danny bay nhiều nên hay bị choáng giữa trời. Bị khống chế là có khiên, gặp lane choáng thì lên.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát nổ lớn xuyên kháng phép, ăn theo cú lao xuống hoặc cú phụt ngược. Ghép từ Mystic Burst, đủ mốc đồ phép lớn.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Mưa Tên Lửa để rải tên lửa dày hơn, đánh dấu liên tục cho phát bắn tích lực. Sau nâng lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Lúc này cần nổ diện rộng: tên lửa dài hơn, cú lao xuống to hơn, lửa phun xa hơn. Giao tranh tổng đối thủ rất khó né.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Tên lửa, ba lô và Xả Nhiên Liệu đều hồi nhanh hơn. Mốc mạnh lớn nhất của lối AP, nổ chiêu không ngớt.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Xóa hất ngã và Slowing Hex. Đang bay mà dính làm chậm thì giải ngay để còn lao xuống đúng chỗ. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Danny dồn rất nhiều phép nên ai trúng cũng bị đốt thêm và cắt hồi. Lên sớm được, có thể thay Healbane. Thắng nhiều hơn món cùng giá 2,2%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Ba Lô Phản Lực: cú lao xuống nổ thêm lần nữa, làm chậm và hồi máu cho bạn. Nổ to mà còn sống dai. Thắng nhiều hơn món cùng giá 4,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tóm người bằng Chốt Kèo xong tiếp đất có khiên và thêm sức mạnh phép. Sau ult hay rơi vào thế kẹt nên rất cần. Thắng nhiều hơn món cùng giá 5,1%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Miễn sát thương một lúc để chờ ba lô hồi rồi chạy. Cần canh đúng thời điểm. Thắng nhiều hơn món cùng giá 2,7%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi phát phép trúng là cộng dồn tăng sát thương phép lên mục tiêu. Đi cùng Toxic Bullets và Spirit Burn rất mạnh. Thắng nhiều hơn món cùng giá 2,5%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, Xả Nhiên Liệu cộng dồn nhanh. Gặp tướng dồn chiêu thì cuối trận rất đáng. Thắng nhiều hơn món cùng giá 2,9%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần. Danny AP hay lao sâu nên đôi khi cứu được, nhưng không ưu tiên. Thắng nhiều hơn món cùng giá 3,9%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm, tên lửa và cú lao trúng là đối thủ hồi ít đi. Cộng dồn với đồng đội nên mua không bao giờ phí.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích chảy máu ngay lập tức và cắt hồi. Món cắt hồi thứ hai khi đối thủ hồi quá nhiều.
- **Spirit Resilience** (Kháng phép): Gặp từ hai tướng phép trở lên mà vẫn chết vì chiêu thì mua. Xuống máu là được thêm kháng phép.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa trời là hỏng cú lao. Món này chặn được, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Chặn một phát phép lớn và bớt hiệu ứng bất lợi. Gặp Seven, Infernus thì mua.
- **Debuff Reducer** (Giải khống chế): Làm chậm khi đang bay, flask của Warden hay tia của Bebop hết nhanh hơn. Sau ghép lên Spellbreaker hoặc Unstoppable.
- **Unstoppable** (Giải khống chế): Bật khi đang bay lên nếu đối thủ toàn khống chế đứng chờ bạn tiếp đất. Đáp xuống nổ đủ combo không bị cắt.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **26.6%** số trận dùng build · thắng **54.9%** (+0.6 so với trung bình các lối) · 7 build, 219,254 trận

Món đặc trưng: **Stamina Mastery**

Kỹ năng: `1 1 2 3 1 2 4 2 4 2 1 4 4 3 3` · nâng tối đa 2. Ba Lô Phản Lực → 1. Mưa Tên Lửa → 4. Chốt Kèo → 3. Xả Nhiên Liệu

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Bullet Resilience (Δ −4.2), Metal Skin (Δ −10.4), Plated Armor (Δ −4.5), Divine Barrier (Δ −2.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Extra Regen (~4′, bán sau) · Extra Spirit (~8′) · Mystic Expansion (~12′, phù phép 1) · Extra Health (~12′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health để trụ lane. High-Velocity Rounds, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Grit (~11′) · Improved Spirit (~13′) · Enchanter's Emblem (~13′, Δ +1.8) · Healbane (~14′) · Reactive Barrier (~15′) · Extra Stamina (~17′) · Fortitude (~20′) · Spirit Lifesteal (~22′, Δ +1.7) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~11′) → Reactive Barrier (~15′), Extra Health (~12′) → Fortitude (~20′), Extra Spirit (~8′) → Improved Spirit (~13′). |
| Sức mạnh cuối trận (20′+) | Dispel Magic (~24′, Δ +1.5) · Stamina Mastery (~27′) · Spirit Resilience (~30′) · Spirit Burn (~35′, Δ +2.2) · Diviner's Kevlar (~40′, Δ +5.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Stamina (~17′) → Stamina Mastery (~27′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Ethereal Shift (~37′, Δ +2.7) · Escalating Exposure (~37′, Δ +2.5) · Mystic Reverb (~38′, phù phép 2, Δ +4.1) · Cheat Death (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~24′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spellbreaker (~39′) · Counterspell (~27′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Bắn tích lực vào dấu dễ trúng hơn để vẫn cấu được máu ở lane. Lối Tank lên đồ trâu rồi thì bán.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu trụ lane lúc đầu. Đồ tạm, cần ô thì bán trước tiên. Thường bán quanh phút 31.
- **Extra Spirit** (Đi đường (0–10′)): Giữ chút sát thương phép để cú lao xuống vẫn đau khi bạn mở giao tranh. Ghép lên Improved Spirit.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Tên Lửa để dọn lính và đánh dấu rộng hơn. Lối Tank chủ yếu dùng để đẩy lane cho nhanh.
- **Extra Health** (Đi đường (0–10′)): Máu rẻ để trụ lane và chịu cú lao đầu tiên. Giữ để ghép lên Fortitude.
- **Grit** (Cốt lõi giữa trận (10–22′)): Bật khiên trước khi lao xuống để khỏi tự ăn sát thương, đáp giữa đám địch vẫn đứng được. Sau ghép lên Reactive Barrier.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Ghép từ Extra Spirit, giữ cho cú lao và ult vẫn có sức ép. Lối Tank không cần thêm nữa.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn trên ngưỡng máu là có kháng phép và giảm hồi chiêu, bớt cả sát thương tự gây khi lao xuống. Gặp lane phép thì lên. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Tên lửa và cú lao trúng là đối thủ hồi ít đi. Rẻ, cộng dồn với đồng đội, mua lúc nào cũng có ích.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Lối Tank lao vào trước nên hay bị choáng ngay khi đáp. Có khiên đỡ lúc đó, sau nâng lên Indomitable.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm lướt nhảy để né chiêu khi đứng giữa giao tranh. Ghép lên Stamina Mastery.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Không bị đánh một lúc là hồi máu nhanh. Lao vào, rút ra hồi rồi quay lại giữ giao tranh tiếp.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Cú lao và ult tự làm bạn mất máu, hút máu phép từ tên lửa và vụ nổ bù lại. Đứng giữa đám đông lâu hơn. Thắng nhiều hơn món cùng giá 1,7%.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Xóa hất ngã và Slowing Hex. Đang lao vào mà bị ghìm thì giải ngay để còn giữ chỗ cho đồng đội. Thắng nhiều hơn món cùng giá 1,5%.
- **Stamina Mastery** (Sức mạnh cuối trận (20′+)): Thêm thể lực để lướt né liên tục khi đứng mũi chịu sào. Ghép từ Extra Stamina. Món riêng của lối Tank, lối khác ít mua.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Xuống máu là được thêm kháng phép, càng bị dồn càng lì. Gặp từ hai tướng phép trở lên thì lên.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Danny vẫn dồn đủ phép để thiêu đốt và cắt hồi. Lối Tank lấy khi đội cần cắt hồi trong giao tranh kéo dài. Thắng nhiều hơn món cùng giá 2,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tóm người bằng Chốt Kèo xong đáp xuống có khiên to. Lối Tank lấy để sống sau khi ult vào giữa đội địch. Thắng nhiều hơn món cùng giá 5,1%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc khi bị dồn sau lúc mở giao tranh. Chờ ba lô hồi rồi rút. Thắng nhiều hơn món cùng giá 2,7%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi phát phép trúng thêm cộng dồn sát thương phép. Lối Tank chỉ đổi vào khi đồ trâu đã đủ. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Ba Lô Phản Lực: cú lao nổ thêm, làm chậm và hồi máu cho bạn. Với lối Tank phần hồi máu và làm chậm mới là chính. Thắng nhiều hơn món cùng giá 4,1%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cho đứa luôn lao vào trước. Đổi vào khi dư tiền cuối trận. Thắng nhiều hơn món cùng giá 3,9%.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích chảy máu ngay và cắt hồi. Lấy khi đối thủ hồi quá nhiều mà đội chưa ai cắt hồi.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa không trung là hỏng cú mở giao tranh. Nâng từ Reactive Barrier để chặn.
- **Spellbreaker** (Kháng phép): Chặn một phát phép lớn và bớt hiệu ứng bất lợi. Lao vào trước hay ăn burst của Seven, Infernus thì mua.
- **Counterspell** (Kháng phép): Gạt chặn khống chế hay ult đoán trước được. Hợp khi bạn hay bị bắt ngay lúc tiếp đất. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Đáp xuống giữa đội địch thì làm chậm, flask Warden hay tia Bebop hết sớm hơn. Sau lên Spellbreaker hoặc Unstoppable.
- **Unstoppable** (Giải khống chế): Bật lúc bay lên khi đội địch toàn khống chế đứng chờ. Đáp xuống giữa chúng mà không bị khóa.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **8.4%** số trận dùng build · thắng **52.7%** (−1.6 so với trung bình các lối) · 7 build, 69,288 trận

Món đặc trưng: **Lucky Shot**, **Silencer**, **Spiritual Overflow**, **Mystic Reverb**

Kỹ năng: `2 2 3 1 2 3 4 1 2 3 3 1 1 4 4` · nâng tối đa 2. Ba Lô Phản Lực → 3. Xả Nhiên Liệu → 1. Mưa Tên Lửa → 4. Chốt Kèo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Vampiric Burst (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Grit (~5′) · Extra Spirit (~6′) · Opening Rounds (~7′) · Mystic Burst (~9′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Reactive Barrier (~9′) · Improved Spirit (~12′) · Long Range (~13′) · Sharpshooter (~17′) · Tankbuster (~18′) · Express Shot (~21′) · Spirit Lifesteal (~24′, Δ +1.7) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~6′) → Improved Spirit (~12′), Mystic Burst (~9′) → Tankbuster (~18′), High-Velocity Rounds (~3′) → Express Shot (~21′), Long Range (~13′) → Sharpshooter (~17′), High-Velocity Rounds (~3′) → Sharpshooter (~17′), Grit (~5′) → Reactive Barrier (~9′). |
| Sức mạnh cuối trận (20′+) | Spiritual Overflow (~35′, Δ +1.5) · Spirit Burn (~36′, Δ +2.2) · Mystic Reverb (~37′, phù phép 2, Δ +4.1) · Lucky Shot (~38′, Δ +2.6) · Silencer (~40′, Δ +2.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~24′) → Spiritual Overflow (~35′). |
| Món mạnh thay thế | Diviner's Kevlar (~39′, Δ +5.1) · Spellslinger (~39′, Δ +4.5) · Ethereal Shift (~43′, Δ +2.7) · Cheat Death (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~19′) · Toxic Bullets (~24′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~31′) · Indomitable (~31′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~26′, Δ +1.5) · Debuff Reducer (~29′) · Unstoppable (~39′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Lối Gun-AP sống nhờ phát bắn tích lực vào dấu, đạn bay chậm thì phải có món này. Ghép lên Opening Rounds, Sharpshooter hoặc Express Shot.
- **Grit** (Đi đường (0–10′)): Bật khiên trước khi lao xuống để khỏi tự ăn sát thương. Sau ghép lên Reactive Barrier.
- **Extra Spirit** (Đi đường (0–10′)): Tên lửa, cú lao và cú phụt ngược đều ăn sức mạnh phép, chỉ có súng là không đủ. Ghép lên Improved Spirit.
- **Opening Rounds** (Đi đường (0–10′)): Thêm sát thương súng lên mục tiêu còn trên nửa máu. Phát bắn tích lực vào dấu lúc mở màn đau hơn.
- **Mystic Burst** (Đi đường (0–10′)): Tích lực giữa các lần đổi máu để tên lửa hay cú phụt nổ to. Phần phép của lối, sau ghép lên Tankbuster.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Hay bị bắt lúc đang bay giữa trời, bị khống chế là có khiên. Gặp lane choáng thì lên, sau nâng lên Indomitable.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Phần phép của lối Gun-AP, tên lửa và cú lao vẫn phải đau. Ghép từ Extra Spirit.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Thêm sát thương súng khi đứng xa. Mảnh để ghép lên Sharpshooter.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Đứng xa bắn tích lực vào mục tiêu bị đánh dấu rất đau. Đối thủ hồi nhiều thì có thể thay bằng Toxic Bullets.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Ghép từ Mystic Burst, cú lao hay cú phụt kèm một phát nổ xuyên kháng phép. Mở màn cho loạt đạn theo sau.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Xả Nhiên Liệu trừ kháng đạn xong bắn Express Shot, hai phát liền kích hai dấu cùng lúc. Món chủ lực của lối này.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Cú lao và ult tự làm mất máu, hút máu phép từ tên lửa và vụ nổ bù lại. Giữ để ghép lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 1,7%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng là tích thêm tốc bắn, sức mạnh phép và hút máu phép. Bắn xen giữa các loạt tên lửa để chiêu sau vừa đau vừa hồi máu. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Tên lửa, cú lao cộng thêm đạn dồn đủ phép là thiêu đốt và cắt hồi. Có thể thay Healbane. Thắng nhiều hơn món cùng giá 2,2%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Ba Lô Phản Lực: cú lao nổ thêm, làm chậm và hồi máu. Đối thủ bị chậm thì đạn tích lực càng dễ trúng. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,1%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Đạn có tỉ lệ được cường hóa gây thêm sát thương. Món súng lớn cuối trận cho lối Gun-AP. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, Xả Nhiên Liệu cộng dồn nhanh. Bắn xong một loạt là tướng dồn chiêu không trả đòn được. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Diviner's Kevlar** (Món mạnh thay thế): Tóm người bằng Chốt Kèo xong có khiên và thêm sức mạnh phép. Đổi vào khi hay bị kẹt sau ult. Thắng nhiều hơn món cùng giá 5,1%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần dùng chiêu là bắn và nạp đạn nhanh hơn. Danny xả chiêu liên tục nên giữ cộng dồn rất dễ. Thắng nhiều hơn món cùng giá 4,5%.
- **Ethereal Shift** (Món mạnh thay thế): Bật miễn sát thương khi bị dồn lúc ba lô chưa hồi, chờ chiêu về rồi bay đi. Phải canh đúng lúc. Thắng nhiều hơn món cùng giá 2,7%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần cuối trận. Không ưu tiên, đổi vào khi dư tiền. Thắng nhiều hơn món cùng giá 3,9%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm, tên lửa và cú lao trúng là đối thủ hồi ít đi. Cộng dồn với đồng đội nên không bao giờ phí.
- **Toxic Bullets** (Chống hồi máu): Xả Nhiên Liệu kích chảy máu ngay rồi đạn đốt tiếp, đối thủ hồi ít lại. Gặp đội hồi nhiều thì lấy thay Sharpshooter.
- **Spirit Resilience** (Kháng phép): Gặp từ hai tướng phép trở lên thì mua. Xuống máu là có thêm kháng phép để còn đứng bắn.
- **Indomitable** (Kháng phép): Bị ngủ của Haze hay choáng của Seven giữa trời là hỏng cú lao. Nâng từ Reactive Barrier để chặn.
- **Spellbreaker** (Kháng phép): Gặp Seven, Infernus thì mua để chặn một phát phép lớn, bớt cả hiệu ứng bất lợi trong lúc đứng bắn.
- **Dispel Magic** (Giải khống chế): Xóa hất ngã và Slowing Hex. Đang bay mà dính làm chậm thì giải ngay để bay tiếp. Thắng nhiều hơn món cùng giá 1,5%.
- **Debuff Reducer** (Giải khống chế): Làm chậm khi bay, flask của Warden hay tia của Bebop hết sớm hơn. Sau ghép lên Spellbreaker hoặc Unstoppable.
- **Unstoppable** (Giải khống chế): Bật lúc bay lên khi đối thủ toàn khống chế chờ bạn đáp. Tiếp đất là bắn được ngay, không bị câm hay tước súng.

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
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′) · Spirit Burn (~31′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +4.1) · Scourge (~41′, Δ +5.9) · Ethereal Shift (~45′, Δ +4.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~18′) → Superior Cooldown (~23′). |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.7) · Surge of Power (~28′, phù phép 1, Δ +2.5) · Diviner's Kevlar (~41′, Δ +4.1) · Witchmail (~43′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~40′) · Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~30′) · Divine Barrier (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Chuông Gọi, cấu máu lane nhiều hơn và ném dọa để giành linh hồn lính. Giữ để ghép lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Chuông Gọi dễ vượt mốc sát thương, mỗi lần tích đầy là quả chuông sau nổ đau hơn. Sau ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cửa Đa Không Gian để đặt cửa xa hơn, đi gank, cướp mục tiêu và chạy thoát dễ hơn. Sau ghép lên Greater Expansion.
- **Grit** (Đi đường (0–10′)): Khiên rẻ để đổi máu ở lane, đỡ một pha dồn sát thương. Sau ghép lên Reactive Barrier.
- **Extra Spirit** (Đi đường (0–10′)): Cả cú va lẫn vụ nổ của Chuông Gọi đều ăn sức mạnh phép. Lane gặp đối thủ quá rát thì mua đồ trâu trước. Sau này lên Surge of Power.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn bãi quái nhanh đầu trận, chịu đòn lính tốt hơn. Giữa trận có thể ghép lên Cultist Sacrifice để farm rừng địch.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Chuông và Xe Đẩy Hành Lý đau hơn, kèm chút hồi máu. Ghép từ Extra Spirit.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cửa Đa Không Gian vì cửa hồi lâu nhất, có cửa là trận nào cũng có đường vào ra. Sau nâng lên Superior Cooldown. Món riêng của lối AP Burst, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Lane gặp tướng phép thì lên trước. Còn khỏe là có kháng phép và giảm hồi chiêu, chuông ném dày hơn. Món riêng của lối AP Burst, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Đẩy Xe Đẩy Hành Lý dập tường là vượt mốc dễ, vài giây lại có một phát nổ xuyên kháng phép. Đang thua thì đừng cố lên sớm.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp chuông nhanh hơn, ném Chuông Gọi liên tục. Một trong hai mốc phép chính cùng Greater Expansion.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Chuông nổ rộng hơn, Xe Đẩy Hành Lý và cửa đặt xa hơn. Dồn chiêu trúng cả cụm trong giao tranh.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Chuông, xe đẩy và cửa ra liên tục, cửa vừa hết là đặt cửa mới ngay. Lối Burst nổ chiêu không nghỉ.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chuông rồi Xe Đẩy Hành Lý là đủ kích thiêu đốt, ai trúng cũng bị cắt hồi. Lên rồi thì bán Healbane. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Chuông Gọi: làm chậm, hút máu và nổ thêm lần nữa quanh mục tiêu. Ném xung quanh người để ăn trọn vụ nổ. Thắng nhiều hơn món cùng giá 4,1%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật cho tank hoặc carry đứng đầu để họ có kháng phép và aura đốt máu. Đội có tank tốt thì hợp. Thắng nhiều hơn món cùng giá 5,9%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Miễn sát thương một lúc khi bị lao vào đúng lúc hết chiêu. Chờ cửa hồi rồi chạy. Thắng nhiều hơn món cùng giá 4,1%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho đồng đội và lính quanh bạn, dắt cả đội qua cửa đi gank. Đội có người cầm rồi thì không cộng dồn. Thắng nhiều hơn món cùng giá 2,7%.
- **Surge of Power** (Món mạnh thay thế): Phù phép vào Chuông Gọi để có thêm sức mạnh phép vĩnh viễn, mỗi lần ném chuông lại chạy nhanh hơn. Hợp lối Burst cần ném rồi lùi về chỗ an toàn. Thắng nhiều hơn món cùng giá 2,5%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần Bắt Cóc Khách là có khiên và thêm sức mạnh phép. Ult được liên tục thì buff liên tục. Thắng nhiều hơn món cùng giá 4,1%.
- **Witchmail** (Món mạnh thay thế): Ăn phép là chuông hồi nhanh hơn. Giữa và cuối trận thủ nhà trước đội phép rất ngon. Thắng nhiều hơn món cùng giá 3,9%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm khi gặp đội hồi máu nhiều. Có Spirit Burn rồi thì bán.
- **Indomitable** (Kháng phép): Bị choáng trước khi kịp đặt cửa là chết. Món này chặn cú choáng hay câm lặng đầu tiên, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Lối Burst ít máu nên gặp tướng phép dồn sát thương mạnh thì lên. Chặn bớt một phát lớn.
- **Counterspell** (Kháng phép): Bắt Cóc Khách xong thường bị lao vào trả đũa. Gạt chặn rồi chạy qua cửa.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay súng bắn nhanh thì cân nhắc. Doorman bản Burst khá giấy nên không phải trận nào cũng hợp.
- **Battle Vest** (Kháng đạn): Kháng đạn rẻ khi còn khỏe. Lane gặp tướng súng thì lên sớm cho khỏi bị bắn chết trước khi ném chuông.
- **Reactive Barrier** (Giải khống chế): Doorman hay phải đứng gần đám địch để ném chiêu, bị choáng hay trói là có khiên. Gặp đội nhiều khống chế thì lên.
- **Debuff Reducer** (Giải khống chế): Giảm thời gian khống chế và hiệu ứng. Gặp Paradox, Lady Geist hay đội nhiều trang bị chủ động thì mua.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng và cho khiên đồng đội, cứu carry khỏi ult Pocket hay một pha dồn sát thương. Tự bật cho mình cũng được.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **57.1%** số trận dùng build · thắng **45.8%** (−0.1 so với trung bình các lối) · 17 build, 349,238 trận

Món đặc trưng: **Slowing Hex**, **Fortitude**, **Rapid Recharge**

Kỹ năng: `1 1 2 3 1 2 4 2 2 3 3 3 1 4 4` · nâng tối đa 2. Cửa Đa Không Gian → 3. Xe Đẩy Hành Lý → 1. Chuông Gọi → 4. Bắt Cóc Khách

Đã loại (nhiều build có nhưng thắng kém): Vortex Web (Δ −4.2), Dispel Magic (Δ −2.1), Plated Armor (Δ −3.4), Decay (Δ −2.9), Silence Wave (Δ −3.2), Disarming Hex (Δ −6.2), Bullet Resilience (Δ −4.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Mystic Burst (~5′) · Mystic Expansion (~8′, phù phép 2) · Sprint Boots (~8′) · Extra Spirit (~12′) · Extra Health (~12′) | Mua lần lượt từ trái sang phải. Sprint Boots, Extra Health để trụ lane. Extra Charge, Mystic Burst, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~11′) · Slowing Hex (~16′) · Improved Spirit (~17′) · Rapid Recharge (~18′) · Fortitude (~19′) · Tankbuster (~21′) · Compress Cooldown (~25′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~5′) → Tankbuster (~21′), Extra Charge (~4′) → Rapid Recharge (~18′), Extra Spirit (~12′) → Improved Spirit (~17′), Sprint Boots (~8′) → Trophy Collector (~11′), Extra Health (~12′) → Fortitude (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′) · Spirit Burn (~34′, Δ +2.5) · Mystic Reverb (~35′, phù phép 1, Δ +4.1) · Magic Carpet (~37′, Δ +6.4) · Scourge (~43′, Δ +5.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~25′) → Superior Cooldown (~29′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Majestic Leap (~28′, Δ +3.5) · Surge of Power (~30′, phù phép 1, Δ +2.5) · Witchmail (~41′, Δ +3.9) · Ethereal Shift (~43′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~39′) · Battle Vest (~16′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~31′) · Divine Barrier (~31′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt chuông để cấu máu lane mà không phải bước lên gần. Giữ để ghép lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Mỗi lần tích đầy là quả chuông sau nổ to hơn, đổi máu lane có lời. Sau ghép lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cửa Đa Không Gian để đặt cửa xa, đi gank và rút về an toàn hơn.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay lane và gank. Ghép lên Trophy Collector luôn nếu muốn.
- **Extra Spirit** (Đi đường (0–10′)): Chuông Gọi ăn sức mạnh phép cả cú va lẫn vụ nổ. Lane khó thì mua máu trước rồi mới tới món này. Sau này lên Surge of Power.
- **Extra Health** (Đi đường (0–10′)): Doorman khá giấy nên máu rẻ là thứ lối Trâu cần đầu tiên. Ghép lên Fortitude.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn bãi quái nhanh đầu trận, đỡ đòn lính. Đồ tạm, cần ô thì bán. Thường bán quanh phút 25.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Đi cửa khắp bản đồ cả trận, mỗi lần hạ gục hay hỗ trợ là cộng linh hồn, tầm và tốc chạy. Thua lane nặng thì đừng mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Dùng ngay trước Bắt Cóc Khách để khách không kịp chạy tới thang máy. Gặp tướng cơ động như Infernus, Dynamo thì lên sớm. Món riêng của lối AP Trâu, lối khác ít mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Chuông và xe đẩy đau hơn, phần hồi máu kèm theo rất hợp lối Trâu. Ghép từ Extra Spirit.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp chuông nhanh, đứng lì trong giao tranh mà vẫn ném chuông đều tay. Món riêng của lối AP Trâu, lối khác ít mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Không bị đánh một lúc là hồi máu nhanh. Đi cùng Battle Vest là có mốc trâu sớm, rút ra hồi rồi quay lại. Món riêng của lối AP Trâu, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Xe Đẩy Hành Lý dập tường là kích phát nổ xuyên kháng phép. Lối Trâu vẫn cần nó để chuông và xe có sức ép.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cửa Đa Không Gian để cửa lúc nào cũng sẵn, luôn có đường rút khi bị lao vào. Sau nâng lên Superior Cooldown.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Chuông, xe đẩy và cửa hồi nhanh hơn. Sống lâu trong giao tranh thì càng được nổ nhiều vòng chiêu.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chuông rồi xe đẩy là đủ kích thiêu đốt và cắt hồi. Đứng lâu trong giao tranh thì đốt được nhiều người. Thắng nhiều hơn món cùng giá 2,5%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Chuông Gọi để có làm chậm, hút máu và nổ thêm lần nữa. Phần hút máu giữ lối Trâu đứng vững. Thắng nhiều hơn món cùng giá 4,1%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Món vui là chính, bay đi xa. Muốn thắng thì đừng mua. Thắng nhiều hơn món cùng giá 6,4%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Đổi vào khi đội có tank tốt: bật cho họ để có kháng phép, kháng hiệu ứng và aura đốt máu. Thắng nhiều hơn món cùng giá 5,9%.
- **Majestic Leap** (Món mạnh thay thế): Bay lên cao có khiên, chọn góc để Bắt Cóc Khách rồi dùng xe đẩy và cửa dẫn khách về phía đồng đội. Món tùy chọn. Thắng nhiều hơn món cùng giá 3,5%.
- **Surge of Power** (Món mạnh thay thế): Phù phép vào Chuông Gọi để có sức mạnh phép vĩnh viễn và chạy nhanh hơn mỗi lần ném. Đổi vào khi đồ trâu đã đủ. Thắng nhiều hơn món cùng giá 2,5%.
- **Witchmail** (Món mạnh thay thế): Ăn phép là chuông hồi nhanh hơn. Lối Trâu đứng lâu ăn nhiều chiêu nên càng hợp, nhất là lúc thủ nhà. Thắng nhiều hơn món cùng giá 3,9%.
- **Ethereal Shift** (Món mạnh thay thế): Miễn sát thương một lúc khi bị dồn lúc hết chiêu. Chờ cửa hồi rồi rút. Thắng nhiều hơn món cùng giá 4,1%.
- **Healbane** (Chống hồi máu): Cắt hồi sớm khi gặp đội hồi nhiều. Có Spirit Burn thì bán.
- **Indomitable** (Kháng phép): Bị choáng trước khi đặt cửa là chết. Món này chặn cú choáng hay câm lặng đầu tiên, nâng từ Reactive Barrier.
- **Spellbreaker** (Kháng phép): Gặp tướng phép dồn sát thương mạnh thì lên. Chặn bớt một phát lớn để còn đứng ném chuông.
- **Counterspell** (Kháng phép): Bắt Cóc Khách xong hay bị lao vào trả đũa. Gạt chặn rồi đi cửa thoát.
- **Juggernaut** (Kháng đạn): Gặp nhiều làm chậm hay súng bắn nhanh thì lấy. Lối Trâu có nền máu tốt hơn nên món này dùng được hơn bản Burst.
- **Battle Vest** (Kháng đạn): Kháng đạn khi còn khỏe. Đi cùng Fortitude để có mốc trâu sớm.
- **Reactive Barrier** (Giải khống chế): Doorman hay đứng sát đám địch, bị choáng hay trói là có khiên. Gặp đội nhiều khống chế thì lên, sau nâng lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Bị khống chế nhanh hết hơn để còn đi cửa rút. Gặp Paradox, Lady Geist hay đội nhiều trang bị chủ động thì mua.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng và cho khiên, bật cho carry khi bị ult Pocket hay bị dồn. Tự bật cho mình cũng được.

</details>

## Dynamo

Thắng chung **51.4%** (hạng 16/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **58.2%** số trận dùng build · thắng **52.4%** (+0.5 so với trung bình các lối) · 21 build, 481,705 trận

Món đặc trưng: **Rapid Recharge**, **Tankbuster**, **Improved Spirit**, **Scourge**

Kỹ năng: `1 1 3 2 1 4 1 2 2 2 3 3 3 4 4` · nâng tối đa 1. Xung Động Năng → 2. Hoá Lượng Tử → 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.1), Transcendent Cooldown (Δ −2.2), Rusted Barrel (Δ −5.0), Slowing Hex (Δ −2.1), Suppressor (Δ −3.1), Silence Wave (Δ −5.9), Counterspell (Δ −3.3), Knockdown (Δ −4.2), Cursed Relic (Δ −5.4), Disarming Hex (Δ −8.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Mystic Burst (~8′) · Sprint Boots (~10′) · Extra Spirit (~10′) · Mystic Expansion (~11′, phù phép 4) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Extra Charge, Mystic Burst, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~14′) · Enchanter's Emblem (~15′) · Rapid Recharge (~16′) · Compress Cooldown (~19′, phù phép 4) · Tankbuster (~20′) · Duration Extender (~22′, phù phép 4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~16′), Mystic Burst (~8′) → Tankbuster (~20′), Extra Spirit (~10′) → Improved Spirit (~14′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′) · Superior Cooldown (~25′) · Superior Duration (~28′, Δ +1.5) · Magic Carpet (~34′, Δ +6.2) · Scourge (~40′, Δ +3.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~22′) → Superior Duration (~28′), Mystic Expansion (~11′) → Greater Expansion (~25′), Compress Cooldown (~19′) → Superior Cooldown (~25′). |
| Món mạnh thay thế | Spirit Burn (~34′, Δ +2.5) · Witchmail (~38′, Δ +4.2) · Cheat Death (~40′, Δ +4.2) · Echo Shard (~41′, phù phép 2, Δ +2.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~35′, Δ +2.2) · Spirit Resilience (~26′) · Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Plated Armor (~37′) · Battle Vest (~20′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~33′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm lượt Xung Động Năng để cấu máu và dọn lính ở lane. Giữ để ghép lên Rapid Recharge.
- **Mystic Burst** (Đi đường (0–10′)): Phát Xung Động Năng đầu tiên sau mỗi lần tích đầy đau hơn hẳn, đổi máu lane có lời. Sau ghép lên Tankbuster.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để rời lane đi gank sớm. Dynamo AP mạnh nhất khi có mặt ở mọi giao tranh.
- **Extra Spirit** (Đi đường (0–10′)): Sức mạnh phép rẻ cho Xung Động Năng. Giữ để ghép lên Improved Spirit.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút được cả cụm rộng hơn, một ult trúng nhiều người. Sau ghép lên Greater Expansion.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Sức mạnh phép thẳng cho Xung Động Năng và ult. Ghép từ Extra Spirit. Món riêng của lối AP, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội phép mà ít khống chế thì lên. Còn khỏe là có kháng phép và giảm hồi chiêu, nổ chiêu dày hơn.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Nhiều lượt và nạp nhanh cho Xung Động Năng, dội liên tục vào đám địch. Món cốt của lối AP, không bao giờ bán. Món riêng của lối AP, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh hơn. Thường mua ngay sau lần ult đầu tiên. Sau này lên Superior Cooldown.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Ghép từ Mystic Burst, thêm phát nổ xuyên kháng phép. Gặp tướng trâu hay nhiều kháng phép thì rất đáng. Món riêng của lối AP, lối khác ít mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để giữ đối thủ trong hố lâu hơn, cả đội có thêm thời gian xả sát thương. Sau lên Superior Duration.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tầm và bán kính cho mọi chiêu và trang bị. Ult giữa hố boss là phủ kín, lối AP mua sớm được.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Xung Động Năng và ult ra nhiều hơn, nổ chiêu không nghỉ. Cần Unstoppable gấp thì để món này sau.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Ult giữ lâu hơn, Hào Quang Hồi Phục cũng kéo dài. Cần đồ giải khống chế gấp thì để sau. Thắng nhiều hơn món cùng giá 1,5%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay đi miễn làm chậm, thêm một đường chạy sau khi ult. Có thể thay Warp Stone. Thắng nhiều hơn món cùng giá 6,2%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật cho mình trước khi ult hoặc cho tank đội. Mạnh cuối trận khi gặp đội nhiều phép. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Món mạnh thay thế): Chiêu dồn đủ sát thương phép là thiêu đốt và cắt hồi. Hợp lối full AP cuối trận. Thắng nhiều hơn món cùng giá 2,5%.
- **Witchmail** (Món mạnh thay thế): Ăn phép nhiều là chiêu hồi nhanh. Gặp Infernus thì đứng trong lửa là ult hồi rất nhanh. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần khi bị dồn lúc đang vận ult. Cuối trận rất có ích. Thắng nhiều hơn món cùng giá 4,2%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Hoá Lượng Tử để dùng lại thêm một lần, dịch chuyển vào ult xong vẫn còn đường rút. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Kháng phép): Bị choáng hay câm lặng nhiều thì nâng từ Reactive Barrier. Đang gánh thì đi cùng Unstoppable, đang thua thì đừng. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Resilience** (Kháng phép): Ăn nhiều sát thương phép thì lên, có thể bán Enchanter's Emblem để đổi.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon dồn phép vào bạn lúc đang ult thì món này chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay bị bắn nhiều thì lên. Hết ô mà dư tiền thì cũng là món dễ nâng.
- **Plated Armor** (Kháng đạn): Chống súng và hiệu ứng từ đạn. Gặp Haze, Infernus, Wraith, Vyper thì rất ngon.
- **Battle Vest** (Kháng đạn): Gặp từ ba tướng súng trở lên thì mua sớm cho đỡ chết ở lane. Có đồ chính rồi thì bán. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi Hoá Lượng Tử là hỏng pha mở giao tranh. Gặp Infernus, Shiv thì phải có, sau ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm. Không muốn đi đồ xóa hiệu ứng thì mua, sau lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Unstoppable** (Giải khống chế): Bật để không bị ngắt khi vận Hố Đen Trong Tay. Gặp khống chế nhiều là bắt buộc, nhất là cuối trận.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **31.0%** số trận dùng build · thắng **50.9%** (−1.0 so với trung bình các lối) · 13 build, 256,966 trận

Món đặc trưng: **Diviner's Kevlar**, **Cheat Death**

Kỹ năng: `1 1 3 2 1 4 1 3 2 2 3 3 2 4 4` · nâng tối đa 1. Xung Động Năng → 3. Hào Quang Hồi Phục → 2. Hoá Lượng Tử → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.2), Dispel Magic (Δ −3.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~6′, bán sau) · Sprint Boots (~6′) · Extra Stamina (~7′) · Extra Charge (~7′) · Mystic Expansion (~12′, phù phép 4) | Mua lần lượt từ trái sang phải. Extra Regen, Sprint Boots, Extra Stamina để trụ lane. Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~8′) · Compress Cooldown (~15′, phù phép 4) · Enchanter's Emblem (~17′) · Healing Booster (~17′) · Warp Stone (~20′) · Superior Cooldown (~21′) · Debuff Reducer (~26′, Δ +2.3) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~6′) → Trophy Collector (~8′), Compress Cooldown (~15′) → Superior Cooldown (~21′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~30′) · Unstoppable (~32′) · Diviner's Kevlar (~36′, Δ +3.8) · Witchmail (~37′, Δ +4.2) · Cheat Death (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Debuff Reducer (~26′) → Unstoppable (~32′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Heroic Aura (~26′, Δ +2.7) · Indomitable (~35′, Δ +2.2) · Siphon Bullets (~36′, Δ +2.4) · Scourge (~40′, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Plated Armor (~37′) · Battle Vest (~15′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~25′, Δ +1.9) · Divine Barrier (~32′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Hồi máu trụ lane lúc đầu. Đồ tạm, cần ô thì bán trước tiên. Thường bán quanh phút 31.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay đi gank. Giữ để ghép lên Trophy Collector.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt để chen vào đúng chỗ bật ult hoặc lướt né khi đứng trước.
- **Extra Charge** (Đi đường (0–10′)): Đồ lane rẻ để có thêm lượt Xung Động Năng dọn lính. Lối Tank không nâng tiếp, chật ô thì bán.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút cả cụm rộng hơn. Lối Tank dùng ult để giữ chân cả đám cho đồng đội đánh.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Có mạng hay hỗ trợ là thêm tầm chiêu, tốc chạy và linh hồn. Mua sớm rồi chạy tới mọi giao tranh để giữ trận.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh, giao tranh nào cũng có hố giữ người. Sau nâng lên Superior Cooldown.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn khỏe là thêm kháng phép và giảm hồi chiêu. Gặp đội phép ít khống chế thì lên để đứng trước lâu hơn.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu cho bạn và cả đồng đội đứng trong Hào Quang Hồi Phục. Mua khi đang thua lane, cả đội cùng lì.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Dịch chuyển tới trước và có thêm kháng đạn, vào ult bất ngờ không ai kịp phản ứng. Gặp tướng bay thì mua sớm.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giảm hồi chiêu cả bộ, ult và hồi máu ra nhiều hơn. Cần Unstoppable gấp thì để sau.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Bị choáng trước khi kịp Hoá Lượng Tử là hỏng pha mở giao tranh. Gặp Infernus, Shiv thì phải có, sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Xuống máu là có thêm kháng phép, đứng trước ăn chiêu càng lì. Có thể bán Enchanter's Emblem để đổi.
- **Unstoppable** (Sức mạnh cuối trận (20′+)): Ghép từ Debuff Reducer. Bật lên rồi lao vào vận Hố Đen Trong Tay, không ai ngắt được.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Bật Hố Đen Trong Tay là có khiên và thêm sức mạnh phép, đứng giữa đám địch vận ult chắc hơn. Món chủ lực của lối Tank. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,8%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Ăn phép nhiều là chiêu hồi nhanh. Đứng trước hút sát thương phép thì ult với hồi máu ra liên tục. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Chống chết một lần khi bị dồn lúc đang ult giữa đội địch. Lối Tank lao vào trước nên rất đáng. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,2%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho đồng đội và lính quanh bạn. Đội nhiều súng đứng sau lưng bạn thì càng hợp. Thắng nhiều hơn món cùng giá 2,7%.
- **Indomitable** (Món mạnh thay thế): Nâng từ Reactive Barrier khi bị choáng hay câm nhiều. Đang thua thì ưu tiên món khác. Thắng nhiều hơn món cùng giá 2,2%.
- **Siphon Bullets** (Món mạnh thay thế): Bắn là hút máu tối đa của đối thủ. Lấy khi gặp đội trâu để vẫn có cách đấu lại. Thắng nhiều hơn món cùng giá 2,4%.
- **Scourge** (Món mạnh thay thế): Bật cho mình trước khi ult hoặc cho tank đội, thêm kháng phép và aura đốt máu. Mạnh khi gặp đội nhiều phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Chống hồi máu): Đủ sát thương phép là thiêu đốt và cắt hồi. Lối Tank chỉ lấy khi đội chưa ai có cắt hồi. Thắng nhiều hơn món cùng giá 2,5%.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon dồn phép giữa lúc ult thì món này chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay bị bắn tập trung khi lao vào thì lên. Hết ô cũng là món nâng dễ.
- **Plated Armor** (Kháng đạn): Chống súng và hiệu ứng từ đạn. Gặp Haze, Infernus, Wraith, Vyper thì đứng trước rất vững.
- **Battle Vest** (Kháng đạn): Gặp từ ba tướng súng trở lên thì mua sớm, đầu trận rất lì. Có đồ chính rồi thì bán. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng hay câm. Lao vào trước hay ăn khống chế đầu tiên nên mua sớm, sau lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng và cho khiên, bật cho đồng đội thì hồi nhanh hơn. Hợp khi bạn đứng trước bảo kê cả đội.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **9.4%** số trận dùng build · thắng **51.7%** (−0.1 so với trung bình các lối) · 4 build, 77,578 trận

Món đặc trưng: **Opening Rounds**, **Ballistic Enchantment**

Kỹ năng: `1 1 3 3 2 4 4 3 4 3 2 2 1 4 1` · nâng tối đa 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay → 1. Xung Động Năng → 2. Hoá Lượng Tử

Đã loại (nhiều build có nhưng thắng kém): Close Quarters (Δ −2.7), Point Blank (Δ −3.7), Transcendent Cooldown (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Stamina (~3′) · Arcane Surge (~5′) · Sprint Boots (~6′) · Headshot Booster (~8′) · High-Velocity Rounds (~11′) · Mystic Expansion (~11′, phù phép 4) | Mua lần lượt từ trái sang phải. Extra Stamina, Sprint Boots để trụ lane. Headshot Booster, High-Velocity Rounds, Arcane Surge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~7′) · Compress Cooldown (~11′, phù phép 4) · Duration Extender (~13′, phù phép 4) · Opening Rounds (~17′) · Recharging Rush (~18′) · Headhunter (~18′) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~11′) → Opening Rounds (~17′), Headshot Booster (~8′) → Headhunter (~18′), Sprint Boots (~6′) → Trophy Collector (~7′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~22′, Δ +1.5) · Greater Expansion (~22′) · Superior Cooldown (~23′) · Ballistic Enchantment (~28′, phù phép 4) · Witchmail (~35′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~13′) → Superior Duration (~22′), Mystic Expansion (~11′) → Greater Expansion (~22′), Compress Cooldown (~11′) → Superior Cooldown (~23′), Mystic Expansion (~11′) → Ballistic Enchantment (~28′). |
| Món mạnh thay thế | Diviner's Kevlar (~36′, Δ +3.8) · Spirit Burn (~36′, Δ +2.5) · Crippling Headshot (~36′, Δ +2.2) · Cheat Death (~40′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~37′, Δ +2.2) · Spirit Resilience (~31′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~37′) · Battle Vest (~16′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.3) · Reactive Barrier (~30′, Δ +1.9) · Unstoppable (~33′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt ở lane. Giữ để ghép lên Arcane Surge.
- **Arcane Surge** (Đi đường (0–10′)): Lướt nhảy rồi dùng Hào Quang Hồi Phục hay Hố Đen Trong Tay là tăng tầm, thời gian và sức mạnh phép. Rất mạnh đầu trận, nhưng có tiếng báo.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để đổi lane và đi gank. Giữ lại, sau ghép lên Trophy Collector.
- **Headshot Booster** (Đi đường (0–10′)): Cấu máu lane bằng phát bắn trúng đầu. Mảnh của Headhunter.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh hơn, dễ bắn trúng. Mảnh của Opening Rounds.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Hố Đen Trong Tay để hút cả cụm rộng hơn. Sau ghép lên Ballistic Enchantment và Greater Expansion.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Có mạng hay hỗ trợ là thêm tầm chiêu, tốc chạy và linh hồn. Mua sớm rồi chạy khắp các giao tranh.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để ult hồi nhanh hơn. Sau nâng lên Superior Cooldown.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hố Đen Trong Tay để giữ đối thủ lâu hơn, đứng ngoài xả đạn vào cả cụm. Sau lên Superior Duration.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Thêm sát thương súng lên mục tiêu còn nhiều máu, dọn lính nhanh. Về sau bán khi cần ô cho đồ lớn. Món riêng của lối Gun-AP, lối khác ít mua.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ sát thương là hồi thêm lượt Xung Động Năng. Bắn trúng đầu bằng Headhunter thì gần như có lượt miễn phí.
- **Headhunter** (Cốt lõi giữa trận (10–22′)): Ghép từ Headshot Booster, trúng đầu đau hơn. Đi cùng Recharging Rush để vừa bắn vừa hồi lượt chiêu.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Ult giữ lâu hơn, Hào Quang Hồi Phục cũng kéo dài. Có thêm thời gian xả đạn vào đám trong hố. Thắng nhiều hơn món cùng giá 1,5%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tầm và bán kính cho mọi chiêu và trang bị, ult phủ rộng hơn. Ult giữa hố boss là kín hết.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Xung Động Năng và ult ra nhiều hơn. Cần Unstoppable gấp thì để món này sau.
- **Ballistic Enchantment** (Sức mạnh cuối trận (20′+)): Phù phép vào Hố Đen Trong Tay để ult to hơn, hút trúng càng nhiều tướng thì súng càng mạnh. Món cốt của lối Gun-AP. Món riêng của lối Gun-AP, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Đứng ngoài bắn mà vẫn ăn phép thì chiêu bạn hồi nhanh lại. Gặp Infernus hay đội rải phép thì đáng. Thắng nhiều hơn món cùng giá 4,2%.
- **Diviner's Kevlar** (Món mạnh thay thế): Bật Hố Đen Trong Tay là có khiên và thêm sức mạnh phép. Đổi vào khi hay bị dồn chết lúc vận ult. Thắng nhiều hơn món cùng giá 3,8%.
- **Spirit Burn** (Món mạnh thay thế): Đủ sát thương phép là thiêu đốt và cắt hồi. Lối Gun-AP lấy khi muốn nghiêng hẳn về phép cuối trận. Thắng nhiều hơn món cùng giá 2,5%.
- **Crippling Headshot** (Món mạnh thay thế): Trúng đầu là trừ kháng và cắt hồi. Lối Gun-AP lấy cuối trận khi đối thủ nhiều kháng hay có carry mạnh. Thắng nhiều hơn món cùng giá 2,2%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần khi bị dồn lúc đang ult. Cuối trận rất có ích. Thắng nhiều hơn món cùng giá 4,2%.
- **Indomitable** (Kháng phép): Bị choáng hay câm nhiều thì nâng từ Reactive Barrier. Đang gánh thì đi cùng Unstoppable. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Resilience** (Kháng phép): Ăn nhiều sát thương phép thì lên, xuống máu là có thêm kháng phép.
- **Spellbreaker** (Kháng phép): Gặp Seven, Lash, Grey Talon nổ phép vào bạn giữa lúc ult thì chặn bớt phát lớn đầu tiên.
- **Juggernaut** (Kháng đạn): Bị làm chậm nhiều hay bị bắn nhiều thì lên. Hết ô cũng là món nâng dễ.
- **Plated Armor** (Kháng đạn): Gặp Haze, Infernus, Wraith, Vyper thì lên, chặn bớt đạn và hiệu ứng từ đạn khi đấu súng.
- **Battle Vest** (Kháng đạn): Kháng đạn khi còn khỏe, lại thêm sát thương súng. Gặp từ ba tướng súng trở lên thì mua sớm. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi Hoá Lượng Tử là hỏng pha mở giao tranh. Gặp Infernus, Shiv thì phải có. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Bị choáng hay câm là có khiên, kịp bấm Hoá Lượng Tử thoát ra. Sau nâng lên Indomitable. Thắng nhiều hơn món cùng giá 1,9%.
- **Unstoppable** (Giải khống chế): Bật để không bị ngắt khi vận Hố Đen Trong Tay, không bị tước súng giữa lúc xả đạn. Gặp khống chế nhiều là bắt buộc.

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
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~12′) · Compress Cooldown (~15′, phù phép 4) · Recharging Rush (~17′) · Tankbuster (~19′) · Rapid Recharge (~19′) · Stamina Mastery (~21′) · Duration Extender (~24′, phù phép 4, Δ +2.3) · Spirit Lifesteal (~36′, Δ +4.5) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Extra Charge (~5′) → Rapid Recharge (~19′), Mystic Burst (~2′) → Tankbuster (~19′), Extra Spirit (~8′) → Improved Spirit (~12′), Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Mystic Reverb (~32′, phù phép 1, Δ +2.6) · Spirit Burn (~32′) · Superior Duration (~35′, Δ +3.9) · Spiritual Overflow (~40′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~15′) → Superior Cooldown (~26′), Duration Extender (~24′) → Superior Duration (~35′), Spirit Lifesteal (~36′) → Spiritual Overflow (~40′). |
| Món mạnh thay thế | Escalating Exposure (~39′, Δ +3.1) · Mercurial Magnum (~42′, phù phép 1, Δ +2.3) · Unstoppable (~45′, Δ +2.6) · Cheat Death (~46′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~42′, Δ +2.1) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′, Δ +1.9) · Counterspell (~29′) · Spellbreaker (~41′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~14′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~22′, Δ +2.0) · Debuff Reducer (~33′) · Dispel Magic (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Gắn với Phát Bắn Tích Tụ, mỗi lần tích đầy là phát tên kế tiếp nổ thêm sát thương. Cấu máu lane rất rát, sau ghép lên Tankbuster.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Phát Bắn Tích Tụ để cấu lane khi chưa có cú. Muốn dồn mạng sớm thì bỏ qua được. Sau này lên Rapid Recharge.
- **High-Velocity Rounds** (Đi đường (0–10′)): Tên và đạn bay nhanh hơn, dễ trúng khi bắn xen giữa các phát tên ở lane.
- **Extra Spirit** (Đi đường (0–10′)): Sức mạnh phép rẻ, cả tên lẫn cú đều đau hơn. Gặp đội cơ động thì có thể lấy Slowing Hex thay. Sau này lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt, Talon chưa có Mưa Tên thì gần như không có đường chạy. Sau ghép lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Sức mạnh phép rẻ cho tên và Cú Săn Người. Ghép từ Extra Spirit.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Săn Người để thả cú thường hơn, giao tranh nào cũng có một phát nổ lớn mở màn. Mốc phép quan trọng của lối Burst. Sau này lên Superior Cooldown.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn súng đủ sát thương là hồi thêm lượt Phát Bắn Tích Tụ, kích rất dễ. Mỗi giao tranh có thêm một phát tên to.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Phát tên lớn xuyên kháng phép, đau hơn với tướng trâu. Có Mystic Reverb rồi thì không cần vội.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp nhanh cho Phát Bắn Tích Tụ, đứng xa bắn tên liên tục. Cố có trước trận rift đầu tiên.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt né khi bị đuổi. Lối Burst giấy nên bị dí nhiều là phải có.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Săn Người để điều khiển cú lâu hơn, có thêm thời gian lái cú vào đúng mục tiêu. Sau lên Superior Duration. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ phép để trụ lâu hơn khi đứng xa bắn tên. Sau ghép lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 4,5%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cú, bẫy và Mưa Tên hồi nhanh hơn, ở trên trời nhiều hơn. Nổ chiêu được nhiều vòng mỗi giao tranh.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Phát Bắn Tích Tụ để phát tên nổ thêm lần nữa quanh mục tiêu. Món chủ lực cuối trận của lối Burst. Thắng nhiều hơn món cùng giá 2,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Một phát tên to là đủ kích thiêu đốt, có luôn cắt hồi. Gần như trận nào cũng nên có.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Mưa Tên kéo dài hơn, bay lâu hơn. Bẫy cũng nguyền lâu hơn nếu bạn hay đặt bẫy. Thắng nhiều hơn món cùng giá 3,9%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng là tích tốc bắn, sức mạnh phép và hút máu. Có thể thay một món súng rẻ, nhưng nên giữ Recharging Rush. Thắng nhiều hơn món cùng giá 3,6%.
- **Escalating Exposure** (Món mạnh thay thế): Bẫy, tên và cú cùng cộng dồn khuếch đại lên một mục tiêu, cú lao vào là chết. Hợp cuối trận. Thắng nhiều hơn món cùng giá 3,1%.
- **Mercurial Magnum** (Món mạnh thay thế): Phù phép vào Phát Bắn Tích Tụ: dùng chiêu là nạp đạn và đạn sau đó gây thêm sát thương theo sức mạnh phép. Bắn tên xong xả thêm một băng. Thắng nhiều hơn món cùng giá 2,3%.
- **Unstoppable** (Món mạnh thay thế): Chỉ khi bị hất ngã hay khống chế quá nhiều. Đa số trận Counterspell rẻ hơn mà đủ dùng. Thắng nhiều hơn món cùng giá 2,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần để kịp chạy hoặc thả nốt phát cú quan trọng. Hợp khi bạn đang gánh cuối trận. Thắng nhiều hơn món cùng giá 4,1%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Món trừ kháng cuối trận, phát tên sau đó càng đau. Thắng nhiều hơn món cùng giá 2,1%.
- **Indomitable** (Kháng phép): Chặn một lần khống chế cứng như hất ngã, thêm kháng. Gặp Haze hay đội chuyên bắt lẻ thì lên. Thắng nhiều hơn món cùng giá 1,9%.
- **Counterspell** (Kháng phép): Gạt chặn được hất ngã hay chiêu của Lash, Rem. Lối Burst ít máu nên gạt chuẩn là cứu cả mạng.
- **Spellbreaker** (Kháng phép): Cuối trận có tiền mà vẫn bị dồn chết thì lên. Chặn bớt một phát phép lớn.
- **Battle Vest** (Kháng đạn): Gặp lane súng hay đội nhiều súng thì lên. Còn khỏe là có kháng đạn và thêm sát thương súng.
- **Reactive Barrier** (Giải khống chế): Có khiên khi bị choáng, trói hay câm. Không phải trận nào cũng cần, thường mua trước để lên Indomitable. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Giải khống chế): Gặp Shiv, Infernus, Mirage thì giảm thời gian hiệu ứng. Sau lên Unstoppable hoặc Spellbreaker.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, chủ yếu để chống Shiv, Infernus, Mirage.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **47.7%** số trận dùng build · thắng **48.4%** (−0.2 so với trung bình các lối) · 15 build, 339,042 trận

Món đặc trưng: **Spellbreaker**, **Compress Cooldown**

Kỹ năng: `1 1 2 3 1 2 4 2 4 4 1 4 3 3 3` · nâng tối đa 1. Phát Bắn Tích Tụ → 4. Cú Săn Người → 3. Bẫy Trói Chân → 2. Mưa Tên

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.2), Bullet Resilience (Δ −5.5), Plated Armor (Δ −3.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Extra Charge (~4′) · Extra Regen (~7′, bán sau) · Extra Spirit (~7′) · Extra Stamina (~15′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Stamina để trụ lane. Mystic Burst, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~10′) · Compress Cooldown (~12′, phù phép 4) · Enchanter's Emblem (~13′) · Tankbuster (~19′) · Rapid Recharge (~20′) · Stamina Mastery (~21′) · Reactive Barrier (~27′, Δ +2.0) · Debuff Reducer (~34′) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~3′) → Tankbuster (~19′), Extra Spirit (~7′) → Improved Spirit (~10′), Extra Charge (~4′) → Rapid Recharge (~20′), Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~24′) · Spirit Burn (~32′) · Mystic Reverb (~33′, phù phép 1, Δ +2.6) · Indomitable (~39′, Δ +1.9) · Spellbreaker (~41′) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Reactive Barrier (~27′) → Indomitable (~39′), Compress Cooldown (~12′) → Superior Cooldown (~24′), Debuff Reducer (~34′) → Spellbreaker (~41′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Superior Duration (~34′, Δ +3.9) · Escalating Exposure (~40′, Δ +3.1) · Spiritual Overflow (~42′, Δ +3.6) · Cheat Death (~46′, Δ +4.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~42′, Δ +2.1) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~28′) · Spirit Resilience (~31′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~29′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Tích đầy là phát tên kế tiếp nổ thêm sát thương, cấu lane từ xa mà không phải đổi máu. Sau ghép lên Tankbuster.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Phát Bắn Tích Tụ để đẩy lính và cấu máu trong lúc chờ cú. Giữ để ghép lên Rapid Recharge.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu trụ lane lúc đầu. Đồ tạm, cần ô thì bán trước tiên. Thường bán quanh phút 31.
- **Extra Spirit** (Đi đường (0–10′)): Sức mạnh phép rẻ cho tên và cú. Giữ để ghép lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt cho Talon chưa có Mưa Tên để chạy. Lối Trâu sẽ ghép lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Ghép từ Extra Spirit, giữ cho tên và cú vẫn đủ đau dù lối này chia tiền cho đồ trâu.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Săn Người để thả cú thường hơn. Sau nâng lên Superior Cooldown. Món riêng của lối AP Trâu, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có thêm sức mạnh phép, kháng phép và giảm hồi chiêu. Món trâu đầu tiên của lối này, gặp đội phép càng nên có.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Ghép từ Mystic Burst, phát tên lớn xuyên kháng phép. Lối Trâu hay gặp đối thủ cũng lên kháng nên món này giữ sát thương cho bạn.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Thêm lượt và nạp nhanh cho Phát Bắn Tích Tụ. Cố có trước trận rift đầu tiên.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Ghép từ Extra Stamina, thêm thể lực để lướt né khi bị lao vào. Lối Trâu sống dai nhờ né được thêm vài chiêu.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Có khiên khi bị choáng, trói hay câm, bị bắt lẻ vẫn sống. Giữ để nâng lên Indomitable. Thắng nhiều hơn món cùng giá 2,0%.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Giảm thời gian hiệu ứng khi gặp Shiv, Infernus, Mirage. Giữ để nâng lên Spellbreaker.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cú, bẫy và Mưa Tên hồi nhanh hơn, Mưa Tên lại là đường thoát nên càng hay lên trời càng khó chết.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Một phát tên to là đủ kích thiêu đốt và cắt hồi. Gần như trận nào cũng nên có.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Phát Bắn Tích Tụ để phát tên nổ thêm lần nữa quanh mục tiêu. Nguồn sát thương chính cuối trận. Thắng nhiều hơn món cùng giá 2,6%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Nâng từ Reactive Barrier, chặn một lần khống chế cứng như hất ngã và thêm kháng. Lối Trâu gần như luôn lên. Thắng nhiều hơn món cùng giá 1,9%.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Nâng từ Debuff Reducer, chặn bớt một phát phép lớn. Món chốt của lối Trâu để không bị dồn chết. Món riêng của lối AP Trâu, lối khác ít mua.
- **Superior Duration** (Món mạnh thay thế): Mưa Tên kéo dài hơn, bay lâu hơn, bẫy cũng nguyền lâu hơn. Đổi vào khi đồ chính đã đủ. Thắng nhiều hơn món cùng giá 3,9%.
- **Escalating Exposure** (Món mạnh thay thế): Bẫy, tên và cú cộng dồn khuếch đại lên một mục tiêu. Đổi vào khi muốn thêm sát thương cuối trận. Thắng nhiều hơn món cùng giá 3,1%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích tốc bắn, sức mạnh phép và hút máu. Phần hút máu giúp lối Trâu đứng lâu hơn. Thắng nhiều hơn món cùng giá 3,6%.
- **Cheat Death** (Món mạnh thay thế): Chống chết một lần để kịp chạy hoặc thả nốt phát cú. Hợp khi bạn đang gánh cuối trận. Thắng nhiều hơn món cùng giá 4,1%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là trừ kháng và cắt hồi. Đổi vào cuối trận khi đối thủ quá nhiều kháng. Thắng nhiều hơn món cùng giá 2,1%.
- **Counterspell** (Kháng phép): Gạt chặn được hất ngã hay chiêu của Lash, Rem. Gạt chuẩn thì món này đáng tiền hơn mọi món trâu khác.
- **Spirit Resilience** (Kháng phép): Ăn chiêu phép dồn nhiều quá thì mua. Xuống máu là thêm kháng phép. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Gặp lane súng hay đội nhiều súng thì lên, còn khỏe là có kháng đạn. Lối Trâu có thể lên sớm trước đồ phép.
- **Dispel Magic** (Giải khống chế): Xóa hiệu ứng bất lợi, mua khi gặp Shiv, Infernus, Mirage.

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
| Đi đường (0–10′) | Headshot Booster (~2′) · Extra Charge (~6′) · Extended Magazine (~13′) · High-Velocity Rounds (~14′) · Rapid Rounds (~16′) | Mua lần lượt từ trái sang phải. Headshot Booster, Extended Magazine, High-Velocity Rounds, Rapid Rounds, Extra Charge để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~8′) · Long Range (~10′) · Headhunter (~12′) · Swift Striker (~18′) · Sharpshooter (~18′) · Titanic Magazine (~20′) · Weakening Headshot (~26′, Δ +2.0) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~13′) → Titanic Magazine (~20′), Rapid Rounds (~16′) → Swift Striker (~18′), Long Range (~10′) → Sharpshooter (~18′), High-Velocity Rounds (~14′) → Sharpshooter (~18′), Headshot Booster (~2′) → Headhunter (~12′). |
| Sức mạnh cuối trận (20′+) | Hollow Point (~26′, Δ +3.3) · Lucky Shot (~32′) · Crippling Headshot (~35′) · Spellslinger (~35′, Δ +3.3) · Silencer (~39′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~26′) → Crippling Headshot (~35′). |
| Món mạnh thay thế | Burst Fire (~26′, Δ +2.4) · Vampiric Burst (~35′, Δ +2.0) · Armor Piercer (~39′, Δ +2.6) · Cheat Death (~42′, Δ +4.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~35′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Dispel Magic (~22′) · Debuff Reducer (~31′, Δ +1.6) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Món cấu máu đầu tiên ở lane. Bắn trúng đầu khi Tay Súng Cừ Khôi sẵn sàng là đối thủ mất một mảng máu, sau lên Headhunter.
- **Extra Charge** (Đi đường (0–10′)): Thêm một thùng để đẩy lính và hất đối thủ lên cho dễ bắn đầu. Lối súng chỉ cần nó ở lane, chiêu là phụ.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn để xả lính và cấu tướng không bị hụt băng giữa chừng. Giữ lại vì sau ghép lên Titanic Magazine.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh, bắn đầu ở tầm xa trúng hơn, ăn và chặn hồn ở lane cũng dễ. Sau ghép vào Sharpshooter. Sau này lên Armor Piercer.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ cho lane, dọn lính nhanh hơn. Giữ để lên Swift Striker hoặc Burst Fire.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Kháng đạn đầu tiên của lối này mà vẫn có thêm sát thương súng và tốc bắn. Giữ máu trên ngưỡng để không mất chỉ số. Món riêng của lối Gun, lối khác ít mua.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Đứng xa là súng đau hơn, đúng kiểu chơi của lối này. Cấu từ xa cho tụt máu rồi mới lao vào, sau lên Sharpshooter.
- **Headhunter** (Cốt lõi giữa trận (10–22′)): Phát bắn đầu cường hóa vừa đau vừa hồi máu. Đổi máu tầm xa với Tay Súng Cừ Khôi là thắng gần như mọi lần.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn giữa trận cho farm rừng và đẩy lính nhanh. Khi đủ tiền lên Spellslinger thì có thể bán.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Món sát thương chính của lối Gun. Đứng cánh hoặc phía sau mà bắn, ai áp sát thì đặt Bệ Bật Nhảy bay ra giữ tầm.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Lối xả đạn mà hết đạn giữa giao tranh là mất lượt. Băng đạn to giữ cho súng chạy liên tục, sau có thể đổi Mercurial Magnum. Món riêng của lối Gun, lối khác ít mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn đầu là trừ kháng đạn, cả đội đánh mục tiêu đó đau hơn. Giữ để lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,0%.
- **Hollow Point** (Sức mạnh cuối trận (20′+)): Đứng sau không bị nhắm thì máu luôn cao, súng đau hơn và xé kháng đạn. Mua sau khi có Fortitude. Thắng nhiều hơn món cùng giá 3,3%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cứ vài viên lại có một viên đau gấp đôi, như có thêm cả đạn lẫn damage. Ghép với Glass Cannon thì súng cực đau. Món riêng của lối Gun, lối khác ít mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Đối thủ đã nhiều kháng hoặc có Victor, Shiv, Abrams thì lên sớm. Mỗi phát vào đầu xé kháng và cắt hồi máu cho cả đội.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Ném thùng, đặt bệ, bấm đồ đều cộng dồn, tốc bắn và nạp đạn lên rất cao. Cái kết cho lối xả đạn để hạ carry nhanh. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đối thủ sống bằng chiêu như Wraith, Mina, Graves thì đổi vào. Xả đạn đủ là câm lặng, chúng mất bài trong lúc bạn bắn. Thắng nhiều hơn món cùng giá 3,6%.
- **Burst Fire** (Món mạnh thay thế): Bản rẻ của Spellslinger. Trúng tướng là bắn nhanh và chạy nhanh, đổi máu hung hơn nhưng vẫn phải đứng xa. Thắng nhiều hơn món cùng giá 2,4%.
- **Vampiric Burst** (Món mạnh thay thế): Bù máu và đạn, hai chỗ yếu nhất của Holliday khi đứng xả. Hay bị dồn chết thì mua ngay sau Glass Cannon. Thắng nhiều hơn món cùng giá 2,0%.
- **Armor Piercer** (Món mạnh thay thế): Tuyến trước có Plated Armor hoặc lá chắn to thì mua sớm. Không có món này súng bắn tank như gãi ngứa. Thắng nhiều hơn món cùng giá 2,6%.
- **Cheat Death** (Món mạnh thay thế): Đồ cho trận rất dài. Có nó thì dám đứng gần hơn để xả, sắp hết thì Bệ Bật Nhảy bay ra. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Chống hồi máu): Lối súng ít khi cần, chỉ mua khi đối thủ hồi quá nhiều mà vẫn còn ô. Đủ sát thương lên một người là nổ và cắt hồi máu.
- **Indomitable** (Kháng phép): Đối thủ nhiều khống chế ngắn như Bebop, Lash, Krill thì lấy thay Counterspell. Lá chắn cho bạn sống đủ lâu để bắn tiếp.
- **Spirit Resilience** (Kháng phép): Tay súng đứng sau mà vẫn bị phép nổ chết thì mua. Xuống thấp máu là thêm kháng phép để chạy.
- **Spellbreaker** (Kháng phép): Hay bị một phát phép hạ gọn như Grey Talon, Lash hay phát tỉa của Vindicta thì mua. Đỡ cú đầu là còn sống mà bắn trả.
- **Dispel Magic** (Giải khống chế): Gặp Infernus, Shiv, Bebop hay Seven đang giàu thì mua. Xóa chậm và khống chế để kịp bay ra giữ tầm bắn.
- **Debuff Reducer** (Giải khống chế): Đối thủ nhiều choáng hay sát thương theo thời gian thì lên sớm. Mua riêng thì phí, phải ghép lên Spellbreaker. Thắng nhiều hơn món cùng giá 1,6%.
- **Reactive Barrier** (Giải khống chế): Gặp từ hai chiêu khống chế trở lên như Wraith, Mo & Krill, Abrams thì mua. Bị bắt là có lá chắn, sau lên Indomitable.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **45.3%** số trận dùng build · thắng **47.7%** (−0.9 so với trung bình các lối) · 21 build, 378,011 trận

Món đặc trưng: **Superior Duration**, **Spirit Burn**, **Improved Spirit**, **Superior Cooldown**

Kỹ năng: `1 1 3 2 1 4 1 2 4 4 4 2 2 3 3` · nâng tối đa 1. Thùng Thuốc Súng → 4. Thòng Lọng Phép → 2. Bệ Bật Nhảy → 3. Tay Súng Cừ Khôi

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −4.0), Transcendent Cooldown (Δ −2.3), Healbane (Δ −2.5), Cursed Relic (Δ −3.3), Slowing Hex (Δ −2.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Spirit (~5′) · Extra Stamina (~12′) · Mystic Burst (~15′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Extra Charge, Extra Spirit, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~8′, ⚠ Δ −1.8) · Rapid Recharge (~12′) · Recharging Rush (~13′) · Enchanter's Emblem (~14′, ⚠ Δ −1.8) · Stamina Mastery (~20′) · Duration Extender (~23′, phù phép 1) · Compress Cooldown (~25′, phù phép 4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~12′), Extra Spirit (~5′) → Improved Spirit (~8′), Extra Stamina (~12′) → Stamina Mastery (~20′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +1.9) · Superior Cooldown (~29′, Δ +1.9) · Spirit Burn (~34′) · Diviner's Kevlar (~41′, Δ +4.2) · Cheat Death (~42′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~23′) → Superior Duration (~26′), Compress Cooldown (~25′) → Superior Cooldown (~29′). |
| Món mạnh thay thế | Hollow Point (~25′, Δ +3.3) · Spellslinger (~35′, Δ +3.3) · Magic Carpet (~39′, Δ +2.3) · Spiritual Overflow (~41′, Δ +2.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~34′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~8′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~31′, Δ +1.6) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Bản AP sống bằng thùng, thêm lượt là thêm lần cấu. Nhảy lên đánh cận chiến vào thùng cho nổ ngay, sau lên Rapid Recharge.
- **Extra Spirit** (Đi đường (0–10′)): AP nhỏ cho thùng nổ đau hơn. Mỗi đợt lính cố ném trúng cả lính lẫn tướng, sau lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm lượt lướt để bay lên ném thùng từ trên cao hoặc rút nhanh. Sau này lên Stamina Mastery.
- **Mystic Burst** (Đi đường (0–10′)): Thùng nổ đủ mạnh là ăn thêm sát thương, món cấu rẻ nhất cho lối chiêu ở lane.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP cho mọi chiêu, thùng và Thòng Lọng Phép đều đau hơn. Có sẵn khoảng 1.3k hồn thì lên Rapid Recharge trước. Món riêng của lối AP, lối khác ít mua. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Mốc sức mạnh của bản AP. Nhiều thùng hơn để dồn sát thương, nhiều bệ hơn để đổi chỗ, Tay Súng Cừ Khôi cũng ăn theo AP.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ sát thương là hồi lại một thùng hoặc một bệ. Đang bị đuổi thì đặt bệ, ném thùng ra sau, kẻ đuổi gần như chắc dính.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Đứng xa ném thùng thì máu luôn cao, nên AP và giảm hồi chiêu gần như lúc nào cũng có. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Bay lên rồi lướt chéo để vào tầm ném thùng và kéo lasso, xong thì lướt ra. Bản AP cũng cần chạy nhảy như bản súng.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Thùng Thuốc Súng cho thùng cháy lâu hơn. Ném chồng nhiều thùng thì vết cháy cộng lại, sau lên Superior Duration.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Thòng Lọng Phép để kéo người thường hơn. Món phép rẻ cho đủ ô, sau lên Superior Cooldown.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Bản AP gần như trận nào cũng có. Thùng cháy lâu hơn, lasso giữ người lâu hơn để đồng đội vào đánh. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Ném thùng, đặt bệ, kéo lasso nhiều hơn là sát thương nhiều hơn. Hay đi bắt lẻ trong rừng địch thì mua sớm. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Thùng cháy cộng dồn nên đủ sát thương rất nhanh để kích nổ. Vừa thêm sát thương phép vừa cắt hồi máu cho đối thủ. Món riêng của lối AP, lối khác ít mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần kéo Thòng Lọng Phép là có lá chắn và thêm AP. Bay vào kéo người xong vẫn trụ được để nổ chiêu. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Trận quá dài thì lấy. Có nó là dám bay vào kéo lasso, sắp hết thì đặt bệ thoát ra. Thắng nhiều hơn món cùng giá 4,6%.
- **Hollow Point** (Món mạnh thay thế): Lối chiêu vẫn bắn nhiều giữa các lượt thùng. Còn máu cao là súng đau hơn và xé kháng, ít bị nhắm thì đáng đổi vào. Thắng nhiều hơn món cùng giá 3,3%.
- **Spellslinger** (Món mạnh thay thế): Mỗi thùng, mỗi bệ là một cộng dồn. Bản AP ném chiêu liên tục nên súng cũng bắn nhanh theo. Thắng nhiều hơn món cùng giá 3,3%.
- **Magic Carpet** (Món mạnh thay thế): Món chạy bản đồ cuối game, đang bay thì miễn chậm. Đừng lên sớm khi chưa đủ đồ chiêu. Thắng nhiều hơn món cùng giá 2,3%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng vài phát là có AP, tốc bắn và hút máu phép. Hợp để xen súng giữa các lượt thùng. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Chống hồi máu): Lối AP vẫn có Tay Súng Cừ Khôi bắn đầu. Đối thủ hồi nhiều thì lấy để cắt hồi máu và xé cả kháng phép cho thùng nổ đau.
- **Indomitable** (Kháng phép): Bị khống chế ngắn liên tục như Bebop, Lash, Krill thì lấy thay Counterspell. Có lá chắn để còn ném xong chiêu.
- **Spirit Resilience** (Kháng phép): Đứng xa ném thùng mà vẫn bị phép nổ chết thì mua. Thấp máu là thêm kháng phép để rút.
- **Spellbreaker** (Kháng phép): Đỡ một phát phép lớn như Grey Talon, Lash hay phát tỉa Vindicta. Sống qua cú đó là còn đủ thùng để đánh trả.
- **Battle Vest** (Kháng đạn): Đối thủ có tay súng giàu thì mua. Vừa kháng đạn vừa có súng để xen giữa các lượt chiêu.
- **Dispel Magic** (Giải khống chế): Gặp Infernus, Shiv, Bebop hay Seven đang mạnh thì mua. Xóa chậm và khống chế để đặt bệ bay đi.
- **Debuff Reducer** (Giải khống chế): Bị choáng hay dính sát thương theo thời gian nhiều thì lên sớm, nhưng nhớ ghép lên Spellbreaker cho khỏi phí ô. Thắng nhiều hơn món cùng giá 1,6%.
- **Reactive Barrier** (Giải khống chế): Đối thủ có từ hai chiêu khống chế trở lên thì mua. Bị bắt là có lá chắn để sống, sau lên Indomitable.

</details>

## Ivy

Thắng chung **51.5%** (hạng 13/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **54.8%** số trận dùng build · thắng **52.4%** (+0.1 so với trung bình các lối) · 22 build, 386,263 trận

Món đặc trưng: **Superior Duration**, **Mystic Vulnerability**, **Diviner's Kevlar**, **Slowing Hex**

Kỹ năng: `1 1 3 3 2 3 4 2 1 2 4 4 4 3 1` · nâng tối đa 4. Tiếp Viện Không Quân → 3. Hóa Đá → 1. Gai Trói → 2. Liên Kết Dây Leo

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −2.1), Rebuttal (Δ −2.2), Capacitor (Δ −3.0), Knockdown (Δ −3.9), Disarming Hex (Δ −5.6), Counterspell (Δ −2.7), Bullet Resilience (Δ −4.5), Cursed Relic (Δ −6.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Golden Goose Egg (~6′, ⚠ Δ −1.6, bán sau) · Extra Regen (~6′, ⚠ Δ −1.6, bán sau) · Extra Charge (~10′) · Mystic Expansion (~14′, phù phép 1) · Extra Spirit (~16′, Δ +1.6) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Golden Goose Egg, Extra Charge, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Slowing Hex (~18′) · Bullet Resist Shredder (~19′) · Mystic Slow (~19′) · Improved Spirit (~20′) · Mystic Vulnerability (~21′, Δ +2.3) · Duration Extender (~21′, Δ +2.1) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~16′) → Improved Spirit (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′, Δ +1.5) · Superior Duration (~30′, Δ +3.5) · Scourge (~35′, Δ +6.5) · Spirit Burn (~39′, Δ +5.4) · Diviner's Kevlar (~39′, Δ +6.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~30′), Mystic Expansion (~14′) → Greater Expansion (~26′). Hết ô thì bán theo thứ tự: Golden Goose Egg, Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Torment Pulse (~25′, Δ +3.6) · Echo Shard (~36′, phù phép 3, Δ +2.4) · Mystic Reverb (~39′, phù phép 1, Δ +4.7) · Refresher (~41′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.9) · Healbane (~16′) · Toxic Bullets (~29′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spirit Resilience (~25′) · Spellbreaker (~36′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~15′) · Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~34′) · Debuff Reducer (~29′) · Dispel Magic (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Golden Goose Egg** (Đi đường (0–10′)): Mua ngay đầu để ăn hồn theo thời gian, chỉ cần đừng chết ở lane. Hết ô thì bán đầu tiên. Thường bán quanh phút 22. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cho lane khó, giúp trụ đến khi Gai Trói đủ mạnh. Cần chỗ thì bán trước. Thường bán quanh phút 32. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Extra Charge** (Đi đường (0–10′)): Thêm một bụi Gai Trói để dọn lính và farm rừng, cũng là thêm một lần trói người. Sau lên Rapid Recharge.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Gai Trói cho bụi gai trùm rộng, trói nhiều người và dọn lính gọn hơn. Sau lên Greater Expansion.
- **Extra Spirit** (Đi đường (0–10′)): Chút AP để gai đau hơn ở lane, góp vào mốc đồ phép lớn đầu tiên. Sau ghép lên Improved Spirit. Thắng nhiều hơn món cùng giá 1,6%.
- **Monster Rounds** (Đi rừng & lên tiền): Đồ tạm để đẩy lính và farm quái nhanh khi gai đang hồi. Gặp Rem thì càng nên có, hết ô thì bán. Thường bán quanh phút 31.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và khóa lướt của mục tiêu để nó không thoát khỏi bụi gai. Đối thủ ít cơ động thì để sau. Món riêng của lối AP, lối khác ít mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Gai và chiêu trúng là trừ kháng đạn, các tay súng trong đội bắn đau hơn. Rẻ mà có thêm AP.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là làm chậm, cả lướt trên không cũng bị. Dư ô thì lấy để giữ người trong vùng gai lâu hơn.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP rẻ cho mọi chiêu khi còn ô trống. Muốn khóa người sớm thì ưu tiên Slowing Hex trước.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Chiêu trúng là trừ kháng phép, gai và cú nện Hóa Đá đều đau hơn. Đội đã có người mua thì thôi. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào ult để câm lặng lâu hơn, hoặc vào Hóa Đá cho choáng đủ lâu mà nối đòn cận chiến nặng. Sau lên Superior Duration. Thắng nhiều hơn món cùng giá 2,1%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Chiêu nào cũng to ra. Gai trùm rộng, Hóa Đá và ult dễ trúng nhiều người cùng lúc. Thắng nhiều hơn món cùng giá 1,5%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Trói lâu, choáng lâu, câm lặng lâu hơn. Mỗi chiêu nằm lâu thì sát thương phép cũng dồn thêm. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Thả tuyến trước như Abrams, Mo & Krill xuống bằng ult rồi ném lên họ. Thiếu người thì tự dùng cho mình. Thắng nhiều hơn món cùng giá 6,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Bụi gai và cú nện dễ đủ ngưỡng kích nổ, vừa thêm sát thương vừa cắt hồi máu rất nặng. Mua khi đã đủ đồ hồi chiêu. Thắng nhiều hơn món cùng giá 5,4%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần Tiếp Viện Không Quân là có lá chắn và thêm AP, nổ chiêu ngay sau khi đáp đau hơn. Gần như trận nào cũng nên có. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,8%.
- **Torment Pulse** (Món mạnh thay thế): Đồ tùy chọn khi đối thủ nhiều tướng cận chiến như Billy, Calico. Đứng trong bụi gai của mình là cứ gây sát thương đều. Thắng nhiều hơn món cùng giá 3,6%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Hóa Đá để có thêm một lần nện choáng trong giao tranh. Thích hợp khi Mystic Reverb không hợp trận. Thắng nhiều hơn món cùng giá 2,4%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Gai Trói cho bụi gai làm chậm nặng hơn, kẻ địch khó thoát khỏi vùng sát thương. Thắng nhiều hơn món cùng giá 4,7%.
- **Refresher** (Món mạnh thay thế): Bấm khi giao tranh sắp nổ mà chiêu đang hồi. Có thêm một lượt ult câm lặng và một lượt trải gai. Thắng nhiều hơn món cùng giá 3,6%.
- **Crippling Headshot** (Chống hồi máu): Lối chiêu ít khi cần. Chỉ lấy khi gặp Victor hoặc đội hồi nhiều, tốc bắn của Ivy vẫn đủ để bắn đầu dính hiệu ứng. Thắng nhiều hơn món cùng giá 2,9%.
- **Healbane** (Chống hồi máu): Đi gank sớm mà gặp tướng hồi máu thì mua. Sát thương phép trúng là cắt hồi máu, cuối game cần ô thì bán.
- **Toxic Bullets** (Chống hồi máu): Bản chống hồi máu bằng súng, rẻ hơn Crippling Headshot. Lối AP chỉ mua khi đối thủ hồi quá nhiều.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Holliday, Paradox, Bebop thì lấy. Có lá chắn để vẫn còn kịp nổ chiêu.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều phép dồn thì gần như luôn cần. Xuống thấp máu là thêm kháng phép để Hóa Đá hồi lại.
- **Spellbreaker** (Kháng phép): Đỡ một cú phép lớn hoặc Tankbuster. Có thêm kháng hiệu ứng bất lợi khi bị khống chế nhiều. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua. Hóa Đá hồi máu nên dễ giữ trên ngưỡng để nhận chỉ số.
- **Juggernaut** (Kháng đạn): Gặp nhiều tay súng hoặc tướng làm chậm như Vyper thì lấy. Kháng đạn và chạy được để đặt gai đúng chỗ.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi và cho lá chắn, dùng cứu đồng đội hoặc tự cứu mình. Gặp Pocket là nên có.
- **Debuff Reducer** (Giải khống chế): Gặp ult khống chế như Holliday, Mo & Krill thì lên sớm. Ghép lên Spellbreaker hoặc Indomitable sau.
- **Dispel Magic** (Giải khống chế): Bị Infernus, Mirage hay Spirit Burn đốt chết liên tục thì mua. Bấm để xóa hiệu ứng rồi chạy.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **32.6%** số trận dùng build · thắng **52.2%** (−0.0 so với trung bình các lối) · 11 build, 229,899 trận

Món đặc trưng: **Juggernaut**, **Swift Striker**, **Battle Vest**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Plated Armor (Δ −5.3), Unstoppable (Δ −3.0), Metal Skin (Δ −11.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~2′) · Titanic Magazine (~6′) · Healing Rite (~9′) · Extra Health (~12′) · Sprint Boots (~15′) | Mua lần lượt từ trái sang phải. Healing Rite, Extra Health, Sprint Boots để trụ lane. Extended Magazine, Titanic Magazine để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~6′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~14′) · Rapid Rounds (~15′) · Swift Striker (~17′) · Healbane (~19′) · Bullet Lifesteal (~19′) · Bullet Resist Shredder (~20′) · Enduring Speed (~21′) · Healing Booster (~23′) · Weakening Headshot (~31′, Δ +3.2) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~15′) → Enduring Speed (~21′), Rapid Rounds (~15′) → Swift Striker (~17′). |
| Sức mạnh cuối trận (20′+) | Siphon Bullets (~28′) · Healing Tempo (~31′) · Juggernaut (~35′) · Crippling Headshot (~36′, Δ +2.9) · Silencer (~36′, Δ +2.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Healing Booster (~23′) → Healing Tempo (~31′), Enduring Speed (~21′) → Juggernaut (~35′), Weakening Headshot (~31′) → Crippling Headshot (~36′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Blood Tribute (~35′, Δ +4.8) · Spirit Burn (~36′, Δ +5.4) · Witchmail (~39′, Δ +3.0) · Frenzy (~41′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~28′) · Inhibitor (~36′) · Decay (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spirit Resilience (~24′) · Spellbreaker (~36′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Divine Barrier (~34′) · Debuff Reducer (~30′) · Dispel Magic (~23′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Ivy đầu game ít đạn. Thêm băng để dọn lính ở lane trong lúc lối Tank chưa có gì đánh, sau lên Titanic Magazine.
- **Titanic Magazine** (Đi đường (0–10′)): Băng to để tự đẩy lính, không phải xài chiêu. Lối Tank vẫn cần súng bắn đều khi đứng trước.
- **Healing Rite** (Đi đường (0–10′)): Hồi máu và chạy nhanh cho mình hoặc đồng đội cùng lane. Đứng trước lâu hơn mà không phải về nhà.
- **Extra Health** (Đi đường (0–10′)): Máu rẻ cho lane, Hóa Đá hồi theo máu tối đa nên càng nhiều máu càng hồi nhiều.
- **Sprint Boots** (Đi đường (0–10′)): Chạy nhanh để xoay lane hỗ trợ và chặn đường lui. Sau lên Enduring Speed rồi Juggernaut.
- **Monster Rounds** (Đi rừng & lên tiền): Đồ tạm để dọn lính và quái nhanh, dành thời gian lên đồ trâu. Hết ô thì bán đầu tiên. Thường bán quanh phút 32.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Kháng đạn đầu tiên của lối Tank. Hóa Đá hồi máu nên dễ giữ trên ngưỡng, vừa trâu vừa còn sát thương súng. Món riêng của lối Tank, lối khác ít mua.
- **Rapid Rounds** (Cốt lõi giữa trận (10–22′)): Tốc bắn rẻ, Liên Kết Dây Leo cho bắn khi chạy nên đứng trước vẫn cấu được. Sau lên Swift Striker.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn và chạy nhanh. Đứng trước giữ giao tranh mà vẫn bắn đủ đau để đối thủ không bỏ qua được. Món riêng của lối Tank, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đối thủ có tướng hồi máu thì mua sớm. Trúng là chúng hồi ít, giao tranh kéo dài thì phe bạn trâu hơn.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ súng, Liên Kết Dây Leo còn nhân bản lượng hồi. Đứng trước vừa bắn vừa hồi để trụ lâu.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Đạn và chiêu trúng là trừ kháng đạn cho cả đội. Bạn giữ giao tranh, đồng đội bắn vào dễ chết hơn.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Không bị làm chậm dễ, lao vào và rút ra đều chủ động. Sau lên Juggernaut.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Hóa Đá và Liên Kết Dây Leo đều hồi máu, có thêm Healing Booster thì lượt nào cũng hồi to hơn. Sau lên Healing Tempo.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Mảnh để lên Crippling Headshot. Có ô trống thì mua sẵn cho khỏi lỡ nhịp. Thắng nhiều hơn món cùng giá 3,2%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Đối thủ toàn tướng trâu nhiều máu thì chuyển sang. Càng đánh lâu càng ăn máu của chúng, bạn càng dày.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Mỗi lần hồi cho mình hay đồng đội là có thêm tốc bắn và chạy nhanh. Đứng trước hồi liên tục nên gần như lúc nào cũng có.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Món trâu chính cuối game. Kháng đạn và chống làm chậm, lao vào giữa đám tay súng mà vẫn đứng vững. Món riêng của lối Tank, lối khác ít mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Cuối game đối thủ đã nhiều kháng thì lấy. Bắn đầu là xé kháng và cắt hồi máu, cả đội ăn theo. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đối thủ nhiều phép như Lady Geist, Pocket thì lấy. Câm lặng chúng thì người đứng trước bớt bị nổ chiêu. Thắng nhiều hơn món cùng giá 2,8%.
- **Blood Tribute** (Món mạnh thay thế): Bật lên đổi máu lấy sát thương súng, kháng hiệu ứng và chạy nhanh. Lối Tank nhiều máu và Hóa Đá hồi lại nên chịu được. Thắng nhiều hơn món cùng giá 4,8%.
- **Spirit Burn** (Món mạnh thay thế): Cắt hồi máu cực nặng cho trận dài. Lối Tank chỉ đổi vào khi đã đủ đồ trâu mà đối thủ vẫn hồi quá nhiều. Thắng nhiều hơn món cùng giá 5,4%.
- **Witchmail** (Món mạnh thay thế): Bạn là người bị nhắm thì mua. Mỗi cú phép lớn trúng người là một chiêu hồi nhanh hơn, có khi là Hóa Đá. Thắng nhiều hơn món cùng giá 3,0%.
- **Frenzy** (Món mạnh thay thế): Đồ súng cuối game khi đã đủ trâu, giữ cho lối Tank vẫn có sát thương đáng sợ khi lao vào. Thắng nhiều hơn món cùng giá 4,2%.
- **Toxic Bullets** (Chống hồi máu): Bản chống hồi máu rẻ bằng súng. Tốc bắn từ Liên Kết Dây Leo đủ để dính lại khi bị giải.
- **Inhibitor** (Chống hồi máu): Đối thủ có carry như Victor thì mua. Bắn đều là chúng đánh nhẹ hơn và hồi ít hơn, người đứng trước đỡ khổ.
- **Decay** (Chống hồi máu): Ném lên tướng nhiều máu, ở lane thì ném lúc chúng ăn lính hồi máu. Đối thủ có Dispel thì phí.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Bebop, Paradox thì lấy. Lá chắn to giúp đứng trước không bị khóa chết.
- **Spirit Resilience** (Kháng phép): Đứng trước nên ăn chiêu nhiều nhất. Gặp đội phép thì gần như luôn mua, thấp máu là có thêm kháng phép.
- **Spellbreaker** (Kháng phép): Đỡ cú phép lớn hoặc Tankbuster nhắm vào tướng trâu. Thêm kháng hiệu ứng để bị khóa ít hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Divine Barrier** (Giải khống chế): Bấm cho đồng đội đang bị khống chế hoặc cho mình khi bị dí. Gặp Pocket thì nên có.
- **Debuff Reducer** (Giải khống chế): Gặp ult khống chế như Holliday, Mo & Krill thì mua. Ghép lên Spellbreaker hoặc Indomitable sau.
- **Dispel Magic** (Giải khống chế): Bị đốt dần bởi Infernus, Mirage hay Spirit Burn thì mua. Xóa hiệu ứng để tiếp tục đứng trước.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **11.6%** số trận dùng build · thắng **51.6%** (−0.6 so với trung bình các lối) · 5 build, 81,474 trận

Món đặc trưng: **Spellslinger**, **Lucky Shot**, **Weakening Headshot**, **Fleetfoot**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Plated Armor (Δ −5.3), Rebuttal (Δ −2.2), Return Fire (Δ −5.3), Vampiric Burst (Δ −4.0), Sharpshooter (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′) · Titanic Magazine (~7′) · Close Quarters (~7′, bán sau) · Headshot Booster (~15′) · High-Velocity Rounds (~20′) | Mua lần lượt từ trái sang phải. Extended Magazine, Titanic Magazine, Close Quarters, Headshot Booster, High-Velocity Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′) · Active Reload (~12′) · Rapid Rounds (~17′) · Fleetfoot (~18′) · Bullet Resist Shredder (~18′) · Healbane (~19′) · Swift Striker (~20′) · Weakening Headshot (~24′, Δ +3.2) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~17′) → Swift Striker (~20′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~31′, Δ +4.8) · Silencer (~34′, Δ +2.8) · Spellslinger (~35′, Δ +2.9) · Lucky Shot (~35′, Δ +2.6) · Crippling Headshot (~35′, Δ +2.9) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~24′) → Crippling Headshot (~35′). Hết ô thì bán theo thứ tự: Close Quarters, Monster Rounds. |
| Món mạnh thay thế | Heroic Aura (~24′, Δ +2.3) · Superior Duration (~27′, Δ +3.5) · Echo Shard (~29′, phù phép 3, Δ +2.4) · Spirit Burn (~36′, Δ +5.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′) · Inhibitor (~32′) · Decay (~17′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spirit Resilience (~26′) · Spellbreaker (~33′, ⚠ Δ −1.9) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) · Juggernaut (~35′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~36′) · Debuff Reducer (~28′) · Dispel Magic (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Điểm yếu lớn nhất của Ivy là ít đạn. Lối súng mua đầu tiên để cấu và dọn lính, sau lên Titanic Magazine.
- **Titanic Magazine** (Đi đường (0–10′)): Băng to là nền của lối xả đạn. Đổi máu bằng súng ở lane được, Tesla Bullets về sau cũng kích nhiều hơn.
- **Close Quarters** (Đi đường (0–10′)): Đứng gần là súng đau hơn, dùng để đổi máu ở lane. Đồ tạm, hết ô thì bán đầu tiên. Thường bán quanh phút 29.
- **Headshot Booster** (Đi đường (0–10′)): Bắn trúng đầu là ăn thêm một phát đau. Cấu ở lane, sau ghép lên Headhunter.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh, bắn tướng ở xa trúng hơn và ăn hồn ở lane dễ hơn.
- **Monster Rounds** (Đi rừng & lên tiền): Đồ tạm để farm lính và quái nhanh, giúp lên Tesla Bullets sớm. Hết ô thì bán. Thường bán quanh phút 30.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Món súng mạnh nhất giữa trận của Ivy. Tốc bắn cao nên giật điện liên tục, dọn rừng nhanh. Lane đang thua thì mua đồ khác trước.
- **Active Reload** (Cốt lõi giữa trận (10–22′)): Ivy nạp đạn nhanh nên canh nạp đúng nhịp dễ. Có tốc bắn, hút máu, chạy nhanh để xả tiếp, cuối game cần ô thì bán.
- **Rapid Rounds** (Cốt lõi giữa trận (10–22′)): Tốc bắn rẻ, Liên Kết Dây Leo cho bắn khi chạy nên vừa di chuyển vừa xả. Sau lên Swift Striker.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Món súng giúp di chuyển linh hoạt trong lúc xả đạn, giữ vị trí an toàn dễ hơn. Món riêng của lối Gun, lối khác ít mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Tesla Bullets kích liên tục nên trừ kháng đạn gần như lúc nào cũng có. Bạn và đồng đội đều bắn đau hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đi gank sớm sau Tesla gặp tướng hồi máu thì mua. Cuối game cần ô thì bán.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn rẻ cộng với tốc bắn từ Liên Kết Dây Leo, farm và xả đạn đều nhanh hơn.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Mảnh lên Crippling Headshot. Lối súng bắn đầu nhiều nên mua sớm cũng không phí. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,2%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên đổi máu lấy sát thương súng và chạy nhanh. Hóa Đá hồi máu nên bù lại được. Thắng nhiều hơn món cùng giá 4,8%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đối thủ nhiều phép như Lady Geist, Pocket thì lấy. Tốc bắn cao nên câm lặng chúng rất nhanh. Thắng nhiều hơn món cùng giá 2,8%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối game bấm chiêu và đồ liên tục nên giữ cộng dồn dễ. Đồ xa xỉ khi đã đủ đồ chính. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cứ vài viên lại có một viên gây thêm sát thương. Mua khi đối thủ chưa lên nhiều kháng đạn. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Bắn đầu là xé kháng và cắt hồi máu. Gặp Victor thì cứ bắn đầu lại sau khi hắn giải. Thắng nhiều hơn món cùng giá 2,9%.
- **Heroic Aura** (Món mạnh thay thế): Đội có carry súng khác thì mua để cả nhóm trâu hơn trước đạn, lính cũng đẩy lane mạnh hơn. Thắng nhiều hơn món cùng giá 2,3%.
- **Superior Duration** (Món mạnh thay thế): Lối súng ít cần, chỉ đổi vào để chiêu khống chế của Ivy giữ người lâu hơn cho cả đội xả. Thắng nhiều hơn món cùng giá 3,5%.
- **Echo Shard** (Món mạnh thay thế): Đồ phép thay thế khi muốn dùng một chiêu quan trọng thêm lần nữa trong giao tranh. Thắng nhiều hơn món cùng giá 2,4%.
- **Spirit Burn** (Món mạnh thay thế): Lối súng hiếm khi cần. Chỉ lấy khi cần cắt hồi máu thật nặng mà các món súng chưa đủ. Thắng nhiều hơn món cùng giá 5,4%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu bằng đạn, rẻ hơn Crippling Headshot. Tốc bắn cao nên dính lại nhanh khi bị giải.
- **Inhibitor** (Chống hồi máu): Gặp carry như Victor thì lấy. Xả đạn đều là chúng đánh nhẹ hơn và hồi ít hơn.
- **Decay** (Chống hồi máu): Ném lên tướng nhiều máu khi cần thêm chống hồi máu. Đối thủ có Dispel thì bỏ qua.
- **Indomitable** (Kháng phép): Gặp tướng bắt lẻ như Mo & Krill, Holliday, Bebop thì lấy. Lá chắn giữ bạn sống đủ lâu để xả tiếp.
- **Spirit Resilience** (Kháng phép): Tay súng đứng sau mà vẫn bị phép dồn chết thì mua. Thấp máu là thêm kháng phép.
- **Spellbreaker** (Kháng phép): Đỡ một cú phép lớn cho tay súng mỏng máu. Thêm kháng hiệu ứng khi bị khống chế nhiều. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua. Vừa kháng đạn vừa thêm sát thương súng, Hóa Đá giúp giữ máu trên ngưỡng.
- **Juggernaut** (Kháng đạn): Gặp nhiều tay súng hoặc tướng làm chậm như Vyper thì lấy. Không bị dí chậm là giữ được tầm bắn.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng bất lợi và cho lá chắn để cứu đồng đội hoặc mình. Gặp Pocket là nên có.
- **Debuff Reducer** (Giải khống chế): Gặp ult khống chế như Holliday, Mo & Krill thì mua. Ghép lên Spellbreaker hoặc Indomitable sau.
- **Dispel Magic** (Giải khống chế): Bị hiệu ứng tích dần của Infernus, Mirage làm chết thì mua. Xóa hiệu ứng rồi tiếp tục bắn.

</details>

## Kelvin

Thắng chung **55.3%** (hạng 5/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **74.7%** số trận dùng build · thắng **56.3%** (−0.2 so với trung bình các lối) · 35 build, 429,683 trận

Món đặc trưng: **Mystic Reverb**, **Compress Cooldown**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Counterspell (Δ −4.5), Dispel Magic (Δ −2.8), Knockdown (Δ −7.6), Disarming Hex (Δ −12.4), Suppressor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~3′) · Extra Spirit (~5′) · Sprint Boots (~7′) · Mystic Burst (~11′) · Mystic Expansion (~14′, phù phép 3, Δ +1.5) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Extra Charge, Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~11′) · Improved Spirit (~15′) · Compress Cooldown (~18′, phù phép 4) · Duration Extender (~18′, phù phép 3, Δ +1.6) · Mystic Vulnerability (~19′) · Superior Cooldown (~22′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~18′) → Superior Cooldown (~22′), Extra Spirit (~5′) → Improved Spirit (~15′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Superior Duration (~25′, Δ +2.1) · Spirit Burn (~30′, Δ +2.8) · Mystic Reverb (~37′, phù phép 3, Δ +5.3) · Scourge (~41′, Δ +4.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~18′) → Superior Duration (~25′), Mystic Expansion (~14′) → Greater Expansion (~24′). |
| Món mạnh thay thế | Infuser (~37′, Δ +2.3) · Witchmail (~39′, Δ +5.0) · Indomitable (~39′, Δ +3.7) · Cheat Death (~45′, Δ +3.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~8′) · Juggernaut (~37′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~30′, Δ +2.2) · Debuff Reducer (~31′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một trái Lựu Đạn Băng ở lane. Bản AP ném nhiều là cấu nhiều, đồng đội cũng được hồi thêm. Sau lên Rapid Recharge.
- **Extra Spirit** (Đi đường (0–10′)): Lựu đạn đánh đau hơn và hồi nhiều hơn theo AP. Mảnh rẻ đầu game, sau ghép lên Improved Spirit.
- **Sprint Boots** (Đi đường (0–10′)): Kelvin rời đường băng là chạy chậm. Giày giúp đi lane và vào tầm ném lựu đạn nhanh hơn.
- **Mystic Burst** (Đi đường (0–10′)): Cứ vài giây trái lựu đạn kế tiếp lại đau hơn, cấu rẻ ở lane. Mua nếu định lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Bắc Cực cho tia dài hơn, kẻ lùi ra vẫn bị chiếu tiếp. Sau lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,5%.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp Seven hay Infernus ở lane thì mua sớm. Còn nhiều máu là có thêm AP và ném lựu đạn thường hơn.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP cho lựu đạn và tia, góp vào mốc đồ phép giữa trận.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lãnh Địa Băng Giá để dựng vòm thường hơn, giao tranh nào cũng có. Sau lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Tia Bắc Cực cho tia chiếu lâu hơn, làm chậm và giảm tốc bắn dồn sâu hơn. Sau lên Superior Duration. Thắng nhiều hơn món cùng giá 1,6%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Lựu đạn và tia dính lên mọi người nên trừ kháng phép cả đội đối thủ. Chiêu của bạn và đồng đội đều đau hơn.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Lối AP sống nhờ nổ chiêu liên tục. Nhiều lựu đạn, nhiều tia, đường băng và vòm cũng về sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mây lựu đạn rộng hơn, tia dài hơn, vòm to hơn. Một lượt chiêu trúng cả đội thay vì một người.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Tia chiếu lâu hơn nên sát thương dồn nhiều hơn, vòm và đường băng cũng đứng lâu hơn. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chiếu tia vài giây là nổ và thiêu đốt, đối thủ hồi kém hẳn. Món dồn sát thương cuối game của bản AP, thay cho Healbane. Thắng nhiều hơn món cùng giá 2,8%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tia Bắc Cực để chiêu làm chậm thêm, hút máu và lan đòn ra xung quanh. Kẻ bị chậm khó thoát khỏi tia. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,3%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Tự dùng khi đứng trong Lãnh Địa Băng Giá để đốt đối thủ xung quanh, hoặc ném cho tuyến trước. Thắng nhiều hơn món cùng giá 4,3%.
- **Infuser** (Món mạnh thay thế): Bật lên ngay trước khi chiếu Tia Bắc Cực để có thêm AP và hút máu phép, tia vừa đau vừa giúp trụ. Thắng nhiều hơn món cùng giá 2,3%.
- **Witchmail** (Món mạnh thay thế): Gặp phép đánh đều như Infernus, Shiv, Abrams thì mua. Ăn phép là hồi chiêu giảm, tia và đường băng nối nhau liên tục. Thắng nhiều hơn món cùng giá 5,0%.
- **Indomitable** (Món mạnh thay thế): Chiếu tia làm bạn chậm, dễ bị kéo hay choáng. Món này đỡ lần khống chế đầu tiên để tia chiếu hết. Thắng nhiều hơn món cùng giá 3,7%.
- **Cheat Death** (Món mạnh thay thế): Đồ cuối game. Kích hoạt rồi thì bật Tạo Đường Băng chạy ngay. Gặp tướng đuổi giỏi thì ít tác dụng. Thắng nhiều hơn món cùng giá 3,7%.
- **Healbane** (Chống hồi máu): Tia Bắc Cực dính liên tục nên cắt hồi máu rất lâu, gặp Abrams thì càng nên có. Lên Spirit Burn rồi thì bán.
- **Spellbreaker** (Kháng phép): Gặp combo phép dồn lớn như Paradox thì mua. Đòn lớn đầu tiên bị giảm, bạn còn sống để chiếu tia đáp trả.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua. Giữ máu cao là có kháng đạn và hồi ngoài giao tranh, hay đi chung Enchanter's Emblem.
- **Juggernaut** (Kháng đạn): Chiếu tia đứng chậm nên dễ bị carry súng nhắm. Món này giảm tốc bắn kẻ đánh bạn và chống chậm, gặp Vyper thì lấy.
- **Reactive Barrier** (Giải khống chế): Đối thủ nhiều choáng hay câm lặng thì mua. Bị khóa là có lá chắn, sau lên Indomitable. Thắng nhiều hơn món cùng giá 2,2%.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều khống chế hoặc đốt máu như Paradox, Lady Geist thì mua. Ghép lên Spellbreaker hoặc Unstoppable.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **17.8%** số trận dùng build · thắng **57.0%** (+0.6 so với trung bình các lối) · 3 build, 102,418 trận

Món đặc trưng: **Spirit Lifesteal**, **Healing Tempo**, **Scourge**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.1), Dispel Magic (Δ −2.8), Counterspell (Δ −4.5), Spirit Resilience (Δ −4.7), Bullet Resilience (Δ −7.6), Metal Skin (Δ −12.7), Divine Barrier (Δ −2.8), Plated Armor (Δ −5.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~2′) · Extra Spirit (~4′) · Extra Regen (~5′, ⚠ Δ −1.7, bán sau) · Mystic Expansion (~7′, phù phép 3, Δ +1.5) · Sprint Boots (~8′) | Mua lần lượt từ trái sang phải. Extra Regen, Sprint Boots để trụ lane. Extra Charge, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~12′) · Healbane (~15′) · Healing Booster (~18′, ⚠ Δ −1.9) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Spirit Lifesteal (~20′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~34′, Δ +2.8) · Infuser (~36′, Δ +2.3) · Healing Tempo (~36′) · Witchmail (~39′, Δ +5.0) · Scourge (~43′, Δ +4.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~20′) → Infuser (~36′), Healing Booster (~18′) → Healing Tempo (~36′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Superior Duration (~27′, Δ +2.1) · Indomitable (~38′, Δ +3.7) · Mystic Reverb (~39′, phù phép 3, Δ +5.3) · Diviner's Kevlar (~39′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~10′) · Juggernaut (~38′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~27′, Δ +2.2) · Debuff Reducer (~30′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Thêm một trái lựu đạn để hồi cho đồng đội cùng lane và làm chậm đối thủ. Lối Tank dùng nó để giữ lane hơn là cấu.
- **Extra Spirit** (Đi đường (0–10′)): Lượng hồi của Lựu Đạn Băng ăn theo AP. Lối Tank mua để mỗi trái hồi cho cả nhóm nhiều hơn.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cộng với lựu đạn để trụ lane bị ép. Đồ tạm, hết ô thì bán đầu tiên. Thường bán quanh phút 26. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Bắc Cực cho tia với xa hơn, đứng trước vẫn giữ được kẻ đang lùi. Thắng nhiều hơn món cùng giá 1,5%.
- **Sprint Boots** (Đi đường (0–10′)): Kelvin rời đường băng là chạy chậm. Giày giúp xoay lane hỗ trợ, sau lên Trophy Collector.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Lựu đạn hồi và làm chậm nên ăn hỗ trợ rất nhiều. Mỗi lần là cộng hồn, tốc chạy và tầm chiêu, mua sớm để lăn cầu tuyết.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp Seven hay Infernus thì lấy để có kháng phép. Đứng trước còn nhiều máu là chiêu về nhanh hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đối thủ hồi nhiều thì mua. Tia dính lâu nên cắt hồi máu suốt lúc bạn giữ giao tranh.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Lựu đạn và vòm hồi cho bạn nhiều hơn, đứng trước trụ lâu hơn. Sau lên Healing Tempo. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Tia Bắc Cực cho tia giữ người lâu hơn, càng chiếu lâu đối thủ càng chậm và bắn yếu. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 1,6%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng chiêu, tia dính lâu nên hồi đều khi đứng trước. Sau lên Infuser. Món riêng của lối Tank, lối khác ít mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Giữ chút sát thương cho lối Tank. Tia chiếu vài giây là nổ và cắt hồi máu nặng, đối thủ không đứng lì được. Thắng nhiều hơn món cùng giá 2,8%.
- **Infuser** (Sức mạnh cuối trận (20′+)): Bật trước khi chiếu tia để hút máu phép thật nhiều. Lối Tank dùng để đứng giữa giao tranh mà máu vẫn đầy. Thắng nhiều hơn món cùng giá 2,3%.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Mỗi lần lựu đạn hay vòm hồi cho đồng đội là họ có thêm chỉ số. Hợp Kelvin đứng trước bảo kê cả nhóm. Món riêng của lối Tank, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Bị phép nhắm nhiều như Infernus, Shiv thì mua. Ăn càng nhiều phép chiêu càng về sớm để giữ giao tranh. Thắng nhiều hơn món cùng giá 5,0%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Tự dùng khi đứng trong vòm để vừa trâu hơn vừa đốt kẻ xung quanh, hoặc ném cho một tuyến trước khác. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,3%.
- **Superior Duration** (Món mạnh thay thế): Vòm đứng lâu hơn, đường băng dài hơn. Đồng đội có thêm thời gian hồi máu trong vòm. Thắng nhiều hơn món cùng giá 2,1%.
- **Indomitable** (Món mạnh thay thế): Đứng trước chiếu tia rất dễ bị khóa. Món này đỡ một lần choáng hay câm lặng và có lá chắn. Thắng nhiều hơn món cùng giá 3,7%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tia Bắc Cực cho chậm thêm và hút máu, giữ người lại cho đội đánh. Thắng nhiều hơn món cùng giá 5,3%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần dựng vòm là có lá chắn và AP, lao vào dựng vòm cho đội trâu hơn. Không bắt buộc. Thắng nhiều hơn món cùng giá 4,2%.
- **Spellbreaker** (Kháng phép): Gặp combo phép lớn như Paradox thì mua. Đứng trước mà ăn trọn đòn đầu là mất người giữ giao tranh.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua. Giữ máu cao là kháng đạn và hồi ngoài giao tranh.
- **Juggernaut** (Kháng đạn): Đứng trước chiếu tia thì carry súng dồn vào bạn. Món này giảm tốc bắn của chúng và chống chậm, gặp Vyper thì lấy.
- **Reactive Barrier** (Giải khống chế): Đối thủ nhiều khống chế thì mua. Bị khóa là có lá chắn, sau lên Indomitable. Thắng nhiều hơn món cùng giá 2,2%.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều khống chế hoặc đốt máu như Paradox, Lady Geist thì mua. Ghép lên Spellbreaker sau.

</details>

## Lash

Thắng chung **51.5%** (hạng 12/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **78.0%** số trận dùng build · thắng **51.0%** (−0.4 so với trung bình các lối) · 32 build, 955,919 trận

Kỹ năng: `3 3 1 2 3 1 4 2 1 1 4 4 4 3 2` · nâng tối đa 1. Đạp Xuống Đất → 4. Cú Quật Tử Thần → 3. Quất Roi → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Refresher (Δ −3.4), Transcendent Cooldown (Δ −2.0), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Extra Spirit (~5′) · Extra Charge (~9′) · Extra Stamina (~12′) · Mystic Expansion (~13′, phù phép 4) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Mystic Burst, Extra Spirit, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~9′, phù phép 3) · Cold Front (~10′) · Improved Spirit (~11′) · Enchanter's Emblem (~16′) · Stamina Mastery (~19′) · Tankbuster (~20′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~20′), Extra Spirit (~5′) → Improved Spirit (~11′), Extra Stamina (~12′) → Stamina Mastery (~19′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Spirit Burn (~31′, Δ +2.5) · Magic Carpet (~33′, Δ +7.6) · Mystic Reverb (~34′, phù phép 1, Δ +3.7) · Silencer (~43′, Δ +6.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~13′) → Greater Expansion (~24′). |
| Món mạnh thay thế | Spellslinger (~37′, Δ +9.5) · Crippling Headshot (~40′, Δ +4.6) · Escalating Exposure (~42′, Δ +3.8) · Diviner's Kevlar (~43′, Δ +4.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~15′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′, Δ +2.1) · Spellbreaker (~38′) · Counterspell (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~31′, Δ +2.9) · Unstoppable (~36′) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Món đầu tiên của lối dậm. Đạp Xuống Đất từ mái nhà hay Quất Roi trúng mạnh là ăn thêm một cục sát thương, sau lên Tankbuster.
- **Extra Spirit** (Đi đường (0–10′)): Mỗi cú dậm và roi đều đau hơn, roi cũng hồi nhiều hơn. Lane dễ thở hơn, sau lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Móc Kéo. Móc làm mới nhảy trên không nên bay cao gấp đôi, cú dậm xuống nổ to hơn.
- **Extra Stamina** (Đi đường (0–10′)): Càng bay cao cú dậm càng đau. Thêm một lượt lướt để lên cao, sau ghép Stamina Mastery.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Cú Quật Tử Thần cho tầm túm rộng hơn, một ult quật được nhiều người. Cố có trước trận tranh Rift. Sau này lên Greater Expansion.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Quất Roi. Roi đau hơn nên hồi nhiều hơn, dùng xong là đầy đạn để bắn trong lúc roi hồi.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thả luồng băng ngay sau cú dậm để làm chậm, đối thủ khó thoát trước khi roi kịp hồi. Sau lên Arctic Blast.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Dậm và roi là gần hết sát thương, cả hai đều ăn AP. Mua sau Quicksilver Reload để chạm mốc đồ phép.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp đội nhiều phép thì mua để có kháng phép. Giữ máu cao là thêm AP và giảm hồi chiêu.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Nhảy ba lần, bay lên cao dậm xuống dễ hơn hẳn. Không đi Majestic Leap thì lấy món này.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Món dồn sát thương chính của bản AP. Gặp Abrams, Mo & Krill, Bebop nhiều máu thì càng đau.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Ult túm rộng hơn, cú dậm lan rộng hơn, Spirit Burn dễ dính nhiều người.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu kèm nổ sát thương. Chọn giữa món này và Mystic Reverb, đối thủ hồi nhiều thì nghiêng về món này. Thắng nhiều hơn món cùng giá 2,5%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Dư ô thì lấy, bay lên rồi dậm xuống từ chỗ không ai ngờ. Chỉ mua sau món lớn đầu tiên. Thắng nhiều hơn món cùng giá 7,6%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Đạp Xuống Đất để cú dậm nổ thêm một đợt to. Phải dậm trúng mới ăn nên tùy trận. Thắng nhiều hơn món cùng giá 3,7%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Gặp đội nhiều phép thì bắn cho chúng câm lặng. Chúng ra chiêu ít đi, bạn bay vào dậm an toàn hơn. Thắng nhiều hơn món cùng giá 6,7%.
- **Spellslinger** (Món mạnh thay thế): Lash ra chiêu liên tục nên cộng dồn dễ. Đối thủ ít hồi máu thì món này cho nhiều sát thương hơn Spirit Burn. Thắng nhiều hơn món cùng giá 9,5%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu trước khi dậm để trừ kháng phép, cú dậm đau hơn. Gặp Victor, Yamato hay đội nhiều kháng thì lấy. Thắng nhiều hơn món cùng giá 4,6%.
- **Escalating Exposure** (Món mạnh thay thế): Mỗi lần gây sát thương phép là mục tiêu ăn chiêu của bạn đau hơn. Hợp combo dậm, roi, ult liên tục lên một người. Thắng nhiều hơn món cùng giá 3,8%.
- **Diviner's Kevlar** (Món mạnh thay thế): Hay bị dồn chết lúc đang vận ult thì mua để có lá chắn. Đồ rất cuối game. Thắng nhiều hơn món cùng giá 4,7%.
- **Healbane** (Chống hồi máu): Gặp lane hồi máu mạnh thì mua ngay. Mỗi cú dậm và roi đều cắt hồi, có Spirit Burn rồi thì bán.
- **Indomitable** (Kháng phép): Cú Quật Tử Thần cần vận trọn. Món này giải lần choáng hay câm lặng đầu, hợp khi đối thủ ít khống chế. Thắng nhiều hơn món cùng giá 2,1%.
- **Spellbreaker** (Kháng phép): Gặp phép dồn có thể bắn rơi bạn giữa trời như Pocket hay Dynamo thì mua. Cú lớn đầu tiên bị giảm hẳn.
- **Counterspell** (Kháng phép): Rất tùy trận, dùng để chặn ult như Drifter hay Apollo. Đa số trận Unstoppable tốt hơn.
- **Debuff Reducer** (Giải khống chế): Gặp Holliday, Mo & Krill, Pocket thì mua. Ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,9%.
- **Unstoppable** (Giải khống chế): Gần như bắt buộc ở món lớn thứ hai. Bấm ngay trước khi ult để không ai cắt được, nhất là khi đối thủ có Phantom Punch hay nhiều Knockdown.
- **Reactive Barrier** (Giải khống chế): Gặp choáng ở lane như Bebop, Haze thì mua. Bị khóa là có lá chắn, sau lên Indomitable.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **19.2%** số trận dùng build · thắng **53.2%** (+1.8 so với trung bình các lối) · 4 build, 234,749 trận

Món đặc trưng: **Indomitable**, **Divine Barrier**, **Siphon Bullets**, **Magic Carpet**

Kỹ năng: `1 1 3 3 2 3 4 1 1 3 2 4 4 4 2` · nâng tối đa 1. Đạp Xuống Đất → 3. Quất Roi → 4. Cú Quật Tử Thần → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Refresher (Δ −3.4), Bullet Resilience (Δ −4.8), Plated Armor (Δ −4.1), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Healing Rite (~6′, bán sau) · Extra Charge (~7′) · Extra Spirit (~7′) · Extra Stamina (~12′) · Grit (~18′, Δ +1.8) | Mua lần lượt từ trái sang phải. Healing Rite, Extra Stamina, Grit để trụ lane. Mystic Burst, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~9′) · Healbane (~13′) · Mystic Expansion (~13′, phù phép 4) · Enchanter's Emblem (~15′) · Tankbuster (~18′) · Stamina Mastery (~18′) · Greater Expansion (~21′) · Reactive Barrier (~27′) · Guardian Ward (~33′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~12′) → Stamina Mastery (~18′), Mystic Expansion (~13′) → Greater Expansion (~21′), Mystic Burst (~3′) → Tankbuster (~18′), Extra Spirit (~7′) → Improved Spirit (~9′). |
| Sức mạnh cuối trận (20′+) | Mystic Reverb (~31′, phù phép 1, Δ +3.7) · Magic Carpet (~34′, Δ +7.6) · Indomitable (~37′, Δ +2.1) · Siphon Bullets (~38′, Δ +1.6) · Divine Barrier (~41′, Δ +3.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~33′) → Divine Barrier (~41′), Reactive Barrier (~27′) → Indomitable (~37′). Hết ô thì bán theo thứ tự: Healing Rite. |
| Món mạnh thay thế | Spirit Burn (~34′, Δ +2.5) · Crippling Headshot (~36′, Δ +4.6) · Witchmail (~40′, Δ +3.9) · Diviner's Kevlar (~44′, Δ +4.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~29′) · Spirit Resilience (~32′, ⚠ Δ −1.7) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.9) · Unstoppable (~35′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đồ lane rẻ để cú dậm và roi đẩy lính, cấu máu. Lối Tank vẫn giữ để lên Tankbuster cho có sát thương khi lao vào.
- **Healing Rite** (Đi đường (0–10′)): Hồi máu và chạy nhanh để trụ lane không phải về nhà. Đồ tạm, hết ô thì bán đầu tiên. Thường bán quanh phút 26.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Móc Kéo để bay vào hoặc thoát ra. Lối Tank cần nó để chủ động mở giao tranh.
- **Extra Spirit** (Đi đường (0–10′)): Quất Roi hồi máu theo sát thương, có AP thì roi hồi nhiều hơn. Giúp Lash Tank trụ lane, sau lên Improved Spirit.
- **Extra Stamina** (Đi đường (0–10′)): Thêm lượt lướt để lên cao lao xuống mở giao tranh. Sau ghép Stamina Mastery.
- **Grit** (Đi đường (0–10′)): Bật lá chắn ngay trước khi lao vào dậm để đối thủ không phạt lại kịp. Sau lên Reactive Barrier hoặc Guardian Ward. Thắng nhiều hơn món cùng giá 1,8%.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Roi càng đau càng hồi nhiều. Lối Tank lấy để đứng giữa giao tranh mà vẫn tự hồi được.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu mạnh thì mua ngay. Mỗi cú dậm và roi đều cắt hồi của đối thủ.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cú Quật Tử Thần cho tầm túm rộng hơn. Bạn mở giao tranh, túm được càng nhiều người đội càng dễ đánh. Sau này lên Greater Expansion.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Đứng trước thì ăn phép nhiều, món này cho kháng phép. Giữ máu cao là chiêu về nhanh hơn.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữ sát thương cho lối Tank. Lao vào dậm trúng tướng nhiều máu vẫn để lại một cục đau, chúng không bỏ qua bạn được.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Nhảy ba lần, bay vào bay ra giữa giao tranh dễ hơn. Lash Tank sống nhờ chủ động vị trí.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Ult túm rộng hơn, cú dậm lan rộng hơn. Mỗi lần mở giao tranh khóa được nhiều người hơn.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Lao vào trước là bị khống chế đầu tiên. Món này cho lá chắn khi bị khóa, sau lên Indomitable.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn và chạy nhanh cho mình hoặc đồng đội đang bị dí. Sau lên Divine Barrier.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Đạp Xuống Đất cho cú dậm mở giao tranh nổ thêm một đợt. Lối Tank chỉ đổi vào khi đã đủ trâu. Thắng nhiều hơn món cùng giá 3,7%.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay vào giữa giao tranh, miễn làm chậm khi đang bay rồi dậm xuống mở màn. Lấy khi đã có đủ đồ trâu chính. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 7,6%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Món giải khống chế chính của lối Tank. Lao vào vận ult mà bị choáng hay câm lặng là món này gỡ lần đầu. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,1%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Đánh càng lâu càng hút máu của đối thủ cho mình, càng đứng trước càng dày. Hợp khi đối thủ nhiều tướng trâu. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Xóa hiệu ứng bất lợi cho mình hoặc đồng đội, kèm lá chắn. Bạn đứng trước bảo kê luôn cả người phía sau. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Món mạnh thay thế): Đổi vào khi đối thủ hồi quá nhiều. Cú dậm và roi đủ ngưỡng để nổ và cắt hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Crippling Headshot** (Món mạnh thay thế): Đối thủ nhiều kháng như Victor, Yamato thì đổi vào. Bắn đầu trước khi dậm để cả đội đánh đau hơn. Thắng nhiều hơn món cùng giá 4,6%.
- **Witchmail** (Món mạnh thay thế): Lash hồi chiêu ngắn, ăn phép là có chiêu sớm hơn. Gặp đội nhiều phép như Seven thì đứng trước càng ăn lợi. Thắng nhiều hơn món cùng giá 3,9%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần ult là có lá chắn. Đồ rất cuối game cho Lash hay bị dồn chết lúc đang quật. Thắng nhiều hơn món cùng giá 4,7%.
- **Spellbreaker** (Kháng phép): Gặp phép dồn như Pocket, Dynamo thì mua. Cú lớn đầu tiên bị giảm, bạn không rơi giữa trời.
- **Counterspell** (Kháng phép): Rất tùy trận, dùng chặn ult như Drifter hay Apollo khi đang đứng trước. Thường Unstoppable tốt hơn.
- **Spirit Resilience** (Kháng phép): Chỉ mua được một món kháng phép thì chọn món này. Đứng trước thấp máu là thêm kháng phép để rút. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Holliday, Mo & Krill, Pocket thì mua. Ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,9%.
- **Unstoppable** (Giải khống chế): Đối thủ khống chế quá nhiều như Abrams có Phantom Punch, nhiều Knockdown thì lấy. Bấm trước khi lao vào ult.
- **Dispel Magic** (Giải khống chế): Gặp Knockdown, Infernus hay bom của Bebop thì mua. Bấm xóa hiệu ứng để tiếp tục giữ giao tranh.

</details>

## McGinnis

Thắng chung **50.4%** (hạng 18/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **81.6%** số trận dùng build · thắng **52.5%** (+0.8 so với trung bình các lối) · 27 build, 391,038 trận

Món đặc trưng: **Superior Cooldown**, **Mystic Vulnerability**, **Greater Expansion**, **Escalating Exposure**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~5′) · Mystic Regeneration (~8′) · Extra Stamina (~8′) · Mystic Expansion (~9′, phù phép 1, Δ +1.7) · Extra Spirit (~10′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Extra Charge, Mystic Regeneration, Mystic Expansion, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~14′, phù phép 4) · Mystic Vulnerability (~16′) · Mystic Slow (~16′, Δ +1.8) · Healbane (~20′) · Superior Cooldown (~21′) · Greater Expansion (~21′, Δ +1.6) · Duration Extender (~25′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~14′) → Superior Cooldown (~21′), Mystic Expansion (~9′) → Greater Expansion (~21′). |
| Sức mạnh cuối trận (20′+) | Escalating Exposure (~27′) · Superior Duration (~28′, Δ +3.2) · Spirit Burn (~33′, Δ +3.7) · Lightning Scroll (~35′, Δ +1.8) · Refresher (~39′, Δ +3.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~25′) → Superior Duration (~28′), Mystic Slow (~16′) → Lightning Scroll (~35′), Mystic Vulnerability (~16′) → Escalating Exposure (~27′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Magic Carpet (~36′, Δ +2.9) · Indomitable (~39′, Δ +2.9) · Mystic Reverb (~39′, phù phép 1, Δ +3.2) · Ethereal Shift (~42′, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~36′, ⚠ Δ −1.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng đạn | Juggernaut (~39′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′, Δ +2.4) · Unstoppable (~37′, Δ +2.5) · Reactive Barrier (~29′, Δ +2.4) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Lúc nào cũng có thêm một Trụ Súng Tí Hon sẵn. Bản AP dồn trụ để ép tướng và Guardian đối thủ, sau lên Rapid Recharge.
- **Mystic Regeneration** (Đi đường (0–10′)): Trụ bắn trúng tướng là bạn hồi máu, trúng nhiều tướng hồi càng nhiều. Giúp đứng lane lâu hơn.
- **Extra Stamina** (Đi đường (0–10′)): McGinnis chỉ có 2 thanh thể lực, thêm một lượt lướt là khác hẳn ở lane. Chạy thoát kẻ lao vào.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Trụ Súng Tí Hon cho trụ bắn xa hơn, đặt ở chỗ an toàn vẫn với tới. Sau lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,7%.
- **Extra Spirit** (Đi đường (0–10′)): Trụ bắn đau hơn, tường nổ mạnh hơn. Đầu game chưa thấy rõ, sang giữa trận mới thấy, sau ghép Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Trụ đánh lính yếu nên cần món này để dọn lane nhanh đầu game. Đồ tạm, hết ô thì bán. Thường bán quanh phút 30.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Loạt Pháo Oanh Tạc để ult thường hơn. Mua ngay sau khi vừa ult, đang hồi thì không giảm. Sau lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đạn trụ là sát thương phép nên kháng phép đối thủ luôn bị trừ, cả đội ăn theo. Món chính của bản trụ, sau lên Escalating Exposure. Món riêng của lối AP, lối khác ít mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Trụ và tường làm chậm mọi người trúng phải, kẻ lao vào khó tới được bạn. Sau lên Lightning Scroll. Thắng nhiều hơn món cùng giá 1,8%.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Trụ, tường và ult bắn đều nên cắt hồi máu suốt. Gặp Victor, Geist hay đồ hút máu mà đội chưa ai có thì mua sớm.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Nhiều trụ, nhiều tường, nhiều Trụ Y Tế hơn. Đánh boss giữa hoặc thủ nhà là thấy ngay. Món riêng của lối AP, lối khác ít mua.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Tường dài hơn, hồi máu rộng hơn, ult phủ rộng hơn, trụ bắn xa hơn. Đối thủ khó nhảy ra khỏi vùng pháo. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Loạt Pháo Oanh Tạc cho bắn lâu hơn. Đi cùng Unstoppable để cả lượt ult không bị ngắt. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,8%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Trụ bắn đều nên cộng dồn khuếch đại phép rất nhanh, mọi chiêu sau đó lên mục tiêu đều đau hơn. Món riêng của lối AP, lối khác ít mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Trụ đứng gần như mãi nên dễ có nhiều trụ cùng lúc. Ult, tường, Trụ Y Tế và cả Unstoppable đều kéo dài. Thắng nhiều hơn món cùng giá 3,2%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Có hai trụ trên sân là kích nổ trong chớp mắt, đốt và cắt hồi máu cả đám. Lấy khi đối thủ hồi nhiều mà không có đồ giải. Thắng nhiều hơn món cùng giá 3,7%.
- **Lightning Scroll** (Sức mạnh cuối trận (20′+)): Ai trúng Loạt Pháo Oanh Tạc là bị chậm rồi choáng, không chạy ra được. Hợp nhất khi đối thủ có ult phải vận như Dynamo, Haze. Thắng nhiều hơn món cùng giá 1,8%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Đồ xa xỉ cuối game. Đặt hết trụ, Trụ Y Tế và ult rồi bấm để có thêm một lượt khi đang phá hoặc thủ nhà. Thắng nhiều hơn món cùng giá 3,7%.
- **Magic Carpet** (Món mạnh thay thế): Đồ chạy bản đồ, đang bay thì miễn làm chậm. Bản trụ dùng để xoay nhanh tới chỗ cần đặt trụ. Thắng nhiều hơn món cùng giá 2,9%.
- **Indomitable** (Món mạnh thay thế): Giải lần choáng đầu từ ult của Rem, Lash, Mina hay móc của Bebop để kịp dựng tường. Chọn một trong món này hoặc Unstoppable. Thắng nhiều hơn món cùng giá 2,9%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Trụ Súng Tí Hon cho trụ đánh mạnh hơn. Đổi vào khi đã đủ đồ hồi chiêu. Thắng nhiều hơn món cùng giá 3,2%.
- **Ethereal Shift** (Món mạnh thay thế): Nút hoảng loạn. Bị lao vào thì bấm để miễn sát thương ngắn, đợi trụ và đồng đội xử lý. Thắng nhiều hơn món cùng giá 3,4%.
- **Crippling Headshot** (Chống hồi máu): Đội chưa ai có thì lấy. Trừ kháng cho súng và trụ, lại cắt hồi máu cho đối thủ hồi nhiều. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Gặp Haze, Wraith hay tướng cận chiến dí bạn thì lấy. Chúng bắn bạn sẽ bị giảm tốc bắn, bạn cũng bớt bị làm chậm.
- **Debuff Reducer** (Giải khống chế): Mảnh lên Unstoppable. Mua sớm thì bị Lash ult vẫn kịp dựng tường, đỡ cả sát thương theo thời gian. Thắng nhiều hơn món cùng giá 2,4%.
- **Unstoppable** (Giải khống chế): Luôn bật trước khi ult để không bị choáng ngắt. Gặp đội lao vào như Shiv, Abrams, Lash thì bật rồi đánh cạnh trụ. Thắng nhiều hơn món cùng giá 2,5%.
- **Reactive Barrier** (Giải khống chế): Đối thủ nhiều choáng thì mua. Bị khóa là có lá chắn, sau lên Indomitable. Thắng nhiều hơn món cùng giá 2,4%.

</details>

### 2. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **8.9%** số trận dùng build · thắng **46.8%** (−4.8 so với trung bình các lối) · 4 build, 42,647 trận

Món đặc trưng: **Crippling Headshot**, **Enduring Speed**, **Weakening Headshot**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

Đã loại (nhiều build có nhưng thắng kém): Extended Magazine (Δ −4.6), Rapid Rounds (Δ −3.7), Swift Striker (Δ −4.7), Quicksilver Reload (Δ −3.0), Battle Vest (Δ −4.0), Fleetfoot (Δ −3.1), Bullet Lifesteal (Δ −4.9), Vampiric Burst (Δ −5.7), Split Shot (Δ −2.7), Mercurial Magnum (Δ −3.2), Spirit Resilience (Δ −2.7), Escalating Resilience (Δ −3.4), Slowing Hex (Δ −3.7), Slowing Bullets (Δ −6.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Intensifying Magazine (~7′, ⚠ Δ −1.8) · Extra Charge (~8′) · Mystic Expansion (~13′, phù phép 2, Δ +1.7) · Sprint Boots (~13′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Intensifying Magazine, Extra Charge, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~15′) · Enduring Speed (~16′) · Compress Cooldown (~17′, phù phép 4) · Mystic Vulnerability (~17′) · Weakening Headshot (~27′) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~13′) → Enduring Speed (~16′). |
| Sức mạnh cuối trận (20′+) | Heroic Aura (~24′, Δ +2.0) · Blood Tribute (~26′) · Stamina Mastery (~27′, Δ +1.9) · Crippling Headshot (~34′, ⚠ Δ −1.5) · Spirit Burn (~34′, Δ +3.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~27′) → Crippling Headshot (~34′), Extra Stamina (~15′) → Stamina Mastery (~27′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Superior Duration (~29′, Δ +3.2) · Indomitable (~37′, Δ +2.9) · Unstoppable (~38′, Δ +2.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~20′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng đạn | Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.4) · Reactive Barrier (~26′, Δ +2.4) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Intensifying Magazine** (Đi đường (0–10′)): Món súng mạnh nhất cho McGinnis. Súng của bà vốn bắn càng lâu càng nhanh nên đoạn tăng dần không thành vấn đề, đánh lính, tướng, Guardian đều đau. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Extra Charge** (Đi đường (0–10′)): Thêm một trụ để đặt cạnh mình khi xả đạn, có trụ bắn phụ và giữ lane đỡ hơn.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Trụ Y Tế cho vùng hồi máu rộng hơn, đứng xả đạn cạnh đồng đội đều được hồi. Thắng nhiều hơn món cùng giá 1,7%.
- **Sprint Boots** (Đi đường (0–10′)): McGinnis chậm và hay bị dí. Đi lane đôi thì giữ để lên Enduring Speed, lane đơn thì lên Trophy Collector.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh để lên đồ súng sớm. Đồ tạm, hết ô thì bán đầu tiên. Thường bán quanh phút 27.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Chỉ có 2 thanh thể lực nên thêm lượt lướt rất quý cho tay súng đứng sau. Sau lên Stamina Mastery.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm để không bị kẹt xa trụ khi đang xả đạn. Bị dí là vẫn lùi về vị trí an toàn được. Món riêng của lối Gun, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Loạt Pháo Oanh Tạc để có ult thường hơn. Lối súng vẫn cần ult để ép đối thủ ra khỏi chỗ núp.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đạn trụ trừ kháng phép đều, đồng đội đánh phép ăn theo. Lối súng mua khi đội có nhiều sát thương phép.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giờ bắn gì cũng trừ kháng đạn, súng của bạn và đồng đội đều đau hơn. Sau lên Crippling Headshot. Món riêng của lối Gun, lối khác ít mua.
- **Heroic Aura** (Sức mạnh cuối trận (20′+)): Tăng kháng đạn và tốc bắn cho đồng đội lẫn trụ, đẩy mục tiêu cực nhanh. Hay bị nhắm thì mua Stamina Mastery trước. Thắng nhiều hơn món cùng giá 2,0%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên đổi máu lấy sát thương súng, kháng hiệu ứng và chạy nhanh. Đỡ được choáng dài như cú lao của Abrams.
- **Stamina Mastery** (Sức mạnh cuối trận (20′+)): Kẻ lao vào rất thích bắt McGinnis. Thêm lượt lướt để leo nhà, đổi chỗ đứng mà xả đạn tiếp. Thắng nhiều hơn món cùng giá 1,9%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Món chính cuối trận của lối súng. Bắn trúng đầu là xé kháng và cắt hồi máu, súng lẫn trụ đều đau hơn. Món riêng của lối Gun, lối khác ít mua. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Lối súng ít khi cần. Chỉ lấy khi đối thủ hồi quá nhiều, có hai trụ trên sân là kích nổ nhanh. Thắng nhiều hơn món cùng giá 3,7%.
- **Superior Duration** (Món mạnh thay thế): Trụ đứng lâu hơn để bắn phụ cho bạn, Unstoppable cũng kéo dài. Đổi vào khi dư tiền. Thắng nhiều hơn món cùng giá 3,2%.
- **Indomitable** (Món mạnh thay thế): Gặp nhiều chiêu bắt lẻ như ult của Lash, Mina hay móc của Bebop thì lấy. Đỡ lần choáng đầu để còn chạy. Thắng nhiều hơn món cùng giá 2,9%.
- **Unstoppable** (Món mạnh thay thế): Gặp đội lao vào như Shiv, Abrams, Lash thì lấy. Bật lên rồi đứng cạnh trụ mà bắn tiếp. Thắng nhiều hơn món cùng giá 2,5%.
- **Healbane** (Chống hồi máu): Đối thủ có tướng hồi máu mà đội chưa ai có thì mua. Trụ bắn đều nên cắt hồi gần như liên tục.
- **Juggernaut** (Kháng đạn): Gặp Haze, Wraith hay tướng cận chiến thì lấy. Kẻ bắn bạn bị giảm tốc bắn, bạn không bị làm chậm dễ.
- **Debuff Reducer** (Giải khống chế): Mảnh lên Unstoppable. Gặp nhiều khống chế hay sát thương theo thời gian thì mua sớm. Thắng nhiều hơn món cùng giá 2,4%.
- **Reactive Barrier** (Giải khống chế): Đối thủ nhiều choáng thì mua. Bị khóa là có lá chắn, tay súng mỏng máu sống thêm được một nhịp. Sau này lên Indomitable. Thắng nhiều hơn món cùng giá 2,4%.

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
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Mystic Expansion (~8′, phù phép 1) · Quicksilver Reload (~8′, phù phép 1) · Extra Stamina (~10′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Extra Spirit, Mystic Burst, Mystic Expansion, Quicksilver Reload để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~8′) · Stamina Mastery (~15′) · Tankbuster (~16′) · Compress Cooldown (~19′, phù phép 2) · Spirit Sap (~21′) · Superior Cooldown (~22′) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~19′) → Superior Cooldown (~22′), Mystic Burst (~4′) → Tankbuster (~16′), Extra Spirit (~2′) → Improved Spirit (~8′), Extra Stamina (~10′) → Stamina Mastery (~15′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~27′) · Greater Expansion (~28′, Δ +1.5) · Ethereal Shift (~34′, Δ +4.1) · Diviner's Kevlar (~39′, Δ +5.5) · Cheat Death (~39′, Δ +6.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~8′) → Greater Expansion (~28′). |
| Món mạnh thay thế | Spiritual Overflow (~35′, Δ +3.0) · Spellslinger (~41′, Δ +6.3) · Escalating Exposure (~41′, Δ +2.6) · Lightning Scroll (~41′, Δ +2.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~43′, Δ +3.3) · Toxic Bullets (~29′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spellbreaker (~39′) · Spirit Shielding (~20′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~21′) · Dispel Magic (~26′) · Debuff Reducer (~32′, Δ +1.7) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Món mua đầu tiên. Cú chém dù và vết cắn của Nụ Hôn Ma Cà Rồng đều đau hơn, sau ghép Improved Spirit.
- **Mystic Burst** (Đi đường (0–10′)): Cú chém dù đủ mạnh để kích, cứ sạc đầy là thêm một cục sát thương. Farm rừng cũng nhanh, sau lên Tankbuster.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Dù Khai Huyền Kết Liễu để chém xa hơn, đứng chỗ an toàn mà vẫn trúng. Sau lên Greater Expansion.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Dù Khai Huyền Kết Liễu. Sạc xong là cú chém đau hơn và nạp đầy đạn, đổi máu ở lane rất ngon.
- **Extra Stamina** (Đi đường (0–10′)): Mina chết khi không chạy được. Bản dồn sát thương ít đồ trâu nên một lượt lướt rẻ là cần, sau lên Stamina Mastery.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mua ngay sau Quicksilver Reload. Đạn của Mina mang sát thương phép nên AP cũng làm súng đau hơn.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt trên không cộng với Biến Ảnh Đàn Dơi, rất khó bị bắt. Bản dồn sát thương sống nhờ chạy chứ không nhờ máu.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú chém dù sạc đầy vượt ngưỡng nên cứ vài giây lại có một đòn bỏ qua kháng phép. Cần cho lối dồn một mục tiêu.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Biến Ảnh Đàn Dơi để chiêu thoát về sớm. Bản dồn sát thương vào dồn xong phải bay ra ngay. Sau này lên Superior Cooldown.
- **Spirit Sap** (Cốt lõi giữa trận (10–22′)): Chọn mục tiêu chính để trừ kháng phép và AP của nó, combo của bạn đau hơn. Gặp đội nhiều phép thì lấy thay Improved Spirit.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Nhiều cú chém, nhiều lần bay, nhiều vết cắn hơn mỗi pha. Bản dồn sát thương cần chiêu về liên tục để dồn tiếp.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chém dù cộng một vết cắn là đốt được mục tiêu và cắt hồi máu. Thêm một cục sát thương cho pha dồn.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cú chém dù và dơi ult phủ rộng hơn, dồn trúng nhiều người cùng lúc. Thắng nhiều hơn món cùng giá 1,5%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Lao vào dồn, bị quay lại đánh thì bấm miễn sát thương, ra ngoài bắn tiếp. Cũng dùng để câu giờ chờ chiêu hồi. Thắng nhiều hơn món cùng giá 4,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần thả Huyết Dạ Câm Lặng là có lá chắn và AP tạm thời, đợt dơi và chiêu sau đó đau hơn. Thắng nhiều hơn món cùng giá 5,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Mina luôn bị nhảy vào đầu tiên. Món này kéo thêm thời gian để Biến Ảnh Đàn Dơi bay ra. Thắng nhiều hơn món cùng giá 6,1%.
- **Spiritual Overflow** (Món mạnh thay thế): Nụ Hôn Ma Cà Rồng khiến Mina bắn suốt nên tích nhanh. AP từ đây quay lại làm cú chém dù đau hơn. Thắng nhiều hơn món cùng giá 3,0%.
- **Spellslinger** (Món mạnh thay thế): Mina ra chiêu liên tục nên giữ cộng dồn dễ. Bắn nhanh hơn để kích vết cắn nhanh hơn. Thắng nhiều hơn món cùng giá 6,3%.
- **Escalating Exposure** (Món mạnh thay thế): Dơi ult trúng nhiều lần nên khuếch đại phép dồn rất nhanh, cả đợt dơi lẫn cú chém sau đều đau hơn. Thắng nhiều hơn món cùng giá 2,6%.
- **Lightning Scroll** (Món mạnh thay thế): Dơi ult trúng là làm chậm rồi choáng sau một nhịp, mục tiêu đứng yên cho bạn chém kết liễu. Thắng nhiều hơn món cùng giá 2,2%.
- **Crippling Headshot** (Chống hồi máu): Bắn đầu tốt thì lấy khi gặp tướng hồi máu, hoặc khi cả đội đối thủ đều đã lên kháng phép. Thắng nhiều hơn món cùng giá 3,3%.
- **Toxic Bullets** (Chống hồi máu): Gặp đội trâu hoặc tự hồi máu thì rất ngon. Chảy máu theo máu tối đa và cắt hồi, Mina bắn nhiều nên dính đều.
- **Indomitable** (Kháng phép): Đỡ lần choáng hay ru ngủ kế tiếp để còn kịp Biến Ảnh Đàn Dơi. Bản dồn sát thương mỏng nên bị khóa là chết.
- **Spellbreaker** (Kháng phép): Mina rất mỏng khi Biến Ảnh Đàn Dơi đang hồi. Cú phép lớn đầu tiên bị cắt bớt để sống mà bay tiếp.
- **Spirit Shielding** (Kháng phép): Gặp lane phép dồn mạnh thì mua. Bị nổ chiêu là có lá chắn, đổi lại phải lùi món chạy nhảy.
- **Reactive Barrier** (Giải khống chế): Gặp chiêu khống chế khó đoán thì lấy. Bị choáng là có lá chắn, thường mua sau Dispel Magic.
- **Dispel Magic** (Giải khống chế): Bị Slowing Hex, đốt hay tước vũ khí thì bấm giải rồi bay đi. Phần lớn trận nên có.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều tước vũ khí, nguyền hay hiệu ứng bất lợi thì mua, sau lên Spellbreaker hoặc Unstoppable. Thắng nhiều hơn món cùng giá 1,7%.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **47.5%** số trận dùng build · thắng **45.2%** (+0.2 so với trung bình các lối) · 14 build, 640,502 trận

Món đặc trưng: **Spellbreaker**, **Debuff Reducer**, **Dispel Magic**, **Diviner's Kevlar**

Kỹ năng: `3 1 1 2 1 3 4 3 1 2 2 2 3 4 4` · nâng tối đa 1. Dù Khai Huyền Kết Liễu → 2. Biến Ảnh Đàn Dơi → 3. Nụ Hôn Ma Cà Rồng → 4. Huyết Dạ Câm Lặng

Đã loại (nhiều build có nhưng thắng kém): Cold Front (Δ −2.0), Healbane (Δ −3.4), Bullet Resilience (Δ −5.2), Spirit Resilience (Δ −2.4), Weapon Shielding (Δ −2.0), Boundless Spirit (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Grit (~8′) · Mystic Expansion (~8′, phù phép 1) · Extra Stamina (~10′) | Mua lần lượt từ trái sang phải. Grit, Extra Stamina để trụ lane. Extra Spirit, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~9′, phù phép 1) · Improved Spirit (~9′) · Tankbuster (~17′) · Dispel Magic (~18′) · Compress Cooldown (~20′, phù phép 2) · Reactive Barrier (~21′) · Debuff Reducer (~29′, Δ +1.7) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~4′) → Tankbuster (~17′), Grit (~8′) → Reactive Barrier (~21′), Extra Spirit (~2′) → Improved Spirit (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Ethereal Shift (~37′, Δ +4.1) · Spellbreaker (~38′) · Diviner's Kevlar (~38′, Δ +5.5) · Cheat Death (~41′, Δ +6.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~20′) → Superior Cooldown (~25′), Debuff Reducer (~29′) → Spellbreaker (~38′). |
| Món mạnh thay thế | Crippling Headshot (~38′, Δ +3.3) · Spiritual Overflow (~39′, Δ +3.0) · Escalating Exposure (~40′, Δ +2.6) · Siphon Bullets (~41′, Δ +3.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~29′) · Toxic Bullets (~28′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Shielding (~18′) · Counterspell (~28′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): AP đầu game cho cú chém dù và vết cắn. Bản Trâu vẫn cần nó để có sát thương, sau ghép Improved Spirit.
- **Mystic Burst** (Đi đường (0–10′)): Cú chém dù sạc đầy là thêm một cục sát thương, farm rừng nhanh. Giữ để lên Tankbuster.
- **Grit** (Đi đường (0–10′)): Lá chắn rẻ để đỡ một đợt dồn, đổi máu ở lane có lợi hơn. Sau lên Reactive Barrier hoặc Spirit Shielding.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Dù Khai Huyền Kết Liễu để chém từ xa hơn, đỡ phải lao sát vào người.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lượt lướt rẻ để thoát khi bị dí ở lane.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dù Khai Huyền Kết Liễu. Cú chém sạc đầy nạp lại đạn, giúp giữ sát thương đều trong giao tranh dài.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP cho chiêu và cả súng, vì đạn Mina mang sát thương phép. Bản Trâu đánh lâu nên súng cũng quan trọng.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Chém dù sạc đầy là thêm một đòn bỏ qua kháng phép. Giữ đủ sát thương để vẫn đáng sợ dù đã lên đồ sống.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Món giải chính của bản Trâu. Bị Slowing Hex, đốt hay tước vũ khí thì bấm rồi đánh tiếp. Món riêng của lối AP Trâu, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Biến Ảnh Đàn Dơi để chiêu thoát về sớm, giao tranh kéo dài vẫn có đường lui. Sau này lên Superior Cooldown.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Bị choáng hay câm lặng là có lá chắn. Bản Trâu đứng lâu trong giao tranh nên ăn khống chế nhiều, sau lên Indomitable.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Bị khống chế và nguyền liên tục thì mua để thời gian dính ngắn lại. Sau lên Spellbreaker. Món riêng của lối AP Trâu, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều chém, nhiều bay, nhiều vết cắn hơn. Đánh lâu thì giảm hồi chiêu là sát thương.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bị dồn thì bấm miễn sát thương, đợi chiêu hồi rồi quay lại đánh. Hợp kiểu sống dai của lối này. Thắng nhiều hơn món cùng giá 4,1%.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Đỡ cú phép lớn đầu tiên. Bản Trâu đứng lâu nên hay ăn combo phép, món này giữ cho bạn còn đứng được. Món riêng của lối AP Trâu, lối khác ít mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần thả dơi ult là có lá chắn và AP. Bản Trâu ult giữa giao tranh mà không bị dồn chết ngay. Món riêng của lối AP Trâu, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Mina luôn bị nhảy vào đầu tiên. Món này kéo thêm thời gian để đánh tiếp hoặc bay ra. Thắng nhiều hơn món cùng giá 6,1%.
- **Crippling Headshot** (Món mạnh thay thế): Cả đội đối thủ lên kháng phép hoặc có tướng hồi máu thì đổi vào. Bắn đầu tốt mới đáng. Thắng nhiều hơn món cùng giá 3,3%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích AP, tốc bắn và hút máu phép. Hút máu giúp bản Trâu trụ trong giao tranh dài. Thắng nhiều hơn món cùng giá 3,0%.
- **Escalating Exposure** (Món mạnh thay thế): Dơi ult trúng nhiều lần nên khuếch đại phép dồn nhanh, giữ cho bản Trâu vẫn có sát thương cuối game. Thắng nhiều hơn món cùng giá 2,6%.
- **Siphon Bullets** (Món mạnh thay thế): Cuối game gặp đội nhiều tướng trâu thì lấy. Bắn là hút máu tối đa của chúng sang mình, càng đánh càng dày. Thắng nhiều hơn món cùng giá 3,1%.
- **Spirit Burn** (Chống hồi máu): Đối thủ hồi nhiều thì mua. Chém dù cộng một vết cắn là đốt mục tiêu và cắt hồi máu.
- **Toxic Bullets** (Chống hồi máu): Đối thủ trâu hoặc tự hồi thì lấy. Chảy máu theo máu tối đa và cắt hồi, giao tranh càng dài càng có lợi.
- **Indomitable** (Kháng phép): Đỡ lần choáng hay ru ngủ kế tiếp. Có lá chắn để vẫn đứng trong giao tranh.
- **Spirit Shielding** (Kháng phép): Gặp tướng nổ phép thì mua. Ăn nhiều phép trong thời gian ngắn là có lá chắn, bản Trâu càng khó chết.
- **Counterspell** (Kháng phép): Gạt đúng chiêu khống chế hay bắt bạn, nhất là khi gặp Lash hay Pocket.

</details>

## Mirage

Thắng chung **43.5%** (hạng 44/44) · 3 lối build

### 1. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **37.2%** số trận dùng build · thắng **43.2%** (−0.6 so với trung bình các lối) · 20 build, 155,123 trận

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Metal Skin (Δ −10.0), Unstoppable (Δ −4.3), Spirit Shielding (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′, bán sau) · Suppressor (~8′) · Mystic Burst (~8′) · Extended Magazine (~13′, Δ +1.5) · Extra Spirit (~22′) | Mua lần lượt từ trái sang phải. Extended Magazine, Mystic Regeneration, Suppressor, Mystic Burst, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~9′, phù phép 3) · Titanic Magazine (~15′) · Mystic Vulnerability (~15′) · Dispel Magic (~19′) · Spirit Shredder (~22′) · Toxic Bullets (~22′) · Weakening Headshot (~36′, Δ +5.1) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~13′) → Titanic Magazine (~15′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Diviner's Kevlar (~35′, Δ +6.2) · Inhibitor (~36′, Δ +2.7) · Silencer (~38′, Δ +4.4) · Crippling Headshot (~41′, Δ +4.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~9′) → Superior Cooldown (~25′), Weakening Headshot (~36′) → Crippling Headshot (~41′). Hết ô thì bán theo thứ tự: Monster Rounds, Mystic Regeneration. |
| Món mạnh thay thế | Echo Shard (~35′, phù phép 2, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Glass Cannon (~38′, Δ +2.5) · Siphon Bullets (~39′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~12′) · Spirit Burn (~40′, Δ +2.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spirit Resilience (~29′) · Counterspell (~24′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~15′, ⚠ Δ −2.0) · Bullet Resilience (~30′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Bọ Hung Lửa còn bám trên tướng địch là bạn cứ được hồi, đổi máu ở lane thoải mái. Đồ tạm, hết ô thì bán. Thường bán quanh phút 34.
- **Suppressor** (Đi đường (0–10′)): Mỗi lần nổ Dấu Ấn Thần Đèn là đối thủ bắn chậm lại. Lane gặp tướng súng thì cực khó chịu cho chúng.
- **Mystic Burst** (Đi đường (0–10′)): Nổ dấu đủ mạnh là ăn thêm một cục sát thương. Mảnh rẻ cho phần phép của lối lai.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn nghĩa là mỗi băng tích được nhiều dấu hơn. Cả súng lẫn chiêu đều lợi, sau lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Extra Spirit** (Đi đường (0–10′)): AP rẻ để bọ và nổ dấu đau hơn. Phần phép của lối lai bắt đầu từ đây.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái nhanh đầu game. Đồ tạm, hết ô thì bán cùng Mystic Regeneration. Thường bán quanh phút 31.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn một chút. Chủ yếu là bước đệm lên Superior Cooldown.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Đủ đạn để tích đầy dấu trong một băng rồi mới nạp. Súng là nửa sát thương của lối này.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Nổ dấu là trừ kháng phép mục tiêu, cả đội ăn theo. Góp vào mốc đồ phép, sau lên Escalating Exposure.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Đối thủ nhiều hiệu ứng bất lợi thì cực mạnh, bấm là giải gần như mọi thứ. Gặp Infernus là mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn trừ kháng phép nên nổ dấu đau hơn, đồng đội còn được hút máu phép. Món nối súng với phép của lối lai.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Thả bọ, bắn tích dấu và chảy máu cùng lúc. Đối thủ mất máu đều, hồi kém, còn bạn hồi nhờ Mystic Regeneration.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn đầu là trừ kháng đạn. Chủ yếu mua để lên Crippling Headshot. Thắng nhiều hơn món cùng giá 5,1%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Nhiều bọ hơn, nhiều Lốc Cát hơn, nổ dấu nhanh hơn. Phần phép của lối lai cần nó.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Hay dùng Lữ Khách bay thẳng vào giao tranh thì lấy. Đáp xuống lá chắn và AP vẫn còn để bắn và nổ dấu. Thắng nhiều hơn món cùng giá 6,2%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Gặp Victor, Mo & Krill, Abrams hay tướng trâu tự hồi thì lấy, cần thì lên sớm. Đi cùng Bọ Hung Lửa là chúng đánh như gãi. Thắng nhiều hơn món cùng giá 2,7%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Mirage bắn một mục tiêu cả trận nên tích câm lặng dễ. Gặp Lady Geist, Pocket thì lấy. Thắng nhiều hơn món cùng giá 4,4%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Bắn đầu tốt và đội chưa ai có thì lấy. Trừ cả hai loại kháng, hợp đúng lối vừa súng vừa phép. Thắng nhiều hơn món cùng giá 4,3%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Lốc Cát để lao thêm lần nữa, thêm sát thương, thêm né, thêm đường chạy. Hay không thoát được thì lấy. Thắng nhiều hơn món cùng giá 2,7%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là có tốc bắn, AP và hút máu phép cùng lúc. Lối lai ăn trọn mọi chỉ số. Thắng nhiều hơn món cùng giá 2,9%.
- **Glass Cannon** (Món mạnh thay thế): Đang có mạng và đối thủ ít kháng đạn thì đổi vào. Mỗi lần hạ tướng là bắn nhanh hơn, chết thì mất cộng dồn. Thắng nhiều hơn món cùng giá 2,5%.
- **Siphon Bullets** (Món mạnh thay thế): Giao tranh dài thì súng đau thêm và hút máu tối đa của đối thủ. Hợp khi gặp đội trâu. Thắng nhiều hơn món cùng giá 3,6%.
- **Healbane** (Chống hồi máu): Gặp Viscous, Abrams, Mo & Krill, Kelvin, Rem hay đồ hút máu thì mua sớm. Cuối game có thể bán lấy đồ lớn.
- **Spirit Burn** (Chống hồi máu): Nổ dấu khi đầy là đủ đốt đối thủ, cắt hồi máu luôn. Lấy khi trận đang thuận. Thắng nhiều hơn món cùng giá 2,3%.
- **Indomitable** (Kháng phép): Bị choáng giữa lúc lao Lốc Cát lần hai là chết. Món này giải lần đó, đỡ được ult của Mo & Krill hay Holliday.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều phép thì mua giữa trận. Thấp máu là thêm kháng phép để lao Lốc Cát thoát.
- **Counterspell** (Kháng phép): Gạt các chiêu dễ đoán như của Lash, Abrams, Billy, Apollo hay Knockdown. Ai canh gạt tốt thì rất đáng.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua sớm. Giữ máu cao là có kháng đạn và thêm sát thương súng. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì lấy. Thấp máu là thêm kháng đạn để chạy. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Chủ yếu để đỡ Shiv và Infernus, mọi hiệu ứng bất lợi dính ngắn hơn.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc hay dính nhiều móc và choáng thì mua. Sau lên Indomitable.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **30.8%** số trận dùng build · thắng **43.5%** (−0.3 so với trung bình các lối) · 3 build, 128,387 trận

Món đặc trưng: **Diviner's Kevlar**

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Unstoppable (Δ −4.3), Plated Armor (Δ −4.4), Metal Skin (Δ −10.0), Spirit Shielding (Δ −2.7), Disarming Hex (Δ −4.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~2′, bán sau) · Rusted Barrel (~5′, ⚠ Δ −1.9) · Suppressor (~8′) · Extra Stamina (~14′) · Grit (~22′) | Mua lần lượt từ trái sang phải. Extra Stamina, Grit để trụ lane. Mystic Regeneration, Rusted Barrel, Suppressor để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Healbane (~10′) · Compress Cooldown (~12′, phù phép 3) · Extended Magazine (~16′, Δ +1.5) · Titanic Magazine (~18′) · Toxic Bullets (~20′) · Counterspell (~20′) · Dispel Magic (~20′) · Spirit Lifesteal (~31′, Δ +1.8) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~16′) → Titanic Magazine (~18′). |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~35′, Δ +6.2) · Inhibitor (~35′, Δ +2.7) · Spiritual Overflow (~38′, Δ +2.9) · Silencer (~38′, Δ +4.4) · Siphon Bullets (~41′, Δ +3.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~31′) → Spiritual Overflow (~38′). Hết ô thì bán theo thứ tự: Monster Rounds, Mystic Regeneration. |
| Món mạnh thay thế | Witchmail (~42′, Δ +2.8) · Crippling Headshot (~42′, Δ +4.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~40′, Δ +2.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~29′) · Spellbreaker (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~10′, ⚠ Δ −2.0) · Bullet Resilience (~29′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Bọ Hung Lửa bám tướng địch là bạn được hồi liên tục, trụ lane lâu hơn. Đồ tạm, hết ô thì bán. Thường bán quanh phút 31.
- **Rusted Barrel** (Đi đường (0–10′)): Chọn tay súng đối diện để giảm tốc bắn và kháng đạn của nó. Gặp Vyper hay lane hai súng thì cực mạnh. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Suppressor** (Đi đường (0–10′)): Nổ dấu là đối thủ bắn chậm hơn. Lối Tank đứng trước ăn đạn nên càng cần làm chúng bắn yếu đi.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lượt lướt, trước khi có Lốc Cát thì bạn gần như không có đường chạy.
- **Grit** (Đi đường (0–10′)): Lá chắn rẻ để đỡ một đợt dồn ở lane. Sau lên Reactive Barrier.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái nhanh để có tiền lên đồ trâu. Hết ô thì bán đầu tiên. Thường bán quanh phút 31.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Viscous, Abrams, Mo & Krill, Kelvin hay đồ hút máu thì mua sớm. Giao tranh dài thì phe bạn hồi nhiều hơn.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn, nổ dấu thường hơn để giảm tốc bắn đối thủ.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn để tự dọn lính và tích dấu. Đồ súng rẻ giữ lại để lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữ chút sát thương cho lối Tank. Đủ đạn để tích đầy dấu, đứng trước vẫn đánh đau.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Đứng trước bắn đều là đối thủ chảy máu và hồi kém. Lối Tank đánh lâu nên ăn trọn hiệu ứng.
- **Counterspell** (Cốt lõi giữa trận (10–22′)): Đứng trước nên ăn chiêu đầu tiên. Gạt đúng chiêu của Lash, Abrams, Billy, Apollo là cả đội thoát nạn.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Bị đốt, làm chậm hay dính hiệu ứng liên tục thì bấm giải rồi đứng lại giữ giao tranh.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu bằng chiêu khi đang thua lane. Sau lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 1,8%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Món trâu riêng của lối này. Lữ Khách bay vào giao tranh là đáp xuống có lá chắn to, mở giao tranh an toàn hơn. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,2%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Bắn đều là đối thủ đánh nhẹ hơn và hồi ít hơn. Người đứng trước như bạn đỡ khổ hẳn, gặp Victor thì lấy. Thắng nhiều hơn món cùng giá 2,7%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Bắn trúng tướng là có hút máu phép và tốc bắn. Lối Tank dùng nó để vừa đứng trước vừa tự hồi. Thắng nhiều hơn món cùng giá 2,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Gặp Lady Geist, Pocket thì lấy. Câm lặng chúng để người đứng trước bớt ăn chiêu. Thắng nhiều hơn món cùng giá 4,4%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Đứng trong giao tranh dài là hút máu tối đa của đối thủ sang mình, càng đánh càng dày. Thắng nhiều hơn món cùng giá 3,6%.
- **Witchmail** (Món mạnh thay thế): Đứng trước ăn phép nhiều nên chiêu về rất nhanh. Có thêm Lốc Cát và bọ để giữ giao tranh. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn đầu tốt và đội chưa ai có thì đổi vào. Xé kháng cho cả đội đánh vào. Thắng nhiều hơn món cùng giá 4,3%.
- **Spirit Burn** (Chống hồi máu): Đối thủ hồi quá nhiều thì lấy. Nổ dấu đầy là đốt và cắt hồi máu. Thắng nhiều hơn món cùng giá 2,3%.
- **Indomitable** (Kháng phép): Lao vào trước là bị khóa đầu tiên. Món này giải một lần choáng, có lá chắn, đỡ được ult của Mo & Krill.
- **Spirit Resilience** (Kháng phép): Đứng trước gặp đội phép thì mua. Thấp máu là thêm kháng phép để trụ thêm một nhịp.
- **Spellbreaker** (Kháng phép): Cuối game đối thủ dồn phép nhiều thì lấy. Cú lớn đầu tiên bị giảm, người đứng trước không bốc hơi.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua. Kháng đạn đầu tiên cho người đứng trước. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì lấy. Thấp máu là đạn ăn vào nhẹ hơn hẳn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp Shiv, Infernus thì mua để hiệu ứng dính ngắn hơn. Sau lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc hay dính nhiều móc thì mua. Bị khóa là có lá chắn, sau lên Indomitable.

</details>

### 3. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **28.6%** số trận dùng build · thắng **44.8%** (+0.9 so với trung bình các lối) · 14 build, 119,090 trận

Món đặc trưng: **Echo Shard**, **Quicksilver Reload**

Kỹ năng: `1 1 3 2 1 3 4 3 2 2 4 3 1 2 4` · nâng tối đa 3. Dấu Ấn Thần Đèn → 1. Bọ Hung Lửa → 2. Lốc Cát → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~2′) · Opening Rounds (~6′) | Mua lần lượt từ trái sang phải. Opening Rounds, Mystic Regeneration để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~10′, phù phép 1) · Healbane (~11′) · Suppressor (~11′) · Extended Magazine (~12′, Δ +1.5) · Mystic Vulnerability (~15′) · Titanic Magazine (~15′) · Compress Cooldown (~17′, phù phép 3) · Improved Spirit (~20′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~12′) → Titanic Magazine (~15′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~28′) · Diviner's Kevlar (~35′, Δ +6.2) · Boundless Spirit (~36′) · Silencer (~37′, Δ +4.4) · Echo Shard (~39′, phù phép 2, Δ +2.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~17′) → Superior Cooldown (~28′), Improved Spirit (~20′) → Boundless Spirit (~36′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Inhibitor (~36′, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Siphon Bullets (~37′, Δ +3.6) · Spirit Burn (~40′, Δ +2.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~21′) · Crippling Headshot (~44′, Δ +4.3) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Spirit Resilience (~29′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~16′, ⚠ Δ −2.0) · Bullet Resilience (~30′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~24′) · Debuff Reducer (~28′) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Thả bọ lên tướng địch là bạn được hồi suốt lúc bọ bám. Lối AP thả bọ liên tục nên giữ được khá lâu.
- **Opening Rounds** (Đi đường (0–10′)): Món súng đầu game rất mạnh, đánh ai còn trên nửa máu là đau thêm, lại có chút AP cho chiêu.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và quái nhanh đầu game để lên đồ phép sớm. Hết ô thì bán. Thường bán quanh phút 29.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bọ Hung Lửa. Thả bọ là nạp đầy đạn, bắn tiếp để tích dấu rồi nổ. Món riêng của lối AP, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Viscous, Abrams, Mo & Krill, Kelvin, Rem thì mua sớm. Bọ và nổ dấu đều cắt hồi máu.
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Mỗi lần nổ dấu là đối thủ bắn chậm hơn. Bản AP nổ dấu thường nên gần như lúc nào cũng có.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Thêm đạn để mỗi băng tích được nhiều dấu hơn trước khi nổ. Sau lên Titanic Magazine. Thắng nhiều hơn món cùng giá 1,5%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Nổ dấu là trừ kháng phép, bọ và lần nổ sau đều đau hơn. Góp vào mốc đồ phép đầu tiên.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Đủ đạn để tích đầy dấu trong một băng rồi nổ. Bản AP vẫn cần súng để có dấu mà nổ.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dấu Ấn Thần Đèn để tích dấu nhanh hơn. Bước đệm lên Superior Cooldown.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP cho Bọ Hung Lửa và nổ dấu, sau lên Boundless Spirit.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Món chính của bản AP. Nhiều bọ, nhiều Lốc Cát, nổ dấu nhanh hơn, mỗi pha có thêm lượt chiêu.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Lữ Khách bay vào giao tranh là đáp xuống có lá chắn và AP, nổ chiêu ngay lúc đó đau hơn. Thắng nhiều hơn món cùng giá 6,2%.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): AP lớn cuối game, bọ và nổ dấu đều đau hơn hẳn.
- **Silencer** (Sức mạnh cuối trận (20′+)): Gặp Lady Geist, Pocket thì lấy. Mirage bắn một mục tiêu suốt nên câm lặng nhanh. Thắng nhiều hơn món cùng giá 4,4%.
- **Echo Shard** (Sức mạnh cuối trận (20′+)): Phù phép vào Lốc Cát để lao thêm lần nữa. Bản AP có thêm một đợt sát thương lẫn đường chạy. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,7%.
- **Inhibitor** (Món mạnh thay thế): Gặp Victor, Mo & Krill, Abrams thì đổi vào. Đối thủ đánh nhẹ và hồi kém khi dính bọ cùng lúc. Thắng nhiều hơn món cùng giá 2,7%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là có AP, tốc bắn và hút máu phép. Bản AP lấy AP này cho chiêu. Thắng nhiều hơn món cùng giá 2,9%.
- **Siphon Bullets** (Món mạnh thay thế): Giao tranh dài thì hút máu tối đa của đối thủ. Lấy khi gặp đội trâu nhiều máu. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Món mạnh thay thế): Nổ dấu đầy là đủ đốt đối thủ và cắt hồi máu. Bản AP dễ kích nhất, lấy khi trận đang thuận. Thắng nhiều hơn món cùng giá 2,3%.
- **Toxic Bullets** (Chống hồi máu): Bắn tích dấu cũng là tích chảy máu. Đối thủ hồi nhiều thì mua để hồi kém đi.
- **Crippling Headshot** (Chống hồi máu): Bắn đầu tốt thì lấy, trừ cả kháng phép cho nổ dấu đau hơn và cắt hồi máu. Thắng nhiều hơn món cùng giá 4,3%.
- **Indomitable** (Kháng phép): Bị choáng giữa lúc lao Lốc Cát lần hai là mất mạng. Món này giải lần đó, có lá chắn.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều phép thì mua giữa trận. Thấp máu là thêm kháng phép để lao Lốc Cát chạy.
- **Counterspell** (Kháng phép): Canh gạt chiêu dễ đoán của Lash, Abrams, Billy, Apollo hay Knockdown. Gạt trúng là chặn luôn cả hiệu ứng.
- **Battle Vest** (Kháng đạn): Đối thủ nhiều súng thì mua sớm. Giữ máu cao là có kháng đạn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Bullet Resilience** (Kháng đạn): Gặp súng dồn mạnh như Venator, Geist, Silver, Holliday thì lấy. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Dispel Magic** (Giải khống chế): Bị Infernus đốt hay dính nhiều hiệu ứng bất lợi thì bấm giải ngay.
- **Debuff Reducer** (Giải khống chế): Gặp Shiv và Infernus thì lấy, mọi hiệu ứng bất lợi dính ngắn hơn.
- **Reactive Barrier** (Giải khống chế): Bị Haze ném dao, Abrams húc hay dính nhiều móc và choáng thì mua. Sau lên Indomitable.

</details>

## Mo & Krill

Thắng chung **48.5%** (hạng 25/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **73.7%** số trận dùng build · thắng **48.5%** (−0.1 so với trung bình các lối) · 25 build, 392,220 trận

Món đặc trưng: **Spirit Burn**, **Greater Expansion**, **Superior Duration**, **Scourge**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.4), Plated Armor (Δ −2.8), Metal Skin (Δ −9.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Mystic Expansion (~5′, phù phép 1) · Quicksilver Reload (~7′, phù phép 1) · Mystic Regeneration (~11′) · Extra Spirit (~13′) | Mua lần lượt từ trái sang phải. Mystic Burst, Mystic Expansion, Quicksilver Reload, Mystic Regeneration, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~10′) · Torment Pulse (~14′) · Healbane (~15′) · Compress Cooldown (~19′, phù phép 1) · Warp Stone (~20′) · Duration Extender (~21′, phù phép 4) · Mystic Vulnerability (~27′, Δ +3.5) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +1.5) · Greater Expansion (~29′, Δ +2.4) · Scourge (~31′, Δ +2.3) · Escalating Exposure (~32′, Δ +2.5) · Spirit Burn (~38′, Δ +4.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~25′), Mystic Vulnerability (~27′) → Escalating Exposure (~32′), Mystic Expansion (~5′) → Greater Expansion (~29′). |
| Món mạnh thay thế | Refresher (~38′, Δ +2.5) · Vortex Web (~39′, Δ +2.2) · Colossus (~39′, Δ +3.8) · Cheat Death (~41′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~26′) · Witchmail (~36′, Δ +1.5) · Indomitable (~38′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′) · Dispel Magic (~28′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Khinh Bỉ đầu trận đánh khá nhẹ, có món này mới cấu máu và ăn lính ra hồn. Nâng Khinh Bỉ hai cấp là thấy rõ sát thương lẫn máu hồi.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ cho vòng quét rộng ra, trên lane với tới cả đứa đứng lùi sau lính. Giữ lại để lên Greater Expansion.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ để mỗi lần bấm đau hơn, hồi nhiều hơn và nạp đầy đạn. Cần ô cho đồ phép lớn thì bán nó đầu tiên.
- **Mystic Regeneration** (Đi đường (0–10′)): Khinh Bỉ trúng tướng lane đối diện là hồi thêm máu, trúng hai đứa thì càng lời. Giúp Mo đứng lane lâu để cấu tiếp.
- **Extra Spirit** (Đi đường (0–10′)): AP rẻ để chạm mốc sức mạnh phép đầu tiên. Độn Thổ ăn AP rất mạnh nên cộng chút ít cũng thấy đau hơn, hết ô thì bán.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Bung lúc đang Độn Thổ để làm chậm, giữ địch trong vòng xoay trước khi trồi lên. Đi kèm Khinh Bỉ là dọn lính, quái rất nhanh.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Món đầu tiên phải có của lối AP: tự đánh hai đứa gần nhất liên tục. Đang giữ người bằng Liên Hoàn Chưởng nó vẫn bào máu đều.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Phép trúng là địch hồi ít đi, nổ chiêu vào đứa nhiều hồi máu sẽ chết nhanh hơn. Hạ được đứa đang dính thì Mo còn được hồi một cục máu.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Khinh Bỉ, chiêu bấm nhiều nhất giữa các pha, để xoay vòng nổ chiêu nhanh hơn. Rẻ, mua trước khi lên Superior Cooldown.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Lao thẳng tới đứa máu giấy rồi bấm Liên Hoàn Chưởng, hoặc dùng để thoát sau khi xả hết chiêu. Bấm lúc Độn Thổ còn leo được mái nhà thấp.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Liên Hoàn Chưởng cho giữ người lâu hơn. Chỉ mua khi chắc sắp có tiền lên Superior Duration.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Phép trúng là địch tụt kháng phép, chiêu của Mo và cả đội đều đau hơn. Có thể thay Extra Spirit, sau ghép lên Escalating Exposure. Thắng nhiều hơn món cùng giá 3,5%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Độn Thổ, Phun Cát và Liên Hoàn Chưởng đều kéo dài. Độn Thổ lâu hơn là thêm vài nhịp xoay gây sát thương, cú nhảy sát thương lớn nhất của lối này. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,5%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mọi chiêu của Mo đều với xa hơn, kể cả Warp Stone và Scourge. Khinh Bỉ rộng hơn thì trúng nhiều người, sát thương dàn trải cả đám. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,4%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên mình rồi Độn Thổ chui vào giữa đám địch, hào quang đốt theo máu tối đa. Kèm kháng phép và kháng hiệu ứng nên lao vào xả chiêu yên tâm hơn. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Mỗi lần trúng phép là địch thêm một cộng dồn khuếch đại. Torment Pulse với Liên Hoàn Chưởng đánh liên tục nên đánh càng lâu chiêu càng đau. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Trồi lên từ Độn Thổ rồi Khinh Bỉ là đủ kích nổ, đốt cả đám và cắt hồi máu. Đang đè địch thì bán Healbane đổi lấy món này. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Refresher** (Món mạnh thay thế): Làm mới cả bộ chiêu, xong một phát Liên Hoàn Chưởng là giữ được đứa thứ hai. Chỉ mua khi đội đủ sát thương để hạ cả hai. Thắng nhiều hơn món cùng giá 2,5%.
- **Vortex Web** (Món mạnh thay thế): Độn Thổ lao vào, ném lưới gom địch rồi mới trồi lên cho Độn Thổ trúng cả cụm. Báo team trước để mọi người xả chiêu theo. Thắng nhiều hơn món cùng giá 2,2%.
- **Colossus** (Món mạnh thay thế): Lối AP ít khi cần, nhưng nếu Mo phải đứng trước vì đội thiếu tank thì bấm để to ra, lì hẳn và làm chậm đám xung quanh. Thắng nhiều hơn món cùng giá 3,8%.
- **Cheat Death** (Món mạnh thay thế): Cứ bị dồn chết trước khi kịp xả chiêu thì lên sớm. Đợi nó kích rồi Độn Thổ thoát, hoặc gồng nốt Liên Hoàn Chưởng cho xong. Thắng nhiều hơn món cùng giá 3,2%.
- **Spirit Resilience** (Kháng phép): Đội địch nhiều phép dồn Mo khi lao vào thì mua, tụt máu là kháng phép tăng mạnh. Gặp đứa cầm Tankbuster thì nó bị xuyên.
- **Witchmail** (Kháng phép): Đối thủ đánh phép đều tay vào Mo thì chiêu hồi nhanh hơn, càng bị đánh càng nổ chiêu được nhiều. Nên đi cùng món kháng khác. Thắng nhiều hơn món cùng giá 1,5%.
- **Indomitable** (Kháng phép): Bản rẻ của Unstoppable. Cuối trận gặp chuỗi khống chế kiểu Seven, Bebop, Lash làm Mo không bấm nổi chiêu thì lên.
- **Juggernaut** (Kháng đạn): Gặp đội súng như Haze, Wraith, Infernus, Mirage bắn chết trước khi kịp Độn Thổ vào thì lên. Vẫn chưa đủ thì thêm Plated Armor.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi để sớm quay lại xả chiêu. Mảnh rẻ để lên Unstoppable hoặc Spellbreaker.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi đang dính. Gặp Warden, Shiv, Infernus, Mirage khóa Mo giữa pha thì mua để cứu chuỗi chiêu.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn ngay, đỡ được pha húc của Abrams. Gặp Bebop thì ít cần vì bị kéo vẫn Độn Thổ thoát được.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **25.7%** số trận dùng build · thắng **48.9%** (+0.3 so với trung bình các lối) · 14 build, 136,779 trận

Món đặc trưng: **Enduring Speed**, **Enchanter's Emblem**, **Diviner's Kevlar**, **Veil Walker**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.2), Metal Skin (Δ −9.6), Plated Armor (Δ −2.8), Transcendent Cooldown (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~2′) · Quicksilver Reload (~6′, phù phép 1) · Sprint Boots (~7′) | Mua lần lượt từ trái sang phải. Sprint Boots để trụ lane. Mystic Burst, Quicksilver Reload để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, ⚠ Δ −1.9, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Torment Pulse (~13′) · Healbane (~14′) · Enduring Speed (~17′) · Enchanter's Emblem (~18′) · Warp Stone (~18′) · Veil Walker (~19′) · Extra Health (~20′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~7′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Juggernaut (~34′) · Witchmail (~34′, Δ +1.5) · Diviner's Kevlar (~38′, Δ +1.8) · Spirit Burn (~38′, Δ +4.8) · Colossus (~39′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~20′) → Colossus (~39′), Enduring Speed (~17′) → Juggernaut (~34′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Greater Expansion (~31′, Δ +2.4) · Scourge (~33′, Δ +2.3) · Escalating Exposure (~35′, Δ +2.5) · Cheat Death (~38′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~25′) · Indomitable (~37′) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~28′) · Dispel Magic (~27′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Không có món này thì Khinh Bỉ hồi máu rất ít. Lối Tank cần nó để đứng lane trâu hơn nhờ mỗi lần quét hồi lại cả mảng máu.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Khinh Bỉ: quét đau hơn là hồi nhiều hơn, giúp trụ lane lì. Lên đồ trâu cần ô thì bán nó trước tiên.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy để xoay lane và đi roam sớm, kèm chút hồi máu. Gặp đội nhiều làm chậm thì nâng lên Enduring Speed sớm.
- **Monster Rounds** (Đi rừng & lên tiền): Đồ tạm khi bị cấu máu lúc đẩy lính hoặc muốn lao trụ. Lane êm thì bỏ qua, để tiền lên đồ trâu. Thường bán quanh phút 30. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Lối Tank vẫn cần chút sát thương để địch không phớt lờ Mo. Món này tự đánh hai đứa gần nhất trong lúc Mo đứng giữa đám giữ người.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Mo đứng giữa đám thì phép trúng nhiều người, cắt hồi máu cả đội địch. Hạ được đứa đang dính thì hồi một cục máu, lì thêm.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Bị làm chậm ít đi, chạy nhanh hơn để lao vào hay chạy ra. Gặp Kelvin, Viscous thì mua sớm, sau ghép lên Juggernaut. Món riêng của lối Tank, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Rẻ mà cho kháng phép, hồi máu, thêm AP và giảm hồi chiêu khi còn khỏe. Gặp đội nặng phép thì mua sớm. Món riêng của lối Tank, lối khác ít mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Lao thẳng vào bắt người bằng Liên Hoàn Chưởng, còn được thêm kháng đạn lúc dịch chuyển. Giữ xong mà nguy thì cũng dùng để rút.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Bấm để tàng hình, hồi máu và chạy nhanh. Lao vào giữ xong một pha mà máu thấp thì biến mất, hồi lại rồi quay vào tiếp. Món riêng của lối Tank, lối khác ít mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Máu rẻ để trụ lane, nhất là khi lane đang thua. Sau ghép lên Colossus nên không phí tiền.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Món trâu chính chống súng của lối Tank. Gặp Haze, Wraith, Infernus, Mirage thì lên sớm để đứng trước mà không tan.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Mo đứng đầu nên ăn đủ phép của địch, bị đánh càng nhiều chiêu hồi càng nhanh. Có Liên Hoàn Chưởng sớm hơn là giữ người được nhiều hơn. Thắng nhiều hơn món cùng giá 1,5%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần bấm Liên Hoàn Chưởng là có lá chắn và thêm AP, giữ người giữa đám mà không bị đánh bật ra. Rẻ hơn combo Unstoppable với Cheat Death. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,8%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Giữ chút sát thương để Mo lao vào vẫn đáng sợ, lại cắt hồi máu cả đám quanh mình. Đang đè địch thì bán Healbane đổi lấy món này. Thắng nhiều hơn món cùng giá 4,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bấm lên là to ra, lì hẳn và làm chậm cả đám xung quanh. Món chốt của Tank khi Mo là người đứng trước duy nhất. Thắng nhiều hơn món cùng giá 3,8%.
- **Greater Expansion** (Món mạnh thay thế): Khinh Bỉ quét rộng hơn là trúng nhiều người, hồi nhiều máu hơn giữa đám. Mua khi đã đủ trâu và muốn trụ lâu hơn nữa. Thắng nhiều hơn món cùng giá 2,4%.
- **Scourge** (Món mạnh thay thế): Bật lên mình rồi chui vào giữa đám: vừa thêm kháng phép, kháng hiệu ứng vừa đốt theo máu tối đa. Hợp khi đội cần Mo vừa lì vừa có sát thương. Thắng nhiều hơn món cùng giá 2,3%.
- **Escalating Exposure** (Món mạnh thay thế): Mo đứng lâu giữa giao tranh nên cộng dồn rất nhanh, cả đội đánh phép cũng ăn theo. Mua khi đội mình nhiều tướng phép. Thắng nhiều hơn món cùng giá 2,5%.
- **Cheat Death** (Món mạnh thay thế): Mo lao vào trước nên hay bị dồn chết trước. Đợi nó kích rồi Độn Thổ thoát, hoặc gồng tiếp cho xong Liên Hoàn Chưởng. Thắng nhiều hơn món cùng giá 3,2%.
- **Spirit Resilience** (Kháng phép): Gặp đội nặng phép thì mua: tụt máu là kháng phép tăng mạnh, đúng lúc Mo bị dồn ở tuyến đầu. Địch có Tankbuster thì bị xuyên.
- **Indomitable** (Kháng phép): Bản rẻ của Unstoppable. Gặp chuỗi khống chế kiểu Seven, Bebop, Lash làm Mo bị khóa trước khi kịp giữ người thì lên.
- **Spellbreaker** (Kháng phép): Cú dồn phép lớn tiếp theo bị giảm mạnh. Gặp tướng nổ phép một phát hạ người thì mua, vì Mo luôn là đứa lao lên đầu.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi khi đứng giữa đám. Mảnh rẻ để sau lên Spellbreaker.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi đang dính. Gặp Warden, Shiv, Infernus, Mirage khóa Mo ngay lúc lao vào thì rất đáng mua.
- **Reactive Barrier** (Giải khống chế): Bị choáng hay câm lặng khi lao vào là có lá chắn đỡ ngay. Hợp gặp Abrams, sau ghép lên Indomitable.

</details>

## Nurse Harrow

Thắng chung **51.4%** (hạng 15/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **58.6%** số trận dùng build · thắng **51.4%** (+0.4 so với trung bình các lối) · 26 build, 452,204 trận

Món đặc trưng: **Improved Spirit**, **Ethereal Shift**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −7.0), Healing Tempo (Δ −2.3), Rescue Beam (Δ −2.1), Disarming Hex (Δ −9.1), Slowing Hex (Δ −3.9), Decay (Δ −3.2), Knockdown (Δ −4.9), Dispel Magic (Δ −4.0), Counterspell (Δ −4.2), Cursed Relic (Δ −6.8), Transcendent Cooldown (Δ −2.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~4′) · Mystic Expansion (~6′, phù phép 1) · Titanic Magazine (~7′) · Extra Stamina (~8′) · Extra Charge (~13′) · Extra Spirit (~13′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Extended Magazine, Titanic Magazine, Mystic Expansion, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~8′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Arcane Surge (~12′) · Healing Booster (~12′) · Quicksilver Reload (~14′, phù phép 1) · Mystic Vulnerability (~14′, Δ +2.2) · Duration Extender (~21′, phù phép 2, Δ +2.0) · Improved Spirit (~21′) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~8′) → Arcane Surge (~12′), Extra Spirit (~13′) → Improved Spirit (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +2.4) · Spirit Burn (~33′, Δ +5.6) · Boundless Spirit (~34′) · Ethereal Shift (~35′, Δ +3.6) · Scourge (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~21′) → Superior Duration (~26′), Improved Spirit (~21′) → Boundless Spirit (~34′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Cheat Death (~28′, Δ +2.8) · Lightning Scroll (~35′, Δ +2.9) · Mystic Reverb (~36′, phù phép 1, Δ +3.7) · Diviner's Kevlar (~39′, Δ +4.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~13′) · Toxic Bullets (~20′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~20′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) · Weapon Shielding (~22′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~28′, Δ +3.5) · Reactive Barrier (~25′) · Unstoppable (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Mũi Tiêm Hồi Phục nạp nguyên một băng, băng to hơn là thêm kim cho đồng đội trên lane. Rẻ, sau lên Titanic Magazine.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Phác Đồ Rút Máu cho hũ đỉa nổ rộng, bám được cả hai đứa lane đối diện lẫn lính. Nhặt đỉa nhiều thì chiêu càng mạnh về sau.
- **Titanic Magazine** (Đi đường (0–10′)): Băng gấp đôi là gấp đôi số kim mỗi lượt, cũng bắn được lâu hơn giữa các lần ném đỉa. Kèm Quicksilver Reload thì càng ngon.
- **Extra Stamina** (Đi đường (0–10′)): Nurse không có chiêu chạy, thêm một lần lướt để né khi bị lao vào lúc vừa ném đỉa. Sau ghép lên Arcane Surge.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Mũi Tiêm Hồi Phục, tức thêm một băng kim trước khi phải đánh để hồi lượt. Lấy khi lane cần hồi máu nhiều.
- **Extra Spirit** (Đi đường (0–10′)): Đỉa, kim hồi máu và Nỗi Kinh Hoàng Rình Rập đều ăn AP. Mua rẻ cho đủ mốc phép đầu, sau ghép lên Improved Spirit.
- **Monster Rounds** (Đi rừng & lên tiền): Đồ tạm để dọn lính và farm quái trên đường xoay, giữ tiền đều cho đồ phép. Cần ô thì bán. Thường bán quanh phút 27.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi ném Phác Đồ Rút Máu để hũ đỉa bay xa và đánh đau hơn. Cuối trận để dành cho chiêu cuối, mở túi từ tầm xa hơn.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Lối AP vẫn là Nurse, kim hồi cho đồng đội vẫn quan trọng. Mỗi mũi hồi nhiều hơn, sau ghép thành Healing Tempo.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu: đầu trận đỉa đánh đau hơn hẳn đồ cùng giá. Bắn gần hết băng kim rồi ném đỉa là nạp đầy lại.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đỉa trúng là địch tụt kháng phép, mọi chiêu sau đó của Nurse và cả đội đều đau hơn. Sau lên Escalating Exposure. Thắng nhiều hơn món cùng giá 2,2%.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám cho cơn hưng phấn kéo dài, carry xả được lâu hơn. Nhớ tiêm kim trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): AP thêm để đỉa đánh đau và kim hồi to hơn. Giữ lại để lên Boundless Spirit. Món riêng của lối AP, lối khác ít mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Đỉa bám lâu hơn là bào máu lâu hơn, chiêu cuối cũng giữ địch hoảng sợ lâu hơn. Mốc tăng sức mạnh lớn của lối nổ chiêu. Thắng nhiều hơn món cùng giá 2,4%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Mở chiêu cuối trúng cả đám là đủ kích nổ, đốt máu và cắt hồi cả đội địch. Địch kháng phép cao thì lên Boundless Spirit trước. Thắng nhiều hơn món cùng giá 5,6%.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): Đẩy AP lên rất cao, món chủ lực của lối này. Đã nhặt đủ đỉa thì mua để đỉa và chiêu cuối đánh đau hẳn.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bị cả đội lao vào sau khi xả chiêu thì bấm để miễn sát thương, chờ chiêu hồi lại. Món sống sót của lối AP. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên tank hoặc carry đang lao vào cho họ kháng phép và hào quang đốt máu. Bắn kim Mũi Tiêm Hồi Phục để kéo dài thêm. Thắng nhiều hơn món cùng giá 4,2%.
- **Cheat Death** (Món mạnh thay thế): Chỉ mua khi cứ bị dồn chết lúc đang mở chiêu cuối. Bị lao vào thì nhớ dùng Hơi Thuốc Quỷ Ám lên chính mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Lightning Scroll** (Món mạnh thay thế): Ai dính Nỗi Kinh Hoàng Rình Rập cũng bị choáng sau một lúc, cộng thêm sát thương. Lối AP đi theo chiêu cuối thì coi chừng bị nhắm trước. Thắng nhiều hơn món cùng giá 2,9%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Phác Đồ Rút Máu để hũ đỉa nổ mạnh thêm. Mua khi đồ chính đã đủ và muốn đỉa đau hơn nữa. Thắng nhiều hơn món cùng giá 3,7%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mở chiêu cuối là có lá chắn và thêm AP, đứng giữa đám mà vẫn sống để chiêu đánh hết. Chỉ đáng khi chơi xoay quanh chiêu cuối. Thắng nhiều hơn món cùng giá 4,8%.
- **Healbane** (Chống hồi máu): Gặp đội nhiều hồi máu thì mua giữa trận, đỉa với chiêu cuối trúng ai là người đó hồi ít đi. Cuối trận lên Spirit Burn thì bán.
- **Toxic Bullets** (Chống hồi máu): Đạn cũng cắt hồi máu và đốt theo máu tối đa. Đội địch hồi nhiều mà Nurse hay bắn vào một hai đứa thì thay được Healbane.
- **Indomitable** (Kháng phép): Địch nhiều khống chế thì lên để chiêu cuối không bị cú choáng đầu tiên cắt ngang. Tùy trận có thể đi kèm Unstoppable.
- **Spirit Shielding** (Kháng phép): Seven hay Infernus bỏ carry để dồn phép vào Nurse thì món này đỡ cú đầu. Hết ô thì bán.
- **Spellbreaker** (Kháng phép): Gặp đội nổ phép một phát hạ người, cú lớn kế tiếp vào Nurse bị giảm mạnh. Đủ để sống mà xả nốt chiêu. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Thường chỉ là đường nâng từ giày đầu trận. Lối AP không nên mua thẳng cuối trận, trừ khi đội súng bắn quá rát.
- **Weapon Shielding** (Kháng đạn): Tướng súng lao vào bắn Nurse ngay đầu pha thì có lá chắn liền. Đội súng không nặng lắm thì Spirit Shielding đáng hơn. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng trước khi kịp mở túi là thua pha đó. Gặp đội nhiều khống chế hoặc đốt máu thì lấy, sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 3,5%.
- **Reactive Barrier** (Giải khống chế): Lane có nhiều khống chế thì mỗi lần dính choáng là có lá chắn. Sau lên Indomitable.
- **Unstoppable** (Giải khống chế): Bật trước khi mở Nỗi Kinh Hoàng Rình Rập để không ai ngắt được chiêu cuối. Địch ít khống chế thì Indomitable rẻ hơn.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **30.3%** số trận dùng build · thắng **50.7%** (−0.3 so với trung bình các lối) · 6 build, 233,949 trận

Món đặc trưng: **Spiritual Overflow**, **Spirit Burn**

Kỹ năng: `1 1 3 2 1 3 4 1 3 2 3 2 2 4 4` · nâng tối đa 1. Phác Đồ Rút Máu → 3. Mũi Tiêm Hồi Phục → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Healing Tempo (Δ −2.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Extended Magazine (~5′) · Titanic Magazine (~7′) · Extra Stamina (~8′) · Extra Spirit (~9′) · Mystic Expansion (~12′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. Restorative Shot, Extended Magazine, Titanic Magazine, Extra Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Kinetic Dash (~9′) · Healing Booster (~14′) · Arcane Surge (~16′) · Toxic Bullets (~18′) · Improved Spirit (~20′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Mystic Vulnerability (~22′, Δ +2.2) · Spirit Lifesteal (~29′, Δ +2.9) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~8′) → Arcane Surge (~16′), Extra Stamina (~8′) → Kinetic Dash (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Spiritual Overflow (~34′, Δ +2.6) · Boundless Spirit (~34′) · Spirit Burn (~35′, Δ +5.6) · Cheat Death (~36′, Δ +2.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Lifesteal (~29′) → Spiritual Overflow (~34′), Duration Extender (~20′) → Superior Duration (~25′), Improved Spirit (~20′) → Boundless Spirit (~34′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Magic Carpet (~32′, Δ +3.8) · Scourge (~36′, Δ +4.2) · Lightning Scroll (~37′, Δ +2.9) · Diviner's Kevlar (~40′, Δ +4.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~21′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~35′) · Spirit Shielding (~14′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Weapon Shielding (~14′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~31′, Δ +3.5) · Reactive Barrier (~21′) · Unstoppable (~38′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Lane khó thì mua để mỗi viên đạn kế tiếp hồi máu cho mình. Đồ tạm, cần ô thì bán, về sau còn kích được Healing Tempo lên Nurse. Thường bán quanh phút 31.
- **Extended Magazine** (Đi đường (0–10′)): Băng to hơn là vừa thêm kim cho đồng đội vừa bắn địch được lâu hơn. Rẻ, nối lên Titanic Magazine.
- **Titanic Magazine** (Đi đường (0–10′)): Gấp đôi băng đạn, nửa súng của lối này mạnh lên rõ, kim mỗi lượt cũng nhiều gấp đôi. Không cần kích gì cả.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt, vừa để thoát vừa là mảnh lên Kinetic Dash hoặc Arcane Surge.
- **Extra Spirit** (Đi đường (0–10′)): Nửa phép của lối cần AP để đỉa và kim hồi có sức. Mua rẻ rồi ghép lên Improved Spirit.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Phác Đồ Rút Máu cho đỉa bám nhiều người, vừa farm lính vừa cấu tướng lane. Nhặt đỉa đều thì chiêu cuối cũng mạnh hơn.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Lướt nhảy là bắn nhanh và thêm đạn tới lần nạp sau. Món súng đầu tiên hợp lý, vừa cơ động vừa xả được băng dài.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Kim hồi mỗi mũi to hơn, lối này vẫn phải giữ đồng đội sống. Sau ghép thành Healing Tempo.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt nhảy rồi ném đỉa hoặc Hơi Thuốc Quỷ Ám cho chiêu xa hơn và đau hơn. Cùng mảnh Extra Stamina với Kinetic Dash, chọn theo trận.
- **Toxic Bullets** (Cốt lõi giữa trận (10–22′)): Món súng ăn tiền nhất của lối: đạn đốt theo máu tối đa và cắt hồi máu. Bắn vào một hai đứa là đủ, khỏi cần Healbane.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữ phần phép đi lên cùng súng, đỉa đau hơn và kim hồi to hơn. Sau lên Boundless Spirit.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám để carry hưng phấn lâu hơn. Tiêm kim cho nó trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Đỉa trúng là địch tụt kháng phép, cả đội đánh phép đau hơn. Giúp nửa phép của lối không bị kháng ăn mất. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ phép, rẻ và gọn ô, đứng mở chiêu cuối ít chết hơn. Giữ lại để lên Spiritual Overflow. Thắng nhiều hơn món cùng giá 2,9%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Hưng phấn lâu hơn, đỉa bám lâu hơn, chiêu cuối cũng kéo dài. Mốc mạnh lên cho cả hai nửa súng lẫn phép. Thắng nhiều hơn món cùng giá 2,4%.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Món chốt của lối Gun-AP: bắn trúng tướng là tích tốc bắn, AP và hút máu phép. Chỉ hợp khi Nurse bắn địch nhiều hơn bắn kim cho đồng đội. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Boundless Spirit** (Sức mạnh cuối trận (20′+)): Đẩy AP lên rất cao khi trận cần Nurse thiên về phép. Đã nhặt nhiều đỉa thì mua để đỉa và kim bật lên.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Đạn Toxic với đỉa cùng dồn là kích nổ nhanh, đốt và cắt hồi cả đám khi mở chiêu cuối. Địch kháng phép dày thì khó kích hơn. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,6%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cứ bị dồn chết lúc đứng bắn hay đang mở chiêu cuối thì mua. Bị lao vào nhớ dùng Hơi Thuốc Quỷ Ám lên chính mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Magic Carpet** (Món mạnh thay thế): Đường thoát cho Nurse không có chiêu chạy: bay khỏi giao tranh, miễn làm chậm. Lúc ngồi thảm thì không bắn hay bấm chiêu được. Thắng nhiều hơn món cùng giá 3,8%.
- **Scourge** (Món mạnh thay thế): Bật lên tank hay carry cho kháng phép và hào quang đốt máu, rồi bắn kim để kéo dài. Mua khi đội có người lao vào giỏi. Thắng nhiều hơn món cùng giá 4,2%.
- **Lightning Scroll** (Món mạnh thay thế): Ai dính chiêu cuối cũng bị choáng sau một lúc, đứng sau bắn tiếp là dễ hạ. Đi theo chiêu cuối thì giữ khoảng cách, kẻo bị nhắm trước. Thắng nhiều hơn món cùng giá 2,9%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mở chiêu cuối là có lá chắn và AP tạm thời. Lối linh hoạt chỉ mua khi trận này chơi xoay quanh chiêu cuối. Thắng nhiều hơn món cùng giá 4,8%.
- **Healbane** (Chống hồi máu): Đội địch nhiều hồi máu mà chưa có Toxic Bullets thì lấy món rẻ này trước. Cuối trận cần ô thì bán.
- **Indomitable** (Kháng phép): Địch nhiều khống chế thì lên để chiêu cuối không bị cú choáng đầu cắt mất. Rẻ hơn Unstoppable.
- **Spirit Shielding** (Kháng phép): Seven hay Infernus dồn phép vào Nurse đang đứng bắn thì có lá chắn đỡ cú đầu. Hết ô thì bán.
- **Spellbreaker** (Kháng phép): Gặp đội nổ phép mạnh, cú lớn kế tiếp bị giảm hẳn. Đủ để Nurse sống sót bắn tiếp. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Chỉ nên là bản nâng từ giày, không mua thẳng cuối trận. Đội súng bắn quá rát mới tính.
- **Weapon Shielding** (Kháng đạn): Tướng súng lao vào đọ súng với Nurse thì có lá chắn ngay khi bị dồn. Lane bị bắn nhiều cũng nên lấy. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng và làm chậm để kịp mở túi hoặc lướt đi. Gặp đội nhiều khống chế hay đốt máu thì lấy. Thắng nhiều hơn món cùng giá 3,5%.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn, hợp lane đối diện toàn khống chế. Sau lên Indomitable.
- **Unstoppable** (Giải khống chế): Bật trước khi mở chiêu cuối để không bị ngắt. Gặp đội khóa người dày thì mua, ít khống chế thì Indomitable đủ.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **9.6%** số trận dùng build · thắng **50.1%** (−0.9 so với trung bình các lối) · 7 build, 74,151 trận

Món đặc trưng: **Juggernaut**, **Diviner's Kevlar**, **Compress Cooldown**, **Stamina Mastery**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): High-Velocity Rounds (Δ −2.3), Healing Tempo (Δ −2.3), Plated Armor (Δ −6.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Titanic Magazine (~6′) · Extra Stamina (~9′) · Sprint Boots (~10′, Δ +1.6) · Mystic Expansion (~10′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Stamina, Sprint Boots để trụ lane. Restorative Shot, Titanic Magazine, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Healing Booster (~10′) · Healing Rite (~12′) · Compress Cooldown (~15′, phù phép 1) · Quicksilver Reload (~16′, phù phép 1) · Restorative Locket (~18′) · Healing Nova (~19′) · Stamina Mastery (~21′) · Enduring Speed (~22′) · Duration Extender (~22′, phù phép 2, Δ +2.0) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~9′) → Stamina Mastery (~21′), Healing Rite (~12′) → Healing Nova (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~22′) · Superior Duration (~26′, Δ +2.4) · Cheat Death (~35′, Δ +2.8) · Juggernaut (~36′) · Diviner's Kevlar (~41′, Δ +4.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~22′) → Juggernaut (~36′), Duration Extender (~22′) → Superior Duration (~26′), Compress Cooldown (~15′) → Superior Cooldown (~22′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Spirit Burn (~34′, Δ +5.6) · Scourge (~36′, Δ +4.2) · Mystic Reverb (~36′, Δ +3.7) · Siphon Bullets (~38′, Δ +2.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~18′) · Toxic Bullets (~26′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~36′) · Spirit Shielding (~18′) · Spellbreaker (~37′, ⚠ Δ −1.6) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Weapon Shielding (~17′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +3.5) · Reactive Barrier (~28′) · Unstoppable (~36′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Viên đạn kế tiếp hồi máu cho mình, giúp đứng lane lì hơn khi bị cấu. Đồ tạm, lên đồ trâu xong thì bán. Thường bán quanh phút 33.
- **Titanic Magazine** (Đi đường (0–10′)): Băng gấp đôi là gấp đôi số kim hồi máu mỗi lượt. Lối Tank cần nó để vừa đứng trước vừa hồi cho đồng đội phía sau.
- **Extra Stamina** (Đi đường (0–10′)): Thêm một lần lướt để vào ra giao tranh. Mảnh rẻ để lên Stamina Mastery.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy rẻ để xoay lane và chạy khi bị bắt. Sau lên Enduring Speed rồi Juggernaut. Thắng nhiều hơn món cùng giá 1,6%.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Phác Đồ Rút Máu cho đỉa nổ rộng, đẩy lính nhanh và nhặt đỉa đều trên lane. Đồ lane, không cần giữ lâu.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Kim hồi to hơn, Restorative Shot cũng hồi nhiều hơn cho chính mình. Đứng trước mà hồi đều thì lì hơn hẳn.
- **Healing Rite** (Cốt lõi giữa trận (10–22′)): Bấm lên mình hoặc đồng đội để hồi máu và chạy nhanh giữa các pha. Bị trúng đòn là mất, nên dùng lúc rút ra. Sau ghép lên Healing Nova.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu để ném đỉa nhiều hơn, nhặt đỉa nạp kim liên tục khi đứng giữa đám. Sau ghép lên Superior Cooldown. Món riêng của lối Tank, lối khác ít mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phác Đồ Rút Máu: bắn gần hết kim rồi ném đỉa là đầy băng. Giữ dòng hồi máu không bị ngắt khi cả đội đang giữ giao tranh.
- **Restorative Locket** (Cốt lõi giữa trận (10–22′)): Bấm để hồi máu cho bản thân khi đang đứng trước chịu đòn. Thêm một nguồn hồi để Nurse trụ lâu hơn.
- **Healing Nova** (Cốt lõi giữa trận (10–22′)): Hồi máu cho mình và cả đồng đội đứng gần. Lối Tank đứng giữa đội nên mỗi lần bấm là cả cụm cùng lì thêm.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt vào lướt ra nhiều lần. Nurse không có chiêu chạy, đứng trước lại càng cần. Món riêng của lối Tank, lối khác ít mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Bị làm chậm ít đi, vẫn chạy được tới chỗ đồng đội cần. Gặp đội nhiều làm chậm thì mua, sau lên Juggernaut.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Hơi Thuốc Quỷ Ám để hưng phấn lâu hơn, lúc tê liệt sát thương kéo dài hơn. Tiêm kim trước khi cơn kiệt sức tới. Sau này lên Superior Duration. Thắng nhiều hơn món cùng giá 2,0%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Đỉa và Hơi Thuốc Quỷ Ám lên lại nhanh hơn, chiêu cuối hồi chiêu gốc rất dài nên hưởng nhiều. Giữ giao tranh lâu mà vẫn có chiêu để bấm.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Hưng phấn lâu hơn là đỡ đòn lâu hơn, chiêu cuối cũng giữ địch hoảng sợ lâu hơn. Đồ giữ giao tranh rất mạnh. Thắng nhiều hơn món cùng giá 2,4%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Lối Tank lao vào trước nên hay bị dồn chết trước. Mua khi cứ bị cả đội nhảy vào, nhớ dùng Hơi Thuốc Quỷ Ám lên mình. Thắng nhiều hơn món cùng giá 2,8%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Món trâu chính chống súng, nâng lên từ Enduring Speed. Lối Tank cần để đứng trước đội súng mà không tan ngay. Món riêng của lối Tank, lối khác ít mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mở chiêu cuối giữa đám là có lá chắn và thêm AP. Giữ chiêu cuối chạy trọn mà không bị đánh bật. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Spirit Burn** (Món mạnh thay thế): Giữ chút sát thương để lối Tank không bị phớt lờ, chiêu cuối trúng cả đám là cắt hồi máu cả đội địch. Mua khi đã đủ trâu. Thắng nhiều hơn món cùng giá 5,6%.
- **Scourge** (Món mạnh thay thế): Bật lên mình khi lao vào: thêm kháng phép, kháng hiệu ứng và hào quang đốt máu đám xung quanh. Bắn kim để kéo dài. Thắng nhiều hơn món cùng giá 4,2%.
- **Mystic Reverb** (Món mạnh thay thế): Đồ phép cuối trận cho đỉa nổ mạnh hơn. Lối Tank chỉ mua khi đã dư tiền và muốn có thêm sức đe dọa. Thắng nhiều hơn món cùng giá 3,7%.
- **Siphon Bullets** (Món mạnh thay thế): Đạn hút máu tối đa của địch về cho mình, đánh càng lâu càng lì. Hợp khi Nurse đứng trước đọ lâu với tank địch. Thắng nhiều hơn món cùng giá 2,1%.
- **Healbane** (Chống hồi máu): Gặp đội nhiều hồi máu thì mua: đỉa trúng ai là người đó hồi ít đi. Hạ được đứa đang dính thì mình hồi một cục máu.
- **Toxic Bullets** (Chống hồi máu): Cắt hồi máu bằng đạn, đốt theo máu tối đa. Hợp khi Nurse đứng trước bắn mãi vào tank địch nhiều hồi máu.
- **Indomitable** (Kháng phép): Giữ chiêu cuối chạy qua cú choáng đầu tiên. Gặp nhiều khống chế khi lao vào thì lên sớm.
- **Spirit Shielding** (Kháng phép): Bị đội phép nhắm vào khi đứng trước thì có lá chắn đỡ cú đầu. Hết ô cho đồ trâu lớn thì bán.
- **Spellbreaker** (Kháng phép): Cú phép lớn kế tiếp bị giảm mạnh. Gặp đội nổ phép nặng thì mua để Nurse đứng trước không bị hạ trong một nhịp. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Weapon Shielding** (Kháng đạn): Tướng súng dồn vào Nurse khi lao lên thì có lá chắn ngay. Rẻ, gặp lane bị bắn nhiều cũng nên lấy. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng và làm chậm khi đứng giữa đám. Mảnh để lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 3,5%.
- **Reactive Barrier** (Giải khống chế): Mỗi lần dính choáng là có lá chắn, rất hợp người lao vào trước. Sau lên Indomitable.
- **Unstoppable** (Giải khống chế): Bật lúc lao vào để không bị khóa, rồi mở chiêu cuối cho trọn. Địch ít khống chế thì Indomitable rẻ hơn.

</details>

## Paradox

Thắng chung **46.8%** (hạng 33/44) · 3 lối build

### 1. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **73.4%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 22 build, 862,579 trận

Kỹ năng: `3 3 1 1 2 4 4 3 3 4 2 2 1 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 2. Tường Thời Gian → 1. Lựu Đạn Xung → 4. Nghịch Lý Tráo Đổi

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · High-Velocity Rounds (~3′) · Opening Rounds (~7′) · Mystic Burst (~11′) · Extra Health (~14′) | Mua lần lượt từ trái sang phải. Extra Health để trụ lane. Restorative Shot, High-Velocity Rounds, Opening Rounds, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Sharpshooter (~11′, ⚠ Δ −1.6) · Fortitude (~18′) · Tankbuster (~18′) · Express Shot (~19′) · Compress Cooldown (~20′, phù phép 4) · Weakening Headshot (~31′, Δ +2.9) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: High-Velocity Rounds (~3′) → Express Shot (~19′), Mystic Burst (~11′) → Tankbuster (~18′), Long Range (~8′) → Sharpshooter (~11′), High-Velocity Rounds (~3′) → Sharpshooter (~11′), Extra Health (~14′) → Fortitude (~18′). |
| Sức mạnh cuối trận (20′+) | Hollow Point (~23′) · Superior Cooldown (~27′) · Spirit Burn (~34′, Δ +1.7) · Crippling Headshot (~40′, Δ +2.7) · Lucky Shot (~42′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~20′) → Superior Cooldown (~27′), Weakening Headshot (~31′) → Crippling Headshot (~40′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Diviner's Kevlar (~41′, Δ +6.0) · Ethereal Shift (~43′, Δ +3.3) · Silencer (~45′, Δ +3.3) · Cheat Death (~45′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~40′) · Spellbreaker (~40′) · Counterspell (~25′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~33′) · Dispel Magic (~27′) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Bị cấu ngay pha đổi máu đầu tiên thì mua trước, mỗi viên kế tiếp hồi lại chút máu. Đồ tạm, cần ô thì bán đầu tiên. Thường bán quanh phút 35.
- **High-Velocity Rounds** (Đi đường (0–10′)): Sát thương súng rẻ kèm tốc đạn, phát Súng Tỉa Động Năng bay nhanh hơn nên dễ trúng hơn trên lane. Sau lên Opening Rounds, Sharpshooter hoặc Express Shot.
- **Opening Rounds** (Đi đường (0–10′)): Mở pha bằng Súng Tỉa Động Năng vào đứa còn đầy máu là ăn trọn phần cộng thêm. Cuối trận cần ô thì bán.
- **Mystic Burst** (Đi đường (0–10′)): Phát tỉa kích được món này, đổi máu ở lane có thêm cú nổ phép. Giữ lại để ghép lên Tankbuster cho nửa phép của lối.
- **Extra Health** (Đi đường (0–10′)): Máu rẻ, gặp lane cận chiến hay lane hung hăng thì lên sớm. Giữ lại để ghép thành Fortitude.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Paradox vốn đánh từ xa nên gần như lúc nào cũng ăn thêm sát thương, cả súng thường lẫn phát tỉa. Sau lên Sharpshooter.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Cú tăng sát thương lớn nhất cho phát tỉa ở lối này. Đứng xa là bắn rất đau, đổi lại hơi chậm chân. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Máu dày, ra khỏi giao tranh một chút là hồi nhanh. Paradox hay kéo khoảng cách nên dễ kích, thay được Stamina Mastery.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Nửa phép của lối: phát tỉa nổ thêm sát thương xuyên kháng phép. Hồi chiêu tỉa chạy từ lúc tụ lực, nên tụ sẵn và nhả đúng lúc.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Chờ hồi xong rồi bắn phát tỉa, đạn đôi sát thương tăng mạnh. Mua cùng lúc nâng tỉa cấp cuối là đi săn được.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nghịch Lý Tráo Đổi để đổi chỗ thường hơn, kéo đứa lỡ bước về phía đội mình. Rẻ, cũng góp vào mốc AP đầu. Sau này lên Superior Cooldown.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là địch tụt kháng đạn, cả súng thường lẫn phát tỉa đều đau hơn. Nhắm chuẩn thì lấy, sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,9%.
- **Hollow Point** (Sức mạnh cuối trận (20′+)): Còn khỏe là bắn đau hơn và giảm kháng đạn mục tiêu, phát tỉa cũng kích được. Hợp lối đứng xa an toàn của Paradox.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu mọi kỹ năng, thứ đáng nhất là Súng Tỉa Động Năng. Dư tiền hẵng mua, đừng ưu tiên.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Phát tỉa cộng Lựu Đạn Xung là đủ kích, nổ thêm và cắt hồi máu. Địch không có ai hồi máu thì cân nhắc Crippling Headshot. Thắng nhiều hơn món cùng giá 1,7%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Trúng đầu là giảm cả hai loại kháng và cắt hồi máu, mạnh trong giao tranh dài. Đội đã có người mua thì đổi sang Lucky Shot. Thắng nhiều hơn món cùng giá 2,7%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Chốt phần súng cuối trận, đạn thường đều tay đau hơn. Hợp khi Paradox bắn thường nhiều giữa các phát tỉa. Thắng nhiều hơn món cùng giá 4,6%.
- **Diviner's Kevlar** (Món mạnh thay thế): Mỗi lần Nghịch Lý Tráo Đổi là có lá chắn và AP, đổi chỗ vào giữa địch đỡ chết hơn. Mua khi muốn chơi đổi chỗ hổ báo. Thắng nhiều hơn món cùng giá 6,0%.
- **Ethereal Shift** (Món mạnh thay thế): Bị nhắm bằng chiêu trò gì cuối trận thì bấm để miễn sát thương một nhịp. Còn sống là còn bắn tỉa kéo trận. Thắng nhiều hơn món cùng giá 3,3%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, lại làm địch đánh phép yếu đi. Gặp đội sống nhờ chiêu thì rất mạnh, còn phá được Indomitable. Thắng nhiều hơn món cùng giá 3,3%.
- **Cheat Death** (Món mạnh thay thế): Bị lao vào dồn mà chết thì sống lại một nhịp để chạy. Đồ sống cuối trận cho tay bắn đứng xa hay bị nhắm. Thắng nhiều hơn món cùng giá 4,2%.
- **Indomitable** (Kháng phép): Chặn khống chế cứng như Holliday, Mo, Phantom Strike, Abrams. Cuối trận gặp nhiều choáng lao vào Paradox thì mua.
- **Spellbreaker** (Kháng phép): Lash hay một tướng phép đang feed nổ một phát là chết thì đây là món khắc chế đầu tiên.
- **Counterspell** (Kháng phép): Gạt đúng lúc để chặn trọn chiêu cuối diện rộng hay khóa mục tiêu như Lash, Mo. Gạt được còn hồi máu, nên cứ gạt giữa giao tranh.
- **Battle Vest** (Kháng đạn): Còn khỏe là có thêm sát thương, hồi máu và kháng đạn, cùng điều kiện với Hollow Point. Món xanh mặc định cho lối bắn xa.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi. Lane dính nhiều làm chậm, đốt máu khó chịu thì mua.
- **Dispel Magic** (Giải khống chế): Xóa sạch hiệu ứng bất lợi, kể cả trói chân tầm xa kiểu Vindicta. Gặp Infernus, Mirage, Haze, Venator đốt máu dày thì lấy.
- **Reactive Barrier** (Giải khống chế): Có lá chắn mỗi lần dính choáng hay câm lặng, chủ yếu chống Bebop. Địch nhiều khống chế thì nâng lên Indomitable.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **18.3%** số trận dùng build · thắng **46.4%** (−0.7 so với trung bình các lối) · 14 build, 214,903 trận

Kỹ năng: `1 1 3 3 2 3 4 2 2 4 4 3 4 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian → 1. Lựu Đạn Xung

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Transcendent Cooldown (Δ −2.1), Echo Shard (Δ −2.2), Healbane (Δ −3.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~6′) · Arcane Surge (~7′) · Extra Spirit (~10′) · Mystic Expansion (~10′, phù phép 1) · Extra Stamina (~11′) · Mystic Burst (~18′) | Mua lần lượt từ trái sang phải. Extra Stamina để trụ lane. High-Velocity Rounds, Arcane Surge, Extra Spirit, Mystic Expansion, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′) · Duration Extender (~11′, phù phép 1) · Improved Spirit (~15′) · Slowing Hex (~15′) · Express Shot (~17′) · Stamina Mastery (~21′) · Compress Cooldown (~22′, phù phép 4) · Mystic Vulnerability (~30′, Δ +3.4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~10′) → Improved Spirit (~15′), Extra Stamina (~11′) → Stamina Mastery (~21′), High-Velocity Rounds (~6′) → Express Shot (~17′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.2) · Superior Cooldown (~26′) · Spirit Burn (~33′, Δ +1.7) · Escalating Exposure (~37′, Δ +2.2) · Diviner's Kevlar (~41′, Δ +6.0) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~11′) → Superior Duration (~25′), Mystic Vulnerability (~30′) → Escalating Exposure (~37′), Compress Cooldown (~22′) → Superior Cooldown (~26′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Magic Carpet (~36′, Δ +3.8) · Divine Barrier (~37′, Δ +3.4) · Ethereal Shift (~42′, Δ +3.3) · Spellslinger (~45′, Δ +7.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spellbreaker (~39′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~32′) · Dispel Magic (~27′) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Lối AP vẫn mua vì phát Súng Tỉa Động Năng bay nhanh hơn, dễ trúng hơn. Sau ghép lên Express Shot.
- **Arcane Surge** (Đi đường (0–10′)): Lướt nhảy rồi ném Lựu Đạn Xung hay bắn tỉa để chiêu đó xa hơn, lâu hơn và đau hơn. Hợp lối nổ chiêu từ xa.
- **Extra Spirit** (Đi đường (0–10′)): AP rẻ cho lane, Lựu Đạn Xung với phát tỉa cùng đau hơn. Sau ghép lên Improved Spirit.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Lựu Đạn Xung cho vùng xung rộng hơn, lính và tướng lane khó đi ra khỏi. Mảnh lên Greater Expansion.
- **Extra Stamina** (Đi đường (0–10′)): Thêm thể lực để giữ khoảng cách, nổ chiêu xong là lướt ra. Không bị trúng đòn thì khỏi cần đồ thủ. Sau này lên Stamina Mastery.
- **Mystic Burst** (Đi đường (0–10′)): Phát tỉa kích món này, lane có thêm cú nổ phép khá đau. Cuối trận yếu dần, có thể bán khi cần ô.
- **Monster Rounds** (Đi rừng & lên tiền): Cần đẩy lính mạnh hơn hoặc muốn lao trụ thì mua, đỡ sát thương từ lính và trụ. Đồ tạm, bán khi có đồ phép. Thường bán quanh phút 28.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là thêm sát thương, hồi máu và kháng đạn. Món xanh rẻ để lối AP đứng vững giữa các lần nổ chiêu.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Xung: xung kéo dài, làm chậm lâu hơn, một trái dọn được cả bãi quái lớn. Sau lên Superior Duration.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP cho mọi chiêu, nhất là Lựu Đạn Xung đánh nhiều nhịp. Món nền của lối nổ chiêu.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Làm chậm và khóa kỹ năng di chuyển của mục tiêu, rồi ném Lựu Đạn Xung vào là khó thoát. Gặp Mina, Mirage, Apollo, Calico thì lấy.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Phát tỉa bắn đôi với sát thương tăng mạnh. Lối AP vẫn giữ để phát mở màn đủ đau trước khi xả chiêu.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt để giữ khoảng cách sau khi xả chiêu. Lối AP thiếu máu nên cơ động là cách sống.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Nghịch Lý Tráo Đổi để đổi chỗ thường hơn, kéo đứa yếu vào giữa vùng Lựu Đạn Xung. Rẻ, sau lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Lựu Đạn Xung trúng là địch tụt kháng phép, mọi chiêu sau đó đều đau hơn. Sau lên Escalating Exposure. Thắng nhiều hơn món cùng giá 3,4%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Lựu Đạn Xung xung lâu hơn, Tường Thời Gian đứng lâu hơn. Chiêu nào cũng kéo dài, hợp lối nổ chiêu. Thắng nhiều hơn món cùng giá 2,2%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Lối AP thì món này có giá hơn: Lựu Đạn Xung, tường và phát tỉa đều quay vòng nhanh. Vẫn mua sau các món sát thương chính.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Phát tỉa cộng Lựu Đạn Xung là kích ngay, nổ thêm và cắt hồi máu. Món dồn sát thương cuối trận của lối AP. Thắng nhiều hơn món cùng giá 1,7%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Lựu Đạn Xung đánh nhiều nhịp nên cộng dồn rất nhanh, chiêu sau đau hơn chiêu trước. Ngang Crippling Headshot, chọn một. Thắng nhiều hơn món cùng giá 2,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mỗi lần Nghịch Lý Tráo Đổi là có lá chắn và thêm AP, đổi chỗ xong vẫn đủ sống để xả chiêu. Mua khi hay đổi vào giữa địch. Thắng nhiều hơn món cùng giá 6,0%.
- **Magic Carpet** (Món mạnh thay thế): Bay khỏi giao tranh, miễn làm chậm, dùng để chạy hoặc đổi chỗ đứng ném chiêu. Lúc ngồi thảm không bấm chiêu được. Thắng nhiều hơn món cùng giá 3,8%.
- **Divine Barrier** (Món mạnh thay thế): Xóa được chiêu cuối của Pocket, cho lá chắn và tốc chạy. Cũng dùng để cứu carry của đội. Thắng nhiều hơn món cùng giá 3,4%.
- **Ethereal Shift** (Món mạnh thay thế): Xả hết chiêu mà bị lao vào thì bấm để miễn sát thương, chờ chiêu hồi. Lối AP mỏng máu nên rất cần. Thắng nhiều hơn món cùng giá 3,3%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần bấm chiêu hay trang bị là bắn và nạp đạn nhanh hơn. Xen súng vào giữa các lần nổ chiêu. Thắng nhiều hơn món cùng giá 7,4%.
- **Crippling Headshot** (Chống hồi máu): Đội địch nhiều hồi máu mà chưa có Spirit Burn thì lấy, trúng đầu là cắt hồi và giảm kháng. Đã có người trong đội mua thì thôi. Thắng nhiều hơn món cùng giá 2,7%.
- **Indomitable** (Kháng phép): Chặn khống chế cứng như Holliday, Mo, Phantom Strike, Abrams đang nhắm vào tay nổ chiêu đứng sau. Cuối trận rất đáng mua.
- **Spellbreaker** (Kháng phép): Gặp tướng phép đang feed dồn một phát là chết thì mua. Cú phép lớn kế tiếp bị giảm mạnh.
- **Counterspell** (Kháng phép): Gạt đúng lúc để chặn chiêu cuối diện rộng hay khóa mục tiêu. Gạt thành công còn có hồi máu và thêm AP.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi. Bị khóa ít đi là có thêm thời gian ném chiêu.
- **Dispel Magic** (Giải khống chế): Xóa sạch trói chân, đốt máu đang dính. Gặp Vindicta, Infernus, Mirage, Haze hay đội nhiều hiệu ứng thì lấy.
- **Reactive Barrier** (Giải khống chế): Dính choáng hay câm lặng là có lá chắn, chủ yếu chống Bebop. Gặp nhiều khống chế thì nâng lên Indomitable.

</details>

### 3. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **7.3%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 1 build, 86,311 trận

Món đặc trưng: **Lifestrike**, **Spirit Snatch**, **Colossus**, **Enchanter's Emblem**

Kỹ năng: `1 1 3 2 1 3 4 3 4 4 2 2 1 3 4` · nâng tối đa 1. Lựu Đạn Xung → 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.2), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −6.1), Silence Wave (Δ −7.0), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Healbane (Δ −3.8), Decay (Δ −10.1), Toxic Bullets (Δ −3.7), Return Fire (Δ −11.1), Metal Skin (Δ −9.4), Echo Shard (Δ −2.2), Stalker (Δ −3.5), Capacitor (Δ −3.9), Spirit Strike (Δ −4.0), Extra Charge (Δ −4.4), Rusted Barrel (Δ −6.9), Suppressor (Δ −3.8), Melee Lifesteal (Δ −3.0), Spirit Shielding (Δ −3.1), Weapon Shielding (Δ −6.1), Bullet Resilience (Δ −4.9), Rescue Beam (Δ −5.8), Plated Armor (Δ −5.3), Mystic Reverb (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~5′, bán sau) · High-Velocity Rounds (~6′) · Healing Rite (~7′, ⚠ Δ −2.0, bán sau) · Sprint Boots (~9′) · Melee Lifesteal (~10′, ⚠ Δ −3.0) · Grit (~18′) | Mua lần lượt từ trái sang phải. Healing Rite, Sprint Boots, Melee Lifesteal, Grit để trụ lane. Close Quarters, High-Velocity Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~10′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~12′) · Trophy Collector (~12′) · Spirit Strike (~12′, ⚠ Δ −4.0) · Battle Vest (~14′) · Extra Health (~14′) · Enchanter's Emblem (~16′) · Stamina Mastery (~18′) · Lifestrike (~21′, ⚠ Δ −1.8) · Guardian Ward (~21′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Melee Lifesteal (~10′) → Lifestrike (~21′), Extra Stamina (~12′) → Stamina Mastery (~18′), Sprint Boots (~9′) → Trophy Collector (~12′), Grit (~18′) → Guardian Ward (~21′). |
| Sức mạnh cuối trận (20′+) | Spirit Snatch (~23′) · Phantom Strike (~35′) · Diviner's Kevlar (~37′, Δ +6.0) · Colossus (~39′, Δ +3.5) · Cheat Death (~46′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Strike (~12′) → Spirit Snatch (~23′), Extra Health (~14′) → Colossus (~39′). Hết ô thì bán theo thứ tự: Healing Rite, Close Quarters, Monster Rounds. |
| Món mạnh thay thế | Divine Barrier (~40′, Δ +3.4) · Siphon Bullets (~41′, Δ +3.2) · Silencer (~43′, Δ +3.3) · Lucky Shot (~43′, Δ +4.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) · Crippling Headshot (~37′, Δ +2.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~41′) · Spellbreaker (~40′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~33′) · Dispel Magic (~28′) · Reactive Barrier (~28′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Lối đấm tay đứng sát nên lấy cái này thay Monster Rounds, đánh gần là ăn thêm sát thương súng. Đồ lane, hết ô thì bán. Thường bán quanh phút 30.
- **High-Velocity Rounds** (Đi đường (0–10′)): Sát thương súng rẻ để cấu và ăn lính, phát tỉa cũng bay nhanh hơn. Đồ lane nhẹ trước khi có đồ đấm.
- **Healing Rite** (Đi đường (0–10′)): Bấm lên mình sau pha đổi máu để hồi lại và chạy nhanh. Bị trúng đòn là mất, nên dùng lúc lùi về. Đồ tạm. Thường bán quanh phút 27. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy và chút hồi máu, tiện đi nhặt hộp và farm quái giữa các đợt lính. Sau lên Trophy Collector.
- **Melee Lifesteal** (Đi đường (0–10′)): Cú đấm kế tiếp hồi máu cho mình, đánh tướng mới hồi đủ. Mảnh đầu của lối đấm tay, sau lên Lifestrike. Thắng ít hơn món cùng giá 3,0% nhưng lối này gần như phải có.
- **Grit** (Đi đường (0–10′)): Lá chắn nhanh để gồng đổi đấm ở lane. Sau ghép lên Guardian Ward hoặc Reactive Barrier.
- **Monster Rounds** (Đi rừng & lên tiền): Cần đẩy lính hoặc lao trụ thì mua, đỡ sát thương từ lính và trụ. Đồ tạm, có đồ đấm thì bán.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm lướt để áp sát bắt người rồi đấm. Lối này cần chạm được vào địch, nên thể lực quan trọng. Sau này lên Stamina Mastery.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Hỗ trợ hay hạ gục là thêm tốc chạy và tầm kỹ năng, cộng dồn giữ cả khi chết. Lấy khi đang thắng và hay lao vào giao tranh.
- **Spirit Strike** (Cốt lõi giữa trận (10–22′)): Đấm trúng tướng là cộng thêm sát thương phép và giảm kháng phép của nó. Mảnh rẻ, sau lên Spirit Snatch. Thắng ít hơn món cùng giá 4,0% nhưng lối này gần như phải có.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là thêm sát thương, hồi máu và kháng đạn. Món xanh đáng tiền trước khi lao vào đấm.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Máu rẻ để đứng gần mà không bị hạ ngay. Lối này giữ lại để ghép lên Colossus.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng phép, AP và giảm hồi chiêu. Giúp Nghịch Lý Tráo Đổi với Lựu Đạn Xung quay vòng nhanh để bắt người đấm. Món riêng của lối Melee, lối khác ít mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm nhiều lần lướt để dí theo địch. Tầm đấm rất ngắn nên bám được mới có sát thương.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Món chủ lực của lối: mỗi cú đấm làm chậm và hút máu về. Đấm trúng tướng là vừa giữ chân vừa hồi để đánh tiếp. Món riêng của lối Melee, lối khác ít mua. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn và tốc chạy, bật lên mình trước khi lao vào đấm. Lane khó thì mua, sau lên Divine Barrier nếu địch nhiều hiệu ứng.
- **Spirit Snatch** (Sức mạnh cuối trận (20′+)): Đấm trúng tướng là cướp kháng phép và AP của nó, đấm càng nhiều mình càng mạnh. Ghép từ Spirit Strike. Món riêng của lối Melee, lối khác ít mua.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Dịch chuyển tới đứa máu yếu, kéo xuống đất và tước vũ khí. Mở pha đấm cực gọn cho lối này.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Nghịch Lý Tráo Đổi kéo mình vào giữa địch, có lá chắn với AP là đứng đấm lâu hơn. Rất hợp lối Melee. Thắng nhiều hơn món cùng giá 6,0%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Đổi chỗ vào giữa địch rồi bấm để to ra, lì hẳn và làm chậm cả đám. Địch chạy chậm thì đấm dễ trúng. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Lao vào đấm thì hay bị dồn trước. Chết một lần không chết, đấm thêm vài cú hoặc chạy. Thắng nhiều hơn món cùng giá 4,2%.
- **Divine Barrier** (Món mạnh thay thế): Bật lên mình để xóa làm chậm, trói chân khi đang dí người, kèm lá chắn. Xóa được cả chiêu cuối của Pocket. Thắng nhiều hơn món cùng giá 3,4%.
- **Siphon Bullets** (Món mạnh thay thế): Đạn hút máu tối đa của địch, mua sớm thì cuối trận máu rất dày. Gặp đội tank nhiều máu mà phải đứng sát đấm thì gần như phải có. Thắng nhiều hơn món cùng giá 3,2%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, đứa bị dính không bấm chiêu chạy được. Hợp khi cần giữ địch đứng yên cho mình đấm. Thắng nhiều hơn món cùng giá 3,3%.
- **Lucky Shot** (Món mạnh thay thế): Lối đấm tay vẫn bắn giữa các cú đấm, món này cho đạn thường đều tay đau hơn. Chỉ mua khi đồ đấm đã đủ. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Chống hồi máu): Đấm Spirit Snatch cộng Lựu Đạn Xung là đủ kích, đốt và cắt hồi máu. Gặp đội hút máu, hồi máu đọ đấm với mình thì mua. Thắng nhiều hơn món cùng giá 1,7%.
- **Crippling Headshot** (Chống hồi máu): Trúng đầu là giảm kháng và cắt hồi máu. Đấm tay thì khó nhắm đầu, nên chỉ lấy khi địch nhiều hồi máu mà mình vẫn bắn nhiều. Thắng nhiều hơn món cùng giá 2,7%.
- **Indomitable** (Kháng phép): Lao vào đấm là dễ dính choáng. Gặp Holliday, Mo, Abrams thì lên để không bị khóa giữa đám.
- **Spellbreaker** (Kháng phép): Áp sát là ăn trọn cú nổ phép của địch. Gặp tướng phép đang feed thì mua để không bị hạ một phát.
- **Counterspell** (Kháng phép): Gạt chiêu đúng lúc khi đang áp sát, chặn trọn chiêu cuối khóa mục tiêu. Gạt thành công còn hồi máu, rất hợp đứng gần.
- **Debuff Reducer** (Giải khống chế): Rút ngắn làm chậm và hiệu ứng lên mình, lao vào đấm bám người dễ hơn. Sau lên Spellbreaker.
- **Dispel Magic** (Giải khống chế): Xóa sạch làm chậm, trói chân đang dính để dí tiếp. Gặp Vindicta, Infernus, Haze đốt máu dày thì lấy.
- **Reactive Barrier** (Giải khống chế): Lao vào bị choáng hay câm lặng là có lá chắn ngay. Ghép từ Grit, sau lên Indomitable.

</details>

## Pocket

Thắng chung **44.4%** (hạng 43/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Burst thì ít đồ trâu, dồn hết vào sát thương, nhớ đứng chỗ an toàn.*  
Chiếm **45.5%** số trận dùng build · thắng **43.7%** (−0.3 so với trung bình các lối) · 18 build, 308,290 trận

Món đặc trưng: **Swift Striker**

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Battle Vest (Δ −2.3), Cultist Sacrifice (Δ −2.8), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~2′, bán sau) · Mystic Burst (~3′) · Restorative Shot (~4′, bán sau) · Mystic Expansion (~18′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Restorative Shot, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Rapid Rounds (~10′) · Swift Striker (~11′, ⚠ Δ −1.7) · Cold Front (~12′) · Compress Cooldown (~16′, phù phép 2) · Warp Stone (~17′) · Tankbuster (~17′) · Superior Cooldown (~20′) · Duration Extender (~24′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP Burst, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~16′) → Superior Cooldown (~20′), Mystic Burst (~3′) → Tankbuster (~17′), Rapid Rounds (~10′) → Swift Striker (~11′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~27′) · Greater Expansion (~28′, Δ +2.0) · Ethereal Shift (~35′, Δ +3.9) · Cheat Death (~39′, Δ +5.4) · Diviner's Kevlar (~41′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~18′) → Greater Expansion (~28′), Duration Extender (~24′) → Superior Duration (~27′). Hết ô thì bán theo thứ tự: Restorative Shot, Extra Regen. |
| Món mạnh thay thế | Spiritual Overflow (~38′, Δ +3.2) · Indomitable (~41′, Δ +2.0) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~28′, ⚠ Δ −1.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~33′) · Debuff Reducer (~31′) · Dispel Magic (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ và an toàn nhất ở lane. Đồ tạm, cần ô cho đồ nổ chiêu thì bán. Thường bán quanh phút 30.
- **Mystic Burst** (Đi đường (0–10′)): Áo Choàng Bay lần nào cũng kích được, cấu máu và cướp quái ở lane đau hơn. Sau ghép lên Tankbuster.
- **Restorative Shot** (Đi đường (0–10′)): Hồi máu mà vẫn đánh hổ được ở lane, gặp tướng to con thì hồi càng nhiều. Sau bán lấy ô. Thường bán quanh phút 29.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Đạn cho vùng nổ rộng ra, ngắm dễ hẳn khi cấu lane. Mảnh lên Greater Expansion.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính và dọn quái đầu trận nhanh hơn để có tiền sớm cho đồ phép. Giữ lại để lên Cultist Sacrifice.
- **Rapid Rounds** (Cốt lõi giữa trận (10–22′)): Tốc bắn rẻ cho những lúc bắn xen giữa các chiêu. Mảnh để lên Swift Striker.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh hơn hẳn, nhất là lúc có buff súng từ Áo Choàng Bay. Lấp khoảng trống chờ chiêu hồi bằng đạn. Món riêng của lối AP Burst, lối khác ít mua. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thêm một cú nổ có làm chậm, ném trước Mưa Đạn để địch khó chạy khỏi vùng. Dọn lính, quái cũng nhanh.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để có thêm lượt lao vào nổ chiêu rồi dịch chuyển ra. Sau lên Superior Cooldown.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Nổ xong cả combo là lướt thẳng ra khỏi giao tranh, kèm kháng đạn. Lối Burst ít đồ trâu nên rất cần thêm đường thoát.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú mở đầu nổ mạnh, xuyên kháng phép mà không tốn nhiều tiền. Cộng dồn khuếch đại của Mưa Đạn không tăng phần sát thương này.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Pocket đánh theo vòng hồi chiêu, chiêu về nhanh là nổ thêm được một vòng combo. Nối từ Compress Cooldown.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để áo bay lâu hơn, nổ chiêu xong dịch chuyển ra được xa hơn. Sau lên Superior Duration.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Đọa Đày đốt lâu hơn, buff súng của Áo Choàng Bay cũng dài hơn, Spirit Burn kéo dài theo. Có thể lấy sớm.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Mọi chiêu với xa hơn, Đọa Đày phủ trúng nhiều người hơn. Kèm chút kháng phép, siêu cuối trận cần ô thì bán. Thắng nhiều hơn món cùng giá 2,0%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Nổ chiêu xong bị lao vào thì bấm để miễn sát thương, chờ chiêu hồi hoặc nạp đạn. Lối Burst mỏng máu nên gần như món cứu mạng. Thắng nhiều hơn món cùng giá 3,9%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Sống qua cú dồn chí mạng rồi dùng Áo Choàng Bay hay Va Li Phù Thủy chạy. Hay bị bắt trước khi kịp nổ chiêu thì lấy sớm. Thắng nhiều hơn món cùng giá 5,4%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mở Đọa Đày là có lá chắn và thêm AP, combo cuối trận càng đau. Hợp giao tranh tổng. Thắng nhiều hơn món cùng giá 4,2%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích tốc bắn, AP và hút máu phép, chỉ tốn một ô. Hợp khi Pocket bắn nhiều xen giữa các chiêu. Thắng nhiều hơn món cùng giá 3,2%.
- **Indomitable** (Món mạnh thay thế): Tự giải khống chế cứng. Gặp Mo & Krill hay chiêu khóa người nặng nhắm vào tay nổ chiêu thì lấy. Thắng nhiều hơn món cùng giá 2,0%.
- **Spirit Burn** (Chống hồi máu): Đọa Đày và Mưa Đạn kích lên nhiều đứa cùng lúc, đốt thêm và cắt hồi máu. Món dồn sát thương cuối trận, có rồi thì bán Healbane. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Spellbreaker** (Kháng phép): Gặp Holliday, Talon hay tướng nổ phép nhắm vào Pocket thì lấy, cú lớn kế tiếp bị giảm mạnh. Lối Burst không có nhiều máu để gồng.
- **Counterspell** (Kháng phép): Va Li Phù Thủy đang hồi thì gạt chiêu địch ném vào mình. Chặn được cả choáng đoán trước được.
- **Reactive Barrier** (Giải khống chế): Lane gặp nhiều choáng thì có lá chắn mỗi lần dính. Sau lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Làm chậm, câm lặng, choáng đều ngắn lại, sớm chui được vào Va Li Phù Thủy. Gặp Paradox, Lady Geist thì lấy.
- **Dispel Magic** (Giải khống chế): Bị câm lặng hay Slowing Hex mà không chui va li được là chết. Món này xóa hết, gần như trận nào cũng đáng.

</details>

### 2. AP Trâu · Sống dai

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục. Bản Trâu thì thêm máu và kháng, sống lâu hơn khi bị lao vào.*  
Chiếm **54.3%** số trận dùng build · thắng **44.2%** (+0.2 so với trung bình các lối) · 21 build, 367,944 trận

Món đặc trưng: **Enchanter's Emblem**, **Cold Front**

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.8), Spirit Shielding (Δ −2.3), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4), Unstoppable (Δ −2.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Extra Regen (~6′, bán sau) · Cold Front (~8′) · Mystic Expansion (~15′, phù phép 1) · Grit (~19′, Δ +2.0) | Mua lần lượt từ trái sang phải. Extra Regen, Grit để trụ lane. Mystic Burst, Cold Front, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Compress Cooldown (~17′, phù phép 2) · Majestic Leap (~17′) · Tankbuster (~18′) · Duration Extender (~19′, phù phép 2) · Superior Cooldown (~21′) | Mấy món làm nên sức mạnh của lối AP Trâu, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~3′) → Tankbuster (~18′), Compress Cooldown (~17′) → Superior Cooldown (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~24′) · Greater Expansion (~27′, Δ +2.0) · Cheat Death (~39′, Δ +5.4) · Ethereal Shift (~40′, Δ +3.9) · Diviner's Kevlar (~40′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~19′) → Superior Duration (~24′), Mystic Expansion (~15′) → Greater Expansion (~27′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Torment Pulse (~28′, Δ +3.4) · Indomitable (~38′, Δ +2.0) · Phantom Strike (~38′, Δ +2.8) · Infuser (~41′, Δ +2.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~29′, ⚠ Δ −1.9) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~25′) · Debuff Reducer (~31′) · Dispel Magic (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Cấu lane và cướp quái bằng Áo Choàng Bay đau hơn. Lối Trâu vẫn cần sát thương nên giữ để ghép Tankbuster.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ để đứng lane lâu. Cần ô thì bán, nhưng nâng Grit lên món lá chắn trước đã. Thường bán quanh phút 29.
- **Cold Front** (Đi đường (0–10′)): Lối Trâu mua sớm từ lane: nổ thêm có làm chậm, ném trước Mưa Đạn cho địch khó chạy. Cuối trận cần ô thì bán. Món riêng của lối AP Trâu, lối khác ít mua.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Mưa Đạn cho vùng nổ rộng, đứng xa hơn mà vẫn trúng. Mảnh lên Greater Expansion.
- **Grit** (Đi đường (0–10′)): Lá chắn để đổi máu và đỡ khi bị lao vào lúc va li đang hồi. Sau ghép lên Reactive Barrier hoặc món lá chắn hợp trận. Thắng nhiều hơn món cùng giá 2,0%.
- **Monster Rounds** (Đi rừng & lên tiền): Đẩy lính và dọn quái nhanh để có tiền đều. Giữ lại để lên Cultist Sacrifice.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Bù phần kháng phép thấp sẵn có của Pocket khi còn khỏe, kèm AP và giảm hồi chiêu. Món xanh chính của lối Trâu. Món riêng của lối AP Trâu, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để có thêm lượt dịch chuyển, bị lao vào là thoát được ngay. Sau lên Superior Cooldown.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Bay lên kèm lá chắn rồi đáp vào giữa địch mở Đọa Đày. Hồi chiêu dài nên dành cho pha mở giao tranh.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Cú nổ mở pha xuyên kháng phép, rẻ mà đau. Giúp bản Trâu vẫn có sát thương ra hồn.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Áo Choàng Bay để áo bay lâu hơn, dịch chuyển ra xa hơn khi bị dí. Sau lên Superior Duration.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Chiêu về nhanh hơn, Áo Choàng Bay với va li sẵn sàng hơn để sống. Nối từ Compress Cooldown.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Đọa Đày lâu hơn, áo choàng bay lâu hơn, hiệu ứng trang bị cũng kéo dài. Đứng giữa giao tranh lâu thì càng có lợi.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Đọa Đày phủ nhiều người hơn, lại thêm chút kháng phép cho bản Trâu. Siêu cuối trận cần ô thì bán. Thắng nhiều hơn món cùng giá 2,0%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Bản Trâu hay đứng gần giao tranh hơn nên dễ bị dồn. Chết hụt một lần rồi dùng Áo Choàng Bay hay Va Li Phù Thủy chạy về. Thắng nhiều hơn món cùng giá 5,4%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bị cả đội nhắm thì bấm để miễn sát thương, chờ chiêu hồi. Đi cùng đồ máu là Pocket rất khó chết. Thắng nhiều hơn món cùng giá 3,9%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Mở Đọa Đày là có lá chắn và AP, nhảy vào bằng Majestic Leap xong vẫn trụ được. Món giao tranh tổng của bản Trâu. Thắng nhiều hơn món cùng giá 4,2%.
- **Torment Pulse** (Món mạnh thay thế): Tự đánh hai đứa gần nhất khi Pocket đứng giữa đám. Không phải đồ chính, thích thì mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Indomitable** (Món mạnh thay thế): Tự giải khống chế cứng. Gặp Mo & Krill hay chiêu khóa người nặng thì lấy, hợp lối hay nhảy vào. Thắng nhiều hơn món cùng giá 2,0%.
- **Phantom Strike** (Món mạnh thay thế): Lao tới kéo đứa đang bay xuống và tước vũ khí. Cuối trận gặp tướng bay hay carry súng thì thay Cultist Sacrifice. Thắng nhiều hơn món cùng giá 2,8%.
- **Infuser** (Món mạnh thay thế): Cho thêm hút máu phép và AP, Đọa Đày đốt cả đám là hồi máu đều. Hợp bản Trâu muốn trụ giữa giao tranh. Thắng nhiều hơn món cùng giá 2,8%.
- **Spirit Burn** (Chống hồi máu): Đọa Đày lên nhiều đứa là kích ngay, đốt thêm và cắt hồi máu. Gặp đội hồi máu dày thì lấy, có rồi thì bán Healbane. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Spellbreaker** (Kháng phép): Gặp Holliday, Talon hay tướng nổ phép thì lấy để cú lớn kế tiếp bị cắt mạnh. Đi cùng Enchanter's Emblem là rất khó bị hạ bằng phép.
- **Counterspell** (Kháng phép): Va li đang hồi mà bị ném chiêu thì gạt. Chặn cả choáng đoán trước được, giúp bản Trâu đứng gần mà không bị khóa.
- **Reactive Barrier** (Giải khống chế): Ghép từ Grit: dính choáng là có lá chắn. Lane nhiều khống chế thì lên, sau thành Indomitable.
- **Debuff Reducer** (Giải khống chế): Rút ngắn làm chậm, câm lặng, choáng để sớm chui va li. Gặp Paradox, Lady Geist thì lấy.
- **Dispel Magic** (Giải khống chế): Xóa câm lặng, Slowing Hex đang khóa đường thoát. Gần như trận nào cũng đáng.

</details>

## Rat King

Thắng chung **54.8%** (hạng 7/44) · 3 lối build

### 1. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **65.2%** số trận dùng build · thắng **55.6%** (+0.6 so với trung bình các lối) · 29 build, 876,599 trận

Kỹ năng: `1 1 3 2 1 3 4 3 2 3 2 1 2 4 4` · nâng tối đa 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu → 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm!

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.6), Plated Armor (Δ −2.1), Counterspell (Δ −3.3), Metal Skin (Δ −10.1), Return Fire (Δ −2.7), Unstoppable (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Extra Health (~5′) · Extra Regen (~7′, bán sau) · Opening Rounds (~7′) · Rapid Rounds (~8′) · Sprint Boots (~10′) | Mua lần lượt từ trái sang phải. Extra Health, Extra Regen, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~10′) · Battle Vest (~14′) · Fortitude (~15′) · Fleetfoot (~17′) · Enduring Speed (~17′) · Mystic Expansion (~17′, phù phép 1, Δ +1.9) · Ballistic Enchantment (~20′, phù phép 1) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~10′) → Enduring Speed (~17′), Extra Health (~5′) → Fortitude (~15′), Mystic Expansion (~17′) → Ballistic Enchantment (~20′), Rapid Rounds (~8′) → Swift Striker (~10′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~27′) · Siphon Bullets (~31′) · Colossus (~34′) · Spellslinger (~36′, Δ +2.8) · Frenzy (~38′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~5′) → Colossus (~34′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Warp Stone (~28′, Δ +2.2) · Hollow Point (~28′, Δ +4.2) · Greater Expansion (~29′, Δ +3.4) · Lucky Shot (~40′, Δ +3.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~39′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~36′) · Indomitable (~36′) · Spellbreaker (~36′, ⚠ Δ −1.5) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~30′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′) · Reactive Barrier (~24′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Rat King bay chậm, có món này cấu lane trúng hơn hẳn. Đồ lane rẻ, sau bán hoặc lên Opening Rounds.
- **Extra Health** (Đi đường (0–10′)): Giáp Chuột Hoàng Gia cho lá chắn theo máu tối đa, máu càng nhiều giáp càng dày. Món nền của lối Tank, sau lên Fortitude hoặc Colossus.
- **Extra Regen** (Đi đường (0–10′)): Giáp chỉ hứng đạn, không đỡ mấy cú cấu lặt vặt. Lane bị ép thì mua, cần ô cho đồ trâu thì bán đầu tiên. Thường bán quanh phút 30.
- **Opening Rounds** (Đi đường (0–10′)): Giữ chút sát thương cấu lane lên đứa còn đầy máu. Lên đồ trâu xong, hết ô thì bán.
- **Rapid Rounds** (Đi đường (0–10′)): Rat King bắn chậm, thêm chút tốc bắn để đẩy lính đỡ ngán. Đồ lane rẻ, sau lên Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Rat King đi chậm, cần tốc chạy để quay lại lane và đi đường hầm. Sau lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh và chịu ít sát thương từ lính. Đồ tạm, hết ô thì bán, không cần lên Cultist Sacrifice.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Thêm tốc bắn để vẫn có sát thương khi đứng trước. Lối Tank thì cuối trận bán lấy ô cho đồ kháng.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng đạn và thêm sát thương, gặp lane súng thì lấy. Cuối trận thiếu ô thì bán.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Thêm máu là mỗi lần bật giáp dày hơn, lại hồi máu giữa các pha. Giúp Rat King lao vào hết pha này sang pha khác.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bấm lên để chạy nhanh đuổi theo. Rat King chậm chạp nên món này giúp bám được giao tranh.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Địch thoát khỏi Lựu Đạn Phế Liệu bằng cách làm chậm mình. Món này cho tốc chạy và chống làm chậm, sau lên Juggernaut.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu cho vùng nổ rộng, địch khó né và dọn lính dễ hơn. Sau lên Ballistic Enchantment. Sau này lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,9%.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lựu Đạn Phế Liệu: nổ trúng càng nhiều tướng càng được thêm sát thương súng. Giữ chút sát thương để đứng trước vẫn đáng sợ.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Giáp chỉ dội đạn, không chặn phép. Gặp từ hai tướng phép trở lên hay đồ đốt máu kiểu Decay, Scourge thì lấy.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Bắn vào tank địch là hút máu tối đa của nó về mình, giao tranh tuyến đầu càng dài càng lì. Có thể mua sớm.
- **Colossus** (Sức mạnh cuối trận (20′+)): Bật lúc lao vào để gồng khi bị dồn, làm chậm cả đám và giữ vùng cờ. Máu tăng thì giáp cũng dày theo.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Lựu đạn, chuột, giáp hồi chiêu ngắn, bấm xen giữa các loạt bắn để bắn và nạp đạn nhanh hơn. Giữ chút sát thương cho lối Tank. Thắng nhiều hơn món cùng giá 2,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Tụt dưới nửa máu thì bùng chỉ số và hiệu ứng bất lợi hết nhanh hơn. Hợp kiểu đứng trước gồng đòn tới cuối pha. Thắng nhiều hơn món cùng giá 4,2%.
- **Warp Stone** (Món mạnh thay thế): Lướt vào giữa đám hoặc ra khỏi giao tranh, kèm kháng đạn. Giúp Rat King chậm chạp vẫn có mặt kịp lúc. Thắng nhiều hơn món cùng giá 2,2%.
- **Hollow Point** (Món mạnh thay thế): Còn khỏe là bắn đau hơn và giảm kháng đạn của địch. Lối Tank chỉ mua khi đã đủ trâu và cần thêm sát thương. Thắng nhiều hơn món cùng giá 4,2%.
- **Greater Expansion** (Món mạnh thay thế): Lựu đạn to hơn, vùng cờ rộng hơn, chuột chạy xa hơn. Cờ rộng là cả đội đứng trong vùng giảm sát thương dễ hơn. Thắng nhiều hơn món cùng giá 3,4%.
- **Lucky Shot** (Món mạnh thay thế): Thêm sát thương súng đều tay. Chỉ mua khi đồ trâu đã đủ và không biết lấy gì nữa. Thắng nhiều hơn món cùng giá 3,7%.
- **Inhibitor** (Chống hồi máu): Đứa đang bị mình bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hay đội hồi nhiều như Victor thì lấy.
- **Witchmail** (Kháng phép): Lá chắn từ giáp không ăn kháng nên máu phía sau cần kháng phép. Bị dồn phép là chiêu hồi nhanh, cứ bật Giáp Chuột Hoàng Gia liên tục.
- **Indomitable** (Kháng phép): Chặn khống chế nhắm thẳng vào mình khi lao lên. Gặp Lash hay đứa chuyên khóa Rat King thì lấy.
- **Spellbreaker** (Kháng phép): Giáp không đỡ phép, món này cắt mạnh cú phép lớn kế tiếp. Gặp tướng nổ phép thì lấy. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Juggernaut** (Kháng đạn): Chống súng tốt nhất cho Rat King: mình muốn địch bắn vỡ giáp để dội đạn, không cần Plated Armor. Đội nhiều súng thì lên sớm. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu khi đứng trước. Gặp đội nhiều hiệu ứng thì lấy, sau lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Dính choáng là có lá chắn. Lane gặp nhiều choáng thì lấy, sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Bị làm chậm văng khỏi tầm cờ thì xóa hiệu ứng rồi chạy về đứng dưới cờ. Không biết lấy món giải gì thì lấy món này. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **17.5%** số trận dùng build · thắng **53.9%** (−1.2 so với trung bình các lối) · 5 build, 235,615 trận

Món đặc trưng: **Superior Duration**, **Battle Vest**

Kỹ năng: `1 1 2 3 1 3 4 3 2 2 2 4 4 4 3` · nâng tối đa 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm! → 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Spirit Shielding (Δ −3.5), Metal Skin (Δ −10.1), Counterspell (Δ −3.3), Escalating Exposure (Δ −3.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′) · Extra Regen (~6′, bán sau) · Opening Rounds (~6′) · Extra Health (~7′) · Sprint Boots (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enduring Speed (~12′) · Battle Vest (~14′) · Compress Cooldown (~15′, phù phép 3, Δ +2.3) · Fleetfoot (~18′) · Berserker (~20′) · Superior Cooldown (~20′, Δ +1.9) · Duration Extender (~21′, phù phép 2) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Compress Cooldown (~15′) → Superior Cooldown (~20′), Sprint Boots (~9′) → Enduring Speed (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~23′) · Spellslinger (~33′, Δ +2.8) · Colossus (~36′) · Frenzy (~38′, Δ +4.2) · Lucky Shot (~38′, Δ +3.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Extra Health (~7′) → Colossus (~36′), Duration Extender (~21′) → Superior Duration (~23′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Greater Expansion (~27′, Δ +3.4) · Hollow Point (~29′, Δ +4.2) · Mystic Reverb (~34′, phù phép 1, Δ +3.5) · Silencer (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~27′) · Witchmail (~35′) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~33′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′) · Reactive Barrier (~23′) · Dispel Magic (~30′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay chậm nên cần món này để cấu lane trúng. Mở đầu nửa súng của lối, sau lên Opening Rounds.
- **Extra Regen** (Đi đường (0–10′)): Lane bị cấu lặt vặt mà giáp không đỡ được thì mua. Đồ tạm, cần ô thì bán trước. Thường bán quanh phút 31.
- **Opening Rounds** (Đi đường (0–10′)): Bắn đau hơn lên đứa còn đầy máu, cấu lane rất tốt. Hết ô thì bán.
- **Extra Health** (Đi đường (0–10′)): Máu rẻ, giáp dày theo máu tối đa. Lối linh hoạt vẫn giữ để sau ghép lên Colossus.
- **Sprint Boots** (Đi đường (0–10′)): Tốc chạy để quay lại lane và đi đường hầm nhanh. Sau lên Enduring Speed.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh, lính đánh mình nhẹ hơn. Hết ô thì bán, không cần lên Cultist Sacrifice.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm để địch không chạy khỏi lựu đạn bằng cách làm chậm mình. Sau lên Juggernaut.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Món xanh riêng của lối này: còn khỏe là thêm sát thương lẫn kháng đạn, hợp cả súng và chiêu. Lane súng thì càng nên. Món riêng của lối Gun-AP, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Giáp Chuột Hoàng Gia để bật giáp thường hơn, dội đạn nhiều hơn. Sau lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,3%.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bấm lên để đuổi mục tiêu. Món súng hợp nhất sau mốc đồ xanh.
- **Berserker** (Cốt lõi giữa trận (10–22′)): Đứng trước hứng đòn là sát thương súng tăng dần. Giao tranh dài hay đánh Mid Boss thì càng bắn càng đau.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Lựu đạn, chuột và giáp lên lại sớm hơn, chiêu cuối cũng quay vòng nhanh. Nửa phép của lối nhờ món này mà xả chiêu đều. Thắng nhiều hơn món cùng giá 1,9%.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào kỹ năng muốn kéo dài, như Bầy Chuột để chuột cắn lâu hơn. Mảnh rẻ để lên Superior Duration.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Giáp, Bầy Chuột và cờ đều kéo dài. Món phép chính của lối linh hoạt, chiêu nào cũng có ích hơn. Món riêng của lối Gun-AP, lối khác ít mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Bấm lựu đạn, chuột, giáp xen giữa các loạt bắn để giữ cộng dồn tốc bắn và nạp đạn. Đúng kiểu vừa bắn vừa nổ chiêu. Thắng nhiều hơn món cùng giá 2,8%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Lao vào bấm lên để to ra, lì hẳn và làm chậm xung quanh. Máu tăng thì giáp dày theo.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số, hiệu ứng bất lợi hết nhanh hơn. Hợp khi Rat King đứng gần gồng đòn mà vẫn bắn. Thắng nhiều hơn món cùng giá 4,2%.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Thêm sát thương súng đều tay khi đồ chính đã đủ. Lấy nếu trận này thiên về bắn hơn. Thắng nhiều hơn món cùng giá 3,7%.
- **Greater Expansion** (Món mạnh thay thế): Lựu đạn to hơn, vùng cờ rộng hơn, chuột chạy xa hơn. Hay dùng Lựu Đạn Phế Liệu thì lên. Thắng nhiều hơn món cùng giá 3,4%.
- **Hollow Point** (Món mạnh thay thế): Còn khỏe là bắn đau hơn và giảm kháng đạn. Lấy khi trận này nghiêng về súng. Thắng nhiều hơn món cùng giá 4,2%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Lựu Đạn Phế Liệu: mỗi lần nổ thêm sát thương, làm chậm và hồi máu. Lấy khi trận này nghiêng về chiêu. Thắng nhiều hơn món cùng giá 3,5%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, khóa chiêu đứa đang dồn mình. Gặp đội toàn tướng phép thì rất ngon. Thắng nhiều hơn món cùng giá 2,7%.
- **Inhibitor** (Chống hồi máu): Đứa bị mình bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hay Victor thì lấy.
- **Spirit Resilience** (Kháng phép): Giáp không chặn phép, gặp từ hai tướng phép hay đồ đốt máu kiểu Decay thì lấy. Tụt máu là kháng phép tăng.
- **Witchmail** (Kháng phép): Bị dồn phép là chiêu hồi nhanh hơn, xả giáp và cờ liên tục. Máu sau lớp giáp cũng có thêm kháng phép.
- **Indomitable** (Kháng phép): Chặn khống chế nhắm thẳng vào mình. Gặp Lash hay đứa chuyên khóa Rat King thì lấy.
- **Juggernaut** (Kháng đạn): Gặp đội súng thì lên: mình muốn địch bắn vào giáp để dội đạn, không cần Plated Armor. Nâng từ Enduring Speed. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu. Gặp đội nhiều hiệu ứng thì lấy.
- **Reactive Barrier** (Giải khống chế): Lane gặp nhiều choáng thì có lá chắn mỗi lần dính. Sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Bị làm chậm văng khỏi tầm cờ thì xóa hiệu ứng và chạy về dưới cờ. Món giải mặc định khi chưa biết lấy gì. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **17.3%** số trận dùng build · thắng **54.0%** (−1.0 so với trung bình các lối) · 6 build, 232,289 trận

Món đặc trưng: **Blood Tribute**, **Crippling Headshot**, **Weakening Headshot**, **Swift Striker**

Kỹ năng: `3 3 1 2 3 1 4 2 2 2 4 3 4 4 1` · nâng tối đa 2. Bầy Chuột → 3. Giáp Chuột Hoàng Gia → 4. Chuột Quốc Muôn Năm! → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Counterspell (Δ −3.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′) · Opening Rounds (~7′) · Extra Health (~7′) · Close Quarters (~8′, bán sau) · Rapid Rounds (~8′) · Sprint Boots (~8′) · Extended Magazine (~11′) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds, Close Quarters, Rapid Rounds, Extended Magazine để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~11′) · Enduring Speed (~14′) · Fortitude (~16′) · Titanic Magazine (~16′) · Fleetfoot (~17′) · Escalating Resilience (~21′) · Weakening Headshot (~27′, Δ +1.6) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~8′) → Swift Striker (~11′), Extended Magazine (~11′) → Titanic Magazine (~16′), Extended Magazine (~11′) → Escalating Resilience (~21′), Extra Health (~7′) → Fortitude (~16′), Sprint Boots (~8′) → Enduring Speed (~14′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~23′) · Berserker (~24′) · Spellslinger (~33′, Δ +2.8) · Crippling Headshot (~37′) · Frenzy (~39′, Δ +4.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~27′) → Crippling Headshot (~37′). Hết ô thì bán theo thứ tự: Close Quarters. |
| Món mạnh thay thế | Heroic Aura (~28′, Δ +2.3) · Hollow Point (~28′, Δ +4.2) · Hunter's Aura (~30′, Δ +2.1) · Silencer (~40′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~25′) · Witchmail (~34′) · Indomitable (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~12′) · Juggernaut (~32′, ⚠ Δ −2.0) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~25′) · Reactive Barrier (~25′) · Dispel Magic (~27′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Rat King bay chậm, lối súng thì gần như bắt buộc để bắn trúng. Sau lên Opening Rounds.
- **Opening Rounds** (Đi đường (0–10′)): Bắn đau hơn lên đứa còn nhiều máu, cấu lane rất ổn. Lối súng có thể giữ lâu, hết ô hẵng bán.
- **Extra Health** (Đi đường (0–10′)): Giáp dày theo máu tối đa, đứng xả đạn yên tâm hơn. Rẻ, sau lên Fortitude.
- **Close Quarters** (Đi đường (0–10′)): Đánh lane cận chiến rất ổn, kèm chút kháng cận chiến vì Rat King hay đứng sát. Đồ tạm, hết ô thì bán. Thường bán quanh phút 30.
- **Rapid Rounds** (Đi đường (0–10′)): Rat King bắn chậm, thêm tốc bắn là xả đạn sướng hơn hẳn. Sau lên Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Đi chậm nên cần tốc chạy để quay lại lane và đi đường hầm. Sau lên Enduring Speed.
- **Extended Magazine** (Đi đường (0–10′)): Lối súng cần băng dài để xả lâu. Sau lên Titanic Magazine, gặp đội nhiều súng thì lên Escalating Resilience.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính nhanh, lính đánh mình nhẹ hơn. Hết ô thì bán, không cần Cultist Sacrifice.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Lối súng giữ món này tới cuối, tốc bắn cao để xả đạn liên tục. Đang feed thì càng nên. Món riêng của lối Gun, lối khác ít mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm, chạy nhanh hơn để giữ vị trí bắn. Sau lên Juggernaut.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Máu dày thì giáp dày, lại hồi máu giữa các pha. Giúp tay súng trụ map lâu mà không phải về nhà.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Băng đạn gấp đôi, xả lâu hơn mới phải nạp. Món súng cơ bản của lối này.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bấm lên để đuổi theo mục tiêu. Món súng hợp nhất sau mốc đồ xanh.
- **Escalating Resilience** (Cốt lõi giữa trận (10–22′)): Mỗi phát trúng tướng cộng thêm kháng đạn, càng xả càng lì khi đọ súng. Gặp đội nhiều súng thì nâng Extended Magazine lên món này.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là địch tụt kháng đạn, cả đội bắn theo đều đau hơn. Mảnh để lên Crippling Headshot. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên là liên tục hiến máu đổi lấy chỉ số, kháng hiệu ứng và tốc chạy. Máu Rat King dày nên gánh được, máu thấp thì tắt đi. Món riêng của lối Gun, lối khác ít mua.
- **Berserker** (Sức mạnh cuối trận (20′+)): Bị bắn liên tục là sát thương súng tăng dần. Đọ súng lâu hay đánh Mid Boss thì càng đau.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Bấm lựu đạn, chuột, giáp xen giữa các loạt bắn để bắn và nạp đạn nhanh hơn. Rat King nạp đạn chậm nên rất dễ chịu. Thắng nhiều hơn món cùng giá 2,8%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Cuối trận địch đủ kháng thì trúng đầu xuyên luôn, kèm cắt hồi máu. Không có thì lối súng bắn mãi không chết ai. Món riêng của lối Gun, lối khác ít mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì bùng chỉ số, hiệu ứng bất lợi hết nhanh. Lối súng đọ tới cùng thì món này lật kèo. Thắng nhiều hơn món cùng giá 4,2%.
- **Heroic Aura** (Món mạnh thay thế): Thêm kháng đạn cho cả đội đứng gần, bấm mỗi pha để có tốc bắn và tốc chạy. Lấy khi đang không feed. Thắng nhiều hơn món cùng giá 2,3%.
- **Hollow Point** (Món mạnh thay thế): Còn khỏe là bắn đau hơn và giảm kháng đạn của địch. Món súng nối tiếp khi đã có đồ chính. Thắng nhiều hơn món cùng giá 4,2%.
- **Hunter's Aura** (Món mạnh thay thế): Tướng súng đứng gần bị giảm kháng và bắn chậm đi, đấu tay đôi thì nhân đôi. Gặp từ ba tướng súng thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Silencer** (Món mạnh thay thế): Xả đạn liên tục là tích câm lặng rất nhanh, đứa đang dồn phép vào mình bị khóa chiêu. Gặp đội toàn tướng phép thì lấy. Thắng nhiều hơn món cùng giá 2,7%.
- **Inhibitor** (Chống hồi máu): Đứa bị mình bắn đánh yếu đi và hồi ít hơn. Gặp carry đang feed hay đội hồi nhiều như Victor thì lấy.
- **Spirit Resilience** (Kháng phép): Giáp chỉ dội đạn, không chặn phép. Gặp từ hai tướng phép hay đồ đốt máu kiểu Decay, Scourge thì lấy.
- **Witchmail** (Kháng phép): Bị dồn phép là chiêu hồi nhanh, bật giáp liên tục để đứng bắn tiếp. Gặp đội nhiều tướng phép thì lấy.
- **Indomitable** (Kháng phép): Chặn khống chế nhắm vào mình lúc đang xả đạn. Gặp Lash hay đứa chuyên khóa thì lấy.
- **Battle Vest** (Kháng đạn): Còn khỏe là thêm kháng đạn và sát thương, gặp lane súng thì lấy. Cuối trận thiếu ô thì bán.
- **Juggernaut** (Kháng đạn): Đội địch nhiều súng thì lên, giữ giáp ăn đạn để dội ngược. Nâng từ Enduring Speed. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt máu để quay lại bắn sớm. Gặp đội nhiều hiệu ứng thì lấy.
- **Reactive Barrier** (Giải khống chế): Bị choáng giữa lúc xả đạn là có lá chắn đỡ. Gặp lane nhiều choáng thì lấy, sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Xóa làm chậm, đốt máu đang dính để về lại chỗ đứng bắn dưới cờ. Món giải mặc định khi chưa biết lấy gì. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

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
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Extra Regen (~3′, bán sau) · Close Quarters (~4′, bán sau) · Melee Lifesteal (~11′) · Grit (~13′, Δ +2.3) | Mua lần lượt từ trái sang phải. Extra Regen, Melee Lifesteal, Grit để trụ lane. Restorative Shot, Close Quarters để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~8′, ⚠ Δ −1.9) · Cold Front (~9′) · Enchanter's Emblem (~11′) · Healbane (~12′) · Spirit Lifesteal (~14′) · Dispel Magic (~20′) · Enduring Speed (~27′, Δ +2.0) · Guardian Ward (~33′, Δ +3.9) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Ethereal Shift (~35′, Δ +3.5) · Juggernaut (~36′) · Witchmail (~36′, Δ +2.7) · Divine Barrier (~42′, Δ +4.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~33′) → Divine Barrier (~42′), Enduring Speed (~27′) → Juggernaut (~36′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen, Restorative Shot, Close Quarters. |
| Món mạnh thay thế | Scourge (~39′, Δ +4.4) · Spirit Burn (~41′, Δ +4.2) · Colossus (~42′, Δ +2.2) · Cheat Death (~45′, Δ +2.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Decay (~14′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Counterspell (~22′) · Indomitable (~38′) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Bullet Resilience (~29′) · Weapon Shielding (~17′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.3) · Reactive Barrier (~25′) · Unstoppable (~38′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Shiv lane lúc nào cũng muốn đánh nhau, bắn đúng nhịp hồi chiêu là hồi máu đều. Đồ tạm, lane êm thì bỏ qua. Thường bán quanh phút 29.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ ở lane khi không chắc tay với Restorative Shot. Lên đồ trâu cần ô thì bán. Thường bán quanh phút 27.
- **Close Quarters** (Đi đường (0–10′)): Lướt Chém dừng ngay sát mặt địch, bắn từ đó là ăn thêm sát thương. Đồ lane để đổi máu, sau bán. Thường bán quanh phút 32.
- **Melee Lifesteal** (Đi đường (0–10′)): Cú đấm kế tiếp hồi máu, Lướt Chém áp sát xong đấm luôn. Thêm nguồn hồi rẻ để trụ lane.
- **Grit** (Đi đường (0–10′)): Lá chắn ngắn để gồng đổi máu ở lane. Sau ghép lên Weapon Shielding, Guardian Ward hoặc Reactive Barrier tùy đối thủ. Thắng nhiều hơn món cùng giá 2,3%.
- **Monster Rounds** (Đi rừng & lên tiền): Farm chậm thì lấy thay Close Quarters: quái chết nhanh hơn, lính đánh mình nhẹ hơn. Đồ tạm. Thường bán quanh phút 24.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Đầu trận phần lớn sát thương là đạn, còn khỏe là có thêm kháng và sát thương. Món xanh mở đầu cho lối Tank. Món riêng của lối Tank, lối khác ít mua. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Thêm sát thương tích Cuồng Nộ kèm làm chậm, giữ địch lại cho đồng đội đánh. Đi cùng Lướt Chém nâng cấp là rất mạnh ở lane. Món riêng của lối Tank, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Kháng phép, AP và giảm hồi chiêu khi còn khỏe. Gặp lane phép thì lấy trước Battle Vest.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi máu, hạ được đứa đang dính thì mình hồi một cục máu, đi cùng Đòn Kết Liễu rất hợp. Gặp Mo, Abrams, Kelvin, Geist thì lên sớm.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dao và Lướt Chém, đứng giữa giao tranh lâu hơn. Rẻ, hợp lối Tank cần tự hồi.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Địch mua đồ khống chế để bắt Shiv lúc lao vào thì lấy, xóa Decay, Slowing Hex, câm lặng. Kèm kháng phép.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Bị làm chậm ít đi để vẫn lao vào được. Gặp đội nhiều làm chậm thì lấy, sau lên Juggernaut. Thắng nhiều hơn món cùng giá 2,0%.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Lá chắn và tốc chạy, bật lên mình trước khi lao vào hoặc lên đồng đội bị dí. Sau lên Divine Barrier. Thắng nhiều hơn món cùng giá 3,9%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Kháng phép mặc định của lối Tank: tụt máu là kháng phép tăng, đúng lúc đang gồng ở tuyến đầu. Hợp gần như mọi đội hình. Món riêng của lối Tank, lối khác ít mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Bấm để miễn sát thương và xóa một phần sát thương đang hoãn từ Trì Hoãn Sát Thương. Lúc hoãn đầy thì cứu mạng, xong quay vào đánh tiếp. Thắng nhiều hơn món cùng giá 3,5%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Kháng đạn, chống làm chậm, có thêm hồi máu khi giao tranh. Món trâu chính chống súng, nâng từ Enduring Speed. Món riêng của lối Tank, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Đứng trước ăn phép liên tục là dao và Lướt Chém hồi nhanh hơn. Hợp đội địch đánh phép đều tay. Thắng nhiều hơn món cùng giá 2,7%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Bản nâng của Guardian Ward: xóa hiệu ứng, lá chắn và tốc chạy. Gặp Pocket hoặc siêu cuối trận cần giải mạnh hơn thì lấy. Thắng nhiều hơn món cùng giá 4,1%.
- **Scourge** (Món mạnh thay thế): Shiv là tank duy nhất phải lao vào đội nhiều choáng và phép thì lấy. Thêm kháng phép, kháng hiệu ứng, hào quang đốt theo Cuồng Nộ. Thắng nhiều hơn món cùng giá 4,4%.
- **Spirit Burn** (Món mạnh thay thế): Gặp đội hồi máu khủng cuối trận thì thay Healbane. Riêng gặp Victor thì cứ giữ Healbane. Thắng nhiều hơn món cùng giá 4,2%.
- **Colossus** (Món mạnh thay thế): Lao vào xong bấm để to ra, lì hẳn và làm chậm cả đám. Đồ chốt cho Shiv khi đội cần người giữ giao tranh. Thắng nhiều hơn món cùng giá 2,2%.
- **Cheat Death** (Món mạnh thay thế): Lao vào trước nên dễ bị dồn chết. Chết hụt một lần là thêm nhịp để Trì Hoãn Sát Thương hoặc rút. Thắng nhiều hơn món cùng giá 2,4%.
- **Decay** (Chống hồi máu): Tích Cuồng Nộ đều kể cả khi dao trượt, lại đốt theo máu hiện tại. Lối Tank vẫn cần nó để có sát thương khi đứng giữa đám.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn gần như mọi thứ. Gặp Lash hay tướng có chiêu nhắm thẳng vào người lao lên đầu thì rất đáng.
- **Indomitable** (Kháng phép): Một cú choáng hay ru ngủ trên đường lao vào là hỏng combo Lướt Chém. Món này giải cú đầu, kèm kháng.
- **Spellbreaker** (Kháng phép): Cắt mạnh cú phép lớn kế tiếp. Gặp Pocket, Paradox, Lady Geist đi phép thì lấy.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng, đúng lúc đang gồng ở tuyến đầu. Ổn định hơn Warp Stone.
- **Weapon Shielding** (Kháng đạn): Bị dồn đạn là có lá chắn kèm kháng đạn. Lane gặp tướng súng thì nâng từ Grit lên. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều Slowing Hex, Mo & Krill hay Infernus thì lấy ngay. Sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Dính khống chế cứng là có lá chắn. Đầu trận bị choáng nhiều khi lao vào thì lấy, sau lên Indomitable.
- **Unstoppable** (Giải khống chế): Bật lên trước khi lao vào để không bị khóa, cũng dùng để tranh Mid Boss. Bị nhắm bằng nhiều Slowing Hex, câm lặng thì lấy.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **19.6%** số trận dùng build · thắng **45.7%** (+0.2 so với trung bình các lối) · 13 build, 216,080 trận

Món đặc trưng: **Rapid Recharge**, **Scourge**, **Compress Cooldown**, **Greater Expansion**

Kỹ năng: `1 1 2 3 1 4 1 4 4 2 2 2 4 3 3` · nâng tối đa 1. Dao Găm Răng Cưa → 2. Lướt Chém → 4. Đòn Kết Liễu → 3. Trì Hoãn Sát Thương

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.0), Arctic Blast (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Extra Charge (~4′) · Mystic Regeneration (~6′) · Spirit Strike (~11′, Δ +1.9) | Mua lần lượt từ trái sang phải. Restorative Shot, Extra Charge, Mystic Regeneration, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~10′) · Mystic Vulnerability (~11′) · Healbane (~14′) · Decay (~15′) · Rapid Recharge (~18′) · Torment Pulse (~20′, Δ +1.7) · Compress Cooldown (~23′, phù phép 1, Δ +1.6) · Mystic Expansion (~28′, phù phép 2, Δ +1.5) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~18′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~27′, Δ +2.5) · Ethereal Shift (~34′, Δ +3.5) · Greater Expansion (~34′, Δ +6.0) · Mystic Reverb (~35′, phù phép 2, Δ +2.8) · Scourge (~40′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~28′) → Greater Expansion (~34′), Compress Cooldown (~23′) → Superior Cooldown (~27′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Witchmail (~37′, Δ +2.7) · Spirit Burn (~42′, Δ +4.2) · Colossus (~42′, Δ +2.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~26′) · Counterspell (~26′) · Indomitable (~39′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~8′, ⚠ Δ −1.9) · Bullet Resilience (~29′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′, Δ +2.3) · Dispel Magic (~25′) · Reactive Barrier (~25′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Bắn đúng nhịp là hồi máu đều để cấu dao tiếp ở lane. Đồ tạm, ngắm không chắc thì đổi Extra Regen. Thường bán quanh phút 30.
- **Extra Charge** (Đi đường (0–10′)): Thêm một con dao để cấu lane. Ném hết dao rồi Lướt Chém vào all-in, sau lên Rapid Recharge.
- **Mystic Regeneration** (Đi đường (0–10′)): Dao trúng tướng là hồi máu, trúng nhiều đứa càng nhiều. Trụ lane bằng chính sát thương phép của mình.
- **Spirit Strike** (Đi đường (0–10′)): Lướt Chém áp sát rồi đấm, cú đấm thêm sát thương phép và giảm kháng phép để dao sau đau hơn. Thắng nhiều hơn món cùng giá 1,9%.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có AP, giảm hồi chiêu và kháng phép. Hợp lối ném dao liên tục, lấy sớm.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Dao trúng là địch tụt kháng phép, mọi chiêu sau đều đau hơn. Sau lên Escalating Exposure.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Cắt hồi máu, hạ được đứa đang dính thì hồi một cục máu, đi với Đòn Kết Liễu rất hợp. Gặp Mo, Abrams, Kelvin thì lên sớm.
- **Decay** (Cốt lõi giữa trận (10–22′)): Món phép nền của lối: đốt theo máu hiện tại, tích Cuồng Nộ đều kể cả khi dao trượt. Hay lấy sớm.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Dao hồi lượt nhanh hơn, ném gần như liên tục để chảy máu cộng dồn. Ghép từ Extra Charge. Món riêng của lối AP, lối khác ít mua.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Đứng gần là tự đánh liên tục, giữ Cuồng Nộ luôn đầy. Hợp giao tranh dài với tướng cận chiến. Thắng nhiều hơn món cùng giá 1,7%.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Dao Găm Răng Cưa để có thêm dao, ném liên tục giữ chảy máu không tắt. Sau lên Superior Cooldown. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lướt Chém cho lướt xa hơn, với tới đứa đứng sau. Thay được Extra Charge, sau lên Greater Expansion. Thắng nhiều hơn món cùng giá 1,5%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Thêm dao, Lướt Chém hồi nhanh, có thêm cơ hội tung Đòn Kết Liễu. Thường mua sau cùng. Thắng nhiều hơn món cùng giá 2,5%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Xả chiêu xong bị dồn thì bấm để miễn sát thương, xóa phần sát thương đang hoãn. Lối AP ít máu nên rất cần. Thắng nhiều hơn món cùng giá 3,5%.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Lướt Chém xa hơn, Scourge và Torment Pulse rộng hơn. Mua cùng Scourge. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,0%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Lướt Chém: thêm sát thương, làm chậm và tích Cuồng Nộ nhanh hơn. Lấy khi cần thêm sát thương. Thắng nhiều hơn món cùng giá 2,8%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Bật lên mình rồi Lướt Chém vào giữa đám, hào quang đốt theo máu tối đa và mạnh theo Cuồng Nộ. Kèm kháng phép, kháng hiệu ứng. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Witchmail** (Món mạnh thay thế): Bị dồn phép đều tay là chiêu hồi nhanh hơn, có thêm dao và Lướt Chém để xả. Hợp đội địch không nổ một phát. Thắng nhiều hơn món cùng giá 2,7%.
- **Spirit Burn** (Món mạnh thay thế): Dao với Decay dồn là kích nổ, đốt và cắt hồi máu. Gặp đội hồi khủng cuối trận thì thay Healbane, trừ khi gặp Victor. Thắng nhiều hơn món cùng giá 4,2%.
- **Colossus** (Món mạnh thay thế): Lối AP ít khi cần, nhưng phải đứng trước thì bấm để to ra, lì hẳn và làm chậm xung quanh. Thắng nhiều hơn món cùng giá 2,2%.
- **Spirit Resilience** (Kháng phép): Gặp đội phép thì lấy, tụt máu là kháng phép tăng mạnh. Lối AP ít đồ trâu nên món kháng phép rẻ này rất đáng.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn gần như mọi chiêu. Gặp Lash hay tướng có chiêu nhắm thẳng thì lấy.
- **Indomitable** (Kháng phép): Bị choáng trước khi kịp Lướt Chém vào là mất combo. Món này giải cú đầu tiên, kèm kháng.
- **Juggernaut** (Kháng đạn): Kháng đạn, chống làm chậm, hồi máu khi giao tranh. Gặp đội súng bắn rát thì lấy.
- **Battle Vest** (Kháng đạn): Lane súng thì lấy thay Enchanter's Emblem, còn khỏe là thêm kháng đạn và sát thương. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp đội súng dồn Shiv khi đang xả dao thì lấy.
- **Debuff Reducer** (Giải khống chế): Gặp nhiều Slowing Hex, Mo & Krill hay Infernus thì lấy ngay, bị khóa ít đi là ném dao được nhiều hơn. Thắng nhiều hơn món cùng giá 2,3%.
- **Dispel Magic** (Giải khống chế): Xóa Decay, Slowing Hex, câm lặng đang dính, kèm kháng phép. Địch mua đồ khóa Shiv thì lấy.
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
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Stalker (~8′) · Grit (~13′) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Grit để trụ lane. Restorative Shot, Close Quarters, Stalker để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Slowing Bullets (~13′) · Battle Vest (~14′) · Healbane (~17′) · Sprint Boots (~17′, Δ +2.3) · Weighted Shots (~18′) · Spirit Shielding (~19′) · Hunter's Aura (~19′) · Enduring Speed (~20′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Sprint Boots (~17′) → Enduring Speed (~20′), Grit (~13′) → Spirit Shielding (~19′), Slowing Bullets (~13′) → Weighted Shots (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Spirit Resilience (~25′) · Phantom Strike (~35′, Δ +1.9) · Silencer (~37′, Δ +4.4) · Inhibitor (~38′, Δ +2.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Superior Duration (~24′, Δ +3.3) · Superior Cooldown (~32′, Δ +3.4) · Spellslinger (~39′, Δ +3.4) · Siphon Bullets (~39′, Δ +2.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~30′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~38′) · Spellbreaker (~35′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~35′) · Bullet Resilience (~28′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′, Δ +3.2) · Dispel Magic (~27′) · Reactive Barrier (~26′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Súng dạng người của Silver làm món này hồi rất tốt, gần như mua đầu tiên để trụ lane. Đồ tạm, lên đồ trâu thì bán. Thường bán quanh phút 31.
- **Melee Lifesteal** (Đi đường (0–10′)): Cú Đá Bốt kích được, mỗi lần đá trúng tướng là hồi một cục máu. Rẻ, giúp đổi máu ở lane lì hơn.
- **Close Quarters** (Đi đường (0–10′)): Silver lúc nào cũng đánh gần, sát thương rẻ để đẩy lính và cấu. Gặp lane cận chiến như Billy, Abrams thì lên trước Stalker.
- **Stalker** (Đi đường (0–10′)): Đánh gần là gây vết thương, địch bị lộ xuyên tường và mình chạy nhanh hơn. Lối Tank cần nó để lao vào bám người.
- **Grit** (Đi đường (0–10′)): Lá chắn ngắn để gồng đổi máu ở lane. Lane dễ thì bỏ, không thì giữ để lên Spirit Shielding hoặc Reactive Barrier.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Đạn tích làm chậm, vào dạng sói địch khó thoát khỏi vòng giao tranh. Sau lên Weighted Shots.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy để đứng trước đỡ đạn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu nhiều thì lấy, đồng đội có rồi thì bỏ. Hạ được đứa đang dính thì hồi máu lớn, đứng trước lâu hơn.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Silver đi chậm, cần tốc chạy để lao vào kịp giao tranh. Mảnh để lên Enduring Speed. Thắng nhiều hơn món cùng giá 2,3%.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Làm chậm nặng hơn, giữ cả đám lại cho đồng đội đánh. Chỉ lấy khi đã có giày, không thì chính mình cũng khó đuổi.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn phép là có lá chắn kèm kháng phép. Lane gặp tướng phép nổ mạnh thì nâng Grit lên món này.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đứng giữa đám là địch quanh mình tụt kháng đạn và bắn chậm hơn. Lối Tank vừa giữ giao tranh vừa giúp cả đội bắn đau hơn.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giảm làm chậm để vẫn lao vào được. Silver đi chậm nên đáng mua, sau lên Juggernaut.
- **Berserker** (Sức mạnh cuối trận (20′+)): Dạng sói to xác, lao vào đầu nên ăn đòn liên tục, mỗi đòn thành sát thương súng. Kèm kháng đạn, đứng trước càng lời. Thắng nhiều hơn món cùng giá 2,3%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chỉ lấy khi đội địch gần như toàn tướng phép, vì đồ trâu chính đã có khá nhiều kháng phép.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Dịch tới kéo mục tiêu xuống đất, làm chậm và tước vũ khí. Mở giao tranh gọn cho người lao vào trước. Thắng nhiều hơn món cùng giá 1,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, đứa bị dính không xả chiêu lên cả đội được. Gặp Lady Geist, Pocket, Shiv, Victor thì rất mạnh. Thắng nhiều hơn món cùng giá 4,4%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Đứa bị mình bắn đánh yếu đi và hồi ít hơn, đứng trước đỡ đòn nhẹ hơn hẳn. Gặp Victor, Lady Geist, Nurse Harrow thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Superior Duration** (Món mạnh thay thế): Dạng sói lâu hơn, hiệu ứng lên địch và mọi món đều kéo dài. Đứng giữa giao tranh lâu hơn ở dạng mạnh nhất. Thắng nhiều hơn món cùng giá 3,3%.
- **Superior Cooldown** (Món mạnh thay thế): Chiêu hồi nhanh hơn, vào ra giao tranh liên tục mà không phải chờ hạ gục mới làm mới. Thắng nhiều hơn món cùng giá 3,4%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần bấm chiêu hay món là bắn nhanh hơn, giữ chút sát thương cho lối Tank khi đánh lâu. Thắng nhiều hơn món cùng giá 3,4%.
- **Siphon Bullets** (Món mạnh thay thế): Đạn hút máu tối đa của địch về mình, giao tranh càng dài càng lì. Gặp đội tank nhiều máu thì rất hợp. Thắng nhiều hơn món cùng giá 2,3%.
- **Toxic Bullets** (Chống hồi máu): Cắt hồi máu và đốt thêm lên tank, khát máu cũng tích nhanh hơn để vào dạng sói sớm. Gặp đội hồi máu thì lấy.
- **Witchmail** (Kháng phép): Gặp tướng đốt máu theo thời gian thì ổn, bị đánh phép là chiêu hồi nhanh hơn. Dạng sói đã có kháng nên không phải trận nào cũng cần.
- **Spellbreaker** (Kháng phép): Cú phép lớn kế tiếp bị cắt mạnh. Người lao vào trước rất hay ăn trọn cú nổ, gần như trận nào cũng đáng.
- **Counterspell** (Kháng phép): Gạt chiêu có độ trễ hay chiêu cuối lớn của Lash, Infernus, Talon, Pocket khi đang đứng đầu. Gạt đúng là chặn trọn.
- **Juggernaut** (Kháng đạn): Chống làm chậm, chịu được cận chiến và carry bắn nhanh. Gặp đội nhiều súng thì đi cùng Plated Armor.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp Venator, Vindicta hay tướng súng nổ mạnh thì đi kèm Plated Armor. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi khi đứng giữa đám. Gặp Paradox, Lady Geist thì lấy, sau lên Spellbreaker. Thắng nhiều hơn món cùng giá 3,2%.
- **Dispel Magic** (Giải khống chế): Xóa khống chế và các cộng dồn như lửa của Infernus, dấu của Mirage. Món giải đa năng cho người đứng trước.
- **Reactive Barrier** (Giải khống chế): Dính khống chế là có lá chắn dày. Biến sói trước khi lá chắn hết là lời to.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **20.0%** số trận dùng build · thắng **46.5%** (−0.3 so với trung bình các lối) · 18 build, 201,625 trận

Món đặc trưng: **Spirit Snatch**, **Spirit Shielding**

Kỹ năng: `1 1 2 3 1 4 4 4 2 2 2 4 1 3 3` · nâng tối đa 2. Cú Đá Bốt → 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Mystic Shot (Δ −2.3), Arctic Blast (Δ −3.7), Metal Skin (Δ −8.6), Vampiric Burst (Δ −4.8), Crushing Fists (Δ −2.9), Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Spirit Strike (~7′) · Stalker (~7′) · Rebuttal (~11′, bán sau) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Rebuttal để trụ lane. Restorative Shot, Close Quarters, Stalker, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Grit (~12′) · Sprint Boots (~15′, Δ +2.3) · Healbane (~15′) · Spirit Shielding (~17′) · Spirit Snatch (~17′) · Lifestrike (~17′) · Enduring Speed (~20′) · Hunter's Aura (~20′) · Duration Extender (~23′, phù phép 4, Δ +2.8) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Melee Lifesteal (~4′) → Lifestrike (~17′), Spirit Strike (~7′) → Spirit Snatch (~17′), Grit (~12′) → Spirit Shielding (~17′), Sprint Boots (~15′) → Enduring Speed (~20′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Superior Duration (~27′, Δ +3.3) · Phantom Strike (~33′, Δ +1.9) · Silencer (~35′, Δ +4.4) · Inhibitor (~35′, Δ +2.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~23′) → Superior Duration (~27′). Hết ô thì bán theo thứ tự: Rebuttal, Restorative Shot. |
| Món mạnh thay thế | Greater Expansion (~28′, Δ +4.7) · Blood Tribute (~29′, Δ +5.1) · Frenzy (~33′, Δ +2.6) · Spellslinger (~36′, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~37′, Δ +1.9) · Toxic Bullets (~28′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~26′) · Witchmail (~37′) · Spellbreaker (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~11′) · Juggernaut (~33′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~26′, Δ +3.2) · Dispel Magic (~27′) · Reactive Barrier (~21′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Bắn trúng tướng là hồi máu, giữ máu ở lane để còn lao vào đấm. Đồ tạm, cần ô thì bán. Thường bán quanh phút 30.
- **Melee Lifesteal** (Đi đường (0–10′)): Cú Đá Bốt trúng là hồi một cục máu. Mảnh đầu của lối đấm, sau lên Lifestrike.
- **Close Quarters** (Đi đường (0–10′)): Đánh gần là ăn thêm sát thương, đúng chỗ đứng của lối Melee. Gặp lane cận chiến thì lên trước Stalker.
- **Spirit Strike** (Đi đường (0–10′)): Cú đấm và Cú Đá Bốt thêm sát thương phép, giảm kháng phép mục tiêu. Hợp tốc đánh ở dạng sói, sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Áp sát là gây vết thương, địch lộ xuyên tường và mình chạy nhanh hơn. Bám người để đấm dễ hơn hẳn.
- **Rebuttal** (Đi đường (0–10′)): Gạt đòn thành công là hồi máu, trả sát thương lại và đánh mạnh hơn một lúc. Lane đấu tay đôi cận chiến thì rất lời, đồ tạm. Thường bán quanh phút 29.
- **Grit** (Cốt lõi giữa trận (10–22′)): Lá chắn ngắn để gồng khi lao vào đấm. Giữ lại để lên Spirit Shielding.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Silver đi chậm, lối đấm phải chạy tới được mới có sát thương. Mảnh lên Enduring Speed. Thắng nhiều hơn món cùng giá 2,3%.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đấm vào đứa nhiều hồi máu là nó hồi ít đi, hạ được thì mình hồi một cục máu. Gặp lane hồi nhiều thì lấy.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Món riêng của lối: bị dồn phép khi áp sát là có lá chắn kèm kháng phép. Nâng từ Grit. Món riêng của lối Melee, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Mỗi cú đấm trúng tướng cướp kháng phép và AP của nó. Đấm càng nhiều mình càng lì và càng đau. Món riêng của lối Melee, lối khác ít mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Món chủ lực của lối đấm: mỗi cú làm chậm và hút máu về. Đấm liên tục là vừa giữ chân vừa hồi.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Bị làm chậm ít đi để vẫn bám được người mà đấm. Sau lên Juggernaut.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Đứng sát là địch quanh mình tụt kháng đạn và bắn chậm, tay đôi còn nhân đôi. Có rồi thì đi bắt lẻ bằng dạng sói.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để ở dạng sói lâu hơn, đấm cắn được thêm vài nhịp. Mua khi Superior Duration còn xa. Thắng nhiều hơn món cùng giá 2,8%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Lao vào đấm là ăn đòn liên tục, mỗi đòn thành sát thương súng. Dạng sói to xác nên tích rất nhanh. Thắng nhiều hơn món cùng giá 2,3%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Dạng sói lâu hơn, làm chậm từ Lifestrike cũng kéo dài. Lối đấm ở trong dạng mạnh lâu hơn. Thắng nhiều hơn món cùng giá 3,3%.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Dịch thẳng tới mục tiêu, kéo xuống đất và tước vũ khí. Mở pha đấm gọn, đứa đó khó thoát. Thắng nhiều hơn món cùng giá 1,9%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, đứa bị dính không bấm chiêu chạy hay đánh trả được. Gặp tướng sống nhờ chiêu thì rất mạnh. Thắng nhiều hơn món cùng giá 4,4%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Đứa đang đấu với mình đánh yếu đi và hồi ít hơn. Gặp Victor, Lady Geist, Nurse Harrow thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Greater Expansion** (Món mạnh thay thế): Cú Đá Bốt lướt xa hơn, đòn diện rộng to hơn. Áp sát từ xa hơn, chạy khắp map rất sướng. Thắng nhiều hơn món cùng giá 4,7%.
- **Blood Tribute** (Món mạnh thay thế): Bật lên khi ở dạng sói để thêm chỉ số, kháng hiệu ứng và tốc chạy. Cắn trúng người liên tục thì gần như không chết, không trúng thì tắt. Thắng nhiều hơn món cùng giá 5,1%.
- **Frenzy** (Món mạnh thay thế): Dưới nửa máu thì bùng chỉ số, đúng lúc lối đấm đang ở giữa đám. Ít máu cũng là lúc khát máu tích nhanh. Thắng nhiều hơn món cùng giá 2,6%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần bấm chiêu hay món là đánh nhanh hơn, dạng sói xả rất nhanh. Giao tranh càng dài càng mạnh. Thắng nhiều hơn món cùng giá 3,4%.
- **Spirit Burn** (Chống hồi máu): Đấm Spirit Snatch đủ nhiều là kích nổ, đốt thêm và cắt hồi máu. Gặp đội hồi máu dày thì lấy. Thắng nhiều hơn món cùng giá 1,9%.
- **Toxic Bullets** (Chống hồi máu): Cắt hồi máu và đốt thêm lên tank, khát máu cũng tích nhanh hơn. Gặp đội hút máu đọ đấm với mình thì lấy.
- **Spirit Resilience** (Kháng phép): Chỉ lấy khi đội địch gần như toàn tướng phép. Spirit Snatch với Spirit Shielding đã cho khá nhiều kháng phép.
- **Witchmail** (Kháng phép): Gặp tướng đốt máu theo thời gian thì ổn, bị đánh phép là chiêu hồi nhanh hơn. Không phải trận nào cũng cần.
- **Spellbreaker** (Kháng phép): Áp sát là ăn trọn cú nổ phép. Gần như trận nào cũng đáng, gặp tướng nổ phép thì càng phải có.
- **Battle Vest** (Kháng đạn): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy để áp sát mà không tan.
- **Juggernaut** (Kháng đạn): Lối đấm bị làm chậm là mất người, món này chống chậm và chịu được carry bắn nhanh. Gặp đội nhiều súng thì thêm Plated Armor.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng, hợp lối đấm hay ở mức máu thấp. Gặp Venator, Vindicta thì lấy. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn làm chậm, khống chế để quay lại bám người. Gặp Paradox, Lady Geist thì lấy. Thắng nhiều hơn món cùng giá 3,2%.
- **Dispel Magic** (Giải khống chế): Xóa khống chế và cộng dồn như lửa Infernus, dấu Mirage đang ngăn mình áp sát. Món giải đa năng.
- **Reactive Barrier** (Giải khống chế): Lao vào bị choáng là có lá chắn dày. Biến sói trước khi lá chắn hết là lời to.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **11.6%** số trận dùng build · thắng **48.3%** (+1.5 so với trung bình các lối) · 2 build, 117,282 trận

Món đặc trưng: **Superior Cooldown**, **Heroic Aura**, **Duration Extender**, **Silencer**

Kỹ năng: `1 1 2 3 1 2 4 4 2 4 4 1 2 3 3` · nâng tối đa 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 2. Cú Đá Bốt → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Close Quarters (~6′) · Stalker (~6′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Close Quarters, Stalker để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Point Blank (~12′) · Slowing Hex (~13′) · Slowing Bullets (~13′) · Healbane (~16′) · Hunter's Aura (~19′) · Duration Extender (~20′, phù phép 4, Δ +2.8) · Weighted Shots (~21′) · Compress Cooldown (~29′, Δ +2.4) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Slowing Bullets (~13′) → Weighted Shots (~21′), Close Quarters (~6′) → Point Blank (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~24′, Δ +3.3) · Berserker (~26′, Δ +2.3) · Heroic Aura (~27′, Δ +2.9) · Superior Cooldown (~32′, Δ +3.4) · Silencer (~38′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~29′) → Superior Cooldown (~32′), Duration Extender (~20′) → Superior Duration (~24′). Hết ô thì bán theo thứ tự: Restorative Shot. |
| Món mạnh thay thế | Frenzy (~31′, Δ +2.6) · Inhibitor (~39′, Δ +2.1) · Scourge (~40′, Δ +2.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~27′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~24′) · Witchmail (~38′) · Spirit Shielding (~18′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~13′) · Juggernaut (~37′) · Bullet Resilience (~28′, ⚠ Δ −1.7) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~25′, Δ +3.2) · Dispel Magic (~27′) · Reactive Barrier (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Súng Silver làm món này hồi rất tốt, mua đầu tiên để trụ lane. Nhớ bắn trúng tướng, cuối trận bán lấy ô. Thường bán quanh phút 32.
- **Melee Lifesteal** (Đi đường (0–10′)): Cú Đá Bốt trúng là hồi một cục máu. Rẻ, thêm nguồn hồi khi đổi máu ở lane.
- **Close Quarters** (Đi đường (0–10′)): Silver đánh gần nên sát thương rẻ mà chắc. Lối này giữ lại để ghép lên Point Blank.
- **Stalker** (Đi đường (0–10′)): Đánh gần là gây vết thương, địch lộ xuyên tường và mình chạy nhanh hơn. Cú Đá Bốt kích dễ, vào dạng sói bám rất chặt.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Nguồn sát thương súng chính của lối, đạn còn làm chậm. Dạng sói đánh gần nên gần như lúc nào cũng có.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Nửa phép của lối: làm chậm và khóa kỹ năng di chuyển, đứa bị dính không chạy được. Gặp đội cơ động thì gần như món tốt nhất.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Đạn tích làm chậm, vào dạng sói địch khó chạy. Sau lên Weighted Shots.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp lane hồi máu nhiều thì lấy, đồng đội có rồi thì bỏ. Hạ được đứa đang dính còn được hồi máu lớn.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Địch quanh mình tụt kháng đạn và bắn chậm hơn, tay đôi còn nhân đôi. Có rồi thì đi bắt lẻ bằng dạng sói.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để ở dạng sói lâu hơn, cả súng lẫn chiêu dạng sói được dùng thêm. Mảnh lên Superior Duration. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,8%.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Làm chậm nặng hơn, chỉ lấy khi đã có giày tốc chạy. Không thì chính Silver cũng khó đuổi.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Lời Nguyền Người Sói để vào dạng sói thường hơn. Hợp khi đội giao tranh liên tục và mình hay đi bắt người. Sau này lên Superior Cooldown. Thắng nhiều hơn món cùng giá 2,4%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Dạng sói lâu hơn, làm chậm và mọi món đều kéo dài. Món phép đáng tiền nhất của lối này. Thắng nhiều hơn món cùng giá 3,3%.
- **Berserker** (Sức mạnh cuối trận (20′+)): Dạng sói to xác, ăn đòn liên tục nên sát thương súng tăng dần. Kèm kháng đạn. Thắng nhiều hơn món cùng giá 2,3%.
- **Heroic Aura** (Sức mạnh cuối trận (20′+)): Kháng đạn cho cả đội, bấm lên để có tốc bắn và tốc chạy. Lấy khi Silver chơi giao tranh tổng cùng đội. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Chiêu hồi nhanh hơn, xả chiêu xen bắn liên tục và đuổi người không cần hạ gục để làm mới. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,4%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng, khóa chiêu đứa đang đọ với mình. Gặp Lady Geist, Pocket, Shiv, Mina, Victor thì rất mạnh. Món riêng của lối Gun-AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Frenzy** (Món mạnh thay thế): Dưới nửa máu thì bùng chỉ số, ít máu khát máu cũng tích nhanh. Địch không quá nhiều khống chế thì lấy trước Unstoppable. Thắng nhiều hơn món cùng giá 2,6%.
- **Inhibitor** (Món mạnh thay thế): Đứa bị mình bắn đánh yếu đi và hồi ít hơn. Gặp Victor, Lady Geist, Nurse Harrow khó chịu thì lấy. Thắng nhiều hơn món cùng giá 2,1%.
- **Scourge** (Món mạnh thay thế): Bật lên mình trong giao tranh để có kháng phép, kháng hiệu ứng và hào quang đốt theo máu tối đa. Hợp gặp đội nhiều máu. Thắng nhiều hơn món cùng giá 2,1%.
- **Toxic Bullets** (Chống hồi máu): Cắt hồi máu bằng đạn, đốt thêm lên tank, khát máu tích nhanh hơn. Gặp đội hồi máu thì lấy.
- **Spirit Resilience** (Kháng phép): Chỉ lấy khi đội địch gần như toàn tướng phép, đồ chính đã có khá nhiều kháng.
- **Witchmail** (Kháng phép): Bị đánh phép đều tay là chiêu hồi nhanh hơn, Slowing Hex với Cú Đá Bốt có lại sớm. Dạng sói đã có kháng nên tùy trận.
- **Spirit Shielding** (Kháng phép): Bị dồn phép là có lá chắn kèm kháng phép. Lane gặp tướng phép nổ mạnh thì lấy.
- **Battle Vest** (Kháng đạn): Còn khỏe là có kháng đạn và sát thương. Gặp lane súng thì lấy, cuối trận thiếu ô thì bán.
- **Juggernaut** (Kháng đạn): Kháng đạn và chống làm chậm để vừa đứng bắn vừa đuổi được. Gặp đội nhiều súng thì đi cùng Plated Armor.
- **Bullet Resilience** (Kháng đạn): Tụt máu là kháng đạn tăng. Gặp Venator, Vindicta hay tướng súng nổ mạnh thì lấy. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn mọi hiệu ứng bất lợi, đỡ bị khóa khi đang đuổi người. Gặp Paradox, Lady Geist thì lấy. Thắng nhiều hơn món cùng giá 3,2%.
- **Dispel Magic** (Giải khống chế): Xóa khống chế và cộng dồn như lửa của Infernus, dấu của Mirage. Món giải đa năng.
- **Reactive Barrier** (Giải khống chế): Dính khống chế là có lá chắn dày, biến sói trước khi lá chắn hết là lời to.

</details>

## Sinclair

Thắng chung **45.6%** (hạng 41/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **82.3%** số trận dùng build · thắng **45.0%** (−0.0 so với trung bình các lối) · 30 build, 332,385 trận

Món đặc trưng: **Trophy Collector**, **Fortitude**

Kỹ năng: `2 1 1 3 1 2 4 1 2 4 4 4 3 3 3` · nâng tối đa 1. Tia Phép Định Hướng → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa → 2. Trợ Lý Trọn Đời

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.0), Cursed Relic (Δ −5.3), Knockdown (Δ −3.2), Transcendent Cooldown (Δ −2.1), Disarming Hex (Δ −9.3), Plated Armor (Δ −4.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~4′) · Extra Charge (~4′) · Extra Regen (~5′, bán sau) · Improved Spirit (~8′) · Mystic Expansion (~15′, phù phép 1) | Mua lần lượt từ trái sang phải. Extra Regen để trụ lane. Extra Spirit, Extra Charge, Improved Spirit, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~3′, ⚠ Δ −1.7) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Rapid Recharge (~11′) · Sprint Boots (~11′) · Extra Stamina (~11′) · Extra Health (~12′) · Trophy Collector (~13′) · Enchanter's Emblem (~14′) · Arcane Surge (~16′) · Fortitude (~17′) · Veil Walker (~20′) · Duration Extender (~23′, phù phép 2) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~4′) → Rapid Recharge (~11′), Extra Stamina (~11′) → Arcane Surge (~16′), Extra Health (~12′) → Fortitude (~17′), Sprint Boots (~11′) → Trophy Collector (~13′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′) · Magic Carpet (~31′, Δ +3.6) · Spirit Burn (~31′, Δ +1.7) · Mystic Reverb (~35′, phù phép 1, Δ +3.4) · Diviner's Kevlar (~36′, Δ +3.1) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Duration Extender (~23′) → Superior Duration (~26′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Phantom Strike (~36′, Δ +3.3) · Cheat Death (~42′, Δ +5.7) · Scourge (~42′, Δ +3.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~22′, ⚠ Δ −1.6) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Spirit Resilience (~32′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~31′) · Divine Barrier (~39′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Món đầu nên mua. Tia Phép Định Hướng to ra thấy rõ, súng của Trợ Lý cũng bắt đầu cắn đau. Sau ghép lên Improved Spirit.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt tia. Ở lane giữ đủ hai lượt, đợi Trợ Lý Trọn Đời ra rồi xả cùng lúc, bắn lẻ là phí. Sau lên Rapid Recharge.
- **Extra Regen** (Đi đường (0–10′)): Sinclair hồi máu gốc tệ. Bị đối thủ cấu nhiều thì mua để trụ lane, lane êm thì bỏ qua. Hết ô thì bán. Thường bán quanh phút 34.
- **Improved Spirit** (Đi đường (0–10′)): Mốc sức mạnh phép lớn của lối nổ chiêu. Có nó là dọn sạch lane, nâng Gậy Ông Đập Lưng Ông rồi đi gank.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Phép Định Hướng cho tia rộng, dễ trúng hơn. Farm camp cực nhanh nếu bắn vào giữa đám quái.
- **Monster Rounds** (Đi rừng & lên tiền): Món súng duy nhất đáng lấy sớm. Dọn lính nhanh để đẩy wave đi, rồi mới rảnh tay dùng chiêu cấu tướng. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Ba lượt tia, nạp lại nhanh. Ghép đúng lúc tia lên cấp là đủ sức đuổi người lane đối diện về và xô trụ.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Giày rẻ cho chạy lane và xoay sang gank. Giữ lại để ghép lên Trophy Collector.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt né tia của đối thủ. Rẻ mà lúc nào cũng có ích, sau ghép lên Arcane Surge.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Chút máu rẻ cho đỡ bị nổ chết khi đứng cấu lane. Giữ lại vì sau ghép lên Fortitude.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Mỗi lần hạ hoặc hỗ trợ là tăng tầm chiêu và linh hồn tự sinh, chết vẫn giữ. Lúc đang thắng thế và gank đều thì mua. Món riêng của lối AP, lối khác ít mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Thắng lane thì mua ngay. Còn nhiều máu là có thêm AP và giảm hồi chiêu, chiêu quay vòng nhanh hơn. Cuối trận đổi sang đồ kháng.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt xong rồi tung Trợ Lý Trọn Đời là Trợ Lý tăng tầm, thời gian và sức mạnh. Chơi an toàn tới lúc có món này.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Hồi máu khi đứng ngoài giao tranh một lúc. Bù cho hồi máu gốc kém, cấu xong lùi lại là đầy máu đánh tiếp. Món riêng của lối AP, lối khác ít mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Đi qua màn che là tàng hình, hồi máu, chạy nhanh. Tiện xoay lane đi gank bằng chiêu, nhưng phụ thuộc bản đồ.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Trợ Lý Trọn Đời cho Trợ Lý đứng lâu, bắn thêm nhiều lượt tia và có đường đổi chỗ để chạy. Sau ghép lên Superior Duration.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Thỏ lâu hơn, Trợ Lý ở lâu hơn, chiêu cuối cướp được phần lớn cũng kéo dài. Gần như luôn mua cho lối nổ chiêu.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay thẳng vào giữa giao tranh để cướp chiêu cuối hoặc tung chiêu cuối cướp được. Đi bắt wave khắp bản đồ cũng nhanh. Đắt, đủ đồ rồi hãy mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Một tia là đủ kích nổ, thiêu luôn mục tiêu. Gặp đội hồi máu nhiều thì càng nên lấy vì có giảm hồi máu. Thắng nhiều hơn món cùng giá 1,7%.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Phù phép vào Tia Phép Định Hướng cho tia nổ thêm lần nữa và làm chậm. Đứng sau Trợ Lý vài bước để cả hai tia cùng trúng. Thắng nhiều hơn món cùng giá 3,4%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Một đống chỉ số, mỗi lần dùng chiêu cuối lại có khiên và AP. Ngon nhất khi hay cướp chiêu cuối kiểu Dynamo. Thắng nhiều hơn món cùng giá 3,1%.
- **Phantom Strike** (Món mạnh thay thế): Bị Grey Talon hay Vindicta bay trên đầu quấy thì mua để kéo xuống. Kéo xong thả Úm Ba La Thỏ Xì Bùa là hết đường chạy. Thắng nhiều hơn món cùng giá 3,3%.
- **Cheat Death** (Món mạnh thay thế): Hay chết ngay lúc vừa cướp chiêu cuối thì mua. Sống thêm chút là đủ thời gian xả chiêu hoặc đổi chỗ với Trợ Lý. Thắng nhiều hơn món cùng giá 5,7%.
- **Scourge** (Món mạnh thay thế): Ném lên đồng đội tank đứng trước cho họ trâu hơn và đốt kẻ địch xung quanh. Sinclair nhiều AP và thời gian nên món này mạnh. Thắng nhiều hơn món cùng giá 3,5%.
- **Healbane** (Chống hồi máu): Gặp đội tự hồi hoặc có người hồi máu thì lên. Tia trúng là giảm hồi máu, nổ chiêu xong họ khó gượng lại. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Indomitable** (Kháng phép): Đối thủ chủ yếu bắt bạn bằng kéo và khống chế thì mua. Đang dùng chiêu cuối cướp được mà sợ bị Bebop móc ra thì cần.
- **Spellbreaker** (Kháng phép): Chặn bớt cú nổ phép lớn kế tiếp. Hay bị Grey Talon, Bebop hay chiêu cuối Vindicta bắn chết thẳng mặt thì cân nhắc.
- **Spirit Resilience** (Kháng phép): Đội bạn kia toàn dame phép như Grey Talon, Mina, Lash thì mua. Thường để cuối trận, khi đã đủ đồ nổ chiêu.
- **Reactive Barrier** (Giải khống chế): Bị choáng hay câm lặng là có khiên, đủ sống tới lúc đổi chỗ với Trợ Lý Trọn Đời. Sau ghép lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Gặp Haze, Infernus, Paradox, Lady Geist hay ném hiệu ứng xấu thì mua cho ngắn thời gian dính. Sau ghép lên Spellbreaker.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng xấu trừ choáng, thêm khiên và tốc chạy. Cứu mình hoặc đồng đội bị trói để còn kịp xả chiêu.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **15.2%** số trận dùng build · thắng **45.5%** (+0.5 so với trung bình các lối) · 7 build, 61,477 trận

Món đặc trưng: **Lifestrike**, **Crushing Fists**, **Spirit Snatch**, **Stamina Mastery**

Kỹ năng: `2 1 1 3 1 2 4 4 2 1 3 4 2 4 3` · nâng tối đa 1. Tia Phép Định Hướng → 2. Trợ Lý Trọn Đời → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa

Đã loại (nhiều build có nhưng thắng kém): Spirit Sap (Δ −2.9), Restorative Locket (Δ −2.3), Boundless Spirit (Δ −3.0), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −3.2), Refresher (Δ −2.4), Disarming Hex (Δ −9.3), Metal Skin (Δ −11.3), Bullet Resilience (Δ −4.6), Plated Armor (Δ −4.7), Suppressor (Δ −2.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~2′) · Extra Spirit (~4′) · Melee Lifesteal (~5′) · Spirit Strike (~7′) · Extra Stamina (~11′) · Mystic Expansion (~14′, phù phép 1) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Extra Stamina để trụ lane. Extra Charge, Extra Spirit, Spirit Strike, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Melee Charge (~10′) · Enchanter's Emblem (~13′) · Lifestrike (~16′) · Stamina Mastery (~18′) · Spirit Snatch (~19′) · Veil Walker (~21′) · Enduring Speed (~22′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~7′) → Spirit Snatch (~19′), Melee Lifesteal (~5′) → Lifestrike (~16′), Extra Stamina (~11′) → Stamina Mastery (~18′). |
| Sức mạnh cuối trận (20′+) | Crushing Fists (~27′) · Magic Carpet (~35′, Δ +3.6) · Juggernaut (~38′, Δ +3.1) · Diviner's Kevlar (~39′, Δ +3.1) · Cheat Death (~42′, Δ +5.7) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Melee Charge (~10′) → Crushing Fists (~27′), Enduring Speed (~22′) → Juggernaut (~38′). |
| Món mạnh thay thế | Mystic Reverb (~35′, phù phép 1, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) · Healbane (~23′, ⚠ Δ −1.6) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Spirit Resilience (~32′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~28′) · Divine Barrier (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Lối đấm vẫn cần tia để cấu trước khi áp sát. Giữ hai lượt, đợi Trợ Lý ra rồi bắn một lần cho đỡ phí.
- **Extra Spirit** (Đi đường (0–10′)): Chút AP rẻ cho tia và đòn Spirit Strike đau hơn ở lane. Đấm tay của Sinclair vẫn ăn theo sức mạnh phép.
- **Melee Lifesteal** (Đi đường (0–10′)): Đòn cận chiến kế tiếp hồi máu. Đổi đấm với tướng lane xong là gỡ lại máu, sau ghép lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đấm trúng tướng thêm dame phép và giảm kháng phép của nó. Biến đối thủ thành thỏ rồi lao vào đấm là đúng bài. Sau lên Spirit Snatch.
- **Extra Stamina** (Đi đường (0–10′)): Thêm thể lực để lướt áp sát và lướt ra. Lối đấm sống nhờ lướt, sau ghép lên Stamina Mastery.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Tia Phép Định Hướng cho tia rộng, dễ trúng. Lối này dùng nó chủ yếu để dọn camp nhanh giữa các lần đi đấm.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Cú đấm mạnh kế tiếp đau hơn hẳn. Canh đối thủ vừa thành thỏ là tung, sau ghép lên Crushing Fists.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu thì có thêm AP và giảm hồi chiêu, đấm với chiêu đều mạnh lên. Lúc lao vào bị tụt máu thì mất tác dụng, cuối trận có thể bán.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Đấm vào là làm chậm và hồi máu. Mua khi bị tướng cận chiến khác đè lúc áp sát, giúp trụ lại trong pha đấm nhau. Món riêng của lối Melee, lối khác ít mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lượt lướt và hồi thể lực nhanh. Lướt vào đấm rồi lướt ra, hoặc đổi chỗ với Trợ Lý để thoát. Món riêng của lối Melee, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đấm trúng tướng là cướp kháng phép và AP của nó. Đối thủ hay để bạn gạt đòn miễn phí thì càng ngon. Món riêng của lối Melee, lối khác ít mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Tàng hình qua màn che để mò sát người rồi đấm bất ngờ. Đi qua là hồi máu, chạy nhanh, nhưng phụ thuộc bản đồ.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Lối đấm phải áp sát nên bị làm chậm là hỏng. Món này giảm làm chậm, sau ghép lên Juggernaut.
- **Crushing Fists** (Sức mạnh cuối trận (20′+)): Đấm trúng là hồi đạn và cộng dồn giảm kháng đạn lên mục tiêu, đấm mạnh cộng hai lần. Đồ chốt của lối đấm cuối trận. Món riêng của lối Melee, lối khác ít mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Bay thẳng vào mặt địch, miễn làm chậm suốt lúc bay, đáp xuống là đấm. Đắt nên đủ đồ chính rồi hãy mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Lên từ Enduring Speed. Chạy thẳng vào mặt đối thủ không sợ làm chậm, hợp lối đấm phải chịu đạn nhiều. Thắng nhiều hơn món cùng giá 3,1%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Thêm cả đống máu, dùng chiêu cuối lại có khiên. Lối đấm hay đứng giữa giao tranh nên khiên này giữ mạng tốt. Thắng nhiều hơn món cùng giá 3,1%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Lao vào đấm hay bị tập trung hạ thì mua. Sống thêm chút là kịp đấm nốt hoặc đổi chỗ với Trợ Lý chạy. Thắng nhiều hơn món cùng giá 5,7%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tia Phép Định Hướng cho tia nổ thêm lần nữa và làm chậm. Bắn trước khi áp sát để đối thủ khó chạy khỏi nắm đấm. Thắng nhiều hơn món cùng giá 3,4%.
- **Spirit Burn** (Chống hồi máu): Một tia là kích nổ và thiêu, kèm giảm hồi máu. Gặp đội tự hồi nhiều thì đổi vào cho pha đấm có kết quả. Thắng nhiều hơn món cùng giá 1,7%.
- **Healbane** (Chống hồi máu): Đối thủ hồi máu nhiều thì đấm mãi không chết. Lên món này để đòn trúng là giảm hồi máu của nó. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Indomitable** (Kháng phép): Lối đấm hay bị kéo, khống chế khi vừa áp sát. Đối thủ bắt bạn chủ yếu bằng mấy chiêu đó thì mua.
- **Spellbreaker** (Kháng phép): Lao vào hay ăn nguyên cú nổ phép lớn thì mua để chặn bớt. Gặp Grey Talon hay Bebop thì cân nhắc.
- **Spirit Resilience** (Kháng phép): Đội kia nhiều dame phép, đấm chưa tới nơi đã tụt máu thì mua. Càng thấp máu càng có thêm kháng phép.
- **Reactive Barrier** (Giải khống chế): Áp sát bị choáng hay câm lặng là có khiên để sống, chờ đổi chỗ với Trợ Lý. Sau ghép lên Indomitable.
- **Debuff Reducer** (Giải khống chế): Đấm nhau gần dễ dính hiệu ứng xấu từ Haze, Infernus hay Lady Geist. Món này rút ngắn thời gian dính, sau lên Spellbreaker.
- **Divine Barrier** (Giải khống chế): Bị trói, làm chậm lúc đang đuổi đánh thì bấm để xóa, có thêm khiên và tốc chạy mà áp sát tiếp.

</details>

## Violet

Thắng chung **48.0%** (hạng 30/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **72.5%** số trận dùng build · thắng **47.4%** (−0.1 so với trung bình các lối) · 29 build, 481,584 trận

Món đặc trưng: **Cold Front**, **Rapid Recharge**, **Superior Duration**, **Spirit Shielding**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Arctic Blast (Δ −4.2), Slowing Hex (Δ −2.3), Decay (Δ −4.1), Disarming Hex (Δ −2.8), Metal Skin (Δ −8.5), Cursed Relic (Δ −5.7), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Rusted Barrel (~5′, ⚠ Δ −1.7) · Extra Charge (~5′) · Extra Spirit (~6′) · Grit (~6′) · Mystic Regeneration (~10′) · Mystic Burst (~19′) | Mua lần lượt từ trái sang phải. Grit để trụ lane. Rusted Barrel, Extra Charge, Extra Spirit, Mystic Regeneration, Mystic Burst để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~10′, ⚠ Δ −1.8) · Improved Spirit (~10′) · Spirit Shielding (~12′) · Healbane (~15′) · Radiant Regeneration (~17′) · Rapid Recharge (~18′) · Compress Cooldown (~24′, phù phép 4) · Mystic Vulnerability (~26′, Δ +2.9) · Duration Extender (~28′, phù phép 4, Δ +3.0) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Charge (~5′) → Rapid Recharge (~18′), Extra Spirit (~6′) → Improved Spirit (~10′), Mystic Regeneration (~10′) → Radiant Regeneration (~17′), Grit (~6′) → Spirit Shielding (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, Δ +1.7) · Superior Duration (~31′, Δ +3.6) · Escalating Exposure (~32′, Δ +2.2) · Ethereal Shift (~35′, Δ +3.8) · Spirit Burn (~36′, Δ +3.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Compress Cooldown (~24′) → Superior Cooldown (~26′), Duration Extender (~28′) → Superior Duration (~31′), Mystic Vulnerability (~26′) → Escalating Exposure (~32′). |
| Món mạnh thay thế | Mystic Reverb (~38′, phù phép 1, Δ +4.6) · Scourge (~38′, Δ +2.6) · Diviner's Kevlar (~39′, Δ +4.4) · Witchmail (~40′, Δ +3.5) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~29′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Spirit Resilience (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Weapon Shielding (~15′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Reactive Barrier (~25′) · Debuff Reducer (~33′) · Divine Barrier (~35′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Rusted Barrel** (Đi đường (0–10′)): Gặp lane súng như Paige thì chĩa vào carry của họ, nó bắn chậm lại và ăn đạn đau hơn. Lane phép thì để sau. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Extra Charge** (Đi đường (0–10′)): Thêm một lượt Mực Sống. Trúng nhiều là chiêu khác hồi nhanh, cấu máu cũng dày hơn. Sau ghép lên Rapid Recharge.
- **Extra Spirit** (Đi đường (0–10′)): Mực, cọ, phác thảo đều ăn theo AP nên món rẻ này tăng dame cả bộ chiêu. Sau ghép lên Improved Spirit.
- **Grit** (Đi đường (0–10′)): Khiên rẻ cho lane, Mực Sống trúng còn giảm hồi chiêu của nó. Sau ghép lên Spirit Shielding hoặc Reactive Barrier.
- **Mystic Regeneration** (Đi đường (0–10′)): Đánh phép trúng tướng là hồi máu. Tranh Tĩnh Vật tick suốt lúc vẽ nên vừa cấu vừa hồi đều. Sau lên Radiant Regeneration.
- **Mystic Burst** (Đi đường (0–10′)): Chiêu đủ nặng là nổ thêm một cú dame. Mảnh rẻ cho lane, sau ghép lên Tankbuster.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Luồng băng làm chậm diện rộng. Tung ngay trước Tranh Tĩnh Vật để mục tiêu chạy không kịp khỏi tầm nhìn. Món riêng của lối AP, lối khác ít mua. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Thêm AP cho mọi chiêu, mỗi lượt mực và mỗi nét phác thảo đều đau hơn. Bậc giữa trước khi lên đồ phép lớn.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị đối thủ nổ phép dồn là có khiên và kháng phép, đổi chiêu với họ có lợi. Mực Sống trúng còn cắt hồi chiêu của khiên. Món riêng của lối AP, lối khác ít mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Gặp Rem, Abrams hay đội hồi máu nhiều thì mua để chiêu dồn vào có kết quả. Họ ít hồi thì bỏ, lấy món sát thương.
- **Radiant Regeneration** (Cốt lõi giữa trận (10–22′)): Dùng chiêu trong giao tranh là hồi máu và chạy nhanh. Violet xả chiêu liên tục nên vừa nổ vừa hồi được.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Max lượt Mực Sống để vừa cấu vừa chặn đường. Mở giao tranh bằng một phát rồi nối Tranh Tĩnh Vật, mực trúng nhiều chiêu khác hồi nhanh. Món riêng của lối AP, lối khác ít mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cảnh Trừu Tượng cho chiêu cuối hồi nhanh, mỗi trận tung được nhiều lần hơn. Sau ghép lên Superior Cooldown.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Mực chạm ai là giảm kháng phép người đó, chiêu của mình và đồng đội phép đều đau hơn. Sau ghép lên Escalating Exposure. Thắng nhiều hơn món cùng giá 2,9%.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Phù phép vào Cảnh Trừu Tượng cho vòng mực đứng lâu hơn, kẻ địch bị che tầm nhìn lâu hơn. Sau ghép lên Superior Duration. Thắng nhiều hơn món cùng giá 3,0%.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu cần giảm hồi chiêu, Mực Sống lại cắt thêm nên gần như lúc nào cũng có chiêu để nổ. Thắng nhiều hơn món cùng giá 1,7%.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Vòng mực của Cảnh Trừu Tượng và buff phép cho đồng đội kéo dài hơn. Hay bị xem nhẹ nhưng giao tranh dài thì có giá. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,6%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Tranh Tĩnh Vật tick dame liên tục nên cộng dồn khuếch đại phép rất nhanh. Đối thủ chất kháng phép thì càng phải có. Thắng nhiều hơn món cùng giá 2,2%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Hóa hư ảo né burst hay chiêu cuối của đối thủ. Mực Sống cắt hồi chiêu nên một giao tranh có thể bấm hai lần. Thắng nhiều hơn món cùng giá 3,8%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Cả bộ chiêu đều kích được vụ nổ, kèm luôn giảm hồi máu. Chốt thêm dame dồn cho lối nổ chiêu. Thắng nhiều hơn món cùng giá 3,3%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Mực Sống cho mỗi phát trúng nổ thêm và hút máu. Đổi được với Tankbuster khi không cần xuyên kháng. Thắng nhiều hơn món cùng giá 4,6%.
- **Scourge** (Món mạnh thay thế): Ném lên đồng đội đứng trước cho họ kháng phép và đốt kẻ địch quanh họ. AP cao của lối này làm hào quang đau hơn. Thắng nhiều hơn món cùng giá 2,6%.
- **Diviner's Kevlar** (Món mạnh thay thế): Violet phải đứng giữa trận để thả Cảnh Trừu Tượng cho chuẩn. Món này cho khiên và thêm AP ngay lúc đó để nổ tiếp. Thắng nhiều hơn món cùng giá 4,4%.
- **Witchmail** (Món mạnh thay thế): Ăn đòn phép nặng là giảm hồi chiêu một kỹ năng. Đi cùng Mực Sống thì chiêu gần như sẵn liên tục để xả. Thắng nhiều hơn món cùng giá 3,5%.
- **Toxic Bullets** (Chống hồi máu): Chống hồi máu bằng đạn. Violet tích chảy máu nhanh, vài phát súng chen giữa các chiêu là đủ dính.
- **Indomitable** (Kháng phép): Đối thủ bắt bạn bằng khống chế tầm xa thì mua. Lên từ Reactive Barrier nên phần lớn trận đều có.
- **Spellbreaker** (Kháng phép): Chặn bớt một cú nổ phép lớn. Gặp Grey Talon hay Lash hay rình bạn lúc đang đứng vẽ thì mua.
- **Spirit Resilience** (Kháng phép): Đối thủ nhiều dame phép thì mua. Càng thấp máu càng thêm kháng phép, sống đủ lâu để vẽ xong.
- **Weapon Shielding** (Kháng đạn): Bị Haze hay Wraith xả đạn lúc đang đứng vẽ thì mua. Bị bắn dồn là có khiên, đỡ chết giữa combo.
- **Reactive Barrier** (Giải khống chế): Bị choáng, câm là có khiên. Ghép thẳng từ Grit và lên được Indomitable nên thường mua cái này.
- **Debuff Reducer** (Giải khống chế): Đội kia nhiều khống chế thì mua cho thời gian dính ngắn lại, đỡ bị ngắt combo. Sau ghép lên Spellbreaker.
- **Divine Barrier** (Giải khống chế): Xóa hiệu ứng xấu và che khiên cho carry bị bắt. Bắn Mực Sống trúng nhiều là bấm lại được sớm.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **25.8%** số trận dùng build · thắng **47.8%** (+0.2 so với trung bình các lối) · 8 build, 171,523 trận

Món đặc trưng: **Diviner's Kevlar**, **Witchmail**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −8.5), Bullet Resilience (Δ −2.8), Unstoppable (Δ −2.8), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~4′, bán sau) · Extra Charge (~5′) · Extra Spirit (~6′) · High-Velocity Rounds (~8′) · Grit (~8′) | Mua lần lượt từ trái sang phải. Extra Regen, Grit để trụ lane. High-Velocity Rounds, Extra Charge, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Mystic Burst (~11′) · Healbane (~14′) · Enchanter's Emblem (~14′, Δ +2.1) · Spirit Shielding (~14′) · Weapon Shielding (~16′) · Spirit Lifesteal (~17′) · Reactive Barrier (~20′) · Tankbuster (~21′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~8′) → Spirit Shielding (~14′), Grit (~8′) → Weapon Shielding (~16′), Mystic Burst (~11′) → Tankbuster (~21′). |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~33′, Δ +4.4) · Spirit Burn (~35′, Δ +3.3) · Indomitable (~37′) · Witchmail (~39′, Δ +3.5) · Ethereal Shift (~41′, Δ +3.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Reactive Barrier (~20′) → Indomitable (~37′). Hết ô thì bán theo thứ tự: Extra Regen. |
| Món mạnh thay thế | Superior Duration (~29′, Δ +3.6) · Escalating Exposure (~32′, Δ +2.2) · Mystic Reverb (~38′, phù phép 1, Δ +4.6) · Cheat Death (~44′, Δ +3.6) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~28′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~38′) · Spirit Resilience (~28′) · Counterspell (~27′, ⚠ Δ −1.5) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~29′) · Divine Barrier (~34′) · Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Hồi máu rẻ cho lane. Bị ép mới mua, đủ đồ trâu rồi hết ô thì bán. Thường bán quanh phút 27.
- **Extra Charge** (Đi đường (0–10′)): Lối Tank vẫn cần Mực Sống trúng nhiều để đồ khiên và chiêu hồi nhanh. Thêm một lượt là thêm cơ hội trúng.
- **Extra Spirit** (Đi đường (0–10′)): Chút AP rẻ cho lane, cấu đủ đau để đối thủ không đè. Tranh Tĩnh Vật hồi máu cũng nhiều hơn.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh hơn, dễ trúng Mực Sống và ăn linh hồn ở lane. Đồ rẻ đầu trận.
- **Grit** (Đi đường (0–10′)): Khiên rẻ, nền của lối Tank. Sau ghép lên Spirit Shielding, Weapon Shielding hoặc Reactive Barrier tùy kèo.
- **Mystic Burst** (Cốt lõi giữa trận (10–22′)): Giữ chút dame để đứng trước vẫn có người phải né. Mảnh rẻ, sau ghép lên Tankbuster.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đứng trước giao tranh đánh trúng ai là người đó giảm hồi máu. Gặp Rem, Abrams hay đội hồi nhiều thì mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Lane phép thì có thêm kháng để đứng vẽ Tranh Tĩnh Vật. Còn nhiều máu là chiêu hồi nhanh, trụ lâu thì máu cao lâu. Thắng nhiều hơn món cùng giá 2,1%.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn phép là có khiên và kháng phép. Lao vào trước ăn chiêu thay đồng đội mà không sụp liền.
- **Weapon Shielding** (Cốt lõi giữa trận (10–22′)): Bị bắn dồn là có khiên. Đội kia nhiều súng thì món này giữ bạn đứng được ở tuyến đầu.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Phác thảo, vệt cọ và mực đều hút máu chút ít. Đứng giữa giao tranh xả chiêu là tự gỡ lại máu.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Lao vào trước hay bị choáng, câm lặng. Có khiên lúc đó là sống qua pha bắt, sau ghép lên Indomitable.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Thêm dame xuyên kháng phép, để giữ giao tranh mà vẫn đau. Không cần thì đổi sang Mystic Reverb.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Món chính của lối Tank. Thả Cảnh Trừu Tượng giữa trận là có khiên to, đứng trong vòng mực mà không chết. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,4%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Giữ chút dame để lao vào vẫn đáng sợ. Cả bộ chiêu kích được vụ nổ, kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 3,3%.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Đứng tuyến đầu là bị khống chế tầm xa nhắm trước. Món này chặn bớt, gần như trận nào cũng lên từ Reactive Barrier.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Càng ăn đòn phép nặng chiêu càng hồi nhanh, đứng trước giao tranh là xả chiêu không ngớt. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Lao vào sâu bị dồn thì hóa hư ảo, miễn sát thương một lúc. Mực Sống cắt hồi nên dùng được nhiều lần. Thắng nhiều hơn món cùng giá 3,8%.
- **Superior Duration** (Món mạnh thay thế): Vòng mực Cảnh Trừu Tượng và khiên từ đồ đứng lâu hơn. Giữ giao tranh dài thì có giá. Thắng nhiều hơn món cùng giá 3,6%.
- **Escalating Exposure** (Món mạnh thay thế): Đứng vẽ Tranh Tĩnh Vật lâu ở tuyến đầu là cộng dồn khuếch đại phép, đồng đội phép cũng hưởng. Đổi vào khi đã đủ trâu. Thắng nhiều hơn món cùng giá 2,2%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Mực Sống cho phát trúng nổ thêm và hút máu. Tank đứng lâu nhờ phần hút máu này. Thắng nhiều hơn món cùng giá 4,6%.
- **Cheat Death** (Món mạnh thay thế): Đang thắng thì mua làm bảo hiểm cho mấy pha lao vào sâu. Đang thua thì để tiền lên đồ trâu khác. Thắng nhiều hơn món cùng giá 3,6%.
- **Toxic Bullets** (Chống hồi máu): Gặp đội hồi nhiều mà muốn chống bằng đạn thì lấy. Violet tích chảy máu nhanh, bắn vài phát lúc đứng trước là dính.
- **Spellbreaker** (Kháng phép): Lao vào trước dễ ăn trọn cú nổ phép. Gặp Grey Talon hay Lash thì mua để chặn bớt.
- **Spirit Resilience** (Kháng phép): Đội kia nhiều phép thì lên. Máu tụt khi giữ giao tranh là kháng phép tăng, khó hạ hơn.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn một chiêu hoặc đồ kích hoạt. Đứng trước hứng chiêu thì món này rất có ích, chọn giữa nó và Dispel Magic. Thắng ít hơn món cùng giá 1,5% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Đội kia khống chế nhiều thì mua cho thời gian bị khóa ngắn lại, đứng giữ trận tiếp. Sau ghép lên Spellbreaker.
- **Divine Barrier** (Giải khống chế): Tank đứng trước có thể bấm cho carry bị bắt phía sau, xóa hiệu ứng xấu và che khiên. Mực Sống trúng là hồi lại sớm.
- **Dispel Magic** (Giải khống chế): Bị Vindicta, Drifter hay tướng ném hiệu ứng xấu dí liên tục thì cần. Giải xong là đứng giữ trận tiếp.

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
| Đi đường (0–10′) | Mystic Burst (~3′) · High-Velocity Rounds (~4′) · Extra Spirit (~16′) · Mystic Expansion (~16′, phù phép 1) · Spirit Strike (~19′) | Mua lần lượt từ trái sang phải. High-Velocity Rounds, Mystic Burst, Extra Spirit, Mystic Expansion, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~11′) · Arcane Surge (~13′) · Enchanter's Emblem (~16′) · Improved Spirit (~17′) · Tankbuster (~19′) · Warp Stone (~20′) · Compress Cooldown (~21′, phù phép 4) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Mystic Burst (~3′) → Tankbuster (~19′), Extra Spirit (~16′) → Improved Spirit (~17′), Extra Stamina (~11′) → Arcane Surge (~13′). |
| Sức mạnh cuối trận (20′+) | Spirit Snatch (~24′) · Superior Cooldown (~25′) · Greater Expansion (~26′) · Spirit Burn (~35′, Δ +1.7) · Scourge (~43′, Δ +4.4) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Expansion (~16′) → Greater Expansion (~26′), Compress Cooldown (~21′) → Superior Cooldown (~25′), Spirit Strike (~19′) → Spirit Snatch (~24′). |
| Món mạnh thay thế | Mystic Reverb (~37′, phù phép 1, Δ +3.3) · Diviner's Kevlar (~37′, Δ +3.4) · Witchmail (~39′, Δ +4.5) · Escalating Exposure (~41′, Δ +2.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~21′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~39′) · Spellbreaker (~38′) · Spirit Resilience (~31′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~19′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′) · Reactive Barrier (~25′) · Divine Barrier (~35′, ⚠ Δ −1.6) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Bắn Tóe Chất Nhầy cấu ở lane đau thêm một cú, cần chiêu đã nâng ít nhất một bậc. Sau ghép lên Tankbuster.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn bay nhanh, dễ ăn và cướp linh hồn ở lane. Đồ lane rẻ, lối nổ chiêu không cần đi tiếp nhánh súng.
- **Extra Spirit** (Đi đường (0–10′)): AP rẻ, cục nhớt đau hơn mà khối hồi cũng nhiều hơn. Sau ghép lên Improved Spirit.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Bắn Tóe Chất Nhầy cho vũng nhớt rộng hơn, trúng cả lính lẫn tướng. Sau ghép lên Greater Expansion.
- **Spirit Strike** (Đi đường (0–10′)): Thủy Thạch Thần Chưởng kích được món này. Đấm trước rồi mới ném nhớt để ăn trọn phần giảm kháng phép. Sau này lên Spirit Snatch.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để né chiêu và chạy lane. Mảnh rẻ để sau ghép lên Arcane Surge.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Lướt rồi tung chiêu là chiêu tăng tầm, thời gian và AP. Lướt rồi ném nhớt hay đấm từ xa cho bất ngờ.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có thêm AP, kháng phép và giảm hồi chiêu. Gặp đội nhiều phép thì giữ, cần ô thì đổi đồ kháng mạnh hơn.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Món riêng của lối nổ chiêu. Thêm AP cho mọi cú nhớt, cú đấm và banh, khối cũng hồi nhiều hơn. Món riêng của lối AP, lối khác ít mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Mốc dame lớn của lối AP. Bắn Tóe Chất Nhầy hoặc Linh Thạch Ma Cầu kích rất dễ, cú nổ xuyên cả kháng phép.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Dịch chuyển vào để tung combo hoặc thoát sau khi xả hết chiêu, có thêm kháng đạn. Hay lăn banh ra xa quá thì cái này giúp quay lại.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Phù phép vào Linh Thạch Ma Cầu cho banh hồi nhanh, lăn vào nổ dame và choáng thường xuyên hơn. Sau lên Superior Cooldown.
- **Spirit Snatch** (Sức mạnh cuối trận (20′+)): Cú đấm kích được, cướp kháng phép và AP của đối thủ ngay đầu combo. Đồng đội phép cũng đánh đau hơn theo.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Giảm hồi chiêu cả bộ, nhớt, đấm, banh quay lại nhanh để nổ liên tục.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm cả bộ chiêu, cú đấm to hẳn ra, trúng cả nhóm. Đã lên thì đừng bán.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Viscous kích nổ rất dễ, thêm một cú dame dồn kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 1,7%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Lăn banh vào giữa đội địch thì tự bật lên người cho có hào quang đốt và thêm kháng phép. Đồng đội tank cần thì ném cho họ. Thắng nhiều hơn món cùng giá 4,4%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Bắn Tóe Chất Nhầy cho cục nhớt nổ thêm lần nữa, làm chậm mạnh và hút máu. Rất hợp lối nổ chiêu. Thắng nhiều hơn món cùng giá 3,3%.
- **Diviner's Kevlar** (Món mạnh thay thế): Hay lăn Linh Thạch Ma Cầu vào giữa trận thì có khiên và AP, xả tiếp chiêu sau khi banh vỡ. Thắng nhiều hơn món cùng giá 3,4%.
- **Witchmail** (Món mạnh thay thế): Cuối trận ăn phép nhiều là chiêu hồi liên tục, có thể đấm và ném nhớt gần như không nghỉ. Thắng nhiều hơn món cùng giá 4,5%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ mua khi đã có Spirit Burn. Cộng dồn dame của chính bạn lên một mục tiêu, nổ chiêu càng lâu càng đau. Thắng nhiều hơn món cùng giá 2,9%.
- **Healbane** (Chống hồi máu): Gặp đội tự hồi thì lên, combo trúng là giảm hồi máu ngay. Đồng đội có rồi thì bỏ, cuối trận bán lấy ô.
- **Indomitable** (Kháng phép): Tự chặn khống chế, kể cả chiêu cuối của Lash, để không bị ngắt giữa combo. Đội kia khống chế quá nhiều thì nghĩ tới Unstoppable.
- **Spellbreaker** (Kháng phép): Gặp Apollo, Bebop, Grey Talon, Lash hay Mirage hay nổ phép vào bạn thì mua. Chặn bớt cú lớn để còn trả combo lại.
- **Spirit Resilience** (Kháng phép): Bấm TAB thấy đội kia toàn phép thì mua. Máu thấp có thêm kháng phép, đỡ chết lúc chưa có banh.
- **Juggernaut** (Kháng đạn): Gặp Haze, Wraith, Vyper hay tướng súng bắn mình như bia thì mua. Chạy nhanh, đỡ đạn để còn đứng xả chiêu.
- **Battle Vest** (Kháng đạn): Lane gặp súng thì mua cho kháng đạn lúc còn nhiều máu. Giữa trận bán, đổi sang món kháng to hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng, câm lặng và đốt của Infernus. Bị khóa mãi không lăn banh được thì mua, sau ghép lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Bị choáng, móc, trói là có khiên. Gặp lane có Bebop hay Mo & Krill thì gần như phải có, sau ghép lên Indomitable.
- **Divine Barrier** (Giải khống chế): Gỡ hiệu ứng xấu cho mình hoặc đồng đội, kể cả hiệu ứng chiêu cuối như của Drifter. Có thêm khiên và tốc chạy. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đấm, lao vào người rồi hút máu mà đánh tiếp, canh lúc đối thủ yếu máu.*  
Chiếm **39.4%** số trận dùng build · thắng **49.0%** (+2.9 so với trung bình các lối) · 19 build, 175,914 trận

Món đặc trưng: **Melee Charge**, **Crushing Fists**, **Lifestrike**, **Point Blank**

Kỹ năng: `1 1 2 3 1 3 4 3 3 2 2 2 4 4 4` · nâng tối đa 3. Thủy Thạch Thần Chưởng → 2. Khối Lập Phương Hộ Vệ → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −11.2), Cursed Relic (Δ −5.5), Unstoppable (Δ −2.2), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~4′, Δ +1.6) · Melee Lifesteal (~5′, Δ +1.7) · Grit (~6′) · Spirit Strike (~10′) · Mystic Expansion (~13′, phù phép 3) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Grit để trụ lane. Close Quarters, Spirit Strike, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Melee Charge (~13′, Δ +2.6) · Point Blank (~18′, Δ +2.9) · Spirit Snatch (~18′) · Healbane (~19′) · Lifestrike (~20′, Δ +1.9) · Extra Health (~20′) · Enchanter's Emblem (~21′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~10′) → Spirit Snatch (~18′), Melee Lifesteal (~5′) → Lifestrike (~20′), Close Quarters (~4′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Crushing Fists (~28′) · Phantom Strike (~36′, Δ +2.3) · Witchmail (~39′, Δ +4.5) · Colossus (~39′, Δ +4.8) · Silencer (~40′, Δ +5.3) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Melee Charge (~13′) → Crushing Fists (~28′), Extra Health (~20′) → Colossus (~39′). |
| Món mạnh thay thế | Spellslinger (~37′, Δ +5.4) · Scourge (~39′, Δ +4.4) · Frenzy (~39′, Δ +5.4) · Diviner's Kevlar (~41′, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~31′, Δ +1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~38′) · Spirit Resilience (~31′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~22′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′) · Reactive Barrier (~23′) · Divine Barrier (~34′, ⚠ Δ −1.6) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Lane đánh gần suốt nên đứng sát là súng đau thêm, cú đấm cũng ăn theo. Sau ghép lên Point Blank. Thắng nhiều hơn món cùng giá 1,6%.
- **Melee Lifesteal** (Đi đường (0–10′)): Thủy Thạch Thần Chưởng trúng tướng là hồi máu. Đổi máu ở lane xong đấm một cú là gỡ lại, sau lên Lifestrike. Thắng nhiều hơn món cùng giá 1,7%.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay để lao vào đấm hoặc rút ra. Giữ lại để ghép lên Reactive Barrier.
- **Spirit Strike** (Đi đường (0–10′)): Cú đấm kích được món này, thêm dame phép và giảm kháng phép. Mở combo bằng đấm rồi mới ném nhớt. Sau lên Spirit Snatch.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Thủy Thạch Thần Chưởng cho cú đấm rộng hơn, đỡ hụt khi đối thủ né. Lối đấm tay sống nhờ cú này trúng.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Khi Thủy Thạch Thần Chưởng đã nâng đủ để tính là đòn cận chiến mạnh thì kích được món này. Đồ chủ lực, sau ghép lên Crushing Fists. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Point Blank** (Cốt lõi giữa trận (10–22′)): Đứng gần là súng và cú đấm đau hơn, đạn còn làm chậm. Lối này phải áp sát nên rất hợp. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đấm trúng là cướp kháng phép và AP của đối thủ. Để ý hồi chiêu của món, đừng đấm phí lúc nó chưa sẵn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đấm trúng ai là người đó giảm hồi máu, lại hồi cho mình khi hạ được. Gặp đội tự hồi thì lên.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Cú đấm thêm hồi máu và làm chậm. Món trâu hàng đầu cho lối này, áp sát đánh lâu mà không sụp. Món riêng của lối Melee, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Viscous khá mỏng lúc chưa có banh. Gặp lane cấu nhiều thì thêm máu để áp sát được, sau ghép lên Colossus.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu thì đấm và nhớt hồi nhanh hơn, có thêm kháng phép. Gặp đội nhiều phép thì giữ lâu.
- **Crushing Fists** (Sức mạnh cuối trận (20′+)): Đòn cận chiến hồi đạn và cộng dồn giảm kháng đạn, đủ cộng dồn là choáng. Cú đấm đánh mạnh nên chồng rất nhanh. Món riêng của lối Melee, lối khác ít mua.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Gặp Vindicta hay tướng bay thì ưu tiên mua. Đấm không tới thì kéo nó xuống đất rồi đấm. Thắng nhiều hơn món cùng giá 2,3%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Lao vào đấm là ăn phép nhiều, đổi lại chiêu hồi liên tục. Đấm và nhốt khối gần như không nghỉ. Thắng nhiều hơn món cùng giá 4,5%.
- **Colossus** (Sức mạnh cuối trận (20′+)): Hóa khổng lồ, cực trâu và làm chậm kẻ địch xung quanh. Bật lên lúc lao vào đấm, đi cùng Linh Thạch Ma Cầu rất hợp. Thắng nhiều hơn món cùng giá 4,8%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn và cú đấm tích dần câm lặng. Gặp đội nhiều tướng phép thì đấm vài phát là họ hết chiêu mà đánh. Thắng nhiều hơn món cùng giá 5,3%.
- **Spellslinger** (Món mạnh thay thế): Mỗi lần dùng chiêu là cộng tốc bắn và tốc nạp. Đấm vài cú là đầy cộng dồn, súng ở tầm gần bắn rất rát. Thắng nhiều hơn món cùng giá 5,4%.
- **Scourge** (Món mạnh thay thế): Tự bật lên người khi lao vào đấm cho có hào quang đốt và thêm kháng phép. Đội kia nhiều phép thì càng ngon. Thắng nhiều hơn món cùng giá 4,4%.
- **Frenzy** (Món mạnh thay thế): Lao vào giữa trận đấm, nhất là ngay khi banh vừa hết. Đối thủ ném nhiều hiệu ứng xấu thì đáng mua. Thắng nhiều hơn món cùng giá 5,4%.
- **Diviner's Kevlar** (Món mạnh thay thế): Lăn Linh Thạch Ma Cầu vào rồi bung ra đấm thì có khiên đỡ đòn trả. Đồ ngách khi hay dùng chiêu cuối mở trận. Thắng nhiều hơn món cùng giá 3,4%.
- **Spirit Burn** (Chống hồi máu): Gặp đội hồi nhiều thì đổi vào. Combo đấm với nhớt kích nổ dễ, kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Áp sát là dễ bị khống chế. Món này tự chặn một lần, kể cả chiêu cuối của Lash.
- **Spellbreaker** (Kháng phép): Lao vào hay ăn trọn cú nổ phép thì mua. Gặp Bebop, Grey Talon, Lash thì có ích.
- **Spirit Resilience** (Kháng phép): Đội kia toàn phép thì mua. Đấm nhau tụt máu là kháng phép tăng, trụ lại thêm được.
- **Juggernaut** (Kháng đạn): Gặp Haze, Wraith, Vyper hay tướng súng thì mua. Chạy thẳng vào đấm không sợ bị làm chậm.
- **Battle Vest** (Kháng đạn): Lane gặp súng thì mua, còn nhiều máu là kháng đạn và tốc bắn, áp sát đổi đòn có lợi. Giữa trận bán. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Bị choáng, câm giữa lúc áp sát thì combo đứt. Món này rút ngắn hiệu ứng, sau ghép lên Spellbreaker.
- **Reactive Barrier** (Giải khống chế): Bị móc, trói lúc chạy vào đấm là có khiên. Gặp Bebop hay Mo & Krill thì nên có, sau lên Indomitable.
- **Divine Barrier** (Giải khống chế): Bấm khi bị làm chậm, trói lúc đang đuổi. Xóa hiệu ứng, thêm khiên và tốc chạy để áp sát tiếp. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **17.7%** số trận dùng build · thắng **44.3%** (−1.8 so với trung bình các lối) · 8 build, 79,105 trận

Món đặc trưng: **Stamina Mastery**, **Healing Booster**, **Juggernaut**

Kỹ năng: `3 3 2 2 1 2 4 2 1 4 3 3 4 4 1` · nâng tối đa 2. Khối Lập Phương Hộ Vệ → 3. Thủy Thạch Thần Chưởng → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Monster Rounds (Δ −2.8), Metal Skin (Δ −11.2), Plated Armor (Δ −3.6), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Close Quarters (~4′, Δ +1.6) · Grit (~7′) · Extra Stamina (~11′) · Mystic Expansion (~14′, phù phép 1) | Mua lần lượt từ trái sang phải. Grit, Extra Stamina để trụ lane. Close Quarters, Mystic Burst, Mystic Expansion để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~15′) · Spirit Shielding (~18′) · Warp Stone (~18′) · Healbane (~20′) · Reactive Barrier (~22′) · Healing Booster (~22′) · Enduring Speed (~25′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~7′) → Reactive Barrier (~22′), Grit (~7′) → Spirit Shielding (~18′). |
| Sức mạnh cuối trận (20′+) | Stamina Mastery (~24′) · Greater Expansion (~27′) · Diviner's Kevlar (~34′, Δ +3.4) · Juggernaut (~37′) · Witchmail (~40′, Δ +4.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Enduring Speed (~25′) → Juggernaut (~37′), Extra Stamina (~11′) → Stamina Mastery (~24′), Mystic Expansion (~14′) → Greater Expansion (~27′). |
| Món mạnh thay thế | Point Blank (~21′, Δ +2.9) · Ballistic Enchantment (~26′, phù phép 1, Δ +2.7) · Phantom Strike (~33′, Δ +2.3) · Mystic Reverb (~37′, phù phép 1, Δ +3.3) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′) · Spellbreaker (~38′) · Spirit Resilience (~29′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~19′, ⚠ Δ −1.9) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~27′) · Divine Barrier (~28′, ⚠ Δ −1.6) · Dispel Magic (~27′, ⚠ Δ −2.0) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đồ lane rẻ cho cục nhớt cấu đau thêm, đẩy lính nhanh. Lên đồ trâu đủ rồi thì có thể bán.
- **Close Quarters** (Đi đường (0–10′)): Lane hay đánh gần nên thêm chút dame súng và cú đấm. Giữ để sau ghép lên Point Blank nếu cần. Thắng nhiều hơn món cùng giá 1,6%.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay lúc lao vào. Nền của lối Tank, sau ghép lên Spirit Shielding và Reactive Barrier.
- **Extra Stamina** (Đi đường (0–10′)): Thêm thể lực để lướt vào giữa và lướt ra. Sau ghép lên Stamina Mastery.
- **Mystic Expansion** (Đi đường (0–10′)): Phù phép vào Bắn Tóe Chất Nhầy cho vũng nhớt rộng, làm chậm cả nhóm lúc mình giữ trận. Sau lên Greater Expansion. Sau này lên Ballistic Enchantment.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là có kháng phép và chiêu hồi nhanh, khối cứu đồng đội được nhiều lần hơn.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Bị dồn phép là có khiên. Đứng trước hứng chiêu thay đồng đội thì cần, đội kia ít phép thì chọn đồ xanh khác.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Dịch chuyển lao vào mở giao tranh hoặc rút ra, có thêm kháng đạn. Lăn banh lỡ xa quá thì dùng để quay lại.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đứng giữa đánh trúng ai là người đó giảm hồi máu. Gặp đội hồi nhiều thì mua để đồng đội phía sau dễ hạ.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Lao vào trước hay bị choáng, móc. Có khiên lúc đó là sống qua pha bắt, sau ghép lên Indomitable.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ cú đấm và Khối Lập Phương Hộ Vệ. Món riêng của lối Tank, đứng giữ lâu thì hồi càng nhiều. Món riêng của lối Tank, lối khác ít mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Bị làm chậm thì không giữ được vị trí. Món này giảm làm chậm, sau ghép lên Juggernaut.
- **Stamina Mastery** (Sức mạnh cuối trận (20′+)): Thêm lượt lướt và hồi thể lực. Món riêng của lối Tank, lướt vào hứng đòn rồi lướt ra liên tục. Món riêng của lối Tank, lối khác ít mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Tăng tầm cả bộ chiêu, cú đấm to hẳn và khối đủ tầm cứu người. Tank đứng trước mà vẫn nhốt được đồng đội phía sau.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Lăn Linh Thạch Ma Cầu vào giữa đội địch là có khiên to. Đúng món cho tank mở giao tranh bằng banh. Thắng nhiều hơn món cùng giá 3,4%.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Món chính của lối Tank. Chạy thẳng vào mặt đối thủ không sợ làm chậm, gặp nhiều tướng súng thì càng cần. Món riêng của lối Tank, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Đứng trước ăn phép nhiều là chiêu hồi nhanh. Ném khối cứu đồng đội và đấm liên tục mà vẫn trâu. Thắng nhiều hơn món cùng giá 4,5%.
- **Point Blank** (Món mạnh thay thế): Giữ chút dame để đứng gần vẫn đáng sợ. Đạn và cú đấm làm chậm người bị mình giữ lại. Thắng nhiều hơn món cùng giá 2,9%.
- **Ballistic Enchantment** (Món mạnh thay thế): Phù phép vào Bắn Tóe Chất Nhầy: trúng tướng là súng đau hơn. Đổi vào khi đã đủ trâu mà muốn có thêm dame. Thắng nhiều hơn món cùng giá 2,7%.
- **Phantom Strike** (Món mạnh thay thế): Gặp tướng bay như Vindicta thì kéo xuống cho đồng đội đánh. Tank bám người kiểu này rất khó chịu. Thắng nhiều hơn món cùng giá 2,3%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Bắn Tóe Chất Nhầy cho cục nhớt làm chậm mạnh và hút máu. Giữ đối thủ trong giao tranh lâu hơn. Thắng nhiều hơn món cùng giá 3,3%.
- **Spirit Burn** (Chống hồi máu): Gặp đội hồi nhiều thì đổi vào. Combo kích nổ dễ, kèm giảm hồi máu cho cả đội đánh theo. Thắng nhiều hơn món cùng giá 1,7%.
- **Indomitable** (Kháng phép): Tank bị nhắm khống chế đầu tiên. Món này tự chặn một lần, kể cả chiêu cuối của Lash.
- **Spellbreaker** (Kháng phép): Lao vào trước dễ ăn cú nổ phép lớn. Gặp Apollo, Bebop, Grey Talon thì mua để chặn bớt.
- **Spirit Resilience** (Kháng phép): Đội kia toàn phép thì mua. Càng tụt máu khi giữ trận càng thêm kháng phép.
- **Battle Vest** (Kháng đạn): Lane gặp súng thì mua cho kháng đạn lúc còn nhiều máu. Giữa trận bán, đổi lên đồ kháng to hơn. Thắng ít hơn món cùng giá 1,9% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng, câm, đốt của Infernus để không bị khóa giữa trận. Sau ghép lên Spellbreaker.
- **Divine Barrier** (Giải khống chế): Tank có thể bấm cho carry bị bắt phía sau, gỡ cả hiệu ứng chiêu cuối như của Drifter. Có thêm khiên và tốc chạy. Thắng ít hơn món cùng giá 1,6% nhưng lối này gần như phải có.
- **Dispel Magic** (Giải khống chế): Đội kia nhiều làm chậm và câm lặng thì mua. Giải xong là quay lại giữ trận tiếp. Thắng ít hơn món cùng giá 2,0% nhưng lối này gần như phải có.

</details>

## Vyper

Thắng chung **46.6%** (hạng 34/44) · 2 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **81.7%** số trận dùng build · thắng **46.3%** (+0.1 so với trung bình các lối) · 26 build, 376,028 trận

Món đặc trưng: **Armor Piercer**, **Silencer**

Kỹ năng: `1 2 2 3 2 3 4 4 3 3 2 4 4 1 1` · nâng tối đa 3. Trườn Bò Cơ Động → 2. Nọc Độc Kết Liễu → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −3.4), Capacitor (Δ −4.2), Plated Armor (Δ −4.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′) · Extra Spirit (~4′) · Rapid Rounds (~12′) · Grit (~12′) · Extra Health (~15′) | Mua lần lượt từ trái sang phải. Grit, Extra Health để trụ lane. Close Quarters, Rapid Rounds, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~8′) · Swift Striker (~14′) · Tesla Bullets (~15′) · Extra Stamina (~16′) · Split Shot (~18′) · Burst Fire (~20′) · Stamina Mastery (~21′) · High-Velocity Rounds (~23′) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~12′) → Burst Fire (~20′), Rapid Rounds (~12′) → Swift Striker (~14′), Extra Stamina (~16′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~28′, Δ +6.4) · Silencer (~34′, Δ +4.8) · Armor Piercer (~39′, Δ +2.9) · Spellslinger (~40′, Δ +7.8) · Frenzy (~42′, Δ +8.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: High-Velocity Rounds (~23′) → Armor Piercer (~39′). |
| Món mạnh thay thế | Hollow Point (~24′, Δ +4.0) · Glass Cannon (~33′, Δ +4.0) · Lucky Shot (~36′, Δ +4.4) · Spiritual Overflow (~37′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~37′, Δ +3.2) · Crippling Headshot (~38′, Δ +2.8) · Toxic Bullets (~29′, ⚠ Δ −1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~30′, Δ +2.2) · Indomitable (~36′) · Spirit Shielding (~18′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~28′, Δ +4.5) · Unstoppable (~32′, Δ +1.7) · Dispel Magic (~28′, Δ +1.9) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Thêm dame súng khi đứng gần. Lane hay đổi đòn sát thì có lời, còn lane đánh xa không dùng được thì bỏ qua.
- **Extra Spirit** (Đi đường (0–10′)): Dao Găm Vặn Xoắn và Nọc Độc Kết Liễu đau hơn, ở lane cấu độc rất khó chịu. Cần ô cho đồ súng thì bán.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ cho lane, mảnh đầu của lối xả đạn. Sau ghép lên Burst Fire hoặc Swift Striker.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị dồn ở lane. Sau nâng lên Spirit Shielding nếu đối thủ toàn phép.
- **Extra Health** (Đi đường (0–10′)): Thêm máu rẻ, đang thắng lane thì mua để đứng xả đạn lâu hơn.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là súng đau hơn, lại hồi máu ở lane. Lối xả đạn đứng an toàn giữ máu cao nên rất hợp.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn ổn định cho lối súng. Đối thủ đang cho mạng mà dư tiền thì lấy luôn.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Đạn có lúc giật điện lan sang người bên cạnh. Farm nhanh, đánh tổng bắn vào đám đông càng lời.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để trượt né chiêu rồi bắn tiếp. Sau ghép lên Stamina Mastery.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Bắn chùm nhiều viên, trúng nhiều tướng một lúc là cộng dồn dame. Ngắm chưa chắc tay thì càng nên có, farm quái chạy cũng dễ.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Bắn trúng tướng là tăng tốc bắn và tốc chạy, Vyper trơn hẳn. Thiên về đi map đánh nhau, không giúp farm.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt và thể lực để giữ khoảng cách an toàn mà bắn. Đi lane đơn gặp Shiv, Mirage, Infernus thì đổi sang Dispel Magic.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Đạn bay nhanh, đứng xa vẫn bắn trúng. Sau ghép lên Armor Piercer.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Bật lên là đốt máu đổi tốc bắn, kháng hiệu ứng và tốc chạy. Phải có đồ hồi máu đi kèm, để ý thanh máu. Thắng nhiều hơn món cùng giá 6,4%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Món riêng của lối súng. Đạn tích câm lặng, gặp Lady Geist, Pocket hay tướng phép thì họ không còn chiêu mà đánh. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,8%.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Món riêng của lối súng. Đạn có lúc xuyên người và bỏ qua kháng đạn, farm nhanh hơn. Đối thủ chất kháng đạn thì càng cần. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần dùng chiêu hay đồ là cộng tốc bắn và tốc nạp. Đủ cộng dồn thì xả đạn rát nhất trong các món súng. Thắng nhiều hơn món cùng giá 7,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì mạnh lên, có hút máu, tốc bắn và kháng hiệu ứng. Đã khá trâu rồi mới lấy. Thắng nhiều hơn món cùng giá 8,5%.
- **Hollow Point** (Món mạnh thay thế): Còn nhiều máu là súng đau hơn và giảm kháng đạn đối thủ. Hợp lối đứng an toàn giữ máu cao mà xả. Thắng nhiều hơn món cùng giá 4,0%.
- **Glass Cannon** (Món mạnh thay thế): Hạ tướng là cộng tốc bắn vĩnh viễn, chết thì mất bớt. Chỉ mua khi đang rất giàu và chắc mình ít chết. Thắng nhiều hơn món cùng giá 4,0%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có lúc nổ thêm dame. Đi cùng Glass Cannon thì bắn gần như chết ngay, nhưng đối thủ sẽ lên kháng. Thắng nhiều hơn món cùng giá 4,4%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng tướng là tích tốc bắn, AP và hút máu phép. Nọc Độc Kết Liễu cũng đau theo, có thể để sau. Thắng nhiều hơn món cùng giá 3,9%.
- **Inhibitor** (Chống hồi máu): Đạn làm đối thủ giảm dame và giảm hồi máu. Gặp Victor, Warden, Celeste, Wraith hay ai tự hồi thì lên. Thắng nhiều hơn món cùng giá 3,2%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là giảm kháng và hồi máu đối thủ. Chỉ mua khi đội chưa ai có, không cộng dồn. Thắng nhiều hơn món cùng giá 2,8%.
- **Toxic Bullets** (Chống hồi máu): Đạn gây chảy máu theo máu tối đa kèm giảm hồi máu. Gặp tank béo như Abrams thì mua. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Spirit Resilience** (Kháng phép): Đội kia thiên phép thì mua cho đỡ bị nổ lúc đứng bắn. Thường Spirit Shielding vẫn hợp hơn. Thắng nhiều hơn món cùng giá 2,2%.
- **Indomitable** (Kháng phép): Chặn hẳn một lần khống chế. Hợp khi chỉ có một tướng địch chuyên bắt bạn, đấu tay đôi tốt hơn Unstoppable.
- **Spirit Shielding** (Kháng phép): Gặp Mina, Viscous, Apollo hay đội phép cấu nhiều thì mua. Có khiên khi bị dồn phép, đứng bắn tiếp được.
- **Debuff Reducer** (Giải khống chế): Bỏ qua mấy hiệu ứng lặt vặt của đối thủ. Có thể để sau, mua trước khi lên Unstoppable. Thắng nhiều hơn món cùng giá 4,5%.
- **Unstoppable** (Giải khống chế): Bị hất tung là Vyper không trượt được, mất chỗ đứng bắn. Đối thủ càng nhiều khống chế càng cần, ít thì không phải vội. Thắng nhiều hơn món cùng giá 1,7%.
- **Dispel Magic** (Giải khống chế): Gặp Shiv, Mirage, Infernus, Celeste hay đội ném hiệu ứng xấu thì mua. Hay bị gank sớm thì lên trước. Thắng nhiều hơn món cùng giá 1,9%.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **14.8%** số trận dùng build · thắng **46.7%** (+0.5 so với trung bình các lối) · 12 build, 68,019 trận

Món đặc trưng: **Bullet Lifesteal**, **Dispel Magic**

Kỹ năng: `1 1 2 3 3 1 4 3 3 4 4 4 2 2 1` · nâng tối đa 3. Trườn Bò Cơ Động → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn → 2. Nọc Độc Kết Liễu

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −4.2), Mercurial Magnum (Δ −3.4), Plated Armor (Δ −4.4), Juggernaut (Δ −2.7), Metal Skin (Δ −9.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~2′) · Extra Regen (~6′, bán sau) · Grit (~6′) · Battle Vest (~8′) · Rapid Rounds (~10′) | Mua lần lượt từ trái sang phải. Extra Regen, Grit, Battle Vest để trụ lane. Close Quarters, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~13′) · Split Shot (~13′) · Spirit Shielding (~13′) · Sprint Boots (~16′, Δ +1.5) · Bullet Lifesteal (~17′) · Reactive Barrier (~19′) · Stamina Mastery (~20′) · Enduring Speed (~21′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Stamina (~13′) → Stamina Mastery (~20′), Grit (~6′) → Spirit Shielding (~13′), Grit (~6′) → Reactive Barrier (~19′), Sprint Boots (~16′) → Enduring Speed (~21′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′, Δ +2.2) · Dispel Magic (~27′, Δ +1.9) · Blood Tribute (~28′, Δ +6.4) · Frenzy (~38′, Δ +8.5) · Inhibitor (~38′, Δ +3.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Extra Regen, Monster Rounds. |
| Món mạnh thay thế | Spiritual Overflow (~31′, Δ +3.9) · Lucky Shot (~34′, Δ +4.4) · Silencer (~36′, Δ +4.8) · Cheat Death (~36′, Δ +3.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.8) · Toxic Bullets (~28′, ⚠ Δ −1.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~35′) · Spellbreaker (~37′) · Counterspell (~27′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Giải khống chế | Debuff Reducer (~29′, Δ +4.5) · Unstoppable (~32′, Δ +1.7) · Divine Barrier (~37′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đồ lane rẻ, đổi đòn gần thì có thêm dame. Lối Tank hay đứng gần nên dùng được, đủ đồ trâu rồi có thể bán.
- **Extra Regen** (Đi đường (0–10′)): Hồi máu cho lane khó, bị ép mới mua. Lane êm thì bỏ, hết ô thì bán đầu tiên. Thường bán quanh phút 27.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị dồn. Nền cho lối Tank, sau ghép lên Spirit Shielding hoặc Reactive Barrier.
- **Battle Vest** (Đi đường (0–10′)): Hồi máu ở lane và kháng đạn khi còn nhiều máu. Món trụ lane chính của lối Tank.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ để dọn lính ở lane. Giữ chút sát thương cho súng vẫn có người phải né.
- **Monster Rounds** (Đi rừng & lên tiền): Lane thụ động ít đánh nhau thì mua thay Close Quarters để dọn lính. Đồ tạm, hết ô thì bán. Thường bán quanh phút 28.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Thêm thể lực để lướt vào giữa giao tranh và lướt ra. Sau ghép lên Stamina Mastery.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Giữ chút dame khi đứng giữa đám đông, bắn chùm trúng nhiều tướng một lúc. Cũng giúp farm nhanh.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Đứng trước hứng chiêu thì cần. Gặp Mina, Viscous, Apollo hay đội phép cấu nhiều là có khiên khi bị dồn.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Giày rẻ cho chạy map và chen vào giao tranh. Sau ghép lên Enduring Speed. Thắng nhiều hơn món cùng giá 1,5%.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Món riêng của lối Tank. Bắn là hút máu, đứng trước đổi đòn lâu mà không tụt. Thua lane thì càng nên lấy sớm. Món riêng của lối Tank, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Đội kia nhiều choáng như Abrams, Rem, Haze thì mua. Bị khóa là có khiên, sau ghép lên Indomitable.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Thêm lướt và thể lực, trượt vào giữa rồi trượt ra liên tục. Lane đơn gặp Shiv, Mirage thì đổi sang Dispel Magic.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm để giữ vị trí, chạy map nhanh. Có thể thay bằng Battle Vest.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Đội kia thiên phép thì thêm. Càng tụt máu càng có kháng phép, trụ được lâu ở tuyến đầu. Thắng nhiều hơn món cùng giá 2,2%.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Gặp Shiv, Mirage, Infernus, Celeste ném hiệu ứng xấu thì bấm gỡ rồi giữ trận tiếp. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 1,9%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Đốt máu đổi kháng hiệu ứng và tốc chạy. Lối Tank có máu dày và hút máu nên chịu được, nhớ để ý thanh máu. Thắng nhiều hơn món cùng giá 6,4%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu là mạnh lên, có hút máu và kháng hiệu ứng. Tank hay đánh tới cuối với máu thấp nên rất hợp. Thắng nhiều hơn món cùng giá 8,5%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Đạn làm đối thủ giảm dame và giảm hồi máu, đứng trước chịu đòn nhẹ hơn. Gặp Victor, Warden, Wraith thì lên. Thắng nhiều hơn món cùng giá 3,2%.
- **Spiritual Overflow** (Món mạnh thay thế): Bắn trúng là tích hút máu phép và tốc bắn. Đổi vào khi đã đủ trâu, tự hồi thêm giữa giao tranh. Thắng nhiều hơn món cùng giá 3,9%.
- **Lucky Shot** (Món mạnh thay thế): Giữ chút sát thương để lao vào vẫn đáng sợ. Đạn có lúc nổ thêm dame. Thắng nhiều hơn món cùng giá 4,4%.
- **Silencer** (Món mạnh thay thế): Đạn tích câm lặng, đứng giữa trận bắn vào tướng phép là họ hết chiêu. Hợp tank muốn khóa đối thủ. Thắng nhiều hơn món cùng giá 4,8%.
- **Cheat Death** (Món mạnh thay thế): Lao vào sâu hay bị tập trung hạ thì mua. Sống thêm chút là đồng đội kịp vào đánh. Thắng nhiều hơn món cùng giá 3,1%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là giảm kháng và hồi máu đối thủ. Chỉ mua khi đội chưa ai có. Thắng nhiều hơn món cùng giá 2,8%.
- **Toxic Bullets** (Chống hồi máu): Gặp tank béo như Abrams thì mua. Đạn gây chảy máu theo máu tối đa, kèm giảm hồi máu. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Indomitable** (Kháng phép): Tank bị nhắm khống chế trước. Món này chặn hẳn một lần, hợp khi chỉ một tướng địch chuyên bắt bạn.
- **Spellbreaker** (Kháng phép): Chặn bớt cú nổ phép lớn khi lao vào. Gặp Paradox, Grey Talon, Mina, Mirage thì mua.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn chiêu của Lash, Paige, Infernus, Yamato. Mua rồi thì nhớ mà dùng.
- **Debuff Reducer** (Giải khống chế): Bỏ qua mấy hiệu ứng lặt vặt để đứng giữ trận. Sau ghép lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 4,5%.
- **Unstoppable** (Giải khống chế): Bị hất tung là Vyper không trượt được nữa. Đối thủ nhiều khống chế thì bật trước khi lao vào. Thắng nhiều hơn món cùng giá 1,7%.
- **Divine Barrier** (Giải khống chế): Gỡ chiêu cuối của Pocket hay Wraith khỏi mình hoặc đồng đội, kèm khiên và tốc chạy.

</details>

## Warden

Thắng chung **51.9%** (hạng 11/44) · 2 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **49.2%** số trận dùng build · thắng **52.8%** (+0.7 so với trung bình các lối) · 20 build, 312,468 trận

Món đặc trưng: **Armor Piercer**, **Frenzy**, **Silencer**, **Blood Tribute**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Spirit Shielding (Δ −4.0), Counterspell (Δ −2.5), Metal Skin (Δ −11.1), Vampiric Burst (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extra Health (~5′) · Extended Magazine (~7′) · Rapid Rounds (~8′) · Sprint Boots (~13′, Δ +1.6) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots để trụ lane. High-Velocity Rounds, Opening Rounds, Extended Magazine, Rapid Rounds để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Swift Striker (~10′) · Fortitude (~14′) · Enduring Speed (~15′) · Fleetfoot (~17′) · Slowing Bullets (~20′, Δ +1.5) · Weighted Shots (~21′, Δ +1.7) · Weakening Headshot (~30′, Δ +4.0) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Extended Magazine (~7′) → Titanic Magazine (~9′), Rapid Rounds (~8′) → Swift Striker (~10′), Slowing Bullets (~20′) → Weighted Shots (~21′), Sprint Boots (~13′) → Enduring Speed (~15′), Extra Health (~5′) → Fortitude (~14′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~32′, Δ +6.9) · Crippling Headshot (~36′, Δ +4.7) · Silencer (~37′, Δ +5.2) · Armor Piercer (~38′, Δ +3.5) · Frenzy (~39′, Δ +6.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: High-Velocity Rounds (~2′) → Armor Piercer (~38′), Weakening Headshot (~30′) → Crippling Headshot (~36′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Toxic Bullets (~27′, Δ +4.5) · Diviner's Kevlar (~34′, Δ +5.4) · Escalating Exposure (~35′, Δ +6.4) · Lucky Shot (~38′, Δ +4.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Healbane (~16′) · Inhibitor (~37′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Witchmail (~35′, Δ +4.2) · Spirit Resilience (~24′, Δ +2.0) · Spellbreaker (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Battle Vest (~9′) · Juggernaut (~33′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′) · Dispel Magic (~26′) · Unstoppable (~39′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Mua đầu tiên. Đạn Warden bay chậm, món này cho bắn trúng từ xa hơn. Sau ghép lên Opening Rounds. Sau này lên Armor Piercer.
- **Opening Rounds** (Đi đường (0–10′)): Thêm dame súng lên ai còn trên nửa máu, đúng lúc cấu lane và mở giao tranh. Cuối trận bán đổi Armor Piercer.
- **Extra Health** (Đi đường (0–10′)): Thêm máu cho lane bị cấu. Trận kéo dài thì ghép lên Fortitude.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn để xả lâu hơn ở lane. Sau ghép lên Titanic Magazine.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ cho lane. Mảnh để lên Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Xoay lane nhanh khi hết giai đoạn lane. Sau ghép lên Enduring Speed. Thắng nhiều hơn món cùng giá 1,6%.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, farm rừng và đẩy trụ nhanh hơn. Đồ tạm, hết ô thì bán. Thường bán quanh phút 27.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Gấp đôi băng đạn, mốc mạnh đầu tiên của lối súng. Ném Bình Thuốc Giả Kim xong là xả nguyên băng.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Tốc bắn rất quan trọng với Warden. Giữ tới cuối trận rồi đổi lấy đồ bậc IV.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Đứng ngoài giao tranh một lúc là hồi máu, xả đạn xong lùi lại rồi vào tiếp. Có thể thay Battle Vest.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Ý Chí Sắt Đá là cách áp sát duy nhất. Món này giúp bám người mà bắn, không sợ làm chậm. Sau lên Juggernaut.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bật cùng Ý Chí Sắt Đá là đuổi tới hàng sau. Mua rồi giữ luôn, đừng bán.
- **Slowing Bullets** (Cốt lõi giữa trận (10–22′)): Đạn tích làm chậm, giữ mục tiêu trong tầm bắn. Sau ghép lên Weighted Shots. Thắng nhiều hơn món cùng giá 1,5%.
- **Weighted Shots** (Cốt lõi giữa trận (10–22′)): Đạn làm chậm mạnh. Đi cùng Lời Thề Ràng Buộc thì đối thủ gần như không thoát nổi vùng trói, cứ thế mà xả. Thắng nhiều hơn món cùng giá 1,7%.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu. Sau ghép lên Crippling Headshot. Thắng nhiều hơn món cùng giá 4,0%.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Món riêng của lối súng. Bật lên đốt máu đổi kháng hiệu ứng, tốc bắn và tốc chạy. Nhớ có đồ hồi máu đi kèm. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,9%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Trúng đầu là giảm kháng và hồi máu. Lời Thề Ràng Buộc giữ mục tiêu đứng yên nên ngắm đầu rất dễ. Thắng nhiều hơn món cùng giá 4,7%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Lời Thề Ràng Buộc cộng câm lặng từ đạn thì Seven hay Bebop không dùng chiêu thoát được. Gặp Lady Geist, Pocket thì lên. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,2%.
- **Armor Piercer** (Sức mạnh cuối trận (20′+)): Đạn có lúc bỏ qua kháng đạn. Đối thủ chất nhiều kháng đạn thì bán Opening Rounds lấy món này. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,5%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Warden hay kết thúc giao tranh dưới nửa máu. Món này cho thêm sức bắn đúng lúc đó, gặp nhiều hiệu ứng xấu dài thì càng hợp. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 6,8%.
- **Toxic Bullets** (Món mạnh thay thế): Đạn chảy máu theo máu tối đa và giảm hồi máu. Gặp đội nhiều tướng béo có hồi máu thì đổi vào. Thắng nhiều hơn món cùng giá 4,5%.
- **Diviner's Kevlar** (Món mạnh thay thế): Tung Trận Chiến Cuối Cùng là có khiên và AP, chiêu cuối mạnh hơn. Đổi vào khi hay dùng chiêu cuối giữa trận. Thắng nhiều hơn món cùng giá 5,4%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ mua khi đã có Toxic Bullets hay nguồn dame phép liên tục, không thì gần như vô dụng. Bán Swift Striker để lấy. Thắng nhiều hơn món cùng giá 6,4%.
- **Lucky Shot** (Món mạnh thay thế): Đạn có lúc được cường hóa, nổ thêm dame. Thêm một món súng thuần khi đã đủ đồ chính. Thắng nhiều hơn món cùng giá 4,2%.
- **Healbane** (Chống hồi máu): Đội kia hồi máu nhiều thì mua giữa trận. Có Toxic Bullets rồi thì bán, đồng đội có rồi thì bỏ.
- **Inhibitor** (Chống hồi máu): Giảm dame và hồi máu đối thủ qua đạn. Cộng với Bình Thuốc Giả Kim giảm dame súng nữa là đấu tay đôi rất khó thua.
- **Witchmail** (Kháng phép): Gặp McGinnis, Victor hay đội nhiều phép thì đổi vào. Ăn đòn phép là chiêu hồi nhanh hơn. Thắng nhiều hơn món cùng giá 4,2%.
- **Spirit Resilience** (Kháng phép): Trận Chiến Cuối Cùng chỉ cho kháng mấy giây. Đội kia có hai tướng phép thì cần thêm, sau bán đổi Witchmail hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,0%.
- **Spellbreaker** (Kháng phép): Chặn một cú phép lớn như súng của Paradox hay bom Lady Geist. Thay Spirit Resilience cuối trận.
- **Battle Vest** (Kháng đạn): Lane gặp Haze, Wraith thì mua. Có kháng đạn, còn nhiều máu là xả băng đạn nhanh hơn.
- **Juggernaut** (Kháng đạn): Lên từ Enduring Speed, chống làm chậm và đạn. Gặp Vyper hay đội nhiều súng thì nâng sớm.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hoặc dame theo thời gian như Shiv thì mua. Sau lên Unstoppable.
- **Dispel Magic** (Giải khống chế): Gỡ đốt, chảy máu, làm chậm, tước súng để đuổi bắn tiếp. Bị choáng thì không bấm được nên bấm sớm.
- **Unstoppable** (Giải khống chế): Gặp Infernus gần như bắt buộc, gặp Dynamo, Mo & Krill cũng tốt. Bật trước khi niệm Trận Chiến Cuối Cùng.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **43.8%** số trận dùng build · thắng **52.0%** (−0.1 so với trung bình các lối) · 12 build, 278,030 trận

Món đặc trưng: **Witchmail**, **Diviner's Kevlar**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Metal Skin (Δ −11.1), Return Fire (Δ −7.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extended Magazine (~7′) · Sprint Boots (~12′, Δ +1.6) · Extra Health (~14′) | Mua lần lượt từ trái sang phải. Sprint Boots, Extra Health để trụ lane. High-Velocity Rounds, Opening Rounds, Extended Magazine để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′) · Quicksilver Reload (~12′, phù phép 1) · Enduring Speed (~14′) · Fleetfoot (~16′) · Fortitude (~18′) · Spirit Lifesteal (~22′, Δ +3.6) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Extra Health (~14′) → Fortitude (~18′), Sprint Boots (~12′) → Enduring Speed (~14′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~27′, Δ +2.0) · Siphon Bullets (~34′, Δ +3.5) · Diviner's Kevlar (~34′, Δ +5.4) · Witchmail (~37′, Δ +4.2) · Frenzy (~38′, Δ +6.8) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Escalating Exposure (~35′, Δ +6.4) · Silencer (~36′, Δ +5.2) · Crippling Headshot (~37′, Δ +4.7) · Colossus (~39′, Δ +2.7) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~26′, Δ +4.5) · Healbane (~17′) · Inhibitor (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~36′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~34′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~30′) · Dispel Magic (~28′) · Unstoppable (~39′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đạn Warden bay chậm, món rẻ này cho cấu trúng ở lane. Sau ghép lên Opening Rounds.
- **Opening Rounds** (Đi đường (0–10′)): Giữ chút sát thương lúc mở giao tranh, ai còn trên nửa máu là ăn thêm dame súng. Đủ đồ trâu thì bán.
- **Extended Magazine** (Đi đường (0–10′)): Thêm đạn cho lane đẩy lính. Lối Tank không cần đi xa với món này.
- **Sprint Boots** (Đi đường (0–10′)): Giày rẻ cho lane và xoay sang giao tranh nhanh. Sau ghép lên Enduring Speed. Thắng nhiều hơn món cùng giá 1,6%.
- **Extra Health** (Đi đường (0–10′)): Thêm máu cho lane bị cấu. Giữ lại để ghép lên Fortitude hoặc Colossus.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, farm rừng và đẩy trụ nhanh hơn. Đồ tạm, hết ô thì bán đầu tiên. Thường bán quanh phút 28.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Kháng đạn khi còn nhiều máu, gặp Haze, Wraith ở lane thì mua. Bước đệm cho tank đứng trước hứng đạn.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Phù phép vào Bình Thuốc Giả Kim: ném bình là nạp đầy đạn, kèm dame phép. Giữ chút sức đánh để lao vào vẫn có người sợ.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Ý Chí Sắt Đá là cách áp sát duy nhất. Món này cho tank bám người không sợ làm chậm, sau lên Juggernaut.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Bắn không bị chậm, bật cùng Ý Chí Sắt Đá để lao vào hàng sau. Mua rồi giữ luôn.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Hồi máu khi ra khỏi giao tranh một lúc. Tank lùi ra hồi rồi quay lại giữ trận, đồ trâu chính giữa trận.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dame phép của bình và đạn. Đứng giữa trận ném bình là tự gỡ máu. Thắng nhiều hơn món cùng giá 3,6%.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Trận Chiến Cuối Cùng chỉ cho kháng mấy giây. Đội kia có hai tướng phép thì tank cần thêm kháng phép. Thắng nhiều hơn món cùng giá 2,0%.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Bị tướng cận chiến đổi máu thì mua. Đạn cướp máu tối đa của họ, đứng giữa càng đánh càng trâu. Thắng nhiều hơn món cùng giá 3,5%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Tung Trận Chiến Cuối Cùng giữa đội địch là có khiên to, đứng được hết chiêu cuối. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 5,4%.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Lao vào đội phép bằng Trận Chiến Cuối Cùng, ăn đòn phép là chiêu hồi nhanh. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 4,2%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Tank hay đánh tới cuối với máu dưới nửa. Món này cho thêm sức và rút ngắn hiệu ứng xấu đúng lúc đó. Thắng nhiều hơn món cùng giá 6,8%.
- **Escalating Exposure** (Món mạnh thay thế): Đổi vào khi đã có nguồn dame phép liên tục như Toxic Bullets. Không có thì bỏ. Thắng nhiều hơn món cùng giá 6,4%.
- **Silencer** (Món mạnh thay thế): Lời Thề Ràng Buộc cộng câm lặng từ đạn là Seven hay Bebop hết đường dùng chiêu thoát. Tank khóa người rất khó chịu. Thắng nhiều hơn món cùng giá 5,2%.
- **Crippling Headshot** (Món mạnh thay thế): Lời Thề Ràng Buộc giữ mục tiêu đứng yên, bắn đầu dễ trúng để giảm kháng và hồi máu của nó. Thắng nhiều hơn món cùng giá 4,7%.
- **Colossus** (Món mạnh thay thế): Hóa khổng lồ, trâu hẳn lên và làm chậm kẻ địch quanh mình. Bật khi lao vào giữ giao tranh. Thắng nhiều hơn món cùng giá 2,7%.
- **Toxic Bullets** (Chống hồi máu): Gặp đội nhiều tướng béo có hồi máu thì lên. Đạn chảy máu theo máu tối đa và giảm hồi máu. Thắng nhiều hơn món cùng giá 4,5%.
- **Healbane** (Chống hồi máu): Đội kia hồi máu nhiều thì mua. Có Toxic Bullets rồi thì bán, đồng đội có rồi thì bỏ.
- **Inhibitor** (Chống hồi máu): Đạn làm đối thủ đánh yếu đi và giảm hồi máu. Cộng với Bình Thuốc Giả Kim thì tank đứng trước chịu đòn nhẹ hẳn.
- **Spellbreaker** (Kháng phép): Chặn một cú phép lớn như súng Paradox hay bom Lady Geist khi đang lao vào.
- **Indomitable** (Kháng phép): Bị choáng, câm, ru ngủ liên tục lúc giữ trận thì mua. Chặn hẳn một lần khống chế.
- **Juggernaut** (Kháng đạn): Lên từ Enduring Speed, chống làm chậm và đạn. Gặp Vyper hay đội nhiều súng thì nâng sớm.
- **Debuff Reducer** (Giải khống chế): Gặp đội nhiều khống chế hay dame theo thời gian như Shiv thì mua. Sau lên Unstoppable.
- **Dispel Magic** (Giải khống chế): Gỡ đốt, chảy máu, làm chậm, tước súng để đứng giữ trận tiếp. Bị choáng là không bấm được, nên bấm sớm.
- **Unstoppable** (Giải khống chế): Gặp Infernus gần như phải có. Bật trước khi niệm Trận Chiến Cuối Cùng để không bị ngắt giữa chừng.

</details>

## Wraith

Thắng chung **48.7%** (hạng 23/44) · 3 lối build

### 1. Build Gun · Xả đạn

*Ý đồ: đứng chỗ an toàn xả đạn liên tục, đồ dồn vào tốc bắn, băng đạn và sát thương súng.*  
Chiếm **80.3%** số trận dùng build · thắng **50.1%** (−0.0 so với trung bình các lối) · 29 build, 977,453 trận

Món đặc trưng: **Spellslinger**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~4′, bán sau) · Rapid Rounds (~7′) · Quicksilver Reload (~7′, phù phép 1) · Extra Health (~8′) · Extra Spirit (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health để trụ lane. Rapid Rounds, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~12′, ⚠ Δ −1.7) · Swift Striker (~14′) · Recharging Rush (~15′) · Sprint Boots (~16′, Δ +1.7) · Surge of Power (~17′, phù phép 1) · Enduring Speed (~19′) · Dispel Magic (~19′) · Spirit Shredder (~25′, Δ +2.4) | Mấy món làm nên sức mạnh của lối Gun, cố có đủ trước phút 22. Lên đồ: Rapid Rounds (~7′) → Swift Striker (~14′), Extra Spirit (~9′) → Surge of Power (~17′), Sprint Boots (~16′) → Enduring Speed (~19′). |
| Sức mạnh cuối trận (20′+) | Spirit Rend (~31′, Δ +3.5) · Cheat Death (~35′, Δ +6.0) · Silencer (~38′, Δ +5.3) · Spellslinger (~40′, Δ +7.8) · Frenzy (~43′, Δ +6.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Spirit Shredder (~25′) → Spirit Rend (~31′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Toxic Bullets (~29′, Δ +2.5) · Blood Tribute (~32′, Δ +3.4) · Escalating Exposure (~37′, Δ +3.8) · Crippling Headshot (~39′, Δ +3.9) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Inhibitor (~39′, Δ +2.7) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~38′, Δ +1.6) · Spirit Shielding (~17′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Battle Vest (~17′) · Weapon Shielding (~22′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′, Δ +2.8) · Unstoppable (~39′, Δ +2.3) · Reactive Barrier (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Hồi máu chậm cho lane khó, hợp khi không bị dồn liên tục. Đồ tạm, hết ô thì bán. Thường bán quanh phút 31.
- **Rapid Rounds** (Đi đường (0–10′)): Wraith sống nhờ tốc bắn, bắn nhanh là ra bài nhanh. Món đầu của lối xả đạn, sau ghép lên Swift Striker.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật: ném bài là đầy băng đạn. Ở lane giữ bài lại, xả cả chồng rồi bắn tiếp không cần nạp.
- **Extra Health** (Đi đường (0–10′)): Wraith ít máu, thêm chút để đứng bắn ở lane. Giữ hoặc sau ghép lên Fortitude.
- **Extra Spirit** (Đi đường (0–10′)): Bài và Đụng Là Sấy đau hơn. Thắng lane thì ưu tiên Tesla Bullets trước, sau ghép lên Surge of Power.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, đánh quái nhanh, lên tiền sớm cho đồ súng. Cuối trận chật ô thì bán. Thường bán quanh phút 31.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Mốc súng lớn đầu tiên. Đạn có lúc giật điện lan sang người bên cạnh, vừa farm vừa đánh nhau đều tốt. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh hơn là ra bài nhiều hơn, Tesla Bullets cũng kích dày hơn.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ dame là hồi lượt cho chiêu nhiều lượt. Đứng xả đạn liên tục thì có bài ném mãi.
- **Sprint Boots** (Cốt lõi giữa trận (10–22′)): Chạy map và farm nhanh hơn. Đánh nhau nhiều rồi thì nâng lên Enduring Speed. Thắng nhiều hơn món cùng giá 1,7%.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Phù phép vào Phi Bài Ma Thuật: bài đau hơn, ném xong tăng tốc chạy. Bắn, ném bài, trượt ra rồi bắn tiếp.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Chống làm chậm để giữ khoảng cách mà bắn. Sau ghép lên Juggernaut nếu gặp nhiều súng.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Gỡ đốt của Shiv, Infernus, Mirage và các hiệu ứng khóa. Có nó là Tốc Biến Săn Mồi luôn dùng được để chạy.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn giảm kháng phép, bài ném sau đó đau hơn, cả đội hút máu phép lên mục tiêu. Sau ghép lên Spirit Rend. Thắng nhiều hơn món cùng giá 2,4%.
- **Spirit Rend** (Sức mạnh cuối trận (20′+)): Xóa mạnh kháng phép của mục tiêu cho cả đội. Mua khi dư tiền hoặc đối thủ chất Spirit Resilience. Thắng nhiều hơn món cùng giá 3,5%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đang thắng thì đây là đồ trâu đáng nhất. Đợi nó kích xong rồi mới Tốc Biến Săn Mồi chạy. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Tốc bắn Wraith cao nên câm lặng rất nhanh, đối thủ không dùng chiêu chạy được. Gặp Lady Geist hay tướng phép thì lên. Thắng nhiều hơn món cùng giá 5,3%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Món riêng của lối súng. Bắt đầu bắn, ném bài, rồi bắn nhanh hơn. Đi cùng Ricochet là ném bài liên tục. Món riêng của lối Gun, lối khác ít mua. Thắng nhiều hơn món cùng giá 7,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu thì mạnh lên và rút ngắn hiệu ứng xấu. Có thể thay Surge of Power cuối trận. Thắng nhiều hơn món cùng giá 6,5%.
- **Toxic Bullets** (Món mạnh thay thế): Gặp đội hồi nhiều, nhất là Rat King, thì gần như luôn mua. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Blood Tribute** (Món mạnh thay thế): Bật lên là đốt máu đổi tốc bắn, kháng hiệu ứng và tốc chạy. Để ý thanh máu vì Wraith khá mỏng. Thắng nhiều hơn món cùng giá 3,4%.
- **Escalating Exposure** (Món mạnh thay thế): Đồ dame xa xỉ cuối trận, giao tranh càng dài càng cộng dồn khuếch đại phép cho bài. Thắng nhiều hơn món cùng giá 3,8%.
- **Crippling Headshot** (Món mạnh thay thế): Một phát vào đầu là giảm kháng và hồi máu, không cần cộng dồn. Gặp Abrams, Billy, Mo & Krill máu dày thì lên. Thắng nhiều hơn món cùng giá 3,9%.
- **Inhibitor** (Chống hồi máu): Đạn làm đối thủ giảm dame và giảm hồi máu. Gặp Lady Geist, Shiv, Victor, Abrams thì có thể mua sớm. Thắng nhiều hơn món cùng giá 2,7%.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế. Gặp Holliday, Bebop, Doorman, Mo & Krill hay bắt bạn thì mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Spirit Shielding** (Kháng phép): Đồ xanh hàng đầu khi gặp đội phép. Lane gặp tướng nổ phép mạnh như Mina thì lên sớm.
- **Spellbreaker** (Kháng phép): Chặn bớt một cú nổ phép lớn. Gặp Grey Talon, Sinclair, Yamato dame phép nhiều thì mua.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì có thể nâng từ Enduring Speed. Tốn một ô quý nên ít khi cần. Thắng nhiều hơn món cùng giá 1,5%.
- **Battle Vest** (Kháng đạn): Còn nhiều máu là thêm tốc bắn và dame, kèm kháng đạn. Lane gặp tướng súng thì rất mạnh.
- **Weapon Shielding** (Kháng đạn): Có khiên khi bị bắn dồn. Đội kia nhiều súng nhắm bạn thì mua.
- **Debuff Reducer** (Giải khống chế): Choáng và làm chậm cắt nhịp ra bài. Món này rút ngắn chúng, sau lên Unstoppable. Thắng nhiều hơn món cùng giá 2,8%.
- **Unstoppable** (Giải khống chế): Đội kia nhiều khống chế, nhất là Dynamo, thì mua để đứng xả đạn không bị khóa. Thắng nhiều hơn món cùng giá 2,3%.
- **Reactive Barrier** (Giải khống chế): Wraith chủ yếu chết vì bị khóa. Bị choáng là có khiên, như thêm cả đống máu lúc đó. Sau lên Indomitable.

</details>

### 2. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu, đồ tăng cả súng lẫn phép, đổi cách chơi theo trận.*  
Chiếm **11.1%** số trận dùng build · thắng **50.2%** (+0.1 so với trung bình các lối) · 5 build, 135,044 trận

Kỹ năng: `1 1 3 2 1 4 1 3 3 4 2 3 2 2 4` · nâng tối đa 1. Phi Bài Ma Thuật → 3. Đụng Là Sấy → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~6′, bán sau) · Quicksilver Reload (~6′, phù phép 1) · Extra Health (~7′) · Rapid Rounds (~8′) · Extra Spirit (~9′) | Mua lần lượt từ trái sang phải. Extra Regen, Extra Health để trụ lane. Rapid Rounds, Quicksilver Reload, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~14′) · Surge of Power (~15′, phù phép 1) · Tesla Bullets (~15′, ⚠ Δ −1.7) · Recharging Rush (~17′) · Battle Vest (~18′) · Enchanter's Emblem (~19′) · Weakening Headshot (~31′, Δ +2.3) | Mấy món làm nên sức mạnh của lối Gun-AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~9′) → Surge of Power (~15′), Rapid Rounds (~8′) → Swift Striker (~14′). |
| Sức mạnh cuối trận (20′+) | Cheat Death (~33′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Crippling Headshot (~38′, Δ +3.9) · Spellslinger (~38′, Δ +7.8) · Frenzy (~41′, Δ +6.5) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Weakening Headshot (~31′) → Crippling Headshot (~38′). Hết ô thì bán theo thứ tự: Monster Rounds, Extra Regen. |
| Món mạnh thay thế | Toxic Bullets (~27′, Δ +2.5) · Spirit Rend (~29′, Δ +3.5) · Inhibitor (~38′, Δ +2.7) · Escalating Exposure (~39′, Δ +3.8) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Indomitable (~36′, Δ +1.6) · Spirit Shielding (~16′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Weapon Shielding (~20′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Divine Barrier (~41′, Δ +2.6) · Dispel Magic (~24′) · Debuff Reducer (~34′, Δ +2.8) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Lane khó thì mua để hồi dần. Không bị dồn liên tục thì đủ dùng, sau hết ô thì bán. Thường bán quanh phút 29.
- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật: ném bài là nạp đầy đạn, bài phép với súng nối nhau không nghỉ. Ở lane giữ bài để xả một lần.
- **Extra Health** (Đi đường (0–10′)): Wraith mỏng, thêm máu để trụ lane. Giữ hoặc ghép lên Fortitude sau.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ, bắn nhanh là ra bài nhanh. Lối lai cần cả hai nên vẫn mua sớm, sau lên Swift Striker.
- **Extra Spirit** (Đi đường (0–10′)): Mảnh quan trọng của lối lai. Bài và Đụng Là Sấy đau hơn, sau ghép lên Surge of Power.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính và farm rừng nhanh. Đồ tạm, cuối trận chật ô thì bán. Thường bán quanh phút 24.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Bắn nhanh là ra bài nhiều, nửa súng nửa phép đều được lợi.
- **Surge of Power** (Cốt lõi giữa trận (10–22′)): Món chính của lối lai. Phù phép vào Phi Bài Ma Thuật cho bài đau hẳn, ném xong là tăng tốc chạy để bắn tiếp.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Đạn có lúc giật điện lan sang người bên cạnh. Phần súng của lối lai, farm và giao tranh đều ăn. Thắng ít hơn món cùng giá 1,7% nhưng lối này gần như phải có.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Bắn đủ dame là hồi lượt cho chiêu nhiều lượt. Súng nuôi phép, có bài ném liên tục.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Còn nhiều máu là thêm tốc bắn và dame, kèm kháng đạn. Gặp lane súng thì rất ngon.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp lane phép thì có thể mua cho kháng phép và thêm AP cho bài. Ít khi nằm trong build chính.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Bắn trúng đầu là giảm kháng đạn mục tiêu. Mảnh để sau lên Crippling Headshot. Thắng nhiều hơn món cùng giá 2,3%.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đồ trâu đáng nhất khi đang thắng. Đợi nó kích rồi mới Tốc Biến Săn Mồi thoát. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Bắn nhanh nên câm lặng tích rất nhanh. Đối thủ mất chiêu chạy, bài của bạn trúng trọn. Thắng nhiều hơn món cùng giá 5,3%.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Một phát vào đầu là giảm cả kháng đạn lẫn kháng phép, súng với bài cùng đau hơn. Gặp tướng máu dày thì lên. Thắng nhiều hơn món cùng giá 3,9%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Mỗi lần ném bài là cộng tốc bắn. Lối lai dùng chiêu và đồ liên tục nên đầy cộng dồn nhanh. Thắng nhiều hơn món cùng giá 7,8%.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Dưới nửa máu là mạnh lên, rút ngắn hiệu ứng xấu. Có thể thay Surge of Power khi muốn thiên về súng. Thắng nhiều hơn món cùng giá 6,5%.
- **Toxic Bullets** (Món mạnh thay thế): Gặp đội hồi nhiều như Rat King thì đổi vào. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Rend** (Món mạnh thay thế): Đạn xóa mạnh kháng phép mục tiêu, bài của bạn và phép của cả đội đều đau hơn. Hợp lối lai. Thắng nhiều hơn món cùng giá 3,5%.
- **Inhibitor** (Món mạnh thay thế): Đạn làm đối thủ yếu dame và giảm hồi máu. Gặp Lady Geist, Shiv, Victor thì có thể lấy sớm. Thắng nhiều hơn món cùng giá 2,7%.
- **Escalating Exposure** (Món mạnh thay thế): Giao tranh dài là cộng dồn khuếch đại phép, bài ném càng về sau càng đau. Đồ xa xỉ khi đã đủ. Thắng nhiều hơn món cùng giá 3,8%.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế. Gặp Holliday, Bebop, Doorman hay bắt bạn thì mua. Thắng nhiều hơn món cùng giá 1,6%.
- **Spirit Shielding** (Kháng phép): Gặp đội phép thì đây là đồ xanh đầu tiên. Lane có Mina hay tướng nổ phép thì lên sớm.
- **Spellbreaker** (Kháng phép): Chặn bớt cú nổ phép lớn từ Grey Talon, Sinclair, Yamato.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì có thể lên. Tốn một ô quý, ít khi cần. Thắng nhiều hơn món cùng giá 1,5%.
- **Weapon Shielding** (Kháng đạn): Bị bắn dồn là có khiên. Đội kia nhiều súng thì mua.
- **Divine Barrier** (Giải khống chế): Đồ rất xa xỉ. Chỉ mua khi gặp Pocket, Drifter mà đội không ai giải được. Thắng nhiều hơn món cùng giá 2,6%.
- **Dispel Magic** (Giải khống chế): Gỡ đốt và hiệu ứng khóa từ Shiv, Infernus, Mirage. Giữ Tốc Biến Săn Mồi luôn sẵn để thoát.
- **Debuff Reducer** (Giải khống chế): Choáng và làm chậm làm đứt nhịp bắn rồi ném bài. Món này rút ngắn chúng, sau lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,8%.

</details>

### 3. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **8.6%** số trận dùng build · thắng **50.0%** (−0.1 so với trung bình các lối) · 6 build, 105,231 trận

Món đặc trưng: **Divine Barrier**, **Spirit Shielding**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.6), Metal Skin (Δ −10.2), Capacitor (Δ −3.6), Healbane (Δ −4.2), Infuser (Δ −2.4), Opening Rounds (Δ −3.9), Plated Armor (Δ −5.4), Cultist Sacrifice (Δ −5.4), Headhunter (Δ −3.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Quicksilver Reload (~6′, phù phép 1) · Extra Health (~7′) · Rapid Rounds (~8′) · Sprint Boots (~15′, Δ +1.7) · Grit (~19′, Δ +2.2) | Mua lần lượt từ trái sang phải. Extra Health, Sprint Boots, Grit để trụ lane. Rapid Rounds, Quicksilver Reload để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Đẩy lane xong hoặc lúc đổi lane thì vào rừng farm. Món này đánh quái rừng và lính nhanh hơn, lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~13′) · Swift Striker (~16′) · Enchanter's Emblem (~18′) · Fortitude (~19′) · Spirit Shielding (~19′) · Dispel Magic (~20′) · Guardian Ward (~29′) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~19′) → Spirit Shielding (~19′), Extra Health (~7′) → Fortitude (~19′), Rapid Rounds (~8′) → Swift Striker (~16′). |
| Sức mạnh cuối trận (20′+) | Cheat Death (~36′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Inhibitor (~38′, Δ +2.7) · Spellslinger (~40′, Δ +7.8) · Divine Barrier (~41′, Δ +2.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Guardian Ward (~29′) → Divine Barrier (~41′). Hết ô thì bán theo thứ tự: Monster Rounds. |
| Món mạnh thay thế | Spirit Rend (~32′, Δ +3.5) · Unstoppable (~39′, Δ +2.3) · Crippling Headshot (~39′, Δ +3.9) · Siphon Bullets (~39′, Δ +3.1) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Toxic Bullets (~30′, Δ +2.5) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Indomitable (~37′, Δ +1.6) · Spellbreaker (~37′) · Spirit Resilience (~30′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~39′, Δ +1.5) · Weapon Shielding (~23′) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~32′, Δ +2.8) · Reactive Barrier (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Quicksilver Reload** (Đi đường (0–10′)): Phù phép vào Phi Bài Ma Thuật cho ném bài là nạp đạn. Đồ lane để đẩy lính và cấu, lối Tank vẫn cần chút sát thương.
- **Extra Health** (Đi đường (0–10′)): Wraith gốc mỏng nên lối Tank bắt đầu từ đây. Giữ lại để ghép lên Fortitude.
- **Rapid Rounds** (Đi đường (0–10′)): Tốc bắn rẻ cho lane dọn lính. Giữ chút sức bắn để lao vào vẫn có người phải né. Sau này lên Swift Striker.
- **Sprint Boots** (Đi đường (0–10′)): Chạy map nhanh để kịp vào giao tranh. Giày rẻ cho lane. Thắng nhiều hơn món cùng giá 1,7%.
- **Grit** (Đi đường (0–10′)): Khiên bấm tay khi bị lao vào lúc Tốc Biến Săn Mồi đang hồi. Nền đồ khiên, sau lên Spirit Shielding hay Reactive Barrier. Thắng nhiều hơn món cùng giá 2,2%.
- **Monster Rounds** (Đi rừng & lên tiền): Dọn lính, farm rừng nhanh để đủ tiền lên đồ trâu. Hết ô thì bán. Thường bán quanh phút 29.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Kháng đạn khi còn nhiều máu, kèm chút tốc bắn. Đứng trước hứng đạn mà vẫn bắn trả được.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữ chút sát thương cho súng, bắn nhanh là ra bài để vẫn đáng sợ khi đứng giữa trận.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Gặp lane phép thì thêm kháng phép, còn nhiều máu là chiêu hồi nhanh. Đứng lâu ở tuyến đầu dễ hơn.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Đứng ngoài giao tranh một lúc là hồi máu. Lối Tank lùi ra rồi quay lại giữ trận, farm rừng cũng không lo máu.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Món riêng của lối Tank. Bị dồn phép là có khiên, đứng trước hứng chiêu thay đồng đội. Món riêng của lối Tank, lối khác ít mua.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Gỡ đốt của Shiv, Infernus, Mirage và hiệu ứng khóa. Giữ trận lâu mà không bị khóa chết một chỗ.
- **Guardian Ward** (Cốt lõi giữa trận (10–22′)): Che khiên và tăng tốc chạy cho đồng đội hoặc chính mình. Sau ghép lên Divine Barrier.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Đứng trước bị tập trung là hay chết, món này cho thêm thời gian. Đợi nó kích rồi Tốc Biến Săn Mồi thoát. Thắng nhiều hơn món cùng giá 6,0%.
- **Silencer** (Sức mạnh cuối trận (20′+)): Đạn tích câm lặng nhanh. Đứng giữa trận bắn vào tướng phép là họ không còn chiêu để đánh đồng đội. Thắng nhiều hơn món cùng giá 5,3%.
- **Inhibitor** (Sức mạnh cuối trận (20′+)): Đạn làm đối thủ đánh yếu đi và giảm hồi máu. Tank đứng trước chịu đòn nhẹ hơn hẳn. Thắng nhiều hơn món cùng giá 2,7%.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Giữ chút sức bắn cuối trận. Ném bài là cộng tốc bắn, đứng trước vẫn gây áp lực. Thắng nhiều hơn món cùng giá 7,8%.
- **Divine Barrier** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Xóa hiệu ứng xấu và che khiên cho đồng đội bị bắt, gặp Pocket hay Drifter thì càng cần. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,6%.
- **Spirit Rend** (Món mạnh thay thế): Đạn xóa kháng phép mục tiêu cho cả đội đánh. Đổi vào khi đồng đội nhiều phép. Thắng nhiều hơn món cùng giá 3,5%.
- **Unstoppable** (Món mạnh thay thế): Đội kia nhiều khống chế, nhất là Dynamo, thì đổi vào. Bật lên đứng giữ trận không bị khóa. Thắng nhiều hơn món cùng giá 2,3%.
- **Crippling Headshot** (Món mạnh thay thế): Bắn trúng đầu là giảm kháng và hồi máu, đồng đội phía sau dễ hạ mục tiêu hơn. Thắng nhiều hơn món cùng giá 3,9%.
- **Siphon Bullets** (Món mạnh thay thế): Đạn cướp máu tối đa của đối thủ. Đứng giữa trận càng đánh lâu càng trâu. Thắng nhiều hơn món cùng giá 3,1%.
- **Toxic Bullets** (Chống hồi máu): Gặp đội hồi nhiều như Rat King thì mua. Đạn chảy máu kèm giảm hồi máu. Thắng nhiều hơn món cùng giá 2,5%.
- **Indomitable** (Kháng phép): Tank bị bắt đầu tiên. Gặp Holliday, Bebop, Doorman, Mo & Krill thì mua để chặn một lần khống chế. Thắng nhiều hơn món cùng giá 1,6%.
- **Spellbreaker** (Kháng phép): Lao vào trước dễ ăn nguyên cú nổ phép. Gặp Grey Talon, Sinclair, Yamato thì mua.
- **Spirit Resilience** (Kháng phép): Bị phép đè quá thì mua. Máu càng thấp kháng phép càng cao, giữ trận thêm được một lúc.
- **Juggernaut** (Kháng đạn): Gặp Haze, Seven súng, Vindicta thì nâng từ Enduring Speed. Chống làm chậm và đạn khi đứng trước. Thắng nhiều hơn món cùng giá 1,5%.
- **Weapon Shielding** (Kháng đạn): Bị bắn dồn là có khiên. Đội kia nhiều súng thì tank cần món này.
- **Debuff Reducer** (Giải khống chế): Rút ngắn choáng và làm chậm để đứng giữ trận tiếp. Sau lên Unstoppable hoặc Spellbreaker. Thắng nhiều hơn món cùng giá 2,8%.
- **Reactive Barrier** (Giải khống chế): Wraith chết chủ yếu vì bị khóa. Bị choáng là có khiên, lao vào trước đỡ sụp hơn. Sau lên Indomitable.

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
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′) · Spirit Strike (~6′) · Stalker (~8′) · Rebuttal (~12′, bán sau) | Mua lần lượt từ trái sang phải. Melee Lifesteal, Rebuttal để trụ lane. Restorative Shot, Stalker, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Healbane (~13′) · Spirit Lifesteal (~13′) · Spirit Snatch (~14′) · Healing Booster (~16′) · Mystic Shot (~17′) · Melee Charge (~19′) · Lifestrike (~21′) | Mấy món làm nên sức mạnh của lối Melee, cố có đủ trước phút 22. Lên đồ: Spirit Strike (~6′) → Spirit Snatch (~14′), Melee Lifesteal (~4′) → Lifestrike (~21′). |
| Sức mạnh cuối trận (20′+) | Crushing Fists (~31′) · Phantom Strike (~36′) · Witchmail (~37′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Melee Charge (~19′) → Crushing Fists (~31′). Hết ô thì bán theo thứ tự: Restorative Shot, Rebuttal. |
| Món mạnh thay thế | Spirit Burn (~35′, Δ +3.5) · Frenzy (~37′, Δ +8.8) · Echo Shard (~37′, phù phép 1, Δ +4.5) · Scourge (~41′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Chống hồi máu | Crippling Headshot (~38′) | Đối thủ hồi máu nhiều (tướng tự hồi, đồ hút máu, có người hồi cho cả đội) thì mua. Trúng đòn là nó hồi ít hẳn, dễ hạ hơn. |
| Kháng phép | Spirit Resilience (~28′) · Indomitable (~39′) · Spellbreaker (~37′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~16′) · Bullet Resilience (~29′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.5) · Reactive Barrier (~25′) · Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Viên đạn kế tiếp hồi máu, bắn lính cũng hồi. Đu Dây Tiếp Cận tới nơi là bắn ngay một phát. Đồ tạm, hết ô thì bán. Thường bán quanh phút 30.
- **Melee Lifesteal** (Đi đường (0–10′)): Đu Dây Tiếp Cận gây dame cận chiến nên kích được món này. Kéo vào là hồi máu, đổi đòn ở lane có lời. Sau lên Lifestrike.
- **Spirit Strike** (Đi đường (0–10′)): Đu Dây Tiếp Cận tính là cận chiến, kéo tới là ăn thêm dame phép và giảm kháng phép. Sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là tạo vết thương, đối thủ lộ diện và chịu thêm dame, bạn chạy nhanh hơn để bám theo.
- **Rebuttal** (Đi đường (0–10′)): Gạt đòn trúng tướng là hồi máu và trả lại dame. Lối đấm hay đứng sát nên dễ có dịp gạt. Đồ tạm, hết ô thì bán. Thường bán quanh phút 31.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận kèm Spirit Strike là đối thủ dính giảm hồi máu ngay. Áp sát đánh tới chết, không cho họ gượng lại.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dame chiêu. Lao vào chém đấm liên tục là gỡ máu đều, đủ hồi rồi thì bỏ.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đồ chủ lực. Đu Dây Tiếp Cận trúng là cướp kháng phép và AP của đối thủ, càng đấm càng mạnh.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Lao vào mà thấy hồi chưa đủ thì mua.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận tới nơi rồi bấm chuột phải là combo chuẩn. Dame phép của nó cũng kích Healbane.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Cú đánh cận chiến mạnh kế tiếp đau thêm. Mảnh để sau ghép lên Crushing Fists.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Món riêng của lối đấm. Đòn cận chiến hồi máu và làm chậm, Yamato đánh sát nên giữ người lại mà hút máu. Món riêng của lối Melee, lối khác ít mua.
- **Crushing Fists** (Sức mạnh cuối trận (20′+)): Đòn cận chiến hồi đạn và cộng dồn giảm kháng đạn lên mục tiêu, đánh mạnh cộng hai lần. Đồ chốt của lối đấm.
- **Phantom Strike** (Sức mạnh cuối trận (20′+)): Dịch chuyển tới mục tiêu, kéo nó xuống đất và tước vũ khí. Thêm một cách áp sát để đấm tướng hàng sau hay tướng bay.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Gặp dame phép đều đều không đủ giết bạn thì mua. Lao vào ăn đòn là chiêu hồi nhanh, đấm tiếp không nghỉ. Thắng nhiều hơn món cùng giá 3,4%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu, nhất là Hóa Thân Bóng Tối để miễn hiệu ứng thêm một lần. Gặp Dynamo, Pocket thì càng cần. Thắng nhiều hơn món cùng giá 5,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối là có khiên và AP, lao vào đấm lâu hơn khi đang biến hình. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Món mạnh thay thế): Chống hồi máu mạnh, cuối trận thay Healbane. Combo áp sát của Yamato kích nổ rất dễ. Thắng nhiều hơn món cùng giá 3,5%.
- **Frenzy** (Món mạnh thay thế): Yamato hay đánh khi máu thấp. Món này mạnh lên đúng lúc đó và rút ngắn hiệu ứng xấu. Thắng nhiều hơn món cùng giá 8,8%.
- **Echo Shard** (Món mạnh thay thế): Phù phép vào Tuyệt Kỹ Rút Kiếm để có thêm một nhát chém. Chém xa trước rồi lao vào dọn dẹp. Thắng nhiều hơn món cùng giá 4,5%.
- **Scourge** (Món mạnh thay thế): Tự bật lên khi lao vào giữa trận đấm: thêm kháng phép, kháng hiệu ứng và đốt kẻ địch xung quanh. Thắng nhiều hơn món cùng giá 3,2%.
- **Crippling Headshot** (Chống hồi máu): Bắn trúng đầu là giảm kháng và hồi máu. Lối đấm ít bắn nên chỉ lấy khi đội chưa ai có món chống hồi.
- **Spirit Resilience** (Kháng phép): Lối đấm hay xuống máu nên kích thường xuyên. Gặp đội nổ phép thì mua.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế, nhất là khống chế tầm xa khó né trước khi kịp Đu Dây tới.
- **Spellbreaker** (Kháng phép): Chặn một cú nổ phép lớn khi lao vào. Gặp Paradox, Lady Geist thì rất cần.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Chống làm chậm và đạn, không ai giữ chân được.
- **Battle Vest** (Kháng đạn): Đầu trận nhiều tướng phép vẫn bắn súng đau, món này đỡ được. Đi Stalker thì mua kèm.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Gặp khống chế cứng không né được thì món này lại đáng mua. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn dame theo thời gian và khống chế. Gặp Shiv, Mirage, Haze thì mua sớm. Sau lên Spellbreaker. Thắng nhiều hơn món cùng giá 2,5%.
- **Reactive Barrier** (Giải khống chế): Gặp Bebop, Haze, Abrams nhiều khống chế cứng thì mua. Bị khóa giữa lúc áp sát là có khiên, sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, đốt và hiệu ứng xấu. Gặp Infernus, Mirage hay đội ép bạn phải bật chiêu cuối sớm thì mua.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: lên máu và kháng thật dày, lao vào trước giữ giao tranh cho đồng đội đánh.*  
Chiếm **34.2%** số trận dùng build · thắng **47.2%** (−0.4 so với trung bình các lối) · 4 build, 326,461 trận

Món đặc trưng: **Enchanter's Emblem**, **Debuff Reducer**, **Spellbreaker**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Metal Skin (Δ −8.4), Plated Armor (Δ −2.9), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~5′, bán sau) · Spirit Strike (~5′) · Stalker (~8′) · Close Quarters (~12′, bán sau) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Stalker, Close Quarters, Spirit Strike để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Spirit Lifesteal (~15′) · Healbane (~15′) · Mystic Shot (~15′) · Grit (~16′) · Healing Booster (~17′) · Enchanter's Emblem (~19′) · Reactive Barrier (~21′) · Debuff Reducer (~28′, Δ +2.5) | Mấy món làm nên sức mạnh của lối Tank, cố có đủ trước phút 22. Lên đồ: Grit (~16′) → Reactive Barrier (~21′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~35′, Δ +3.5) · Spellbreaker (~36′) · Witchmail (~37′, Δ +3.4) · Refresher (~38′, Δ +5.2) · Diviner's Kevlar (~40′, Δ +4.6) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Debuff Reducer (~28′) → Spellbreaker (~36′). Hết ô thì bán theo thứ tự: Restorative Shot, Close Quarters, Melee Lifesteal. |
| Món mạnh thay thế | Hunter's Aura (~23′, Δ +2.7) · Mystic Reverb (~32′, phù phép 1, Δ +2.3) · Escalating Exposure (~40′, Δ +3.2) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~27′) · Indomitable (~37′) · Counterspell (~26′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~18′) · Bullet Resilience (~28′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Dispel Magic (~27′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Hồi máu khi bắn, bắn lính cũng hồi. Đồ lane để trụ, lên đồ trâu xong thì bán. Thường bán quanh phút 27.
- **Melee Lifesteal** (Đi đường (0–10′)): Đu Dây Tiếp Cận kích được món này, kéo vào là hồi máu. Đồ lane tạm, hết ô thì bán. Thường bán quanh phút 30.
- **Spirit Strike** (Đi đường (0–10′)): Giữ chút dame ở lane để kéo vào vẫn cấu được. Đu Dây Tiếp Cận tính là cận chiến nên kích món này.
- **Stalker** (Đi đường (0–10′)): Đánh gần là đối thủ lộ diện và chịu thêm dame, bạn chạy nhanh hơn. Tank bám người không cho chạy.
- **Close Quarters** (Đi đường (0–10′)): Đồ lane rẻ, đứng sát là súng đau thêm. Đủ đồ trâu thì bán. Thường bán quanh phút 29.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Hút máu từ dame chiêu. Tank đứng trước chém liên tục là tự gỡ máu, giữ trận lâu hơn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Kéo vào là đối thủ dính giảm hồi máu. Tank mở giao tranh xong, đồng đội phía sau hạ người dễ hơn.
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận tới nơi rồi bấm chuột phải để kích Healbane. Giữ chút dame để lao vào vẫn đáng sợ.
- **Grit** (Cốt lõi giữa trận (10–22′)): Khiên bấm tay khi Đu Dây Tiếp Cận lao vào trước. Sau ghép lên Reactive Barrier.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Tank càng đứng lâu càng hồi nhiều.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Món riêng của lối Tank. Gặp đội phép thì lấy sớm, còn nhiều máu là có kháng phép và chiêu hồi nhanh. Món riêng của lối Tank, lối khác ít mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Lao vào trước hay bị Bebop, Haze, Abrams khóa. Có khiên lúc đó là sống qua pha bắt, sau lên Indomitable.
- **Debuff Reducer** (Cốt lõi giữa trận (10–22′)): Món riêng của lối Tank. Rút ngắn khống chế và dame theo thời gian để đứng giữ trận. Sau lên Spellbreaker. Món riêng của lối Tank, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,5%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Chống hồi máu cuối trận, thay Healbane. Giữ chút sát thương cho tank vẫn có người phải sợ. Thắng nhiều hơn món cùng giá 3,5%.
- **Spellbreaker** (Sức mạnh cuối trận (20′+)): Món riêng của lối Tank. Lao vào trước là hứng cú nổ phép đầu tiên, món này chặn bớt. Gặp Paradox, Lady Geist thì càng cần. Món riêng của lối Tank, lối khác ít mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Đứng trước ăn phép đều đều là chiêu hồi nhanh, Đu Dây và Huyết Long Trảm dùng liên tục. Thắng nhiều hơn món cùng giá 3,4%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu, nhất là Hóa Thân Bóng Tối để miễn hiệu ứng thêm một lần giữ trận. Gặp Dynamo, Pocket thì lấy. Thắng nhiều hơn món cùng giá 5,2%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối giữa đội địch là có khiên to. Tank đứng được hết thời gian biến hình. Thắng nhiều hơn món cùng giá 4,6%.
- **Hunter's Aura** (Món mạnh thay thế): Đứng gần là kẻ địch giảm kháng đạn và tốc bắn, chỉ một người thì càng mạnh. Đồng đội có rồi thì bỏ. Thắng nhiều hơn món cùng giá 2,7%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tuyệt Kỹ Rút Kiếm: chém trúng là nổ thêm và hồi lại máu. Đổi vào khi đã đủ trâu. Thắng nhiều hơn món cùng giá 2,3%.
- **Escalating Exposure** (Món mạnh thay thế): Chỉ lấy sau Spirit Burn, gặp đội nhiều tank thì đổi vào. Tank đứng lâu là cộng dồn khuếch đại phép. Thắng nhiều hơn món cùng giá 3,2%.
- **Spirit Resilience** (Kháng phép): Tank hay xuống máu khi giữ trận nên món này kích thường xuyên. Gặp đội nổ phép thì mua.
- **Indomitable** (Kháng phép): Tank bị nhắm khống chế trước. Món này chặn hẳn một lần, nhất là khống chế tầm xa khó né.
- **Counterspell** (Kháng phép): Gạt đúng lúc là chặn trọn chiêu lớn hay khống chế. Gặp Lash, Pocket, Rem thì đứng trước rất cần.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Chống làm chậm và đạn khi đứng tuyến đầu.
- **Battle Vest** (Kháng đạn): Đầu trận tướng phép vẫn bắn súng đau. Còn nhiều máu là có kháng đạn để lao vào.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Gặp khống chế cứng hay bùa thỏ không né được thì cần hơn. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, đốt và hiệu ứng xấu để đứng giữ trận tiếp. Gặp Infernus, Mirage thì mua.

</details>

### 3. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương bằng chiêu (AP là sức mạnh phép), lên đồ giảm hồi chiêu để nổ chiêu liên tục.*  
Chiếm **12.4%** số trận dùng build · thắng **48.0%** (+0.3 so với trung bình các lối) · 9 build, 118,050 trận

Món đặc trưng: **Mystic Vulnerability**, **Cold Front**, **Escalating Exposure**, **Scourge**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Spirit Strike (~5′) · Stalker (~5′) · Melee Lifesteal (~6′, bán sau) · Extra Spirit (~14′) | Mua lần lượt từ trái sang phải. Melee Lifesteal để trụ lane. Restorative Shot, Stalker, Spirit Strike, Extra Spirit để đánh lính và cấu máu. Món có giỏ đỏ là đồ tạm, hết ô thì bán. Món khác giữ lại để ghép đồ lớn. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~9′) · Spirit Snatch (~12′) · Healbane (~14′) · Improved Spirit (~16′) · Healing Booster (~16′) · Spirit Shredder (~19′, Δ +2.1) · Mystic Vulnerability (~28′, Δ +2.3) | Mấy món làm nên sức mạnh của lối AP, cố có đủ trước phút 22. Lên đồ: Extra Spirit (~14′) → Improved Spirit (~16′), Spirit Strike (~5′) → Spirit Snatch (~12′). |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~36′, Δ +4.6) · Spirit Burn (~37′, Δ +3.5) · Refresher (~38′, Δ +5.2) · Escalating Exposure (~39′, Δ +3.2) · Scourge (~42′, Δ +3.2) | Đồ lớn khi trận kéo dài, đủ tiền thì mua từ trái sang. Lên đồ: Mystic Vulnerability (~28′) → Escalating Exposure (~39′). Hết ô thì bán theo thứ tự: Melee Lifesteal, Restorative Shot. |
| Món mạnh thay thế | Hunter's Aura (~21′, Δ +2.7) · Mystic Reverb (~32′, phù phép 1, Δ +2.3) · Witchmail (~37′, Δ +3.4) | Cùng giá nhưng thắng nhiều hơn. Đủ đồ chính rồi thì có thể đổi vào thay một món cuối trận. |
| Kháng phép | Spirit Resilience (~28′) · Indomitable (~37′) · Spellbreaker (~35′) | Đối thủ có từ 2 tướng phép trở lên, hoặc bạn toàn chết vì chiêu, thì mua. Món rẻ lên sớm cho đỡ bị nổ chiêu. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~17′) · Bullet Resilience (~30′, ⚠ Δ −1.8) | Bạn toàn chết vì đạn, đối thủ có tướng súng đang giàu, thì mua. Giữa trận dùng món rẻ, cuối trận lên món bậc IV. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.5) · Reactive Barrier (~25′) · Dispel Magic (~24′) | Bị choáng, trói, kéo, câm liên tục thì mua. Món bấm được thì bấm ngay lúc dính khống chế. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đồ lane rẻ để hồi máu khi bắn lính. Đu Dây tới nơi là bắn một phát. Hết ô thì bán. Thường bán quanh phút 26.
- **Spirit Strike** (Đi đường (0–10′)): Đu Dây Tiếp Cận tính là cận chiến, kéo tới là thêm dame phép và giảm kháng phép, mở đầu combo nổ chiêu. Sau lên Spirit Snatch.
- **Stalker** (Đi đường (0–10′)): Đánh gần là đối thủ lộ diện và chịu thêm dame, chạy cũng nhanh hơn. Món lane trước khi dồn AP.
- **Melee Lifesteal** (Đi đường (0–10′)): Kéo vào là hồi máu, đổi chiêu ở lane có lời. Đồ tạm, hết ô thì bán. Thường bán quanh phút 25.
- **Extra Spirit** (Đi đường (0–10′)): AP là dame chính của lối này, ba chiêu đầu đều ăn theo. Sau ghép lên Improved Spirit.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Món riêng của lối AP. Làm chậm diện rộng để đối thủ không thoát khỏi tầm Tuyệt Kỹ Rút Kiếm. Món riêng của lối AP, lối khác ít mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Đu Dây Tiếp Cận trúng là cướp kháng phép và AP của đối thủ, chiêu sau trong combo đau hơn hẳn.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Kéo vào là đối thủ dính giảm hồi máu, nổ chiêu xong họ khó hồi lại.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Mốc AP giữa trận, Tuyệt Kỹ Rút Kiếm, Đu Dây và Huyết Long Trảm đều mạnh lên.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Tăng hồi máu từ Huyết Long Trảm và đồ hút máu. Thấy hồi chưa đủ khi lao vào thì mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Đạn giảm kháng phép mục tiêu, chiêu dồn sau đó đau hơn. Hợp khi bắn thêm vài phát giữa combo. Thắng nhiều hơn món cùng giá 2,1%.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Món riêng của lối AP. Chiêu trúng là giảm kháng phép đối thủ liên tục. Sau ghép lên Escalating Exposure. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 2,3%.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Tung Hóa Thân Bóng Tối là có khiên và thêm AP, chiêu trong lúc biến hình đau hơn. Thắng nhiều hơn món cùng giá 4,6%.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Combo của Yamato kích nổ rất dễ, thêm một cú dame kèm giảm hồi máu. Cuối trận thay Healbane. Thắng nhiều hơn món cùng giá 3,5%.
- **Refresher** (Sức mạnh cuối trận (20′+)): Làm mới mọi chiêu để xả combo thêm lần nữa, nhất là Hóa Thân Bóng Tối. Gặp Dynamo, Pocket thì càng đáng. Thắng nhiều hơn món cùng giá 5,2%.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Món riêng của lối AP. Lấy sau Spirit Burn, mỗi chiêu cộng dồn khuếch đại phép lên mục tiêu. Gặp đội nhiều tank thì rất to. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,2%.
- **Scourge** (Sức mạnh cuối trận (20′+)): Món riêng của lối AP. Tự bật lên khi lao vào: hào quang đốt kẻ địch xung quanh, kèm kháng phép và kháng hiệu ứng. Món riêng của lối AP, lối khác ít mua. Thắng nhiều hơn món cùng giá 3,2%.
- **Hunter's Aura** (Món mạnh thay thế): Đứng gần là kẻ địch giảm kháng đạn và tốc bắn, gặp một người thì càng mạnh. Đồng đội có rồi thì bỏ. Thắng nhiều hơn món cùng giá 2,7%.
- **Mystic Reverb** (Món mạnh thay thế): Phù phép vào Tuyệt Kỹ Rút Kiếm: chém trúng là nổ thêm dame và hồi lại máu đã mất lúc vận chiêu. Thắng nhiều hơn món cùng giá 2,3%.
- **Witchmail** (Món mạnh thay thế): Ăn đòn phép là chiêu hồi nhanh hơn, nổ combo dày hơn. Gặp dame phép đều đều không đủ giết bạn thì lấy. Thắng nhiều hơn món cùng giá 3,4%.
- **Spirit Resilience** (Kháng phép): Gặp đội nổ phép thì mua. Yamato lao vào hay xuống máu nên kháng phép kích thường xuyên.
- **Indomitable** (Kháng phép): Tự chặn một lần khống chế, đỡ bị ngắt lúc đang vận Tuyệt Kỹ Rút Kiếm.
- **Spellbreaker** (Kháng phép): Chặn một cú nổ phép lớn. Gặp Paradox, Lady Geist thì rất cần.
- **Juggernaut** (Kháng đạn): Gặp Haze, Vyper, Wraith hay tướng đấm tay thì mua. Không ai làm chậm được lúc lao vào xả chiêu.
- **Battle Vest** (Kháng đạn): Đầu trận tướng phép vẫn bắn súng đau, món này đỡ được. Đi Stalker thì mua kèm.
- **Bullet Resilience** (Kháng đạn): Kháng đạn khi máu thấp. Gặp khống chế cứng hay bùa thỏ thì đáng hơn Metal Skin. Thắng ít hơn món cùng giá 1,8% nhưng lối này gần như phải có.
- **Debuff Reducer** (Giải khống chế): Rút ngắn khống chế và đốt để không bị ngắt combo. Gặp Shiv, Mirage, Haze thì mua sớm. Thắng nhiều hơn món cùng giá 2,5%.
- **Reactive Barrier** (Giải khống chế): Gặp Bebop, Haze, Abrams nhiều khống chế cứng thì mua. Có khiên lúc bị khóa, sau lên Indomitable.
- **Dispel Magic** (Giải khống chế): Gỡ câm lặng, đốt và hiệu ứng xấu để còn tung chiêu. Gặp Infernus, Mirage thì mua.

</details>
