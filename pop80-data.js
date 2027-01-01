// Original visual themes. The first eleven replace existing basic colour targets;
// the fourteen remaining facts teach genuinely different colour relationships and uses.
const pop80col={
 red:['merah|red','#e52935'],yellow:['kuning|yellow','#ffd42a'],green:['hijau|green','#23b34b'],blue:['biru|blue','#147ee1'],orange:['jingga|orange','#ff881e'],purple:['ungu|purple','#8f2ac5'],pink:['merah jambu|pink','#ff77b2'],white:['putih|white','#fffdf7'],brown:['coklat|brown','#8a5130'],black:['hitam|black','#20232b'],grey:['kelabu|grey','#929aa3'],amber:['kuning ambar|amber','#ffb311'],navy:['biru tua|dark blue','#143e85'],sky:['biru muda|light blue','#51c3f4']
};
const pop80rows=[
 [2,'red-apple','Pecahkan belon sewarna dengan epal ini.|Pop the balloon that matches this apple.','red','green','blue','Epal dalam gambar berwarna merah.|The apple in this picture is red.',true],
 [2,'yellow-banana','Warna kulit pisang ini sama dengan belon yang mana?|Which balloon has the same colour as this banana skin?','yellow','blue','pink','Kulit pisang ini kuning.|This banana skin is yellow.',true],
 [2,'green-leaf','Cari belon warna daun ini.|Find the balloon the colour of this leaf.','green','red','orange','Daun ini hijau.|This leaf is green.',true],
 [2,'blue-cup','Cawan dalam gambar sewarna dengan belon apa?|Which balloon matches the cup in the picture?','blue','yellow','red','Cawan ini biru.|This cup is blue.',true],
 [3,'orange-carrot','Lobak merah ini berwarna apa?|What colour is this carrot?','orange','purple','green','Lobak merah ini jingga.|This carrot is orange.',true],
 [3,'purple-orchid','Pilih belon warna bunga orkid ini.|Choose the balloon that matches this orchid.','purple','yellow','green','Bunga orkid ini ungu.|This orchid is purple.',true],
 [3,'pink-toy','Padankan belon dengan mainan di gambar.|Match a balloon to the toy in the picture.','pink','brown','blue','Mainan ini berwarna merah jambu.|This toy is pink.',true],
 [3,'white-milk','Apakah warna susu di dalam gelas?|What colour is the milk in the glass?','white','black','brown','Susu dalam gelas ini putih.|The milk in the glass is white.',true],
 [3,'brown-wood','Tunjukkan belon warna bongkah kayu.|Show the balloon the colour of the wooden block.','brown','green','purple','Bongkah kayu ini coklat.|This wooden block is brown.',true],
 [3,'black-shoe','Kasut sekolah ini sewarna dengan belon mana?|Which balloon matches this school shoe?','black','white','yellow','Kasut ini hitam.|This shoe is black.',true],
 [3,'grey-stone','Cari belon yang sewarna dengan batu ini.|Find the balloon that matches this stone.','grey','pink','orange','Batu ini kelabu.|This stone is grey.',true],
 [4,'traffic-stop','Lampu isyarat: warna apa bermaksud berhenti?|Traffic lights: which colour means stop?','red','green','yellow','Lampu merah bermaksud berhenti.|A red traffic light means stop.',false],
 [4,'traffic-go','Lampu isyarat: warna apa membenarkan kenderaan bergerak apabila selamat?|Which traffic light allows vehicles to move when safe?','green','red','yellow','Lampu hijau membenarkan kenderaan bergerak jika selamat.|A green light allows vehicles to move if safe.',false],
 [4,'traffic-amber','Lampu mana mengingatkan pemandu bersedia untuk berhenti jika selamat?|Which traffic light tells drivers to prepare to stop if safe?','amber','green','red','Lampu kuning ambar memberi amaran sebelum merah.|The amber light warns before red.',false],
 [4,'background','Hiasan bulan berwarna kuning. Apakah warna latar di belakangnya?|The crescent is yellow. What colour is the background behind it?','navy','yellow','white','Latar di belakang bulan ialah biru tua.|The background behind the crescent is dark blue.',false],
 [5,'mix-orange','Dalam campuran cat asas, merah tambah kuning menghasilkan warna apa?|In basic paint mixing, what colour do red and yellow make?','orange','purple','green','Cat merah dan kuning boleh menghasilkan jingga.|Red and yellow paint can make orange.',false],
 [5,'mix-green','Campurkan cat biru dan kuning. Apakah warna asas yang terhasil?|Mix blue and yellow paint. What basic colour can they make?','green','orange','pink','Cat biru dan kuning boleh menghasilkan hijau.|Blue and yellow paint can make green.',false],
 [5,'mix-purple','Apakah warna yang boleh terhasil daripada campuran cat merah dengan biru?|What colour can red and blue paint produce?','purple','green','yellow','Cat merah dan biru boleh menghasilkan ungu.|Red and blue paint can make purple.',false],
 [5,'mix-pink','Tambahkan cat putih pada cat merah. Pilih warna yang lebih cerah.|Add white paint to red paint. Choose the lighter colour.','pink','black','green','Cat merah dan putih boleh menghasilkan merah jambu.|Red and white paint can make pink.',false],
 [5,'mix-grey','Jika cat hitam dicampur dengan putih, warna apa boleh terhasil?|What colour can black and white paint make?','grey','orange','pink','Hitam dan putih boleh menghasilkan kelabu.|Black and white paint can make grey.',false],
 [5,'dark-blue','Bongkah ini berwarna biru gelap. Pecahkan belon biru yang lebih gelap.|This cube is dark blue. Pop the darker blue balloon.','navy','sky','yellow','Biru tua lebih gelap daripada biru muda.|Dark blue is darker than light blue.',false],
 [5,'light-blue','Bongkah ini berwarna biru cerah. Pecahkan belon biru yang lebih cerah.|This cube is light blue. Pop the lighter blue balloon.','sky','navy','brown','Biru muda lebih cerah daripada biru tua.|Light blue is lighter than dark blue.',false],
 [5,'rainbow-order','Dalam pelangi, warna apa berada antara jalur merah dan kuning?|In a rainbow, which colour lies between the red and yellow bands?','orange','green','purple','Jalur jingga berada antara merah dan kuning.|The orange band lies between red and yellow.',false],
 [5,'warm-sunset','Langit senja dalam gambar didominasi warna hangat yang mana?|Which warm colour dominates the sunset in the picture?','orange','navy','grey','Warna jingga ialah salah satu warna hangat.|Orange is a warm colour.',false],
 [3,'unripe-banana','Pisang ini belum masak. Apakah warna kulitnya sekarang?|These bananas are unripe. What colour are their skins now?','green','yellow','purple','Pisang dalam gambar masih hijau. Warnanya boleh berubah apabila masak.|These bananas are still green. Their colour can change as they ripen.',false]
];
