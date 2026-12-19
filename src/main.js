const SAVE_KEY = "ecommerce-empire-save-v1";
const initialState = {
  day: 1, hour: 8, paused: false, speed: 1,
  cash: 500000, revenue: 0, expenses: 0, orders: 0, customers: 120, sellers: 8,
  reputation: 52, level: 1, xp: 0,
  company: "NovaMarket", country: "Polska", region: "Europa",
  facilities: { warehouses: 0, lockers: 0, vans: 0, hubs: 0 },
  mapObjects: [], factories: [], products: [{id:"phone",name:"Smartfon",price:899,cost:520,promo:0},{id:"audio",name:"Słuchawki",price:249,cost:105,promo:0},{id:"coffee",name:"Ekspres do kawy",price:499,cost:260,promo:0}], contracts: [], deliveryPrice:12.99, deliveryCost:18.5,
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
  try { const saved = JSON.parse(localStorage.getItem(SAVE_KEY)); return saved ? {...structuredClone(initialState), ...saved, facilities:{...initialState.facilities,...saved.facilities},mapObjects:saved.mapObjects||[],factories:saved.factories||[],products:saved.products||structuredClone(initialState.products),contracts:saved.contracts||[],deliveryPrice:saved.deliveryPrice??12.99,deliveryCost:saved.deliveryCost??18.5} : structuredClone(initialState); }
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
  const avgOrder=state.products.reduce((sum,p)=>sum+p.price*(1-p.promo/100),0)/Math.max(1,state.products.length);
  const promoBoost=state.products.reduce((sum,p)=>sum+p.promo,0)/Math.max(1,state.products.length);
  const adjustedOrders=Math.max(1,Math.floor(dailyOrders*(1+promoBoost/180)));
  const sales=adjustedOrders*avgOrder;
  const commission=sales*0.085;
  const deliveryMargin=(state.deliveryPrice-state.deliveryCost)*adjustedOrders;
  const shipping=state.facilities.vans* adjustedOrders*1.2 + state.facilities.hubs*35;
  const production=state.factories.reduce((sum,f)=>sum+Math.max(0,f.quantity||0),0);
  const costs=180+infrastructure+shipping+launched*220+Math.max(0,-deliveryMargin);
  state.orders+=adjustedOrders; state.revenue+=commission+Math.max(0,deliveryMargin); state.expenses+=costs;
  state.cash+=commission-costs+Math.max(0,deliveryMargin);
  state.customers+=Math.max(1,Math.floor(adjustedOrders*0.7*(state.reputation/60)));
  state.xp+=adjustedOrders*2;
  if(production>0 && state.day%7===0) addLog("Fabryki wyprodukowały "+num(production*7)+" sztuk towaru w tym tygodniu.");
  if(state.xp>=state.level*250) { state.xp-=state.level*250; state.level++; addLog("Awans firmy! Osiągnięto poziom "+state.level+"."); }
  if(state.cash<0) addLog("Uwaga: ujemne saldo. Ogranicz koszty lub zwiększ sprzedaż.");
  if(state.day%7===0) addLog("Tygodniowy raport: "+num(dailyOrders)+" zamówień, prowizja "+money(commission)+".");
}
function setSpeed(speed){
  state.speed = speed;
  if (gameTimer) clearInterval(gameTimer);
  gameTimer = setInterval(gameTick, 2400 / state.speed);
  save();
  render();
  notify("Tempo gry: x" + speed);
}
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
      <div class="brand"><div class="brand-mark">E</div><div><strong>EMPIRE</strong><small>GRUPA HANDLOWA</small></div></div>
      <div class="company-switch"><div class="company-avatar">N</div><div><b>${state.company}</b><small>Poziom ${state.level} · ${state.country}</small></div><span class="chevron">⌄</span></div>
      <div class="nav-label">ZARZĄDZANIE</div>
      <nav>
        ${tabButton("overview","Przegląd","◫")}
        ${tabButton("world","Mapa świata","◎")}
        ${tabButton("market","Marketplace","▦")}
        ${tabButton("logistics","Logistyka","▤")}
        ${tabButton("factories","Fabryki","⚙")}
        ${tabButton("finance","Finanse","◈")}
      </nav>
      <div class="sidebar-bottom"><div class="status-line"><i></i> Symulacja aktywna</div><div class="sidebar-note">E-COMMERCE EMPIRE <span>v0.1.0</span></div></div>
    </aside>
    <main class="main">
      <header class="topbar"><div><div class="breadcrumb">IMPERIUM <span>/</span> ${({overview:"CENTRUM DOWODZENIA",world:"GLOBALNA EKSPANSJA",market:"HANDEL",logistics:"OPERACJE LOGISTYCZNE",finance:"FINANSE",factories:"PRODUKCJA"})[activeTab]}</div><h1>${({overview:"Centrum dowodzenia",world:"Mapa globalnej ekspansji",market:"Marketplace",logistics:"Sieć logistyczna",finance:"Finanse i wyniki",factories:"Fabryki i produkcja"})[activeTab]}</h1></div>
      <div class="top-actions"><div class="game-clock"><span>◷</span><div><b>DZIEŃ ${state.day}</b><small>${String(state.hour).padStart(2,"0")}:00</small></div></div><button class="icon-button" id="pause" title="Pauza">${state.paused?"▶":"Ⅱ"}</button><div class="speed-control"><button data-speed="1" class="${state.speed===1?"chosen":""}">1×</button><button data-speed="2" class="${state.speed===2?"chosen":""}">2×</button><button data-speed="4" class="${state.speed===4?"chosen":""}">4×</button></div><div class="cash-pill"><small>DOSTĘPNA GOTÓWKA</small><b>${money(state.cash)}</b></div></div></header>
      <section class="content">
      ${activeTab==="overview"?overview(profit,launched):activeTab==="world"?world():activeTab==="market"?market():activeTab==="logistics"?logistics():activeTab==="factories"?factories():finance(profit)}
      </section>
    </main>
  </div><div id="toast" class="toast"></div>`;
  bind();
  if(activeTab==="world") initRealMap();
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
  <div class="panel activity-panel"><div class="panel-heading"><div><span class="eyebrow">NA ŻYWO</span><h3>Dziennik firmy</h3></div><span class="live-tag">NA ŻYWO</span></div><div class="activity-list">${state.log.map((l,i)=>'<div class="activity-item"><span class="activity-dot '+(i===0?'fresh':'')+'"></span><p>'+l+'</p></div>').join("")}</div></div></div>
  <div class="section-heading"><div><span class="eyebrow">ROZWÓJ BIZNESU</span><h3>Szybkie inwestycje</h3></div><span class="muted">Rozbuduj możliwości operacyjne</span></div>
  <div class="investment-grid">${investmentCard("warehouse","Magazyn regionalny","180 000 zł","Zwiększa możliwości składowania.","▤")}${investmentCard("lockers","10 paczkomatów","95 000 zł","Buduje własną sieć odbioru.","▥")}${investmentCard("vans","Flota dostawcza","145 000 zł","Uruchamia własne dostawy.","▱")}</div>`;
}
function investmentCard(type,title,cost,desc,icon){return '<div class="investment-card"><div class="investment-icon">'+icon+'</div><div class="investment-copy"><b>'+title+'</b><p>'+desc+'</p><small>'+cost+'</small></div><button class="buy-button" data-buy="'+type+'">Inwestuj ↗</button></div>';}
function world(){return '<div class="welcome-row"><div><div class="eyebrow">MAPA ŚWIATA</div><h2>Buduj swoje imperium.</h2><p>Wybierz obiekt, a potem kliknij miejsce na mapie.</p></div></div><div class="panel map-tools"><button class="secondary-button" data-place="warehouse">Magazyn · 180 000 zł</button> <button class="secondary-button" data-place="factory">Fabryka · 350 000 zł</button> <button class="secondary-button" data-place="hub">Sortownia · 420 000 zł</button> <button class="secondary-button" data-place="locker">Paczkomat · 9 500 zł</button><p id="map-hint">Wybierz obiekt do budowy.</p></div><div class="panel real-map-panel"><div id="real-world-map"></div></div><div class="panel"><b>Postawione obiekty</b>'+state.mapObjects.map(o=>'<p>'+o.label+' — '+o.lat.toFixed(3)+', '+o.lng.toFixed(3)+'</p>').join("")+'</div><div class="country-grid">'+state.countries.map(x=>'<button class="country-chip" data-country="'+x.name+'">'+flag(x.name)+' '+x.name+'</button>').join("")+'</div>';}
function flag(n){return ({Polska:"🇵🇱",Niemcy:"🇩🇪",Czechy:"🇨🇿",Francja:"🇫🇷","Wielka Brytania":"🇬🇧",USA:"🇺🇸",Kanada:"🇨🇦",Brazylia:"🇧🇷",Japonia:"🇯🇵",Chiny:"🇨🇳",Indie:"🇮🇳",Australia:"🇦🇺"})[n]||"🌐";}
function market(){return '<div class="welcome-row"><div><div class="eyebrow">CENY I PROMOCJE</div><h2>Zarządzaj ofertą.</h2><p>Ustal ceny sprzedaży i rabaty produktów.</p></div></div><div class="panel">'+state.products.map(p=>'<div class="product-row"><b>'+p.name+'</b><label>Cena (zł)<input type="number" data-price="'+p.id+'" value="'+p.price+'"></label><label>Rabat (%)<input type="number" min="0" max="90" data-promo="'+p.id+'" value="'+p.promo+'"></label><b>'+money(p.price*(1-p.promo/100))+'</b></div>').join("")+'<button class="primary-button" id="save-products">Zapisz ceny i promocje</button></div>';}
function logistics(){const providers=[["inpost","InPost","Polska",12.5],["dhl","DHL","Polska, Niemcy, Francja, USA, Japonia",24],["dpd","DPD","Polska, Niemcy, Czechy, Francja",18],["ups","UPS","Europa, Ameryka Północna, Azja",29]];return '<div class="welcome-row"><div><div class="eyebrow">UMOWY I DOSTAWY</div><h2>Operatorzy logistyczni.</h2><p>Podpisuj umowy i ustalaj, ile klient płaci za dostawę.</p></div></div><div class="panel delivery-settings"><label>Cena dostawy dla klienta (zł)<input id="delivery-price" type="number" value="'+state.deliveryPrice+'"></label><label>Koszt przewoźnika (zł)<input id="delivery-cost" type="number" value="'+state.deliveryCost+'"></label><b>Dopłata firmy: '+money(Math.max(0,state.deliveryCost-state.deliveryPrice))+' / paczkę</b><button class="primary-button" id="save-delivery">Zapisz stawki</button></div><div class="provider-grid">'+providers.map(p=>{const active=state.contracts.includes(p[0]);return '<div class="panel"><h3>'+p[1]+'</h3><p class="panel-description">Obsługiwane rynki: '+p[2]+'</p><b>'+money(p[3])+' / paczkę</b><button class="primary-button full" data-contract="'+p[0]+'">'+(active?"Rozwiąż umowę":"Podpisz umowę · 5 000 zł")+'</button></div>'}).join("")+'</div>';}
function finance(profit){return `<div class="welcome-row"><div><div class="eyebrow">FINANSE I WYNIKI</div><h2>Finanse przedsiębiorstwa.</h2><p>Monitoruj płynność, przychody, koszty i rentowność całej grupy.</p></div><button class="secondary-button" id="reset">↻ Nowa gra</button></div><div class="metric-grid">${metric("Gotówka",money(state.cash),"Saldo dostępne","◈")}${metric("Przychody",money(state.revenue),"Prowizje od sprzedaży","↗")}${metric("Koszty",money(state.expenses),"Inwestycje i operacje","↘")}${metric("Wynik netto",money(profit),"Przychody minus koszty",profit>=0?"＋":"−")}</div><div class="finance-grid"><div class="panel"><span class="eyebrow">WYNIK FINANSOWY</span><h3>Przepływ kapitału</h3><div class="finance-bars"><div><span>Przychody</span><div class="bar-track"><i style="width:'+Math.min(100,state.revenue/Math.max(1,state.revenue,state.expenses)*100)+'%"></i></div><b>'+money(state.revenue)+'</b></div><div><span>Koszty</span><div class="bar-track cost"><i style="width:'+Math.min(100,state.expenses/Math.max(1,state.revenue,state.expenses)*100)+'%"></i></div><b>'+money(state.expenses)+'</b></div></div></div><div class="panel"><span class="eyebrow">STRUKTURA FIRMY</span><h3>Aktywa operacyjne</h3><div class="finance-list"><div><span>Magazyny</span><b>'+state.facilities.warehouses+'</b></div><div><span>Paczkomaty</span><b>'+state.facilities.lockers*10+'</b></div><div><span>Pojazdy</span><b>'+state.facilities.vans*5+'</b></div><div><span>Sortownie</span><b>'+state.facilities.hubs+'</b></div><div><span>Rynki</span><b>'+state.countries.filter(c=>c.launched).length+'</b></div></div></div></div><div class="panel save-panel"><div><b>Zapis gry</b><p>Postęp zapisuje się automatycznie w pamięci tej przeglądarki.</p></div><span class="saved-label">✓ ZAPIS AUTOMATYCZNY</span></div>`;}
function bind(){
 document.querySelectorAll("[data-place]").forEach(b=>b.addEventListener("click",()=>{window.pendingBuild=b.dataset.place;document.querySelector("#map-hint").textContent="Kliknij wybrane miejsce na mapie."; }));
 document.querySelector("#build-factory")?.addEventListener("click",()=>{if(state.cash<350000){notify("Za mało środków.");return;}state.cash-=350000;state.expenses+=350000;state.factories.push({id:"f"+Date.now(),name:"Fabryka NovaMarket",product:"phone",quantity:100});save();render();});
 document.querySelectorAll("[data-save-factory]").forEach(b=>b.addEventListener("click",()=>{const f=state.factories.find(x=>x.id===b.dataset.saveFactory);f.product=document.querySelector('[data-factory-product="'+f.id+'"]').value;f.quantity=Math.max(0,Number(document.querySelector('[data-factory-qty="'+f.id+'"]').value)||0);save();notify("Zapisano plan produkcji.");}));
 document.querySelector("#save-products")?.addEventListener("click",()=>{state.products.forEach(p=>{p.price=Math.max(1,Number(document.querySelector('[data-price="'+p.id+'"]').value)||1);p.promo=Math.max(0,Math.min(90,Number(document.querySelector('[data-promo="'+p.id+'"]').value)||0));});save();render();});
 document.querySelector("#save-delivery")?.addEventListener("click",()=>{state.deliveryPrice=Math.max(0,Number(document.querySelector("#delivery-price").value)||0);state.deliveryCost=Math.max(0,Number(document.querySelector("#delivery-cost").value)||0);save();render();});
 document.querySelectorAll("[data-contract]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.contract;if(state.contracts.includes(id))state.contracts=state.contracts.filter(x=>x!==id);else if(state.cash>=5000){state.cash-=5000;state.expenses+=5000;state.contracts.push(id);state.deliveryCost=({inpost:12.5,dhl:24,dpd:18,ups:29})[id]||state.deliveryCost;}else{notify("Za mało środków.");return;}save();render();}));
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

function factories(){return '<div class="welcome-row"><div><div class="eyebrow">PRODUKCJA</div><h2>Fabryki i linie produkcyjne</h2><p>Buduj zakłady i decyduj, co oraz ile mają produkować.</p></div></div><div class="panel"><b>Nowa fabryka · 350 000 zł</b><button class="primary-button" id="build-factory">Zbuduj fabrykę</button></div>'+state.factories.map((f)=>'<div class="panel factory-row"><b>'+f.name+'</b><label>Produkt<select data-factory-product="'+f.id+'"><option value="phone" '+(f.product==="phone"?"selected":"")+' >Smartfon</option><option value="audio" '+(f.product==="audio"?"selected":"")+' >Słuchawki</option><option value="coffee" '+(f.product==="coffee"?"selected":"")+' >Ekspres do kawy</option></select></label><label>Sztuk dziennie<input type="number" min="0" value="'+f.quantity+'" data-factory-qty="'+f.id+'"></label><button class="buy-button" data-save-factory="'+f.id+'">Zapisz</button></div>').join("");}
function initRealMap(){
  const el = document.getElementById("real-world-map");
  if (!el) return;
  if (!window.L) {
    el.innerHTML = '<div class="map-error"><b>Mapa nie została załadowana.</b><p>Sprawdź połączenie z internetem i odśwież stronę. Mapa korzysta z OpenStreetMap.</p></div>';
    return;
  }
  if (window.empireMap) window.empireMap.remove();
  const map = window.L.map(el).setView([51.9, 19.1], 5);
  window.empireMap = map;
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap"
  }).addTo(map);
  state.mapObjects.forEach(o => window.L.marker([o.lat, o.lng]).addTo(map).bindPopup(o.label));
  map.on("click", e => {
    const type = window.pendingBuild;
    if (!type) { notify("Najpierw wybierz obiekt do budowy."); return; }
    const costs = {warehouse:180000, factory:350000, hub:420000, locker:9500};
    if (state.cash < costs[type]) { notify("Za mało środków."); return; }
    const id = "o" + Date.now();
    const label = ({warehouse:"Magazyn",factory:"Fabryka",hub:"Sortownia",locker:"Paczkomat"})[type];
    state.cash -= costs[type];
    state.expenses += costs[type];
    state.mapObjects.push({id,label,lat:e.latlng.lat,lng:e.latlng.lng});
    if (type === "factory") state.factories.push({id:"f"+Date.now(),name:"Fabryka NovaMarket",product:"phone",quantity:100});
    window.pendingBuild = null;
    save();
    render();
    notify("Zbudowano: " + label + ".");
  });
  setTimeout(() => map.invalidateSize(), 100);
}
function gameTick(){if(!state.paused){state.hour++;if(state.hour>=24){state.hour=0;state.day++;dailyEconomy();}save();render();}}
render();
let gameTimer = setInterval(gameTick, 2400 / state.speed);
