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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **66.2%** số trận dùng build · thắng **48.6%** (−0.0 so với trung bình các lối) · 18 build, 893,213 trận

Món đặc trưng: **Superior Cooldown**, **Spirit Burn**, **Mystic Reverb**, **Trophy Collector**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Echo Shard (Δ −2.6), Metal Skin (Δ −8.5), Bullet Resilience (Δ −2.1), Boundless Spirit (Δ −2.2), Cursed Relic (Δ −3.3), Plated Armor (Δ −2.7), Unstoppable (Δ −3.5), Refresher (Δ −6.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Sprint Boots (~6′) · Spirit Strike (~7′) · Trophy Collector (~7′) · Extra Spirit (~8′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots, Trophy Collector. Gây sát thương / đẩy lính: Mystic Burst, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′, bán sau) · Enchanter's Emblem (~12′) · Enduring Speed (~14′) · Spirit Snatch (~18′) · Veil Walker (~19′) · Compress Cooldown (~20′, phù phép 2) · Tankbuster (~21′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~8′) → Improved Spirit (~11′) · Mystic Burst (~3′) → Tankbuster (~21′) · Spirit Strike (~7′) → Spirit Snatch (~18′) · Sprint Boots (~6′) → Enduring Speed (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, bán sau) · Mystic Reverb (~32′, phù phép 2, Δ +3.6) · Spirit Burn (~33′, Δ +3.4) · Witchmail (~34′, Δ +2.9) · Spellslinger (~38′, Δ +5.3) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~20′) → Superior Cooldown (~26′). Hết 12 ô: bán theo thứ tự Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Torment Pulse (~22′, Δ +2.2) · Phantom Strike (~35′, Δ +2.8) · Magic Carpet (~35′, Δ +4.9) · Diviner's Kevlar (~37′, Δ +2.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~33′, Δ +1.8) · Healbane (~15′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~28′) · Spellbreaker (~37′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~14′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~21′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~14′ (nâng cấp không tốn thêm ô). 74% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~18′ (nâng cấp không tốn thêm ô). 73% người chơi lối này mua.
- **Trophy Collector** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món đặc trưng của lối AP — các lối khác hầu như không mua. 76% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~11′ (nâng cấp không tốn thêm ô). 70% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~26′). 82% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 66% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 70% người chơi lối này mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 63% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Bom Dính). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 80% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~34′). 72% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 2 (Bom Dính). Thắng +3.6% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +3.4% so với món cùng giá mua cùng lúc. 70% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.9% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc.
- **Torment Pulse** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Phantom Strike** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Magic Carpet** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.9% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **12.3%** số trận dùng build · thắng **47.8%** (−0.8 so với trung bình các lối) · 10 build, 165,928 trận

Món đặc trưng: **Fortitude**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Headhunter (Δ −2.1), Cursed Relic (Δ −3.3), Plated Armor (Δ −2.7), Metal Skin (Δ −8.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′, bán sau) · Extra Regen (~3′) · Spirit Strike (~6′) · Sprint Boots (~10′) · Extra Health (~13′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Sprint Boots, Extra Health. Gây sát thương / đẩy lính: Headshot Booster, Spirit Strike. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~12′) · Enchanter's Emblem (~13′) · Enduring Speed (~17′) · Spirit Snatch (~18′) · Fortitude (~19′) · Weakening Headshot (~22′, Δ +4.2, bán sau) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extra Health (~13′) → Fortitude (~19′) · Spirit Strike (~6′) → Spirit Snatch (~18′) · Sprint Boots (~10′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Siphon Bullets (~29′) · Witchmail (~32′, Δ +2.9) · Juggernaut (~34′) · Colossus (~38′, Δ +3.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Enduring Speed (~17′) → Juggernaut (~34′) · Extra Health (~13′) → Colossus (~38′). Hết 12 ô: bán theo thứ tự Headshot Booster → Weakening Headshot. |
| Món mạnh thay thế | Spellslinger (~34′, Δ +5.3) · Lucky Shot (~36′, Δ +3.9) · Frenzy (~39′, Δ +4.6) · Cheat Death (~43′, Δ +3.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Crippling Headshot (~31′, Δ +1.8) · Healbane (~22′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~37′) · Counterspell (~27′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Debuff Reducer (~29′) · Reactive Barrier (~24′) · Dispel Magic (~25′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~12′). 67% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~18′ (nâng cấp không tốn thêm ô). 73% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~17′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 60% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Juggernaut: giữ lại, nâng lên Juggernaut khoảng ~34′ (nâng cấp không tốn thêm ô). Nâng từ Sprint Boots mua trước đó. 61% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 73% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Extra Health mua trước đó. 74% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~31′). Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 80% người chơi lối này mua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. 62% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.9% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Chống sát thương súng — mua khi địch có tướng súng mạnh. Nâng từ Enduring Speed mua trước đó. 80% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.3% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **11.2%** số trận dùng build · thắng **49.6%** (+1.0 so với trung bình các lối) · 5 build, 151,736 trận

Món đặc trưng: **Silencer**, **Berserker**, **Crippling Headshot**, **Bullet Resist Shredder**

Kỹ năng: `1 1 2 2 3 2 4 1 3 1 3 3 2 4 4` · nâng tối đa 1. Cú Đấm Bộc Phá → 3. Móc Câu Gắp Địch → 2. Bom Dính → 4. Tia Năng Lượng Tối Thượng

Đã loại (nhiều build có nhưng thắng kém): Headhunter (Δ −2.1), Cursed Relic (Δ −3.3), Restorative Shot (Δ −2.5), Disarming Hex (Δ −9.7), Knockdown (Δ −4.7), Plated Armor (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′, bán sau) · Spirit Strike (~5′) · Stalker (~8′) · Sprint Boots (~13′) · Rapid Rounds (~20′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: Headshot Booster, Stalker, Rapid Rounds, Spirit Strike. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~10′, ⚠ Δ −1.9, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~10′) · Bullet Resist Shredder (~15′, Δ +1.7) · Veil Walker (~15′) · Spirit Snatch (~16′) · Enduring Speed (~17′) · Fleetfoot (~20′, Δ +2.3) · Weakening Headshot (~23′, Δ +4.2) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~5′) → Spirit Snatch (~16′) · Sprint Boots (~13′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Siphon Bullets (~29′) · Berserker (~29′, Δ +2.8) · Crippling Headshot (~32′, Δ +1.8) · Silencer (~35′, Δ +4.0) · Spellslinger (~40′, Δ +5.3) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Weakening Headshot (~23′) → Crippling Headshot (~32′). Hết 12 ô: bán theo thứ tự Headshot Booster → Rapid Rounds → Monster Rounds. |
| Món mạnh thay thế | Hunter's Aura (~24′, Δ +3.3) · Witchmail (~34′, Δ +2.9) · Lucky Shot (~37′, Δ +3.9) · Frenzy (~39′, Δ +4.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.4) · Healbane (~18′) · Inhibitor (~38′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~27′) · Spellbreaker (~35′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~35′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~28′) · Reactive Barrier (~25′) · Dispel Magic (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~12′). 89% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~16′ (nâng cấp không tốn thêm ô). 94% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 84% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~17′ (nâng cấp không tốn thêm ô). 75% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~21′). 63% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~29′). Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 73% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 78% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +1.7% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 78% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 89% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 77% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Thắng +2.3% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~32′ (nâng cấp không tốn thêm ô). Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. 78% người chơi lối này mua.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +2.8% so với món cùng giá mua cùng lúc. 61% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Weakening Headshot mua trước đó. Thắng +1.8% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +4.0% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +5.3% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Hunter's Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.4% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Billy

Thắng chung **49.0%** (hạng 21/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **80.3%** số trận dùng build · thắng **49.5%** (+0.0 so với trung bình các lối) · 36 build, 1,111,561 trận

Món đặc trưng: **Stalker**, **Colossus**, **Melee Charge**, **Greater Expansion**

Kỹ năng: `3 3 1 2 3 2 4 2 1 1 1 3 2 4 4` · nâng tối đa 1. Nện Gậy → 3. Quẩy Tung → 2. Húc Bay → 4. Xích Cả Đám

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.0), Crushing Fists (Δ −2.7), Spirit Shielding (Δ −2.1), Extra Regen (Δ −2.1), Metal Skin (Δ −8.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~3′) · Close Quarters (~4′, bán sau) · Spirit Strike (~12′) · Extra Charge (~18′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Close Quarters, Spirit Strike, Extra Charge. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Stalker (~9′) · Battle Vest (~12′) · Lifestrike (~16′) · Melee Charge (~16′, bán sau) · Bullet Resist Shredder (~17′, Δ +1.5) · Spirit Snatch (~19′) · Extra Health (~21′, Δ +1.8) · Mystic Expansion (~23′, phù phép 1, Δ +2.3) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Melee Lifesteal (~3′) → Lifestrike (~16′) · Spirit Strike (~12′) → Spirit Snatch (~19′). |
| Sức mạnh cuối trận (20′+) | Berserker (~28′, Δ +3.6) · Greater Expansion (~29′, Δ +4.3) · Colossus (~34′, Δ +2.2) · Frenzy (~37′, Δ +6.1) · Silencer (~39′, Δ +4.9) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~23′) → Greater Expansion (~29′) · Extra Health (~21′) → Colossus (~34′). Hết 12 ô: bán theo thứ tự Monster Rounds → Close Quarters → Extra Charge → Melee Charge. |
| Món mạnh thay thế | Superior Duration (~32′, Δ +4.3) · Phantom Strike (~35′, Δ +2.6) · Spellslinger (~41′, Δ +7.7) · Cheat Death (~44′, Δ +3.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~34′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~24′) · Witchmail (~35′, Δ +1.7) · Indomitable (~35′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~35′) · Plated Armor (~36′) · Bullet Resilience (~30′, ⚠ Δ −1.6) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.8) · Unstoppable (~36′) · Reactive Barrier (~22′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~16′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~23′). 96% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~19′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~25′).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~16′). 70% người chơi lối này mua.
- **Stalker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. 69% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 74% người chơi lối này mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Melee Lifesteal mua trước đó. 90% người chơi lối này mua.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~27′). 71% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 78% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Nện Gậy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~29′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Mystic Expansion mua trước đó. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Extra Health mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc. 67% người chơi lối này mua.
- **Frenzy** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +6.1% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.9% so với món cùng giá mua cùng lúc.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Phantom Strike** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +7.7% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Plated Armor** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **12.9%** số trận dùng build · thắng **49.4%** (+0.0 so với trung bình các lối) · 2 build, 178,079 trận

Món đặc trưng: **Enchanter's Emblem**, **Slowing Hex**

Kỹ năng: `3 3 1 2 3 2 4 2 1 1 1 2 3 4 4` · nâng tối đa 1. Nện Gậy → 2. Húc Bay → 3. Quẩy Tung → 4. Xích Cả Đám

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.0), Crushing Fists (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′, bán sau) · Melee Lifesteal (~3′) · Spirit Strike (~14′) · Extra Charge (~16′) · Mystic Expansion (~20′, phù phép 1, Δ +2.3) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Close Quarters, Spirit Strike, Extra Charge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~14′) · Lifestrike (~15′) · Enchanter's Emblem (~16′) · Spirit Snatch (~18′) · Slowing Hex (~21′) · Bullet Resist Shredder (~21′, Δ +1.5) · Extra Health (~26′, Δ +1.8) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~14′) → Spirit Snatch (~18′) · Melee Lifesteal (~3′) → Lifestrike (~15′). |
| Sức mạnh cuối trận (20′+) | Rapid Recharge (~22′) · Spirit Resilience (~27′) · Greater Expansion (~28′, Δ +4.3) · Berserker (~30′, Δ +3.6) · Colossus (~34′, Δ +2.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~20′) → Greater Expansion (~28′) · Extra Charge (~16′) → Rapid Recharge (~22′) · Extra Health (~26′) → Colossus (~34′). Hết 12 ô: bán theo thứ tự Monster Rounds → Close Quarters. |
| Món mạnh thay thế | Scourge (~33′, Δ +2.4) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~22′) · Crippling Headshot (~35′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~35′, Δ +1.7) · Indomitable (~34′) · Spellbreaker (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~35′) · Bullet Resilience (~29′, ⚠ Δ −1.6) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.8) · Unstoppable (~37′) · Reactive Barrier (~22′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~22′). 89% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~15′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~18′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~22′ (nâng cấp không tốn thêm ô). 78% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Nện Gậy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~28′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~18′). 82% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 80% người chơi lối này mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Melee Lifesteal mua trước đó. 85% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP — các lối khác hầu như không mua. 73% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 92% người chơi lối này mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. 80% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Thắng +1.5% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Rapid Recharge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Extra Charge mua trước đó. 81% người chơi lối này mua.
- **Spirit Resilience** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Plated Armor** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Bullet Resilience** (Kháng đạn): Chống sát thương súng (+35% kháng đạn) — mua khi địch có tướng súng mạnh. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Calico

Thắng chung **48.3%** (hạng 27/44) · 2 lối build

### 1. Build Melee · Đấm tay

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **69.7%** số trận dùng build · thắng **48.7%** (+0.1 so với trung bình các lối) · 25 build, 411,508 trận

Món đặc trưng: **Lifestrike**, **Juggernaut**, **Melee Charge**, **Enduring Speed**

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0), Silence Wave (Δ −2.6), Healbane (Δ −3.4), Metal Skin (Δ −10.4), Plated Armor (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′) · Spirit Strike (~5′, bán sau) · Stalker (~6′) · Sprint Boots (~9′) · Extra Spirit (~21′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal, Sprint Boots. Gây sát thương / đẩy lính: Stalker, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~10′, bán sau) · Enduring Speed (~15′) · Melee Charge (~17′, Δ +1.7, bán sau) · Hunter's Aura (~18′) · Lifestrike (~22′) · Improved Spirit (~22′, bán sau) · Compress Cooldown (~26′, phù phép 4, Δ +2.8) · Reactive Barrier (~26′) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~9′) → Enduring Speed (~15′) · Melee Lifesteal (~2′) → Lifestrike (~22′) · Extra Spirit (~21′) → Improved Spirit (~22′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′, Δ +3.3, bán sau) · Spirit Burn (~35′, Δ +3.9) · Indomitable (~36′, Δ +3.5) · Juggernaut (~37′, Δ +2.0) · Ethereal Shift (~39′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~26′) → Superior Cooldown (~29′) · Enduring Speed (~15′) → Juggernaut (~37′) · Reactive Barrier (~26′) → Indomitable (~36′). Hết 12 ô: bán theo thứ tự Spirit Strike → Cold Front → Improved Spirit → Melee Charge → Superior Cooldown. |
| Món mạnh thay thế | Witchmail (~39′, Δ +4.4) · Diviner's Kevlar (~41′, Δ +5.5) · Divine Barrier (~43′, Δ +5.3) · Cheat Death (~44′, Δ +5.8) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +3.9) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~39′, Δ +2.2) · Counterspell (~25′) · Spirit Resilience (~31′, ⚠ Δ −1.8) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Debuff Reducer (~31′, Δ +2.5) · Dispel Magic (~24′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~22′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′). 98% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 96% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô). 73% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~22′ (nâng cấp không tốn thêm ô).
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~23′). 92% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Mảnh của Juggernaut: giữ lại, nâng lên Juggernaut khoảng ~37′ (nâng cấp không tốn thêm ô). Nâng từ Sprint Boots mua trước đó. 78% người chơi lối này mua.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~29′). Thắng +1.7% so với món cùng giá mua cùng lúc. 69% người chơi lối này mua.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 78% người chơi lối này mua.
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Melee Lifesteal mua trước đó. 80% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 65% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Về Với Bóng Tối). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~29′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~36′ (nâng cấp không tốn thêm ô).
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~35′). Thắng +3.3% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Chống sát thương súng — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Enduring Speed mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +5.5% so với món cùng giá mua cùng lúc.
- **Divine Barrier** (Món mạnh thay thế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +5.3% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +5.8% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **25.4%** số trận dùng build · thắng **48.2%** (−0.4 so với trung bình các lối) · 10 build, 149,916 trận

Kỹ năng: `2 1 3 3 3 4 4 4 4 1 1 1 3 2 2` · nâng tối đa 4. Về Với Bóng Tối → 1. Bom U Ám → 3. Kỹ năng 3 → 2. Nhảy Chém

Đã loại (nhiều build có nhưng thắng kém): Spirit Snatch (Δ −2.1), Arctic Blast (Δ −4.1), Boundless Spirit (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Melee Lifesteal (~2′, bán sau) · Spirit Strike (~5′, bán sau) · Stalker (~6′) · Sprint Boots (~8′) · Extra Spirit (~22′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal, Sprint Boots. Gây sát thương / đẩy lính: Stalker, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Cold Front (~10′, bán sau) · Enduring Speed (~13′) · Hunter's Aura (~18′) · Torment Pulse (~21′) · Dispel Magic (~22′) · Reactive Barrier (~25′) · Compress Cooldown (~27′, phù phép 4, Δ +2.8) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~8′) → Trophy Collector (~9′) · Sprint Boots (~8′) → Enduring Speed (~13′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~29′, Δ +3.3, bán sau) · Scourge (~33′, Δ +3.1) · Spirit Burn (~35′, Δ +3.9) · Indomitable (~38′, Δ +3.5) · Ethereal Shift (~39′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~27′) → Superior Cooldown (~29′) · Reactive Barrier (~25′) → Indomitable (~38′). Hết 12 ô: bán theo thứ tự Spirit Strike → Extra Spirit → Cold Front → Melee Lifesteal → Superior Cooldown. |
| Món mạnh thay thế | Spellbreaker (~38′, Δ +2.2) · Witchmail (~40′, Δ +4.4) · Crippling Headshot (~40′, Δ +3.9) · Colossus (~41′, Δ +3.8) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Counterspell (~27′) · Spirit Resilience (~30′, ⚠ Δ −1.8) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′, Δ +2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~30′, Δ +2.5) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~28′). 99% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′). 98% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 95% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~13′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′).
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 69% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~24′). 94% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó.
- **Hunter's Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối.
- **Dispel Magic** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 77% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Về Với Bóng Tối). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~29′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~34′). Thắng +3.3% so với món cùng giá mua cùng lúc. 77% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.1% so với món cùng giá mua cùng lúc. 70% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Indomitable** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Món mạnh thay thế): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Debuff Reducer mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Món mạnh thay thế): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Colossus** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Mảnh của Spellbreaker: giữ lại, nâng lên Spellbreaker khoảng ~38′ (nâng cấp không tốn thêm ô). Thắng +2.5% so với món cùng giá mua cùng lúc.

</details>

## Deadman Danny

Thắng chung **53.0%** (hạng 10/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **59.5%** số trận dùng build · thắng **54.5%** (+0.2 so với trung bình các lối) · 24 build, 489,846 trận

Món đặc trưng: **Compress Cooldown**

Kỹ năng: `1 1 2 3 1 2 4 2 4 2 1 4 4 3 3` · nâng tối đa 2. Ba Lô Phản Lực → 1. Mưa Tên Lửa → 4. Chốt Kèo → 3. Xả Nhiên Liệu

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Metal Skin (Δ −10.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′, bán sau) · Grit (~5′) · Extra Spirit (~7′) · Opening Rounds (~8′) · Mystic Burst (~9′) · Mystic Expansion (~12′, phù phép 2) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′, bán sau) · Reactive Barrier (~14′) · Tankbuster (~16′) · Compress Cooldown (~17′, phù phép 2) · Healbane (~18′) · Greater Expansion (~21′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~7′) → Improved Spirit (~11′) · Mystic Expansion (~12′) → Greater Expansion (~21′) · Mystic Burst (~9′) → Tankbuster (~16′) · Grit (~5′) → Reactive Barrier (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~22′, bán sau) · Dispel Magic (~26′, Δ +1.5) · Spirit Burn (~31′, Δ +2.2) · Mystic Reverb (~34′, phù phép 2, Δ +4.1) · Diviner's Kevlar (~37′, Δ +5.1) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~17′) → Superior Cooldown (~22′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +2.5) · Silencer (~40′, Δ +2.9) · Ethereal Shift (~41′, Δ +2.7) · Cheat Death (~44′, Δ +3.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~21′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~40′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~8′). 95% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~14′ (nâng cấp không tốn thêm ô). 79% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~11′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 78% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~16′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Ba Lô Phản Lực). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~21′ (nâng cấp không tốn thêm ô). 69% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 98% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 74% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 91% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 2 (Ba Lô Phản Lực). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~22′ (nâng cấp không tốn thêm ô). 62% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 61% người chơi lối này mua.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Expansion mua trước đó. 86% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 85% người chơi lối này mua.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.2% so với món cùng giá mua cùng lúc. 72% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 2 (Ba Lô Phản Lực). Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **26.6%** số trận dùng build · thắng **54.9%** (+0.6 so với trung bình các lối) · 7 build, 219,254 trận

Kỹ năng: `1 1 2 3 1 2 4 2 4 2 1 4 4 3 3` · nâng tối đa 2. Ba Lô Phản Lực → 1. Mưa Tên Lửa → 4. Chốt Kèo → 3. Xả Nhiên Liệu

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Bullet Resilience (Δ −4.2), Metal Skin (Δ −10.4), Plated Armor (Δ −4.5), Divine Barrier (Δ −2.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extra Spirit (~9′) · Grit (~9′) · Mystic Burst (~11′) · Mystic Expansion (~14′, phù phép 3) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds, Extra Spirit, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~12′, Δ +1.8) · Express Shot (~13′) · Reactive Barrier (~14′) · Improved Spirit (~14′, bán sau) · Healbane (~17′) · Tankbuster (~21′) · Compress Cooldown (~24′, phù phép 1) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~9′) → Improved Spirit (~14′) · Mystic Burst (~11′) → Tankbuster (~21′) · Grit (~9′) → Reactive Barrier (~14′) · High-Velocity Rounds (~2′) → Express Shot (~13′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Dispel Magic (~25′, Δ +1.5) · Superior Cooldown (~27′, bán sau) · Spirit Burn (~35′, Δ +2.2) · Diviner's Kevlar (~40′, Δ +5.1) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~14′) → Greater Expansion (~24′) · Compress Cooldown (~24′) → Superior Cooldown (~27′). Hết 12 ô: bán theo thứ tự Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Escalating Exposure (~37′, Δ +2.5) · Mystic Reverb (~38′, phù phép 2, Δ +4.1) · Ethereal Shift (~38′, Δ +2.7) · Cheat Death (~43′, Δ +3.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~24′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~40′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Debuff Reducer (~31′) · Unstoppable (~42′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Express Shot: giữ lại, nâng lên Express Shot khoảng ~13′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 88% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~14′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~14′ (nâng cấp không tốn thêm ô).
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~21′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 3 (Xả Nhiên Liệu). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Thắng +1.8% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 78% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 80% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~30′). 97% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 77% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 90% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Mưa Tên Lửa). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~27′ (nâng cấp không tốn thêm ô).
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 85% người chơi lối này mua.
- **Dispel Magic** (Sức mạnh cuối trận (20′+)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.5% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~35′). 77% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.2% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 2 (Ba Lô Phản Lực). Thắng +4.1% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 68% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 3. Gun-AP · Linh hoạt

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **8.4%** số trận dùng build · thắng **52.7%** (−1.6 so với trung bình các lối) · 7 build, 69,288 trận

Món đặc trưng: **Lucky Shot**, **Silencer**, **Spiritual Overflow**, **Mystic Reverb**

