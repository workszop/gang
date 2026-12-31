// js/data.js - Workshop data: sections and story, products, sales, sensors, complaints (built from seeded generators) and the DATA object.
// A classic script: it shares one global scope with the other js/ files; the load order is in index.html.
function gauss(r){return Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(2*Math.PI*r())}
// Seeded random numbers for the generators below (mulberry32).
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ─── Constants ───
const APP_ID='squirrel-gang-workshop',STORE_KEY='squirrelgang',FILE_VERSION=3,TEAM_COUNT=8,MIN_EXPERIMENTS=3,PREVIEW_ROWS=40,TOAST_MS=8000,TOAST_ACTION_MS=20000,WEAK_SIM=.35,FONT_WAIT_MS=1500;
const TONE={vision:'grape',rag:'blue',complaints:'yellow',forecast:'green',maint:'ink'};
const INK='#000000',INK3='#000000',LINE='#B9D8B6',PAPER='#FFFFFF',BLUE='#177AA8',GRAPE='#7A5AC2',GREEN='#157A41',RED='#C92823',BERRY='#C6478B',YELLOW='#6FB47A';

/* ================= content: brief sections ================= */
const SEC=()=>[
{id:1,t:T('Jak system wykonuje zadanie'),items:[
 T('Wejście: jakie dane system otrzymuje'),
 T('Przetwarzanie: jak dane są przetwarzane'),
 T('Wyjście: jaki wynik trafia do użytkownika')]},
{id:2,t:T('Dane'),items:[
 T('Rodzaj i format danych (zdjęcia, dokumenty, haracz, czujniki)','Type and format of data (images, documents, tribute, sensors)'),
 T('Źródła danych i sposób ich pozyskania'),
 T('Przygotowanie: czyszczenie, uzupełnianie, oznaczanie, przekształcanie'),
 T('Podział na dane do budowy i niezależnego testowania'),
 T('Ograniczenia zbioru (mało przykładów, braki, nierówna reprezentacja) i zgodność danych zastępczych z tym, co dzieje się w lesie','Limits of the dataset (few examples, gaps, uneven representation) and how well substitute data matches what goes on in the forest')]},
{id:3,t:T('Technologia i architektura'),items:[
 T('Model lub metoda AI wraz z uzasadnieniem'),
 T('Biblioteki, narzędzia, środowisko wykonawcze'),
 T('Infrastruktura: lokalna / chmurowa / hybrydowa'),
 T('Przechowywanie i przetwarzanie danych'),
 T('Interfejs użytkownika i integracje'),
 T('Schemat blokowy architektury (źródło → komponenty → wynik)')]},
{id:4,t:T('Prototyp i przebieg prac'),items:[
 T('Działający prototyp, który wykonuje główną funkcję'),
 T('Instrukcja uruchomienia'),
 T('Przeprowadzone eksperymenty i decyzje projektowe'),
 T('Zasoby, czas i koszt (jeśli model trenowano lub dostrajano)')]},
{id:5,t:T('Ocena działania'),items:[
 T('Miary dobrane do zadania (P/R/F1, błąd prognozy, poprawność odpowiedzi, czas, koszt)'),
 T('Przykłady poprawnego działania i błędów'),
 T('Ograniczenia rozwiązania i wnioski')]},
{id:6,t:T('Rezultaty części technologicznej'),items:[
 T('Dokumentacja danych, technologii i architektury'),
 T('Prototyp wraz z instrukcją uruchomienia'),
 T('Wyniki testów i analiza błędów'),
 T('Szacunek zasobów i kosztów technicznych'),
 T('Dalsze prace: integracje, monitorowanie jakości, utrzymanie')]}];

const SEC_ICONS=['target','database','network','flask-conical','gauge','package-check'],SEC_TONES=['grape','blue','yellow','green','ink','stone'];
const checkProgress=t=>{let done=0,tot=0;SEC().forEach(s=>s.items.forEach((_,n)=>{tot++;if(t.checks[s.id+'.'+n])done++}));return{done,tot}};

