// Fictional Malaysian pretend kitchen orders; no real hot tools or cooking required.
const kitchen122rows=[
 {
  "min": 3,
  "tag": "cup-water",
  "display": "Pilih cawan untuk air.|Choose a cup for water.",
  "prompt": "Aina mahu minum air kosong. Letakkan cawan di dulang.|Aina wants plain water. Put a cup on the tray.",
  "steps": [
   "Cawan|Cup"
  ],
  "wrong": "Mangkuk|Bowl",
  "why": "Cawan sesuai untuk minuman.|A cup is suitable for a drink.",
  "i": 0
 },
 {
  "min": 3,
  "tag": "soup-bowl",
  "display": "Cari mangkuk sup.|Find the soup bowl.",
  "prompt": "Ayah akan menghidangkan sup yang sudah disediakan. Pilih mangkuk.|Dad will serve prepared soup. Choose a bowl.",
  "steps": [
   "Mangkuk sup|Soup bowl"
  ],
  "wrong": "Pinggan rata|Flat plate",
  "why": "Mangkuk yang dalam sesuai untuk sup.|A deep bowl suits soup.",
  "i": 1
 },
 {
  "min": 3,
  "tag": "bread-to-go",
  "display": "Bungkus roti untuk dibawa.|Pack the bread to take away.",
  "prompt": "Pelanggan mahu membawa roti pulang. Pilih beg kertas bersih.|The customer wants to take bread home. Choose a clean paper bag.",
  "steps": [
   "Beg kertas|Paper bag"
  ],
  "wrong": "Pinggan terbuka|Open plate",
  "why": "Beg kertas bersih boleh membungkus roti untuk dibawa.|A clean paper bag can hold bread to take home.",
  "i": 2
 },
 {
  "min": 3,
  "tag": "kuih-recognition",
  "display": "Hidangkan kuih lapis.|Serve layered kuih.",
  "prompt": "Pelanggan pesan kuih lapis berwarna-warni. Pilih kuih lapis, bukan karipap.|The customer orders colourful kuih lapis. Choose the layered kuih, not a curry puff.",
  "steps": [
   "Kuih lapis|Layered kuih"
  ],
  "wrong": "Karipap|Curry puff",
  "why": "Kuih lapis mempunyai lapisan yang dapat dilihat.|Layered kuih has visible coloured layers.",
  "i": 3
 },
 {
  "min": 3,
  "tag": "cucumber-side",
  "display": "Tambah timun.|Add cucumber.",
  "prompt": "Nasi lemak sudah dihidang. Pelanggan minta hirisan timun. Tambahkan timun.|The nasi lemak is served. The customer asks for cucumber slices. Add cucumber.",
  "steps": [
   "Hirisan timun|Cucumber slices"
  ],
  "wrong": "Pisang|Banana",
  "why": "Timun ialah tambahan yang diminta pelanggan.|Cucumber is the requested addition.",
  "i": 4
 },
 {
  "min": 3,
  "tag": "no-ice",
  "display": "Pilih air tanpa ais.|Choose water without ice.",
  "prompt": "Pelanggan pesan air kosong tanpa ais. Pilih gelas yang tiada ketulan ais.|The customer orders plain water without ice. Choose the glass with no ice cubes.",
  "steps": [
   "Air tanpa ais|Water without ice"
  ],
  "wrong": "Air berais|Iced water",
  "why": "Pesanan menyebut tanpa ais, jadi pilih air tanpa ketulan ais.|The order says no ice, so choose water without ice cubes.",
  "i": 5
 },
 {
  "min": 3,
  "tag": "napkin-request",
  "display": "Berikan tisu makan.|Give a napkin.",
  "prompt": "Pelanggan sudah ada makanan. Dia meminta tisu makan. Pilih tisu.|The customer already has food. They ask for a napkin. Choose the napkin.",
  "steps": [
   "Tisu makan|Napkin"
  ],
  "wrong": "Sudu|Spoon",
  "why": "Tisu makan ialah benda yang diminta.|A napkin is the item requested.",
  "i": 6
 },
 {
  "min": 3,
  "tag": "fork-request",
  "display": "Berikan garpu.|Give a fork.",
  "prompt": "Mi telah disediakan. Pelanggan meminta garpu. Letakkan garpu di dulang.|The noodles are ready. The customer asks for a fork. Place a fork on the tray.",
  "steps": [
   "Garpu|Fork"
  ],
  "wrong": "Cawan teh|Tea cup",
  "why": "Garpu ialah alat makan yang diminta.|A fork is the requested utensil.",
  "i": 7
 },
 {
  "min": 4,
  "tag": "hand-wash",
  "display": "Sediakan untuk mencuci tangan.|Get ready to wash hands.",
  "prompt": "Sebelum menyentuh makanan, orang dewasa membantu kamu mencuci tangan. Pilih sabun dan air bersih.|Before touching food, an adult helps you wash your hands. Choose soap and clean water.",
  "steps": [
   "Sabun|Soap",
   "Air bersih|Clean water"
  ],
  "wrong": "Minyak masak|Cooking oil",
  "why": "Sabun dan air bersih digunakan untuk mencuci tangan sebelum menyediakan makanan.|Soap and clean water are used to wash hands before food preparation.",
  "i": 8
 },
 {
  "min": 4,
  "tag": "clean-utensil",
  "display": "Pilih sudu bersih.|Choose a clean spoon.",
  "prompt": "Sudu yang telah digunakan perlu dibasuh. Pilih sudu bersih untuk pesanan baharu.|Used spoons need washing. Choose a clean spoon for a new order.",
  "steps": [
   "Sudu bersih|Clean spoon"
  ],
  "wrong": "Sudu kotor|Used spoon",
  "why": "Peralatan yang digunakan untuk hidangan perlu bersih.|Utensils used to serve food should be clean.",
  "i": 9
 },
 {
  "min": 4,
  "tag": "sauce-side",
  "display": "Asingkan sos.|Put the sauce on the side.",
  "prompt": "Pelanggan mahu sos di dalam bekas kecil berasingan, bukan dituangkan pada nasinya.|The customer wants sauce in a separate little container, not poured onto the rice.",
  "steps": [
   "Bekas sos berasingan|Separate sauce cup"
  ],
  "wrong": "Sos di atas nasi|Sauce on rice",
  "why": "Bekas kecil berasingan memenuhi permintaan pelanggan.|A separate small container matches the request.",
  "i": 10
 },
 {
  "min": 4,
  "tag": "covered-soup",
  "display": "Tutup bekas sup.|Cover the soup container.",
  "prompt": "Orang dewasa hendak membawa sup pulang. Pilih bekas yang mempunyai penutup yang muat.|An adult wants to take soup home. Choose a container with a matching lid.",
  "steps": [
   "Bekas sup bertutup|Lidded soup container"
  ],
  "wrong": "Mangkuk tanpa penutup|Uncovered bowl",
  "why": "Bekas bertutup membantu melindungi makanan ketika dibawa.|A fitted lid helps protect food while it is carried.",
  "i": 11
 },
 {
  "min": 4,
  "tag": "washed-fruit",
  "display": "Pilih buah yang sudah dibasuh.|Choose washed fruit.",
  "prompt": "Orang dewasa sudah membasuh buah untuk dimakan. Pilih epal bersih, bukan epal yang masih kotor.|An adult has washed fruit to eat. Choose the clean apple, not the apple that is still dirty.",
  "steps": [
   "Epal bersih|Clean apple"
  ],
  "wrong": "Epal kotor|Dirty apple",
  "why": "Buah yang akan dimakan perlu dibasuh dengan air bersih.|Fruit to be eaten should be washed using clean water.",
  "i": 12
 },
 {
  "min": 4,
  "tag": "food-cover",
  "display": "Lindungi hidangan.|Protect the meal.",
  "prompt": "Kuih sedia dimakan hendak diletakkan di meja. Pilih tudung saji untuk menutupnya.|Ready-to-eat kuih will be placed on the table. Choose the food cover to protect it.",
  "steps": [
   "Tudung saji|Food cover"
  ],
  "wrong": "Kertas terbuka|Open paper sheet",
  "why": "Tudung saji membantu melindungi makanan daripada serangga.|A food cover helps protect food from insects.",
  "i": 13
 },
 {
  "min": 5,
  "tag": "separate-cooked",
  "display": "Asingkan makanan masak.|Keep cooked food separate.",
  "prompt": "Orang dewasa mengurus ayam mentah. Pilih pinggan bersih berasingan untuk ayam yang telah dimasak.|An adult handles raw chicken. Choose a separate clean plate for the cooked chicken.",
  "steps": [
   "Ayam masak di pinggan berasingan|Cooked chicken on a separate plate"
  ],
  "wrong": "Ayam mentah bersama makanan masak|Raw and cooked food together",
  "why": "Makanan mentah dan makanan masak perlu diasingkan.|Raw food and cooked food need to be kept separate.",
  "i": 14
 },
 {
  "min": 5,
  "tag": "meat-free",
  "display": "Pesanan tanpa daging atau ikan.|Order without meat or fish.",
  "prompt": "Pelanggan memilih hidangan sayur tanpa daging atau ikan. Pilih hidangan yang betul.|The customer chooses a vegetable dish without meat or fish. Choose the correct dish.",
  "steps": [
   "Sayur tanpa daging|Vegetables without meat"
  ],
  "wrong": "Ayam goreng|Fried chicken",
  "why": "Hidangan sayur yang ditunjukkan tiada daging atau ikan.|The pictured vegetable dish has no meat or fish.",
  "i": 15
 },
 {
  "min": 5,
  "tag": "replacement",
  "display": "Tukar minuman yang habis.|Replace the unavailable drink.",
  "prompt": "Jus mangga sudah habis. Pelanggan memilih jus oren sebagai ganti. Hidangkan jus oren.|Mango juice has sold out. The customer chooses orange juice instead. Serve orange juice.",
  "steps": [
   "Jus oren|Orange juice"
  ],
  "wrong": "Jus anggur|Grape juice",
  "why": "Pelanggan telah memilih jus oren sebagai ganti.|The customer chose orange juice as the replacement.",
  "i": 16
 },
 {
  "min": 5,
  "tag": "two-guests",
  "display": "Sediakan untuk dua tetamu.|Prepare for two guests.",
  "prompt": "Ada dua tetamu. Sediakan dua cawan dan dua sudu bersih. Letakkan kedua-dua set di dulang.|There are two guests. Prepare two cups and two clean spoons. Put both sets on the tray.",
  "steps": [
   "Dua cawan|Two cups",
   "Dua sudu|Two spoons"
  ],
  "wrong": "Satu cawan|One cup",
  "why": "Dua tetamu masing-masing mendapat satu cawan dan satu sudu.|Each of the two guests gets one cup and one spoon.",
  "i": 17
 },
 {
  "min": 5,
  "tag": "table-ticket",
  "display": "Hantar pesanan ke meja 3.|Take the order to table 3.",
  "prompt": "Kad latihan menyatakan meja nombor 3. Pilih penanda meja 3.|The practice order card says table number 3. Choose table marker 3.",
  "steps": [
   "Meja 3|Table 3"
  ],
  "wrong": "Meja 5|Table 5",
  "why": "Nombor pada penanda perlu sama dengan nombor pesanan.|The table marker number must match the order number.",
  "i": 18
 },
 {
  "min": 5,
  "tag": "missing-sandwich",
  "display": "Lengkapkan pesanan.|Complete the order.",
  "prompt": "Pesanan ialah sandwic dan air kosong. Air sudah ada. Masukkan item yang belum disediakan.|The order is a sandwich and plain water. The water is ready. Add the missing item.",
  "steps": [
   "Sandwic|Sandwich"
  ],
  "wrong": "Air kosong kedua|Another plain water",
  "why": "Sandwic sahaja masih belum disediakan.|Only the sandwich is still missing.",
  "i": 19
 },
 {
  "min": 6,
  "tag": "fragile-kuih",
  "display": "Bungkus kuih lembut.|Pack the delicate kuih.",
  "prompt": "Kuih lembut mudah penyek. Pelanggan membawanya pulang. Pilih kotak keras yang melindungi bentuk kuih.|The delicate kuih is easily squashed. The customer takes it home. Choose a sturdy box that protects its shape.",
  "steps": [
   "Kotak keras|Sturdy box"
  ],
  "wrong": "Beg nipis|Thin bag",
  "why": "Kotak keras membantu melindungi bentuk kuih daripada tekanan.|A sturdy box helps protect the shape of the kuih from pressure.",
  "i": 20
 },
 {
  "min": 6,
  "tag": "clear-table",
  "display": "Kemas selepas makan.|Clear up after a meal.",
  "prompt": "Pinggan yang telah digunakan perlu dibawa ke tempat cucian. Pembalut kosong dibuang ke tong sampah. Pilih kedua-dua tempat.|Used plates go to the washing area. An empty wrapper goes into the rubbish bin. Choose both places.",
  "steps": [
   "Tempat cucian pinggan|Dishwashing area",
   "Tong sampah|Rubbish bin"
  ],
  "wrong": "Rak pinggan bersih|Clean plate shelf",
  "why": "Pinggan digunakan dibasuh, manakala pembalut kosong dibuang ke tong sampah.|Used plates are washed, while an empty wrapper goes in the rubbish bin.",
  "i": 21
 },
 {
  "min": 6,
  "tag": "measure-water",
  "display": "Sukat air mengikut pesanan.|Measure water for the order.",
  "prompt": "Orang dewasa meminta 250 mililiter air. Pilih cawan penyukat yang mempunyai tanda sukatan, bukan periuk biasa.|An adult requests 250 millilitres of water. Choose a measuring cup with markings, not an ordinary pot.",
  "steps": [
   "Cawan penyukat|Measuring cup"
  ],
  "wrong": "Periuk biasa|Ordinary pot",
  "why": "Cawan penyukat mempunyai tanda isipadu untuk menyukat air.|A measuring cup has volume markings for measuring water.",
  "i": 22
 },
 {
  "min": 7,
  "tag": "queue-order",
  "display": "Mula dengan pesanan 2.|Start with order 2.",
  "prompt": "Pesanan 1 sudah dihantar. Kad 2 dan 4 sedang menunggu. Pilih nombor yang perlu disediakan dahulu mengikut turutan nombor.|Order 1 has been served. Cards 2 and 4 are waiting. Choose the number that should be prepared first in number order.",
  "steps": [
   "Pesanan 2|Order 2"
  ],
  "wrong": "Pesanan 4|Order 4",
  "why": "Nombor dua datang sebelum nombor empat.|Number two comes before number four.",
  "i": 23
 },
 {
  "min": 8,
  "tag": "no-extra-sauce",
  "display": "Lengkapkan pesanan tanpa sos.|Complete the order without sauce.",
  "prompt": "Pelanggan mahu nasi dan sup, tanpa sos tambahan. Letakkan nasi dan sup sahaja, kemudian hantar.|The customer wants rice and soup, with no extra sauce. Place only rice and soup, then send the order.",
  "steps": [
   "Nasi|Rice",
   "Sup|Soup"
  ],
  "wrong": "Sos tambahan|Extra sauce",
  "why": "Pesanan lengkap mengandungi nasi dan sup sahaja; sos tidak diminta.|The complete order contains rice and soup only; no extra sauce was requested.",
  "i": 24
 }
];
