const shows = [
{s:'Netflix',batch:1,t:'Ripley',year:'2024',g:'Psychological crime thriller',a:'Andrew Scott, Dakota Fanning, Johnny Flynn',d:'A New York grifter takes a job retrieving a wealthy man’s son from Italy and sees an opening to remake his own life.',id:'tt11016042',r:'8.1'},
{s:'Netflix',batch:1,t:'The Beast in Me',year:'2025',g:'Psychological thriller',a:'Claire Danes, Matthew Rhys, Brittany Snow',d:'A grieving writer grows fascinated by her new neighbor, a real estate mogul once suspected in his wife’s disappearance.',id:'tt31974367',r:'7.4'},
{s:'Netflix',batch:1,t:'Black Rabbit',year:'2025',g:'Crime drama',a:'Jude Law, Jason Bateman, Cleopatra Coleman',d:'A New York restaurateur lets his brother back into his life, and old debts threaten the business and everything he’s built.',id:'tt23055142',r:'7.3'},
{s:'Netflix',batch:1,t:'3 Body Problem',year:'2024',g:'Science fiction mystery',a:'Jess Hong, Eiza González, Benedict Wong',d:'A group of scientists investigates events that seem to defy physics, following clues that stretch back decades to China.',id:'tt13016388',r:'7.5'},
{s:'Netflix',batch:1,t:'Zero Day',year:'2025',g:'Political thriller',a:'Robert De Niro, Jesse Plemons, Lizzy Caplan',d:'A former U.S. president leads an investigation into a devastating cyberattack as competing agendas and misinformation cloud the search.',id:'tt23872886',r:'7.0'},
{s:'Netflix',batch:2,t:'The Altruists',year:'2026',g:'Crime / financial drama',a:'Julia Garner, Anthony Boyle, Karan Soni',d:'The turbulent romance and business partnership between FTX founder Sam Bankman-Fried and Caroline Ellison unravel as their cryptocurrency empire collapses into a major fraud scandal.',id:'tt36786185',r:'6.4'},
{s:'Netflix',batch:2,t:'His & Hers',year:'2026',g:'Psychological mystery / thriller',a:'Tessa Thompson, Jon Bernthal',d:'A journalist returns to her hometown to investigate a killing, while a detective working the same case has his own reasons for distrusting her.',id:'tt33035373',r:'7.1'},
{s:'Netflix',batch:2,t:'The Diplomat',year:'2023 debut · 2025 season 3',g:'Political thriller',a:'Keri Russell, Rufus Sewell, Ali Ahn',d:'A U.S. diplomat lands a high-stakes ambassadorial assignment in London where international crises and backroom politics test her judgment. American production, despite its London setting.',id:'tt17491088',r:'8.1'},
{s:'Netflix',batch:2,t:'The Lincoln Lawyer',year:'2022 debut · 2026 season 4',g:'Legal drama / mystery',a:'Manuel Garcia-Rulfo, Becki Newton, Neve Campbell',d:'A Los Angeles defense attorney navigates increasingly complicated criminal cases while trying to understand what his clients are hiding.',id:'tt13833978',r:'7.8'},
{s:'Netflix',batch:2,t:'Griselda',year:'2024',g:'Crime drama / biographical thriller',a:'Sofía Vergara, Alberto Guerra, Christian Tappan',d:'A Colombian woman builds a powerful drug empire in Miami, confronting rivalries and the consequences of her ambition.',id:'tt15837600',r:'7.2'},
{s:'Netflix',batch:2,t:'The Hunting Wives',year:'2025',g:'Mystery thriller',a:'Brittany Snow, Malin Akerman, Dermot Mulroney',d:'A newcomer to an affluent Texas community gets drawn into a seductive social circle where secrets and a murder investigation threaten everyone.',id:'tt31038430',r:'6.8'},
{s:'Apple TV+',batch:1,t:'Franklin',year:'2024',g:'Historical drama',a:'Michael Douglas, Noah Jupe, Ludivine Sagnier',d:'Benjamin Franklin travels to France in 1776 to secure an alliance that could keep the American Revolution alive.',id:'tt18351584',r:'6.9'},
{s:'Apple TV+',batch:1,t:'Presumed Innocent',year:'2024',g:'Legal thriller',a:'Jake Gyllenhaal, Ruth Negga, Peter Sarsgaard',d:'A Chicago prosecutor becomes the main suspect in a colleague’s murder and struggles to hold his family together.',id:'tt17677860',r:'7.7'},
{s:'Apple TV+',batch:1,t:'Dope Thief',year:'2025',g:'Crime drama',a:'Brian Tyree Henry, Wagner Moura, Marin Ireland',d:'Two Philadelphia friends pose as federal agents to rob a dealer, only to discover they’ve crossed a much bigger operation.',id:'tt21638826',r:'7.0'},
{s:'Apple TV+',batch:1,t:'Manhunt',year:'2024',g:'Historical thriller',a:'Tobias Menzies, Anthony Boyle, Lovie Simone',d:'After Abraham Lincoln is assassinated, Secretary of War Edwin Stanton leads the search for John Wilkes Booth while Washington faces a political crisis.',id:'tt16912512',r:'7.2'},
{s:'Apple TV+',batch:1,t:'Smoke',year:'2025',g:'Crime thriller',a:'Taron Egerton, Jurnee Smollett, John Leguizamo',d:'An arson investigator and a detective pursue two serial fire setters while growing increasingly suspicious of each other.',id:'tt24163532',r:'6.6'},
{s:'Apple TV+',batch:2,t:'Severance',year:'2022 debut · 2025 season 2',g:'Psychological sci-fi thriller',a:'Adam Scott, Britt Lower, Patricia Arquette, John Turturro',d:'Employees undergo a procedure that separates their office memories from their personal lives, until strange discoveries make them question what the company is doing.',id:'tt11280740',r:'8.6'},
{s:'Apple TV+',batch:2,t:'Nocturne',year:'2026',g:'Crime thriller',a:'Liev Schreiber, Stephen Graham, Zazie Beetz',d:'A former Philadelphia homicide detective seeks a quieter existence in Pennsylvania, but a disturbing case draws him back into the orbit of a calculating criminal.',id:'tt26598805',r:'7.4'},
{s:'Apple TV+',batch:2,t:'Imperfect Women',year:'2026',g:'Psychological mystery / thriller',a:'Elisabeth Moss, Kerry Washington, Kate Mara',d:'A wealthy woman’s death exposes hidden fractures in a long friendship and forces those closest to her to revisit their past.',id:'tt31937954',r:'6.5'},
{s:'Apple TV+',batch:2,t:'For All Mankind',year:'2019 debut · 2026 season 5',g:'Alternate-history science fiction drama',a:'Joel Kinnaman, Wrenn Schmidt, Krys Marshall',d:'An alternate space race continues after the Soviet Union reaches the Moon first, changing the course of science, politics and human exploration.',id:'tt7772588',r:'8.1'},
{s:'Apple TV+',batch:2,t:'Lady in the Lake',year:'2024',g:'Crime mystery / period drama',a:'Natalie Portman, Moses Ingram',d:'An aspiring journalist in 1960s Baltimore investigates an overlooked murder, uncovering connections between two very different worlds.',id:'tt14022668',r:'6.0'},
{s:'Hulu',batch:1,t:'Paradise',year:'2025',g:'Political mystery thriller',a:'Sterling K. Brown, James Marsden, Julianne Nicholson',d:'A Secret Service agent investigates the president’s death in an exclusive community where almost everyone has something to hide.',id:'tt27444205',r:'7.9'},
{s:'Hulu',batch:1,t:'Death and Other Details',year:'2024',g:'Murder mystery',a:'Violett Beane, Mandy Patinkin, Lauren Patten',d:'A guest aboard a luxury ship becomes the prime suspect in a locked-room murder and teams up with a detective to clear her name.',id:'tt15439048',r:'6.7'},
{s:'Hulu',batch:1,t:'Under the Bridge',year:'2024',g:'Crime drama',a:'Riley Keough, Lily Gladstone, Vritika Gupta',d:'A writer and a police officer try to understand what happened to a missing teenager in British Columbia.',id:'tt1640719',r:'7.2'},
{s:'Hulu',batch:1,t:'Clipped',year:'2024',g:'Sports drama',a:'Laurence Fishburne, Ed O’Neill, Jacki Weaver, Cleopatra Coleman',d:'A recording sparks an NBA scandal, leaving Clippers coach Doc Rivers to lead the team through the fallout.',id:'tt19380952',r:'6.5'},
{s:'Hulu',batch:1,t:'The Testaments',year:'2026',g:'Dystopian drama',a:'Chase Infiniti, Lucy Halliday, Ann Dowd',d:'Two girls come of age under Gilead’s rules and begin to question the future the regime has planned for them.',id:'tt10970762',r:'8.2'},
{s:'Hulu',batch:2,t:'Furious',year:'2026',g:'Crime thriller',a:'Emmy Rossum, Lola Petticrew, Quincy Tyler Bernstine',d:'An FBI agent investigates a calculating female serial killer whose crimes point toward powerful men and an unsettling history.',id:'tt36303968',r:'7.8'},
{s:'Hulu',batch:2,t:'The Shards',year:'2026',g:'Crime mystery / psychological thriller',a:'Igby Rigney, Kaia Gerber, Homer Gere',d:'At an exclusive Los Angeles school in the early 1980s, a mysterious new student and unsettling events leave a teenager questioning the people around him.',id:'tt27543562',r:'6.0'},
{s:'Hulu',batch:2,t:'The Twisted Tale of Amanda Knox',year:'2025',g:'True-crime drama / legal thriller',a:'Grace Van Patten, Sharon Horgan, John Hoogenakker',d:'A dramatized account of the American student accused of murder in Italy and the lengthy legal battle that followed.',id:'tt31613279',r:'6.7'},
{s:'Hulu',batch:2,t:'The Handmaid’s Tale',year:'2017 debut · 2025 final season',g:'Dystopian science fiction drama',a:'Elisabeth Moss, Yvonne Strahovski, Ann Dowd',d:'A woman trapped in an authoritarian society that strips women of their rights tries to survive and resist the system controlling her.',id:'tt5834204',r:'8.3'},
{s:'Hulu',batch:2,t:'Tell Me Lies',year:'2022 debut · 2026 season 3',g:'Psychological relationship drama',a:'Grace Van Patten, Jackson White, Catherine Missal',d:'A volatile college romance develops into a years-long cycle of deception, manipulation and emotional fallout.',id:'tt13018148',r:'7.2'},
{s:'HBO Max',batch:1,t:'The Pitt',year:'2025',g:'Medical drama',a:'Noah Wyle, Tracy Ifeachor, Patrick Ball',d:'An hour at a time, the first season follows a single grueling shift in a Pittsburgh emergency department.',id:'tt31938062',r:'8.9'},
{s:'HBO Max',batch:1,t:'Task',year:'2025',g:'Crime thriller',a:'Mark Ruffalo, Tom Pelphrey, Emilia Jones',d:'An FBI agent in suburban Philadelphia leads a task force investigating a string of robberies targeting drug houses.',id:'tt28013708',r:'7.9'},
{s:'HBO Max',batch:1,t:'Tokyo Vice',year:'Season 2 · 2024 · debuted 2022',g:'Crime drama',a:'Ansel Elgort, Ken Watanabe, Rachel Keller',d:'An American reporter on the Tokyo police beat gets drawn into a world of organized crime and discovers how much a story can cost him.',id:'tt2887954',r:'8.1'},
{s:'HBO Max',batch:1,t:'The Girls on the Bus',year:'2024',g:'Political drama',a:'Melissa Benoist, Carla Gugino, Natasha Behnam, Christina Elmore',d:'Four journalists covering a presidential campaign navigate rivalries, friendships, and the pressure to break the next story.',id:'tt10970364',r:'6.7'},
{s:'HBO Max',batch:1,t:'Euphoria',year:'Season 3 · 2026 · debuted 2019',g:'Psychological drama',a:'Zendaya, Sydney Sweeney, Hunter Schafer',d:'A group of friends navigates addiction, identity, and intimacy as they try to find their footing as young adults.',id:'tt8772296',r:'8.1'},
{s:'HBO Max',batch:2,t:'High Value Target: The Hunt for Saddam',year:'2026',g:'Political thriller / historical drama',a:'Joel Kinnaman, Waleed Zuaiter',d:'A CIA analyst assigned to question Saddam Hussein begins to question the assumptions behind America’s invasion of Iraq.',id:'tt9142920',r:'6.3'},
{s:'HBO Max',batch:2,t:'True Detective',year:'2014 debut · 2024 season 4',g:'Crime mystery / detective drama',a:'Jodie Foster, Kali Reis (season 4)',d:'Two Alaska detectives investigate a disappearance at a remote research station. This season has an eerie, occasionally supernatural tone.',id:'tt2356777',r:'8.8'},
{s:'HBO Max',batch:2,t:'The Cleaning Lady',year:'2022 debut · 2025 season 4',g:'Crime thriller',a:'Élodie Yung, Martha Millan, Sean Lew',d:'A doctor forced into the Las Vegas criminal underworld becomes indispensable to dangerous people and struggles to escape their influence.',id:'tt11188624',r:'5.2'},
{s:'HBO Max',batch:2,t:'Mare of Easttown',year:'2021 · older alternative',g:'Crime mystery',a:'Kate Winslet, Julianne Nicholson, Jean Smart',d:'A Pennsylvania detective investigates a murder in a close-knit community, where personal histories complicate the search for the truth.',id:'tt10155688',r:'8.4'},
{s:'HBO Max',batch:2,t:'The Night Of',year:'2016 · older alternative',g:'Crime mystery / legal drama',a:'Riz Ahmed, John Turturro, Bill Camp',d:'A young man finds himself accused of murder after a night he can barely remember. His attorney tries to piece together a case under intense pressure.',id:'tt2401256',r:'8.4'},
{s:'Peacock',batch:1,t:'Long Bright River',year:'2025',g:'Crime mystery',a:'Amanda Seyfried, Nicholas Pinnock, Ashleigh Cummings',d:'A Philadelphia patrol officer investigating a series of deaths sees possible connections to her own family and her missing sister.',id:'tt8332798',r:'6.8'},
{s:'Peacock',batch:1,t:'M.I.A.',year:'2026',g:'Crime thriller',a:'Shannon Gisela, Cary Elwes, Danay Garcia',d:'A young woman from the Florida Keys enters Miami’s criminal underworld searching for answers about what happened to her relatives.',id:'tt33253070',r:'6.5'},
{s:'Peacock',batch:1,t:'Law & Order',year:'Season 26 · 2026 · debuted 1990',g:'Police and legal procedural',a:'Reid Scott, Maura Tierney, Tony Goldwyn',d:'New York detectives investigate crimes and prosecutors take the same cases to court, where the evidence faces a different test.',id:'tt0098844',r:'7.8'},
{s:'Peacock',batch:1,t:'Chicago Med',year:'Season 12 · 2026 · debuted 2015',g:'Medical drama',a:'S. Epatha Merkerson, Oliver Platt, Darren Barnet',d:'A Chicago hospital team faces difficult diagnoses and decisions in a busy emergency department.',id:'tt4655480',r:'7.6'},
{s:'Peacock',batch:1,t:'Brilliant Minds',year:'2024',g:'Medical drama',a:'Zachary Quinto, Tamberla Perry, Ashleigh LaThrop',d:'A Bronx neurologist and his team work through unusual medical cases, looking beyond symptoms to understand their patients.',id:'tt26448526',r:'7.2'},
{s:'Peacock',batch:2,t:'All Her Fault',year:'2025',g:'Psychological mystery / thriller',a:'Sarah Snook, Dakota Fanning, Michael Peña, Jake Lacy',d:'A mother arrives to collect her son from a playdate and finds that he is missing, prompting a search that uncovers secrets among those closest to the case.',id:'tt31314751',r:'7.5'},
{s:'Peacock',batch:2,t:'Dr. Death',year:'2021 debut · season 2 (2023)',g:'True-crime medical thriller (scripted)',a:'Édgar Ramírez, Mandy Moore (season 2)',d:'A celebrated surgeon attracts international acclaim while a journalist and medical colleagues become increasingly suspicious of his claims.',id:'tt9174558',r:'8.6'},
{s:'Peacock',batch:2,t:'Law & Order: Special Victims Unit',year:'1999 debut · 2026 season 28',g:'Crime procedural / legal drama',a:'Mariska Hargitay, Ice-T',d:'A New York police team investigates sensitive criminal cases, following the evidence from initial reports through the justice system.',id:'tt0203259',r:'8.1'},
{s:'Peacock',batch:2,t:'Gracepoint',year:'2014 · older alternative',g:'Crime mystery',a:'Anna Gunn, David Tennant, Michael Peña',d:'A small California coastal town is shaken by a child’s death, and two detectives discover that almost everyone has something to conceal. American adaptation of a British series.',id:'tt2402603',r:'6.1'},
{s:'Peacock',batch:2,t:'Homicide: Life on the Street',year:'1993–1999 · older alternative',g:'Crime procedural / drama',a:'Andre Braugher, Richard Belzer, Yaphet Kotto',d:'Baltimore detectives work difficult homicide cases in an unusually realistic portrait of police work, interrogation and moral uncertainty.',id:'tt0106028',r:'8.7'}
];
const services=['Netflix','Apple TV+','Hulu','HBO Max','Peacock'];let filter='All';
const isHidden=document.body.dataset.view==='hidden';
function card(x){return `<article class="card" data-service="${x.s}" data-text="${(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase()}"><img class="poster" src="https://images.metahub.space/poster/medium/${x.id}/img" alt="${x.t} poster" loading="lazy" onerror="if(!this.dataset.fallback){this.dataset.fallback='1';this.src='https://image.tmdb.org/t/p/w342/${x.id}.jpg'}else{this.onerror=null;this.src='https://placehold.co/240x360/25292c/c5f36b?text='+encodeURIComponent('${x.t}')}"><div class="cardbody"><div class="cardtop"><div class="heading"><h3 class="title">${x.t}</h3>${isHidden?'':`<button class="remove" type="button" aria-label="Hide ${x.t}" title="Hide this title">×</button>`}</div><span class="year">${x.year}</span></div><div class="genre">${x.g}</div><p class="cast">${x.a}</p><p class="summary">${x.d}</p><div class="foot"><span class="rating">${x.r?`<b>★ ${x.r}</b><em>/ 10 · IMDb</em>`:`<em>IMDb rating unavailable</em>`}</span><a class="imdb" href="https://www.imdb.com/title/${x.id}/" target="_blank" rel="noopener">IMDb ↗</a></div></div></article>`}

