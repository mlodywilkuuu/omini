const SAVE_KEY = "ecommerce-empire-save-v1";
const initialState = {
  day: 1, hour: 8, paused: false, speed: 1,
  cash: 500000, revenue: 0, expenses: 0, orders: 0, customers: 120, sellers: 8,
  reputation: 52, level: 1, xp: 0,
  company: "NovaMarket", country: "Polska", region: "Europa",
  facilities: { warehouses: 0, lockers: 0, vans: 0, hubs: 0 },
  unlocked: ["Polska"],
  countries: [
    {name:"Polska", region:"Europa", population:37.6, demand:68, competition:58, unlocked:true, launched:true, revenue:0},
    {name:"Niemcy", region:"Europa", population:84.5, demand:91, competition:92, cost:180000, unlocked:true, launched:false},
    {name:"Czechy", region:"Europa", population:10.9, demand:61, competition:54, cost:90000, unlocked:true, launched:false},
    {name:"Francja", region:"Europa", population:68.4, demand:85, competition:87, cost:210000, unlocked:true, launched:false},
    {name:"Wielka Brytania", region:"Europa", population:68.3, demand:88, competition:94, cost:220000, unlocked:true, launched:false},
    {name:"USA", region:"Ameryka Północna", population:334, demand:99, competition:99, cost:650000, unlocked:true, launched:false},
    {name:"Kanada", region:"Ameryka Północna", population:40, demand:73, competition:78, cost:260000, unlocked:true, launched:false},
    {name:"Brazylia", region:"Ameryka Południowa", population:216, demand:79, competition:72, cost:320000, unlocked:true, launched:false},
    {name:"Japonia", region:"Azja", population:124, demand:86, competition:95, cost:480000, unlocked:true, launched:false},
    {name:"Chiny", region:"Azja", population:1410, demand:100, competition:100, cost:900000, unlocked:true, launched:false},
    {name:"Indie", region:"Azja", population:1430, demand:94, competition:91, cost:520000, unlocked:true, launched:false},
    {name:"Australia", region:"Oceania", population:27, demand:70, competition:69, cost:280000, unlocked:true, launched:false}
  ],
  log: ["Firma NovaMarket rozpoczęła działalność w Polsce z 8 sprzedawcami i 120 klientami."]
};
let state = load();
let activeTab = "overview";
let selectedCountry = "Polska";
let toastTimer;

