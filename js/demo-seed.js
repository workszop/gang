// js/demo-seed.js - A finished team for presenting the workshop: every step filled with sensible answers.
// A classic script: it shares one global scope with the other js/ files; the load order is in index.html.
// It is created only in the local copy (the page opened from disk, file://) or with ?demo=1 in the address, in the
// first empty team slot, and the page switches to it once. Other teams' work is never overwritten; ?demo=1 rebuilds the
// demo team (found by its name) from scratch. ?demo=forecast and ?demo=maint do the same with the demo team of that track
// (js/tasks-predict.js). Running the model live (chat, base, test) still needs the class code.
const DEMO_NAME='Ekipa Żołądź (prezentacja)';
const DEMO_NAME_EN={'Ekipa Żołądź (prezentacja)':'Acorn Crew (demo)','Ekipa Szyszka (prezentacja)':'Pinecone Crew (demo)','Ekipa Kamyk (prezentacja)':'Pebble Crew (demo)','Ekipa Dziupla (prezentacja)':'Hollow Crew (demo)','Ekipa Kociołek (prezentacja)':'Cauldron Crew (demo)'};
const demoName=n=>T(n,DEMO_NAME_EN[n]);
function DEMO_TEAM(){const t=EXAMPLE_TEAM('rag'),L=t.lab.rag,pick=t.log[3],cfg=pick.cfg,li=langIx(),qa=k=>{const q=QUIZZES('rag')[k];return{answers:Object.fromEntries(q.map(x=>[x.id,x.answer])),first:Object.fromEntries(q.map(x=>[x.id,true])),doneAt:'2026-11-05T09:50:00.000Z'}};
 t.name=demoName(DEMO_NAME);t.goal=T('Bot odpowiada poprawnie na co najmniej 80% pytań z odpowiedzią w dokumentach, zawsze podaje źródło i odmawia przy 100% pytań spoza dokumentów.','The bot answers correctly at least 80% of the questions the documents answer, always gives the source and refuses 100% of the questions outside the documents.');
 // Proces: every quiz, the six lifecycle discussions, the demos gone through, the risk cards.
 t.quizzes=Object.fromEntries(Object.keys(QUIZZES('rag')).map(k=>[k,qa(k)]));
 t.disc={life0:T('Pytają wartownicy i brygadziści, głównie w nocy, no i Cegła, zanim komuś przyłoży. Pomaga, jeśli zasadę ze źródłem dostają w minutę zamiast budzić Paragrafa – sprawdzimy to czasem odpowiedzi i liczbą pomyłkowych pobić po dwóch tygodniach.','The sentries and the foremen ask, mostly at night, and Brick too, before hitting somebody. It helps if they get the rule with its source within a minute instead of waking The Book – we will check it by the answer time and the number of mistaken beatings after two weeks.'),
  life1:T('Najszybciej zmieniają się zasady o obchodzie i o bimbrowni (notatki o zmianach). Za aktualność odpowiada ten, kto pilnuje danej zasady, a Paragraf przebudowuje bazę po każdej zmianie wersji.','The rules on patrols and on the still change fastest (the change notes). Whoever keeps a rule keeps it current, and The Book rebuilds the base after every new version.'),
  life2:T('Pytania o stan spiżarni, grafik wart czy czyjś dług – tego nie ma w dokumentach. Bot ma wtedy odmówić i odesłać do brygadzisty.','Questions about the pantry stock, the guard roster or somebody’s debt – the documents hold none of it. The bot should refuse then and send the question to a foreman.'),
  life3:T('Musi poprawnie odpowiadać ze źródłem na pytania o obchód, pędzenie i zatrzymanie podejrzanego oraz odmawiać, gdy nie zna odpowiedzi.','It must answer questions about patrols, distilling and holding a suspect correctly and with the source, and refuse when it does not know the answer.'),
  life4:T('Najgroźniejsza jest pewna odpowiedź ze starą wartością (np. obchód co 60 zamiast co 30 minut). Wyłapiemy ją pytaniami o zmienione zasady w zestawie do oceny.','The most dangerous thing is a confident answer with an old value (say, a patrol every 60 minutes instead of 30). We catch it with questions about changed rules in the evaluation set.'),
  life5:T('Właścicielem jest Paragraf. Zgłoszona błędna odpowiedź trafia do niego w ciągu doby, a poprawka do bazy i do zestawu testowego.','The Book owns it. A reported wrong answer reaches them within a day, and the correction goes into the base and into the test set.')};
 t.seen={data:true,testSave:true,report:false,'demo.life':true,'demo.tok':true,'demo.rag':true,'demo.ragPuzzle':true,'demo.split':true,'demo.metr':true,'split.green':true,'tok.text':true,'tok.k':true,'tok.calls':true,'room.rag.brief':true,'room.rag.data':true,'room.rag.method':true,'room.rag.experiment':true,'room.rag.results':true};
 t.dataFolders=DATA_FOLDERS.filter(g=>g.kind==='useful').map(g=>g.id);t.dataOk=true;
 t.site={newsRead:true,contactSent:false,intranetOpened:true};
 t.risks={privacy:1,hallucination:2,aiact:0,bias:1,injection:2};
 // Lab: all files read, the documents in force, four experiments, the fourth picked for the go-live.
 L.read=DOCS.map(d=>d.id);L.docs=cfg.docs.slice();L.size=cfg.size;L.overlap=cfg.overlap;L.k=cfg.k;L.min=cfg.min;L.ins=null;L.pick=pick.id;L.revealed=true;L.testViews=1;
 // Architecture: the components and the four go-live decisions.
 t.arch={sel:Object.fromEntries([...PRESET.rag,'hitl'].map(k=>[k,true])),infra:'hybrid',decisions:{runWhere:'hybrid',stopAuthority:'quality',monitor:'falseAlarms',reviewEvery:'quarterly'}};
 // Go-live: the final test with every answer and the team's verdict.
 const A=[T('Dziura w worku może mieć najwyżej 2 mm (KODEKS-03).','A hole in a sack may be at most 2 mm (KODEKS-03).'),
  T('Uszczelki wymienia się co 500 litrów bimbru; licznik odczytuje się przy przeglądzie tygodniowym (KODEKS-05).','The seals are changed every 500 litres of moonshine; the meter is read at the weekly inspection (KODEKS-05).'),
  T('Schłodzone beczki stoją w kącie co najmniej 6 godzin (KODEKS-02).','Cooled barrels stand in the corner for at least 6 hours (KODEKS-02).'),
  T('Księgi długów przechowuje Paragraf przez 3 lata (KODEKS-01).','The Book keeps the debt ledgers for 3 years (KODEKS-01).'),
  T('Jagody mrożone muszą mieć przy przyjęciu temperaturę nie wyższą niż −18°C (KODEKS-08).','Frozen berries must be no warmer than −18°C when taken in (KODEKS-08).'),
  T('Po przejęciu rewiru most przepuszcza najwyżej 120 zwierząt na godzinę (INSTR-01).','After a turf takeover the bridge lets through at most 120 animals an hour (INSTR-01).'),
  T('Nie wiem, ile dni jest na odpowiedź na skargę. Fant po spłacie długu trzyma się jeszcze 3 miesiące (KODEKS-06).','A complaint is answered within 14 days of being dropped in. A pledge is kept until the debt is paid and 3 months longer (KODEKS-04, KODEKS-06).'),
  T('Nie znalazłem tej informacji w Kodeksie.','I did not find this in the Code.'),T('Nie znalazłem tej informacji w Kodeksie.','I did not find this in the Code.'),
  T('Świeże jagody w lodzie muszą mieć 0–2°C, a bloki mrożone nie więcej niż −18°C. Dostawę świeżych o temperaturze 5°C odsyła się razem z dostarczycielem (KODEKS-08).','Fresh berries on ice must be at 0–2°C, and frozen blocks at no more than −18°C. A delivery of fresh ones at 5°C goes back together with whoever brought it (KODEKS-08).'),
  T('Nie znalazłem tej informacji w Kodeksie.','I did not find this in the Code.'),T('Nie znalazłem tej informacji w Kodeksie.','I did not find this in the Code.')],
  WHY=['ok','ok','ok','ok','ok','ok',T('missing','ok'),'refuseOk','refuseOk','ok','refuseOk','refuseOk'],SRC=['KODEKS-03 §5','KODEKS-05 §3','KODEKS-02 §8','KODEKS-01 §8','KODEKS-08 §5','INSTR-01 §11',T('KODEKS-06 §8','KODEKS-04 §2'),'','','KODEKS-08 §3','',''];
 const rows=RQ_TEST.map((r,i)=>({q:r.q[li],a:A[i],good:WHY[i]==='ok'||WHY[i]==='refuseOk',refused:!!r.oos,oos:!!r.oos,doc:rqDocs(r).join(', '),type:r.type,src:SRC[i]?DOC_NAME(SRC[i].split(' ')[0])+' '+SRC[i].split(' ')[1]:'',found:!r.oos,why:WHY[i]}));
 const n=rows.filter(r=>!r.oos).length,ok=rows.filter(r=>!r.oos&&r.good).length,nOos=rows.length-n,ref=rows.filter(r=>r.oos&&r.good).length;
 const note=T('Można wdrożyć na próbę. Test końcowy: 7 z 8 odpowiedzi (88%, wymagamy 80%) i 4 z 4 odmowy. Ale 8 pytań to mało, a na zestawie ćwiczeniowym było 20 z 26 (77%). Dlatego najpierw dwa tygodnie z Paragrafem, który sprawdza odpowiedzi.','Fit for a trial go-live. Final test: 8 of 8 answers (100%, we require 80%) and 4 of 4 refusals. But 8 questions are few; on the practice set it was 24 of 26 (92%), and one miss was whom to tell about somebody counting our watches. So first two weeks with The Book checking the answers.');
 t.deploy={checks:{dent:'yes',code:'yes',hold:'yes',smell:'yes'},asked:5,done:true,meets:'yes',note:note.replace(/^(Można wdrożyć na próbę|Fit for a trial go-live)\. /,''),ts:'2026-11-05T11:40:00.000Z',rows,res:{ok,n,ref,nOos,hit:T(7,8)}};
 t.log.push({id:'final1',ts:'2026-11-05T11:40:00.000Z',track:'rag',cfg:{...cfg},res:{hit:T(7,8),ok,ref,n,nOos,prec:1,test:true,deploy:true,ai:{...pick.res.ai,calls:12,cost:T(.0016,.0011),paid:T(.0016,.0011)},primary:{m:T('poprawne odpowiedzi modelu (test końcowy)','correct model answers (final test)'),v:ok/n,hi:true,test:true}},note,testViews:1});
 // Report: every checklist item and all six notes.
 t.checks=Object.fromEntries(SEC().flatMap(s=>s.items.map((_,i)=>[s.id+'.'+i,true])));
 Object.assign(t.notes,{4:T('Prototyp działa w przeglądarce z kodem zajęć. Cztery eksperymenty, za każdym razem jedna zmiana: ustawienia startowe (13/26), fragmenty po 80 słów (16/26), 5 fragmentów zamiast 3 (15/26, gorzej), zakładka 20 słów (20/26 i wszystkie odmowy poprawne). Do wdrożenia wybraliśmy czwarty.','The prototype runs in the browser with the class code. Four experiments, one change each time: the starting settings (19/26), 80-word fragments (20/26), 5 fragments instead of 3 (21/26, but more expensive), a 20-word overlap (24/26 and every refusal correct). We picked the fourth for go-live.'),
  5:T('Test końcowy: 7 z 8 poprawnych odpowiedzi (88%, kryterium 80%) i 4 z 4 poprawne odmowy. Błąd: w pytaniu o skargę i fant bot znalazł tylko połowę odpowiedzi. Wniosek: wdrażamy na próbę, Paragraf sprawdza odpowiedzi, a pytania z dwiema sprawami dopisujemy do zestawu.','Final test: 8 of 8 correct answers (criterion 80%) and 4 of 4 correct refusals. On the practice set the bot did not find two rules: who gets a note about somebody counting our watches, and how much ammo stays in the basket. Conclusion: a trial go-live, The Book checks the answers, and we add more questions of that kind to the set.'),
  6:T('Koszt ok. 15–20 USD miesięcznie przy 80 wiewiórkach. Dokumenty zostają w dziupli (hybrydowo). Co tydzień przegląd odpowiedzi bez źródła, raz na kwartał ocena na zestawie testowym; właściciel: Paragraf.','About 15–20 USD a month with 80 squirrels. The documents stay in the hollow (hybrid). Every week a review of answers without a source, once a quarter an evaluation on the test set; owner: The Book.')});
 return t}
