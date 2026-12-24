export default [
{rows:`
A keresztapa|Francis Ford Coppola|1972
Apokalipszis most|Francis Ford Coppola|1979
Schindler listája|Steven Spielberg|1993
E.T., a földönkívüli|Steven Spielberg|1982
A cápa|Steven Spielberg|1975
Jurassic Park|Steven Spielberg|1993
Ryan közlegény megmentése|Steven Spielberg|1998
Ponyvaregény|Quentin Tarantino|1994
Kill Bill|Quentin Tarantino|2003
Becstelen brigantyk|Quentin Tarantino|2009
Django elszabadul|Quentin Tarantino|2012
Eredet|Christopher Nolan|2010
Csillagok között|Christopher Nolan|2014
A sötét lovag|Christopher Nolan|2008
Oppenheimer|Christopher Nolan|2023
Mementó|Christopher Nolan|2000
Titanic|James Cameron|1997
Avatar|James Cameron|2009
Terminátor – A halálosztó|James Cameron|1984
A Gyűrűk Ura: A gyűrű szövetsége|Peter Jackson|2001
Gladiátor|Ridley Scott|2000
A nyolcadik utas: a Halál|Ridley Scott|1979
Szárnyas fejvadász|Ridley Scott|1982
Mentőexpedíció|Ridley Scott|2015
Psycho|Alfred Hitchcock|1960
Madarak|Alfred Hitchcock|1963
Szédülés|Alfred Hitchcock|1958
Hátsó ablak|Alfred Hitchcock|1954
2001: Űrodüsszeia|Stanley Kubrick|1968
Ragyogás|Stanley Kubrick|1980
Mechanikus narancs|Stanley Kubrick|1971
Acéllövedék|Stanley Kubrick|1987
Taxisofőr|Martin Scorsese|1976
Nagymenők|Martin Scorsese|1990
A tégla|Martin Scorsese|2006
A Wall Street farkasa|Martin Scorsese|2013
Harcosok klubja|David Fincher|1999
Hetedik|David Fincher|1995
Social Network – A közösségi háló|David Fincher|2010
Forrest Gump|Robert Zemeckis|1994
Vissza a jövőbe|Robert Zemeckis|1985
Számkivetett|Robert Zemeckis|2000
Csillagok háborúja (az első film)|George Lucas|1977
Száll a kakukk fészkére|Miloš Forman|1975
Amadeus|Miloš Forman|1984
Hair|Miloš Forman|1979
A remény rabjai|Frank Darabont|1994
Halálsoron|Frank Darabont|1999
Az élet szép|Roberto Benigni|1997
A zongorista|Roman Polański|2002
Rosemary gyermeke|Roman Polański|1968
Ollókezű Edward|Tim Burton|1990
Amélie csodálatos élete|Jean-Pierre Jeunet|2001
Élősködők|Bong Joon-ho|2019
Saul fia|Nemes Jeles László|2015
Mephisto|Szabó István|1981
A tanú|Bacsó Péter|1969
Kontroll|Antal Nimród|2003
Testről és lélekről|Enyedi Ildikó|2017
Sátántangó|Tarr Béla|1994
Szegénylegények|Jancsó Miklós|1966
Macskajáték|Makk Károly|1974
Mátrix|Lana és Lilly Wachowski|1999
Nagyítás|Michelangelo Antonioni|1966
Az édes élet|Federico Fellini|1960
Országúton|Federico Fellini|1954
A hét szamuráj|Akira Kuroszava|1954
A jó, a rossz és a csúf|Sergio Leone|1966
Volt egyszer egy Vadnyugat|Sergio Leone|1968
Volt egyszer egy Amerika|Sergio Leone|1984
Mad Max|George Miller|1979
Barbie|Greta Gerwig|2023
Érkezés|Denis Villeneuve|2016
Kaliforniai álom|Damien Chazelle|2016
Whiplash|Damien Chazelle|2014
Modern idők|Charlie Chaplin|1936
A diktátor|Charlie Chaplin|1940
Aranyláz|Charlie Chaplin|1925
`,ask:[
['Ki rendezte ezt a filmet: {0}?',1,'{0} ({2}), rendezte: {1}.'],
['Melyik filmet rendezte {1}?',0,'{0} ({2}), rendezte: {1}.']],
order:{label:0,value:2,gap:4,min:'Melyik film a legrégebbi ezek közül?',max:'Melyik film a legújabb ezek közül?'}},
{rows:`
Jack Sparrow|A Karib-tenger kalózai|Johnny Depp|f
Indiana Jones|Az elveszett frigyláda fosztogatói|Harrison Ford|f
Rocky Balboa|Rocky|Sylvester Stallone|f
Neo|Mátrix|Keanu Reeves|f
Forrest Gump|Forrest Gump|Tom Hanks|f
John McClane|Drágán add az életed!|Bruce Willis|f
Ellen Ripley|A nyolcadik utas: a Halál|Sigourney Weaver|n
Maximus|Gladiátor|Russell Crowe|f
Vito Corleone|A keresztapa|Marlon Brando|f
Michael Corleone|A keresztapa|Al Pacino|f
Hannibal Lecter|A bárányok hallgatnak|Anthony Hopkins|f
Clarice Starling|A bárányok hallgatnak|Jodie Foster|n
Vasember|Bosszúállók|Robert Downey Jr.|f
Thor|Bosszúállók|Chris Hemsworth|f
Amerika Kapitány|Bosszúállók|Chris Evans|f
Fekete Özvegy|Bosszúállók|Scarlett Johansson|n
Rozsomák|X-Men|Hugh Jackman|f
Deadpool|Deadpool|Ryan Reynolds|f
Harry Potter|Harry Potter-filmek|Daniel Radcliffe|f
Hermione Granger|Harry Potter-filmek|Emma Watson|n
Ron Weasley|Harry Potter-filmek|Rupert Grint|f
Frodó|A Gyűrűk Ura|Elijah Wood|f
Gandalf|A Gyűrűk Ura|Ian McKellen|f
Aragorn|A Gyűrűk Ura|Viggo Mortensen|f
Legolas|A Gyűrűk Ura|Orlando Bloom|f
Jack Dawson|Titanic|Leonardo DiCaprio|f
Rose|Titanic|Kate Winslet|n
Katniss Everdeen|Az éhezők viadala|Jennifer Lawrence|n
Mrs. Doubtfire|Mrs. Doubtfire|Robin Williams|f
Ace Ventura|Ace Ventura|Jim Carrey|f
Marty McFly|Vissza a jövőbe|Michael J. Fox|f
Emmett Brown doki|Vissza a jövőbe|Christopher Lloyd|f
Mia Wallace|Ponyvaregény|Uma Thurman|n
Vincent Vega|Ponyvaregény|John Travolta|f
Travis Bickle|Taxisofőr|Robert De Niro|f
Luke Skywalker|Csillagok háborúja|Mark Hamill|f
Leia hercegnő|Csillagok háborúja|Carrie Fisher|n
Ethan Hunt|Mission: Impossible|Tom Cruise|f
Dominic Toretto|Halálos iramban|Vin Diesel|f
Joker|A sötét lovag|Heath Ledger|f
Barbie|Barbie|Margot Robbie|n
J. Robert Oppenheimer|Oppenheimer|Cillian Murphy|f
Mary Poppins|Mary Poppins, 1964|Julie Andrews|n
Bridget Jones|Bridget Jones naplója|Renée Zellweger|n
Lara Croft|Tomb Raider, 2001|Angelina Jolie|n
Vivian|Micsoda nő!|Julia Roberts|n
`,ask:[['Ki játszotta ezt a szerepet: {0} ({1})?',2,'{0} szerepében {2} látható.',{group:3}],
['Melyik szerepet játszotta {2}?',0,'{0} szerepében {2} látható ({1}).',{group:3}]]},
{rows:`
Simba|Az oroszlánkirály
Woody|Toy Story
Elza|Jégvarázs
Szamár|Shrek
Po|Kung Fu Panda
Remy|L'ecsó
Ariel|A kis hableány
Belle|A szépség és a szörnyeteg
Maui|Vaiana
Carl Fredricksen|Fel
Mike Wazowski|Szörny Rt.
Villám McQueen|Verdák
Hablaty|Így neveld a sárkányodat
Alex, az oroszlán|Madagaszkár
Judy Hopps|Zootropolis
Riley|Agymanók
Miguel|Coco
Jázmin|Aladdin
Dory|Némó nyomában
Manfréd, a mamut|Jégkorszak
Gombóc Artúr|Pom Pom meséi
`,ask:[['Melyik animációs filmben vagy sorozatban szerepel ez a figura: {0}?',1,'{0} {a1} szereplője.'],['Melyik figura szerepel ebben: {1}?',0,'{0} {a1} szereplője.']]},
{rows:`
Goldfinger|Sean Connery
Dr. No|Sean Connery
Őfelsége titkosszolgálatában|George Lazenby
Élni és halni hagyni|Roger Moore
Holdkelte|Roger Moore
Polipka|Roger Moore
Halálos rémületben|Timothy Dalton
A magányos ügynök|Timothy Dalton
Aranyszem|Pierce Brosnan
A holnap markában|Pierce Brosnan
Skyfall|Daniel Craig
A Quantum csendje|Daniel Craig
`,ask:[['Ki volt James Bond ebben a filmben: {0}?',1,'{0}: James Bondot {1} játszotta.']]},
{quiz:`
Melyik film nyerte az első, 1929-ben átadott legjobb film Oscar-díjat?|Szárnyak|A dzsesszénekes|Metropolis|Ben-Hur|A Szárnyak (Wings) című némafilm nyert.
Hány Oscar-díjat nyert a Titanic?|11|9|7|14|Ezzel beállította a Ben-Hur rekordját.
Milyen színű pirulát vesz be Neo a Mátrixban, hogy megtudja az igazságot?|Pirosat|Kéket|Zöldet|Sárgát|A kék pirulával minden a régiben maradt volna.
Mi a neve Harry Potter hóbaglyának?|Hedvig|Csikócsőr|Ficere|Csámpás|Hedviget Hagridtól kapta.
Melyik országban forgatták A Gyűrűk Ura-trilógiát?|Új-Zéland|Skócia|Izland|Kanada|A rendező, Peter Jackson hazája.
Ki szerezte a Csillagok háborúja zenéjét?|John Williams|Hans Zimmer|Ennio Morricone|Howard Shore|Ő írta többek között a Cápa zenéjét is.
Ki szerezte A Gyűrűk Ura-trilógia zenéjét?|Howard Shore|Hans Zimmer|John Williams|Danny Elfman|Három Oscar-díjat kapott érte.
Mi a neve a szállodának a Ragyogásban?|Overlook|Bates Motel|Grand Budapest|Plaza|A Bates Motel a Psycho helyszíne.
Melyik filmben hangzik el: „Az élet olyan, mint egy doboz bonbon”?|Forrest Gump|A remény rabjai|Rain Man|Halálsoron|Forrest az édesanyjától idézi.
Melyik magyar film kapott elsőként Oscar-díjat a legjobb idegen nyelvű film kategóriában?|Mephisto|Saul fia|A Pál utcai fiúk|Macskajáték|Szabó István filmje 1982-ben kapta meg a díjat.
Melyik állat a főszereplője a Babe című filmnek?|Malac|Kutya|Csikó|Bárány|A kismalac terelőkutyának tanul.
Milyen autóból épült az időgép a Vissza a jövőbe-filmekben?|DeLorean|Ford Mustang|Chevrolet Corvette|Pontiac Firebird|A DMC DeLorean rozsdamentes acél karosszériájú.
Melyik díjat adják át a cannes-i filmfesztiválon?|Arany Pálma|Arany Medve|Arany Oroszlán|Arany Glóbusz|Az Arany Medve Berliné, az Arany Oroszlán Velencéé.
Melyik városban adják át az Arany Medvét?|Berlin|Velence|Cannes|Locarno|A berlini filmfesztivál fődíja.
Mi a neve az űrhajónak A nyolcadik utas: a Halál című filmben?|Nostromo|Discovery|Enterprise|Millennium Falcon|A név Joseph Conrad regényéből származik.
Mi Han Solo űrhajójának neve?|Millennium Falcon|Halálcsillag|X-szárnyú|Enterprise|Másodpilótája Csubakka.
Melyik bolygón játszódik a Mentőexpedíció?|Mars|Vénusz|Jupiter|Merkúr|Az ott rekedt űrhajóst Matt Damon játssza.
Hogy hívják a röplabdát a Számkivetettben?|Wilson|Spalding|Molten|Friday|A labda a gyártójáról kapta a nevét.
Melyik hangszeren játszik a Whiplash főszereplője?|Dob|Trombita|Zongora|Szaxofon|A dzsesszdobos szerepét Miles Teller játssza.
Ki rendezte a Vukot?|Dargay Attila|Jankovics Marcell|Nepp József|Rófusz Ferenc|A film Fekete István regényéből készült.
Ki rendezte a Fehérlófia című animációs filmet?|Jankovics Marcell|Dargay Attila|Ternovszky Béla|Macskássy Gyula|1981-ben mutatták be.
Melyik magyar rajzfilmben szerepel Grabowski?|Macskafogó|Vuk|Lúdas Matyi|Szaffi|Grabowski, a titkos ügynök egér.
A légy című animációjáért ki kapott Oscar-díjat 1981-ben?|Rófusz Ferenc|Dargay Attila|Jankovics Marcell|Richly Zsolt|Ez volt az első magyar Oscar-díjas animációs film.
Melyik rövidfilm kapott Oscar-díjat 2017-ben?|Mindenki|A légy|Susotázs|Előre!|Deák Kristóf filmje egy iskolai kórusról szól.
Hány törpe él Hófehérkével a Disney-filmben?|7|6|8|12|Tudor, Vidor, Morgó, Szundi, Szende, Hapci és Kuka.
Melyik volt a Disney első egész estés rajzfilmje?|Hófehérke és a hét törpe|Pinokkió|Bambi|Hamupipőke|1937-ben mutatták be.
Melyik volt az első, teljesen számítógéppel animált egész estés film?|Toy Story|Shrek|Jégkorszak|Némó nyomában|A Pixar filmjét 1995-ben mutatták be.
`}
];
