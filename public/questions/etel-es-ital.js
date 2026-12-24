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
`}
];
