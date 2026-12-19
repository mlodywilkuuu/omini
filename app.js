(() => {
'use strict';
const $=s=>document.querySelector(s), money=n=>new Intl.NumberFormat('pl-PL',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const pick=a=>a[Math.floor(Math.random()*a.length)],rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const sectors=['Produkcja spożywcza','Logistyka i dystrybucja','Marki konsumenckie','Handel detaliczny'];
const prefixes=['Quantum','Nova','Vertex','Aether','Nex','Titan','Orbit','Core','Blue','Apex','Pixel','Neural','Silver','Atlas','Hyper','Omni','Stellar','Vector'];
const suffixes=['Systems','Dynamics','Labs','Technologies','Industries','Works','AI','Global','Networks','Logic','Capital','Digital'];
const realMarketCompanies=[
{name:'Nestlé S.A.',sector:'Produkcja spożywcza',ticker:'NESN'},
{name:'Unilever PLC',sector:'Marki konsumenckie',ticker:'ULVR'},
{name:'Mondelez International',sector:'Produkcja spożywcza',ticker:'MDLZ'},
{name:'The Kraft Heinz Company',sector:'Produkcja spożywcza',ticker:'KHC'},
{name:'Danone S.A.',sector:'Produkcja spożywcza',ticker:'BN'},
{name:'General Mills',sector:'Produkcja spożywcza',ticker:'GIS'},
{name:'FedEx',sector:'Logistyka',ticker:'FDX'},
{name:'United Parcel Service',sector:'Logistyka',ticker:'UPS'},
{name:'DHL Group',sector:'Logistyka',ticker:'DHL.DE'}
];
const products=['Czekolada mleczna','Kawa rozpuszczalna','Płatki śniadaniowe','Mleko UHT','Jogurt owocowy','Woda mineralna','Baton proteinowy','Herbata czarna','Makaron durum','Sos pomidorowy'];
const upgradeCatalog=[["strategy","Strategia","Plan pięcioletni","25 mln","growth",0.15],["strategy","Strategia","Biuro fuzji i przejęć","40 mln","acquisition",0.02],["strategy","Strategia","Optymalizacja portfela","18 mln","margin",0.01],["strategy","Strategia","Zarządzanie holdingiem","32 mln","revenue",0.025],["strategy","Strategia","Rada nadzorcza","15 mln","dividend",0.003],["operations","Operacje","Fabryka półprzewodników","55 mln","revenue",0.05],["operations","Operacje","Automatyzacja produkcji","28 mln","margin",0.015],["operations","Operacje","Centrum jakości","16 mln","volatility",-0.01],["operations","Operacje","Chłodzenie centrów danych","22 mln","revenue",0.02],["operations","Operacje","Energooszczędne serwerownie","35 mln","margin",0.02],["talent","Talenty","Akademia inżynierów","20 mln","growth",0.12],["talent","Talenty","Program talentów AI","24 mln","growth",0.14],["talent","Talenty","Premie za innowacje","12 mln","revenue",0.02],["talent","Talenty","Międzynarodowa rekrutacja","30 mln","growth",0.16],["talent","Talenty","Zespół liderów","19 mln","margin",0.012],["logistics","Logistyka","Flota transportowa","18 mln","revenue",0.02],["logistics","Logistyka","Magazyny regionalne","26 mln","revenue",0.03],["logistics","Logistyka","Łańcuch dostaw AI","34 mln","margin",0.018],["logistics","Logistyka","Umowy surowcowe","21 mln","volatility",-0.012],["logistics","Logistyka","Centrum dystrybucji","29 mln","revenue",0.025],["contracts","Kontrakty","Kontrakty rządowe","45 mln","revenue",0.055],["contracts","Kontrakty","Umowy z hyperscalerami","50 mln","revenue",0.06],["contracts","Kontrakty","Licencje enterprise","23 mln","dividend",0.006],["contracts","Kontrakty","Partnerstwa OEM","27 mln","revenue",0.035],["contracts","Kontrakty","Długoterminowe SLA","17 mln","volatility",-0.015],["marketing","Marketing","Globalna kampania marki","22 mln","revenue",0.025],["marketing","Marketing","Konferencja technologiczna","14 mln","growth",0.08],["marketing","Marketing","Fundusz deweloperów","19 mln","revenue",0.03],["marketing","Marketing","Program partnerski","25 mln","margin",0.015],["marketing","Marketing","Centrum relacji inwestorskich","11 mln","volatility",-0.01],["risk","Ryzyko","Fundusz rezerwowy","30 mln","volatility",-0.025],["risk","Ryzyko","Audyt cyberbezpieczeństwa","18 mln","volatility",-0.02],["risk","Ryzyko","Ubezpieczenie aktywów","16 mln","volatility",-0.018],["risk","Ryzyko","Zespół compliance","13 mln","margin",0.01],["risk","Ryzyko","Testy odporności kryzysowej","20 mln","volatility",-0.02],["global","Ekspansja globalna","Kampus w Europie","38 mln","revenue",0.04],["global","Ekspansja globalna","Oddział w Azji","42 mln","revenue",0.045],["global","Ekspansja globalna","Centrum w Ameryce Płd.","31 mln","growth",0.12],["global","Ekspansja globalna","Sieć centrów danych","60 mln","revenue",0.065],["global","Ekspansja globalna","Globalne biuro sprzedaży","36 mln","margin",0.02],["innovation","Innowacje","Laboratorium chipów 2 nm","48 mln","growth",0.22],["innovation","Innowacje","Komputery kwantowe","65 mln","growth",0.25],["innovation","Innowacje","Robotyka nowej generacji","39 mln","revenue",0.04],["innovation","Innowacje","Platforma autonomiczna","44 mln","revenue",0.045],["innovation","Innowacje","Badania nad fotoniką","52 mln","growth",0.2],["achievements","Osiągnięcia","Certyfikat lidera rynku","10 mln","market",0.01],["achievements","Osiągnięcia","Nagroda innowacyjności","12 mln","growth",0.1],["achievements","Osiągnięcia","Klub bilionowej wyceny","75 mln","market",0.025],["achievements","Osiągnięcia","Fundacja edukacyjna","15 mln","revenue",0.015],["achievements","Osiągnięcia","Muzeum technologii","9 mln","brand",0.02]];
const STARTING_CASH=163047669;
 const state={upgrades:[],cash:STARTING_CASH,year:1,quarter:1,companies:[],history:[],ownedProducts:[],chart:[],lastIncome:0,tab:'overview',nextId:1,tick:0,loan:0,research:0,marketIndex:1000,news:[],stores:[],nextStoreId:1,selectedStoreType:'convenience'};
const worldMarkets=[
{country:'Polska',cities:[['Warszawa',52.2297,21.0122],['Kraków',50.0647,19.945],['Wrocław',51.1079,17.0385],['Gdańsk',54.352,18.6466],['Poznań',52.4064,16.9252],['Łódź',51.7592,19.456]]},
{country:'Niemcy',cities:[['Berlin',52.52,13.405],['Hamburg',53.5511,9.9937],['Monachium',48.1351,11.582]]},
{country:'Czechy',cities:[['Praga',50.0755,14.4378],['Brno',49.1951,16.6068]]},
{country:'Francja',cities:[['Paryż',48.8566,2.3522],['Lyon',45.764,4.8357]]},
{country:'Wielka Brytania',cities:[['Londyn',51.5072,-.1276],['Manchester',53.4808,-2.2426]]},
{country:'USA',cities:[['Nowy Jork',40.7128,-74.006],['Chicago',41.8781,-87.6298],['Los Angeles',34.0522,-118.2437]]},
{country:'Kanada',cities:[['Toronto',43.6532,-79.3832],['Vancouver',49.2827,-123.1207]]},
{country:'Japonia',cities:[['Tokio',35.6762,139.6503],['Osaka',34.6937,135.5023]]},
{country:'Australia',cities:[['Sydney',-33.8688,151.2093],['Melbourne',-37.8136,144.9631]]},
{country:'Hiszpania',cities:[['Madryt',40.4168,-3.7038],['Barcelona',41.3874,2.1686]]},
{country:'Włochy',cities:[['Rzym',41.9028,12.4964],['Mediolan',45.4642,9.19]]},
{country:'Holandia',cities:[['Amsterdam',52.3676,4.9041],['Rotterdam',51.9244,4.4777]]},
{country:'Brazylia',cities:[['São Paulo',-23.5505,-46.6333],['Rio de Janeiro',-22.9068,-43.1729]]},
{country:'Meksyk',cities:[['Meksyk',19.4326,-99.1332],['Monterrey',25.6866,-100.3161]]},
{country:'ZEA',cities:[['Dubaj',25.2048,55.2708],['Abu Zabi',24.4539,54.3773]]}];

const allCountries=["Afganistan","Albania","Algieria","Andora","Angola","Antigua i Barbuda","Arabia Saudyjska","Argentyna","Armenia","Australia","Austria","Azerbejdżan","Bahamy","Bahrajn","Bangladesz","Barbados","Belgia","Belize","Benin","Bhutan","Białoruś","Boliwia","Bośnia i Hercegowina","Botswana","Brazylia","Brunei","Bułgaria","Burkina Faso","Burundi","Chile","Chiny","Chorwacja","Cypr","Czad","Czarnogóra","Czechy","Dania","Demokratyczna Republika Konga","Dominika","Dominikana","Dżibuti","Egipt","Ekwador","Erytrea","Estonia","Eswatini","Etiopia","Fidżi","Filipiny","Finlandia","Francja","Gabon","Gambia","Ghana","Grecja","Grenada","Gruzja","Gujana","Gwatemala","Gwinea","Gwinea Bissau","Gwinea Równikowa","Haiti","Hiszpania","Holandia","Honduras","Indie","Indonezja","Irak","Iran","Irlandia","Islandia","Izrael","Jamajka","Japonia","Jemen","Jordania","Kambodża","Kamerun","Kanada","Katar","Kazachstan","Kenia","Kirgistan","Kiribati","Kolumbia","Komory","Kongo","Korea Południowa","Korea Północna","Kostaryka","Kuba","Kuwejt","Laos","Lesotho","Liban","Liberia","Libia","Liechtenstein","Litwa","Luksemburg","Łotwa","Macedonia Północna","Madagaskar","Malawi","Malediwy","Malezja","Mali","Malta","Maroko","Mauretania","Mauritius","Meksyk","Mikronezja","Mjanma","Mołdawia","Monako","Mongolia","Mozambik","Namibia","Nauru","Nepal","Niemcy","Niger","Nigeria","Nikaragua","Norwegia","Nowa Zelandia","Oman","Pakistan","Palau","Panama","Papua-Nowa Gwinea","Paragwaj","Peru","Polska","Portugalia","Republika Południowej Afryki","Republika Środkowoafrykańska","Rosja","Rumunia","Rwanda","Saint Kitts i Nevis","Saint Lucia","Saint Vincent i Grenadyny","Salwador","Samoa","San Marino","Senegal","Serbia","Seszele","Sierra Leone","Singapur","Słowacja","Słowenia","Somalia","Sri Lanka","Stany Zjednoczone","Sudan","Sudan Południowy","Surinam","Syria","Szwajcaria","Szwecja","Tadżykistan","Tajlandia","Tajwan","Tanzania","Timor Wschodni","Togo","Tonga","Trynidad i Tobago","Tunezja","Turcja","Turkmenistan","Tuvalu","Uganda","Ukraina","Urugwaj","Uzbekistan","Vanuatu","Watykan","Palestyna","Kosowo","Wenezuela","Węgry","Wielka Brytania","Wietnam","Włochy","Wybrzeże Kości Słoniowej","Wyspy Marshalla","Wyspy Salomona","Zambia","Zimbabwe","Zjednoczone Emiraty Arabskie"];
const strategyOptions=['Agresywna ekspansja','Maksymalizacja zysku','Niskie koszty i efektywność','Innowacje i badania','Dominacja rynku','Ekspansja międzynarodowa','Stabilny rozwój','Przejęcia i fuzje','Strategia premium','Obrona udziałów rynkowych'];
const globalCompanyNames=['Nestlé S.A.','Unilever PLC','Mondelez International','The Kraft Heinz Company','Danone S.A.','General Mills','The Coca-Cola Company','PepsiCo','Walmart','Costco Wholesale','Carrefour','Tesco','Ahold Delhaize'];
const techCatalog=[['Linia pakowania produktów','Zwiększa wydajność fabryk'],['AI do prognozowania popytu','Ogranicza braki i nadprodukcję'],['Robotyzacja paletyzacji','Obniża koszty produkcji'],['Nowoczesne systemy chłodnicze','Wydłużają świeżość produktów'],['Platforma zarządzania markami','Zwiększa sprzedaż portfolio'],['Optymalizacja łańcucha dostaw','Poprawia marżę'],['Kontrola jakości żywności','Ogranicza straty produkcyjne'],['Opakowania ekologiczne','Wzmacniają pozycję marki']];
const supplyRecipes=[{input:'Ziarno kakaowe',output:'Czekolada mleczna',inputQty:100,outputQty:85,cost:1800},{input:'Ziarna kawy',output:'Kawa rozpuszczalna',inputQty:100,outputQty:75,cost:2400},{input:'Pszenica',output:'Płatki śniadaniowe',inputQty:100,outputQty:90,cost:900},{input:'Mleko surowe',output:'Mleko UHT',inputQty:100,outputQty:95,cost:700},{input:'Owoce',output:'Jogurt owocowy',inputQty:100,outputQty:90,cost:1100},{input:'Pomidory',output:'Sos pomidorowy',inputQty:100,outputQty:88,cost:800}];
const farmGoods=['Ziarno kakaowe','Ziarna kawy','Pszenica','Mleko surowe','Owoce','Pomidory','Cukier','Liście herbaty'];
function setupSupply(c){
 setupCompanyAssets(c);
 c.factories=Array.isArray(c.factories)?c.factories:[];
 c.farmContracts=Array.isArray(c.farmContracts)?c.farmContracts:[];
 c.warehouse= c.warehouse&&typeof c.warehouse==='object'?c.warehouse:{};
 c.supplyStats=c.supplyStats||{delivered:0,produced:0,shipped:0,interHub:0,crossBorder:0,transportCost:0};c.supplyStats.interHub=c.supplyStats.interHub||0;c.supplyStats.crossBorder=c.supplyStats.crossBorder||0;c.supplyStats.transportCost=c.supplyStats.transportCost||0;c.transitShipments=Array.isArray(c.transitShipments)?c.transitShipments:[];
 c.retailers.forEach(r=>{r.stock=r.stock||{};r.stockCapacity=r.stockCapacity||500;});
}
function buildRetailerFor(c){
 setupSupply(c);const markets=companyMarkets(c);if(!markets.length){notify('Brak zdefiniowanego rynku działalności.');return;}
 const market=markets[(c.retailers.length+(c.expansionCursor||0))%markets.length],city=pick(market.cities),cost=650000;
 if(state.cash<cost){notify('Za mało gotówki na sieć handlową (650 000 USD).');return;}
 flow(-cost,'budowa sieci handlowych');const id=state.nextId++;
 c.retailers.push({id,name:c.name+' Retailer #'+(c.retailers.length+1),city:city[0],country:market.country,lat:city[1],lng:city[2],revenue:rand(90000,180000),stock:{},stockCapacity:500});
 addNews('NOWY KONTRAKT HANDLOWY',c.name+' buduje sieć handlową w '+city[0]+'.');save();render();
}
function buildLogisticsFor(c){
 setupSupply(c);const markets=companyMarkets(c);if(!markets.length)return;
 const market=markets[(c.logisticsCenters.length+(c.expansionCursor||0))%markets.length],city=pick(market.cities),cost=3200000;
 if(state.cash<cost){notify('Za mało gotówki na centrum (3,2 mln USD).');return;}
 flow(-cost,'budowa centrum logistycznego');c.logisticsCenters.push({id:state.nextId++,name:c.name+' Centrum logistyczne #'+(c.logisticsCenters.length+1),city:city[0],country:market.country,lat:city[1],lng:city[2],capacity:rand(5000,12000),stock:{}});
 addNews('NOWE CENTRUM LOGISTYCZNE',c.name+' buduje centrum w '+city[0]+'.');save();render();
}
function buyFactoryFor(c){
 if(!c||c.owned<50){notify('Potrzebujesz kontroli nad spółką.');return;}
 setupSupply(c);const markets=companyMarkets(c);if(!markets.length){notify('Brak aktywnego rynku dla tej spółki.');return;}
 const cost=8500000;if(state.cash<cost){notify('Zakup fabryki kosztuje 8,5 mln USD.');return;}
 let brandProduct=null,rawInput=null;
 if((c.products||[]).length){
  const choice=Number(prompt('Rodzaj fabryki:\\n1. Produkuj markę własną\\n2. Standardowa fabryka','1'));
  if(choice!==1&&choice!==2){notify('Nieprawidłowy wybór.');return;}
  if(choice===1){
   const products=c.products,listing=products.map((p,i)=>(i+1)+'. '+p.name).join('\\n');
   const n=Number(prompt('Wybierz produkt marki własnej:\\n'+listing,'1'));
   if(!Number.isInteger(n)||n<1||n>products.length){notify('Wybierz produkt z listy.');return;}
   brandProduct=products[n-1];
   const inputNo=Number(prompt('Wybierz surowiec:\\n1. Ziarno kakaowe\\n2. Ziarna kawy\\n3. Pszenica\\n4. Mleko surowe','3'));
   rawInput=farmGoods[inputNo-1];if(!rawInput){notify('Nieprawidłowy surowiec.');return;}
  }
 }
 const market=markets[c.factories.length%markets.length],city=pick(market.cities),id=state.nextId++;
 flow(-cost,'zakup fabryki');
 if(brandProduct)c.factories.push({id,name:c.name+' Fabryka marki własnej: '+brandProduct.name,city:city[0],country:market.country,recipe:null,brandProductId:brandProduct.id,brandProductName:brandProduct.name,input:rawInput,inputQty:100,outputQty:80,capacity:500,efficiency:1,stock:{}});
 else {const recipe=supplyRecipes[c.factories.length%supplyRecipes.length];c.factories.push({id,name:c.name+' Fabryka #'+(c.factories.length+1),city:city[0],country:market.country,recipe:recipe.output,capacity:500,efficiency:1,stock:{}});}
 addNews('ZAKUP FABRYKI',c.name+' uruchamia '+(brandProduct?'fabrykę marki własnej '+brandProduct.name:'fabrykę standardową')+' w '+city[0]+'.');save();render();
}
function signFarmContract(c){
 setupSupply(c);
 const available=farmGoods.filter(g=>!c.farmContracts.some(x=>x.good===g));
 if(!available.length){notify('Masz już umowy na wszystkie kategorie surowców.');return;}
 const chosen=available.includes('Ziarno kakaowe')?'Ziarno kakaowe':pick(available),cost=350000;
 if(state.cash<cost){notify('Zaliczka dla gospodarstwa wynosi 350 000 USD.');return;}
 flow(-cost,'umowa z gospodarstwem');c.farmContracts.push({id:state.nextId++,supplier:['Gospodarstwo Zielone Pole','AgroPartner','FarmCo','Polska Grupa Rolna'][rand(0,3)],good:chosen,quantity:rand(180,320),price:chosen==='Ziarno kakaowe'?42:chosen==='Ziarna kawy'?9:chosen==='Pszenica'?6:11,active:true});
 addNews('UMOWA Z DOSTAWCĄ',c.name+' podpisuje kontrakt na dostawy: '+chosen+'.');save();render();
}
function workforceTick(c){
 c.employees=Math.max(0,Math.floor(Number(c.employees)||0));
 const target=clamp(Number.isFinite(Number(c.staffPlan))?Math.floor(Number(c.staffPlan)):Math.round((c.revenue||0)/500000),4,600),gap=target-c.employees,step=Math.max(1,Math.ceil(Math.abs(gap)*.12));
 if(gap>0){const hired=Math.min(gap,step);c.employees+=hired;if(hired>=3)addNews('ZATRUDNIENIA',c.name+' zatrudnia '+hired+' nowych pracowników. Zespół: '+c.employees+'.');}
 else if(gap<0){const fired=Math.min(-gap,step);c.employees-=fired;if(fired>=3)addNews('RESTRUKTURYZACJA',c.name+' redukuje '+fired+' etatów. Zespół: '+c.employees+'.');}
 c.targetEmployees=target;c.payrollCost=c.employees*7000;
}
function autoSupplyInvestment(c){
 setupSupply(c);
 if(c.retailers.length&&state.tick%20===0&&!c.factories.length){
  const markets=companyMarkets(c),m=markets[0];if(m){const city=pick(m.cities),recipe=supplyRecipes[0];c.factories.push({id:state.nextId++,name:c.name+' Fabryka #1',city:city[0],country:m.country,recipe:recipe.output,capacity:500,efficiency:1,automated:true});c.revenue=Math.max(1000,c.revenue-1800000);addNews('FABRYKA URUCHOMIONA',c.name+' automatycznie inwestuje we własną fabrykę.');}
 }
 if(state.tick%24===0){
  const needed=[...new Set(c.factories.map(f=>(supplyRecipes.find(x=>x.output===f.recipe)||supplyRecipes[0]).input))];
  for(const good of needed){if(!c.farmContracts.some(x=>x.good===good&&x.active)){const price=good==='Ziarno kakaowe'?42:good==='Ziarna kawy'?9:good==='Pszenica'?6:11;c.farmContracts.push({id:state.nextId++,supplier:pick(['Gospodarstwo Zielone Pole','AgroPartner','FarmCo','Polska Grupa Rolna']),good,quantity:240,price,active:true,automated:true});addNews('KONTRAKT DOSTAW',c.name+' zawiera automatyczną umowę na dostawy: '+good+'.');}}
 }
}
function addStock(obj,key,qty){obj[key]=(obj[key]||0)+qty;}
function supplyChainTick(c){
 setupSupply(c);
 if(state.tick%2!==0)return;
 const hubs=c.logisticsCenters,retailers=c.retailers;
 // Dostawcy rolni dowożą surowce do najbliższego magazynu albo bezpośrednio do fabryki.
 for(const contract of c.farmContracts.filter(x=>x.active)){
  const qty=contract.quantity;
  const destination=hubs[0]||c.factories[0];
  if(destination){addStock(destination.stock||(destination.stock={}),contract.good,qty);c.supplyStats.delivered+=qty;c.revenue=Math.max(1000,c.revenue-qty*contract.price);}
 }
 // Fabryka pobiera surowce z centrum lub umówionego dostawcy i wytwarza produkty.
 for(const factory of c.factories){
  const recipe=factory.brandProductId?null:(supplyRecipes.find(x=>x.output===factory.recipe)||supplyRecipes[0]);
  const input=factory.brandProductId?factory.input:recipe.input,inputQty=factory.brandProductId?(factory.inputQty||100):recipe.inputQty,output=factory.brandProductId?'MARKA: '+factory.brandProductName:recipe.output,outputQty=factory.brandProductId?(factory.outputQty||80):recipe.outputQty;
  const source=hubs.find(h=>(h.stock?.[input]||0)>=inputQty)||factory;
  const available=source.stock?.[input]||0;
  if(available>=inputQty){source.stock[input]-=inputQty;addStock(c.warehouse,output,outputQty);c.supplyStats.produced+=outputQty;}
 }
 // Produkty marek własnych trafiają do sprzedaży i generują przychód spółki.
 for(const factory of c.factories.filter(x=>x.brandProductId)){
  const key='MARKA: '+factory.brandProductName,stock=c.warehouse[key]||0;
  if(stock>0){const product=c.products.find(p=>p.id===factory.brandProductId);if(product){const sold=Math.min(stock,Math.max(20,Math.floor(factory.capacity/10)));c.warehouse[key]-=sold;c.revenue+=sold*(Number(product.price)||49)*(1-(Number(product.promo)||0)/100);}}
 }
 // Magazyn centralny zasila regionalne centrum o największym zapotrzebowaniu.
 for(const [good,qty] of Object.entries(c.warehouse)){
  if(qty<=0||!hubs.length)continue;
  const target=hubs.slice().sort((a,b)=>{
   const da=retailers.filter(r=>r.country===a.country).length*100-(a.stock?.[good]||0);
   const db=retailers.filter(r=>r.country===b.country).length*100-(b.stock?.[good]||0);return db-da;
  })[0];
  const send=Math.min(qty,Math.max(100,Math.floor((target.capacity||1000)/20)));
  addStock(target.stock||(target.stock={}),good,send);c.warehouse[good]-=send;
 }
 // Automatyczne przewozy pomiędzy centrami: także transgraniczne, z czasem dostawy i kosztem transportu.
 const arrived=[];
 c.transitShipments=c.transitShipments.filter(sh=>{
  if(sh.arrivalTick<=state.tick){const dest=hubs.find(h=>h.id===sh.toId);if(dest){addStock(dest.stock||(dest.stock={}),sh.good,sh.quantity);c.supplyStats.interHub+=sh.quantity;if(sh.crossBorder)c.supplyStats.crossBorder+=sh.quantity;arrived.push(sh);}return false;}return true;
 });
 for(const dest of hubs){
  const localRetailers=retailers.filter(r=>r.country===dest.country);
  for(const good of ['Czekolada mleczna','Frytki','Bułki','Zestawy warzywne']){
   const targetStock=Math.max(150,localRetailers.length*120),current=dest.stock?.[good]||0;
   if(current>=targetStock)continue;
   const source=hubs.filter(h=>h.id!==dest.id&&(h.stock?.[good]||0)>Math.max(150,retailers.filter(r=>r.country===h.country).length*120))
    .sort((a,b)=>(b.stock[good]-a.stock[good]));
   const origin=source[0];if(!origin)continue;
   const surplus=Math.max(0,(origin.stock[good]||0)-Math.max(150,retailers.filter(r=>r.country===origin.country).length*120));
   const quantity=Math.min(targetStock-current,surplus,Math.max(100,Math.floor((origin.capacity||1000)/30)));
   if(quantity<=0)continue;
   origin.stock[good]-=quantity;
   const crossBorder=origin.country!==dest.country;
   const transportCost=quantity*(crossBorder?1.8:.65);
   c.supplyStats.transportCost+=transportCost;c.revenue-=transportCost;
   c.transitShipments.push({id:state.nextId++,fromId:origin.id,toId:dest.id,fromCountry:origin.country,toCountry:dest.country,good,quantity,crossBorder,transportCost,departureTick:state.tick,arrivalTick:state.tick+(crossBorder?4:2)});
  }
 }
 // Dostawy z centrum do sieci handlowych w jego kraju; po przybyciu transportów między krajami zapasy są rozdzielane automatycznie.
 for(const hub of hubs){
  for(const retailer of retailers.filter(r=>r.country===hub.country)){
   for(const good of Object.keys(hub.stock||{})){const send=Math.min(hub.stock[good]||0,Math.max(20,Math.floor(retailer.stockCapacity/10)));if(send>0){addStock(retailer.stock,good,send);hub.stock[good]-=send;c.supplyStats.shipped+=send;}}
  }
 }
 // Sieci handlowe odbierają produkty z centrów dystrybucji i sprzedają je klientom.
 for(const retailer of retailers){
  let sold=0;
  for(const good of Object.keys(retailer.stock||{})){
   const qty=Math.min(retailer.stock[good]||0,Math.max(30,Math.floor((retailer.stockCapacity||500)/8)));
   if(qty>0){retailer.stock[good]-=qty;sold+=qty;}
  }
  retailer.revenue+=sold>0?sold*18:rand(1800,5200);
 }
}
function setupCompanyAssets(c){
 c.retailers=Array.isArray(c.retailers)?c.retailers:(Array.isArray(c.restaurants)?c.restaurants:[]);c.logisticsCenters=Array.isArray(c.logisticsCenters)?c.logisticsCenters:[];c.stores=Array.isArray(c.stores)?c.stores:[];
 c.investments=Array.isArray(c.investments)?c.investments:[];c.technologies=Array.isArray(c.technologies)?c.technologies:[];
 if(!Array.isArray(c.operatingCountries)||!c.operatingCountries.length){c.globalOperations=globalCompanyNames.includes(c.name)||/global|international|worldwide/i.test(c.name);c.operatingCountries=c.globalOperations?worldMarkets.map(x=>x.country):['Polska'];}
 c.globalOperations=!!c.globalOperations;return c;
}
function companyMarkets(c){setupCompanyAssets(c);const aliases={'Stany Zjednoczone':'USA','Zjednoczone Emiraty Arabskie':'ZEA','Holandia':'Holandia'};const selected=(c.operatingCountries||[]).map(x=>aliases[x]||x);return c.globalOperations?worldMarkets:worldMarkets.filter(m=>selected.includes(m.country));}
function expandCompany(c){
 setupSupply(c);const markets=companyMarkets(c);if(!markets.length)return;const m=markets[(c.expansionCursor||0)%markets.length],city=pick(m.cities),cap=Math.max(4,markets.length*4);
 if(c.retailers.length<cap){const revenue=rand(110000,260000);c.retailers.push({id:state.nextId++,name:c.name+' Retailer #'+(c.retailers.length+1),city:city[0],country:m.country,lat:city[1],lng:city[2],revenue,stock:{},stockCapacity:500});c.revenue+=revenue*.18;addNews('NOWY KONTRAKT HANDLOWY',c.name+' rozpoczyna sprzedaż przez sieć handlową w '+city[0]+' ('+m.country+').');}
 if(state.tick%12===0&&c.logisticsCenters.length<Math.max(1,markets.length)){const hub=pick(m.cities);c.logisticsCenters.push({id:state.nextId++,name:c.name+' Centrum logistyczne #'+(c.logisticsCenters.length+1),city:hub[0],country:m.country,lat:hub[1],lng:hub[2],capacity:rand(5000,12000),stock:{}});addNews('NOWE CENTRUM LOGISTYCZNE',c.name+' uruchamia centrum w '+hub[0]+'.');}
 c.expansionCursor=((c.expansionCursor||0)+1)%markets.length;
}
function developCompany(c){
 setupCompanyAssets(c);
 if(state.tick%8===0){const [name,benefit]=pick(techCatalog);const existing=c.technologies.find(t=>t.name===name);if(existing){existing.level=(existing.level||1)+1;c.growth+=.04;}else{c.technologies.push({id:state.nextId++,name,benefit,level:1});c.growth+=.08;c.profitMargin=clamp(c.profitMargin+.002,.05,.55);}addNews(existing?'ROZWÓJ TECHNOLOGII':'NOWA TECHNOLOGIA',c.name+' · '+name+(existing?' · poziom '+existing.level:''));}
 if(state.tick%10===0){const name=pick(['Nowa linia sieci handlowych','Modernizacja linii produkcyjnej','Centrum szkoleniowe','Cyfrowa platforma zamówień','Flota dostaw zeroemisyjnych','Automatyzacja magazynu']),cost=Math.max(50000,c.revenue*.025);c.investments.push({id:state.nextId++,name,cost,quarter:'R'+state.year+' Q'+state.quarter,status:'Zrealizowana'});if(c.investments.length>20)c.investments.shift();c.revenue+=cost*.12;addNews('NOWA INWESTYCJA',c.name+' realizuje projekt: '+name+'.');}
}
function makeCompany(name,sector,parent=null){
 const value=rand(8,95)*1e6,shares=rand(8,80)*1e6,price=value/shares;
 return setupCompanyAssets({id:state.nextId++,name,sector,value,shares,price,owned:0,parent,subs:[],source:'fictional',ticker:null,shareholders:[{name:'Northstar Capital',percent:25},{name:'Global Index Fund',percent:22},{name:'Pioneer Investments',percent:18},{name:'Atlas Partners',percent:15},{name:'Inwestorzy indywidualni',percent:20}],products:Array.from({length:rand(2,4)},()=>{const productName=pick(products);return {id:state.nextId++,name:productName,brand:productName+' by '+name,brandId:'BR-'+state.nextId,createdBy:name,value:rand(1,12)*1e6,price:rand(20,120),promo:0,owner:null};}),revenue:Math.round(value*(.08+Math.random()*.13)),growth:rand(2,16)/10,profitMargin:rand(10,36)/100,dividend:rand(1,7)/100,age:0,public:true,volatility:rand(7,24)/100,history:[]});
}
function seed(){
  // Czysty start: holding ma kapitał, ale nie posiada jeszcze żadnych firm ani lokali.
  state.companies=[];state.stores=[];state.ownedProducts=[];state.upgrades=[];state.cash=STARTING_CASH;
}
function all(list=state.companies){return list.flatMap(c=>[c,...all(c.subs||[])]);}
function ensureShareholders(c){
 c.shareholders=Array.isArray(c.shareholders)?c.shareholders:[];
 const remaining=Math.max(0,100-(c.owned||0));
 if(!c.shareholders.length&&remaining>0)c.shareholders=[{name:'Northstar Capital',percent:remaining*.28},{name:'Global Index Fund',percent:remaining*.25},{name:'Pioneer Investments',percent:remaining*.22},{name:'Atlas Partners',percent:remaining*.15},{name:'Inwestorzy indywidualni',percent:remaining*.10}];
 else if(c.shareholders.length){const total=c.shareholders.reduce((s,x)=>s+(Number(x.percent)||0),0);if(total>0&&Math.abs(total-remaining)>.05)c.shareholders.forEach(x=>x.percent=(Number(x.percent)||0)*remaining/total);}
 c.products=(c.products||[]).map(p=>({...p,price:Number(p.price)||Math.max(1,Math.round((p.value||10000)/100000)),promo:Number(p.promo)||0}));
}
function controlled(){return all().filter(c=>c.owned>=50);}
function groupRevenue(){return controlled().reduce((s,c)=>s+c.revenue,0);}
function groupValue(){return controlled().reduce((s,c)=>s+c.value*c.owned/100,0);}
function log(msg){state.history.unshift({msg,stamp:'R'+state.year+' Q'+state.quarter});state.history=state.history.slice(0,30);}
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.classList.add('hidden'),2800);}
function flow(amount,label){state.cash+=amount;const el=document.createElement('div');el.className='money-pop '+(amount>=0?'plus':'minus');el.textContent=(amount>=0?'+':'−')+money(Math.abs(amount))+' · '+label;$('#money-fx').append(el);setTimeout(()=>el.remove(),1600);}
function addNews(headline,detail){state.news.unshift({headline,detail,stamp:'R'+state.year+' Q'+state.quarter});state.news=state.news.slice(0,16);log(headline+' — '+detail);}
function generateCompany(){
 if(all().length>=500)return;
 let c;
 const availableReal=realMarketCompanies.filter(item=>sectors.includes(item.sector)&&!all().some(company=>company.ticker===item.ticker));
 if(availableReal.length&&Math.random()<.32){
  const item=pick(availableReal);c=makeCompany(item.name,item.sector);c.source='real';c.ticker=item.ticker;
  addNews('NOWA SPÓŁKA: '+item.name,'Prawdziwa spółka giełdowa ('+item.ticker+') dodana do symulacji. Jej cena i wyniki w grze są fikcyjne, nie są notowaniami na żywo.');
 }else{
  let name,attempts=0;do{name=pick(prefixes)+' '+pick(suffixes)+(attempts++>0?' '+rand(2,999):'');}while(all().some(company=>company.name===name));
  c=makeCompany(name,pick(sectors));c.source='fictional';c.ticker='SIM'+String(c.id).padStart(4,'0');
  addNews('NOWE IPO: '+name,'Wymyślona spółka debiutuje na giełdzie symulatora. Cena startowa '+money(c.price)+' za akcję.');
 }
 state.companies.push(c);
}
function marketEventTick(){
 const events=[
  {name:'GLOBALNY BOOM KONSUMENCKI',detail:'Popyt na żywność i dostawy rośnie na głównych rynkach.',move:.035},
  {name:'KRYZYS ŁAŃCUCHA DOSTAW',detail:'Rosną koszty surowców i logistyki; inwestorzy ostrożniej wyceniają spółki.',move:-.045},
  {name:'FALA INNOWACJI FOODTECH',detail:'Nowe technologie produkcji poprawiają perspektywy sektora spożywczego.',move:.05},
  {name:'PRESJA INFLACYJNA',detail:'Wyższe koszty operacyjne obciążają marże firm.',move:-.03},
  {name:'ODBICIE NA RYNKU',detail:'Poprawa nastrojów inwestorów napędza wyceny spółek.',move:.025}
 ];
 const event=pick(events);
 for(const c of all()){
  const sectorBoost=/foodtech|konsumencki/i.test(event.name)&&c.sector===sectors[0]?1.25:1;
  const move=event.move*sectorBoost;
  c.price=Math.max(.08,c.price*(1+move));c.value=c.price*c.shares;
  c.history=c.history||[];c.history.push(c.price);c.history=c.history.slice(-30);
 }
 state.marketIndex=Math.max(100,state.marketIndex*(1+event.move*.7));
 addNews(event.name,event.detail+' Wpływ na indeks: '+(event.move>=0?'+':'')+(event.move*70).toFixed(1)+'%.');
}
function quote(c){return c.price;}
function buyShares(id,pct){
 const c=all().find(x=>x.id===id);if(!c||c.owned>=100)return;ensureShareholders(c);
 const outside=c.shareholders.reduce((s,x)=>s+x.percent,0),amount=Math.min(pct,100-c.owned,outside),sharesToBuy=c.shares*amount/100,price=sharesToBuy*c.price*1.025;
 if(amount<=0){notify('Brak dostępnych udziałów.');return;}if(price>state.cash){notify('Za mało gotówki na zakup tych udziałów.');return;}
 flow(-price,'odkupienie '+amount.toFixed(1)+'% '+c.name);let left=amount;
 for(const sh of c.shareholders){if(left<=0)break;const take=Math.min(sh.percent,amount*sh.percent/Math.max(.0001,outside));sh.percent=Math.max(0,sh.percent-take);left-=take;}
 c.shareholders=c.shareholders.filter(x=>x.percent>.001);c.owned+=amount;c.value+=price*.08;c.price*=1+Math.min(.025,amount/100*.05);
 if(c.owned>=99.999){c.owned=100;c.public=false;captureCompanyBrands(c);transferToGroup(c);addNews('PEŁNE PRZEJĘCIE: '+c.name,'Holding posiada 100% udziałów. Firma, jej marki i spółki zależne zostały przejęte i przeniesione do struktury grupy.');notify('Pełne przejęcie '+c.name+' — firma dołączona do grupy kapitałowej!');}
 else if(c.owned>=50){c.public=false;addNews('PAKIET KONTROLNY: '+c.name,'Holding przekroczył 50% udziałów i uzyskał kontrolę nad zarządem.');notify('Masz większość — możesz zarządzać firmą!');}
 else {log('Odkupiono '+amount.toFixed(1)+'% akcji '+c.name+'.');notify('Udziały dodane do portfela.');}
 render();if($('#share-modal'))openShareholders(id);
}
function transferToGroup(company){
 // Wybierz istniejącą kontrolowaną spółkę nadrzędną; jeśli to pierwsza firma grupy, zostaje holdingiem dla kolejnych przejęć.
 const roots=state.companies.filter(x=>x.id!==company.id&&x.owned>=50&&!x.parent).sort((a,b)=>(b.owned-a.owned)||(b.value-a.value));
 if(company.parent){const previous=all().find(x=>x.id===company.parent);if(previous)previous.subs=(previous.subs||[]).filter(x=>x.id!==company.id);}
 if(roots.length){const parent=roots[0];state.companies=state.companies.filter(x=>x.id!==company.id);parent.subs=parent.subs||[];if(!parent.subs.some(x=>x.id===company.id))parent.subs.push(company);company.parent=parent.id;}
 else {company.parent=null;company.groupHolding=true;}
}
function captureCompanyBrands(company){
 const collect=c=>{c.products=c.products||[];for(const p of c.products){const key=c.id+':'+p.id;if(!(state.ownedProducts||[]).some(x=>x.acquisitionKey===key)){state.ownedProducts=state.ownedProducts||[];state.ownedProducts.push({...p,source:c.name,sourceCompanyId:c.id,acquisitionKey:key,acquiredBrand:true,owner:'Twój holding'});}}(c.subs||[]).forEach(collect);};collect(company);addNews('PRZEJĘCIE MAREK',company.name+' — wszystkie marki i produkty spółki oraz jej spółek zależnych przechodzą pod kontrolę holdingu.');
}
function buyout(id){const c=all().find(x=>x.id===id);if(c)buyShares(id,100-c.owned);}
function sellShares(id,pct){const c=all().find(x=>x.id===id);if(!c||c.owned<=0)return;const amount=Math.min(pct,c.owned),proceeds=c.shares*amount/100*c.price*.975;c.owned-=amount;c.shareholders=c.shareholders||[];c.shareholders.push({name:'Inwestorzy giełdowi',percent:amount});flow(proceeds,'sprzedaż akcji');if(c.owned<50)c.public=true;log('Sprzedano '+amount.toFixed(1)+'% akcji '+c.name+'.');render();}
function acquireProduct(id,pid){const c=all().find(x=>x.id===id),p=c?.products.find(x=>x.id===pid);if(!p||p.owner)return;const price=p.value*.9;if(price>state.cash){notify('Za mało gotówki.');return;}flow(-price,'zakup produktu');p.owner='Twój holding';state.ownedProducts.push({...p,source:c.name});log('Przejęto produkt '+p.name+' od '+c.name+'.');render();}
function addCompanyProduct(id){const c=all().find(x=>x.id===id);if(!c||c.owned<50){notify('Potrzebujesz 50% udziałów, aby zarządzać firmą.');return;}const name=prompt('Nazwa nowego produktu:');if(!name||!name.trim())return;const price=Number(prompt('Cena sprzedaży za sztukę (USD):','49'));if(!Number.isFinite(price)||price<=0){notify('Podaj prawidłową cenę.');return;}const p={id:state.nextId++,name:name.trim(),brand:name.trim(),brandId:'BR-'+state.nextId,createdBy:c.name,value:Math.max(1000,price*1000),price,promo:0,owner:null};c.products.push(p);addNews('NOWY PRODUKT',c.name+' wprowadza na rynek: '+p.name+'.');render();}
function editCompanyProduct(cid,pid){const c=all().find(x=>x.id===cid),p=c?.products.find(x=>x.id===pid);if(!c||!p||c.owned<50)return;const price=Number(prompt('Nowa cena produktu (USD):',String(p.price||49)));if(!Number.isFinite(price)||price<=0)return;const promo=Number(prompt('Promocja w procentach (0–80):',String(p.promo||0)));if(!Number.isFinite(promo)||promo<0||promo>80){notify('Promocja musi wynosić 0–80%.');return;}p.price=price;p.promo=promo;log('Zmieniono cenę/promocję produktu '+p.name+'.');render();}
function removeCompanyProduct(cid,pid){const c=all().find(x=>x.id===cid);if(!c||c.owned<50)return;const p=c.products.find(x=>x.id===pid);if(!p||!confirm('Usunąć produkt '+p.name+' z oferty '+c.name+'?'))return;c.products=c.products.filter(x=>x.id!==pid);log('Usunięto produkt '+p.name+' z '+c.name+'.');render();}
function openShareholders(id){
 const c=all().find(x=>x.id===id);if(!c)return;ensureShareholders(c);let modal=$('#share-modal');
 if(!modal){document.body.insertAdjacentHTML('beforeend','<div id="share-modal" class="modal-backdrop"><section class="share-modal" role="dialog" aria-modal="true" aria-label="Akcjonariat firmy"></section></div>');modal=$('#share-modal');}
 const held=c.owned||0,control=held>=50,full=held>=99.999;
 const rows=[...(held>0?[{name:'Twój holding',percent:held,own:true}]:[]),...c.shareholders.filter(x=>x.percent>.001)].map(sh=>'<div class="shareholder-row"><div><b>'+sh.name+'</b><small>'+(sh.own?'Twoje udziały':'Akcjonariusz')+'</small></div><strong>'+sh.percent.toFixed(2)+'%</strong></div>').join('');
 modal.querySelector('.share-modal').innerHTML='<button class="modal-close" data-close-share aria-label="Zamknij">×</button><div class="modal-kicker">AKCJONARIAT · '+(c.ticker||('SIM'+c.id))+'</div><h2>'+c.name+'</h2><p class="muted">Wycena spółki: '+money(c.value)+' · Cena akcji: '+money(c.price)+'</p><div class="share-status"><span>Twój udział</span><b>'+held.toFixed(2)+'%</b><span>'+(full?'100% · PEŁNE PRZEJĘCIE':control?'WIĘKSZOŚĆ · KONTROLA NAD ZARZĄDEM':'Mniejszościowy udział')+'</span></div><div class="shareholder-list">'+rows+'</div><div class="share-buy"><b>Odkup udziały od pozostałych akcjonariuszy</b><div><button class="btn" data-share-buy="'+c.id+'" data-pct="1">Kup 1%</button><button class="btn" data-share-buy="'+c.id+'" data-pct="5">Kup 5%</button><button class="btn primary" data-share-buy="'+c.id+'" data-pct="10">Kup 10%</button><button class="btn" data-share-buy="'+c.id+'" data-pct="'+(100-held).toFixed(3)+'">Odkup wszystkie</button></div><small>Po zakupie 100% przejmujesz całą spółkę wraz ze wszystkimi sieć handlowami, centrami logistycznymi, technologiami, inwestycjami, produktami i spółkami zależnymi.</small></div>';
 modal.classList.add('open');modal.onclick=e=>{if(e.target===modal||e.target.closest('[data-close-share]'))modal.classList.remove('open');};
}
function createOwnedCompany(name,sector,strategy){
 if(!name||!name.trim()){notify('Wpisz nazwę spółki.');return;}
 const cost=12000000;if(state.cash<cost){notify('Za mało gotówki. Założenie spółki kosztuje 12 mln USD.');return;}
 flow(-cost,'założenie nowej spółki');const c=makeCompany(name.trim(),sector||sectors[0]);c.owned=100;c.public=false;c.value=cost*1.2;c.revenue=cost*.18;c.staffPlan=24;c.operatingCountries=['Polska'];c.strategy=strategy||'Stabilny rozwój';state.companies.push(c);state.mapCompanyId=c.id;
 addNews('NOWA SPÓŁKA W HOLDINGU',c.name+' została założona jako spółka w 100% należąca do holdingu.');save();render();notify('Utworzono spółkę '+c.name+'.');
}
function createSubsidiary(parentId){
 const p=all().find(x=>x.id===parentId);if(!p||p.owned<50){notify('Potrzebujesz co najmniej 50% udziałów w spółce nadrzędnej.');return;}
 const name=prompt('Nazwa nowej spółki córki dla '+p.name+':',p.name.split(' ')[0]+' '+pick(suffixes));if(name===null)return;if(!name.trim()){notify('Wpisz nazwę spółki córki.');return;}
 const sector=prompt('Branża spółki córki:',p.sector||sectors[0]);if(sector===null)return;
 const cost=8000000;if(state.cash<cost){notify('Za mało gotówki. Założenie spółki córki kosztuje 8 mln USD.');return;}
 flow(-cost,'założenie spółki córki');const c=makeCompany(name.trim(),sector.trim()||'Działalność ogólna',p.id);c.parent=p.id;c.owned=100;c.public=false;c.operatingCountries=[...(p.operatingCountries||['Polska'])];c.globalOperations=!!p.globalOperations;c.value=cost*1.2;c.revenue=cost*.18;c.staffPlan=16;c.strategy='Stabilny rozwój';p.subs=p.subs||[];p.subs.push(c);
 addNews('NOWA SPÓŁKA CÓRKA',p.name+' zakłada spółkę zależną '+c.name+'.');save();render();notify('Utworzono spółkę córkę. Może zakładać własne spółki.');
}
function adjustStaff(id,delta){
 const c=all().find(x=>x.id===id);if(!c||c.owned<50)return;
 workforceTick(c);const current=Math.max(0,Number(c.staffPlan??c.employees)||0),next=clamp(current+delta,4,600);
 if(next===current){notify('Osiągnięto limit zatrudnienia.');return;}
 const diff=next-current;
 if(diff>0){const fee=diff*2500;if(state.cash<fee){notify('Za mało gotówki na rekrutację ('+money(fee)+').');return;}flow(-fee,'rekrutacja '+diff+' pracowników');}
 else flow(-Math.abs(diff)*1000,'odprawy pracowników');
 c.staffPlan=next;c.targetEmployees=next;workforceTick(c);addNews(diff>0?'REKRUTACJA':'REDUKCJA ZATRUDNIENIA',c.name+': plan zatrudnienia zmieniono na '+next+' osób.');save();render();
}
function investCompanyTechnology(id){
 const c=all().find(x=>x.id===id);if(!c||c.owned<50)return;setupCompanyAssets(c);
 const names=techCatalog.map((x,i)=>(i+1)+'. '+x[0]+' — '+x[1]).join('\\n');
 const answer=prompt('Wybierz technologię, wpisując numer:\\n'+names,'1');if(answer===null)return;
 const index=Number(answer)-1;if(!Number.isInteger(index)||index<0||index>=techCatalog.length){notify('Nieprawidłowy numer technologii.');return;}
 const cost=2500000;if(state.cash<cost){notify('Badania i wdrożenie kosztują 2,5 mln USD.');return;}
 const [name,benefit]=techCatalog[index],existing=c.technologies.find(t=>t.name===name);
 flow(-cost,'rozwój technologii');if(existing){existing.level=(existing.level||1)+1;}else c.technologies.push({id:state.nextId++,name,benefit,level:1});
 c.growth+=.08;c.profitMargin=clamp(c.profitMargin+.004,.05,.55);c.investments.push({id:state.nextId++,name:'Technologia: '+name,cost,quarter:'R'+state.year+' Q'+state.quarter,status:'Wdrożona'});
 addNews('NOWA TECHNOLOGIA',c.name+' wdraża '+name+'. '+benefit+'.');save();render();
}
function editSubsidiary(id){
 const c=all().find(x=>x.id===id);if(!c||!c.parent||c.owned<50)return;
 const name=prompt('Nazwa spółki córki:',c.name);if(name===null)return;if(!name.trim()){notify('Nazwa nie może być pusta.');return;}
 const sector=prompt('Branża / profil działalności:',c.sector||'');if(sector===null)return;
 const current=(c.operatingCountries||['Polska']).join(', ');
 const countryText=prompt('Kraje działalności — wpisz nazwy oddzielone przecinkami. Dostępne kraje świata:\n'+allCountries.join(', '),current);if(countryText===null)return;
 const chosen=countryText.split(',').map(x=>x.trim()).filter(Boolean).map(x=>allCountries.find(k=>k.toLocaleLowerCase('pl')===x.toLocaleLowerCase('pl'))||(x==='USA'?'Stany Zjednoczone':x==='ZEA'?'Zjednoczone Emiraty Arabskie':x));
 const invalid=chosen.filter(x=>!allCountries.some(k=>k.toLocaleLowerCase('pl')===x.toLocaleLowerCase('pl')));
 if(invalid.length){notify('Nieznane kraje: '+invalid.join(', '));return;}
 const strategy=prompt('Strategia spółki (możesz wpisać własną):\n'+strategyOptions.join(' · '),c.strategy||strategyOptions[0]);if(strategy===null)return;
 c.name=name.trim();c.sector=sector.trim()||'Działalność ogólna';c.operatingCountries=[...new Set(chosen)];c.globalOperations=false;c.strategy=strategy.trim()||'Stabilny rozwój';
 addNews('ZMIANA STRATEGII / PROFILU',c.name+' aktualizuje profil, kraje działalności i strategię.');save();render();notify('Zapisano zmiany spółki córki.');
}
function deleteSubsidiary(id){
 const c=all().find(x=>x.id===id);if(!c||!c.parent)return;
 if(!confirm('Usunąć spółkę „'+c.name+'” wraz ze wszystkimi jej spółkami zależnymi? Tej operacji nie można cofnąć.'))return;
 const parent=all().find(x=>x.id===c.parent);if(parent)parent.subs=(parent.subs||[]).filter(x=>x.id!==id);
 log('Usunięto spółkę zależną '+c.name+' wraz z podległą strukturą.');save();render();notify('Spółka córka została usunięta.');
}
function investResearch(){const cost=5e6*(1+state.research*.7);if(state.cash<cost){notify('Za mało gotówki na badania.');return;}flow(-cost,'badania i rozwój');state.research++;for(const c of controlled()){c.growth+=.15;c.value*=1.025;}addNews('PROGRAM R&D','Inwestycja w badania zwiększyła potencjał wzrostu spółek grupy.');render();}
function takeLoan(){const amount=25000000;if(state.loan>0){notify('Najpierw spłać obecny kredyt.');return;}state.loan=amount;flow(amount,'kredyt inwestycyjny');addNews('FINANSOWANIE','Wall Street Bank przyznał grupie kredyt 25 mln USD. Oprocentowanie 4% kwartalnie.');render();}
function repayLoan(){if(!state.loan){notify('Brak zadłużenia.');return;}const due=Math.round(state.loan*1.04);if(state.cash<due){notify('Za mało gotówki na spłatę kredytu.');return;}flow(-due,'spłata kredytu');state.loan=0;log('Spłacono kredyt bankowy.');render();}
function tick(){
 state.tick++;
 if(state.tick%20===0)marketEventTick();
 // Dynamiczny rynek: wyceny aktualizowane na każdym kroku, a IPO pojawia się regularnie.
 if(state.tick%2===0)generateCompany();
 if(state.tick%4===0)for(const company of all())expandCompany(company);
 if(state.tick%8===0)for(const company of all())developCompany(company);
 for(const company of all()){autoSupplyInvestment(company);supplyChainTick(company);workforceTick(company);}
 let dividend=0,marketMove=0;
 for(const c of all()){
  setupCompanyAssets(c);
  c.age++;
  const sentiment=(Math.random()-.48)*c.volatility;
  const fundamental=c.growth/100*.32;
  const change=clamp(fundamental+sentiment+state.research*.0008,-.12,.14);
  c.price=Math.max(.08,c.price*(1+change));c.value=c.price*c.shares;
  c.revenue=Math.max(1000,c.revenue*(1+c.growth/100*.18+(Math.random()-.45)*.012));
  c.history=c.history||[];c.history.push(c.price);c.history=c.history.slice(-30);
  marketMove+=change;
  for(const p of c.products){if(!p.owner)p.value*=1.008;c.revenue+=Math.max(0,(p.price||49)*120*(1-(p.promo||0)/100));}
  if(state.tick%12===0&&c.products.length<8){const productName=pick(products);if(!c.products.some(p=>p.name===productName)){const brand={id:state.nextId++,name:productName,brand:productName+' by '+c.name,brandId:'BR-'+state.nextId,createdBy:c.name,value:rand(1,8)*1e6,price:rand(15,130),promo:0,owner:null};c.products.push(brand);addNews('NOWA MARKA / PRODUKT',c.name+' wprowadza na rynek nową markę: '+brand.brand+'.');}}
  if(c.owned>0)dividend+=c.revenue*c.profitMargin*c.dividend*c.owned/100;
  if(c.parent){const parentCompany=all().find(x=>x.id===c.parent);if(parentCompany){const intercompany=Math.max(0,c.revenue*c.profitMargin*.12);parentCompany.revenue+=intercompany*.04;parentCompany.treasury=(parentCompany.treasury||0)+intercompany;}}
 }
 const operating=controlled().reduce((s,c)=>s+Math.max(0,(c.revenue+(c.stores||[]).reduce((sum,store)=>sum+(Number(store.revenue)||0),0))*c.profitMargin*.10-(c.payrollCost||0)),0);
 const income=Math.round(dividend+operating);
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
 ensureShareholders(c);const pct=c.owned||0,controlledCompany=pct>=50,change=c.history?.length>1?(c.history.at(-1)/c.history.at(-2)-1)*100:0;
 const sharesPrice=money(c.price);
 return `<article class="company-card"><div><div class="company-name">${c.name}</div><div class="company-meta">${c.sector} · ${c.source==='real'?'PRAWDZIWA FIRMA':'FIKCYJNA FIRMA'} · ${Math.floor(c.employees||0)} pracowników${c.ticker?' · '+c.ticker:''} · ${controlledCompany?'Spółka grupy':pct>0?'W portfelu':'Notowana na NYSE / NASDAQ'}</div><span class="tag">${pct.toFixed(1)}% udziałów</span>${controlledCompany?'<span class="tag green">KONTROLA</span>':''}<div class="bar" style="max-width:230px"><i style="width:${pct}%"></i></div></div><div class="company-value">${money(c.value)}<div class="company-meta">${sharesPrice}/akcję · <span class="${change>=0?'positive':'negative'}">${change>=0?'+':''}${change.toFixed(2)}%</span></div></div><div class="company-actions">${market?(pct>0?`<button class="btn primary" data-shareholders="${c.id}">${pct>=99.999?"Pełne przejęcie · 100%":"Dokup udziały · "+pct.toFixed(1)+"%"}</button><button class="btn danger" data-sell="${c.id}" data-pct="10">Sprzedaj 10%</button>`:`<button class="btn primary" data-buy="${c.id}" data-pct="1">Kup 1% · ${money(c.value*.01025)}</button><button class="btn" data-buy="${c.id}" data-pct="5">Kup 5%</button><button class="btn" data-shareholders="${c.id}">Akcjonariat</button>`): `<span class="tiny muted">Marża ${Math.round(c.profitMargin*100)}% · wzrost ${c.growth.toFixed(1)}%</span>${controlledCompany?'<button class="btn" data-sub="'+c.id+'">+ Spółka córka</button>':''}${pct>0?'<button class="btn danger" data-sell="'+c.id+'" data-pct="5">Sprzedaj 5%</button>':''}`}</div><div class="company-actions"><span class="tiny muted">Aktywa: ${(c.retailers||[]).length} sieci handlowych · ${(c.logisticsCenters||[]).length} centrów · ${(c.technologies||[]).length} technologii · ${(c.investments||[]).length} inwestycji</span></div>${c.products?.length?'<div class="company-actions"><span class="tiny muted">Produkty:</span>'+c.products.map(p=>`<span class="tag">${p.name} · ${money(p.value)} ${p.owner?'✓ portfolio':`<button class="btn" data-product="${c.id}:${p.id}">Przejmij</button>`}</span>`).join('')+'</div>':''}</article>`;
}
function chart(){const vals=state.chart.map(x=>x.value);if(vals.length<2)return '<div class="empty">Wykres zbiera notowania. Za chwilę zobaczysz ruch rynku.</div>';const lo=Math.min(...vals)*.995,hi=Math.max(...vals)*1.005,pts=vals.map((v,i)=>`${i/(vals.length-1)*100},${100-(v-lo)/(hi-lo||1)*90-5}`).join(' ');return `<div class="chart-wrap"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8bdc35" stop-opacity=".25"/><stop offset="1" stop-color="#8bdc35" stop-opacity="0"/></linearGradient></defs><polygon points="0,100 ${pts} 100,100" fill="url(#area)"/><polyline points="${pts}" fill="none" stroke="#9be34b" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="chart-labels"><span>36 OSTATNICH ODCZYTÓW</span><span>PORTFEL / WYCENA</span><span>TERAZ</span></div>`;}
function overview(){const roots=controlled().filter(c=>!c.parent);return `<div class="grid-two"><div class="panel"><div class="panel-title">WARTOŚĆ IMPERIUM — AKTUALIZACJA NA ŻYWO</div>${chart()}</div><div class="panel"><div class="panel-title">TAŚMA WALL STREET</div><div class="feed">${state.news.slice(0,6).map(n=>`<div class="feed-item"><time>${n.stamp}</time><span><b>${n.headline}</b><br>${n.detail}</span></div>`).join('')||'<span class="muted tiny">Oczekiwanie na pierwsze komunikaty giełdowe…</span>'}</div></div></div><div class="section-head"><div><h2>Kontrolowane spółki</h2><p>Firmy należące do twojej grupy kapitałowej.</p></div><button class="btn" data-goto="holdings">Struktura grupy →</button></div><div class="company-list">${roots.map(c=>companyCard(c)).join('')||'<div class="empty">Otwórz giełdę i kup pierwszy pakiet akcji.</div>'}</div>`;}
function market(){const allCompanies=all().filter(c=>sectors.includes(c.sector)),mine=allCompanies.filter(c=>c.owned>0).sort((a,b)=>b.owned-a.owned||b.value-a.value),list=allCompanies.filter(c=>c.owned<=0&&c.owned<100).sort((a,b)=>b.value-a.value);return `<div class="section-head"><div><h2>Notowania i nowe IPO</h2><p>Firmy, w których masz już udziały, są przypięte na górze. Z tego miejsca możesz dokupić kolejne pakiety.</p></div><span class="tag green">● MARKET OPEN</span></div><div class="market-strip"><div><small>INDEKS WALL STREET</small><strong>${state.marketIndex.toFixed(2)}</strong></div><div><small>SPÓŁKI NOTOWANE</small><strong>${allCompanies.filter(c=>c.owned<100).length}</strong></div><div><small>NASTĘPNE IPO</small><strong>WKRÓTCE</strong></div></div>${mine.length?`<div class="section-head market-owned-head"><div><h2>★ Twoje udziały</h2><p>${mine.length} spółek w portfelu · dokupuj udziały bez szukania ich na liście.</p></div></div><div class="company-list market-owned-list">${mine.map(c=>companyCard(c,true)).join('')}</div>`:''}<div class="section-head"><div><h2>Pozostałe spółki</h2><p>Firmy, w których nie masz jeszcze udziałów.</p></div></div><div class="company-list">${list.map(c=>companyCard(c,true)).join('')||'<div class="empty">Masz już udziały we wszystkich dostępnych spółkach.</div>'}</div>`;}
function treeHTML(list){return list.filter(c=>c.owned>=50).map(c=>`<div class="tree-node">${companyCard(c)}${c.parent?`<div class="company-actions"><span class="tiny muted">Kraje: ${(c.operatingCountries||['Polska']).join(', ')}</span><span class="tiny muted">Strategia: ${c.strategy||'Stabilny rozwój'}</span><button class="btn" data-edit-subsidiary="${c.id}">Edytuj spółkę córkę</button><button class="btn danger" data-delete-subsidiary="${c.id}">Usuń spółkę</button></div>`:''}${c.subs?.length?'<div class="tree">'+treeHTML(c.subs)+'</div>':''}</div>`).join('');}
function holdings(){const roots=controlled().filter(c=>!c.parent);return `<div class="section-head"><div><h2>Struktura grupy kapitałowej</h2><p>Twórz własne spółki i dowolnie rozbudowuj strukturę córek i wnuczek.</p></div><button class="btn primary" data-open-company-modal>+ Utwórz spółkę · 12 mln USD</button></div><div class="panel"><p class="tiny muted">Każda kontrolowana spółka może zakładać własne spółki córki. Wybór rynku, zatrudnienie, technologie i budowa aktywów są niezależne dla każdej firmy.</p>${roots.length?'<div class="tree">'+treeHTML(roots)+'</div>':'<div class="empty">Nie masz jeszcze spółek w grupie. Kliknij „Utwórz spółkę”, aby założyć pierwszą firmę w 100% należącą do holdingu.</div>'}</div>'<div class="modal-backdrop" id="factory-edit-modal"><form class="share-modal company-create-modal" id="factory-edit-form"><button type="button" class="modal-close" data-close-factory-modal>×</button><div class="modal-kicker">ZARZĄDZANIE FABRYKĄ</div><h2>Produkcja i dostawcy</h2><input type="hidden" name="factoryCompany"><input type="hidden" name="factoryId"><label class="company-form-label">Co produkuje fabryka<select class="input company-form-input" name="factoryRecipe">'+supplyRecipes.map(x=>'<option value="'+x.output+'">'+x.output+' — surowiec: '+x.input+'</option>').join('')+'</select></label><div class="divider"></div><h3>Kontrakt z rolnikiem / dostawcą</h3><label class="company-form-label">Surowiec / półprodukt<select class="input company-form-input" name="farmGood">'+farmGoods.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label class="company-form-label">Dostawca<select class="input company-form-input" name="farmSupplier"><option>Gospodarstwo Zielone Pole</option><option>AgroPartner</option><option>FarmCo</option><option>Polska Grupa Rolna</option></select></label><label class="company-form-label">Ilość na dostawę<input class="input company-form-input" type="number" min="50" max="5000" step="10" name="farmQuantity" value="240"></label><label class="company-form-label">Cena za jednostkę (USD)<input class="input company-form-input" type="number" min="1" max="10000" step="1" name="farmPrice" value="42"></label><div class="company-modal-summary"><span>Zaliczka za kontrakt</span><strong>350 000 USD</strong><span>Dostawy</span><strong>Automatyczne</strong></div><div class="company-modal-actions"><button type="button" class="btn" data-close-factory-modal>Anuluj</button><button type="submit" class="btn primary">Zapisz produkcję i kontrakt</button></div></form></div>'+'<div class="modal-backdrop" id="company-create-modal"><form class="share-modal company-create-modal" id="company-create-form"><button type="button" class="modal-close" data-close-company-modal aria-label="Zamknij">×</button><div class="modal-kicker">KREATOR NOWEJ FIRMY · HOLDING</div><h2>Zbuduj swoją spółkę</h2><p class="muted">Wybierz profil działalności i sposób rozwoju. Otrzymasz 100% udziałów oraz pełną kontrolę nad firmą.</p><label class="company-form-label">Nazwa spółki<input class="input company-form-input" name="companyName" maxlength="48" placeholder="np. Nova Industries" required></label><label class="company-form-label">Branża<select class="input company-form-input" name="companySector">'+sectors.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label class="company-form-label">Strategia rozwoju<select class="input company-form-input" name="companyStrategy"><option>Stabilny rozwój</option><option>Agresywna ekspansja</option><option>Optymalizacja kosztów</option><option>Innowacje i technologia</option></select></label><div class="company-modal-summary"><span>Udziały holdingu</span><strong>100%</strong><span>Kapitał założycielski</span><strong>12 mln USD</strong><span>Siedziba startowa</span><strong>Polska</strong></div><div class="company-modal-actions"><button type="button" class="btn" data-close-company-modal>Anuluj</button><button type="submit" class="btn primary">Utwórz spółkę</button></div></form></div>'+<div class="panel"><div class="panel-title">PRZEPŁYWY GRUPY</div><div class="product-row"><span>Przychód kwartalny</span><strong class="positive">${money(groupRevenue())}</strong></div><div class="product-row"><span>Wartość kontrolowanych udziałów</span><strong>${money(groupValue())}</strong></div></div>`;}
function portfolio(){const firms=controlled();return '<div class="section-head"><div><h2>Marki i portfolio produktów</h2><p>Każda spółka giełdowa, spółka córka i spółka wnuczka rozwija własne marki. Pełne przejęcie firmy automatycznie przenosi jej marki do portfela holdingu.</p></div></div>'+(firms.length?firms.map(c=>'<section class="panel product-company"><div class="product-company-head"><div><h3>'+c.name+'</h3><span class="muted">'+c.owned.toFixed(1)+'% udziałów · '+(c.owned>=99.999?'pełna własność':'kontrola zarządcza')+'</span></div><button class="btn primary" data-add-product="'+c.id+'">+ Dodaj produkt</button></div>'+(c.products.length?c.products.map(p=>'<div class="product-row product-managed"><div><strong>'+p.name+'</strong><span class="muted">Cena: '+money(p.price||49)+' / szt. · '+(p.promo>0?'<b class="positive">Promocja −'+p.promo+'%</b>':'bez promocji')+'</span></div><div><strong>'+money((p.price||49)*(1-(p.promo||0)/100))+'</strong><div class="company-actions"><button class="btn" data-edit-product="'+c.id+':'+p.id+'">Cena / promocja</button><button class="btn danger" data-remove-product="'+c.id+':'+p.id+'">Usuń</button></div></div></div>').join(''):'<div class="empty">Brak produktów. Dodaj pierwszy produkt.</div>')+'</section>').join(''):'<div class="empty">Aby zarządzać produktami, zdobądź co najmniej 50% udziałów w spółce na giełdzie.</div>')+'<section class="panel"><div class="panel-title">PRZEJĘTE PRODUKTY</div>'+(state.ownedProducts.length?state.ownedProducts.map(p=>'<div class="product-row"><div><strong>'+p.name+'</strong><span class="muted">Źródło: '+p.source+'</span></div><strong>'+money(p.value)+'</strong></div>').join(''):'<div class="empty">Nie przejęto jeszcze marek. Przejmij 100% udziałów w spółce giełdowej, aby przejąć cały jej katalog marek.</div>')+'</section>';}
function wallstreet(){const mine=all().filter(c=>c.owned>0);return `<div class="section-head"><div><h2>Twój rachunek maklerski</h2><p>Portfel akcji, wyceny i możliwość redukcji pozycji.</p></div></div><div class="panel"><div class="product-row"><span>Wartość portfela akcji</span><strong>${money(mine.reduce((s,c)=>s+c.value*c.owned/100,0))}</strong></div><div class="product-row"><span>Gotówka</span><strong>${money(state.cash)}</strong></div><div class="divider"></div>${mine.length?mine.map(c=>`<div class="product-row"><div><strong>${c.name}</strong><span class="muted">${c.owned.toFixed(1)}% · ${money(c.price)} / akcję</span></div><div><strong>${money(c.value*c.owned/100)}</strong><button class="btn danger" data-sell="${c.id}" data-pct="10">Sprzedaj 10%</button></div></div>`).join(''):'<div class="empty">Brak akcji w portfelu. Znajdź okazje na rynku spółek.</div>'}</div>`;}
function bank(){return `<div class="section-head"><div><h2>Wall Street Bank</h2><p>Finansowanie ekspansji i kontrola zadłużenia.</p></div></div><div class="grid-two"><div class="panel"><div class="panel-title">KREDYT INWESTYCYJNY</div><div class="product-row"><span>Saldo zadłużenia</span><strong>${money(state.loan)}</strong></div><div class="product-row"><span>Oprocentowanie</span><strong>1% / symulowany kwartał</strong></div><div class="company-actions"><button class="btn primary" data-loan>Weź kredyt 25 mln</button><button class="btn" data-repay>Spłać kredyt</button></div></div><div class="panel"><div class="panel-title">KONDYCJA FINANSOWA</div><div class="product-row"><span>Gotówka</span><strong>${money(state.cash)}</strong></div><div class="product-row"><span>Wycena grupy</span><strong>${money(groupValue())}</strong></div><div class="product-row"><span>Wynik kwartalny</span><strong class="positive">${money(state.lastIncome)}</strong></div></div></div>`;}
function research(){const cost=5e6*(1+state.research*.7);const upgrades=upgradeCatalog.map(x=>{const done=(state.upgrades||[]).includes(x[2]);return '<article class="company-card"><div><div class="company-name">'+x[2]+'</div><div class="company-meta">'+x[1]+' · '+x[3]+' USD</div></div><button class="btn '+(done?'':'primary')+'" data-upgrade="'+x[2]+'" '+(done?'disabled':'')+'>'+(done?'Wdrożono ✓':'Zainwestuj')+'</button></article>';}).join('');return `<div class="section-head"><div><h2>Rozwój imperium</h2><p>Badania oraz inwestycje strategiczne w jednym miejscu.</p></div></div><div class="panel"><div class="product-row"><span>Poziom R&D</span><strong>${state.research}</strong></div><div class="product-row"><span>Koszt kolejnego poziomu</span><strong>${money(cost)}</strong></div><button class="btn primary" data-research>Finansuj badania</button></div><div class="section-head"><div><h2>Inwestycje i ulepszenia</h2><p>Rozwój operacyjny, logistyczny, marketingowy i strategiczny.</p></div></div><div class="company-list">${upgrades}</div>`;};
let storeMap=null,storeMarkers=null;
function storeRevenue(){return 0;}
function mapPage(){
 const managed=controlled();if(!state.mapCompanyId&&managed.length)state.mapCompanyId=managed[0].id;
 const selected=managed.find(c=>c.id===+state.mapCompanyId)||managed[0];
 const type=['retailer','center','factory'].includes(state.mapBuildType)?state.mapBuildType:'retailer';state.mapBuildType=type;
 const companies=all(),count=key=>companies.reduce((n,c)=>n+(Array.isArray(c[key])?c[key].length:0),0);
 const names={retailer:'Sieć handlowa',center:'Centrum dystrybucji',factory:'Fabryka'};
 const costs={retailer:'650 000',center:'3 200 000',factory:'8 500 000'};
 const factoryRows=companies.flatMap(c=>(c.factories||[]).map(f=>'<article class="company-card"><div><div class="company-name">'+f.name+'</div><div class="company-meta">'+c.name+' · '+(f.city||'lokalizacja nieznana')+', '+(f.country||'')+' · Produkcja: '+(f.recipe||f.brandProductName||'Czekolada mleczna')+'</div></div><div class="company-actions"><button class="btn primary" data-edit-factory="'+c.id+':'+f.id+'">Edytuj produkcję i dostawy</button></div></article>')).join('');
 return '<div class="section-head"><div><h2>Mapa budowy — OpenStreetMap</h2><p>Wybierz spółkę i rodzaj obiektu, a następnie kliknij mapę lub zbuduj w mieście spółki.</p></div><span class="tag green">'+count('retailers')+' SIECI HANDLOWYCH · '+count('logisticsCenters')+' CENTRÓW · '+count('factories')+' FABRYK</span></div>'+
 '<div id="store-map" class="store-map"></div><div class="map-foot"><span>Mapa © OpenStreetMap contributors</span><span>Znaczniki pokazują obiekty wszystkich spółek.</span></div>'+
 '<div class="map-toolbar"><label class="map-choice">Spółka<select id="map-company" '+(!managed.length?'disabled':'')+'>'+managed.map(c=>'<option value="'+c.id+'" '+(selected&&selected.id===c.id?'selected':'')+'>'+c.name+'</option>').join('')+'</select></label>'+
 '<div class="map-types"><button class="store-type '+(type==='retailer'?'selected':'')+'" data-map-type="retailer"><b>🛒 Sieć handlowa</b><small>650 000 USD</small></button><button class="store-type '+(type==='center'?'selected':'')+'" data-map-type="center"><b>🚚 Logistyka</b><small>3 200 000 USD</small></button><button class="store-type '+(type==='factory'?'selected':'')+'" data-map-type="factory"><b>🏭 Fabryka</b><small>8 500 000 USD</small></button></div>'+
 '<div class="map-help">Wybrano: <strong>'+names[type]+'</strong> · koszt: <strong>'+costs[type]+'</strong> USD. Kliknij mapę lub przycisk poniżej.</div><button class="btn primary" data-build-nearest '+(!selected?'disabled':'')+'>Zbuduj '+names[type].toLowerCase()+' w mieście spółki</button></div>'+
 (!managed.length?'<div class="panel"><h3>Nie masz jeszcze spółki do budowania</h3><p class="muted">Załóż własną firmę i odblokuj budowę.</p><button class="btn primary" data-open-company-modal>+ Załóż własną spółkę · 12 mln USD</button></div>':'')+
 '<div class="modal-backdrop" id="company-create-modal"><form class="share-modal company-create-modal" id="company-create-form"><button type="button" class="modal-close" data-close-company-modal>×</button><div class="modal-kicker">KREATOR NOWEJ FIRMY · HOLDING</div><h2>Zbuduj swoją spółkę</h2><p class="muted">Wybierz profil działalności i sposób rozwoju. Otrzymasz 100% udziałów.</p><label class="company-form-label">Nazwa spółki<input class="input company-form-input" name="companyName" maxlength="48" placeholder="np. Nova Food" required></label><label class="company-form-label">Branża<select class="input company-form-input" name="companySector">'+sectors.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label class="company-form-label">Strategia rozwoju<select class="input company-form-input" name="companyStrategy"><option>Stabilny rozwój</option><option>Agresywna ekspansja</option><option>Optymalizacja kosztów</option><option>Innowacje i technologia</option></select></label><div class="company-modal-summary"><span>Udziały holdingu</span><strong>100%</strong><span>Kapitał założycielski</span><strong>12 mln USD</strong><span>Siedziba startowa</span><strong>Polska</strong></div><div class="company-modal-actions"><button type="button" class="btn" data-close-company-modal>Anuluj</button><button type="submit" class="btn primary">Utwórz spółkę</button></div></form></div>'+
 '<div class="modal-backdrop" id="factory-edit-modal"><form class="share-modal company-create-modal" id="factory-edit-form"><button type="button" class="modal-close" data-close-factory-modal>×</button><div class="modal-kicker">ZARZĄDZANIE FABRYKĄ</div><h2>Produkcja i dostawcy</h2><input type="hidden" name="factoryCompany"><input type="hidden" name="factoryId"><label class="company-form-label">Co produkuje fabryka?<select class="input company-form-input" name="factoryRecipe">'+supplyRecipes.map(x=>'<option value="'+x.output+'">'+x.output+' — surowiec: '+x.input+'</option>').join('')+'</select></label><div class="divider"></div><h3>Kontrakt z rolnikiem / dostawcą</h3><label class="company-form-label">Surowiec / półprodukt<select class="input company-form-input" name="farmGood">'+farmGoods.map(x=>'<option>'+x+'</option>').join('')+'</select></label><label class="company-form-label">Dostawca<select class="input company-form-input" name="farmSupplier"><option>Gospodarstwo Zielone Pole</option><option>AgroPartner</option><option>FarmCo</option><option>Polska Grupa Rolna</option></select></label><label class="company-form-label">Ilość na dostawę<input class="input company-form-input" type="number" min="50" max="5000" step="10" name="farmQuantity" value="240"></label><label class="company-form-label">Cena za jednostkę (USD)<input class="input company-form-input" type="number" min="1" max="10000" name="farmPrice" value="42"></label><div class="company-modal-summary"><span>Zaliczka za kontrakt</span><strong>350 000 USD</strong><span>Dostawy</span><strong>Automatyczne</strong></div><div class="company-modal-actions"><button type="button" class="btn" data-close-factory-modal>Anuluj</button><button type="submit" class="btn primary">Zapisz produkcję i kontrakt</button></div></form></div>'+
 '<div class="section-head"><div><h2>Fabryki w grupie</h2><p>Otwórz pinezkę fabryki na mapie, aby zmienić produkcję i kontrakty dostaw.</p></div></div><div class="company-list">'+(factoryRows||'<div class="empty">Nie ma jeszcze fabryk. Wybierz „Fabryka”, a następnie kliknij mapę.</div>')+'</div>';
}
function nearestMarket(lat,lng){
 let best=null,dist=Infinity;
 for(const m of worldMarkets)for(const city of m.cities){const d=(city[1]-lat)**2*Math.cos(lat*Math.PI/180)**2+(city[2]-lng)**2;if(d<dist){dist=d;best={country:m.country,city:city[0]};}}
 return best;
}
function buildAtMap(lat,lng){
 const c=controlled().find(x=>x.id===+state.mapCompanyId)||controlled()[0],type=state.mapBuildType||'retailer';
 if(c)state.mapCompanyId=c.id;
 if(!c||c.owned<50){notify('Najpierw wybierz kontrolowaną spółkę (minimum 50% udziałów).');return;}
 setupSupply(c);
 let markets=companyMarkets(c);
 // Nawet jeśli zapis spółki nie ma poprawnie ustawionych krajów działalności,
 // pozwól zbudować obiekt na domyślnym rynku zamiast blokować całą mapę.
 if(!markets.length)markets=worldMarkets.filter(m=>m.country==='Polska');
 if(!markets.length)markets=worldMarkets;
 if(!markets.length||!markets[0].cities||!markets[0].cities.length){notify('Brak dostępnych lokalizacji budowy.');return;}
 let location=null,dist=Infinity;
 for(const m of markets)for(const city of m.cities){const d=(city[1]-lat)**2*Math.cos(lat*Math.PI/180)**2+(city[2]-lng)**2;if(d<dist){dist=d;location={country:m.country,city:city[0]};}}
 if(!location){const city=markets[0].cities[0];location={country:markets[0].country,city:city[0]};lat=city[1];lng=city[2];}
 const catalog={retailer:{cost:650000,label:'sieć handlową',headline:'NOWY KONTRAKT HANDLOWY'},center:{cost:3200000,label:'centrum logistyczne',headline:'NOWE CENTRUM LOGISTYCZNE'},factory:{cost:8500000,label:'fabrykę',headline:'NOWA FABRYKA'}};
 const item=catalog[type];if(!item){notify('Wybierz typ budynku z listy.');return;}
 if(state.cash<item.cost){notify('Za mało gotówki. Koszt budowy: '+money(item.cost)+'.');return;}
 let brandProduct=null,rawInput=null;
 flow(-item.cost,'budowa: '+item.label);
 const id=state.nextId++,city=location.city,base={id,city,country:location.country,lat,lng};
 if(type==='center')c.logisticsCenters.push({...base,name:c.name+' Centrum logistyczne #'+(c.logisticsCenters.length+1),capacity:rand(5000,12000),stock:{}});
 else if(type==='factory'){
  if(brandProduct)c.factories.push({...base,name:c.name+' Fabryka marki własnej: '+brandProduct.name,recipe:null,brandProductId:brandProduct.id,brandProductName:brandProduct.name,input:rawInput,inputQty:100,outputQty:80,capacity:500,efficiency:1,stock:{}});
  else {const recipe=supplyRecipes[0];c.factories.push({...base,name:c.name+' Fabryka #'+(c.factories.length+1),recipe:recipe.output,capacity:500,efficiency:1,stock:{}});}
 }
 else if(type==='retailer')c.retailers.push({...base,name:c.name+' Retailer #'+(c.retailers.length+1),revenue:rand(90000,180000),stock:{},stockCapacity:500});
 else c.stores.push({...base,type,name:c.name+' Sklep #'+(c.stores.length+1),revenue:rand(45000,90000)});
 addNews(item.headline,c.name+' buduje '+item.label+' w '+city+' ('+location.country+').');
 save();notify('Wybudowano: '+item.label+'.');render();
}
function initStoreMap(){
 const el=$('#store-map');if(!el)return;if(typeof L==='undefined'){el.innerHTML='<div class="empty">Nie udało się załadować biblioteki mapy. Sprawdź połączenie z internetem i odśwież stronę.</div>';return;}
 if(storeMap){requestAnimationFrame(()=>storeMap&&storeMap.invalidateSize({pan:false}));refreshStoreMarkers();return;}
 storeMap=L.map(el,{worldCopyJump:true,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false}).setView([52.1,19.4],6);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,updateWhenIdle:true,keepBuffer:4,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(storeMap);
 storeMarkers=L.layerGroup().addTo(storeMap);
 storeMap.on('click',e=>{const target=controlled().find(x=>x.id===+state.mapCompanyId)||controlled()[0];if(!target){notify('Wybierz spółkę z minimum 50% udziałów.');return;}state.mapCompanyId=target.id;buildAtMap(e.latlng.lat,e.latlng.lng);});
 refreshStoreMarkers();
 requestAnimationFrame(()=>storeMap&&storeMap.invalidateSize({pan:false}));
}
function refreshStoreMarkers(){
 if(!storeMap||!storeMarkers||typeof L==='undefined')return;
 storeMarkers.clearLayers();
 const bounds=[];
 const pin=(lat,lng,color,title,html)=>{
  if(!Number.isFinite(Number(lat))||!Number.isFinite(Number(lng)))return;
  const icon=L.divIcon({className:'omini-map-pin',html:'<span style="display:block;width:20px;height:20px;background:'+color+';border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 9px #000b"></span>',iconSize:[20,20],iconAnchor:[10,18]});const marker=L.marker([Number(lat),Number(lng)],{title,alt:title,icon,keyboard:true});
  marker.bindPopup(html,{maxWidth:280});marker.addTo(storeMarkers);bounds.push([Number(lat),Number(lng)]);
 };
 for(const c of all()){
  setupSupply(c);
  for(const r of c.retailers||[])pin(r.lat,r.lng,'#22c55e',r.name,'<b>'+r.name+'</b><br>Sieć handlowa / jedzenie · '+c.name+'<br>'+r.city+', '+r.country);
  for(const h of c.logisticsCenters||[])pin(h.lat,h.lng,'#38bdf8',h.name,'<b>'+h.name+'</b><br>Logistyka · '+c.name+'<br>'+h.city+', '+h.country);
  for(const f of c.factories||[])pin(f.lat,f.lng,'#a78bfa',f.name,'<b>'+f.name+'</b><br>Fabryka · '+c.name+'<br>'+f.city+', '+f.country+'<br>Produkcja: '+(f.recipe||f.brandProductName||'Czekolada mleczna')+'<br><button class="btn primary" data-edit-factory="'+c.id+':'+f.id+'">Edytuj produkcję i dostawy</button>');
  for(const x of c.stores||[])if(x.type!=='supermarket'&&x.type!=='convenience')pin(x.lat,x.lng,'#fb923c',x.name,'<b>'+x.name+'</b><br>'+c.name+'<br>'+x.city+', '+x.country);
 }
 if(!storeMap._initialPinsView&&bounds.length){storeMap._initialPinsView=true;storeMap.fitBounds(bounds,{padding:[35,35],maxZoom:7});}
}
function storesPage(){
 const companies=all();companies.forEach(setupSupply);
 const retailers=companies.flatMap(c=>c.retailers.map(r=>({...r,company:c.name}))),centers=companies.flatMap(c=>c.logisticsCenters.map(x=>({...x,company:c.name}))),factories=companies.flatMap(c=>c.factories.map(x=>({...x,company:c.name}))),contracts=companies.flatMap(c=>c.farmContracts.map(x=>({...x,company:c.name})));
 const managed=controlled();
 const companyOptions=managed.map(c=>'<option value="'+c.id+'">'+c.name+'</option>').join('');
 const controls=managed.map(c=>'<article class="company-card"><div><div class="company-name">'+c.name+'</div><div class="company-meta">'+(c.owned>=99.99?'100% własności':c.owned.toFixed(1)+'% udziałów')+' · '+c.retailers.length+' sieci handlowych · '+c.logisticsCenters.length+' centrów · '+c.factories.length+' fabryk · '+Math.floor(c.employees||0)+' pracowników · '+c.technologies.length+' technologii</div><div class="company-meta">Plan zatrudnienia: '+Math.floor(c.staffPlan??c.targetEmployees??c.employees??0)+' osób · koszt płac / kwartał: '+money(c.payrollCost||0)+'</div></div><div class="company-actions"><button class="btn" data-build-retailer="'+c.id+'">+ Sieć handlowa · 650 tys.</button><button class="btn" data-build-center="'+c.id+'">+ Centrum · 3,2 mln</button><button class="btn primary" data-buy-factory="'+c.id+'">Kup fabrykę · 8,5 mln</button><button class="btn" data-farm-contract="'+c.id+'">Umowa z rolnikiem</button><button class="btn" data-hire="'+c.id+'">Zatrudnij 10 · 25 tys.</button><button class="btn" data-fire="'+c.id+'">Zredukuj 10</button><button class="btn" data-build-tech="'+c.id+'">+ Technologia · 2,5 mln</button><button class="btn" data-sub="'+c.id+'">+ Spółka córka · 8 mln</button></div></article>').join('');
 const stockRows=companies.map(c=>{const stock=Object.entries(c.warehouse||{}).filter(x=>x[1]>0).map(([k,v])=>k+': '+Math.floor(v)).join(' · ')||'pusty';const pending=(c.transitShipments||[]).length;return '<article class="company-card"><div><div class="company-name">'+c.name+'</div><div class="company-meta">Magazyn centralny: '+stock+'</div><div class="company-meta">Łańcuch: '+c.supplyStats.delivered+' surowców → '+c.supplyStats.produced+' produktów → '+c.supplyStats.shipped+' dostaw</div><div class="company-meta">Między centrami: '+c.supplyStats.interHub+' szt. · międzynarodowo: '+c.supplyStats.crossBorder+' szt. · w drodze: '+pending+' transportów · koszt przewozu: '+money(c.supplyStats.transportCost)+'</div></div></article>';}).join('');
 return '<div class="section-head"><div><h2>Produkcja i łańcuch dostaw</h2><p>Rolnicy → fabryki → magazyn centralny → centra regionalne → sieci handlowe. Dostawy i zużycie są automatyczne dla każdej spółki giełdowej i córki.</p></div></div>'+
 '<div class="market-strip"><div><small>RESTAURACJE</small><strong>'+retailers.length+'</strong></div><div><small>CENTRA LOGISTYCZNE</small><strong>'+centers.length+'</strong></div><div><small>FABRYKI</small><strong>'+factories.length+'</strong></div><div><small>UMOWY ROLNE</small><strong>'+contracts.length+'</strong></div></div>'+
 '<div class="section-head"><div><h2>Rozbudowa kontrolowanych spółek</h2><p>Budujesz aktywa w spółkach, nad którymi masz kontrolę. Każda firma na giełdzie prowadzi też własną automatyczną działalność.</p></div></div>'+
 (controls||'<div class="empty">Zdobądź kontrolę nad spółką, aby inwestować w jej aktywa.</div>')+
 '<div class="section-head"><div><h2>Fabryki i kontrakty rolnicze</h2></div></div>'+
 '<div class="company-list">'+(factories.map(f=>'<article class="company-card"><div><div class="company-name">'+f.name+'</div><div class="company-meta">'+f.company+' · '+f.city+', '+f.country+' · produkcja: '+(f.brandProductName?'Marka własna — '+f.brandProductName+' z '+f.input:f.recipe)+'</div></div><div class="company-value">'+f.capacity+'<div class="company-meta">jednostek / cykl</div></div></article>').join('')||'<div class="empty">Nie ma jeszcze fabryk. Kup pierwszą w kontrolowanej spółce.</div>')+
 contracts.map(x=>'<article class="company-card"><div><div class="company-name">'+x.supplier+'</div><div class="company-meta">'+x.company+' · '+x.good+' · '+x.quantity+' jednostek / dostawę</div></div><div class="company-value">'+money(x.price)+'<div class="company-meta">za jednostkę</div></div></article>').join('')+'</div>'+
 '<div class="section-head"><div><h2>Stany magazynowe i przepływ</h2><p>Surowce i produkty są ewidencjonowane oddzielnie dla każdej spółki.</p></div></div><div class="company-list">'+stockRows+'</div>'+
 '<div class="section-head"><div><h2>Statystyki rynków — lista państw</h2><p>Szacowane wyniki spółek przypisanych do każdego kraju. Dane są symulacją, nie realnymi danymi gospodarczymi.</p></div></div><div class="company-list">'+allCountries.map(country=>{const firms=companies.filter(c=>(c.operatingCountries||[]).some(x=>x===country||(country==='Stany Zjednoczone'&&x==='USA')||(country==='Zjednoczone Emiraty Arabskie'&&x==='ZEA')));const localRetailers=companies.flatMap(c=>c.retailers.filter(r=>r.country===country||(country==='Stany Zjednoczone'&&r.country==='USA')||(country==='Zjednoczone Emiraty Arabskie'&&r.country==='ZEA')));const localCenters=companies.flatMap(c=>c.logisticsCenters.filter(h=>h.country===country||(country==='Stany Zjednoczone'&&h.country==='USA')||(country==='Zjednoczone Emiraty Arabskie'&&h.country==='ZEA')));const employees=firms.reduce((n,c)=>n+(c.employees||0)/Math.max(1,(c.operatingCountries||[]).length),0);const revenue=firms.reduce((n,c)=>n+c.revenue/Math.max(1,(c.operatingCountries||[]).length),0);const tech=firms.reduce((n,c)=>n+c.technologies.length/Math.max(1,(c.operatingCountries||[]).length),0);const margin=firms.length?firms.reduce((n,c)=>n+c.profitMargin,0)/firms.length*100:0;return '<article class="company-card"><div><div class="company-name">'+country+'</div><div class="company-meta">'+firms.length+' spółek przypisanych · '+localRetailers.length+' sieci handlowych · '+localCenters.length+' centrów · '+Math.round(employees)+' pracowników</div><div class="company-meta">'+tech.toFixed(1)+' technologii w przeliczeniu · średnia marża '+margin.toFixed(1)+'%</div></div><div class="company-value">'+money(revenue)+'<div class="company-meta">szacowany przychód / kwartał</div></div></article>';}).join('')+'</div>'+'<div class="section-head"><div><h2>Sieci handlowe i centra</h2></div></div><div class="company-list">'+retailers.slice().reverse().map(r=>'<article class="company-card"><div><div class="company-name">'+r.name+'</div><div class="company-meta">'+r.company+' · '+r.city+', '+r.country+'</div></div><div class="company-value">'+money(r.revenue)+'</div></article>').join('')+
 centers.map(x=>'<article class="company-card"><div><div class="company-name">'+x.name+'</div><div class="company-meta">'+x.company+' · '+x.city+', '+x.country+'</div></div><div class="company-value">'+x.capacity+'<div class="company-meta">pojemność</div></div></article>').join('')+'</div>';
}
function buildStore(lat,lng){
 const type=state.selectedStoreType,t=storeTypes[type];if(!t)return;
 if(state.cash<t.cost){notify('Za mało gotówki na budowę tego sklepu.');return;}
 const id=state.nextStoreId++;
 flow(-t.cost,'budowa: '+t.name);
 const store={id,type,name:t.name+' #'+id,lat,lng,revenue:t.revenue,openedAt:'R'+state.year+' Q'+state.quarter};
 state.stores=Array.isArray(state.stores)?state.stores:[];state.stores.push(store);
 log('Otwarto '+store.name+' na mapie.');
 addNews('NOWA PLACÓWKA',store.name+' rozpoczyna działalność. Prognozowany przychód: '+money(store.revenue)+' na kwartał.');
 notify('Sklep wybudowany! Dodano placówkę do sieci.');
 render();
}
function focusStore(id){
 const s=(state.stores||[]).find(x=>x.id===id);if(!s)return;
 state.tab='map';render();
 setTimeout(()=>{if(storeMap){storeMap.setView([s.lat,s.lng],13);storeMarkers.eachLayer(m=>{const p=m.getLatLng();if(Math.abs(p.lat-s.lat)<.00001&&Math.abs(p.lng-s.lng)<.00001)m.openPopup();});}},250);
}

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
  $('#net-worth').textContent=money(worth);$('#cash').textContent=money(state.cash);$('#revenue').textContent=money(groupRevenue());$('#company-count').textContent=controlled().length;$('#market-count').textContent=all().filter(c=>c.owned<100).length;$('#sim-date').textContent='ROK '+state.year+' • Q'+state.quarter;
  const titles={overview:'Przegląd imperium',map:'Mapa budowy',stores:'Sieci handlowe i logistyka',market:'Rynek spółek',holdings:'Grupa kapitałowa',products:'Portfolio produktów',bank:'Bank i finansowanie',research:'Badania i rozwój',strategy:'Strategia',operations:'Operacje',talent:'Talenty',logistics:'Logistyka',contracts:'Kontrakty',marketing:'Marketing',risk:'Zarządzanie ryzykiem',global:'Ekspansja globalna',innovation:'Innowacje',achievements:'Osiągnięcia'};
  const views={overview,map:mapPage,stores:storesPage,market,holdings,products:portfolio,bank,research};
  const view=views[state.tab]||overview;
  $('#page-title').textContent=titles[state.tab]||'Przegląd imperium';
  if(state.tab==='map'&&$('#store-map')){refreshStoreMarkers();}else{if(storeMap){storeMap.remove();storeMap=null;storeMarkers=null;}$('#view').innerHTML=view();if(state.tab==='map')initStoreMap();}
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.tab===state.tab));
 } catch(err) {
  console.error('Błąd renderowania zakładki:',err);
  $('#view').innerHTML='<div class="panel"><h2>Nie udało się wyświetlić tej zakładki</h2><p class="muted">Błąd: '+String(err.message||err)+'</p><button class="btn" data-tab="overview">Wróć do przeglądu</button></div>';
 }
}
function save(){localStorage.setItem('foodEmpireSave',JSON.stringify(state));notify('Gra zapisana lokalnie w tej przeglądarce.');}
 function newGame(){
  if(!confirm('Rozpocząć nową grę? Obecny zapis zostanie zastąpiony.'))return;
  localStorage.removeItem('foodEmpireSave');
  Object.assign(state,{upgrades:[],cash:STARTING_CASH,year:1,quarter:1,companies:[],history:[],ownedProducts:[],chart:[],lastIncome:0,tab:'overview',nextId:1,tick:0,loan:0,research:0,marketIndex:1000,news:[],stores:[],nextStoreId:1,selectedStoreType:'convenience'});
  if(storeMap){storeMap.remove();storeMap=null;storeMarkers=null;}
  seed();log('Nowe imperium rozpoczyna działalność. Czysty holding dysponuje kapitałem '+money(STARTING_CASH)+'.');
  state.chart=[{value:state.cash,market:state.marketIndex}];render();notify('Nowa gra rozpoczęta — czysty start!');
 }
