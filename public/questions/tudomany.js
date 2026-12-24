export default [
{rows:`
H|hidrogén|1
He|hélium|2
Li|lítium|3
Be|berillium|4
B|bór|5
C|szén|6
N|nitrogén|7
O|oxigén|8
F|fluor|9
Ne|neon|10
Na|nátrium|11
Mg|magnézium|12
Al|alumínium|13
Si|szilícium|14
P|foszfor|15
S|kén|16
Cl|klór|17
Ar|argon|18
K|kálium|19
Ca|kalcium|20
Ti|titán|22
V|vanádium|23
Cr|króm|24
Mn|mangán|25
Fe|vas|26
Co|kobalt|27
Ni|nikkel|28
Cu|réz|29
Zn|cink|30
Ga|gallium|31
Ge|germánium|32
As|arzén|33
Se|szelén|34
Br|bróm|35
Kr|kripton|36
Sr|stroncium|38
Mo|molibdén|42
Ag|ezüst|47
Cd|kadmium|48
In|indium|49
Sn|ón|50
Sb|antimon|51
I|jód|53
Xe|xenon|54
Cs|cézium|55
Ba|bárium|56
W|volfrám|74
Os|ozmium|76
Ir|irídium|77
Pt|platina|78
Au|arany|79
Hg|higany|80
Pb|ólom|82
Bi|bizmut|83
Po|polónium|84
Rn|radon|86
Ra|rádium|88
Th|tórium|90
U|urán|92
Pu|plutónium|94
`,ask:[['Mi {a1} vegyjele?',0,'{1}: {0}, rendszáma {2}.'],['Melyik elem vegyjele: {0}?',1,'{1}: {0}, rendszáma {2}.'],['Mennyi {a1} rendszáma?',2,'{1}: {0}, rendszáma {2}.',{near:1}]],
order:{label:1,value:2,ratio:1.2,min:'Melyik elemnek a legkisebb a rendszáma?',max:'Melyik elemnek a legnagyobb a rendszáma?',unit:". elem"}},
{rows:`
relativitáselmélet|Albert Einstein
az általános tömegvonzás törvénye|Isaac Newton
a természetes kiválasztódás elmélete|Charles Darwin
penicillin|Alexander Fleming
polónium és rádium|Marie és Pierre Curie
az elemek periódusos rendszere|Dmitrij Mengyelejev
a C-vitamin azonosítása|Szent-Györgyi Albert
a gyermekágyi láz megelőzése kézfertőtlenítéssel|Semmelweis Ignác
veszettség elleni oltás|Louis Pasteur
himlőoltás|Edward Jenner
az öröklődés törvényei borsókísérletek alapján|Gregor Mendel
napközéppontú világkép|Mikołaj Kopernikusz
a bolygómozgás három törvénye|Johannes Kepler
atommag|Ernest Rutherford
elektron|J. J. Thomson
neutron|James Chadwick
kvantumhipotézis|Max Planck
határozatlansági reláció|Werner Heisenberg
a tuberkulózis baktériuma|Robert Koch
a nagy vérkör pontos leírása|William Harvey
az AB0 vércsoportrendszer|Karl Landsteiner
elektromágneses indukció|Michael Faraday
az elektromágnesség alapegyenletei|James Clerk Maxwell
dinamit|Alfred Nobel
holográfia|Gábor Dénes
torziós inga|Eötvös Loránd
természetes radioaktivitás|Henri Becquerel
a DNS kettős spirálja|James Watson és Francis Crick
a kontinensek vándorlásának elmélete|Alfred Wegener
pszichoanalízis|Sigmund Freud
feltételes reflex|Ivan Pavlov
a felhajtóerő törvénye|Arkhimédész
villámhárító|Benjamin Franklin
stresszelmélet|Selye János
a fülben lévő csiga működése|Békésy György
mRNS-alapú vakcinák alapkutatása|Karikó Katalin és Drew Weissman
a galaxisok távolodása|Edwin Hubble
a fekete lyukak sugárzásának elmélete|Stephen Hawking
`,ask:[['Kinek a nevéhez fűződik: {0}?',1,'{0} – {1}.'],['Mi fűződik {1} nevéhez?',0,'{0} – {1}.']]},
{rows:`
newton|erő
joule|energia
watt|teljesítmény
pascal|nyomás
volt|elektromos feszültség
amper|áramerősség
ohm|elektromos ellenállás
hertz|frekvencia
kelvin|hőmérséklet
coulomb|elektromos töltés
mól|anyagmennyiség
kandela|fényerősség
farad|elektromos kapacitás
tesla|mágneses indukció
lux|megvilágítás
becquerel|radioaktív aktivitás
fényév|távolság
`,ask:[['Minek a mértékegysége {a0}?',1,'{A0} mértékegysége ennek: {1}.'],['Mi a mértékegysége ennek a mennyiségnek: {1}?',0,'{A0} mértékegysége ennek: {1}.']]},
{rows:`
ornitológia|madarak
entomológia|rovarok
ichtiológia|halak
herpetológia|kétéltűek és hüllők
mikológia|gombák
botanika|növények
szeizmológia|földrengések
numizmatika|pénzérmék
paleontológia|ősmaradványok
kardiológia|szív
neurológia|idegrendszer
dermatológia|bőr
onkológia|daganatok
hematológia|vér
nefrológia|vese
hepatológia|máj
oftalmológia|szem
pulmonológia|tüdő
gerontológia|öregedés
etimológia|szavak eredete
vexillológia|zászlók
heraldika|címerek
genetika|öröklődés
kriptográfia|titkosítás
dendrológia|fák
glaciológia|gleccserek
speleológia|barlangok
önológia|borászat
toxikológia|mérgek
arachnológia|pókszabásúak
`,ask:[['Mi {a0} témája?',1,'{A0} témája: {1}.'],['Melyik tudományág témája: {1}?',0,'{A0} témája: {1}.']]},
{rows:`
víz|H₂O
konyhasó|NaCl
szén-dioxid|CO₂
szén-monoxid|CO
szódabikarbóna|NaHCO₃
mészkő (kalcium-karbonát)|CaCO₃
ammónia|NH₃
metán|CH₄
sósav (hidrogén-klorid)|HCl
kénsav|H₂SO₄
ózon|O₃
hidrogén-peroxid|H₂O₂
salétromsav|HNO₃
etil-alkohol|C₂H₅OH
szőlőcukor|C₆H₁₂O₆
ecetsav|CH₃COOH
nátrium-hidroxid|NaOH
kvarc|SiO₂
propán|C₃H₈
benzol|C₆H₆
`,ask:[['Mi ennek az anyagnak a kémiai képlete: {0}?',1,'{0}: {1}.'],['Melyik anyag képlete: {1}?',0,'{0}: {1}.']]},
{rows:`
A-vitamin|retinol
B1-vitamin|tiamin
B2-vitamin|riboflavin
B9-vitamin|folsav
B12-vitamin|kobalamin
C-vitamin|aszkorbinsav
E-vitamin|tokoferol
`,ask:[['Mi a másik neve: {0}?',1,'{0} = {1}.'],['Melyik vitamin {a1}?',0,'{0} = {1}.']]},
{quiz:`
Hány csontja van egy felnőtt embernek általában?|206|186|226|306|Az újszülötteknek több van, ezek egy része később összenő.
Melyik az emberi test legnagyobb szerve?|Bőr|Máj|Tüdő|Agy|Felnőtteknél nagyjából 1,5–2 négyzetméter.
Melyik az emberi test legnagyobb belső szerve?|Máj|Tüdő|Gyomor|Vese|Tömege kb. másfél kilogramm.
Melyik az emberi test leghosszabb csontja?|Combcsont|Sípcsont|Felkarcsont|Szárkapocscsont|A testmagasságnak körülbelül a negyede.
Hol található az emberi test legkisebb csontja?|A fülben|Az orrban|A kézben|A lábujjban|A kengyel nevű hallócsont.
Hány kromoszóma van egy egészséges emberi testi sejtben?|46|23|44|48|23 párban.
Hány üregű az emberi szív?|4|2|3|5|Két pitvar és két kamra.
Melyik gáz teszi ki a levegő legnagyobb részét?|Nitrogén|Oxigén|Szén-dioxid|Argon|Kb. 78 százalékát.
A levegő hány százaléka oxigén?|Kb. 21|Kb. 10|Kb. 35|Kb. 50|Szinte az összes többi nitrogén.
Hány fokon fagy meg a víz a Fahrenheit-skálán?|32|0|100|212|212 Fahrenheit-fokon forr.
Hány Celsius-fok az abszolút nulla fok?|-273,15|-100|-459,67|-196|Ennél alacsonyabb hőmérséklet nem érhető el.
Kb. mekkora a fény sebessége vákuumban?|300 000 km/s|30 000 km/s|150 000 km/s|1 000 000 km/s|Pontosan 299 792 458 m/s.
Kb. mekkora a hang sebessége levegőben, szobahőmérsékleten?|340 m/s|34 m/s|1 000 m/s|3 400 m/s|Vízben ennek több mint négyszerese.
Melyik szervünk termeli az inzulint?|Hasnyálmirigy|Máj|Vese|Pajzsmirigy|A vércukorszintet szabályozza.
Melyik vitamint termeli a bőrünk napfény hatására?|D-vitamint|C-vitamint|A-vitamint|K-vitamint|A csontok egészségéhez fontos.
Melyik vitamin hiánya okozza a skorbutot?|C-vitamin|D-vitamin|A-vitamin|B12-vitamin|A tengerészek gyakori betegsége volt.
Melyik vérsejt szállítja az oxigént?|Vörösvértest|Fehérvérsejt|Vérlemezke|Plazmasejt|A bennük lévő hemoglobin köti meg.
Melyik a legkeményebb természetes ásvány a Mohs-skálán?|Gyémánt|Korund|Topáz|Kvarc|10-es keménységű.
Melyik a legpuhább ásvány a Mohs-skálán?|Zsírkő (talk)|Gipsz|Kalcit|Fluorit|1-es keménységű.
Miből áll a gyémánt?|Szénből|Szilíciumból|Kvarcból|Kalciumból|A grafit is ugyanebből az elemből áll.
Melyik fém folyékony szobahőmérsékleten?|Higany|Ólom|Ón|Cink|Kb. -39 Celsius-fokon fagy meg.
Mennyi a semleges oldat pH-értéke 25 Celsius-fokon?|7|0|1|14|Ez alatt savas, fölötte lúgos.
Melyik folyamattal állítanak elő cukrot a növények napfényből?|Fotoszintézis|Erjedés|Ozmózis|Párolgás|Közben oxigén szabadul fel.
Mi a növények zöld színanyaga?|Klorofill|Karotin|Hemoglobin|Melanin|A levelek zöld színtestjeiben található.
Mi a sejt „erőműve”?|Mitokondrium|Riboszóma|Sejtmag|Golgi-készülék|Itt termelődik az ATP nagy része.
Mennyi a pí értéke két tizedesjegyre kerekítve?|3,14|3,41|3,12|3,16|A kör kerületének és átmérőjének aránya.
Hány fok egy háromszög belső szögeinek összege a síkban?|180|90|270|360|A négyszögé 360 fok.
Melyik az egyetlen páros prímszám?|2|4|1|6|Az 1 nem prímszám.
Hogy nevezzük a derékszögű háromszög leghosszabb oldalát?|Átfogó|Befogó|Alap|Átló|A Pitagorasz-tétel is erről szól.
Mennyi 12 négyzete?|144|124|122|142|12 × 12 = 144.
Hány lapja van egy oktaédernek?|8|6|12|20|Nyolc szabályos háromszög határolja.
Melyik réteg véd minket a Nap ultraibolya sugárzásától?|Ózonréteg|Ionoszféra|Troposzféra|Mezoszféra|A sztratoszférában található.
Melyik skálán mérik a szélerősséget?|Beaufort-skála|Richter-skála|Mohs-skála|Kelvin-skála|0-tól 12-ig terjed.
Melyik magyar tudóst nevezik a számítógép egyik atyjának?|Neumann János|Teller Ede|Szilárd Leó|Wigner Jenő|A tárolt program elvét is leírta.
Ki volt az első nő, aki Nobel-díjat kapott?|Marie Curie|Lise Meitner|Rosalind Franklin|Irène Joliot-Curie|Fizikából és kémiából is megkapta.
Ki kapott 1937-ben orvosi Nobel-díjat?|Szent-Györgyi Albert|Békésy György|Bárány Róbert|Hevesy György|Akkor a szegedi egyetem professzora volt.
Mi okozza elsősorban az árapályt a Földön?|A Hold vonzása|A szél|A Föld mágneses tere|A tengeráramlatok|A Nap vonzása is hozzájárul.
`}
];
