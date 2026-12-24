export default [
{rows:`
paella|Spanyolország
gazpacho|Spanyolország
churros|Spanyolország
szusi|Japán
ramen|Japán
tempura|Japán
okonomijaki|Japán
halászlé|Magyarország
lángos|Magyarország
dobostorta|Magyarország
pho leves|Vietnám
bánh mì|Vietnám
kimcsi|Dél-Korea
bibimbap|Dél-Korea
bulgogi|Dél-Korea
taco|Mexikó
guacamole|Mexikó
enchilada|Mexikó
tzatziki|Görögország
szuvlaki|Görögország
ratatouille|Franciaország
bouillabaisse|Franciaország
coq au vin|Franciaország
crème brûlée|Franciaország
sajtfondü|Svájc
rösti|Svájc
haggis|Skócia
fish and chips|Anglia
yorkshire puding|Anglia
pierogi|Lengyelország
bigos|Lengyelország
borscs|Ukrajna
pad thai|Thaiföld
tom yum leves|Thaiföld
ceviche|Peru
pastel de nata|Portugália
poutine|Kanada
surströmming|Svédország
köttbullar|Svédország
Sacher-torta|Ausztria
tiramisu|Olaszország
rizottó|Olaszország
carbonara|Olaszország
panna cotta|Olaszország
hákarl (erjesztett cápahús)|Izland
smørrebrød|Dánia
nasi goreng|Indonézia
rendang|Indonézia
dim sum|Kína
mapo tofu|Kína
khacsapuri|Grúzia
khinkali|Grúzia
asado|Argentína
chimichurri|Argentína
injera|Etiópia
tagine|Marokkó
svíčková|Csehország
stroopwafel|Hollandia
bitterballen|Hollandia
sauerbraten|Németország
tandoori csirke|India
colcannon|Írország
karjalai pirog|Finnország
biltong|Dél-afrikai Köztársaság
`,ask:[['Melyik ország konyhájához kötődik leginkább: {0}?',1,'{0} – {1}.'],['Melyik étel kötődik leginkább ehhez az országhoz: {1}?',0,'{0} – {1}.']]},
{rows:`
parmezán|Olaszország
gorgonzola|Olaszország
mozzarella|Olaszország
ricotta|Olaszország
pecorino|Olaszország
mascarpone|Olaszország
camembert|Franciaország
brie|Franciaország
roquefort|Franciaország
reblochon|Franciaország
feta|Görögország
gouda|Hollandia
edami|Hollandia
cheddar|Anglia
stilton|Anglia
ementáli|Svájc
gruyère|Svájc
manchego|Spanyolország
halloumi|Ciprus
jarlsberg|Norvégia
oscypek|Lengyelország
danablu|Dánia
`,ask:[['Melyik országból származik ez a sajt: {0}?',1,'{0} – {1}.'],['Melyik sajt származik innen: {1}?',0,'{0} – {1}.']]},
{rows:`
mojito|rum
cuba libre|rum
piña colada|rum
daiquiri|rum
mai tai|rum
margarita|tequila
paloma|tequila
bloody mary|vodka
cosmopolitan|vodka
moscow mule|vodka
white russian|vodka
screwdriver|vodka
negroni|gin
tom collins|gin
singapore sling|gin
manhattan|whiskey
old fashioned|whiskey
mint julep|whiskey
mimóza|pezsgő
bellini|pezsgő
sidecar|konyak
`,ask:[['Mi az alapitala ennek a koktélnak: {0}?',1,'{A0} alapja: {1}.'],['Melyik koktél készül ezzel az itallal: {1}?',0,'{A0} alapja: {1}.']]},
{rows:`
humusz|csicseriborsó
guacamole|avokádó
tofu|szójabab
tahini|szezámmag
marcipán|mandula
puliszka|kukorica
szaké|rizs
tequila|agávé
genovai pesto|bazsalikom
aioli|fokhagyma
kuszkusz|búza
grappa|szőlőtörköly
kaviár|halikra
savanyú káposzta|káposzta
baba ganús|padlizsán
tzatziki|uborka
ketchup|paradicsom
borscs|cékla
rum|cukornád
limoncello|citrom
calvados|alma
wasabi|japán torma
zabkása|zab
`,ask:[['Mi ennek az ételnek vagy italnak a jellegzetes alapanyaga: {0}?',1,'{0} – fő alapanyaga: {1}.'],['Minek a jellegzetes alapanyaga ez: {1}?',0,'{0} – fő alapanyaga: {1}.']]},
{rows:`
kékfrankos|vörösbor
kadarka|vörösbor
merlot|vörösbor
cabernet sauvignon|vörösbor
syrah|vörösbor
portugieser|vörösbor
malbec|vörösbor
tempranillo|vörösbor
furmint|fehérbor
hárslevelű|fehérbor
olaszrizling|fehérbor
chardonnay|fehérbor
sauvignon blanc|fehérbor
irsai olivér|fehérbor
cserszegi fűszeres|fehérbor
juhfark|fehérbor
szürkebarát|fehérbor
`,ask:[['Melyik szőlőfajtából készül jellemzően {1}?',0,'{A0} jellemzően {1} alapanyaga.']]},
{rows:`
penne|rövid, ferdén vágott csőtészta
farfalle|masni alakú tészta
lasagne|széles, lapos tésztalap
fusilli|csavart, orsó alakú tészta
spagetti|hosszú, vékony, hengeres tészta
tagliatelle|hosszú, lapos szalagtészta
ravioli|töltött tésztapárna
cannelloni|nagy, tölthető csőtészta
orzo|rizsszem alakú tészta
conchiglie|kagyló alakú tészta
`,ask:[['Milyen tészta ez: {0}?',1,'{0}: {1}.'],['Melyik tészta illik erre a leírásra: {1}?',0,'{0}: {1}.']]},
{rows:`
kaliforniai paprika|1
poblano|1500
jalapeño|5000
cayenne|40000
habanero|250000
Carolina Reaper|1600000
`,order:{label:0,value:1,ratio:2,min:'Melyik paprika a legkevésbé csípős?',max:'Melyik paprika a legcsípősebb?',noval:1}},
{quiz:`
Melyik a világ egyik legdrágább fűszere, amelyet egy krókuszféle bibéjéből nyernek?|Sáfrány|Kurkuma|Vanília|Kardamom|Egy kilogrammhoz több mint százezer virág kell.
Melyik fűszer adja a curry sárga színét?|Kurkuma|Sáfrány|Mustármag|Fahéj|Hatóanyaga a kurkumin.
Miből készül a fahéj?|Fakéregből|Gyökérből|Magból|Virágból|A fahéjfa belső kérgéből.
Milyen növény termése a vanília?|Orchideáé|Pálmáé|Kaktuszé|Rózsáé|Az illatos rúd a növény toktermése.
Melyik gyümölcsből készül a mazsola?|Szőlőből|Szilvából|Sárgabarackból|Ribizliből|A szőlőszemeket szárítják.
Melyik országból származik eredetileg a kávé?|Etiópia|Brazília|Kolumbia|Olaszország|Ma Brazília termeli a legtöbbet.
Melyik ország termeli a legtöbb kávét?|Brazília|Vietnám|Kolumbia|Etiópia|A világ termésének nagyjából harmadát adja.
Mennyi víz van kb. az uborkában?|95%|50%|70%|30%|Az egyik legmagasabb víztartalmú zöldség.
Mi az espresso?|Nagy nyomással készült tömény kávé|Tejes kávé|Jeges kávé|Porból készült kávé|Olaszországból terjedt el.
Mi a különbség a cappuccino és az espresso között?|A cappuccinóban tejhab is van|A cappuccino koffeinmentes|A cappuccino hideg|A cappuccino teából készül|Espresso, gőzölt tej és tejhab alkotja.
Miből készül a tofu?|Szójatejből|Tehéntejből|Kecsketejből|Rizstejből|A szójatejet kicsapatják, majd préselik.
Mit készítenek köpüléssel?|Vajat|Sajtot|Joghurtot|Túrót|A tejszínből válik ki.
Melyik magyar borról mondták, hogy „a borok királya, a királyok bora”?|Tokaji|Egri bikavér|Villányi|Badacsonyi|A mondást XIV. Lajosnak tulajdonítják.
Melyik gomba okozza a szőlő nemesrothadását az aszúnál?|Botrytis cinerea|Élesztőgomba|Penicillium|Lisztharmat|A szemek ettől töppednek össze.
Melyik magyar városhoz kötődik a bikavér Szekszárd mellett?|Eger|Tokaj|Villány|Sopron|Több kékszőlőfajta házasítása.
Melyik városhoz kötődik a téliszalámi?|Szeged|Debrecen|Pécs|Miskolc|A Pick-gyár 1869-ben indult.
Melyik városról nevezték el a páros kolbászt?|Debrecenről|Szegedről|Egerről|Győrről|Ez a debreceni páros.
Melyik város híres a kolbászáról?|Békéscsaba|Sopron|Győr|Salgótarján|Minden ősszel kolbászfesztivált is rendeznek.
Melyik városhoz kötődik a paprika mint fűszer Szeged mellett?|Kalocsa|Eger|Makó|Tokaj|Paprikamúzeuma is van.
Melyik város híres a hagymájáról?|Makó|Kalocsa|Tokaj|Gyula|A makói hagyma védett eredetű termék.
Melyik híres torta készül karamelltetővel?|Dobostorta|Sacher-torta|Eszterházy-torta|Fekete-erdő torta|Dobos C. József alkotta meg.
Milyen lekvárral készül a Sacher-torta?|Sárgabaracklekvárral|Málnalekvárral|Szilvalekvárral|Eperlekvárral|Franz Sacher bécsi cukrász készítette először 1832-ben.
Kiről nevezték el a Pavlova tortát?|Balerináról|Énekesnőről|Királynőről|Festőről|Anna Pavlova orosz balett-táncosnő volt.
Melyik magféle adja a Nutella jellegzetes ízét?|Mogyoró|Mandula|Földimogyoró|Kesudió|Kakaóval keverik.
Milyen növény a földimogyoró?|Hüvelyes|Diófa|Gabona|Gyökérzöldség|A bab és a borsó rokona, a föld alatt érik be a termése.
Botanikailag melyik gyümölcs ezek közül?|Paradicsom|Sárgarépa|Karalábé|Spenót|A konyhában mégis zöldségként kezeljük.
Mi a sashimi?|Nyers halszeletek rizs nélkül|Rizsgolyó|Algaleves|Sült tészta|A szusi ezzel szemben ecetes rizzsel készül.
Milyen növényből készül a nori?|Tengeri algából|Bambuszból|Rizsből|Káposztából|Ebbe tekerik a makit.
Mit jelent az „al dente” kifejezés?|Haraphatóra főzött|Túlfőzött|Nyers|Rántott|Szó szerint: a fognak való.
Mi a sommelier?|Borszakértő|Cukrász|Hentes|Sajtkészítő|Az éttermekben ő ajánl bort az ételhez.
Mennyi alkohol van általában a sörben?|Kb. 4–5%|Kb. 0,1%|Kb. 20%|Kb. 40%|Vannak alkoholmentes és erősebb fajták is.
Miből származik a sör jellegzetes kesernyés íze?|Komlóból|Árpából|Élesztőből|Rozsból|A komló a tartósságot is növeli.
Melyik gabonából készül hagyományosan a sörmaláta?|Árpából|Kukoricából|Zabból|Kölesből|Búzából is készülnek sörök.
Hány kilokalória van nagyjából egy gramm zsírban?|9|4|7|2|A szénhidrát és a fehérje kb. 4.
`},
{quiz:`
Melyik paprikás ételt eszik leggyakrabban nokedlivel?|Csirkepaprikás|Rakott krumpli|Lecsó|Kelkáposzta-főzelék|Tejföl is kell bele.
Mi a lecsó három alapzöldsége?|Paprika, paradicsom, hagyma|Krumpli, répa, borsó|Cukkini, gomba, spenót|Bab, kukorica, tök|Kolbásszal és tojással is készítik.
Mi a különbség a gulyás és a pörkölt között?|A gulyás leves|A pörkölt leves|A gulyás édes|Nincs különbség|Külföldön gyakran összekeverik őket.
Miben sül hagyományosan a lángos?|Bő olajban|Vízben|Gőzben|Parázson, hamuban|Sajttal, tejföllel és fokhagymával népszerű.
Milyen formájú a kürtőskalács?|Üreges henger|Gömb|Lapos kör|Háromszög|Erdélyi eredetű, parázs felett sült édesség.
Mi van a zserbóban a lekvár mellett?|Dió|Mák|Túró|Kókusz|Teteje csokoládéval bevont.
Hány lapból áll hagyományosan a dobostorta tésztája?|6|3|4|10|Dobos C. József 1885-ben mutatta be.
Mivel töltik a Rigó Jancsit?|Csokoládékrémmel|Vaníliakrémmel|Diókrémmel|Gyümölcslével|Egy cigányprímásról nevezték el.
Miből készül a somlói galuska?|Piskótából|Kelt tésztából|Rétestésztából|Linzerből|Csokiöntettel, tejszínhabbal tálalják.
Mi az isler?|Lekvárral töltött, csokival bevont keksz|Fánk|Palacsinta|Fagylalt|A neve Bad Ischl városára utal.
Mivel töltik a Gundel-palacsintát?|Diós töltelékkel|Túróval|Lekvárral|Hússal|Csokoládéöntettel tálalják.
Mivel töltik a hortobágyi palacsintát?|Húsos töltelékkel|Dióval|Mákkal|Kakaóval|Paprikás szaft kerül rá.
Mi a tiramisu fő ízesítője?|Kávé|Citrom|Menta|Málna|Mascarponéval és babapiskótával készül.
Melyik a világ második legdrágább fűszere a sáfrány után?|Vanília|Bors|Só|Pirospaprika|Kézzel porozzák be az orchidea virágát.
Melyik levél ízesíti a genovai pestót?|Bazsalikom|Menta|Petrezselyem|Zsálya|Fenyőmaggal, sajttal és olívaolajjal keverik.
Mi a szójaszósz alapja?|Erjesztett szójabab|Hal|Gomba|Alga|Ázsiai konyhák alapfűszere.
Milyen színű a friss wasabi?|Zöld|Vörös|Fehér|Sárga|Sok helyen torma adja a pótlékát.
Mi a kimcsi alapja leggyakrabban?|Kínai kel|Uborka|Fejes saláta|Cékla|Csilivel fűszerezve erjesztik.
Milyen húsból készül hagyományosan a bécsi szelet (Wiener Schnitzel)?|Borjú|Sertés|Csirke|Marha felsál|A sertésből készültet Ausztriában külön jelölik.
Mi a croissant eredeti formája?|Félhold|Kör|Négyzet|Csillag|A bécsi kifliből fejlődött ki.
Milyen gabonából készül a polenta?|Kukorica|Búza|Rizs|Árpa|Magyarul puliszka.
Miből főzik a szakét?|Rizsből|Szilvából|Búzából|Krumpliból|Erjesztett ital.
Melyik növényből készül a tequila?|Kék agavéból|Kaktuszból|Kukoricából|Cukornádból|Mexikó Jalisco államához kötődik.
Miből készül a rum?|Cukornádból|Árpából|Szőlőből|Almából|A Karib-térség jellegzetes itala.
Melyik országban van Champagne, a pezsgő hazája?|Franciaország|Olaszország|Spanyolország|Németország|Csak az itt készült pezsgőt hívhatják champagne-nak.
Mi az olasz habzóbor neve?|Prosecco|Cava|Champagne|Sekt|A cava spanyol, a sekt német.
Melyik tea NEM a teacserjéből készül?|Rooibos|Fekete tea|Zöld tea|Oolong|Dél-Afrikában őshonos növényből van.
Mi a matcha?|Porrá őrölt zöld tea|Kávéfajta|Rizsliszt|Algapor|A japán teaszertartás alapja.
Melyik zöldségtől könnyezünk vágás közben?|Vöröshagyma|Répa|Uborka|Karalábé|Kéntartalmú gázt szabadít fel.
Melyik gyümölcsnek kívül vannak a „magjai”?|Eper|Málna|Ribizli|Áfonya|Valójában apró aszmagtermések.
Mi az aszalt szilva alapanyaga?|Szilva|Szőlő|Sárgabarack|Füge|A mazsola szőlőből van.
Melyik gyümölcs a „büdös” délkelet-ázsiai csemege?|Durián|Licsi|Mangó|Papaja|Sok szállodába tilos bevinni.
Milyen az igazi mozzarella di bufala teje?|Bivalytej|Tehéntej|Kecsketej|Juhtej|Campania vidékéről származik.
Miből készül az eredeti feta?|Juhtejből|Tehéntejből|Bivalytejből|Szójából|Legfeljebb 30 százalék kecsketej lehet benne.
Milyen színű a cékla leve?|Bíborvörös|Narancs|Zöld|Sárga|A borscs is ettől színes.
Mi készül Roquefort barlangjaiban?|Kéksajt|Bor|Sonka|Pezsgő|A nemespenész itt fejlődik ki.
Melyik két összetevője van az Aperol Spritznek az Aperol mellett?|Prosecco és szóda|Vodka és tonik|Gin és limonádé|Rum és kóla|Narancsszelettel tálalják.
Milyen ital a Baileys?|Ír krémlikőr|Skót whisky|Német sör|Olasz bor|Whiskey és tejszín keveréke.
`}
];
