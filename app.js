(()=>{'use strict';
const $=id=>document.getElementById(id), data=window.EPLANE, jobs=data.jobs;
const q=$('q'),category=$('category'),experience=$('experience'),employment=$('employment'),list=$('jobs');
const batchSize=18;let limit=batchSize;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const tidy=x=>String(x||'').normalize('NFKD').toLowerCase().replace(/[–—]/g,'-');
const categories=['Aerospace Engineering','Mechanical Engineering','Electrical & Electronics Engineering','Software Development','AI & Machine Learning','Manufacturing & Operations','Avionics & Flight Controls','Human Resources','Business Development','Marketing & Creative','Other Departments'];
const option=(select,value,label)=>{const e=make('option','',label);e.value=value;select.append(e)};
for(const cat of categories){const n=jobs.filter(j=>j.category===cat).length;if(n)option(category,cat,cat+' ('+n+')')}
for(const type of new Set(jobs.map(j=>j.employment)))option(employment,type,type+' ('+jobs.filter(j=>j.employment===type).length+')');
$('total').textContent=data.portalCount;
$('unique-note').textContent=jobs.length+' listing IDs, '+new Set(jobs.map(j=>j.title)).size+' unique titles';
$('verified').dateTime=data.checkedAt;$('verified').textContent=new Date(data.checkedAt+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const duplicateTitles=new Set(jobs.filter((j,i)=>jobs.findIndex(k=>k.title===j.title)!==i).map(j=>j.title));
const meta=(label,value)=>{const p=make('p','meta');p.append(make('strong','',label+': '),document.createTextNode(value));return p};
function card(j){
 const li=make('li','job');li.dataset.id=j.id;
 const top=make('div','card-top');top.append(make('span','tag',j.category),make('span','company',j.employment));li.append(top,make('h3','',j.title));
 li.append(meta('Location',j.location),meta('Experience',j.experience));
 if(j.portalExperience)li.append(make('p','portal-exp','Portal summary: '+j.portalExperience+' · See detailed requirements.'));
 if(j.department)li.append(meta('Employer department',j.department));
 if(j.education)li.append(meta('Education',j.education));
 if(j.workMode)li.append(meta('Work mode',j.workMode));
 if(duplicateTitles.has(j.title))li.append(make('p','card-id','Separate listing · ID ending '+j.id.slice(-7)));
 if(j.skills.length){const skills=make('div','skills');j.skills.slice(0,6).forEach(s=>skills.append(make('span','',s)));li.append(skills)}
 const bottom=make('div','card-bottom'),a=make('a','apply','Apply Now ↗');
 const u=new URL(j.url);
 if(u.protocol!=='https:'||u.hostname!=='eplane.zohorecruit.in'||!u.pathname.startsWith('/jobs/Careers/'+j.id+'/'))throw Error('Invalid official listing');
 a.href=j.url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','Apply for '+j.title+' (official site, new tab)');bottom.append(a);li.append(bottom);return li;
}
function filtered(){const terms=tidy(q.value.trim()).split(/\s+/).filter(Boolean);return jobs.filter(j=>(!category.value||j.category===category.value)&&(!experience.value||j.experienceBands.includes(experience.value))&&(!employment.value||j.employment===employment.value)&&terms.every(t=>tidy([j.title,j.category,j.department,j.experience,j.education,j.location,...j.skills].join(' ')).includes(t)))}
function render(){
 const matches=filtered();list.replaceChildren(...matches.slice(0,limit).map(card));
 $('count').textContent=matches.length;$('result').textContent=matches.length+' of '+jobs.length+' listings';
 $('empty').hidden=matches.length>0;$('empty-text').textContent=experience.value==='freshers'?'No verified listings explicitly confirm fresher eligibility. Check the official careers portal for updates.':'Try another keyword or clear your filters.';
 $('clear').hidden=!category.value&&!experience.value&&!employment.value&&!q.value;
 $('pagination').hidden=matches.length<=batchSize||matches.length<=limit;
 $('showing').textContent='Showing '+Math.min(limit,matches.length)+' of '+matches.length+' listings';
}
function changed(){limit=batchSize;render()}
function reset(){q.value=category.value=experience.value=employment.value='';changed()}
q.addEventListener('input',changed);[category,experience,employment].forEach(e=>e.addEventListener('change',changed));
$('clear').addEventListener('click',reset);$('reset-empty').addEventListener('click',reset);
$('load-more').addEventListener('click',()=>{const matches=filtered(),old=limit;limit+=batchSize;const fragment=document.createDocumentFragment();matches.slice(old,limit).forEach(j=>fragment.append(card(j)));list.append(fragment);$('pagination').hidden=matches.length<=limit;$('showing').textContent='Showing '+Math.min(limit,matches.length)+' of '+matches.length+' listings'});
render();
})();
