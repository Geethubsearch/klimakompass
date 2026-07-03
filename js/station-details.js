/**
 * KlimaKompass München — Enriched station data (bilingual)
 *
 * Structure per entry:
 *   de:     German content  (required)
 *   en:     English content (optional — falls back to de if missing)
 *   rating: { stars: 0.0–5.0, count: number }
 *   link:   External URL for the "Mehr Infos / More Info" button
 *
 * Key = exact `name` value from climatewalk_stations.geojson.
 */
export const STATION_DETAILS = {

  'Isarrenaturierung': {
    image: 'assets/stations/isarrenaturierung.jpg',
    de: {
      erreichbarkeit: 'Bus 52 / X30, S7 Richtung Solln; mit dem Rad ab Marienplatz ca. 10 Min.',
      aktivitaeten:   'Spazieren & Radfahren entlang der Isar; Naturbeobachtung an Kiesbänken',
      klimabezug:     'Isar-Plan seit 1995: naturnahe Renaturierung statt Verbauung – kühlt die Stadt als wichtiger Kaltluftkorridor',
      tipp:           'Ideal an warmen Sommertagen; auf Hochwasser-Pegel und Strömung achten',
    },
    en: {
      erreichbarkeit: 'Bus 52 / X30, S7 towards Solln; by bike from Marienplatz approx. 10 min.',
      aktivitaeten:   'Walking & cycling along the Isar; nature observation at the gravel banks',
      klimabezug:     'Isar Plan since 1995: natural restoration instead of channelisation – cools the city as a vital cold-air corridor',
      tipp:           'Ideal on warm summer days; watch out for high water levels and strong currents',
    },
    rating: { stars: 4.5, count: 873 },
    link: 'https://www.muenchen.de/freizeit/diverse-orte/isar',
  },

  'Botanischer Garten Nymphenburg': {
    image: 'assets/stations/botanischer-garten.jpg',
    de: {
      erreichbarkeit: 'Tram 17 (Botanischer Garten), Bus 143 / 180; mit dem Rad ab Marienplatz ca. 40 Min.',
      aktivitaeten:   'Rundgang durch Freiland & Gewächshäuser; Themengärten zu verschiedenen Klimazonen',
      klimabezug:     '21,2 ha mit 16.240 Pflanzenarten; Forschungsstandort zu Klimawandelanpassung',
      tipp:           'Frühling / Frühsommer für Blütenpracht; im Winter freier Eintritt ins Freigelände',
    },
    en: {
      erreichbarkeit: 'Tram 17 (Botanischer Garten), Bus 143 / 180; by bike from Marienplatz approx. 40 min.',
      aktivitaeten:   'Tour through outdoor gardens & greenhouses; themed gardens covering different climate zones',
      klimabezug:     '21.2 ha with 16,240 plant species; research site for climate change adaptation',
      tipp:           'Spring / early summer for flowering plants; free outdoor admission in winter',
    },
    rating: { stars: 4.5, count: 7482 },
    link: 'https://botmuc.snsb.de/',
  },

  'Marienplatz': {
    image: 'assets/stations/marienplatz.jpg',
    de: {
      erreichbarkeit: 'U3 / U6 Marienplatz, alle S-Bahn-Linien (Direkthalt)',
      aktivitaeten:   'Rathaus & Glockenspiel (tägl. 11 Uhr, Sommer auch 12 + 17 Uhr); Viktualienmarkt direkt nebenan',
      klimabezug:     'Hitze-Hotspot durch starke Versiegelung – im Sommer bis 8 °C wärmer als nahe Grünflächen; Zentrum Münchens seit 1158',
      tipp:           'Morgens oder abends besuchen – mittags Hitze meiden und in den Alter Botanischen Garten (5 Min.) ausweichen',
    },
    en: {
      erreichbarkeit: 'U3 / U6 Marienplatz, all S-Bahn lines (direct stop)',
      aktivitaeten:   'Town hall & Glockenspiel (daily 11 am, summer also 12 pm + 5 pm); Viktualienmarkt market just around the corner',
      klimabezug:     'Urban heat hotspot due to heavy surface sealing – up to 8 °C warmer than nearby green spaces in summer; Munich\'s centre since 1158',
      tipp:           'Visit in the morning or evening – avoid midday heat and retreat to the Alter Botanischer Garten (5 min. walk)',
    },
    rating: { stars: 4.7, count: 44521 },
    link: 'https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/marienplatz',
  },

  'Englischer Garten': {
    image: 'assets/stations/englischer-garten.jpg',
    de: {
      erreichbarkeit: 'U3 / U6 Universität oder Münchner Freiheit; Bus 100 / 58 / 68; gut per Rad erreichbar',
      aktivitaeten:   'Spazieren, Radfahren, Picknick; Eisbach-Surfer beobachten; Baden im Eisbach (nur Geübte)',
      klimabezug:     'Einer der größten Stadtparks der Welt (1789, 3,7 km²); wichtiger Frischluftkorridor für die Innenstadt',
      tipp:           'Früh morgens oder spät abends für mehr Ruhe; im Hochsommer sehr belebt',
    },
    en: {
      erreichbarkeit: 'U3 / U6 Universität or Münchner Freiheit; Bus 100 / 58 / 68; easily reached by bike',
      aktivitaeten:   'Walking, cycling, picnicking; watch surfers at the Eisbach wave; swimming in the Eisbach (experienced swimmers only)',
      klimabezug:     'One of the world\'s largest urban parks (1789, 3.7 km²); vital fresh-air corridor for the city centre',
      tipp:           'Early mornings or late evenings for peace and quiet; very busy in midsummer',
    },
    rating: { stars: 4.7, count: 48312 },
    link: 'https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/englischer-garten',
  },

  'Nymphenburg': {
    image: 'assets/stations/nymphenburg.jpg',
    de: {
      erreichbarkeit: 'Tram 17 (Romanplatz oder Schloss Nymphenburg), Bus 51 / 151',
      aktivitaeten:   'Schlossbesichtigung & Museen; Spaziergänge durch 200 ha Park mit langen Kanälen und Alleen',
      klimabezug:     'Park ganzjährig frei zugänglich; eines der größten städtischen Kaltluftentstehungsgebiete Münchens',
      tipp:           'Früh am Morgen oder spät am Nachmittag kommen, um den Besucheransturm zu meiden',
    },
    en: {
      erreichbarkeit: 'Tram 17 (Romanplatz or Schloss Nymphenburg), Bus 51 / 151',
      aktivitaeten:   'Palace tour & museums; strolls through 200 ha of park with long canals and tree-lined avenues',
      klimabezug:     'Park open year-round, free of charge; one of Munich\'s largest urban cold-air formation areas',
      tipp:           'Arrive early morning or late afternoon to avoid the main tourist crowds',
    },
    rating: { stars: 4.7, count: 31847 },
    link: 'https://www.schloesser.bayern.de/deutsch/garten/objekte/ny_park.htm',
  },

  'Paulaner am Nockherberg': {
    image: 'assets/stations/paulaner-nockherberg.jpg',
    de: {
      erreichbarkeit: 'Bus 52 / 62 (Nockherstraße); mit dem Rad ab Marienplatz ca. 10 Min.',
      aktivitaeten:   'Bierprobe im Wirtshaus genießen; Nockherberg-Biergarten mit Blick über die Stadt',
      klimabezug:     'Brauerei seit 1634; eigene Abwasseraufbereitung & EMAS-Umweltzertifizierung als Nachhaltigkeitsstandard',
      tipp:           'Bierprobe-Brett ab ca. 8 €; unter der Woche entspannter als am Wochenende',
    },
    en: {
      erreichbarkeit: 'Bus 52 / 62 (Nockherstraße); by bike from Marienplatz approx. 10 min.',
      aktivitaeten:   'Enjoy a beer tasting at the tavern; Nockherberg beer garden with a panoramic view over the city',
      klimabezug:     'Brewery since 1634; own wastewater treatment & EMAS environmental certification as a sustainability benchmark',
      tipp:           'Beer tasting board from approx. €8; quieter on weekdays than at weekends',
    },
    rating: { stars: 4.3, count: 2643 },
    link: 'https://www.paulaner-gruppe.de/',
  },

  'Wasserversorgung': {
    image: 'assets/stations/wasserversorgung.jpg',
    de: {
      erreichbarkeit: 'Einstieg im Isarbereich oder Mangfalltal; S-Bahn / BOB ins Voralpenland',
      aktivitaeten:   'Wandern & Radfahren entlang der Trinkwasser-Leitungswege und Quellregionen',
      klimabezug:     'Versorgt 1,6 Mio. Menschen mit Alpenwasser; fließt ausschließlich im Gefälle – komplett ohne Pumpenergie',
      tipp:           'Frühling bis Herbst ideal; an heißen Tagen schattige Waldabschnitte bevorzugen',
    },
    en: {
      erreichbarkeit: 'Starting point in the Isar area or Mangfall valley; S-Bahn / BOB train into the Alpine foothills',
      aktivitaeten:   'Hiking & cycling along the drinking water pipeline routes and spring regions',
      klimabezug:     'Supplies 1.6 million people with Alpine spring water; flows entirely by gravity – no pumping energy required',
      tipp:           'Spring to autumn ideal; choose shaded forest sections on hot days',
    },
    rating: { stars: 4.2, count: 412 },
    link: 'https://www.swm.de/wasser/trinkwassergewinnung',
  },

  // ── New stations ────────────────────────────────────────────────────────

  'Bergbus': {
    image: 'assets/stations/bergbus.jpg',
    de: {
      erreichbarkeit: 'Ab Ostbahnhof-Friedenstraße; nur an Wochenenden und Feiertagen',
      aktivitaeten:   'Wandertouren z.B. Bayrischzeller Höhenweg (5 h) oder Breitenstein (4 h)',
      klimabezug:     'Spart ca. 180 t CO₂/Jahr durch rund 7.000 vermiedene Autofahrten – klimafreundliche Alpenausflüge ohne Auto',
      tipp:           'Nur für erfahrene Bergsteiger:innen; gutes Schuhwerk und Wetterbericht unbedingt prüfen',
    },
    en: {
      erreichbarkeit: 'From Ostbahnhof-Friedenstraße; weekends and public holidays only',
      aktivitaeten:   'Hiking routes e.g. Bayrischzeller Höhenweg (5 h) or Breitenstein (4 h)',
      klimabezug:     'Saves approx. 180 tonnes of CO₂/year by avoiding around 7,000 car journeys – car-free trips to the Alps',
      tipp:           'Experienced hikers only; always check footwear and weather forecast before heading out',
    },
    rating: { stars: 4.3, count: 178 },
    link: 'https://www.mvv-muenchen.de/vernetzte-mobilitaet/bergbus',
  },

  'Deutsches Museum': {
    image: 'assets/stations/deutsches-museum.jpg',
    de: {
      erreichbarkeit: 'S-Bahn Isartor, U1/U2 Fraunhoferstraße',
      aktivitaeten:   'Mitmach-Ausstellungen zu Technik & Wissenschaft; Bereiche Energie, Mobilität und Raumfahrt',
      klimabezug:     'Themen Energie, Mobilität und Ressourcen direkt klimarelevant – eines der größten Wissenschaftsmuseen der Welt',
      tipp:           'Eintritt ca. 16 €; früh kommen und 3–5 Stunden einplanen',
    },
    en: {
      erreichbarkeit: 'S-Bahn Isartor, U1/U2 Fraunhoferstraße',
      aktivitaeten:   'Hands-on exhibitions on technology & science; energy, mobility and space travel sections',
      klimabezug:     'Energy, mobility and resources exhibits directly address climate topics – one of the world\'s largest science museums',
      tipp:           'Entry approx. €16; arrive early and allow 3–5 hours',
    },
    rating: { stars: 4.5, count: 26131 },
    link: 'https://www.deutsches-museum.de/',
  },

  'Müllersches Volksbad': {
    image: 'assets/stations/müllersches-volksbad.jpg',
    de: {
      erreichbarkeit: 'S-Bahn Rosenheimer Platz + 10–15 Min. Fußweg; Tram/Bus Richtung Gasteig',
      aktivitaeten:   'Schwimmen im Jugendstil-Ambiente; Sauna und Schwitzbad',
      klimabezug:     'Eröffnet 1901 – ältestes öffentliches Hallenbad Münchens; nachhaltige innerstädtische Freizeitoption ohne Anfahrt',
      tipp:           'Früh oder unter der Woche ruhiger; Badesachen nicht vergessen',
    },
    en: {
      erreichbarkeit: 'S-Bahn Rosenheimer Platz + 10–15 min. walk; tram/bus towards Gasteig',
      aktivitaeten:   'Swimming in Art Nouveau surroundings; sauna and steam bath',
      klimabezug:     'Opened in 1901 – Munich\'s oldest public indoor pool; sustainable city leisure with no long commute',
      tipp:           'Quieter early in the day or on weekdays; don\'t forget your swimwear',
    },
    rating: { stars: 4.4, count: 2756 },
    link: 'https://www.swm.de/',
  },

  'Viktualienmarkt': {
    image: 'assets/stations/viktualienmarkt.jpg',
    de: {
      erreichbarkeit: 'U3/U6 + alle S-Bahnen Marienplatz, 2–5 Min. Fußweg',
      aktivitaeten:   'Durch Stände schlendern: Obst, Käse, Blumen, Spezialitäten; Brotzeit im Biergarten',
      klimabezug:     'Marktbetrieb seit 1807; regionale Produkte mit kurzen Lieferketten – nachhaltiger Konsum im Herzen der Stadt',
      tipp:           'Früh am Tag entspannter; Stofftasche oder Mehrwegbox mitbringen',
    },
    en: {
      erreichbarkeit: 'U3/U6 + all S-Bahn lines to Marienplatz, 2–5 min. walk',
      aktivitaeten:   'Browse the stalls: fruit, cheese, flowers, specialities; snack in the beer garden',
      klimabezug:     'Market trading since 1807; regional produce with short supply chains – sustainable shopping in the heart of the city',
      tipp:           'Less crowded early in the morning; bring a cloth bag or reusable container',
    },
    rating: { stars: 4.5, count: 13892 },
    link: 'https://www.muenchen.travel/',
  },

  'Tramlinie 19': {
    image: 'assets/stations/tramlinie-19.jpg',
    de: {
      erreichbarkeit: 'Einstieg an jeder Haltestelle der Linie (Pasing ↔ Berg am Laim); normales MVV-Ticket',
      aktivitaeten:   'Sightseeing im Sitzen durch die Innenstadt – Hop-on/Hop-off mit Einzelticket möglich',
      klimabezug:     'Klimafreundliche Alternative zur Bustour; eine der schönsten Tram-Routen Münchens',
      tipp:           'Außerhalb der Rushhour fahren und einen Fensterplatz sichern',
    },
    en: {
      erreichbarkeit: 'Board at any stop on the line (Pasing ↔ Berg am Laim); standard MVV ticket',
      aktivitaeten:   'Sightseeing from your seat through the city centre – hop on/off with a single ticket',
      klimabezug:     'Climate-friendly alternative to a bus tour; one of Munich\'s most scenic tram routes',
      tipp:           'Travel outside rush hour and grab a window seat',
    },
    rating: { stars: 4.4, count: 623 },
    link: 'https://www.muenchen.travel/',
  },

  'Milchhäusl': {
    image: 'assets/stations/milchhäusl.jpg',
    de: {
      erreichbarkeit: 'Im Englischen Garten, zu Fuß ab Haus der Kunst; U3/U6 Universität',
      aktivitaeten:   'Pause im Grünen mit Kaffee und Snack; Peoplewatching im Park',
      klimabezug:     'Klassischer Kiosk mit regionalen Bioprodukten; wenig Verpackungsmüll, direkter Grünraumbezug',
      tipp:           'Bei gutem Wetter; eigene Flasche oder Mehrwegbecher mitbringen',
    },
    en: {
      erreichbarkeit: 'In the Englischer Garten, walking distance from Haus der Kunst; U3/U6 Universität',
      aktivitaeten:   'Break in the green with coffee and a snack; people-watching in the park',
      klimabezug:     'Classic kiosk with regional organic products; minimal packaging waste and a direct green-space setting',
      tipp:           'Best on a fine day; bring your own bottle or reusable cup',
    },
    rating: { stars: 4.2, count: 318 },
    link: 'https://www.muenchen.de/',
  },

  'Ökologisches Bildungszentrum': {
    image: 'assets/stations/ökologisches-bildungszentrum.jpg',
    de: {
      erreichbarkeit: 'U4 Arabellapark + Bus/Tram bis Cosimabad',
      aktivitaeten:   'Umweltbildungs-Workshops & Vorträge; Naturerlebnisse im 6 ha Außengelände mit Biotopen',
      klimabezug:     'BNE-Zentrum seit 2001; Bildung für nachhaltige Entwicklung und direkte Naturerfahrung',
      tipp:           'Mo–Fr ca. 8–18 Uhr; Außengelände frei zugänglich',
    },
    en: {
      erreichbarkeit: 'U4 Arabellapark + bus/tram to Cosimabad',
      aktivitaeten:   'Environmental education workshops & talks; nature experiences in the 6 ha outdoor area with biotopes',
      klimabezug:     'Education for Sustainable Development centre since 2001; hands-on environmental learning',
      tipp:           'Mon–Fri approx. 8 am–6 pm; outdoor area freely accessible',
    },
    rating: { stars: 4.3, count: 187 },
    link: 'https://www.oebz.de/',
  },

  'Walderlebniszentrum Grünwald': {
    image: 'assets/stations/walderlebniszentrum.jpg',
    de: {
      erreichbarkeit: 'S-Bahn Höllriegelskreuth + Bus Richtung Grünwald',
      aktivitaeten:   'Walderlebnispfade & Naturstationen; Wildschweingehege beobachten',
      klimabezug:     'Kostenloser Eintritt; Wald als Klimaschutz- und Wasserspeicherraum – direkte Naturerfahrung',
      tipp:           'Frühjahr–Herbst ideal; nach Regen matschige Wege – Zeckenschutz mitnehmen',
    },
    en: {
      erreichbarkeit: 'S-Bahn Höllriegelskreuth + bus towards Grünwald',
      aktivitaeten:   'Forest experience trails & nature stations; wild boar enclosure',
      klimabezug:     'Free entry; forest as climate protection and water storage – direct nature experience',
      tipp:           'Best spring–autumn; muddy paths after rain – bring tick repellent',
    },
    rating: { stars: 4.5, count: 524 },
    link: 'https://www.aelf-ebersberg-grafing.bayern.de/',
  },

  'Flohmarkt Olympiapark': {
    image: 'assets/stations/flohmarkt-olympiapark.jpg',
    de: {
      erreichbarkeit: 'U3 Olympiazentrum',
      aktivitaeten:   'Second-Hand-Stöbern im Olympiapark-Ambiente; Kleidung, Bücher, Haushaltswaren',
      klimabezug:     'Regelmäßiger Treffpunkt für nachhaltigen Konsum durch Wiederverwertung statt Neuproduktion',
      tipp:           'Freitags & samstags; nicht bei Großevents im Olympiapark',
    },
    en: {
      erreichbarkeit: 'U3 Olympiazentrum',
      aktivitaeten:   'Second-hand browsing in the Olympic Park setting; clothes, books, household items',
      klimabezug:     'Regular meeting point for sustainable consumption – reuse over new production',
      tipp:           'Fridays & Saturdays; avoid during major events at the Olympic Park',
    },
    rating: { stars: 4.4, count: 2901 },
    link: 'https://www.brk-muenchen.de/',
  },

  'Flohmarkt Kulturstrand': {
    image: 'assets/stations/kulturstrand-flohmarkt.jpg',
    de: {
      erreichbarkeit: 'Tram Deutsches Museum',
      aktivitaeten:   'Second-Hand-Stöbern am Vater-Rhein-Brunnen an der Isar',
      klimabezug:     'Kostenloser Eintritt; nachhaltiger Konsum direkt an der renaturierten Isar',
      tipp:           'Jeden 2. Sonntag',
    },
    en: {
      erreichbarkeit: 'Tram to Deutsches Museum',
      aktivitaeten:   'Second-hand browsing at the Vater-Rhein fountain along the Isar',
      klimabezug:     'Free entry; sustainable consumption right on the renaturalised Isar riverbank',
      tipp:           'Every 2nd Sunday',
    },
    rating: { stars: 4.3, count: 476 },
    link: 'https://kulturstrand.org/',
  },

  'Nachtflohmarkt Pineapple Park': {
    image: 'assets/stations/nachtflohmarkt.jpg',
    de: {
      erreichbarkeit: 'S-Bahn Hirschgarten, Tram 16/17',
      aktivitaeten:   'Abendliches Second-Hand-Stöbern mit besonderer Atmosphäre',
      klimabezug:     'Nachhaltige Konsumkultur; Wiederverwertung statt Neuproduktion – am Abend',
      tipp:           'Freitags & samstags, 17–24 Uhr',
    },
    en: {
      erreichbarkeit: 'S-Bahn Hirschgarten, tram 16/17',
      aktivitaeten:   'Evening second-hand browsing with a special atmosphere',
      klimabezug:     'Sustainable consumer culture; reuse over new production – in the evening',
      tipp:           'Fridays & Saturdays, 5 pm–midnight',
    },
    rating: { stars: 4.3, count: 538 },
    link: 'https://midnightbazar.de/',
  },

  'Bahnwärter Thiel': {
    image: 'assets/stations/bahnwärter-thiel.png',
    de: {
      erreichbarkeit: 'Bus 132',
      aktivitaeten:   'Kulinarisches Angebot, Flohmarkt-Feeling und Disko-Atmosphäre; alternativer Kultur-Treffpunkt',
      klimabezug:     'Kreativwirtschaft und Wiedernutzung von Industriebrachen als nachhaltiges Stadtentwicklungskonzept',
      tipp:           'Sonntags ab 13 Uhr, alle 2 Wochen',
    },
    en: {
      erreichbarkeit: 'Bus 132',
      aktivitaeten:   'Food stalls, flea market vibes and club atmosphere; alternative cultural meeting point',
      klimabezug:     'Creative industries and reuse of brownfield sites as a sustainable urban development model',
      tipp:           'Sundays from 1 pm, every 2 weeks',
    },
    rating: { stars: 4.4, count: 1934 },
    link: 'https://www.krimsundkrams.com/',
  },

  'Paläontologisches Museum': {
    image: 'assets/stations/paläontologisches-museum.jpg',
    de: {
      erreichbarkeit: 'U2 Königsplatz oder Stiglmaierplatz + kurzer Fußweg',
      aktivitaeten:   'Fossilien & Skelette bestaunen; wechselndes Fossil des Monats',
      klimabezug:     'Kostenloser Eintritt; Fossilien vermitteln Erd- und Klimageschichte über Millionen von Jahren',
      tipp:           'Mo–Do 8–16 Uhr, Fr 8–14 Uhr; Wochenenden meist geschlossen',
    },
    en: {
      erreichbarkeit: 'U2 Königsplatz or Stiglmaierplatz + short walk',
      aktivitaeten:   'Marvel at fossils & skeletons; rotating Fossil of the Month exhibit',
      klimabezug:     'Free entry; fossils convey millions of years of Earth and climate history',
      tipp:           'Mon–Thu 8 am–4 pm, Fri 8 am–2 pm; usually closed at weekends',
    },
    rating: { stars: 4.4, count: 1487 },
    link: 'https://www.snsb.de/',
  },

  'Museum Mensch und Natur': {
    image: 'assets/stations/museum-mensch-natur.jpg',
    de: {
      erreichbarkeit: 'Tram 17 Schloss Nymphenburg, Bus 51/151',
      aktivitaeten:   'Naturkunde-Ausstellungen mit interaktiven Mitmach-Stationen',
      klimabezug:     'Vermittelt Biodiversität und Mensch-Umwelt-Beziehungen – ideal bei Regen oder Hitze',
      tipp:           'Di–Fr 9–17 Uhr, Sa/So 10–18 Uhr; günstig mit MVG-Ticket kombinierbar',
    },
    en: {
      erreichbarkeit: 'Tram 17 Schloss Nymphenburg, Bus 51/151',
      aktivitaeten:   'Natural history exhibitions with interactive hands-on stations',
      klimabezug:     'Explores biodiversity and human-environment relationships – great on rainy or hot days',
      tipp:           'Tue–Fri 9 am–5 pm, Sat/Sun 10 am–6 pm; easy to combine with MVG tram ticket',
    },
    rating: { stars: 4.5, count: 1823 },
    link: 'https://www.musmn.de/',
  },

  'Kleinhesseloher See': {
    image: 'assets/stations/kleinhesseloher-see.jpg',
    de: {
      erreichbarkeit: 'U3/U6 Münchner Freiheit + 10–15 Min. Fußweg; Bus 54/154',
      aktivitaeten:   'Spazieren & Picknick am Seeufer; Tret- und Ruderboote mieten',
      klimabezug:     'Künstlicher See aus dem 19. Jh. (8,6 ha); lokale Kühlung durch Verdunstung im Englischen Garten',
      tipp:           'Frühjahr bis Herbst; abends besonders stimmungsvoll',
    },
    en: {
      erreichbarkeit: 'U3/U6 Münchner Freiheit + 10–15 min. walk; Bus 54/154',
      aktivitaeten:   'Walking & picnicking by the lake; pedalo and rowing boat hire',
      klimabezug:     '19th-century artificial lake (8.6 ha); local cooling through evaporation in the Englischer Garten',
      tipp:           'Spring to autumn; especially atmospheric in the evening',
    },
    rating: { stars: 4.6, count: 3245 },
    link: 'https://de.wikipedia.org/wiki/Kleinhesseloher_See',
  },

  'Eisbachwelle': {
    image: 'assets/stations/eisbachwelle.jpg',
    de: {
      erreichbarkeit: 'Südrand Englischer Garten; Tram 16/17/18, U4/U5 Lehel',
      aktivitaeten:   'Surfer:innen beobachten (ganzjährig); für Geübte auch selbst surfen',
      klimabezug:     'Weltbekannte stehende Flusswelle mitten in der Stadt; natürliche Freizeitinfrastruktur ohne CO₂-Aufwand',
      tipp:           'Beste Sicht morgens oder abends; Ufer kann rutschig sein',
    },
    en: {
      erreichbarkeit: 'South edge of the Englischer Garten; tram 16/17/18, U4/U5 Lehel',
      aktivitaeten:   'Watch surfers year-round; experienced surfers can ride the wave themselves',
      klimabezug:     'World-famous standing river wave in the heart of the city; natural leisure infrastructure with zero carbon footprint',
      tipp:           'Best views morning or evening; riverbank can be slippery',
    },
    rating: { stars: 4.7, count: 14523 },
    link: 'https://www.muenchen.de/',
  },

  'Chinesischer Turm': {
    image: 'assets/stations/chinesischer-turm.jpg',
    de: {
      erreichbarkeit: 'Bus 54/154; U3/U6 Universität oder Giselastraße',
      aktivitaeten:   'Biergarten besuchen (ca. 7.000 Sitzplätze); 25 m hohen Pagodenbau bestaunen',
      klimabezug:     'Pagodenbau erstmals 1790; traditioneller Biergarten unter alten Kastanien – Grünraum und Stadtkultur vereint',
      tipp:           'Unter der Woche oder vormittags ruhiger als abends und am Wochenende',
    },
    en: {
      erreichbarkeit: 'Bus 54/154; U3/U6 Universität or Giselastraße',
      aktivitaeten:   'Visit the beer garden (approx. 7,000 seats); admire the 25 m pagoda tower',
      klimabezug:     'Pagoda first built in 1790; traditional beer garden under old chestnut trees – green space and city culture combined',
      tipp:           'Quieter on weekdays or in the morning than in the evenings and at weekends',
    },
    rating: { stars: 4.5, count: 11234 },
    link: 'https://www.muenchen.de/',
  },

  'Japanisches Teehaus Kanshoan': {
    image: 'assets/stations/japanisches-teehaus.jpg',
    de: {
      erreichbarkeit: 'Nähe Haus der Kunst; Tram/Bus + kurzer Fußweg durch den Englischen Garten',
      aktivitaeten:   'Öffentliche Teezeremonie erleben (ca. 1 h, Matcha + Süßigkeit)',
      klimabezug:     'Geschenk der Stadt Sapporo zur Olympia 1972; Kulturaustausch und Entschleunigung als nachhaltiges Tourismuserlebnis',
      tipp:           'Termine nur an ausgewählten Wochenenden – vorab online checken; ca. 10 € Unkostenbeitrag',
    },
    en: {
      erreichbarkeit: 'Near Haus der Kunst; tram/bus + short walk through the Englischer Garten',
      aktivitaeten:   'Experience a public tea ceremony (approx. 1 h, matcha + sweet)',
      klimabezug:     'Gift from Sapporo for the 1972 Olympics; cultural exchange and slow tourism as a sustainable experience',
      tipp:           'Sessions on selected weekends only – check dates online in advance; approx. €10 contribution',
    },
    rating: { stars: 4.3, count: 1187 },
    link: 'https://www.schloesser.bayern.de/',
  },

  'Monopteros': {
    image: 'assets/stations/monopterus.jpg',
    de: {
      erreichbarkeit: 'U3/U6 Universität + 15–20 Min. Fußweg; gut per Rad erreichbar',
      aktivitaeten:   'Panoramablick über den Englischen Garten bis zur Altstadtsilhouette; Picknick beim Sonnenuntergang',
      klimabezug:     '16 m Rundtempel (1833–37) auf künstlichem Hügel von Leo von Klenze; Aussichtspunkt im kühlenden Grünraum',
      tipp:           'Morgens oder unter der Woche ruhiger; bei Nässe Stufen rutschig',
    },
    en: {
      erreichbarkeit: 'U3/U6 Universität + 15–20 min. walk; easily reached by bike',
      aktivitaeten:   'Panoramic view across the Englischer Garten to the old city skyline; picnic at sunset',
      klimabezug:     '16 m rotunda temple (1833–37) on an artificial hill by Leo von Klenze; viewpoint in a cooling green space',
      tipp:           'Quieter in the mornings or on weekdays; steps slippery when wet',
    },
    rating: { stars: 4.7, count: 7834 },
    link: 'https://www.muenchen.de/',
  },

  'myRadl': {
    image: 'assets/stations/mvg-rad.jpg',
    de: {
      erreichbarkeit: 'Stationen im gesamten Stadtgebiet; App-Registrierung (MVG more) nötig',
      aktivitaeten:   'Flexible Stadterkundung; spontan zwischen Isar, Parks und Sehenswürdigkeiten',
      klimabezug:     'Über 1.000 Stationen und 6.700 Räder geplant; ergänzt den ÖPNV nachhaltig und ersetzt Kurzstrecken-PKW',
      tipp:           '1 €/30 Min. (Tagestarif 9 €); E-Bike 3 €/30 Min. – erste 20 Min. kostenlos',
    },
    en: {
      erreichbarkeit: 'Stations across the entire city; app registration (MVG more) required',
      aktivitaeten:   'Flexible city exploration; spontaneous trips between the Isar, parks and sights',
      klimabezug:     'Over 1,000 stations and 6,700 bikes planned; sustainably supplements public transport and replaces short car trips',
      tipp:           '€1/30 min. (day rate €9); e-bike €3/30 min. – first 20 min. free',
    },
    rating: { stars: 4.3, count: 124 },
    link: 'https://www.myradl.de/de/',
  },

  'Schafherdenwanderung': {
    image: 'assets/stations/schafwanderung.jpg',
    de: {
      erreichbarkeit: 'U6 Alte Heide oder Studentenstadt + 10–20 Min. Fußweg',
      aktivitaeten:   'Schafherde beim Grasen beobachten; ruhiger Spaziergang im Nordteil des Englischen Gartens',
      klimabezug:     'Traditionelle Landschaftspflege statt Maschineneinsatz; fördert Biodiversität und pflegt die Wiesen naturnah',
      tipp:           'Abstand halten, nicht füttern, Hunde anleinen',
    },
    en: {
      erreichbarkeit: 'U6 Alte Heide or Studentenstadt + 10–20 min. walk',
      aktivitaeten:   'Watch the sheep grazing; peaceful walk in the northern section of the Englischer Garten',
      klimabezug:     'Traditional landscape management instead of machinery; promotes biodiversity and maintains meadows naturally',
      tipp:           'Keep your distance, don\'t feed the animals, keep dogs on a lead',
    },
    rating: { stars: 4.6, count: 287 },
    link: 'https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/englischer-garten',
  },

};

/**
 * Returns the details for a station in the given language.
 * Falls back to German if no English translation exists.
 */
export function getStationDetails(name, lang) {
  const entry = STATION_DETAILS[name];
  if (!entry) return null;
  const content = (lang === 'en' && entry.en) ? entry.en : entry.de;
  return { ...content, link: entry.link, image: entry.image || null, rating: entry.rating || null };
}
