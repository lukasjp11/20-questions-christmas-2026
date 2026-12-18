// Spørgsmålene til spillet. Ret, tilføj eller byt ud her.
// Hver kategori har et navn, et ikon (cross, notes, gift, tv, person, tree) og 5 runder.
// Hver runde har et svar og 5 ledetråde, fra sværest til lettest.

window.GAME = {
  "kategorier": [
    { "navn": "Juleevangeliet", "icon": "cross", "runder": [
      { "svar": "Kvirinius", "ledetraade": [
        "Mit fornavn var Publius.",
        "Jeg var rådgiver for kejserens barnebarn Gajus Cæsar i Armenien.",
        "Apostlenes Gerninger nævner et oprør, der fulgte min skatteindskrivning.",
        "Jeg styrede en romersk provins med hovedstaden Antiokia.",
        "Lukas nævner kun to romerske magthavere i juleevangeliet. Jeg er den, der ikke er kejser."
      ]},
      { "svar": "Flugten til Egypten", "ledetraade": [
        "Profeten Hosea skrev om det 700 år før.",
        "Den koptiske kirke fejrer det hvert år den 1. juni.",
        "Den hellige familie rejste til pyramidernes land for at redde Jesus fra Herodes.",
        "En anden Josef i Bibelen tog den samme vej mange hundrede år før.",
        "Herodes ville slå barnet ihjel, så familien flygtede til faraoernes land."
      ]},
      { "svar": "Myrra", "ledetraade": [
        "Egypterne brugte mig, når de balsamerede deres døde.",
        "Ved korset fik Jesus mig blandet i vin, men han tog ikke imod det.",
        "Mit navn kommer fra det hebraiske ord for \"bitter\".",
        "Nikodemus kom med mig, da Jesus skulle begraves.",
        "De vise mænd gav guld, røgelse og ..."
      ]},
      { "svar": "Nazaret", "ledetraade": [
        "Jeg nævnes ikke én gang i Det Gamle Testamente.",
        "Her står Bebudelseskirken, den største kirke i Mellemøsten.",
        "I dag er jeg Israels største arabiske by.",
        "Byens folk ville kaste Jesus ud over en skrænt, da han prædikede i synagogen.",
        "Jesus voksede op her, og man kaldte ham efter byen."
      ]},
      { "svar": "Kejser Augustus", "ledetraade": [
        "Jeg døde i Nola, og mine sidste ord handlede om et skuespil.",
        "Mine egne gerninger står hugget i sten på et tempel i Ankara.",
        "Senatet gav mig et nyt navn, som betyder \"den ophøjede\".",
        "Jeg fandt Rom bygget af tegl og efterlod den bygget af marmor.",
        "En måned har mit navn, og Julius Cæsar adopterede mig."
      ]}
    ]},
    { "navn": "Salmer og julesange", "icon": "notes", "runder": [
      { "svar": "Mit hjerte altid vanker", "ledetraade": [
        "Jeg blev trykt første gang i 1732 i et hæfte, som hed \"Nogle Jule-Psalmer\".",
        "Min digter var præst i Tønder og blev senere biskop i Ribe.",
        "Mit første vers ender med ordene \"velsignet julenat\".",
        "Jeg handler om at længes hjem til krybben i Betlehem.",
        "Min titel siger, at mit hjerte altid \"vandrer\" hen til Jesus."
      ]},
      { "svar": "Jul, det' cool", "ledetraade": [
        "Jeg kom ud i 1988.",
        "Jeg er ikke en salme, men radioen spiller mig hver december.",
        "Min titel er halvt dansk og halvt engelsk.",
        "Jeg er Danmarks mest kendte julerap.",
        "Omkvædet lyder: \"Jul, det' ...\""
      ]},
      { "svar": "Det kimer nu til julefest", "ledetraade": [
        "Teksten er fra 1817, samme år som 300-året for Luthers teser.",
        "Min melodi skrev præsten C.C.N. Balle i 1850.",
        "Jeg kalder både unge og gamle til kirke i julen.",
        "Grundtvig skrev mig, og vi synger mig ofte juleaften i kirken.",
        "Mit første ord er \"Det\", og mit sidste ord i første linje er \"julefest\"."
      ]},
      { "svar": "Nu tændes tusind julelys", "ledetraade": [
        "Jeg er en af de få julesange, som Danmark har lånt fra Sverige.",
        "Min svenske titel er næsten den samme som den danske.",
        "Jeg er en stille sang, som mange børn synger ved juletræet.",
        "Jeg synger om lys på jorden og stjerner, der tændes på himlen.",
        "Der er et tal på 1000 i min titel."
      ]},
      { "svar": "Feliz Navidad", "ledetraade": [
        "Jeg er en af de mest spillede julesange i USA.",
        "Jeg kom ud i 1970.",
        "Min tekst er meget kort, og den gentages igen og igen.",
        "Halvdelen af mig er på spansk, den anden halvdel på engelsk.",
        "Min titel er spansk for \"glædelig jul\"."
      ]}
    ]},
    { "navn": "Hvad er der i pakken?", "icon": "gift", "runder": [
      { "svar": "Rubiks terning", "ledetraade": [
        "Min opfinder var professor i arkitektur i Budapest.",
        "Jeg er solgt mere end 450 millioner gange.",
        "Jeg var 1980'ernes store legetøjsdille.",
        "Der findes over 43 trillioner måder at blande mig på.",
        "Jeg er et farverigt puslespil, som man drejer, til hver side kun har én farve."
      ]},
      { "svar": "Vaffeljern", "ledetraade": [
        "En af Nikes stiftere ødelagde sin kones udgave af mig for at lave en skosål.",
        "Svenskerne fejrer det, jeg laver, den 25. marts.",
        "Når mit lys slukker, er jeg klar.",
        "Det, jeg laver, har et mønster af små firkanter.",
        "Med mig kan du bage vafler."
      ]},
      { "svar": "Hængekøje", "ledetraade": [
        "Christopher Columbus tog ordet for mig med hjem fra Caribien.",
        "Mayaerne og folk i Amazonas har brugt mig i mere end 1000 år.",
        "Jeg er populær på verandaer og i haver.",
        "Jeg har ingen ben, men jeg kan bære en voksen.",
        "Man spænder mig ud mellem to træer."
      ]},
      { "svar": "Globus", "ledetraade": [
        "Den ældste bevarede udgave af mig hedder \"Erdapfel\".",
        "Charlie Chaplin dansede med mig i filmen \"Diktatoren\".",
        "I klasselokalet står jeg ofte på lærerens bord.",
        "Jeg drejer om en akse, som hælder cirka 23 grader.",
        "Jeg er rund, og der er både have og lande på mig."
      ]},
      { "svar": "Popcornmaskine", "ledetraade": [
        "Charles Cretors viste mig frem i Chicago i 1893.",
        "Jeg får noget til at eksplodere, når vandet indeni bliver til damp.",
        "Folk i Amerika lavede det, jeg laver, for flere tusind år siden.",
        "Det siger \"pop, pop, pop\", når jeg arbejder.",
        "I biografen står jeg ofte ved kassen."
      ]}
    ]},
    { "navn": "Film og TV", "icon": "tv", "runder": [
      { "svar": "Jesus & Josefine", "ledetraade": [
        "Min ene hovedperson har samme navn som Napoleons første kejserinde.",
        "I 2005 fik jeg en film som efterfølger.",
        "I mig er hovedpersonens bedste ven søn af en tømrer.",
        "Pernille Kaae Høier spiller pigen, som har givet mig halvdelen af min titel.",
        "Jeg er TV 2's julekalender om en pige, der møder Guds søn som barn."
      ]},
      { "svar": "The Nightmare Before Christmas", "ledetraade": [
        "Jeg kom i biografen igen i 2006, nu i 3D.",
        "Min hovedperson havde omkring 400 forskellige hoveder, som man kunne skifte.",
        "I mig støder to højtider sammen.",
        "Tim Burton står bag mig.",
        "Halloween-kongen Jack vil være julemand i mig."
      ]},
      { "svar": "The Julekalender", "ledetraade": [
        "Jeg er fra samme år, som Sovjetunionen faldt sammen.",
        "Der blev brugt et Barbie-rekvisit i mig.",
        "Jeg blev lavet til en ung tv-kanal med hovedsæde i Odense.",
        "Mit sprog er hverken rigtigt dansk eller rigtigt engelsk.",
        "Min titel er det engelske ord \"The\" og det danske ord for kalender."
      ]},
      { "svar": "The Polar Express", "ledetraade": [
        "Én skuespiller spiller seks roller i mig.",
        "Min forfatter skrev også bogen bag \"Jumanji\".",
        "Hovedpersonen bor i Grand Rapids i Michigan.",
        "Tom Hanks spiller både konduktøren og julemanden.",
        "Min titel er navnet på et tog til Nordpolen."
      ]},
      { "svar": "Disneys juleshow", "ledetraade": [
        "I 1982 blev et klip fjernet fra mig, fordi en and var for voldsom.",
        "Det meste af mig har ikke noget med jul at gøre.",
        "I Sverige hedder jeg \"Kalle Anka och hans vänner önskar god jul\".",
        "Jesper Fårekylling er vært.",
        "Jeg er Disney-programmet, som mange danskere ser hver juleaften."
      ]}
    ]},
    { "navn": "Person", "icon": "person", "runder": [
      { "svar": "Sankt Nikolaus", "ledetraade": [
        "En professor undersøgte mine knogler og vurderede, at jeg var omkring 167 cm høj.",
        "En væske, som siver ud fra mine knogler, bliver hvert år opsamlet i en lille flaske.",
        "Ifølge en legende slog jeg en mand i ansigtet under et vigtigt kirkemøde.",
        "Jeg var biskop i Myra, og min helgendag er den 6. december.",
        "Jeg er det historiske forbillede for julemanden."
      ]},
      { "svar": "Kevin McCallister", "ledetraade": [
        "Jeg ser en gangsterfilm, som ikke findes: \"Angels with Filthy Souls\".",
        "I supermarkedet spørger jeg, om tandbørsten er godkendt af tandlægeforeningen.",
        "Jeg bestiller en hel ostepizza kun til mig selv.",
        "Mine fjender hedder Harry og Marv.",
        "Jeg er drengen fra \"Alene hjemme\"."
      ]},
      { "svar": "Grinchen", "ledetraade": [
        "Jeg er 53 år, præcis lige så gammel som min forfatter, da han skrev mig.",
        "Skuespilleren, som spillede mig i 2000, fik hjælp af en CIA-ekspert til at holde masken ud.",
        "Benedict Cumberbatch lagde stemme til mig i 2018.",
        "Jeg er pelset og bor på et bjerg over en lille by.",
        "Jeg klæder mig ud som julemanden for at stjæle julen."
      ]},
      { "svar": "Mariah Carey", "ledetraade": [
        "Min mor var operasanger.",
        "Hver 1. november deler folk en video, hvor jeg siger \"It's time\".",
        "Jeg var gift med Nick Cannon.",
        "Mit julealbum fra 1994 hedder bare \"Merry Christmas\".",
        "Jeg synger \"All I Want for Christmas Is You\"."
      ]},
      { "svar": "N.F.S. Grundtvig", "ledetraade": [
        "Jeg giftede mig med en kvinde som var 43 år yngre end mig.",
        "Jeg havde flere psykiske sammenbrud i mit lange liv.",
        "Mange kalder mig folkehøjskolens far.",
        "Jeg skrev omkring 1500 salmer.",
        "Mine forbogstaver er N.F.S."
      ]}
    ]},
    { "navn": "Juletraditioner", "icon": "tree", "runder": [
      { "svar": "Julemærket", "ledetraade": [
        "Jeg blev født i Købmagergade.",
        "I 1998 skabte jeg ballade, fordi jeg ikke var julet nok.",
        "Danmark opfandt mig i 1904, og resten af verden kopierede mig.",
        "Jeg kan ikke betale for et brev, selvom man godt kunne tro det.",
        "Jeg er et lille mærke, som man sætter på julepost for at støtte børn."
      ]},
      { "svar": "Musetrappe", "ledetraade": [
        "Man har kendt mig i Danmark siden slutningen af 1800-tallet.",
        "Jeg bliver hængt op i loftet eller på juletræet.",
        "Danmarks længste af mig var 354 meter og blev lavet af 2.500 børn.",
        "Man folder to farvede strimler frem og tilbage for at lave mig.",
        "Jeg er den foldede papirguirlande, som har en mus i navnet."
      ]},
      { "svar": "Klejner", "ledetraade": [
        "I Norge hedder en af mine slægtninge \"fattigmann\".",
        "I slang betyder mit navn penge.",
        "Jeg er måske den ældste af de danske julesmåkager.",
        "Man koger mig.",
        "Jeg er rombeformet med en slids i midten."
      ]},
      { "svar": "Julestjerne", "ledetraade": [
        "Aztekerne kaldte mig \"cuetlaxochitl\".",
        "Jeg er i familie med vortemælk og har en hvid saft.",
        "Jeg er lidt giftig for katte, men ikke så farlig, som mange tror.",
        "Jeg bliver kun rød, hvis nætterne er lange i flere uger.",
        "Jeg er en rød potteplante, som mange har i vinduet til jul."
      ]},
      { "svar": "Lucia-optog", "ledetraade": [
        "Jeg kommer fra Sverige.",
        "Det første af mig i Danmark var på Bispebjerg Hospital i 1944.",
        "Sangen, som hører til mig, handler egentlig om en havn i Napoli.",
        "Kvinden, jeg har navn efter, døde som martyr på Sicilien i år 304.",
        "Jeg er et optog med lys i skoler, kirker og på plejehjem."
      ]}
    ]}
  ]
};
