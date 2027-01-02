const route119rows=[
 {
  "min": 5,
  "tag": "sign-direction",
  "kind": "sign",
  "prompt": "Papan tanda menunjukkan klinik ke kiri, sekolah terus dan pasar ke kanan. Kamu mahu ke klinik bersama penjaga. Ke arah mana?|The sign shows the clinic to the left, school straight ahead and market to the right. You want the clinic with your guardian. Which way?",
  "display": "Ke arah mana untuk ke klinik?|Which way to the clinic?",
  "evidence": [
   [
    "Klinik|Clinic",
    "←|←"
   ],
   [
    "Sekolah|School",
    "↑|↑"
   ],
   [
    "Pasar|Market",
    "→|→"
   ]
  ],
  "choices": [
   {
    "code": "left",
    "text": "Kiri|Left",
    "mark": "←"
   },
   {
    "code": "straight",
    "text": "Terus|Straight",
    "mark": "↑"
   },
   {
    "code": "right",
    "text": "Kanan|Right",
    "mark": "→"
   }
  ],
  "why": "Papan tanda klinik menunjukkan arah kiri.|The clinic sign points left.",
  "rule": {
   "kind": "lookup",
   "target": "clinic",
   "map": {
    "clinic": "left",
    "school": "straight",
    "market": "right"
   }
  },
  "i": 0
 },
 {
  "min": 5,
  "tag": "platform-number",
  "kind": "ticket",
  "prompt": "Tiket latihan menunjukkan platform nombor dua. Di platform manakah kamu menunggu tren bersama penjaga?|The practice ticket shows platform number two. At which platform do you wait for the train with your guardian?",
  "display": "Baca nombor platform.|Read the platform number.",
  "evidence": [
   [
    "Platform|Platform",
    "2|2"
   ]
  ],
  "choices": [
   {
    "code": "2",
    "text": "Platform 2|Platform 2",
    "mark": ""
   },
   {
    "code": "1",
    "text": "Platform 1|Platform 1",
    "mark": ""
   },
   {
    "code": "3",
    "text": "Platform 3|Platform 3",
    "mark": ""
   }
  ],
  "why": "Nombor platform pada tiket ialah dua.|The platform number on the ticket is two.",
  "rule": {
   "kind": "match",
   "value": "2"
  },
  "i": 1
 },
 {
  "min": 5,
  "tag": "bus-route-code",
  "kind": "ticket",
  "prompt": "Kad latihan bas menunjukkan laluan B dua belas. Bas yang manakah sepadan dengan kod pada kad?|The practice bus card shows route B twelve. Which bus matches the code on the card?",
  "display": "Pilih kod bas yang sepadan.|Match the bus route code.",
  "evidence": [
   [
    "Nombor bas|Bus number",
    "B12|B12"
   ]
  ],
  "choices": [
   {
    "code": "B12",
    "text": "B12|B12",
    "mark": ""
   },
   {
    "code": "B21",
    "text": "B21|B21",
    "mark": ""
   },
   {
    "code": "B10",
    "text": "B10|B10",
    "mark": ""
   }
  ],
  "why": "B dua belas sepadan tepat dengan kad laluan.|B twelve exactly matches the route card.",
  "rule": {
   "kind": "match",
   "value": "B12"
  },
  "i": 2
 },
 {
  "min": 5,
  "tag": "exit-letter",
  "kind": "ticket",
  "prompt": "Kad arahan menunjukkan pintu keluar B. Pintu manakah yang perlu kamu cari di stesen bersama penjaga?|The instruction card shows exit B. Which exit should you find at the station with your guardian?",
  "display": "Cari pintu keluar yang betul.|Find the correct exit.",
  "evidence": [
   [
    "Pintu keluar|Exit",
    "B|B"
   ]
  ],
  "choices": [
   {
    "code": "B",
    "text": "Pintu B|Exit B",
    "mark": ""
   },
   {
    "code": "A",
    "text": "Pintu A|Exit A",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Pintu C|Exit C",
    "mark": ""
   }
  ],
  "why": "Huruf B pada kad sepadan dengan pintu keluar B.|The letter B matches exit B.",
  "rule": {
   "kind": "match",
   "value": "B"
  },
  "i": 3
 },
 {
  "min": 5,
  "tag": "stop-order",
  "kind": "map",
  "prompt": "Bas latihan melalui rumah, taman, sekolah dan perpustakaan mengikut turutan. Selepas taman, di manakah bas berhenti?|The practice bus stops at home, park, school and library in order. Where does the bus stop after the park?",
  "display": "Apakah hentian selepas taman?|Which stop follows the park?",
  "evidence": [
   [
    "Turutan hentian|Stop order",
    "Rumah → Taman → Sekolah → Perpustakaan|Home → Park → School → Library"
   ]
  ],
  "choices": [
   {
    "code": "school",
    "text": "Sekolah|School",
    "mark": ""
   },
   {
    "code": "library",
    "text": "Perpustakaan|Library",
    "mark": ""
   },
   {
    "code": "home",
    "text": "Rumah|Home",
    "mark": ""
   }
  ],
  "why": "Sekolah ialah hentian selepas taman.|School is the stop after the park.",
  "rule": {
   "kind": "after",
   "seq": [
    "home",
    "park",
    "school",
    "library"
   ],
   "target": "park"
  },
  "i": 4
 },
 {
  "min": 5,
  "tag": "last-destination",
  "kind": "map",
  "prompt": "Laluan bas latihan bermula di taman, berhenti di klinik dan berakhir di pasar. Di manakah hentian terakhir?|The practice bus route starts at the park, stops at the clinic and ends at the market. Which is the final stop?",
  "display": "Cari hentian terakhir.|Find the final stop.",
  "evidence": [
   [
    "Mula|Start",
    "Taman|Park"
   ],
   [
    "Hentian|Stop",
    "Klinik|Clinic"
   ],
   [
    "Akhir|End",
    "Pasar|Market"
   ]
  ],
  "choices": [
   {
    "code": "market",
    "text": "Pasar|Market",
    "mark": ""
   },
   {
    "code": "park",
    "text": "Taman|Park",
    "mark": ""
   },
   {
    "code": "clinic",
    "text": "Klinik|Clinic",
    "mark": ""
   }
  ],
  "why": "Hentian terakhir pada laluan ini ialah pasar.|The final stop on this route is the market.",
  "rule": {
   "kind": "last",
   "seq": [
    "park",
    "clinic",
    "market"
   ]
  },
  "i": 5
 },
 {
  "min": 5,
  "tag": "crossing-choice",
  "kind": "sign",
  "prompt": "Kamu mahu menyeberang jalan bersama penjaga. Ada lintasan pejalan kaki, celah kereta yang diparkir dan laluan di belakang bas. Di manakah tempat yang sesuai untuk menyeberang apabila selamat?|You want to cross with your guardian. There is a pedestrian crossing, a gap between parked cars and a path behind a bus. Which is the suitable place to cross when safe?",
  "display": "Pilih tempat melintas bersama penjaga.|Choose where to cross with your guardian.",
  "evidence": [
   [
    "A|A",
    "Lintasan pejalan kaki|Pedestrian crossing"
   ],
   [
    "B|B",
    "Celah kereta|Between parked cars"
   ],
   [
    "C|C",
    "Belakang bas|Behind the bus"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "A: Lintasan|A: Crossing",
    "mark": ""
   },
   {
    "code": "B",
    "text": "B: Celah kereta|B: Between cars",
    "mark": ""
   },
   {
    "code": "C",
    "text": "C: Belakang bas|C: Behind bus",
    "mark": ""
   }
  ],
  "why": "Gunakan lintasan apabila tersedia. Tunggu dan pastikan selamat bersama penjaga sebelum melintas.|Use a crossing when available. Wait and make sure it is safe with your guardian before crossing.",
  "rule": {
   "kind": "flag",
   "flags": {
    "A": true,
    "B": false,
    "C": false
   }
  },
  "i": 6
 },
 {
  "min": 5,
  "tag": "lift-sign",
  "kind": "sign",
  "prompt": "Keluarga membawa kereta sorong bayi ke aras atas. Antara tanda lif, tangga dan bilik air, tanda mana menunjukkan laluan tanpa tangga ke aras atas?|A family needs to take a stroller upstairs. Of the lift, stairs and toilet signs, which shows a step-free way upstairs?",
  "display": "Cari laluan tanpa tangga.|Find the step-free route.",
  "evidence": [
   [
    "A|A",
    "Lif|Lift"
   ],
   [
    "B|B",
    "Tangga|Stairs"
   ],
   [
    "C|C",
    "Bilik air|Toilets"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "Lif|Lift",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Tangga|Stairs",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Bilik air|Toilets",
    "mark": ""
   }
  ],
  "why": "Lif membolehkan keluarga naik ke aras atas tanpa menggunakan tangga.|A lift lets the family reach the upper floor without using stairs.",
  "rule": {
   "kind": "flag",
   "flags": {
    "A": true,
    "B": false,
    "C": false
   }
  },
  "i": 7
 },
 {
  "min": 6,
  "tag": "map-legend",
  "kind": "legend",
  "prompt": "Petunjuk peta latihan menggunakan bentuk berlian untuk stesen kereta api, bulatan untuk perhentian bas dan segi tiga untuk jeti. Simbol manakah menunjukkan stesen kereta api?|The practice map key uses a diamond for a train station, a circle for a bus stop and a triangle for a jetty. Which symbol represents the train station?",
  "display": "Baca petunjuk peta.|Read the map key.",
  "evidence": [
   [
    "◆|◆",
    "Stesen tren|Train station"
   ],
   [
    "●|●",
    "Perhentian bas|Bus stop"
   ],
   [
    "▲|▲",
    "Jeti|Jetty"
   ]
  ],
  "choices": [
   {
    "code": "diamond",
    "text": "Berlian|Diamond",
    "mark": "◆"
   },
   {
    "code": "circle",
    "text": "Bulatan|Circle",
    "mark": "●"
   },
   {
    "code": "triangle",
    "text": "Segi tiga|Triangle",
    "mark": "▲"
   }
  ],
  "why": "Dalam petunjuk peta ini, bentuk berlian bermaksud stesen kereta api.|In this map key, the diamond means a train station.",
  "rule": {
   "kind": "lookup",
   "target": "train",
   "map": {
    "train": "diamond",
    "bus": "circle",
    "jetty": "triangle"
   }
  },
  "i": 8
 },
 {
  "min": 6,
  "tag": "compass-right",
  "kind": "compass",
  "prompt": "Bayangkan kamu berdiri menghadap utara. Jika berpusing ke kanan sebanyak suku putaran, arah mata angin manakah di hadapan?|Imagine you are facing north. If you turn a quarter-turn to the right, which compass direction is now ahead?",
  "display": "Menghadap utara, pusing kanan.|Face north, then turn right.",
  "evidence": [
   [
    "Menghadap|Facing",
    "Utara ↑|North ↑"
   ],
   [
    "Pusing|Turn",
    "Kanan ↷|Right ↷"
   ]
  ],
  "choices": [
   {
    "code": "east",
    "text": "Timur|East",
    "mark": ""
   },
   {
    "code": "west",
    "text": "Barat|West",
    "mark": ""
   },
   {
    "code": "south",
    "text": "Selatan|South",
    "mark": ""
   }
  ],
  "why": "Apabila menghadap utara, suku putaran ke kanan membawa kita ke timur.|Facing north, a quarter-turn right brings us to east.",
  "rule": {
   "kind": "rotate",
   "directions": [
    "north",
    "east",
    "south",
    "west"
   ],
   "start": "north",
   "quarter": 1
  },
  "i": 9
 },
 {
  "min": 6,
  "tag": "count-segments",
  "kind": "map",
  "prompt": "Laluan kereta api latihan ada hentian A rumah, B taman, C pasar dan D sekolah. Berapa bahagian laluan antara hentian dari A ke D?|The practice train route has stops A home, B park, C market and D school. How many track sections between stops from A to D?",
  "display": "Kira bahagian antara hentian.|Count the sections between stops.",
  "evidence": [
   [
    "Laluan latihan|Practice route",
    "A → B → C → D|A → B → C → D"
   ]
  ],
  "choices": [
   {
    "code": "3",
    "text": "3 bahagian|3 sections",
    "mark": ""
   },
   {
    "code": "4",
    "text": "4 bahagian|4 sections",
    "mark": ""
   },
   {
    "code": "2",
    "text": "2 bahagian|2 sections",
    "mark": ""
   }
  ],
  "why": "A ke B, B ke C dan C ke D menjadikan tiga bahagian laluan.|A to B, B to C and C to D make three sections.",
  "rule": {
   "kind": "segments",
   "path": [
    "A",
    "B",
    "C",
    "D"
   ]
  },
  "i": 10
 },
 {
  "min": 7,
  "tag": "interchange",
  "kind": "map",
  "prompt": "Laluan merah latihan melalui A, Taman dan B. Laluan biru melalui C, Taman dan D. Untuk bergerak dari A ke D, di manakah kamu menukar laluan?|The practice red line runs through A, Park and B. The blue line runs through C, Park and D. To move from A to D, where do you change lines?",
  "display": "Cari stesen pertukaran.|Find the interchange station.",
  "evidence": [
   [
    "Merah|Red",
    "A — Taman — B|A — Park — B"
   ],
   [
    "Biru|Blue",
    "C — Taman — D|C — Park — D"
   ]
  ],
  "choices": [
   {
    "code": "park",
    "text": "Taman|Park",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Stesen B|Station B",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Stesen C|Station C",
    "mark": ""
   }
  ],
  "why": "Taman berada pada kedua-dua laluan, jadi itulah stesen pertukaran.|Park is on both lines, so it is the interchange.",
  "rule": {
   "kind": "intersection",
   "a": [
    "A",
    "park",
    "B"
   ],
   "b": [
    "C",
    "park",
    "D"
   ]
  },
  "i": 11
 },
 {
  "min": 6,
  "tag": "direct-no-change",
  "kind": "map",
  "prompt": "Kamu mahu sampai tanpa menukar tren. Laluan A menggunakan satu tren terus, B perlu tukar tren sekali, dan C perlu tukar dua kali. Laluan mana sesuai?|You want to arrive without changing trains. Route A is one direct train, B requires one change, and C requires two changes. Which route fits?",
  "display": "Pilih perjalanan tanpa pertukaran.|Choose a route without changes.",
  "evidence": [
   [
    "A|A",
    "Terus|Direct"
   ],
   [
    "B|B",
    "1 pertukaran|1 change"
   ],
   [
    "C|C",
    "2 pertukaran|2 changes"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "Laluan A|Route A",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Laluan B|Route B",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Laluan C|Route C",
    "mark": ""
   }
  ],
  "why": "Laluan A terus ke destinasi tanpa pertukaran tren.|Route A goes directly to the destination without changing trains.",
  "rule": {
   "kind": "min",
   "values": {
    "A": 0,
    "B": 1,
    "C": 2
   }
  },
  "i": 12
 },
 {
  "min": 7,
  "tag": "fewest-equal-segments",
  "kind": "map",
  "prompt": "Pada peta rekaan, setiap bahagian antara titik sama panjang. Laluan P melalui A, B, D. Laluan Q melalui A, C, E, D. Laluan R melalui A, F, G, H, D. Laluan manakah paling pendek?|On this pretend map, every section between points is the same length. Path P runs A, B, D. Q runs A, C, E, D. R runs A, F, G, H, D. Which is shortest?",
  "display": "Pilih laluan paling pendek.|Choose the shortest route.",
  "evidence": [
   [
    "P|P",
    "A → B → D|A → B → D"
   ],
   [
    "Q|Q",
    "A → C → E → D|A → C → E → D"
   ],
   [
    "R|R",
    "A → F → G → H → D|A → F → G → H → D"
   ]
  ],
  "choices": [
   {
    "code": "P",
    "text": "Laluan P|Route P",
    "mark": ""
   },
   {
    "code": "Q",
    "text": "Laluan Q|Route Q",
    "mark": ""
   },
   {
    "code": "R",
    "text": "Laluan R|Route R",
    "mark": ""
   }
  ],
  "why": "Laluan P mempunyai dua bahagian, kurang daripada Q dan R.|Path P has two sections, fewer than Q and R.",
  "rule": {
   "kind": "pathmin",
   "paths": {
    "P": [
     "A",
     "B",
     "D"
    ],
    "Q": [
     "A",
     "C",
     "E",
     "D"
    ],
    "R": [
     "A",
     "F",
     "G",
     "H",
     "D"
    ]
   }
  },
  "i": 13
 },
 {
  "min": 5,
  "tag": "open-detour",
  "kind": "sign",
  "prompt": "Papan latihan menunjukkan jalan A ditutup, jalan B dibuka dan jalan C ditutup. Jalan mana boleh dipilih bersama penjaga?|The practice board shows road A closed, road B open and road C closed. Which road can be chosen with your guardian?",
  "display": "Cari laluan yang dibuka.|Find the open route.",
  "evidence": [
   [
    "A|A",
    "Ditutup|Closed"
   ],
   [
    "B|B",
    "Dibuka|Open"
   ],
   [
    "C|C",
    "Ditutup|Closed"
   ]
  ],
  "choices": [
   {
    "code": "B",
    "text": "Jalan B|Road B",
    "mark": ""
   },
   {
    "code": "A",
    "text": "Jalan A|Road A",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Jalan C|Road C",
    "mark": ""
   }
  ],
  "why": "Jalan B ditandakan dibuka. Jangan masuk jalan yang ditutup.|Road B is marked open. Do not enter a closed road.",
  "rule": {
   "kind": "flag",
   "flags": {
    "A": false,
    "B": true,
    "C": false
   }
  },
  "i": 14
 },
 {
  "min": 7,
  "tag": "before-deadline",
  "kind": "schedule",
  "prompt": "Dalam jadual latihan, bas A bertolak pukul lapan lima minit pagi, B pukul lapan lima belas minit dan C pukul lapan dua puluh lima minit. Kamu perlu bertolak sebelum pukul lapan sepuluh minit. Bas mana sesuai?|In the practice timetable, bus A leaves at eight oh five, B at eight fifteen, and C at eight twenty-five. You must depart before eight ten. Which bus fits?",
  "display": "Cari bas sebelum 08:10.|Find a bus before 08:10.",
  "evidence": [
   [
    "A|A",
    "08:05|08:05"
   ],
   [
    "B|B",
    "08:15|08:15"
   ],
   [
    "C|C",
    "08:25|08:25"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "Bas A|Bus A",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Bas B|Bus B",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Bas C|Bus C",
    "mark": ""
   }
  ],
  "why": "Lapan lima minit ialah sebelum lapan sepuluh minit.|Eight oh five is before eight ten.",
  "rule": {
   "kind": "before",
   "deadline": 490,
   "times": {
    "A": 485,
    "B": 495,
    "C": 505
   }
  },
  "i": 15
 },
 {
  "min": 7,
  "tag": "next-departure",
  "kind": "schedule",
  "prompt": "Sekarang pukul sembilan dua belas minit pagi. Bas latihan bertolak pada sembilan sepuluh, sembilan dua puluh lima dan sembilan empat puluh minit. Pukul berapakah bas seterusnya?|It is nine twelve in the morning. Practice buses leave at nine ten, nine twenty-five and nine forty. When is the next bus?",
  "display": "Cari waktu bas seterusnya.|Find the next departure.",
  "evidence": [
   [
    "Sekarang|Now",
    "09:12|09:12"
   ],
   [
    "Jadual latihan|Practice schedule",
    "09:10 · 09:25 · 09:40|09:10 · 09:25 · 09:40"
   ]
  ],
  "choices": [
   {
    "code": "09:25",
    "text": "09:25|09:25",
    "mark": ""
   },
   {
    "code": "09:10",
    "text": "09:10|09:10",
    "mark": ""
   },
   {
    "code": "09:40",
    "text": "09:40|09:40",
    "mark": ""
   }
  ],
  "why": "Sembilan sepuluh sudah berlalu. Waktu seterusnya ialah sembilan dua puluh lima.|Nine ten has already passed. The next time is nine twenty-five.",
  "rule": {
   "kind": "next",
   "now": 552,
   "times": [
    550,
    565,
    580
   ]
  },
  "i": 16
 },
 {
  "min": 8,
  "tag": "arrival-time",
  "kind": "schedule",
  "prompt": "Dalam perjalanan latihan, bas bertolak pukul sepuluh dua puluh minit pagi. Perjalanan mengambil masa lima belas minit. Pukul berapakah bas tiba?|In the practice trip, the bus leaves at ten twenty in the morning. The journey takes fifteen minutes. What time does it arrive?",
  "display": "Kira waktu tiba.|Work out the arrival time.",
  "evidence": [
   [
    "Bertolak|Depart",
    "10:20|10:20"
   ],
   [
    "Tempoh|Duration",
    "15 minit|15 minutes"
   ]
  ],
  "choices": [
   {
    "code": "10:35",
    "text": "10:35|10:35",
    "mark": ""
   },
   {
    "code": "10:25",
    "text": "10:25|10:25",
    "mark": ""
   },
   {
    "code": "10:45",
    "text": "10:45|10:45",
    "mark": ""
   }
  ],
  "why": "Sepuluh dua puluh minit tambah lima belas minit menjadi sepuluh tiga puluh lima minit.|Ten twenty plus fifteen minutes is ten thirty-five.",
  "rule": {
   "kind": "timeadd",
   "start": 620,
   "duration": 15
  },
  "i": 17
 },
 {
  "min": 8,
  "tag": "last-departure",
  "kind": "schedule",
  "prompt": "Dalam jadual rekaan, tren terakhir bertolak pukul sembilan tiga puluh minit malam. Sekarang pukul sembilan tiga puluh lima minit malam. Adakah tren terakhir sudah terlepas?|In the pretend timetable, the last train leaves at nine thirty in the evening. It is now nine thirty-five in the evening. Has the last train been missed?",
  "display": "Adakah tren terakhir sudah terlepas?|Has the last train been missed?",
  "evidence": [
   [
    "Tren terakhir|Last train",
    "21:30|21:30"
   ],
   [
    "Sekarang|Now",
    "21:35|21:35"
   ]
  ],
  "choices": [
   {
    "code": "missed",
    "text": "Sudah terlepas|Already missed",
    "mark": ""
   },
   {
    "code": "early",
    "text": "Masih awal|Still early",
    "mark": ""
   },
   {
    "code": "exact",
    "text": "Tepat masa|Right on time",
    "mark": ""
   }
  ],
  "why": "Sembilan tiga puluh lima minit malam ialah lima minit selepas waktu tren terakhir.|Nine thirty-five is five minutes after the last train time.",
  "rule": {
   "kind": "lasttime",
   "last": 1290,
   "now": 1295
  },
  "i": 18
 },
 {
  "min": 5,
  "tag": "seat-code",
  "kind": "ticket",
  "prompt": "Tiket tempat duduk latihan menunjukkan baris B, tempat duduk empat. Pilih label tempat duduk yang sepadan.|The practice seat ticket shows row B, seat four. Choose the matching seat label.",
  "display": "Cari tempat duduk pada tiket.|Find the seat on the ticket.",
  "evidence": [
   [
    "Baris|Row",
    "B|B"
   ],
   [
    "Tempat duduk|Seat",
    "4|4"
   ]
  ],
  "choices": [
   {
    "code": "B4",
    "text": "B4|B4",
    "mark": ""
   },
   {
    "code": "B5",
    "text": "B5|B5",
    "mark": ""
   },
   {
    "code": "C4",
    "text": "C4|C4",
    "mark": ""
   }
  ],
  "why": "Label B empat menggabungkan baris B dengan tempat duduk empat.|B four combines row B with seat four.",
  "rule": {
   "kind": "join",
   "values": [
    "B",
    "4"
   ]
  },
  "i": 19
 },
 {
  "min": 6,
  "tag": "return-ticket",
  "kind": "ticket",
  "prompt": "Kamu perlu satu perjalanan pergi dan satu perjalanan balik pada hari yang sama, bukan pas berulang. Tiket manakah sepadan dengan rancangan itu?|You need one outward journey and one return journey on the same day, not a repeated travel pass. Which ticket matches that plan?",
  "display": "Pilih tiket untuk pergi dan balik.|Choose a ticket for both journeys.",
  "evidence": [
   [
    "Pergi|Outward",
    "1 perjalanan|1 trip"
   ],
   [
    "Balik|Return",
    "1 perjalanan|1 trip"
   ]
  ],
  "choices": [
   {
    "code": "return",
    "text": "Pergi balik|Return ticket",
    "mark": ""
   },
   {
    "code": "single",
    "text": "Pergi sahaja|Single ticket",
    "mark": ""
   },
   {
    "code": "weekly",
    "text": "Pas seminggu|Weekly pass",
    "mark": ""
   }
  ],
  "why": "Tiket pergi balik meliputi satu perjalanan pergi dan satu perjalanan balik dalam latihan ini.|In this exercise, a return ticket covers one outward and one return journey.",
  "rule": {
   "kind": "lookup",
   "target": "out-and-back",
   "map": {
    "out-and-back": "return"
   }
  },
  "i": 20
 },
 {
  "min": 7,
  "tag": "fare-budget",
  "kind": "ticket",
  "prompt": "Dalam latihan tambang ini, kamu ada lima ringgit. Laluan A berharga tiga ringgit, B enam ringgit dan C lapan ringgit. Laluan mana dalam bajet kamu?|In this fare exercise, you have five ringgit. Route A costs three ringgit, B six ringgit and C eight ringgit. Which route is within your budget?",
  "display": "Pilih tambang dalam bajet RM5.|Choose a fare within RM5.",
  "evidence": [
   [
    "A|A",
    "RM3|RM3"
   ],
   [
    "B|B",
    "RM6|RM6"
   ],
   [
    "C|C",
    "RM8|RM8"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "Laluan A|Route A",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Laluan B|Route B",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Laluan C|Route C",
    "mark": ""
   }
  ],
  "why": "Tiga ringgit tidak melebihi bajet lima ringgit.|Three ringgit does not exceed a five-ringgit budget.",
  "rule": {
   "kind": "budget",
   "budget": 5,
   "values": {
    "A": 3,
    "B": 6,
    "C": 8
   }
  },
  "i": 21
 },
 {
  "min": 7,
  "tag": "shortest-distance",
  "kind": "map",
  "prompt": "Tiga laluan pejalan kaki sama selamat dalam latihan ini. Laluan A empat ratus meter, B enam ratus meter dan C lapan ratus meter. Laluan manakah jaraknya paling pendek?|Three walking paths are equally safe in this exercise. Path A is four hundred metres, B six hundred metres and C eight hundred metres. Which has the shortest distance?",
  "display": "Bandingkan jarak berjalan.|Compare walking distances.",
  "evidence": [
   [
    "A|A",
    "400 m|400 m"
   ],
   [
    "B|B",
    "600 m|600 m"
   ],
   [
    "C|C",
    "800 m|800 m"
   ]
  ],
  "choices": [
   {
    "code": "A",
    "text": "Laluan A|Route A",
    "mark": ""
   },
   {
    "code": "B",
    "text": "Laluan B|Route B",
    "mark": ""
   },
   {
    "code": "C",
    "text": "Laluan C|Route C",
    "mark": ""
   }
  ],
  "why": "Empat ratus meter ialah jarak paling pendek.|Four hundred metres is the shortest distance.",
  "rule": {
   "kind": "min",
   "values": {
    "A": 400,
    "B": 600,
    "C": 800
   }
  },
  "i": 22
 },
 {
  "min": 8,
  "tag": "transfer-wait",
  "kind": "schedule",
  "prompt": "Bas latihan tiba di jeti pada pukul sepuluh sepuluh minit pagi. Feri bertolak pukul sepuluh dua puluh minit. Berapa lama masa menunggu?|The practice bus arrives at the jetty at ten ten in the morning. The ferry leaves at ten twenty. How many minutes is the wait?",
  "display": "Kira masa menunggu feri.|Work out the ferry wait.",
  "evidence": [
   [
    "Bas tiba|Bus arrives",
    "10:10|10:10"
   ],
   [
    "Feri bertolak|Ferry departs",
    "10:20|10:20"
   ]
  ],
  "choices": [
   {
    "code": "10",
    "text": "10 minit|10 minutes",
    "mark": ""
   },
   {
    "code": "20",
    "text": "20 minit|20 minutes",
    "mark": ""
   },
   {
    "code": "5",
    "text": "5 minit|5 minutes",
    "mark": ""
   }
  ],
  "why": "Beza daripada sepuluh sepuluh hingga sepuluh dua puluh ialah sepuluh minit.|From ten ten to ten twenty is ten minutes.",
  "rule": {
   "kind": "difference",
   "a": 610,
   "b": 620
  },
  "i": 23
 },
 {
  "min": 9,
  "tag": "map-scale",
  "kind": "grid",
  "prompt": "Pada peta latihan, satu petak mewakili seratus meter laluan. Laluan yang ditunjukkan melalui tiga petak. Berapakah jarak keseluruhannya?|On the practice map, one square represents one hundred metres of route. The shown route crosses three squares. What is the total distance?",
  "display": "Gunakan skala peta.|Use the map scale.",
  "evidence": [
   [
    "1 petak|1 square",
    "100 m|100 m"
   ],
   [
    "Laluan|Route",
    "3 petak|3 squares"
   ]
  ],
  "choices": [
   {
    "code": "300",
    "text": "300 m|300 m",
    "mark": ""
   },
   {
    "code": "200",
    "text": "200 m|200 m",
    "mark": ""
   },
   {
    "code": "400",
    "text": "400 m|400 m",
    "mark": ""
   }
  ],
  "why": "Tiga darab seratus meter ialah tiga ratus meter.|Three times one hundred metres is three hundred metres.",
  "rule": {
   "kind": "multiply",
   "a": 3,
   "b": 100
  },
  "i": 24
 }
];
