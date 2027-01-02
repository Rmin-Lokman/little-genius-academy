/* Original craft and crayon technique question bank. */
const crayon132rows=[
  {
    "i": 0,
    "min": 3,
    "tag": "straight-stroke",
    "display": "Lukis jalan bas.|Draw the bus road.",
    "prompt": "Jalan bas ini lurus. Lukis garisan ikut jalan itu.|The bus road is straight. Draw a line along it.",
    "answer": "Garisan lurus|Straight line",
    "wrong": "Garisan beralun|Wavy line",
    "why": "Garisan lurus mengikut jalan yang lurus.|A straight line follows the straight road."
  },
  {
    "i": 1,
    "min": 3,
    "tag": "round-stroke",
    "display": "Ikut keliling belon.|Follow the balloon edge.",
    "prompt": "Belon bulat belum ada garis luar. Ikut kelilingnya.|The round balloon needs an outline. Follow its edge.",
    "answer": "Garisan bulatan|Circle",
    "wrong": "Garisan bersudut|Angular line",
    "why": "Garisan bulatan melengkung tanpa bucu.|A circle curves without corners."
  },
  {
    "i": 2,
    "min": 3,
    "tag": "paper-anchor",
    "display": "Tahan kertas supaya tidak bergerak.|Keep the paper still.",
    "prompt": "Kertas bergerak apabila kamu mewarna. Apa boleh membantu?|Your paper slides while you colour. What can help?",
    "answer": "Pegang kertas|Hold the paper",
    "wrong": "Tolak kertas|Push the paper",
    "why": "Gunakan tangan sebelah lagi untuk menahan kertas.|Use your other hand to steady the paper."
  },
  {
    "i": 3,
    "min": 3,
    "tag": "wax-mouth-safety",
    "display": "Di manakah guna krayon?|Where should a crayon go?",
    "prompt": "Krayon bukan makanan. Di mana krayon patut digunakan?|Crayons are not food. Where should a crayon go?",
    "answer": "Di atas kertas|On the paper",
    "wrong": "Ke dalam mulut|In the mouth",
    "why": "Krayon untuk melukis, bukan untuk dimakan.|Crayons are for drawing, not eating."
  },
  {
    "i": 4,
    "min": 3,
    "tag": "broken-crayon-reuse",
    "display": "Uji krayon yang patah.|Test a broken crayon.",
    "prompt": "Krayon tebal patah dua. Cuba satu bahagian yang masih besar. Adakah ia masih boleh meninggalkan warna?|A thick crayon breaks in two. Try a piece that is still large. Can it still leave colour?",
    "answer": "Masih ada warna|Still makes colour",
    "wrong": "Tiada warna|No colour",
    "why": "Krayon yang patah masih boleh digunakan jika cukup besar dan selamat dipegang.|A broken crayon can still colour if it is large enough to hold safely."
  },
  {
    "i": 5,
    "min": 4,
    "tag": "zigzag-line",
    "display": "Lukis kilat.|Draw lightning.",
    "prompt": "Lukiskan kilat dengan garisan yang berubah arah dengan tajam.|Draw lightning with a line that changes direction sharply.",
    "answer": "Garisan zigzag|Zigzag line",
    "wrong": "Garisan melengkung|Curving line",
    "why": "Garisan zigzag mempunyai perubahan arah yang tajam.|A zigzag line makes sharp changes in direction."
  },
  {
    "i": 6,
    "min": 4,
    "tag": "dotted-texture",
    "display": "Buat bintik kumbang.|Make ladybird spots.",
    "prompt": "Buat bintik-bintik seperti pada kulit kumbang kura-kura.|Make spots like those on a ladybird.",
    "answer": "Titik berasingan|Separate dots",
    "wrong": "Garisan panjang|Long lines",
    "why": "Sentuhan pendek menghasilkan titik-titik.|Short touches make dots."
  },
  {
    "i": 7,
    "min": 4,
    "tag": "edge-tip-small",
    "display": "Warnakan butang kecil.|Colour tiny buttons.",
    "prompt": "Lukisan baju ada butang kecil. Bahagian krayon mana sesuai untuk mewarnainya?|A shirt drawing has tiny buttons. Which part of the crayon suits colouring them?",
    "answer": "Hujung krayon|Crayon tip",
    "wrong": "Sisi krayon|Crayon side",
    "why": "Hujung krayon memberi kawalan untuk ruang kecil.|The tip gives more control in small spaces."
  },
  {
    "i": 8,
    "min": 4,
    "tag": "side-broad-fill",
    "display": "Warnakan padang yang luas.|Colour a wide field.",
    "prompt": "Padang dalam lukisan luas. Bagaimana kamu boleh memenuhi ruang dengan cepat?|The field in the picture is wide. How can you fill it quickly?",
    "answer": "Sisi krayon|Crayon side",
    "wrong": "Titik halus|Tiny dots",
    "why": "Sisi krayon yang tidak berbalut boleh menghasilkan kesan lebar.|The unwrapped side can make broad marks."
  },
  {
    "i": 9,
    "min": 4,
    "tag": "pressure-light",
    "display": "Buat kesan kelabu lembut.|Make a soft grey mark.",
    "prompt": "Mahu kesan kelabu yang lembut pada kertas. Bagaimana tekan krayon?|You want a soft grey mark on paper. How should you press the crayon?",
    "answer": "Tekan perlahan|Press lightly",
    "wrong": "Tekan kuat|Press hard",
    "why": "Tekanan ringan biasanya meninggalkan lapisan warna yang lebih nipis.|Light pressure usually leaves a thinner layer of colour."
  },
  {
    "i": 10,
    "min": 5,
    "tag": "wrapper-peel",
    "display": "Pembalut menutup krayon.|The crayon is wrapped.",
    "prompt": "Pembalut menutup sisi krayon yang mahu digunakan. Apakah yang perlu dibuat?|The wrapper covers the side of the crayon you need. What should you do?",
    "answer": "Kupas sedikit pembalut|Peel some wrapper",
    "wrong": "Biarkan pembalut|Leave the wrapper",
    "why": "Kupas sebahagian pembalut untuk mendedahkan lilin krayon.|Peel part of the wrapper to expose the wax."
  },
  {
    "i": 11,
    "min": 5,
    "tag": "stroke-direction-fur",
    "display": "Lukis arah bulu kucing.|Draw the cat's fur.",
    "prompt": "Lukisan kucing mempunyai bulu menghala ke bawah. Bagaimana buat kesan bulu itu?|A cat drawing has fur that points down. How can you show that fur?",
    "answer": "Strok pendek ke bawah|Short downward strokes",
    "wrong": "Strok melintang panjang|Long sideways strokes",
    "why": "Strok pendek mengikut arah bulu menampakkan arah bulu.|Short strokes in the fur direction show its flow."
  },
  {
    "i": 12,
    "min": 5,
    "tag": "rotate-paper",
    "display": "Selesaikan lukisan di bucu.|Reach the drawing corner.",
    "prompt": "Bucu lukisan susah dicapai dengan selesa. Apa yang boleh kamu alihkan?|A drawing corner is uncomfortable to reach. What can you move?",
    "answer": "Pusing kertas|Turn the paper",
    "wrong": "Pusing krayon|Turn the crayon",
    "why": "Pusing kertas supaya pergelangan tangan lebih selesa.|Turn the paper to keep your wrist comfortable."
  },
  {
    "i": 13,
    "min": 5,
    "tag": "protect-work-surface",
    "display": "Bagaimana lindungi meja?|How can we protect the table?",
    "prompt": "Krayon kerap terkeluar dari tepi kertas. Bagaimana lindungi meja?|The crayon often goes past the paper edge. How can you protect the table?",
    "answer": "Alas kertas besar|Large paper mat",
    "wrong": "Kain baju|Your shirt",
    "why": "Alas yang sesuai membantu melindungi permukaan meja.|A suitable mat helps protect the tabletop."
  },
  {
    "i": 14,
    "min": 5,
    "tag": "rubbing-raised-leaf",
    "display": "Tunjukkan urat daun.|Reveal the leaf veins.",
    "prompt": "Letakkan daun di bawah kertas. Bagaimana urat daun boleh kelihatan pada lukisan?|Put a leaf under paper. How can you reveal its veins in the drawing?",
    "answer": "Gosok dengan krayon|Rub with a crayon",
    "wrong": "Conteng bebas|Scribble freely",
    "why": "Gosokan pada kertas di atas daun menunjukkan timbul urat daun.|Rubbing paper over a leaf reveals the raised veins."
  },
  {
    "i": 15,
    "min": 6,
    "tag": "layer-translucent-wax",
    "display": "Tambah lapisan langit.|Add a sky layer.",
    "prompt": "Lukisan langit biru muda perlukan lapisan warna tambahan. Bagaimana tambah warna tanpa terus menutup semua biru muda?|A pale blue sky needs another layer. How can you add colour without immediately covering all the pale blue?",
    "answer": "Lapisan nipis|Thin layer",
    "wrong": "Lapisan tebal|Thick layer",
    "why": "Lapisan nipis membolehkan warna bawah masih kelihatan.|A thin layer lets the colour underneath show."
  },
  {
    "i": 16,
    "min": 6,
    "tag": "hatching-shadow",
    "display": "Lorek bayang pasu.|Shade the vase.",
    "prompt": "Bagaimana tunjuk bayang pada pasu menggunakan garisan selari yang rapat?|How can you show shade on a vase using close parallel lines?",
    "answer": "Garisan selari rapat|Close parallel lines",
    "wrong": "Titik jarang|Sparse dots",
    "why": "Garisan rapat membuat kawasan kelihatan lebih gelap.|Close lines make an area appear darker."
  },
  {
    "i": 17,
    "min": 6,
    "tag": "crosshatch",
    "display": "Silangkan garisan.|Cross the lines.",
    "prompt": "Tambah satu set garisan yang bersilang dengan garisan pertama. Apakah hasilnya?|Add a set of lines crossing the first set. What does it look like?",
    "answer": "Lorekan silang|Cross-hatching",
    "wrong": "Garisan beralun|Wavy lines",
    "why": "Lorekan silang mempunyai dua set garisan yang bersilang.|Cross-hatching uses two intersecting sets of lines."
  },
  {
    "i": 18,
    "min": 6,
    "tag": "white-wax-resist",
    "display": "Cuba teknik lilin dan cat air.|Try wax and watercolour.",
    "prompt": "Lukis dengan krayon lilin putih dahulu, kemudian sapu cat air. Apa yang berlaku pada garisan putih?|Draw with a white wax crayon first, then brush on watercolour. What happens to the white lines?",
    "answer": "Garisan masih kelihatan|Lines stay visible",
    "wrong": "Garisan hilang sepenuhnya|Lines disappear completely",
    "why": "Lilin menolak cat air, jadi garisan putih boleh kekal jika digunakan dengan betul.|Wax resists watercolour, so white lines can remain visible when applied properly."
  },
  {
    "i": 19,
    "min": 7,
    "tag": "scratch-art",
    "display": "Gores untuk warna tersembunyi.|Reveal hidden colours.",
    "prompt": "Warna cerah dilapisi lilin gelap. Apa kelihatan apabila lapisan atas digores dengan alat tumpul yang sesuai?|Bright colours are covered with dark wax. What appears when the top is scratched with a suitable blunt tool?",
    "answer": "Warna bawah muncul|Colours underneath appear",
    "wrong": "Kertas menjadi putih|Paper turns white",
    "why": "Goresan dengan alat tumpul mendedahkan warna bawah. Minta bantuan orang dewasa.|A blunt tool reveals the colours underneath. Ask an adult to help."
  },
  {
    "i": 20,
    "min": 7,
    "tag": "highlight-uncoloured",
    "display": "Cipta kilauan pasu.|Make a vase highlight.",
    "prompt": "Pasu berkilat memantulkan lampu. Bagaimana tunjuk bahagian yang paling terang pada kertas putih?|A shiny vase reflects a lamp. How can you show the brightest part on white paper?",
    "answer": "Biarkan ruang putih|Leave white paper",
    "wrong": "Warnakan hitam|Colour it black",
    "why": "Ruang putih yang dikekalkan boleh mewakili kilauan terang.|Reserved white paper can represent a bright highlight."
  },
  {
    "i": 21,
    "min": 7,
    "tag": "overlap-depth",
    "display": "Lukis pokok di hadapan rumah.|Draw a tree in front of a house.",
    "prompt": "Pokok dekat menutupi sebahagian rumah yang jauh. Lukisan manakah menunjukkan kedudukan itu?|A near tree hides part of a distant house. Which drawing shows that position?",
    "answer": "Pokok menutup rumah|Tree overlaps house",
    "wrong": "Rumah menutup pokok|House overlaps tree",
    "why": "Objek di hadapan boleh menutup sebahagian objek di belakang.|A foreground object can hide part of an object behind it."
  },
  {
    "i": 22,
    "min": 8,
    "tag": "negative-space",
    "display": "Hasilkan siluet wau.|Make a kite silhouette.",
    "prompt": "Mahu siluet wau tanpa mewarna bentuk wau. Kawasan mana perlu diwarnakan?|You want a kite silhouette without colouring the kite shape. Which area should be coloured?",
    "answer": "Ruang di luar wau|Space outside the kite",
    "wrong": "Bahagian dalam wau|Inside the kite",
    "why": "Mewarna ruang sekeliling meninggalkan bentuk wau sebagai ruang negatif.|Colouring the surrounding area leaves the kite shape as negative space."
  },
  {
    "i": 23,
    "min": 9,
    "tag": "gradation",
    "display": "Buat gradasi ungu.|Make a purple gradation.",
    "prompt": "Tunjukkan perubahan warna ungu daripada gelap ke cerah tanpa sempadan tajam.|Show purple changing from dark to light without an abrupt boundary.",
    "answer": "Gradasi beransur|Gradual gradation",
    "wrong": "Dua jalur terpisah|Two separate bands",
    "why": "Gradasi berubah sedikit demi sedikit daripada gelap kepada cerah.|A gradation changes little by little from dark to light."
  },
  {
    "i": 24,
    "min": 10,
    "tag": "light-direction-shadow",
    "display": "Cari arah bayang bola.|Find the ball shadow.",
    "prompt": "Lampu berada di kiri bola. Di sebelah mana bayang jatuh pada meja?|A lamp is to the left of a ball. Which side of the ball does its cast shadow fall on?",
    "answer": "Sebelah kanan|On the right",
    "wrong": "Sebelah kiri|On the left",
    "why": "Bayang jatuh menjauhi sumber cahaya yang berada di kiri.|The shadow falls away from the light source on the left."
  }
];