Kỹ năng: `2 2 3 1 2 3 4 1 2 3 3 1 1 4 4` · nâng tối đa 2. Ba Lô Phản Lực → 3. Xả Nhiên Liệu → 1. Mưa Tên Lửa → 4. Chốt Kèo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.2), Vampiric Burst (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Extra Spirit (~5′) · Grit (~8′) · Mystic Expansion (~10′, phù phép 1, bán sau) · Mystic Burst (~11′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: High-Velocity Rounds, Extra Spirit, Mystic Expansion, Mystic Burst. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Opening Rounds (~8′) · Reactive Barrier (~11′) · Improved Spirit (~13′, bán sau) · Compress Cooldown (~15′, bán sau) · Express Shot (~16′) · Tankbuster (~21′) · Spirit Lifesteal (~23′, Δ +1.7) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~5′) → Improved Spirit (~13′) · Mystic Burst (~11′) → Tankbuster (~21′) · Grit (~8′) → Reactive Barrier (~11′) · High-Velocity Rounds (~3′) → Opening Rounds (~8′) · High-Velocity Rounds (~3′) → Express Shot (~16′). |
| Sức mạnh cuối trận (20′+) | Spiritual Overflow (~34′, Δ +1.5) · Spirit Burn (~35′, Δ +2.2) · Mystic Reverb (~36′, phù phép 2, Δ +4.1) · Lucky Shot (~37′, Δ +2.6) · Silencer (~38′, Δ +2.9) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~23′) → Spiritual Overflow (~34′). Hết 12 ô: bán theo thứ tự Mystic Expansion → Compress Cooldown → Improved Spirit. |
| Món mạnh thay thế | Ethereal Shift (~38′, Δ +2.7) · Diviner's Kevlar (~38′, Δ +5.1) · Spellslinger (~39′, Δ +4.5) · Cheat Death (~42′, Δ +3.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~25′) · Healbane (~19′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~34′) · Spellbreaker (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Dispel Magic (~26′, Δ +1.5) · Debuff Reducer (~28′) · Unstoppable (~40′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Express Shot: giữ lại, nâng lên Express Shot khoảng ~16′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~13′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~11′ (nâng cấp không tốn thêm ô). 70% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Mưa Tên Lửa). Món tạm: bán khi hết ô (thường quanh ~21′). 64% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~21′ (nâng cấp không tốn thêm ô). 67% người chơi lối này mua.
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 73% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 67% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 95% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~22′).
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 73% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 80% người chơi lối này mua.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Nâng từ Spirit Lifesteal mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 77% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.2% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 2 (Ba Lô Phản Lực). Thắng +4.1% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Thắng +2.6% so với món cùng giá mua cùng lúc. 77% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. Thắng +2.9% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Ethereal Shift** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.7% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +5.1% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.5% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.9% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

## The Doorman

Thắng chung **46.0%** (hạng 36/44) · 2 lối build — gần như mọi người chơi lối AP, nên tách theo mức độ trâu

### 1. AP Burst · Dồn sát thương

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Burst: dồn tối đa sát thương, ít đồ trâu — cần đứng vị trí an toàn.*  
Chiếm **36.1%** số trận dùng build · thắng **46.3%** (+0.4 so với trung bình các lối) · 17 build, 220,974 trận

Món đặc trưng: **Enchanter's Emblem**, **Compress Cooldown**

Kỹ năng: `1 1 3 2 1 4 4 1 3 2 3 3 4 4 2` · nâng tối đa 1. Chuông Gọi → 3. Xe Đẩy Hành Lý → 4. Bắt Cóc Khách → 2. Cửa Đa Không Gian

Đã loại (nhiều build có nhưng thắng kém): Vortex Web (Δ −4.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~5′) · Mystic Burst (~5′) · Mystic Expansion (~7′, phù phép 2) · Grit (~7′, bán sau) · Extra Spirit (~9′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: Extra Charge, Mystic Burst, Mystic Expansion, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~2′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~14′, bán sau) · Compress Cooldown (~18′) · Enchanter's Emblem (~18′) · Tankbuster (~18′) · Rapid Recharge (~19′) · Greater Expansion (~20′) | Tạo sức mạnh chính cho lối AP Burst, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~5′) → Tankbuster (~18′) · Mystic Expansion (~7′) → Greater Expansion (~20′) · Extra Charge (~5′) → Rapid Recharge (~19′) · Extra Spirit (~9′) → Improved Spirit (~14′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′, bán sau) · Cheat Death (~31′) · Spirit Burn (~31′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +4.1) · Witchmail (~43′, Δ +3.9) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~18′) → Superior Cooldown (~23′). Hết 12 ô: bán theo thứ tự Grit → Monster Rounds → Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.7) · Diviner's Kevlar (~41′, Δ +4.1) · Scourge (~41′, Δ +5.9) · Ethereal Shift (~45′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~17′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~30′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~40′) · Battle Vest (~8′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~30′) · Divine Barrier (~35′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~19′ (nâng cấp không tốn thêm ô). 85% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Cửa Đa Không Gian). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~20′ (nâng cấp không tốn thêm ô). 89% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~18′).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~14′ (nâng cấp không tốn thêm ô). 68% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~26′).
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 69% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Burst — các lối khác hầu như không mua. Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~23′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP Burst — các lối khác hầu như không mua. 67% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 88% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 77% người chơi lối này mua.
- **Greater Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Expansion mua trước đó. 85% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 65% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Trâu: thêm máu và kháng để sống lâu, chịu được khi bị lao vào.*  
Chiếm **57.1%** số trận dùng build · thắng **45.8%** (−0.1 so với trung bình các lối) · 17 build, 349,238 trận

Món đặc trưng: **Slowing Hex**, **Opening Rounds**, **Rapid Recharge**

Kỹ năng: `1 1 2 3 1 2 4 2 2 3 3 3 1 4 4` · nâng tối đa 2. Cửa Đa Không Gian → 3. Xe Đẩy Hành Lý → 1. Chuông Gọi → 4. Bắt Cóc Khách

Đã loại (nhiều build có nhưng thắng kém): Vortex Web (Δ −4.2), Dispel Magic (Δ −2.1), Plated Armor (Δ −3.4), Decay (Δ −2.9), Silence Wave (Δ −3.2), Disarming Hex (Δ −6.2), Bullet Resilience (Δ −4.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~3′) · Extra Charge (~4′) · Mystic Burst (~5′) · Mystic Expansion (~8′, phù phép 2, bán sau) · Sprint Boots (~8′) · Extra Spirit (~12′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: High-Velocity Rounds, Extra Charge, Mystic Burst, Mystic Expansion, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Opening Rounds (~7′) · Trophy Collector (~11′) · Slowing Hex (~16′, bán sau) · Improved Spirit (~17′, bán sau) · Rapid Recharge (~18′) · Tankbuster (~21′) | Tạo sức mạnh chính cho lối AP Trâu, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~5′) → Tankbuster (~21′) · Extra Charge (~4′) → Rapid Recharge (~18′) · Extra Spirit (~12′) → Improved Spirit (~17′) · High-Velocity Rounds (~3′) → Opening Rounds (~7′) · Sprint Boots (~8′) → Trophy Collector (~11′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~34′, Δ +2.5) · Mystic Reverb (~35′, phù phép 1, Δ +4.1) · Magic Carpet (~37′, Δ +6.4) · Witchmail (~41′, Δ +3.9) · Scourge (~43′, Δ +5.9) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Hết 12 ô: bán theo thứ tự Slowing Hex → Mystic Expansion → Monster Rounds → Improved Spirit. |
| Món mạnh thay thế | Heroic Aura (~27′, Δ +2.7) · Majestic Leap (~28′, Δ +3.5) · Hunter's Aura (~32′, Δ +3.0) · Ethereal Shift (~43′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~22′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~38′) · Spellbreaker (~39′) · Counterspell (~29′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~39′) · Battle Vest (~16′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~31′) · Divine Barrier (~31′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Opening Rounds: giữ lại, nâng lên Opening Rounds khoảng ~7′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~18′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~21′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Cửa Đa Không Gian). Món tạm: bán khi hết ô (thường quanh ~23′). 96% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Trophy Collector: giữ lại, nâng lên Trophy Collector khoảng ~11′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~17′ (nâng cấp không tốn thêm ô). 67% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~25′).
- **Opening Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Nâng từ High-Velocity Rounds mua trước đó. 63% người chơi lối này mua.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~23′). 66% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 80% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **58.2%** số trận dùng build · thắng **52.4%** (+0.5 so với trung bình các lối) · 21 build, 481,705 trận

Món đặc trưng: **Rapid Recharge**, **Crippling Headshot**, **Tankbuster**, **Scourge**

Kỹ năng: `1 1 3 2 1 4 1 2 2 2 3 3 3 4 4` · nâng tối đa 1. Xung Động Năng → 2. Hoá Lượng Tử → 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.1), Transcendent Cooldown (Δ −2.2), Rusted Barrel (Δ −5.0), Slowing Hex (Δ −2.1), Suppressor (Δ −3.1), Silence Wave (Δ −5.9), Counterspell (Δ −3.3), Knockdown (Δ −4.2), Cursed Relic (Δ −5.4), Disarming Hex (Δ −8.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′, bán sau) · Extra Charge (~4′) · Mystic Burst (~8′) · Sprint Boots (~10′, bán sau) · Mystic Expansion (~11′, phù phép 1) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: Headshot Booster, Extra Charge, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Recharging Rush (~14′) · Enchanter's Emblem (~15′) · Rapid Recharge (~16′) · Compress Cooldown (~19′, phù phép 4, bán sau) · Tankbuster (~20′) · Duration Extender (~22′, phù phép 4) · Weakening Headshot (~28′, Δ +2.4) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~4′) → Rapid Recharge (~16′) · Mystic Burst (~8′) → Tankbuster (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′) · Superior Duration (~28′, Δ +1.5) · Diviner's Kevlar (~38′, Δ +3.8) · Scourge (~40′, Δ +3.3) · Crippling Headshot (~40′, Δ +2.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~22′) → Superior Duration (~28′) · Mystic Expansion (~11′) → Greater Expansion (~25′) · Weakening Headshot (~28′) → Crippling Headshot (~40′). Hết 12 ô: bán theo thứ tự Headshot Booster → Sprint Boots → Compress Cooldown. |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +6.2) · Spiritual Overflow (~38′, Δ +3.5) · Witchmail (~38′, Δ +4.2) · Cheat Death (~40′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~34′, Δ +2.5) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~35′, Δ +2.2) · Spirit Resilience (~26′) · Spellbreaker (~39′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Plated Armor (~37′) · Battle Vest (~20′, ⚠ Δ −1.8) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~28′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~33′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~13′). 71% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~16′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~14′).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Xung Động Năng). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~25′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 71% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Charge mua trước đó. 89% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Món tạm: bán khi hết ô (thường quanh ~25′).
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **31.0%** số trận dùng build · thắng **50.9%** (−1.0 so với trung bình các lối) · 13 build, 256,966 trận

Món đặc trưng: **Diviner's Kevlar**, **Cheat Death**

Kỹ năng: `1 1 3 2 1 4 1 3 2 2 3 3 2 4 4` · nâng tối đa 1. Xung Động Năng → 3. Hào Quang Hồi Phục → 2. Hoá Lượng Tử → 4. Hố Đen Trong Tay

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.2), Dispel Magic (Δ −3.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~5′, bán sau) · Sprint Boots (~6′, bán sau) · Extra Stamina (~7′) · Extra Charge (~7′, bán sau) · Mystic Expansion (~12′, phù phép 4) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots, Extra Stamina. Gây sát thương / đẩy lính: Headshot Booster, Extra Charge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Arcane Surge (~11′) · Compress Cooldown (~15′, phù phép 4) · Enchanter's Emblem (~17′) · Duration Extender (~18′, phù phép 4) · Warp Stone (~20′) · Superior Cooldown (~21′, bán sau) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Compress Cooldown (~15′) → Superior Cooldown (~21′) · Extra Stamina (~7′) → Arcane Surge (~11′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Superior Duration (~24′, Δ +1.5) · Diviner's Kevlar (~36′, Δ +3.8) · Witchmail (~37′, Δ +4.2) · Cheat Death (~38′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~18′) → Superior Duration (~24′) · Mystic Expansion (~12′) → Greater Expansion (~24′). Hết 12 ô: bán theo thứ tự Sprint Boots → Extra Charge → Headshot Booster → Superior Cooldown. |
| Món mạnh thay thế | Heroic Aura (~26′, Δ +2.7) · Indomitable (~35′, Δ +2.2) · Siphon Bullets (~36′, Δ +2.4) · Scourge (~40′, Δ +3.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.5) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~30′) · Spellbreaker (~39′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′) · Plated Armor (~37′) · Battle Vest (~15′, ⚠ Δ −1.8) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~26′, Δ +2.3) · Reactive Barrier (~25′, Δ +1.9) · Unstoppable (~32′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~22′).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~9′). 73% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~11′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~22′). 69% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). 91% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 76% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~21′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 62% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Hố Đen Trong Tay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~24′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 76% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~31′). 82% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **9.4%** số trận dùng build · thắng **51.7%** (−0.1 so với trung bình các lối) · 4 build, 77,578 trận

Món đặc trưng: **Opening Rounds**, **Ballistic Enchantment**, **Healing Booster**

Kỹ năng: `1 1 3 3 2 4 4 3 4 3 2 2 1 4 1` · nâng tối đa 3. Hào Quang Hồi Phục → 4. Hố Đen Trong Tay → 1. Xung Động Năng → 2. Hoá Lượng Tử

Đã loại (nhiều build có nhưng thắng kém): Close Quarters (Δ −2.7), Point Blank (Δ −3.7), Transcendent Cooldown (Δ −2.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Stamina (~3′, bán sau) · Arcane Surge (~5′) · Sprint Boots (~6′, bán sau) · Trophy Collector (~7′) · Mystic Expansion (~11′, phù phép 4) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Sprint Boots, Trophy Collector. Gây sát thương / đẩy lính: Arcane Surge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~11′, phù phép 4) · High-Velocity Rounds (~11′) · Duration Extender (~13′, phù phép 4) · Healing Booster (~16′) · Opening Rounds (~17′) · Recharging Rush (~18′) · Warp Stone (~19′) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: High-Velocity Rounds (~11′) → Opening Rounds (~17′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~22′, Δ +1.5) · Greater Expansion (~22′) · Superior Cooldown (~23′, bán sau) · Ballistic Enchantment (~28′, phù phép 4) · Witchmail (~35′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~13′) → Superior Duration (~22′) · Mystic Expansion (~11′) → Greater Expansion (~22′) · Compress Cooldown (~11′) → Superior Cooldown (~23′) · Mystic Expansion (~11′) → Ballistic Enchantment (~28′). Hết 12 ô: bán theo thứ tự Extra Stamina → Sprint Boots → Superior Cooldown. |
| Món mạnh thay thế | Diviner's Kevlar (~36′, Δ +3.8) · Spirit Burn (~36′, Δ +2.5) · Indomitable (~37′, Δ +2.2) · Cheat Death (~40′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spirit Resilience (~31′) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Plated Armor (~37′) · Battle Vest (~16′, ⚠ Δ −1.8) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~29′, Δ +2.3) · Reactive Barrier (~30′, Δ +1.9) · Unstoppable (~33′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~5′). 88% người chơi lối này mua.
- **Arcane Surge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 90% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~7′). 84% người chơi lối này mua.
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
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~31′). 88% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Burst: dồn tối đa sát thương, ít đồ trâu — cần đứng vị trí an toàn.*  
Chiếm **43.8%** số trận dùng build · thắng **48.8%** (+0.3 so với trung bình các lối) · 20 build, 311,459 trận

Kỹ năng: `1 1 2 3 4 4 4 1 4 3 1 3 2 2 3` · nâng tối đa 4. Cú Săn Người → 1. Phát Bắn Tích Tụ → 3. Bẫy Trói Chân → 2. Mưa Tên

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.2), Weapon Shielding (Δ −4.4), Metal Skin (Δ −10.5), Plated Armor (Δ −3.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~2′, phù phép 1) · Extra Charge (~5′) · High-Velocity Rounds (~8′, bán sau) · Extra Spirit (~8′) · Extra Stamina (~15′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: High-Velocity Rounds, Mystic Burst, Extra Charge, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~12′, bán sau) · Mystic Shot (~13′) · Compress Cooldown (~15′, phù phép 4) · Recharging Rush (~17′) · Tankbuster (~19′) · Rapid Recharge (~19′) · Stamina Mastery (~21′) · Reactive Barrier (~22′, Δ +2.0) · Spirit Lifesteal (~36′, Δ +4.5) | Tạo sức mạnh chính cho lối AP Burst, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~5′) → Rapid Recharge (~19′) · Mystic Burst (~2′) → Tankbuster (~19′) · Extra Spirit (~8′) → Improved Spirit (~12′) · Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′) · Mystic Reverb (~32′, phù phép 1, Δ +2.6) · Spirit Burn (~32′) · Indomitable (~38′, Δ +1.9) · Spiritual Overflow (~40′, Δ +3.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~36′) → Spiritual Overflow (~40′) · Reactive Barrier (~22′) → Indomitable (~38′) · Compress Cooldown (~15′) → Superior Cooldown (~26′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Improved Spirit. |
| Món mạnh thay thế | Superior Duration (~35′, Δ +3.9) · Escalating Exposure (~39′, Δ +3.1) · Unstoppable (~45′, Δ +2.6) · Cheat Death (~46′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~42′, Δ +2.1) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Counterspell (~29′) · Spellbreaker (~41′) · Spirit Resilience (~31′, ⚠ Δ −1.9) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~14′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~33′) · Dispel Magic (~29′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phát Bắn Tích Tụ). Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~11′). 63% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~12′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~21′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~27′). 93% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Trâu: thêm máu và kháng để sống lâu, chịu được khi bị lao vào.*  
Chiếm **47.7%** số trận dùng build · thắng **48.4%** (−0.2 so với trung bình các lối) · 15 build, 339,042 trận

Món đặc trưng: **Spellbreaker**, **Compress Cooldown**, **Counterspell**

Kỹ năng: `1 1 2 3 1 2 4 2 4 4 1 4 3 3 3` · nâng tối đa 1. Phát Bắn Tích Tụ → 4. Cú Săn Người → 3. Bẫy Trói Chân → 2. Mưa Tên

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.2), Bullet Resilience (Δ −5.5), Plated Armor (Δ −3.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′) · Extra Charge (~4′) · High-Velocity Rounds (~6′, bán sau) · Extra Spirit (~7′) · Extra Stamina (~15′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: High-Velocity Rounds, Mystic Burst, Extra Charge, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~10′, bán sau) · Compress Cooldown (~12′, phù phép 4) · Enchanter's Emblem (~13′) · Tankbuster (~19′) · Rapid Recharge (~20′) · Stamina Mastery (~21′) · Reactive Barrier (~27′, Δ +2.0) · Debuff Reducer (~34′) | Tạo sức mạnh chính cho lối AP Trâu, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~3′) → Tankbuster (~19′) · Extra Spirit (~7′) → Improved Spirit (~10′) · Extra Charge (~4′) → Rapid Recharge (~20′) · Extra Stamina (~15′) → Stamina Mastery (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~24′) · Counterspell (~28′) · Mystic Reverb (~33′, phù phép 1, Δ +2.6) · Indomitable (~39′, Δ +1.9) · Spellbreaker (~41′) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Reactive Barrier (~27′) → Indomitable (~39′) · Compress Cooldown (~12′) → Superior Cooldown (~24′) · Debuff Reducer (~34′) → Spellbreaker (~41′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Improved Spirit. |
| Món mạnh thay thế | Superior Duration (~34′, Δ +3.9) · Escalating Exposure (~40′, Δ +3.1) · Spiritual Overflow (~42′, Δ +3.6) · Cheat Death (~46′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~32′) · Crippling Headshot (~42′, Δ +2.1) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~31′, ⚠ Δ −1.9) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~20′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~29′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~20′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~9′).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô). 78% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~26′). 97% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **51.2%** số trận dùng build · thắng **49.6%** (+0.9 so với trung bình các lối) · 11 build, 427,346 trận

Món đặc trưng: **Lucky Shot**, **Titanic Magazine**, **Spellslinger**, **Battle Vest**

Kỹ năng: `3 3 1 2 3 1 4 1 1 3 2 2 2 4 4` · nâng tối đa 1. Thùng Thuốc Súng → 3. Tay Súng Cừ Khôi → 2. Bệ Bật Nhảy → 4. Thòng Lọng Phép

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~2′, bán sau) · Extra Charge (~6′) · Extra Health (~8′, bán sau) · Extended Magazine (~13′) · Rapid Rounds (~16′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health. Gây sát thương / đẩy lính: Headshot Booster, Extended Magazine, Rapid Rounds, Extra Charge. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′) · Long Range (~10′) · Rapid Recharge (~15′) · High-Velocity Rounds (~17′) · Swift Striker (~18′) · Sharpshooter (~19′) · Titanic Magazine (~20′) · Bullet Lifesteal (~30′, Δ +4.3) · Weakening Headshot (~31′, Δ +2.0) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~13′) → Titanic Magazine (~20′) · Rapid Rounds (~16′) → Swift Striker (~18′) · Long Range (~10′) → Sharpshooter (~19′) · High-Velocity Rounds (~17′) → Sharpshooter (~19′) · Extra Charge (~6′) → Rapid Recharge (~15′). |
| Sức mạnh cuối trận (20′+) | Burst Fire (~26′, Δ +2.4) · Lucky Shot (~32′) · Crippling Headshot (~35′) · Spellslinger (~36′, Δ +3.3) · Vampiric Burst (~37′, Δ +2.0) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Bullet Lifesteal (~30′) → Vampiric Burst (~37′) · Weakening Headshot (~31′) → Crippling Headshot (~35′) · Rapid Rounds (~16′) → Burst Fire (~26′). Hết 12 ô: bán theo thứ tự Headshot Booster → Extra Health. |
| Món mạnh thay thế | Hollow Point (~27′, Δ +3.3) · Armor Piercer (~39′, Δ +2.6) · Silencer (~39′, Δ +3.6) · Cheat Death (~42′, Δ +4.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~35′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Dispel Magic (~22′) · Debuff Reducer (~31′, Δ +1.6) · Reactive Barrier (~27′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~14′). 87% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~15′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~20′).
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~20′ (nâng cấp không tốn thêm ô). 73% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Burst Fire: giữ lại, nâng lên Burst Fire khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Gun — các lối khác hầu như không mua. 78% người chơi lối này mua.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Sharpshooter: giữ lại, nâng lên Sharpshooter khoảng ~19′ (nâng cấp không tốn thêm ô). 77% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 92% người chơi lối này mua.
- **High-Velocity Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Armor Piercer: giữ lại, nâng lên Armor Piercer khoảng ~39′ (nâng cấp không tốn thêm ô).
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 89% người chơi lối này mua.
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 92% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Extended Magazine mua trước đó. 89% người chơi lối này mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Vampiric Burst: giữ lại, nâng lên Vampiric Burst khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Burst Fire** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Rapid Rounds mua trước đó. Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. 80% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. 80% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +3.3% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Vampiric Burst** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Bullet Lifesteal mua trước đó. Thắng +2.0% so với món cùng giá mua cùng lúc. 61% người chơi lối này mua.
- **Hollow Point** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Armor Piercer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Nâng từ High-Velocity Rounds mua trước đó. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **45.3%** số trận dùng build · thắng **47.7%** (−0.9 so với trung bình các lối) · 21 build, 378,011 trận

Món đặc trưng: **Superior Duration**, **Spirit Burn**, **Improved Spirit**, **Superior Cooldown**

