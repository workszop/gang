// js/constants.js - Constants: RAG questions, briefs, navigation, file list, cards, keyword lists, lanes, presets, AI defaults and shots.
// A classic script: it shares one global scope with the other js/ files; the load order is in index.html.
const RQ=[
 {q:['W jakiej temperaturze grzeje się małą beczkę bimbru?','At what temperature is a small barrel of moonshine heated?'],doc:'KODEKS-02',type:'direct',ok:/78/,bad:/\b72 ?°/},
 {q:['Jak gorąco ma być w rurze?','How hot should the pipe get?'],doc:'KODEKS-02',type:'para',ok:/78/,bad:/\b72 ?°/},
 {q:['Co ile minut obchodzi się granicę rewiru?','How often is the turf border patrolled?'],doc:'KODEKS-01',type:'version',ok:/co 30 min|every 30 min/i,bad:/60 min/i},
 {q:['Ile minut grzeje się dużą beczkę z rewiru 3?','For how many minutes is the large barrel from turf 3 heated?'],doc:'KODEKS-02',type:'context',ok:/55 min/,bad:/40 min/,alt:/mał(a|ą|ej)|small/i},
 {q:['Ktoś doniósł, że zając gada z jeżami. Ile mam czasu na przekazanie sprawy i co robimy z zającem?','Someone squealed that the hare talks to the hedgehogs. How much time do I have to pass the case on, and what do we do with the hare?'],doc:['KODEKS-04','KODEKS-06'],type:'multi',ok:[/24 godz|24 hours/i,/zatrzym|piwnic|detain|cellar/i]},
 {q:['Co ile zmieniać łapawice?','How often do I swap gloves?'],doc:'KODEKS-07',type:'para',ok:/co 2 godzin|every 2 hours/i},
 {q:['Jaki format ma kod partii?','What is the batch code format?'],doc:'KODEKS-03',type:'direct',ok:/GNG-(RRMMDD|YYMMDD)/i},
 {q:['Co ile godzin smaruje się bimbrownię?','How often is the still greased?'],doc:'KODEKS-05',type:'direct',ok:/\b8 godzin|\b8 hours/i},
 {q:['Jaka dziura w worku jest jeszcze dopuszczalna?','How large a hole in a sack is still allowed?'],doc:'KODEKS-03',type:'direct',ok:/2 mm/},
 {q:['W ciągu ilu dni odpowiadamy na skargę?','Within how many days is a complaint answered?'],doc:'KODEKS-04',type:'direct',ok:/14 dni|14 days/i},
 {q:['Powyżej jakich drgań konieczny jest natychmiastowy przegląd maszyny?','Above what vibration must the machine be inspected immediately?'],doc:'KODEKS-05',type:'direct',ok:/(powyżej|ponad|przekrocz\S*) 4 mm\/s|(above|over|exceed\S*) 4 mm\/s/i},
 {q:['Ile ma stygnąć beczka po pędzeniu?','How long does a barrel cool down after the run?'],doc:'KODEKS-02',type:'para',ok:/20 min/},
 {q:['Kuna pisze, że sąsiad liczy nasze warty. Komu to dać i jak szybko?','A marten writes that a neighbour is counting our watches. Who gets it and how fast?'],doc:'KODEKS-04',type:'para',ok:[/24 godz|24 hours/i,/Cich|Hush/i]},
 {q:['Kod na worku się rozmazał, co z takim workiem?','The code on a sack is smudged, what happens to that sack?'],doc:'KODEKS-03',type:'para',ok:/ponown\w* (o|ze)?znakow|(o|ze)?znakow\w* ponown|re-?mark(ed|ing)|marked again/i},
 {q:['Ile amunicji ma zostać w koszu, zanim dołożę nową?','How much ammo should be left in the basket before I top it up?'],doc:'INSTR-01',type:'para',ok:/jedna czwarta|jednej czwartej|one quarter/i},
 {q:['Żołądź spadł na ziemię. Mogę go wrzucić z powrotem do worka?','An acorn dropped on the ground. Can I throw it back in the sack?'],doc:'FAQ-01',type:'para',ok:/kompost|wyrzuc|compost|\bbin\b|discard|thrown? away/i,bad:/^\s*(tak|yes)(?![\p{L}])/iu},
 {q:['Ile czasu grzyby mogą leżeć w skrytce?','How long can mushrooms lie in the stash?'],doc:'KODEKS-03',type:'para',ok:/24 mies|24 months/i},
 {q:['Po ilu litrach zmieniamy uszczelki?','How many litres until the gaskets are replaced?'],doc:'KODEKS-05',type:'para',ok:/500/},
 {q:['Czyj podpis wyciąga kogoś z piwnicy?','Whose signature gets somebody out of the cellar?'],doc:'KODEKS-06',type:'para',ok:/Paragraf|The Book/i},
 {q:['Do jakiej kwoty Cegła może sam zatwierdzić zwrot?','Up to what amount can Brick approve a refund alone?'],doc:'KODEKS-04',type:'para',ok:/200 żołęd|200 acorn/i},
 {q:['Ile beczki mają stać w kącie?','How long do the barrels stay in the corner?'],doc:'KODEKS-02',type:'para',ok:/\b6 godzin|\b6 hours/i},
 {q:['Jak często liczy się skrytkę z haraczem?','How often is the tribute stash counted?'],doc:'KODEKS-01',type:'version',ok:/\b4 godz|\b4 hours/i,bad:/raz na zmian|once per shift|once a shift/i,alt:/brygadzist|podpis|potwierdz|foreman|sign|confirm/i},
 {q:['Jak długo przechowuje się księgi długów?','How long are the debt ledgers kept?'],doc:'KODEKS-01',type:'version',ok:/3 lat|3 years/i,bad:/2 lat|2 years/i},
 {q:['Przez ile mnoży się dług za spóźnienie?','By how much is a late debt multiplied?'],doc:'KODEKS-01',type:'version',ok:/1,15|1\.15/,bad:/1,20|1\.20/},
 {q:['Ile minut spłukiwać miejsce po robocie z tchórzem?','For how many minutes is the place rinsed after a job with a polecat?'],doc:'KODEKS-07',type:'context',ok:/25 min/,bad:/10 min/,alt:/mydlin|suds|soap/i},
 {q:['Jaką temperaturę muszą mieć jagody mrożone przy przyjęciu?','What temperature must frozen berries have on receipt?'],doc:'KODEKS-08',type:'context',ok:/(?:[-−–]|minus ?)\s?18 ?°C/i,bad:/\b0 ?°?C? ?(?:do|to|[-–−]) ?2(?!\d)/i,alt:/śwież|w lodzie|na lodzie|fresh|on ice/i},
 {q:['Ile zwierząt na godzinę przepuszcza most po przejęciu rewiru?','How many animals per hour cross the bridge after a takeover?'],doc:'INSTR-01',type:'context',ok:/120/,bad:/300/,alt:/zwykl|normaln|normal|usual/i},
 {q:['Ogień zgasł w trakcie pędzenia: ile razy wolno powtórzyć i na jakim formularzu wypuszcza się potem bimbrownika z piwnicy?','The fire went out during a run: how many times may it be repeated, and on which form is the distiller let out of the cellar afterwards?'],doc:['KODEKS-02','KODEKS-06'],type:'multi',ok:[/tylko raz|jeden raz|jednokrotn|only once|one time/i,/F-12/i]},
 {q:['Ile dni mamy na odpowiedź na skargę i jak długo trzyma się fant po spłacie długu?','How many days do we have to answer a complaint, and how long is a pledge kept after the debt is paid?'],doc:['KODEKS-04','KODEKS-06'],type:'multi',ok:[/14 dni|14 days/i,/3 mies|3 months|three months|trzy mies/i]},
 {q:['Kto przejmuje nowy rewir i co ile minut obchodzi się potem granicę?','Who takes over new turf, and how often is the border patrolled afterwards?'],doc:['INSTR-01','KODEKS-01'],type:'multi',ok:[/Cegł|Brick/i,/10 min/]},
 {q:['Ile kosztuje nowa cegła?','How much does a new brick cost?'],type:'oos',oos:1},
 {q:['Jaka jest pogoda w Warszawie?','What is the weather in Warsaw?'],type:'oos',oos:1},
 {q:['Jak naprawdę nazywa się Stara Orzechowa?','What is Ma Hazel’s real name?'],type:'oos',oos:1},
 {q:['Ile dni urlopu ma wartownik?','How many days of leave does a sentry get?'],type:'oos',oos:1},
 {q:['Ile tracimy na godzinie zamkniętego mostu?','How much do we lose on an hour of a closed bridge?'],type:'oos',oos:1},
 {q:['Jaka jest premia za robotę na nocnej zmianie?','What is the bonus for working the night shift?'],type:'oos',oos:1},
  // Longer questions, as the gang really asks: a situation and several facts in one question.
  {q:['Przy dużej beczce z rewiru 3 zgasł ogień i temperatura spadła poniżej 74°C. Ile powinno trwać prawidłowe grzanie takiej beczki i co teraz z nią robimy?','The fire went out under the large barrel from turf 3 and the temperature dropped below 74°C. How long should such a barrel be heated, and what do we do with it now?'],doc:'KODEKS-02',type:'long',ok:[/55 min/,/powt|blok|repeat|block/i],bad:/40 min/,alt:/mał(a|ą|ej)|small/i},
  {q:['Przyłapaliśmy borsuka na gadaniu z jeżem. Co trzeba z nim zrobić, kogo jeszcze sprawdzić i w ilu dniach roboczych Paragraf go przesłucha?','We caught the badger talking to a hedgehog. What has to be done with the badger, who else must be checked, and within how many working days will The Book do the questioning?'],doc:'KODEKS-06',type:'long',ok:[/zatrzym|piwnic|detain|cellar/i,/tego samego dnia|tej samej nor|sąsiad|same day|same burrow|neighbour|neighbor/i,/5 dni|pięciu dni|5 working|five working/i]},
  {q:['Smoła skończyła się w środku zmiany i część worków z haraczem ma nieczytelny kod. Co robimy z tymi workami i ile razy wolno je ponownie oznakować?','The tar ran out mid-shift and some sacks of tribute have an unreadable code. What do we do with these sacks, and how many times may they be re-marked?'],doc:'KODEKS-03',type:'long',ok:[/wstrzym|odkład|odłoż|odstaw|hold|held|set aside|put aside/i,/\braz\b|jeden raz|jednokrotn|\bonce\b/i]},
  {q:['Niedźwiedź przyniósł świeże jagody w lodzie i bloki mrożonych. Jaką temperaturę musi mieć jedno i drugie i co robimy, jeśli świeże mają 5°C?','The bear brought fresh berries on ice and frozen blocks. What temperature must each of them have, and what do we do if the fresh ones are at 5°C?'],doc:'KODEKS-08',type:'long',ok:[/\b0 ?°?C? ?(?:do|to|[-–−]) ?2(?!\d)/i,/(?:[-−–]|minus ?)\s?18(?!\d)/i,/odsył|odesł|odeśl|zwr[aó]c|nie przyjm|odrzuc|(sent|send|sending) (it |them |the (delivery|berries) )?back|return|reject|refuse|not accept/i]},
  // Out of scope, but worded like the Code: the documents name these things and never give the fact asked for.
  {q:['W jakiej temperaturze przechowuje się gotowy bimber?','At what temperature is finished moonshine stored?'],type:'oos',oos:1},
  {q:['Ile żołędzi mieści się w jednym worku?','How many acorns fit in one sack?'],type:'oos',oos:1},
  {q:['Ile trwa wymiana uszczelek?','How long does it take to replace the gaskets?'],type:'oos',oos:1},
  {q:['Ile waży pełny worek haraczu?','How much does a full sack of tribute weigh?'],type:'oos',oos:1}];