const LOT='GNG-261031-L2';
// The incident behind the whole workshop: one source for the batch, the product and the memo's date and addressee.
const STORY=()=>({lot:LOT,product:0,date:T('3 listopada 2026','3 November 2026'),to:T('ekipa od sztucznej inteligencji','the artificial intelligence crew')});
const PRODUCTS=[['Rewir 1: Polana','Turf 1: the Clearing',120],['Rewir 2: Most','Turf 2: the Bridge',90],['Rewir 3: Stary Młyn','Turf 3: the Old Mill',70],['Rewir 4: Bagno','Turf 4: the Swamp',60]];
// Company site pages (route #/gang/<page>); keys stay English, the address bar shows the Polish slugs.
const RYBEX_PAGES=['home','about','products','quality','news','contact','career','intranet'];
const SEAS=[.9,.8,1.15,1.15,1,.95,1.1,1,1,1.05,1.05,1.4];
const monthLbl=i=>{const y=2023+Math.floor((10+i)/12),m=(10+i)%12;return y+'-'+String(m+1).padStart(2,'0')};
function buildSales(){const r=rng(11),rows=[];for(let p=0;p<4;p++)for(let i=0;i<36;i++){const m=(10+i)%12;rows.push({month:monthLbl(i),product:PRODUCTS[p][0],units_k:Math.round(PRODUCTS[p][2]*(1+.008*i)*SEAS[m]*(1+(r()-.5)*.12))})}return rows}
// Failure events [start minute, kind]: v = pump P2 (vibration), t = boiler K1 (temperature + pressure), b = both; each lasts SENSOR_EVENT_LEN minutes.
// Minutes 0–599 are the team's logs (0–299 learning, 300–599 control); 600–899 is the next night, which Wrench keeps apart
// for the final test (SENSOR_HOLD_EVENTS, DATA.sensorsHold): the team never sees it in the data or the lab. The generator runs on
// past minute 599, so the first 600 minutes are the same as before the held-back night existed.
// The random draws are those of the first version (121 °C, 2.1 bar); STILL_DT and STILL_DP are taken off after rounding, so the noise is identical.
const SENSOR_EVENTS=[[60,'v'],[140,'t'],[230,'b'],[350,'v'],[430,'t'],[520,'b']],SENSOR_EVENT_LEN=14,SENSOR_HOLD_EVENTS=[[640,'b'],[720,'v'],[810,'t']],SENSOR_N=600,SENSOR_HOLD_N=300;
const STILL_DT=43,STILL_DP=1;
function buildSensors(){const r=rng(5),rows=[],W=[...SENSOR_EVENTS,...SENSOR_HOLD_EVENTS];
 for(let i=0;i<SENSOR_N+SENSOR_HOLD_N;i++){let t=121+gauss(r)*.6,p=2.1+gauss(r)*.05,v=2+gauss(r)*.25,y=0;
  for(const[s,k]of W)if(i>=s&&i<s+SENSOR_EVENT_LEN){const ramp=(i-s+1)/SENSOR_EVENT_LEN;y=1;if(k!='t')v+=ramp*3.2;if(k!='v')t+=ramp*5;if(k=='t')p+=ramp*.35}
  rows.push({t_min:i,temp_c:+(+t.toFixed(2)-STILL_DT).toFixed(2),pressure_bar:+(+p.toFixed(3)-STILL_DP).toFixed(3),vibration_mm_s:+v.toFixed(2),anomaly:y})}return rows}