Kỹ năng: `1 1 3 2 1 4 1 2 4 4 4 2 2 3 3` · nâng tối đa 1. Thùng Thuốc Súng → 4. Thòng Lọng Phép → 2. Bệ Bật Nhảy → 3. Tay Súng Cừ Khôi

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −4.0), Transcendent Cooldown (Δ −2.3), Healbane (Δ −2.5), Cursed Relic (Δ −3.3), Slowing Hex (Δ −2.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Headshot Booster (~6′, bán sau) · High-Velocity Rounds (~7′, bán sau) · Extra Spirit (~8′) · Extra Stamina (~13′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: Headshot Booster, High-Velocity Rounds, Extra Charge, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~11′, ⚠ Δ −1.8, bán sau) · Rapid Recharge (~12′) · Rapid Rounds (~14′) · Recharging Rush (~14′) · Extended Magazine (~16′) · Swift Striker (~17′) · Titanic Magazine (~19′) · Stamina Mastery (~22′) · Duration Extender (~23′, phù phép 1) · Compress Cooldown (~24′, phù phép 4) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~4′) → Rapid Recharge (~12′) · Extra Stamina (~13′) → Stamina Mastery (~22′) · Extended Magazine (~16′) → Titanic Magazine (~19′) · Rapid Rounds (~14′) → Swift Striker (~17′) · Extra Spirit (~8′) → Improved Spirit (~11′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +1.9) · Superior Cooldown (~28′, Δ +1.9) · Spirit Burn (~34′) · Diviner's Kevlar (~39′, Δ +4.2) · Cheat Death (~43′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~23′) → Superior Duration (~26′) · Compress Cooldown (~24′) → Superior Cooldown (~28′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Headshot Booster → Improved Spirit. |
| Món mạnh thay thế | Hollow Point (~25′, Δ +3.3) · Spellslinger (~35′, Δ +3.3) · Magic Carpet (~36′, Δ +2.3) · Spiritual Overflow (~41′, Δ +2.8) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~34′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~31′) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~8′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~30′, Δ +1.6) · Reactive Barrier (~28′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~12′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~22′).
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~17′).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~11′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~22′ (nâng cấp không tốn thêm ô). 66% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 63% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 94% người chơi lối này mua.
- **Rapid Rounds** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~17′ (nâng cấp không tốn thêm ô).
- **Recharging Rush** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 86% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~19′ (nâng cấp không tốn thêm ô).
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 79% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Thùng Thuốc Súng). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Thòng Lọng Phép). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~28′ (nâng cấp không tốn thêm ô).
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Duration Extender mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Compress Cooldown mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 63% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối AP — các lối khác hầu như không mua. 72% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Hollow Point** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Spellslinger** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Magic Carpet** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Ivy

Thắng chung **51.5%** (hạng 13/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **54.8%** số trận dùng build · thắng **52.4%** (+0.1 so với trung bình các lối) · 22 build, 386,263 trận

Món đặc trưng: **Superior Duration**, **Mystic Vulnerability**, **Diviner's Kevlar**, **Slowing Hex**

Kỹ năng: `1 1 3 3 2 3 4 2 1 2 4 4 4 3 1` · nâng tối đa 4. Tiếp Viện Không Quân → 3. Hóa Đá → 1. Gai Trói → 2. Liên Kết Dây Leo

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −2.1), Rebuttal (Δ −2.2), Capacitor (Δ −3.0), Knockdown (Δ −3.9), Disarming Hex (Δ −5.6), Counterspell (Δ −2.7), Bullet Resilience (Δ −4.5), Cursed Relic (Δ −6.4), Spirit Shielding (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′, bán sau) · Extra Regen (~6′, ⚠ Δ −1.6) · Titanic Magazine (~7′) · Extra Charge (~9′, bán sau) · Mystic Expansion (~12′, phù phép 1) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen. Gây sát thương / đẩy lính: Extended Magazine, Titanic Magazine, Extra Charge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′, bán sau) · Extra Spirit (~14′, Δ +1.6) · Healbane (~17′) · Slowing Hex (~18′, bán sau) · Improved Spirit (~19′, bán sau) · Mystic Slow (~20′, bán sau) · Duration Extender (~21′, Δ +2.1) · Mystic Vulnerability (~22′, Δ +2.3, bán sau) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~14′) → Improved Spirit (~19′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~25′, Δ +1.5) · Superior Duration (~27′, Δ +3.5) · Diviner's Kevlar (~33′, Δ +6.8) · Spirit Burn (~35′, Δ +5.4) · Scourge (~36′, Δ +6.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~21′) → Superior Duration (~27′) · Mystic Expansion (~12′) → Greater Expansion (~25′). Hết 12 ô: bán theo thứ tự Extended Magazine → Tesla Bullets → Extra Charge → Slowing Hex → Mystic Vulnerability → Improved Spirit → Mystic Slow. |
| Món mạnh thay thế | Torment Pulse (~18′, Δ +3.6) · Silencer (~35′, Δ +2.8) · Mystic Reverb (~37′, phù phép 1, Δ +4.7) · Refresher (~39′, Δ +3.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~35′, Δ +2.9) · Toxic Bullets (~27′) · Decay (~15′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~36′, Δ +3.0) · Spirit Resilience (~25′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~13′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Divine Barrier (~34′) · Dispel Magic (~24′) · Reactive Barrier (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~7′). 66% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 70% người chơi lối này mua.
- **Titanic Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 82% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~22′).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Gai Trói). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~25′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 88% người chơi lối này mua.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~19′). 83% người chơi lối này mua.
- **Extra Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~19′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 88% người chơi lối này mua.
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~30′). 97% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 75% người chơi lối này mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~33′). 88% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~27′ (nâng cấp không tốn thêm ô). Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~30′). Thắng +2.3% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 97% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Duration Extender mua trước đó. Thắng +3.5% so với món cùng giá mua cùng lúc. 73% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +6.8% so với món cùng giá mua cùng lúc. 65% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +6.5% so với món cùng giá mua cùng lúc.
- **Torment Pulse** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Gai Trói). Thắng +4.7% so với món cùng giá mua cùng lúc.
- **Refresher** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Decay** (Chống hồi máu): Khắc chế hồi máu: giảm 55% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.0% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 78% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 80% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 61% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **32.6%** số trận dùng build · thắng **52.2%** (−0.0 so với trung bình các lối) · 11 build, 229,899 trận

Món đặc trưng: **Swift Striker**, **Battle Vest**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Bullet Resilience (Δ −4.5), Plated Armor (Δ −5.3), Unstoppable (Δ −3.0), Metal Skin (Δ −11.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′, bán sau) · Titanic Magazine (~7′) · Extra Health (~11′, bán sau) · Sprint Boots (~11′, bán sau) · Rapid Rounds (~15′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health, Sprint Boots. Gây sát thương / đẩy lính: Extended Magazine, Titanic Magazine, Rapid Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′, bán sau) · Battle Vest (~13′) · Active Reload (~15′) · Swift Striker (~18′) · Bullet Lifesteal (~19′, bán sau) · Healing Booster (~19′) · Bullet Resist Shredder (~19′) · Weakening Headshot (~27′, Δ +3.2) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Rapid Rounds (~15′) → Swift Striker (~18′). |
| Sức mạnh cuối trận (20′+) | Healing Tempo (~30′) · Siphon Bullets (~30′) · Blood Tribute (~31′, Δ +4.8) · Crippling Headshot (~35′, Δ +2.9) · Silencer (~35′, Δ +2.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Weakening Headshot (~27′) → Crippling Headshot (~35′) · Healing Booster (~19′) → Healing Tempo (~30′). Hết 12 ô: bán theo thứ tự Extended Magazine → Sprint Boots → Tesla Bullets → Extra Health → Bullet Lifesteal. |
| Món mạnh thay thế | Superior Duration (~27′, Δ +3.5) · Spirit Burn (~35′, Δ +5.4) · Witchmail (~36′, Δ +3.0) · Frenzy (~40′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Inhibitor (~34′) · Healbane (~17′) · Toxic Bullets (~27′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~25′) · Spellbreaker (~35′, ⚠ Δ −1.9) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~24′) · Debuff Reducer (~28′) · Divine Barrier (~34′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~7′). 99% người chơi lối này mua.
- **Titanic Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 98% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~28′). 75% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~14′).
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~18′ (nâng cấp không tốn thêm ô). 62% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~19′). 98% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 84% người chơi lối này mua.
- **Active Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 95% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Rapid Rounds mua trước đó. 94% người chơi lối này mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món tạm: bán khi hết ô (thường quanh ~28′). 93% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Healing Tempo: giữ lại, nâng lên Healing Tempo khoảng ~30′ (nâng cấp không tốn thêm ô). 68% người chơi lối này mua.
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 98% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Healing Tempo** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Healing Booster mua trước đó. 100% người chơi lối này mua.
- **Siphon Bullets** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. 98% người chơi lối này mua.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +2.8% so với món cùng giá mua cùng lúc. 68% người chơi lối này mua.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Món mạnh thay thế): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.0% so với món cùng giá mua cùng lúc.
- **Frenzy** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 63% người chơi lối này mua.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 63% người chơi lối này mua.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 68% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 98% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 86% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 100% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 95% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 3. Build Gun · Xả đạn

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **11.6%** số trận dùng build · thắng **51.6%** (−0.6 so với trung bình các lối) · 5 build, 81,474 trận

Món đặc trưng: **Spellslinger**, **Weakening Headshot**, **Silencer**

Kỹ năng: `3 3 1 2 3 4 4 2 2 2 3 4 4 1 1` · nâng tối đa 2. Liên Kết Dây Leo → 3. Hóa Đá → 4. Tiếp Viện Không Quân → 1. Gai Trói

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.0), Plated Armor (Δ −5.3), Rebuttal (Δ −2.2), Fury Trance (Δ −6.2), Return Fire (Δ −5.3), Vampiric Burst (Δ −4.0), Sharpshooter (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extended Magazine (~3′, bán sau) · Titanic Magazine (~7′) · Extra Health (~11′, bán sau) · Sprint Boots (~11′, bán sau) · Mystic Expansion (~12′, phù phép 2, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health, Sprint Boots. Gây sát thương / đẩy lính: Extended Magazine, Titanic Magazine, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Tesla Bullets (~11′, bán sau) · Active Reload (~15′) · Healbane (~17′) · Bullet Lifesteal (~19′, bán sau) · Healing Booster (~19′, bán sau) · Bullet Resist Shredder (~19′) · Weakening Headshot (~27′, Δ +3.2) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~31′, Δ +4.8) · Transcendent Cooldown (~33′) · Crippling Headshot (~35′, Δ +2.9) · Silencer (~35′, Δ +2.8) · Spellslinger (~36′, Δ +2.9) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Superior Cooldown (~26′) → Transcendent Cooldown (~33′) · Weakening Headshot (~27′) → Crippling Headshot (~35′). Hết 12 ô: bán theo thứ tự Extended Magazine → Sprint Boots → Tesla Bullets → Mystic Expansion → Extra Health → Bullet Lifesteal → Healing Booster. |
| Món mạnh thay thế | Heroic Aura (~25′, Δ +2.3) · Superior Cooldown (~26′, Δ +2.1) · Lucky Shot (~35′, Δ +2.6) · Witchmail (~36′, Δ +3.0) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~35′, Δ +5.4) · Inhibitor (~34′) · Toxic Bullets (~27′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~37′) · Spirit Resilience (~25′) · Spellbreaker (~35′, ⚠ Δ −1.9) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~13′) · Juggernaut (~36′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~28′) · Divine Barrier (~34′) · Dispel Magic (~24′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~7′). 93% người chơi lối này mua.
- **Titanic Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~14′).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 2 (Liên Kết Dây Leo). Món tạm: bán khi hết ô (thường quanh ~25′).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 100% người chơi lối này mua.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~19′). 100% người chơi lối này mua.
- **Active Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 94% người chơi lối này mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món tạm: bán khi hết ô (thường quanh ~28′). 87% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món tạm: bán khi hết ô (thường quanh ~29′).
- **Bullet Resist Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 100% người chơi lối này mua.
- **Weakening Headshot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Mảnh của Crippling Headshot: giữ lại, nâng lên Crippling Headshot khoảng ~35′ (nâng cấp không tốn thêm ô). Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Blood Tribute** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Transcendent Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Superior Cooldown mua trước đó. 97% người chơi lối này mua.
- **Crippling Headshot** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Nâng từ Weakening Headshot mua trước đó. Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Silencer** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +2.8% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spellslinger** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Thắng +2.9% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Heroic Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Mảnh của Transcendent Cooldown: giữ lại, nâng lên Transcendent Cooldown khoảng ~33′ (nâng cấp không tốn thêm ô). Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Lucky Shot** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +2.6% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.0% so với món cùng giá mua cùng lúc.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +5.4% so với món cùng giá mua cùng lúc.
- **Inhibitor** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 93% người chơi lối này mua.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Kelvin

Thắng chung **55.3%** (hạng 5/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **74.7%** số trận dùng build · thắng **56.3%** (−0.2 so với trung bình các lối) · 35 build, 429,683 trận

Món đặc trưng: **Mystic Reverb**, **Compress Cooldown**, **Witchmail**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Monster Rounds (Δ −2.9), Rescue Beam (Δ −3.4), Metal Skin (Δ −12.7), Counterspell (Δ −4.5), Dispel Magic (Δ −2.8), Slowing Hex (Δ −2.0), Knockdown (Δ −7.6), Disarming Hex (Δ −12.4), Divine Barrier (Δ −2.8), Cursed Relic (Δ −7.4), Bullet Resilience (Δ −7.6), Spirit Resilience (Δ −4.7), Plated Armor (Δ −5.0), Suppressor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′, bán sau) · Extra Regen (~4′, ⚠ Δ −1.7, bán sau) · Extra Spirit (~5′, bán sau) · Sprint Boots (~8′) · Mystic Expansion (~13′, phù phép 3, Δ +1.5) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Sprint Boots. Gây sát thương / đẩy lính: Extra Charge, Extra Spirit, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~11′) · Healbane (~16′) · Mystic Vulnerability (~18′, bán sau) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Compress Cooldown (~20′, phù phép 2, bán sau) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′) · Superior Duration (~26′, Δ +2.1) · Spirit Burn (~32′, Δ +2.8) · Mystic Reverb (~35′, phù phép 1, Δ +5.3) · Witchmail (~38′, Δ +5.0) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~20′) → Superior Duration (~26′) · Mystic Expansion (~13′) → Greater Expansion (~26′). Hết 12 ô: bán theo thứ tự Extra Spirit → Extra Charge → Compress Cooldown → Mystic Vulnerability → Extra Regen. |
| Món mạnh thay thế | Infuser (~36′, Δ +2.3) · Indomitable (~37′, Δ +3.7) · Scourge (~39′, Δ +4.3) · Cheat Death (~44′, Δ +3.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~8′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~28′, Δ +2.2) · Unstoppable (~40′) · Debuff Reducer (~30′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~21′). 95% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′). 98% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Trophy Collector: giữ lại, nâng lên Trophy Collector khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 3 (Tia Bắc Cực). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc. 70% người chơi lối này mua.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 82% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 91% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 96% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~27′). 77% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Tia Bắc Cực). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc. 72% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 2 (Tạo Đường Băng). Món tạm: bán khi hết ô (thường quanh ~24′). 76% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 100% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.1% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.8% so với món cùng giá mua cùng lúc. 90% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 1 (Lựu Đạn Băng). Thắng +5.3% so với món cùng giá mua cùng lúc. 65% người chơi lối này mua.
- **Witchmail** (Sức mạnh cuối trận (20′+)): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +5.0% so với món cùng giá mua cùng lúc.
- **Infuser** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Indomitable** (Món mạnh thay thế): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Reactive Barrier mua trước đó. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.3% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 61% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Mảnh của Indomitable: giữ lại, nâng lên Indomitable khoảng ~37′ (nâng cấp không tốn thêm ô). Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **17.8%** số trận dùng build · thắng **57.0%** (+0.6 so với trung bình các lối) · 3 build, 102,418 trận

Món đặc trưng: **Torment Pulse**, **Scourge**

Kỹ năng: `1 1 3 2 1 3 4 2 2 1 3 3 2 4 4` · nâng tối đa 1. Lựu Đạn Băng → 3. Tia Bắc Cực → 2. Tạo Đường Băng → 4. Lãnh Địa Băng Giá

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.1), Dispel Magic (Δ −2.8), Counterspell (Δ −4.5), Spirit Resilience (Δ −4.7), Bullet Resilience (Δ −7.6), Metal Skin (Δ −12.7), Divine Barrier (Δ −2.8), Plated Armor (Δ −5.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′, bán sau) · Extra Regen (~4′, ⚠ Δ −1.7, bán sau) · Extra Spirit (~5′, bán sau) · Sprint Boots (~8′) · Mystic Burst (~10′, bán sau) · Mystic Expansion (~13′, phù phép 3, Δ +1.5) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Sprint Boots. Gây sát thương / đẩy lính: Extra Charge, Extra Spirit, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Enchanter's Emblem (~11′) · Torment Pulse (~16′) · Healbane (~16′) · Mystic Vulnerability (~18′, bán sau) · Duration Extender (~20′, phù phép 3, Δ +1.6) · Compress Cooldown (~20′, phù phép 4) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~24′) · Greater Expansion (~26′) · Superior Duration (~26′, Δ +2.1) · Spirit Burn (~32′, Δ +2.8) · Scourge (~39′, Δ +4.3) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~20′) → Superior Duration (~26′) · Mystic Expansion (~13′) → Greater Expansion (~26′) · Compress Cooldown (~20′) → Superior Cooldown (~24′). Hết 12 ô: bán theo thứ tự Extra Spirit → Extra Charge → Mystic Burst → Mystic Vulnerability → Extra Regen. |
| Món mạnh thay thế | Mystic Reverb (~35′, phù phép 3, Δ +5.3) · Infuser (~36′, Δ +2.3) · Witchmail (~38′, Δ +5.0) · Diviner's Kevlar (~39′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Indomitable (~37′, Δ +3.7) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~8′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~40′) · Debuff Reducer (~30′) · Reactive Barrier (~28′, Δ +2.2) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~21′). 100% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 79% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′). 100% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Trophy Collector: giữ lại, nâng lên Trophy Collector khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~24′). 98% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 3 (Tia Bắc Cực). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 98% người chơi lối này mua.
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~27′). 100% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Tia Bắc Cực). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Lãnh Địa Băng Giá). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~24′ (nâng cấp không tốn thêm ô).
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. 100% người chơi lối này mua.
- **Greater Expansion** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Expansion mua trước đó. 100% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. Thắng +2.1% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +2.8% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +4.3% so với món cùng giá mua cùng lúc. 77% người chơi lối này mua.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 3 (Tia Bắc Cực). Thắng +5.3% so với món cùng giá mua cùng lúc.
- **Infuser** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +5.0% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +4.2% so với món cùng giá mua cùng lúc.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.7% so với món cùng giá mua cùng lúc.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 77% người chơi lối này mua.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Battle Vest** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 98% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 77% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Thắng +2.2% so với món cùng giá mua cùng lúc.

</details>

## Lash

Thắng chung **51.5%** (hạng 12/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **78.0%** số trận dùng build · thắng **51.0%** (−0.4 so với trung bình các lối) · 32 build, 955,919 trận

Món đặc trưng: **Compress Cooldown**, **Majestic Leap**

Kỹ năng: `3 3 1 2 3 1 4 2 1 1 4 4 4 3 2` · nâng tối đa 1. Đạp Xuống Đất → 4. Cú Quật Tử Thần → 3. Quất Roi → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Spirit Shielding (Δ −2.5), Bullet Resilience (Δ −4.8), Refresher (Δ −3.4), Transcendent Cooldown (Δ −2.0), Rebuttal (Δ −2.6), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Headshot Booster (~3′, bán sau) · Mystic Burst (~4′) · Extra Spirit (~5′) · Extra Charge (~8′) · Mystic Expansion (~13′, phù phép 4) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: Headshot Booster, Mystic Burst, Extra Spirit, Extra Charge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~10′, bán sau) · Extra Stamina (~12′) · Enchanter's Emblem (~15′) · Tankbuster (~19′) · Stamina Mastery (~20′) · Compress Cooldown (~20′, phù phép 4, bán sau) · Majestic Leap (~21′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Stamina (~12′) → Stamina Mastery (~20′) · Mystic Burst (~4′) → Tankbuster (~19′) · Extra Spirit (~5′) → Improved Spirit (~10′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~24′) · Magic Carpet (~32′, Δ +7.6) · Spirit Burn (~32′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +3.7) · Silencer (~38′, Δ +6.7) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~13′) → Greater Expansion (~24′). Hết 12 ô: bán theo thứ tự Headshot Booster → Compress Cooldown → Improved Spirit. |
| Món mạnh thay thế | Crippling Headshot (~35′, Δ +4.6) · Lucky Shot (~37′, Δ +4.9) · Spellslinger (~37′, Δ +9.5) · Diviner's Kevlar (~42′, Δ +4.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~16′) · Toxic Bullets (~27′, ⚠ Δ −1.9) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~40′, Δ +3.9) · Indomitable (~36′, Δ +2.1) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~16′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Divine Barrier (~40′, Δ +3.3) · Unstoppable (~36′) · Debuff Reducer (~29′, Δ +2.9) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Headshot Booster** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~20′). 89% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 91% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 91% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~28′). 84% người chơi lối này mua.
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~20′ (nâng cấp không tốn thêm ô). 76% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 78% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 91% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 99% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần). Món tạm: bán khi hết ô (thường quanh ~24′).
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **19.2%** số trận dùng build · thắng **53.2%** (+1.8 so với trung bình các lối) · 4 build, 234,749 trận

Món đặc trưng: **Indomitable**, **Divine Barrier**, **Magic Carpet**, **Healbane**

