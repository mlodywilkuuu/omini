(() => {
'use strict';
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('pl-PL',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const pick=a=>a[Math.floor(Math.random()*a.length)],rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const sectors=['AI i oprogramowanie','Półprzewodniki','Robotyka','Chmura obliczeniowa','Energetyka','Gaming','Biotechnologia','Cyberbezpieczeństwo','Motoryzacja','Fintech','Medycyna'];
const prefixes=['Quantum','Nova','Vertex','Aether','Nex','Titan','Orbit','Core','Blue','Apex','Pixel','Neural','Silver','Atlas','Hyper','Omni','Stellar','Vector'];
const suffixes=['Systems','Dynamics','Labs','Technologies','Industries','Works','AI','Global','Networks','Logic','Capital','Digital'];
const products=['Platforma AI','Procesor nowej generacji','System chmurowy','Autonomiczny moduł','Pakiet analityczny','Układ graficzny','Robot przemysłowy','Silnik symulacyjny'];
const upgradeCatalog=[["strategy","Strategia","Plan pięcioletni","25 mln","growth",0.15],["strategy","Strategia","Biuro fuzji i przejęć","40 mln","acquisition",0.02],["strategy","Strategia","Optymalizacja portfela","18 mln","margin",0.01],["strategy","Strategia","Zarządzanie holdingiem","32 mln","revenue",0.025],["strategy","Strategia","Rada nadzorcza","15 mln","dividend",0.003],["operations","Operacje","Fabryka półprzewodników","55 mln","revenue",0.05],["operations","Operacje","Automatyzacja produkcji","28 mln","margin",0.015],["operations","Operacje","Centrum jakości","16 mln","volatility",-0.01],["operations","Operacje","Chłodzenie centrów danych","22 mln","revenue",0.02],["operations","Operacje","Energooszczędne serwerownie","35 mln","margin",0.02],["talent","Talenty","Akademia inżynierów","20 mln","growth",0.12],["talent","Talenty","Program talentów AI","24 mln","growth",0.14],["talent","Talenty","Premie za innowacje","12 mln","revenue",0.02],["talent","Talenty","Międzynarodowa rekrutacja","30 mln","growth",0.16],["talent","Talenty","Zespół liderów","19 mln","margin",0.012],["logistics","Logistyka","Flota transportowa","18 mln","revenue",0.02],["logistics","Logistyka","Magazyny regionalne","26 mln","revenue",0.03],["logistics","Logistyka","Łańcuch dostaw AI","34 mln","margin",0.018],["logistics","Logistyka","Umowy surowcowe","21 mln","volatility",-0.012],["logistics","Logistyka","Centrum dystrybucji","29 mln","revenue",0.025],["contracts","Kontrakty","Kontrakty rządowe","45 mln","revenue",0.055],["contracts","Kontrakty","Umowy z hyperscalerami","50 mln","revenue",0.06],["contracts","Kontrakty","Licencje enterprise","23 mln","dividend",0.006],["contracts","Kontrakty","Partnerstwa OEM","27 mln","revenue",0.035],["contracts","Kontrakty","Długoterminowe SLA","17 mln","volatility",-0.015],["marketing","Marketing","Globalna kampania marki","22 mln","revenue",0.025],["marketing","Marketing","Konferencja technologiczna","14 mln","growth",0.08],["marketing","Marketing","Fundusz deweloperów","19 mln","revenue",0.03],["marketing","Marketing","Program partnerski","25 mln","margin",0.015],["marketing","Marketing","Centrum relacji inwestorskich","11 mln","volatility",-0.01],["risk","Ryzyko","Fundusz rezerwowy","30 mln","volatility",-0.025],["risk","Ryzyko","Audyt cyberbezpieczeństwa","18 mln","volatility",-0.02],["risk","Ryzyko","Ubezpieczenie aktywów","16 mln","volatility",-0.018],["risk","Ryzyko","Zespół compliance","13 mln","margin",0.01],["risk","Ryzyko","Testy odporności kryzysowej","20 mln","volatility",-0.02],["global","Ekspansja globalna","Kampus w Europie","38 mln","revenue",0.04],["global","Ekspansja globalna","Oddział w Azji","42 mln","revenue",0.045],["global","Ekspansja globalna","Centrum w Ameryce Płd.","31 mln","growth",0.12],["global","Ekspansja globalna","Sieć centrów danych","60 mln","revenue",0.065],["global","Ekspansja globalna","Globalne biuro sprzedaży","36 mln","margin",0.02],["innovation","Innowacje","Laboratorium chipów 2 nm","48 mln","growth",0.22],["innovation","Innowacje","Komputery kwantowe","65 mln","growth",0.25],["innovation","Innowacje","Robotyka nowej generacji","39 mln","revenue",0.04],["innovation","Innowacje","Platforma autonomiczna","44 mln","revenue",0.045],["innovation","Innowacje","Badania nad fotoniką","52 mln","growth",0.2],["achievements","Osiągnięcia","Certyfikat lidera rynku","10 mln","market",0.01],["achievements","Osiągnięcia","Nagroda innowacyjności","12 mln","growth",0.1],["achievements","Osiągnięcia","Klub bilionowej wyceny","75 mln","market",0.025],["achievements","Osiągnięcia","Fundacja edukacyjna","15 mln","revenue",0.015],["achievements","Osiągnięcia","Muzeum technologii","9 mln","brand",0.02]];
const state={upgrades:[],cash:250000000,year:1,quarter:1,companies:[],history:[],ownedProducts:[],chart:[],lastIncome:0,tab:'overview',nextId:1,tick:0,loan:0,research:0,marketIndex:1000,news:[],stores:[],nextStoreId:1,selectedStoreType:'convenience',warehouses:[],factories:[],privateBrands:[],shipments:[],nextWarehouseId:1,nextFactoryId:1,nextBrandId:1,nextShipmentId:1};
function makeCompany(name,sector,parent=null){
 const value=rand(8,95)*1e6,shares=rand(8,80)*1e6,price=value/shares;
 return {id:state.nextId++,name,sector,value,shares,price,owned:0,parent,subs:[],products:Array.from({length:rand(1,3)},()=>({id:state.nextId++,name:pick(products),value:rand(1,12)*1e6,owner:null})),revenue:Math.round(value*(.08+Math.random()*.13)),growth:rand(2,16)/10,profitMargin:rand(10,36)/100,dividend:rand(1,7)/100,age:0,public:true,volatility:rand(7,24)/100,history:[]};
}
function seed(){state.companies=[makeCompany('Helios Semiconductor','Półprzewodniki'),makeCompany('AetherMind AI','AI i oprogramowanie'),makeCompany('Orbit Cloud','Chmura obliczeniowa'),makeCompany('Titan Robotics','Robotyka'),makeCompany('NovaGrid Energy','Energetyka'),makeCompany('PixelForge Studios','Gaming'),makeCompany('Vertex Security','Cyberbezpieczeństwo')];}
function all(list=state.companies){return list.flatMap(c=>[c,...all(c.subs||[])]);}
function controlled(){return all().filter(c=>c.owned>=50);}
function groupRevenue(){return controlled().reduce((s,c)=>s+c.revenue,0);}
function groupValue(){return controlled().reduce((s,c)=>s+c.value*c.owned/100,0);}
function log(msg){state.history.unshift({msg,stamp:'R'+state.year+' Q'+state.quarter});state.history=state.history.slice(0,30);}
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.classList.add('hidden'),2800);}
function flow(amount,label){state.cash+=amount;}
function quote(c){return c.price;}
function buyShares(id,pct){
 const c=all().find(x=>x.id===id);if(!c||c.owned>=100)return;
 const amount=Math.min(pct,100-c.owned),sharesToBuy=c.shares*amount/100,price=sharesToBuy*c.price*1.025;
 if(price>state.cash){notify('Za mało gotówki na zakup tych udziałów.');return;}
 flow(-price,'zakup '+amount.toFixed(1)+'% '+c.name);c.owned+=amount;c.value+=price*.15;c.price*=1+Math.min(.035,amount/100*.08);
 if(c.owned>=50){c.public=false;addNews('PRZEJĘCIE: '+c.name,'NVIDIA uzyskała pakiet kontrolny. Spółki zależne i aktywa przechodzą pod kontrolę grupy.');notify('Przejęto kontrolę nad '+c.name+'!');}
 else {log('Zakupiono '+amount.toFixed(1)+'% akcji '+c.name+'.');notify('Akcje dodane do portfela.');}
 render();
}
function buyout(id){const c=all().find(x=>x.id===id);if(c)buyShares(id,100-c.owned);}
function sellShares(id,pct){const c=all().find(x=>x.id===id);if(!c||c.owned<=0)return;const amount=Math.min(pct,c.owned),proceeds=c.shares*amount/100*c.price*.975;c.owned-=amount;flow(proceeds,'sprzedaż akcji');if(c.owned<50&&c.parent===null)c.public=true;log('Sprzedano '+amount.toFixed(1)+'% akcji '+c.name+'.');render();}
function acquireProduct(id,pid){const c=all().find(x=>x.id===id),p=c?.products.find(x=>x.id===pid);if(!p||p.owner)return;const price=p.value*.9;if(price>state.cash){notify('Za mało gotówki.');return;}flow(-price,'zakup produktu');p.owner='NVIDIA';state.ownedProducts.push({...p,source:c.name});log('Przejęto produkt '+p.name+' od '+c.name+'.');render();}
function createSubsidiary(parentId){const p=all().find(x=>x.id===parentId);if(!p||p.owned<50)return;const cost=rand(4,14)*1e6;if(state.cash<cost){notify('Za mało gotówki.');return;}flow(-cost,'nowa spółka córka');const c=makeCompany(p.name.split(' ')[0]+' '+pick(suffixes),pick(sectors),p.id);c.owned=100;c.public=false;c.value=cost*1.3;c.revenue=cost*.18;p.subs.push(c);log('Utworzono spółkę zależną '+c.name+'.');render();}
function investResearch(){const cost=5e6*(1+state.research*.7);if(state.cash<cost){notify('Za mało gotówki na badania.');return;}flow(-cost,'badania i rozwój');state.research++;for(const c of controlled()){c.growth+=.15;c.value*=1.025;}addNews('PROGRAM R&D','Inwestycja w badania zwiększyła potencjał wzrostu spółek grupy.');render();}
function takeLoan(){const amount=25000000;if(state.loan>0){notify('Najpierw spłać obecny kredyt.');return;}state.loan=amount;flow(amount,'kredyt inwestycyjny');addNews('FINANSOWANIE','Wall Street Bank przyznał grupie kredyt 25 mln USD. Oprocentowanie 4% kwartalnie.');render();}
function repayLoan(){if(!state.loan){notify('Brak zadłużenia.');return;}const due=Math.round(state.loan*1.04);if(state.cash<due){notify('Za mało gotówki na spłatę kredytu.');return;}flow(-due,'spłata kredytu');state.loan=0;log('Spłacono kredyt bankowy.');render();}
function tick(){
 state.tick++;
 for(const store of (state.stores||[])){if(store.promoTicks>0){store.promoTicks--;if(store.promoTicks===0)store.promoDiscount=0;}}
 // Dynamiczny rynek: wyceny aktualizowane na każdym kroku, a IPO pojawia się regularnie.
 if(state.tick%3===0)generateCompany();
 let dividend=0,marketMove=0;
 for(const c of all()){
  c.age++;
  const sentiment=(Math.random()-.48)*c.volatility;
  const fundamental=c.growth/100*.32;
  const change=clamp(fundamental+sentiment+state.research*.0008,-.12,.14);
  c.price=Math.max(.08,c.price*(1+change));c.value=c.price*c.shares;
  c.revenue=Math.max(1000,c.revenue*(1+c.growth/100*.18+(Math.random()-.45)*.012));
  c.history=c.history||[];c.history.push(c.price);c.history=c.history.slice(-30);
  marketMove+=change;
  for(const p of c.products)if(!p.owner)p.value*=1.008;
  if(c.owned>0)dividend+=c.revenue*c.profitMargin*c.dividend*c.owned/100;
 }
 const operating=controlled().reduce((s,c)=>s+c.revenue*c.profitMargin*.10,0);
 runAutomaticLogistics();
 const retailGross=storeRevenue()/4;
 const retailNet=retailGross*(1-(state.stores||[]).reduce((s,x)=>s+(storeTypes[x.type]?.expense||.4),0)/Math.max(1,(state.stores||[]).length));
 const income=Math.round(dividend+operating+retailNet);
 if(income>0){flow(income,'dywidendy i zyski');state.lastIncome=income;}
 if(state.loan>0){const interest=Math.round(state.loan*.01);state.loan+=interest;if(state.cash>interest)flow(-interest,'odsetki bankowe');}
 state.marketIndex=Math.max(100,state.marketIndex*(1+marketMove/Math.max(1,all().length)*.28));
 state.quarter++;if(state.quarter>4){state.quarter=1;state.year++;}
 state.chart.push({value:Math.round(state.cash+groupValue()),market:Math.round(state.marketIndex)});state.chart=state.chart.slice(-36);
 if(state.tick%4===0)log('Zamknięcie sesji. Indeks Wall Street '+state.marketIndex.toFixed(1)+'.');
 if(state.tick%7===0){const c=pick(all());if(c)addNews(pick(['WYNIKI KWARTALNE','ANALITYCY WALL STREET','NOWY KONTRAKT','PRESJA KONKURENCYJNA']),c.name+': '+pick(['prognozy poprawione','rynek reaguje wzrostem popytu','zarząd zapowiada ekspansję','analitycy aktualizują wycenę'])+'.');}
 render();
}
function companyCard(c,market=false){
 const pct=c.owned||0,controlledCompany=pct>=50,change=c.history?.length>1?(c.history.at(-1)/c.history.at(-2)-1)*100:0;
 const sharesPrice=money(c.price);
 return `<article class="company-card"><div><div class="company-name">${c.name}</div><div class="company-meta">${c.sector} · ${controlledCompany?'Spółka grupy':pct>0?'W portfelu':'Notowana na NYSE / NASDAQ'}</div><span class="tag">${pct.toFixed(1)}% udziałów</span>${controlledCompany?'<span class="tag green">KONTROLA</span>':''}<div class="bar" style="max-width:230px"><i style="width:${pct}%"></i></div></div><div class="company-value">${money(c.value)}<div class="company-meta">${sharesPrice}/akcję · <span class="${change>=0?'positive':'negative'}">${change>=0?'+':''}${change.toFixed(2)}%</span></div></div><div class="company-actions">${market?`<button class="btn primary" data-buy="${c.id}" data-pct="1">Kup 1% · ${money(c.value*.01025)}</button><button class="btn" data-buy="${c.id}" data-pct="5">Kup 5%</button><button class="btn" data-buyout="${c.id}">Przejmij całość</button>`: `<span class="tiny muted">Marża ${Math.round(c.profitMargin*100)}% · wzrost ${c.growth.toFixed(1)}%</span>${controlledCompany?'<button class="btn" data-sub="'+c.id+'">+ Spółka córka</button>':''}${pct>0?'<button class="btn danger" data-sell="'+c.id+'" data-pct="5">Sprzedaj 5%</button>':''}`}</div>${c.products?.length?'<div class="company-actions"><span class="tiny muted">Produkty:</span>'+c.products.map(p=>`<span class="tag">${p.name} · ${money(p.value)} ${p.owner?'✓ portfolio':`<button class="btn" data-product="${c.id}:${p.id}">Przejmij</button>`}</span>`).join('')+'</div>':''}</article>`;
}
function chart(){const vals=state.chart.map(x=>x.value);if(vals.length<2)return '<div class="empty">Wykres zbiera notowania. Za chwilę zobaczysz ruch rynku.</div>';const lo=Math.min(...vals)*.995,hi=Math.max(...vals)*1.005,pts=vals.map((v,i)=>`${i/(vals.length-1)*100},${100-(v-lo)/(hi-lo||1)*90-5}`).join(' ');return `<div class="chart-wrap"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8bdc35" stop-opacity=".25"/><stop offset="1" stop-color="#8bdc35" stop-opacity="0"/></linearGradient></defs><polygon points="0,100 ${pts} 100,100" fill="url(#area)"/><polyline points="${pts}" fill="none" stroke="#9be34b" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="chart-labels"><span>36 OSTATNICH ODCZYTÓW</span><span>PORTFEL / WYCENA</span><span>TERAZ</span></div>`;}
function overview(){const roots=controlled().filter(c=>!c.parent);return `<div class="grid-two"><div class="panel"><div class="panel-title">WARTOŚĆ IMPERIUM — AKTUALIZACJA NA ŻYWO</div>${chart()}</div><div class="panel"><div class="panel-title">TAŚMA WALL STREET</div><div class="feed">${state.news.slice(0,6).map(n=>`<div class="feed-item"><time>${n.stamp}</time><span><b>${n.headline}</b><br>${n.detail}</span></div>`).join('')||'<span class="muted tiny">Oczekiwanie na pierwsze komunikaty giełdowe…</span>'}</div></div></div><div class="section-head"><div><h2>Kontrolowane spółki</h2><p>Firmy należące do twojej grupy kapitałowej.</p></div><button class="btn" data-goto="holdings">Struktura grupy →</button></div><div class="company-list">${roots.map(c=>companyCard(c)).join('')||'<div class="empty">Otwórz Wall Street i kup pierwszy pakiet akcji.</div>'}</div>`;}
function market(){const list=all().filter(c=>c.owned<100).sort((a,b)=>b.value-a.value);return `<div class="section-head"><div><h2>Notowania i nowe IPO</h2><p>Nowe spółki debiutują automatycznie co kilka sekund. Kupuj już od 1% udziałów.</p></div><span class="tag green">● MARKET OPEN</span></div><div class="market-strip"><div><small>INDEKS WALL STREET</small><strong>${state.marketIndex.toFixed(2)}</strong></div><div><small>SPÓŁKI NOTOWANE</small><strong>${list.length}</strong></div><div><small>NASTĘPNE IPO</small><strong>WKRÓTCE</strong></div></div><div class="company-list">${list.map(c=>companyCard(c,true)).join('')}</div>`;}
function treeHTML(list){return list.filter(c=>c.owned>=50).map(c=>`<div class="tree-node">${companyCard(c)}${c.subs?.length?'<div class="tree">'+treeHTML(c.subs)+'</div>':''}</div>`).join('');}
function holdings(){const roots=controlled().filter(c=>!c.parent);return `<div class="section-head"><div><h2>Struktura grupy kapitałowej</h2><p>Spółki córki rozwijają się samodzielnie i wypłacają dywidendy.</p></div></div><div class="panel">${roots.length?'<div class="tree">'+treeHTML(roots)+'</div>':'<div class="empty">Nie masz jeszcze spółek zależnych.</div>'}</div><div class="panel"><div class="panel-title">PRZEPŁYWY GRUPY</div><div class="product-row"><span>Przychód kwartalny</span><strong class="positive">${money(groupRevenue())}</strong></div><div class="product-row"><span>Wartość kontrolowanych udziałów</span><strong>${money(groupValue())}</strong></div></div>`;}
function portfolio(){const items=state.ownedProducts;return `<div class="panel">${items.length?items.map(p=>`<div class="product-row"><div><strong>${p.name}</strong><span class="muted">Źródło: ${p.source}</span></div><strong>${money(p.value)}</strong></div>`).join(''):'<div class="empty">Portfolio produktów jest puste. Przejmuj produkty z rynku.</div>'}</div>`;}
function wallstreet(){const mine=all().filter(c=>c.owned>0);return `<div class="section-head"><div><h2>Twój rachunek maklerski</h2><p>Portfel akcji, wyceny i możliwość redukcji pozycji.</p></div></div><div class="panel"><div class="product-row"><span>Wartość portfela akcji</span><strong>${money(mine.reduce((s,c)=>s+c.value*c.owned/100,0))}</strong></div><div class="product-row"><span>Gotówka</span><strong>${money(state.cash)}</strong></div><div class="divider"></div>${mine.length?mine.map(c=>`<div class="product-row"><div><strong>${c.name}</strong><span class="muted">${c.owned.toFixed(1)}% · ${money(c.price)} / akcję</span></div><div><strong>${money(c.value*c.owned/100)}</strong><button class="btn danger" data-sell="${c.id}" data-pct="10">Sprzedaj 10%</button></div></div>`).join(''):'<div class="empty">Brak akcji w portfelu. Znajdź okazje na rynku spółek.</div>'}</div>`;}
function bank(){return `<div class="section-head"><div><h2>Wall Street Bank</h2><p>Finansowanie ekspansji i kontrola zadłużenia.</p></div></div><div class="grid-two"><div class="panel"><div class="panel-title">KREDYT INWESTYCYJNY</div><div class="product-row"><span>Saldo zadłużenia</span><strong>${money(state.loan)}</strong></div><div class="product-row"><span>Oprocentowanie</span><strong>1% / symulowany kwartał</strong></div><div class="company-actions"><button class="btn primary" data-loan>Weź kredyt 25 mln</button><button class="btn" data-repay>Spłać kredyt</button></div></div><div class="panel"><div class="panel-title">KONDYCJA FINANSOWA</div><div class="product-row"><span>Gotówka</span><strong>${money(state.cash)}</strong></div><div class="product-row"><span>Wycena grupy</span><strong>${money(groupValue())}</strong></div><div class="product-row"><span>Wynik kwartalny</span><strong class="positive">${money(state.lastIncome)}</strong></div></div></div>`;}
function research(){const cost=5e6*(1+state.research*.7);return `<div class="section-head"><div><h2>Centrum badań i rozwoju</h2><p>Inwestuj w technologię, aby zwiększać tempo rozwoju wszystkich kontrolowanych spółek.</p></div></div><div class="panel"><div class="product-row"><span>Poziom R&D</span><strong>${state.research}</strong></div><div class="product-row"><span>Koszt kolejnego poziomu</span><strong>${money(cost)}</strong></div><button class="btn primary" data-research>Finansuj badania</button></div>`;}


const storeTypes={
 convenience:{name:'Sklep osiedlowy',cost:8000000,revenue:900000,expense:.34,color:'#9be34b',desc:'Mały sklep blisko mieszkańców. Niski koszt wejścia.'},
 supermarket:{name:'Supermarket',cost:22000000,revenue:2300000,expense:.38,color:'#6da9ff',desc:'Duży sklep spożywczy o wysokim obrocie.'},
 electronics:{name:'Sklep elektroniczny',cost:35000000,revenue:3400000,expense:.42,color:'#c49bff',desc:'Elektronika, komputery i sprzęt premium.'},
 flagship:{name:'Flagship store',cost:65000000,revenue:6200000,expense:.46,color:'#ffbf69',desc:'Reprezentacyjny salon w najlepszej lokalizacji.'}
};
let storeMap=null,storeMarkers=null;
function effectiveStoreRevenue(x){return (x.revenue||0)*(x.priceMultiplier||1)*(1-(x.promoTicks>0?(x.promoDiscount||0):0));}
function storeRevenue(){return (state.stores||[]).reduce((s,x)=>s+effectiveStoreRevenue(x),0);}
function saveStoreOffer(id){const store=state.stores.find(x=>x.id===id);const panel=document.querySelector('[data-store-controls=\"'+id+'\"]');if(!store||!panel)return;const price=Number(panel.querySelector('[data-price]').value),discount=Number(panel.querySelector('[data-discount]').value),duration=Number(panel.querySelector('[data-duration]').value);if(!Number.isFinite(price)||price<50||price>250){notify('Cena musi wynosić od 50% do 250% ceny bazowej.');return;}if(!Number.isFinite(discount)||discount<0||discount>80){notify('Promocja musi wynosić od 0% do 80%.');return;}if(!Number.isInteger(duration)||duration<1||duration>40){notify('Czas promocji musi wynosić od 1 do 40 cykli.');return;}store.priceMultiplier=price/100;store.promoDiscount=discount/100;store.promoTicks=discount>0?duration:0;log('Zmieniono ceny i promocję w sklepie '+store.name+'.');notify('Zapisano ceny i promocję sklepu.');render();}
function mapPage(){
 const count=(state.stores||[]).length;
 return '<div class="section-head"><div><h2>Mapa ekspansji — OpenStreetMap</h2><p>Wybierz format sklepu, a następnie kliknij dowolne miejsce na mapie, aby postawić placówkę.</p></div><span class="tag green">'+count+' SKLEPÓW</span></div>'+
 '<div class="map-toolbar"><div class="map-types">'+Object.entries(storeTypes).map(([id,t])=>'<button class="store-type '+(state.selectedStoreType===id?'selected':'')+'" data-select-store="'+id+'"><b>'+t.name+'</b><small>'+money(t.cost)+'</small></button>').join('')+'</div><div class="map-help">Tryb budowy: <strong>'+storeTypes[state.selectedStoreType].name+'</strong> · kliknij mapę, aby wybrać lokalizację.</div></div>'+
 '<div id="store-map" class="store-map"></div><div class="map-foot"><span>Mapa © OpenStreetMap contributors</span><span>Przybliżaj i przesuwaj mapę, aby znaleźć najlepszą lokalizację.</span></div>';
}
function storesPage(){
 const stores=state.stores||[];
 return '<div class="section-head"><div><h2>Twoja sieć handlowa</h2><p>Zarządzaj placówkami, sprawdzaj przychody i rozwijaj zasięg marki.</p></div><button class="btn primary" data-goto="map">+ Zbuduj sklep na mapie</button></div>'+
 '<div class="market-strip"><div><small>LICZBA PLACÓWEK</small><strong>'+stores.length+'</strong></div><div><small>PRZYCHÓD / KWARTAŁ</small><strong>'+money(storeRevenue())+'</strong></div><div><small>ŚREDNI PRZYCHÓD SKLEPU</small><strong>'+money(stores.length?storeRevenue()/stores.length:0)+'</strong></div></div>'+
 (stores.length?'<div class="company-list">'+stores.map(s=>'<article class="company-card store-card"><div><div class="company-name">'+s.name+'</div><div class="company-meta">'+storeTypes[s.type].name+' · '+Number(s.lat).toFixed(3)+', '+Number(s.lng).toFixed(3)+'</div><span class="tag green">OTWARTY</span>'+(s.promoTicks>0?'<span class="tag">PROMOCJA −'+Math.round((s.promoDiscount||0)*100)+'% · '+s.promoTicks+' cykli</span>':'')+'</div><div class="company-value">'+money(effectiveStoreRevenue(s))+'<div class="company-meta">przychód / kwartał</div></div><div class="company-actions"><span class="tiny muted">Koszty operacyjne: '+Math.round(storeTypes[s.type].expense*100)+'%</span><button class="btn" data-store-focus="'+s.id+'">Pokaż na mapie</button></div><div class="store-controls" data-store-controls="'+s.id+'"><label>Cena (% ceny bazowej)<input class="input" type="number" min="50" max="250" step="5" data-price value="'+Math.round((s.priceMultiplier||1)*100)+'"></label><label>Promocja (%)<input class="input" type="number" min="0" max="80" step="5" data-discount value="'+Math.round((s.promoDiscount||0)*100)+'"></label><label>Czas promocji (cykle)<input class="input" type="number" min="1" max="40" data-duration value="'+Math.max(1,s.promoTicks||4)+'"></label><button class="btn primary" data-save-store-offer="'+s.id+'">Zapisz ofertę</button></div></article>').join('')+'</div>':'<div class="empty">Nie masz jeszcze żadnego sklepu. Otwórz mapę i postaw pierwszą placówkę.</div>');
}
function buildStore(lat,lng){
 const type=state.selectedStoreType,t=storeTypes[type];if(!t)return;
 if(state.cash<t.cost){notify('Za mało gotówki na budowę tego sklepu.');return;}
 const id=state.nextStoreId++;
 flow(-t.cost,'budowa: '+t.name);
 const store={id,type,name:t.name+' #'+id,lat,lng,revenue:t.revenue,priceMultiplier:1,promoDiscount:0,promoTicks:0,inventory:{},openedAt:'R'+state.year+' Q'+state.quarter};
 state.stores=state.stores||[];state.stores.push(store);
 log('Otwarto '+store.name+' na mapie.');
 addNews('NOWA PLACÓWKA',store.name+' rozpoczyna działalność. Prognozowany przychód: '+money(store.revenue)+' na kwartał.');
 notify('Sklep wybudowany! Dodano placówkę do sieci.');
 render();
}
function initStoreMap(){
 const el=$('#store-map');if(!el||typeof L==='undefined')return;
 if(storeMap){storeMap.invalidateSize();refreshStoreMarkers();return;}
 storeMap=L.map(el,{worldCopyJump:true}).setView([52.1,19.4],6);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(storeMap);
 storeMarkers=L.layerGroup().addTo(storeMap);
 storeMap.on('click',e=>buildStore(e.latlng.lat,e.latlng.lng));
 refreshStoreMarkers();
 setTimeout(()=>storeMap&&storeMap.invalidateSize(),150);
}
function refreshStoreMarkers(){
 if(!storeMap||!storeMarkers)return;
 storeMarkers.clearLayers();
 (state.stores||[]).forEach(s=>{
  const t=storeTypes[s.type]||storeTypes.convenience;
  const marker=L.circleMarker([s.lat,s.lng],{radius:9,color:t.color,weight:3,fillColor:t.color,fillOpacity:.85});
  marker.bindPopup('<b>'+s.name+'</b><br>'+t.name+'<br>Przychód / kwartał: '+money(s.revenue));
  marker.addTo(storeMarkers);
 });
}
function focusStore(id){
 const s=(state.stores||[]).find(x=>x.id===id);if(!s)return;
 state.tab='map';render();
 setTimeout(()=>{if(storeMap){storeMap.setView([s.lat,s.lng],13);storeMarkers.eachLayer(m=>{const p=m.getLatLng();if(Math.abs(p.lat-s.lat)<.00001&&Math.abs(p.lng-s.lng)<.00001)m.openPopup();});}},250);
}


const operatingCountries=["Afganistan","Albania","Algieria","Andora","Angola","Antigua i Barbuda","Arabia Saudyjska","Argentyna","Armenia","Australia","Austria","Azerbejdżan","Bahamy","Bahrajn","Bangladesz","Barbados","Belgia","Belize","Benin","Bhutan","Białoruś","Boliwia","Bośnia i Hercegowina","Botswana","Brazylia","Brunei","Bułgaria","Burkina Faso","Burundi","Chile","Chiny","Chorwacja","Cypr","Czad","Czarnogóra","Czechy","Dania","Demokratyczna Republika Konga","Dominika","Dominikana","Dżibuti","Egipt","Ekwador","Erytrea","Estonia","Eswatini","Etiopia","Fidżi","Filipiny","Finlandia","Francja","Gabon","Gambia","Ghana","Grecja","Grenada","Gruzja","Gujana","Gwatemala","Gwinea","Gwinea Bissau","Gwinea Równikowa","Haiti","Hiszpania","Holandia","Honduras","Indie","Indonezja","Irak","Iran","Irlandia","Islandia","Izrael","Jamajka","Japonia","Jemen","Jordania","Kambodża","Kamerun","Kanada","Katar","Kazachstan","Kenia","Kirgistan","Kiribati","Kolumbia","Komory","Kongo","Korea Południowa","Korea Północna","Kostaryka","Kuba","Kuwejt","Laos","Lesotho","Liban","Liberia","Libia","Liechtenstein","Litwa","Luksemburg","Łotwa","Macedonia Północna","Madagaskar","Malawi","Malediwy","Malezja","Mali","Malta","Maroko","Mauretania","Mauritius","Meksyk","Mikronezja","Mjanma","Mołdawia","Monako","Mongolia","Mozambik","Namibia","Nauru","Nepal","Niemcy","Niger","Nigeria","Nikaragua","Norwegia","Nowa Zelandia","Oman","Pakistan","Palau","Panama","Papua-Nowa Gwinea","Paragwaj","Peru","Polska","Portugalia","Republika Południowej Afryki","Republika Środkowoafrykańska","Rosja","Rumunia","Rwanda","Saint Kitts i Nevis","Saint Lucia","Saint Vincent i Grenadyny","Salwador","Samoa","San Marino","Senegal","Serbia","Seszele","Sierra Leone","Singapur","Słowacja","Słowenia","Somalia","Sri Lanka","Stany Zjednoczone","Sudan","Sudan Południowy","Surinam","Syria","Szwajcaria","Szwecja","Tadżykistan","Tajlandia","Tajwan","Tanzania","Timor Wschodni","Togo","Tonga","Trynidad i Tobago","Tunezja","Turcja","Turkmenistan","Tuvalu","Uganda","Ukraina","Urugwaj","Uzbekistan","Vanuatu","Watykan","Wenezuela","Węgry","Wielka Brytania","Wietnam","Włochy","Wybrzeże Kości Słoniowej","Wyspy Marshalla","Wyspy Salomona","Zambia","Zimbabwe","Zjednoczone Emiraty Arabskie"];
function companySelect(value=''){return '<option value="">— wybierz spółkę —</option>'+all().map(c=>'<option value="'+c.id+'" '+(String(c.id)===String(value)?'selected':'')+'>'+c.name+'</option>').join('');}
function countrySelect(value='Polska'){return operatingCountries.map(c=>'<option '+(c===value?'selected':'')+'>'+c+'</option>').join('');}
function supplyLocations(){return [...(state.factories||[]).map(x=>({...x,kind:'factory',kindName:'Fabryka'})),...(state.warehouses||[]).map(x=>({...x,kind:'warehouse',kindName:'Magazyn'})),...(state.stores||[]).map(x=>({...x,kind:'store',kindName:'Sklep'}))];}
function inventoryTotal(x){return Object.values(x.inventory||{}).reduce((a,b)=>a+b,0);}
function createWarehouse(){const name=$('#warehouse-name')?.value.trim()||'Magazyn';const country=$('#warehouse-country')?.value||'Polska';const companyId=Number($('#warehouse-company')?.value);const cost=15000000;if(!companyId){notify('Wybierz spółkę właściciela magazynu.');return;}if(state.cash<cost){notify('Za mało gotówki na budowę magazynu.');return;}flow(-cost,'budowa magazynu');state.warehouses.push({id:state.nextWarehouseId++,name,country,companyId,capacity:10000,inventory:{}});log('Zbudowano magazyn '+name+' w kraju: '+country+'.');render();}
function createFactory(){const name=$('#factory-name')?.value.trim()||'Fabryka';const country=$('#factory-country')?.value||'Polska';const companyId=Number($('#factory-company')?.value);const warehouseId=Number($('#factory-warehouse')?.value);const cost=50000000;if(!companyId||!warehouseId){notify('Wybierz spółkę i magazyn docelowy fabryki.');return;}if(state.cash<cost){notify('Za mało gotówki na budowę fabryki.');return;}flow(-cost,'budowa fabryki');const factory={id:state.nextFactoryId++,name,country,companyId,warehouseId,capacity:5000,inventory:{}};state.factories.push(factory);state.shipments.push({id:state.nextShipmentId++,fromType:'factory',fromId:factory.id,toType:'warehouse',toId:warehouseId,active:true});log('Uruchomiono fabrykę '+name+' w kraju: '+country+' i automatyczną dostawę do magazynu.');render();}
function createPrivateBrand(){const name=$('#brand-name')?.value.trim();const product=$('#brand-product')?.value.trim();const companyId=Number($('#brand-company')?.value);const factoryId=Number($('#brand-factory')?.value);if(!name||!product||!companyId||!factoryId){notify('Uzupełnij nazwę marki, produkt, spółkę i fabrykę.');return;}const cost=3000000;if(state.cash<cost){notify('Za mało gotówki na rejestrację marki.');return;}flow(-cost,'utworzenie marki własnej');state.privateBrands.push({id:state.nextBrandId++,name,product,companyId,factoryId,unitPrice:120,unitCost:45});log('Utworzono markę własną '+name+'.');render();}
function createShipment(){const from=$('#route-from')?.value,to=$('#route-to')?.value;if(!from||!to||from===to){notify('Wybierz dwa różne punkty trasy.');return;}const [fromType,fromId]=from.split(':');const [toType,toId]=to.split(':');if(fromType==='store'||toType==='factory'){notify('Dostawa może iść z fabryki do magazynu, magazyn–magazyn lub magazyn–sklep.');return;}if(fromType==='factory'&&toType!=='warehouse'||fromType==='warehouse'&&!['warehouse','store'].includes(toType)){notify('Niedozwolony kierunek transportu.');return;}const exists=state.shipments.some(x=>x.fromType===fromType&&x.fromId===Number(fromId)&&x.toType===toType&&x.toId===Number(toId));if(exists){notify('Taka trasa już istnieje.');return;}state.shipments.push({id:state.nextShipmentId++,fromType,fromId:Number(fromId),toType,toId:Number(toId),active:true});log('Uruchomiono automatyczną trasę dostaw.');render();}
function runAutomaticLogistics(){const find=(type,id)=>type==='factory'?state.factories.find(x=>x.id===id):type==='warehouse'?state.warehouses.find(x=>x.id===id):state.stores.find(x=>x.id===id);for(const f of state.factories){for(const b of state.privateBrands.filter(x=>x.factoryId===f.id)){const free=Math.max(0,f.capacity-inventoryTotal(f));f.inventory[b.id]=(f.inventory[b.id]||0)+Math.min(25,free);}}for(const route of state.shipments){if(!route.active)continue;const from=find(route.fromType,route.fromId),to=find(route.toType,route.toId);if(!from||!to)continue;let room=Math.max(0,(to.capacity||Infinity)-inventoryTotal(to));for(const brand of state.privateBrands){const available=from.inventory?.[brand.id]||0;const qty=Math.min(available,20,room);if(qty>0){from.inventory[brand.id]-=qty;to.inventory=to.inventory||{};to.inventory[brand.id]=(to.inventory[brand.id]||0)+qty;room-=qty;}}}for(const store of state.stores){store.inventory=store.inventory||{};for(const brand of state.privateBrands.filter(b=>b.companyId===store.companyId)){if((store.inventory[brand.id]||0)>0){store.inventory[brand.id]--;store.revenue+=brand.unitPrice*.08;} }}}
function assignStore(){const id=Number($('#assign-store-id')?.value),companyId=Number($('#assign-store-company')?.value),warehouseId=Number($('#assign-store-warehouse')?.value);const store=state.stores.find(x=>x.id===id);if(!store||!companyId){notify('Wybierz sklep i spółkę.');return;}store.companyId=companyId;store.warehouseId=warehouseId||null;log('Przypisano '+store.name+' do spółki i sieci magazynowej.');render();}
function setCompanyCountry(){const id=Number($('#country-company')?.value),country=$('#company-country')?.value;const c=all().find(x=>x.id===id);if(!c||!country)return;c.operatingCountries=c.operatingCountries||[];if(!c.operatingCountries.includes(country))c.operatingCountries.push(country);log(c.name+' rozszerza działalność na: '+country+'.');render();}
function supplyPage(){const loc=supplyLocations();const routeOptions=loc.map(x=>'<option value="'+x.kind+':'+x.id+'">'+x.kindName+' · '+x.name+' ('+x.country+')'+'</option>').join('');return '<div class="section-head"><div><h2>Magazyny, fabryki i transport</h2><p>Buduj infrastrukturę, twórz marki własne i uruchamiaj automatyczne dostawy między punktami.</p></div></div>'+
'<div class="grid-two"><div class="panel"><div class="panel-title">BUDOWA MAGAZYNU · 15 MLN USD</div><input class="input" id="warehouse-name" placeholder="Nazwa magazynu"><select class="input" id="warehouse-company">'+companySelect()+'</select><select class="input" id="warehouse-country">'+countrySelect()+'</select><button class="btn primary" data-create-warehouse>Wybuduj magazyn</button></div><div class="panel"><div class="panel-title">BUDOWA FABRYKI · 50 MLN USD</div><input class="input" id="factory-name" placeholder="Nazwa fabryki"><select class="input" id="factory-company">'+companySelect()+'</select><select class="input" id="factory-country">'+countrySelect()+'</select><select class="input" id="factory-warehouse">'+(state.warehouses||[]).map(w=>'<option value="'+w.id+'">'+w.name+'</option>').join('')+'</select><button class="btn primary" data-create-factory>Wybuduj fabrykę</button></div></div>'+
'<div class="panel"><div class="panel-title">MARKI WŁASNE I PRODUKCJA</div><div class="form-row"><input class="input" id="brand-name" placeholder="Nazwa marki"><input class="input" id="brand-product" placeholder="Nazwa produktu"><select class="input" id="brand-company">'+companySelect()+'</select><select class="input" id="brand-factory">'+(state.factories||[]).map(f=>'<option value="'+f.id+'">'+f.name+'</option>').join('')+'</select><button class="btn primary" data-create-brand>Utwórz markę</button></div>'+(state.privateBrands||[]).map(b=>'<div class="product-row"><span><strong>'+b.name+'</strong><br><span class="muted">'+b.product+' · '+money(b.unitPrice)+'/szt. · produkcja automatyczna</span></span><strong>'+inventoryTotal(state.factories.find(f=>f.id===b.factoryId)||{inventory:{[b.id]:0}})+' szt. w fabryce</strong></div>').join('')+'</div>'+
'<div class="panel"><div class="panel-title">AUTOMATYCZNE TRASY TRANSPORTOWE</div><div class="form-row"><select class="input" id="route-from">'+routeOptions+'</select><select class="input" id="route-to">'+routeOptions+'</select><button class="btn primary" data-create-shipment>Uruchom trasę</button></div>'+(state.shipments||[]).map(r=>'<div class="product-row"><span>'+r.fromType+' #'+r.fromId+' → '+r.toType+' #'+r.toId+'</span><span class="tag green">AUTO · AKTYWNA</span></div>').join('')+'</div>'+
'<div class="panel"><div class="panel-title">PRZYPISYWANIE SKLEPÓW DO SPÓŁEK I MAGAZYNÓW</div>'+(state.stores||[]).length?'<div class="form-row"><select class="input" id="assign-store-id">'+state.stores.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join('')+'</select><select class="input" id="assign-store-company">'+companySelect()+'</select><select class="input" id="assign-store-warehouse"><option value="">Bez magazynu</option>'+state.warehouses.map(w=>'<option value="'+w.id+'">'+w.name+'</option>').join('')+'</select><button class="btn primary" data-assign-store>Przypisz sklep</button></div>':'<div class="empty">Najpierw zbuduj sklep na mapie.</div>'+'</div>'+
'<div class="panel"><div class="panel-title">KRAJE DZIAŁANIA SPÓŁEK · '+operatingCountries.length+' PAŃSTW</div><div class="form-row"><select class="input" id="country-company">'+companySelect()+'</select><select class="input" id="company-country">'+countrySelect()+'</select><button class="btn primary" data-set-company-country>Dodaj kraj działalności</button></div>'+all().map(c=>'<div class="product-row"><span><strong>'+c.name+'</strong><br><span class="muted">'+(c.operatingCountries||[]).join(', ')+'</span></span><span class="tag">'+(c.operatingCountries||[]).length+' krajów</span></div>').join('')+'</div>'+
'<div class="panel"><div class="panel-title">INFRASTRUKTURA I STANY MAGAZYNOWE</div>'+[...state.warehouses.map(w=>({x:w,t:'Magazyn'})),...state.factories.map(w=>({x:w,t:'Fabryka'}))].map(({x,t})=>'<div class="product-row"><span><strong>'+t+': '+x.name+'</strong><br><span class="muted">'+x.country+' · '+(all().find(c=>c.id===x.companyId)?.name||'bez spółki')+'</span></span><strong>'+inventoryTotal(x)+' / '+x.capacity+' szt.</strong></div>').join('')+'</div>';}

function upgradePage(tab){
 const rows=upgradeCatalog.filter(x=>x[0]===tab),owned=state.upgrades||[];
 const descriptions={growth:"zwiększa tempo rozwoju spółek",acquisition:"obniża premię cenową przy zakupach",margin:"poprawia rentowność grupy",revenue:"zwiększa przychody spółek",dividend:"podnosi wypłaty dywidend",volatility:"stabilizuje notowania",market:"wzmacnia indeks rynku",brand:"buduje wartość marki"};
 return '<div class="section-head"><div><h2>'+rows[0][1]+'</h2><p>Pięć trwałych inwestycji. Kupuj je za gotówkę imperium i rozwijaj wskazany obszar.</p></div><span class="tag green">'+rows.filter(x=>owned.includes(x[2])).length+'/5 WDROŻONO</span></div><div class="upgrade-grid">'+rows.map(x=>{const done=owned.includes(x[2]);return '<article class="panel upgrade-card"><div class="upgrade-icon">✦</div><div class="panel-title">'+x[2]+'</div><p class="muted tiny">'+descriptions[x[4]]+'</p><div class="product-row"><span>Koszt wdrożenia</span><strong>'+x[3]+' USD</strong></div><button class="btn '+(done?'':'primary')+'" data-upgrade="'+x[2]+'" '+(done?'disabled':'')+'>'+(done?'Wdrożono ✓':'Zainwestuj')+'</button></article>';}).join('')+'</div>';
}
function buyUpgrade(name){
 const x=upgradeCatalog.find(a=>a[2]===name);if(!x||(state.upgrades||[]).includes(name))return;
 const cost=Number(x[3].replace(/[^0-9]/g,''))*1e6;
 if(state.cash<cost){notify('Za mało gotówki na tę inwestycję.');return;}
 flow(-cost,'inwestycja: '+name);state.upgrades=state.upgrades||[];state.upgrades.push(name);
 const [, , , ,type,val]=x;
 if(type==='growth')for(const c of controlled())c.growth+=val;
 if(type==='revenue')for(const c of controlled())c.revenue*=1+val;
 if(type==='margin')for(const c of controlled())c.profitMargin=clamp(c.profitMargin+val,0.05,.8);
 if(type==='dividend')for(const c of controlled())c.dividend=clamp(c.dividend+val,.01,.25);
 if(type==='volatility')for(const c of all())c.volatility=clamp(c.volatility+val,.02,.4);
 if(type==='market')state.marketIndex*=1+val;
 if(type==='brand')state.cash+=cost*.02;
 addNews('INWESTYCJA WDROŻONA',name+' wzmacnia imperium.');notify('Ukończono: '+name);render();
}
function render(){
 try {
  if(!state.tab)state.tab='overview';
  const worth=state.cash+groupValue();
  $('#net-worth').textContent=money(worth);$('#cash').textContent=money(state.cash);$('#revenue').textContent=money(groupRevenue()+storeRevenue());$('#company-count').textContent=controlled().length;$('#market-count').textContent=all().filter(c=>c.owned<100).length;$('#sim-date').textContent='ROK '+state.year+' • Q'+state.quarter;
  const titles={overview:'Przegląd imperium',map:'Mapa budowy sklepów',stores:'Sieć sklepów',supply:'Magazyny i fabryki',market:'Rynek spółek',holdings:'Grupa kapitałowa',products:'Portfolio produktów',wallstreet:'Wall Street — portfel',bank:'Bank i finansowanie',research:'Badania i rozwój',strategy:'Strategia',operations:'Operacje',talent:'Talenty',logistics:'Logistyka',contracts:'Kontrakty',marketing:'Marketing',risk:'Zarządzanie ryzykiem',global:'Ekspansja globalna',innovation:'Innowacje',achievements:'Osiągnięcia'};
  const views={overview,map:mapPage,stores:storesPage,supply:supplyPage,market,holdings,products:portfolio,wallstreet,bank,research,strategy:()=>upgradePage('strategy'),operations:()=>upgradePage('operations'),talent:()=>upgradePage('talent'),logistics:()=>upgradePage('logistics'),contracts:()=>upgradePage('contracts'),marketing:()=>upgradePage('marketing'),risk:()=>upgradePage('risk'),global:()=>upgradePage('global'),innovation:()=>upgradePage('innovation'),achievements:()=>upgradePage('achievements')};
  const view=views[state.tab]||overview;
  $('#page-title').textContent=titles[state.tab]||'Przegląd imperium';
  if(state.tab==='map' && $('#store-map')){refreshStoreMarkers();}else{if(storeMap){storeMap.remove();storeMap=null;storeMarkers=null;}$('#view').innerHTML=view();if(state.tab==='map')setTimeout(initStoreMap,100);}
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.tab===state.tab));
 } catch(err) {
  console.error('Błąd renderowania zakładki:',err);
  $('#view').innerHTML='<div class="panel"><h2>Nie udało się wyświetlić tej zakładki</h2><p class="muted">Błąd: '+String(err.message||err)+'</p><button class="btn" data-tab="overview">Wróć do przeglądu</button></div>';
 }
}
function save(){localStorage.setItem('nvidiaEmpireSave',JSON.stringify(state));notify('Gra zapisana lokalnie w tej przeglądarce.');}
function load(){try{const s=JSON.parse(localStorage.getItem('nvidiaEmpireSave'));if(s&&s.companies){Object.assign(state,s);for(const c of all()){c.price=c.price||c.value/(c.shares||1e7);c.shares=c.shares||1e7;c.history=c.history||[];c.volatility=c.volatility||.14;c.subs=c.subs||[];}state.news=state.news||[];state.upgrades=state.upgrades||[];state.stores=state.stores||[];for(const st of state.stores){st.priceMultiplier=st.priceMultiplier||1;st.promoDiscount=st.promoDiscount||0;st.promoTicks=st.promoTicks||0;}state.warehouses=state.warehouses||[];state.factories=state.factories||[];state.privateBrands=state.privateBrands||[];state.shipments=state.shipments||[];state.nextWarehouseId=state.nextWarehouseId||1;state.nextFactoryId=state.nextFactoryId||1;state.nextBrandId=state.nextBrandId||1;state.nextShipmentId=state.nextShipmentId||1;state.nextStoreId=state.nextStoreId||((state.stores.reduce((m,x)=>Math.max(m,x.id||0),0))+1);state.selectedStoreType=state.selectedStoreType||'convenience';state.chart=(state.chart||[]).map(x=>typeof x==='number'?{value:x,market:1000}:x);return true;}}catch(e){}return false;}
// Nawigacja obsługiwana osobno, w fazie capture — kliknięcia w ikonę lub tekst też zmieniają widok.
document.addEventListener('click',e=>{
 const tabButton=e.target.closest('[data-tab]');
 if(tabButton){
  e.preventDefault();
  const nextTab=tabButton.getAttribute('data-tab');
  if(nextTab && nextTab!==state.tab){state.tab=nextTab;render();}
  return;
 }
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.selectStore){state.selectedStoreType=b.dataset.selectStore;render();return;}
 if(b.hasAttribute('data-create-warehouse'))createWarehouse();
 if(b.hasAttribute('data-create-factory'))createFactory();
 if(b.hasAttribute('data-create-brand'))createPrivateBrand();
 if(b.hasAttribute('data-create-shipment'))createShipment();
 if(b.hasAttribute('data-assign-store'))assignStore();
 if(b.hasAttribute('data-set-company-country'))setCompanyCountry();
 if(b.dataset.storeFocus){focusStore(+b.dataset.storeFocus);return;}
 if(b.dataset.saveStoreOffer){saveStoreOffer(+b.dataset.saveStoreOffer);return;}
 if(b.dataset.upgrade)buyUpgrade(b.dataset.upgrade);
 if(b.dataset.goto){state.tab=b.dataset.goto;render();}
 if(b.dataset.buy)buyShares(+b.dataset.buy,+b.dataset.pct);
 if(b.dataset.buyout)buyout(+b.dataset.buyout);
 if(b.dataset.sell)sellShares(+b.dataset.sell,+b.dataset.pct);
 if(b.dataset.sub)createSubsidiary(+b.dataset.sub);
 if(b.dataset.product){const [c,p]=b.dataset.product.split(':').map(Number);acquireProduct(+c,+p);}
 if(b.hasAttribute('data-loan'))takeLoan();
 if(b.hasAttribute('data-repay'))repayLoan();
 if(b.hasAttribute('data-research'))investResearch();
},true);
$('#save').addEventListener('click',save);
if(!load()){seed();log('NVIDIA rozpoczyna budowę imperium. Wall Street otwiera sesję.');}
if(!state.chart.length)state.chart=[{value:state.cash,market:state.marketIndex}];
render();setInterval(tick,2500); // symulacja działa stale — pauza została usunięta
})();