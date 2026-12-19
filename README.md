# E-Commerce Empire

Globalny symulator budowania imperium e-commerce i logistyki. Projekt startuje jako hybrydowa gra przeglądarkowa: mapa świata + panel zarządzania.

## Uruchomienie

```bash
npm install
npm run dev
```

Build produkcyjny: `npm run build`.

## Aktualny MVP

- Start firmy NovaMarket z kapitałem 500 000 zł.
- Symulowany zegar i dzienny cykl ekonomiczny.
- Globalna lista rynków i uruchamianie sprzedaży w krajach.
- Marketplace: pozyskiwanie sprzedawców, baza klientów, reputacja i prowizja.
- Logistyka: magazyny, paczkomaty, flota dostawcza i centra sortowania.
- Finanse, dziennik zdarzeń i automatyczny zapis w localStorage.

## Zakres MVP i ograniczenia

To lokalna, jednoosobowa symulacja przeglądarkowa. Dane są przechowywane w localStorage urządzenia. Nie ma jeszcze backendu, kont użytkowników, synchronizacji między urządzeniami, rzeczywistej mapy geograficznej ani symulacji tras na poziomie ulic.

## Plan rozwoju

1. Stabilny model domenowy, balans ekonomii i testy jednostkowe.
2. Rozszerzona mapa świata z regionami, miastami i kosztami operacyjnymi.
3. Łańcuch dostaw: zamówienie → magazyn → sortownia → kurier/paczkomat → klient.
4. Sprzedawcy, katalog produktów, ceny, popyt, zwroty i reklamacje.
5. Konkurenci AI, wojny cenowe, marketing, finansowanie i zdarzenia losowe.
6. Backend, konta, trwały zapis w bazie i analityka.

Zobacz [ARCHITECTURE.md](docs/ARCHITECTURE.md).