Kỹ năng: `1 1 3 3 2 3 4 1 1 3 2 4 4 4 2` · nâng tối đa 1. Đạp Xuống Đất → 3. Quất Roi → 4. Cú Quật Tử Thần → 2. Móc Kéo

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −2.8), Refresher (Δ −3.4), Bullet Resilience (Δ −4.8), Plated Armor (Δ −4.1), Metal Skin (Δ −10.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Extra Spirit (~5′) · Extra Charge (~8′) · Extra Stamina (~12′) · Mystic Expansion (~13′, phù phép 4, bán sau) · Grit (~17′, Δ +1.8, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Grit. Gây sát thương / đẩy lính: Mystic Burst, Extra Spirit, Extra Charge, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~8′, phù phép 3) · Improved Spirit (~10′, bán sau) · Enchanter's Emblem (~15′) · Healbane (~16′) · Tankbuster (~19′) · Stamina Mastery (~20′) · Reactive Barrier (~25′) · Guardian Ward (~25′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extra Stamina (~12′) → Stamina Mastery (~20′) · Mystic Burst (~4′) → Tankbuster (~19′) · Extra Spirit (~5′) → Improved Spirit (~10′). |
| Sức mạnh cuối trận (20′+) | Magic Carpet (~32′, Δ +7.6) · Spirit Burn (~32′, Δ +2.5) · Mystic Reverb (~32′, phù phép 1, Δ +3.7) · Indomitable (~36′, Δ +2.1) · Divine Barrier (~40′, Δ +3.3) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Guardian Ward (~25′) → Divine Barrier (~40′) · Reactive Barrier (~25′) → Indomitable (~36′). Hết 12 ô: bán theo thứ tự Grit → Mystic Expansion → Improved Spirit. |
| Món mạnh thay thế | Crippling Headshot (~35′, Δ +4.6) · Spiritual Overflow (~39′, Δ +3.6) · Witchmail (~40′, Δ +3.9) · Diviner's Kevlar (~42′, Δ +4.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~28′) · Spirit Resilience (~31′, ⚠ Δ −1.7) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Unstoppable (~36′) · Debuff Reducer (~29′, Δ +2.9) · Dispel Magic (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. 99% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~20′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 4 (Cú Quật Tử Thần). Món tạm: bán khi hết ô (thường quanh ~24′). 88% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~22′). Thắng +1.8% so với món cùng giá mua cùng lúc. 87% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Quất Roi). 88% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **81.6%** số trận dùng build · thắng **52.5%** (+0.8 so với trung bình các lối) · 27 build, 391,038 trận

Món đặc trưng: **Superior Cooldown**, **Mystic Vulnerability**, **Greater Expansion**, **Compress Cooldown**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

Đã loại (nhiều build có nhưng thắng kém): Spirit Resilience (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~5′) · Intensifying Magazine (~7′, ⚠ Δ −1.8) · Extra Stamina (~10′, bán sau) · Mystic Expansion (~11′, phù phép 1, Δ +1.7) · Extra Spirit (~11′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: Intensifying Magazine, Extra Charge, Mystic Expansion, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Compress Cooldown (~16′, phù phép 4) · Mystic Vulnerability (~16′, bán sau) · Mystic Slow (~17′, Δ +1.8) · Healbane (~17′) · Heroic Aura (~19′, Δ +2.0) · Rapid Recharge (~21′) · Duration Extender (~24′, phù phép 4, Δ +2.8) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~5′) → Rapid Recharge (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~23′, bán sau) · Greater Expansion (~24′, Δ +1.6) · Superior Duration (~28′, Δ +3.2) · Spirit Burn (~34′, Δ +3.7) · Lightning Scroll (~34′, Δ +1.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~11′) → Greater Expansion (~24′) · Compress Cooldown (~16′) → Superior Cooldown (~23′) · Duration Extender (~24′) → Superior Duration (~28′) · Mystic Slow (~17′) → Lightning Scroll (~34′). Hết 12 ô: bán theo thứ tự Extra Spirit → Extra Stamina → Mystic Vulnerability → Monster Rounds → Superior Cooldown. |
| Món mạnh thay thế | Unstoppable (~36′, Δ +2.5) · Indomitable (~36′, Δ +2.9) · Refresher (~39′, Δ +3.7) · Ethereal Shift (~42′, Δ +3.4) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~35′, ⚠ Δ −1.5) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~38′, Δ +1.9) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.4) · Reactive Barrier (~24′, Δ +2.4) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~21′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Intensifying Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Lưu ý: thắng −1.8% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~17′). 71% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Trụ Súng Tí Hon). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~24′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~15′).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~28′). 62% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 86% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Phù phép vào kỹ năng 4 (Loạt Pháo Oanh Tạc). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~23′ (nâng cấp không tốn thêm ô). 86% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~27′). 98% người chơi lối này mua.
- **Mystic Slow** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Lightning Scroll: giữ lại, nâng lên Lightning Scroll khoảng ~34′ (nâng cấp không tốn thêm ô). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 86% người chơi lối này mua.
- **Heroic Aura** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Thắng +2.0% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 79% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Loạt Pháo Oanh Tạc). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~28′ (nâng cấp không tốn thêm ô). Thắng +2.8% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **8.9%** số trận dùng build · thắng **46.8%** (−4.8 so với trung bình các lối) · 4 build, 42,647 trận

Món đặc trưng: **Crippling Headshot**, **Enduring Speed**, **Bullet Resist Shredder**, **Weakening Headshot**

Kỹ năng: `3 2 1 1 1 3 4 3 3 2 2 2 1 4 4` · nâng tối đa 3. Dựng Tường Tâm Linh → 2. Trụ Y Tế → 1. Trụ Súng Tí Hon → 4. Loạt Pháo Oanh Tạc

Đã loại (nhiều build có nhưng thắng kém): Extended Magazine (Δ −4.6), Rapid Rounds (Δ −3.7), Swift Striker (Δ −4.7), Quicksilver Reload (Δ −3.0), Battle Vest (Δ −4.0), Fleetfoot (Δ −3.1), Bullet Lifesteal (Δ −4.9), Vampiric Burst (Δ −5.7), Split Shot (Δ −2.7), Mercurial Magnum (Δ −3.2), Spirit Resilience (Δ −2.7), Escalating Resilience (Δ −3.4), Slowing Hex (Δ −3.7), Slowing Bullets (Δ −6.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Intensifying Magazine (~7′, ⚠ Δ −1.8) · Extra Stamina (~10′) · Sprint Boots (~10′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Sprint Boots. Gây sát thương / đẩy lính: Intensifying Magazine. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enduring Speed (~17′) · Heroic Aura (~19′, Δ +2.0) · Bullet Resist Shredder (~20′) · Healing Booster (~21′) · Weakening Headshot (~25′) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~10′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Stamina Mastery (~25′, Δ +1.9) · Warp Stone (~26′) · Blood Tribute (~26′) · Healing Tempo (~34′) · Crippling Headshot (~35′, ⚠ Δ −1.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Weakening Headshot (~25′) → Crippling Headshot (~35′) · Healing Booster (~21′) → Healing Tempo (~34′) · Extra Stamina (~10′) → Stamina Mastery (~25′). Hết 12 ô: bán theo thứ tự Monster Rounds. |
| Món mạnh thay thế | Unstoppable (~36′, Δ +2.5) · Indomitable (~36′, Δ +2.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~34′, Δ +3.7) · Healbane (~17′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng đạn | Juggernaut (~37′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.4) · Reactive Barrier (~24′, Δ +2.4) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Burst: dồn tối đa sát thương, ít đồ trâu — cần đứng vị trí an toàn.*  
Chiếm **47.0%** số trận dùng build · thắng **44.9%** (−0.0 so với trung bình các lối) · 20 build, 632,973 trận

Kỹ năng: `3 1 1 2 1 3 4 3 1 2 2 2 3 4 4` · nâng tối đa 1. Dù Khai Huyền Kết Liễu → 2. Biến Ảnh Đàn Dơi → 3. Nụ Hôn Ma Cà Rồng → 4. Huyết Dạ Câm Lặng

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Mystic Expansion (~9′, phù phép 1, bán sau) · Extra Stamina (~10′) · Grit (~11′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Grit. Gây sát thương / đẩy lính: Extra Spirit, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Quicksilver Reload (~8′, phù phép 1) · Improved Spirit (~9′, bán sau) · Stamina Mastery (~17′) · Tankbuster (~18′) · Spirit Shredder (~18′, bán sau) · Reactive Barrier (~21′) · Compress Cooldown (~22′, phù phép 2) | Tạo sức mạnh chính cho lối AP Burst, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~4′) → Tankbuster (~18′) · Extra Spirit (~2′) → Improved Spirit (~9′) · Extra Stamina (~10′) → Stamina Mastery (~17′) · Grit (~11′) → Reactive Barrier (~21′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, bán sau) · Spirit Burn (~29′) · Ethereal Shift (~36′, Δ +4.1) · Cheat Death (~38′, Δ +6.1) · Diviner's Kevlar (~39′, Δ +5.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~22′) → Superior Cooldown (~26′). Hết 12 ô: bán theo thứ tự Spirit Shredder → Improved Spirit → Mystic Expansion → Superior Cooldown. |
| Món mạnh thay thế | Spiritual Overflow (~36′, Δ +3.0) · Crippling Headshot (~39′, Δ +3.3) · Siphon Bullets (~40′, Δ +3.1) · Spellslinger (~41′, Δ +6.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~25′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~37′) · Spirit Shielding (~18′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Dispel Magic (~18′) · Debuff Reducer (~30′, Δ +1.7) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~9′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). Món tạm: bán khi hết ô (thường quanh ~28′). 98% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~17′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). 89% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~25′). 90% người chơi lối này mua.
- **Stamina Mastery** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Stamina mua trước đó. 90% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~24′). 82% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Biến Ảnh Đàn Dơi). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Trâu: thêm máu và kháng để sống lâu, chịu được khi bị lao vào.*  
Chiếm **47.5%** số trận dùng build · thắng **45.2%** (+0.2 so với trung bình các lối) · 14 build, 640,502 trận

Món đặc trưng: **Spellbreaker**, **Debuff Reducer**, **Dispel Magic**, **Diviner's Kevlar**

Kỹ năng: `3 1 1 2 1 3 4 3 1 2 2 2 3 4 4` · nâng tối đa 1. Dù Khai Huyền Kết Liễu → 2. Biến Ảnh Đàn Dơi → 3. Nụ Hôn Ma Cà Rồng → 4. Huyết Dạ Câm Lặng

Đã loại (nhiều build có nhưng thắng kém): Cold Front (Δ −2.0), Healbane (Δ −3.4), Bullet Resilience (Δ −5.2), Spirit Resilience (Δ −2.4), Plated Armor (Δ −6.0), Weapon Shielding (Δ −2.0), Boundless Spirit (Δ −3.0), Slowing Hex (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~2′) · Mystic Burst (~4′) · Mystic Expansion (~9′, phù phép 1, bán sau) · Extra Stamina (~10′, bán sau) · Grit (~11′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Grit. Gây sát thương / đẩy lính: Extra Spirit, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~9′, bán sau) · Tankbuster (~18′) · Spirit Shredder (~18′, bán sau) · Spirit Shielding (~18′) · Dispel Magic (~18′) · Reactive Barrier (~21′) · Spirit Lifesteal (~25′, Δ +2.0) · Debuff Reducer (~30′, Δ +1.7) | Tạo sức mạnh chính cho lối AP Trâu, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~4′) → Tankbuster (~18′) · Grit (~11′) → Reactive Barrier (~21′) · Grit (~11′) → Spirit Shielding (~18′) · Extra Spirit (~2′) → Improved Spirit (~9′). |
| Sức mạnh cuối trận (20′+) | Ethereal Shift (~36′, Δ +4.1) · Spiritual Overflow (~36′, Δ +3.0) · Spellbreaker (~37′) · Cheat Death (~38′, Δ +6.1) · Diviner's Kevlar (~39′, Δ +5.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′) · Debuff Reducer (~30′) → Spellbreaker (~37′). Hết 12 ô: bán theo thứ tự Extra Stamina → Spirit Shredder → Improved Spirit → Mystic Expansion. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +2.6) · Crippling Headshot (~39′, Δ +3.3) · Siphon Bullets (~40′, Δ +3.1) · Silencer (~42′, Δ +3.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~29′) · Toxic Bullets (~25′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~36′) · Counterspell (~27′) · Witchmail (~40′, Δ +2.5) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Divine Barrier (~41′, Δ +1.7) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~9′ (nâng cấp không tốn thêm ô). 74% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~18′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Dù Khai Huyền Kết Liễu). Món tạm: bán khi hết ô (thường quanh ~28′). 70% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~17′). 74% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~18′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~25′). 74% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Spirit Shredder** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~24′). 96% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **37.2%** số trận dùng build · thắng **43.2%** (−0.6 so với trung bình các lối) · 20 build, 155,123 trận

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Metal Skin (Δ −10.0), Unstoppable (Δ −4.3), Spirit Shielding (Δ −2.7), Plated Armor (Δ −4.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: Mystic Regeneration. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3) · Mystic Vulnerability (~15′, bán sau) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Weakening Headshot (~31′, Δ +5.1) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Diviner's Kevlar (~34′, Δ +6.2) · Inhibitor (~35′, Δ +2.7) · Silencer (~38′, Δ +4.4) · Crippling Headshot (~40′, Δ +4.3) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~13′) → Superior Cooldown (~25′) · Weakening Headshot (~31′) → Crippling Headshot (~40′). Hết 12 ô: bán theo thứ tự Mystic Vulnerability → Monster Rounds → Mystic Regeneration. |
| Món mạnh thay thế | Echo Shard (~35′, phù phép 2, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Glass Cannon (~38′, Δ +2.5) · Siphon Bullets (~38′, Δ +3.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.3) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~38′) · Counterspell (~22′) · Spirit Resilience (~28′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Divine Barrier (~38′) · Reactive Barrier (~26′) · Debuff Reducer (~25′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~30′). 95% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 63% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 85% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~28′). 82% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **30.8%** số trận dùng build · thắng **43.5%** (−0.3 so với trung bình các lối) · 3 build, 128,387 trận

Món đặc trưng: **Diviner's Kevlar**

Kỹ năng: `3 3 1 2 3 4 3 4 4 2 2 2 1 1 1` · nâng tối đa 3. Dấu Ấn Thần Đèn → 2. Lốc Cát → 1. Bọ Hung Lửa → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4), Unstoppable (Δ −4.3), Plated Armor (Δ −4.4), Metal Skin (Δ −10.0), Spirit Shielding (Δ −2.7), Disarming Hex (Δ −4.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′, bán sau) · Rusted Barrel (~7′, ⚠ Δ −1.9, bán sau) · Opening Rounds (~8′) · Extra Stamina (~12′, bán sau) · Grit (~20′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina, Grit. Gây sát thương / đẩy lính: Opening Rounds, Mystic Regeneration, Rusted Barrel. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Suppressor (~9′) · Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3, bán sau) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Spirit Lifesteal (~25′, Δ +1.8) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~34′, Δ +6.2) · Inhibitor (~35′, Δ +2.7) · Spiritual Overflow (~36′, Δ +2.9) · Silencer (~38′, Δ +4.4) · Siphon Bullets (~38′, Δ +3.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′). Hết 12 ô: bán theo thứ tự Extra Stamina → Grit → Compress Cooldown → Rusted Barrel → Monster Rounds → Mystic Regeneration. |
| Món mạnh thay thế | Witchmail (~36′, Δ +2.8) · Crippling Headshot (~40′, Δ +4.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~38′, Δ +2.3) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~38′) · Spirit Resilience (~28′) · Counterspell (~22′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~25′) · Divine Barrier (~38′) · Reactive Barrier (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~30′). 100% người chơi lối này mua.
- **Rusted Barrel** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~25′). Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~18′).
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~23′).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 85% người chơi lối này mua.
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 100% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). Món tạm: bán khi hết ô (thường quanh ~25′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **28.6%** số trận dùng build · thắng **44.8%** (+0.9 so với trung bình các lối) · 14 build, 119,090 trận

Kỹ năng: `1 1 3 2 1 3 4 3 2 2 4 3 1 2 4` · nâng tối đa 3. Dấu Ấn Thần Đèn → 1. Bọ Hung Lửa → 2. Lốc Cát → 4. Lữ Khách

Đã loại (nhiều build có nhưng thắng kém): Ricochet (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Regeneration (~3′, bán sau) · Opening Rounds (~8′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: Opening Rounds, Mystic Regeneration. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Suppressor (~9′) · Healbane (~11′) · Extended Magazine (~12′, Δ +1.5) · Compress Cooldown (~13′, phù phép 3) · Mystic Vulnerability (~15′, bán sau) · Titanic Magazine (~16′) · Dispel Magic (~20′) · Toxic Bullets (~20′) · Spirit Lifesteal (~25′, Δ +1.8) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~12′) → Titanic Magazine (~16′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′) · Diviner's Kevlar (~34′, Δ +6.2) · Spiritual Overflow (~36′, Δ +2.9) · Silencer (~38′, Δ +4.4) · Siphon Bullets (~38′, Δ +3.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~25′) → Spiritual Overflow (~36′) · Compress Cooldown (~13′) → Superior Cooldown (~25′). Hết 12 ô: bán theo thứ tự Mystic Vulnerability → Monster Rounds → Mystic Regeneration. |
| Món mạnh thay thế | Echo Shard (~35′, phù phép 2, Δ +2.7) · Inhibitor (~35′, Δ +2.7) · Spirit Burn (~38′, Δ +2.3) · Glass Cannon (~38′, Δ +2.5) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~40′, Δ +4.3) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~28′) · Indomitable (~38′) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Bullet Resilience (~29′, ⚠ Δ −2.0) · Battle Vest (~15′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~25′) · Reactive Barrier (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~30′). 96% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 67% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~30′).
- **Suppressor** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 89% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 91% người chơi lối này mua.
- **Extended Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Dấu Ấn Thần Đèn). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô).
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~28′). 98% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **73.7%** số trận dùng build · thắng **48.5%** (−0.1 so với trung bình các lối) · 25 build, 392,220 trận

Món đặc trưng: **Trophy Collector**, **Spirit Burn**, **Superior Duration**, **Scourge**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Transcendent Cooldown (Δ −2.4), Bullet Resilience (Δ −3.2), Decay (Δ −6.9), Plated Armor (Δ −2.8), Metal Skin (Δ −9.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′, bán sau) · Mystic Expansion (~6′, phù phép 1) · Quicksilver Reload (~7′, phù phép 1) · Sprint Boots (~8′) · Extra Spirit (~10′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: Mystic Burst, Mystic Expansion, Quicksilver Reload, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Trophy Collector (~9′) · Cold Front (~11′, bán sau) · Extra Health (~13′) · Torment Pulse (~15′) · Healbane (~15′) · Compress Cooldown (~19′, phù phép 1, bán sau) · Warp Stone (~19′) · Duration Extender (~20′, phù phép 4) · Mystic Vulnerability (~24′, Δ +3.5) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~8′) → Trophy Collector (~9′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~24′, Δ +1.5) · Scourge (~31′, Δ +2.3) · Escalating Exposure (~32′, Δ +2.5) · Spirit Burn (~36′, Δ +4.8) · Colossus (~38′, Δ +3.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~20′) → Superior Duration (~24′) · Extra Health (~13′) → Colossus (~38′) · Mystic Vulnerability (~24′) → Escalating Exposure (~32′). Hết 12 ô: bán theo thứ tự Extra Spirit → Compress Cooldown → Mystic Burst → Cold Front. |
| Món mạnh thay thế | Greater Expansion (~27′, Δ +2.4) · Refresher (~37′, Δ +2.5) · Cheat Death (~39′, Δ +3.2) · Vortex Web (~39′, Δ +2.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spirit Resilience (~25′) · Witchmail (~34′, Δ +1.5) · Indomitable (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~34′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~27′) · Unstoppable (~38′) · Divine Barrier (~34′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~26′). 99% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Khinh Bỉ). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~27′ (nâng cấp không tốn thêm ô).
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Khinh Bỉ). 99% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Trophy Collector: giữ lại, nâng lên Trophy Collector khoảng ~9′ (nâng cấp không tốn thêm ô). 67% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~19′).
- **Trophy Collector** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Sprint Boots mua trước đó. 96% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~30′). 93% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 100% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 92% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Khinh Bỉ). Món tạm: bán khi hết ô (thường quanh ~23′). 92% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 99% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Liên Hoàn Chưởng). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~24′ (nâng cấp không tốn thêm ô).
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Escalating Exposure: giữ lại, nâng lên Escalating Exposure khoảng ~32′ (nâng cấp không tốn thêm ô). Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Duration Extender mua trước đó. Thắng +1.5% so với món cùng giá mua cùng lúc. 100% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +2.3% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Vulnerability mua trước đó. Thắng +2.5% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Món đặc trưng của lối AP — các lối khác hầu như không mua. Thắng +4.8% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. Thắng +3.8% so với món cùng giá mua cùng lúc.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Nâng từ Mystic Expansion mua trước đó. Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Refresher** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Vortex Web** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.2% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 93% người chơi lối này mua.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.5% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh. 66% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 80% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 70% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **25.7%** số trận dùng build · thắng **48.9%** (+0.3 so với trung bình các lối) · 14 build, 136,779 trận

Món đặc trưng: **Enduring Speed**, **Enchanter's Emblem**, **Diviner's Kevlar**, **Juggernaut**

Kỹ năng: `1 1 3 2 1 2 4 2 2 4 4 1 4 3 3` · nâng tối đa 2. Độn Thổ → 1. Khinh Bỉ → 4. Liên Hoàn Chưởng → 3. Phun Cát

Đã loại (nhiều build có nhưng thắng kém): Bullet Resilience (Δ −3.2), Metal Skin (Δ −9.6), Plated Armor (Δ −2.8), Transcendent Cooldown (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~3′, bán sau) · Quicksilver Reload (~7′, phù phép 1) · Sprint Boots (~8′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: Mystic Burst, Quicksilver Reload. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~6′, ⚠ Δ −1.9, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Cold Front (~11′, bán sau) · Extra Health (~13′) · Torment Pulse (~15′) · Healbane (~15′) · Enchanter's Emblem (~16′) · Enduring Speed (~17′) · Warp Stone (~19′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~8′) → Enduring Speed (~17′). |
| Sức mạnh cuối trận (20′+) | Scourge (~31′, Δ +2.3) · Juggernaut (~34′) · Spirit Burn (~36′, Δ +4.8) · Diviner's Kevlar (~36′, Δ +1.8) · Colossus (~38′, Δ +3.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Extra Health (~13′) → Colossus (~38′) · Enduring Speed (~17′) → Juggernaut (~34′). Hết 12 ô: bán theo thứ tự Mystic Burst → Monster Rounds → Cold Front. |
| Món mạnh thay thế | Greater Expansion (~27′, Δ +2.4) · Escalating Exposure (~32′, Δ +2.5) · Refresher (~37′, Δ +2.5) · Cheat Death (~39′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Witchmail (~34′, Δ +1.5) · Spirit Resilience (~25′) · Indomitable (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Divine Barrier (~34′) · Reactive Barrier (~23′) · Dispel Magic (~27′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~26′). 98% người chơi lối này mua.
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Khinh Bỉ). 96% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~17′ (nâng cấp không tốn thêm ô).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~26′). Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 69% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~30′). 73% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Torment Pulse** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 93% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 98% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 95% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Mảnh của Juggernaut: giữ lại, nâng lên Juggernaut khoảng ~34′ (nâng cấp không tốn thêm ô). Nâng từ Sprint Boots mua trước đó. 98% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 87% người chơi lối này mua.
- **Scourge** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Chống sát thương súng — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Nâng từ Enduring Speed mua trước đó. 97% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +4.8% so với món cùng giá mua cùng lúc.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +1.8% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Colossus** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Nâng từ Extra Health mua trước đó. Thắng +3.8% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Greater Expansion** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.4% so với món cùng giá mua cùng lúc.
- **Escalating Exposure** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Refresher** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +2.5% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.2% so với món cùng giá mua cùng lúc.
- **Witchmail** (Kháng phép): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 78% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Nurse Harrow

Thắng chung **51.4%** (hạng 15/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **58.6%** số trận dùng build · thắng **51.4%** (+0.4 so với trung bình các lối) · 26 build, 452,204 trận

Món đặc trưng: **Improved Spirit**, **Silencer**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Rusted Barrel (Δ −7.0), Rebuttal (Δ −2.5), Healing Tempo (Δ −2.3), Rescue Beam (Δ −2.1), Disarming Hex (Δ −9.1), Slowing Hex (Δ −3.9), Decay (Δ −3.2), Knockdown (Δ −4.9), Silence Wave (Δ −4.4), Dispel Magic (Δ −4.0), Counterspell (Δ −4.2), Cursed Relic (Δ −6.8), Transcendent Cooldown (Δ −2.5), Active Reload (Δ −2.6)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~3′, ⚠ Δ −1.6) · Extended Magazine (~5′) · Extra Stamina (~8′) · Extra Spirit (~11′) · Extra Charge (~12′, bán sau) · Grit (~15′, Δ +1.5, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Extra Stamina, Grit. Gây sát thương / đẩy lính: Extended Magazine, Extra Spirit, Extra Charge. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Arcane Surge (~12′) · Quicksilver Reload (~14′, phù phép 1) · Improved Spirit (~18′, bán sau) · Toxic Bullets (~19′) · Duration Extender (~20′, phù phép 4, Δ +2.0) · Spirit Lifesteal (~24′, Δ +2.9) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~5′) → Titanic Magazine (~9′) · Extra Stamina (~8′) → Arcane Surge (~12′) · Extra Spirit (~11′) → Improved Spirit (~18′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Cheat Death (~32′, Δ +2.8) · Spiritual Overflow (~35′, Δ +2.6) · Scourge (~36′, Δ +4.2) · Silencer (~39′, Δ +3.1) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~20′) → Superior Duration (~25′) · Spirit Lifesteal (~24′) → Spiritual Overflow (~35′). Hết 12 ô: bán theo thứ tự Grit → Extra Charge → Monster Rounds → Improved Spirit. |
| Món mạnh thay thế | Blood Tribute (~25′, Δ +2.7) · Spirit Burn (~31′, Δ +5.6) · Ethereal Shift (~34′, Δ +3.6) · Diviner's Kevlar (~38′, Δ +4.8) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Inhibitor (~37′) · Healbane (~16′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~17′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~22′) · Debuff Reducer (~24′, Δ +3.5) · Unstoppable (~34′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 70% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô). 90% người chơi lối này mua.
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~18′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~27′). 64% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~18′). Thắng +1.5% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 99% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 76% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). 76% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). 67% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **30.3%** số trận dùng build · thắng **50.7%** (−0.3 so với trung bình các lối) · 6 build, 233,949 trận