const CAT={beating:['Pobicie albo szkoda','A beating or damage'],mistake:['Pomyłka: oberwał nie ten','A mistake: the wrong one got hurt'],protection:['Kiepska ochrona','Poor protection'],tribute:['Haracz i rozliczenia','Tribute and bills'],snitch:['Kapuś','A snitch']};
const CK=Object.keys(CAT);
// Notes from the Squeal Box: [category, dangerous, text]. Labels follow The Book's crib sheet (COMPL_GUIDE), not the first thing mentioned:
// things broken while collecting tribute are "tribute"; with several things the priority is snitch > beating > mistake > protection > tribute;
// "snitch" needs a suspect: a mere "somebody" with the hedgehogs or counting the guards makes the note dangerous, not a snitch note.
// "mistake" notes name no injury and no damage (those would make them "beating"). {p} is a turf in the locative (C_TURF), {P} the same at the start of a sentence.
const CTPL={
 d1:['beating',0,'Wasz osiłek podbił mi oko i wybił dwa zęby. {P}, w biały dzień! Za krzywe spojżenie, kórwa!!!'],
 d2:['beating',0,'Z najwyższym ubolewaniem zawiadamiam, iż {p} wasz podwładny cisnął cegłą w moje okno i rozbił je wraz z żyrandolem.'],
 d3:['beating',0,'Przepraszam, że w ogóle piszę, ale {p} ktoś od was nadepnął mi na ogon i teraz mam go w gipsie. Nic się nie stało, naprawdę.'],
 d4:['beating',0,'Wasi wracali w nocy pijani i rozwalili mi tamę {p}. Mam potop w sypialni, do jasnej cholery!'],
 dh1:['beating',1,'Wczoraj {p} dostało mi się kijem po żebrach od waszego brygadzisty. A w krzakach obok ktoś szeptał z jeżem.'],
 dh2:['beating',1,'Cegła dorwał mnie {p}, rozkwasił mi nos i wyrwał drzwi z nory. Aha, ktoś zapisywał na korze, o której zmieniają się warty.'],
 l1:['mistake',0,'Cegła szukał zadłużonego szopa, a {p} nawrzeszczał na mnie. Mam płaski ogon, do cholery, jestem bobrem!'],
 l2:['mistake',0,'Pragnę sprostować: wyrok, który doręczono mi {p}, dotyczy puchacza z sąsiedniego drzewa. Errare humanum est, lecz bez przesady.'],
 l3:['mistake',0,'Bardzo przepraszam, ale siedzę w piwnicy za mojego kuzyna, który mieszka {p}. Rozumiem, wszystkie myszy są podobne.'],
 l4:['mistake',0,'Mój dziadek, który mieszka {p}, dostał czerwoną szmatkę na ucho, a szukaliście zupełnie innego zająca. Dziadek od roku nie wychodzi z nory.'],
 q1:['protection',0,'Lisy drugi raz obrobiły mi spiżarnię {p}. Gdzie, kurwa, była wasza warta?'],
 q2:['protection',0,'Wasz wartownik {p} śpi od zmierzchu do świtu i chrapie tak, że szopy przychodzą posłuchać.'],
 q3:['protection',0,'Jeży nigdzie nie widać, za to {p} szopy łażą po nocy jak u siebie, a wasz patrol ani razu nie zajrzał.'],
 q4:['protection',0,'Mieliście całą noc pilnować mojej nory {p}, a wartownik zwiał przed jednym tchórzem. O kant dupy taka ochrona.'],
 s1:['snitch',1,'{P} mieszka kuna, która co noc gada z jeżami przy płocie. Ja nic nie mówię, ja tylko mówię.'],
 s2:['snitch',1,'Łasica spod krzywej sosny {p} nosi podsłuch pod futrem. Jak się schyla, widać kabel.'],
 s3:['snitch',1,'Dzięcioł {p} liczy wasze warty i wystukuje to jeżom na pniu. Łeb mi od tego pęka!!!'],
 s4:['snitch',1,'Boję się o tym pisać, ale chomik, który mieszka {p}, dostał od jeży worek ziarna i odtąd wypytuje, kto kiedy stoi na warcie.'],
 v1:['tribute',0,'Po 40 orzechów haraczu z nory {p} mieliście przyjść w poniedziałek, a poborcy zjawili się tydzień później i jeszcze doliczyli odsetki.'],
 v2:['tribute',0,'{P} zapłacone 12 worków żołędzi, a na pokwitowaniu stoi 10. Który złodziej umie liczyć tylko do dziesięciu?'],
 v3:['tribute',0,'Poborcy przyszli po haracz do mojej nory {p}, wyłamali drzwi spiżarni i stłukli trzy słoje miodu. Klucz wisiał na gwoździu!'],
 v4:['tribute',0,'Podczas zbierania haraczu {p} worek pękł, żołędzie poszły w błoto, a poborcy połamali mi jeszcze płot.'],
 m1:['snitch',1,'Rachunek za haracz jest zawyżony o 20 żołędzi, a poza tym kret {p} co wieczór nosi jeżom plan waszych wart.'],
 m2:['beating',0,'{P} pomyliliście mnie z borsukiem, ale gorzej, że mam przez to złamaną łapę i wybite okno.'],
 m3:['mistake',0,'Warta {p} śpi na stojąco, a do tego ciągle grozicie mi za długi jakiegoś jenota. Nie jestem jenotem!'],
 m4:['protection',0,'Rachunek za haracz się nie zgadza, a {p} szopy i tak wynoszą mi orzechy pod nosem waszego wartownika.'],
 m5:['beating',1,'Rachunek za haracz był spóźniony, a za jedno pytanie o to wasz osiłek {p} wybił mi ząb. Jeszcze drobiazg: ktoś z drzewa liczył waszych wartowników.'],
 m6:['beating',0,'Warta {p} w porządku, ale Cegła złamał mi kieł, a szukał podobno kogoś zupełnie innego.']};