function load() {
  try { const saved = JSON.parse(localStorage.getItem(SAVE_KEY)); return saved ? {...structuredClone(initialState), ...saved, facilities:{...initialState.facilities,...saved.facilities}} : structuredClone(initialState); }
  catch { return structuredClone(initialState); }
}
function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function money(n) { return new Intl.NumberFormat("pl-PL",{style:"currency",currency:"PLN",maximumFractionDigits:0}).format(n); }
function num(n) { return new Intl.NumberFormat("pl-PL",{maximumFractionDigits:0}).format(n); }
function addLog(message) { state.log.unshift("Dzień "+state.day+": "+message); state.log = state.log.slice(0,8); }
function notify(message) {
  const el=document.querySelector("#toast"); if(!el) return;
  el.textContent=message; el.classList.add("show"); clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function tick() {
  if(state.paused) return;
  state.hour += 1;
  if(state.hour >= 24) { state.hour=0; state.day++; dailyEconomy(); }
  render();
}
function dailyEconomy() {
  const launched=state.countries.filter(c=>c.launched).length;
  const infrastructure=state.facilities.warehouses*85+state.facilities.lockers*32+state.facilities.vans*48+state.facilities.hubs*120;
  const dailyOrders=Math.max(2,Math.floor((state.customers*0.035+state.sellers*1.7+state.reputation*0.12+launched*3)*(1+state.facilities.hubs*0.08)));
  const avgOrder=145+state.level*8;
  const sales=dailyOrders*avgOrder;
  const commission=sales*0.085;
  const shipping=state.facilities.vans* dailyOrders*1.2 + state.facilities.hubs*35;
  const costs=180+infrastructure+shipping+launched*220;
  state.orders+=dailyOrders; state.revenue+=commission; state.expenses+=costs;
  state.cash+=commission-costs;
  state.customers+=Math.max(1,Math.floor(dailyOrders*0.7*(state.reputation/60)));
  state.xp+=dailyOrders*2;
  if(state.xp>=state.level*250) { state.xp-=state.level*250; state.level++; addLog("Awans firmy! Osiągnięto poziom "+state.level+"."); }
  if(state.cash<0) addLog("Uwaga: ujemne saldo. Ogranicz koszty lub zwiększ sprzedaż.");
  if(state.day%7===0) addLog("Tygodniowy raport: "+num(dailyOrders)+" zamówień, prowizja "+money(commission)+".");
}
function startGameLoop(){ setInterval(tick, 2400 / state.speed); }
function setSpeed(speed){state.speed=speed;clearInterval(gameTimer);gameTimer=setInterval(gameTick,2400/state.speed);render();notify("Tempo gry: x"+speed);}
function buy(type) {
  const items={
    warehouses:{label:"Magazyn regionalny",cost:180000,key:"warehouses",desc:"Większa przepustowość składowania i realizacji."},
    lockers:{label:"Sieć 10 paczkomatów",cost:95000,key:"lockers",desc:"Tańsze dostawy ostatniej mili i wygoda klientów."},
    vans:{label:"Flota 5 samochodów",cost:145000,key:"vans",desc:"Własne dostawy i większa kontrola nad terminami."},
    hubs:{label:"Centrum sortowania",cost:420000,key:"hubs",desc:"Automatyzuje przepływ paczek i zwiększa skalę."}
  };
  const item=items[type]; if(state.cash<item.cost){notify("Za mało środków. Potrzeba "+money(item.cost));return;}
  state.cash-=item.cost; state.facilities[item.key]++; state.expenses+=item.cost;
  addLog("Zakupiono: "+item.label+"."); save(); render(); notify("Inwestycja zrealizowana.");
}
function launchCountry(name) {
  const c=state.countries.find(x=>x.name===name); if(!c||c.launched)return;
  const cost=c.cost||150000;
  if(state.cash<cost){notify("Brakuje "+money(cost)+" na wejście na ten rynek.");return;}
  state.cash-=cost; state.expenses+=cost; c.launched=true; state.unlocked.push(name);
  addLog("Uruchomiono sprzedaż na rynku: "+name+"."); save(); render(); notify("Nowy rynek otwarty: "+name);
}
function tabButton(id,label,icon){return '<button class="nav-item '+(activeTab===id?'active':'')+'" data-tab="'+id+'"><span>'+icon+'</span>'+label+'</button>';}
function metric(label,value,sub,icon,trend=""){return '<div class="metric-card"><div class="metric-top"><span>'+label+'</span><span class="metric-icon">'+icon+'</span></div><div class="metric-value">'+value+'</div><div class="metric-sub">'+(trend?'<b>'+trend+'</b> · ':'')+sub+'</div></div>';}
function render(){
  const profit=state.revenue-state.expenses;
  const launched=state.countries.filter(c=>c.launched).length;
  document.querySelector("#app").innerHTML=`
  <div class="shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">E</div><div><strong>EMPIRE</strong><small>COMMERCE GROUP</small></div></div>
      <div class="company-switch"><div class="company-avatar">N</div><div><b>${state.company}</b><small>Poziom ${state.level} · ${state.country}</small></div><span class="chevron">⌄</span></div>
      <div class="nav-label">ZARZĄDZANIE</div>
      <nav>
        ${tabButton("overview","Przegląd","◫")}
        ${tabButton("world","Mapa świata","◎")}
        ${tabButton("market","Marketplace","▦")}
        ${tabButton("logistics","Logistyka","▤")}
        ${tabButton("finance","Finanse","◈")}
      </nav>
      <div class="sidebar-bottom"><div class="status-line"><i></i> Symulacja aktywna</div><div class="sidebar-note">E-COMMERCE EMPIRE <span>v0.1.0</span></div></div>
    </aside>
    <main class="main">
      <header class="topbar"><div><div class="breadcrumb">IMPERIUM <span>/</span> ${({overview:"CENTRUM DOWODZENIA",world:"GLOBALNA EKSPANSJA",market:"HANDEL",logistics:"OPERACJE LOGISTYCZNE",finance:"FINANSE"})[activeTab]}</div><h1>${({overview:"Centrum dowodzenia",world:"Mapa globalnej ekspansji",market:"Marketplace",logistics:"Sieć logistyczna",finance:"Finanse i wyniki"})[activeTab]}</h1></div>
      <div class="top-actions"><div class="game-clock"><span>◷</span><div><b>DZIEŃ ${state.day}</b><small>${String(state.hour).padStart(2,"0")}:00</small></div></div><button class="icon-button" id="pause" title="Pauza">${state.paused?"▶":"Ⅱ"}</button><div class="speed-control"><button data-speed="1" class="${state.speed===1?"chosen":""}">1×</button><button data-speed="2" class="${state.speed===2?"chosen":""}">2×</button><button data-speed="4" class="${state.speed===4?"chosen":""}">4×</button></div><div class="cash-pill"><small>DOSTĘPNA GOTÓWKA</small><b>${money(state.cash)}</b></div></div></header>
      <section class="content">
      ${activeTab==="overview"?overview(profit,launched):activeTab==="world"?world():activeTab==="market"?market():activeTab==="logistics"?logistics():finance(profit)}
      </section>
    </main>
  </div><div id="toast" class="toast"></div>`;
  bind();
}
function overview(profit,launched){
return `
  <div class="welcome-row"><div><div class="eyebrow"><span class="live-dot"></span> RAPORT OPERACYJNY · DZIEŃ ${state.day}</div><h2>Witaj w centrum dowodzenia.</h2><p>Buduj sieć handlową, rozwijaj logistykę i zdobywaj kolejne rynki.</p></div><button class="primary-button" data-tab="world">＋ Eksploruj rynki</button></div>
  <div class="metric-grid">
    ${metric("Gotówka",money(state.cash),"Płynne środki","◈")}
    ${metric("Przychód z prowizji",money(state.revenue),"Łącznie od początku gry","↗")}
    ${metric("Zamówienia",num(state.orders),"Zrealizowane transakcje","▤")}
    ${metric("Klienci",num(state.customers),"Baza aktywnych klientów","♙")}
  </div>
  <div class="dashboard-grid"><div class="panel map-panel"><div class="panel-heading"><div><span class="eyebrow">GLOBALNY ZASIĘG</span><h3>Twoje rynki</h3></div><button class="text-button" data-tab="world">Otwórz mapę ↗</button></div>
  <div class="mini-map"><div class="map-glow"></div><svg viewBox="0 0 760 330" role="img" aria-label="Schematyczna mapa świata"><path class="continent" d="M75 80l45-28 55 9 25 35-18 25-35 7-14 40-30 4-17-31-34-12-10-28zm95 126 36 8 26 34-13 37-20-10-11-34zm175-145 38-20 62 12 26 34-24 25-46-5-23 27-25-14-25-35zm82 93 42-15 35 18 11 43-34 40-24-17-18-36zm97-108 50-28 88 8 56 32-19 38-51 9-22 33-46-12-21-35-41-6zm104 142 44 2 24 31-20 31-38-11-23-29z"/></svg>
  ${[[390,155,"Polska"],[330,135,"Niemcy"],[180,130,"USA"],[600,145,"Chiny"],[660,230,"Australia"]].map(([x,y,n])=>'<button class="map-pin '+(state.countries.find(c=>c.name===n)?.launched?'on':'')+'" style="left:'+(x/760*100)+'%;top:'+(y/330*100)+'%" data-country="'+n+'" title="'+n+'"></button>').join("")}
  <div class="map-legend"><span><i class="pin-on"></i> Aktywny rynek</span><span><i></i> Potencjalny rynek</span></div></div>
  <div class="map-footer"><div><b>${launched} / ${state.countries.length}</b><small>Aktywne rynki</small></div><div><b>${state.facilities.lockers*10}</b><small>Punkty odbioru</small></div><div><b>${state.facilities.warehouses}</b><small>Magazyny</small></div></div></div>
  <div class="panel activity-panel"><div class="panel-heading"><div><span class="eyebrow">NA ŻYWO</span><h3>Dziennik firmy</h3></div><span class="live-tag">LIVE</span></div><div class="activity-list">${state.log.map((l,i)=>'<div class="activity-item"><span class="activity-dot '+(i===0?'fresh':'')+'"></span><p>'+l+'</p></div>').join("")}</div></div></div>
  <div class="section-heading"><div><span class="eyebrow">ROZWÓJ BIZNESU</span><h3>Szybkie inwestycje</h3></div><span class="muted">Rozbuduj możliwości operacyjne</span></div>
  <div class="investment-grid">${investmentCard("warehouse","Magazyn regionalny","180 000 zł","Zwiększa możliwości składowania.","▤")}${investmentCard("lockers","10 paczkomatów","95 000 zł","Buduje własną sieć odbioru.","▥")}${investmentCard("vans","Flota dostawcza","145 000 zł","Uruchamia własne dostawy.","▱")}</div>`;
}
function investmentCard(type,title,cost,desc,icon){return '<div class="investment-card"><div class="investment-icon">'+icon+'</div><div class="investment-copy"><b>'+title+'</b><p>'+desc+'</p><small>'+cost+'</small></div><button class="buy-button" data-buy="'+type+'">Inwestuj ↗</button></div>';}
function world(){
 const c=state.countries.find(x=>x.name===selectedCountry)||state.countries[0];
 return `<div class="welcome-row"><div><div class="eyebrow">12 RYNKÓW STARTOWYCH · 6 REGIONÓW</div><h2>Świat jest Twoim rynkiem.</h2><p>Wybierz kraj, sprawdź potencjał i uruchom lokalną działalność.</p></div><div class="world-stat"><b>${state.countries.filter(x=>x.launched).length}</b><small>AKTYWNE RYNKI</small></div></div>
 <div class="world-layout"><div class="panel world-map-panel"><div class="panel-heading"><div><span class="eyebrow">GLOBAL NETWORK</span><h3>Mapa ekspansji</h3></div><span class="map-scale">ŚWIAT · 2026</span></div><div class="world-map"><svg viewBox="0 0 900 440"><path class="continent" d="M70 105l65-40 95 8 55 53-25 43-60 12-24 68-45 8-29-53-53-18-20-43zm115 270 57 10 38 40-28 18-40-18zm195-300 62-30 91 18 42 48-38 35-65-8-35 43-38-20-35-50zm80 145 62-25 52 28 17 58-43 55-37-22-25-50zm123-158 76-42 130 14 75 45-30 54-75 10-30 50-62-18-30-53-55-10zm120 210 58 3 35 45-30 45-48-15-30-40z"/></svg>${state.countries.map((x,i)=>{const pos=[[34,39],[39,35],[42,42],[36,33],[37,28],[20,42],[21,34],[28,75],[82,45],[77,39],[69,53],[88,78]][i];return '<button class="country-dot '+(x.launched?'launched':'')+' '+(selectedCountry===x.name?'selected':'')+'" style="left:'+pos[0]+'%;top:'+pos[1]+'%" data-country="'+x.name+'" title="'+x.name+'"></button>';}).join("")}</div><div class="map-legend"><span><i class="pin-on"></i> Działający rynek</span><span><i></i> Dostępny rynek</span></div></div>
 <div class="panel country-panel"><div class="country-flag">'+flag(c.name)+'</div><span class="eyebrow">WYBRANY RYNEK</span><h2>'+c.name+'</h2><p class="country-region">'+c.region+'</p><div class="country-stats"><div><small>POPULACJA</small><b>'+num(c.population)+' mln</b></div><div><small>POTENCJAŁ POPYTU</small><b>'+c.demand+'/100</b></div><div><small>KONKURENCJA</small><b>'+c.competition+'/100</b></div></div><div class="demand-bar"><i style="width:'+c.demand+'%"></i></div>'+(c.launched?'<div class="launched-banner">✓ Rynek aktywny — sprzedaż działa</div>':'<div class="launch-cost"><small>KOSZT WEJŚCIA NA RYNEK</small><b>'+money(c.cost||150000)+'</b></div><button class="primary-button full" data-launch="'+c.name+'">Uruchom działalność <span>→</span></button>')+'</div></div>
 <div class="section-heading"><div><span class="eyebrow">PORTFEL RYNKÓW</span><h3>Wybierz kolejny kraj</h3></div></div><div class="country-grid">'+state.countries.map(x=>'<button class="country-chip '+(x.launched?'is-live':'')+'" data-country="'+x.name+'"><span>'+flag(x.name)+'</span><b>'+x.name+'</b><small>'+(x.launched?'AKTYWNY':x.region)+'</small></button>').join("")+'</div>`;
}
function flag(n){return ({Polska:"🇵🇱",Niemcy:"🇩🇪",Czechy:"🇨🇿",Francja:"🇫🇷","Wielka Brytania":"🇬🇧",USA:"🇺🇸",Kanada:"🇨🇦",Brazylia:"🇧🇷",Japonia:"🇯🇵",Chiny:"🇨🇳",Indie:"🇮🇳",Australia:"🇦🇺"})[n]||"🌐";}
function market(){return `<div class="welcome-row"><div><div class="eyebrow">HANDEL WIELOSTRONNY</div><h2>Twój marketplace.</h2><p>Przyciągaj sprzedawców, buduj zaufanie i zwiększaj liczbę transakcji.</p></div><div class="market-badge">● PLATFORM ONLINE</div></div><div class="metric-grid">${metric("Sprzedawcy",num(state.sellers),"Aktywni partnerzy","♙")}${metric("Klienci",num(state.customers),"Zarejestrowani kupujący","♧")}${metric("Zamówienia",num(state.orders),"Wszystkie transakcje","▤")}${metric("Prowizja", "8,5%","Od wartości zamówienia","％")}</div><div class="market-grid"><div class="panel"><div class="panel-heading"><div><span class="eyebrow">ROZWÓJ PLATFORMY</span><h3>Centrum sprzedawców</h3></div></div><p class="panel-description">Sprzedawcy wystawiają produkty, a platforma pobiera prowizję od każdej transakcji. Rozbuduj bazę partnerów, aby zwiększyć wybór i ruch.</p><div class="big-number">'+num(state.sellers)+'</div><small class="muted">PARTNERÓW HANDLOWYCH</small><button class="primary-button full spaced" id="recruit">Pozyskaj 10 sprzedawców · 12 000 zł</button></div><div class="panel"><div class="panel-heading"><div><span class="eyebrow">DOŚWIADCZENIE KLIENTA</span><h3>Jakość platformy</h3></div></div><div class="reputation-score">'+state.reputation+'<small>/100</small></div><div class="demand-bar"><i style="width:'+state.reputation+'%"></i></div><p class="panel-description">Reputacja wpływa na konwersję, pozyskiwanie klientów i tempo wzrostu marketplace.</p><button class="secondary-button full" id="improve">Popraw obsługę · 8 000 zł</button></div></div>`;}
function logistics(){const f=state.facilities;return `<div class="welcome-row"><div><div class="eyebrow">FULFILLMENT & LAST MILE</div><h2>Kontroluj przepływ paczek.</h2><p>Inwestuj w aktywa, które dają kontrolę nad dostawą od magazynu do klienta.</p></div><div class="world-stat"><b>${f.warehouses+f.hubs+f.lockers+f.vans}</b><small>AKTYWA LOGISTYCZNE</small></div></div><div class="logistics-grid">${[['warehouses','▤','Magazyny','Przechowywanie zapasów i kompletacja zamówień.',180000,f.warehouses,'+ 1 magazyn'],['lockers','▥','Paczkomaty','Własne punkty odbioru przesyłek.',95000,f.lockers,'+ 10 punktów'],['vans','▱','Flota dostawcza','Samochody i dostawy ostatniej mili.',145000,f.vans,'+ 5 pojazdów'],['hubs','▦','Centra sortowania','Regionalne sortownie i automatyzacja.',420000,f.hubs,'+ 1 centrum']].map(([id,ic,title,desc,cost,count,action])=>'<div class="panel asset-card"><div class="asset-head"><div class="investment-icon">'+ic+'</div><span class="asset-count">'+count+' szt.</span></div><h3>'+title+'</h3><p class="panel-description">'+desc+'</p><div class="asset-bottom"><div><small>KOSZT INWESTYCJI</small><b>'+money(cost)+'</b></div><button class="buy-button" data-buy="'+id+'">'+action+'</button></div></div>').join("")}</div><div class="panel logistics-note"><div class="investment-icon">↗</div><div><b>Wskazówka strategiczna</b><p>Magazyny zwiększają zdolność obsługi, paczkomaty obniżają zależność od kurierów, a sortownie pozwalają skalować sieć międzynarodową.</p></div></div>`;}
function finance(profit){return `<div class="welcome-row"><div><div class="eyebrow">FINANCE & PERFORMANCE</div><h2>Finanse przedsiębiorstwa.</h2><p>Monitoruj płynność, przychody, koszty i rentowność całej grupy.</p></div><button class="secondary-button" id="reset">↻ Nowa gra</button></div><div class="metric-grid">${metric("Gotówka",money(state.cash),"Saldo dostępne","◈")}${metric("Przychody",money(state.revenue),"Prowizje od sprzedaży","↗")}${metric("Koszty",money(state.expenses),"Inwestycje i operacje","↘")}${metric("Wynik netto",money(profit),"Przychody minus koszty",profit>=0?"＋":"−")}</div><div class="finance-grid"><div class="panel"><span class="eyebrow">WYNIK FINANSOWY</span><h3>Przepływ kapitału</h3><div class="finance-bars"><div><span>Przychody</span><div class="bar-track"><i style="width:'+Math.min(100,state.revenue/Math.max(1,state.revenue,state.expenses)*100)+'%"></i></div><b>'+money(state.revenue)+'</b></div><div><span>Koszty</span><div class="bar-track cost"><i style="width:'+Math.min(100,state.expenses/Math.max(1,state.revenue,state.expenses)*100)+'%"></i></div><b>'+money(state.expenses)+'</b></div></div></div><div class="panel"><span class="eyebrow">STRUKTURA FIRMY</span><h3>Aktywa operacyjne</h3><div class="finance-list"><div><span>Magazyny</span><b>'+state.facilities.warehouses+'</b></div><div><span>Paczkomaty</span><b>'+state.facilities.lockers*10+'</b></div><div><span>Pojazdy</span><b>'+state.facilities.vans*5+'</b></div><div><span>Sortownie</span><b>'+state.facilities.hubs+'</b></div><div><span>Rynki</span><b>'+state.countries.filter(c=>c.launched).length+'</b></div></div></div></div><div class="panel save-panel"><div><b>Zapis gry</b><p>Postęp zapisuje się automatycznie w pamięci tej przeglądarki.</p></div><span class="saved-label">✓ AUTOZAPIS</span></div>`;}
function bind(){
 document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;render();}));
 document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>buy(b.dataset.buy)));
 document.querySelectorAll("[data-country]").forEach(b=>b.addEventListener("click",()=>{selectedCountry=b.dataset.country;if(activeTab!=="world")activeTab="world";render();}));
 document.querySelectorAll("[data-launch]").forEach(b=>b.addEventListener("click",()=>launchCountry(b.dataset.launch)));
 document.querySelectorAll("[data-speed]").forEach(b=>b.addEventListener("click",()=>setSpeed(Number(b.dataset.speed))));
 document.querySelector("#pause")?.addEventListener("click",()=>{state.paused=!state.paused;render();notify(state.paused?"Gra wstrzymana":"Gra wznowiona");});
 document.querySelector("#recruit")?.addEventListener("click",()=>{if(state.cash<12000){notify("Za mało środków.");return;}state.cash-=12000;state.expenses+=12000;state.sellers+=10;addLog("Do marketplace dołączyło 10 nowych sprzedawców.");save();render();});
 document.querySelector("#improve")?.addEventListener("click",()=>{if(state.cash<8000){notify("Za mało środków.");return;}state.cash-=8000;state.expenses+=8000;state.reputation=Math.min(100,state.reputation+8);addLog("Poprawiono standard obsługi klienta.");save();render();});
 document.querySelector("#reset")?.addEventListener("click",()=>{if(confirm("Czy na pewno rozpocząć nową grę? Bieżący zapis zostanie usunięty.")){state=structuredClone(initialState);save();render();notify("Rozpoczęto nową grę.");}});
}
function gameTick(){if(!state.paused){state.hour++;if(state.hour>=24){state.hour=0;state.day++;dailyEconomy();}save();render();}}
render();
let gameTimer=setInterval(gameTick,2400/state.speed);
