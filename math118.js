const math118ids=new Set(['tambah','tambahBaris','lazim+','calc','times','division','tolak','save14','bus14','numKenal','change12']);
const math118prior=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const result=math118prior(b,c,g);
 if(!math118ids.has(g.id))return result;
 const root=b.querySelector('.stage16'),cue=root?.querySelector(':scope > .cue16'),choices=root?.querySelector(':scope > .choices16'),q=g.current17;
 if(root&&cue&&choices&&q&&q.opts.every(v=>/^(?:RM\s*)?\d+(?:\.\d+)?$/.test(String(v))))root.classList.add('math118stage');
 return result
};
