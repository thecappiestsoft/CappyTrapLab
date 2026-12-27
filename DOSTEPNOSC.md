# Dostępność – CappyTrapLab

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-27 (axe-core w Chrome, klawiatura sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, ograniczony ruch, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 168 → 0. Liczone łącznie na wszystkich sprawdzonych ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Link „Przejdź do treści”, `<main>`, nagłówek główny i tytuł strony z nazwą ekranu (1.3.1, 2.4.1, 2.4.2)
- [x] Po przerysowaniu ekranu fokus klawiatury zostaje na miejscu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Kontrast tekstu co najmniej 4,5 : 1 na sprawdzonych ekranach (1.4.3)
- [x] Szerokość 320 px (powiększenie 400%) i zwiększone odstępy tekstu bez przewijania strony w bok (1.4.10, 1.4.12)
- [x] Przygotowanie lekcji, lekcja i ćwiczenia działają z klawiatury (2.1.1, 2.1.2)
- [x] Brak skrótów jednoklawiszowych (2.1.4)
- [x] Etapy lekcji, wynik odpowiedzi, zapis głosu i ostatnie 10 sekund są ogłaszane (4.1.3)
- [x] Poprawna odpowiedź i pułapka mają napis, nie tylko kolor (1.4.1)
- [x] Czas można wydłużyć i wstrzymać (2.2.1), zegar pulsuje najwyżej 5 sekund (2.2.2)

## Do zrobienia

- [ ] Test z NVDA i ręczny test klawiaturą.
- [ ] Pole na własny opis obrazka przy pytaniu. Teraz każdy obrazek ma ogólny opis „Obrazek do pytania” (1.1.1).

## Znane ograniczenia

- Pytania, w których wskazuje się miejsce na obrazku, wymagają widzenia obrazka. Nauczyciel może je pominąć.
- Ekran dołączania pochodzi ze wspólnej biblioteki CappyRoom. Sprawdzono go w axe, ale nie zmieniano.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