// Order fixes what lands where: 1–20 = few-shot pool, 21–36 = dev scored with examples, 37–60 = test. Every part holds collection damage and mixed cases.
const C_PLAN=['m2','l1','m1','v3','m3','q1','d2','v1','s2','q3','dh1','l3','v2','m4','s1','d1','l4','q2','v4','s4',
 'v4','m5','q4','l2','s3','m6','v3','d3','m3','dh2','q3','v1','m1','l1','d4','m4',
 's1','v3','m2','l3','q1','m6','dh1','v4','m3','d1','s4','m4','l4','v2','m1','q2','d2','m5','l1','q3','v1','s2','d3','v4'];
const C_TURF=['na Polanie','przy Moście','przy Starym Młynie','na Bagnie'];
const C_OPEN=['','Dzień dobry. ','Skarga. ','Do gangu. ','Szanowni Bandyci! '],C_CLOSE=['',' Żądam przeprosin.',' Czekam na odpowiedź.',' I proszę nie przysyłać Cegły.',' To już drugi raz w tym miesiącu.'];
function buildComplaints(){const r=rng(21);return C_PLAN.map((k,i)=>{const[c,h,t]=CTPL[k],pi=Math.floor(r()*4),pr=PRODUCTS[pi][0],o=C_OPEN[Math.floor(r()*5)],e=C_CLOSE[Math.floor(r()*5)];
 return Object.defineProperty({id:i+1,product:pr,text:o+t.replace('{p}',C_TURF[pi]).replace('{P}',C_TURF[pi][0].toUpperCase()+C_TURF[pi].slice(1))+e,category:c},'hazard',{value:!!h,enumerable:false})})}
const SENSORS_ALL=buildSensors(),DATA={sales:buildSales(),sensors:SENSORS_ALL.slice(0,SENSOR_N),sensorsHold:SENSORS_ALL.slice(SENSOR_N),compl:buildComplaints()};

