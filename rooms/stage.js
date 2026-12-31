// The gang's hideouts: a painted 2.5D stage with five clickable stations, each opening an HTML panel docked over it.
// Classic script (works from file://). No WebGL: the layers are images moved by CSS transforms.
//
//   const room = Rooms.mount({ host, track: 'rag', lang: 'pl', titles, panels, onOpen, onClose, onExit2d });
//   room.open('data'); room.setPanels({ data: el }); room.refresh(); room.dispose();
// refresh() asks opts.guide / opts.gate again (the app calls it when the task's state changed).
// opts.seen: stations already opened in an earlier mount, so the walk goes on where it stood.
// opts.gate(): the guided walk (wizard). Returns { stations: { brief: { done, todo }, ... }, tags?, finish?: { label, go } }.
//   A station is open only up to the first one not done ("next"); the ones after it are locked on the bar and in the picture.
//   A station may have sub-steps: stations.x.subs = { items: [{ label, done }], cur, go(i) }.
// opts.flat: no picture, the same toolbar and panel as a page. The toolbar's last button then leads to the hideout (opts.onEnter3d).
// opts.fullStations: stations whose panel opens over the whole window (on screens wider than 900 px).
// Panels are MOVED into the room (append), never cloned, so ids, listeners and typed values stay. dispose() leaves them detached.
// Titles and labels may be strings or { pl, en }.
(function () {
  'use strict';

  const STATIONS = ['brief', 'data', 'method', 'experiment', 'results'];
  const GLIDE_MS = 1100, OPEN_MS = 380; // the camera's flight, and how far into it the panel opens
  const PANEL_MAX = 720, PANEL_PART = .52, SHEET_PART = .7; // the docked panel's size, as in rooms.css: the camera centres on what it leaves free
  // One painted hideout per track. box = the clickable area [left, top, width, height] as parts of the layer; at = where its label sits (% of the box);
  // cam = the point the camera looks at (parts of the room) and the zoom; layer 0 = the wall, 1 = the furniture in front of it.
  const HIDEOUTS = {
    rag: {
      room: 'room.webp', ratio: 2624 / 6122, near: ['near-l.webp', 'near-r.webp'],
      props: [{ src: 'desk.webp', left: 18.7, width: 27.5, bottom: 3, shadow: [20, 91, 25] }, { src: 'terminal.webp', left: 60, width: 26, bottom: 5, shadow: [62, 89, 23] }],
      spots: {
        brief: { label: { pl: 'Biurko Starej', en: 'Ma’s desk' }, layer: 1, box: [.187, .45, .275, .52], at: [50, 56], cam: [.325, .69, 1.35] },
        data: { label: { pl: 'Regał z Kodeksem', en: 'The Code shelf' }, layer: 0, box: [.06, .15, .19, .65], at: [74, 62], cam: [.155, .47, 1.35] },
        method: { label: { pl: 'Tablica', en: 'The chalkboard' }, layer: 0, box: [.283, .135, .30, .45], at: [78, 101], cam: [.433, .36, 1.4] },
        experiment: { label: { pl: 'Komputer Paragrafa', en: 'The Book’s computer' }, layer: 1, box: [.60, .50, .26, .45], at: [24, 56], cam: [.735, .70, 1.4] },
        results: { label: { pl: 'Tablica z długami', en: 'The debt board' }, layer: 0, box: [.774, .175, .19, .41], at: [12, 103], cam: [.868, .38, 1.4] },
      },
    },
    vision: {
      room: 'room-vision.webp', ratio: 1097 / 2560, near: ['near-l.webp', 'near-r.webp'],
      props: [{ src: 'desk.webp', left: 18.7, width: 27.5, bottom: 3, shadow: [20, 91, 25] }, { src: 'prop-vision.webp', left: 58, width: 29, bottom: 4, shadow: [60, 92, 26] }],
      spots: {
        brief: { label: { pl: 'Biurko Starej', en: 'Ma’s desk' }, layer: 1, box: [.187, .45, .275, .52], at: [50, 56], cam: [.325, .69, 1.35] },
        data: { label: { pl: 'Skrzynie z żołędziami', en: 'Crates of acorns' }, layer: 0, box: [0.058, 0.096, 0.192, 0.665], at: [74, 62], cam: [0.154, 0.428, 1.35] },
        method: { label: { pl: 'Tablica', en: 'The chalkboard' }, layer: 0, box: [0.283, 0.081, 0.302, 0.47], at: [78, 101], cam: [0.434, 0.316, 1.4] },
        experiment: { label: { pl: 'Stół z kamerą', en: 'The camera table' }, layer: 1, box: [0.59, 0.46, 0.28, 0.5], at: [24, 56], cam: [0.730, 0.710, 1.4] },
        results: { label: { pl: 'Tablica podróbek', en: 'The board of fakes' }, layer: 0, box: [0.774, 0.12, 0.19, 0.42], at: [12, 86], cam: [0.869, 0.330, 1.4] },
      },
    },
    complaints: {
      room: 'room-complaints.webp', ratio: 1097 / 2560, near: ['near-l.webp', 'near-r.webp'],
      props: [{ src: 'desk.webp', left: 18.7, width: 27.5, bottom: 3, shadow: [20, 91, 25] }, { src: 'prop-complaints.webp', left: 58, width: 28, bottom: 4, shadow: [60, 92, 25] }],
      spots: {
        brief: { label: { pl: 'Biurko Starej', en: 'Ma’s desk' }, layer: 1, box: [.187, .45, .275, .52], at: [50, 56], cam: [.325, .69, 1.35] },
        data: { label: { pl: 'Przegródki z kartkami', en: 'Pigeonholes of notes' }, layer: 0, box: [0.058, 0.176, 0.195, 0.79], at: [70, 45], cam: [0.155, 0.571, 1.35] },
        method: { label: { pl: 'Tablica', en: 'The chalkboard' }, layer: 0, box: [0.283, 0.047, 0.302, 0.457], at: [78, 101], cam: [0.434, 0.276, 1.4] },
        experiment: { label: { pl: 'Stolik Cichego', en: 'Hush’s table' }, layer: 1, box: [0.59, 0.46, 0.27, 0.5], at: [24, 60], cam: [0.725, 0.710, 1.4] },
        results: { label: { pl: 'Tablica spraw', en: 'The case board' }, layer: 0, box: [0.774, 0.084, 0.19, 0.43], at: [12, 103], cam: [0.869, 0.299, 1.4] },
      },
    },
    forecast: {
      room: 'room-forecast.webp', ratio: 1097 / 2560, near: ['near-l.webp', 'near-r.webp'],
      props: [{ src: 'desk.webp', left: 18.7, width: 27.5, bottom: 3, shadow: [20, 91, 25] }, { src: 'prop-forecast.webp', left: 59, width: 27, bottom: 4, shadow: [61, 92, 24] }],
      spots: {
        brief: { label: { pl: 'Biurko Starej', en: 'Ma’s desk' }, layer: 1, box: [.187, .45, .275, .52], at: [50, 56], cam: [.325, .69, 1.35] },
        data: { label: { pl: 'Regał z księgami', en: 'The ledger shelf' }, layer: 0, box: [0.058, 0.107, 0.192, 0.66], at: [74, 62], cam: [0.154, 0.437, 1.35] },
        method: { label: { pl: 'Tablica', en: 'The chalkboard' }, layer: 0, box: [0.283, 0.09, 0.302, 0.455], at: [78, 101], cam: [0.434, 0.318, 1.4] },
        experiment: { label: { pl: 'Biurko Paragrafa', en: 'The Book’s desk' }, layer: 1, box: [0.6, 0.46, 0.26, 0.5], at: [24, 56], cam: [0.730, 0.710, 1.4] },
        results: { label: { pl: 'Mapa rewirów', en: 'The map of turfs' }, layer: 0, box: [0.774, 0.126, 0.19, 0.42], at: [12, 103], cam: [0.869, 0.336, 1.4] },
      },
    },
    maint: {
      room: 'room-maint.webp', ratio: 1097 / 2560, near: ['near-l.webp', 'near-r.webp'],
      props: [{ src: 'desk.webp', left: 18.7, width: 27.5, bottom: 3, shadow: [20, 91, 25] }, { src: 'prop-maint.webp', left: 57, width: 29, bottom: 4, shadow: [59, 92, 26] }],
      spots: {
        brief: { label: { pl: 'Biurko Starej', en: 'Ma’s desk' }, layer: 1, box: [.187, .45, .275, .52], at: [50, 56], cam: [.325, .69, 1.35] },
        data: { label: { pl: 'Półka Kluchy', en: 'Wrench’s shelf' }, layer: 0, box: [0.058, 0.12, 0.192, 0.66], at: [74, 62], cam: [0.154, 0.450, 1.35] },
        method: { label: { pl: 'Tablica', en: 'The chalkboard' }, layer: 0, box: [0.283, 0.1, 0.302, 0.455], at: [78, 101], cam: [0.434, 0.328, 1.4] },
        experiment: { label: { pl: 'Kocioł K1', en: 'Boiler K1' }, layer: 1, box: [0.58, 0.44, 0.28, 0.52], at: [20, 58], cam: [0.720, 0.700, 1.4] },
        results: { label: { pl: 'Zegary i alarm', en: 'Gauges and alarm' }, layer: 0, box: [0.81, 0.233, 0.155, 0.216], at: [12, 103], cam: [0.888, 0.341, 1.4] },
      },
    },
  };
  const TXT = {
    pl: { bar: 'Stanowiska', exit: 'Zwykła strona', exitTitle: 'Przełączcie na zwykły widok strony', save: 'Zapisz plik', saveTitle: 'Pobierzcie plik zespołu', wide: 'Poszerz lub zwęź panel', full: 'Na cały ekran', fullTitle: 'Otwórzcie panel na pełnym ekranie', back: 'Pokaż kryjówkę', homeTitle: 'Zamknijcie panel i zobaczcie całą kryjówkę', backTitle: 'Zamknijcie pełny ekran, panel stanie obok kryjówki', close: 'Zamknij', prev: 'Poprzednie stanowisko', next: 'Następne stanowisko', back1: 'Wstecz', enter3d: 'Kryjówka', enter3dTitle: 'Przejdźcie do kryjówki z tymi samymi stanowiskami', locked: 'Najpierw skończcie bieżące stanowisko: ', todo: 'Aby przejść dalej: ', doLabel: 'Do zrobienia', doneLabel: 'Zrobione', warnLabel: 'Sprawdzone', ready: 'Gotowe – możecie przejść dalej.', canvas: 'Kryjówka gangu. Stanowiska są też na pasku przycisków.', opened: 'Otwarte stanowisko: ' },
    en: { bar: 'Stations', exit: 'Plain page', exitTitle: 'Switch to the plain page view', save: 'Save file', saveTitle: 'Download the team file', wide: 'Widen or narrow panel', full: 'Full screen', fullTitle: 'Open the panel full screen', back: 'Show the hideout', homeTitle: 'Close the panel and see the whole hideout', backTitle: 'Leave full screen, the panel moves beside the hideout', close: 'Close', prev: 'Previous station', next: 'Next station', back1: 'Back', enter3d: 'Hideout', enter3dTitle: 'Go to the hideout with the same stations', locked: 'Finish the current station first: ', todo: 'To go on: ', doLabel: 'To do', doneLabel: 'Done', warnLabel: 'Checked', ready: 'Done – you can go on.', canvas: 'The gang’s hideout. The stations are also on the button bar.', opened: 'Station opened: ' },
  };
  // The walk through a room: five stations in a fixed order. The guide at the bottom names the next one, the panel
  // says what to do at this one (opts.steps overrides the lines per station: { brief: 'text' | { pl, en }, ... }).
  const GUIDE = {
    pl: {
      step: (n, t) => `Krok ${n} z ${t}`, start: 'Przejdźcie pięć stanowisk po kolei. Zacznijcie od pierwszego.', next: 'Dalej:', go: 'Otwórzcie', finish: 'Zamknijcie',
      done: 'Wszystkie stanowiska odwiedzone. Wrócicie do każdego z paska u góry.', seen: 'odwiedzone', nextMark: 'następne',
      tip: 'Rozejrzyjcie się: ruszajcie myszą albo przeciągnijcie obraz.',
      steps: { brief: 'Przeczytajcie zadanie: co system ma robić i na jakich danych.', data: 'Obejrzyjcie dane, na których pracuje system.', method: 'Zobaczcie, jak powstaje rozwiązanie: z czego je zbudujecie.', experiment: 'Zbudujcie pierwszą wersję, uruchomcie ją i zapiszcie wynik. Potem zmieniajcie po jednej rzeczy.', results: 'Obejrzyjcie zapisane eksperymenty i wynik końcowy.' },
    },
    en: {
      step: (n, t) => `Step ${n} of ${t}`, start: 'Go through the five stations in order. Start with the first one.', next: 'Next:', go: 'Open', finish: 'Close',
      done: 'All stations visited. You can return to any of them from the bar at the top.', seen: 'visited', nextMark: 'next',
      tip: 'Look around: move the mouse or drag the picture.',
      steps: { brief: 'Read the brief: what the system should do and on what data.', data: 'Look at the data the system works on.', method: 'See how the solution is built: what you will make it from.', experiment: 'Build the first version, run it and save the result. Then change one thing at a time.', results: 'Look at your saved experiments and the final result.' },
    },
  };
  const live = new WeakMap(); // host -> handle, so a second mount into the same host disposes the first
  let uid = 0;

  function el(tag, attrs = {}, kids = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) { if (v === true) e.setAttribute(k, ''); else if (v !== false && v != null) e.setAttribute(k, v); }
    for (const k of [].concat(kids)) e.append(k);
    return e;
  }

  function mount(opts) {
    const { host, track, onOpen, onClose, onExit2d } = opts;
    const lang = opts.lang === 'en' ? 'en' : 'pl', L = TXT[lang], id = 'room' + (++uid);
    const titles = opts.titles || {};
    // Copy may be a plain string or { pl, en }.
    const tr = v => (v && typeof v === 'object') ? (v[lang] ?? v.pl ?? v.en) : v;
    if (live.has(host)) live.get(host).dispose();
    host.replaceChildren();
    const reducedMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

    // ---- DOM ----
    const flat = !!opts.flat;
    const rootEl = el('div', { class: 'room-root' + (opts.gate ? ' is-wizard' : '') + (flat ? ' is-flat room-fallback' : ''), 'data-room-track': track, 'data-room-status': 'loading', 'data-room-station': 'none' });
    const G = GUIDE[lang], N = STATIONS.length, numOf = s => STATIONS.indexOf(s) + 1;
    const doOf = s => tr((opts.steps || {})[s]) || G.steps[s];
    // The guide: what to open next, with a button that goes there. Shown while no station is open.
    const guideText = el('p', { class: 'room-guide-text' }), guideBtn = el('button', { type: 'button', class: 'room-guide-btn' }), guideTip = el('p', { class: 'room-guide-tip' }, G.tip);
    const hint = el('div', { class: 'room-hint room-guide' }, [el('div', { class: 'room-guide-row' }, [guideText, guideBtn]), guideTip]);
    // Stations opened so far. opts.seen restores a walk the app kept (the room is mounted again on a language or team switch).
    const seen = new Set((Array.isArray(opts.seen) ? opts.seen : []).filter(s => STATIONS.includes(s)));
    const fullAt = (Array.isArray(opts.fullStations) ? opts.fullStations : []).filter(s => STATIONS.includes(s));
    // Wizard state (opts.gate): read fresh on every progress(); frontier = the first station not done.
    let gateNow = null;
    const gateRead = () => { if (!opts.gate) return null; try { const g = opts.gate(); return g && g.stations ? g : null; } catch (e) { console.warn('Rooms: gate failed', e); return null; } };
    const gDone = s => !!(gateNow && gateNow.stations[s] && gateNow.stations[s].done);
    const frontier = () => STATIONS.find(s => !gDone(s)) || null;
    const allowed = s => !gateNow || STATIONS.indexOf(s) <= (frontier() ? STATIONS.indexOf(frontier()) : STATIONS.length - 1);
    const liveEl = el('div', { class: 'room-live', 'aria-live': 'polite', role: 'status' });
    const btns = {};
    const bar = el('div', { class: 'room-toolbar', role: 'toolbar', 'aria-label': L.bar });
    const btnText = {};
    for (const s of STATIONS) {
      btnText[s] = el('span', { class: 'room-btn-t' }, tr(titles[s]) || s);
      btns[s] = el('button', { type: 'button', class: 'room-btn', 'data-station': s }, [el('span', { class: 'room-n' }, String(numOf(s))), btnText[s], el('span', { class: 'room-tag', hidden: true }), el('span', { class: 'room-sr room-btn-state' })]);
      bar.append(btns[s]);
    }
    const saveBtn = opts.onSave ? el('button', { type: 'button', class: 'room-btn room-save', 'data-room-save': true, title: L.saveTitle }, L.save) : null;
    if (saveBtn) bar.append(saveBtn);
    const exitBtn = el('button', { type: 'button', class: 'room-btn room-2d', 'data-room-2d': true, title: flat ? L.enter3dTitle : L.exitTitle, hidden: flat && !opts.onEnter3d }, flat ? L.enter3d : L.exit);
    bar.append(exitBtn);
    const titleEl = el('h2', { class: 'room-panel-title', id: id + '-title', tabindex: '-1' });
    const wideBtn = el('button', { type: 'button', class: 'room-icon room-wide-btn', 'data-room-wide': true, 'aria-label': L.wide, 'aria-pressed': 'false', title: L.wide }, '↔');
    const fullBtn = el('button', { type: 'button', class: 'room-full-btn', 'data-room-full': true, 'aria-pressed': 'false', title: L.fullTitle }, L.full);
    const prevBtn = el('button', { type: 'button', class: 'room-icon', 'data-room-prev': true, 'aria-label': L.prev, title: L.prev }, '‹');
    const nextBtn = el('button', { type: 'button', class: 'room-icon', 'data-room-next': true, 'aria-label': L.next, title: L.next }, '›');
    const closeBtn = el('button', { type: 'button', class: 'room-icon', 'data-room-close': true, 'aria-label': L.close, title: L.close + ' (Esc)' }, '×');
    const slots = {};
    const body = el('div', { class: 'room-panel-body' });
    for (const s of STATIONS) { slots[s] = el('div', { class: 'room-slot', 'data-station': s, hidden: true }); body.append(slots[s]); }
    const stepEl = el('span', { class: 'room-step' }), doEl = el('p', { class: 'room-panel-do', 'data-label': L.doLabel || '' });
    const navEl = el('div', { class: 'room-panel-nav' }, [fullBtn, wideBtn, prevBtn, nextBtn, closeBtn]);
    const head = el('header', { class: 'room-panel-head' }, [el('div', { class: 'room-panel-heading' }, [stepEl, titleEl]), navEl]);
    const onwardBtn = el('button', { type: 'button', class: 'room-onward', 'data-room-onward': true });
    const backBtn = el('button', { type: 'button', class: 'room-back', 'data-room-back': true, hidden: true });
    const todoEl = el('p', { class: 'room-todo', 'aria-live': 'polite', hidden: true });
    // Wizard in 3D: Next sits at the top right of the panel (where "Wróć do pokoju" was), and the foot ends with
    // "Wróć do pokoju", which closes the panel and shows the whole room with the done stations ticked green.
    const homeBtn = el('button', { type: 'button', class: 'room-home', 'data-room-home': true, title: L.homeTitle, hidden: true }, L.back);
    const foot = el('footer', { class: 'room-panel-foot' }, [backBtn, todoEl, onwardBtn, homeBtn]);
    if (opts.gate && !flat) { navEl.prepend(onwardBtn); homeBtn.hidden = false; rootEl.classList.add('is-wizard-3d'); }
    const panel = el('section', { class: 'room-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': titleEl.id, hidden: true }, [head, doEl, body, foot]);
    rootEl.append(hint, bar, panel, liveEl);
    host.append(rootEl);
    setPanels(opts.panels || {});

    let station = 'none', disposed = false, pendingOpen = 0, keepFull = false; // keepFull: full screen was asked for, so the next station opens the same way
    const handle = { open, close, setPanels, setData, refresh: () => { if (!disposed) progress(); }, status: 'loading', dispose, _debug: { camera: () => null, spot: () => null } };
    live.set(host, handle);
    const setStatus = s => { handle.status = s; rootEl.dataset.roomStatus = s; if (s !== 'disposed') opts.host.dataset.roomStatus = s; };
    const titleOf = s => tr(titles[s]) || (g3 && g3.byKey[s] && g3.byKey[s].label) || s;

    // Where the walk stands: the first station not opened yet is "next" (toolbar, 3D label and the guide say so).
    // opts.guide(seenStations) lets the app steer the walk by what the task still needs (say, three experiments, not
    // one visit): { station, text } = go there and do that, { done: true, text } = nothing left, { tags: { experiment:
    // '1/3' } } = a count shown on a toolbar button. Without a station (or without opts.guide) the visit order leads.
    const nextOf = () => STATIONS.find(s => !seen.has(s)) || null;
    let onwardTo = null, guideTo = null; // where the panel's onward button and the guide's button lead
    function progress() {
      gateNow = gateRead();
      if (gateNow) { progressGate(); return; }
      let ov = null;
      if (opts.guide) { try { ov = opts.guide([...seen]) || null; } catch (e) { console.warn('Rooms: guide failed', e); } }
      const led = !!ov && (ov.done || STATIONS.includes(ov.station)), nx = led ? (ov.done ? null : ov.station) : nextOf();
      for (const s of STATIONS) {
        const st = s === nx ? 'next' : seen.has(s) ? 'done' : '';
        btns[s].classList.toggle('is-done', st === 'done'); btns[s].classList.toggle('is-next', st === 'next');
        btns[s].querySelector('.room-btn-state').textContent = st === 'done' ? ` (${G.seen})` : st === 'next' ? ` (${G.nextMark})` : '';
        const tag = ov && ov.tags && ov.tags[s], tagEl = btns[s].querySelector('.room-tag'); tagEl.textContent = tag || ''; tagEl.hidden = !tag;
        const lab = g3 && g3.byKey[s] && g3.byKey[s].lab; if (lab && lab.userData.setState) lab.userData.setState(st);
      }
      guideTo = nx; rootEl.dataset.roomNext = nx || 'none';
      guideText.textContent = led ? ov.text : !nx ? G.done : seen.size ? `${G.step(numOf(nx), N)}. ${doOf(nx)}` : G.start;
      guideBtn.hidden = !nx; if (nx) guideBtn.textContent = `${G.go}: ${numOf(nx)}. ${titleOf(nx)} \u2192`;
      guideTip.hidden = seen.size > 0;
      if (station !== 'none') {
        const i = STATIONS.indexOf(station), here = led && nx === station;
        // Onward: to the station the app asks for; none while the work is at this station; else the next in order.
        onwardTo = led ? (here ? null : nx) : STATIONS[i + 1] || null;
        stepEl.textContent = G.step(i + 1, N); doEl.textContent = here ? ov.text : doOf(station);
        foot.hidden = here;
        onwardBtn.textContent = onwardTo ? `${G.next} ${numOf(onwardTo)}. ${titleOf(onwardTo)} \u2192` : G.finish;
      }
    }
    // The wizard: toolbar states (done / next / locked), the guide names the next station and its task, and the panel foot
    // has Back (previous station) and Next (enabled only when this station is done; otherwise the missing step is named).
    let finishGo = null, subNext = null, subBack = null, subGo = null;
    function progressGate() {
      const fr = frontier(), g = gateNow, todoOf = s => (g.stations[s] && tr(g.stations[s].todo)) || doOf(s);
      for (const s of STATIONS) {
        const st = gDone(s) ? 'done' : s === fr ? 'next' : 'locked', b = btns[s];
        b.classList.toggle('is-done', st === 'done'); b.classList.toggle('is-next', st === 'next'); b.classList.toggle('is-locked', st === 'locked');
        b.disabled = st === 'locked'; b.setAttribute('aria-disabled', String(st === 'locked')); b.title = st === 'locked' && fr ? L.locked + `${numOf(fr)}. ${titleOf(fr)}` : '';
        b.querySelector('.room-btn-state').textContent = st === 'done' ? ` (${G.seen})` : st === 'next' ? ` (${G.nextMark})` : ` (${L.locked.replace(/: $/, '')})`;
        const tag = g.tags && g.tags[s], tagEl = b.querySelector('.room-tag'); tagEl.textContent = tag || ''; tagEl.hidden = !tag;
        const lab = g3 && g3.byKey[s] && g3.byKey[s].lab; if (lab && lab.userData.setState) lab.userData.setState(st === 'locked' ? '' : st);
      }
      guideTo = fr; rootEl.dataset.roomNext = fr || 'none';
      guideText.textContent = fr ? `${G.step(numOf(fr), N)} · ${titleOf(fr)}: ${todoOf(fr)}` : (g.finish && tr(g.finish.text)) || G.done;
      guideBtn.hidden = !fr && !(g.finish && g.finish.go); guideBtn.textContent = fr ? `${G.go}: ${numOf(fr)}. ${titleOf(fr)} \u2192` : (g.finish ? `${tr(g.finish.label)} \u2192` : '');
      guideTip.hidden = true;
      finishGo = g.finish && g.finish.go || null;
      if (station === 'none') return;
      const i = STATIONS.indexOf(station), nxt = STATIONS[i + 1] || null, prev = STATIONS[i - 1] || null;
      const sub = g.stations[station] && g.stations[station].subs, c = sub ? Math.max(0, Math.min(sub.items.length - 1, sub.cur | 0)) : 0, it = sub ? sub.items[c] : null;
      const done = sub && c < sub.items.length - 1 ? !!it.done : gDone(station), todo = (it && tr(it.todo)) || todoOf(station);
      subGo = sub ? sub.go : null; subBack = sub && c > 0 ? c - 1 : null; subNext = sub && c < sub.items.length - 1 ? c + 1 : null;
      stepEl.textContent = G.step(i + 1, N) + (it ? ` \u00b7 ${tr(it.label)}` : '');
      // A done station says so in its task frame too, not only in the foot (a stale task read as still to do).
      // A station can be passable and still not good (station 2 with faulty photos left in training): yellow, with the reason.
      const warn = done && g.stations[station] && g.stations[station].warn ? tr(g.stations[station].warn) : '';
      doEl.textContent = warn || (done ? L.ready : todo); doEl.dataset.label = warn ? (L.warnLabel || L.doLabel || '') : done ? (L.doneLabel || L.doLabel || '') : (L.doLabel || ''); doEl.classList.toggle('is-done', done && !warn); doEl.classList.toggle('is-warn', !!warn);
      foot.hidden = false; prevBtn.hidden = nextBtn.hidden = true;
      backBtn.hidden = subBack == null && !prev;
      backBtn.textContent = subBack != null ? `\u2190 ${L.back1}: ${tr(sub.items[subBack].label)}` : prev ? `\u2190 ${L.back1}: ${numOf(prev)}. ${titleOf(prev)}` : '';
      onwardTo = done && subNext == null ? nxt : null;
      onwardBtn.textContent = subNext != null ? `${G.next} ${tr(sub.items[subNext].label)} \u2192` : nxt ? `${G.next} ${numOf(nxt)}. ${titleOf(nxt)} \u2192` : (g.finish ? `${tr(g.finish.label)} \u2192` : G.finish);
      onwardBtn.disabled = !done; onwardBtn.setAttribute('aria-disabled', String(!done));
      todoEl.hidden = false; todoEl.textContent = done ? L.ready : L.todo + todo; todoEl.classList.toggle('is-ready', done && !warn);
    }
    // Full screen: the open panel covers the window so the task has room; any move to another station (the onward
    // button, the arrows, the toolbar) and Esc bring the 3D room back with the panel beside it.
    function setFull(v) {
      v = !!v && station !== 'none' && !flat; if (panel.classList.contains('is-full') === v) return;
      panel.classList.toggle('is-full', v); rootEl.dataset.roomPanel = v ? "full" : "side"; panel.setAttribute('aria-modal', String(v));
      fullBtn.setAttribute('aria-pressed', String(v)); fullBtn.textContent = v ? L.back : L.full; fullBtn.title = v ? L.backTitle : L.fullTitle;
    }
    function show(s) {
      clearTimeout(pendingOpen);
      if (!STATIONS.includes(s)) return;
      if (!allowed(s)) { refuse(s); return; }
      
      // Flat wizard: the panel is in the page flow, so a move to another station starts at its top (as a sub-step does).
      const moved = flat && station !== 'none' && s !== station;
      station = s; rootEl.dataset.roomStation = s; seen.add(s); progress(); body.scrollTop = 0;
      for (const k of STATIONS) { slots[k].hidden = k !== s; btns[k].setAttribute('aria-pressed', String(k === s)); }
      titleEl.textContent = titleOf(s);
      panel.hidden = false; hint.classList.add('is-gone');
      liveEl.textContent = L.opened + titleOf(s);
      // Keep focus on the panel's own buttons (prev/next) or inside the shown slot; otherwise start at the title.
      const a = document.activeElement;
      if (!a || !(head.contains(a) || slots[s].contains(a))) titleEl.focus({ preventScroll: true });
      if ((keepFull || fullAt.includes(s)) && innerWidth > 900) setFull(true);
      if (moved && rootEl.getBoundingClientRect().top < 0) rootEl.scrollIntoView({ block: 'start' });
      if (onOpen) onOpen(s);
      if (gateNow) progress();
    }
    function open(s) { if (!STATIONS.includes(s) || !allowed(s)) { if (STATIONS.includes(s)) refuse(s); return; } if (g3) g3.glideTo(s); show(s); }
    // User-initiated: glide first, open on arrival (at once when there is no 3D view).
    // A locked station (wizard): say which station comes first and point at it.
    function refuse(s) { const fr = frontier(); liveEl.textContent = L.locked + (fr ? `${numOf(fr)}. ${titleOf(fr)}` : ''); if (fr) { const b = btns[fr]; b.classList.remove('is-pulse'); void b.offsetWidth; b.classList.add('is-pulse'); } }
    function visit(s) {
      clearTimeout(pendingOpen);
      if (!allowed(s)) { refuse(s); return; }
      if (!g3) { show(s); return; }
      const ms = g3.glideTo(s);
      if (ms <= 0) show(s); else pendingOpen = setTimeout(() => { if (!disposed) show(s); }, ms);
    }
    function close() {
      clearTimeout(pendingOpen);
      if (station === 'none' || flat) return;
      setFull(false);
      const was = station, focusBack = panel.contains(document.activeElement) || document.activeElement === document.body;
      station = 'none'; rootEl.dataset.roomStation = 'none';
      panel.hidden = true; hint.classList.remove('is-gone');
      for (const k of STATIONS) { slots[k].hidden = true; btns[k].setAttribute('aria-pressed', 'false'); }
      if (g3) g3.glideHome();
      if (focusBack) { btns[was].focus({ preventScroll: true }); }
      if (onClose) onClose();
    }
    function step(d) { if (station === 'none') return; const s = STATIONS[(STATIONS.indexOf(station) + d + STATIONS.length) % STATIONS.length]; open(s); }
    function setData() { /* the hideout is a painting: it shows no live data */ }
    function setPanels(panels) {
      const had = panel.contains(document.activeElement);
      for (const s of STATIONS) if (panels && panels[s]) slots[s].replaceChildren(panels[s]);
      if (had && !panel.contains(document.activeElement)) titleEl.focus({ preventScroll: true });
    }

    const domOff = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); domOff.push(() => t.removeEventListener(ev, fn, o)); };
    for (const s of STATIONS) on(btns[s], 'click', () => visit(s));
    if (saveBtn) on(saveBtn, 'click', () => { if (opts.onSave) opts.onSave(); });
    on(exitBtn, 'click', () => { if (flat) { if (opts.onEnter3d) opts.onEnter3d(); } else if (onExit2d) onExit2d(); });
    on(wideBtn, 'click', () => { const w = panel.classList.toggle('is-wide'); wideBtn.setAttribute('aria-pressed', String(w)); });
    on(fullBtn, 'click', () => { keepFull = !panel.classList.contains('is-full'); setFull(keepFull); });
    on(prevBtn, 'click', () => step(-1));
    on(nextBtn, 'click', () => step(1));
    on(closeBtn, 'click', close);
    on(homeBtn, 'click', close);
    on(onwardBtn, 'click', () => { if (onwardBtn.disabled) return; if (gateNow && subNext != null && subGo) { subGo(subNext); body.scrollTop = 0; if (flat) rootEl.scrollIntoView({ block: 'start' }); return; } if (onwardTo) open(onwardTo); else if (gateNow && finishGo) { close(); finishGo(); } else close(); });
    on(backBtn, 'click', () => { if (gateNow && subBack != null && subGo) { subGo(subBack); body.scrollTop = 0; return; } const i = STATIONS.indexOf(station); if (i > 0) open(STATIONS[i - 1]); });
    on(guideBtn, 'click', () => { if (guideTo) visit(guideTo); else if (gateNow && finishGo) finishGo(); });
    on(window, 'keydown', e => {
      if (e.key !== 'Escape' || station === 'none' || e.defaultPrevented || flat) return;
      const a = document.activeElement;
      if (a && a !== document.body && !rootEl.contains(a)) return;
      // First Esc: from full screen to the docked panel. Second Esc: back to the whole hideout.
      e.preventDefault(); if (panel.classList.contains('is-full')) { keepFull = false; setFull(false); } else { close(); if (g3) g3.glideHome(); }
    });

    // ---- the painted stage ----
    let g3 = null;
    if (flat) setStatus('flat'); else {
      g3 = stage(HIDEOUTS[track] || HIDEOUTS.rag);
      setStatus('ready');
      for (const s of STATIONS) if (!tr(titles[s])) btnText[s].textContent = g3.byKey[s].label;
    }
    progress();
    if (flat) { const st = STATIONS.includes(opts.start) && allowed(opts.start) ? opts.start : (frontier() || STATIONS[STATIONS.length - 1]); show(st); }

    // Layers share one world, W = width of the painted room in px. cam = offset from the room's middle, zoom z, and o: 0 whole room .. 1 at a station.
    function stage(def) {
      const off = [], son = (t, ev, fn) => { t.addEventListener(ev, fn); off.push(() => t.removeEventListener(ev, fn)); };
      const pic = (cls, src) => el('img', { class: cls, src: 'assets/gang/' + src + (window.ASSET_V ? '?v=' + window.ASSET_V : ''), alt: '', draggable: 'false' });
      const fine = matchMedia('(pointer: fine)').matches, mouseLooks = e => fine && !reducedMotion && e.pointerType === 'mouse';
      const layers = [el('div', { class: 'stage-layer' }, [pic('stage-room', def.room)]), el('div', { class: 'stage-layer' })], DEPTH = [1, 1.16];
      for (const p of def.props) {
        const sh = el('i', { class: 'stage-shadow' }), im = pic('stage-prop', p.src);
        sh.style.cssText = `left:${p.shadow[0]}%;top:${p.shadow[1]}%;width:${p.shadow[2]}%`; im.style.cssText = `left:${p.left}%;width:${p.width}%;bottom:${p.bottom}%`;
        layers[1].append(sh, im);
      }
      const nearL = pic('stage-near is-l', def.near[0]), nearR = pic('stage-near is-r', def.near[1]);
      const root = el('div', { class: 'stage', role: 'group', 'aria-label': L.canvas }, [el('div', { class: 'stage-world' }, layers), nearL, nearR]);
      const byKey = {};
      for (const s of STATIONS) {
        const d = def.spots[s], label = tr(d.label), txt = el('span', { class: 'stage-tag' }, [el('b', {}, String(numOf(s))), label]), st = el('span', { class: 'room-sr' });
        const b = el('button', { type: 'button', class: 'stage-spot', 'data-spot': s }, [txt, st]), [x, y, w, h] = d.box;
        b.style.cssText = `left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;--lx:${d.at[0]}%;--ly:${d.at[1]}%`;
        layers[d.layer].append(b);
        byKey[s] = { ...d, label, b, lab: { userData: { setState(v) { b.dataset.state = v || (gateNow ? 'locked' : ''); st.textContent = v === 'done' ? ` (${G.seen})` : v === 'next' ? ` (${G.nextMark})` : ''; } } } };
        son(b, 'click', () => { if (!dragged) visit(s); });
        son(b, 'focus', () => { if (b.matches(':focus-visible')) { pan = clamp((d.cam[0] - .5) * 2.6, -1, 1); kick(); } });
      }
      rootEl.prepend(root);

      const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), RATIO = def.ratio;
      let W = 1, cam = { x: 0, y: 0, z: 1, o: 0 }, from = null, to = null, t0 = 0, raf = 0, pan = 0, tilt = 0, look = 0, lookY = 0, cur = null, drag = null, dragged = false;
      // The camera that puts a station in the middle of the area its panel leaves free, never past the painted room.
      function goal(key) {
        if (!key) return { x: 0, y: 0, z: 1, o: 0 };
        const vw = root.clientWidth, vh = root.clientHeight, s = byKey[key], small = vw <= 900, d = DEPTH[s.layer], z = small ? .82 : s.cam[2], sc = 1 + (z - 1) * d;
        const pw = small ? 0 : Math.min(PANEL_MAX, vw * PANEL_PART), ph = small ? vh * SHEET_PART : 0, H = W * RATIO, e = 6 / z, ay = s.cam[1] - (small && s.layer ? .06 : 0);
        return { x: clamp(((s.cam[0] - .5) * W + pw / 2 / sc) / d, vw / 2 / z - W / 2 + e, W / 2 - (vw / 2 - pw + 30) / z - e), y: clamp(((ay - .5) * H + ph / 2 / sc) / d, vh / 2 / z - H / 2 + e, H / 2 - (vh / 2 - ph + 30) / z - e), z, o: 1 };
      }
      function paint() {
        const vw = root.clientWidth, vh = root.clientHeight, room = Math.max(0, (W - vw) / 2 - 2), slack = Math.max(0, (W * RATIO - vh) / 2 - 1);
        const x = cam.x + look * (room * (1 - cam.o) + 5 * cam.o), y = cam.y + lookY * slack * (1 - cam.o);
        layers.forEach((l, i) => { const d = DEPTH[i], s = 1 + (cam.z - 1) * d; l.style.transform = `translate3d(${-(x * d + W / 2) * s}px,${-(y * d + W * RATIO / 2) * s}px,0) scale(${s})`; });
        // The trunks slide off as the camera moves in, and lean out of the way at the ends of the room.
        const nw = nearL.offsetWidth, out = cam.o * nw * 1.05, side = nw * .1, sc = 1 + cam.o * .2;
        nearL.style.transform = `translate3d(${-out - Math.max(0, -look) * side - look * 14}px,${-lookY * 8}px,0) scale(${sc})`;
        nearR.style.transform = `translate3d(${out + Math.max(0, look) * side - look * 14}px,${-lookY * 8}px,0) scale(${sc})`;
      }
      const ease = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
      function tick(now) {
        raf = 0; let more = false;
        if (to) { const u = clamp((now - t0) / GLIDE_MS, 0, 1), e = ease(u); for (const k of 'xyzo') cam[k] = from[k] + (to[k] - from[k]) * e; if (u < 1) more = true; else to = null; }
        const f = reducedMotion || drag ? 1 : .07; look += (pan - look) * f; lookY += (tilt - lookY) * f; if (Math.abs(pan - look) + Math.abs(tilt - lookY) > .002) more = true;
        paint(); if (more) kick();
      }
      function fly(key) {
        cur = key; root.classList.toggle('is-open', !!key); for (const s of STATIONS) byKey[s].b.tabIndex = key ? -1 : 0;
        const g = goal(key); if (reducedMotion) { cam = g; to = null; paint(); return 0; }
        from = { ...cam }; to = g; t0 = performance.now(); kick(); return OPEN_MS;
      }
      const size = () => {
        const vw = root.clientWidth, vh = root.clientHeight; if (!vw || !vh) return;
        W = Math.max(vw * 1.06, vh * 1.04 / RATIO); layers.forEach(l => { l.style.width = W + 'px'; l.style.height = W * RATIO + 'px'; }); cam = goal(cur); to = null; paint();
      };
      // A mouse looks around by moving, a finger (or a mouse under reduced motion) by dragging.
      son(root, 'pointerdown', e => { if (!cur && !mouseLooks(e)) drag = { x: e.clientX, pan, moved: false }; });
      son(root, 'pointermove', e => {
        const b = root.getBoundingClientRect();
        if (drag) {
          const d = e.clientX - drag.x;
          if (Math.abs(d) > 6 && !drag.moved) { drag.moved = true; root.setPointerCapture(e.pointerId); }
          if (drag.moved) { pan = clamp(drag.pan - d / Math.max(60, (W - b.width) / 2), -1, 1); kick(); }
        } else if (mouseLooks(e)) { pan = clamp(((e.clientX - b.left) / b.width * 2 - 1) * 1.25, -1, 1); tilt = (e.clientY - b.top) / b.height * 2 - 1; kick(); }
      });
      for (const n of ['pointerup', 'pointercancel']) son(root, n, () => { dragged = !!(drag && drag.moved); drag = null; setTimeout(() => { dragged = false; }, 0); });
      const ro = new ResizeObserver(size); ro.observe(root); size();
      handle._debug = {
        camera: () => ({ ...cam, look, moving: !!to }),
        spot(key) { const r = byKey[key].b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
      };
      return { byKey, glideTo: fly, glideHome: () => fly(null), dispose() { cancelAnimationFrame(raf); ro.disconnect(); off.forEach(f => f()); root.remove(); } };
    }

    function dispose() {
      if (disposed) return;
      disposed = true; clearTimeout(pendingOpen);
      if (g3) { g3.dispose(); g3 = null; }
      domOff.forEach(f => f()); domOff.length = 0;
      if (live.get(host) === handle) live.delete(host);
      // The panels belong to the app: take them out of the slots first, so they survive (detached, listeners and
      // typed values intact) instead of going away with the room.
      for (const s of STATIONS) slots[s].replaceChildren();
      rootEl.remove();
      handle.status = 'disposed';
    }
    return handle;
  }

  window.Rooms = { STATIONS: STATIONS.slice(), supported: () => true, mount };
})();
