// Distinct scene illustrations for actual existing Malaysian life skills.
// The 3D art does not create a new semantic ID or reset any solved facts.
const manners38=[
 'Bantu kakak susun buku','Pegang pintu untuk ibu yang membawa beg',null,'Simpan baju kotor di bakul','Sapu serdak biskut',
 'Gantung beg selepas sekolah','Asingkan stoking bersih','Siram pokok mengikut jadual','Lap air yang tertumpah','Susun kusyen selepas digunakan',
 'Gulung tikar selepas berkelah','Asingkan botol untuk kitar semula','Simpan alat tulis dalam bekas','Bantu keluarga sediakan meja makan','Angkat tangan sebelum menjawab',
 null,'Kemas kerusi sebelum keluar kelas','Kongsi pensel warna','Pulangkan buku tepat pada masa','Guna penanda buku',
 'Letak buku di troli pemulangan','Baca bersama adik dengan sabar','Sapa jiran dengan senyuman','Ucap tahniah kepada pemenang','Hiburkan kawan yang sedih'
];
const scenes38=new Map(manners38.flatMap((task,i)=>{
 if(!task)return [];
 const key='action:'+task;
 return scenes33.has(key)||scenes36.has(key)?[]:[[key,i]]
}));
const illustrationBefore38=illustration33;
illustration33=function(key){
 if(!scenes38.has(key))return illustrationBefore38(key);
 const i=scenes38.get(key);
 return '<i class="art32 art33" aria-hidden="true" style="background-image:url(./adab38.webp);background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>'
};
