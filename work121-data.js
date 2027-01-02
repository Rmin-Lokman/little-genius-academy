// Original workplace literacy, distinct work environments, age-staged.
const work121rows=[
 [
  3,
  "classroom",
  "Cikgu tunjukkan buku gambar. Di manakah murid belajar?|The teacher shows a picture book. Where do pupils learn?",
  "Di mana murid belajar?|Where do pupils learn?",
  "Bilik darjah|Classroom",
  "Jeti ikan|Fishing jetty",
  "Murid belajar bersama guru di bilik darjah.|Pupils learn with a teacher in a classroom."
 ],
 [
  3,
  "bakery",
  "Tukang roti hendak membakar roti. Pilih tempatnya.|The baker is going to bake bread. Choose the place.",
  "Di mana roti dibakar?|Where is bread baked?",
  "Kedai roti|Bakery",
  "Taman bunga|Flower garden",
  "Kedai roti mempunyai ketuhar untuk membakar roti.|A bakery has an oven for baking bread."
 ],
 [
  3,
  "bus",
  "Pemandu bas mahu membawa penumpang. Di manakah dia memandu?|The bus driver wants to carry passengers. Where does the driver sit to drive?",
  "Di mana pemandu bas memandu?|Where does a bus driver drive?",
  "Kabin pemandu bas|Bus driver’s cabin",
  "Klinik gigi|Dental clinic",
  "Pemandu bas duduk di kabin pemandu untuk mengawal bas.|A bus driver sits in the driver's cabin to control the bus."
 ],
 [
  3,
  "post",
  "Pekerja pos perlu menyusun bungkusan sebelum dihantar. Pilih tempatnya.|A postal worker sorts parcels before delivery. Choose the place.",
  "Di mana bungkusan disusun?|Where are parcels sorted?",
  "Pusat pengisihan pos|Postal sorting centre",
  "Bilik darjah|Classroom",
  "Bungkusan disusun di pusat pengisihan pos sebelum dihantar.|Parcels are sorted at a postal sorting centre before delivery."
 ],
 [
  3,
  "canteen",
  "Tukang masak hendak menyediakan nasi untuk murid. Di mana dia memasak?|The cook will prepare rice for pupils. Where does the cook work?",
  "Di mana nasi disediakan?|Where is the rice prepared?",
  "Dapur kantin|Canteen kitchen",
  "Kabin tren|Train cabin",
  "Dapur kantin mempunyai periuk dan peralatan memasak.|A canteen kitchen has pots and cooking equipment."
 ],
 [
  3,
  "garden",
  "Tukang kebun membawa penyiram air. Pilih tempat yang perlukan penjagaannya.|The gardener carries a watering can. Choose the place that needs care.",
  "Di mana bunga dijaga?|Where are flowers cared for?",
  "Taman bunga|Flower garden",
  "Studio foto|Photo studio",
  "Tukang kebun menyiram tumbuhan di taman bunga.|A gardener waters plants in a flower garden."
 ],
 [
  3,
  "dentist",
  "Doktor gigi ada cermin gigi. Di manakah kerusi pemeriksaan gigi?|The dentist has a dental mirror. Where is the dental examination chair?",
  "Cari kerusi pemeriksaan gigi.|Find the dental examination chair.",
  "Klinik gigi|Dental clinic",
  "Kedai roti|Bakery",
  "Klinik gigi mempunyai kerusi khas untuk pemeriksaan gigi.|A dental clinic has a special chair for dental examinations."
 ],
 [
  3,
  "library",
  "Pustakawan membawa buku. Di manakah buku boleh dipinjam?|The librarian carries books. Where can books be borrowed?",
  "Di mana buku dipinjam?|Where can books be borrowed?",
  "Perpustakaan|Library",
  "Bengkel kereta|Car workshop",
  "Perpustakaan menyimpan buku untuk dibaca atau dipinjam.|A library keeps books for reading or borrowing."
 ],
 [
  4,
  "tailor",
  "Kain baju kurung hendak dijahit. Di manakah mesin jahit tersedia?|Baju kurung fabric needs sewing. Where is the sewing machine ready?",
  "Cari tempat menjahit kain.|Find the place to sew cloth.",
  "Kedai jahit|Tailor’s shop",
  "Kolam renang|Swimming pool",
  "Tukang jahit menggunakan mesin jahit di kedai jahit.|A tailor uses a sewing machine in a tailor’s shop."
 ],
 [
  4,
  "paddy",
  "Petani memegang tangkai padi. Di manakah padi ditanam?|A farmer holds rice stalks. Where is rice grown?",
  "Di mana padi ditanam?|Where is rice grown?",
  "Sawah padi|Paddy field",
  "Pusat pengisihan pos|Postal sorting centre",
  "Padi ditanam dan dituai di sawah padi.|Rice is grown and harvested in a paddy field."
 ],
 [
  4,
  "fishing",
  "Nelayan membawa jaring ke laut. Pilih tempat dia menangkap ikan.|The fisher takes a net out to sea. Choose where fish are caught.",
  "Di mana nelayan turun ke laut?|Where does a fisher set out to sea?",
  "Bot nelayan|Fishing boat",
  "Kedai gunting rambut|Barber shop",
  "Nelayan boleh keluar ke laut dengan bot untuk menangkap ikan.|A fisher may travel out to sea by fishing boat to catch fish."
 ],
 [
  4,
  "garage",
  "Mekanik mahu memeriksa tayar kereta. Cari tempat yang mempunyai peralatan kereta.|The mechanic needs to inspect a car tyre. Find the place with vehicle equipment.",
  "Cari tempat servis kereta.|Find the car service area.",
  "Bengkel kereta|Car workshop",
  "Perpustakaan|Library",
  "Bengkel kereta mempunyai peralatan untuk menyelenggara kenderaan.|A car workshop has equipment for servicing vehicles."
 ],
 [
  4,
  "vet",
  "Arnab kurang sihat dibawa kepada doktor haiwan. Di manakah pemeriksaan itu dilakukan?|An unwell rabbit is brought to a vet. Where does the examination take place?",
  "Di mana arnab diperiksa?|Where is the rabbit examined?",
  "Klinik haiwan|Animal clinic",
  "Kedai jahit|Tailor’s shop",
  "Doktor haiwan memeriksa haiwan di klinik haiwan.|A vet examines animals at an animal clinic."
 ],
 [
  4,
  "photo",
  "Jurugambar mahu mengambil gambar keluarga dengan lampu dan latar khas. Pilih tempatnya.|The photographer wants to take a family photo with special lights and backdrop. Choose the place.",
  "Cari tempat foto keluarga.|Find the family photo location.",
  "Studio foto|Photo studio",
  "Wad hospital|Hospital ward",
  "Studio foto ada lampu dan latar untuk mengambil gambar.|A photo studio has lights and a backdrop for photography."
 ],
 [
  5,
  "fire-station",
  "Anggota bomba bersedia bersama jentera bomba. Di manakah jentera menunggu panggilan?|Firefighters are ready beside their fire engine. Where is it kept while waiting for calls?",
  "Di manakah jentera bomba ditempatkan?|Where is the fire engine stationed?",
  "Balai bomba|Fire station",
  "Sawah padi|Paddy field",
  "Jentera bomba ditempatkan di balai bomba apabila tidak bertugas.|Fire engines are based at a fire station when not on duty."
 ],
 [
  5,
  "woodwork",
  "Tukang kayu mahu membuat rak kayu dengan alatan pertukangan. Di manakah kerja ini sesuai dibuat?|A carpenter will make a wooden shelf with woodworking tools. Where is this work done?",
  "Cari ruang membuat rak kayu.|Find the place to make a wooden shelf.",
  "Bengkel kayu|Woodwork shop",
  "Klinik gigi|Dental clinic",
  "Bengkel kayu menyediakan meja dan alatan pertukangan.|A woodwork shop provides a bench and woodworking tools."
 ],
 [
  5,
  "florist",
  "Penggubah bunga sedang menyusun sejambak bunga. Di mana pelanggan membeli gubahan itu?|A florist is arranging a bouquet. Where do customers buy the arrangement?",
  "Di mana sejambak bunga dibeli?|Where can a bouquet be bought?",
  "Kedai bunga|Flower shop",
  "Bengkel kereta|Car workshop",
  "Kedai bunga menjual bunga dan gubahan bunga.|A flower shop sells flowers and flower arrangements."
 ],
 [
  5,
  "ward",
  "Jururawat menjaga pesakit yang perlu bermalam di hospital. Cari tempat tidur pesakit.|A nurse cares for patients who stay overnight in hospital. Find the patients’ beds.",
  "Di mana pesakit bermalam?|Where do hospital patients stay overnight?",
  "Wad hospital|Hospital ward",
  "Kedai roti|Bakery",
  "Wad hospital mempunyai katil untuk pesakit yang dimasukkan ke hospital.|A hospital ward has beds for admitted patients."
 ],
 [
  5,
  "train",
  "Pemandu tren perlu melihat landasan di hadapan dan menggunakan panel kawalan. Pilih ruangnya.|A train driver needs to see the tracks ahead and use the controls. Choose the space.",
  "Cari ruang pemandu tren.|Find the train driver’s workspace.",
  "Kabin pemandu tren|Train driver’s cabin",
  "Kedai bunga|Flower shop",
  "Kabin pemandu tren mempunyai tingkap hadapan dan panel kawalan.|A train driver’s cabin has a front window and control panel."
 ],
 [
  5,
  "barber",
  "Tukang gunting rambut membawa sikat dan gunting. Di manakah pelanggan duduk untuk bergunting?|A barber carries a comb and scissors. Where do customers sit for a haircut?",
  "Cari kerusi bergunting rambut.|Find the haircut chair.",
  "Kedai gunting rambut|Barber shop",
  "Bilik darjah|Classroom",
  "Kedai gunting rambut mempunyai kerusi dan cermin untuk pelanggan.|A barber shop has a chair and mirror for customers."
 ],
 [
  6,
  "pool-lookout",
  "Penyelamat kolam perlu melihat kawasan renang dari tempat tinggi. Pilih tempat memerhati itu.|A lifeguard needs to see the swimming area from a raised spot. Choose the lookout.",
  "Cari tempat penyelamat memerhati.|Find the lifeguard’s lookout.",
  "Menara pengawasan kolam|Pool lookout tower",
  "Bengkel tembikar|Pottery studio",
  "Tempat pengawasan kolam membantu penyelamat memerhatikan perenang.|A pool lookout helps a lifeguard watch swimmers."
 ],
 [
  6,
  "pottery",
  "Pembuat tembikar sedang membentuk tanah liat. Di manakah roda tembikar digunakan?|A potter shapes clay. Where is the potter’s wheel used?",
  "Cari roda tembikar.|Find the potter’s wheel.",
  "Bengkel tembikar|Pottery studio",
  "Menara kawalan trafik udara|Air traffic control tower",
  "Pembuat tembikar membentuk tanah liat di bengkel tembikar.|A potter shapes clay in a pottery studio."
 ],
 [
  7,
  "lab",
  "Ahli sains memakai gogal dan mahu melihat sampel melalui mikroskop. Pilih tempat penyelidikan.|A scientist wears goggles and wants to examine a sample through a microscope. Choose the research space.",
  "Cari tempat mengkaji sampel.|Find the place to study samples.",
  "Makmal sains|Science laboratory",
  "Kabin pemandu bas|Bus driver’s cabin",
  "Makmal sains mempunyai peralatan untuk menjalankan kajian.|A science laboratory has equipment for carrying out investigations."
 ],
 [
  7,
  "weather",
  "Ahli meteorologi mahu mengukur hujan dan arah angin dengan alat pemerhatian. Di manakah alat itu ditempatkan?|A meteorologist wants to measure rainfall and wind direction with instruments. Where are those instruments set up?",
  "Cari alat pemerhatian cuaca.|Find the weather instruments.",
  "Stesen cuaca|Weather station",
  "Klinik haiwan|Animal clinic",
  "Stesen cuaca mempunyai alat untuk mengukur hujan dan angin.|A weather station has instruments for measuring rain and wind."
 ],
 [
  8,
  "air-control",
  "Pengawal trafik udara memantau pesawat di kawasan lapangan terbang melalui tingkap dan skrin. Pilih tempat kerjanya.|An air traffic controller monitors aircraft near an airport using windows and screens. Choose the workplace.",
  "Cari tempat memantau pesawat.|Find the aircraft monitoring workspace.",
  "Menara kawalan trafik udara|Air traffic control tower",
  "Bengkel kayu|Woodwork shop",
  "Menara kawalan trafik udara digunakan untuk mengawal pergerakan pesawat di lapangan terbang.|An air traffic control tower is used to manage aircraft movement at the airport."
 ]
];