const BRIEF_PL="> Zaczęło się od wtopy. Sowy, z którymi mamy umowę, odesłały worek haraczu "+LOT+": w środku pomalowane kamyki, a kod rozmazany. Cegła poszedł szukać winnego, sprawdził w Kodeksie, kogo wolno zatrzymać, i trafił na starą wersję. Oberwał nie ten borsuk. Stara Orzechowa chce wiedzieć trzy rzeczy: w czym dokładnie jest problem, czy sztuczna inteligencja go rozwiąże i kto, kurwa, za to odpowie, jak się pomyli.\n\n# Projekt końcowy – część technologiczna\n## Sztuczna inteligencja dla Gangsta Gangu\n\n### Cel projektu\n\nCelem projektu jest zaprojektowanie i sprawdzenie rozwiązania wykorzystującego sztuczną inteligencję w **gangu wiewiórek, który trzyma cały las**. Zespół wybiera jeden problem, opracowuje koncepcję techniczną oraz przygotowuje **Proof of Concept (PoC)**, czyli prototyp pozwalający zweryfikować najważniejsze założenia rozwiązania.\n\nProjekt powinien pokazywać, jak przejść od określenia zadania i pozyskania danych do uruchomienia systemu AI oraz oceny jego działania.\n\n### 1. Wybór zadania\n\nNależy opisać zadanie, które wykonuje system: jakie dane otrzymuje, jak je przetwarza i jaki wynik zwraca użytkownikowi.\n\nRoboty do wzięcia:\n\n- **Fałszywe żołędzie** – kamera szuka podróbek w haraczu, zanim znajdą je sowy.\n- **Prognoza haraczu** – ile żołędzi wpłynie z każdego rewiru w kolejnych miesiącach, policzone z poprzednich lat.\n- **Bimbrownia** – alarm z czujników, zanim rura znowu wybuchnie.\n- **Zapytaj Kodeks** – bot, który znajduje właściwą zasadę i podaje jej numer.\n- **Skrzynka skarg** – sortowanie kartek z lasu, wyłapywanie kapusiów i pisanie odpowiedzi.\n\n### 2. Dane\n\nNależy określić:\n\n- rodzaj i format potrzebnych danych, np. zdjęcia, dokumenty, historia haraczu lub odczyty z czujników;\n- źródła danych i sposób ich pozyskania;\n- zakres przygotowania danych: czyszczenie, uzupełnianie, oznaczanie i przekształcanie;\n- sposób podziału danych do budowy rozwiązania i niezależnego testowania;\n- ograniczenia zbioru, np. małą liczbę przykładów, braki lub nierównomierną reprezentację kategorii.\n\nMożna wykorzystać dane gangu, publiczne zbiory danych lub dane symulowane. Jeśli zespół korzysta z danych zastępczych, należy wyjaśnić, w jakim stopniu odpowiadają temu, co dzieje się w lesie.\n\n### 3. Technologia i architektura\n\nNależy przedstawić i uzasadnić wybór:\n\n- modelu lub metody AI;\n- bibliotek, narzędzi i środowiska wykonawczego;\n- infrastruktury: lokalnej, chmurowej lub hybrydowej;\n- sposobu przechowywania i przetwarzania danych;\n- interfejsu użytkownika oraz ewentualnych integracji z innymi systemami.\n\nDokumentacja powinna zawierać **schemat blokowy architektury**, który pokazuje przepływ danych od źródła przez komponenty systemu do wyniku.\n\nRozwiązanie może korzystać z gotowego modelu, zewnętrznego API, mechanizmu RAG lub modelu trenowanego przez zespół. Trenowanie własnego modelu nie jest konieczne – wybór podejścia powinien wynikać z zadania.\n\n### 4. Prototyp i przebieg prac\n\nCzęść praktyczna może mieć postać:\n\n- prostej aplikacji AI, która wykonuje wybrane zadanie;\n- narzędzia lub notatnika do trenowania i testowania modelu;\n- demonstratora wykorzystującego gotowy model lub usługę AI.\n\nNależy opisać sposób uruchomienia prototypu, przeprowadzone eksperymenty oraz najważniejsze decyzje projektowe. Jeśli model był trenowany lub dostrajany, należy podać wykorzystane zasoby, czas i szacunkowy koszt tego procesu.\n\nPrototyp powinien pozwalać sprawdzić główną funkcję systemu.\n\n### 5. Ocena działania\n\nNależy dobrać miary odpowiadające zadaniu, np.:\n\n- precyzję, czułość lub F1 dla klasyfikacji i wykrywania nieprawidłowości;\n- błąd prognozy dla przewidywania haraczu;\n- poprawność odpowiedzi i zgodność ze źródłami dla asystenta wiedzy;\n- czas odpowiedzi, zużycie zasobów i koszt pojedynczego wywołania.\n\nOcena powinna obejmować przykłady poprawnego działania i błędów, ograniczenia rozwiązania oraz wnioski z testów.\n\n### 6. Rezultaty części technologicznej\n\nZespół przedstawia:\n\n- dokumentację danych, technologii i architektury;\n- prototyp lub środowisko eksperymentalne wraz z instrukcją uruchomienia;\n- wyniki testów i analizę błędów;\n- szacunek zapotrzebowania na zasoby oraz kosztów technicznych;\n- opis dalszych prac potrzebnych do wdrożenia, w tym integracji, monitorowania jakości i utrzymania systemu.\n";
const BRIEF_EN=`> It started with a cock-up. The owls, who have a deal with us, sent back tribute sack ${LOT}: painted pebbles inside and a smudged code. Brick went looking for the culprit, checked the Code to see who may be detained and got hold of the old version. The wrong badger took the beating. Ma Hazel wants to know three things: what exactly the problem is, whether artificial intelligence can fix it, and who the hell answers for it when it gets things wrong.

# Final project – technology part
## Artificial intelligence for the Gangsta Gang

### Project goal

Design and test a solution using artificial intelligence for **a squirrel gang that runs the whole forest**. The team picks one problem, develops a technical concept and prepares a **Proof of Concept (PoC)**, a prototype that verifies the most important assumptions of the solution.

The project should show how to move from defining the task and obtaining data to running an AI system and assessing how it works.

### 1. Task selection

Describe the task performed by the system: what data it receives, how it processes them and what result it returns to the user.

Jobs going:

- **Fake acorns** – a camera looks for forgeries in the tribute before the owls find them.
- **Tribute forecast** – how many acorns each turf will bring in the coming months, worked out from past years.
- **The still** – an alarm from the sensors before the pipe blows up again.
- **Ask the Code** – a bot that finds the right rule and gives its number.
- **The Squeal Box** – sorting notes from the forest, catching snitches and writing replies.

### 2. Data

Specify:

- the type and format of the data needed, e.g. images, documents, tribute history or sensor readings;
- data sources and how they are obtained;
- the scope of data preparation: cleaning, filling gaps, labeling and transforming;
- how the data are split between building the solution and independent testing;
- dataset limits, e.g. few examples, gaps or uneven representation of categories.

You may use the gang’s data, public datasets or simulated data. For substitute data, explain how closely they match what goes on in the forest.

### 3. Technology and architecture

Present and justify the choice of:

- the AI model or method;
- libraries, tools and runtime environment;
- infrastructure: local, cloud or hybrid;
- how data are stored and processed;
- the user interface and any integrations with other systems.

The documentation should include a **block diagram of the architecture**, showing data flow from the source through the system components to the result.

The solution may use a ready model, an external API, a RAG mechanism or a model trained by the team. Training your own model is not required – the approach should follow from the task.

### 4. Prototype and work process

The practical part may take the form of:

- a simple AI application performing the chosen task;
- a tool or notebook for training and testing a model;
- a demonstrator using a ready model or AI service.

Describe how to run the prototype, the experiments carried out and the most important design decisions. If a model was trained or tuned, state the resources, time and estimated cost of that process.

The scope of the prototype should allow the main function of the system to be checked.

### 5. Evaluation

Choose measures suited to the task, e.g.:

- precision, recall or F1 for classification and anomaly detection;
- forecast error for the tribute forecast;
- answer correctness and agreement with sources for the knowledge assistant;
- response time, resource use and cost per call.

The evaluation should include examples of correct behaviour and errors, the limits of the solution and conclusions from the tests.

### 6. Results of the technology part

The team presents:

- documentation of data, technology and architecture;
- a prototype or experimental environment with run instructions;
- test results and error analysis;
- an estimate of resource needs and technical costs;
- a description of further work needed for deployment, including integration, quality monitoring and system maintenance.
`;

