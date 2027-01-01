const help105roles=[
  "Pustakawan|Librarian",
  "Guru|Teacher",
  "Petugas kantin|Canteen staff",
  "Pemandu bas|Bus driver",
  "Ibu atau penjaga|Mother or caregiver",
  "Mekanik basikal|Bicycle mechanic",
  "Petugas pos|Postal worker",
  "Juruwang|Cashier",
  "Petugas maklumat|Information staff",
  "Penjaga kebun|Gardener",
  "Pengawal keselamatan|Security guard",
  "Pekerja pembersihan|Cleaner",
  "Petugas pejabat sekolah|School office staff",
  "Ayah atau penjaga|Father or caregiver",
  "Pegawai bomba|Fire and rescue officer",
  "Petugas taman|Park worker",
  "Tukang paip|Plumber",
  "Kaunselor sekolah|School counsellor",
  "Penyelenggara taman permainan|Playground caretaker",
  "Jururawat|Nurse",
  "Doktor gigi|Dentist",
  "Doktor haiwan|Veterinarian",
  "Petugas kitar semula|Recycling worker",
  "Pengawal lintasan|Crossing guard",
  "Penyelamat kolam|Lifeguard"
];
const help105rows=[
  [
    4,
    "library-find",
    0,
    [
      5,
      3
    ],
    "Hendak mencari buku haiwan di perpustakaan. Siapa boleh bantu?|You want to find an animal book at the library. Who can help?",
    "Pustakawan membantu kita mencari buku di rak.|A librarian helps us find a book on the shelf.",
    "Siapa bantu cari buku haiwan?|Who helps find an animal book?"
  ],
  [
    4,
    "pencil-broken",
    1,
    [
      6,
      21
    ],
    "Pensel patah ketika belajar. Siapa boleh diminta pensel ganti?|Your pencil breaks in class. Who can you ask for a spare?",
    "Minta bantuan guru semasa berada di kelas.|Ask your teacher for help while in class.",
    "Pensel patah. Siapa boleh bantu?|Broken pencil. Who can help?"
  ],
  [
    4,
    "refill-water",
    2,
    [
      5,
      20
    ],
    "Botol air kosong di sekolah. Tanya siapa tentang tempat mengisi air minuman?|Your water bottle is empty at school. Who can tell you where to refill it?",
    "Petugas kantin boleh menunjukkan tempat mendapatkan air minuman.|Canteen staff can show you where to get drinking water.",
    "Botol air kosong. Tanya siapa di sekolah?|Empty water bottle. Who can help at school?"
  ],
  [
    5,
    "bus-bag",
    3,
    [
      0,
      16
    ],
    "Beg terjatuh dekat bas sekolah yang sudah berhenti. Beritahu siapa dahulu?|Your bag falls near a stopped school bus. Who should you tell first?",
    "Beritahu pemandu bas. Jangan hampiri kenderaan yang bergerak.|Tell the bus driver. Stay away from moving vehicles.",
    "Beg terjatuh dekat bas berhenti. Beritahu siapa?|Bag near a stopped bus. Who should you tell?"
  ],
  [
    4,
    "shoe-tie",
    4,
    [
      6,
      16
    ],
    "Tali kasut longgar. Siapa boleh menolong mengikatnya?|Your shoelace is loose. Who can help tie it?",
    "Minta ibu atau penjaga membantu mengikat tali kasut.|Ask your mother or caregiver to help tie your shoelace.",
    "Siapa bantu ikat tali kasut?|Who helps tie your shoelaces?"
  ],
  [
    5,
    "bike-tire",
    5,
    [
      0,
      20
    ],
    "Tayar basikal lembik. Bersama penjaga, jumpa siapa untuk membaikinya?|Your bicycle tyre is flat. With a caregiver, who can repair it?",
    "Mekanik basikal boleh memeriksa dan membaiki tayar.|A bicycle mechanic can check and repair the tyre.",
    "Tayar basikal lembik. Siapa boleh baiki?|Flat bicycle tyre. Who can fix it?"
  ],
  [
    5,
    "post-letter",
    6,
    [
      2,
      21
    ],
    "Hendak menghantar surat. Di pejabat pos, siapa boleh bantu?|You want to post a letter. Who can help at the post office?",
    "Petugas pos boleh membantu urusan penghantaran surat.|A postal worker can help you send a letter.",
    "Siapa bantu menghantar surat?|Who helps post a letter?"
  ],
  [
    4,
    "toy-shop",
    7,
    [
      0,
      15
    ],
    "Sudah memilih mainan di kedai. Kepada siapa kita buat bayaran?|You've chosen a toy at the shop. Who do you pay?",
    "Juruwang menerima bayaran di kaunter kedai.|The cashier accepts payments at the shop counter.",
    "Siapa menerima bayaran mainan?|Who takes payment for the toy?"
  ],
  [
    6,
    "mall-directions",
    8,
    [
      9,
      20
    ],
    "Hendak mencari kedai mainan di pusat beli-belah. Di kaunter, tanya siapa?|You want to find a toy shop at the mall. Who can give you directions?",
    "Petugas maklumat boleh menunjukkan arah kedai.|Information staff can show you the way to the shop.",
    "Siapa beri arah ke kedai mainan?|Who gives directions to the toy shop?"
  ],
  [
    5,
    "garden-pot",
    9,
    [
      6,
      19
    ],
    "Pasu terjatuh di kebun komuniti. Beritahu siapa yang menjaga tanaman itu?|A pot has fallen in the community garden. Who looks after the plants?",
    "Beritahu penjaga kebun tentang pasu yang terjatuh.|Tell the gardener about the fallen pot.",
    "Pasu jatuh. Siapa menjaga kebun ini?|A fallen pot. Who looks after the garden?"
  ],
  [
    6,
    "lost-family",
    8,
    [
      5,
      20
    ],
    "Terpisah daripada penjaga di pusat beli-belah. Di kaunter bantuan, siapa boleh menghubungi penjaga?|You are separated from your caregiver at the mall. Who can contact your caregiver at the help desk?",
    "Kekal di kaunter bantuan yang selamat. Minta petugas maklumat menghubungi penjaga.|Stay at the safe help desk. Ask information staff to contact your caregiver.",
    "Terpisah daripada penjaga. Siapa bantu di kaunter?|Separated from your caregiver. Who helps at the desk?"
  ],
  [
    4,
    "glass-broken",
    13,
    [
      6,
      0
    ],
    "Gelas pecah di lantai. Jauhkan tangan. Siapa yang patut dipanggil?|A glass breaks on the floor. Keep your hands away. Who should you call?",
    "Panggil ayah atau penjaga. Jangan kutip kaca sendiri.|Call your father or caregiver. Do not pick up the glass yourself.",
    "Gelas pecah. Jauhkan tangan. Panggil siapa?|Broken glass. Keep away. Who should you call?"
  ],
  [
    5,
    "wet-corridor",
    11,
    [
      6,
      20
    ],
    "Lantai koridor sekolah basah. Jauhi lopak. Beritahu siapa yang menjaga kebersihan?|The school corridor floor is wet. Stay away from the puddle. Who looks after cleaning?",
    "Maklumkan kepada pekerja pembersihan atau guru supaya kawasan itu selamat.|Tell the cleaner or a teacher so the area can be made safe.",
    "Lantai basah. Siapa menjaga kebersihan?|Wet floor. Who looks after cleaning?"
  ],
  [
    6,
    "pickup-unfamiliar",
    1,
    [
      6,
      5
    ],
    "Orang yang tidak dikenali datang menjemput di sekolah. Dengan siapa kita tunggu untuk semak dahulu?|An unfamiliar person comes to collect you at school. Who should you wait with while this is checked?",
    "Tunggu bersama guru. Guru akan menyemak dengan penjaga mengikut peraturan sekolah.|Stay with your teacher. The teacher will check with your caregiver according to school rules.",
    "Orang tidak dikenali menjemput. Tunggu dengan siapa?|An unfamiliar person comes to collect you. Stay with whom?"
  ],
  [
    4,
    "unknown-dog",
    4,
    [
      16,
      6
    ],
    "Nampak anjing yang tidak dikenali. Jangan dekat. Kekal bersama siapa?|You see an unfamiliar dog. Don't approach it. Who should you stay with?",
    "Kekal di sisi ibu atau penjaga dan beri ruang kepada haiwan.|Stay beside your mother or caregiver and give the animal space.",
    "Anjing tidak dikenali. Kekal dengan siapa?|An unfamiliar dog. Stay with whom?"
  ],
  [
    4,
    "hot-pot",
    13,
    [
      0,
      5
    ],
    "Periuk di dapur panas dan berwap. Minta siapa mengambilkan makanan?|The pot in the kitchen is hot and steaming. Who should you ask to get the food?",
    "Minta ayah atau penjaga membantu. Jangan sentuh periuk panas.|Ask your father or caregiver for help. Do not touch the hot pot.",
    "Periuk panas. Siapa boleh ambilkan makanan?|Hot pot. Who can get the food?"
  ],
  [
    7,
    "park-branch",
    15,
    [
      2,
      20
    ],
    "Dahan besar menghalang laluan taman. Dengan penjaga, laporkan kepada siapa?|A large branch blocks a park path. With a caregiver, who should you report it to?",
    "Petugas taman boleh menguruskan laluan itu. Jangan alihkan dahan sendiri.|Park staff can take care of the path. Do not move the branch yourself.",
    "Dahan menghalang laluan. Laporkan kepada siapa?|Branch blocking a path. Who should you tell?"
  ],
  [
    6,
    "leaking-tap",
    16,
    [
      6,
      0
    ],
    "Paip terus menitis walaupun ditutup. Siapa boleh dipanggil oleh penjaga untuk membaiki paip?|A tap keeps dripping after it is turned off. Who can your caregiver call to fix it?",
    "Tukang paip boleh memeriksa dan membaiki paip yang bocor.|A plumber can inspect and repair the leaking tap.",
    "Paip bocor. Siapa boleh membaiki?|Leaking tap. Who can fix it?"
  ],
  [
    7,
    "school-worry",
    17,
    [
      5,
      6
    ],
    "Berasa risau berpanjangan di sekolah. Siapa boleh membantu kita bercakap tentang perasaan?|You keep feeling worried at school. Who can help you talk about your feelings?",
    "Kaunselor sekolah boleh mendengar dan membantu. Beritahu juga penjaga atau guru yang dipercayai.|A school counsellor can listen and help. Tell a trusted caregiver or teacher too.",
    "Rasa risau di sekolah. Siapa boleh mendengar?|Worried at school. Who can listen?"
  ],
  [
    6,
    "swing-check",
    18,
    [
      6,
      21
    ],
    "Buaian kelihatan tidak seimbang. Jangan guna dahulu. Siapa bertugas memeriksa peralatan permainan?|A swing looks uneven. Don't use it yet. Who checks the playground equipment?",
    "Beritahu orang dewasa dan penyelenggara taman permainan.|Tell an adult and the playground caretaker.",
    "Buaian tidak seimbang. Siapa memeriksa peralatan?|Uneven swing. Who checks the equipment?"
  ],
  [
    5,
    "clinic-visit",
    19,
    [
      0,
      5
    ],
    "Tiba di klinik untuk pemeriksaan kesihatan. Siapa boleh membantu urusan pemeriksaan?|You arrive at the clinic for a health check. Who can help with the visit?",
    "Jururawat membantu menyediakan pemeriksaan di klinik.|A nurse helps prepare your health check at the clinic.",
    "Siapa membantu pemeriksaan di klinik?|Who helps with a clinic check-up?"
  ],
  [
    4,
    "dental-visit",
    20,
    [
      5,
      6
    ],
    "Penjaga membawa kita untuk memeriksa gigi. Siapa memeriksa gigi?|Your caregiver takes you for a tooth check. Who checks your teeth?",
    "Doktor gigi memeriksa kesihatan gigi dan mulut.|A dentist checks the health of your teeth and mouth.",
    "Siapa memeriksa gigi?|Who checks your teeth?"
  ],
  [
    4,
    "pet-clinic",
    21,
    [
      0,
      5
    ],
    "Kucing dibawa ke klinik haiwan untuk diperiksa. Siapa memeriksa kucing?|A cat goes to the animal clinic for a check-up. Who checks the cat?",
    "Doktor haiwan memeriksa kesihatan haiwan peliharaan.|A veterinarian checks the health of pets.",
    "Siapa memeriksa kucing di klinik?|Who checks the cat at the clinic?"
  ],
  [
    7,
    "recycle-full",
    22,
    [
      20,
      6
    ],
    "Tong kitar semula sudah penuh. Tanya siapa tempat menghantar kertas yang sesuai?|The recycling bin is full. Who can tell you where to take the paper?",
    "Petugas kitar semula boleh menunjukkan tempat yang sesuai untuk menghantar bahan.|Recycling staff can show you where to take the materials.",
    "Tong kitar semula penuh. Tanya siapa?|Recycling bin is full. Who can help?"
  ],
  [
    5,
    "school-crossing",
    23,
    [
      0,
      6
    ],
    "Di hadapan sekolah, siapa membantu pejalan kaki melintas apabila selamat?|Outside school, who helps people cross when it is safe?",
    "Ikut arahan pengawal lintasan dan melintas bersama penjaga apabila selamat.|Follow the crossing guard and cross with your caregiver when it is safe.",
    "Siapa membantu melintas di hadapan sekolah?|Who helps people cross outside school?"
  ]
];
