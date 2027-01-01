// Each artwork cell was inspected: prompt names the outline or the solid explicitly.
// Image identities are independent of age and language.
const shape72forms={
 circle:['Bulatan|Circle','flat',2],square:['Segi empat sama|Square','flat',2],triangle:['Segi tiga|Triangle','flat',2],rect:['Segi empat tepat|Rectangle','flat',2],
 oval:['Bujur|Oval','flat',3],heart:['Hati|Heart','flat',3],star:['Bintang|Star','flat',3],crescent:['Bulan sabit|Crescent','flat',3],
 sphere:['Sfera|Sphere','solid',4,10],cube:['Kubus|Cube','solid',4,11],cuboid:['Kuboid|Cuboid','solid',4,12],cylinder:['Silinder|Cylinder','solid',4,13],cone:['Kon|Cone','solid',4,14],
 prism:['Prisma segi tiga|Triangular prism','solid',6,15],pentagon:['Pentagon|Pentagon','flat',6],hexagon:['Heksagon|Hexagon','flat',6],octagon:['Oktagon|Octagon','flat',7],
 rhombus:['Rombus|Rhombus','flat',8],trapezoid:['Trapezium|Trapezium','flat',8],parallelogram:['Segi empat selari|Parallelogram','flat',8],pyramid:['Piramid|Pyramid','solid',6,24]
};
const shape72rows=[
 [2,'clock','circle','Apakah bentuk muka jam dinding ini?|What is the shape of this clock face?'],
 [2,'tile','square','Apakah bentuk jubin putih ini?|What shape is this white tile?'],
 [2,'set-square','triangle','Apakah bentuk sesiku biru ini?|What shape is this blue set square?'],
 [2,'notebook','rect','Apakah bentuk buku merah ini?|What shape is this red book?'],
 [2,'plate','circle','Lihat pinggan. Apakah bentuknya?|Look at the plate. What shape is it?'],
 [2,'cushion','square','Kusyen ini seperti bentuk apa?|Which shape is this cushion like?'],
 [2,'door','rect','Apakah bentuk pintu kayu ini?|What shape is this wooden door?'],
 [2,'pennant','triangle','Apakah bentuk kain bendera kuning?|What shape is the yellow flag cloth?'],
 [3,'egg','oval','Garis luar telur paling menyerupai bentuk apa?|Which shape does the outline of the egg most closely resemble?'],
 [3,'cookie','heart','Biskut merah jambu ini menyerupai bentuk apa?|What shape does this pink biscuit resemble?'],
 [4,'ball','sphere','Bentuk pepejal apakah yang menyerupai bola sepak?|Which solid shape is most like a football?'],
 [4,'block','cube','Blok kayu ini mempunyai muka berbentuk segi empat sama. Apakah nama pepejal itu?|This wooden block has square faces. What is the solid called?'],
 [4,'tissue','cuboid','Kotak tisu ini panjang, lebar dan tinggi. Apakah bentuk pepejalnya?|This tissue box has length, width and height. What is its solid shape?'],
 [4,'can','cylinder','Tin minuman mempunyai dua permukaan rata berbentuk bulatan. Apakah bentuk pepejalnya?|A drink can has two flat circular faces. What is its solid shape?'],
 [4,'cone','cone','Mainan jingga mempunyai tapak bulat dan satu hujung runcing. Apakah bentuk pepejal ini?|The orange toy has a round base and a pointed tip. What solid shape is it?'],
 [6,'tent','prism','Khemah ini menyerupai prisma apa?|Which kind of prism does this tent resemble?'],
 [6,'craft-five','pentagon','Kepingan ungu mempunyai lima sisi lurus. Apakah namanya?|The purple piece has five straight sides. What is it called?'],
 [6,'craft-six','hexagon','Kepingan kuning mempunyai enam sisi lurus. Apakah namanya?|The yellow piece has six straight sides. What is it called?'],
 [7,'craft-eight','octagon','Kepingan merah mempunyai lapan sisi lurus. Apakah namanya?|The red piece has eight straight sides. What is it called?'],
 [3,'badge','star','Lencana emas ini berbentuk apa?|What shape is this gold badge?'],
 [3,'moon','crescent','Hiasan ini menyerupai bulan yang melengkung. Apakah bentuknya?|This decoration resembles a curved moon. What shape is it?'],
 [8,'slanted-equal','rhombus','Kepingan biru ini mempunyai empat sisi yang sama panjang dan sudut serong. Apakah namanya?|This blue piece has four equal sides and slanted angles. What is it called?'],
 [8,'trapezium','trapezoid','Kepingan kayu mempunyai tepat satu pasangan sisi selari. Apakah namanya?|The wooden piece has exactly one pair of parallel sides. What is it called?'],
 [8,'slanted-unequal','parallelogram','Kepingan hijau mempunyai dua pasangan sisi bertentangan yang selari, dengan sisi bersebelahan tidak sama panjang dan sudut bukan sudut tegak. Apakah bentuk ini?|The green piece has two pairs of parallel opposite sides, unequal adjacent sides and no right angles. What shape is it?'],
 [6,'pyramid','pyramid','Mainan kuning ini mempunyai sisi segi tiga yang bertemu pada satu puncak. Apakah bentuk pepejalnya?|The yellow toy has triangular sides meeting at a single apex. What solid is it?']
];
// Property questions use a different task from naming a pictured object.
// The named choices were deliberately reviewed; no two choices satisfy the same clue.
const shape72facts=[
 [2,'corners-three','Bentuk manakah yang ada tiga bucu?|Which shape has three corners?','triangle','circle','rect','count',3],
 [2,'no-corners','Bentuk mana yang bulat, tanpa bucu?|Which round shape has no corners?','circle','square','triangle','count',0],
 [4,'same-four','Bentuk manakah yang mempunyai empat sisi sama panjang dan empat sudut tegak?|Which shape has four equal sides and four right angles?','square','rect','triangle','sides',4],
 [4,'two-long','Bentuk manakah yang mempunyai dua sisi panjang dan dua sisi pendek, dengan empat sudut tegak?|Which shape has two long and two short sides, with four right angles?','rect','triangle','circle','bars',4],
 [3,'elongated','Bentuk rata yang memanjang seperti sebiji telur ialah apa?|Which flat shape is elongated like an egg?','oval','circle','triangle','oval',1],
 [3,'star-points','Bentuk manakah mempunyai lima jejari runcing seperti bintang hiasan?|Which shape has five pointed arms like a decorative star?','star','heart','circle','rays',5],
 [3,'heart-notch','Bentuk manakah mempunyai dua bahagian melengkung di atas dan satu hujung runcing di bawah?|Which shape has two rounded lobes at the top and one pointed end at the bottom?','heart','circle','rect','lobes',2],
 [3,'curved-moon','Bentuk manakah menyerupai bulan yang tinggal jalur melengkung?|Which shape resembles a narrow curved moon?','crescent','oval','square','curve',1],
 [4,'roll-any','Pepejal manakah boleh bergolek ke pelbagai arah kerana permukaannya bulat?|Which solid can roll in many directions because its surface is round?','sphere','cube','cuboid','roll',1],
 [4,'stack-squares','Pepejal manakah mempunyai enam muka segi empat sama yang sama saiz?|Which solid has six equal square faces?','cube','sphere','cylinder','faces',6],
 [4,'long-box','Pepejal manakah menyerupai kotak yang mempunyai enam muka segi empat tepat dan bukan kubus?|Which solid is like a box with six rectangular faces and is not a cube?','cuboid','cube','cone','longbox',6],
 [4,'round-faces','Pepejal manakah mempunyai dua permukaan rata berbentuk bulatan yang sama saiz?|Which solid has two equal flat circular faces?','cylinder','cone','sphere','roundfaces',2],
 [4,'round-base','Pepejal manakah mempunyai satu tapak bulat dan satu puncak runcing?|Which solid has one circular base and one pointed apex?','cone','cylinder','sphere','apex',1],
 [5,'only-curved','Pepejal manakah langsung tidak mempunyai permukaan rata?|Which solid has no flat surface at all?','sphere','cone','cylinder','no-flat',0],
 [5,'cube-vertices','Pepejal manakah mempunyai lapan bucu serta semua rusuk sama panjang?|Which solid has eight vertices and all edges the same length?','cube','sphere','cone','vertices',8],
 [5,'cylinder-stack','Pepejal manakah mudah disusun tegak kerana mempunyai permukaan bulat rata di atas dan bawah?|Which solid can be stacked upright because it has flat circular faces at the top and bottom?','cylinder','sphere','cone','stack',2],
 [6,'five-edges','Jika kamu menyambung lima batang lurus untuk membuat satu bentuk tertutup, bentuk biasa dengan lima sisi itu dinamakan apa?|If you join five straight sticks to make a closed shape, what is the name of the five-sided polygon?','pentagon','hexagon','square','sticks',5],
 [6,'six-edges','Bentuk manakah dinamakan sempena enam sisi lurus?|Which shape is named for its six straight sides?','hexagon','pentagon','triangle','sticks',6],
 [6,'two-triangles','Pepejal manakah mempunyai dua muka segi tiga yang sama dan tiga muka segi empat tepat?|Which solid has two equal triangular faces and three rectangular faces?','prism','pyramid','cube','netprism',5],
 [6,'square-net','Pepejal mana boleh dibina daripada satu tapak segi empat sama dan empat muka segi tiga?|Which solid can be built from one square base and four triangular faces?','pyramid','prism','cuboid','netpyramid',5],
 [7,'eight-edges','Poligon manakah mempunyai lapan sisi lurus?|Which polygon has eight straight sides?','octagon','hexagon','pentagon','sticks',8],
 [7,'cube-net','Apabila enam keping segi empat sama yang sama saiz disusun sebagai bentangan yang sesuai, pepejal apakah yang boleh dibina?|If six equal squares are arranged in a suitable net, which solid can be built?','cube','cylinder','pyramid','netcube',6],
 [8,'slanted-equal','Bentuk manakah mempunyai empat sisi sama panjang tetapi keempat-empat sudutnya bukan sudut tegak?|Which shape has four equal sides but none of its angles is a right angle?','rhombus','square','rect','equal-slant',4],
 [8,'one-parallel','Bentuk manakah tepat mempunyai satu pasangan sisi selari?|Which shape has exactly one pair of parallel sides?','trapezoid','rect','rhombus','parallel',1],
 [8,'two-parallel','Bentuk manakah mempunyai dua pasangan sisi selari, sisi bersebelahan tidak sama panjang dan bukan bersudut tegak?|Which shape has two pairs of parallel sides, unequal adjacent sides and no right angles?','parallelogram','trapezoid','square','parallel',2],
 [8,'square-symmetry','Bentuk manakah mempunyai empat paksi simetri garis?|Which shape has four lines of symmetry?','square','rect','triangle','symmetry',4],
 [9,'rectangle-symmetry','Antara bentuk ini, yang manakah mempunyai tepat dua paksi simetri garis?|Among these shapes, which has exactly two lines of symmetry?','rect','square','circle','symmetry',2],
 [9,'sphere-section','Pepejal manakah menghasilkan bentuk bulatan apabila dipotong melalui pusatnya pada mana-mana arah?|Which solid gives a circular cross-section when cut through its centre in any direction?','sphere','cube','cuboid','cross',1],
 [10,'cube-volume','Jika panjang, lebar dan tinggi sebuah pepejal semuanya tiga unit serta semua sudutnya tegak, apakah bentuk pepejal itu?|If a solid is three units long, wide and high and all angles are right angles, what is its solid shape?','cube','cone','sphere','units',3]
];