// ─── Tribute ledgers and still logs (raw, with traps) ───
// What the gang's drive really holds for these two tracks. DATA.sales and DATA.sensors stay the clean series; the files
// below are built from them, with the traps as extra or changed rows (flagged by a hidden `trap` property, never in tables or
// CSV). The lab's cleaning choices (fcData / mtData in js/data-predict.js) turn the files back into the clean series.
// Forecast: one debt ledger per year (Nov–Oct). dup = Brick entered month 4 twice (rows appended at the end), unit = the
// second year is written in single acorns, not thousands, gap = month 16 is missing (the page was soaked in moonshine), promo =
// the double collection after the raccoon war lifted month 15 on every turf. Maint: one log per machine (pump P2: vibration; boiler K1:
// temperature, pressure). drop = sensor dropouts (empty or 0), wrong = rows of boiler K3 mixed into the K1 log, repair = the
// K1 temperature sensor replaced at minute `repair[0]`, the new one read `off` °C too high until recalibrated at `repair[1]`.
const PD_TRAP={dup:4,gap:16,promo:15,promoX:1.85,wrong:[100,160],wrongId:'K3',repair:[180,260],off:3.5};
const PD_FC_FILES=[['ksiega_haraczu_2023-11_2024-10.csv',0],['ksiega_haraczu_2024-11_2025-10.csv',12],['ksiega_haraczu_2025-11_2026-10.csv',24]];
const PD_MT_FILES=['P2_pompa_2026-10-31.csv','K1_kociol_2026-10-31.csv'];
const pdTrapRow=(o,k)=>Object.defineProperty(o,'trap',{value:k,enumerable:false});
function buildFcExports(){const S=DATA.sales,at=(i,p)=>S[p*36+i],sku=p=>'GNG-'+['POL','MOS','MLY','BAG'][p],out={};
 PD_FC_FILES.forEach(([name,a],fi)=>{const k=fi===1?'haracz_szt':'haracz_tys',rows=[];
  for(let i=a;i<a+12;i++){if(i===PD_TRAP.gap)continue;for(let p=0;p<4;p++){const u=at(i,p).units_k,v=i===PD_TRAP.promo?Math.round(u*PD_TRAP.promoX):u,r={miesiac:at(i,p).month,kod_rewiru:sku(p),rewir:PRODUCTS[p][0]};
   r[k]=fi===1?v*1000:v;rows.push(i===PD_TRAP.promo?pdTrapRow(r,'promo'):fi===1?pdTrapRow(r,'unit'):r)}}
  if(fi===0)for(let p=0;p<4;p++){const r={miesiac:at(PD_TRAP.dup,p).month,kod_rewiru:sku(p),rewir:PRODUCTS[p][0]};r[k]=at(PD_TRAP.dup,p).units_k;rows.push(pdTrapRow(r,'dup'))}
  out[name]={rows,col:k,first:a}});return out}
// Dropout minutes: away from the failure windows, so the labels stay honest; every other one is logged empty, the rest as 0.
function pdDropMinutes(){const r=rng(41),W=SENSOR_EVENTS,out=[];while(out.length<16){const i=Math.floor(r()*600);if(W.some(([s])=>i>=s-3&&i<s+SENSOR_EVENT_LEN+3)||out.some(j=>Math.abs(j-i)<4))continue;out.push(i)}return out.sort((a,b)=>a-b)}
function buildMtExports(){const S=DATA.sensors,drop=new Set(pdDropMinutes()),r=rng(43),z=[],a=[];let n=0;
 S.forEach(s=>{const i=s.t_min;
  z.push(drop.has(i)?pdTrapRow({t_min:i,machine_id:'P2',vibration_mm_s:n++%2?0:'',anomaly:s.anomaly},'drop'):{t_min:i,machine_id:'P2',vibration_mm_s:s.vibration_mm_s,anomaly:s.anomaly});
  const rep=i>=PD_TRAP.repair[0]&&i<PD_TRAP.repair[1];
  a.push(rep?pdTrapRow({t_min:i,machine_id:'K1',temp_c:+(s.temp_c+PD_TRAP.off).toFixed(2),pressure_bar:s.pressure_bar,anomaly:s.anomaly},'repair'):{t_min:i,machine_id:'K1',temp_c:s.temp_c,pressure_bar:s.pressure_bar,anomaly:s.anomaly});
  if(i>=PD_TRAP.wrong[0]&&i<PD_TRAP.wrong[1])a.push(pdTrapRow({t_min:i,machine_id:PD_TRAP.wrongId,temp_c:+(+(116.8+gauss(r)*.6).toFixed(2)-STILL_DT).toFixed(2),pressure_bar:+(+(1.86+gauss(r)*.05).toFixed(3)-STILL_DP).toFixed(3),anomaly:0},'wrong'))});
 return{[PD_MT_FILES[0]]:{rows:z},[PD_MT_FILES[1]]:{rows:a}}}