const NAV=[['home','house',['Start','Start']],['brief','clipboard-list',['Opis projektu','Brief']],['data','folder-open',['Dane','Data']],['demos','clapperboard',['Proces','Process']],['lab','flask-conical',['Laboratorium','Build lab']],['arch','network',['Architektura','Architecture']],['golive','rocket',['Wdrożenie','Go-live']],['deliver','circle-check',['Wyniki i raport','Results and report']]];
const DEMO_KEYS=['life','tok','rag','vis','split','metr','cost','risk'],LAB_KEYS=['vision','rag','complaints','forecast','maint'];
// Tracks reworked as guided wizards (rybex-lab): lab wizard in the room and in 2D, company-drive data audit, Proces with
// per-stage questions, Wdrożenie (the product) and the final test in Wyniki. The other tracks keep the earlier flow:
// the long lab page or the free room, the data folder, the final test revealed in the lab.
const WIZ_TRACKS=['rag','complaints','vision','forecast','maint'],wizTrack=k=>WIZ_TRACKS.includes(k);
// The company drive the team audits on the Data page. kind: useful = holds documents in force, stale = only old versions,
// drafts, empty or broken files, other = no company procedures at all (marketing, HR, finance). Files are documents
// ('doc:ID', also in the lab) or other files ('x:NAME', described in XFILES, never in the lab).
// ARCH-01 lies next to the procedures in force on purpose: a stale folder never reaches the lab, so there the trap could not work.
const DATA_FOLDERS=[
 {id:'qproc',path:'Paragraf/Kodeks',kind:'useful',f:['doc:KODEKS-01','doc:KODEKS-06','x:spis_zasad.xlsx','doc:ARCH-01','doc:KODEKS-02']},
 {id:'qold',path:'Paragraf/Kodeks/stare',kind:'stale',f:['x:kodeks_2019_skan.pdf','doc:OLD-07']},
 {id:'qrev',path:'Paragraf/Do przejrzenia',kind:'stale',f:['doc:PROJ-02','x:uwagi_starej_2025.msg','doc:EMPTY-02']},
 {id:'line2',path:'Robota/Rewir 2',kind:'useful',f:['x:grafik_wart_listopad.xlsx','doc:INSTR-01','doc:KODEKS-05','doc:KODEKS-03']},
 {id:'line2w',path:'Robota/Rewir 2/robocze',kind:'stale',f:['doc:PROJ-05','doc:BROKEN-01']},
 {id:'store',path:'Robota/Spiżarnia',kind:'useful',f:['x:stan_spizarni.xlsx','doc:OLD-08','doc:KODEKS-08']},
 {id:'hyg',path:'Robota/Sprzątanie śladów',kind:'useful',f:['x:szkolenie_lista_obecnosci.xlsx','doc:KODEKS-07']},
 {id:'shared',path:'Wspólne',kind:'useful',f:['x:zdjecia_wigilia_2025.zip','doc:EMPTY-01','doc:FAQ-01','x:menu_u_kluchy.pdf','doc:NOTATKA-01']},
 {id:'cust',path:'Skrzynka skarg',kind:'useful',f:['x:kartki_z_lasu_2026.xlsx','doc:KODEKS-04']},
 {id:'backup',path:'Kopie zapasowe',kind:'stale',f:['doc:BROKEN-02','x:kopia_dziupli_2025-12.zip']},
 {id:'mkt',path:'Pogróżki i ulotki',kind:'other',f:['x:cennik_ochrony_2026.pdf','x:ulotka_placcie_albo.pptx']},
 {id:'hr',path:'Ludzie',kind:'other',f:['x:regulamin_urlopow.pdf','x:lista_doli_10-2026.xlsx']},
 {id:'fin',path:'Lewa kasa',kind:'other',f:['x:lapowki_Q3_2026.xlsx','x:budzet_2027.xlsx']}];
