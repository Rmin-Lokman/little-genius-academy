// Real recordings and original question identities remain unchanged. New visual listening station.
const animal95keys=['anjing','kucing','lembu','ayam jantan','ayam betina','biri-biri','cengkerik','burung','katak','gagak','babi','lalat','lebah','gajah','singa','harimau','kambing','kuda','itik','paus','monyet','penguin','panda','ular'];
const animal95index=new Map(animal95keys.map((k,i)=>[k,i]));
const animal95ask='Dengar bunyi. Haiwan manakah yang berbunyi begitu?|Listen to the sound. Which animal makes it?';
const animal95hear='Dengar bunyi misteri|Listen to the mystery sound';
const animal95listen='Dengar nama dan bunyi|Listen to the name and sound';
const animal95good='Syabas! Kamu mengenali bunyi haiwan itu.|Well done! You recognised that animal sound.';
const animal95retry='Bagus mencuba. Dengar lagi dan cuba sekali lagi.|Good try. Listen again and have another go.';
const animal95on='Hidupkan suara untuk bermain.|Turn on sound to play.';
const animal95texts=()=>[animal95ask,animal95hear,animal95listen,animal95good,animal95retry,animal95on];
const animal95English=new Set(animal95texts().map(t=>t.split('|')[1]));
const animal95oldTexts=texts9;
texts9=()=>[...animal95oldTexts(),...animal95texts()];
const animal95art=i=>'<span class="animal95art" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const animal95oldEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];
 if(g.id!=='faunaBunyi'||q?.type!=='sound')return animal95oldEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 let options=choices17(q,g);
 // Two generous targets on very compact screens, while preserving the exact correct recording.
 if(options.length>2&&typeof matchMedia==="function"&&matchMedia("(max-width:360px) and (orientation:portrait), (max-height:460px) and (orientation:landscape)").matches){const alt=options.find(v=>v!==q.right);options=options.filter(v=>v===q.right||v===alt)}
 const correct=options.indexOf(q.right),items=options.map(v=>hearing42.get(v));
 if(items.some(x=>!x))return animal95oldEngine(b,c,g);
 let locked=false;
 g.current17=q;g.lastChoices17=options;b.dataset.kind='sound';
 const cards=items.map((x,i)=>{
  const art=animal95index.get(x.k);
  const picture=art===undefined?options[i]:animal95art(art);
  return '<div class="animal95tile"><button class="answer16 animal95answer" type="button" data-v="'+i+'">'+
   '<span class="animal95picture">'+picture+'</span><b class="name42">'+esc(tx9(x.label).replace(/^Burung · /,''))+'</b></button>'+
   '<button class="animal95listen hear42" type="button" aria-label="'+esc(tx9(animal95listen)+': '+tx9(x.label))+'">'+vIcon9()+'</button></div>'
 }).join('');
 b.innerHTML='<div class="stage16 animal95stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div>'+
 '<div class="animal95board"><button class="cue16 animal95radio" type="button" data-t="radio" aria-label="'+esc(tx9(animal95hear))+'">'+animal95art(24)+
 '<span class="animal95play">'+vIcon9()+'</span><span class="animal95check" hidden aria-hidden="true">✓</span></button>'+
 '<div class="choices16 animal95choices" data-num="'+options.length+'">'+cards+'</div></div></div>';
 const root=b.querySelector('.animal95stage'),radio=root.querySelector('.animal95radio'),buttons=[...root.querySelectorAll('.animal95answer')],hears=[...root.querySelectorAll('.animal95listen')];
 for(const img of root.querySelectorAll('[data-bird]'))photo22(img);
 async function hear(words,el){
  if(locked||busy9||!c.alive()||g!==game)return;
  if(!voiceOn9()){voice9Toggle();return}
  el.classList.add('animal95speaking');wait9();await say9(words);el.classList.remove('animal95speaking')
 }
 radio.onclick=()=>hear(q.voice,radio);
 items.forEach((item,i)=>{
  const btn=buttons[i];prepareAudio17(btn,['♪'+item.k,item.label]);btn.setAttribute('aria-label',tx9(item.label));
  hears[i].onclick=()=>hear([item.label,'♪'+item.k],hears[i])
 });
 function check(el){
  if(locked||busy9||!c.alive()||g!==game)return true;
  if(!voiceOn9()){toast(tx9(animal95on));return true}
  if(+el.dataset.v!==correct){c.bad([animal95retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('animal95complete');radio.querySelector('.animal95check').hidden=false;
  saveCard17(g,q);g.at16++;c.good([items[correct].label,animal95good]);return true
 }
 dnd9(root,{tap:check,drop:check});
 c.demo=()=>[buttons[correct],radio];
 c.ask(animal95ask,[animal95ask,...q.voice])
};