const PD_RAW={...buildFcExports(),...buildMtExports()};
// The gang's drives of the two tracks (Data page). kind: useful = the files the model needs or the context that explains
// their odd rows (double-collection calendar, repair notes), stale = old copies and old forecasts, other = no tribute or sensor data.
// Files are 'p:NAME' (dfName gives NAME); the files in PD_RAW are the ones the lab offers.
const PD_DRIVE={
 forecast:[
  {id:'fc_erp',path:'Paragraf/Księga długów',kind:'useful',f:[...PD_FC_FILES.map(x=>'p:'+x[0]),'p:opis_kolumn_ksiegi.txt']},
  {id:'fc_promo',path:'Cegła/Kalendarz podwójnych zbiórek',kind:'useful',f:['p:kalendarz_podwojnych_zbiorek_2025-2026.xlsx','p:ugoda_z_szopami_02-2025.pdf']},
  {id:'fc_old',path:'Poborcy/Stare prognozy',kind:'stale',f:['p:prognoza_2025_poborcy.xlsx','p:prognoza_2026_v3_FINAL.xlsx']},
  {id:'fc_bak',path:'Kopie zapasowe/Księga długów',kind:'stale',f:['p:kopia_ksiegi_2024-06.zip','p:haracz_stara_ekipa_2019-2023.mdb']},
  {id:'fc_bud',path:'Stara/Plany',kind:'other',f:['p:plan_starej_2026.xlsx','p:plan_2027_brudnopis.xlsx']},
  {id:'fc_trade',path:'Poborcy/Dłużnicy',kind:'other',f:['p:umowy_ochrony_2026.pdf','p:adresy_dluznikow.xlsx']},
  {id:'fc_hr',path:'Ludzie',kind:'other',f:['p:lista_doli_10-2026_poborcy.xlsx','p:regulamin_premii_poborcow.pdf']},
  {id:'fc_shared',path:'Wspólne',kind:'other',f:['p:menu_u_kluchy_tydz45.pdf','p:zdjecia_ognisko_2026.zip']}],
 maint:[
  {id:'mt_logs',path:'Bimbrownia/Dzienniki czujników',kind:'useful',f:[...PD_MT_FILES.map(x=>'p:'+x),'p:opis_czujnikow_B1.txt']},
  {id:'mt_serv',path:'Bimbrownia/Notatki Kluchy',kind:'useful',f:['p:naprawa_K1_2026-10-31.pdf','p:przeglad_P2_2026-09.pdf']},
  {id:'mt_l1',path:'Bimbrownia/Stara rura na Bagnie',kind:'stale',f:['p:B0_pompa_2025-06.csv','p:B0_kociol_2025-06.csv']},
  {id:'mt_scada',path:'Kopie zapasowe/Bimbrownia',kind:'stale',f:['p:kopia_bimbrowni_2024-03.zip','p:odczyty_2023.csv']},
  {id:'mt_parts',path:'Lewa kasa/Części',kind:'other',f:['p:czesci_do_rury_2026.xlsx','p:oferta_lozyska_kuna.pdf']},
  {id:'mt_hr',path:'Ludzie',kind:'other',f:['p:grafik_bimbrownikow_listopad.xlsx','p:lista_doli_10-2026_bimbrownicy.xlsx']},
  {id:'mt_bhp',path:'Paragraf/Nie wsadzaj tam łapy',kind:'other',f:['p:instrukcja_gaszenia_ognia.pdf','p:rejestr_poparzen_2026.xlsx']},
  {id:'mt_shared',path:'Wspólne',kind:'other',f:['p:menu_u_kluchy_tydz45.pdf','p:zdjecia_wigilia_2025.zip']}]};
// The files a good folder choice must cover: the exports and the context that explains their traps.
const PD_NEED={forecast:[...PD_FC_FILES.map(x=>x[0]),'kalendarz_podwojnych_zbiorek_2025-2026.xlsx'],maint:[...PD_MT_FILES,'naprawa_K1_2026-10-31.pdf']};
// All drive folders of both tracks (state.js keeps their ids in t.dataFolders) and one track's drive (null for the RAG drive).
const PD_FOLDERS_ALL=()=>[...PD_DRIVE.forecast,...PD_DRIVE.maint],PD_FOLDERS=k=>PD_DRIVE[k]||null;

// Knowledge-assistant corpus: current procedures, a workstation instruction, a quality FAQ, a change memo and one archived procedure version (ARCH-01)
// Kept in folder (alphabetical) order: the TF-IDF search gives ties to the earlier document, so reordering changes the results
