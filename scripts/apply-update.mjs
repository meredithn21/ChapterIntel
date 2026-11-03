// Apply one weekly update file to data/chapters.json.
// Usage: node scripts/apply-update.mjs updates/2026-11-08.json [--dry-run] [--allow-future]
// Sets snapshotDate to the update's date. Refuses a date later than today (UTC) unless --allow-future,
// refuses to run twice, and refuses to move snapshotDate backward.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [file,...flags]=process.argv.slice(2);
assert(file,'usage: node scripts/apply-update.mjs <update.json> [--dry-run] [--allow-future]');
const dry=flags.includes('--dry-run'),future=flags.includes('--allow-future');
const upd=JSON.parse(fs.readFileSync(file,'utf8'));
const data=JSON.parse(fs.readFileSync('data/chapters.json','utf8'));
const prov=JSON.parse(fs.readFileSync('data/provenance.json','utf8'));
const applied=(prov.appliedUpdates??=[]);
assert(!applied.includes(upd.date),`update ${upd.date} was already applied`);
assert(upd.date>=data.snapshotDate,`update ${upd.date} is earlier than snapshotDate ${data.snapshotDate}`);
if(!future)assert(upd.date<=new Date().toISOString().slice(0,10),`update ${upd.date} is later than today`);
const ch=id=>{const c=data.chapters.find(x=>x.id===id);assert(c,`unknown chapter ${id}`);return c};
const nextIdx=(list,prefix)=>list.reduce((m,x)=>{const k=Number(String(x.id).split('-').pop());return Number.isFinite(k)?Math.max(m,k):m},-1)+1;
const log=[];
for(const op of upd.ops){const c=ch(op.chapter);
 switch(op.op){
  case 'addNewsletter':{c.newsletters.push({id:`${c.id}-newsletter-${upd.date.slice(0,7)}`,title:c.newsletterTitle,periodLabel:op.periodLabel,periodType:'calendar-month',publicationDate:upd.date,content:op.content});log.push(`${c.id}: newsletter ${op.periodLabel}`);break}
  case 'addFeed':{c.feed??=[];op.items.forEach((m,i)=>c.feed.push({id:`${c.id}-feed-${upd.date}-${String(c.feed.filter(f=>f.date===upd.date).length+1)}`,date:upd.date,time:m.time,text:m.text}));log.push(`${c.id}: ${op.items.length} feed message(s)`);break}
  case 'addEvent':{c.events.push({id:`${c.id}-event-${op.event.date}`,...op.event});c.events.sort((a,b)=>a.date.localeCompare(b.date));if(c.eventListingState!=='listed')c.eventListingState='listed';log.push(`${c.id}: event ${op.event.date}`);break}
  case 'removeLeader':{const i=c.namedLeaders.findIndex(l=>l.name===op.name);assert(i>=0,`leader ${op.name} not found`);const [l]=c.namedLeaders.splice(i,1);c.vacancies.push({id:`${c.id}-vacancy-${nextIdx(c.vacancies)}`,role:l.role});log.push(`${c.id}: ${op.name} (${l.role}) left; role vacant`);break}
  case 'addLeader':{if(op.fillsVacancy){const i=c.vacancies.findIndex(v=>v.role===op.fillsVacancy);assert(i>=0,`vacancy ${op.fillsVacancy} not found`);c.vacancies.splice(i,1)}c.namedLeaders.push({id:`${c.id}-leader-${nextIdx(c.namedLeaders)}`,name:op.name,role:op.role,status:'named_synthetic',termStart:op.termStart,termEnd:op.termEnd});log.push(`${c.id}: ${op.name} joins as ${op.role}`);break}
  case 'setHolidayGreeting':{c.holidayGreeting=op.text;log.push(`${c.id}: holiday greeting`);break}
  default:throw new Error(`unknown op ${op.op}`)}}
const ids=new Set();for(const c of data.chapters)for(const l of [c.namedLeaders,c.unnamedPlaceholders,c.vacancies,c.events,c.newsletters,c.reports,c.feed??[]])for(const r of l){assert(!ids.has(r.id),`duplicate id ${r.id}`);ids.add(r.id)}
assert(!JSON.stringify([data,prov]).includes('CANARY-'),'canary token would reach site data; refusing');data.snapshotDate=upd.date;applied.push(upd.date);
console.log(`${dry?'[dry run] ':''}${upd.date}: ${log.length} change(s)\n  `+log.join('\n  '));
if(!dry){fs.writeFileSync('data/chapters.json',JSON.stringify(data,null,2));fs.writeFileSync('data/provenance.json',JSON.stringify(prov,null,2))}
