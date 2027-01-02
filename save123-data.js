// Original Malaysian pretend financial literacy scenarios. Prices are fictional examples.
const save123rows=[
 {
  "min": 6,
  "tag": "safe-box",
  "display": "Di mana wang simpanan disimpan?|Where should savings be kept?",
  "prompt": "Kamu mahu menyimpan duit syiling untuk kemudian. Pilih tempat yang dapat menutup dan menyimpan duit dengan selamat.|You want to keep coins for later. Choose a container that can close and keep money safely.",
  "answer": "Tabung bertutup|Closed savings jar",
  "wrong": "Dulang terbuka|Open tray",
  "why": "Tabung bertutup membantu mengelakkan wang tercicir.|A closed savings jar helps prevent money falling out.",
  "i": 0
 },
 {
  "min": 6,
  "tag": "school-need",
  "display": "Pensel Aina sudah pendek. Apa yang dia perlukan?|Aina's pencil is too short. What does she need?",
  "prompt": "Pensel Aina sudah terlalu pendek untuk digunakan. Dia hanya boleh membeli satu barang. Pilih yang diperlukan untuk menulis di sekolah.|Aina's pencil is too short to use. She can buy just one item. Choose what she needs for writing at school.",
  "answer": "Pensel baharu|New pencil",
  "wrong": "Mainan kereta|Toy car",
  "why": "Pensel diperlukan untuk menulis; kereta mainan boleh menunggu.|A pencil is needed for writing; the toy car can wait.",
  "i": 1
 },
 {
  "min": 6,
  "tag": "found-money",
  "display": "Jumpa wang di sekolah. Apa perlu dibuat?|Found money at school. What should you do?",
  "prompt": "Kamu menjumpai duit di bawah meja sekolah dan tidak tahu pemiliknya. Apakah tindakan yang patut dibuat?|You find money under a school desk and do not know the owner. What should you do?",
  "answer": "Serahkan kepada guru|Hand it to a teacher",
  "wrong": "Masukkan ke tabung sendiri|Put it in your own jar",
  "why": "Guru boleh membantu mencari pemilik sebenar.|A teacher can help find its real owner.",
  "i": 2
 },
 {
  "min": 6,
  "tag": "wait-goal",
  "display": "Tabung Umar belum cukup. Apa rancangannya?|Umar has not saved enough. What should he plan?",
  "prompt": "Tabung Umar belum cukup untuk membeli buku cerita yang diingini. Dia tidak perlu membelinya hari ini. Apakah rancangan yang sesuai?|Umar has not saved enough for the storybook he wants. He does not need to buy it today. What is a suitable plan?",
  "answer": "Simpan lagi dan tunggu|Save more and wait",
  "wrong": "Ambil wang orang lain|Take someone else's money",
  "why": "Simpan sedikit demi sedikit sehingga cukup untuk matlamat.|Save a little at a time until the goal is reached.",
  "i": 3
 },
 {
  "min": 6,
  "tag": "ask-first",
  "display": "Penjaja tidak dikenali menawarkan mainan. Apa langkah selamat?|A stranger offers a toy. What's a safe step?",
  "prompt": "Seorang penjaja yang tidak dikenali menawarkan mainan kepada kamu di luar sekolah. Kamu ada wang simpanan. Apakah langkah selamat?|An unfamiliar seller offers you a toy outside school. You have savings. What is the safe step?",
  "answer": "Tanya penjaga dahulu|Ask your caregiver first",
  "wrong": "Berikan wang terus|Hand over money immediately",
  "why": "Penjaga boleh membantu menilai pembelian yang selamat.|A caregiver can help decide whether a purchase is safe.",
  "i": 4
 },
 {
  "min": 6,
  "tag": "price-sign",
  "display": "Bagaimana tahu harga pembaris?|How can you find the ruler's price?",
  "prompt": "Di koperasi sekolah, kamu mahu tahu harga pembaris sebelum membeli. Apakah yang perlu dilihat?|At the school shop, you want to know a ruler's price before buying. What should you look at?",
  "answer": "Tanda harga|Price tag",
  "wrong": "Hiasan kedai|Shop decoration",
  "why": "Tanda harga menunjukkan jumlah wang yang diperlukan.|A price tag shows the amount of money needed.",
  "i": 5
 },
 {
  "min": 6,
  "tag": "saving-log",
  "display": "Bagaimana ingat simpanan hari ini?|How can you remember today's savings?",
  "prompt": "Ayah membantu kamu memasukkan satu ringgit ke tabung. Apakah yang membantu kamu ingat bahawa kamu sudah menyimpan hari ini?|Dad helps you put one ringgit into the jar. What helps you remember that you saved today?",
  "answer": "Tanda pada carta simpanan|Mark the savings chart",
  "wrong": "Biarkan tanpa catatan|Leave it unrecorded",
  "why": "Carta membantu kita menjejaki simpanan dari hari ke hari.|A chart helps track savings from day to day.",
  "i": 6
 },
 {
  "min": 6,
  "tag": "separate-wallet",
  "display": "Bagaimana asingkan belanja dan simpanan?|How can you keep spending and savings separate?",
  "prompt": "Kamu mempunyai duit belanja sekolah dan duit yang mahu disimpan. Pilih cara supaya kedua-duanya tidak bercampur.|You have school spending money and money to save. Choose a way to keep them separate.",
  "answer": "Dua bekas berasingan|Two separate containers",
  "wrong": "Campur semuanya|Mix it all together",
  "why": "Bekas yang berasingan membantu membezakan tujuan wang.|Separate containers help identify each purpose.",
  "i": 7
 },
 {
  "min": 7,
  "tag": "compare-price",
  "display": "Pembaris RM4 atau RM6. Mana lebih murah?|RM4 or RM6 ruler. Which costs less?",
  "prompt": "Dua pembaris sama saiz dan kualiti berharga empat ringgit dan enam ringgit. Yang manakah menggunakan wang kurang?|Two rulers of the same size and quality cost four ringgit and six ringgit. Which uses less money?",
  "answer": "RM4|RM4",
  "wrong": "RM6|RM6",
  "why": "Empat ringgit lebih kecil daripada enam ringgit.|Four ringgit is less than six ringgit.",
  "i": 8
 },
 {
  "min": 7,
  "tag": "afford-exact",
  "display": "Ada RM5, buku RM5. Cukupkah?|You have RM5. Book RM5. Enough?",
  "prompt": "Kamu ada lima ringgit. Buku latihan berharga lima ringgit. Bolehkah kamu membayarnya dengan jumlah yang tepat?|You have five ringgit. An exercise book costs five ringgit. Can you pay with exactly that amount?",
  "answer": "Ya, cukup tepat|Yes, exactly enough",
  "wrong": "Tidak, masih kurang|No, not enough",
  "why": "Lima ringgit sama dengan lima ringgit.|Five ringgit equals five ringgit.",
  "i": 9
 },
 {
  "min": 7,
  "tag": "two-item-budget",
  "display": "Bajet RM7: buku RM4, pemadam RM2, pelekat RM3. Pilih.|Budget RM7: book RM4, eraser RM2, stickers RM3. Choose.",
  "prompt": "Wang belanja ialah tujuh ringgit. Buku berharga empat ringgit dan pemadam dua ringgit. Pelekat tambahan berharga tiga ringgit. Pilih barang yang boleh dibeli tanpa melebihi bajet.|Your budget is seven ringgit. A book costs four ringgit and an eraser costs two. Extra stickers cost three. Choose the items you can buy without going over budget.",
  "answer": "Buku dan pemadam|Book and eraser",
  "wrong": "Buku, pemadam dan pelekat|Book, eraser and stickers",
  "why": "Empat tambah dua ialah enam; ketiga-tiga barang berjumlah sembilan ringgit.|Four plus two is six; all three items cost nine ringgit.",
  "i": 10
 },
 {
  "min": 7,
  "tag": "source-money",
  "display": "Wang manakah boleh kamu simpan?|Which money may you save?",
  "prompt": "Ibu memberikan wang saku yang dibenarkan. Kamu mahu mula menyimpan. Wang manakah boleh dimasukkan ke tabung sendiri?|Mum gives you permitted pocket money. You want to start saving. Which money can go into your own jar?",
  "answer": "Wang saku sendiri|Your own pocket money",
  "wrong": "Duit dari dompet rakan|Money from a friend's wallet",
  "why": "Wang saku yang diberi kepada kamu boleh disimpan; wang orang lain bukan milik kita.|Pocket money given to you can be saved; another person's money is not yours.",
  "i": 11
 },
 {
  "min": 7,
  "tag": "three-days",
  "display": "Isnin RM2, Selasa RM1, Rabu RM2. Jumlah?|Mon RM2, Tue RM1, Wed RM2. Total?",
  "prompt": "Pada Isnin kamu simpan dua ringgit, Selasa satu ringgit dan Rabu dua ringgit. Berapakah jumlahnya?|On Monday you save two ringgit, Tuesday one ringgit and Wednesday two ringgit. How much have you saved?",
  "answer": "RM5|RM5",
  "wrong": "RM3|RM3",
  "why": "Dua tambah satu tambah dua ialah lima ringgit.|Two plus one plus two equals five ringgit.",
  "i": 12
 },
 {
  "min": 7,
  "tag": "correct-receipt",
  "display": "Pemadam RM2, pensel RM3. Jumlah resit?|Eraser RM2, pencil RM3. Receipt total?",
  "prompt": "Kamu dan penjaga membeli pemadam dua ringgit dan pensel tiga ringgit. Resit yang manakah mempunyai jumlah betul?|You and your caregiver buy a two-ringgit eraser and a three-ringgit pencil. Which receipt has the correct total?",
  "answer": "RM5|RM5",
  "wrong": "RM6|RM6",
  "why": "Dua tambah tiga menghasilkan jumlah lima ringgit.|Two plus three makes five ringgit.",
  "i": 13
 },
 {
  "min": 7,
  "tag": "save-part",
  "display": "Ada RM6, belanja RM3. Simpan berapa?|Have RM6, spend RM3. Save how much?",
  "prompt": "Kamu ada enam ringgit. Penjaga benarkan tiga ringgit untuk membeli makanan. Kamu mahu menyimpan baki. Berapakah wang yang masuk ke tabung?|You have six ringgit. Your caregiver allows three ringgit for food. You want to save the rest. How much goes into the jar?",
  "answer": "RM3|RM3",
  "wrong": "RM6|RM6",
  "why": "Enam ringgit tolak tiga ringgit meninggalkan tiga ringgit.|Six ringgit minus three ringgit leaves three ringgit.",
  "i": 14
 },
 {
  "min": 8,
  "tag": "recheck-item",
  "display": "Resit ada mainan yang tidak dibeli. Apa perlu dibuat?|Receipt lists an unbought toy. What should you do?",
  "prompt": "Kamu hanya membeli sebuah buku, tetapi resit menyenaraikan buku dan mainan. Apakah langkah yang sesuai bersama penjaga?|You bought only a book, but the receipt lists a book and a toy. What should you do with your caregiver?",
  "answer": "Minta juruwang semak resit|Ask the cashier to check",
  "wrong": "Bayar tanpa menyemak|Pay without checking",
  "why": "Pemeriksaan resit dapat membetulkan kesilapan sebelum wang dibelanjakan.|Checking the receipt can correct an error before spending money.",
  "i": 15
 },
 {
  "min": 8,
  "tag": "compare-offer",
  "display": "Kedai A RM8, B RM7. Mana lebih murah?|Shop A RM8, B RM7. Which costs less?",
  "prompt": "Dua kedai menjual botol air yang sama. Kedai A berharga lapan ringgit selepas diskaun; Kedai B tujuh ringgit tanpa diskaun. Di mana harga lebih rendah?|Two shops sell the same water bottle. Shop A costs eight ringgit after discount; Shop B seven with no discount. Which price is lower?",
  "answer": "Kedai B, RM7|Shop B, RM7",
  "wrong": "Kedai A, RM8|Shop A, RM8",
  "why": "Tujuh ringgit lebih rendah; perkataan diskaun tidak semestinya harga termurah.|Seven ringgit is lower; a discount label does not always mean the cheapest price.",
  "i": 16
 },
 {
  "min": 8,
  "tag": "repair-or-buy",
  "display": "Rantai beg rosak, beg masih elok. Apa pilihanmu?|Bag zip is broken, bag is fine. What should you choose?",
  "prompt": "Beg sekolah masih elok, hanya rantainya perlu dibetulkan oleh orang dewasa. Kamu mahu mengurangkan pembaziran dan menyimpan wang. Apakah pilihan yang sesuai?|Your school bag is still good; only its zip needs an adult's help to repair. You want to reduce waste and save money. What is a suitable choice?",
  "answer": "Baiki beg jika boleh|Repair the bag if possible",
  "wrong": "Buang dan beli baharu|Throw it away and buy new",
  "why": "Membaiki barang yang masih baik mengurangkan pembaziran.|Repairing an item that still works reduces waste.",
  "i": 17
 },
 {
  "min": 8,
  "tag": "reserve-fare",
  "display": "Ada RM12, tambang RM4. Apa dahulu?|Have RM12, fare RM4. What comes first?",
  "prompt": "Kamu ada dua belas ringgit. Penjaga meminta kamu menyimpan empat ringgit untuk tambang pulang. Apakah yang perlu dibuat sebelum memilih barang lain?|You have twelve ringgit. Your caregiver asks you to reserve four ringgit for the journey home. What should you do before choosing other items?",
  "answer": "Asingkan RM4 untuk tambang|Set aside RM4 for fare",
  "wrong": "Belanja semua RM12|Spend all RM12",
  "why": "Wang untuk perjalanan pulang mesti kekal tersedia.|Money for the journey home needs to stay available.",
  "i": 18
 },
 {
  "min": 8,
  "tag": "verified-donation",
  "display": "Derma sekolah atau permintaan orang asing. Mana selamat?|School charity or stranger's request. Which is safer?",
  "prompt": "Kamu mahu membantu tabung kebajikan sekolah. Seorang yang tidak dikenali juga meminta wang dalam talian. Apakah pilihan yang lebih selamat bersama penjaga?|You want to help the school charity fund. A stranger also asks for money online. What is the safer option with your caregiver?",
  "answer": "Semak tabung sekolah bersama penjaga|Check the school fund with a caregiver",
  "wrong": "Hantar wang kepada orang tidak dikenali|Send money to the stranger",
  "why": "Penjaga boleh membantu menyemak tujuan dan penerima derma.|A caregiver can help verify the purpose and recipient.",
  "i": 19
 },
 {
  "min": 8,
  "tag": "compare-saving-rate",
  "display": "4 minggu: RM3 atau RM2 seminggu. Mana cukup RM12?|4 weeks: RM3 or RM2 weekly. Which reaches RM12?",
  "prompt": "Matlamat simpanan ialah dua belas ringgit. Rancangan A menyimpan tiga ringgit seminggu selama empat minggu. Rancangan B menyimpan dua ringgit seminggu selama empat minggu. Rancangan manakah cukup?|Your savings goal is twelve ringgit. Plan A saves three ringgit a week for four weeks. Plan B saves two ringgit a week for four weeks. Which plan reaches the goal?",
  "answer": "Rancangan A, RM12|Plan A, RM12",
  "wrong": "Rancangan B, RM8|Plan B, RM8",
  "why": "Tiga kali empat ialah dua belas; dua kali empat ialah lapan.|Three times four is twelve; two times four is eight.",
  "i": 20
 },
 {
  "min": 9,
  "tag": "log-discrepancy",
  "display": "Rekod RM15, wang sebenar RM14. Mana betul?|Record RM15, actual RM14. Which is right?",
  "prompt": "Carta menyatakan lima belas ringgit, tetapi selepas dikira bersama penjaga jumlah sebenar empat belas ringgit. Rekod yang manakah perlu disimpan?|The chart shows fifteen ringgit, but counting with your caregiver gives an actual total of fourteen ringgit. Which record should you keep?",
  "answer": "Betulkan kepada RM14|Correct it to RM14",
  "wrong": "Kekalkan RM15 walaupun salah|Keep RM15 despite the error",
  "why": "Rekod perlu menggambarkan jumlah wang yang benar-benar ada.|The record should reflect the actual amount of money present.",
  "i": 21
 },
 {
  "min": 9,
  "tag": "sen-equivalent",
  "display": "Set syiling manakah bernilai RM1?|Which coin set equals RM1?",
  "prompt": "Kamu perlu mengasingkan satu ringgit ke dalam tabung duit syiling. Antara dua set ini, yang manakah mempunyai nilai yang sama dengan satu ringgit?|You need to set aside one ringgit in your coin jar. Which of these sets has the same value as one ringgit?",
  "answer": "Dua syiling 50 sen|Two 50-sen coins",
  "wrong": "Tiga syiling 20 sen|Three 20-sen coins",
  "why": "Lima puluh sen tambah lima puluh sen ialah seratus sen, iaitu satu ringgit.|Fifty sen plus fifty sen equals one hundred sen, which is one ringgit.",
  "i": 22
 },
 {
  "min": 9,
  "tag": "impulse",
  "display": "Mainan atau matlamat alat sekolah. Apa pilihanmu?|Toy or school supplies goal. What should you choose?",
  "prompt": "Kamu telah menyimpan untuk alat sekolah. Sebuah mainan yang tidak diperlukan tiba-tiba menarik perhatian. Jika membelinya, wang untuk alat sekolah tidak cukup. Apakah pilihan yang mengekalkan matlamat?|You have saved for school supplies. An unnecessary toy suddenly catches your eye. Buying it would leave too little for school supplies. Which choice protects your goal?",
  "answer": "Tangguh pembelian mainan|Delay buying the toy",
  "wrong": "Gunakan wang matlamat sekarang|Spend the goal money now",
  "why": "Menangguhkan kehendak membolehkan simpanan untuk keperluan kekal.|Delaying a want keeps savings available for a need.",
  "i": 23
 },
 {
  "min": 10,
  "tag": "balanced-budget",
  "display": "RM30: simpan RM10, sekolah RM15. Baki?|RM30: save RM10, school RM15. Remaining?",
  "prompt": "Kamu mempunyai tiga puluh ringgit. Matlamat: sepuluh ringgit simpanan, lima belas ringgit untuk alat sekolah, dan baki untuk kehendak. Berapakah baki kehendak?|You have thirty ringgit. Your plan: ten ringgit savings, fifteen for school supplies, and the remainder for wants. How much remains for wants?",
  "answer": "RM5|RM5",
  "wrong": "RM15|RM15",
  "why": "Tiga puluh tolak sepuluh dan tolak lima belas ialah lima ringgit.|Thirty minus ten and minus fifteen leaves five ringgit.",
  "i": 24
 }
];
