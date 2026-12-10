# Študijný sprievodca: Zásobovanie vodou a odkanalizovanie

Ilustrovaný sprievodca 42 otázkami na skúšku zo Zásobovania vodou a odkanalizovania (KKP 2026/2027).
Pri každej otázke je odpoveď v skratke, animovaná alebo interaktívna schéma, pri vybraných otázkach fotky z praxe
a rámček „Zapamätaj si“.

**Web:** https://simonsl-code.github.io/voda-a-krajina/skuska-zvo/

## Čo stránka vie

- **Učenie / Skúšanie** – v režime skúšania sú odpovede skryté, kým ich neodkryješ.
- **Vyhľadávanie** v otázkach aj odpovediach (funguje aj bez diakritiky).
- **Viem to** – označenie zvládnutých otázok a priebeh; ukladá sa len v tvojom prehliadači (localStorage).
- Schémy sú SVG kreslené skriptami, bez knižníc. Pri zapnutom obmedzení pohybu (prefers-reduced-motion) sa animácie zastavia.

## Súbory

| Súbor | Obsah |
|---|---|
| `index.html` | text všetkých otázok, štýly, hlavička a ovládanie |
| `core.js` | spoločné pomôcky na kreslenie, lenivé vykresľovanie schém, režimy, hľadanie, záložné odkazy pre fotky |
| `voda1.js`, `voda2.js` | schémy k otázkam z vodárenstva (V1–V11, V12–V22) |
| `kanal1.js`, `kanal2.js` | schémy k otázkam z odkanalizovania (K1–K10, K11–K20) |

Lokálne: `python -m http.server 8000 -d docs` a otvoriť http://localhost:8000/skuska-zvo/

## Fotky

Fotky sa načítavajú priamo z Wikimedia Commons (nie sú uložené v repozitári). Ak sa fotka nenačíta,
stránka skúsi náhradnú adresu `Special:FilePath` a potom namiesto fotky ukáže odkaz na jej stránku na Commons.
Autor a licencia sú uvedené aj priamo pod každou fotkou. Fotky neboli upravované, prehliadač ich len zmenšuje
alebo orezáva na výšku riadku.