function load(){try{const s=JSON.parse(localStorage.getItem('foodEmpireSave'));if(s&&s.companies){Object.assign(state,s);for(const c of all()){c.price=c.price||c.value/(c.shares||1e7);c.shares=c.shares||1e7;c.history=c.history||[];c.volatility=c.volatility||.14;c.subs=c.subs||[];c.source=c.source||'fictional';ensureShareholders(c);}state.news=state.news||[];state.upgrades=state.upgrades||[];state.stores=Array.isArray(state.stores)?state.stores:[];state.nextStoreId=Math.max(1,Number(state.nextStoreId)||1,...state.stores.map(x=>(Number(x.id)||0)+1));for(const c of all())setupCompanyAssets(c);state.chart=(state.chart||[]).map(x=>typeof x==='number'?{value:x,market:1000}:x);return true;}}catch(e){}return false;}
// Nawigacja obsługiwana osobno, w fazie capture — kliknięcia w ikonę lub tekst też zmieniają widok.
document.addEventListener('click',e=>{
 const target=e.target&&typeof e.target.closest==='function'?e.target:(e.target&&e.target.parentElement?e.target.parentElement:document.body);
 const tabButton=target.closest('[data-tab]');
 if(tabButton){
  e.preventDefault();
  const nextTab=tabButton.getAttribute('data-tab');
  if(nextTab && nextTab!==state.tab){state.tab=nextTab;render();}
  return;
 }
 const b=target.closest('button');
 if(!b)return;
 if(b.dataset.selectStore){state.selectedStoreType=b.dataset.selectStore;render();return;}
 if(b.dataset.editFactory){const [companyId,factoryId]=b.dataset.editFactory.split(':').map(Number);const c=all().find(x=>x.id===companyId),f=c&&(c.factories||[]).find(x=>x.id===factoryId),modal=$('#factory-edit-modal'),form=$('#factory-edit-form');if(c&&f&&modal&&form){form.elements.factoryCompany.value=companyId;form.elements.factoryId.value=factoryId;form.elements.factoryRecipe.value=f.recipe||supplyRecipes[0].output;modal.classList.add('open');}return;}
 if(b.hasAttribute('data-close-factory-modal')){const m=$('#factory-edit-modal');if(m)m.classList.remove('open');return;}
 if(b.dataset.mapType){state.mapBuildType=b.dataset.mapType;document.querySelectorAll('[data-map-type]').forEach(x=>x.classList.toggle('selected',x.dataset.mapType===state.mapBuildType));const labels={retailer:'Sieć handlowa',center:'Logistyka',factory:'Fabryka'};const help=$('.map-help');if(help)help.innerHTML='Tryb budowy: <strong>'+labels[state.mapBuildType]+'</strong> · kliknij mapę, aby wybrać lokalizację.';return;}
 if(b.hasAttribute('data-build-nearest')){const c=controlled().find(x=>x.id===+state.mapCompanyId)||controlled()[0];if(!c){notify('Nie masz kontrolowanej spółki. Kup udziały tak, aby mieć minimum 50%, albo utwórz własną spółkę.');return;}const markets=companyMarkets(c);const fallback=worldMarkets.find(m=>m.country==='Polska')||worldMarkets[0];const market=markets[0]||fallback;if(!market||!market.cities||!market.cities.length){notify('Brak lokalizacji budowy w danych gry.');return;}state.mapCompanyId=c.id;buildAtMap(market.cities[0][1],market.cities[0][2]);return;}
 if(b.dataset.buildRetailer){buildRetailerFor(all().find(c=>c.id===+b.dataset.buildRetailer));return;}
 if(b.dataset.gotoMap){state.tab='map';render();return;}
 if(b.dataset.buildCenter){buildLogisticsFor(all().find(c=>c.id===+b.dataset.buildCenter));return;}
 if(b.dataset.buyFactory){buyFactoryFor(all().find(c=>c.id===+b.dataset.buyFactory));return;}
 if(b.dataset.farmContract){signFarmContract(all().find(c=>c.id===+b.dataset.farmContract));return;}
 if(b.dataset.storeFocus){focusStore(+b.dataset.storeFocus);return;}
 if(b.dataset.upgrade)buyUpgrade(b.dataset.upgrade);
 if(b.dataset.goto){state.tab=b.dataset.goto;render();}
 if(b.dataset.buy)buyShares(+b.dataset.buy,+b.dataset.pct);
 if(b.dataset.shareholders)openShareholders(+b.dataset.shareholders);
 if(b.dataset.shareBuy)buyShares(+b.dataset.shareBuy,+b.dataset.pct);
 if(b.dataset.addProduct)addCompanyProduct(+b.dataset.addProduct);
 if(b.dataset.editProduct){const [c,p]=b.dataset.editProduct.split(':').map(Number);editCompanyProduct(c,p);}
 if(b.dataset.removeProduct){const [c,p]=b.dataset.removeProduct.split(':').map(Number);removeCompanyProduct(c,p);}
 if(b.dataset.buyout)buyout(+b.dataset.buyout);
 if(b.dataset.sell)sellShares(+b.dataset.sell,+b.dataset.pct);
 if(b.dataset.sub)createSubsidiary(+b.dataset.sub);
 if(b.hasAttribute('data-open-company-modal')){const modal=$('#company-create-modal');if(modal)modal.classList.add('open');return;}
 if(b.hasAttribute('data-close-company-modal')){const modal=$('#company-create-modal');if(modal)modal.classList.remove('open');return;}
 if(b.hasAttribute('data-create-company')){createOwnedCompany();return;}
 if(b.dataset.hire){adjustStaff(+b.dataset.hire,10);return;}
 if(b.dataset.fire){adjustStaff(+b.dataset.fire,-10);return;}
 if(b.dataset.buildTech){investCompanyTechnology(+b.dataset.buildTech);return;}
 if(b.dataset.editSubsidiary)editSubsidiary(+b.dataset.editSubsidiary);
 if(b.dataset.deleteSubsidiary)deleteSubsidiary(+b.dataset.deleteSubsidiary);
 if(b.dataset.product){const [c,p]=b.dataset.product.split(':').map(Number);acquireProduct(+c,+p);}
 if(b.hasAttribute('data-loan'))takeLoan();
 if(b.hasAttribute('data-repay'))repayLoan();
 if(b.hasAttribute('data-research'))investResearch();
},true);
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='company-create-form'){e.preventDefault();const data=new FormData(e.target);createOwnedCompany(String(data.get('companyName')||''),String(data.get('companySector')||sectors[0]),String(data.get('companyStrategy')||'Stabilny rozwój'));return;}if(e.target&&e.target.id==='factory-edit-form'){e.preventDefault();const d=new FormData(e.target),c=all().find(x=>x.id===Number(d.get('factoryCompany'))),f=c&&(c.factories||[]).find(x=>x.id===Number(d.get('factoryId')));if(!c||!f)return;const recipe=supplyRecipes.find(x=>x.output===String(d.get('factoryRecipe')));if(!recipe){notify('Nieprawidłowy produkt.');return;}f.recipe=recipe.output;delete f.brandProductId;delete f.brandProductName;f.input=recipe.input;f.inputQty=recipe.inputQty;f.outputQty=recipe.outputQty;f.name=c.name+' Fabryka — '+recipe.output;setupSupply(c);const cost=350000;if(state.cash<cost){notify('Za mało gotówki na zaliczkę kontraktu (350 000 USD).');return;}flow(-cost,'kontrakt z dostawcą rolnym');c.farmContracts.push({id:state.nextId++,supplier:String(d.get('farmSupplier')),good:String(d.get('farmGood')),quantity:Math.max(50,Number(d.get('farmQuantity'))||240),price:Math.max(1,Number(d.get('farmPrice'))||42),active:true,factoryId:f.id});addNews('PRODUKCJA I DOSTAWY',c.name+' zmienia produkcję na '+recipe.output+' i podpisuje kontrakt na '+String(d.get('farmGood'))+'.');save();render();notify('Zapisano produkcję i kontrakt dostaw.');}});
document.addEventListener('click',e=>{if(e.target&&e.target.id==='company-create-modal')e.target.classList.remove('open');if(e.target&&e.target.id==='factory-edit-modal')e.target.classList.remove('open');});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='map-company'){state.mapCompanyId=+e.target.value;save();}if(e.target&&e.target.name==='factoryRecipe'){const recipe=supplyRecipes.find(x=>x.output===e.target.value),good=e.target.form&&e.target.form.elements.farmGood;if(recipe&&good)good.value=recipe.input;}});
$('#save').addEventListener('click',save);
 $('#new-game').addEventListener('click',newGame);
if(!load()){seed();log('Food Empire rozpoczyna budowę imperium. Wall Street otwiera sesję.');}state.ownedProducts=state.ownedProducts||[];
if(!state.chart.length)state.chart=[{value:state.cash,market:state.marketIndex}];
render();setInterval(tick,2500); // symulacja działa stale — pauza została usunięta
})();