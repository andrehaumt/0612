/* =========================================================================
   SCHNITZELJAGD · ALLE INHALTE STEHEN HIER
   -------------------------------------------------------------------------
   Nur diese Datei anpassen. Texte zwischen "..." ändern.
   loesung:  erlaubte Antworten, mit | getrennt. Groß/klein, Leerzeichen
             und ä/ae sind egal. "Adler Hof" zählt also auch für "adlerhof".
   tipps:    werden nacheinander freigeschaltet, wenn sie hängt.
   aktiv:    false = Stopp wird übersprungen (z. B. Escape Room ODER Eislaufen)
   ========================================================================= */
window.CONFIG = {
  namen: { sie: "Schatz", er: "André" },
  titel: "Am 06.12 habe ich mein Glück gefunden, danke Amor<2",
  begruessung: "Heute feiern wir das. Ich hab einen ganzen Tag für uns geplant, aber wohin es geht, musst du selbst herausfinden.",

  /* ---------- START: ZAHLENSUCHE IN DER WOHNUNG (schon am Abend vorher) ----------
     Sie bekommt immer nur EINEN Hinweis. Wenn sie den Zettel gefunden hat,
     tippt sie die Ziffer ein, dann kommt der nächste Hinweis.
     Auf die Zettel schreibst du NUR die Ziffer, keine Nummer/Reihenfolge.
     Die Ziffern kommen absichtlich durcheinander (1, 6, 2, 0), den Code 0612
     muss sie selbst zusammensetzen. */
  wohnung: {
    aktiv: true,
    titel: "Bevor es morgen losgeht",
    text: "Morgen ist ein besonderer Tag, und wohin es zum Frühstück geht, darfst du schon heute herausfinden. Aber erst musst du Zahlen finden. Ich verrate dir immer nur, wo die nächste wartet.",
    ps: "P.S. Achte GENAU auf die Wortwahl.",   // steht unter jedem Hinweis. Leer lassen = aus
    zettel: [
      { ziffer: "1",
        hinweis: "Die erste Zahl versteckt sich in jemandem, der erst wach wird, wenn das Licht ausgeht. Tagsüber sitzt er ganz still da und hofft, dass ihn keiner bemerkt." },
      { ziffer: "6",   // La Roche-Posay Photobooth-Foto aus Korea
        hinweis: "Die nächste Zahl wartet bei einer Erinnerung aus Korea. Es gab Pflege geschenkt, und am Ende haben wir alle zusammen für die Kamera gelächelt." },
      { ziffer: "2",
        hinweis: "Diese Zahl steckt in etwas, das ich seit drei Monaten habe, aber noch kein einziges Mal getragen habe. Vielleicht ist morgen endlich der Tag dafür?" },
      { ziffer: "0",
        hinweis: "Die letzte Zahl liegt bei dem, wofür wir einmal Tag und Nacht durchgemacht haben." }
    ],
    codeText: "Du hast alle Zahlen! Jetzt musst du selbst herausfinden, was der Code ist, hehe.",
    code: "0612",
    codeTipps: ["Die Zahlen sind ein Datum.", "Schau nochmal auf die Startseite."],
    danach: "",   // leer = nach dem Code direkt zum Adlerhof-Rätsel
  },

  /* ---------- PLAN-AUSWAHL ----------
     Erscheint vor Stopp Nummer "vorStopp" (2 = nach dem Frühstück).
     Plan 1: Escape Room + Eislaufen. Plan 2: nur Eislaufen.
     Die Texte verraten absichtlich nichts. Du entscheidest, sie tippt. */
  wahl: {
    vorStopp: 2,
    titel: "Wie geht's weiter?",
    text: "Je nachdem, wie der Tag läuft, gibt es zwei Pläne. André sagt dir, welchen du drücken sollst.",
    optionen: [
      { plan: 1, label: "Plan 1", text: "Das große Abenteuer" },
      { plan: 2, label: "Plan 2", text: "Die gemütliche Variante" }
    ]
  },

  /* ---------- DIE STOPPS ---------- */
  stopps: [
    {
      titel: "Frühstück", uhrzeit: "9:30",
      ort: "Adlerhof", adresse: "Wien", karte: "Adlerhof Wien",
      raetsel: "¿Te acuerdas de mi bandera? Auf ihr sitzt ein Vogel auf einem Kaktus, eine Schlange im Schnabel. Die Azteken sind ihm gefolgt, bis sie ihr Zuhause gefunden haben. Heute folgst du ihm auch: Unser Frühstück wartet in seinem Hof.",
      tipps: ["Wie heißt águila auf Deutsch?", "Vogel + Hof. Ein Wort."],
      loesung: "adlerhof",
      aktiv: true
    },
    {
      titel: "Escape Room", uhrzeit: "12:00",
      nurPlan: 1,                       // kommt nur bei Plan 1
      ort: "Escape Room auf der MaHü", adresse: "Mariahilfer Straße, Wien", karte: "Escape Room Mariahilfer Straße Wien",
      raetsel: "Unser nächstes Ziel liegt auf der längsten Einkaufsstraße der Stadt, die alle nur bei ihrem Spitznamen nennen. Aber wir gehen nicht shoppen: Dort sperrt uns jemand ein, und wir haben 60 Minuten, um wieder rauszukommen. Zuhause hast du ja schon geübt.",
      tipps: ["Der Spitzname klingt ein bisschen wie ein Huhn: Ma...", "Raus aus dem Raum, auf Englisch."],
      loesung: "escape room|escaperoom|escape|mahue|mahu|mariahilfer strasse|mariahilferstrasse",
      aktiv: true
    },
    {
      titel: "Eislaufen", uhrzeit: "14:00",
      ort: "Wiener Eislaufverein", adresse: "Am Heumarkt, 1030 Wien", karte: "Wiener Eislaufverein",
      raetsel: "Es gibt etwas, das wir dieses Jahr noch kein einziges Mal zusammen gemacht haben. Heute ändern wir das! Leider sind die Buchstaben ein bisschen durcheinandergeraten, und Deutsch sind sie auch nicht. Tipp sie in der richtigen Reihenfolge an.",
      buchstaben: "SKIGNCATIE",          // Buchstabensalat zum Antippen. Leer lassen = aus
      tipps: ["You need skates and gloves for it.", "It starts with ICE ..."],
      loesung: "iceskating|ice skating",
      aktiv: true
    },
    {
      titel: "Weihnachtsmarkt", uhrzeit: "16:30",
      ort: "Weihnachtsmarkt am Heumarkt", adresse: "Am Heumarkt, 1030 Wien", karte: "Heumarkt Wien",
      raetsel: "Früher wurde hier Futter für Pferde verkauft. Heute gibt es Punsch, Maroni und Lichter. Und du musst nicht mal weit gehen.",
      tipps: ["Was fressen Pferde im Winter?", "Heu + Markt"],
      loesung: "heumarkt|weihnachtsmarkt|christkindlmarkt",
      aktiv: true
    },
    {
      titel: "Die Geschenke", uhrzeit: "19:00",
      ort: "Zuhause", adresse: "", karte: "",
      raetsel: "Der letzte Ort ist der gemütlichste. Da, wo der Tag heute angefangen hat, wartet noch etwas auf dich, das duftet.",
      tipps: ["Wo hast du heute die Zettel gesucht?", "Nach Hause!"],
      loesung: "zuhause|daheim|heim|nach hause|wohnung|home|casa",
      final: true,
      aktiv: true
    }
  ],

  schlussTitel: "Feliz aniversario mi Ninita",
  schlussZeichen: "<2",
  schlussText: "Du hast alles gefunden. Danke für dieses Jahr. Ich liebe dich."
};
