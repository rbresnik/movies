function startLibrary({shows,movies},storage){
const services=['Netflix','Apple TV+','Hulu','HBO Max','Peacock'];let filter='All';
const view=document.body.dataset.view;
const isHidden=view==='hidden-series'||view==='hidden-movies'||view==='hidden';
const isMovies=view==='movies'||view==='hidden-movies';
const isTopMovies=view==='movies'||view==='hidden-movies';
const allTitles=[...shows,...movies];
const minimumMovieRating=6.0;
const excludedMovieGenres=/\b(?:comed(?:y|ies|ic)|romanc(?:e|es)|romantic|rom[ -]?com|dramedy)\b/i;
const displayed=isMovies
  ? movies.filter(movie=>isTopMovies ? true : (isHidden || (Number(movie.r)>=minimumMovieRating && !excludedMovieGenres.test(movie.g))))
  : shows;
const paths={
  series:'M8 3l4 4 4-4 M5 7h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V9q0-2 2-2Z M8 14h.1 M12 14h.1 M16 14h.1',
  movies:'M3 5h18v15H3z M3 10h18 M7 10 4 5 M13 10l-3-5 M19 10l-3-5',
  hide:'M3 3l18 18 M10 5q7-1 12 7l-3 4 M6 6l-4 6q6 10 15 6 M10 10a3 3 0 0 0 4 4',
  archive:'M3 4h18v5H3z M5 9v11h14V9 M10 13h4',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  grid:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  list:'M4 6h2 M10 6h10 M4 12h2 M10 12h10 M4 18h2 M10 18h10',
  check:'M4 12l5 5L20 6',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',
  link:'M6 18 18 6 M6 6h12v12',
  star:'M12 2l3 6.5 7 .9-5.2 5 1.3 7-6.1-3.5-6.1 3.5 1.3-7-5.2-5 7-.9Z'
};
function icon(name){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${name==='star'?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const pages=[['series','index','Series','series'],['movies','movies','Movies','movies'],
  ['hidden-series','hidden','Hidden Series','hide'],['hidden-movies','hidden-movies','Hidden Movies','archive']];
document.querySelector('nav').innerHTML=`
  <a class="logo" href="index.html" aria-label="Series Index"><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" d="M4 7Q4 1 10 4L35 17Q40 20 35 23L10 36Q4 39 4 33Z"/><path fill="white" d="M14 12L28 20 14 28Z"/></svg></a>
  ${pages.map(([id,url,text,symbol])=>`<a href="${url}.html" ${view===id?'aria-current="page"':''}><span>${icon(symbol)}</span>${text}</a>`).join('')}`;
document.querySelector('.search').insertAdjacentHTML('afterbegin',icon('search'));
  document.querySelector('.filters').innerHTML=isTopMovies?'':['All',...services].map(s=>
  `<button class="pill" aria-pressed="${s==='All'}" data-filter="${s}">${icon('check')}${s==='All'?'All services':s}</button>`).join('');
const layouts=document.querySelector('.layouts');
if(layouts){
  layouts.innerHTML=['grid','list'].map(name=>`<button data-layout="${name}" aria-label="${name} view" title="${name} view">${icon(name)}</button>`).join('');
  function setLayout(layout){
    document.body.classList.toggle('compact',layout==='list');
    for(const b of layouts.children)b.setAttribute('aria-pressed',b.dataset.layout===layout);
  }
  setLayout(localStorage.getItem('layout') || 'grid');
  layouts.onclick=e=>{
    const btn=e.target.closest('button');
    if(btn){setLayout(btn.dataset.layout);localStorage.setItem('layout',btn.dataset.layout)}
  };
}
const imdb=(x,label='IMDb')=>`<a class="imdb" href="https://www.imdb.com/title/${x.id}/" target="_blank" rel="noopener">${label} ${icon('link')}</a>`;
const rating=x=>x.r?`<span class="rating">${icon('star')} ${x.r}</span>`:'';
const featured=document.querySelector('#featured');
let picks=[],slide=0;
function showFeature(){
  const x=picks[slide];
  featured.querySelector('.featureContent').innerHTML=`
    <img alt="" src="https://images.metahub.space/background/medium/${x.id}/img" onerror="this.onerror=null;this.src='https://images.metahub.space/poster/medium/${x.id}/img'">
    <div class="copy">
      <div class="eyebrow">Featured ${isMovies?'movie':'series'}</div>
      <h2>${x.t}</h2>
      <div class="meta">${rating(x)}<span>${x.s}</span><span>${x.year}</span><span>${x.g}</span></div>
      <p>${x.d}</p>
      ${imdb(x,'View on IMDb')}
    </div>`;
  featured.querySelector('.dots').innerHTML=picks.map((_,i)=>`<i class="${i===slide?'current':''}"></i>`).join('');
}
featured.innerHTML=`<div class="featureContent" aria-live="polite"></div>
  <div class="steps"><button aria-label="Previous title">${icon('left')}</button><span class="dots"></span><button aria-label="Next title">${icon('right')}</button></div>`;
featured.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  slide=(slide+(i?1:-1)+picks.length)%picks.length;showFeature();
});
function updateFeatured(q){
  featured.hidden=isTopMovies||isHidden||!loaded||!!q||filter!=='All';
  if(featured.hidden)return;
  const next=services.map(s=>displayed.filter(x=>x.s===s&&!hiddenTitles.has(x.t)).sort((a,b)=>b.r-a.r)[0])
    .filter(Boolean).sort((a,b)=>b.r-a.r);
  if(!next.length){featured.hidden=true;return}
  if(next.some((x,i)=>picks[i]!==x)||picks.length!==next.length){
    picks=next;slide=0;featured.querySelector('.steps').hidden=picks.length<2;showFeature();
  }
}
function card(x){
  return `<article class="card${isTopMovies?' ranked-card':''}">
    ${isTopMovies?`<span class="rank" aria-label="Rank ${x.rank}">${x.rank}</span>`:''}
    <img class="poster" src="https://images.metahub.space/poster/medium/${x.id}/img" alt="${x.t} poster" loading="lazy" onerror="this.onerror=null;this.src='https://images.metahub.space/background/medium/${x.id}/img'">
    ${isHidden?'':`<button class="remove" type="button" aria-label="Hide ${x.t}" title="Hide this title"></button>`}
    <div class="cardbody">
      <h3 class="title">${x.t}</h3>
      <div class="details">${x.year} · ${x.g}</div>
      <p class="cast">${x.a}</p>
      <p class="summary">${x.d}</p>
      <div class="foot">${rating(x)}${x.r?'<small>/ 10</small>':''}${imdb(x)}</div>
    </div>
  </article>`;
}
let snackTimer;
function announce(message){
  const snack=document.querySelector('#snack');
  snack.textContent=message;clearTimeout(snackTimer);
  snackTimer=setTimeout(()=>snack.textContent='',3500);
}
const hiddenTitles=new Set();
const search=document.querySelector('#search'), catalogElement=document.querySelector('#catalog'), count=document.querySelector('#count'), empty=document.querySelector('#empty');
let loaded=false, loadFailed=false;
function render(){
  const q=search.value.toLowerCase().trim();
  updateFeatured(q);
  let total=0;
  if(loaded){
    if(isTopMovies){
      const arr=displayed.filter(x=>hiddenTitles.has(x.t)===isHidden&&(!q||(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase().includes(q))).sort((a,b)=>a.rank-b.rank);
      total=arr.length;
      catalogElement.innerHTML=arr.length?`<section class="top-movies"><div class="grid">${arr.map(card).join('')}</div></section>`:'';
    }else catalogElement.innerHTML=services.map(s=>{
      if(filter!=='All'&&filter!==s)return '';
      const arr=displayed.filter(x=>x.s===s&&hiddenTitles.has(x.t)===isHidden&&(!q||(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase().includes(q)));
      if(!arr.length)return '';
      total+=arr.length;
      return `<section class="service"><div class="servicehead"><h2>${s}</h2><span class="n">${arr.length}</span></div><div class="grid">${arr.map(card).join('')}</div></section>`;
    }).join('');
    // Preserve visibility of any saved titles that are no longer in the catalog.
    if(isHidden&&!isMovies&&filter==='All'){
      const known=new Set(allTitles.map(x=>x.t));
      const unlisted=[...hiddenTitles].filter(t=>!known.has(t)&&(!q||t.toLowerCase().includes(q)));
      if(unlisted.length){
        total+=unlisted.length;
        const section=document.createElement('section');
        section.className='service';
        const heading=document.createElement('h2');heading.textContent='Uncategorized hidden titles';section.append(heading);
        const list=document.createElement('ul');
        unlisted.forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});
        section.append(list);catalogElement.append(section);
      }
    }
  }else catalogElement.innerHTML='';
  count.textContent=loaded?(isTopMovies&&!isHidden?`${total} shown · ${displayed.length} total`:`${total} ${total===1?'title':'titles'}`):'';
  empty.textContent=!loaded?(loadFailed?'Could not load saved titles. Refresh to try again.':'Loading saved titles…'):(isHidden&&!displayed.some(x=>hiddenTitles.has(x.t))?`No hidden ${isMovies?'movies':'series'} yet. Select X on ${isMovies?'Movies':'Series'} to hide a title.`:'No titles match that search.');
  empty.style.display=loaded&&total?'none':'block';
}
async function loadHidden(){
  try{
    const items=await storage.read();
    if(!Array.isArray(items))throw Error('Invalid hidden list');
    hiddenTitles.clear();
    items.forEach(t=>{if(typeof t==='string')hiddenTitles.add(t)});
    loaded=true;loadFailed=false;
  }catch{loadFailed=true;}
  render();
}
search.addEventListener('input',render);
document.querySelectorAll('.pill').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.pill').forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed','true');filter=b.dataset.filter;render();
}));
if(!isHidden)catalogElement.addEventListener('click',async e=>{
  const b=e.target.closest('.remove');if(!b||b.disabled)return;
  const title=b.closest('.card').querySelector('.title').textContent;
  b.disabled=true;
  try{
    await storage.hide(title);
    hiddenTitles.add(title);render();announce(`${title} moved to Hidden ${isMovies?"Movies":"Series"}`);
  }catch{b.disabled=false;announce('Could not save this removal. Please try again.');}
});
render();
loadHidden();
// Refresh saved state when returning via browser back/forward cache.
window.addEventListener('pageshow',e=>{if(e.persisted)loadHidden()});
}
