/* Matematyka, informatyka, media, WOS i ekonomia */
(function (K) {
K.addBank('mat', `
@podwyzka sp
? Cenę 100 zł podniesiono o 20%, a potem obniżono o 20%. Ile wynosi teraz? | A price of 100 zł rises by 20% and then falls by 20%. What is it now?
= 96 zł | 96 zł
! 20% obniżki liczy się od 120 zł, czyli 24 zł. 120 − 24 = 96. Procent zawsze ma swoją podstawę. | The 20% cut is taken from 120 zł, which is 24 zł. 120 − 24 = 96. A percentage always has a base.
- 100 zł | 100 zł | Plus 20 i minus 20 wyglądają, jakby się znosiły, ale każdy procent liczy się od innej kwoty. | Plus 20 and minus 20 seem to cancel, but each percentage is taken from a different amount.
- 80 zł | 80 zł | To sama obniżka od 100 zł, bez wcześniejszej podwyżki. | That is only the cut from 100 zł, ignoring the rise.
- 104 zł | 104 zł | Różnica 4 zł się zgadza, ale w złą stronę. | The 4 zł gap is right, but in the wrong direction.
@ulamki sp
? Ile to jest 1/2 + 1/3? | What is 1/2 + 1/3?
= 5/6 | 5/6
! Trzeba sprowadzić do wspólnego mianownika: 3/6 + 2/6 = 5/6. | Use a common denominator: 3/6 + 2/6 = 5/6.
- 2/5 | 2/5 | Dodanie liczników i mianowników osobno. Wynik mniejszy niż 1/2, a przecież coś dodaliśmy. | Adding tops and bottoms separately. The result is less than 1/2 even though we added something.
- 1/5 | 1/5 | Licznik zostaje, mianowniki się dodaje: mieszanka dwóch reguł. | The top stays and bottoms are added: two rules mixed up.
- 2/6 | 2/6 | Wspólny mianownik jest dobry, ale liczniki nie zostały rozszerzone. | The common denominator is right, but the tops were not adjusted.
@kwadrat sp
? Bok kwadratu zwiększono dwukrotnie. Ile razy wzrosło pole? | The side of a square is doubled. How many times larger is the area?
= Cztery razy | Four times
! Pole to bok razy bok, więc 2 · 2 = 4. W dużym kwadracie mieszczą się cztery małe. | Area is side times side, so 2 · 2 = 4. Four small squares fit in the big one.
- Dwa razy | Twice | Bok dwa razy, więc pole dwa razy? Tak rośnie obwód. | Side doubled, so area doubled? That is how the perimeter grows.
- Osiem razy | Eight times | Tak rośnie objętość sześcianu, bo ma trzy wymiary. | That is how a cube's volume grows, in three dimensions.
- Trzy razy | Three times | Ktoś liczy tylko dodane kwadraty: doszły trzy, ale jeden już był. | Someone counts only the added squares: three were added, but one was already there.
@srednia sp
? Połowę trasy jedziesz 60 km/h, a drugą połowę 30 km/h. Jaka jest średnia prędkość? | You drive half the distance at 60 km/h and the other half at 30 km/h. What is your average speed?
= 40 km/h | 40 km/h
! Dla trasy 60 km: pierwsze 30 km zajmuje pół godziny, drugie godzinę. 60 km w 1,5 h to 40 km/h. | For a 60 km trip: the first 30 km take half an hour, the second an hour. 60 km in 1.5 h is 40 km/h.
- 45 km/h | 45 km/h | Średnia z liczb 60 i 30. Pasowałaby, gdyby jechać po tyle samo czasu, a nie drogi. | The mean of 60 and 30. It would fit equal times, not equal distances.
- 50 km/h | 50 km/h | Szybsza jazda wydaje się ważyć więcej, a jest odwrotnie: wolno jedzie się dłużej. | Faster driving seems to count for more, but the slow part takes longer.
- 90 km/h | 90 km/h | Dodane prędkości. Średnia nie może być większa niż największa z nich. | Speeds added up. An average cannot exceed the highest value.
@moneta sp
? Moneta wypadła pięć razy orłem. Jaka jest szansa na orła w szóstym rzucie? | A fair coin has landed heads five times. What is the chance of heads on the sixth toss?
= 1/2 | 1/2
! Moneta nie ma pamięci, a rzuty są niezależne. Seria pięciu orłów jest rzadka, ale już się wydarzyła. | A coin has no memory; tosses are independent. Five heads in a row is rare, but it has already happened.
- Mniejsza, bo teraz „powinna” wypaść reszka | Lower, because tails is "due" | To złudzenie hazardzisty: wydaje się, że los wyrównuje rachunki. | This is the gambler's fallacy: chance seems to settle its accounts.
- Większa, bo moneta ma dobrą passę | Higher, because the coin is on a streak | Seria kusi, by zobaczyć w niej regułę. Uczciwa moneta jej nie ma. | A streak tempts us to see a pattern. A fair coin has none.
- 1/64 | 1/64 | To szansa na sześć orłów z rzędu, liczona przed pierwszym rzutem. | That is the chance of six heads in a row, before the first toss.
@potega lo
? Ile to jest 2⁰? | What is 2⁰?
= 1 | 1
! Każde zmniejszenie wykładnika o 1 dzieli wynik przez 2: 8, 4, 2, a więc potem 1. | Lowering the exponent by 1 halves the result: 8, 4, 2, and so 1.
- 0 | 0 | Zero w wykładniku kojarzy się z mnożeniem przez zero. | A zero exponent looks like multiplying by zero.
- 2 | 2 | Skoro „nic nie zrobiono”, liczba zostaje? Tak byłoby dla wykładnika 1. | If "nothing is done", the number stays? That is exponent 1.
- Nie da się obliczyć | It cannot be calculated | Pomylone z dzieleniem przez zero, które rzeczywiście jest niewykonalne. | Confused with division by zero, which really is impossible.
@minus lo
? Ile to jest −3² (bez nawiasu)? | What is −3² (without brackets)?
= −9 | −9
! Potęga ma pierwszeństwo przed minusem, więc najpierw 3² = 9, potem znak. Kwadrat liczby −3 zapisuje się (−3)². | The power comes before the minus sign: first 3² = 9, then the sign. The square of −3 is written (−3)².
- 9 | 9 | „Minus razy minus daje plus” jest prawdą dla (−3)², a tu nawiasu nie ma. | "Minus times minus is plus" is true for (−3)², but there are no brackets.
- −6 | −6 | Pomylenie potęgi z mnożeniem przez 2. | Mixing up squaring with multiplying by 2.
- 6 | 6 | Dwa błędy naraz: mnożenie przez 2 i zgubiony znak. | Two slips at once: multiplying by 2 and losing the sign.
@wzor lo
? Czemu jest równe (a + b)²? | What does (a + b)² equal?
= a² + 2ab + b² | a² + 2ab + b²
! Kwadrat o boku a + b składa się z kwadratów a² i b² oraz dwóch prostokątów ab. Sprawdź dla a = b = 1: wychodzi 4, nie 2. | A square with side a + b consists of squares a² and b² plus two rectangles ab. Check a = b = 1: it gives 4, not 2.
- a² + b² | a² + b² | Wygodne „wniesienie” kwadratu do nawiasu. Działa dla mnożenia, nie dla dodawania. | A handy "sharing out" of the square. It works for multiplication, not addition.
- a² + ab + b² | a² + ab + b² | Prawie dobrze: iloczyn ab pojawia się dwa razy. | Nearly right: the product ab appears twice.
- 2a + 2b | 2a + 2b | Kwadrat pomylony z mnożeniem przez 2. | Squaring confused with doubling.
@urodziny lo
? Ile osób wystarczy, by szansa na wspólny dzień urodzin dwóch z nich przekroczyła 50%? | How many people are enough for the chance that two share a birthday to exceed 50%?
= 23 | 23
! 23 osoby tworzą 253 pary, a wystarczy, że zgodzi się jedna. Szansa wynosi ok. 50,7%. | 23 people form 253 pairs, and only one needs to match. The chance is about 50.7%.
- 183 | 183 | To połowa dni w roku. Tyle trzeba mniej więcej na parę z jedną wybraną osobą (dokładnie 253). | Half the days in a year. That thinking fits matching one chosen person (really 253).
- 366 | 366 | Tyle daje pewność w roku o 365 dniach, a nie szansę ponad 50%. | That gives certainty in a 365-day year, not just over 50%.
- 100 | 100 | Okrągła, „bezpieczna” liczba. Przy stu osobach szansa przekracza 99,9%. | A round, safe-looking number. With 100 people the chance exceeds 99.9%.
@liczba sp
? Która liczba jest większa: 0,5 czy 0,125? | Which number is larger: 0.5 or 0.125?
= 0,5 | 0.5
! Porównujemy cyfry od lewej: 5 dziesiątych to więcej niż 1 dziesiąta. 0,5 = 0,500. | Compare digits from the left: 5 tenths is more than 1 tenth. 0.5 = 0.500.
- 0,125, bo 125 to więcej niż 5 | 0.125, because 125 is more than 5 | Część po przecinku czytana jak liczba naturalna. | The part after the point is read as a whole number.
- Są równe, bo obie są mniejsze od 1 | They are equal, both being below 1 | Obie leżą między 0 a 1, ale w różnych miejscach. | Both lie between 0 and 1, but in different places.
- Nie da się porównać bez zamiany na ułamki zwykłe | You cannot compare them without converting to fractions | Zamiana pomaga, ale wystarczy dopisać zera. | Converting helps, but adding zeros is enough.
`);
K.addBank('inf', `
@incognito sp
? Co daje tryb prywatny (incognito) w przeglądarce? | What does a browser's private (incognito) mode do?
= Nie zapisuje historii i ciasteczek na tym urządzeniu po zamknięciu okna | It leaves no history or cookies on this device after the window is closed
! Dostawca internetu, szkoła i odwiedzane strony nadal widzą połączenie. To ochrona przed następną osobą przy tym samym komputerze. | Your provider, your school and the sites you visit still see the connection. It protects against the next person at the same computer.
- Ukrywa adres IP przed stronami | It hides your IP address from sites | Ciemne okno i ikona szpiega sugerują niewidzialność. Adres IP się nie zmienia. | A dark window and spy icon suggest invisibility. Your IP address stays the same.
- Chroni przed wirusami | It protects against viruses | „Prywatny” brzmi jak „bezpieczny”. Pobrany plik jest tak samo groźny. | "Private" sounds like "safe". A downloaded file is just as dangerous.
- Szyfruje wszystko, co wysyłasz | It encrypts everything you send | Szyfrowanie zapewnia https, a działa ono tak samo w zwykłym oknie. | Encryption comes from https and works the same in a normal window.
@haslo sp
? Które hasło najtrudniej złamać programowi zgadującemu? | Which password is hardest for a guessing program to crack?
= rower-lampa-ocean-siedem-kaktus | bicycle-lamp-ocean-seven-cactus
! O sile decyduje długość i losowość. Pięć losowych słów to ogromna liczba możliwości, a łatwo je zapamiętać. Tego przykładu nie używaj, bo jest już znany. | Length and randomness matter. Five random words give a huge number of options and are easy to remember. Do not use this one; it is public.
- P@$$w0rd | P@$$w0rd | Wygląda na skomplikowane, ale podmiany liter na znaki programy sprawdzają na początku. | It looks complex, but programs try such letter swaps first.
- Kapibara2026! | Capybara2026! | Ma dużą literę, cyfry i znak, czyli spełnia wymagania i typowy schemat zgadywania. | Capital, digits and symbol: it meets the rules and also the most common guessing pattern.
- qwertyuiop123 | qwertyuiop123 | Jest długie, ale to kolejne klawisze z klawiatury. | It is long, but it is just keys in a row.
@kilobajt sp
? Ile różnych wartości można zapisać w jednym bajcie (8 bitów)? | How many different values fit in one byte (8 bits)?
= 256 | 256
! Każdy bit podwaja liczbę możliwości: 2⁸ = 256, na przykład od 0 do 255. | Each bit doubles the options: 2⁸ = 256, for example 0 to 255.
- 8 | 8 | Pomylona liczba bitów z liczbą układów, jakie tworzą. | Confusing the number of bits with the patterns they form.
- 255 | 255 | To największa liczba, a zero też jest wartością. | That is the largest number; zero counts as a value too.
- 16 | 16 | Dwa stany razy osiem bitów. Możliwości się jednak mnożą, a nie dodają. | Two states times eight bits. But options multiply rather than add.
@ram sp
? Co się stanie z niezapisanym dokumentem, gdy zabraknie prądu w komputerze stacjonarnym? | What happens to an unsaved document when a desktop computer loses power?
= Zmiany w pamięci RAM przepadną | Changes held in RAM are lost
! RAM działa tylko pod napięciem. Na dysku zostaje ostatnia zapisana wersja lub kopia automatyczna, jeśli program ją robi. | RAM works only while powered. The last saved version, or an automatic copy if the program makes one, stays on the disk.
- Zostanie, bo komputer zapisuje wszystko na dysku | It stays, because a computer stores everything on disk | Telefony i dokumenty online zapisują same, więc przyzwyczajają do tego. | Phones and online documents save by themselves, so we expect it.
- Zostanie w procesorze do ponownego włączenia | It stays in the processor until restart | Procesor jest „mózgiem”, ale pamięta tylko bieżące dane i też traci je bez prądu. | The processor is "the brain", but it holds only current data and loses it too.
- Usunie się cały plik z dysku | The whole file is erased from the disk | Strach przed utratą wszystkiego. Zapisana wersja zwykle jest bezpieczna. | Fear of losing everything. The saved version is usually safe.
@wyszukiwanie lo
? Szukasz nazwiska w posortowanej liście 1000 osób, dzieląc ją na pół. Ile porównań najwyżej potrzeba? | You search a sorted list of 1000 names by halving it. How many comparisons are needed at most?
= 10 | 10
! 2¹⁰ = 1024, więc po dziesięciu podziałach zostaje jedna osoba. Dla miliona wystarczy 20. | 2¹⁰ = 1024, so after ten halvings one person is left. For a million, 20 are enough.
- 500 | 500 | Podział na pół raz daje 500, a dzieli się dalej. | Halving once gives 500, but you keep halving.
- 1000 | 1000 | Tyle trzeba przy sprawdzaniu po kolei. | That is for checking one by one.
- 100 | 100 | Okrągły „dużo mniejszy” wynik. Naprawdę jest jeszcze dziesięć razy mniejszy. | A round "much smaller" answer. The real one is ten times smaller still.
@petla lo
? Ile razy wykona się pętla: for i in range(1, 5)? | How many times does the Python loop for i in range(1, 5) run?
= 4 razy | 4 times
! range(1, 5) daje 1, 2, 3, 4. Koniec zakresu nie jest brany pod uwagę. | range(1, 5) gives 1, 2, 3, 4. The end of the range is not included.
- 5 razy | 5 times | Widać liczby 1 i 5, więc w głowie liczymy od 1 do 5 włącznie. | You see 1 and 5 and count from 1 to 5 inclusive.
- 6 razy | 6 times | Ktoś dodaje jeszcze zero, bo pamięta, że Python liczy od zera. | Someone adds zero, recalling that Python counts from zero.
- 3 razy | 3 times | Pominięte oba końce zakresu, a wypada tylko prawy. | Both ends left out, but only the right one is.
@klodka sp
? Co oznacza kłódka (https) przy adresie strony? | What does the padlock (https) next to a web address mean?
= Połączenie ze stroną jest szyfrowane | The connection to the site is encrypted
! Nikt po drodze nie odczyta łatwo przesyłanych danych. Oszust też może mieć kłódkę na swojej stronie, dlatego sprawdzaj adres. | Nobody on the way can easily read the data. A scammer's site can have a padlock too, so check the address.
- Strona jest uczciwa i sprawdzona | The site is honest and verified | Przez lata radzono „szukaj kłódki”. Certyfikat do strony można dostać za darmo i automatycznie. | For years people were told to look for the padlock. Certificates are free and automatic.
- Na stronie nie ma wirusów | The site has no viruses | Kłódka kojarzy się z ochroną, ale szyfrować można też szkodliwy plik. | A padlock suggests protection, but a harmful file can be sent encrypted too.
- Strona nie zbiera danych | The site collects no data | Dane są bezpieczne w drodze, ale właściciel strony dostaje je odczytane. | Data is safe on the way, but the site owner receives it readable.
@ai lo
? Skąd czatbot AI bierze swoje odpowiedzi? | How does an AI chatbot come up with its answers?
= Układa tekst słowo po słowie, według wzorców z danych uczących | It builds text piece by piece from patterns in its training data
! Dlatego potrafi podać nieprawdę pewnym tonem. Niektóre czatboty dodatkowo wyszukują w sieci, ale też mogą się pomylić. | That is why it can state falsehoods confidently. Some chatbots also search the web, yet they can still be wrong.
- Kopiuje gotowe odpowiedzi z bazy pytań | It copies ready answers from a question database | Tak działały dawne boty i quizy. Tu każda odpowiedź powstaje na nowo. | Old bots and quizzes did that. Here each answer is newly generated.
- Zawsze sprawdza je w encyklopedii | It always checks them in an encyclopedia | Rzeczowy ton brzmi jak sprawdzona wiedza. | The factual tone sounds like checked knowledge.
- Odpisuje na nie człowiek | A human types them | Odpowiedzi brzmią po ludzku, ale przychodzą szybciej, niż ktoś zdążyłby napisać. | They sound human, but arrive faster than anyone could type.
`);
K.addBank('med', `
@wykres sp
? Oś wykresu słupkowego zaczyna się od 95, a nie od 0. Jaki to daje efekt? | A bar chart's axis starts at 95 instead of 0. What is the effect?
= Małe różnice wyglądają na ogromne | Small differences look huge
! Długość słupka przestaje odpowiadać wartości: 98 może wyglądać na trzy razy więcej niż 96. Najpierw czytaj oś. | Bar length no longer matches value: 98 can look three times as big as 96. Read the axis first.
- Duże różnice wyglądają na małe | Large differences look small | Efekt jest odwrotny, ale łatwo go pomylić, gdy nie narysuje się obu wersji. | The effect is the opposite, easily mixed up without drawing both.
- Żadnego, liczby są te same | None, the numbers are the same | Liczby są prawdziwe, ale oko porównuje długości słupków. | The numbers are true, but the eye compares bar lengths.
- Wykres jest dokładniejszy | The chart is more accurate | Widać więcej szczegółów, ale znika prawdziwa proporcja. | More detail shows, but true proportion is gone.
@korelacja lo
? Gdy rośnie sprzedaż lodów, rośnie też liczba utonięć. Co z tego wynika? | When ice cream sales rise, so do drownings. What follows?
= Obie rzeczy zależą od trzeciej: upału | Both depend on a third thing: hot weather
! Zależność liczb nie dowodzi, że jedna rzecz wywołuje drugą. W upał więcej osób je lody i więcej się kąpie. | Numbers moving together do not prove cause. In hot weather more people eat ice cream and more go swimming.
- Lody zwiększają ryzyko utonięcia | Ice cream raises the risk of drowning | Kusi, by zobaczyć przyczynę tam, gdzie dwie liczby rosną razem. | It is tempting to see a cause where two numbers rise together.
- To na pewno czysty przypadek | It is definitely pure chance | Rozsądna ostrożność, ale tu jest wspólna przyczyna. | Sensible caution, but here there is a common cause.
- Ktoś sfałszował dane | Someone faked the data | Nieufność bywa zdrowa, ale te dane mogą być prawdziwe, zawodzi wniosek. | Distrust can be healthy, but the data may be true; the conclusion fails.
@dowod sp
? Widzisz szokujące zdjęcie z podpisem. Co zrobić najpierw, zanim je udostępnisz? | You see a shocking photo with a caption. What should you do before sharing it?
= Sprawdzić, skąd i z kiedy jest, np. wyszukiwaniem obrazem | Check where and when it is from, for example with a reverse image search
! Prawdziwe zdjęcia często krążą z fałszywym podpisem, na przykład sprzed lat i z innego kraju. | Real photos often circulate with false captions, for example from years ago and another country.
- Zobaczyć, ile ma polubień | See how many likes it has | Popularność wygląda jak potwierdzenie, ale mówi tylko o emocjach. | Popularity looks like proof, but shows only emotion.
- Zapytać osobę, która je wysłała, czy to prawda | Ask the person who sent it whether it is true | Ufamy znajomym, a oni też dostali je od kogoś. | We trust friends, but they got it from someone too.
- Udostępnić z dopiskiem „podobno” | Share it with the word "allegedly" | Wydaje się uczciwe, ale zdjęcie i tak idzie dalej. | It seems fair, but the photo still spreads.
@przed sp
? Reklama: „9 na 10 osób poleca”. O co zapytać najpierw? | An advert says "9 out of 10 people recommend it". What should you ask first?
= Kogo i ilu osób zapytano | Who was asked and how many
! Dziesięć wybranych osób, które dostały produkt za darmo, to nie to samo co duża losowa grupa. | Ten hand-picked people given a free product are not the same as a large random group.
- Ile kosztuje produkt | How much the product costs | Dobre pytanie przy zakupach, ale nic nie mówi o wiarygodności badania. | A good shopping question, but it says nothing about the survey.
- Dlaczego dziesiąta osoba nie poleca | Why the tenth person does not | Ciekawe, ale bez wiedzy o całej grupie jedna opinia niewiele znaczy. | Interesting, but one opinion means little without the whole group.
- Kto występuje w reklamie | Who appears in the advert | Znana twarz przyciąga uwagę i właśnie po to tam jest. | A famous face draws attention; that is why it is there.
@banka sp
? Dlaczego dwie osoby widzą w tej samej aplikacji zupełnie inne filmiki? | Why do two people see completely different clips in the same app?
= Algorytm dobiera je do tego, co każda ogląda dłużej | An algorithm picks them by what each person watches longest
! Celem jest utrzymanie uwagi. Skutkiem bywa bańka: coraz więcej podobnych treści i wrażenie, że „wszyscy tak myślą”. | The aim is to hold attention. A side effect can be a bubble: more and more of the same, and a feeling that "everyone thinks so".
- Aplikacja losuje je dla każdego | The app picks them at random for everyone | Przewijanie sprawia wrażenie przypadku. | Scrolling feels random.
- Wybierają je redaktorzy dla każdej osoby | Editors choose them for each person | Tak działa gazeta, ale przy milionach osób robi to program. | A newspaper works that way, but with millions of users software does it.
- Telefon podsłuchuje rozmowy przez cały dzień | The phone listens to conversations all day | Popularne wyjaśnienie zaskakujących trafień. Do dopasowania wystarczą dane o oglądaniu i kliknięciach. | A popular explanation for uncanny matches. Viewing and click data are enough.
@bledny sp
? „Mój dziadek palił i dożył 95 lat, więc palenie nie szkodzi”. Jaki to błąd? | "My grandfather smoked and lived to 95, so smoking is harmless." What is the mistake?
= Jeden przypadek to za mało, by ocenić ryzyko | One case is not enough to judge risk
! Palenie zwiększa ryzyko chorób w dużych grupach ludzi. Pojedyncze wyjątki temu nie przeczą. | Smoking raises the risk of disease across large groups. Single exceptions do not contradict that.
- Dziadek na pewno nie palił | The grandfather surely did not smoke | Łatwiej podważyć fakt niż wniosek, a fakt może być prawdziwy. | It is easier to dispute the fact than the conclusion, yet the fact may be true.
- 95 lat to wcale nie tak dużo | 95 is not that old | Odciąga uwagę od tego, co jest nie tak w rozumowaniu. | It distracts from what is wrong in the reasoning.
- Nie ma błędu, fakty mówią za siebie | There is no mistake, facts speak for themselves | Opowieść o kimś bliskim przekonuje bardziej niż tabela z liczbami. | A story about someone close convinces more than a table of numbers.
`);
K.addBank('wos', `
@inflacja sp
? Inflacja spadła z 10% do 4%. Co dzieje się z cenami? | Inflation has fallen from 10% to 4%. What is happening to prices?
= Nadal rosną, ale wolniej | They are still rising, only more slowly
! Inflacja mówi o tempie wzrostu cen. Ceny średnio spadają dopiero przy deflacji, czyli inflacji ujemnej. | Inflation is the rate at which prices grow. Average prices fall only in deflation, that is, negative inflation.
- Spadają o 6% | They are falling by 6% | Odejmowanie 10 − 4 wygląda kusząco, ale spadło tempo, nie ceny. | 10 − 4 looks tempting, but the rate fell, not the prices.
- Wracają do poziomu sprzed podwyżek | They return to the level before the rises | „Inflacja spada” brzmi jak „jest taniej”. | "Inflation is falling" sounds like "things get cheaper".
- Stoją w miejscu | They stand still | Tak byłoby przy inflacji równej zeru. | That would be zero inflation.
@druk lo
? Dlaczego państwo nie może wydrukować tylu pieniędzy, by wszyscy byli bogaci? | Why can't a state print enough money to make everyone rich?
= Towarów nie przybędzie, więc wzrosną ceny | There would be no more goods, so prices would rise
! Bogactwo to rzeczy i usługi, a pieniądz je tylko mierzy. Skrajny przypadek to hiperinflacja, np. w Niemczech w 1923 roku. | Wealth is goods and services; money only measures it. The extreme case is hyperinflation, as in Germany in 1923.
- Zabrakłoby papieru i farby | Paper and ink would run out | Myślenie o banknotach. Większość pieniędzy to i tak zapisy na kontach. | Thinking of banknotes. Most money is only entries in accounts anyway.
- Zabrania tego każdemu państwu ONZ | The UN forbids it to every state | Wydaje się, że musi istnieć zakaz z góry. Ograniczają to banki centralne i prawo krajowe. | It seems there must be a ban from above. Central banks and national law limit it.
- Pieniądze muszą mieć pokrycie w złocie | Money must be backed by gold | Dawniej tak bywało. Dziś ważniejsze jest zaufanie i polityka banku centralnego. | It used to be so. Today trust and central bank policy matter.
@brutto sp
? Na umowie o pracę widnieje kwota brutto. Ile pracownik dostanie na konto? | An employment contract states a gross salary. How much reaches the employee's account?
= Mniej: brutto minus składki i podatek | Less: gross minus contributions and tax
! Kwota „na rękę” to netto. Pracodawca wydaje z kolei więcej niż brutto, bo dopłaca swoją część składek. | Take-home pay is net. The employer in turn spends more than gross because of its own contributions.
- Dokładnie tyle, ile w umowie | Exactly what the contract says | Umowa wydaje się ostateczna, a o potrąceniach mówi prawo. | The contract seems final, but deductions are set by law.
- Więcej, bo dojdą dodatki | More, because extras are added | Premie się zdarzają, ale nie wynikają z samego brutto. | Bonuses happen, but do not follow from the gross figure.
- Połowę | Half | Popularna przesada. W Polsce przy typowych pensjach zostaje zwykle ok. 70%. | A common exaggeration. In Poland typical salaries leave roughly 70%.
@prezydent sp
? Kto sprawuje w Polsce władzę ustawodawczą? | Who holds legislative power in Poland?
= Sejm i Senat | The Sejm and the Senate
! Ustawy uchwala Sejm, a Senat może je poprawić lub odrzucić. Prezydent ustawę podpisuje, wetuje albo kieruje do Trybunału Konstytucyjnego, a rząd wykonuje. | The Sejm passes acts; the Senate may amend or reject them. The President signs, vetoes or refers an act to the Constitutional Tribunal, and the government carries it out.
- Prezydent | The President | Widać uroczyste podpisy, więc wygląda to na jego decyzję. | We see ceremonial signings, so it looks like the President's decision.
- Rada Ministrów | The Council of Ministers | Rząd często zgłasza projekty ustaw i wydaje rozporządzenia, ale ustaw nie uchwala. | The government often proposes bills and issues regulations, but does not pass acts.
- Trybunał Konstytucyjny | The Constitutional Tribunal | Ocenia zgodność ustaw z konstytucją, a nie je tworzy. | It judges whether acts comply with the constitution; it does not make them.
@reklamacja sp
? Buty kupione w sklepie stacjonarnym są dobre, ale przestały się podobać. Czy sklep musi oddać pieniądze? | Shoes bought in a physical shop are fine, but you no longer like them. Must the shop refund you?
= Nie musi, chyba że sam na to pozwala | No, unless its own policy allows it
! Prawo do zwrotu w 14 dni bez podania przyczyny dotyczy zakupów na odległość, np. przez internet. Wady to osobna sprawa: wtedy przysługuje reklamacja. | The 14-day right to return without a reason covers distance purchases, such as online. Faults are different: then you can complain.
- Tak, w ciągu 14 dni | Yes, within 14 days | Zasada istnieje, ale dla zakupów na odległość. Wiele sklepów przyjmuje zwroty z dobrej woli. | The rule exists, but for distance sales. Many shops take returns out of goodwill.
- Tak, jeśli jest paragon | Yes, if you have the receipt | Paragon to dowód zakupu, a nie prawo do zwrotu. | A receipt proves purchase, it is not a right to return.
- Tak, jeśli buty nie były noszone | Yes, if they were never worn | Tak brzmią regulaminy sklepów, stąd wrażenie, że to prawo. | Shop policies say so, hence the impression that it is law.
@vat lo
? Cena bez VAT to 100 zł, a stawka 23%. Ile VAT jest w cenie 123 zł jako część tej ceny? | The price without VAT is 100 zł and the rate is 23%. What share of the 123 zł price is VAT?
= Około 18,7% | About 18.7%
! 23 zł podzielone przez 123 zł to ok. 0,187. Stawka 23% liczy się od ceny bez podatku. | 23 zł divided by 123 zł is about 0.187. The 23% rate is taken from the price before tax.
- 23% | 23% | Ta sama liczba, inna podstawa: raz 100 zł, raz 123 zł. | The same number but a different base: 100 zł versus 123 zł.
- 77% | 77% | To 100% − 23%, czyli działanie na złej podstawie i nie o tę część chodzi. | That is 100% − 23%: a wrong base and the wrong part.
- 28,3% | 28.3% | Podatek 23% doliczony drugi raz od siebie. | The 23% tax added on itself a second time.
@procent lo
? Poparcie partii wzrosło z 20% do 25%. O ile wzrosło? | A party's support rose from 20% to 25%. By how much did it rise?
= O 5 punktów procentowych, czyli o 25% | By 5 percentage points, that is by 25%
! Różnica dwóch procentów to punkty procentowe. Względem dawnych 20% przyrost 5 to jedna czwarta. | The gap between two percentages is in percentage points. Relative to the old 20%, a gain of 5 is one quarter.
- O 5% | By 5% | Tak mówi się na co dzień i w wiadomościach. 5% z 20% to tylko 1 punkt. | Everyday speech and news say so. But 5% of 20% is only 1 point.
- O 20%, bo 5 to jedna piąta z 25 | By 20%, because 5 is a fifth of 25 | Rachunek jest dobry, ale od nowej wartości zamiast od starej. | The sum is right, but based on the new value instead of the old.
- O 45% | By 45% | Dodane obie liczby. | Both numbers added together.
`);
})(typeof window !== 'undefined' ? window.KTL : globalThis.KTL);
