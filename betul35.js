// Correctness and age-friendly readout. Keep every existing question's semantic
// key, history and scoring. Only change the explanation of the selected object.
const potQuestion35=q=>q.type==='sky'&&q.fact20==='sky:di mana kita boleh menanam benih?';
const optionBefore35=option17;
option17=function(q,v){
 // The image is a potted plant. The question asks WHERE to plant, not WHAT
 // grows from the seed. Say the container's name, not "seedling".
 if(potQuestion35(q)&&v==='🪴')return ['pasu tanaman|pot'];
 // One-vowel syllables are syllables in Malay, not English alphabet names.
 // The trailing pipe keeps Malay pronunciation even in the English UI.
 if(['syllableStart17','syllableEnd17'].includes(q.type))return [v.toLowerCase()+'|'];
 // Distinguish 2:05 from 2:50 and 2:00 in spoken answer choices.
 if(q.type==='time'&&/^\d{1,2}:\d{2}$/.test(v)){
  const [h,min]=v.split(':').map(Number);
  if(min===0)return [clockT9(h)];
  if(state.lang==='ms')return ['pukul|at',num9(h),num9(min),'minit|minutes'];
  return [num9(h),...(min<10?['|oh']:[]),num9(min)];
 }
 return optionBefore35(q,v)
};
const helpBefore35=showHelp17;
showHelp17=function(q,v,el){
 helpBefore35(q,v,el);
 if(potQuestion35(q)){
  const label=option17(q,v)[0];
  if(label)el.insertAdjacentHTML('beforeend','<span class="caption17">'+esc(tx9(label))+'</span>');
 }
};
// Never use a positional interpretation different from the question display.
// An exoplanet name pair follows the visible buttons even when sides switch.
const promptBefore35=prompt30;
prompt30=function(m,q){
 if(q.pair22&&q.type!=='spot22'){
  const ordered=q.reverse22?[q.pair22[1],q.pair22[0]]:q.pair22;
  return tx9(prompts16[q.type])+'\n'+ordered.map(x=>x[0]).join(' / ');
 }
 return promptBefore35(m,q)
};
