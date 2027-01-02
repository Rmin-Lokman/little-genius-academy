/* Original body coordination questions, reviewed illustration assignments. */
const body131rows=[
  {
    "i": 0,
    "min": 4,
    "tag": "clap-palms",
    "display": "Padankan cara bertepuk.|Match the clapping action.",
    "prompt": "Apakah bahagian tangan yang bertemu apabila kita bertepuk tangan?|Which parts of the hands meet when we clap?",
    "answer": "Kedua-dua tapak tangan|Both palms",
    "wrong": "Belakang kedua-dua tangan|The backs of both hands",
    "why": "Tapak tangan menghadap satu sama lain ketika bertepuk.|The palms face each other when clapping."
  },
  {
    "i": 1,
    "min": 4,
    "tag": "crawl-support",
    "display": "Cari anggota yang menyokong bayi.|Find what supports the baby.",
    "prompt": "Dalam gambar bayi merangkak, anggota manakah menyokong badannya di atas lantai?|In the picture of a crawling baby, which parts support their body on the floor?",
    "answer": "Tangan dan lutut|Hands and knees",
    "wrong": "Siku dan pipi|Elbows and cheeks",
    "why": "Tangan dan lutut menyokong badan dalam gaya merangkak ini.|Hands and knees support the body in this crawling position."
  },
  {
    "i": 2,
    "min": 4,
    "tag": "plant-support",
    "display": "Apakah tugas kaki satu lagi?|What does the other foot do?",
    "prompt": "Satu kaki menggolekkan bola. Apa tugas kaki yang satu lagi?|One foot rolls a ball. What does the other foot do?",
    "answer": "Menyokong badan|Supports the body",
    "wrong": "Terangkat dari lantai|Lifts off the floor",
    "why": "Kaki yang tidak menggolekkan bola membantu menyokong badan di lantai.|The foot not rolling the ball helps support the body on the floor."
  },
  {
    "i": 3,
    "min": 4,
    "tag": "blink-lid",
    "display": "Apakah bahagian yang berkelip?|Which part blinks?",
    "prompt": "Ketika berkelip, bahagian mana menutup mata sekejap?|When you blink, which part closes over an eye briefly?",
    "answer": "Kelopak mata|Eyelid",
    "wrong": "Cuping telinga|Earlobe",
    "why": "Kelopak mata bergerak untuk menutup dan membuka mata.|Eyelids move to close and open the eyes."
  },
  {
    "i": 4,
    "min": 4,
    "tag": "pursed-lips",
    "display": "Pilih bentuk bibir untuk meniup.|Choose the lip shape for blowing.",
    "prompt": "Apabila meniup buih, bentuk mulut yang mana sesuai?|When blowing bubbles, which mouth shape works best?",
    "answer": "Bibir dimuncungkan|Rounded lips",
    "wrong": "Mulut tertutup rapat|Lips pressed shut",
    "why": "Bibir yang dimuncungkan membantu mengarahkan hembusan udara.|Rounded lips help direct the stream of air."
  },
  {
    "i": 5,
    "min": 4,
    "tag": "cough-elbow",
    "display": "Padankan cara menutup batuk.|Match the cough-covering action.",
    "prompt": "Jika hendak batuk dan tiada tisu, bahagian lengan mana boleh menutup mulut?|If you need to cough and have no tissue, which part of your arm can cover your mouth?",
    "answer": "Bahagian dalam siku|Inside of the elbow",
    "wrong": "Hujung jari|Fingertips",
    "why": "Batuk ke dalam lipatan siku membantu mengurangkan penyebaran titisan.|Coughing into the elbow bend helps reduce the spread of droplets."
  },
  {
    "i": 6,
    "min": 4,
    "tag": "arms-balance",
    "display": "Pilih cara mengimbangkan badan.|Choose a way to balance.",
    "prompt": "Semasa berjalan di atas garisan di lantai, bagaimana lengan boleh membantu keseimbangan?|While walking along a line on the floor, how can your arms help with balance?",
    "answer": "Direntangkan ke sisi|Stretched out to the sides",
    "wrong": "Disilang rapat pada dada|Crossed tightly over the chest",
    "why": "Merentangkan lengan ke sisi boleh membantu mengawal keseimbangan.|Holding the arms out to the sides can help control balance."
  },
  {
    "i": 7,
    "min": 5,
    "tag": "two-shoulder-straps",
    "display": "Bagaimana memakai beg pada dua bahu?|How do you wear a bag on both shoulders?",
    "prompt": "Cara mana mengagihkan berat beg galas pada kedua-dua bahu?|Which way shares a backpack's weight across both shoulders?",
    "answer": "Pakai kedua-dua tali|Wear both straps",
    "wrong": "Pakai satu tali sahaja|Wear just one strap",
    "why": "Kedua-dua tali membantu mengagihkan berat pada dua bahu.|Both straps help share the weight across two shoulders."
  },
  {
    "i": 8,
    "min": 5,
    "tag": "cross-midline",
    "display": "Cari pergerakan bersilang.|Find the cross-body movement.",
    "prompt": "Antara dua pergerakan ini, yang mana membawa tangan melintasi bahagian tengah badan?|Which of these two movements takes a hand across the middle of the body?",
    "answer": "Tangan ke lutut di sisi bertentangan|Hand to the opposite knee",
    "wrong": "Tangan ke lutut di sisi yang sama|Hand to the knee on the same side",
    "why": "Tangan melintasi garis tengah badan apabila menyentuh lutut pada sisi bertentangan.|The hand crosses the body's midline when touching the knee on the opposite side."
  },
  {
    "i": 9,
    "min": 5,
    "tag": "opposite-swing",
    "display": "Padankan ayunan ketika berjalan.|Match the walking swing.",
    "prompt": "Dalam gambar, gelang sewarna menandakan sisi badan yang sama. Semasa berjalan dengan ayunan biasa, lengan ke hadapan berayun bersama kaki di sisi mana?|In the picture, matching bands mark the same side of the body. In a typical walking pattern, the forward arm swings with the leg on which side?",
    "answer": "Sisi bertentangan|Opposite side",
    "wrong": "Sisi yang sama|Same side",
    "why": "Dalam gaya berjalan biasa, lengan dan kaki yang bertentangan berayun bersama.|In a typical walking pattern, opposite arms and legs swing together."
  },
  {
    "i": 10,
    "min": 5,
    "tag": "pedal-alternate",
    "display": "Bagaimana kaki mengayuh?|How do the feet pedal?",
    "prompt": "Semasa mengayuh basikal, bagaimana kedua-dua kaki biasanya menekan pedal?|When pedalling a bicycle, how do both feet usually press the pedals?",
    "answer": "Berselang-seli|Alternately",
    "wrong": "Serentak ke bawah|Both downward together",
    "why": "Pedal basikal biasa berada pada kedudukan bertentangan, maka kaki menekan secara berselang-seli.|Standard bicycle pedals are opposite each other, so the feet press alternately."
  },
  {
    "i": 11,
    "min": 5,
    "tag": "lower-jaw",
    "display": "Rahang manakah boleh bergerak?|Which jaw can move?",
    "prompt": "Apabila membuka mulut, bahagian rahang mana boleh bergerak ke bawah?|When opening the mouth, which jaw can move down?",
    "answer": "Rahang bawah|Lower jaw",
    "wrong": "Rahang atas|Upper jaw",
    "why": "Rahang bawah bergerak pada sendinya apabila mulut dibuka.|The lower jaw moves at its joints as the mouth opens."
  },
  {
    "i": 12,
    "min": 6,
    "tag": "tongue-chew",
    "display": "Anggota mana mengalihkan makanan?|Which part moves food?",
    "prompt": "Ketika mengunyah, bahagian mana membantu mengalihkan makanan ke antara gigi?|While chewing, which part helps move the food between the teeth?",
    "answer": "Lidah|Tongue",
    "wrong": "Kening|Eyebrows",
    "why": "Lidah membantu mengalihkan makanan supaya dapat dikunyah oleh gigi.|The tongue helps move food so the teeth can chew it."
  },
  {
    "i": 13,
    "min": 6,
    "tag": "prepare-swallow",
    "display": "Ke manakah makanan ditolak?|Where is food moved?",
    "prompt": "Sebelum makanan ditelan, lidah menolaknya ke arah mana?|Before food is swallowed, which way does the tongue move it?",
    "answer": "Ke belakang mulut|Towards the back of the mouth",
    "wrong": "Ke luar hidung|Out of the nose",
    "why": "Lidah membantu menolak makanan ke belakang mulut untuk memulakan proses menelan.|The tongue helps move food to the back of the mouth to start swallowing."
  },
  {
    "i": 14,
    "min": 6,
    "tag": "sound-m",
    "display": "Apakah bentuk mulut untuk bunyi m?|Which mouth shape makes the m sound?",
    "prompt": "Untuk menyebut bunyi 'm', bahagian mana dirapatkan pada permulaan bunyi?|To say the sound 'm', which parts come together at the start?",
    "answer": "Bibir atas dan bawah|Upper and lower lips",
    "wrong": "Gigi atas dan bawah|Upper and lower teeth",
    "why": "Bunyi m dimulakan dengan merapatkan kedua-dua bibir.|The m sound starts with the lips together."
  },
  {
    "i": 15,
    "min": 6,
    "tag": "tear-blink",
    "display": "Apa yang disebarkan apabila berkelip?|What spreads when we blink?",
    "prompt": "Apabila berkelip, kelopak mata membantu menyebarkan apa pada permukaan mata?|When you blink, what do the eyelids help spread over the eye surface?",
    "answer": "Lapisan air mata|A layer of tears",
    "wrong": "Air liur|Saliva",
    "why": "Kelopak mata membantu menyebarkan lapisan air mata agar permukaan mata kekal lembap.|Eyelids spread the tear film to keep the eye surface moist."
  },
  {
    "i": 16,
    "min": 7,
    "tag": "skin-bend",
    "display": "Apa meliputi sendi jari?|What covers the finger joint?",
    "prompt": "Apabila jari dibengkokkan, lapisan apa meliputi sendi supaya bahagian dalam tidak terdedah?|When a finger bends, which layer covers the joint so its inside remains protected?",
    "answer": "Kulit|Skin",
    "wrong": "Rambut|Hair",
    "why": "Kulit meliputi badan, termasuk sendi yang bergerak.|Skin covers the body, including moving joints."
  },
  {
    "i": 17,
    "min": 7,
    "tag": "depth-two-eyes",
    "display": "Apakah maklumat daripada dua pandangan?|What information comes from two views?",
    "prompt": "Kedua-dua mata melihat objek dari sudut yang sedikit berbeza. Maklumat apakah yang dibantu oleh perbezaan itu?|Both eyes see objects from slightly different angles. What can that difference help us judge?",
    "answer": "Jarak objek|Object distance",
    "wrong": "Bau objek|Object smell",
    "why": "Gabungan dua pandangan membantu otak menilai kedalaman dan jarak relatif.|Combining both views helps the brain judge depth and relative distance."
  },
  {
    "i": 18,
    "min": 7,
    "tag": "nerve-message",
    "display": "Apa membawa isyarat sentuhan?|What carries touch signals?",
    "prompt": "Apabila tangan menyentuh objek, apakah yang membawa maklumat sentuhan ke otak?|When the hand touches an object, what carries touch information to the brain?",
    "answer": "Saraf|Nerves",
    "wrong": "Kuku|Fingernails",
    "why": "Saraf membawa isyarat daripada penerima sentuhan ke sistem saraf pusat.|Nerves carry signals from touch receptors to the central nervous system."
  },
  {
    "i": 19,
    "min": 8,
    "tag": "voice-air",
    "display": "Di manakah suara terhasil?|Where is the voice produced?",
    "prompt": "Udara dari paru-paru membantu menghasilkan suara apabila melalui bahagian mana di tekak?|Air from the lungs helps create voice as it passes through which part of the throat?",
    "answer": "Peti suara|Voice box",
    "wrong": "Esofagus|Oesophagus",
    "why": "Udara yang keluar melalui peti suara boleh menggetarkan lipatan suara.|Air flowing out through the voice box can make the vocal folds vibrate."
  },
  {
    "i": 20,
    "min": 8,
    "tag": "oxygen-circulation",
    "display": "Organ mana mengepam darah beroksigen?|Which organ pumps oxygenated blood?",
    "prompt": "Paru-paru memasukkan oksigen ke dalam darah. Organ mana mengepam darah itu ke seluruh badan?|The lungs supply oxygen to the blood. Which organ pumps that blood around the body?",
    "answer": "Jantung|Heart",
    "wrong": "Buah pinggang|Kidneys",
    "why": "Jantung dan paru-paru bekerjasama membawa oksigen ke seluruh badan melalui darah.|The heart and lungs work together to deliver oxygen around the body through the blood."
  },
  {
    "i": 21,
    "min": 9,
    "tag": "rib-diaphragm",
    "display": "Bagaimana ruang dada berubah?|How does the chest space change?",
    "prompt": "Apabila menarik nafas, apakah yang berlaku pada ruang dada semasa diafragma turun dan sangkar rusuk bergerak keluar?|When you breathe in as the diaphragm moves down and the rib cage moves outward, what happens to the chest space?",
    "answer": "Menjadi lebih besar|Becomes larger",
    "wrong": "Menjadi lebih kecil|Becomes smaller",
    "why": "Ruang dalam dada bertambah apabila otot pernafasan bekerja semasa menarik nafas.|The space inside the chest increases as breathing muscles work during inhalation."
  },
  {
    "i": 22,
    "min": 9,
    "tag": "inner-ear-balance",
    "display": "Bahagian mana mengesan gerakan kepala?|Which part detects head movement?",
    "prompt": "Selain mata, bahagian manakah membantu otak mengesan perubahan kedudukan kepala?|Apart from the eyes, which part helps the brain detect changes in head position?",
    "answer": "Telinga dalam|Inner ear",
    "wrong": "Tapak tangan|Palm",
    "why": "Bahagian keseimbangan dalam telinga dalam menghantar maklumat kedudukan dan pergerakan kepala ke otak.|The balance structures in the inner ear send head-position and movement information to the brain."
  },
  {
    "i": 23,
    "min": 9,
    "tag": "ligament-pair",
    "display": "Apa menyambung tulang dengan tulang?|What connects bone to bone?",
    "prompt": "Pada kebanyakan sendi, jalur tisu manakah menghubungkan satu tulang dengan tulang yang lain?|At most joints, which tissue bands connect one bone to another?",
    "answer": "Ligamen|Ligaments",
    "wrong": "Tendon|Tendons",
    "why": "Ligamen menyambungkan tulang kepada tulang; tendon menyambungkan otot kepada tulang.|Ligaments connect bones to bones; tendons attach muscle to bone."
  },
  {
    "i": 24,
    "min": 10,
    "tag": "opposing-muscles",
    "display": "Bagaimana dua otot lengan bekerjasama?|How do two arm muscles work together?",
    "prompt": "Dalam model siku yang dibengkokkan, otot pembengkok berwarna merah dan otot pelurus berwarna biru. Bagaimana panjang kedua-dua otot berubah?|In the bending-elbow model, the flexor is red and the extensor is blue. How do the lengths of the two muscles change?",
    "answer": "Merah memendek, biru memanjang|Red shortens, blue lengthens",
    "wrong": "Kedua-dua otot memendek|Both muscles shorten",
    "why": "Dua otot bekerja pada sisi berlainan sendi. Apabila siku membengkok, otot pembengkok memendek dan otot pelurus memanjang.|Two muscles act on opposite sides of the joint. During elbow flexion, the flexor shortens and the extensor lengthens."
  }
];
