// Reflow the original word engine without replacing its answer/history/audio logic.
// Authored contextual spelling already uses eja94's dedicated board.
const spell116prior=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const result=spell116prior(b,c,g);
 if(g.id!=='eja'||b.dataset.kind!=='spell20')return result;
 const root=b.querySelector('.stage16'),scene=root?.querySelector('.sayWord20'),slots=root?.querySelector('.letters20'),keys=root?.querySelector('.keys20');
 if(!root||root.classList.contains('eja94stage')||!scene||!slots||!keys)return result;
 root.classList.add('eja94stage','spell116stage');scene.classList.add('eja94scene');slots.classList.add('eja94slots');keys.classList.add('eja94keys');
 const work=document.createElement('div');work.className='eja94work';root.append(work);work.append(slots,keys);
 return result
};