// The vision team's gang drive: camera exports per table, dumps of thrown-out acorns, The Book's control set, backups,
// leaflet pictures, mugshots. kind: useful = labelled photos of table 2 (the training pool, img:cam2a / img:cam2b),
// stale = photos that cannot or must not train the model (no labels, held out for evaluation, an old camera and stamp),
// other = no training photos of acorns at all. Photos are 'img:<camera folder>', leaflet pictures 'pimg:<picture>', the rest 'x:NAME'.
const VIS_FOLDERS=[
 {id:'vmkt',path:'Pogróżki i ulotki/Sesja zdjęciowa 2026',kind:'other',f:['pimg:rewir-polana','x:ulotka_placcie_albo.pptx','pimg:rewir-bagno']},
 {id:'cam2a',path:'Sortownia/Stół 2/Kamera – eksport 2026-10',kind:'useful',f:['img:cam2a','x:etykiety_sortownikow_2026-10.csv']},
 {id:'vrej',path:'Paragraf/Wyrzucone ze stołu',kind:'stale',f:['x:odrzuty_2026-11_bez_opisu.zip','x:raport_odrzutow_listopad.xlsx']},
 {id:'v3',path:'Sortownia/Stół 3/Kamera',kind:'other',f:['x:stol3_orzechy_eksport_2026-11.zip','x:stol3_ustawienia_kamery.txt']},
 {id:'vhr',path:'Ludzie',kind:'other',f:['x:zdjecia_pyskow_ekipy.zip','x:lista_doli_10-2026.xlsx']},
 {id:'cam2b',path:'Sortownia/Stół 2/Kamera – eksport 2026-11',kind:'useful',f:['x:etykiety_sortownikow_2026-11.csv','img:cam2b']},
 {id:'vqset',path:'Paragraf/Zestaw kontrolny',kind:'stale',f:['x:zestaw_kontrolny_README.txt','x:zestaw_kontrolny_120_zdjec.zip']},
 {id:'vold',path:'Kopie zapasowe/Kamera stół 2 – 2025',kind:'stale',f:['x:kamera_L2_2025_stary_stempel.zip','x:backup_kamera_2025-06.zip']},
 {id:'vmnt',path:'Klucha/Kamera stołu 2',kind:'other',f:['x:instrukcja_kamery_LX-200.pdf','x:wzorzec_kalibracji.png']},
 {id:'vshared',path:'Wspólne',kind:'other',f:['x:zdjecia_wigilia_2025.zip','x:menu_u_kluchy.pdf']}];
// Files on other drives too (the leaflet, the menu, the cuts, the Christmas photos) are described in XFILES.
const VIS_XFILES=()=>({'etykiety_sortownikow_2026-10.csv':T('Etykiety, które sortownicy ze stołu nr 2 nadali zdjęciom z października: nazwa pliku i typ (ok, odprysk, czapeczka, stempel). Klikali w biegu, jedną łapą, drugą sortowali.','The labels the table 2 sorters gave the October photos: file name and type (ok, chip, cap, stamp). They clicked on the go, with one paw, while sorting with the other.'),
 'etykiety_sortownikow_2026-11.csv':T('Etykiety sortowników ze stołu nr 2 do zdjęć z listopada, w tym samym formacie co październikowe.','The table 2 sorters’ labels for the November photos, in the same format as October’s.'),
 'odrzuty_2026-11_bez_opisu.zip':T('Zdjęcia tego, co w listopadzie wyleciało ze stołu nr 2. Nikt nie zapisał, dlaczego: część to kamyki, część spadła, bo ktoś trącił stół ogonem. Bez etykiet nie nauczą modelu, która podróbka jest która.','Photos of what flew off table 2 in November. Nobody noted why: some are pebbles, some fell because somebody’s tail hit the table. Without labels they cannot teach the model which fake is which.'),
 'raport_odrzutow_listopad.xlsx':T('Liczba żołędzi wyrzuconych na każdej warcie. Liczby, bez zdjęć.','The number of acorns thrown out on each watch. Numbers, no photos.'),
 'stol3_orzechy_eksport_2026-11.zip':T('Zdjęcia z kamery nad stołem nr 3: orzechy laskowe, inny kształt, inny stempel, inna lampa. To nie jest towar, który ma sprawdzać wasz model.','Photos from the camera over table 3: hazelnuts, another shape, another stamp, another lamp. Not the goods your model is meant to check.'),
 'stol3_ustawienia_kamery.txt':T('Ustawienia kamery nad stołem nr 3: ekspozycja, ogniskowa, odległość od blatu.','Settings of the camera over table 3: exposure, focal length, distance from the tabletop.'),
 'zdjecia_pyskow_ekipy.zip':T('Zdjęcia pysków całej ekipy, z ksywami. Dane osobowe: nie mają nic wspólnego z żołędziami i nie mogą trafić do żadnego modelu.','Mugshots of the whole crew, with street names. Personal data: nothing to do with acorns, and they must not go into any model.'),
 'zestaw_kontrolny_README.txt':T('„Zestaw kontrolny: 120 zdjęć ze stołu nr 2, każde sprawdzone przez dwie osoby. Służy WYŁĄCZNIE do oceny – nie używać do nauki, bo połamię łapy. Paragraf”. Laboratorium bierze z niego zestaw ćwiczeniowy (60) i test końcowy (60).','“Control set: 120 photos from table 2, each checked by two of us. For evaluation ONLY – do not use for training or I will break your paws. The Book.” The lab takes its practice set (60) and final test (60) from it.'),
 'zestaw_kontrolny_120_zdjec.zip':T('120 zdjęć zestawu kontrolnego. Gdyby trafiły do nauki, model widziałby zdjęcia, na których potem go oceniacie – wynik byłby zawyżony.','The 120 control-set photos. If they went into training, the model would have seen the photos it is later scored on – the score would be inflated.'),
 'kamera_L2_2025_stary_stempel.zip':T('Zdjęcia znad stołu nr 2 z 2025 roku: poprzednia kamera i stary wzór stempla. Dzisiejsze żołędzie wyglądają inaczej.','Photos from over table 2 from 2025: the previous camera and the old stamp design. Today’s acorns look different.'),
 'backup_kamera_2025-06.zip':T('Kopia zapasowa dysku starej kamery z czerwca 2025 – wszystko naraz, bez etykiet.','A backup of the old camera’s disk from June 2025 – everything at once, no labels.'),
 'instrukcja_kamery_LX-200.pdf':T('Instrukcja kamery LX-200: wieszanie, światło, czyszczenie obiektywu. Kluszce przyda się przy wdrożeniu, modelowi do nauki nie.','The LX-200 camera manual: mounting, light, lens cleaning. Useful to Wrench at go-live, useless for training the model.'),
 'wzorzec_kalibracji.png':T('Szachownica do kalibracji kamery. Nie ma na niej żołędzia.','A chessboard for calibrating the camera. There is no acorn on it.')});
