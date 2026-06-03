const teams = ['Birdie Bandits','Drop Bears','Stingers','Hitters','Fairway Kings','The Mulligans','Green Raiders','Sunset Swingers'];
const teamGrid = document.getElementById('teamsGrid');
teams.forEach((team)=>{const card=document.createElement('article');card.className='team-card';card.innerHTML=`<div class="team-photo">Team photo placeholder</div><h3>${team}</h3><p>4 players · Sponsor placeholder</p><div class="team-meta"><span>0W - 0L</span><span>Season 1</span></div>`;teamGrid.appendChild(card);});
const ladderBody=document.getElementById('ladderBody');
teams.forEach((team,i)=>{const tr=document.createElement('tr');tr.innerHTML=`<td>${i+1}</td><td>${team}</td><td>0</td><td>0</td><td>0</td><td>0</td>`;ladderBody.appendChild(tr);});
const fixtures=[['Week 1','Birdie Bandits v Drop Bears','Stingers v Hitters'],['Week 2','Fairway Kings v Mulligans','Green Raiders v Sunset Swingers'],['Week 3','Birdie Bandits v Stingers','Drop Bears v Hitters'],['Week 4','Fairway Kings v Green Raiders','Mulligans v Sunset Swingers'],['Week 5','Top 4 seeding night','Final ladder round'],['Week 6 Finals','Semi Finals','Grand Final']];
const fixturesList=document.getElementById('fixturesList');
fixtures.forEach(([week,m1,m2])=>{const card=document.createElement('article');card.className='fixture-card';card.innerHTML=`<h3>${week}</h3><div class="match"><span>${m1}</span><span>Fri night</span></div><div class="match"><span>${m2}</span><span>Fri night</span></div>`;fixturesList.appendChild(card);});
function updateCountdown(){const target=new Date('2026-11-01T00:00:00+10:00');const now=new Date();let diff=target-now;if(diff<0)diff=0;const d=Math.floor(diff/86400000);const h=Math.floor(diff%86400000/3600000);const m=Math.floor(diff%3600000/60000);document.getElementById('countdown').textContent=`${d}d ${h}h ${m}m`;}
updateCountdown();setInterval(updateCountdown,60000);
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
document.getElementById('waitlistForm').addEventListener('submit',(e)=>{e.preventDefault();document.getElementById('formMessage').hidden=false;e.currentTarget.reset();});
