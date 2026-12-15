# Nghiên cứu build cho 30 tướng còn lại (15/12/2026)

Mục đích: tìm số liệu trước để dựng build cho các tướng còn lại theo cách các build chiều 15/12 đã làm. **Chưa sửa build nào trên trang.**

## 1. Các build mẫu

Có 17 build của 10 tướng được sửa trên trang chiều 15/12 (15:45–18:30 giờ VN). Các build này làm trên máy khác, máy này không có lịch sử phiên đó. Mình đọc thẳng từ trang live.

| Tướng | Build (★ = Khuyên dùng) |
|---|---|
| Abrams | ★ Abrams Đấu Sĩ · Melee Trâu |
| Apollo | ★ Sát Thủ Địa Ngục · AP |
| Bebop | ★ Bebop Súng Móc · Gun; Bebop Bom Phép · AP Burst |
| Celeste | ★ Celeste Phép Bùng Nổ · AP Burst; Celeste Semi Tank · Gun/AP |
| Drifter | ★ 1 Cào Mất Xác · Melee/AP; Cào Cào Cào Cào · Gun |
| Haze | ★ Ngủ Ngon Mơ Đẹp Nha · Gun (máy này làm) |
| McGinnis | ★ McGinnis Trụ Phép · AP; McGinnis Súng · Gun |
| Shiv | ★ Shiv Sát Thủ · AP; Shiv Đồ Tể · Gun |
| Vindicta | ★ Phù Thủy Trong Tay Có Súng · Gun/AP; AD · Gun |
| Yamato | ★ Yamato Sát Thủ · AP Burst; Yamato Đấu Sĩ · Melee Trâu |

Bạn nói 16 build. Trên trang có 17 vì tính cả build Haze do máy này làm.

## 2. Nguyên tắc rút ra

**Số build:** mỗi tướng chỉ 1–2 build. 4–6 build cũ được gộp lại hoặc xoá. ★ là lối người chơi rank cao chơi nhiều nhất hoặc thắng nhiều nhất. Lối thứ hai chỉ làm khi đó là một cách chơi khác hẳn và có đủ trận, kèm câu "Lối phụ, thắng ít hơn…".

**Tên:** phần lớn đặt theo mẫu `{Tướng} {vai} · {Loại}`, ví dụ "Bebop Súng Móc · Gun", "Yamato Sát Thủ · AP Burst". Vài build vẫn giữ tên vui như "Ngủ Ngon Mơ Đẹp Nha". Các loại đã dùng: Gun, AP, AP Burst, Gun/AP, Melee Trâu, Melee/AP.

**Tóm tắt:** một câu về lối chơi, thêm ý "lối chính / lối phụ" nếu có, kết bằng "Ba khung Đầu, Giữa, Cuối trận, mua từ trái sang phải."

**Khung trang bị:**
- **Đầu trận** 4–8 món, ghi chú cố định "Mua từ trái sang phải. Giỏ đỏ: bán khi hết ô." Món lane được đánh dấu giỏ đỏ (`sell`).
- **Giữa trận** 5–9 món. Ghi chú nêu món trục hoặc mốc giờ, ví dụ "Rapid Recharge cố lên trước phút 10".
- **Cuối trận** 5–8 món, chủ yếu món 6400. Ghi chú "Đủ tiền là mua ngay, trái sang phải. Khung này đủ cho trận 35–40 phút."
- **Khung tình huống:** Chống súng, Chống phép, Chống khống chế, Chống hồi máu, mỗi khung 1–4 món. Khung Trận dài (1–2 món) dùng khi đã mua hết khung Cuối trận. Haze thì gộp tất cả vào một khung hồng "Tình huống", mỗi món ghi khi nào cần mua.
- **Món nào cũng có ghi chú riêng** (`itemNotes`), một câu nói món đó làm gì và nâng từ món nào. Món phù phép thì gắn vào kỹ năng (`imbue`) và ghi tên kỹ năng ở ghi chú khung.

**Phần ghi chú build** gồm đúng các mục theo thứ tự: Ý đồ / Đi lane / Giữa trận / Cuối trận / Giao tranh / Nâng kỹ năng / "Hết ô thì bán theo thứ tự: …" / "Không nên mua: …" (kèm lý do, thường là "rank cao thắng thấp hơn rõ") / "Số liệu từ bản 26/11: trận rank Phantom trở lên, chỉ tính trận đi đúng lối này (…điều kiện tách…)".

**Nâng kỹ năng:** đủ 16 điểm.

**Cách lấy số liệu:**
- Nguồn: deadlock-api item-stats, chế độ đánh thường, từ bản 26/11, rank trung bình Phantom trở lên (`min_average_badge=90`).
- Tách lối bằng một món đánh dấu: có món đó thì tính vào lối này, không có thì tính vào lối kia. Ví dụ McGinnis: có Swift Striker là lối súng. Drifter: có Spirit Snatch, không Point Blank là lối cận chiến.
- Chọn món theo tỉ lệ mua trong lối, cộng với **lệch**. Lệch là tỉ lệ thắng của món so với các món mua cùng thời điểm, vì món mua muộn bao giờ cũng có tỉ lệ thắng cao sẵn. Món được mua nhiều mà lệch âm rõ thì đưa vào mục "Không nên mua".

## 3. Lỗi tìm thấy trong build mẫu

Có 2 ghi chú món chép từ build Infernus sang mà chưa sửa tên tướng:
- **Haze**, khung Tình huống, món Spirit Resilience: "…đỡ những pha dồn chiêu vào **Infernus**."
- **Apollo**, khung Đầu trận, món Spirit Lifesteal: "Lửa đốt là hồi máu, **Infernus** đứng đánh lâu không cần lùi."

## 4. Số liệu từng tướng

Infernus (2 build Gun/AP và Tank/AP, làm ngày 14/12) và Paige (build hỗ trợ, làm ngày 13/12) đã làm riêng nên không có ở đây.

Cách đọc: mỗi món ghi tỉ lệ mua trong lối, trong ngoặc là lệch, kèm "bán X%" nếu hơn nửa số trận bán món đó (ứng viên giỏ đỏ). Mỗi khung lấy 10 món mua nhiều nhất, xếp theo giờ mua. Lệch khoảng ±1 coi như ngang nhau.

Các tướng không tách thì xem chung một lối. Lưu ý: món đánh dấu mua càng muộn thì lối có món đó càng có tỉ lệ thắng cao sẵn.

### Tóm tắt đề xuất