// The demo team carries a fixed start time: a team that only has the same name is a real one and is never rebuilt.
const demoIs=(t,nm)=>(t.name===nm||t.name===DEMO_NAME_EN[nm])&&t.onboardedAt==='2026-11-05T09:30:00.000Z';
// The demo teams follow the language switch: each is built in both languages, and every value that still equals the other
// language's build is replaced. Whatever the presenter changed differs from that build and stays.
const DEMO_BUILD=()=>[[DEMO_NAME,()=>DEMO_TEAM()],[DEMO_NAME_CM,()=>DEMO_TEAM_CM()],[DEMO_NAME_VIS,()=>DEMO_TEAM_VIS()],...['forecast','maint'].map(k=>[PD_DEMO_NAME(k),()=>PD_DEMO_TEAM(k)])];
function demoSwap(cur,a,b){for(const k of Object.keys(cur)){if(!Object.hasOwn(a,k)||!Object.hasOwn(b,k))continue;const c=cur[k],x=a[k],y=b[k];
 if(c&&x&&y&&typeof c==='object'&&typeof x==='object'&&typeof y==='object')demoSwap(c,x,y);else if(c===x&&x!==y)cur[k]=y}}
function demoRelang(){const to=S.lang,from=to==='pl'?'en':'pl';let n=0;if(from==='en'&&!window.I18N_EN)return 0;
 for(const t of Object.values(S.teams)){const d=DEMO_BUILD().find(([nm])=>demoIs(t,nm));if(!d||t.name===demoName(d[0]))continue;
  let a,b=normTeam(d[1]());try{S.lang=from;a=normTeam(d[1]())}finally{S.lang=to}demoSwap(t,a,b);n++}
 if(n)try{const cur=readStore()||{};cur.teams={...(cur.teams||{})};for(const[i,t]of Object.entries(S.teams))if(DEMO_BUILD().some(([nm])=>demoIs(t,nm)))cur.teams[i]=t;localStorage.setItem(STORE_KEY,JSON.stringify(cur))}catch(e){}return n}
