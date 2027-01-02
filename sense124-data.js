// 25 original sensory activities, screened against both existing sensory games.
const sense124rows=[
  {
    "i": 0,
    "min": 3,
    "tag": "wash-eyes",
    "display": "Mata gatal. Apa perlu dibuat?|Itchy eyes. What should you do?",
    "prompt": "Selepas bermain, tangan kotor dan mata kamu gatal. Apakah tindakan yang selamat?|After playing, your hands are dirty and your eyes feel itchy. What is the safe choice?",
    "answer": "Beritahu penjaga|Tell a caregiver",
    "wrong": "Gosok dengan tangan kotor|Rub with dirty hands",
    "why": "Jangan gosok mata dengan tangan kotor. Minta bantuan penjaga.|Do not rub eyes with dirty hands. Ask a caregiver for help."
  },
  {
    "min": 3,
    "tag": "dry-towel",
    "display": "Tangan basah. Tuala mana membantu?|Wet hands. Which towel helps?",
    "prompt": "Selepas membasuh tangan, kamu ada dua tuala: satu kering dan satu sudah penuh air. Pilih tuala yang lebih sesuai untuk mengeringkan tangan.|After washing your hands, you have two towels: one dry and one already soaked. Choose the better towel for drying your hands.",
    "answer": "Tuala kering|Dry towel",
    "wrong": "Tuala basah kuyup|Soaking wet towel",
    "why": "Tuala kering boleh menyerap air daripada tangan.|A dry towel can absorb water from your hands.",
    "i": 1
  },
  {
    "min": 3,
    "tag": "count-knocks",
    "display": "Dengar ketukan. Berapa kali?|Listen to the knocks. How many?",
    "prompt": "Tekan gambar untuk mendengar ketukan meja. Kira berapa kali bunyi ketukan kedengaran.|Tap the picture to hear taps on a table. Count how many taps you hear.",
    "answer": "Tiga ketukan|Three taps",
    "wrong": "Dua ketukan|Two taps",
    "why": "Terdapat tiga ketukan yang berasingan.|There are three separate taps.",
    "sound": "knocks",
    "i": 2
  },
  {
    "i": 3,
    "min": 4,
    "tag": "texture-compare",
    "display": "Kain atau batu: mana lebih kasar?|Cloth or stone: which is rougher?",
    "prompt": "Dalam gambar, kain licin dibandingkan dengan batu berpermukaan kasar. Objek manakah kelihatan lebih kasar apabila disentuh dengan selamat?|In the picture, smooth cloth is compared with a rough-surfaced stone. Which object looks rougher to touch safely?",
    "answer": "Batu kasar|Rough stone",
    "wrong": "Kain licin|Smooth cloth",
    "why": "Permukaan batu dalam gambar tidak rata.|The stone in the picture has an uneven surface."
  },
  {
    "min": 4,
    "tag": "sound-duration",
    "display": "Dengar dua bunyi. Mana lebih lama?|Listen to two sounds. Which lasts longer?",
    "prompt": "Tekan gambar. Dengar dua bunyi contoh, satu pendek dan satu panjang. Yang manakah lebih lama?|Tap the picture. Listen to two example sounds, one short and one long. Which lasts longer?",
    "answer": "Bunyi kedua|Second sound",
    "wrong": "Bunyi pertama|First sound",
    "why": "Bunyi kedua berterusan lebih lama.|The second sound lasts longer.",
    "sound": "duration",
    "i": 4
  },
  {
    "min": 4,
    "tag": "ear-object",
    "display": "Barang kecil dan telinga. Apa selamat?|Small objects and ears. What is safe?",
    "prompt": "Kamu menjumpai manik kecil. Apakah yang perlu dibuat supaya salur telinga selamat?|You find a small bead. What should you do to keep your ear canal safe?",
    "answer": "Jauhkan daripada telinga|Keep away from ears",
    "wrong": "Masukkan ke telinga|Put in the ear",
    "why": "Jangan masukkan barang kecil ke dalam telinga. Beritahu penjaga jika ada masalah.|Do not put small objects in ears. Tell a caregiver if there is a problem.",
    "i": 5
  },
  {
    "min": 4,
    "tag": "nose-tissue",
    "display": "Hidung berair. Guna apa?|Runny nose. What should you use?",
    "prompt": "Hidung kamu berair. Pilih benda yang bersih untuk mengelap hidung sebelum membuangnya.|Your nose is runny. Choose something clean to wipe your nose before throwing it away.",
    "answer": "Tisu bersih|Clean tissue",
    "wrong": "Kain lantai kotor|Dirty floor cloth",
    "why": "Tisu bersih sesuai untuk mengelap hidung. Buang tisu dan basuh tangan selepas itu.|A clean tissue is suitable for wiping the nose. Dispose of it and wash your hands afterwards.",
    "i": 6
  },
  {
    "min": 4,
    "tag": "screen-limits",
    "display": "Bolehkah gambar menghantar bau dan rasa?|Can a picture send smell and taste?",
    "prompt": "Kamu melihat gambar kuih di skrin. Tanpa makanan sebenar, adakah kamu boleh tahu baunya dan rasanya melalui skrin sahaja?|You see a picture of a kuih on a screen. Without the real food, can the screen alone give you its smell and taste?",
    "answer": "Tidak, gambar sahaja|No, just a picture",
    "wrong": "Ya, melalui skrin|Yes, through the screen",
    "why": "Kita boleh melihat gambar, tetapi bau dan rasa memerlukan pengalaman dengan benda sebenar yang selamat.|We can see a picture, but smell and taste need a safe real-world experience.",
    "i": 7
  },
  {
    "min": 4,
    "tag": "skin-arm",
    "display": "Kapas menyentuh lengan. Apa merasainya?|Cotton touches an arm. What feels it?",
    "prompt": "Penjaga menyentuh lengan kamu dengan kapas lembut. Bahagian apakah menerima sentuhan pada lengan itu?|Your caregiver touches your arm with soft cotton. Which part receives the touch on your arm?",
    "answer": "Kulit lengan|Skin of the arm",
    "wrong": "Rambut kepala|Hair on the head",
    "why": "Kulit pada seluruh badan, bukan tangan sahaja, boleh menerima sentuhan.|Skin all over the body, not only the hands, can receive touch.",
    "i": 8
  },
  {
    "i": 9,
    "min": 5,
    "tag": "read-label",
    "display": "Alergi makanan. Apa perlu diperiksa?|Food allergy. What should be checked?",
    "prompt": "Rakan kamu ada alahan makanan. Sebelum memilih makanan yang berbungkus, apakah perlu disemak bersama penjaga?|Your friend has a food allergy. Before choosing packaged food, what should be checked with a caregiver?",
    "answer": "Label ramuan|Ingredient label",
    "wrong": "Warna bungkusan sahaja|Package colour only",
    "why": "Warna tidak menunjukkan semua ramuan. Penjaga perlu menyemak label.|Colour does not reveal all ingredients. A caregiver should check the label."
  },
  {
    "i": 10,
    "min": 5,
    "tag": "smell-food",
    "display": "Makanan berbau pelik. Apa pilihan selamat?|Food smells unusual. What is safe?",
    "prompt": "Nasi yang disimpan lama berbau luar biasa. Kamu tidak pasti sama ada masih elok. Apakah pilihan selamat?|Rice stored for a long time smells unusual. You do not know if it is still good. What is the safe choice?",
    "answer": "Jangan makan; beritahu penjaga|Do not eat; tell an adult",
    "wrong": "Rasa untuk menguji|Taste it to test",
    "why": "Bau pelik ialah tanda untuk meminta bantuan, bukan menguji dengan rasa.|An unusual smell is a reason to ask for help, not taste-test."
  },
  {
    "i": 11,
    "min": 5,
    "tag": "same-colour",
    "display": "Dua objek sama warna. Bagaimana beza bentuk?|Same colour objects. How can you tell their shapes apart?",
    "prompt": "Bola merah dan kiub merah mempunyai warna sama. Sifat manakah boleh membantu membezakannya?|A red ball and red cube are the same colour. Which property can help tell them apart?",
    "answer": "Bentuk|Shape",
    "wrong": "Warna|Colour",
    "why": "Bola bulat manakala kiub bersudut.|A ball is round while a cube has corners."
  },
  {
    "min": 5,
    "tag": "sound-door",
    "display": "Bunyi di sebalik pintu. Boleh didengar?|Sound behind a door. Can it be heard?",
    "prompt": "Pintu bilik tertutup. Guru bercakap di sebelah luar. Bunyi mungkin kedengaran sayup di dalam bilik. Apakah yang boleh melalui atau mengelilingi pintu itu?|The classroom door is closed. A teacher speaks on the other side. The sound may be faint inside. What can pass through or around the door?",
    "answer": "Bunyi|Sound",
    "wrong": "Warna baju guru|The teacher's shirt colour",
    "why": "Bunyi boleh bergerak melalui bahan dan celah pintu; kita tidak boleh melihat melalui pintu legap.|Sound can travel through materials and gaps in a door; we cannot see through an opaque door.",
    "i": 12
  },
  {
    "min": 5,
    "tag": "print-contrast",
    "display": "Simbol mana lebih jelas pada kad putih?|Which symbol is clearer on a white card?",
    "prompt": "Dua kad putih memaparkan bentuk segi tiga sama saiz. Satu berwarna hitam pekat, satu kelabu sangat pucat. Yang manakah lebih mudah dilihat?|Two white cards show the same size triangle. One is solid black, one very pale grey. Which is usually easier to see?",
    "answer": "Segi tiga hitam|Black triangle",
    "wrong": "Segi tiga kelabu pucat|Pale grey triangle",
    "why": "Perbezaan terang dan gelap yang besar biasanya membantu simbol kelihatan lebih jelas.|A large difference between light and dark usually makes a symbol clearer.",
    "i": 13
  },
  {
    "min": 5,
    "tag": "magnifier-detail",
    "display": "Bagaimana lihat urat daun yang halus?|How can you see fine leaf veins?",
    "prompt": "Kamu mengkaji sehelai daun di atas meja bersama guru. Alat apakah membantu melihat urat halus dengan lebih besar?|You study a leaf on a desk with a teacher. Which tool helps make its fine veins look larger?",
    "answer": "Kanta pembesar|Magnifying glass",
    "wrong": "Pembaris|Ruler",
    "why": "Kanta pembesar membantu melihat butiran kecil dengan lebih jelas. Jangan halakan ke matahari.|A magnifying glass helps you see tiny details. Never point it at the sun.",
    "i": 14
  },
  {
    "i": 15,
    "min": 6,
    "tag": "silent-signal",
    "display": "Arahan tanpa suara. Bagaimana faham?|Instruction without sound. How can you understand?",
    "prompt": "Guru menunjukkan isyarat tangan berhenti tanpa bercakap. Jika kamu boleh melihatnya, deria manakah membantu memahami isyarat itu?|A teacher shows a stop hand signal without speaking. If you can see it, which sense helps you understand it?",
    "answer": "Penglihatan|Sight",
    "wrong": "Bau|Smell",
    "why": "Isyarat tangan boleh menyampaikan maklumat secara visual.|Hand signals can communicate visually."
  },
  {
    "min": 6,
    "tag": "solid-sound",
    "display": "Ketukan dari hujung meja. Apa bergerak?|A tap at the end of a table. What travels?",
    "prompt": "Dalam contoh guru, meja kayu diketuk perlahan pada satu hujung. Getaran kecil boleh sampai ke hujung yang lain. Apakah yang bergerak melalui kayu?|In a teacher's example, one end of a wooden table is tapped gently. Small vibrations can reach the other end. What travels through the wood?",
    "answer": "Getaran|Vibrations",
    "wrong": "Rasa manis|Sweet taste",
    "why": "Bunyi berkaitan dengan getaran yang boleh bergerak melalui bahan pepejal.|Sound involves vibrations that can travel through solid materials.",
    "i": 16
  },
  {
    "min": 6,
    "tag": "glove-texture",
    "display": "Sarung tangan tebal. Mengapa tekstur kurang jelas?|Thick gloves. Why is texture less clear?",
    "prompt": "Kamu menyentuh kain yang selamat dengan tangan kosong, kemudian memakai sarung tangan tebal. Mengapa benang halus sukar dirasai ketika bersarung tangan?|You touch safe fabric with a bare hand and then with thick gloves. Why are its tiny threads harder to feel through the glove?",
    "answer": "Tiada sentuhan terus|No direct contact",
    "wrong": "Kain berubah warna|The fabric changes colour",
    "why": "Lapisan sarung tangan mengurangkan butiran sentuhan yang sampai ke kulit.|The glove layer reduces fine touch details reaching the skin.",
    "i": 17
  },
  {
    "min": 7,
    "tag": "accessible-symbol",
    "display": "Permainan warna. Bagaimana bantu semua pemain?|Colour game. How can all players join?",
    "prompt": "Ada pemain yang sukar membezakan merah dan hijau. Jika kad permainan hanya berbeza warna, apakah cara menjadikannya lebih mudah dikenal?|Some players find red and green hard to distinguish. If game cards differ only in colour, how can you make them easier to recognise?",
    "answer": "Tambah bentuk yang berbeza|Add different shapes",
    "wrong": "Gunakan warna sahaja|Use colour alone",
    "why": "Bentuk atau simbol berlainan memberi petunjuk selain warna.|Different shapes or symbols provide clues besides colour.",
    "i": 18
  },
  {
    "min": 7,
    "tag": "far-looks-small",
    "display": "Kon sama saiz tetapi nampak berbeza. Mengapa?|Same-size cones look different. Why?",
    "prompt": "Dua kon sekolah benar-benar sama saiz. Satu dekat dengan kamu dan satu lebih jauh. Mengapakah kon yang jauh kelihatan lebih kecil?|Two school cones are truly the same size. One is near you and one is farther away. Why does the distant cone look smaller?",
    "answer": "Lebih jauh|Farther away",
    "wrong": "Saiznya mengecil|It really shrank",
    "why": "Benda yang jauh biasanya kelihatan lebih kecil walaupun saiz sebenar tidak berubah.|Distant objects usually appear smaller even though their actual size has not changed.",
    "i": 19
  },
  {
    "min": 8,
    "tag": "metal-wood",
    "display": "Logam dan kayu sama suhu. Mana terasa lebih sejuk?|Metal and wood at the same temperature. Which feels cooler?",
    "prompt": "Logam dan kayu berada pada suhu bilik yang sama, lebih sejuk daripada tangan. Biasanya yang manakah terasa lebih sejuk apabila disentuh?|Metal and wood are at the same room temperature, cooler than your hand. Which usually feels cooler when touched?",
    "answer": "Logam|Metal",
    "wrong": "Kayu|Wood",
    "why": "Logam biasanya mengalirkan haba daripada tangan lebih cepat berbanding kayu.|Metal usually draws heat from a hand faster than wood does.",
    "i": 20
  },
  {
    "min": 8,
    "tag": "tongue-map",
    "display": "Rasa manis hanya di hujung lidah?|Is sweetness sensed only at the tongue tip?",
    "prompt": "Ada gambar yang membahagikan lidah kepada kawasan rasa yang berasingan. Adakah rasa manis hanya dapat dikesan di hujung lidah?|Some drawings divide the tongue into separate taste regions. Can sweetness be detected only at the tip of the tongue?",
    "answer": "Tidak, sel rasa tersebar|No, taste cells are spread",
    "wrong": "Ya, hanya di hujung|Yes, only at the tip",
    "why": "Pelbagai sel rasa berada di banyak bahagian lidah, bukan kawasan yang terasing sepenuhnya.|Different taste cells occur across the tongue, not entirely separate regions.",
    "i": 21
  },
  {
    "min": 8,
    "tag": "brain-sound",
    "display": "Telinga hantar maklumat bunyi ke mana?|Where do ears send sound information?",
    "prompt": "Telinga menukarkan getaran kepada isyarat saraf. Bahagian tubuh manakah menerima dan membantu mengenal bunyi itu?|Ears turn vibrations into nerve signals. Which part of the body receives and helps recognise the sound?",
    "answer": "Otak|Brain",
    "wrong": "Perut|Stomach",
    "why": "Isyarat melalui saraf pendengaran ke otak, yang membantu mengenal bunyi.|Signals travel along the auditory nerve to the brain, which helps identify sounds.",
    "i": 22
  },
  {
    "min": 9,
    "tag": "spicy-sensation",
    "display": "Pedas cili ialah rasa asas seperti manis?|Is chilli heat a basic taste like sweetness?",
    "prompt": "Cili boleh memberi rasa pedih atau panas dalam mulut. Adakah sensasi pedas itu satu rasa asas yang sama jenis dengan manis atau masin?|Chilli may produce a burning or hot sensation in the mouth. Is that heat a basic taste of the same kind as sweetness or saltiness?",
    "answer": "Tidak, sensasi iritasi|No, an irritation sensation",
    "wrong": "Ya, rasa asas|Yes, a basic taste",
    "why": "Saraf deria lain mengesan sensasi pedih cili; rasa asas termasuk manis, masam, masin, pahit dan umami.|Other sensory nerves detect chilli burn; basic tastes include sweet, sour, salty, bitter and umami.",
    "i": 23
  },
  {
    "min": 9,
    "tag": "sound-meter",
    "display": "Alat apa mengukur aras bunyi?|What tool measures sound level?",
    "prompt": "Guru mahu membandingkan aras bunyi di dua tempat dengan lebih tepat tanpa bergantung kepada telinga sahaja. Alat manakah sesuai?|A teacher wants to compare sound levels in two places accurately without relying only on ears. Which tool is suitable?",
    "answer": "Meter aras bunyi|Sound level meter",
    "wrong": "Penimbang|Weighing scale",
    "why": "Meter aras bunyi mengukur aras tekanan bunyi, biasanya dalam desibel.|A sound level meter measures sound pressure level, usually in decibels.",
    "i": 24
  }
];
