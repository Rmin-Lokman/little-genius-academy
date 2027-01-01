// Use an explicit anatomical board instead of scaling the whole stage and shrinking touch targets.
const touch112fit=fitBoard29;
fitBoard29=function(){
 const page=document.querySelector('.play9.quest18'),board=page?.querySelector('.board9'),stage=board?.querySelector('.hot44stage');
 if(!stage)return touch112fit();
 board.style.zoom='';page.classList.remove('fit29','compact29');stage.style.removeProperty('--scale29');board.style.removeProperty('--height29');
 const portrait=innerHeight>=innerWidth||innerHeight>620,cap=Math.min(innerHeight,window.visualViewport?.height||innerHeight)-14;
 const top=stage.getBoundingClientRect().top,wide=stage.clientWidth,available=portrait?cap-stage.querySelector('.cue16').getBoundingClientRect().bottom-25:cap-top-23;
 const limit=portrait?wide-26:(wide-10)/2-25;
 const size=Math.floor(Math.max(192,Math.min(410,available,limit)));
 const hit=Math.min(56,Math.max(44,Math.floor(size*.225)));
 stage.style.setProperty('--hot112-size',size+'px');stage.style.setProperty('--hot112-hit',hit+'px');
 // If an exceptionally short viewport cannot accommodate the minimum, keep
 // targets usable instead of applying a scale that makes fingers miss.
};
