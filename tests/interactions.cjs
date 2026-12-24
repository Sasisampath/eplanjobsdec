'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
class Element {
 constructor(tag='div',text=''){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.value='';this.hidden=false;this.textContent=text;this.events={}}
 append(...items){for(const el of items){if(el.tagName==='fragment')this.children.push(...el.children);else this.children.push(el)}}
 replaceChildren(...items){this.children=[];this.append(...items)}
 addEventListener(event,fn){this.events[event]=fn}
 setAttribute(k,v){this.attributes[k]=v}
 trigger(event){this.events[event]()}
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]),elements=Object.fromEntries(ids.map(id=>[id,new Element()]));
const document={getElementById:id=>elements[id]||null,createElement:tag=>new Element(tag),createTextNode:text=>new Element('#text',text),createDocumentFragment:()=>new Element('fragment')};
const ctx=vm.createContext({window:{},document,URL,Date,Set,String,Error,console});
vm.runInContext(fs.readFileSync(path.join(root,'jobs.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),ctx);
const jobs=ctx.window.EPLANE.jobs,$=id=>elements[id], checks=[];
function check(name,fn){fn();checks.push(name)}
function change(id,value,event='change'){$(id).value=value;$(id).trigger(event)}
function clear(){$('clear').trigger('click')}
function links(){return $('jobs').children.map(li=>li.children.at(-1).children[0])}
check('initial 90 total, 18 cards, pagination available',()=>{assert.equal($('count').textContent,90);assert.equal($('jobs').children.length,18);assert.equal($('pagination').hidden,false)});
check('all 90 listings load without duplicates',()=>{for(let i=0;i<4;i++)$('load-more').trigger('click');assert.equal($('jobs').children.length,90);assert.equal(new Set($('jobs').children.map(li=>li.dataset.id)).size,90);assert.equal($('pagination').hidden,true)});
check('all 90 Apply Now links match their individual official URLs',()=>{assert.deepEqual(links().map(a=>a.href),Array.from(jobs,j=>j.url));assert.ok(links().every(a=>a.target==='_blank'))});
check('search by title',()=>{change('q','Video Editor','input');assert.equal($('count').textContent,1);assert.match($('jobs').children[0].children[1].textContent,/Video Editor/);clear()});
check('search by verified skill',()=>{change('q','PyTorch','input');assert.equal($('count').textContent,jobs.filter(j=>j.skills.includes('PyTorch')).length);assert.ok($('count').textContent>0);clear()});
check('search no results and reset',()=>{change('q','nonexistent-zzzz','input');assert.equal($('count').textContent,0);assert.equal($('empty').hidden,false);$('reset-empty').trigger('click');assert.equal($('count').textContent,90)});
check('departments and matching counts',()=>{for(const cat of new Set(jobs.map(j=>j.category))){change('category',cat);assert.equal($('count').textContent,jobs.filter(j=>j.category===cat).length)}clear()});
check('every experience filter',()=>{for(const exp of ['freshers','1-3','3-5','5+','unspecified']){change('experience',exp);assert.equal($('count').textContent,jobs.filter(j=>j.experienceBands.includes(exp)).length)}clear()});
check('freshers filter reports no explicitly eligible roles',()=>{change('experience','freshers');assert.equal($('count').textContent,0);assert.match($('empty-text').textContent,/No verified listings/);clear()});
check('employment filter',()=>{change('employment','Full-time');assert.equal($('count').textContent,90);clear()});
check('combined filters and dynamic counts',()=>{change('category','Software Development');change('experience','5+');change('q','software','input');const expected=jobs.filter(j=>j.category==='Software Development'&&j.experienceBands.includes('5+')&&[j.title,j.category,j.department,j.experience,j.education,j.location,...j.skills].join(' ').toLowerCase().includes('software')).length;assert.equal($('count').textContent,expected);clear()});
check('clear filters restores display and pagination',()=>{assert.equal($('q').value,'');assert.equal($('category').value,'');assert.equal($('experience').value,'');assert.equal($('employment').value,'');assert.equal($('jobs').children.length,18);assert.equal($('count').textContent,90)});
console.log(JSON.stringify({interactionPassed:checks.length,checks},null,2));
