// Original context questions and genuinely distinct subset-counting operands.
const count97simple=[
['Berapa biji rambutan di atas meja?','How many rambutans are on the table?','rambutan|rambutan'],
['Kira manggis di dalam bakul. Berapa biji?','Count the mangosteens in the basket. How many are there?','manggis|mangosteen'],
['Berapa bungkus ketupat untuk jamuan?','How many ketupat parcels are ready for the feast?','ketupat|ketupat parcel'],
['Bilang sampan mainan di jeti. Berapa buah?','Count the toy boats at the jetty. How many are there?','sampan mainan|toy boat'],
['Cikgu menyusun pensel. Berapa batang semuanya?','The teacher lays out pencils. How many altogether?','pensel|pencil'],
['Berapa buah buku hendak disusun di rak?','How many books are ready for the shelf?','buku|book'],
['Kira wau di gerai kraf. Berapa bilangannya?','Count the kites at the craft stall. How many are there?','wau|kite'],
['Adik mengumpulkan guli. Berapa biji guli ada?','A child collects marbles. How many are there?','guli|marble'],
['Di gerai buah, berapa biji buah oren ini?','At the fruit stall, how many oranges are here?','oren|orange'],
['Bilang bunga raya untuk pameran kelas. Berapa kuntum?','Count the hibiscus flowers for the class display. How many?','bunga raya|hibiscus flower']
];
// [target count, other count, target art, other art, distinct prompt BM|EN]
const count97subset=[
[1,1,10,11,'Kira bongkah mainan merah sahaja, bukan itik.|Count only the red toy bricks, not the ducks.'],
[1,2,11,8,'Adik mahu itik getah. Berapa ekor itik di antara buah oren?|A child wants rubber ducks. How many ducks are among the oranges?'],
[2,1,12,13,'Asingkan telur daripada epal. Berapa biji telur?|Separate the eggs from the apples. How many eggs?'],
[1,3,13,14,'Bakul mengandungi epal dan lobak merah. Berapa biji epal?|The basket has apples and carrots. How many apples?'],
[3,1,14,4,'Pilih lobak merah untuk sup, bukan pensel. Berapa batang lobak?|Pick carrots for soup, not pencils. How many carrots?'],
[2,2,15,5,'Cawan perlu diletakkan di atas meja, buku di rak. Berapa cawan untuk meja?|Cups belong on the table and books on the shelf. How many cups?'],
[1,4,16,3,'Di tempat mainan, kira bas sahaja. Jangan kira sampan.|At the toy station, count the buses only, not boats.'],
[4,1,17,18,'Kelas muzik memerlukan gendang. Berapa gendang di sebelah bintang?|Music class needs drums. How many drums beside the stars?'],
[3,2,18,4,'Kita mahu mengira token bintang, bukan pensel. Berapa bintang?|We want to count star tokens, not pencils. How many stars?'],
[2,3,19,8,'Di gerai buah, berapa biji limau nipis di antara buah oren?|At the fruit stall, how many limes are among the oranges?'],
[2,4,20,9,'Bilang kulit kerang, bukan bunga raya. Berapa kulit kerang?|Count the seashells, not the hibiscus flowers. How many shells?'],
[4,2,21,3,'Berapa pinggan biru perlu dibawa ke meja, bukan sampan mainan?|How many blue plates go to the table, not the toy boats?'],
[3,3,22,10,'Kelab catur mengumpulkan bidak ungu. Berapa bidak, bukan bongkah?|The chess club collects purple pawns. How many pawns, not bricks?'],
[3,4,23,1,'Peniaga mengasingkan kelapa dan manggis. Berapa biji kelapa?|A seller separates coconuts and mangosteens. How many coconuts?'],
[4,3,24,16,'Ketika aktiviti keselamatan, kira kon lalu lintas sahaja. Berapa kon?|During a safety activity, count only the traffic cones. How many cones?']
];