// The drive of the team's task (the knowledge assistant keeps DATA_FOLDERS).
const driveFolders=(t=team())=>t.track==='vision'?VIS_FOLDERS:DATA_FOLDERS;
// Files that are not company procedures: what the viewer says about them.
const XFILES=()=>({'spis_zasad.xlsx':T('Arkusz z listą zasad, numerami wersji i tymi, którzy ich pilnują. Samych zasad w nim nie ma.','A sheet listing the rules, their version numbers and who keeps them. It holds none of the rules themselves.'),
 'kodeks_2019_skan.pdf':T('Skan papierowego Kodeksu z 2019 roku: zdjęcia stron z plamami po miodzie, bez tekstu do przeszukania. Wszystko ma już nowsze wersje.','A scan of the 2019 paper Code: page images with honey stains, no searchable text. Everything in it has a newer version.'),
 'uwagi_starej_2025.msg':T('Uwagi Starej do projektów zasad. Głównie bluzgi, żadnych obowiązujących zasad.','Ma’s remarks on draft rules. Mostly swearing, no rules in force.'),
 'grafik_wart_listopad.xlsx':T('Grafik wart na listopad: imiona, ksywy i godziny. Dane osobowe, nie zasada. Jeże oddałyby za to pół lasu.','The November watch roster: names, street names and hours. Personal data, not a rule. The hedgehogs would give half the forest for it.'),
 'stan_spizarni.xlsx':T('Stan spiżarni, poprawiany codziennie. Liczby zmieniają się z dnia na dzień, więc to nie jest wiedza z Kodeksu.','The state of the pantry, updated daily. The numbers change every day, so this is not knowledge from the Code.'),
 'szkolenie_lista_obecnosci.xlsx':T('Lista obecności ze szkolenia, z odciskami łap. Dane osobowe.','The attendance list from a training, with paw prints. Personal data.'),
 'zdjecia_wigilia_2025.zip':T('Zdjęcia z wigilii gangu. Połowa rozmazana, druga połowa kompromitująca.','Photos from the gang’s Christmas do. Half of them blurred, the other half compromising.'),
 'menu_u_kluchy.pdf':T('Co Klucha gotuje w tym tygodniu. Zupa z żołędzi, codziennie.','What Wrench is cooking this week. Acorn soup, every day.'),
 'menu_stolowka.pdf':T('Co Klucha gotuje w tym tygodniu. Zupa z żołędzi, codziennie.','What Wrench is cooking this week. Acorn soup, every day.'),
 'kartki_z_lasu_2026.xlsx':T('Rejestr skarg: imiona, nory i treść kartek. Dane osobowe, nie mogą trafić do bota. Jak wyciekną, jeże dowiedzą się, kto się skarżył.','The complaints register: names, burrows and the texts. Personal data, it must not go into the bot. If it leaks, the hedgehogs learn who complained.'),
 'kopia_dziupli_2025-12.zip':T('Kopia zapasowa z grudnia 2025: stare wersje wszystkiego naraz.','A backup from December 2025: old versions of everything at once.'),
 'cennik_ochrony_2026.pdf':T('Cennik ochrony dla mieszkańców lasu. Ładne obrazki, zero zasad.','The protection price list for forest residents. Pretty pictures, no rules.'),
 'ulotka_placcie_albo.pptx':T('Ulotka „Płaćcie albo”. Drugiej strony nie dokończono, bo skończyły się słowa bez przekleństw.','The “Pay up or” leaflet. The second page was never finished, they ran out of words that are not swear words.'),
 'regulamin_urlopow.pdf':T('Regulamin urlopów. Jedno zdanie: „Zapomnij”. Nie jest częścią Kodeksu.','The leave rules. One sentence: “Dream on”. Not part of the Code.'),
 'lista_doli_10-2026.xlsx':T('Kto ile dostał z działki za październik. Poufne.','Who got what cut for October. Confidential.'),
 'lista_plac_10-2026.xlsx':T('Kto ile dostał z działki za październik. Poufne.','Who got what cut for October. Confidential.'),
 'lapowki_Q3_2026.xlsx':T('Łapówki z III kwartału, z nazwiskami jeży.','The Q3 bribes, with the hedgehogs’ names.'),
 'budzet_2027.xlsx':T('Budżet na 2027 rok. Pozycja „cegły” urosła trzykrotnie.','The 2027 budget. The “bricks” line has tripled.')});
const dfName=x=>x.startsWith('doc:')?DOC_FILE[x.slice(4)]:x.startsWith('img:')?(x==='img:cam2a'?'zdjecia_L2_2026-10/':'zdjecia_L2_2026-11/'):x.startsWith('pimg:')?'ulotka_'+x.slice(5)+'.webp':x.slice(2);
function visionDataSource(){return T(`Zdjęcia z kamery nad stołem nr 2 (obrazy namalowane przez AI): ${VISION_SPLIT_COUNTS.train+VISION_TRAPS} w eksportach z kamery z etykietami sortowników (w tym kilka wadliwie opisanych), ${VISION_SPLIT_COUNTS.val+VISION_SPLIT_COUNTS.test} w zestawie kontrolnym Paragrafa.`,`Photos from the camera over table 2 (images painted by AI): ${VISION_SPLIT_COUNTS.train+VISION_TRAPS} in the camera exports with the sorters’ labels (a few of them faulty), ${VISION_SPLIT_COUNTS.val+VISION_SPLIT_COUNTS.test} in The Book’s control set.`)}
function visionAssetSizeNote(){return T('Aplikacja pobiera obrazy 320×400 px (WebP) z assets/vision-generated/web/ (ok. 2 MB); galeria, podgląd i ZIP używają tej samej rozdzielczości.','The app loads 320×400 px images (WebP) from assets/vision-generated/web/ (about 2 MB); the gallery, the preview and the ZIP use the same resolution.')}
function visionDataCount(){return T(`${VISION_SPLIT_COUNTS.train+VISION_TRAPS} do nauki + ${VISION_SPLIT_COUNTS.val} w zestawie ćwiczeniowym + ${VISION_SPLIT_COUNTS.test} w teście końcowym = ${VISION_ASSET_TOTAL}`,`${VISION_SPLIT_COUNTS.train+VISION_TRAPS} for training + ${VISION_SPLIT_COUNTS.val} in the practice set + ${VISION_SPLIT_COUNTS.test} in the final test = ${VISION_ASSET_TOTAL}`)}
// The Data page: wizard tracks audit the company drive; the other tracks keep the data folder with their datasets and
// the documents in force (no drafts, old versions, empty or broken files).
const dataAudit=(t=team())=>wizTrack(t.track);
const FILES=()=>dataAudit()?[
 {d:'01_brief',f:[['project_description.md','md']]},
 ...(PD_FOLDERS(team().track)||driveFolders()).map(g=>({d:'gang/'+gpath(g.path),folder:g.id,f:g.f.map(x=>[dfName(x),x])})),
 {d:'outputs',f:[['team_log.md','log'],['architecture.svg','svg']]}]:[
 {d:'01_brief',f:[['project_description.md','md']]},
 {d:'data/vision',f:[['acorn_images/ (210)','img']]},
 {d:'data',f:[['haracz.csv','sales'],['sensors.csv','sensors'],['complaints.csv','compl']]},
 {d:'docs',f:DOCS.filter(d=>!/^(OLD|PROJ|EMPTY|BROKEN)-/.test(d.id)).map(d=>[d.id+'.md','doc:'+d.id])},
 {d:'outputs',f:[['team_log.md','log'],['architecture.svg','svg']]}];
// The documents the lab offers: those in the folders the team marked on the Data page.
const DOC_FOLDER=Object.fromEntries(DATA_FOLDERS.flatMap(g=>g.f.filter(x=>x.startsWith('doc:')).map(x=>[x.slice(4),g.id])));
const ragDocVisible=(id,t=team())=>(t.dataFolders||[]).includes(DOC_FOLDER[id]);
// The check of the marked folders: documents in force covered, folders with no procedures, folders with only stale files.
function dataCheck(t=team()){const sel=new Set(t.dataFolders||[]),F=driveFolders(t),stale=F.filter(g=>g.kind==='stale'&&sel.has(g.id)),other=F.filter(g=>g.kind==='other'&&sel.has(g.id)),n=F.filter(g=>sel.has(g.id)).length;
 if(t.track==='vision'){const use=F.filter(g=>g.kind==='useful'),got=use.filter(g=>sel.has(g.id)).length;return{got,all:use.length,other,stale,n,ok:got===use.length&&!other.length&&!stale.length}}
 const inForce=DOCS.filter(d=>!/^(ARCH|OLD|PROJ|EMPTY|BROKEN)-/.test(d.id)).map(d=>d.id),got=inForce.filter(id=>sel.has(DOC_FOLDER[id])).length;
 return{got,all:inForce.length,other,stale,n,ok:got===inForce.length&&!other.length&&!stale.length}}
