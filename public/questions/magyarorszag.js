export default [
{rows:`
Gyula|Békés
Orosháza|Békés
Mohács|Baranya
Komló|Baranya
Villány|Baranya
Harkány|Baranya
Szigetvár|Baranya
Baja|Bács-Kiskun
Kalocsa|Bács-Kiskun
Kiskőrös|Bács-Kiskun
Kiskunhalas|Bács-Kiskun
Tokaj|Borsod-Abaúj-Zemplén
Sárospatak|Borsod-Abaúj-Zemplén
Mezőkövesd|Borsod-Abaúj-Zemplén
Ózd|Borsod-Abaúj-Zemplén
Hódmezővásárhely|Csongrád-Csanád
Makó|Csongrád-Csanád
Szentes|Csongrád-Csanád
Dunaújváros|Fejér
Mór|Fejér
Martonvásár|Fejér
Sopron|Győr-Moson-Sopron
Mosonmagyaróvár|Győr-Moson-Sopron
Kapuvár|Győr-Moson-Sopron
Hajdúszoboszló|Hajdú-Bihar
Hajdúböszörmény|Hajdú-Bihar
Gyöngyös|Heves
Hatvan|Heves
Karcag|Jász-Nagykun-Szolnok
Jászberény|Jász-Nagykun-Szolnok
Mezőtúr|Jász-Nagykun-Szolnok
Tata|Komárom-Esztergom
Esztergom|Komárom-Esztergom
Balassagyarmat|Nógrád
Hollókő|Nógrád
Szentendre|Pest
Vác|Pest
Cegléd|Pest
Gödöllő|Pest
Visegrád|Pest
Siófok|Somogy
Balatonlelle|Somogy
Barcs|Somogy
Kisvárda|Szabolcs-Szatmár-Bereg
Mátészalka|Szabolcs-Szatmár-Bereg
Záhony|Szabolcs-Szatmár-Bereg
Paks|Tolna
Dombóvár|Tolna
Bonyhád|Tolna
Kőszeg|Vas
Sárvár|Vas
Körmend|Vas
Balatonfüred|Veszprém
Pápa|Veszprém
Ajka|Veszprém
Tihany|Veszprém
Sümeg|Veszprém
Keszthely|Zala
Hévíz|Zala
Nagykanizsa|Zala
`,ask:[['Melyik vármegyében található: {0}?',1,'{0} – {1} vármegye.'],['Melyik település van ebben a vármegyében: {1}?',0,'{0} – {1} vármegye.']]},
{rows:`
Festetics-kastély|Keszthely
Esterházy-kastély, a „magyar Versailles”|Fertőd
Királyi (Grassalkovich) kastély|Gödöllő
Bazilika, az ország legnagyobb temploma|Esztergom
Dobó István vára|Eger
Fellegvár és Salamon-torony|Visegrád
Jurisics-vár|Kőszeg
Zrínyi-vár|Szigetvár
Rákóczi-vár|Sárospatak
Tűztorony, a „hűség városának” jelképe|Sopron
Cella Septichora, ókeresztény sírkamrák|Pécs
Kilenclyukú híd|Hortobágy
Nagytemplom, ahol 1849-ben a trónfosztást kimondták|Debrecen
Fogadalmi templom (Dóm)|Szeged
Cifrapalota|Kecskemét
Skanzen (Szabadtéri Néprajzi Múzeum)|Szentendre
Bencés apátság, az ország legrégebbi szerzetesi intézménye|Pannonhalma
Tófürdő, a világ egyik legnagyobb gyógyvizű tava|Hévíz
Barlangfürdő|Miskolctapolca
Romkert és koronázóváros|Székesfehérvár
Gótikus téglavár|Gyula
Brunszvik-kastély, Beethoven egykori szállása|Martonvásár
Öreg-tó és Esterházy-kastély|Tata
Matyó Múzeum|Mezőkövesd
Anna-bál|Balatonfüred
Visszhang és bencés apátság a Balaton partján|Tihany
Busójárás|Mohács
Feszty-körkép|Ópusztaszer
Bory-vár|Székesfehérvár
Zsolnay Kulturális Negyed|Pécs
`,ask:[['Melyik településhez kötődik: {0}?',1,'{0}: {1}.'],['Mi köthető ehhez a településhez: {1}?',0,'{0}: {1}.']]},
{rows:`
Kékes|Mátra
Istállós-kő|Bükk
Csóványos|Börzsöny
Dobogó-kő|Visegrádi-hegység
Írott-kő|Kőszegi-hegység
Kőris-hegy|Bakony
Zengő|Mecsek
Nagy-Milic|Zempléni-hegység
Pilis-tető|Pilis
Naszály|Cserhát
`,ask:[['Melyik hegységben van ez a csúcs: {0}?',1,'{0} – {1}.'],['Melyik csúcs van ebben a hegységben: {1}?',0,'{0} – {1}.']]},
{rows:`
Kékes|1014
Istállós-kő|959
Csóványos|938
Írott-kő|882
Kőris-hegy|709
Zengő|682
Badacsony|437
Gellért-hegy|235
János-hegy|527
`,order:{label:0,value:1,gap:25,unit:' m',approx:true,min:'Melyik a legalacsonyabb ezek közül?',max:'Melyik a legmagasabb ezek közül?'}},
{rows:`
Hortobágyi Nemzeti Park|1973
Kiskunsági Nemzeti Park|1975
Bükki Nemzeti Park|1977
Aggteleki Nemzeti Park|1985
Fertő–Hanság Nemzeti Park|1991
Duna–Dráva Nemzeti Park|1996
Balaton-felvidéki Nemzeti Park|1997
Őrségi Nemzeti Park|2002
`,ask:[['Melyik évben alapították: {0}?',1,'{0}: {1}.',{near:1}]]},
{rows:`
halasi csipke|Kiskunhalas
makói hagyma|Makó
kalocsai hímzés|Kalocsa
herendi porcelán|Herend
matyó hímzés|Mezőkövesd
egri bikavér|Eger
szegedi halászlé|Szeged
gyulai kolbász|Gyula
hollóházi porcelán|Hollóháza
Zsolnay-porcelán|Pécs
tokaji aszú|Tokaj-hegyalja
kecskeméti barackpálinka|Kecskemét
`,ask:[['Hová kötődik: {0}?',1,'{0} – {1}.']]},
{rows:`
Lánchíd|1849
Margit híd|1876
Szabadság híd|1896
Petőfi híd (eredetileg Horthy Miklós híd)|1937
Árpád híd|1950
Megyeri híd|2008
Rákóczi híd (eredetileg Lágymányosi híd)|1995
`,ask:[['Melyik évben adták át Budapesten: {0}?',1,'{0}: {1}.',{near:1}]],
order:{label:0,value:1,gap:10,min:'Melyik budapesti hidat adták át a legkorábban?',max:'Melyik budapesti hidat adták át a legkésőbb?'}},
{rows:`
március 15.|az 1848-as forradalom ünnepe
augusztus 20.|az államalapítás ünnepe
október 23.|az 1956-os forradalom ünnepe
október 6.|az aradi vértanúk emléknapja
január 22.|a magyar kultúra napja
április 11.|a magyar költészet napja
június 4.|a nemzeti összetartozás napja
december 6.|Mikulás
május 1.|a munka ünnepe
november 1.|mindenszentek
december 13.|Luca napja
november 11.|Márton-nap
`,ask:[['Mi kötődik ehhez a naphoz: {0}?',1,'{0}: {1}.'],['Melyik nap ez: {1}?',0,'{0}: {1}.']]},
{quiz:`
Hány vármegyéje van Magyarországnak Budapest nélkül?|19|18|20|21|A főváros önálló közigazgatási egység.
Hány kerülete van Budapestnek?|23|22|21|24|A legutóbbi, a XXIII. kerület Soroksár.
Melyik évben egyesült Pest, Buda és Óbuda?|1873|1849|1867|1896|Így jött létre Budapest.
Hány országgal határos Magyarország?|7|6|8|5|Ausztria, Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia.
Melyik Magyarország második legnagyobb lélekszámú városa?|Debrecen|Szeged|Miskolc|Pécs|Több mint 190 ezren lakják.
Melyik Magyarország két legnagyobb folyója?|Duna és Tisza|Duna és Dráva|Tisza és Maros|Rába és Körös|A Tisza is a Dunába ömlik, már Szerbiában.
Melyik a Balaton fővárosának nevezett déli parti város?|Siófok|Fonyód|Balatonlelle|Balatonboglár|A Sió-csatorna itt ágazik ki a tóból.
Mi vezeti el a Balaton vizét a Duna felé?|Sió|Zala|Rába|Kapos|A tavat főleg a Zala folyó táplálja.
Melyik tó közös Magyarország és Ausztria között?|Fertő|Velencei-tó|Balaton|Tisza-tó|Sztyeppei tó, világörökségi táj.
Hogyan keletkezett a Tisza-tó?|Duzzasztással|Vulkánkitöréssel|Jégkorszaki gleccserrel|Meteorbecsapódással|A kiskörei vízlépcső hozta létre.
Melyik magyar falu lett elsőként világörökség?|Hollókő|Tihany|Szigliget|Tokaj|Palóc falu Nógrádban.
Hol van a híres Baradla-barlang?|Az Aggteleki-karszton|A Mecsekben|A Bakonyban|A Budai-hegységben|Szlovákiában Domica néven folytatódik.
Milyen kutya NEM magyar fajta?|Labrador|Puli|Kuvasz|Mudi|A labrador neve ellenére brit tenyésztésű.
Milyen színű a magyar szürke szarvasmarha borja születésekor?|Vöröses|Szürke|Fekete|Fehér|Néhány hónaposan szürkül meg.
Mi a magyar zászló színeinek sorrendje felülről lefelé?|Piros, fehér, zöld|Zöld, fehér, piros|Fehér, piros, zöld|Piros, zöld, fehér|Hagyomány szerint erő, hűség és remény.
Mi áll a magyar címerben a hármas halmon, az aranykoronából kiemelkedve?|Kettős kereszt|Turul|Oroszlán|Kard|A hármas halom zöld, rajta arany korona.
Melyik szent jobbját őrzik a budapesti bazilikában?|Szent Istvánét|Szent Lászlóét|Szent Imréét|Szent Gellértét|A Szent Jobb az államalapító király mumifikálódott keze.
Melyik szigeten rendezik a Sziget Fesztivált?|Óbudai-sziget|Margitsziget|Csepel-sziget|Népsziget|Minden nyáron több százezer látogatója van.
Kiről nevezték el a Margitszigetet?|IV. Béla lányáról|Mátyás király anyjáról|Mária Terézia lányáról|I. István feleségéről|Szent Margit a szigeten lévő kolostorban élt.
Melyik közlekedési eszköz visz fel a Budai Várba a Clark Ádám térről?|Sikló|Fogaskerekű|Libegő|Metró|1870 óta működik, háborús megszakítással.
Hová visz a Libegő Budapesten?|A János-hegyre|A Gellért-hegyre|A Sas-hegyre|A Várhegyre|Zugligetből indul.
Kik látnak el szolgálatot a budapesti Gyermekvasúton?|Gyerekek|Nyugdíjasok|Diákmérnökök|Katonák|A mozdonyt felnőttek vezetik.
Melyik volt az európai kontinens első földalattija?|A budapesti Millenniumi földalatti|A párizsi metró|A berlini U-Bahn|A bécsi U-Bahn|1896-ban nyílt meg.
Hány metróvonala van Budapestnek?|4|3|5|2|Az M4-es 2014-ben nyílt meg.
Melyik a legnagyobb zsinagóga Európában?|A Dohány utcai|A prágai|A szegedi|A firenzei|Mór stílusú épület.
Milyen építészeti stílusú az Országház?|Neogótikus|Barokk|Klasszicista|Román|A londoni parlamenthez hasonlítják.
Melyik fürdőben sakkoznak híresen a vízben ülve?|Széchenyi|Gellért|Rudas|Lukács|A Városligetben található.
Milyen eredetű a Rudas fürdő kupolája?|Török|Római|Osztrák|Görög|A 16. században épült.
Melyik római város romjai vannak Óbudán?|Aquincum|Savaria|Sopianae|Scarbantia|Alsó-Pannónia székhelye volt.
Melyik magyar város római neve volt Savaria?|Szombathely|Sopron|Pécs|Győr|Szent Márton szülővárosa.
Melyik magyar város római neve volt Sopianae?|Pécs|Szombathely|Szeged|Eger|Ókeresztény sírkamrái világörökségek.
Melyik várost nevezik a leghűségesebb városnak?|Sopron|Kőszeg|Eger|Komárom|1921-ben népszavazáson döntött Magyarország mellett.
Melyik várost hívják a folyók városának?|Győrt|Szegedet|Esztergomot|Vácot|A Duna, a Rába és a Rábca találkozásánál fekszik.
Melyik várost hívják a napfény városának?|Szegedet|Pécset|Siófokot|Kecskemétet|Itt sok a napsütéses órák száma.
Melyik gyümölcs a szatmári táj híres termése?|Szilva|Banán|Narancs|Füge|Lekvár és pálinka is készül belőle.
Mi a pálinka?|Gyümölcspárlat|Mézes bor|Ízesített sör|Gyógynövénylikőr|Csak magyar gyümölcsből, itthon készülve viselheti a nevet.
Milyen ital az Unicum?|Gyógynövénylikőr|Gyümölcspálinka|Pezsgő|Száraz bor|A Zwack család titkos receptje.
Milyen állat a turul?|Mitikus ragadozó madár|Szarvas|Sárkány|Farkas|Az Emese álma mondájában is szerepel.
Mi a Túró Rudi töltelékének alapja?|Túró|Vanília|Kókusz|Mogyoró|Csokoládébevonat borítja.
Milyen mintájú és színű a Túró Rudi hagyományos csomagolása?|Pöttyös, piros|Csíkos, kék|Kockás, zöld|Virágos, sárga|A pöttyök a védjegyei.
Mi a „fröccs”?|Bor szódával|Sör málnaszörppel|Pálinka mézzel|Szörp vízzel|A nagyfröccs két rész bor és egy rész szóda.
Miből áll a kisfröccs?|1 dl bor és 1 dl szóda|2 dl bor és 1 dl szóda|1 dl bor és 2 dl szóda|3 dl bor és 2 dl szóda|A 2:1 arányú a nagyfröccs, az 1:2 arányú a hosszúlépés.
Melyik magyar tudós nevéhez fűződik a szikvízgyártás elindítása?|Jedlik Ányos|Irinyi János|Bláthy Ottó|Eötvös Loránd|Ő ismerte fel a dinamóelvet is.
Mi a magyar népi tánc neve, amely világszerte ismert?|Csárdás|Polka|Keringő|Mazurka|Lassú és friss részből áll.
Mit jelent a táncház módszer az UNESCO listáján?|A néptánc és népzene közösségi átadását|Egy épülettípust|Egy balettiskolát|Egy táncversenyt|2011-ben került fel a jó gyakorlatok közé.
Mit viselnek a busók az arcukon Mohácson?|Fából faragott maszkot|Fátylat|Festéket|Fémsisakot|A telet és a legenda szerint a törököket űzik el vele.
Mit locsolnak a fiúk húsvéthétfőn?|A lányokat|A virágokat|A házat|Az állatokat|Cserébe hímes tojást kapnak.
Mit szokás enni újévkor a pénzbőségért?|Lencsét|Halat|Baromfit|Káposztát|A baromfi viszont „elkaparja” a szerencsét.
`}
];
