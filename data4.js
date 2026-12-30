const D={
abc:{icon:"🔤",ms:"Huruf ABC",en:"Alphabet",bg:"#e5dcff",shade:"#c9b9f3",items:[["A","Ayam","Apple","🍎"],["B","Buku","Book","📚"],["C","Cawan","Cup","☕"],["D","Dadu","Dice","🎲"],["E","Emas","Gold","🏅"],["F","Flamingo","Flamingo","🦩"],["G","Gajah","Elephant","🐘"],["H","Harimau","Tiger","🐯"],["I","Ikan","Fish","🐟"],["J","Jagung","Corn","🌽"],["K","Kucing","Cat","🐱"],["L","Lembu","Cow","🐄"],["M","Mangga","Mango","🥭"],["N","Nanas","Pineapple","🍍"],["O","Oren","Orange","🍊"],["P","Pisang","Banana","🍌"],["Q","Quran","Queen","👑"],["R","Roti","Bread","🍞"],["S","Singa","Lion","🦁"],["T","Tikus","Mouse","🐭"],["U","Ular","Snake","🐍"],["V","Van","Van","🚐"],["W","Wau","Kite","🪁"],["X","Xilofon","Xylophone","🎵"],["Y","Yoyo","Yo-yo","🪀"],["Z","Zirafah","Giraffe","🦒"]]},
numbers:{icon:"🔢",ms:"Nombor",en:"Numbers",bg:"#d6f3e6",shade:"#a8dbc5"},
animals:{icon:"🐯",ms:"Haiwan",en:"Animals",bg:"#ffedc9",shade:"#ead18f",items:[["🐱","Kucing","Cat"],["🐶","Anjing","Dog"],["🐘","Gajah","Elephant"],["🦁","Singa","Lion"],["🐯","Harimau","Tiger"],["🐵","Monyet","Monkey"],["🦒","Zirafah","Giraffe"],["🐰","Arnab","Rabbit"],["🐄","Lembu","Cow"],["🐟","Ikan","Fish"],["🐸","Katak","Frog"],["🦋","Rama-rama","Butterfly"],["🐦","Burung","Bird"],["🦆","Itik","Duck"]]},
colors:{icon:"🎨",ms:"Warna & Bentuk",en:"Colours & Shapes",bg:"#ffe2eb",shade:"#efb9ce",items:[["🔴","Merah","Red"],["🔵","Biru","Blue"],["🟢","Hijau","Green"],["🟡","Kuning","Yellow"],["🟣","Ungu","Purple"],["🟠","Jingga","Orange"],["⚫","Hitam","Black"],["⚪","Putih","White"],["🔺","Segi tiga","Triangle"],["🟥","Segi empat sama","Square"],["⭐","Bintang","Star"],["❤️","Hati","Heart"],["🔶","Berlian","Diamond"]]},
syllables:{icon:"📖",ms:"Suku Kata & Ejaan",en:"Syllables & Spelling",bg:"#d8ebff",shade:"#aecce9",items:[["🍎","e-pal","ap-ple"],["📚","bu-ku","book"],["🐱","ku-cing","cat"],["🏠","ru-mah","house"],["🌼","bu-nga","flow-er"],["🍌","pi-sang","ba-na-na"],["🦋","ra-ma-ra-ma","but-ter-fly"],["🚗","ke-re-ta","car"],["🐟","i-kan","fish"],["🥥","ke-la-pa","co-co-nut"],["🌽","ja-gung","corn"]]},
writing:{icon:"✏️",ms:"Latihan Menulis",en:"Tracing",bg:"#fff0cd",shade:"#ebd59d"},
math:{icon:"🧮",ms:"Matematik",en:"Math",bg:"#dce5ff",shade:"#b9c8ed"},
science:{icon:"🔬",ms:"Sains",en:"Science",bg:"#d6f3e6",shade:"#a8dbc5"},
geography:{icon:"🌍",ms:"Geografi",en:"Geography",bg:"#d8ebff",shade:"#aecce9"},
jawi:{icon:"🌙",ms:"Jawi",en:"Jawi",bg:"#d8ebff",shade:"#aecce9",items:[["ا","Alif","Alif"],["ب","Ba","Ba"],["ت","Ta","Ta"],["ث","Tha","Tha"],["ج","Jim","Jim"],["چ","Ca","Ca"],["ح","Ha","Ha"],["خ","Kha","Kha"],["د","Dal","Dal"],["ر","Ra","Ra"],["س","Sin","Sin"],["ش","Syin","Shin"],["م","Mim","Mim"],["ن","Nun","Nun"],["و","Wau","Waw"],["ي","Ya","Ya"]]},
doa:{icon:"🤲",ms:"Doa & Adab",en:"Duas & Manners",bg:"#e4edda",shade:"#c3d5b3",items:[["🍽️","Sebelum makan: Bismillah","Before eating: Bismillah"],["🥛","Selepas makan: Alhamdulillah","After eating: Alhamdulillah"],["👋","Assalamualaikum","Peace be upon you (Assalamualaikum)"],["💛","Terima kasih kepada ibu dan ayah","Thank your parents"],["🛏️","Sebelum tidur: Bismika Allahumma amutu wa ahya","Before sleeping: Bismika Allahumma amutu wa ahya"]]},
coloring:{icon:"🖍️",ms:"Mewarna",en:"Colouring",bg:"#ffe2eb",shade:"#efb9ce"},
memory:{icon:"🧩",ms:"Memori & Teka-teki",en:"Memory & Puzzles",bg:"#e5dcff",shade:"#c9b9f3"},
stories:{icon:"📚",ms:"Buku Cerita",en:"Storybooks",bg:"#ffedc9",shade:"#ead18f"},
quiz:{icon:"🏆",ms:"Kuiz Pintar",en:"Smart Quiz",bg:"#d6f3e6",shade:"#a8dbc5"}
};
const ABC_EN=["Apple","Book","Cat","Dog","Egg","Fish","Goat","Hat","Ice","Jam","Kite","Lion","Moon","Nest","Orange","Pig","Queen","Rabbit","Sun","Tiger","Umbrella","Van","Whale","Xylophone","Yo-yo","Zebra"];
const ABC_EN_ICON=["🍎","📚","🐱","🐶","🥚","🐟","🐐","🎩","🧊","🍓","🪁","🦁","🌙","🪺","🍊","🐷","👑","🐰","☀️","🐯","☂️","🚐","🐳","🎵","🪀","🦓"];
const ABC_MS=["Ayam","Buku","Cawan","Dadu","Emas","Flamingo","Gajah","Harimau","Ikan","Jagung","Kucing","Lembu","Mangga","Nanas","Oren","Pisang","Qari","Roti","Singa","Tikus","Ular","Van","Wau","Xilofon","Yoyo","Zirafah"];
const ABC_MS_ICON=["🐔","📚","☕","🎲","🏅","🦩","🐘","🐯","🐟","🌽","🐱","🐄","🥭","🍍","🍊","🍌","📖","🍞","🦁","🐭","🐍","🚐","🪁","🎵","🪀","🦒"];
const numMS=["Sifar","Satu","Dua","Tiga","Empat","Lima","Enam","Tujuh","Lapan","Sembilan","Sepuluh","Sebelas","Dua belas","Tiga belas","Empat belas","Lima belas","Enam belas","Tujuh belas","Lapan belas","Sembilan belas","Dua puluh"];
const numEN=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen","Twenty"];
// [visual, question-ms, question-en, answer-ms choices, answer-en choices] — first option is correct.
const SCI=[
["🌱","Apakah yang diperlukan oleh pokok untuk tumbuh?","What does a plant need to grow?",["Air","Batu","Plastik","Kasut"],["Water","Stone","Plastic","Shoes"]],
["☀️","Apakah sumber cahaya pada waktu siang?","What gives us light in the daytime?",["Matahari","Bulan","Kasut","Awan"],["Sun","Moon","Shoes","Cloud"]],
["🐟","Di manakah ikan hidup?","Where do fish live?",["Air","Pokok","Langit","Pasir"],["Water","Trees","Sky","Sand"]],
["🦋","Apakah bentuk dewasa bagi beluncas?","What does a caterpillar become?",["Rama-rama","Kucing","Ikan","Ayam"],["Butterfly","Cat","Fish","Chicken"]],
["🧊","Apakah yang berlaku apabila ais dipanaskan?","What happens when ice is warmed?",["Mencair","Membeku","Menjadi batu","Menjadi kayu"],["Melts","Freezes","Turns into stone","Turns into wood"]],
["🫁","Organ manakah membantu kita bernafas?","Which organs help us breathe?",["Paru-paru","Gigi","Tulang","Telinga"],["Lungs","Teeth","Bones","Ears"]],
["🌍","Bumi mengelilingi apa?","What does Earth orbit?",["Matahari","Bulan","Marikh","Awan"],["Sun","Moon","Mars","Clouds"]],
["🧲","Magnet menarik bahan yang mana?","Which material is attracted to a magnet?",["Besi","Kertas","Kayu","Kaca"],["Iron","Paper","Wood","Glass"]],
["💧","Apakah nama proses air bertukar menjadi wap?","What is the process of liquid water becoming vapor?",["Penyejatan","Pembekuan","Pencairan","Pemendapan"],["Evaporation","Freezing","Melting","Deposition"]],
["🌿","Apakah nama proses tumbuhan menghasilkan makanan sendiri?","What process lets plants make food?",["Fotosintesis","Respirasi","Penyejatan","Pembekuan"],["Photosynthesis","Respiration","Evaporation","Freezing"]]];
const GEO=[
["🇲🇾","Negara manakah menggunakan bendera ini?","Which country has this flag?",["Malaysia","Jepun","Thailand","India"],["Malaysia","Japan","Thailand","India"]],
["🌏","Malaysia terletak di benua mana?","Which continent is Malaysia in?",["Asia","Eropah","Afrika","Amerika Selatan"],["Asia","Europe","Africa","South America"]],
["🏙️","Apakah ibu negara Malaysia?","What is the capital of Malaysia?",["Kuala Lumpur","Ipoh","Melaka","Kuantan"],["Kuala Lumpur","Ipoh","Melaka","Kuantan"]],
["🇯🇵","Apakah negara ini?","Which country is this?",["Jepun","Korea Selatan","China","Australia"],["Japan","South Korea","China","Australia"]],
["🌊","Apakah lautan terbesar di Bumi?","What is Earth's largest ocean?",["Pasifik","Atlantik","Hindi","Arktik"],["Pacific","Atlantic","Indian","Arctic"]],
["🧭","Arah bertentangan dengan utara ialah?","Which direction is opposite north?",["Selatan","Timur","Barat","Timur laut"],["South","East","West","Northeast"]],
["🇸🇬","Bendera negara manakah ini?","Which country's flag is this?",["Singapura","Malaysia","Indonesia","Vietnam"],["Singapore","Malaysia","Indonesia","Vietnam"]]];
const GENERAL=[
["🍎","Yang manakah buah?","Which is a fruit?",["Epal","Kasut","Kerusi","Buku"],["Apple","Shoe","Chair","Book"]],
["🚦","Warna lampu trafik yang bermaksud berhenti?","Which traffic light means stop?",["Merah","Hijau","Biru","Ungu"],["Red","Green","Blue","Purple"]],
["🦷","Bilakah kita patut berus gigi?","When should we brush our teeth?",["Pagi dan malam","Sebulan sekali","Tidak pernah","Setahun sekali"],["Morning and night","Once a month","Never","Once a year"]],
["🕒","Berapa minit dalam satu jam?","How many minutes in one hour?",["60","30","100","24"],["60","30","100","24"]],
["📅","Berapa hari dalam seminggu?","How many days in a week?",["7","5","10","4"],["7","5","10","4"]],
["💬","Apakah yang kita ucapkan apabila dibantu?","What do you say when someone helps you?",["Terima kasih","Pergi","Tidak","Diam"],["Thank you","Go away","No","Be quiet"]],
["🗑️","Di manakah sampah perlu dibuang?","Where should litter go?",["Tong sampah","Sungai","Jalan","Laut"],["Bin","River","Road","Ocean"]]];
const STORIES=[
{ms:"Mimi dan benih ajaib",en:"Mimi and the little seed",pages:[["🐱🌱","Mimi menjumpai sebiji benih kecil di taman.","Mimi found a tiny seed in the garden."],["🐱💧","Mimi menanam benih itu dan menyiramnya setiap pagi.","Mimi planted the seed and watered it every morning."],["🌱☀️","Benih mendapat air dan cahaya matahari. Daun hijau pun tumbuh.","The seed got water and sunlight. Green leaves began to grow."],["🌻🐱","Akhirnya bunga mekar! Mimi belajar bahawa sabar dan rajin membawa kegembiraan.","At last, a flower bloomed! Mimi learned that patience and care bring joy."]]},
{ms:"Arnab yang baik hati",en:"The kind little rabbit",pages:[["🐰🥕","Rara mempunyai tiga lobak merah.","Rara had three carrots."],["🐿️","Dia bertemu tupai yang sedang lapar.","She met a squirrel who was hungry."],["🐰🥕🐿️","Rara berkongsi lobaknya dengan tupai.","Rara shared her carrots with the squirrel."],["🌈","Mereka menjadi sahabat. Rara berasa gembira kerana dapat membantu.","They became friends. Rara was happy she could help."]]},
{ms:"Misi angkasa Aiman",en:"Aiman's space mission",pages:[["🚀","Aiman membina roket daripada kotak. Dia membayangkan dirinya terbang ke angkasa.","Aiman built a rocket from a box. He imagined flying into space."],["🌍","Dia melihat Bumi yang biru. Bumi ialah rumah kita semua.","He saw the blue Earth. Earth is home to all of us."],["🌙","Bulan tidak menghasilkan cahayanya sendiri. Ia memantulkan cahaya Matahari.","The Moon does not make its own light. It reflects sunlight."],["⭐","Aiman mahu belajar lebih banyak tentang bintang. Pengembaraan ilmu baru sahaja bermula!","Aiman wanted to learn more about stars. His adventure in learning had only just begun!"]]}];