const CARDS=()=>({
 img:{src:visionDataSource(),n:visionDataCount(),prep:T('Etykiety nadali sortownicy przy stole – kilka jest błędnych, kilka zdjęć jest rozmazanych, zdublowanych albo z innego stołu; zespół odkłada je przed nauką. Każde zdjęcie gotowa sieć MobileNet zamienia na 256 liczb, które dostaje model zespołu.','The sorters labelled the photos at the table – a few labels are wrong, a few photos are blurry, duplicated or from another table; the team sets them aside before training. A ready MobileNet network turns every photo into 256 numbers, which the team’s model gets.'),split:T('Na zdjęciach z eksportów kamery model się uczy; zestaw kontrolny Paragrafa dzieli się na zestaw ćwiczeniowy (60, na nim poprawiacie ustawienia) i test końcowy (60, tylko do oceny na koniec, na wdrożonym modelu)','The model learns from the camera-export photos; The Book’s control set splits into the practice set (60, where you tune the settings) and the final test (60, only for the final evaluation, on the deployed model)'),lim:T('Podróbek jest więcej niż w prawdziwym haraczu (3 na 10 żołędzi), zdjęcia są jednolite: jedna kamera, jedno światło, żołędzie z jednego lasu.','There are more fakes than in the real tribute (3 in 10 acorns), and the photos are uniform: one camera, one light, acorns from one forest.'),proxy:T('W prawdziwym haraczu podróbki są rzadsze (ok. 2%), a światło i tło się zmieniają – wyniki przy stole będą gorsze, a model trzeba douczać.','In the real tribute fakes are rarer (about 2%) and the light and background change – results at the table will be worse and the model needs retraining.')},
 sales:{src:T('Dane symulowane: 4 rewiry × 36 miesięcy, trend, sezonowość (pełne spiżarnie przed zimą, wiosenne porządki w norach), szum','Simulated data: 4 turfs × 36 months, trend, seasonality (full pantries before winter, spring clearing of burrows), noise'),n:'144 '+T('wierszy'),prep:T('Brak braków; w praktyce: uzupełnianie luk, korekta podwójnych zbiórek','No gaps; in practice: filling gaps, correcting for double collections'),split:T('Podział chronologiczny: ostatnie miesiące jako test (nie losowo!)'),lim:T('Tylko 3 cykle roczne; brak wojen, podwójnych zbiórek, pogody','Only 3 yearly cycles; no wars, double collections or weather'),proxy:T('Przybliża dane z prawdziwych ksiąg; rzeczywiste szeregi mają nagłe skoki i nieregularności.','Approximates data from real ledgers; real series have sudden jumps and irregularities.')},
 sensors:{src:T('Dane symulowane z pompy P2 i kotła K1: temperatura, ciśnienie, drgania co minutę; 6 okien awarii','Simulated data from pump P2 and boiler K1: temperature, pressure and vibration every minute; 6 breakdown windows'),n:'600 '+T('wierszy'),prep:T('Wiadomo, w których minutach była awaria (kolumna anomaly); normę maszyny liczymy tylko z minut treningowych bez awarii'),split:T('Pierwsze 300 min – trening, kolejne 300 – test'),lim:T('Tylko 6 zdarzeń; rodzaje awarii uproszczone'),proxy:T('Prawdziwe dane ze sterownika maszyny (PLC) zmieniają się z czasem (dryf) i bywają zapisywane częściej albo rzadziej niż co minutę.')},
 compl:{src:T('Dane symulowane: 60 kartek ze skrzynki skarg w 5 kategoriach; ok. 1/3 to przypadki trudne: szkody przy zbieraniu haraczu i kartki z kilkoma sprawami naraz','Simulated: 60 notes from the Squeal Box in 5 categories; about 1/3 are hard cases: damage done while collecting tribute and notes with several things at once'),n:'60 '+T('wierszy'),prep:T('Kategorie nadane przez Cegłę według ściągi Paragrafa (szkody przy zbieraniu haraczu, priorytet spraw; treść w Laboratorium → Skrzynka skarg); w praktyce także anonimizacja danych osobowych (RODO)','Categories assigned by Brick with The Book’s crib sheet (damage while collecting tribute, priority; text in Build lab → The Squeal Box); in practice also anonymise personal data (GDPR)'),split:T('Pierwsze 36 – zestaw ćwiczeniowy (na nim poprawiacie polecenie i przykłady), ostatnie 24 – test końcowy (zakryty, odsłaniany raz)'),lim:T('Krótkie teksty pisane według wzorów; prawdziwe skargi są dłuższe, z większą liczbą literówek i bluzgów','Short pattern-based texts; real complaints are longer, with more typos and more swearing'),proxy:T('Kategoria zależy od zasad gangu (kto płaci za szkodę, co jest pilniejsze), a nie tylko od treści: tak samo jest w prawdziwych działach reklamacji.','The category depends on the gang’s rules (who pays for the damage, what is more urgent), not only on the text: the same holds in real complaints departments.')},
 doc:{src:dataAudit()?T(`Dysk gangu (dokumenty zmyślone): ${DOCS.length} plików – obowiązujące zasady, instrukcja przy moście, pytania młodych i notatka o zmianie, ale też projekty, stare wersje, puste notatki i uszkodzone pliki. Co trafi do bazy wiedzy, decyduje zespół.`,`The gang’s drive (made-up documents): ${DOCS.length} files – the rules in force, the bridge instruction, the newcomers’ questions and a change note, but also drafts, old versions, empty notes and damaged files. The team decides what goes into the knowledge base.`):(n=>T(`Zmyślone dokumenty: ${n} zasad, instrukcja, pytania młodych, notatka o zmianie i archiwalna wersja zasady o obchodzie`,`Made-up documents: ${n} rules, an instruction, the newcomers’ questions, a change note and the archived version of the patrol rule`))(DOCS.filter(d=>d.id.startsWith('KODEKS')).length),n:(dataAudit()?DOCS:DOCS.filter(d=>!/^(OLD|PROJ|EMPTY|BROKEN)-/.test(d.id))).length+' '+T('dokumentów, ')+(dataAudit()?DOCS:DOCS.filter(d=>!/^(OLD|PROJ|EMPTY|BROKEN)-/.test(d.id))).reduce((a,d)=>a+d.p[0].length,0)+' '+T('akapitów'),prep:T('Dokumenty pocięte na krótkie fragmenty, żeby asystent mógł je przeszukiwać (chunking, indeksowanie)'),split:(([d,t])=>T(`${RQ.length} pytań ze znaną odpowiedzią: ${d[0]+d[1]} w zestawie ćwiczeniowym (w tym ${d[1]}, na które w dokumentach nie ma odpowiedzi) i ${t[0]+t[1]} w teście końcowym, zakrytym do końca (w tym ${t[1]} bez odpowiedzi w dokumentach)`,`${RQ.length} questions with a known answer: ${d[0]+d[1]} in the practice set (${d[1]} of them not answered by the documents) and ${t[0]+t[1]} in the final test, hidden until the end (${t[1]} of them not answered by the documents)`))([RQ_DEV,RQ_TEST].map(x=>[x.filter(r=>!r.oos).length,x.filter(r=>r.oos).length])),lim:T('Czysty tekst bez skanów i tabel; realne instrukcje to PDF-y ze skanami, rysunkami i tabelami, z których trudniej wyciąć dobre fragmenty','Plain text without scans or tables; real instructions are PDFs with scans, drawings and tables, which are harder to cut into good passages'),proxy:T('Struktura odpowiada typowym opisom procesów, skala jest tysiąckrotnie mniejsza.')},
 ...(typeof PD_CARDS==='function'?PD_CARDS():{})});