Món đặc trưng: **Spiritual Overflow**, **Spirit Burn**

Kỹ năng: `1 1 3 2 1 3 4 1 3 2 3 2 2 4 4` · nâng tối đa 1. Phác Đồ Rút Máu → 3. Mũi Tiêm Hồi Phục → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): Healing Tempo (Δ −2.3), Counterspell (Δ −4.2), Dispel Magic (Δ −4.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~4′) · Extended Magazine (~5′) · Extra Stamina (~8′) · Mystic Expansion (~10′, phù phép 1, bán sau) · Rapid Rounds (~11′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: Restorative Shot, Extended Magazine, Rapid Rounds, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Kinetic Dash (~10′) · Arcane Surge (~12′) · Healing Booster (~13′, bán sau) · Toxic Bullets (~19′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Spirit Lifesteal (~24′, Δ +2.9) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Stamina (~8′) → Arcane Surge (~12′) · Extended Magazine (~5′) → Titanic Magazine (~9′) · Extra Stamina (~8′) → Kinetic Dash (~10′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Spirit Burn (~31′, Δ +5.6) · Cheat Death (~32′, Δ +2.8) · Spiritual Overflow (~35′, Δ +2.6) · Diviner's Kevlar (~38′, Δ +4.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Lifesteal (~24′) → Spiritual Overflow (~35′) · Duration Extender (~20′) → Superior Duration (~25′). Hết 12 ô: bán theo thứ tự Rapid Rounds → Mystic Expansion → Healing Booster. |
| Món mạnh thay thế | Magic Carpet (~30′, Δ +3.8) · Lightning Scroll (~35′, Δ +2.9) · Scourge (~36′, Δ +4.2) · Silencer (~39′, Δ +3.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +3.1) · Healbane (~16′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~34′) · Spirit Shielding (~17′) · Spellbreaker (~36′, ⚠ Δ −1.6) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~34′) · Debuff Reducer (~24′, Δ +3.5) · Reactive Barrier (~22′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 89% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Kinetic Dash: giữ lại, nâng lên Kinetic Dash khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). Món tạm: bán khi hết ô (thường quanh ~27′). 99% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~15′).
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 100% người chơi lối này mua.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 100% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 99% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món tạm: bán khi hết ô (thường quanh ~29′). 90% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **9.6%** số trận dùng build · thắng **50.1%** (−0.9 so với trung bình các lối) · 7 build, 74,151 trận

Món đặc trưng: **Diviner's Kevlar**, **Compress Cooldown**

Kỹ năng: `1 3 3 1 2 1 4 3 3 4 2 1 2 2 4` · nâng tối đa 3. Mũi Tiêm Hồi Phục → 1. Phác Đồ Rút Máu → 2. Hơi Thuốc Quỷ Ám → 4. Nỗi Kinh Hoàng Rình Rập

Đã loại (nhiều build có nhưng thắng kém): High-Velocity Rounds (Δ −2.3), Healing Tempo (Δ −2.3), Plated Armor (Δ −6.4), Transcendent Cooldown (Δ −2.5), Counterspell (Δ −4.2), Dispel Magic (Δ −4.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~4′) · Extended Magazine (~5′) · Extra Stamina (~8′) · Mystic Expansion (~10′, phù phép 1, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Stamina. Gây sát thương / đẩy lính: Restorative Shot, Extended Magazine, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~9′) · Kinetic Dash (~10′) · Arcane Surge (~12′) · Healing Booster (~13′, bán sau) · Quicksilver Reload (~14′, phù phép 1) · Improved Spirit (~18′) · Duration Extender (~20′, phù phép 2, Δ +2.0) · Compress Cooldown (~20′, phù phép 1) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~5′) → Titanic Magazine (~9′) · Extra Stamina (~8′) → Kinetic Dash (~10′) · Extra Stamina (~8′) → Arcane Surge (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′, Δ +2.4) · Superior Cooldown (~25′) · Cheat Death (~32′, Δ +2.8) · Boundless Spirit (~33′) · Diviner's Kevlar (~38′, Δ +4.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~20′) → Superior Duration (~25′) · Compress Cooldown (~20′) → Superior Cooldown (~25′) · Improved Spirit (~18′) → Boundless Spirit (~33′). Hết 12 ô: bán theo thứ tự Mystic Expansion → Healing Booster. |
| Món mạnh thay thế | Spirit Burn (~31′, Δ +5.6) · Ethereal Shift (~34′, Δ +3.6) · Scourge (~36′, Δ +4.2) · Mystic Reverb (~36′, Δ +3.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~19′) · Healbane (~16′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~34′) · Spellbreaker (~36′, ⚠ Δ −1.6) · Witchmail (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Weapon Shielding (~17′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.5) · Reactive Barrier (~22′) · Unstoppable (~34′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 65% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~9′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phác Đồ Rút Máu). Món tạm: bán khi hết ô (thường quanh ~27′). 77% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 100% người chơi lối này mua.
- **Kinetic Dash** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 85% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 68% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món tạm: bán khi hết ô (thường quanh ~29′). 100% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **73.4%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 22 build, 862,579 trận

Kỹ năng: `3 3 1 1 2 4 4 3 3 4 2 2 1 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 2. Tường Thời Gian → 1. Lựu Đạn Xung → 4. Nghịch Lý Tráo Đổi

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Rebuttal (Δ −2.9), Transcendent Cooldown (Δ −2.1), Spirit Shielding (Δ −3.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′) · High-Velocity Rounds (~5′) · Opening Rounds (~8′) · Mystic Burst (~12′) · Extra Health (~13′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health. Gây sát thương / đẩy lính: Restorative Shot, High-Velocity Rounds, Opening Rounds, Mystic Burst. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Long Range (~8′, bán sau) · Battle Vest (~11′) · Fortitude (~18′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 3) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: High-Velocity Rounds (~5′) → Express Shot (~20′) · Mystic Burst (~12′) → Tankbuster (~20′) · Extra Health (~13′) → Fortitude (~18′). |
| Sức mạnh cuối trận (20′+) | Hollow Point (~24′) · Superior Cooldown (~27′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Lucky Shot (~41′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~21′) → Superior Cooldown (~27′). Hết 12 ô: bán theo thứ tự Long Range. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Divine Barrier (~40′, Δ +3.4) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Indomitable (~39′) · Counterspell (~26′) · Spellbreaker (~40′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 93% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Express Shot: giữ lại, nâng lên Express Shot khoảng ~20′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 63% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô). 86% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~18′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Long Range** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~12′). 88% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **18.3%** số trận dùng build · thắng **46.4%** (−0.7 so với trung bình các lối) · 14 build, 214,903 trận

Kỹ năng: `1 1 3 3 2 3 4 2 2 4 4 3 4 2 1` · nâng tối đa 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian → 1. Lựu Đạn Xung

Đã loại (nhiều build có nhưng thắng kém): Mystic Reverb (Δ −2.2), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Transcendent Cooldown (Δ −2.1), Echo Shard (Δ −2.2), Healbane (Δ −3.8), Rebuttal (Δ −2.9), Spirit Shielding (Δ −3.1), Metal Skin (Δ −9.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′) · High-Velocity Rounds (~5′) · Opening Rounds (~8′) · Sprint Boots (~13′, bán sau) · Extra Stamina (~15′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots, Extra Stamina. Gây sát thương / đẩy lính: Restorative Shot, High-Velocity Rounds, Opening Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Long Range (~8′) · Mystic Burst (~12′) · Sharpshooter (~12′, ⚠ Δ −1.6) · Duration Extender (~16′, phù phép 1) · Slowing Hex (~17′) · Express Shot (~20′) · Tankbuster (~20′) · Compress Cooldown (~21′, phù phép 3, bán sau) · Guardian Ward (~21′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: High-Velocity Rounds (~5′) → Express Shot (~20′) · Mystic Burst (~12′) → Tankbuster (~20′) · Long Range (~8′) → Sharpshooter (~12′) · High-Velocity Rounds (~5′) → Sharpshooter (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′, Δ +2.2) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~37′, Δ +6.0) · Divine Barrier (~40′, Δ +3.4) · Spellslinger (~45′, Δ +7.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Guardian Ward (~21′) → Divine Barrier (~40′) · Duration Extender (~16′) → Superior Duration (~26′). Hết 12 ô: bán theo thứ tự Sprint Boots → Extra Stamina → Monster Rounds → Compress Cooldown. |
| Món mạnh thay thế | Magic Carpet (~34′, Δ +3.8) · Escalating Exposure (~36′, Δ +2.2) · Ethereal Shift (~42′, Δ +3.3) · Cheat Death (~44′, Δ +4.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~37′, Δ +2.7) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~40′) · Witchmail (~41′, Δ +2.2) · Indomitable (~39′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~11′) · Juggernaut (~38′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~27′) · Reactive Barrier (~26′) · Debuff Reducer (~32′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Sharpshooter: giữ lại, nâng lên Sharpshooter khoảng ~12′ (nâng cấp không tốn thêm ô). 65% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~17′).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~22′).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~22′).
- **Long Range** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Mảnh của Sharpshooter: giữ lại, nâng lên Sharpshooter khoảng ~12′ (nâng cấp không tốn thêm ô). 63% người chơi lối này mua.
- **Mystic Burst** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Sharpshooter** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 80% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Xung). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Slowing Hex** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. 81% người chơi lối này mua.
- **Express Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ High-Velocity Rounds mua trước đó. 78% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 75% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Súng Tỉa Động Năng). Món tạm: bán khi hết ô (thường quanh ~28′). 63% người chơi lối này mua.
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

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **7.3%** số trận dùng build · thắng **47.3%** (+0.2 so với trung bình các lối) · 1 build, 86,311 trận

Món đặc trưng: **Colossus**, **Mystic Slow**, **Enchanter's Emblem**, **Cold Front**

Kỹ năng: `1 1 3 2 1 3 4 3 4 4 2 2 1 3 4` · nâng tối đa 1. Lựu Đạn Xung → 3. Súng Tỉa Động Năng → 4. Nghịch Lý Tráo Đổi → 2. Tường Thời Gian

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −3.2), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −6.1), Silence Wave (Δ −7.0), Disarming Hex (Δ −9.4), Cursed Relic (Δ −4.3), Healbane (Δ −3.8), Decay (Δ −10.1), Toxic Bullets (Δ −3.7), Return Fire (Δ −11.1), Metal Skin (Δ −9.4), Echo Shard (Δ −2.2), Stalker (Δ −3.5), Capacitor (Δ −3.9), Spirit Strike (Δ −4.0), Extra Charge (Δ −4.4), Rusted Barrel (Δ −6.9), Suppressor (Δ −3.8), Melee Lifesteal (Δ −3.0), Spirit Shielding (Δ −3.1), Weapon Shielding (Δ −6.1), Bullet Resilience (Δ −4.9), Rescue Beam (Δ −5.8), Plated Armor (Δ −5.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~5′, bán sau) · Close Quarters (~5′, bán sau) · Mystic Expansion (~12′, bán sau) · Mystic Burst (~12′, bán sau) · Grit (~19′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: High-Velocity Rounds, Close Quarters, Mystic Expansion, Mystic Burst. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Health (~13′) · Duration Extender (~16′, phù phép 1, bán sau) · Cold Front (~16′, bán sau) · Enchanter's Emblem (~16′) · Compress Cooldown (~21′, phù phép 4, bán sau) · Alchemical Fire (~21′) · Guardian Ward (~21′) · Mystic Slow (~21′, Δ +1.8) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. |
| Sức mạnh cuối trận (20′+) | Diviner's Kevlar (~37′, Δ +6.0) · Colossus (~39′, Δ +3.5) · Divine Barrier (~40′, Δ +3.4) · Lucky Shot (~41′, Δ +4.6) · Cheat Death (~44′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Extra Health (~13′) → Colossus (~39′) · Guardian Ward (~21′) → Divine Barrier (~40′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Mystic Burst → Grit → Monster Rounds → Duration Extender → Mystic Expansion → Compress Cooldown → Cold Front → Close Quarters. |
| Món mạnh thay thế | Crippling Headshot (~37′, Δ +2.7) · Siphon Bullets (~41′, Δ +3.2) · Silencer (~42′, Δ +3.3) · Ethereal Shift (~42′, Δ +3.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~34′, Δ +1.7) · Inhibitor (~42′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~39′) · Spellbreaker (~40′) · Counterspell (~26′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′) · Battle Vest (~11′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~32′) · Reactive Barrier (~26′) · Dispel Magic (~27′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~9′). 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~24′). 100% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~19′). 100% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~22′). 100% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~22′). 100% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~39′ (nâng cấp không tốn thêm ô).
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Xung). Món tạm: bán khi hết ô (thường quanh ~24′). 100% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. 100% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Nghịch Lý Tráo Đổi). Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Burst: dồn tối đa sát thương, ít đồ trâu — cần đứng vị trí an toàn.*  
Chiếm **45.5%** số trận dùng build · thắng **43.7%** (−0.3 so với trung bình các lối) · 18 build, 308,290 trận

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Battle Vest (Δ −2.3), Cultist Sacrifice (Δ −2.8), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Extra Regen (~3′, bán sau) · Mystic Burst (~4′) · Close Quarters (~7′, bán sau) · Mystic Expansion (~15′, phù phép 1) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Compress Cooldown (~17′, phù phép 2) · Tankbuster (~19′) · Warp Stone (~19′) · Majestic Leap (~20′) · Duration Extender (~21′, phù phép 2) · Superior Cooldown (~22′, bán sau) | Tạo sức mạnh chính cho lối AP Burst, nên có đủ trước phút ~22. Lên từ mảnh: Compress Cooldown (~17′) → Superior Cooldown (~22′) · Mystic Burst (~4′) → Tankbuster (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′) · Greater Expansion (~27′, Δ +2.0) · Ethereal Shift (~35′, Δ +3.9) · Diviner's Kevlar (~38′, Δ +4.2) · Cheat Death (~38′, Δ +5.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~15′) → Greater Expansion (~27′) · Duration Extender (~21′) → Superior Duration (~25′). Hết 12 ô: bán theo thứ tự Monster Rounds → Close Quarters → Restorative Shot → Extra Regen → Superior Cooldown. |
| Món mạnh thay thế | Spiritual Overflow (~37′, Δ +3.2) · Indomitable (~39′, Δ +2.0) · Divine Barrier (~41′, Δ +2.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~28′, ⚠ Δ −1.9) · Crippling Headshot (~39′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~38′) · Counterspell (~28′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Reactive Barrier (~25′) · Dispel Magic (~24′) · Debuff Reducer (~31′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′).
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 68% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Mưa Đạn). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~27′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~12′). 97% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~22′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 100% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 96% người chơi lối này mua.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 81% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). 81% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 100% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng; bản Trâu: thêm máu và kháng để sống lâu, chịu được khi bị lao vào.*  
Chiếm **54.3%** số trận dùng build · thắng **44.2%** (+0.2 so với trung bình các lối) · 21 build, 367,944 trận

Món đặc trưng: **Enchanter's Emblem**

Kỹ năng: `2 2 3 3 1 3 4 2 2 1 1 1 3 4 4` · nâng tối đa 2. Áo Choàng Bay → 1. Mưa Đạn → 3. Va Li Phù Thủy → 4. Đọa Đày

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.8), Battle Vest (Δ −2.3), Spirit Shielding (Δ −2.3), Metal Skin (Δ −11.9), Transcendent Cooldown (Δ −2.4), Refresher (Δ −3.4), Unstoppable (Δ −2.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Extra Regen (~3′, bán sau) · Mystic Burst (~4′) · Mystic Expansion (~15′, phù phép 1) · Grit (~19′, Δ +2.0, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Grit. Gây sát thương / đẩy lính: Restorative Shot, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Compress Cooldown (~17′, phù phép 2) · Tankbuster (~19′) · Warp Stone (~19′) · Majestic Leap (~20′) · Duration Extender (~21′, phù phép 2) · Superior Cooldown (~22′, bán sau) | Tạo sức mạnh chính cho lối AP Trâu, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~4′) → Tankbuster (~19′) · Compress Cooldown (~17′) → Superior Cooldown (~22′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~25′) · Greater Expansion (~27′, Δ +2.0) · Ethereal Shift (~35′, Δ +3.9) · Diviner's Kevlar (~38′, Δ +4.2) · Cheat Death (~38′, Δ +5.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~21′) → Superior Duration (~25′) · Mystic Expansion (~15′) → Greater Expansion (~27′). Hết 12 ô: bán theo thứ tự Monster Rounds → Grit → Restorative Shot → Extra Regen → Superior Cooldown. |
| Món mạnh thay thế | Torment Pulse (~26′, Δ +3.4) · Phantom Strike (~36′, Δ +2.8) · Spiritual Overflow (~37′, Δ +3.2) · Indomitable (~39′, Δ +2.0) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~39′) · Spirit Burn (~28′, ⚠ Δ −1.9) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~40′, Δ +2.7) · Spellbreaker (~38′) · Counterspell (~28′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Reactive Barrier (~25′) · Dispel Magic (~24′) · Divine Barrier (~41′, Δ +2.3) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 73% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~29′). 65% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~19′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Mưa Đạn). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~27′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~22′). Thắng +2.0% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~12′). 69% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối AP Trâu — các lối khác hầu như không mua. 84% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~22′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 99% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 87% người chơi lối này mua.
- **Majestic Leap** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 99% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Áo Choàng Bay). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~25′ (nâng cấp không tốn thêm ô). 80% người chơi lối này mua.
- **Superior Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 88% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **65.2%** số trận dùng build · thắng **55.6%** (+0.6 so với trung bình các lối) · 29 build, 876,599 trận

Kỹ năng: `1 1 3 2 1 3 4 3 2 3 2 1 2 4 4` · nâng tối đa 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu → 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm!

Đã loại (nhiều build có nhưng thắng kém): Cultist Sacrifice (Δ −2.6), Plated Armor (Δ −2.1), Healbane (Δ −3.8), Counterspell (Δ −3.3), Bullet Resilience (Δ −3.9), Metal Skin (Δ −10.1), Return Fire (Δ −2.7), Unstoppable (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′, bán sau) · Extra Regen (~6′, bán sau) · Extra Health (~7′) · Opening Rounds (~8′) · Rapid Rounds (~9′) · Sprint Boots (~9′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Extra Health, Sprint Boots. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds, Rapid Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~12′) · Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′, bán sau) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Expansion (~13′) → Ballistic Enchantment (~21′) · Sprint Boots (~9′) → Enduring Speed (~15′) · Extra Health (~7′) → Fortitude (~16′) · Rapid Rounds (~9′) → Swift Striker (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~25′, Δ +1.9, bán sau) · Spirit Resilience (~26′) · Siphon Bullets (~32′) · Spellslinger (~34′, Δ +2.8) · Frenzy (~38′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~19′) → Superior Cooldown (~25′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Monster Rounds → Extra Regen → Enduring Speed → Superior Cooldown. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Hollow Point (~27′, Δ +4.2) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~35′) · Spellbreaker (~36′, ⚠ Δ −1.5) · Indomitable (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′) · Divine Barrier (~38′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~9′). 86% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 73% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~16′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 84% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~18′). 80% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 68% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~23′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 90% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 95% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 74% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó. 90% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). Thắng +1.9% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **17.5%** số trận dùng build · thắng **53.9%** (−1.2 so với trung bình các lối) · 5 build, 235,615 trận

Món đặc trưng: **Battle Vest**

Kỹ năng: `1 1 2 3 1 3 4 3 2 2 2 4 4 4 3` · nâng tối đa 2. Bầy Chuột → 4. Chuột Quốc Muôn Năm! → 3. Giáp Chuột Hoàng Gia → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Spirit Shielding (Δ −3.5), Cultist Sacrifice (Δ −2.6), Return Fire (Δ −2.7), Healbane (Δ −3.8), Rebuttal (Δ −3.2), Metal Skin (Δ −10.1), Bullet Resilience (Δ −3.9), Counterspell (Δ −3.3), Unstoppable (Δ −2.7), Plated Armor (Δ −2.1), Escalating Exposure (Δ −3.5)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′, bán sau) · Extra Regen (~6′, bán sau) · Extra Health (~7′) · Opening Rounds (~8′) · Sprint Boots (~9′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Extra Health, Sprint Boots. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Battle Vest (~13′) · Enduring Speed (~15′, bán sau) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 4, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~9′) → Enduring Speed (~15′) · Extra Health (~7′) → Fortitude (~16′) · Mystic Expansion (~13′) → Ballistic Enchantment (~21′). |
| Sức mạnh cuối trận (20′+) | Berserker (~23′) · Superior Cooldown (~25′, Δ +1.9, bán sau) · Spellslinger (~34′, Δ +2.8) · Colossus (~35′) · Frenzy (~38′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~19′) → Superior Cooldown (~25′) · Extra Health (~7′) → Colossus (~35′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Monster Rounds → Extra Regen → Enduring Speed → Superior Cooldown. |
| Món mạnh thay thế | Greater Expansion (~23′, Δ +3.4) · Mystic Reverb (~33′, phù phép 1, Δ +3.5) · Lucky Shot (~37′, Δ +3.7) · Silencer (~39′, Δ +2.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~37′) · Spirit Burn (~37′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~35′) · Spirit Resilience (~26′) · Indomitable (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~31′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′) · Reactive Barrier (~23′) · Dispel Magic (~28′, ⚠ Δ −2.0) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~9′). 82% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~30′). 97% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~35′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô). 79% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~18′). 76% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~23′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Gun-AP — các lối khác hầu như không mua. 97% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 100% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 100% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Chuột Quốc Muôn Năm!). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc. 74% người chơi lối này mua.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. 100% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). Thắng +1.9% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **17.3%** số trận dùng build · thắng **54.0%** (−1.0 so với trung bình các lối) · 6 build, 232,289 trận

Món đặc trưng: **Swift Striker**

Kỹ năng: `3 3 1 2 3 1 4 2 2 2 4 3 4 4 1` · nâng tối đa 2. Bầy Chuột → 3. Giáp Chuột Hoàng Gia → 4. Chuột Quốc Muôn Năm! → 1. Lựu Đạn Phế Liệu

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.1), Counterspell (Δ −3.3), Cultist Sacrifice (Δ −2.6), Enchanter's Emblem (Δ −2.3), Metal Skin (Δ −10.1), Unstoppable (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~4′, bán sau) · Close Quarters (~7′, bán sau) · Extra Health (~7′) · Opening Rounds (~8′) · Rapid Rounds (~9′) · Extended Magazine (~9′, bán sau) · Sprint Boots (~9′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health, Sprint Boots. Gây sát thương / đẩy lính: High-Velocity Rounds, Close Quarters, Opening Rounds, Rapid Rounds, Extended Magazine. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~12′) · Mystic Expansion (~13′, phù phép 1, Δ +1.9) · Enduring Speed (~15′, bán sau) · Fortitude (~16′) · Fleetfoot (~17′) · Compress Cooldown (~19′, phù phép 3, Δ +2.3) · Ballistic Enchantment (~21′, phù phép 1) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Rapid Rounds (~9′) → Swift Striker (~12′) · Extra Health (~7′) → Fortitude (~16′) · Sprint Boots (~9′) → Enduring Speed (~15′) · Mystic Expansion (~13′) → Ballistic Enchantment (~21′). |
| Sức mạnh cuối trận (20′+) | Berserker (~23′) · Superior Cooldown (~25′, Δ +1.9, bán sau) · Spellslinger (~34′, Δ +2.8) · Colossus (~35′) · Frenzy (~38′, Δ +4.2) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Extra Health (~7′) → Colossus (~35′) · Compress Cooldown (~19′) → Superior Cooldown (~25′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Extended Magazine → Monster Rounds → Close Quarters → Enduring Speed → Superior Cooldown. |
| Món mạnh thay thế | Hunter's Aura (~25′, Δ +2.1) · Heroic Aura (~25′, Δ +2.3) · Warp Stone (~28′, Δ +2.2) · Silencer (~39′, Δ +2.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~37′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Witchmail (~35′) · Spirit Resilience (~26′) · Spellbreaker (~36′, ⚠ Δ −1.5) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~13′) · Juggernaut (~31′, ⚠ Δ −2.0) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′) · Dispel Magic (~28′, ⚠ Δ −2.0) · Reactive Barrier (~23′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~9′). 60% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~27′). 77% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~35′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 97% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~12′ (nâng cấp không tốn thêm ô).
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~16′). 62% người chơi lối này mua.
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~18′). 100% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Gun — các lối khác hầu như không mua. Nâng từ Rapid Rounds mua trước đó. 98% người chơi lối này mua.
- **Mystic Expansion** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Mảnh của Ballistic Enchantment: giữ lại, nâng lên Ballistic Enchantment khoảng ~21′ (nâng cấp không tốn thêm ô). Thắng +1.9% so với món cùng giá mua cùng lúc.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Sprint Boots mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). 79% người chơi lối này mua.
- **Fortitude** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Nâng từ Extra Health mua trước đó. 98% người chơi lối này mua.
- **Fleetfoot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 79% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Giáp Chuột Hoàng Gia). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~25′ (nâng cấp không tốn thêm ô). Thắng +2.3% so với món cùng giá mua cùng lúc.
- **Ballistic Enchantment** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Phù phép vào kỹ năng 1 (Lựu Đạn Phế Liệu). Nâng từ Mystic Expansion mua trước đó. 62% người chơi lối này mua.
- **Berserker** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. 99% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). Thắng +1.9% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **73.7%** số trận dùng build · thắng **45.5%** (−0.0 so với trung bình các lối) · 24 build, 812,875 trận

Món đặc trưng: **Spirit Resilience**, **Juggernaut**, **Cold Front**, **Battle Vest**

Kỹ năng: `1 1 2 3 1 4 1 4 4 2 2 2 4 3 3` · nâng tối đa 1. Dao Găm Răng Cưa → 2. Lướt Chém → 4. Đòn Kết Liễu → 3. Trì Hoãn Sát Thương

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −9.6), Arctic Blast (Δ −2.1), Plated Armor (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Close Quarters (~5′, bán sau) · Extra Charge (~5′, bán sau) · Mystic Burst (~7′, Δ +1.8, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Extra Charge, Mystic Burst. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~3′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~9′, ⚠ Δ −1.9) · Cold Front (~11′, bán sau) · Enchanter's Emblem (~12′) · Healbane (~13′) · Torment Pulse (~21′, Δ +1.7) · Dispel Magic (~22′) · Enduring Speed (~23′, Δ +2.0) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~26′) · Ethereal Shift (~35′, Δ +3.5) · Juggernaut (~35′) · Witchmail (~36′, Δ +2.7) · Frenzy (~38′, Δ +3.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Enduring Speed (~23′) → Juggernaut (~35′). Hết 12 ô: bán theo thứ tự Extra Charge → Mystic Burst → Monster Rounds → Close Quarters → Restorative Shot → Cold Front. |
| Món mạnh thay thế | Greater Expansion (~32′, Δ +6.0) · Spirit Burn (~39′, Δ +4.2) · Scourge (~39′, Δ +4.4) · Divine Barrier (~41′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~39′, Δ +2.5) · Decay (~15′) · Inhibitor (~41′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Counterspell (~24′) · Spellbreaker (~36′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Bullet Resilience (~29′) · Weapon Shielding (~16′, ⚠ Δ −1.7) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.3) · Unstoppable (~37′) · Reactive Barrier (~23′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 75% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′).
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′). Thắng +1.8% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′).
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Lưu ý: thắng −1.9% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 74% người chơi lối này mua.
- **Cold Front** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~29′). 86% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **19.6%** số trận dùng build · thắng **45.7%** (+0.2 so với trung bình các lối) · 13 build, 216,080 trận

Món đặc trưng: **Scourge**, **Compress Cooldown**, **Greater Expansion**, **Mystic Vulnerability**

Kỹ năng: `1 1 2 3 1 4 1 4 4 2 2 2 4 3 3` · nâng tối đa 1. Dao Găm Răng Cưa → 2. Lướt Chém → 4. Đòn Kết Liễu → 3. Trì Hoãn Sát Thương

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.0), Arctic Blast (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Close Quarters (~5′, bán sau) · Extra Charge (~5′, bán sau) · Mystic Regeneration (~6′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Extra Charge, Mystic Regeneration. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~12′) · Healbane (~13′) · Mystic Vulnerability (~16′, bán sau) · Mystic Expansion (~19′, phù phép 2, Δ +1.5) · Compress Cooldown (~21′, phù phép 1, Δ +1.6) · Torment Pulse (~21′, Δ +1.7) · Dispel Magic (~22′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~32′, Δ +6.0) · Mystic Reverb (~32′, phù phép 2, Δ +2.8) · Ethereal Shift (~35′, Δ +3.5) · Witchmail (~36′, Δ +2.7) · Scourge (~39′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~19′) → Greater Expansion (~32′). Hết 12 ô: bán theo thứ tự Mystic Regeneration → Extra Charge → Close Quarters → Mystic Vulnerability → Restorative Shot. |
| Món mạnh thay thế | Superior Cooldown (~26′, Δ +2.5) · Frenzy (~38′, Δ +3.5) · Spirit Burn (~39′, Δ +4.2) · Divine Barrier (~41′, Δ +4.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Decay (~15′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Counterspell (~24′) · Spellbreaker (~36′) · Spirit Resilience (~26′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~35′) · Battle Vest (~9′, ⚠ Δ −1.9) · Bullet Resilience (~29′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~27′, Δ +2.3) · Unstoppable (~37′) · Reactive Barrier (~23′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~29′). 90% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′). 97% người chơi lối này mua.
- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~16′).
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 89% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 94% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~28′). 92% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **67.1%** số trận dùng build · thắng **46.7%** (−0.1 so với trung bình các lối) · 19 build, 677,260 trận

Kỹ năng: `1 1 2 3 1 2 4 4 2 4 4 1 2 3 3` · nâng tối đa 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 2. Cú Đá Bốt → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −8.6), Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′, bán sau) · Close Quarters (~6′) · Stalker (~8′) · Grit (~9′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal, Grit. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Stalker. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~13′) · Slowing Bullets (~14′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Weighted Shots (~20′) · Duration Extender (~21′, phù phép 4, Δ +2.8) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Slowing Bullets (~14′) → Weighted Shots (~20′) · Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Spirit Resilience (~26′) · Superior Duration (~26′, Δ +3.3) · Frenzy (~33′, Δ +2.6) · Silencer (~36′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~21′) → Superior Duration (~26′). Hết 12 ô: bán theo thứ tự Grit → Melee Lifesteal → Restorative Shot. |
| Món mạnh thay thế | Superior Cooldown (~29′, Δ +3.4) · Heroic Aura (~30′, Δ +2.9) · Spellslinger (~35′, Δ +3.4) · Ricochet (~35′, Δ +2.8) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Inhibitor (~37′, Δ +2.1) · Toxic Bullets (~26′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~35′) · Spirit Shielding (~15′) · Counterspell (~26′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~34′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.2) · Dispel Magic (~26′) · Unstoppable (~32′, ⚠ Δ −1.9) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 87% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~20′). 75% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~18′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 100% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~14′).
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

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **20.0%** số trận dùng build · thắng **46.5%** (−0.3 so với trung bình các lối) · 18 build, 201,625 trận

Món đặc trưng: **Bullet Resist Shredder**, **Spellslinger**, **Spirit Shielding**

Kỹ năng: `1 1 2 3 1 4 4 4 2 2 2 4 1 3 3` · nâng tối đa 2. Cú Đá Bốt → 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Mystic Shot (Δ −2.3), Arctic Blast (Δ −3.7), Metal Skin (Δ −8.6), Vampiric Burst (Δ −4.8), Cursed Relic (Δ −7.8), Torment Pulse (Δ −2.1), Bullet Lifesteal (Δ −2.6), Crushing Fists (Δ −2.9), Restorative Locket (Δ −2.0), Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′, bán sau) · Close Quarters (~6′) · Stalker (~8′) · Grit (~9′) · Spirit Strike (~10′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal, Grit. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Stalker, Spirit Strike. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Spirit Shielding (~15′) · Slowing Hex (~15′) · Bullet Resist Shredder (~17′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Duration Extender (~21′, phù phép 4, Δ +2.8) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Grit (~9′) → Spirit Shielding (~15′) · Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Superior Duration (~26′, Δ +3.3) · Blood Tribute (~29′, Δ +5.1) · Spellslinger (~35′, Δ +3.4) · Silencer (~36′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~21′) → Superior Duration (~26′). Hết 12 ô: bán theo thứ tự Spirit Strike → Melee Lifesteal → Restorative Shot. |
| Món mạnh thay thế | Greater Expansion (~28′, Δ +4.7) · Superior Cooldown (~29′, Δ +3.4) · Frenzy (~33′, Δ +2.6) · Inhibitor (~37′, Δ +2.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~26′) · Spirit Burn (~37′, Δ +1.9) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~26′) · Counterspell (~26′) · Spellbreaker (~35′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~34′) · Battle Vest (~13′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~24′, Δ +3.2) · Dispel Magic (~26′) · Reactive Barrier (~22′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 80% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~20′). 100% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~18′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 77% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~19′).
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **11.6%** số trận dùng build · thắng **48.3%** (+1.5 so với trung bình các lối) · 2 build, 117,282 trận

Món đặc trưng: **Superior Cooldown**, **Heroic Aura**, **Duration Extender**, **Silencer**

Kỹ năng: `1 1 2 3 1 2 4 4 2 4 4 1 2 3 3` · nâng tối đa 4. Lời Nguyền Người Sói → 1. Xả Trọn Băng → 2. Cú Đá Bốt → 3. Dây Ném Trói Chân

Đã loại (nhiều build có nhưng thắng kém): Plated Armor (Δ −2.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′, bán sau) · Melee Lifesteal (~4′, bán sau) · Close Quarters (~6′) · Stalker (~8′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Restorative Shot, Close Quarters, Stalker. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Slowing Bullets (~14′) · Slowing Hex (~15′) · Healbane (~17′) · Point Blank (~18′) · Hunter's Aura (~19′) · Weighted Shots (~20′) · Duration Extender (~21′, phù phép 4, Δ +2.8) · Compress Cooldown (~23′, Δ +2.4) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Slowing Bullets (~14′) → Weighted Shots (~20′) · Close Quarters (~6′) → Point Blank (~18′). |
| Sức mạnh cuối trận (20′+) | Berserker (~25′, Δ +2.3) · Superior Duration (~26′, Δ +3.3) · Superior Cooldown (~29′, Δ +3.4) · Heroic Aura (~30′, Δ +2.9) · Silencer (~36′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~23′) → Superior Cooldown (~29′) · Duration Extender (~21′) → Superior Duration (~26′). Hết 12 ô: bán theo thứ tự Melee Lifesteal → Restorative Shot. |
| Món mạnh thay thế | Blood Tribute (~29′, Δ +5.1) · Frenzy (~33′, Δ +2.6) · Inhibitor (~37′, Δ +2.1) · Scourge (~39′, Δ +2.1) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~26′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~26′) · Witchmail (~37′) · Spirit Shielding (~15′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~34′) · Battle Vest (~13′) · Bullet Resilience (~29′, ⚠ Δ −1.7) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Divine Barrier (~37′) · Debuff Reducer (~24′, Δ +3.2) · Unstoppable (~32′, ⚠ Δ −1.9) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~30′). 100% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~20′). 94% người chơi lối này mua.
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **82.3%** số trận dùng build · thắng **45.0%** (−0.0 so với trung bình các lối) · 30 build, 332,385 trận

Kỹ năng: `2 1 1 3 1 2 4 1 2 4 4 4 3 3 3` · nâng tối đa 1. Tia Phép Định Hướng → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa → 2. Trợ Lý Trọn Đời

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.0), Cursed Relic (Δ −5.3), Knockdown (Δ −3.2), Transcendent Cooldown (Δ −2.1), Disarming Hex (Δ −9.3), Plated Armor (Δ −4.7), Cultist Sacrifice (Δ −2.7)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′) · Extra Spirit (~5′) · Extra Regen (~5′) · Mystic Expansion (~13′, phù phép 1, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen. Gây sát thương / đẩy lính: Extra Charge, Extra Spirit, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~4′, ⚠ Δ −1.7) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~9′, bán sau) · Rapid Recharge (~12′) · Enchanter's Emblem (~14′) · Veil Walker (~20′) · Duration Extender (~21′, phù phép 2) · Compress Cooldown (~22′, phù phép 2, bán sau) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~5′) → Improved Spirit (~9′) · Extra Charge (~4′) → Rapid Recharge (~12′). |
| Sức mạnh cuối trận (20′+) | Superior Duration (~26′) · Magic Carpet (~31′, Δ +3.6) · Spirit Burn (~32′, Δ +1.7) · Mystic Reverb (~33′, phù phép 1, Δ +3.4) · Diviner's Kevlar (~35′, Δ +3.1) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Duration Extender (~21′) → Superior Duration (~26′). Hết 12 ô: bán theo thứ tự Mystic Expansion → Improved Spirit → Compress Cooldown. |
| Món mạnh thay thế | Hunter's Aura (~27′, Δ +5.5) · Phantom Strike (~35′, Δ +3.3) · Cheat Death (~39′, Δ +5.7) · Scourge (~41′, Δ +3.5) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~20′, ⚠ Δ −1.6) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~37′) · Spellbreaker (~38′) · Counterspell (~25′, ⚠ Δ −1.7) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Dispel Magic (~26′) · Reactive Barrier (~21′) · Unstoppable (~37′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~12′ (nâng cấp không tốn thêm ô). 95% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~9′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Tia Phép Định Hướng). Món tạm: bán khi hết ô (thường quanh ~23′). 99% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 74% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~23′). 91% người chơi lối này mua.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 94% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 96% người chơi lối này mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 81% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Trợ Lý Trọn Đời). Mảnh của Superior Duration: giữ lại, nâng lên Superior Duration khoảng ~26′ (nâng cấp không tốn thêm ô). 72% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Trợ Lý Trọn Đời). Món tạm: bán khi hết ô (thường quanh ~26′). 72% người chơi lối này mua.
- **Superior Duration** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Duration Extender mua trước đó. 100% người chơi lối này mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.6% so với món cùng giá mua cùng lúc. 63% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 93% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Tia Phép Định Hướng). Thắng +3.4% so với món cùng giá mua cùng lúc. 66% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.1% so với món cùng giá mua cùng lúc. 95% người chơi lối này mua.
- **Hunter's Aura** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +5.5% so với món cùng giá mua cùng lúc.
- **Phantom Strike** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.3% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +5.7% so với món cùng giá mua cùng lúc.
- **Scourge** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 60% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 95% người chơi lối này mua.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 73% người chơi lối này mua.
- **Unstoppable** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 69% người chơi lối này mua.

</details>

### 2. Build Melee · Đấm tay

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **15.2%** số trận dùng build · thắng **45.5%** (+0.5 so với trung bình các lối) · 7 build, 61,477 trận

Món đặc trưng: **Lifestrike**, **Spirit Snatch**, **Juggernaut**, **Cheat Death**

Kỹ năng: `2 1 1 3 1 2 4 4 2 1 3 4 2 4 3` · nâng tối đa 1. Tia Phép Định Hướng → 2. Trợ Lý Trọn Đời → 4. Gậy Ông Đập Lưng Ông → 3. Úm Ba La Thỏ Xì Bùa

Đã loại (nhiều build có nhưng thắng kém): Spirit Sap (Δ −2.9), Restorative Locket (Δ −2.3), Boundless Spirit (Δ −3.0), Transcendent Cooldown (Δ −2.1), Knockdown (Δ −3.2), Refresher (Δ −2.4), Disarming Hex (Δ −9.3), Metal Skin (Δ −11.3), Bullet Resilience (Δ −4.6), Plated Armor (Δ −4.7), Suppressor (Δ −2.3)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Charge (~4′, bán sau) · Extra Spirit (~5′, bán sau) · Melee Lifesteal (~7′) · Spirit Strike (~10′) · Extra Stamina (~11′) · Mystic Burst (~11′, bán sau) · Mystic Expansion (~13′, phù phép 1, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal, Extra Stamina. Gây sát thương / đẩy lính: Extra Charge, Extra Spirit, Spirit Strike, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Enchanter's Emblem (~14′) · Arcane Surge (~14′) · Enduring Speed (~18′) · Lifestrike (~19′) · Veil Walker (~20′) · Duration Extender (~21′, phù phép 2, bán sau) · Spirit Snatch (~22′) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~10′) → Spirit Snatch (~22′) · Melee Lifesteal (~7′) → Lifestrike (~19′) · Extra Stamina (~11′) → Arcane Surge (~14′). |
| Sức mạnh cuối trận (20′+) | Magic Carpet (~31′, Δ +3.6) · Mystic Reverb (~33′, phù phép 1, Δ +3.4) · Diviner's Kevlar (~35′, Δ +3.1) · Juggernaut (~38′, Δ +3.1) · Cheat Death (~39′, Δ +5.7) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Enduring Speed (~18′) → Juggernaut (~38′). Hết 12 ô: bán theo thứ tự Extra Spirit → Extra Charge → Mystic Burst → Mystic Expansion → Duration Extender. |
| Chống hồi máu | Spirit Burn (~32′, Δ +1.7) · Healbane (~20′, ⚠ Δ −1.6) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~38′) · Spirit Resilience (~31′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Reactive Barrier (~21′) · Debuff Reducer (~29′) · Dispel Magic (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~12′). 90% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~9′). 89% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~19′ (nâng cấp không tốn thêm ô).
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~22′ (nâng cấp không tốn thêm ô).
- **Extra Stamina** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Arcane Surge: giữ lại, nâng lên Arcane Surge khoảng ~14′ (nâng cấp không tốn thêm ô). 78% người chơi lối này mua.
- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′). 79% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Tia Phép Định Hướng). Món tạm: bán khi hết ô (thường quanh ~23′). 99% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 92% người chơi lối này mua.
- **Arcane Surge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Stamina mua trước đó. 97% người chơi lối này mua.
- **Enduring Speed** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Juggernaut: giữ lại, nâng lên Juggernaut khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Melee Lifesteal mua trước đó. 100% người chơi lối này mua.
- **Veil Walker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 94% người chơi lối này mua.
- **Duration Extender** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Trợ Lý Trọn Đời). Món tạm: bán khi hết ô (thường quanh ~26′). 99% người chơi lối này mua.
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Spirit Strike mua trước đó. 100% người chơi lối này mua.
- **Magic Carpet** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.6% so với món cùng giá mua cùng lúc. 92% người chơi lối này mua.
- **Mystic Reverb** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Phù phép vào kỹ năng 1 (Tia Phép Định Hướng). Thắng +3.4% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +3.1% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Juggernaut** (Sức mạnh cuối trận (20′+)): Chống sát thương súng — mua khi địch có tướng súng mạnh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Enduring Speed mua trước đó. Thắng +3.1% so với món cùng giá mua cùng lúc. 81% người chơi lối này mua.
- **Cheat Death** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Thắng +5.7% so với món cùng giá mua cùng lúc. 84% người chơi lối này mua.
- **Spirit Burn** (Chống hồi máu): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +1.7% so với món cùng giá mua cùng lúc. 94% người chơi lối này mua.
- **Healbane** (Chống hồi máu): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Lưu ý: thắng −1.6% so với món cùng giá — giữ vì gần như bắt buộc với lối này.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 89% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 83% người chơi lối này mua.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 89% người chơi lối này mua.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế. 83% người chơi lối này mua.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 99% người chơi lối này mua.

</details>

## Violet

Thắng chung **48.0%** (hạng 30/44) · 2 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **72.5%** số trận dùng build · thắng **47.4%** (−0.1 so với trung bình các lối) · 29 build, 481,584 trận

Món đặc trưng: **Rapid Recharge**, **Spirit Shielding**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Arctic Blast (Δ −4.2), Slowing Hex (Δ −2.3), Decay (Δ −4.1), Disarming Hex (Δ −2.8), Metal Skin (Δ −8.5), Cursed Relic (Δ −5.7), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~2′) · Extra Spirit (~6′) · Extra Charge (~6′) · Rusted Barrel (~6′, ⚠ Δ −1.7, bán sau) · Grit (~6′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: Restorative Shot, Extra Spirit, Extra Charge, Rusted Barrel. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~12′, bán sau) · Spirit Shielding (~13′) · Healbane (~15′) · Enchanter's Emblem (~16′, Δ +2.1) · Rapid Recharge (~18′) · Reactive Barrier (~19′) · Compress Cooldown (~21′, phù phép 4) · Mystic Vulnerability (~23′, Δ +2.9) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~6′) → Rapid Recharge (~18′) · Grit (~6′) → Spirit Shielding (~13′) · Extra Spirit (~6′) → Improved Spirit (~12′) · Grit (~6′) → Reactive Barrier (~19′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, Δ +1.7, bán sau) · Escalating Exposure (~33′, Δ +2.2) · Spirit Burn (~34′, Δ +3.3) · Diviner's Kevlar (~35′, Δ +4.4) · Ethereal Shift (~36′, Δ +3.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Compress Cooldown (~21′) → Superior Cooldown (~26′) · Mystic Vulnerability (~23′) → Escalating Exposure (~33′). Hết 12 ô: bán theo thứ tự Rusted Barrel → Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Superior Duration (~28′, Δ +3.6) · Mystic Reverb (~36′, phù phép 1, Δ +4.6) · Witchmail (~39′, Δ +3.5) · Silencer (~39′, Δ +3.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~26′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~38′) · Counterspell (~26′, ⚠ Δ −1.5) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Weapon Shielding (~15′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~27′) · Divine Barrier (~34′) · Debuff Reducer (~31′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 61% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~12′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~18′ (nâng cấp không tốn thêm ô). 99% người chơi lối này mua.
- **Rusted Barrel** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~24′). Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 61% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~19′ (nâng cấp không tốn thêm ô).
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~29′). 93% người chơi lối này mua.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Grit mua trước đó. 95% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 82% người chơi lối này mua.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Charge mua trước đó. 99% người chơi lối này mua.
- **Reactive Barrier** (Cốt lõi giữa trận (10–22′)): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. Nâng từ Grit mua trước đó. 60% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Cảnh Trừu Tượng). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Escalating Exposure: giữ lại, nâng lên Escalating Exposure khoảng ~33′ (nâng cấp không tốn thêm ô). Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~32′). Thắng +1.7% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Vulnerability mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc. 78% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.3% so với món cùng giá mua cùng lúc. 71% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Thắng +4.4% so với món cùng giá mua cùng lúc.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.8% so với món cùng giá mua cùng lúc. 76% người chơi lối này mua.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Phù phép vào kỹ năng 1 (Mực Sống). Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Silencer** (Món mạnh thay thế): Thay thế: món súng mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 82% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 72% người chơi lối này mua.
- **Counterspell** (Kháng phép): Chống sát thương kỹ năng — mua khi địch nhiều tướng phép. Lưu ý: thắng −1.5% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 79% người chơi lối này mua.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 79% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Debuff Reducer** (Giải khống chế): Giảm 25% thời gian hiệu ứng xấu (choáng, làm chậm, câm lặng…) — mua khi địch nhiều khống chế.

</details>

### 2. Build Tank · Lì đòn

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **25.8%** số trận dùng build · thắng **47.8%** (+0.2 so với trung bình các lối) · 8 build, 171,523 trận

Món đặc trưng: **Diviner's Kevlar**

Kỹ năng: `1 1 3 3 2 1 4 1 4 4 4 3 3 2 2` · nâng tối đa 1. Mực Sống → 4. Cảnh Trừu Tượng → 3. Tranh Tĩnh Vật → 2. Nhập Tâm

Đã loại (nhiều build có nhưng thắng kém): Metal Skin (Δ −8.5), Bullet Resilience (Δ −2.8), Arctic Blast (Δ −4.2), Unstoppable (Δ −2.8), Plated Armor (Δ −3.9)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Spirit (~6′, bán sau) · Extra Charge (~6′) · Mystic Regeneration (~6′, bán sau) · Grit (~6′) · High-Velocity Rounds (~7′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: High-Velocity Rounds, Extra Spirit, Extra Charge, Mystic Regeneration. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Mystic Shot (~12′) · Spirit Shielding (~13′) · Healbane (~15′) · Enchanter's Emblem (~16′, Δ +2.1) · Spirit Lifesteal (~18′) · Rapid Recharge (~18′) · Mystic Vulnerability (~23′, Δ +2.9) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extra Charge (~6′) → Rapid Recharge (~18′) · Grit (~6′) → Spirit Shielding (~13′). |
| Sức mạnh cuối trận (20′+) | Spiritual Overflow (~32′) · Escalating Exposure (~33′, Δ +2.2) · Spirit Burn (~34′, Δ +3.3) · Diviner's Kevlar (~35′, Δ +4.4) · Ethereal Shift (~36′, Δ +3.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Vulnerability (~23′) → Escalating Exposure (~33′) · Spirit Lifesteal (~18′) → Spiritual Overflow (~32′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Extra Spirit → Mystic Regeneration. |
| Món mạnh thay thế | Superior Duration (~28′, Δ +3.6) · Mystic Reverb (~36′, Δ +4.6) · Witchmail (~39′, Δ +3.5) · Cheat Death (~42′, Δ +3.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Toxic Bullets (~26′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Indomitable (~36′) · Spellbreaker (~38′) · Spirit Resilience (~29′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Weapon Shielding (~15′) · Juggernaut (~36′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~27′) · Divine Barrier (~34′) · Reactive Barrier (~19′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~12′). 98% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~18′ (nâng cấp không tốn thêm ô). 95% người chơi lối này mua.
- **Mystic Regeneration** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~16′).
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~13′ (nâng cấp không tốn thêm ô).
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~12′).
- **Mystic Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 67% người chơi lối này mua.
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Grit mua trước đó. 64% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Thắng +2.1% so với món cùng giá mua cùng lúc.
- **Spirit Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Spiritual Overflow: giữ lại, nâng lên Spiritual Overflow khoảng ~32′ (nâng cấp không tốn thêm ô).
- **Rapid Recharge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Charge mua trước đó. 66% người chơi lối này mua.
- **Mystic Vulnerability** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Escalating Exposure: giữ lại, nâng lên Escalating Exposure khoảng ~33′ (nâng cấp không tốn thêm ô). Thắng +2.9% so với món cùng giá mua cùng lúc.
- **Spiritual Overflow** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương súng. Nâng từ Spirit Lifesteal mua trước đó. 98% người chơi lối này mua.
- **Escalating Exposure** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Mystic Vulnerability mua trước đó. Thắng +2.2% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Spirit Burn** (Sức mạnh cuối trận (20′+)): Khắc chế hồi máu: giảm 70% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. Thắng +3.3% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Diviner's Kevlar** (Sức mạnh cuối trận (20′+)): Cuối trận: giúp sống sót và giữ giao tranh lâu. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Thắng +4.4% so với món cùng giá mua cùng lúc. 96% người chơi lối này mua.
- **Ethereal Shift** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Thắng +3.8% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
- **Superior Duration** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Mystic Reverb** (Món mạnh thay thế): Thay thế: món phép mạnh khác. Thắng +4.6% so với món cùng giá mua cùng lúc.
- **Witchmail** (Món mạnh thay thế): Chống sát thương kỹ năng (+22% kháng phép) — mua khi địch nhiều tướng phép. Thắng +3.5% so với món cùng giá mua cùng lúc.
- **Cheat Death** (Món mạnh thay thế): Thay thế: món trâu / tiện ích mạnh khác. Thắng +3.6% so với món cùng giá mua cùng lúc.
- **Toxic Bullets** (Chống hồi máu): Khắc chế hồi máu: giảm 40% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu.
- **Indomitable** (Kháng phép): Chống sát thương kỹ năng (+10% kháng phép) — mua khi địch nhiều tướng phép. 95% người chơi lối này mua.
- **Spellbreaker** (Kháng phép): Chống sát thương kỹ năng (+18% kháng phép) — mua khi địch nhiều tướng phép. 100% người chơi lối này mua.
- **Spirit Resilience** (Kháng phép): Chống sát thương kỹ năng (+30% kháng phép) — mua khi địch nhiều tướng phép. 97% người chơi lối này mua.
- **Weapon Shielding** (Kháng đạn): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Juggernaut** (Kháng đạn): Chống sát thương súng — mua khi địch có tướng súng mạnh.
- **Dispel Magic** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói. 96% người chơi lối này mua.
- **Divine Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.
- **Reactive Barrier** (Giải khống chế): Giải hoặc miễn khống chế khi kích hoạt — bấm ngay lúc dính choáng/trói.

</details>

## Viscous

Thắng chung **45.7%** (hạng 39/44) · 3 lối build

### 1. Build AP · Nổ chiêu

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **42.9%** số trận dùng build · thắng **44.2%** (−1.9 so với trung bình các lối) · 13 build, 191,270 trận

Món đặc trưng: **Improved Spirit**

Kỹ năng: `1 1 2 3 1 4 4 4 1 4 3 3 3 2 2` · nâng tối đa 1. Bắn Tóe Chất Nhầy → 4. Linh Thạch Ma Cầu → 3. Thủy Thạch Thần Chưởng → 2. Khối Lập Phương Hộ Vệ

Đã loại (nhiều build có nhưng thắng kém): Express Shot (Δ −2.4), Mystic Shot (Δ −2.2), Weapon Shielding (Δ −2.9), Rescue Beam (Δ −3.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · High-Velocity Rounds (~5′, bán sau) · Mystic Expansion (~13′, phù phép 1) | Mua theo thứ tự trái → phải ngay từ đầu trận. Gây sát thương / đẩy lính: High-Velocity Rounds, Mystic Burst, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Spirit Strike (~12′) · Extra Spirit (~14′) · Enchanter's Emblem (~15′) · Improved Spirit (~17′, bán sau) · Warp Stone (~20′) · Compress Cooldown (~20′, phù phép 4) · Spirit Snatch (~21′) · Tankbuster (~22′) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~12′) → Spirit Snatch (~21′) · Mystic Burst (~4′) → Tankbuster (~22′) · Extra Spirit (~14′) → Improved Spirit (~17′). |
| Sức mạnh cuối trận (20′+) | Superior Cooldown (~26′, bán sau) · Greater Expansion (~26′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~34′, Δ +3.4) · Scourge (~40′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~13′) → Greater Expansion (~26′) · Compress Cooldown (~20′) → Superior Cooldown (~26′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Improved Spirit → Superior Cooldown. |
| Món mạnh thay thế | Torment Pulse (~26′, Δ +2.6) · Mystic Reverb (~34′, phù phép 1, Δ +3.3) · Witchmail (~38′, Δ +4.5) · Escalating Exposure (~39′, Δ +2.9) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~20′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Shielding (~16′) · Spirit Resilience (~30′) · Indomitable (~37′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Debuff Reducer (~30′) · Reactive Barrier (~24′) · Divine Barrier (~31′, ⚠ Δ −1.6) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~12′). 82% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 70% người chơi lối này mua.
- **Spirit Strike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~17′ (nâng cấp không tốn thêm ô).
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Món đặc trưng của lối AP — các lối khác hầu như không mua. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~30′). 68% người chơi lối này mua.
- **Warp Stone** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 62% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 4 (Linh Thạch Ma Cầu). Mảnh của Superior Cooldown: giữ lại, nâng lên Superior Cooldown khoảng ~26′ (nâng cấp không tốn thêm ô).
- **Spirit Snatch** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Spirit Strike mua trước đó. 88% người chơi lối này mua.
- **Tankbuster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Mystic Burst mua trước đó. 90% người chơi lối này mua.
- **Superior Cooldown** (Sức mạnh cuối trận (20′+)): Cuối trận: đồ chủ lực tăng sát thương kỹ năng. Nâng từ Compress Cooldown mua trước đó. Món tạm: bán khi hết ô (thường quanh ~33′). 92% người chơi lối này mua.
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

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **39.4%** số trận dùng build · thắng **49.0%** (+2.9 so với trung bình các lối) · 19 build, 175,914 trận

Món đặc trưng: **Melee Charge**, **Lifestrike**, **Point Blank**, **Colossus**

Kỹ năng: `1 1 2 3 1 3 4 3 3 2 2 2 4 4 4` · nâng tối đa 3. Thủy Thạch Thần Chưởng → 2. Khối Lập Phương Hộ Vệ → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Weapon Shielding (Δ −2.9), Restorative Locket (Δ −2.4), Metal Skin (Δ −11.2), Cursed Relic (Δ −5.5), Unstoppable (Δ −2.2), Plated Armor (Δ −3.6), Ethereal Shift (Δ −9.5), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Melee Lifesteal (~6′, Δ +1.7) · Close Quarters (~6′, Δ +1.6) · Extra Charge (~11′, bán sau) · Spirit Strike (~12′) · Mystic Expansion (~13′, phù phép 3) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Close Quarters, Mystic Burst, Extra Charge, Spirit Strike, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Melee Charge (~14′, Δ +2.6, bán sau) · Extra Health (~16′) · Lifestrike (~20′, Δ +1.9) · Compress Cooldown (~20′, phù phép 3, bán sau) · Point Blank (~20′, Δ +2.9) · Spirit Snatch (~21′) · Tankbuster (~22′) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~12′) → Spirit Snatch (~21′) · Melee Lifesteal (~6′) → Lifestrike (~20′) · Mystic Burst (~4′) → Tankbuster (~22′) · Close Quarters (~6′) → Point Blank (~20′). |
| Sức mạnh cuối trận (20′+) | Greater Expansion (~26′) · Colossus (~38′, Δ +4.8) · Witchmail (~38′, Δ +4.5) · Silencer (~40′, Δ +5.3) · Scourge (~40′, Δ +4.4) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Extra Health (~16′) → Colossus (~38′) · Mystic Expansion (~13′) → Greater Expansion (~26′). Hết 12 ô: bán theo thứ tự Extra Charge → Compress Cooldown → Melee Charge. |
| Món mạnh thay thế | Diviner's Kevlar (~34′, Δ +3.4) · Spellslinger (~37′, Δ +5.4) · Crippling Headshot (~37′, Δ +3.7) · Frenzy (~39′, Δ +5.4) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~20′) · Spirit Burn (~34′, Δ +1.7) · Inhibitor (~40′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~38′) · Indomitable (~37′) · Spirit Resilience (~30′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~24′) · Divine Barrier (~31′, ⚠ Δ −1.6) · Debuff Reducer (~30′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~20′ (nâng cấp không tốn thêm ô). Thắng +1.7% so với món cùng giá mua cùng lúc. 79% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Point Blank: giữ lại, nâng lên Point Blank khoảng ~20′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc. 64% người chơi lối này mua.
- **Extra Charge** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~23′). 80% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 3 (Thủy Thạch Thần Chưởng). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 98% người chơi lối này mua.
- **Melee Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~27′). Thắng +2.6% so với món cùng giá mua cùng lúc. 98% người chơi lối này mua.
- **Extra Health** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Colossus: giữ lại, nâng lên Colossus khoảng ~38′ (nâng cấp không tốn thêm ô).
- **Lifestrike** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Melee — các lối khác hầu như không mua. Nâng từ Melee Lifesteal mua trước đó. Thắng +1.9% so với món cùng giá mua cùng lúc. 80% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 3 (Thủy Thạch Thần Chưởng). Món tạm: bán khi hết ô (thường quanh ~26′). 74% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **17.7%** số trận dùng build · thắng **44.3%** (−1.8 so với trung bình các lối) · 8 build, 79,105 trận

Món đặc trưng: **Healing Booster**

Kỹ năng: `3 3 2 2 1 2 4 2 1 4 3 3 4 4 1` · nâng tối đa 2. Khối Lập Phương Hộ Vệ → 3. Thủy Thạch Thần Chưởng → 4. Linh Thạch Ma Cầu → 1. Bắn Tóe Chất Nhầy

Đã loại (nhiều build có nhưng thắng kém): Monster Rounds (Δ −2.8), Healing Nova (Δ −2.1), Weapon Shielding (Δ −2.9), Metal Skin (Δ −11.2), Unstoppable (Δ −2.2), Plated Armor (Δ −3.6), Echo Shard (Δ −3.2)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Mystic Burst (~4′) · Close Quarters (~6′, Δ +1.6, bán sau) · Grit (~9′, bán sau) · Spirit Strike (~12′) · Mystic Expansion (~13′, phù phép 1) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit. Gây sát thương / đẩy lính: Close Quarters, Mystic Burst, Spirit Strike, Mystic Expansion. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Extra Charge (~11′) · Enchanter's Emblem (~15′) · Healing Booster (~19′) · Healbane (~20′) · Compress Cooldown (~20′, phù phép 2, bán sau) · Spirit Snatch (~21′) · Tankbuster (~22′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Mystic Burst (~4′) → Tankbuster (~22′) · Spirit Strike (~12′) → Spirit Snatch (~21′). |
| Sức mạnh cuối trận (20′+) | Rapid Recharge (~24′, Δ +1.7) · Greater Expansion (~26′) · Spirit Burn (~34′, Δ +1.7) · Diviner's Kevlar (~34′, Δ +3.4) · Witchmail (~38′, Δ +4.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Expansion (~13′) → Greater Expansion (~26′) · Extra Charge (~11′) → Rapid Recharge (~24′). Hết 12 ô: bán theo thứ tự Grit → Close Quarters → Compress Cooldown. |
| Món mạnh thay thế | Phantom Strike (~33′, Δ +2.3) · Mystic Reverb (~34′, phù phép 1, Δ +3.3) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spirit Resilience (~30′) · Indomitable (~37′) · Spellbreaker (~38′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~37′) · Battle Vest (~17′, ⚠ Δ −1.9) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~24′) · Debuff Reducer (~30′) · Divine Barrier (~31′, ⚠ Δ −1.6) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Mystic Burst** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Tankbuster: giữ lại, nâng lên Tankbuster khoảng ~22′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~22′). Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~16′). 64% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~21′ (nâng cấp không tốn thêm ô).
- **Mystic Expansion** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Bắn Tóe Chất Nhầy). Mảnh của Greater Expansion: giữ lại, nâng lên Greater Expansion khoảng ~26′ (nâng cấp không tốn thêm ô). 94% người chơi lối này mua.
- **Extra Charge** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Mảnh của Rapid Recharge: giữ lại, nâng lên Rapid Recharge khoảng ~24′ (nâng cấp không tốn thêm ô).
- **Enchanter's Emblem** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. 64% người chơi lối này mua.
- **Healing Booster** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. 72% người chơi lối này mua.
- **Healbane** (Cốt lõi giữa trận (10–22′)): Khắc chế hồi máu: giảm 35% hồi máu của mục tiêu trúng đòn — mua khi địch có tướng/đồ hồi máu. 66% người chơi lối này mua.
- **Compress Cooldown** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 2 (Khối Lập Phương Hộ Vệ). Món tạm: bán khi hết ô (thường quanh ~26′). 73% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **81.7%** số trận dùng build · thắng **46.3%** (+0.1 so với trung bình các lối) · 26 build, 376,028 trận

Món đặc trưng: **Armor Piercer**, **Silencer**, **Lucky Shot**

Kỹ năng: `1 2 2 3 2 3 4 4 3 3 2 4 4 1 1` · nâng tối đa 3. Trườn Bò Cơ Động → 2. Nọc Độc Kết Liễu → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −3.4), Capacitor (Δ −4.2), Plated Armor (Δ −4.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′, bán sau) · Extra Spirit (~5′, bán sau) · Grit (~8′) · Rapid Rounds (~9′) · Extra Health (~12′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Grit, Extra Health. Gây sát thương / đẩy lính: Close Quarters, Rapid Rounds, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~11′) · Quicksilver Reload (~13′, phù phép 1, bán sau) · High-Velocity Rounds (~13′) · Extra Stamina (~15′) · Spirit Shielding (~15′) · Split Shot (~15′) · Burst Fire (~17′) · Stamina Mastery (~22′) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Rapid Rounds (~9′) → Burst Fire (~17′) · Extra Stamina (~15′) → Stamina Mastery (~22′) · Grit (~8′) → Spirit Shielding (~15′). |
| Sức mạnh cuối trận (20′+) | Lucky Shot (~33′, Δ +4.4) · Silencer (~34′, Δ +4.8) · Armor Piercer (~37′, Δ +2.9) · Frenzy (~38′, Δ +8.5) · Spellslinger (~38′, Δ +7.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: High-Velocity Rounds (~13′) → Armor Piercer (~37′). Hết 12 ô: bán theo thứ tự Extra Spirit → Extra Health → Quicksilver Reload → Close Quarters. |
| Món mạnh thay thế | Blood Tribute (~28′, Δ +6.4) · Glass Cannon (~30′, Δ +4.0) · Spiritual Overflow (~33′, Δ +3.9) · Inhibitor (~37′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +2.8) · Toxic Bullets (~27′, ⚠ Δ −1.7) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~28′, Δ +2.2) · Indomitable (~35′) · Spellbreaker (~35′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Giải khống chế | Unstoppable (~32′, Δ +1.7) · Debuff Reducer (~26′, Δ +4.5) · Dispel Magic (~27′, Δ +1.9) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~26′). 94% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~12′). 66% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~15′ (nâng cấp không tốn thêm ô).
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Burst Fire: giữ lại, nâng lên Burst Fire khoảng ~17′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~20′).
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Dao Găm Vặn Xoắn). Món tạm: bán khi hết ô (thường quanh ~26′). 78% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **14.8%** số trận dùng build · thắng **46.7%** (+0.5 so với trung bình các lối) · 12 build, 68,019 trận

Món đặc trưng: **Bullet Lifesteal**, **Dispel Magic**

Kỹ năng: `1 1 2 3 3 1 4 3 3 4 4 4 2 2 1` · nâng tối đa 3. Trườn Bò Cơ Động → 4. Dây Ném Hóa Đá → 1. Dao Găm Vặn Xoắn → 2. Nọc Độc Kết Liễu

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −4.2), Mercurial Magnum (Δ −3.4), Plated Armor (Δ −4.4), Juggernaut (Δ −2.7), Metal Skin (Δ −9.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Close Quarters (~3′, bán sau) · Extra Regen (~5′, bán sau) · Extra Spirit (~5′, bán sau) · Grit (~8′) · Rapid Rounds (~9′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Grit. Gây sát thương / đẩy lính: Close Quarters, Rapid Rounds, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~6′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Extra Stamina (~15′) · Spirit Shielding (~15′) · Split Shot (~15′) · Burst Fire (~17′) · Bullet Lifesteal (~18′, bán sau) · Reactive Barrier (~20′) · Stamina Mastery (~22′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extra Stamina (~15′) → Stamina Mastery (~22′) · Grit (~8′) → Spirit Shielding (~15′) · Rapid Rounds (~9′) → Burst Fire (~17′) · Grit (~8′) → Reactive Barrier (~20′). |
| Sức mạnh cuối trận (20′+) | Dispel Magic (~27′, Δ +1.9) · Blood Tribute (~28′, Δ +6.4) · Spirit Resilience (~28′, Δ +2.2) · Silencer (~34′, Δ +4.8) · Frenzy (~38′, Δ +8.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Hết 12 ô: bán theo thứ tự Extra Spirit → Close Quarters → Monster Rounds → Extra Regen → Bullet Lifesteal. |
| Món mạnh thay thế | Glass Cannon (~30′, Δ +4.0) · Lucky Shot (~33′, Δ +4.4) · Spiritual Overflow (~33′, Δ +3.9) · Inhibitor (~37′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~34′, Δ +2.8) · Toxic Bullets (~27′, ⚠ Δ −1.7) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Counterspell (~27′) · Spellbreaker (~35′) · Indomitable (~35′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~11′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~32′, Δ +1.7) · Debuff Reducer (~26′, Δ +4.5) · Divine Barrier (~37′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Close Quarters** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~26′). 100% người chơi lối này mua.
- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~28′).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~12′). 75% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Reactive Barrier: giữ lại, nâng lên Reactive Barrier khoảng ~20′ (nâng cấp không tốn thêm ô). 66% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Burst Fire: giữ lại, nâng lên Burst Fire khoảng ~17′ (nâng cấp không tốn thêm ô). 75% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~27′).
- **Extra Stamina** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Mảnh của Stamina Mastery: giữ lại, nâng lên Stamina Mastery khoảng ~22′ (nâng cấp không tốn thêm ô).
- **Spirit Shielding** (Cốt lõi giữa trận (10–22′)): Chống sát thương kỹ năng (+15% kháng phép) — mua khi địch nhiều tướng phép. Nâng từ Grit mua trước đó. 82% người chơi lối này mua.
- **Split Shot** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. 88% người chơi lối này mua.
- **Burst Fire** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 84% người chơi lối này mua.
- **Bullet Lifesteal** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng độ trâu / tiện ích để vào giao tranh. Món đặc trưng của lối Tank — các lối khác hầu như không mua. Món tạm: bán khi hết ô (thường quanh ~29′). 72% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **49.2%** số trận dùng build · thắng **52.8%** (+0.7 so với trung bình các lối) · 20 build, 312,468 trận

Món đặc trưng: **Armor Piercer**, **Frenzy**, **Bullet Resist Shredder**, **Silencer**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Spirit Shielding (Δ −4.0), Counterspell (Δ −2.5), Bullet Resilience (Δ −3.8), Metal Skin (Δ −11.1), Vampiric Burst (Δ −2.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′) · Opening Rounds (~5′) · Extended Magazine (~7′) · Rapid Rounds (~8′) · Sprint Boots (~12′, Δ +1.6) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Sprint Boots. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds, Extended Magazine, Rapid Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Titanic Magazine (~10′) · Swift Striker (~10′) · Quicksilver Reload (~12′, phù phép 1, bán sau) · Enduring Speed (~15′) · Fleetfoot (~16′) · Bullet Resist Shredder (~17′, Δ +1.6) · Mystic Vulnerability (~27′, Δ +7.3) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Sprint Boots (~12′) → Enduring Speed (~15′) · Extended Magazine (~7′) → Titanic Magazine (~10′) · Rapid Rounds (~8′) → Swift Striker (~10′). |
| Sức mạnh cuối trận (20′+) | Blood Tribute (~30′, Δ +6.9) · Escalating Exposure (~34′, Δ +6.4) · Silencer (~36′, Δ +5.2) · Frenzy (~38′, Δ +6.8) · Armor Piercer (~38′, Δ +3.5) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: High-Velocity Rounds (~2′) → Armor Piercer (~38′) · Mystic Vulnerability (~27′) → Escalating Exposure (~34′). Hết 12 ô: bán theo thứ tự Quicksilver Reload → Monster Rounds. |
| Món mạnh thay thế | Toxic Bullets (~26′, Δ +4.5) · Diviner's Kevlar (~34′, Δ +5.4) · Siphon Bullets (~34′, Δ +3.5) · Crippling Headshot (~36′, Δ +4.7) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~17′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spirit Resilience (~25′, Δ +2.0) · Witchmail (~36′, Δ +4.2) · Spellbreaker (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~33′) · Battle Vest (~10′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~38′) · Dispel Magic (~26′) · Debuff Reducer (~29′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Armor Piercer: giữ lại, nâng lên Armor Piercer khoảng ~38′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 90% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~10′ (nâng cấp không tốn thêm ô).
- **Sprint Boots** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Enduring Speed: giữ lại, nâng lên Enduring Speed khoảng ~15′ (nâng cấp không tốn thêm ô). Thắng +1.6% so với món cùng giá mua cùng lúc.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′).
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 99% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 82% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Bình Thuốc Giả Kim). Món tạm: bán khi hết ô (thường quanh ~23′). 92% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **43.8%** số trận dùng build · thắng **52.0%** (−0.1 so với trung bình các lối) · 12 build, 278,030 trận

Món đặc trưng: **Witchmail**, **Diviner's Kevlar**

Kỹ năng: `1 1 2 3 1 4 1 2 2 4 4 4 2 3 3` · nâng tối đa 1. Bình Thuốc Giả Kim → 4. Trận Chiến Cuối Cùng → 2. Ý Chí Sắt Đá → 3. Lời Thề Ràng Buộc

Đã loại (nhiều build có nhưng thắng kém): Mercurial Magnum (Δ −4.3), Plated Armor (Δ −4.7), Metal Skin (Δ −11.1), Return Fire (Δ −7.5), Bullet Resilience (Δ −3.8)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | High-Velocity Rounds (~2′, bán sau) · Opening Rounds (~5′) · Extended Magazine (~7′) · Rapid Rounds (~8′) · Extra Health (~8′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health. Gây sát thương / đẩy lính: High-Velocity Rounds, Opening Rounds, Extended Magazine, Rapid Rounds. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~5′, bán sau) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Battle Vest (~10′) · Titanic Magazine (~10′) · Swift Striker (~10′) · Quicksilver Reload (~12′, phù phép 1, bán sau) · Fortitude (~16′) · Fleetfoot (~16′) · Improved Spirit (~22′, Δ +2.5) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Extended Magazine (~7′) → Titanic Magazine (~10′) · Rapid Rounds (~8′) → Swift Striker (~10′) · Extra Health (~8′) → Fortitude (~16′). |
| Sức mạnh cuối trận (20′+) | Spirit Resilience (~25′, Δ +2.0) · Boundless Spirit (~31′, Δ +1.8) · Diviner's Kevlar (~34′, Δ +5.4) · Witchmail (~36′, Δ +4.2) · Frenzy (~38′, Δ +6.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Improved Spirit (~22′) → Boundless Spirit (~31′). Hết 12 ô: bán theo thứ tự High-Velocity Rounds → Quicksilver Reload → Monster Rounds. |
| Món mạnh thay thế | Toxic Bullets (~26′, Δ +4.5) · Siphon Bullets (~34′, Δ +3.5) · Crippling Headshot (~36′, Δ +4.7) · Silencer (~36′, Δ +5.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Healbane (~17′) · Inhibitor (~37′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~36′) · Indomitable (~35′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~33′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~26′) · Unstoppable (~38′) · Debuff Reducer (~29′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **High-Velocity Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~6′). 98% người chơi lối này mua.
- **Opening Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 99% người chơi lối này mua.
- **Extended Magazine** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Titanic Magazine: giữ lại, nâng lên Titanic Magazine khoảng ~10′ (nâng cấp không tốn thêm ô). 93% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~10′ (nâng cấp không tốn thêm ô). 77% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~16′ (nâng cấp không tốn thêm ô). 61% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. Món tạm: bán khi hết ô (thường quanh ~24′). 76% người chơi lối này mua.
- **Battle Vest** (Cốt lõi giữa trận (10–22′)): Chống sát thương súng (+18% kháng đạn) — mua khi địch có tướng súng mạnh. 96% người chơi lối này mua.
- **Titanic Magazine** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Extended Magazine mua trước đó. 96% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 79% người chơi lối này mua.
- **Quicksilver Reload** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Phù phép vào kỹ năng 1 (Bình Thuốc Giả Kim). Món tạm: bán khi hết ô (thường quanh ~23′). 99% người chơi lối này mua.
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

*Ý đồ: dồn sát thương súng: tốc bắn, băng đạn, sát thương đạn; đứng tầm an toàn bắn liên tục.*  
Chiếm **80.3%** số trận dùng build · thắng **50.1%** (−0.0 so với trung bình các lối) · 29 build, 977,453 trận

Món đặc trưng: **Spellslinger**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Healbane (Δ −4.2), Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~5′) · Quicksilver Reload (~7′, phù phép 1, bán sau) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Extra Health. Gây sát thương / đẩy lính: Rapid Rounds, Quicksilver Reload, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~2′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Tesla Bullets (~13′, ⚠ Δ −1.7, bán sau) · Sprint Boots (~15′, Δ +1.7) · Surge of Power (~17′, phù phép 1) · Enduring Speed (~18′) · Fortitude (~20′) · Dispel Magic (~20′) · Weakening Headshot (~22′, Δ +2.3) · Spirit Shredder (~24′, Δ +2.4) | Tạo sức mạnh chính cho lối Gun, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~10′) → Surge of Power (~17′) · Rapid Rounds (~8′) → Swift Striker (~13′) · Sprint Boots (~15′) → Enduring Speed (~18′) · Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Spirit Rend (~30′, Δ +3.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Crippling Headshot (~37′, Δ +3.9) · Spellslinger (~38′, Δ +7.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Spirit Shredder (~24′) → Spirit Rend (~30′) · Weakening Headshot (~22′) → Crippling Headshot (~37′). Hết 12 ô: bán theo thứ tự Tesla Bullets → Quicksilver Reload. |
| Món mạnh thay thế | Toxic Bullets (~27′, Δ +2.5) · Escalating Exposure (~35′, Δ +3.8) · Inhibitor (~38′, Δ +2.7) · Frenzy (~41′, Δ +6.5) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spellbreaker (~37′) · Spirit Resilience (~30′) · Spirit Shielding (~16′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Battle Vest (~14′) · Weapon Shielding (~20′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Debuff Reducer (~31′, Δ +2.8) · Reactive Barrier (~24′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 68% người chơi lối này mua.
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Món tạm: bán khi hết ô (thường quanh ~28′). 89% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô).
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 87% người chơi lối này mua.
- **Swift Striker** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Nâng từ Rapid Rounds mua trước đó. 98% người chơi lối này mua.
- **Tesla Bullets** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sát thương súng — nền tảng của lối. Món tạm: bán khi hết ô (thường quanh ~24′). Lưu ý: thắng −1.7% so với món cùng giá — giữ vì gần như bắt buộc với lối này. 84% người chơi lối này mua.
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

*Ý đồ: vừa bắn vừa nổ chiêu: đồ tăng cả sát thương đạn lẫn sức mạnh phép, chơi được nhiều tình huống.*  
Chiếm **11.1%** số trận dùng build · thắng **50.2%** (+0.1 so với trung bình các lối) · 5 build, 135,044 trận

Kỹ năng: `1 1 3 2 1 4 1 3 3 4 2 3 2 2 4` · nâng tối đa 1. Phi Bài Ma Thuật → 3. Đụng Là Sấy → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Capacitor (Δ −3.6), Metal Skin (Δ −10.2), Plated Armor (Δ −5.4)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Extra Regen (~5′) · Quicksilver Reload (~7′, phù phép 1, bán sau) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Regen, Extra Health. Gây sát thương / đẩy lính: Rapid Rounds, Quicksilver Reload, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~2′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Battle Vest (~14′) · Surge of Power (~17′, phù phép 1) · Enchanter's Emblem (~17′) · Fortitude (~20′) · Dispel Magic (~20′) · Weakening Headshot (~22′, Δ +2.3) | Tạo sức mạnh chính cho lối Gun-AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~10′) → Surge of Power (~17′) · Rapid Rounds (~8′) → Swift Striker (~13′) · Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Toxic Bullets (~27′, Δ +2.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Crippling Headshot (~37′, Δ +3.9) · Spellslinger (~38′, Δ +7.8) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Weakening Headshot (~22′) → Crippling Headshot (~37′). Hết 12 ô: bán theo thứ tự Quicksilver Reload. |
| Món mạnh thay thế | Spirit Rend (~30′, Δ +3.5) · Escalating Exposure (~35′, Δ +3.8) · Inhibitor (~38′, Δ +2.7) · Frenzy (~41′, Δ +6.5) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Spirit Burn (~38′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~37′) · Spirit Resilience (~30′) · Counterspell (~26′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~38′, Δ +1.5) · Weapon Shielding (~20′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Divine Barrier (~41′, Δ +2.6) · Debuff Reducer (~31′, Δ +2.8) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Extra Regen** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. 65% người chơi lối này mua.
- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 71% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô). 94% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 96% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 100% người chơi lối này mua.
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **8.6%** số trận dùng build · thắng **50.0%** (−0.1 so với trung bình các lối) · 6 build, 105,231 trận

Món đặc trưng: **Spirit Shielding**

Kỹ năng: `1 1 3 2 1 3 4 3 3 2 1 2 2 4 4` · nâng tối đa 3. Đụng Là Sấy → 1. Phi Bài Ma Thuật → 2. Tốc Biến Săn Mồi → 4. Trói Hồn

Đã loại (nhiều build có nhưng thắng kém): Healing Rite (Δ −2.6), Metal Skin (Δ −10.2), Capacitor (Δ −3.6), Healbane (Δ −4.2), Infuser (Δ −2.4), Opening Rounds (Δ −3.9), Plated Armor (Δ −5.4), Cultist Sacrifice (Δ −5.4), Headhunter (Δ −3.7), Bullet Resilience (Δ −5.0)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Quicksilver Reload (~7′, phù phép 1, bán sau) · Rapid Rounds (~8′) · Extra Health (~9′) · Extra Spirit (~10′) · Grit (~12′, Δ +2.2) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Extra Health, Grit. Gây sát thương / đẩy lính: Rapid Rounds, Quicksilver Reload, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Đi rừng & lên tiền | Monster Rounds (~2′) | Khoảng phút 5–12, khi đường đã đẩy hoặc đổi đường: dọn quái rừng và lính nhanh hơn để lên tiền sớm. |
| Cốt lõi giữa trận (10–22′) | Swift Striker (~13′) · Spirit Shielding (~16′) · Surge of Power (~17′, phù phép 1) · Enchanter's Emblem (~17′) · Fortitude (~20′) · Dispel Magic (~20′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Grit (~12′) → Spirit Shielding (~16′) · Rapid Rounds (~8′) → Swift Striker (~13′) · Extra Spirit (~10′) → Surge of Power (~17′) · Extra Health (~9′) → Fortitude (~20′). |
| Sức mạnh cuối trận (20′+) | Toxic Bullets (~27′, Δ +2.5) · Cheat Death (~34′, Δ +6.0) · Silencer (~37′, Δ +5.3) · Spellslinger (~38′, Δ +7.8) · Inhibitor (~38′, Δ +2.7) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Hết 12 ô: bán theo thứ tự Quicksilver Reload. |
| Món mạnh thay thế | Spirit Rend (~30′, Δ +3.5) · Escalating Exposure (~35′, Δ +3.8) · Crippling Headshot (~37′, Δ +3.9) · Divine Barrier (~41′, Δ +2.6) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Indomitable (~36′, Δ +1.6) · Spellbreaker (~37′) · Spirit Resilience (~30′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Battle Vest (~14′) · Juggernaut (~38′, Δ +1.5) · Weapon Shielding (~20′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Unstoppable (~38′, Δ +2.3) · Reactive Barrier (~24′) · Debuff Reducer (~31′, Δ +2.8) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Quicksilver Reload** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Phù phép vào kỹ năng 1 (Phi Bài Ma Thuật). Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Rapid Rounds** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Mảnh của Swift Striker: giữ lại, nâng lên Swift Striker khoảng ~13′ (nâng cấp không tốn thêm ô). 95% người chơi lối này mua.
- **Extra Health** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Fortitude: giữ lại, nâng lên Fortitude khoảng ~20′ (nâng cấp không tốn thêm ô). 92% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Surge of Power: giữ lại, nâng lên Surge of Power khoảng ~17′ (nâng cấp không tốn thêm ô). 83% người chơi lối này mua.
- **Grit** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Spirit Shielding: giữ lại, nâng lên Spirit Shielding khoảng ~16′ (nâng cấp không tốn thêm ô). Thắng +2.2% so với món cùng giá mua cùng lúc. 89% người chơi lối này mua.
- **Monster Rounds** (Đi rừng & lên tiền): Farm: +25% sát thương lên lính và quái rừng — dọn rừng nhanh hơn. 100% người chơi lối này mua.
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

*Ý đồ: áp sát đánh cận chiến: đấm lao, hút máu, tăng sát thương cận chiến; lao vào đúng lúc để kết liễu.*  
Chiếm **52.5%** số trận dùng build · thắng **47.9%** (+0.2 so với trung bình các lối) · 24 build, 502,105 trận

Món đặc trưng: **Lifestrike**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Plated Armor (Δ −2.9), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′) · Spirit Strike (~6′) · Stalker (~8′) · Extra Spirit (~10′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Restorative Shot, Stalker, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Mystic Shot (~14′) · Spirit Snatch (~15′) · Healbane (~15′) · Spirit Lifesteal (~15′) · Healing Booster (~17′) · Lifestrike (~19′) | Tạo sức mạnh chính cho lối Melee, nên có đủ trước phút ~22. Lên từ mảnh: Spirit Strike (~6′) → Spirit Snatch (~15′) · Melee Lifesteal (~4′) → Lifestrike (~19′). |
| Sức mạnh cuối trận (20′+) | Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Spirit Burn (~35′, Δ +3.5) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Hết 12 ô: bán theo thứ tự Extra Spirit → Restorative Shot. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +3.2) · Frenzy (~37′, Δ +8.8) · Echo Shard (~37′, phù phép 1, Δ +4.5) · Scourge (~40′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Chống hồi máu | Crippling Headshot (~38′) | Mua khi đối thủ hồi máu nhiều: tướng tự hồi, đồ hút máu (Lifestrike, Spirit Lifesteal, Bullet Lifesteal…) hoặc có người hồi máu cho đồng đội. Giảm hồi máu giúp hạ mục tiêu trước khi nó kịp hồi. |
| Kháng phép | Spellbreaker (~36′) · Spirit Resilience (~27′) · Counterspell (~25′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Bullet Resilience (~29′, ⚠ Δ −1.8) · Battle Vest (~16′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~27′, Δ +2.5) · Divine Barrier (~38′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 86% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Mảnh của Lifestrike: giữ lại, nâng lên Lifestrike khoảng ~19′ (nâng cấp không tốn thêm ô). 100% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~15′ (nâng cấp không tốn thêm ô). 88% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 87% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′).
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

*Ý đồ: trâu bò: nhiều máu, kháng và hồi phục; lao vào trước, giữ giao tranh, hút sát thương cho đồng đội.*  
Chiếm **34.2%** số trận dùng build · thắng **47.2%** (−0.4 so với trung bình các lối) · 4 build, 326,461 trận

Món đặc trưng: **Enchanter's Emblem**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Metal Skin (Δ −8.4), Plated Armor (Δ −2.9), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′, bán sau) · Spirit Strike (~6′, bán sau) · Stalker (~8′) · Extra Spirit (~10′, bán sau) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Restorative Shot, Stalker, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Grit (~13′) · Mystic Shot (~14′) · Healbane (~15′) · Spirit Lifesteal (~15′) · Enchanter's Emblem (~17′) · Healing Booster (~17′) · Reactive Barrier (~21′) | Tạo sức mạnh chính cho lối Tank, nên có đủ trước phút ~22. Lên từ mảnh: Grit (~13′) → Reactive Barrier (~21′). |
| Sức mạnh cuối trận (20′+) | Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Spirit Burn (~35′, Δ +3.5) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Hết 12 ô: bán theo thứ tự Extra Spirit → Spirit Strike → Melee Lifesteal → Restorative Shot. |
| Món mạnh thay thế | Escalating Exposure (~36′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Spellbreaker (~36′) · Spirit Resilience (~27′) · Counterspell (~25′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Bullet Resilience (~29′, ⚠ Δ −1.8) · Juggernaut (~36′) · Battle Vest (~16′) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Dispel Magic (~26′) · Debuff Reducer (~27′, Δ +2.5) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 100% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~24′). 100% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~15′). 100% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 99% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Món tạm: bán khi hết ô (thường quanh ~14′).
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

*Ý đồ: dồn sát thương kỹ năng (AP = sức mạnh phép): nổ chiêu, hồi chiêu nhanh, kéo dài hiệu ứng.*  
Chiếm **12.4%** số trận dùng build · thắng **48.0%** (+0.3 so với trung bình các lối) · 9 build, 118,050 trận

Món đặc trưng: **Mystic Vulnerability**, **Escalating Exposure**, **Spirit Shredder**

Kỹ năng: `3 2 2 1 2 1 4 1 1 3 3 3 4 4 4` · nâng tối đa 1. Tuyệt Kỹ Rút Kiếm → 3. Huyết Long Trảm → 4. Hóa Thân Bóng Tối → 2. Đu Dây Tiếp Cận

Đã loại (nhiều build có nhưng thắng kém): Boundless Spirit (Δ −3.5), Transcendent Cooldown (Δ −2.1)

| Khung | Trang bị | Ghi chú |
|---|---|---|
| Đi đường (0–10′) | Restorative Shot (~3′, bán sau) · Melee Lifesteal (~4′, bán sau) · Spirit Strike (~6′) · Stalker (~8′) · Extra Spirit (~10′) | Mua theo thứ tự trái → phải ngay từ đầu trận. Trụ đường: Melee Lifesteal. Gây sát thương / đẩy lính: Restorative Shot, Stalker, Spirit Strike, Extra Spirit. Giỏ đỏ = món tạm, bán khi hết ô; món khác giữ lại để nâng cấp. |
| Cốt lõi giữa trận (10–22′) | Improved Spirit (~13′, bán sau) · Mystic Shot (~14′) · Spirit Snatch (~15′) · Healbane (~15′) · Healing Booster (~17′) · Spirit Shredder (~19′, Δ +2.1) · Mystic Vulnerability (~24′, Δ +2.3) | Tạo sức mạnh chính cho lối AP, nên có đủ trước phút ~22. Lên từ mảnh: Extra Spirit (~10′) → Improved Spirit (~13′) · Spirit Strike (~6′) → Spirit Snatch (~15′). |
| Sức mạnh cuối trận (20′+) | Spirit Burn (~35′, Δ +3.5) · Escalating Exposure (~36′, Δ +3.2) · Witchmail (~36′, Δ +3.4) · Refresher (~37′, Δ +5.2) · Diviner's Kevlar (~37′, Δ +4.6) | Đồ chủ lực khi trận kéo dài, mua khi đủ tiền theo thứ tự trái → phải. Lên từ mảnh: Mystic Vulnerability (~24′) → Escalating Exposure (~36′). Hết 12 ô: bán theo thứ tự Melee Lifesteal → Improved Spirit → Restorative Shot. |
| Món mạnh thay thế | Hunter's Aura (~23′, Δ +2.7) · Mystic Reverb (~31′, phù phép 1, Δ +2.3) · Scourge (~40′, Δ +3.2) | Thắng cao hơn món cùng giá mua cùng lúc. Đổi vào chỗ món cuối trận khi đã đủ đồ chính hoặc trận cần kiểu sức mạnh này. |
| Kháng phép | Indomitable (~36′) · Spirit Resilience (~27′) · Spellbreaker (~36′) | Mua khi đối thủ có từ 2 tướng phép trở lên hoặc bạn chết chủ yếu vì kỹ năng. Món rẻ mua sớm để sống qua pha nổ chiêu, món đắt khi cần cả kháng lẫn sức mạnh. |
| Kháng đạn | Juggernaut (~36′) · Battle Vest (~16′) · Bullet Resilience (~29′, ⚠ Δ −1.8) | Mua khi bạn chết chủ yếu vì đạn: đối thủ có tướng súng xả đạn liên tục hoặc bắn tỉa. Món rẻ dùng giữa trận, món bậc IV khi tướng súng địch đã giàu. |
| Giải khống chế | Reactive Barrier (~21′) · Debuff Reducer (~27′, Δ +2.5) · Dispel Magic (~26′) | Mua khi bị khống chế liên tục (choáng, trói, kéo, câm lặng, làm chậm). Món chủ động bấm ngay khi dính khống chế; Debuff Reducer giảm sẵn thời gian hiệu ứng. |

<details><summary>Chú thích từng món</summary>

- **Restorative Shot** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. Món tạm: bán khi hết ô (thường quanh ~28′). 90% người chơi lối này mua.
- **Melee Lifesteal** (Đi đường (0–10′)): Đi đường: thêm máu / hồi phục để trụ lane lâu hơn. Món tạm: bán khi hết ô (thường quanh ~24′). 85% người chơi lối này mua.
- **Spirit Strike** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Spirit Snatch: giữ lại, nâng lên Spirit Snatch khoảng ~15′ (nâng cấp không tốn thêm ô). 97% người chơi lối này mua.
- **Stalker** (Đi đường (0–10′)): Đi đường: tăng sát thương súng để farm lính và đổi máu. 83% người chơi lối này mua.
- **Extra Spirit** (Đi đường (0–10′)): Đi đường: tăng sát thương chiêu để cấu máu, dọn lính. Mảnh của Improved Spirit: giữ lại, nâng lên Improved Spirit khoảng ~13′ (nâng cấp không tốn thêm ô). 87% người chơi lối này mua.
- **Improved Spirit** (Cốt lõi giữa trận (10–22′)): Giữa trận: tăng sức mạnh / hồi chiêu kỹ năng — nền tảng của lối. Nâng từ Extra Spirit mua trước đó. Món tạm: bán khi hết ô (thường quanh ~26′). 97% người chơi lối này mua.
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
