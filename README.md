# CappyTrapLab

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyTrapLab na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappytraplab/)

**Uczniowie wymyślają przekonujące błędne odpowiedzi, a klasa głosuje, która jest prawdziwa.** Nauczyciel dostaje mapę błędnych przekonań klasy. Dowolny przedmiot, od klasy 6. W przeglądarce, bez kont, po polsku i angielsku.

Otwórz `index.html` albo jednoplikową wersję `dist/CappyTrapLab.html`. Pokój z telefonami wymaga internetu; tryb bez telefonów i ćwiczenia działają offline.

## Przebieg

Pytanie → pułapki → wybór najwyżej trzech → głosowanie na żywo → wynik → wyjaśnienie → jedno zdanie, co jest nie tak.
Punkty: 2 za dobrą odpowiedź, 1 za każdą złapaną osobę, 1 za pułapkę wybraną do rundy. Nie ma punktów ujemnych.

- **Kto zna odpowiedź przed głosowaniem:** nikt (domyślnie), tylko piszący pułapki (dwie grupy) albo wszyscy.
- Drużyny, praca domowa przez link, pułapka na nauczyciela, pytania na obrazku, lekcja bez telefonów.
- Bank 118 pytań, własne pytania, wklejanie tekstem (`?` pytanie, `=` odpowiedź, `==` liczy się dokładny zapis, `!` wyjaśnienie, `-` pułapka | dlaczego kusi).
- Mapa błędów: druk, CSV, plik, porównanie dwóch map, kartkówka z kluczem, eksport do BizTest. Bank klasy.

## Prywatność i ograniczenia

Uczniowie mają losowe pseudonimy. Ich teksty trafiają na rzutnik dopiero po wyborze nauczyciela. Wiadomości są szyfrowane i idą przez publiczne serwery, które nie widzą treści, ale widzą adresy IP. Mapy zostają w przeglądarce. Grupowanie i oznaczanie wulgaryzmów to tylko podpowiedzi. Uczeń, który zajrzy do kodu strony, znajdzie odpowiedzi z gotowego banku.

## Dla programistów

```
node tools/test.js           logika i bank pytań
node tools/browser-test.js   cała lekcja w Chrome (lekcja, grupy, strony)
node tools/bundle.js         buduje dist/CappyTrapLab.html
```

`js/kapi-room.js` to kopia modułu CappyRoom; nie zmieniaj jej tutaj. Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyTrapLab/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