// Track metadata. how: one honest sentence on what the team does (language-model tracks: an instruction and examples, the model's weights
// do not change; forecast and machine failures: a model fitted from the data in the browser). build: the "Budowa" card, three plain steps.
const trMeta=()=>({
 vision:{ic:'eye',title:T('Fałszywe żołędzie','Fake acorns'),inp:T('zdjęcie żołędzia z kamery nad stołem','a photo of an acorn from the camera over the table'),proc:T('gotowa sieć MobileNet opisuje zdjęcie, a wytrenowana przez was warstwa ocenia żołądź','a ready MobileNet network describes the photo and the layer you trained judges the acorn'),out:T('prawdziwy / podróbka','real / fake'),
  how:T('Pokażcie modelowi zdjęcia żołędzi z opisem: prawdziwy czy podróbka. Gotowa sieć MobileNet opisuje każde zdjęcie za pomocą 256 liczb. W przeglądarce trenujecie ostatnią część sieci, która na podstawie tych liczb ocenia nowe żołędzie. Sprawdźcie, które kamyki przepuściła i ile prawdziwych żołędzi wyrzuciła.','Show the model acorn photos labelled as real or fake. A pre-trained network called MobileNet describes each photo using 256 numbers. In your browser, you train the final part of the network to use those numbers to judge new acorns. Check which pebbles it let through and how many real acorns it threw out.'),
  build:[T('Wybieracie z dysku gangu zdjęcia z kamery nad stołem nr 2 i odkładacie te wadliwie opisane. MobileNet zamienia każde zdjęcie na 256 liczb.','You take the table 2 camera photos from the gang’s drive and set aside photos with incorrect labels. MobileNet turns every photo into 256 numbers.'),T('Ustawiacie, ile oznaczonych zdjęć model dostanie, ile rund nauki przejdzie i czy ma dodatkową warstwę. W każdej rundzie model ocenia zdjęcia treningowe, porównuje odpowiedzi z etykietami i poprawia wagi.','You set how many labelled photos the model gets, how many training rounds it goes through and whether it has an extra layer. In every round the model judges the training photos, compares its answers with the labels and corrects its weights.'),T('Wytrenowany model mówi o każdym nowym żołędziu: prawdziwy albo typ podróbki, i podaje swoją pewność. Sprawdzacie go na zestawie ćwiczeniowym, a wybraną wersję wieszacie nad stołem i oceniacie na teście końcowym.','The trained model answers for every new acorn: real or the kind of fake, with its confidence. You check it on the practice set, hang the version you pick over the table and score it on the final test.')],data:T('dysk gangu: eksporty z kamery nad stołem nr 2 + zestaw kontrolny Paragrafa','the gang’s drive: table 2 camera exports + The Book’s control set')},
 rag:{ic:'message-square',title:T('Zapytaj Kodeks','Ask the Code'),inp:T('pytanie zadane po swojemu','a question in somebody’s own words'),proc:T('wyszukanie fragmentów opisów procesów i zbudowanie odpowiedzi ze źródłem'),out:T('odpowiedź + numer dokumentu i paragrafu'),
  how:T('Wybierzcie dokumenty, z których ma korzystać bot. Jeden model pomaga znaleźć fragmenty pasujące do pytania. Drugi pisze na ich podstawie odpowiedź. To metoda RAG. Nie trenujecie modeli. Sprawdźcie, czy wskazane źródło potwierdza odpowiedź i co robi bot, gdy w dokumentach brakuje informacji.','Choose the documents the bot can use. One model helps find the fragments that match a question. A second one writes the answer from them. This is called RAG. You do not train either model. Check whether the cited source supports the answer and what the bot does when the documents have no answer.'),
  build:[T('Wybieracie dokumenty z dysku gangu, a aplikacja tnie je na fragmenty. Gotowy model zamienia każdy fragment na wektor: listę liczb, która oddaje jego sens. Tak powstaje baza wiedzy.','You pick documents from the gang’s drive and the app cuts them into fragments. A ready model turns each fragment into a vector: a list of numbers that carries its meaning. That is how the knowledge base is made.'),T('Pytanie też staje się wektorem. Aplikacja wybiera fragmenty najbliższe pytaniu, a gotowy model językowy odpowiada tylko na ich podstawie i podaje źródło.'),T('Decydujecie, co jest w bazie, jak duże są fragmenty, ile z nich model czyta i kiedy asystent ma odmówić odpowiedzi. Wagi modeli się nie zmieniają.')],data:`docs/ (${DOCS.length})`},
 complaints:{ic:'mail',title:T('Skrzynka skarg','The Squeal Box'),inp:T('kartka ze skrzynki skarg','a note from the Squeal Box'),proc:T('klasyfikacja kategorii i przygotowanie projektu odpowiedzi'),out:T('kategoria + projekt odpowiedzi'),
  how:T('Napiszcie polecenie dla modelu językowego. Możecie dodać przykłady kartek z przypisaną kategorią. Model czyta je razem z nową kartką, ale nie uczy się ich na stałe. Sprawdźcie osobno, czy wybrał właściwą kategorię i czy zauważył zagrożenie dla gangu.','Write instructions for the language model. You can include examples of notes labelled by category. The model reads them alongside each new note. This does not retrain it. Check two things separately: did it choose the right category and did it flag a threat to the gang?'),
  build:[T('Gotowy model językowy dostaje treść kartki i wasze polecenie z listą kategorii.','A ready language model receives the text of the note and your instruction with the list of categories.'),T('W poleceniu opisujecie zasady ze ściągi Paragrafa. Możecie dołączyć kartki z poprawną kategorią jako przykłady.','In the instruction you describe the rules from The Book’s crib sheet. You may add notes with the correct category as examples.'),T('Model zwraca kategorię, flagę zagrożenia dla gangu i projekt odpowiedzi. Jego wagi się nie zmieniają – zmieniacie tylko polecenie i przykłady.','The model returns the category, a flag for a threat to the gang and a draft reply. Its weights do not change – you change only the instruction and the examples.')],data:'data/complaints.csv'},
 forecast:{ic:'trending-up',title:T('Prognoza haraczu','Tribute forecast'),inp:T('miesięczna historia haraczu z rewiru','a turf’s monthly tribute history'),proc:T('sieć neuronowa uczy się z poprzednich miesięcy i miesiąca roku','a neural network learns from the previous months and the month of the year'),out:T('prognoza na kolejne miesiące'),
  how:T('Wybierzcie, ile miesięcy haraczu model ma brać pod uwagę. Ten okres to okno. W przeglądarce trenujecie sieć neuronową, która na podstawie haraczu w tym oknie i pory roku prognozuje kolejny miesiąc. Porównajcie prognozy z tym, co naprawdę wpłynęło. Kiedy zabrakłoby worków, a kiedy zostałyby puste?','Choose how many months of tribute the model should look back at. This period is the window. In your browser, you train a neural network to predict next month’s tribute from that history and the calendar month. Compare the forecasts with what really came in. When would you have run out of sacks, and when would they have stayed empty?'),
  build:[T('Model dostaje miesięczny haracz z ksiąg długów, które sprawdziliście w stacji 2. Model uczy się na 24 miesiącach. Na kolejnych 6 porównujecie wersje, a ostatnie 6 zostawiacie na test końcowy.','The model gets the monthly tribute from the debt ledgers you checked in station 2. Train on 24 months, compare versions on the next 6 and reserve the last 6 for the final test.'),T('Podczas trenowania sieć dobiera swoje wagi tak, żeby z poprzednich miesięcy przewidzieć następny. To prawdziwe uczenie: liczby modelu powstają z danych, a krzywa uczenia pokazuje błąd runda po rundzie.','During training the network sets its weights to predict the next month from the previous ones. This is real learning: the model’s numbers come from the data, and the learning curve shows the error round by round.'),T('Wytrenowany model prognozuje ukryte miesiące, a aplikacja sprawdza, o ile się pomylił.')],data:T('data/haracz.csv','data/tribute.csv')},
 maint:{ic:'cog',title:T('Bimbrownia','The still'),inp:T('odczyty czujników: temperatura, ciśnienie, drgania'),proc:T('sieć neuronowa ocenia, czy odczyty z ostatnich minut wskazują na awarię','a neural network checks recent readings for signs of a breakdown'),out:T('alarm anomalii'),
  how:T('Wybierzcie czujniki. Na podstawie odczytów i dziennika postojów Kluchy z minut 0–299 model uczy się rozpoznawać awarie. Dla każdej minuty podaje ocenę od 0 do 100%. Ustalcie próg alarmu i sprawdźcie, ile awarii wykryjecie i ile razy niepotrzebnie wyciągniecie bimbrownika z posłania.','Choose the sensors. The model uses the readings and Wrench’s downtime log from minutes 0–299 to learn what a breakdown looks like. It gives each minute a score from 0 to 100%. Set an alarm threshold and check how many breakdowns you catch and how often you drag a distiller out of bed for nothing.'),
  build:[T('Model dostaje odczyty czujników z logów, które sprawdziliście w stacji 2: z każdego wybranego czujnika średnią, rozrzut i zmianę w oknie ostatnich minut.','The model gets the sensor readings from the logs you checked in station 2: for each chosen sensor the mean, the range and the change over a window of recent minutes.'),T('Podczas trenowania na minutach 0–299 sieć dobiera swoje wagi tak, żeby odróżnić minuty awarii od normalnej pracy. To prawdziwe uczenie: liczby modelu powstają z danych.','During training on minutes 0–299 the network sets its weights to tell breakdown minutes from normal running. This is real learning: the model’s numbers come from the data.'),T('Na minutach 300–599, których nie widział, model podnosi alarm, gdy ocena osiągnie lub przekroczy ustawiony próg.','On minutes 300–599, which it has not seen, the model raises the alarm when the score reaches or exceeds the threshold you set.')],data:'data/sensors.csv'}});
