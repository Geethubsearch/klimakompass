/**
 * KlimaKompass München — i18n (Internationalization)
 * Supported languages: de (Deutsch) | en (English)
 */

export const TRANSLATIONS = {
  de: {
    /* ── Navbar ──────────────────────────────── */
    'nav.logo':        'KlimaKompass München',
    'nav.map.open':    '🗺️ Karte öffnen',
    'nav.map.close':   '✕ Karte schließen',

    /* ── Hero ────────────────────────────────── */
    'hero.badge':      '🌍 KlimaKompass München · SoSe 2026',
    'hero.title':      'München <span>nachhaltig</span><br>entdecken',
    'hero.subtitle':   'Finde kühle Oasen, klimafreundliche Routen und spannende Orte der Stadtentwicklung – zugeschnitten auf deinen persönlichen Reisestil.',
    'hero.btn.quiz':   'Quiz starten ↓',
    'hero.btn.map':    'Karte erkunden 🗺️',
    'hero.btn.saved':  'Gespeicherte Orte 📌',
    'hero.scroll':     'scrollen',

    /* ── Category cards ──────────────────────── */
    'cats.label':           'Entdecke München',
    'cats.title':           'Drei Wege durch die Stadt',
    'cats.desc':            'Je nach deinem Reisestil zeigen wir dir die passenden Orte – direkt auf der interaktiven Karte.',
    'cat.aktiv.title':      'Aktiv — Bewegung & Natur',
    'cat.aktiv.desc':       'Isar, Englischer Garten, Fahrradrouten — München für alle, die unterwegs sind.',
    'cat.aktiv.count':      '14 Orte',
    'cat.kulturell.title':  'Kulturell — Geschichte & Erleben',
    'cat.kulturell.desc':   'Marienplatz, Museen und urbane Geschichten — die Seele der Stadt entdecken.',
    'cat.kulturell.count':  '8 Orte',
    'cat.nach.title':       'Nachhaltig — Umwelt & Zukunft',
    'cat.nach.desc':        'Wasserversorgung, Renaturierung und grüne Infrastruktur — Münchens ökologische Zukunft.',
    'cat.nach.count':       '10 Orte',

    /* ── Quiz section header ─────────────────── */
    'quiz.label':   'Dein persönlicher Kompass',
    'quiz.title':   'Welcher Stadtentdecker bist du?',
    'quiz.desc':    '7 kurze Fragen – am Ende zeigen wir dir die Münchner Orte, die perfekt zu dir passen.',

    /* ── Quiz UI ─────────────────────────────── */
    'quiz.step':    'Frage {n} von {total}',
    'quiz.next':    'Weiter →',
    'quiz.submit':  'Auswerten ✓',

    /* ── Questions ───────────────────────────── */
    'q.F1':      'An einem freien Tag — wie oft verlässt du die Wohnung?',
    'q.F1.low':  'kaum / einmal',
    'q.F1.high': 'mehrmals täglich',
    'q.F2':      'Wie bewegst du dich am liebsten fort?',
    'q.F2.low':  'Auto / ÖPNV',
    'q.F2.high': 'Fahrrad / zu Fuß',
    'q.F3':      'Was ist dir bei einem Ausflug am wichtigsten?',
    'q.F3.low':  'Neues lernen / Geschichte',
    'q.F3.high': 'Bewegung / frische Luft',
    'q.F4':      'Wie wichtig ist dir Nachhaltigkeit im Alltag?',
    'q.F4.low':  'wenig wichtig',
    'q.F4.high': 'sehr wichtig',
    'q.F5':      'Bist du lieber alleine unterwegs oder in einer Gruppe?',
    'q.F5.low':  'alleine / zu zweit',
    'q.F5.high': 'in einer größeren Gruppe',
    'q.F6':      'Wie alt bist du?',
    'q.F6.low':  'unter 20',
    'q.F6.high': 'über 60',
    'q.F7':      'Welches Wetter motiviert dich am meisten für einen Ausflug?',
    'q.F7.low':  'egal / Regen kein Problem',
    'q.F7.high': 'nur bei Sonnenschein',

    /* ── Quiz result ─────────────────────────── */
    'result.title':        'Dein KlimaKompass-Typ',
    'result.places.title': 'Empfohlene Orte für dich',
    'result.routes.title': '🗺️ Wanderrouten für dich',
    'result.btn.map':      '🗺️ Meine Karte öffnen',
    'result.btn.restart':  'Quiz wiederholen',

    /* ── Categories (result + map) ───────────── */
    'cat.aktiv.label':   'Der Aktive',
    'cat.aktiv.badge':   'Bewegung & Natur',
    'cat.aktiv.result':  'Du liebst Bewegung, frische Luft und bist am liebsten draußen unterwegs. München bietet dir von der Isar bis zum Olympiapark alles, was das aktive Herz begehrt.',
    'cat.aktiv.acts':    'Englischer Garten,Isarrenaturierung,Bergbus,MVG Rad,Nymphenburger Schlosspark',
    'cat.kult.label':    'Der Kulturelle',
    'cat.kult.badge':    'Geschichte & Erleben',
    'cat.kult.result':   'Geschichte, Architektur und Stadtkultur — du tauchst gerne tief in die Seele eines Ortes ein und nimmst dir Zeit zum Entdecken und Verstehen.',
    'cat.kult.acts':     'Marienplatz,Paläontologisches Museum,Paulaner Brauerei,Museum Mensch und Natur,Botanischer Garten',
    'cat.nach.label':    'Der Nachhaltige',
    'cat.nach.badge':    'Umwelt & Zukunft',
    'cat.nach.result':   'Ökologie, Stadtentwicklung und die Frage, wie wir morgen leben — du interessierst dich für den ökologischen Fußabdruck deiner Handlungen und Orte.',
    'cat.nach.acts':     'Isarrenaturierung,Wasserversorgung Münchens,Museum Mensch und Natur,Botanischer Garten,MVG Rad',

    /* ── Routes (result cards) ───────────────── */
    'route.1.name': 'Odeonsplatz & Englischer Garten',
    'route.1.meta': '~8 km · ~2 h · Stadttour',
    'route.1.type': 'Stadttour',
    'route.1.desc': 'Vom Karlsplatz durch die Innenstadt, vorbei am Odeonsplatz und Hofgarten bis in den Englischen Garten – ein klassischer Stadtspaziergang mit grünen Highlights.',
    'route.2.name': 'Nymphenburg – Schloss Blutenburg',
    'route.2.meta': '~7 km · ~1.5 h · Parkrunde',
    'route.2.type': 'Parkrunde',
    'route.2.desc': 'Durch den Schlosspark Nymphenburg zum mittelalterlichen Schloss Blutenburg – viel Grün, Kanäle und Wasservögel abseits der Touristenströme.',
    'route.3.name': 'Grünwalder Forst – Kugler Alm',
    'route.3.meta': '~12 km · ~3 h · Waldwanderung',
    'route.3.type': 'Waldwanderung',
    'route.3.desc': 'Waldwanderung im Grünwalder Forst mit Wildschwein-Beobachtungspunkt, Walderlebniszentrum und Einkehr an der Kugler Alm – Natur pur südlich von München.',

    /* ── Map controls ────────────────────────── */
    'map.all':           'Alle',
    'map.aktiv':         '🏃 Aktiv',
    'map.kulturell':     '🏛️ Kulturell',
    'map.nachhaltig':    '🌱 Nachhaltig',
    'map.layer.title':   'Layer',
    'map.water':         'Trinkwasser',
    'map.districts':     'Stadtbezirke',
    'map.temp':          'Temperaturkarte',
    'map.temp.morning':  '🌅 Morgen',
    'map.temp.noon':     '☀️ Mittag',
    'map.temp.evening':  '🌆 Abend',
    'map.temp.opacity':  'Transparenz',
    'map.nearest':       '📍 Nächste Station',
    'map.nearest.clear': '✕ Standort löschen',
    'map.youarehere':    'Du bist hier',
    'map.nearest.error': 'Standort konnte nicht ermittelt werden.',
    'map.mvg':           'U-Bahn & Tram',
    'map.bus':           'Bus',
    'map.sbahn':         'S-Bahn-Netz',
    'map.peek':          'Karte',

    /* ── Map popups / detail ─────────────────── */
    'popup.details':       'Details öffnen →',
    'popup.water.label':   '💧 Trinkbrunnen',
    'popup.district.pfx':  '🏘️ Stadtbezirk',
    'popup.district.area': 'ha Fläche',
    'popup.route.pfx':     '🏃',
    'detail.prev':         '← Vorherige',
    'detail.next':         'Nächste →',
    'detail.fact.transit':     'Anfahrt',
    'detail.fact.activities':  'Aktivitäten',
    'detail.fact.climate':     'Klimabezug',
    'detail.fact.tip':         'Tipp',
    'detail.fact.more':        'Mehr Infos',
    'map.hitze':               'Hitzerouten',
    'hitze.shade':             'Beschattung',
    'detail.transit':          'Mit ÖPNV anfahren',
    'detail.visited':          'Ort speichern',
    'detail.visited.done':     'Gespeichert',
    'visited.title':           'Gespeicherte Orte',
    'visited.label':           'Für später gespeichert',
    'visited.empty':           'Noch keine gespeicherten Orte — öffne die Karte und speichere Orte über die Detailansicht.',

    /* ── Info section ────────────────────────── */
    'info.label':           'Warum das wichtig ist',
    'info.title':           'Tourismus trifft Klimaanpassung',
    'info.desc':            'München im Sommer – heiß, belebt, und voller versteckter kühler Orte. Wir machen sie sichtbar.',
    'info.heat.title':      'Urbane Hitze',
    'info.heat.text':       'Versiegelte Flächen wie der Marienplatz können im Sommer bis zu 8°C heißer sein als benachbarte Grünflächen.',
    'info.water.title':     'Kostenloses Trinkwasser',
    'info.water.text':      'München bietet zahlreiche öffentliche Trinkwasserbrunnen mit hochwertigem Alpenwasser – kostenlos und überall.',
    'info.mobility.title':  'Klimafreundlich unterwegs',
    'info.mobility.text':   'Mit Fahrrad und ÖPNV erreichst du alle Orte auf unserer Karte – ohne Auto, günstig und komfortabel.',
    'info.urban.title':     'Stadt im Wandel',
    'info.urban.text':      'Projekte wie Solar-City Riem zeigen, wie München aktiv an klimaresilienter Stadtentwicklung arbeitet.',

    /* ── Chat ───────────────────────────────── */
    'chat.label': 'KI-Assistent',
    'chat.title': 'Frag den KlimaKompass',
    'chat.desc':  'Unser KI-Assistent beantwortet deine Fragen rund um nachhaltigen Tourismus in München.',

    /* ── Footer ──────────────────────────────── */
    'footer.seminar':  'Seminar Berufsvorbereitung · SoSe 2026',
    'footer.mapdata':  'Kartendaten',
  },

  en: {
    /* ── Navbar ──────────────────────────────── */
    'nav.logo':       'Munich Climate Compass',
    'nav.map.open':   '🗺️ Open Map',
    'nav.map.close':  '✕ Close Map',

    /* ── Hero ────────────────────────────────── */
    'hero.badge':     '🌍 ClimateCompass Munich · Summer 2026',
    'hero.title':     'Discover Munich <span>sustainably</span>',
    'hero.subtitle':  'Find cool oases, climate-friendly routes and fascinating urban development sites – tailored to your personal travel style.',
    'hero.btn.quiz':  'Start Quiz ↓',
    'hero.btn.map':   'Explore Map 🗺️',
    'hero.btn.saved': 'Saved Places 📌',
    'hero.scroll':    'scroll',

    /* ── Category cards ──────────────────────── */
    'cats.label':          'Discover Munich',
    'cats.title':          'Three Ways Through the City',
    'cats.desc':           'Depending on your travel style, we show you the right places – directly on the interactive map.',
    'cat.aktiv.title':     'Active — Movement & Nature',
    'cat.aktiv.desc':      'Isar river, English Garden, cycling routes — Munich for those who love to be on the move.',
    'cat.aktiv.count':     '14 places',
    'cat.kulturell.title': 'Cultural — History & Experience',
    'cat.kulturell.desc':  'Marienplatz, museums and urban stories — discovering the soul of the city.',
    'cat.kulturell.count': '8 places',
    'cat.nach.title':      'Sustainable — Environment & Future',
    'cat.nach.desc':       'Water supply, river restoration and green infrastructure — Munich\'s ecological future.',
    'cat.nach.count':      '10 places',

    /* ── Quiz section header ─────────────────── */
    'quiz.label':  'Your Personal Compass',
    'quiz.title':  'What Kind of City Explorer Are You?',
    'quiz.desc':   '7 quick questions – at the end we show you the Munich places that suit you perfectly.',

    /* ── Quiz UI ─────────────────────────────── */
    'quiz.step':    'Question {n} of {total}',
    'quiz.next':    'Next →',
    'quiz.submit':  'Evaluate ✓',

    /* ── Questions ───────────────────────────── */
    'q.F1':      'On a day off — how often do you leave home?',
    'q.F1.low':  'rarely / once',
    'q.F1.high': 'multiple times a day',
    'q.F2':      'What is your preferred way of getting around?',
    'q.F2.low':  'Car / public transport',
    'q.F2.high': 'Bicycle / on foot',
    'q.F3':      'What matters most to you on a day trip?',
    'q.F3.low':  'Learning / history',
    'q.F3.high': 'Exercise / fresh air',
    'q.F4':      'How important is sustainability to you in everyday life?',
    'q.F4.low':  'not very important',
    'q.F4.high': 'very important',
    'q.F5':      'Do you prefer exploring alone or in a group?',
    'q.F5.low':  'alone / with one person',
    'q.F5.high': 'in a larger group',
    'q.F6':      'How old are you?',
    'q.F6.low':  'under 20',
    'q.F6.high': 'over 60',
    'q.F7':      'What weather motivates you most for a day out?',
    'q.F7.low':  'doesn\'t matter / rain is fine',
    'q.F7.high': 'sunny weather only',

    /* ── Quiz result ─────────────────────────── */
    'result.title':        'Your KlimaCompass Type',
    'result.places.title': 'Recommended Places for You',
    'result.routes.title': '🗺️ Walking Routes for You',
    'result.btn.map':      '🗺️ Open My Map',
    'result.btn.restart':  'Retake Quiz',

    /* ── Categories (result + map) ───────────── */
    'cat.aktiv.label':   'The Active One',
    'cat.aktiv.badge':   'Movement & Nature',
    'cat.aktiv.result':  'You love movement, fresh air and being outdoors. Munich offers everything from the Isar river to the Olympic Park for the active heart.',
    'cat.aktiv.acts':    'English Garden,Isar Renaturalization,Mountain Bus,MVG Bike,Nymphenburg Palace Park',
    'cat.kult.label':    'The Cultural One',
    'cat.kult.badge':    'History & Experience',
    'cat.kult.result':   'History, architecture and urban culture — you love diving deep into the soul of a place and taking time to discover and understand.',
    'cat.kult.acts':     'Marienplatz,Palaeontology Museum,Paulaner Brewery,Museum of Man and Nature,Botanical Garden',
    'cat.nach.label':    'The Sustainable One',
    'cat.nach.badge':    'Environment & Future',
    'cat.nach.result':   'Ecology, urban development and how we will live tomorrow — you care about the ecological footprint of your actions and the places you visit.',
    'cat.nach.acts':     'Isar Renaturalization,Munich Water Supply,Museum of Man and Nature,Botanical Garden,MVG Bike',

    /* ── Routes (result cards) ───────────────── */
    'route.1.name': 'Odeonsplatz & English Garden',
    'route.1.meta': '~8 km · ~2 h · City Walk',
    'route.1.type': 'City Walk',
    'route.1.desc': 'From Karlsplatz through the city centre, past Odeonsplatz and Hofgarten to the English Garden – a classic city walk with green highlights.',
    'route.2.name': 'Nymphenburg – Blutenburg Castle',
    'route.2.meta': '~7 km · ~1.5 h · Park Loop',
    'route.2.type': 'Park Loop',
    'route.2.desc': 'Through Nymphenburg Palace Park to the medieval Blutenburg Castle – lush greenery, canals and waterfowl away from the tourist crowds.',
    'route.3.name': 'Grünwald Forest – Kugler Alm',
    'route.3.meta': '~12 km · ~3 h · Forest Hike',
    'route.3.type': 'Forest Hike',
    'route.3.desc': 'Forest hike in Grünwalder Forst with a wild boar observation point, forest experience centre and a stop at Kugler Alm – pure nature south of Munich.',

    /* ── Map controls ────────────────────────── */
    'map.all':          'All',
    'map.aktiv':        '🏃 Active',
    'map.kulturell':    '🏛️ Cultural',
    'map.nachhaltig':   '🌱 Sustainable',
    'map.layer.title':  'Layers',
    'map.water':        'Drinking Water',
    'map.districts':    'City Districts',
    'map.temp':         'Temperature Map',
    'map.temp.morning': '🌅 Morning',
    'map.temp.noon':    '☀️ Noon',
    'map.temp.evening': '🌆 Evening',
    'map.temp.opacity': 'Opacity',
    'map.nearest':       '📍 Nearest Station',
    'map.nearest.clear': '✕ Clear location',
    'map.youarehere':    'You are here',
    'map.nearest.error': 'Could not determine your location.',
    'map.mvg':          'U-Bahn & Tram',
    'map.bus':          'Bus',
    'map.sbahn':        'S-Bahn Network',
    'map.peek':         'Map',

    /* ── Map popups / detail ─────────────────── */
    'popup.details':       'Open Details →',
    'popup.water.label':   '💧 Drinking Fountain',
    'popup.district.pfx':  '🏘️ City District',
    'popup.district.area': 'ha area',
    'popup.route.pfx':     '🏃',
    'detail.prev':         '← Previous',
    'detail.next':         'Next →',
    'detail.fact.transit':     'Getting there',
    'detail.fact.activities':  'Activities',
    'detail.fact.climate':     'Climate relevance',
    'detail.fact.tip':         'Tip',
    'detail.fact.more':        'More info',
    'map.hitze':               'Heat Routes',
    'hitze.shade':             'Shade',
    'detail.transit':          'Plan transit route',
    'detail.visited':          'Save place',
    'detail.visited.done':     'Saved',
    'visited.title':           'Saved Places',
    'visited.label':           'Saved for later',
    'visited.empty':           'No saved places yet — open the map and save places from the detail view.',

    /* ── Info section ────────────────────────── */
    'info.label':          'Why This Matters',
    'info.title':          'Tourism Meets Climate Adaptation',
    'info.desc':           'Munich in summer – hot, lively, and full of hidden cool spots. We make them visible.',
    'info.heat.title':     'Urban Heat',
    'info.heat.text':      'Paved surfaces like Marienplatz can be up to 8°C hotter in summer than neighboring green areas.',
    'info.water.title':    'Free Drinking Water',
    'info.water.text':     'Munich offers numerous public drinking fountains with high-quality alpine water – free and everywhere.',
    'info.mobility.title': 'Climate-Friendly Travel',
    'info.mobility.text':  'By bike and public transport you can reach all places on our map – without a car, affordably and comfortably.',
    'info.urban.title':    'A City in Transition',
    'info.urban.text':     'Projects like Solar-City Riem show how Munich is actively working on climate-resilient urban development.',

    /* ── Chat ───────────────────────────────── */
    'chat.label': 'AI Assistant',
    'chat.title': 'Ask KlimaKompass',
    'chat.desc':  'Our AI assistant answers your questions about sustainable tourism in Munich.',

    /* ── Footer ──────────────────────────────── */
    'footer.seminar':  'Professional Development Seminar · Summer 2026',
    'footer.mapdata':  'Map data',

    /* ── Station names (proper nouns that have English equivalents) ── */
    /* ── Station names (EN) ──────────────────────────────────────────── */
    'station.Isarrenaturierung.name':              'Isar Renaturalization',
    'station.Wasserversorgung.name':               'Water Supply Munich',
    'station.Fahrradstraße.name':                  'Cycling Streets',
    'station.Hauptbahnhof.name':                   'Central Station',
    'station.Englischer Garten.name':              'English Garden',
    'station.Alter Botanischer Garten.name':       'Old Botanical Garden',
    'station.Botanischer Garten Nymphenburg.name': 'Nymphenburg Botanical Garden',
    'station.Bergbus.name':                        'Mountain Bus',
    'station.Chinesischer Turm.name':              'Chinese Tower',
    'station.Japanisches Teehaus Kanshoan.name':   'Japanese Teahouse Kanshoan',
    'station.Paläontologisches Museum.name':       'Palaeontological Museum',
    'station.Museum Mensch und Natur.name':        'Museum of Man and Nature',
    'station.Ökologisches Bildungszentrum.name':   'Ecological Education Centre',
    'station.Walderlebniszentrum Grünwald.name':   'Grünwald Forest Experience Centre',
    'station.Schafherdenwanderung.name':           'Sheep Herd Walk',
    'station.Tramlinie 19.name':                   'Tram Line 19',
    'station.Flohmarkt Olympiapark.name':          'Olympic Park Flea Market',
    'station.Flohmarkt Kulturstrand.name':         'Kulturstrand Flea Market',
    'station.Nachtflohmarkt Pineapple Park.name':  'Pineapple Park Night Flea Market',
    'station.Kleinhesseloher See.name':            'Kleinhesseloher Lake',
    'station.Eisbachwelle.name':                   'Eisbach Wave',

    /* ── Station subtitles (typ) ─────────────────────────────────── */
    'station.Paulaner am Nockherberg.typ':      'Cultural',
    'station.Isarrenaturierung.typ':            'Nature',
    'station.Wasserversorgung.typ':             'Knowledge-Based',
    'station.Marienplatz.typ':                  'Cultural',
    'station.Englischer Garten.typ':            'Nature',
    'station.Nymphenburg.typ':                  'Nature, Cultural',
    'station.Botanischer Garten Nymphenburg.typ': 'Nature',
    'station.Alter Botanischer Garten.typ':     'Nature',
    'station.Hauptbahnhof.typ':                'Active',
    'station.Pasing.typ':                       'Active',
    'station.Fahrradstraße.typ':                'Active',

    /* ── Station descriptions (Beschr) ──────────────────────────── */
    'station.Paulaner am Nockherberg.Beschr':   'Circular economy and sustainable production concepts in the beverage industry; an example of resource-efficient processes and climate protection in business.',
    'station.Isarrenaturierung.Beschr':         'Renaturalized sections of the Isar river as an example of watercourse development, floodplain ecosystems, and urban climate adaptation through evaporative cooling and open green space.',
    'station.Wasserversorgung.Beschr':          "Munich's drinking water supply with a focus on infrastructure, fountain networks, and sustainable public services in times of climate change.",
    'station.Marienplatz.Beschr':               'Heavily sealed and thermally stressed square in the historic city center; simultaneously a high-traffic tourist hotspot and symbol of a "walkable city".',
    'station.Englischer Garten.Beschr':         'Large inner-city green space with high recreational value; a cooling green area with shade, evaporation, and important ecosystem services for the urban climate.',
    'station.Nymphenburg.Beschr':               'Palace and park complex with high tourist appeal; a combination of cultural heritage, green structures, and microclimatically effective open spaces.',
    'station.Botanischer Garten Nymphenburg.Beschr': 'Green infrastructure with high biodiversity; a cooling urban space and educational site on plant diversity, climate adaptation, and ecosystem services.',
    'station.Alter Botanischer Garten.Beschr':  'Green infrastructure with high biodiversity; a cooling urban space and educational site on plant diversity, climate adaptation, and ecosystem services.',
    'station.Hauptbahnhof.Beschr':             'Day trip destinations accessible via the MVG network, e.g. mountains and lakes, reachable by mountain bus and train; an example of climate-friendly leisure travel without a private car.',
    'station.Pasing.Beschr':                    'Day trip destinations accessible via the MVG network, e.g. mountains and lakes, reachable by mountain bus and train; an example of climate-friendly leisure travel without a private car.',
    'station.Fahrradstraße.Beschr':             'Sustainable mobility corridors as an alternative to car traffic; contributing to reduced traffic emissions and improved quality of stay.',

    /* ── New station descriptions ─────────────────────────────────────── */
    'station.Bergbus.Beschr':                   'Bus departing from Ostbahnhof-Friedenstraße, weekends and public holidays only.',
    'station.Deutsches Museum.Beschr':          'Hands-on exhibitions on technology & science; space travel and energy highlights.',
    'station.Müllersches Volksbad.Beschr':      "Opened in 1901, Munich's oldest public indoor pool; swimming in Art Nouveau surroundings as a sustainable inner-city leisure option.",
    'station.Viktualienmarkt.Beschr':           "Market trading since 1807; regional shopping with short supply chains – a prime example of sustainable consumption in the heart of the city.",
    'station.Tramlinie 19.Beschr':              "Sightseeing from your seat: one of Munich's most scenic tram routes connecting Pasing with Berg am Laim – a climate-friendly alternative to a bus tour with a standard MVV ticket.",
    'station.Milchhäusl.Beschr':               'Classic kiosk in the Englischer Garten with regional organic products; a break in the green with coffee and minimal packaging waste.',
    'station.Ökologisches Bildungszentrum.Beschr': 'Education for Sustainable Development centre since 2001; 6 ha of green space with biotopes – environmental education workshops and nature experiences for all ages.',
    'station.Walderlebniszentrum Grünwald.Beschr': 'Forest experience trails and nature stations in Forstenrieder Park; forest as a climate protection and water storage space – free entry.',
    'station.Flohmarkt Olympiapark.Beschr':     'Regular flea market at the Olympic Park; a gathering point for sustainable consumption through reuse rather than new production.',
    'station.Flohmarkt Kulturstrand.Beschr':    'Second-hand browsing at the Vater-Rhein fountain along the Isar; free entry, every 2nd Sunday.',
    'station.Nachtflohmarkt Pineapple Park.Beschr': 'Evening browsing with a special atmosphere; Fridays and Saturdays 5 pm–midnight – a sustainable alternative to conventional shopping.',
    'station.Bahnwärter Thiel.Beschr':          'Alternative cultural meeting point in the south of Munich; flea market, food stalls and club atmosphere – every other Sunday from 1 pm.',
    'station.Paläontologisches Museum.Beschr':  'Free entry; fossils and skeletons convey millions of years of Earth and climate history – rotating Fossil of the Month exhibit.',
    'station.Museum Mensch und Natur.Beschr':   'Natural history exhibitions with interactive stations; explores biodiversity and human-environment relationships – ideal on rainy or hot days.',
    'station.Kleinhesseloher See.Beschr':       '19th-century artificial lake (8.6 ha) in the Englischer Garten; local cooling through evaporation – rowing and pedal boats available.',
    'station.Eisbachwelle.Beschr':              'World-famous standing river wave in the heart of the city; open year-round – surfing and watching are free.',
    'station.Chinesischer Turm.Beschr':         "25 m pagoda tower built in 1790 in the Englischer Garten; beer garden with approx. 7,000 seats – one of Munich's most traditional.",
    'station.Japanisches Teehaus Kanshoan.Beschr': 'A gift for the 1972 Olympics; public tea ceremony on selected weekends – approx. €10 contribution, dates available online.',
    'station.Monopteros.Beschr':                'Rotunda temple (1833–37) by Leo von Klenze on an artificial hill; panoramic view across the Englischer Garten to the old city skyline.',
    'station.myRadl.Beschr':                    'City bike-sharing system with over 1,000 stations across the city; €1/30 min., day rate €9, e-bike €3/30 min.',
    'station.Schafherdenwanderung.Beschr':      'Traditional landscape management by a flock of sheep in the northern Englischer Garten; promotes biodiversity instead of mechanical mowing.',
  },
};

/* ── State ───────────────────────────────────────── */
let _lang = localStorage.getItem('klima_lang') || 'de';

/* ── Core functions ──────────────────────────────── */

export function t(key, vars = {}) {
  let str = TRANSLATIONS[_lang]?.[key] ?? TRANSLATIONS.de?.[key] ?? key;
  for (const [k, v] of Object.entries(vars)) str = str.replace(`{${k}}`, v);
  return str;
}

export function getLang() { return _lang; }

export function setLang(lang, force = false) {
  if (!force && lang === _lang) return;
  _lang = lang;
  localStorage.setItem('klima_lang', lang);
  applyTranslations();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function applyTranslations() {
  document.documentElement.lang = _lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
}

export function initLang() {
  // setTimeout 0: runs after all synchronous module code completes.
  // force=true: bypasses lang===_lang guard so a saved 'en' preference
  // is applied even when _lang was already initialized to 'en'.
  setTimeout(() => setLang(_lang, true), 0);
}