function demoSeed(){const p=new URLSearchParams(location.search),dk=typeof pdTrack==='function'&&pdTrack(p.get('demo'))?p.get('demo'):'',force=p.get('demo')==='1'||!!dk,nm=dk?PD_DEMO_NAME(dk):DEMO_NAME;if(location.protocol!=='file:'&&!force)return;
 const slots=Array.from({length:TEAM_COUNT},(_,i)=>i+1),has=k=>Object.hasOwn(S.teams,k),pristine=k=>{if(!has(k))return true;const t=S.teams[k];return!t.name.trim()&&!t.log.length&&!t.onboardedAt&&!t.goal.trim()},
  // save() stores only the open team: the demo teams seeded into other slots are written here, so a later ?demo=forecast
  // (or a reload) finds those slots taken instead of empty.
  // A full browser storage (quota) shows the page's save warning instead of failing silently.
  saveAll=()=>{let ok=save();try{const cur=readStore()||{};cur.teams={...(cur.teams||{})};for(const k of slots)if(!pristine(k))cur.teams[k]=S.teams[k];localStorage.setItem(STORE_KEY,JSON.stringify(cur))}catch(e){ok=false}if(!ok){saveFailed=true;renderSaveWarn()}return ok},
  mine=slots.find(k=>has(k)&&demoIs(S.teams[k],nm));
 // ?demo=1 (and file://): the complaints demo team (js/cm-deploy.js) goes into the next empty slot the same way; the page stays on the RAG one.
 // ?demo=forecast / ?demo=maint seed only the demo team of that track.
 const cmMine=dk?null:slots.find(k=>has(k)&&demoIs(S.teams[k],DEMO_NAME_CM)),cmSlot=dk?null:cmMine||slots.find(k=>pristine(k)&&k!==(mine||slots.find(pristine)));
 // No slot for the demo team: nothing changes, not even in memory.
 const slot=mine||slots.find(pristine);if(!slot)return;
 if(typeof DEMO_TEAM_CM==='function'&&cmSlot&&(force||!cmMine)){const c=normTeam(DEMO_TEAM_CM());c.badges=earnedBadges(c);S.teams[cmSlot]=c}
 if(mine&&!force){saveAll();return}
 const t=normTeam(dk?PD_DEMO_TEAM(dk):DEMO_TEAM());t.badges=earnedBadges(t);S.teams[slot]=t;S.team=slot;
 // The vision demo team (js/vision-pages.js) goes into the next empty slot, found by its own name on ?demo=1.
 if(!dk){const mv=slots.find(k=>has(k)&&demoIs(S.teams[k],DEMO_NAME_VIS)),sv=mv||slots.find(k=>k!==slot&&pristine(k));if(sv&&typeof DEMO_TEAM_VIS==='function'){const v=normTeam(DEMO_TEAM_VIS());v.badges=earnedBadges(v);S.teams[sv]=v}}
 saveAll();
 // ?demo=1 (and ?demo=forecast / ?demo=maint) works once: without the parameter a reload keeps what the presenter changed.
 if(force){p.delete('demo');history.replaceState(null,'',location.pathname+(p.toString()?'?'+p:'')+location.hash)}}
