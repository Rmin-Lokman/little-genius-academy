// Age-banded, individually authored animal care situations, not products of a template.
// Each row: minimum age, stable meaning key, atlas cell, question BM|EN, correct and two distractors.
const care42rows=[
 [3,'cat-water',0,'Mangkuk minuman kucing kosong. Isi dengan apa?|The cat’s drinking bowl is empty. What goes in it?','Air bersih|Clean water','Sirap|Syrup','Minyak|Oil'],
 [4,'rabbit-hay',1,'Apakah makanan utama arnab peliharaan?|What is a pet rabbit’s main food?','Rumput kering|Hay','Biskut manis|Sweet biscuits','Gula-gula|Sweets'],
 [3,'dog-shade',2,'Cuaca sangat panas. Di mana anjing patut berehat?|The weather is very hot. Where should the dog rest?','Tempat teduh|In the shade','Atas jalan panas|On the hot road','Dalam kereta tertutup|In a closed car'],
 [3,'bird-observe',3,'Ada burung liar di dahan. Bagaimana kita boleh melihatnya?|A wild bird is on a branch. How can we watch it?','Lihat dengan senyap|Watch quietly','Jerit kuat|Shout loudly','Goncang dahan|Shake the branch'],
 [4,'fish-water',4,'Air akuarium kelihatan keruh. Siapa boleh membantu memeriksa air ikan?|The aquarium water looks cloudy. Who can help check it?','Orang dewasa|An adult','Ikan itu sendiri|The fish itself','Kucing|A cat'],
 [3,'hen-nest',5,'Ibu ayam sedang mengeram telur. Apa patut kita buat?|A hen is sitting on her eggs. What should we do?','Biarkan ia tenang|Leave her in peace','Kacau sarang|Disturb the nest','Goncang telurnya|Shake the eggs'],
 [4,'cat-thunder',6,'Kucing takut bunyi guruh. Apa yang boleh membuatnya rasa lebih selamat?|The cat is scared of thunder. What could help it feel safer?','Ruang senyap untuk berlindung|A quiet hiding place','Bunyi pembesar suara kuat|Loud speakers','Usik kucing|Tease the cat'],
 [6,'hamster-wheel',7,'Roda senaman yang manakah sesuai untuk hamster?|Which exercise wheel is suitable for a hamster?','Roda besar, permukaan pejal|A large solid wheel','Roda berjejari dawai|A wire-spoked wheel','Roda terlalu kecil|A tiny wheel'],
 [3,'cat-whiskers',8,'Kucing ada misai panjang. Bagaimana kita menjaganya?|The cat has long whiskers. How should we treat them?','Jangan tarik misai|Do not pull its whiskers','Tarik misai|Pull its whiskers','Gunting misai|Cut its whiskers'],
 [4,'duck-litter',9,'Ada botol plastik di tepi kolam itik. Apakah tindakan baik?|There is a plastic bottle by the duck pond. What is a good action?','Minta dewasa buang ke tong|Ask an adult to put it in a bin','Tolak ke dalam kolam|Push it into the pond','Beri kepada itik|Give it to a duck'],
 [5,'injured-wild-bird',10,'Burung liar nampak cedera. Apakah tindakan selamat?|A wild bird seems injured. What is a safe action?','Beritahu orang dewasa|Tell an adult','Pegang sayapnya|Grab its wing','Bawa pulang sendiri|Take it home alone'],
 [5,'dog-cleanup',11,'Anjing membuang najis di laluan awam. Apakah tanggungjawab pemilik?|A dog poops on a public path. What should its owner do?','Kutip dan buang dengan betul|Pick it up and dispose of it','Biarkan di laluan|Leave it on the path','Tolak masuk longkang|Push it into a drain'],
 [7,'turtle-basking',12,'Kura-kura air peliharaan perlu berjemur. Apakah ruang yang diperlukan?|A pet aquatic turtle needs to bask. What space does it need?','Pelantar kering di atas air|A dry platform above the water','Air sahaja|Water only','Kotak gelap tertutup|A closed dark box'],
 [6,'turtle-hatchlings',13,'Anak penyu menuju ke laut ketika senja. Bagaimana kita membantu dari jauh?|Sea turtle hatchlings head to sea at dusk. How can we help from afar?','Padam lampu suluh|Switch off the torch','Suluh anak penyu|Shine a torch at them','Halang laluannya|Block their path'],
 [5,'spoiled-food',14,'Makanan haiwan sudah berkulat. Apa perlu dilakukan?|The pet food has mould on it. What should happen to it?','Minta dewasa buang makanan|Ask an adult to discard it','Hidangkan juga|Serve it anyway','Campur dengan makanan baru|Mix it with fresh food'],
 [4,'cat-litter',15,'Bekas najis kucing kotor. Siapa boleh membantu membersihkannya?|The cat’s litter tray is dirty. Who can help clean it?','Orang dewasa|An adult','Bayi|A baby','Kucing yang lain|Another cat'],
 [5,'vet-skin',16,'Anjing kerap menggaru dan kulitnya sakit. Siapa boleh memeriksa puncanya?|A dog scratches a lot and has sore skin. Who can check why?','Doktor haiwan|A vet','Tukang jahit|A tailor','Pemandu bas|A bus driver'],
 [3,'spilled-kibble',17,'Makanan kucing tertumpah di lantai. Apa patut dibuat?|Cat food has spilled on the floor. What should we do?','Kemas makanan yang tumpah|Clean up the spilled food','Pijak makanan|Step on the food','Tolak di bawah almari|Push it under the cabinet'],
 [8,'bird-window',18,'Burung sering terlanggar cermin yang memantulkan pokok. Apakah perubahan yang membantu burung melihat cermin?|Birds often hit glass reflecting trees. What change helps the birds see the glass?','Letak tanda rapat pada luar cermin|Put closely spaced markers outside the glass','Gilap cermin supaya berkilat|Polish the glass to make it shinier','Buang semua tanda cermin|Remove all glass markings'],
 [6,'fish-overfeeding',19,'Banyak makanan ikan masih terapung. Mengapa kita tidak patut menambah lagi makanan?|Lots of fish food is still floating. Why should we avoid adding more?','Lebihan makanan mencemarkan air|Leftover food pollutes the water','Ikan perlu air masin sekarang|The fish need salt water now','Makanan menjadikan air lebih bersih|Food makes the water cleaner'],
 [6,'kitten-vaccine',20,'Doktor haiwan menyemak rekod vaksin anak kucing. Mengapa vaksin penting?|A vet checks a kitten’s vaccination record. Why are vaccines important?','Membantu mencegah penyakit tertentu|They help prevent certain diseases','Menukar warna bulu|They change fur colour','Menjadikan misai panjang|They make whiskers longer'],
 [4,'wild-monkey',21,'Monyet liar duduk di tepi jalan. Bagaimana kita menghormatinya?|A wild monkey sits by the road. How should we respect it?','Jaga jarak, jangan beri makanan|Keep away and do not feed it','Hulur makanan|Offer it food','Cuba dukung monyet|Try to carry the monkey'],
 [3,'beehive-distance',22,'Ada sarang lebah di pokok. Apa yang selamat untuk kita buat?|There is a beehive in a tree. What is safe for us to do?','Jauhi sarang|Stay away from the hive','Cucuk sarang|Poke the hive','Baling batu|Throw stones'],
 [3,'frog-observe',23,'Katak kecil sedang duduk atas daun. Bagaimana kita boleh mengenalinya tanpa mengganggu?|A little frog sits on a leaf. How can we learn about it without disturbing it?','Perhatikan tanpa menyentuh|Observe without touching','Tangkap katak|Catch the frog','Tarik kakinya|Pull its legs'],
 [8,'fish-oxygen',24,'Pam udara membuat gelembung di akuarium. Apakah manfaat pertukaran udara pada permukaan air?|An air pump makes bubbles in the aquarium. How does gas exchange at the water surface help?','Membantu oksigen masuk ke dalam air|Helps oxygen enter the water','Mengubah air menjadi susu|Turns water into milk','Menghilangkan semua keperluan penapis|Removes all need for a filter']
];
// Only genuinely identified existing species; age thresholds are deliberate.
// Familiarity is age suitability, not an assertion that every species is common everywhere.
const bird42rows=[
 ['Q288485',3,'merbok'],['Q116667',3,'tiong'],['Q640999',3,'enggang'],
 ['Q735158',3,'pekaka'],['Q130730',3,'bangau'],['Q25968',4,'ciak'],
 ['Q862825',4,'ruak'],['Q74092',4,'kunyit'],['Q1260390',4,'hantu'],
 ['Q798401',5,'sewah'],['Q26537',5,'iora'],['Q73760',5,'kelicap'],
 ['Q611324',6,'layang'],['Q767112',6,'butbut'],['Q160488',6,'bangau'],
 ['Q924282',7,'enggang']
];