const hiddenTitles=new Set();
const search=document.querySelector('#search'), catalogElement=document.querySelector('#catalog'), count=document.querySelector('#count'), empty=document.querySelector('#empty');
let loaded=false, loadFailed=false;
function render(){
  const q=search.value.toLowerCase().trim();
  let total=0;
  if(loaded){
    catalogElement.innerHTML=services.map(s=>{
      if(filter!=='All'&&filter!==s)return '';
      const arr=shows.filter(x=>x.s===s&&hiddenTitles.has(x.t)===isHidden&&(!q||(x.t+' '+x.a+' '+x.g+' '+x.d).toLowerCase().includes(q)));
      if(!arr.length)return '';
      total+=arr.length;
      return `<section class="service"><div class="servicehead"><h2>${s}</h2><small>${isHidden?'Hidden series':'Curated series'}</small><span class="n">${arr.length} TITLES</span></div><div class="grid">${arr.map(card).join('')}</div></section>`;
    }).join('');
    // Preserve visibility of any saved titles that are no longer in the catalog.
    if(isHidden&&filter==='All'){
      const known=new Set(shows.map(x=>x.t));
      const unlisted=[...hiddenTitles].filter(t=>!known.has(t)&&(!q||t.toLowerCase().includes(q)));
      if(unlisted.length){
        total+=unlisted.length;
        const section=document.createElement('section');
        section.className='service';
        const heading=document.createElement('h2');heading.textContent='Other hidden titles';section.append(heading);
        const list=document.createElement('ul');
        unlisted.forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});
        section.append(list);catalogElement.append(section);
      }
    }
  }else catalogElement.innerHTML='';
  count.textContent=loaded?`${total} ${total===1?'title':'titles'}`:'';
  const hiddenCount=document.querySelector('#hiddenCount');
  if(hiddenCount)hiddenCount.textContent=loaded?String(hiddenTitles.size):'…';
  empty.textContent=!loaded?(loadFailed?'Could not load saved titles. Refresh to try again.':'Loading saved titles…'):(isHidden&&!hiddenTitles.size?'No hidden titles yet. Select X on the Active page to hide a title.':'No series match that search.');
  empty.style.display=loaded&&total?'none':'block';
}
async function loadHidden(){
  try{
    const r=await fetch('/api/hidden',{cache:'no-store'});
    if(!r.ok)throw Error('Could not load hidden titles');
    const items=await r.json();
    if(!Array.isArray(items))throw Error('Invalid hidden list');
    hiddenTitles.clear();
    items.forEach(t=>{if(typeof t==='string')hiddenTitles.add(t)});
    loaded=true;loadFailed=false;
  }catch{loadFailed=true;}
  render();
}
search.addEventListener('input',render);
document.querySelectorAll('.pill').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.pill').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');filter=b.dataset.filter;render();
}));
if(!isHidden)catalogElement.addEventListener('click',async e=>{
  const b=e.target.closest('.remove');if(!b||b.disabled)return;
  const title=b.closest('.card').querySelector('.title').textContent;
  b.disabled=true;
  try{
    const r=await fetch('/api/hidden',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});
    if(!r.ok)throw Error('Could not save removal');
    hiddenTitles.add(title);render();
  }catch{b.disabled=false;alert('Could not save this removal. Please try again.');}
});
render();
loadHidden();
// Refresh saved state when returning via browser back/forward cache.
window.addEventListener('pageshow',e=>{if(e.persisted)loadHidden()});