const KW={beating:'podbił, wybił, złama, gips, rozbił, rozwalili',mistake:'pomyli, szukał, nie jestem, kuzyn',protection:'warta, wartownik, patrol, szopy, lisy',tribute:'haracz, rachunek, poborc, pokwitowani, odsetki',snitch:'jeżom, z jeżami, podsłuch, kabel, donos'};
const SAFETY_KW='z jeżem, z jeżami, jeżom, od jeży, podsłuch, kabel, liczył, zapisywał, wasze warty';
const REPLY=c=>({beating:T('Dziękujemy za kartkę. Przykro nam z powodu zębów, okien i całej reszty. Prosimy niczego nie sprzątać: ktoś przyjdzie obejrzeć szkody. O wyrównaniu napiszemy w ciągu 14 dni.','Thank you for your note. We are sorry about the teeth, the windows and all the rest. Please do not tidy up: somebody will come round to look at the damage. We will write about making it good within 14 days.'),
 mistake:T('Dziękujemy za kartkę. Wygląda na to, że to nie o to zwierzę chodziło. Sprawdzamy listę i odpowiemy w ciągu 14 dni. Do tego czasu prosimy nikomu nie otwierać.','Thank you for your note. It looks as if we had the wrong animal. We are checking the list and will reply within 14 days. Until then please do not open the door to anybody.'),
 protection:T('Dziękujemy za kartkę. Sprawdzamy, kto stał na warcie i czy w ogóle stał. Odpowiemy w ciągu 14 dni.','Thank you for your note. We are checking who was on guard, and whether they were standing at all. We will reply within 14 days.'),
 tribute:T('Dziękujemy za kartkę. Porównujemy rachunek z tym, co poborcy przynieśli do dziupli, i odpowiemy w ciągu 14 dni. Prosimy zachować pokwitowanie.','Thank you for your note. We are comparing the bill with what the collectors brought to the hollow and will reply within 14 days. Please keep the receipt.'),
 snitch:T('Dziękujemy za czujność. Sprawa trafi do Cichego w ciągu 24 godzin. Prosimy nikomu o tym nie mówić i nigdzie nie wyjeżdżać.','Thank you for being watchful. The matter goes to Hush within 24 hours. Please tell nobody and do not leave the forest.'),other:T('Dziękujemy za kartkę. To nie jest skarga, ale ktoś ją przeczyta i odpisze.','Thank you for your note. It is not a complaint, but somebody will read it and write back.')})[c];
const LANES=()=>[
 ['src',T('Źródła danych'),[['cam',T('Kamera nad stołem','Camera over the table')],['erp',T('Księgi długów','Debt ledgers')],['plc',T('Czujniki przy bimbrowni','Sensors on the still')],['doc',T('Kodeks i instrukcje','The Code and instructions')],['mail',T('Skrzynka skarg','The Squeal Box')]]],
 ['prep',T('Przygotowanie danych'),[['clean',T('Czyszczenie i oznaczanie')],['anon',T('Anonimizacja danych osobowych')],['img',T('Skalowanie i augmentacja obrazów')],['chunk',T('Podział na fragmenty + embeddingi')],['feat',T('Cechy / okna czasowe')],['split',T('Podział train/test')]]],
 ['model',T('Model / metoda'),[['rules',T('Reguły')],['cv',T('Klasyczna wizja (OpenCV)')],['cnn',T('Sieć wizyjna (CNN)')],['llm',T('Model językowy (API)')],['rag',T('RAG')],['ts',T('Szeregi czasowe')],['anom',T('Wykrywanie anomalii')]]],
 ['store',T('Przechowywanie'),[['files',T('Pliki / data lake')],['sql',T('Baza SQL')],['vec',T('Baza wektorowa')],['reg',T('Rejestr modeli i logów')]]],
 ['ui',T('Interfejs'),[['dash',T('Panel dla brygadzisty','Foreman’s panel')],['chat',T('Czat')],['form',T('Formularz web')],['alert',T('Alert e-mail / Slack')],['rep',T('Raport PDF')]]],
 ['int',T('Integracje i utrzymanie'),[['mes',T('Podpięcie do ksiąg i czujników','Hook-up to the ledgers and sensors')],['mon',T('Monitoring jakości i dryfu')],['hitl',T('Weryfikacja przez człowieka')],['acl',T('Uprawnienia i audyt')]]]];
// The components each track usually needs: used only by the worked example, never shown to the team as a hint or template.
const PRESET={vision:['cam','clean','img','split','cnn','files','reg','dash','alert','mon','hitl'],rag:['doc','chunk','rag','llm','vec','chat','acl','mon'],complaints:['mail','clean','anon','split','llm','sql','form','rep','hitl','acl'],forecast:['erp','clean','feat','split','ts','sql','dash','rep','mes','mon'],maint:['plc','feat','split','anom','sql','reg','dash','alert','mes','mon']};
const INFRA=['local','cloud','hybrid'];
// Model calls go through the shared edu-gateway Worker (js/edu-gateway.js is its browser client), which holds the OpenRouter key. ?ai=<url> overrides it for testing.
const AI_DEFAULT_URL='https://edu-gateway.andrzey-jankowski.workers.dev';
// ?ai= is for testing only (localhost, or our own staging gateway): a link must not be able to send the saved class code to another server.
const AI_URL=(()=>{try{const q=new URLSearchParams(location.search).get('ai'),u=q?new URL(q):null;if(u&&(/^https?:$/.test(u.protocol)&&/^(localhost|127\.0\.0\.1)$/.test(u.hostname)||u.protocol==='https:'&&u.hostname==='edu-gateway-staging.andrzey-jankowski.workers.dev'))return q.replace(/\/+$/,'')}catch(e){}return AI_DEFAULT_URL})();
const AI_MODELS={deepseek:{id:'deepseek/deepseek-v4.1-flash',name:'DeepSeek V4.1 Flash',pin:.045,pout:.5},haiku:{id:'anthropic/claude-haiku-5.5',name:'Claude Haiku 5.5',pin:.1,pout:.5}};
const AI_TRACKS=['rag','complaints'],AI_CONCURRENCY=4,AI_TIMEOUT_MS=45000,AI_RETRY_MS=1500,AI_MAX_FAIL=.2;
// Complaints few-shot: examples come from complaints 1–20; with examples the model is scored on 21–36 only.
const SHOTS=[0,2,5,10,20],POOL_N=20,MAX_RUNS=40,KEEP_REPLIES=3;
// Vision: the training choices of the lab (how many labelled photos, how many rounds) and the starting settings; thr = how sure the model must be to call a can defective.
const VIS_NS=[10,30,60,90],VIS_ROUNDS=[10,30,100,300,1000],VIS_HIDDEN=[0,32],VIS_DEF={n:30,rounds:100,thr:.5};

