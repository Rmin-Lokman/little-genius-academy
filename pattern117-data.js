const pattern117tokens=["Kubus merah|Red cube","Silinder biru|Blue cylinder","Manik bulat biru kehijauan|Turquoise round bead","Manik bintang jingga|Orange star bead","Manik bujur ungu|Purple oval bead","Betik|Papaya","Pisang|Banana","Manggis|Mangosteen","Buku merah|Red book","Buku hijau|Green book","Buku biru|Blue book","Kuih lapis|Layered kuih","Kuih seri muka|Green-topped kuih","Pita kuning|Yellow ribbon","Reben merah|Red bow","Gulung pita ungu|Purple ribbon spool","Batu bulat|Round stone","Batu segi empat sama|Square stone","Batu segi tiga|Triangular stone","Batu segi enam|Hexagonal stone"];
const pattern117rows=[
 {
  "min": 4,
  "tag": "alternating-blocks",
  "kind": "token",
  "seq": [
   0,
   1,
   0,
   1,
   0,
   null
  ],
  "choices": [
   1,
   0,
   2
  ],
  "prompt": "Kubus, silinder, kubus, silinder, kubus. Bongkah apa selepas itu?|Cube, cylinder, cube, cylinder, cube. Which block comes next?",
  "display": "Sambung susunan bongkah.|Continue the block pattern.",
  "why": "Kubus dan silinder berselang-seli.|The cube and cylinder alternate.",
  "i": 0
 },
 {
  "min": 4,
  "tag": "two-round-one-star",
  "kind": "token",
  "seq": [
   2,
   2,
   3,
   2,
   2,
   null
  ],
  "choices": [
   3,
   2,
   4
  ],
  "prompt": "Dua manik bulat diikuti satu manik bintang. Manik apa pada tempat kosong?|Two round beads are followed by one star bead. Which bead fits the gap?",
  "display": "Lengkapkan gelang manik.|Finish the bead bracelet.",
  "why": "Selepas dua manik bulat, letakkan satu manik bintang.|After two round beads, add one star bead.",
  "i": 1
 },
 {
  "min": 4,
  "tag": "three-fruits",
  "kind": "token",
  "seq": [
   5,
   6,
   7,
   5,
   6,
   null
  ],
  "choices": [
   7,
   5,
   6
  ],
  "prompt": "Betik, pisang dan manggis diulang mengikut turutan. Apakah buah yang hilang?|Papaya, banana and mangosteen repeat in order. Which fruit is missing?",
  "display": "Apa buah yang hilang?|Which fruit is missing?",
  "why": "Manggis datang selepas pisang dalam corak ini.|Mangosteen follows banana in this pattern.",
  "i": 2
 },
 {
  "min": 5,
  "tag": "pairs-books",
  "kind": "token",
  "seq": [
   8,
   8,
   9,
   9,
   8,
   null
  ],
  "choices": [
   8,
   9,
   10
  ],
  "prompt": "Cikgu menyusun dua buku merah, dua buku hijau dan mengulangnya. Buku apa melengkapkan pasangan merah?|The teacher arranges two red books and two green books, then repeats. Which book completes the red pair?",
  "display": "Lengkapkan pasangan buku.|Complete the pair of books.",
  "why": "Dua buku dengan warna yang sama membentuk setiap pasangan.|Two books of the same colour make each pair.",
  "i": 3
 },
 {
  "min": 4,
  "tag": "one-layer-two-green",
  "kind": "token",
  "seq": [
   11,
   12,
   12,
   11,
   12,
   null
  ],
  "choices": [
   12,
   11,
   5
  ],
  "prompt": "Di dulang, ada satu kuih lapis diikuti dua kuih seri muka. Apa perlu ditambah?|On the tray, one layered kuih is followed by two green-topped kuih. What goes next?",
  "display": "Susun kuih di dulang.|Arrange the kuih on the tray.",
  "why": "Corak satu kuih lapis dan dua kuih seri muka diulang.|One layered kuih and two green-topped kuih form the repeating group.",
  "i": 4
 },
 {
  "min": 5,
  "tag": "return-ribbon",
  "kind": "token",
  "seq": [
   13,
   14,
   13,
   15,
   13,
   null
  ],
  "choices": [
   14,
   15,
   13
  ],
  "prompt": "Pita kuning, reben merah, pita kuning, gulung ungu; kemudian ulang dari awal. Apa selepas pita kuning yang ketiga?|Yellow ribbon, red bow, yellow ribbon, purple spool; then repeat from the start. What follows the third yellow ribbon?",
  "display": "Sambung corak pita.|Continue the ribbon pattern.",
  "why": "Reben merah datang selepas pita kuning yang pertama dalam setiap kumpulan empat.|The red bow follows the first yellow ribbon in each group of four.",
  "i": 5
 },
 {
  "min": 5,
  "tag": "four-stones",
  "kind": "token",
  "seq": [
   16,
   17,
   18,
   19,
   16,
   null
  ],
  "choices": [
   17,
   18,
   19
  ],
  "prompt": "Laluan taman mengulang empat bentuk: bulat, segi empat sama, segi tiga dan segi enam. Batu apa selepas bulatan yang kedua?|The garden path repeats four shapes: circle, square, triangle and hexagon. Which stone follows the second circle?",
  "display": "Lengkapkan laluan taman.|Finish the garden path.",
  "why": "Selepas batu bulat, batu segi empat sama pula.|A square stone follows the round stone.",
  "i": 6
 },
 {
  "min": 4,
  "tag": "cups-growing",
  "kind": "cup",
  "seq": [
   1,
   2,
   3,
   null
  ],
  "choices": [
   4,
   1,
   2
  ],
  "prompt": "Cawan disusun daripada yang paling kecil kepada yang semakin besar. Cawan mana seterusnya?|The cups are arranged from smallest to larger and larger. Which cup comes next?",
  "display": "Pilih cawan seterusnya.|Choose the next cup.",
  "why": "Pilih saiz paling besar untuk meneruskan susunan menaik.|Choose the largest size to continue the increasing order.",
  "i": 7
 },
 {
  "min": 5,
  "tag": "bowls-shrinking",
  "kind": "bowl",
  "seq": [
   4,
   3,
   2,
   null
  ],
  "choices": [
   1,
   4,
   3
  ],
  "prompt": "Mangkuk disusun daripada saiz paling besar kepada semakin kecil. Mangkuk mana di hujung?|The bowls are arranged from biggest to smaller and smaller. Which bowl belongs at the end?",
  "display": "Isi hujung susunan mangkuk.|Complete the row of bowls.",
  "why": "Mangkuk yang paling kecil menamatkan susunan menurun.|The smallest bowl finishes the decreasing order.",
  "i": 8
 },
 {
  "min": 6,
  "tag": "clockwise-quarter",
  "kind": "arrow",
  "seq": [
   0,
   90,
   180,
   null
  ],
  "choices": [
   270,
   0,
   90
  ],
  "prompt": "Anak panah berpusing suku putaran mengikut arah jam setiap langkah. Ke manakah anak panah keempat menunjuk?|The arrow turns a quarter-turn clockwise at each step. Which way does the fourth arrow point?",
  "display": "Ke manakah anak panah berpusing?|Which way does the arrow turn?",
  "why": "Atas, kanan, bawah, kemudian kiri.|Up, right, down, then left.",
  "i": 9
 },
 {
  "min": 8,
  "tag": "alternating-turn",
  "kind": "arrow",
  "seq": [
   0,
   90,
   270,
   0,
   180,
   null
  ],
  "choices": [
   270,
   0,
   90
  ],
  "prompt": "Anak panah berpusing selang-seli: suku putaran, kemudian separuh putaran, semuanya mengikut arah jam. Arah mana seterusnya?|The arrow alternates a quarter-turn and a half-turn, all clockwise. Which way comes next?",
  "display": "Teruskan pola putaran.|Continue the turn pattern.",
  "why": "Selepas separuh putaran terakhir, suku putaran membawa anak panah dari bawah ke kiri.|After the last half-turn, a quarter-turn takes the arrow from down to left.",
  "i": 10
 },
 {
  "min": 5,
  "tag": "mirror-craft",
  "kind": "token",
  "seq": [
   13,
   14,
   15,
   null,
   13
  ],
  "choices": [
   14,
   15,
   13
  ],
  "prompt": "Buat susunan simetri. Kiri dan kanan perlu sama apabila dilipat di bahagian tengah. Pilih benda yang hilang.|Make a symmetrical row. Left and right should match when folded at the middle. Choose the missing item.",
  "display": "Lengkapkan corak simetri.|Complete the symmetrical pattern.",
  "why": "Reben merah di kiri mesti sepadan dengan reben merah di kanan.|The red bow on the left must match the red bow on the right.",
  "i": 11
 },
 {
  "min": 5,
  "tag": "one-more",
  "kind": "count",
  "seq": [
   1,
   2,
   3,
   null
  ],
  "choices": [
   4,
   2,
   5
  ],
  "prompt": "Bilangan penanda di dulang ialah satu, dua, kemudian tiga. Tambah satu penanda setiap langkah. Berapa di dulang seterusnya?|The markers in the trays number one, then two, then three. Add one marker each step. How many in the next tray?",
  "display": "Tambah satu setiap kali.|Add one each time.",
  "why": "Tiga tambah satu ialah empat.|Three plus one is four.",
  "i": 12
 },
 {
  "min": 6,
  "tag": "two-more",
  "kind": "count",
  "seq": [
   2,
   4,
   6,
   null
  ],
  "choices": [
   8,
   7,
   5
  ],
  "prompt": "Bilangan bongkah dalam setiap kumpulan bertambah dua: dua, empat, enam. Berapa banyak dalam kumpulan baharu?|The block count in each group grows by two: two, four, six. How many in the new group?",
  "display": "Tambah dua setiap langkah.|Add two at each step.",
  "why": "Enam tambah dua ialah lapan.|Six plus two is eight.",
  "i": 13
 },
 {
  "min": 5,
  "tag": "one-less",
  "kind": "count",
  "seq": [
   5,
   4,
   3,
   null
  ],
  "choices": [
   2,
   4,
   1
  ],
  "prompt": "Satu pensel dikeluarkan setiap kali. Daripada lima, jadi empat, kemudian tiga. Berapa yang tinggal selepas sekali lagi?|One pencil is taken out each time. Five becomes four, then three. How many remain after one more?",
  "display": "Kurangkan satu lagi.|Take one away again.",
  "why": "Tiga tolak satu ialah dua.|Three minus one is two.",
  "i": 14
 },
 {
  "min": 7,
  "tag": "interleaved-count",
  "kind": "count",
  "seq": [
   1,
   3,
   2,
   4,
   3,
   null
  ],
  "choices": [
   5,
   4,
   6
  ],
  "prompt": "Pola berselang: satu, tiga, dua, empat, tiga. Bilangan pada tempat ganjil bertambah satu dan bilangan di tempat genap juga bertambah satu. Apakah bilangan yang hilang?|Interleaved pattern: one, three, two, four, three. The odd positions increase by one and the even positions also increase by one. What number fills the gap?",
  "display": "Lengkapkan dua pola berselang.|Complete the two interleaved patterns.",
  "why": "Tempat genap ialah tiga, empat, lima.|The even positions are three, four, five.",
  "i": 15
 },
 {
  "min": 6,
  "tag": "paired-increase",
  "kind": "count",
  "seq": [
   1,
   1,
   2,
   2,
   3,
   null
  ],
  "choices": [
   3,
   4,
   2
  ],
  "prompt": "Setiap dua bakul mempunyai bilangan yang sama. Pasangan bermula dengan satu, satu, dua, dua, tiga. Berapa untuk melengkapkan pasangan akhir?|Each pair of baskets has the same count. It starts one, one, two, two, three. How many complete the final pair?",
  "display": "Lengkapkan pasangan bilangan.|Complete the pair of counts.",
  "why": "Pasangan ketiga perlu tiga dan tiga.|The third pair must be three and three.",
  "i": 16
 },
 {
  "min": 7,
  "tag": "doubling",
  "kind": "count",
  "seq": [
   1,
   2,
   4,
   null
  ],
  "choices": [
   8,
   6,
   5
  ],
  "prompt": "Kedai menggandakan bilangan bungkusan setiap langkah. Satu menjadi dua, dua menjadi empat. Berapa selepas empat?|The shop doubles the number of parcels at each step. One becomes two, then four. What follows four?",
  "display": "Gandakan bilangan bungkusan.|Double the parcel count.",
  "why": "Empat darab dua ialah lapan.|Four times two is eight.",
  "i": 17
 },
 {
  "min": 8,
  "tag": "halving",
  "kind": "number",
  "seq": [
   16,
   8,
   4,
   null
  ],
  "choices": [
   2,
   3,
   1
  ],
  "prompt": "Biskut yang tinggal dibahagikan dua sama banyak setiap langkah. Enam belas, lapan, empat. Berapakah separuh daripada empat?|The remaining biscuits are halved each step. Sixteen, eight, four. What is half of four?",
  "display": "Cari separuh yang seterusnya.|Find the next half.",
  "why": "Empat bahagi dua ialah dua.|Four divided by two is two.",
  "i": 18
 },
 {
  "min": 7,
  "tag": "count-by-three",
  "kind": "number",
  "seq": [
   3,
   6,
   9,
   null
  ],
  "choices": [
   12,
   10,
   13
  ],
  "prompt": "Di kedai bunga, setiap ikatan mengandungi tiga bunga. Ada tiga, enam, sembilan bunga. Berapa jumlah bunga dalam empat ikatan?|At a flower shop, each bundle contains three flowers. There are three, six, nine flowers. How many flowers in four bundles?",
  "display": "Kira secara tiga-tiga.|Count in threes.",
  "why": "Sembilan tambah tiga ialah dua belas.|Nine plus three is twelve.",
  "i": 19
 },
 {
  "min": 7,
  "tag": "count-by-ten-offset",
  "kind": "number",
  "seq": [
   5,
   15,
   25,
   35,
   null
  ],
  "choices": [
   45,
   40,
   55
  ],
  "prompt": "Dalam jadual rekaan, bas tiba pada minit lima, lima belas, dua puluh lima dan tiga puluh lima. Bas datang setiap sepuluh minit. Minit berapa seterusnya?|In this pretend timetable, the bus arrives at minutes five, fifteen, twenty-five and thirty-five. It comes every ten minutes. Which minute is next?",
  "display": "Baca turutan masa bas.|Read the bus time pattern.",
  "why": "Tiga puluh lima tambah sepuluh ialah empat puluh lima.|Thirty-five plus ten is forty-five.",
  "i": 20
 },
 {
  "min": 8,
  "tag": "increasing-gaps",
  "kind": "number",
  "seq": [
   2,
   3,
   5,
   8,
   12,
   null
  ],
  "choices": [
   17,
   16,
   18
  ],
  "prompt": "Lompatan nombor semakin besar: tambah satu, kemudian dua, tiga dan empat. Daripada dua belas, berapakah nombor seterusnya?|The number jumps get bigger: add one, then two, three and four. From twelve, which number is next?",
  "display": "Lompatan nombor makin besar.|Number jumps get bigger.",
  "why": "Lompatan seterusnya tambah lima. Dua belas tambah lima ialah tujuh belas.|The next jump adds five. Twelve plus five is seventeen.",
  "i": 21
 },
 {
  "min": 9,
  "tag": "square-numbers",
  "kind": "number",
  "seq": [
   1,
   4,
   9,
   16,
   null
  ],
  "choices": [
   25,
   20,
   24
  ],
  "prompt": "Jubin membentuk segi empat sama: satu kali satu, dua kali dua, tiga kali tiga, empat kali empat. Berapa jubin untuk lima kali lima?|Tiles form squares: one by one, two by two, three by three, four by four. How many tiles for five by five?",
  "display": "Bina segi empat sama lebih besar.|Build a bigger square.",
  "why": "Lima darab lima ialah dua puluh lima.|Five times five is twenty-five.",
  "i": 22
 },
 {
  "min": 9,
  "tag": "triangle-numbers",
  "kind": "number",
  "seq": [
   1,
   3,
   6,
   10,
   null
  ],
  "choices": [
   15,
   14,
   16
  ],
  "prompt": "Susunan buah berbentuk segi tiga menggunakan satu, kemudian tiga, enam dan sepuluh buah. Baris kelima ada lima buah tambahan. Berapa semuanya?|Triangular fruit stacks use one, then three, six and ten fruits. The fifth row adds five more fruits. How many in total?",
  "display": "Tambah baris buah kelima.|Add the fifth fruit row.",
  "why": "Sepuluh tambah lima ialah lima belas.|Ten plus five is fifteen.",
  "i": 23
 },
 {
  "min": 10,
  "tag": "sum-prior-two",
  "kind": "number",
  "seq": [
   1,
   1,
   2,
   3,
   5,
   null
  ],
  "choices": [
   8,
   7,
   10
  ],
  "prompt": "Setiap nombor baharu ialah jumlah dua nombor sebelumnya. Satu, satu, dua, tiga, lima. Berapakah nombor selepas lima?|Each new number is the sum of the previous two. One, one, two, three, five. What follows five?",
  "display": "Jumlahkan dua nombor sebelumnya.|Add the previous two numbers.",
  "why": "Tiga tambah lima ialah lapan.|Three plus five is eight.",
  "i": 24
 }
];
