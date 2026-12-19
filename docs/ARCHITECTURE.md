# E-Commerce Empire — architektura

## Kierunek produktu

Gra typu hybrid tycoon: globalna mapa ekspansji połączona z operacyjnym panelem zarządzania marketplace i siecią logistyczną. Wszystkie regiony świata są widoczne od początku, ale wejście na rynek wymaga kapitału, a jego rentowność zależy od popytu, konkurencji, reputacji i lokalnej infrastruktury.

## Pętla rozgrywki

1. Pozyskuj sprzedawców i klientów.
2. Generuj zamówienia na marketplace.
3. Pobieraj prowizję od transakcji.
4. Inwestuj w magazyny, sortownie, punkty odbioru i flotę.
5. Poprawiaj czas dostawy, zasięg i reputację.
6. Wchodź na nowe rynki i zwiększaj skalę.
7. Reaguj na koszty, konkurencję i zdarzenia gospodarcze.

## Moduły domenowe

- **Company** — kapitał, poziom, reputacja, pracownicy, marka.
- **Marketplace** — sprzedawcy, klienci, katalog, koszyk, prowizje, promocje.
- **Demand** — popyt per kraj, konwersja, sezonowość, ceny.
- **Logistics** — magazyny, zapasy, sortownie, kurierzy, paczkomaty, trasy.
- **World** — kraje, regiony, koszty wejścia, konkurencja, regulacje.
- **Finance** — przychody, koszty stałe i zmienne, cash flow, kredyty, podatki.
- **AI competitors** — ceny, inwestycje, udział rynkowy i reakcje konkurencji.
- **Simulation** — zegar, ticki, zdarzenia, balans i zapis stanu.

## Architektura techniczna — docelowa

### Frontend
- Vite + TypeScript.
- Komponenty UI i widoki: Dashboard, World Map, Marketplace, Logistics, Finance, Research.
- Warstwa stanu z selektorami i komendami domenowymi.
- Renderer mapy z warstwami regionów, lokalizacji i połączeń logistycznych.

### Silnik symulacji
- Deterministyczny tick ekonomiczny.
- Oddzielne systemy: demand, orders, fulfillment, delivery, finance, competitors.
- Konfiguracja balansu poza kodem.
- Testy reguł ekonomicznych i scenariuszy.

### Backend — kolejny etap
- API aplikacyjne.
- PostgreSQL dla kont, zapisów i danych świata.
- Redis/kolejka dla zadań i symulacji asynchronicznej.
- Autoryzacja, walidacja i migracje.
- Zapis wersjonowany, aby aktualizacje gry nie niszczyły starych zapisów.

## Model danych (rdzeń)

- Company(id, name, cash, reputation, level)
- Country(id, name, region, population, demandIndex, competitionIndex, entryCost)
- MarketPresence(companyId, countryId, launchedAt, status)
- Seller(id, companyId, countryId, rating, status)
- Customer(id, countryId, segment, loyalty)
- Product(id, sellerId, categoryId, price, stock)
- Order(id, customerId, status, subtotal, commission, createdAt)
- Warehouse(id, countryId, capacity, utilization, operatingCost)
- LockerNetwork(id, countryId, locations, compartments, utilization)
- Vehicle(id, hubId, type, capacity, operatingCost)
- Shipment(id, orderId, originId, destinationId, status)
- LedgerEntry(id, companyId, category, amount, day)

## Zasady ekonomii

- Każda transakcja tworzy osobny zapis księgowy.
- Prowizja marketplace jest przychodem platformy, nie pełną wartością GMV.
- Koszty logistyki są naliczane za obsłużone przesyłki i utrzymanie aktywów.
- Ekspansja ma koszt wejścia oraz koszty stałe rynku.
- Popyt i konwersja zależą od ceny, asortymentu, dostawy, marketingu i reputacji.
- Brak płynności powinien prowadzić do konsekwencji, ale nie do losowego kasowania postępu.

## Aktualny stan implementacji

MVP w `src/main.js` i `src/styles.css` jest celowo bezframeworkowe, aby szybko uruchomić pierwszą grywalną pętlę. Zapis działa lokalnie przez localStorage. Mapa jest schematyczną wizualizacją, nie mapą geograficzną. Następny krok techniczny to rozdzielenie monolitycznego prototypu na moduły TypeScript i testowalny silnik symulacji.