| Tướng | Đề xuất |
|---|---|
| Seven | 1 build: ★ AP (Escalating Exposure 94%). Tách theo Titanic Magazine gần như không khác, không cần lối phụ. |
| Lady Geist | 1 build: ★ AP Burst. Escalating Exposure thắng cao hơn hẳn nhưng mua muộn nên số đẹp sẵn; đưa nó vào khung Cuối trận. |
| Wraith | 2 build: ★ Gun/AP (có Improved Spirit) và lối phụ Gun. Improved Spirit mua muộn (phút 20) nên phần chênh tỉ lệ thắng có một phần do mua muộn. |
| Paradox | 1 build: ★ Gun/AP (Sharpshooter 76%). Không Sharpshooter thắng ngang, không đủ khác để làm lối riêng. |
| Dynamo | 2 build: ★ AP tiện ích (không Headhunter, 69%) và lối phụ Gun (Headhunter). |
| Kelvin | 2 build: ★ AP (64%) và lối phụ Hỗ trợ (Healing Booster, 36%). Tỉ lệ thắng ngang nhau. |
| Holliday | 2 build: ★ Gun (58%) và lối phụ AP (Improved Spirit, 42%). Tỉ lệ thắng ngang nhau. |
| Calico | 2 build: ★ Melee Trâu (Lifestrike, 60%, thắng hơn) và lối phụ Melee/AP sát thủ. |
| Grey Talon | 1 build: ★ AP cầm cung. Có hay không Swift Striker thắng ngang, để Swift Striker là món tuỳ chọn. |
| Mo & Krill | 2 build: ★ Tank/AP (69%) và lối phụ AP Burst (Improved Spirit, thắng nhỉnh hơn). |
| Ivy | 2 build: ★ Gun (66%) và lối phụ Gun/AP (Improved Spirit). Có thể thêm món hỗ trợ (Healing Booster 32%) vào khung tình huống. |
| Warden | 2 build: ★ Gun (66% số trận) và lối phụ Gun/AP (Improved Spirit, thắng 55%). Improved Spirit mua muộn (phút 22) nên số thắng của lối này đẹp sẵn. |
| Lash | 2 build: ★ Gun/AP (Headhunter, 66%) và lối phụ AP. |
| Viscous | 2 build: ★ Melee/AP (Spirit Snatch, 59%, thắng 50%) và lối phụ AP (thắng 45%). Có thể bỏ lối phụ vì thắng thấp. |
| Pocket | 2 build: ★ Gun/AP (Swift Striker, 63%) và lối phụ AP (thắng nhỉnh hơn). Tướng đang yếu (45,5%). |
| Mirage | 1 build: ★ Gun/AP (Escalating Exposure 65%). Không Escalating Exposure chỉ thắng 38%, phần lớn do mua muộn. |
| Vyper | 2 build: ★ Gun (không Improved Spirit, thắng 54%) và lối phụ Gun/AP (56% số trận). Chọn ★ theo tỉ lệ thắng, hoặc theo số trận nếu bạn muốn. |
| Sinclair | 1 build: ★ AP. Fortitude chỉ 21%, để vào khung Chống súng. |
| Mina | 1 build: ★ AP (Improved Spirit 99%). Swift Striker thắng ngang, để tuỳ chọn. |
| Venator | 1 build: ★ Gun trâu (Fortitude 56%, thắng ngang lối không Fortitude). |
| Victor | 1 build: ★ AP (Improved Spirit, Escalating Exposure, Healing Booster đều trên 75%). Chỉ cần viết lại theo khung mới. |
| The Doorman | 2 build: ★ AP trâu (Fortitude, thắng 49%) và lối phụ AP Burst (thắng 46%). Có thể chỉ làm 1 build. |
| Billy | 1 build: ★ Melee Trâu (Spirit Snatch 92%, Lifestrike 72%). Point Blank thắng ngang, để tuỳ chọn. |
| Graves | 1 build: ★ Gun/AP. Escalating Exposure thắng 59% so với 46% nhưng mua muộn, đưa vào khung Cuối trận. |
| Deadman Danny | 1 build: ★ AP (Improved Spirit 90%). Sharpshooter thắng thấp hơn, cho vào mục không nên mua hoặc tuỳ chọn. |
| Rem | 1 build: ★ Hỗ trợ/AP (Healing Booster 85%, Guardian Ward 78%). |
| Silver | 1 build: ★ Gun/Melee (Hunter's Aura 84%). Lifestrike thắng ngang, để tuỳ chọn. |
| Rat King | 1 build: ★ Gun trâu (Fortitude 86%). Swift Striker thắng ngang, để tuỳ chọn. |
| Solomon | 1 build: ★ AP (Improved Spirit 96%, Superior Cooldown 92%). |
| Nurse Harrow | 2 build: ★ Gun hỗ trợ (62% số trận, Healing Booster 69%) và lối phụ Gun/AP (Improved Spirit, thắng 53%, nhưng mua muộn ở phút 20). |

Tổng: 14 tướng làm 2 build, 16 tướng làm 1 build, tức 44 build thay cho khoảng 135 build cũ. Thứ tự nâng kỹ năng chưa lấy, sẽ lấy lúc dựng từng tướng.

### Seven
Rank Phantom trở lên: 22.596 trận, thắng 54.9%.
**Đề xuất:** 1 build: ★ AP (Escalating Exposure 94%). Tách theo Titanic Magazine gần như không khác, không cần lối phụ.
Tách theo **Titanic Magazine** (mua trung bình phút 11): có 39% trận (thắng 55.6%), không có 61% (thắng 54.4%).
#### Có Titanic Magazine — 8.796 trận, thắng 55.6%
- Đầu trận (<12 phút): Extra Regen 15% (-2.1, bán 85%), Monster Rounds 93% (+1.6, bán 99%), Battle Vest 79% (+1.0), Extended Magazine 89% (+0.3, bán 100%), Enchanter's Emblem 80% (+0.5), Cultist Sacrifice 90% (+0.1), Suppressor 68% (+0.6), Extra Stamina 61% (+0.1, bán 100%), Titanic Magazine 100% (-0.1), Arcane Surge 87% (-0.3)
- Giữa trận (12–24): Healbane 78% (-0.3), Mystic Vulnerability 94% (-0.8, bán 96%), Fleetfoot 47% (+0.3), Extra Charge 21% (+0.2, bán 92%), Toxic Bullets 59% (-0.5), Spirit Lifesteal 68% (+1.2, bán 71%), Escalating Exposure 95% (-1.1), Extra Spirit 28% (+1.8, bán 98%), Rapid Recharge 28% (-0.4), Superior Duration 30% (-1.1)
- Cuối trận (≥24): Spirit Resilience 17% (-5.0), Leech 44% (+2.8), Debuff Reducer 35% (-1.8, bán 88%), Improved Spirit 25% (+3.8, bán 75%), Indomitable 13% (+4.7), Greater Expansion 13% (-1.0), Unstoppable 46% (-1.5), Infuser 16% (-0.3), Boundless Spirit 32% (+3.6), Spirit Burn 15% (+2.7)
- Ít người mua mà thắng cao: Bullet Resist Shredder 8% (+3.6)
- Nên tránh (lệch ≤ −2,5): Refresher 9% (-12.1), Metal Skin 9% (-8.3), Surge of Power 11% (-6.6), Spirit Resilience 17% (-5.0), Dispel Magic 8% (-2.8), Enduring Speed 14% (-2.7)
#### Không Titanic Magazine — 13.800 trận, thắng 54.4%
- Đầu trận (<12 phút): Monster Rounds 93% (+1.1, bán 95%), Extra Regen 24% (-0.3, bán 79%), Battle Vest 52% (+1.0), Extra Stamina 58% (+1.0, bán 100%), Arcane Surge 76% (+0.2), Cultist Sacrifice 83% (-0.0), Suppressor 42% (+0.4), Enchanter's Emblem 64% (+0.9), Grit 26% (+1.3, bán 98%), Extra Charge 25% (+0.1, bán 82%)
- Giữa trận (12–24): Healbane 81% (-0.4), Extra Spirit 31% (+0.8, bán 97%), Spirit Shredder 40% (+1.4, bán 56%), Mystic Vulnerability 92% (-1.0, bán 95%), Spirit Lifesteal 87% (-0.6, bán 63%), Duration Extender 45% (-0.3, bán 90%), Escalating Exposure 93% (-0.8), Toxic Bullets 45% (+1.1), Superior Duration 60% (+0.2), Debuff Reducer 41% (-3.0, bán 88%)
- Cuối trận (≥24): Spirit Rend 24% (+2.2), Leech 17% (+3.4), Spirit Resilience 17% (-1.1), Greater Expansion 24% (+0.6), Unstoppable 51% (-2.0), Indomitable 25% (+1.5), Spiritual Overflow 18% (+4.5), Infuser 30% (+0.2), Boundless Spirit 23% (+3.0), Refresher 16% (-8.1)
- Ít người mua mà thắng cao: Bullet Lifesteal 7% (+8.2)
- Nên tránh (lệch ≤ −2,5): Refresher 16% (-8.1), Debuff Reducer 41% (-3.0)

### Lady Geist
Rank Phantom trở lên: 13.228 trận, thắng 50.5%.
**Đề xuất:** 1 build: ★ AP Burst. Escalating Exposure thắng cao hơn hẳn nhưng mua muộn nên số đẹp sẵn; đưa nó vào khung Cuối trận.
Tách theo **Escalating Exposure** (mua trung bình phút 27): có 44% trận (thắng 56.3%), không có 56% (thắng 46.0%).
#### Có Escalating Exposure — 5.833 trận, thắng 56.3%
- Đầu trận (<12 phút): Extra Regen 76% (+1.6, bán 79%), Monster Rounds 48% (+2.3, bán 82%), Mystic Burst 96% (+1.5, bán 97%), Mystic Expansion 96% (+1.3, bán 77%), Arcane Surge 39% (+1.1), Suppressor 39% (+1.7), Extra Stamina 39% (+0.1, bán 98%), Sprint Boots 10% (-3.5, bán 94%), Enchanter's Emblem 80% (+1.5)
- Giữa trận (12–24): Spirit Lifesteal 96% (+0.9), Compress Cooldown 84% (+0.9, bán 76%), Healbane 84% (+0.6), Extra Spirit 30% (+1.9, bán 93%), Mystic Vulnerability 94% (-0.0, bán 99%), Tankbuster 93% (+0.2), Mystic Reverb 81% (+1.1), Warp Stone 69% (+1.9), Improved Spirit 32% (+0.6, bán 57%), Spirit Resilience 24% (-2.3)
- Cuối trận (≥24): Dispel Magic 12% (-7.4), Superior Cooldown 68% (-0.3), Greater Expansion 63% (+0.9), Escalating Exposure 100% (-1.1), Spirit Burn 62% (+3.0), Cheat Death 24% (+4.0), Boundless Spirit 25% (+4.9), Leech 10% (-0.7), Transcendent Cooldown 15% (-1.4)
- Ít người mua mà thắng cao: Refresher 7% (+3.5), Restorative Shot 8% (+3.0)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 12% (-7.4), Enduring Speed 10% (-4.2), Sprint Boots 10% (-3.5), Mystic Regeneration 8% (-2.8)
#### Không Escalating Exposure — 7.395 trận, thắng 46.0%
- Đầu trận (<12 phút): Restorative Shot 19% (+3.5, bán 69%), Extra Regen 71% (+3.8, bán 69%), Monster Rounds 56% (+3.4, bán 70%), Mystic Burst 91% (+2.5, bán 92%), Mystic Expansion 90% (+1.8, bán 61%), Extra Stamina 49% (+2.0, bán 99%), Arcane Surge 52% (+0.9), Suppressor 25% (+2.6), Enchanter's Emblem 64% (+1.6), Extra Spirit 25% (+1.0, bán 91%)
- Giữa trận (12–24): Spirit Lifesteal 87% (+0.3), Compress Cooldown 77% (-0.0, bán 54%), Healbane 70% (+0.4), Mystic Vulnerability 62% (+0.7), Kinetic Dash 25% (+0.1), Tankbuster 83% (-1.4), Spirit Resilience 37% (-0.4), Berserker 23% (-1.1), Mystic Reverb 71% (-0.6), Warp Stone 65% (-0.3)
- Cuối trận (≥24): Superior Cooldown 44% (-2.8), Greater Expansion 39% (-2.6), Spellslinger 15% (+3.0), Spirit Burn 36% (+2.5), Leech 11% (+1.5)
- Ít người mua mà thắng cao: Refresher 6% (+8.9), Boundless Spirit 8% (+6.0), Cheat Death 9% (+5.3), Bullet Lifesteal 7% (+5.1), Bullet Resist Shredder 7% (+3.5)
- Nên tránh (lệch ≤ −2,5): Mystic Regeneration 10% (-3.3), Dispel Magic 13% (-3.1), Enduring Speed 12% (-2.9), Superior Cooldown 44% (-2.8), Greater Expansion 39% (-2.6)

### Wraith
Rank Phantom trở lên: 14.426 trận, thắng 47.1%.
**Đề xuất:** 2 build: ★ Gun/AP (có Improved Spirit) và lối phụ Gun. Improved Spirit mua muộn (phút 20) nên phần chênh tỉ lệ thắng có một phần do mua muộn.
Tách theo **Improved Spirit** (mua trung bình phút 20): có 50% trận (thắng 49.6%), không có 50% (thắng 44.6%).
#### Có Improved Spirit — 7.201 trận, thắng 49.6%
- Đầu trận (<12 phút): Monster Rounds 93% (+4.1, bán 56%), Extra Regen 16% (+1.0, bán 66%), Quicksilver Reload 100% (+2.5), Battle Vest 35% (+2.1), Extra Health 16% (+5.2, bán 69%), Grit 39% (+1.9, bán 99%), Rapid Rounds 87% (+0.6, bán 97%), Tesla Bullets 91% (+0.4, bán 77%), Extra Spirit 83% (+0.4, bán 100%)
- Giữa trận (12–24): Spirit Shielding 39% (-1.3), Split Shot 38% (+0.0), Swift Striker 91% (-0.9), Surge of Power 44% (+1.4), Dispel Magic 86% (-1.1), Capacitor 70% (-2.4), Spirit Shredder 36% (-1.0), Improved Spirit 100% (-3.2, bán 72%), Spirit Lifesteal 41% (+0.4, bán 60%), Ricochet 54% (+1.2)
- Cuối trận (≥24): Toxic Bullets 52% (-2.8), Boundless Spirit 71% (-1.1), Mercurial Magnum 46% (+0.9), Spirit Resilience 13% (-6.9), Spirit Rend 19% (+0.3), Debuff Reducer 13% (-2.3, bán 73%), Spiritual Overflow 23% (+3.0), Cheat Death 32% (+6.5)
- Ít người mua mà thắng cao: Escalating Exposure 7% (+6.6), Sprint Boots 10% (+5.4), Bullet Lifesteal 6% (+5.2), Leech 8% (+4.3), Enchanter's Emblem 7% (+3.6), Silencer 8% (+3.4)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 13% (-6.9), Bullet Resist Shredder 30% (-3.8), Improved Spirit 100% (-3.2), Mystic Vulnerability 26% (-3.1), Toxic Bullets 52% (-2.8)
#### Không Improved Spirit — 7.225 trận, thắng 44.6%
- Đầu trận (<12 phút): Monster Rounds 93% (+6.0), Extra Regen 19% (+4.0, bán 51%), Quicksilver Reload 100% (+4.0, bán 69%), Extra Health 46% (+2.5, bán 56%), Rapid Rounds 86% (+2.3, bán 96%), Battle Vest 32% (+2.9), Cultist Sacrifice 11% (+0.5), Tesla Bullets 84% (+1.7), Extra Spirit 78% (+0.7, bán 97%), Grit 17% (+0.5, bán 96%)
- Giữa trận (12–24): Swift Striker 77% (-0.9), Surge of Power 89% (-1.5), Split Shot 35% (-1.3), Enduring Speed 28% (-1.0), Dispel Magic 77% (-1.7), Capacitor 37% (-1.1), Ricochet 61% (-1.0), Mercurial Magnum 69% (-1.4), Toxic Bullets 28% (-3.2), Spirit Lifesteal 46% (-0.7, bán 67%)
- Cuối trận (≥24): Spirit Resilience 14% (-3.9), Spirit Rend 18% (-2.4), Spiritual Overflow 34% (+3.3), Debuff Reducer 11% (-0.3, bán 73%), Cheat Death 16% (+6.8), Silencer 10% (+4.2)
- Ít người mua mà thắng cao: Spellslinger 5% (+9.1), Restorative Shot 7% (+8.7), Boundless Spirit 10% (+7.1), Healing Rite 10% (+4.7), Unstoppable 9% (+3.5)
- Nên tránh (lệch ≤ −2,5): Recharging Rush 14% (-4.2), Spirit Resilience 14% (-3.9), Toxic Bullets 28% (-3.2)

### Paradox
Rank Phantom trở lên: 24.309 trận, thắng 48.4%.
**Đề xuất:** 1 build: ★ Gun/AP (Sharpshooter 76%). Không Sharpshooter thắng ngang, không đủ khác để làm lối riêng.
Tách theo **Sharpshooter** (mua trung bình phút 11): có 76% trận (thắng 48.7%), không có 24% (thắng 47.6%).
#### Có Sharpshooter — 18.380 trận, thắng 48.7%
- Đầu trận (<12 phút): Restorative Shot 76% (+3.2), Headshot Booster 29% (+1.7, bán 82%), High-Velocity Rounds 88% (+2.0, bán 100%), Opening Rounds 70% (+2.0), Long Range 95% (+1.4, bán 100%), Battle Vest 86% (+1.6), Sharpshooter 100% (+0.4), Mystic Shot 16% (-1.2), Extra Health 43% (+1.7, bán 94%)
- Giữa trận (12–24): Headhunter 22% (+0.8), Slowing Hex 35% (-0.2), Extra Stamina 36% (-0.8, bán 83%), Fortitude 47% (+1.5), Mystic Burst 77% (-1.3, bán 96%), Express Shot 89% (-1.1), Hollow Point 65% (-0.7), Stamina Mastery 34% (-1.2), Tankbuster 89% (-1.6), Compress Cooldown 61% (-1.7, bán 61%)
- Cuối trận (≥24): Weakening Headshot 13% (+0.8, bán 51%), Superior Duration 12% (+0.2), Superior Cooldown 50% (-0.8), Mystic Reverb 61% (+3.2), Spirit Burn 27% (+5.1)
- Ít người mua mà thắng cao: Glass Cannon 9% (+5.6), Crippling Headshot 8% (+4.5)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 9% (-3.5)
#### Không Sharpshooter — 5.929 trận, thắng 47.6%
- Đầu trận (<12 phút): Restorative Shot 66% (+4.0), Headshot Booster 38% (+1.1, bán 93%), Monster Rounds 48% (+3.2, bán 90%), High-Velocity Rounds 49% (+1.9, bán 96%), Opening Rounds 49% (+2.1), Battle Vest 56% (+2.0), Cultist Sacrifice 39% (+1.6), Headhunter 35% (-0.7), Extra Stamina 39% (-0.5, bán 91%), Sprint Boots 38% (+0.6, bán 97%)
- Giữa trận (12–24): Slowing Hex 67% (-0.0), Duration Extender 68% (-0.3, bán 89%), Mystic Burst 50% (-0.2, bán 87%), Shadow Weave 26% (+0.9), Mystic Expansion 51% (+0.2, bán 65%), Stamina Mastery 30% (-0.6), Superior Duration 72% (-1.1), Compress Cooldown 54% (-2.0, bán 78%), Tankbuster 50% (-0.5), Echo Shard 46% (-1.4)
- Cuối trận (≥24): Arctic Blast 11% (+0.4), Superior Cooldown 60% (-0.6), Mystic Vulnerability 24% (+0.1), Greater Expansion 34% (-0.5), Vortex Web 25% (+2.9), Spirit Burn 18% (+5.5), Transcendent Cooldown 19% (+4.2), Escalating Exposure 11% (+0.1)
- Ít người mua mà thắng cao: Grit 6% (+6.3), Reactive Barrier 6% (+2.6)
- Nên tránh (lệch ≤ −2,5): Express Shot 15% (-4.6), Counterspell 10% (-3.8)

### Dynamo
Rank Phantom trở lên: 16.628 trận, thắng 54.2%.
**Đề xuất:** 2 build: ★ AP tiện ích (không Headhunter, 69%) và lối phụ Gun (Headhunter).
Tách theo **Headhunter** (mua trung bình phút 10): có 31% trận (thắng 53.3%), không có 69% (thắng 54.6%).
#### Có Headhunter — 5.130 trận, thắng 53.3%
- Đầu trận (<12 phút): Extra Regen 24% (-3.7, bán 58%), Headshot Booster 99% (+0.8, bán 100%), Extra Charge 91% (+0.3, bán 86%), Battle Vest 17% (+1.7), Mystic Burst 34% (-2.0, bán 74%), Sprint Boots 56% (+0.3, bán 96%), Trophy Collector 35% (-1.0), Headhunter 100% (-0.3), Extra Stamina 21% (-1.1, bán 98%), Bullet Resist Shredder 18% (+2.3)
- Giữa trận (12–24): Recharging Rush 81% (-0.1), Arcane Surge 31% (-1.2), Rapid Recharge 78% (-0.6), Enchanter's Emblem 33% (+0.6), Mystic Expansion 79% (-1.2, bán 66%), Enduring Speed 33% (+0.7), Warp Stone 75% (-1.6), Compress Cooldown 59% (-0.9, bán 66%), Duration Extender 58% (-0.4, bán 56%), Debuff Reducer 45% (-2.1, bán 80%)
- Cuối trận (≥24): Greater Expansion 57% (+0.2), Superior Cooldown 49% (+0.2), Superior Duration 43% (+0.4), Unstoppable 46% (-0.9), Indomitable 12% (+3.1), Refresher 49% (-0.1), Transcendent Cooldown 17% (+1.5)
- Ít người mua mà thắng cao: High-Velocity Rounds 8% (+4.8), Opening Rounds 8% (+3.6)
- Nên tránh (lệch ≤ −2,5): Extra Regen 24% (-3.7), Slowing Hex 10% (-2.6)
#### Không Headhunter — 11.498 trận, thắng 54.6%
- Đầu trận (<12 phút): High-Velocity Rounds 20% (+4.9, bán 97%), Headshot Booster 18% (-0.2), Extra Regen 19% (-0.9, bán 60%), Monster Rounds 25% (-0.3, bán 81%), Opening Rounds 20% (+4.6), Extra Charge 63% (+1.4, bán 61%), Sprint Boots 59% (+1.3, bán 98%), Extra Stamina 54% (+1.6, bán 99%), Trophy Collector 55% (+1.3), Arcane Surge 67% (+0.7)
- Giữa trận (12–24): Enchanter's Emblem 26% (+0.9), Mystic Expansion 83% (-0.5, bán 64%), Compress Cooldown 73% (-1.0, bán 76%), Rapid Recharge 35% (-0.9), Healing Booster 26% (+1.7), Duration Extender 72% (-0.8, bán 68%), Warp Stone 77% (-0.9), Spirit Resilience 18% (-2.0), Debuff Reducer 50% (-3.1, bán 83%), Superior Cooldown 63% (-0.4)
- Cuối trận (≥24): Superior Duration 57% (-0.7), Greater Expansion 57% (-1.3), Refresher 70% (-1.8), Indomitable 16% (+4.4), Unstoppable 51% (-3.0), Transcendent Cooldown 32% (+1.9), Cheat Death 11% (+2.6)
- Ít người mua mà thắng cao: Diviner's Kevlar 6% (+6.6), Extended Magazine 9% (+3.3)
- Nên tránh (lệch ≤ −2,5): Debuff Reducer 50% (-3.1), Unstoppable 51% (-3.0), Slowing Hex 9% (-2.7)

### Kelvin
Rank Phantom trở lên: 8.508 trận, thắng 48.8%.
**Đề xuất:** 2 build: ★ AP (64%) và lối phụ Hỗ trợ (Healing Booster, 36%). Tỉ lệ thắng ngang nhau.
Tách theo **Healing Booster** (mua trung bình phút 16): có 36% trận (thắng 49.2%), không có 64% (thắng 48.5%).
#### Có Healing Booster — 3.101 trận, thắng 49.2%
- Đầu trận (<12 phút): High-Velocity Rounds 26% (+2.4, bán 77%), Extra Charge 95% (+4.6, bán 91%), Extra Spirit 81% (+3.6, bán 96%), Battle Vest 18% (+0.7), Trophy Collector 42% (+2.1), Sprint Boots 48% (+2.9, bán 100%), Mystic Burst 38% (+1.6, bán 83%), Enchanter's Emblem 54% (+2.8), Healing Rite 27% (+2.1, bán 96%), Slowing Hex 27% (-0.6)
- Giữa trận (12–24): Improved Spirit 83% (+0.3, bán 56%), Healbane 65% (+0.0), Rapid Recharge 87% (+0.0), Healing Booster 100% (-1.0), Mystic Expansion 66% (+0.0, bán 71%), Mystic Vulnerability 35% (-1.2, bán 64%), Compress Cooldown 59% (-0.7, bán 88%), Duration Extender 34% (+1.7, bán 81%), Tankbuster 34% (-3.4), Superior Cooldown 70% (-0.6)
- Cuối trận (≥24): Greater Expansion 55% (-0.5), Superior Duration 40% (+1.4), Escalating Exposure 25% (+1.5), Boundless Spirit 48% (-0.3), Divine Barrier 14% (+2.4), Refresher 15% (+0.8), Healing Tempo 17% (+6.4), Spirit Burn 14% (+8.6), Transcendent Cooldown 19% (+1.9)
- Ít người mua mà thắng cao: Monster Rounds 10% (+3.9)
- Nên tránh (lệch ≤ −2,5): Knockdown 12% (-7.1), Alchemical Fire 9% (-4.9), Suppressor 13% (-4.5), Tankbuster 34% (-3.4)
#### Không Healing Booster — 5.407 trận, thắng 48.5%
- Đầu trận (<12 phút): High-Velocity Rounds 18% (+1.7, bán 90%), Extra Regen 15% (+3.1, bán 59%), Extra Charge 93% (+3.3, bán 82%), Extra Spirit 81% (+2.5, bán 96%), Battle Vest 27% (+2.7), Sprint Boots 64% (+2.9, bán 99%), Trophy Collector 54% (+1.6), Mystic Burst 37% (+2.8, bán 84%), Enchanter's Emblem 71% (+1.4), Slowing Hex 25% (-1.7)
- Giữa trận (12–24): Torment Pulse 44% (+1.4), Enduring Speed 38% (+0.8), Healbane 78% (+0.1), Improved Spirit 82% (+0.1, bán 65%), Mystic Expansion 67% (+1.5, bán 63%), Rapid Recharge 75% (+0.4), Mystic Vulnerability 70% (-0.4, bán 77%), Compress Cooldown 49% (+0.6, bán 85%), Duration Extender 39% (-0.5, bán 79%), Superior Cooldown 58% (+0.8)
- Cuối trận (≥24): Escalating Exposure 58% (+0.1), Superior Duration 42% (-1.0), Boundless Spirit 56% (+1.1), Mystic Reverb 13% (+9.6), Greater Expansion 48% (+0.7), Spirit Burn 32% (+4.4), Transcendent Cooldown 11% (+1.8)
- Ít người mua mà thắng cao: Monster Rounds 7% (+3.1), Extra Health 6% (+2.9)
- Nên tránh (lệch ≤ −2,5): Rescue Beam 8% (-6.5)

### Holliday
Rank Phantom trở lên: 17.214 trận, thắng 49.9%.
**Đề xuất:** 2 build: ★ Gun (58%) và lối phụ AP (Improved Spirit, 42%). Tỉ lệ thắng ngang nhau.
Tách theo **Improved Spirit** (mua trung bình phút 10): có 42% trận (thắng 50.5%), không có 58% (thắng 49.4%).
#### Có Improved Spirit — 7.306 trận, thắng 50.5%
- Đầu trận (<12 phút): Restorative Shot 28% (+5.2, bán 59%), Headshot Booster 37% (+3.0, bán 62%), Extra Charge 100% (+3.2, bán 100%), Extra Spirit 93% (+2.8, bán 100%), Trophy Collector 21% (+3.1), Rapid Recharge 100% (+1.3), Improved Spirit 100% (+1.1), Extra Stamina 90% (+0.4, bán 94%), Sprint Boots 29% (+1.9, bán 98%), Enchanter's Emblem 41% (-0.0)
- Giữa trận (12–24): Recharging Rush 93% (+0.6), Mystic Shot 24% (-0.6), Healbane 33% (-0.6), Opening Rounds 23% (-2.0), Mystic Burst 68% (+0.7, bán 94%), Stamina Mastery 89% (-1.1), Dispel Magic 39% (-2.1), Compress Cooldown 40% (-0.0, bán 83%), Duration Extender 52% (-0.6, bán 93%), Tankbuster 80% (-0.9)
- Cuối trận (≥24): Superior Duration 73% (-0.9), Superior Cooldown 44% (+0.7), Mystic Vulnerability 18% (+0.9, bán 64%), Boundless Spirit 48% (+0.6), Spirit Burn 20% (+5.2), Escalating Exposure 17% (+3.4), Cursed Relic 17% (-3.0), Transcendent Cooldown 13% (+1.3)
- Ít người mua mà thắng cao: Diviner's Kevlar 5% (+6.3), Extra Health 6% (+5.6), Battle Vest 7% (+3.7), Spirit Strike 6% (+3.1), Grit 7% (+3.0)
- Nên tránh (lệch ≤ −2,5): Surge of Power 20% (-3.1), Cursed Relic 17% (-3.0)
#### Không Improved Spirit — 9.908 trận, thắng 49.4%
- Đầu trận (<12 phút): Restorative Shot 45% (+4.0, bán 67%), Headshot Booster 39% (+2.9, bán 80%), Extra Charge 99% (+2.4, bán 99%), Battle Vest 72% (+2.6), Sprint Boots 15% (+0.2, bán 97%), Rapid Recharge 98% (+1.0), High-Velocity Rounds 55% (+1.5, bán 99%), Bullet Resist Shredder 44% (-0.2), Quicksilver Reload 30% (+2.9), Mystic Burst 21% (-0.2, bán 84%)
- Giữa trận (12–24): Recharging Rush 87% (+0.6), Long Range 64% (+0.2, bán 98%), Extra Stamina 53% (-0.4, bán 85%), Rapid Rounds 51% (-0.1, bán 99%), Swift Striker 69% (-0.7), Sharpshooter 72% (-0.5), Extended Magazine 46% (+0.7, bán 99%), Dispel Magic 61% (-0.1), Titanic Magazine 64% (-0.8), Stamina Mastery 50% (-1.3)
- Cuối trận (≥24): Superior Duration 20% (-2.7), Bullet Lifesteal 18% (+3.8, bán 63%), Superior Cooldown 13% (+0.3), Glass Cannon 17% (+4.6), Spirit Resilience 12% (-1.3), Lucky Shot 23% (+4.2), Spellslinger 23% (+4.0), Vampiric Burst 14% (+3.8), Crippling Headshot 12% (-2.1)
- Ít người mua mà thắng cao: Indomitable 8% (+3.6), Grit 10% (+3.4)
- Nên tránh (lệch ≤ −2,5): Extra Spirit 8% (-5.6), Duration Extender 16% (-3.7), Healbane 11% (-3.4), Counterspell 22% (-2.8), Superior Duration 20% (-2.7)

### Calico
Rank Phantom trở lên: 19.611 trận, thắng 49.8%.
**Đề xuất:** 2 build: ★ Melee Trâu (Lifestrike, 60%, thắng hơn) và lối phụ Melee/AP sát thủ.
Tách theo **Lifestrike** (mua trung bình phút 17): có 60% trận (thắng 50.9%), không có 40% (thắng 48.2%).
#### Có Lifestrike — 11.773 trận, thắng 50.9%
- Đầu trận (<12 phút): Melee Lifesteal 100% (+3.8, bán 100%), Stalker 98% (+2.5), Spirit Strike 97% (+2.0, bán 99%), Trophy Collector 38% (+1.5), Close Quarters 78% (+1.0, bán 52%), Cold Front 85% (+0.6, bán 85%), Sprint Boots 74% (+0.4, bán 100%)
- Giữa trận (12–24): Spirit Snatch 96% (-0.5), Enduring Speed 59% (-0.8), Hunter's Aura 87% (-0.3), Slowing Hex 17% (-2.4), Melee Charge 60% (-0.6, bán 57%), Lifestrike 100% (-1.8), Fleetfoot 29% (-0.8), Dispel Magic 41% (-2.6), Arctic Blast 74% (-1.2), Point Blank 30% (-0.8)
- Cuối trận (≥24): Mystic Vulnerability 22% (-2.4), Compress Cooldown 32% (+1.0, bán 82%), Improved Spirit 13% (-1.5, bán 64%), Crushing Fists 35% (+3.6), Superior Cooldown 45% (+1.9), Debuff Reducer 10% (+2.0, bán 57%), Scourge 18% (+0.2), Boundless Spirit 11% (+3.6), Escalating Exposure 10% (+1.4), Transcendent Cooldown 11% (+2.4)
- Ít người mua mà thắng cao: Spellbreaker 6% (+3.4)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 9% (-5.1), Counterspell 11% (-3.7), Dispel Magic 41% (-2.6)
#### Không Lifestrike — 7.838 trận, thắng 48.2%
- Đầu trận (<12 phút): Melee Lifesteal 97% (+4.2), Stalker 95% (+2.8), Spirit Strike 84% (+2.4, bán 98%), Close Quarters 29% (+2.8, bán 61%), Trophy Collector 47% (+2.0), Sprint Boots 80% (+1.6, bán 97%), Extended Magazine 15% (+3.0, bán 99%), Cold Front 82% (+0.9, bán 90%), Rapid Rounds 11% (+0.6, bán 99%), Swift Striker 11% (-0.3)
- Giữa trận (12–24): Enduring Speed 52% (+0.5), Spirit Snatch 82% (-0.5), Hunter's Aura 51% (-1.8), Spirit Shredder 19% (-0.3), Dispel Magic 56% (-3.6), Torment Pulse 33% (+0.1), Arctic Blast 74% (-1.8), Extra Spirit 35% (-0.4, bán 97%), Mystic Vulnerability 40% (-1.5), Improved Spirit 50% (-1.9, bán 65%)
- Cuối trận (≥24): Compress Cooldown 19% (+0.9, bán 79%), Focus Lens 16% (+3.5), Boundless Spirit 36% (+1.2), Superior Cooldown 26% (+0.3), Scourge 21% (+3.6), Spirit Burn 14% (+5.7), Escalating Exposure 12% (+4.1), Transcendent Cooldown 11% (+2.1)
- Ít người mua mà thắng cao: Battle Vest 9% (+4.2), Glass Cannon 10% (+3.9), Lucky Shot 7% (+3.6)
- Nên tránh (lệch ≤ −2,5): Healbane 15% (-4.4), Dispel Magic 56% (-3.6), Melee Charge 9% (-3.4), Tankbuster 10% (-2.7)

### Grey Talon
Rank Phantom trở lên: 14.752 trận, thắng 45.8%.
**Đề xuất:** 1 build: ★ AP cầm cung. Có hay không Swift Striker thắng ngang, để Swift Striker là món tuỳ chọn.
Tách theo **Swift Striker** (mua trung bình phút 11): có 49% trận (thắng 46.1%), không có 51% (thắng 45.5%).
#### Có Swift Striker — 7.289 trận, thắng 46.1%
- Đầu trận (<12 phút): Mystic Burst 88% (+3.8, bán 90%), Extra Charge 87% (+2.5, bán 95%), High-Velocity Rounds 71% (+1.4, bán 99%), Long Range 86% (+1.9, bán 97%), Rapid Rounds 81% (+1.8, bán 100%), Swift Striker 100% (+0.8), Battle Vest 53% (+0.7), Sharpshooter 88% (+0.3), Enchanter's Emblem 34% (-0.0), Extra Spirit 73% (-0.5, bán 97%)
- Giữa trận (12–24): Extra Stamina 79% (-0.3, bán 95%), Compress Cooldown 59% (+0.2, bán 69%), Mystic Shot 25% (+1.5), Improved Spirit 80% (-1.6, bán 80%), Grit 13% (+0.9, bán 97%), Stamina Mastery 84% (-1.4), Rapid Recharge 83% (-2.7), Recharging Rush 67% (-2.7), Tankbuster 79% (-3.6), Reactive Barrier 17% (-1.2)
- Cuối trận (≥24): Counterspell 25% (-2.8), Boundless Spirit 68% (-2.5), Superior Cooldown 48% (-2.3), Spirit Burn 36% (+1.6), Mystic Reverb 19% (+4.3)
- Ít người mua mà thắng cao: Lucky Shot 6% (+7.9), Restorative Shot 7% (+5.2), Bullet Lifesteal 9% (+4.5), Weakening Headshot 6% (+4.5), Glass Cannon 10% (+3.1), Transcendent Cooldown 6% (+2.6)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 10% (-5.2), Tankbuster 79% (-3.6), Counterspell 25% (-2.8), Recharging Rush 67% (-2.7), Rapid Recharge 83% (-2.7)
#### Không Swift Striker — 7.463 trận, thắng 45.5%
- Đầu trận (<12 phút): Mystic Burst 100% (+3.8, bán 96%), Extra Regen 12% (+2.8), Extra Charge 99% (+3.2, bán 96%), Extra Spirit 91% (+2.6, bán 99%), Improved Spirit 97% (+1.5, bán 80%), Opening Rounds 37% (+2.7), High-Velocity Rounds 46% (+1.9, bán 98%), Enchanter's Emblem 80% (+1.0), Compress Cooldown 82% (+0.4, bán 73%)
- Giữa trận (12–24): Mystic Shot 67% (+1.2), Extra Stamina 75% (-0.8, bán 92%), Long Range 28% (+0.5, bán 84%), Recharging Rush 70% (-0.5), Rapid Recharge 95% (-1.4), Stamina Mastery 80% (-0.7), Tankbuster 95% (-1.4), Sharpshooter 32% (-2.4), Superior Cooldown 65% (-2.0), Counterspell 27% (-2.4)
- Cuối trận (≥24): Boundless Spirit 79% (-0.5), Spirit Burn 53% (+2.6), Mystic Reverb 37% (+5.5), Transcendent Cooldown 12% (-2.6)
- Ít người mua mà thắng cao: Restorative Shot 5% (+8.7), Indomitable 9% (+5.8)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 9% (-4.2), Healbane 9% (-3.1), Transcendent Cooldown 12% (-2.6)

### Mo & Krill
Rank Phantom trở lên: 10.144 trận, thắng 47.6%.
**Đề xuất:** 2 build: ★ Tank/AP (69%) và lối phụ AP Burst (Improved Spirit, thắng nhỉnh hơn).
Tách theo **Improved Spirit** (mua trung bình phút 19): có 31% trận (thắng 48.9%), không có 69% (thắng 47.0%).
#### Có Improved Spirit — 3.131 trận, thắng 48.9%
- Đầu trận (<12 phút): Mystic Burst 98% (+2.8, bán 67%), Quicksilver Reload 83% (+1.9), Mystic Expansion 21% (-0.9, bán 54%), Trophy Collector 56% (+4.0), Sprint Boots 65% (+2.2, bán 100%), Cold Front 76% (+1.5), Extra Spirit 85% (+0.1, bán 100%)
- Giữa trận (12–24): Torment Pulse 92% (+0.5), Healbane 67% (+0.1), Enduring Speed 34% (-3.7), Warp Stone 54% (+0.2), Improved Spirit 100% (-1.8), Compress Cooldown 52% (-0.2, bán 86%), Duration Extender 52% (-0.5, bán 87%), Spirit Resilience 38% (-4.0), Superior Duration 66% (+0.3), Superior Cooldown 63% (+0.7)
- Cuối trận (≥24): Phantom Strike 26% (+2.1), Tankbuster 55% (-0.5), Boundless Spirit 45% (+1.7), Arctic Blast 29% (+5.8), Greater Expansion 11% (-0.7), Escalating Exposure 16% (+10.8), Scourge 17% (+3.8), Juggernaut 12% (-2.3), Witchmail 10% (-0.4), Transcendent Cooldown 19% (+6.9)
- Ít người mua mà thắng cao: Spirit Burn 6% (+8.3), Rebuttal 8% (+5.5)
- Nên tránh (lệch ≤ −2,5): Bullet Resilience 9% (-8.0), Dispel Magic 19% (-6.2), Debuff Reducer 17% (-4.9), Plated Armor 10% (-4.2), Spirit Resilience 38% (-4.0), Enduring Speed 34% (-3.7)
#### Không Improved Spirit — 7.013 trận, thắng 47.0%
- Đầu trận (<12 phút): Mystic Burst 97% (+3.1), Monster Rounds 20% (+4.5, bán 64%), Mystic Expansion 34% (+2.0), Quicksilver Reload 89% (+2.3), Sprint Boots 74% (+1.5, bán 99%), Trophy Collector 54% (+1.7), Extra Spirit 13% (-1.9), Cold Front 63% (+1.3)
- Giữa trận (12–24): Torment Pulse 87% (+0.6), Healbane 71% (+1.0), Enchanter's Emblem 28% (+0.3), Enduring Speed 43% (-1.1), Warp Stone 60% (-0.6), Compress Cooldown 58% (-0.5, bán 85%), Duration Extender 47% (-1.5, bán 83%), Spirit Resilience 50% (-1.1), Superior Cooldown 64% (-0.6), Superior Duration 55% (-1.2)
- Cuối trận (≥24): Phantom Strike 27% (+0.4), Debuff Reducer 16% (-1.5, bán 63%), Tankbuster 18% (-1.6), Greater Expansion 13% (-1.8), Arctic Blast 22% (+2.8), Scourge 25% (+6.3), Juggernaut 16% (-1.1), Escalating Exposure 14% (+6.3), Plated Armor 11% (-1.7), Transcendent Cooldown 24% (+5.9)
- Ít người mua mà thắng cao: Witchmail 9% (+3.4)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 15% (-6.5), Bullet Resilience 10% (-6.1), Return Fire 13% (-2.6)

### Ivy
Rank Phantom trở lên: 16.226 trận, thắng 50.4%.
**Đề xuất:** 2 build: ★ Gun (66%) và lối phụ Gun/AP (Improved Spirit). Có thể thêm món hỗ trợ (Healing Booster 32%) vào khung tình huống.
Tách theo **Improved Spirit** (mua trung bình phút 19): có 34% trận (thắng 51.5%), không có 66% (thắng 49.9%).
#### Có Improved Spirit — 5.494 trận, thắng 51.5%
- Đầu trận (<12 phút): Extended Magazine 53% (+3.1, bán 99%), Monster Rounds 39% (+2.2, bán 52%), Titanic Magazine 54% (+1.4), Tesla Bullets 52% (+1.2, bán 79%), Trophy Collector 24% (+4.3), Cold Front 25% (+1.0, bán 79%), Sprint Boots 24% (+4.9, bán 99%), Extra Charge 51% (+2.2, bán 81%), Arcane Surge 22% (+0.1), Enchanter's Emblem 30% (+1.7)
- Giữa trận (12–24): Active Reload 37% (-1.0), Mystic Expansion 58% (+0.4, bán 76%), Extra Spirit 76% (+0.3, bán 100%), Healbane 44% (-0.6), Capacitor 41% (-0.9), Improved Spirit 100% (-1.7), Mystic Vulnerability 42% (+0.0, bán 64%), Rapid Recharge 43% (-0.8), Greater Expansion 48% (-0.7), Superior Duration 36% (+1.8)
- Cuối trận (≥24): Vortex Web 24% (-1.4), Leech 21% (-2.7), Escalating Exposure 29% (+2.1), Healing Tempo 18% (+2.1), Lightning Scroll 19% (+0.6), Boundless Spirit 39% (+1.9), Spirit Burn 12% (+5.9)
- Ít người mua mà thắng cao: Diviner's Kevlar 9% (+4.6), Battle Vest 8% (+2.9)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 12% (-6.2), Spirit Resilience 21% (-3.8), Swift Striker 24% (-3.1), Leech 21% (-2.7), Transcendent Cooldown 10% (-2.5)
#### Không Improved Spirit — 10.732 trận, thắng 49.9%
- Đầu trận (<12 phút): Extended Magazine 80% (+3.5, bán 99%), Monster Rounds 43% (+2.4), Headshot Booster 13% (+4.7, bán 82%), Titanic Magazine 82% (+2.5), Healing Rite 15% (+1.0, bán 96%), Tesla Bullets 73% (+2.0, bán 65%), Extra Health 15% (+2.3), Sprint Boots 20% (+1.5, bán 98%), Battle Vest 40% (+3.1), Extra Charge 24% (-0.2, bán 69%)
- Giữa trận (12–24): Active Reload 54% (+0.2), Mystic Expansion 37% (+0.5, bán 76%), Healbane 45% (-0.5), Capacitor 48% (-1.0), Slowing Hex 26% (-1.3, bán 52%), Bullet Resist Shredder 36% (-0.0), Swift Striker 25% (-1.5), Healing Booster 35% (-0.2, bán 54%), Spirit Resilience 26% (-2.7), Greater Expansion 32% (+0.1)
- Cuối trận (≥24): Superior Duration 23% (-1.4), Siphon Bullets 28% (+1.3), Vortex Web 14% (-1.0), Superior Cooldown 16% (+2.0), Healing Tempo 21% (+3.5), Escalating Exposure 11% (+4.0), Lightning Scroll 11% (+1.1), Inhibitor 11% (+1.2)
- Ít người mua mà thắng cao: Transcendent Cooldown 6% (+6.0), Crippling Headshot 8% (+4.6), Silencer 9% (+2.8), Golden Goose Egg 9% (+2.7)
- Nên tránh (lệch ≤ −2,5): Suppressor 16% (-3.9), Dispel Magic 11% (-2.9), Spirit Resilience 26% (-2.7), Rusted Barrel 10% (-2.7), Toxic Bullets 22% (-2.5)

### Warden
Rank Phantom trở lên: 24.035 trận, thắng 51.4%.
**Đề xuất:** 2 build: ★ Gun (66% số trận) và lối phụ Gun/AP (Improved Spirit, thắng 55%). Improved Spirit mua muộn (phút 22) nên số thắng của lối này đẹp sẵn.
Tách theo **Improved Spirit** (mua trung bình phút 22): có 34% trận (thắng 55.2%), không có 66% (thắng 49.4%).
#### Có Improved Spirit — 8.208 trận, thắng 55.2%
- Đầu trận (<12 phút): High-Velocity Rounds 96% (+2.8, bán 99%), Monster Rounds 58% (+1.0, bán 75%), Opening Rounds 93% (+1.9), Extended Magazine 80% (+2.4, bán 100%), Battle Vest 68% (+0.6), Rapid Rounds 77% (+2.3, bán 100%), Titanic Magazine 88% (+1.8), Extra Health 47% (+2.0, bán 99%), Swift Striker 83% (+1.8), Quicksilver Reload 96% (+0.6, bán 97%)
- Giữa trận (12–24): Sprint Boots 39% (+5.0, bán 100%), Fortitude 53% (+0.6), Enduring Speed 51% (+3.3), Fleetfoot 93% (-0.0), Arcane Surge 47% (-4.1), Mercurial Magnum 94% (-0.9), Extra Spirit 69% (-0.5, bán 100%), Spirit Resilience 58% (+0.9), Improved Spirit 100% (-2.3, bán 65%), Spirit Lifesteal 63% (+0.7, bán 89%)
- Cuối trận (≥24): Toxic Bullets 32% (+2.0), Spiritual Overflow 71% (+1.9), Boundless Spirit 65% (+1.0), Juggernaut 19% (+1.1)
- Ít người mua mà thắng cao: Diviner's Kevlar 9% (+4.6)
- Nên tránh (lệch ≤ −2,5): Warp Stone 14% (-7.6), Dispel Magic 12% (-5.3), Healbane 17% (-4.3), Arcane Surge 47% (-4.1), Plated Armor 10% (-3.9)
#### Không Improved Spirit — 15.827 trận, thắng 49.4%
- Đầu trận (<12 phút): High-Velocity Rounds 95% (+3.6, bán 95%), Monster Rounds 31% (+1.7, bán 71%), Opening Rounds 86% (+2.7), Battle Vest 62% (+1.8), Extended Magazine 78% (+1.8, bán 100%), Rapid Rounds 78% (+1.9, bán 99%), Extra Health 47% (+2.0, bán 96%), Titanic Magazine 93% (+1.1), Swift Striker 88% (+1.1), Quicksilver Reload 95% (+0.1, bán 94%)
- Giữa trận (12–24): Sprint Boots 61% (+1.3, bán 99%), Bullet Lifesteal 15% (+2.3), Fortitude 49% (+0.1), Enduring Speed 83% (+0.1), Bullet Resist Shredder 47% (+0.1), Fleetfoot 90% (-0.3), Mercurial Magnum 92% (-1.5), Spirit Resilience 63% (-1.8), Toxic Bullets 42% (-1.7), Spirit Lifesteal 48% (+0.8, bán 84%)
- Cuối trận (≥24): Spiritual Overflow 56% (+1.9), Juggernaut 21% (-0.2)
- Ít người mua mà thắng cao: Silencer 6% (+7.5), Boundless Spirit 8% (+5.9), Witchmail 6% (+4.1), Siphon Bullets 10% (+4.1), Diviner's Kevlar 6% (+3.4), Armor Piercer 5% (+2.7)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 10% (-5.4), Extra Stamina 8% (-3.9), Arcane Surge 9% (-3.9)

### Lash
Rank Phantom trở lên: 33.839 trận, thắng 53.1%.
**Đề xuất:** 2 build: ★ Gun/AP (Headhunter, 66%) và lối phụ AP.
Tách theo **Headhunter** (mua trung bình phút 13): có 66% trận (thắng 53.7%), không có 34% (thắng 51.9%).
#### Có Headhunter — 22.370 trận, thắng 53.7%
- Đầu trận (<12 phút): Headshot Booster 99% (+0.8, bán 100%), Mystic Burst 99% (+0.4, bán 87%), Quicksilver Reload 94% (+0.5), Extra Spirit 39% (-1.9, bán 96%), Extra Charge 99% (-0.0), Bullet Resist Shredder 56% (+1.7), Improved Spirit 39% (-2.7, bán 52%)
- Giữa trận (12–24): Headhunter 100% (-0.6), Recharging Rush 62% (+0.9), Healbane 40% (-1.7), Extra Stamina 64% (-0.9, bán 94%), Mystic Expansion 55% (-1.9, bán 69%), Stamina Mastery 69% (-0.5), Dispel Magic 44% (-0.3), Sharpshooter 51% (+1.8), Tankbuster 85% (-0.7), Siphon Bullets 47% (+4.6)
- Cuối trận (≥24): Superior Cooldown 22% (-1.1), Greater Expansion 42% (-2.3), Weakening Headshot 20% (+7.9, bán 63%), Boundless Spirit 21% (+0.2), Debuff Reducer 24% (-1.2, bán 78%), Spirit Burn 14% (+3.6), Unstoppable 25% (-1.2), Crippling Headshot 17% (+8.8), Rapid Recharge 14% (-0.9), Refresher 23% (-14.7)
- Ít người mua mà thắng cao: Mercurial Magnum 8% (+3.3)
- Nên tránh (lệch ≤ −2,5): Refresher 23% (-14.7), Warp Stone 12% (-3.9), Mystic Shot 32% (-3.0), Improved Spirit 39% (-2.7)
#### Không Headhunter — 11.469 trận, thắng 51.9%
- Đầu trận (<12 phút): Headshot Booster 47% (-0.1), Mystic Burst 99% (+0.3, bán 94%), Quicksilver Reload 74% (-0.0), Extra Spirit 85% (+0.1, bán 99%), Extra Charge 98% (-0.0), Trophy Collector 16% (+0.2), Cold Front 18% (+1.6), Improved Spirit 94% (-0.1, bán 55%), Extra Stamina 85% (-0.2, bán 91%), Healbane 56% (-0.4)
- Giữa trận (12–24): Enchanter's Emblem 51% (-0.2), Mystic Expansion 84% (-1.0, bán 79%), Stamina Mastery 84% (-0.2), Majestic Leap 17% (+1.2), Tankbuster 93% (-1.0), Compress Cooldown 35% (-1.3, bán 81%), Dispel Magic 20% (-1.9), Magic Carpet 18% (+6.5), Greater Expansion 72% (-1.2), Superior Cooldown 39% (-0.9)
- Cuối trận (≥24): Boundless Spirit 53% (+1.5), Debuff Reducer 38% (-1.7, bán 78%), Mystic Reverb 20% (+8.7), Spirit Burn 30% (+4.5), Unstoppable 37% (-1.8), Refresher 47% (-6.7), Transcendent Cooldown 11% (-1.6)
- Ít người mua mà thắng cao: Indomitable 9% (+3.0)
- Nên tránh (lệch ≤ −2,5): Refresher 47% (-6.7)

### Viscous
Rank Phantom trở lên: 9.946 trận, thắng 48.1%.
**Đề xuất:** 2 build: ★ Melee/AP (Spirit Snatch, 59%, thắng 50%) và lối phụ AP (thắng 45%). Có thể bỏ lối phụ vì thắng thấp.
Tách theo **Spirit Snatch** (mua trung bình phút 20): có 59% trận (thắng 50.3%), không có 41% (thắng 44.8%).
#### Có Spirit Snatch — 5.876 trận, thắng 50.3%
- Đầu trận (<12 phút): Mystic Burst 95% (+1.2, bán 88%), High-Velocity Rounds 87% (+1.2, bán 98%), Melee Lifesteal 20% (+3.0, bán 94%), Mystic Shot 67% (+1.1), Express Shot 69% (+1.0), Sprint Boots 22% (-0.5, bán 99%), Trophy Collector 26% (-1.5), Battle Vest 20% (+2.0), Grit 35% (+1.4, bán 98%), Extra Stamina 29% (+2.7, bán 96%)
- Giữa trận (12–24): Arcane Surge 37% (+1.6), Spirit Shielding 30% (-0.2), Spirit Strike 85% (-0.4, bán 100%), Mystic Expansion 76% (-0.7, bán 78%), Warp Stone 44% (+0.1), Extra Spirit 33% (+0.6, bán 96%), Tankbuster 81% (-0.6), Spirit Snatch 100% (-1.2), Improved Spirit 43% (-1.1, bán 63%), Compress Cooldown 45% (+1.1, bán 89%)
- Cuối trận (≥24): Superior Cooldown 55% (-0.0), Crushing Fists 16% (-0.7), Greater Expansion 63% (+0.3), Spirit Resilience 11% (-0.9), Phantom Strike 13% (+3.1), Boundless Spirit 30% (+0.6), Spirit Burn 19% (+3.0), Diviner's Kevlar 10% (+5.8), Transcendent Cooldown 25% (+2.7)
- Ít người mua mà thắng cao: Ballistic Enchantment 7% (+4.1), Mystic Reverb 10% (+3.7), Bullet Resist Shredder 5% (+3.3), Extra Health 9% (+3.2)
- Nên tránh (lệch ≤ −2,5): Rescue Beam 20% (-5.9), Healbane 23% (-4.0), Healing Rite 18% (-3.2)
#### Không Spirit Snatch — 4.070 trận, thắng 44.8%
- Đầu trận (<12 phút): Mystic Burst 86% (+4.6, bán 86%), High-Velocity Rounds 51% (+1.8, bán 95%), Extra Stamina 51% (+3.6, bán 97%), Mystic Shot 34% (-2.2), Arcane Surge 61% (+3.4), Express Shot 34% (-2.6), Grit 29% (-0.7, bán 97%), Extra Spirit 46% (+2.0, bán 95%), Enchanter's Emblem 31% (+4.9), Mystic Expansion 64% (+2.7, bán 66%)
- Giữa trận (12–24): Spirit Shielding 23% (-1.3), Spirit Strike 12% (-2.8), Improved Spirit 55% (+1.7, bán 52%), Healbane 20% (-3.9), Warp Stone 52% (+0.8), Rescue Beam 25% (-1.4), Compress Cooldown 62% (+0.9, bán 82%), Tankbuster 73% (-1.7), Duration Extender 33% (+2.4, bán 62%), Superior Cooldown 61% (-0.1)
- Cuối trận (≥24): Greater Expansion 47% (-0.7), Spirit Resilience 12% (-3.4), Superior Duration 27% (+1.0), Phantom Strike 24% (+3.2), Mystic Reverb 10% (+3.9), Boundless Spirit 31% (+1.8), Diviner's Kevlar 16% (+5.7), Spirit Burn 19% (+3.7), Transcendent Cooldown 18% (+1.6)
- Ít người mua mà thắng cao: Extra Regen 7% (+8.9), Cold Front 5% (+7.6), Divine Barrier 6% (+6.5), Headshot Booster 5% (+5.0), Guardian Ward 9% (+4.2), Torment Pulse 7% (+3.7)
- Nên tránh (lệch ≤ −2,5): Weapon Shielding 10% (-5.0), Knockdown 9% (-4.9), Slowing Hex 9% (-3.9), Healbane 20% (-3.9), Spirit Resilience 12% (-3.4), Spirit Strike 12% (-2.8), Express Shot 34% (-2.6)

### Pocket
Rank Phantom trở lên: 15.943 trận, thắng 45.5%.
**Đề xuất:** 2 build: ★ Gun/AP (Swift Striker, 63%) và lối phụ AP (thắng nhỉnh hơn). Tướng đang yếu (45,5%).
Tách theo **Swift Striker** (mua trung bình phút 11): có 63% trận (thắng 44.8%), không có 37% (thắng 46.8%).
#### Có Swift Striker — 10.070 trận, thắng 44.8%
- Đầu trận (<12 phút): Restorative Shot 56% (+5.8, bán 70%), Extra Regen 38% (+4.1, bán 71%), Mystic Burst 97% (+4.1, bán 97%), Close Quarters 31% (+3.4), Monster Rounds 94% (+4.0, bán 100%), Battle Vest 62% (+2.0), Cold Front 46% (+2.8), Cultist Sacrifice 96% (+2.0), Rapid Rounds 78% (+1.8, bán 100%), Swift Striker 100% (+0.9)
- Giữa trận (12–24): Warp Stone 52% (-1.1), Mystic Vulnerability 16% (-1.0), Compress Cooldown 74% (-1.2, bán 96%), Tankbuster 95% (-1.7), Majestic Leap 79% (-0.3), Dispel Magic 38% (-1.9), Mystic Expansion 76% (-1.9, bán 72%), Superior Cooldown 90% (-2.3), Duration Extender 60% (-2.3, bán 91%), Superior Duration 77% (-1.8)
- Cuối trận (≥24): Spirit Burn 81% (-1.4), Greater Expansion 64% (-1.0), Arctic Blast 12% (+3.3), Ethereal Shift 23% (+3.6), Transcendent Cooldown 33% (+1.0), Boundless Spirit 11% (+2.2), Cheat Death 17% (+5.4)
- Ít người mua mà thắng cao: Diviner's Kevlar 6% (+5.4)
#### Không Swift Striker — 5.873 trận, thắng 46.8%
- Đầu trận (<12 phút): Restorative Shot 65% (+3.4, bán 60%), Extra Regen 15% (+3.6, bán 67%), Mystic Burst 99% (+2.6, bán 93%), Close Quarters 28% (-0.3), Cold Front 92% (+2.1), Monster Rounds 47% (+0.8, bán 96%), Battle Vest 10% (-2.9), Extra Spirit 58% (+3.1, bán 86%), Cultist Sacrifice 47% (-0.4), Enchanter's Emblem 76% (+0.9)
- Giữa trận (12–24): Mystic Shot 39% (+2.1), Improved Spirit 57% (+2.0), Majestic Leap 87% (-0.2), Compress Cooldown 71% (-0.3, bán 96%), Mystic Expansion 79% (+0.0, bán 74%), Warp Stone 37% (-0.2), Tankbuster 92% (-1.6), Superior Cooldown 87% (-1.6), Duration Extender 49% (-2.5, bán 92%), Spirit Burn 72% (-0.8)
- Cuối trận (≥24): Superior Duration 73% (-1.0), Greater Expansion 66% (-0.9), Arctic Blast 22% (+2.4), Boundless Spirit 24% (+2.9), Ethereal Shift 25% (+5.0), Transcendent Cooldown 34% (+2.4), Escalating Exposure 10% (+1.0), Cheat Death 11% (+5.6)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 24% (-5.0), Battle Vest 10% (-2.9), Duration Extender 49% (-2.5)

### Mirage
Rank Phantom trở lên: 6.381 trận, thắng 45.3%.
**Đề xuất:** 1 build: ★ Gun/AP (Escalating Exposure 65%). Không Escalating Exposure chỉ thắng 38%, phần lớn do mua muộn.
Tách theo **Escalating Exposure** (mua trung bình phút 26): có 65% trận (thắng 49.2%), không có 35% (thắng 38.0%).
#### Có Escalating Exposure — 4.120 trận, thắng 49.2%
- Đầu trận (<12 phút): Mystic Regeneration 95% (+2.8, bán 52%), Monster Rounds 41% (+0.8, bán 57%), Suppressor 74% (+0.9), Mystic Burst 20% (+3.3), Healbane 88% (+0.5), Extra Spirit 31% (+2.0, bán 77%), Compress Cooldown 89% (+1.0, bán 79%), Quicksilver Reload 11% (+3.1)
- Giữa trận (12–24): Enchanter's Emblem 10% (+2.5), Mystic Shot 19% (-0.6), Extended Magazine 66% (+0.9, bán 99%), Mystic Vulnerability 94% (-0.8, bán 100%), Dispel Magic 82% (-0.3), Titanic Magazine 89% (-0.5), Toxic Bullets 97% (-1.2), Spirit Shredder 37% (-1.6, bán 72%), Improved Spirit 23% (+0.4), Ricochet 90% (-0.9)
- Cuối trận (≥24): Spirit Rend 32% (+0.9), Escalating Exposure 100% (-3.2), Superior Cooldown 75% (-1.0), Spirit Resilience 13% (-5.5), Diviner's Kevlar 11% (+9.2), Inhibitor 32% (+1.6), Silencer 21% (+3.7), Boundless Spirit 11% (+1.9), Siphon Bullets 10% (-0.3), Transcendent Cooldown 14% (+0.5)
- Ít người mua mà thắng cao: Battle Vest 7% (+6.7), Headshot Booster 7% (+5.7), Spirit Lifesteal 9% (+5.6), Spiritual Overflow 9% (+4.6), Rusted Barrel 8% (+3.2)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 13% (-5.5), Escalating Exposure 100% (-3.2)
#### Không Escalating Exposure — 2.261 trận, thắng 38.0%
- Đầu trận (<12 phút): Mystic Regeneration 91% (+5.1), Monster Rounds 32% (+4.2), Rusted Barrel 25% (+7.1), Suppressor 65% (+3.1), Extra Spirit 33% (+2.0, bán 73%), Mystic Burst 16% (-0.4), Battle Vest 22% (+7.9), Compress Cooldown 82% (+0.4, bán 60%), Healbane 71% (-0.1), Quicksilver Reload 14% (-2.7)
- Giữa trận (12–24): Extended Magazine 62% (-0.2, bán 96%), Improved Spirit 22% (-2.2), Mystic Vulnerability 53% (-4.7), Titanic Magazine 76% (-2.7), Dispel Magic 72% (-2.9), Toxic Bullets 85% (-3.2), Spirit Shredder 28% (-2.4, bán 54%), Superior Cooldown 52% (-2.3), Spirit Rend 18% (-4.3), Ricochet 71% (-4.7)
- Cuối trận (≥24): Spirit Resilience 12% (-3.9), Inhibitor 21% (+3.9), Silencer 12% (+1.2)
- Ít người mua mà thắng cao: Spiritual Overflow 7% (+12.1), Slowing Hex 5% (+9.8), Spirit Lifesteal 9% (+8.9), Siphon Bullets 8% (+6.5), Headshot Booster 8% (+5.8), Mystic Shot 8% (+5.2)
- Nên tránh (lệch ≤ −2,5): Ricochet 71% (-4.7), Mystic Vulnerability 53% (-4.7), Extra Stamina 10% (-4.4), Spirit Rend 18% (-4.3), Spirit Resilience 12% (-3.9), Toxic Bullets 85% (-3.2), Dispel Magic 72% (-2.9), Quicksilver Reload 14% (-2.7)

### Vyper
Rank Phantom trở lên: 11.537 trận, thắng 53.1%.
**Đề xuất:** 2 build: ★ Gun (không Improved Spirit, thắng 54%) và lối phụ Gun/AP (56% số trận). Chọn ★ theo tỉ lệ thắng, hoặc theo số trận nếu bạn muốn.
Tách theo **Improved Spirit** (mua trung bình phút 9): có 56% trận (thắng 52.2%), không có 44% (thắng 54.2%).
#### Có Improved Spirit — 6.412 trận, thắng 52.2%
- Đầu trận (<12 phút): Close Quarters 91% (+4.4), Extra Regen 16% (+0.6, bán 76%), Monster Rounds 12% (+2.5, bán 68%), Extra Spirit 94% (+2.8, bán 100%), Battle Vest 68% (+4.6), Improved Spirit 100% (+1.6), Grit 23% (+0.5, bán 97%), Quicksilver Reload 95% (+1.1, bán 90%), Bullet Resist Shredder 78% (+1.4), Tesla Bullets 84% (+1.1)
- Giữa trận (12–24): Rapid Rounds 86% (+1.1, bán 99%), Spirit Shielding 24% (-2.6), Extra Stamina 60% (+1.0, bán 97%), Split Shot 90% (-0.5), Burst Fire 96% (-1.1), Stamina Mastery 70% (-0.2), Swift Striker 25% (+1.0), Bullet Lifesteal 26% (-0.9, bán 64%), Mercurial Magnum 88% (-1.0), Capacitor 39% (+1.2)
- Cuối trận (≥24): Debuff Reducer 49% (-0.5, bán 82%), Spirit Resilience 30% (-3.2), Unstoppable 49% (+0.8), Vampiric Burst 15% (+1.5), Ricochet 16% (+0.7), Silencer 24% (+5.3), Armor Piercer 12% (+3.5)
- Ít người mua mà thắng cao: Lucky Shot 7% (+9.9), Spellslinger 8% (+8.1), Spirit Lifesteal 5% (+7.0), Leech 6% (+4.8)
- Nên tránh (lệch ≤ −2,5): Enduring Speed 9% (-6.5), Fortitude 10% (-6.3), Fleetfoot 9% (-5.5), Extra Health 11% (-4.6), Point Blank 11% (-4.3), Reactive Barrier 10% (-3.7), Spirit Resilience 30% (-3.2), Spirit Shielding 24% (-2.6)
#### Không Improved Spirit — 5.125 trận, thắng 54.2%
- Đầu trận (<12 phút): Close Quarters 93% (+4.4, bán 60%), Extra Spirit 31% (+0.4, bán 52%), Monster Rounds 32% (+2.6, bán 64%), Grit 45% (+2.3, bán 97%), Rapid Rounds 88% (+1.9, bán 99%), Intensifying Magazine 34% (+2.0), Battle Vest 54% (+3.7), Swift Striker 56% (+0.6), Tesla Bullets 38% (+0.3, bán 55%), Spirit Shielding 40% (+0.5)
- Giữa trận (12–24): Split Shot 85% (-0.3), Burst Fire 96% (-0.3), Extra Stamina 27% (-0.2, bán 92%), Bullet Resist Shredder 25% (+1.7), Quicksilver Reload 57% (-1.5, bán 88%), Bullet Lifesteal 66% (-0.8, bán 63%), Stamina Mastery 30% (-1.0), Point Blank 35% (+0.0), Mercurial Magnum 58% (-1.0), Debuff Reducer 42% (-2.3, bán 76%)
- Cuối trận (≥24): Spirit Resilience 32% (-3.6), Vampiric Burst 35% (+0.2), Lucky Shot 25% (+3.0), Ricochet 16% (+4.2), Unstoppable 40% (-0.9), Silencer 18% (+4.6), Armor Piercer 14% (-0.7)
- Ít người mua mà thắng cao: Spiritual Overflow 7% (+5.4), Slowing Hex 7% (+4.4), Leech 8% (+4.4), Hunter's Aura 7% (+3.0)
- Nên tránh (lệch ≤ −2,5): Enduring Speed 11% (-5.6), Dispel Magic 13% (-4.4), Spirit Resilience 32% (-3.6), Sprint Boots 9% (-2.9)

### Sinclair
Rank Phantom trở lên: 8.151 trận, thắng 47.7%.
**Đề xuất:** 1 build: ★ AP. Fortitude chỉ 21%, để vào khung Chống súng.
Tách theo **Fortitude** (mua trung bình phút 15): có 21% trận (thắng 48.9%), không có 79% (thắng 47.4%).
#### Có Fortitude — 1.733 trận, thắng 48.9%
- Đầu trận (<12 phút): High-Velocity Rounds 44% (+1.6, bán 91%), Extra Charge 66% (+1.5, bán 96%), Extra Spirit 66% (+1.3, bán 98%), Opening Rounds 38% (+0.6), Extra Stamina 28% (+1.4, bán 98%), Grit 27% (+3.6, bán 99%), Improved Spirit 66% (+1.5, bán 74%), Arcane Surge 35% (+0.5), Rapid Recharge 63% (+0.9), Extra Health 87% (-0.7, bán 100%)
- Giữa trận (12–24): Enchanter's Emblem 54% (+0.7), Mystic Burst 30% (-0.8, bán 82%), Fortitude 100% (-0.4), Mystic Expansion 84% (-0.5, bán 87%), Duration Extender 62% (-2.3, bán 89%), Boundless Spirit 50% (+2.4), Compress Cooldown 35% (-0.1, bán 75%), Greater Expansion 81% (-1.3), Superior Duration 76% (-0.7), Tankbuster 31% (-2.3)
- Cuối trận (≥24): Mystic Slow 12% (+2.5, bán 56%), Mystic Vulnerability 24% (-2.5, bán 53%), Debuff Reducer 15% (-3.1, bán 71%), Superior Cooldown 41% (+1.3), Spirit Burn 29% (+5.3), Unstoppable 13% (-0.4), Diviner's Kevlar 17% (+8.7), Escalating Exposure 14% (+3.0)
- Ít người mua mà thắng cao: Divine Barrier 7% (+15.3), Magic Carpet 5% (+13.7), Mystic Reverb 8% (+8.1)
- Nên tránh (lệch ≤ −2,5): Sprint Boots 19% (-6.3), Healbane 10% (-6.1), Knockdown 10% (-3.6), Debuff Reducer 15% (-3.1)
#### Không Fortitude — 6.418 trận, thắng 47.4%
- Đầu trận (<12 phút): Monster Rounds 28% (+1.0, bán 52%), Extra Charge 89% (+2.4, bán 97%), High-Velocity Rounds 31% (+0.4, bán 95%), Extra Spirit 66% (+0.9, bán 97%), Opening Rounds 30% (-0.1), Mystic Burst 47% (+2.1, bán 87%), Sprint Boots 21% (+0.5, bán 95%), Rapid Recharge 85% (+1.2), Improved Spirit 64% (-0.1, bán 70%), Enchanter's Emblem 73% (+1.0)
- Giữa trận (12–24): Mystic Expansion 82% (+0.3, bán 67%), Healbane 33% (+0.4), Reactive Barrier 30% (+2.3), Tankbuster 43% (+0.4), Mystic Reverb 32% (+2.9), Boundless Spirit 46% (-1.0), Compress Cooldown 41% (-0.2, bán 78%), Mystic Vulnerability 39% (+1.1, bán 54%), Duration Extender 38% (-2.7, bán 83%), Greater Expansion 63% (-1.8)
- Cuối trận (≥24): Magic Carpet 14% (+6.4), Debuff Reducer 14% (-4.2, bán 75%), Superior Duration 49% (-1.6), Superior Cooldown 49% (-0.9), Spirit Burn 33% (+4.5), Unstoppable 12% (-4.8), Escalating Exposure 22% (+6.4), Diviner's Kevlar 13% (+4.5), Transcendent Cooldown 11% (+0.6)
- Ít người mua mà thắng cao: Extended Magazine 5% (+3.5), Titanic Magazine 6% (+3.3), Indomitable 8% (+3.2)
- Nên tránh (lệch ≤ −2,5): Knockdown 9% (-7.1), Unstoppable 12% (-4.8), Debuff Reducer 14% (-4.2), Slowing Hex 15% (-3.6), Warp Stone 15% (-3.4), Dispel Magic 20% (-3.1), Duration Extender 38% (-2.7), Counterspell 10% (-2.7)

### Mina
Rank Phantom trở lên: 21.991 trận, thắng 46.4%.
**Đề xuất:** 1 build: ★ AP (Improved Spirit 99%). Swift Striker thắng ngang, để tuỳ chọn.
Tách theo **Swift Striker** (mua trung bình phút 19): có 37% trận (thắng 46.3%), không có 63% (thắng 46.5%).
#### Có Swift Striker — 8.149 trận, thắng 46.3%
- Đầu trận (<12 phút): Extra Spirit 100% (+4.6, bán 100%), Mystic Burst 100% (+3.9, bán 98%), Quicksilver Reload 100% (+2.8), Improved Spirit 99% (+2.2, bán 84%), Mystic Expansion 92% (+2.4), Extra Health 38% (+1.8), Extra Stamina 96% (+1.2, bán 98%), Grit 49% (+0.8, bán 95%)
- Giữa trận (12–24): Dispel Magic 92% (-0.6), Stamina Mastery 98% (-0.5), Rapid Rounds 63% (-1.5, bán 100%), Spirit Shredder 62% (+0.9, bán 79%), Reactive Barrier 33% (-0.8), Tankbuster 98% (-1.7), Swift Striker 100% (-2.2), Toxic Bullets 56% (-2.9), Spirit Rend 56% (+0.5), Boundless Spirit 84% (-1.3)
- Cuối trận (≥24): Compress Cooldown 26% (+0.4, bán 82%), Spirit Burn 69% (+1.8), Superior Cooldown 36% (+1.0), Greater Expansion 41% (-0.0), Indomitable 12% (+1.4), Ethereal Shift 15% (+4.6), Transcendent Cooldown 12% (-1.1)
- Ít người mua mà thắng cao: Cheat Death 8% (+5.3)
- Nên tránh (lệch ≤ −2,5): Toxic Bullets 56% (-2.9)
#### Không Swift Striker — 13.842 trận, thắng 46.5%
- Đầu trận (<12 phút): Extra Spirit 100% (+4.9, bán 100%), Mystic Burst 100% (+4.2, bán 97%), Quicksilver Reload 100% (+2.8), Improved Spirit 99% (+2.5, bán 81%), Mystic Expansion 95% (+2.2), Extra Stamina 96% (+1.7, bán 98%), Extra Health 21% (+1.2), Grit 46% (+1.1, bán 93%)
- Giữa trận (12–24): Stamina Mastery 97% (-0.2), Spirit Sap 12% (+1.4), Spirit Shielding 28% (-0.7), Dispel Magic 91% (-0.7), Spirit Shredder 80% (-0.4, bán 75%), Tankbuster 97% (-1.6), Reactive Barrier 29% (-1.8), Toxic Bullets 40% (-2.2), Spirit Rend 63% (-1.8), Boundless Spirit 81% (-1.5)
- Cuối trận (≥24): Spirit Burn 72% (-0.0), Compress Cooldown 38% (-0.7, bán 79%), Greater Expansion 46% (-1.1), Superior Cooldown 47% (-1.1), Ethereal Shift 16% (+5.3), Transcendent Cooldown 12% (+0.2)
- Ít người mua mà thắng cao: Cheat Death 10% (+6.2)

### Venator
Rank Phantom trở lên: 25.409 trận, thắng 46.1%.
**Đề xuất:** 1 build: ★ Gun trâu (Fortitude 56%, thắng ngang lối không Fortitude).
Tách theo **Fortitude** (mua trung bình phút 13): có 56% trận (thắng 46.8%), không có 44% (thắng 45.2%).
#### Có Fortitude — 14.331 trận, thắng 46.8%
- Đầu trận (<12 phút): Restorative Shot 93% (+3.8, bán 76%), Close Quarters 71% (+3.1, bán 57%), Monster Rounds 73% (+2.2, bán 98%), Battle Vest 89% (+2.0), Cultist Sacrifice 72% (+1.1), Extra Health 87% (+1.3, bán 100%), Extended Magazine 45% (+1.6, bán 98%), Melee Charge 17% (+1.1), Rapid Rounds 40% (+0.8, bán 99%), Weakening Headshot 44% (+0.3)
- Giữa trận (12–24): Titanic Magazine 46% (+0.7), Fortitude 100% (+0.1), Sprint Boots 41% (+0.9, bán 100%), Swift Striker 55% (+0.3), Enduring Speed 60% (-0.1), Fleetfoot 66% (-0.1), Slowing Bullets 35% (-1.2, bán 98%), Hollow Point 52% (+0.0), Weighted Shots 46% (-1.2), Spirit Resilience 64% (-0.9)
- Cuối trận (≥24): Debuff Reducer 22% (-0.1, bán 60%), Spellslinger 15% (+3.6), Silencer 36% (+3.0), Lucky Shot 13% (+5.8), Siphon Bullets 32% (+3.6), Vampiric Burst 20% (+2.1), Crippling Headshot 14% (-1.8), Juggernaut 11% (+0.0)
- Ít người mua mà thắng cao: High-Velocity Rounds 7% (+2.9), Spellbreaker 10% (+2.5)
- Nên tránh (lệch ≤ −2,5): Counterspell 13% (-6.0), Dispel Magic 15% (-2.9), Extra Charge 14% (-2.8), Rapid Recharge 19% (-2.6)
#### Không Fortitude — 11.078 trận, thắng 45.2%
- Đầu trận (<12 phút): Restorative Shot 92% (+4.4, bán 74%), Close Quarters 88% (+3.1, bán 56%), Monster Rounds 78% (+2.4, bán 98%), Battle Vest 95% (+2.7), Cultist Sacrifice 77% (+1.3), Melee Charge 33% (+0.9), Rapid Rounds 39% (+1.2, bán 99%)
- Giữa trận (12–24): Extended Magazine 43% (+0.7, bán 94%), Warp Stone 58% (-0.5), Swift Striker 51% (-0.4), Sprint Boots 40% (+1.7, bán 99%), Enduring Speed 55% (+0.9), Slowing Bullets 55% (-0.4, bán 98%), Bullet Lifesteal 46% (+1.2, bán 56%), Fleetfoot 63% (-0.4), Weighted Shots 68% (-1.0), Spirit Resilience 68% (-1.4)
- Cuối trận (≥24): Rapid Recharge 14% (-1.6), Lucky Shot 30% (+2.1), Silencer 36% (+2.8), Vampiric Burst 28% (+1.4), Siphon Bullets 19% (+2.0), Juggernaut 13% (+5.2), Spellbreaker 12% (+2.2), Unstoppable 11% (-0.9)
- Ít người mua mà thắng cao: Glass Cannon 5% (+4.2), Mystic Expansion 8% (+4.1)
- Nên tránh (lệch ≤ −2,5): Counterspell 15% (-4.3), Point Blank 17% (-2.7), Crippling Headshot 8% (-2.6)

### Victor
Rank Phantom trở lên: 9.243 trận, thắng 51.6%.
**Đề xuất:** 1 build: ★ AP (Improved Spirit, Escalating Exposure, Healing Booster đều trên 75%). Chỉ cần viết lại theo khung mới.
#### Một lối chung — 9.243 trận, thắng 51.6%
- Đầu trận (<12 phút): Extra Spirit 81% (+4.0, bán 97%), Extra Regen 21% (+1.2, bán 57%), High-Velocity Rounds 23% (+5.6, bán 98%), Monster Rounds 23% (+2.9, bán 74%), Improved Spirit 78% (+2.9), Opening Rounds 23% (+4.2), Torment Pulse 71% (+1.5), Extra Charge 25% (-0.3, bán 55%), Sprint Boots 66% (+0.9, bán 99%), Spirit Lifesteal 88% (+0.3, bán 91%)
- Giữa trận (12–24): Enduring Speed 88% (-0.3), Healing Booster 75% (-0.7), Fleetfoot 19% (-0.3), Mystic Vulnerability 81% (-1.8, bán 89%), Mystic Expansion 72% (-1.3, bán 63%), Healbane 23% (-2.1), Infuser 76% (-2.0), Escalating Exposure 75% (-1.8), Warp Stone 36% (-0.2), Compress Cooldown 45% (-0.2, bán 81%)
- Cuối trận (≥24): Spirit Resilience 27% (-4.2), Debuff Reducer 11% (-3.0, bán 51%), Greater Expansion 49% (+1.4), Superior Cooldown 48% (+0.7), Ethereal Shift 24% (+4.5), Juggernaut 17% (+1.5), Plated Armor 13% (-1.1), Refresher 22% (+4.7), Transcendent Cooldown 21% (+7.3), Boundless Spirit 11% (+5.7)
- Ít người mua mà thắng cao: Scourge 7% (+6.8), Extra Health 8% (+4.8)
- Nên tránh (lệch ≤ −2,5): Rapid Recharge 13% (-4.9), Spirit Resilience 27% (-4.2), Debuff Reducer 11% (-3.0)

### The Doorman
Rank Phantom trở lên: 9.443 trận, thắng 47.3%.
**Đề xuất:** 2 build: ★ AP trâu (Fortitude, thắng 49%) và lối phụ AP Burst (thắng 46%). Có thể chỉ làm 1 build.
Tách theo **Fortitude** (mua trung bình phút 15): có 50% trận (thắng 48.8%), không có 50% (thắng 45.9%).
#### Có Fortitude — 4.705 trận, thắng 48.8%
- Đầu trận (<12 phút): Monster Rounds 31% (+1.5, bán 65%), High-Velocity Rounds 70% (+2.2, bán 97%), Battle Vest 35% (+1.9), Opening Rounds 67% (+1.6), Extra Charge 62% (+2.5, bán 82%), Mystic Burst 72% (+1.6, bán 83%), Extra Stamina 28% (+1.6, bán 98%), Kinetic Dash 34% (+0.9), Mystic Expansion 87% (+0.6, bán 76%), Extra Health 90% (+0.4, bán 100%)
- Giữa trận (12–24): Extra Spirit 42% (+1.4, bán 93%), Fortitude 100% (-0.4), Slowing Hex 61% (-2.0, bán 63%), Rapid Recharge 53% (+0.7), Improved Spirit 49% (-0.7, bán 61%), Hollow Point 21% (-0.7), Warp Stone 30% (-2.6), Compress Cooldown 32% (-1.4, bán 82%), Tankbuster 63% (-1.4), Greater Expansion 67% (-1.7)
- Cuối trận (≥24): Vortex Web 40% (-4.6), Superior Cooldown 37% (-2.0), Boundless Spirit 33% (+1.2), Cheat Death 26% (+2.0), Spirit Burn 18% (+5.4), Cursed Relic 10% (-2.6), Transcendent Cooldown 14% (+1.6)
- Ít người mua mà thắng cao: Extra Regen 8% (+7.3), Mystic Reverb 7% (+6.1), Divine Barrier 6% (+5.5), Lucky Shot 8% (+4.9)
- Nên tránh (lệch ≤ −2,5): Knockdown 11% (-4.9), Vortex Web 40% (-4.6), Cursed Relic 10% (-2.6), Warp Stone 30% (-2.6)
#### Không Fortitude — 4.738 trận, thắng 45.9%
- Đầu trận (<12 phút): High-Velocity Rounds 48% (+2.4, bán 97%), Monster Rounds 16% (-0.0, bán 69%), Opening Rounds 42% (+2.5), Extra Charge 85% (+1.7, bán 73%), Mystic Burst 82% (+2.1, bán 74%), Sprint Boots 45% (+1.1, bán 97%), Trophy Collector 46% (+0.7), Mystic Expansion 90% (+0.3, bán 75%), Grit 29% (-0.2, bán 97%), Extra Spirit 52% (+1.7, bán 83%)
- Giữa trận (12–24): Slowing Hex 75% (-1.4, bán 87%), Guardian Ward 18% (-1.7), Healbane 30% (+0.7), Rapid Recharge 63% (+1.5), Improved Spirit 53% (+1.0, bán 53%), Reactive Barrier 16% (-0.7), Vortex Web 67% (-3.7), Tankbuster 62% (+1.1), Compress Cooldown 43% (-2.8, bán 77%), Greater Expansion 69% (-1.0)
- Cuối trận (≥24): Cheat Death 56% (-0.2), Superior Cooldown 47% (-0.7), Boundless Spirit 30% (+4.3), Mystic Reverb 12% (+10.9), Spirit Burn 20% (+6.4), Cursed Relic 13% (-2.6), Transcendent Cooldown 23% (+0.3)
- Ít người mua mà thắng cao: Divine Barrier 7% (+4.0)
- Nên tránh (lệch ≤ −2,5): Debuff Reducer 8% (-4.4), Vortex Web 67% (-3.7), Counterspell 10% (-3.2), Compress Cooldown 43% (-2.8), Knockdown 14% (-2.7), Cursed Relic 13% (-2.6)

### Billy
Rank Phantom trở lên: 18.977 trận, thắng 50.2%.
**Đề xuất:** 1 build: ★ Melee Trâu (Spirit Snatch 92%, Lifestrike 72%). Point Blank thắng ngang, để tuỳ chọn.
Tách theo **Point Blank** (mua trung bình phút 19): có 30% trận (thắng 50.2%), không có 70% (thắng 50.1%).
#### Có Point Blank — 5.680 trận, thắng 50.2%
- Đầu trận (<12 phút): Restorative Shot 14% (-0.1, bán 77%), Melee Lifesteal 89% (+3.4, bán 87%), Close Quarters 99% (+3.2, bán 99%), Monster Rounds 62% (+2.6, bán 88%), Grit 27% (+1.9, bán 98%), Stalker 62% (+3.0), Battle Vest 69% (+1.8), Cultist Sacrifice 45% (+1.4), Spirit Shielding 24% (-0.2), Weakening Headshot 22% (-0.5)
- Giữa trận (12–24): Spirit Strike 66% (+0.7, bán 99%), Bullet Resist Shredder 46% (+0.7), Lifestrike 70% (-0.1), Melee Charge 68% (+0.8, bán 67%), Spirit Snatch 84% (-0.1), Point Blank 100% (-2.0), Extra Charge 40% (+2.5, bán 90%), Enduring Speed 33% (-0.1), Spirit Resilience 68% (-1.7), Rapid Recharge 50% (+0.8)
- Cuối trận (≥24): Berserker 23% (-0.3), Debuff Reducer 19% (-1.1, bán 66%), Crushing Fists 50% (+3.1), Greater Expansion 21% (+3.1), Colossus 20% (+2.6), Juggernaut 18% (+2.7), Plated Armor 16% (-2.4), Spellbreaker 12% (+1.6)
- Ít người mua mà thắng cao: Scourge 8% (+3.3)
- Nên tránh (lệch ≤ −2,5): Healbane 17% (-4.2), Bullet Resilience 8% (-3.1), Weighted Shots 21% (-2.6), Slowing Bullets 18% (-2.5)
#### Không Point Blank — 13.297 trận, thắng 50.1%
- Đầu trận (<12 phút): Restorative Shot 21% (+4.6, bán 70%), Extra Regen 14% (+2.9, bán 77%), Monster Rounds 92% (+3.9, bán 97%), Melee Lifesteal 87% (+3.9, bán 90%), Close Quarters 88% (+3.6), Stalker 76% (+2.9), Grit 15% (+2.0, bán 96%), Cultist Sacrifice 87% (+1.4), Battle Vest 84% (+1.5)
- Giữa trận (12–24): Spirit Strike 77% (+0.1, bán 99%), Slowing Hex 41% (-1.3), Lifestrike 73% (+0.0), Bullet Resist Shredder 48% (+0.2), Spirit Snatch 95% (-0.6), Healbane 35% (-0.5), Melee Charge 65% (+0.2, bán 66%), Extra Charge 52% (-0.1, bán 92%), Spirit Resilience 69% (-1.2), Rapid Recharge 67% (-0.6)
- Cuối trận (≥24): Berserker 13% (-0.9), Mystic Expansion 21% (+4.4, bán 81%), Debuff Reducer 17% (-2.4, bán 69%), Crushing Fists 50% (+3.7), Greater Expansion 32% (+4.8), Juggernaut 12% (+3.7), Plated Armor 16% (-0.2), Colossus 12% (+4.2), Spellbreaker 10% (+1.1)
- Ít người mua mà thắng cao: Phantom Strike 5% (+3.2)
- Nên tránh (lệch ≤ −2,5): Counterspell 12% (-3.9), Enchanter's Emblem 10% (-3.8), Bullet Resilience 9% (-2.5)

### Graves
Rank Phantom trở lên: 12.842 trận, thắng 52.2%.
**Đề xuất:** 1 build: ★ Gun/AP. Escalating Exposure thắng 59% so với 46% nhưng mua muộn, đưa vào khung Cuối trận.
Tách theo **Escalating Exposure** (mua trung bình phút 26): có 47% trận (thắng 59.1%), không có 53% (thắng 46.1%).
#### Có Escalating Exposure — 6.086 trận, thắng 59.1%
- Đầu trận (<12 phút): Restorative Shot 98% (+1.0, bán 60%), Grit 85% (+1.1, bán 98%), Extra Spirit 82% (+1.0, bán 99%), Mystic Shot 66% (+0.7), Tesla Bullets 89% (+0.7, bán 56%), Extra Stamina 95% (+0.6, bán 97%), Extra Health 10% (-0.2, bán 62%), Extended Magazine 15% (+0.0, bán 91%)
- Giữa trận (12–24): Weapon Shielding 63% (+0.3), Split Shot 16% (+1.7), Torment Pulse 68% (+0.8), Improved Spirit 80% (+0.8), Spirit Shielding 27% (+0.5), Enchanter's Emblem 58% (+0.4), Stamina Mastery 88% (+0.1), Toxic Bullets 95% (-0.0), Mystic Vulnerability 92% (-0.8, bán 100%), Spirit Lifesteal 75% (+0.2, bán 61%)
- Cuối trận (≥24): Bullet Resilience 12% (-1.0), Capacitor 51% (+0.3), Escalating Exposure 100% (-0.6), Spirit Resilience 22% (-3.6), Boundless Spirit 26% (+2.3), Spiritual Overflow 43% (+3.0), Ricochet 12% (+3.6), Siphon Bullets 27% (+3.2)
- Ít người mua mà thắng cao: Silencer 8% (+6.2), Indomitable 5% (+2.8)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 22% (-3.6)
#### Không Escalating Exposure — 6.756 trận, thắng 46.1%
- Đầu trận (<12 phút): Restorative Shot 95% (+5.9), Grit 70% (+3.8, bán 96%), Extra Spirit 83% (+4.0, bán 97%), Mystic Shot 45% (+1.4), Arcane Surge 19% (+2.5), Extra Stamina 90% (+1.5, bán 89%), Tesla Bullets 69% (+0.6), Extended Magazine 35% (+3.1, bán 92%), Split Shot 36% (+3.5), Extra Health 24% (+3.4)
- Giữa trận (12–24): Spirit Shielding 36% (+1.0), Weapon Shielding 31% (-2.9), Improved Spirit 79% (+0.6), Enchanter's Emblem 42% (-0.7), Titanic Magazine 33% (+0.6), Toxic Bullets 82% (-2.0), Stamina Mastery 70% (-2.9), Spirit Lifesteal 44% (+1.1), Mystic Vulnerability 33% (-4.4), Capacitor 31% (-2.0)
- Cuối trận (≥24): Boundless Spirit 39% (+1.5), Spirit Resilience 27% (-2.2), Ricochet 21% (+5.5), Spiritual Overflow 15% (+4.1)
- Ít người mua mà thắng cao: Silencer 6% (+6.1), Leech 9% (+5.7), Battle Vest 10% (+5.2), Siphon Bullets 7% (+5.0), Inhibitor 7% (+4.1), Debuff Reducer 5% (+3.1)
- Nên tránh (lệch ≤ −2,5): Torment Pulse 25% (-7.3), Mystic Vulnerability 33% (-4.4), Weapon Shielding 31% (-2.9), Stamina Mastery 70% (-2.9)

### Deadman Danny
Rank Phantom trở lên: 7.412 trận, thắng 47.0%.
**Đề xuất:** 1 build: ★ AP (Improved Spirit 90%). Sharpshooter thắng thấp hơn, cho vào mục không nên mua hoặc tuỳ chọn.
Tách theo **Sharpshooter** (mua trung bình phút 17): có 33% trận (thắng 45.6%), không có 67% (thắng 47.7%).
#### Có Sharpshooter — 2.433 trận, thắng 45.6%
- Đầu trận (<12 phút): High-Velocity Rounds 99% (+3.0, bán 100%), Opening Rounds 87% (+2.4), Grit 56% (+1.6, bán 99%), Extra Spirit 67% (+1.5, bán 99%), Intensifying Magazine 24% (+0.4), Mystic Burst 74% (+0.8, bán 96%), Improved Spirit 81% (+0.1, bán 59%), Extra Health 22% (+1.5, bán 94%), Long Range 84% (-0.6, bán 100%), Enchanter's Emblem 36% (+0.5)
- Giữa trận (12–24): Mystic Expansion 74% (+0.4, bán 91%), Reactive Barrier 64% (-1.4), Healbane 40% (-1.6), Sharpshooter 100% (-1.4), Tankbuster 81% (-1.8), Express Shot 35% (-0.3), Dispel Magic 66% (-2.0), Toxic Bullets 44% (-1.2), Compress Cooldown 34% (-0.3, bán 84%), Greater Expansion 80% (-1.0)
- Cuối trận (≥24): Superior Cooldown 45% (-0.0), Spirit Resilience 20% (-2.3), Boundless Spirit 49% (-0.1), Indomitable 22% (-6.2), Spirit Burn 21% (+2.5)
- Ít người mua mà thắng cao: Lucky Shot 9% (+7.8), Glass Cannon 7% (+7.3), Spiritual Overflow 6% (+5.0), Extended Magazine 6% (+4.4), Spirit Lifesteal 9% (+4.2), Rapid Rounds 9% (+3.8)
- Nên tránh (lệch ≤ −2,5): Indomitable 22% (-6.2), Counterspell 14% (-3.1)
#### Không Sharpshooter — 4.979 trận, thắng 47.7%
- Đầu trận (<12 phút): High-Velocity Rounds 98% (+3.9, bán 95%), Extra Regen 25% (+4.2, bán 54%), Extra Spirit 90% (+2.8, bán 99%), Mystic Burst 95% (+2.0, bán 92%), Grit 63% (+2.0, bán 99%), Opening Rounds 77% (+2.0), Improved Spirit 94% (+1.3, bán 62%), Slowing Hex 21% (-2.1), Mystic Expansion 87% (+1.1, bán 78%), Enchanter's Emblem 28% (+3.2)
- Giữa trận (12–24): Reactive Barrier 65% (+0.4), Healbane 29% (-0.3), Compress Cooldown 55% (+0.2, bán 83%), Toxic Bullets 76% (-0.1), Express Shot 31% (-1.0), Dispel Magic 67% (-0.3), Tankbuster 89% (-1.8), Counterspell 20% (-2.2), Greater Expansion 71% (-1.5), Superior Cooldown 57% (-1.8)
- Cuối trận (≥24): Spirit Resilience 16% (-4.1), Boundless Spirit 59% (+0.5), Spirit Burn 27% (+1.1), Indomitable 19% (+0.0)
- Ít người mua mà thắng cao: Spiritual Overflow 9% (+6.4)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 16% (-4.1), Stamina Mastery 13% (-4.0), Debuff Reducer 9% (-3.4), Trophy Collector 11% (-2.8)

### Rem
Rank Phantom trở lên: 9.802 trận, thắng 47.2%.
**Đề xuất:** 1 build: ★ Hỗ trợ/AP (Healing Booster 85%, Guardian Ward 78%).
#### Một lối chung — 9.802 trận, thắng 47.2%
- Đầu trận (<12 phút): High-Velocity Rounds 55% (+4.0, bán 92%), Opening Rounds 49% (+2.6), Extra Charge 89% (+3.3), Grit 77% (+3.0, bán 98%), Sprint Boots 39% (+2.4, bán 99%), Trophy Collector 40% (+2.4), Extra Stamina 40% (+0.4, bán 95%), Extra Spirit 73% (+2.2, bán 86%), Guardian Ward 78% (+1.1, bán 72%), Arcane Surge 43% (-0.3)
- Giữa trận (12–24): Healing Booster 85% (-0.0), Mystic Expansion 53% (+0.3, bán 58%), Healing Nova 30% (+0.7), Improved Spirit 69% (+0.1), Knockdown 24% (-5.0), Rapid Recharge 41% (+0.6), Tankbuster 26% (-0.1), Compress Cooldown 39% (-1.9, bán 80%), Divine Barrier 56% (+0.5), Duration Extender 24% (-3.0, bán 78%)
- Cuối trận (≥24): Superior Cooldown 45% (-1.4), Cursed Relic 42% (-4.1), Greater Expansion 36% (-0.2), Echo Shard 24% (+2.6), Superior Duration 32% (-2.1), Boundless Spirit 27% (+3.4), Healing Tempo 18% (+2.8), Transcendent Cooldown 22% (+2.1)
- Ít người mua mà thắng cao: Cold Front 5% (+7.9), Mystic Reverb 10% (+7.5), Spirit Burn 9% (+6.0), Monster Rounds 7% (+5.7), Cheat Death 10% (+5.1), Torment Pulse 9% (+4.1)
- Nên tránh (lệch ≤ −2,5): Disarming Hex 12% (-9.6), Knockdown 24% (-5.0), Cursed Relic 42% (-4.1), Rescue Beam 12% (-3.1), Duration Extender 24% (-3.0), Reactive Barrier 11% (-3.0), Decay 13% (-2.9), Healbane 13% (-2.8)

### Silver
Rank Phantom trở lên: 16.446 trận, thắng 49.3%.
**Đề xuất:** 1 build: ★ Gun/Melee (Hunter's Aura 84%). Lifestrike thắng ngang, để tuỳ chọn.
Tách theo **Lifestrike** (mua trung bình phút 17): có 35% trận (thắng 49.7%), không có 65% (thắng 49.1%).
#### Có Lifestrike — 5.782 trận, thắng 49.7%
- Đầu trận (<12 phút): Restorative Shot 89% (+4.1, bán 62%), Melee Lifesteal 99% (+3.3, bán 99%), Stalker 95% (+2.4), Close Quarters 84% (+2.3, bán 72%), Battle Vest 57% (+2.3), Grit 19% (+0.4, bán 99%), Spirit Strike 20% (+3.2, bán 95%), Extra Stamina 15% (+4.3, bán 58%), Enchanter's Emblem 14% (-1.4), Extra Health 13% (-0.6, bán 65%)
- Giữa trận (12–24): Slowing Bullets 54% (-0.5, bán 92%), Slowing Hex 42% (-2.3), Healbane 24% (-2.7), Hunter's Aura 81% (+0.4), Lifestrike 100% (-1.2), Point Blank 51% (-0.6), Weighted Shots 60% (-1.8), Warp Stone 43% (-0.4), Spirit Resilience 60% (-2.8), Debuff Reducer 47% (-2.2, bán 66%)
- Cuối trận (≥24): Berserker 55% (-0.7), Superior Duration 21% (+0.4), Phantom Strike 14% (+3.9), Unstoppable 30% (-0.2), Frenzy 14% (+8.2), Spellbreaker 11% (+1.1), Juggernaut 10% (+2.0), Plated Armor 12% (-1.8)
- Ít người mua mà thắng cao: Silencer 9% (+9.2), Diviner's Kevlar 7% (+6.2), Opening Rounds 5% (+5.4), Stamina Mastery 7% (+4.0), Arctic Blast 6% (+4.0), Rebuttal 6% (+3.8)
- Nên tránh (lệch ≤ −2,5): Dispel Magic 16% (-3.8), Spirit Resilience 60% (-2.8), Healbane 24% (-2.7)
#### Không Lifestrike — 10.664 trận, thắng 49.1%
- Đầu trận (<12 phút): Restorative Shot 93% (+4.2, bán 68%), Melee Lifesteal 86% (+3.5), Stalker 96% (+2.7), Close Quarters 90% (+2.5, bán 55%), High-Velocity Rounds 28% (+0.8, bán 99%), Opening Rounds 31% (-0.1), Battle Vest 76% (+1.2), Grit 19% (+1.7, bán 98%), Extra Stamina 11% (-0.6), Extra Health 19% (+3.5, bán 61%)
- Giữa trận (12–24): Slowing Bullets 51% (+2.4, bán 90%), Cold Front 38% (-0.8, bán 68%), Slowing Hex 24% (-0.5), Healbane 22% (-1.7), Hunter's Aura 85% (-0.6), Warp Stone 66% (-1.3), Weighted Shots 55% (+1.2), Point Blank 40% (-0.9), Debuff Reducer 45% (-0.9, bán 65%), Spirit Resilience 55% (-2.2)
- Cuối trận (≥24): Berserker 50% (+0.5), Arctic Blast 26% (-0.5), Superior Duration 14% (+3.0), Phantom Strike 19% (+3.0), Juggernaut 14% (+1.3), Unstoppable 27% (-0.0), Plated Armor 14% (-0.7), Spellbreaker 11% (+1.5)
- Ít người mua mà thắng cao: Frenzy 6% (+7.7), Silencer 9% (+5.8)
- Nên tránh (lệch ≤ −2,5): Spirit Snatch 11% (-4.2), Counterspell 15% (-3.3)

### Rat King
Rank Phantom trở lên: 6.959 trận, thắng 49.8%.
**Đề xuất:** 1 build: ★ Gun trâu (Fortitude 86%). Swift Striker thắng ngang, để tuỳ chọn.
Tách theo **Swift Striker** (mua trung bình phút 11): có 52% trận (thắng 49.3%), không có 48% (thắng 50.4%).
#### Có Swift Striker — 3.611 trận, thắng 49.3%
- Đầu trận (<12 phút): Monster Rounds 83% (+4.9, bán 78%), High-Velocity Rounds 73% (+4.6, bán 94%), Extra Health 93% (+2.8, bán 98%), Opening Rounds 69% (+3.2), Rapid Rounds 80% (+2.0, bán 100%), Extended Magazine 77% (+1.7, bán 96%), Cultist Sacrifice 38% (+0.5), Battle Vest 44% (+0.8), Swift Striker 100% (+1.1), Sprint Boots 67% (+1.4, bán 98%)
- Giữa trận (12–24): Titanic Magazine 50% (-0.3), Fortitude 93% (-0.2), Enduring Speed 87% (-0.3, bán 52%), Fleetfoot 62% (-1.0), Mystic Expansion 32% (+1.7, bán 94%), Escalating Resilience 35% (-1.3), Ballistic Enchantment 46% (-2.9), Berserker 71% (-1.4), Spirit Resilience 47% (-4.4), Compress Cooldown 29% (+1.6, bán 79%)
- Cuối trận (≥24): Superior Cooldown 37% (+0.7), Juggernaut 46% (-1.1), Siphon Bullets 44% (+1.2), Plated Armor 18% (-3.6), Spellslinger 12% (+5.3), Witchmail 12% (-0.0), Spellbreaker 11% (+0.4), Transcendent Cooldown 12% (+3.4)
- Ít người mua mà thắng cao: Heroic Aura 7% (+4.3), Frenzy 6% (+4.0)
- Nên tránh (lệch ≤ −2,5): Spirit Resilience 47% (-4.4), Plated Armor 18% (-3.6), Ballistic Enchantment 46% (-2.9), Return Fire 16% (-2.9)
#### Không Swift Striker — 3.348 trận, thắng 50.4%
- Đầu trận (<12 phút): Extra Regen 30% (+5.2, bán 67%), High-Velocity Rounds 74% (+1.9, bán 94%), Monster Rounds 73% (+1.9, bán 92%), Close Quarters 15% (+2.7, bán 57%), Opening Rounds 68% (+0.9), Extra Health 87% (+1.2, bán 93%), Battle Vest 49% (+2.7), Cultist Sacrifice 61% (+0.0), Extended Magazine 22% (+1.7, bán 87%), Sprint Boots 58% (+0.2, bán 98%)
- Giữa trận (12–24): Mystic Expansion 58% (+1.1, bán 95%), Fortitude 79% (-0.7), Enduring Speed 71% (-0.1), Fleetfoot 39% (+0.4), Return Fire 28% (-1.7), Ballistic Enchantment 65% (-0.9), Compress Cooldown 49% (-0.0, bán 79%), Berserker 54% (-1.0), Spirit Resilience 50% (-3.6), Superior Cooldown 57% (-0.2)
- Cuối trận (≥24): Debuff Reducer 15% (-3.8, bán 60%), Echo Shard 13% (+2.5), Siphon Bullets 22% (+2.6), Juggernaut 30% (-3.7), Plated Armor 20% (+0.7), Colossus 14% (+4.1), Witchmail 18% (+2.2), Spellslinger 10% (+9.7), Transcendent Cooldown 14% (-1.5)
- Ít người mua mà thắng cao: Melee Charge 7% (+3.7)
- Nên tránh (lệch ≤ −2,5): Superior Duration 10% (-3.9), Debuff Reducer 15% (-3.8), Juggernaut 30% (-3.7), Spirit Resilience 50% (-3.6)

### Solomon
Rank Phantom trở lên: 6.323 trận, thắng 51.5%.
**Đề xuất:** 1 build: ★ AP (Improved Spirit 96%, Superior Cooldown 92%).
#### Một lối chung — 6.323 trận, thắng 51.5%
- Đầu trận (<12 phút): High-Velocity Rounds 18% (-1.9, bán 96%), Extra Spirit 96% (+1.3, bán 98%), Mystic Burst 80% (-0.0, bán 88%), Mystic Expansion 94% (+0.1, bán 89%), Improved Spirit 96% (+0.4, bán 76%), Suppressor 27% (-1.8), Enchanter's Emblem 57% (+2.5), Extra Stamina 53% (-0.7, bán 77%), Grit 32% (-0.4, bán 98%), Compress Cooldown 82% (+0.4, bán 96%)
- Giữa trận (12–24): Guardian Ward 30% (-0.8), Spirit Lifesteal 33% (+3.9), Healbane 39% (+0.6), Superior Cooldown 92% (-0.3), Stamina Mastery 28% (-1.0), Greater Expansion 86% (-1.4), Tankbuster 73% (-2.0), Mystic Vulnerability 58% (-0.8), Mystic Slow 34% (-3.4), Boundless Spirit 74% (+0.8)
- Cuối trận (≥24): Magic Carpet 16% (+8.7), Mystic Reverb 11% (+8.7), Spirit Burn 39% (+1.5), Divine Barrier 10% (+1.7), Escalating Exposure 22% (+2.2), Lightning Scroll 11% (-2.0), Transcendent Cooldown 13% (-0.1)
- Ít người mua mà thắng cao: Witchmail 7% (+9.1), Bullet Resilience 5% (+8.9), Mystic Regeneration 8% (+6.9), Rebuttal 7% (+6.5), Radiant Regeneration 7% (+5.1), Spirit Resilience 6% (+4.9)
- Nên tránh (lệch ≤ −2,5): Knockdown 12% (-5.3), Arcane Surge 20% (-4.7), Slowing Hex 18% (-4.3), Warp Stone 27% (-3.5), Mystic Slow 34% (-3.4)

### Nurse Harrow
Rank Phantom trở lên: 11.561 trận, thắng 51.2%.
**Đề xuất:** 2 build: ★ Gun hỗ trợ (62% số trận, Healing Booster 69%) và lối phụ Gun/AP (Improved Spirit, thắng 53%, nhưng mua muộn ở phút 20).
Tách theo **Improved Spirit** (mua trung bình phút 20): có 38% trận (thắng 53.1%), không có 62% (thắng 50.0%).
#### Có Improved Spirit — 4.416 trận, thắng 53.1%
- Đầu trận (<12 phút): Extra Regen 25% (+2.4, bán 67%), Restorative Shot 18% (-1.9), Extended Magazine 83% (+0.3, bán 100%), Sprint Boots 34% (-1.5, bán 99%), Extra Stamina 78% (+1.7, bán 99%), Mystic Expansion 54% (+1.6), Titanic Magazine 90% (+0.4), Kinetic Dash 69% (+1.4), Trophy Collector 33% (-1.3), Arcane Surge 69% (+1.8)
- Giữa trận (12–24): Grit 32% (+1.8, bán 98%), Quicksilver Reload 46% (+3.2), Healing Booster 74% (-0.8), Extra Charge 42% (-0.6), Healbane 26% (-1.9), Extra Spirit 79% (-0.2, bán 100%), Toxic Bullets 26% (+1.7), Duration Extender 50% (+1.8, bán 88%), Improved Spirit 100% (-0.8), Superior Duration 59% (+1.7)
- Cuối trận (≥24): Escalating Exposure 16% (+1.9), Superior Cooldown 18% (-0.7), Rapid Recharge 15% (-2.4), Cheat Death 20% (+2.9), Greater Expansion 19% (-2.0), Healing Tempo 32% (+2.1), Ricochet 21% (+2.5), Unstoppable 17% (-0.8), Indomitable 14% (-2.9), Boundless Spirit 38% (+2.0)
- Ít người mua mà thắng cao: Spirit Burn 9% (+8.1)
- Nên tránh (lệch ≤ −2,5): Knockdown 9% (-8.0), Swift Striker 14% (-5.1), Rapid Rounds 13% (-4.9), Indomitable 14% (-2.9)
#### Không Improved Spirit — 7.145 trận, thắng 50.0%
- Đầu trận (<12 phút): Extra Regen 32% (-2.6, bán 54%), Restorative Shot 21% (+0.2), Mystic Expansion 63% (-0.8), Extended Magazine 85% (+0.7, bán 99%), Extra Stamina 77% (-0.1, bán 99%), Sprint Boots 18% (+2.7, bán 99%), Kinetic Dash 77% (+0.1), Titanic Magazine 95% (+0.4), Trophy Collector 16% (+1.6), Grit 37% (+1.2, bán 98%)
- Giữa trận (12–24): Quicksilver Reload 53% (+1.5), Arcane Surge 73% (+0.4), Spirit Shielding 25% (-0.2), Healing Booster 67% (-0.0), Extra Charge 42% (+1.1), Toxic Bullets 40% (-0.5), Reactive Barrier 28% (-3.3), Warp Stone 27% (-2.4), Duration Extender 46% (+0.5, bán 85%), Superior Duration 56% (+0.7)
- Cuối trận (≥24): Escalating Exposure 14% (+4.6), Cheat Death 22% (+5.2), Debuff Reducer 13% (+0.1, bán 73%), Greater Expansion 14% (-4.0), Healing Tempo 26% (+3.7), Indomitable 13% (-2.9), Ricochet 15% (+6.5), Unstoppable 11% (-2.9)
- Ít người mua mà thắng cao: Opening Rounds 5% (+5.4), Spiritual Overflow 8% (+4.3), Battle Vest 7% (+4.1), High-Velocity Rounds 9% (+3.9), Enduring Speed 8% (+3.0)
- Nên tránh (lệch ≤ −2,5): Slowing Hex 9% (-6.0), Knockdown 10% (-5.2), Greater Expansion 14% (-4.0), Healbane 19% (-3.4), Reactive Barrier 28% (-3.3), Indomitable 13% (-2.9), Unstoppable 11% (-2.9), Extra Regen 32% (-2.6)