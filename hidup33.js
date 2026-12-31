const atlas33=[
  [
    "kerjaya33",
    [
      "work:Kawal lalu lintas",
      "work:Dengar degupan jantung pesakit",
      "work:Sambung hos ke pili bomba",
      "work:Ajar murid mengeja",
      "work:Semai benih padi",
      "work:Tumis bawang di restoran",
      "work:Periksa kokpit sebelum terbang",
      "work:Tukar minyak enjin kereta",
      "work:Pakai sut angkasa",
      "work:Buka sesi mahkamah",
      "work:Lakar wajah dengan arang",
      "work:Rakam vokal di studio",
      "work:Bandingkan daya magnet",
      "work:Ukur tekanan darah di wad",
      "work:Tampal gigi berlubang",
      "work:Asingkan surat mengikut poskod",
      "work:Susun bata untuk dinding",
      "work:Ambil gambar pasport",
      "work:Tebar jala di sungai",
      "work:Ambil ukuran badan pelanggan",
      "work:Uli doh roti",
      "work:Gubah bunga pengantin",
      "work:Berhenti di hentian bas",
      "work:Semak buku latihan",
      "work:Lukis mural sekolah"
    ]
  ],
  [
    "adab33",
    [
      "action:Ucap salam sebelum masuk",
      "action:Tolak pintu bilik orang tanpa izin",
      "action:Tunggu jawapan selepas mengetuk",
      "action:Susun selipar di luar rumah",
      "action:Panjat sofa ketika bertamu",
      "action:Beri laluan kepada tetamu",
      "action:Selongkar laci tuan rumah",
      "action:Pelawa tetamu duduk",
      "action:Ambil hiasan rumah orang",
      "action:Bawa masuk kasut berlumpur",
      "action:Hadiahkan buah tangan",
      "action:Jaga suara ketika menziarahi pesakit",
      "action:Basuh tangan sebelum makan",
      "action:Cakap dengan mulut penuh",
      "action:Ambil lauk secukupnya",
      "action:Gunakan sudu hidangan",
      "action:Berebut lauk terakhir",
      "action:Kunyah dengan mulut tertutup",
      "action:Sembunyikan sayur di bawah meja",
      "action:Hulurkan lauk kepada adik",
      "action:Lap meja selepas makan",
      "action:Tunggu giliran mengambil bufet",
      "action:Bawa pinggan sendiri ke singki",
      "action:Bantu datuk mencari cermin mata",
      "action:Hulur air kepada ayah yang penat"
    ]
  ],
  [
    "badan33",
    [
      "motor:topi dipakai di sini",
      "motor:tempat memakai songkok",
      "motor:dilanggukkan untuk tanda setuju",
      "motor:dilindungi topi keledar",
      "motor:diletakkan pada bantal ketika tidur",
      "motor:disikat supaya kemas",
      "motor:dicuci dengan syampu",
      "motor:dipotong oleh tukang gunting",
      "motor:boleh didandan menjadi tocang",
      "motor:dilindungi gogal renang",
      "motor:dipejam semasa tidur",
      "motor:mengeluarkan air mata ketika menangis",
      "motor:membaca tulisan pada buku",
      "motor:tempat memakai subang",
      "motor:tempat mencangkuk tali pelitup muka",
      "motor:dilitupi pelindung bunyi",
      "motor:dua lubang untuk menghidu",
      "motor:menghidu udara ketika mulut ditutup",
      "motor:dibuka ketika menguap",
      "motor:meniup buih sabun",
      "motor:berkumur selepas makan",
      "motor:tempat memakai rantai leher",
      "motor:tempat tali beg galas bertumpu",
      "motor:bahagian dalam untuk menutup bersin",
      "motor:memegang pensel"
    ]
  ],
  [
    "selamat33",
    [
      "action:Pegang tangan penjaga ketika melintas",
      "action:Lari ke jalan mengejar bola",
      "action:Tunggu isyarat pejalan kaki dan jalan bebas",
      "action:Melintas di celah kereta yang diparkir",
      "action:Gunakan jejantas bersama penjaga",
      "action:Bermain di selekoh jalan",
      "action:Berjalan di laluan pejalan kaki",
      "action:Pakai fon kepala kuat semasa melintas",
      "action:Pandang kanan, kiri dan kanan semula sebelum melintas",
      "action:Berdiri di belakang lori yang mengundur",
      "action:Tunggu bas di tempat menunggu",
      "action:Melintas terus di hadapan bas",
      "action:Ikut arahan pengawal lintasan",
      "action:Main telefon semasa berjalan melintas",
      "action:Pakai pakaian cerah ketika berjalan waktu senja",
      null,
      "action:Minta bantuan dewasa di persimpangan sibuk",
      "action:Main bola di tempat letak kereta",
      "action:Berhenti di tepi sebelum melangkah ke jalan",
      null,
      "action:Duduk di kerusi keselamatan kanak-kanak yang sesuai",
      "action:Turun di sebelah laluan pejalan kaki bersama penjaga",
      "action:Tunggu kenderaan berhenti sepenuhnya untuk turun",
      "action:Simpan beg supaya tidak menghalang pemandu",
      "action:Pakai topi keledar yang sesuai ketika membonceng"
    ]
  ]
];
// Each scene illustrates an existing, specific real-life situation. It is not a new fact.
const scenes33=new Map(atlas33.flatMap(([file,keys])=>keys.flatMap((key,i)=>key?[[key,[file,i]]]:[])));
function illustration33(key){
 const a=scenes33.get(key);if(!a)return '';
 const [file,i]=a;
 return '<i class="art32 art33" aria-hidden="true" style="background-image:url(./'+file+'.webp);background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>'
}
const earlierPool33=pool20;
pool20=function(m){
 const cards=earlierPool33(m);
 for(const q of cards){
  const art=illustration33(q.fact20);
  if(!art||q.art33)continue;
  q.art33=q.fact20;
  q.cue='<span class="scene27 scene32 life33">'+art+'</span><span class="say23">'+esc(tx9(q.voice[0]))+'</span>';
  // A concrete picture helps non-readers identify the action.
  q.level22=0
 }
 return cards
};
const beforeQuestion33=prompt30;
prompt30=function(m,q){
 if(!q.art33)return beforeQuestion33(m,q);
 const clue=lower32(tx9(q.voice[0])),bm=state.lang==='ms';
 if(q.job23!==undefined)return (bm?'Siapakah yang boleh ':'Who can ')+clue+'?';
 if(q.motor27!==undefined)return (bm?'Anggota badan manakah? ':'Which body part? ')+tx9(q.voice[0])+'.';
 if(q.positive23!==undefined)return (m.id==='sos'?(bm?'Selamatkah jika kita ':'Is it safe to '):(bm?'Baikkah jika kita ':'Is it polite to '))+clue+'?';
 return beforeQuestion33(m,q)
};
const earlierDrawing33=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 earlierDrawing33(b,c,g);
 if(!g.current17?.art33)return;
 const clue=b.querySelector('.cue16');if(!clue)return;
 clue.classList.add('lifeCue33');
 clue.querySelector('.say23')?.remove();
 clue.querySelector('.sceneObj30')?.remove()
};
const earlierBook33=book19;
book19=function(m){
 const deck=earlierBook33(m);
 if(!deck.bank16.some(q=>q.art33))return deck;
 const related=new Set(shared32.filter(g=>g.includes(m.id)).flat().filter(id=>id!==m.id));
 const used=new Set([...related].flatMap(reads20));
 const fresh=[],again=[];
 for(const q of deck.bank16)(used.has(identity17(m,q))?again:fresh).push(q);
 const order=rows=>[...rows.filter(q=>!q.extra21||q.art33),...rows.filter(q=>q.extra21&&!q.art33)];
 return {...deck,bank16:[...order(fresh),...order(again)]}
};
// The two challenge modes use the same no-repeat history. Make that clear,
// and make five-question rounds the initial choice for new profiles.
const chooseEarlier33=choose;
choose=function(i){
 if(get17('five19.'+i,null)===null)store17('five19.'+i,true);
 return chooseEarlier33(i)
};
barTabs17=function(){
 const current=!menu16?0:five19?2:1;
 const btn=(id,main,detail)=>'<button aria-pressed="'+(current===id)+'" onclick="tab17('+id+')"><b>'+main+'</b><small>'+detail+'</small></button>';
 return '<div class="modes17 modes33">'+btn(2,T('5 soalan','5 questions'),T('Tanpa ulang','No repeats'))+btn(1,T('Sesi panjang','Longer round'),T('Tanpa ulang','No repeats'))+btn(0,T('Main bebas','Free play'),T('Boleh ulang','Repeats allowed'))+'</div>'
};