| Otázka | Súbor na Wikimedia Commons | Autor | Licencia |
|---|---|---|---|
| V1 – Druhy čerpadiel používané v zásobovaní pitnou vodou | [Pump Impellers-1.jpg](https://commons.wikimedia.org/wiki/File:Pump_Impellers-1.jpg) | Meisam | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| V12 – Čo znamená koagulácia a flokulácia a vymenuj min. dva koagulanty | [Jar Test for Coagulation.jpg](https://commons.wikimedia.org/wiki/File:Jar_Test_for_Coagulation.jpg) | Jigchen L. Norbu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V13 – Aké zariadenia sú využívané v procesoch koagulácie, flokulácie? | [Flocculator tank.jpg](https://commons.wikimedia.org/wiki/File:Flocculator_tank.jpg) | Shivashishpandey35 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V15 – Rozdelenie vodojemov podľa konštrukcie a aký je minimálny objem vodojemu? | [Belušov vodojem.JPG](https://commons.wikimedia.org/wiki/File:Belu%C5%A1ov_vodojem.JPG) | Marek Bohacek – bohacek.sk | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V16 – Aké sú vertikálne objekty pre zachytávanie podzemných vôd podľa spôsobu ich budovania / konštrukčného usporiadania? | [MadRiverRanneyCollector.JPG](https://commons.wikimedia.org/wiki/File:MadRiverRanneyCollector.JPG) | Thewellman | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| V17 – Sedimentácia – popis procesu a vymenujte jednotlivé druhy UN | [Wastewater Clarifiers.jpg](https://commons.wikimedia.org/wiki/File:Wastewater_Clarifiers.jpg) | Roen Wainscoat | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V18 – Flotácia – popis procesu | [DAF unit (flotator ciśnieniowy) model Biosow-FB2.jpg](https://commons.wikimedia.org/wiki/File:DAF_unit_%28flotator_ci%C5%9Bnieniowy%29_model_Biosow-FB2.jpg) | Stefan.p21 (Maciej Preś) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| V19 – Na aké zdržanie (čas) vody je dimenzovaná klasická usadzovacia nádrž a lamelová usadzovacia nádrž? | [Lamella clarifier installation I AET LLC.jpg](https://commons.wikimedia.org/wiki/File:Lamella_clarifier_installation_I_AET_LLC.jpg) | Tube-settler | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V20 – Filtrácia – typy filtrácií, filtračný cyklus | [Backwashing in a water filtration plant.JPG](https://commons.wikimedia.org/wiki/File:Backwashing_in_a_water_filtration_plant.JPG) | Z22 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| V21 – Filtrácia – zariadenia využívané vo filtrácii a základné parametre pre ich návrh | [Sand filter.jpg](https://commons.wikimedia.org/wiki/File:Sand_filter.jpg) | Alain Manceau | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| V22 – Membránové procesy – vymenuj ich rozdelenie podľa veľkosti pórov membrány a použitého tlaku | [Ultrafiltration Grundmühle.jpg](https://commons.wikimedia.org/wiki/File:Ultrafiltration_Grundm%C3%BChle.jpg) | W.E.T. GmbH | Attribution (voľné použitie s uvedením autora) |
| K2 – Aké je rozdelenie potrubí stôk podľa veľkosti? | [Brightons Victorian sewage tunnel.jpg](https://commons.wikimedia.org/wiki/File:Brightons_Victorian_sewage_tunnel.jpg) | Les Chatfield | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| K4 – Aké modelové dažde používané pri návrhu a posudzovaní stokových sietí poznáte? | [Tipping Bucket Recorder.JPG](https://commons.wikimedia.org/wiki/File:Tipping_Bucket_Recorder.JPG) | CambridgeBayWeather | public domain |
| K7 – Definujte, akými minimálne 3 spôsobmi je možné redukovať prítok vody z povrchového odtoku do kanalizácie | [Sky Garden Adnams Brewery Green Roof.jpg](https://commons.wikimedia.org/wiki/File:Sky_Garden_Adnams_Brewery_Green_Roof.jpg) | Sky Garden Ltd | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| K9 – Na čo slúži detenčná dažďová nádrž? | [Regenrückhaltebecken Alfred-Döblin-Straße Berlin-Marzahn.jpg](https://commons.wikimedia.org/wiki/File:Regenr%C3%BCckhaltebecken_Alfred-D%C3%B6blin-Stra%C3%9Fe_Berlin-Marzahn.jpg) | Singlespeedfahrer | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| K9 – Na čo slúži detenčná dažďová nádrž? | [Unterirdisches Regenüberlaufbecken im Gesundbrunnen.jpeg](https://commons.wikimedia.org/wiki/File:Unterirdisches_Regen%C3%BCberlaufbecken_im_Gesundbrunnen.jpeg) | Berlinschneid | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| K10 – Princíp fungovania odľahčovacej komory | [Binzenlöchlesgraben, Regenüberlauf Kanalisation Bauschlott.jpg](https://commons.wikimedia.org/wiki/File:Binzenl%C3%B6chlesgraben%2C_Regen%C3%BCberlauf_Kanalisation_Bauschlott.jpg) | Hozro | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| K11 – Aké 3 typy uličných vpustí poznáme? | [2020042606 Gully grosser garten 2020.jpg](https://commons.wikimedia.org/wiki/File:2020042606_Gully_grosser_garten_2020.jpg) | VSchagow | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| K12 – Akým spôsobom sa zachytávajú plávajúce nečistoty v odľahčovacích komorách? | [Clarifier detail.jpg](https://commons.wikimedia.org/wiki/File:Clarifier_detail.jpg) | Annabel | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| K13 – Fyzikálne ukazovatele znečistenia odpadových vôd (min. 3) | [ImhoffGlas.jpg](https://commons.wikimedia.org/wiki/File:ImhoffGlas.jpg) | Karl Imhoff | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| K14 – Chemické ukazovatele znečistenia odpadových vôd (min. 3) | [BOD Bottle.jpg](https://commons.wikimedia.org/wiki/File:BOD_Bottle.jpg) | Mameaw.piti | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| K15 – Aké mechanické procesy čistenia sa využívajú na čistiarňach odpadových vôd? (min. 2) | [Grobrechen - bar screen (12359013735).jpg](https://commons.wikimedia.org/wiki/File:Grobrechen_-_bar_screen_%2812359013735%29.jpg) | SuSanA Secretariat | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| K15 – Aké mechanické procesy čistenia sa využívajú na čistiarňach odpadových vôd? (min. 2) | [Dorr sandtrap.jpg](https://commons.wikimedia.org/wiki/File:Dorr_sandtrap.jpg) | Annabel | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| K16 – Aké fyzikálno-chemické a chemické procesy čistenia sa využívajú na čistiarňach odpadových vôd? (min. 2) | [Lámpara ultravioleta industrial para purificación de agua 04.jpg](https://commons.wikimedia.org/wiki/File:L%C3%A1mpara_ultravioleta_industrial_para_purificaci%C3%B3n_de_agua_04.jpg) | Isaacvp | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| K18 – Na malej ČOV do 1000 EO využijeme studenú alebo vyhrievanú anaeróbnu stabilizáciu? | [Imhoff tank (5547295318).jpg](https://commons.wikimedia.org/wiki/File:Imhoff_tank_%285547295318%29.jpg) | SuSanA Secretariat | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| K20 – Akým spôsobom je možné odvodniť kal? | [Belt filter press - Blue Plains WWTP - 2016.jpg](https://commons.wikimedia.org/wiki/File:Belt_filter_press_-_Blue_Plains_WWTP_-_2016.jpg) | Moreau1 | public domain |
| K20 – Akým spôsobom je možné odvodniť kal? | [Sludge drying bed (6558666671).jpg](https://commons.wikimedia.org/wiki/File:Sludge_drying_bed_%286558666671%29.jpg) | SuSanA Secretariat | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |

## Upozornenie

Odpovede vychádzajú z otázok na skúšku a z podkladov k cvičeniam. Hodnoty označené ako ilustračné slúžia len
na vysvetlenie princípu; pri údajoch s poznámkou „over v prednáške“ sa literatúra líši.
