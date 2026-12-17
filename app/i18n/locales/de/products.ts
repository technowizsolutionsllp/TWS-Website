import type { ProductsMessages } from '../../types';

export const productsText: ProductsMessages = {
  nodupe: {
    category: 'Bereinigung doppelter Dateien',
    platform: 'Windows-Desktop',
    seoTitle: 'NoDupe: Duplikate-Finder für Windows',
    seoDescription:
      'NoDupe findet doppelte und ähnliche Dateien unter Windows, führt Ordner mit einem Plan zusammen, den Sie vorab prüfen, und räumt mit Papierkorb und Rückgängig-Netz auf. Kostenlos testen.',
    headline: 'Doppelte Dateien finden, ohne das Aufräumen zum Ratespiel zu machen.',
    shortPitch:
      'NoDupe findet exakte Duplikate, ähnliche Dateien und bearbeitete Fotos und hilft Ihnen beim Aufräumen oder beim Zusammenführen von Ordnern, mit einem Plan, den Sie vorher prüfen.',
    moat: {
      title: 'Duplikate finden, Ähnliches vergleichen, mit Prüfung aufräumen.',
      detail:
        'NoDupe ist für Menschen gebaut, die mehr brauchen als eine Liste gleicher Dateinamen. Es findet byteidentische Duplikate, erkennt ähnliche Medien und Dokumente, erklärt, warum eine Datei zum Behalten empfohlen wird, und hält Löschentscheidungen nachvollziehbar.',
      proofLabel: 'Exakte, ähnliche und tiefe Erkennung',
    },
    metrics: [
      { label: 'Erkennungsmodi', value: 'Exakt, Ähnlich, Tief' },
      { label: 'Ideal für', value: 'Fotos, Medien, Dokumente, Backups' },
      { label: 'Aufräummodell', value: 'Erst prüfen, bei Bedarf wiederherstellen' },
    ],
    highlights: [
      'Byteidentische Duplikate im Modus „Exakt“ schnell finden und mit „Ähnlich“ und „Tief“ weiter vordringen',
      'Ähnliche und bearbeitete Fotos, neu codierte Audio- und Videodateien und Dokumente mit gleichem Inhalt erkennen',
      'Unübersichtliche Backups mit „Ordner zusammenführen“ und einem vorab geprüften Plan in einer Bibliothek vereinen',
      'Vorschauen, Dateidetails und Empfehlungen zum Behalten mit Begründung vor dem Aufräumen prüfen',
      'Fotos, Videos, Musik, Dokumente, ZIP-Archive, Datenmüll und leere Ordner bereinigen',
      'Mit Papierkorb, optionalem Guaranteed Undo, Verlauf und Audit-Protokollen sicherer aufräumen',
    ],
    workflow: [
      {
        title: 'Scan-Tiefe wählen',
        detail:
          'Nutzen Sie „Exakt“ für die schnellste Duplikatprüfung, „Ähnlich“ für Fotos, Audio und Dokumente oder „Tief“, wenn die Bibliothek die sorgfältigste Analyse braucht.',
      },
      {
        title: 'Ergebnisse prüfen',
        detail:
          'NoDupe gruppiert Duplikate und ähnliche Dateien, zeigt Vorschauen, erklärt die Erkennungsmethode und empfiehlt, was Sie behalten sollten.',
      },
      {
        title: 'Mit Sicherheitsnetz aufräumen',
        detail:
          'Dateien landen standardmäßig im Papierkorb. Für riskantere Aufräumaktionen gibt es optional Guaranteed Undo, und den Verlauf können Sie später einsehen.',
      },
    ],
    proof: [
      'Der Modus „Exakt“ vergleicht ganze Dateien und erkennt so Dateien, die wirklich identisch sind.',
      'Der Modus „Ähnlich“ ergänzt den Abgleich von Bildern, Audio und Dokumentinhalten für Dateien mit geändertem Format, geänderter Größe oder Kodierung.',
      'Der Modus „Tief“ ergänzt Videobild-Ähnlichkeit, die Erkennung bearbeiteter Dokumente, gedrehte, gespiegelte, zugeschnittene oder begradigte Fotos, eine großzügigere Prüfung naher Duplikate und eine optionale Foto-Qualitätsprüfung.',
      'Bearbeitete Fotos werden als gedreht, gespiegelt, zugeschnitten, geneigt oder weiter gekennzeichnet und nie automatisch zum Löschen ausgewählt.',
      'Empfehlungen zum Behalten werden mit konkreten Gründen erklärt, etwa bessere Auflösung, saubererer Dateiname, größere Datei, älteres Datum oder Pfadreihenfolge.',
      'Aufgeräumt wird standardmäßig über den Papierkorb, optional mit VSS-basiertem Guaranteed Undo, gespeichertem Verlauf, Absturzdiagnose und lokalen Aktionsprotokollen.',
      'Für den geschäftlichen Einsatz sind exportierbare Audit-Protokolle zu Lösch- und Wiederherstellungsaktionen möglich.',
    ],
    audience: [
      'Privatnutzer, die alte Laufwerke und Handy-Importe zusammenführen',
      'Kreative, die Foto-, Video- und Audiobibliotheken aufräumen',
      'Kleine Teams, die nachvollziehbares Aufräumen und Audit-Exporte brauchen',
    ],
    page: {
      eyebrow: 'NoDupe für sichereres Aufräumen von Dateien',
      promise:
        'NoDupe ist in erster Linie ein Duplikate-Finder. Zusätzlich bietet es einen tieferen Weg, ähnliche Fotos, neu codierte Medien, bearbeitete Dokumente, Archive und Backup-Ordner zu untersuchen, wenn exakter Abgleich nicht reicht.',
      marketTitle:
        'Das Aufräumen von Duplikaten beginnt bei exakten Treffern, aber echte Dateibestände sind unordentlicher.',
      marketCopy:
        'Selten gibt es einen einzigen sauberen Ordner mit offensichtlichen Kopien. Stattdessen gibt es alte Laufwerke, Handy-Importe, exportierte Alben, umbenannte Dokumente, neu codierte Videos, ZIP-Archive und Backup-Ordner mit unklarer Herkunft. NoDupe erledigt zuerst die klassische Duplikatsuche und bietet dann stärkere Prüfwerkzeuge für Dateien, die mehr Urteilsvermögen brauchen.',
      advantageTitle: 'NoDupe ist darauf ausgelegt, besser zu finden und besser zu behalten.',
      advantageCopy:
        'Die Modi „Exakt“, „Ähnlich“ und „Tief“ nutzen dieselbe Scan-Pipeline und dieselben Caches, sodass Sie schnell starten und bei Bedarf tiefer gehen können. Die App erklärt, was sie gefunden hat, warum eine Datei zum Behalten empfohlen wird und wo die Analyse durch Dateiformat oder Rechnerunterstützung eingeschränkt war.',
      individualUse: {
        title: 'Für den privaten Speicher',
        intro:
          'NoDupe hilft, alltäglichen Dateiballast zu beseitigen, ohne die Fotos, Videos, Musik, Dokumente und Backups zu verlieren, die Ihnen wirklich wichtig sind.',
        points: [
          'Exakte doppelte Downloads, kopierte Ordner und wiederholte Mediendateien finden.',
          'Ähnliche Fotos oder Dokumente erkennen, die nicht byteidentisch sind.',
          'Dateien in der Vorschau ansehen, Details vergleichen und vor dem Aufräumen entscheiden, was bleibt.',
        ],
      },
      businessUse: {
        title: 'Für geschäftliche Dateibestände',
        intro:
          'NoDupe gibt Teams eine kontrolliertere Möglichkeit, Projektordner, Kundenübergaben, Laufwerksfreigaben, archivierte Arbeit und mehrfache Backups zu prüfen.',
        points: [
          'Mit „Ordner zusammenführen“ eine Bibliothek an einem Ziel vereinen, mit einem Plan, den Sie prüfen, bevor etwas kopiert oder entfernt wird.',
          'Sehen, was bereits sicher ist, was kopiert werden muss und was vor der Aktion eine Entscheidung braucht.',
          'Lokalen Verlauf, Wiederherstellungswege und Audit-Exporte nutzen, wenn das Aufräumen dokumentiert werden muss.',
        ],
      },
      comparison: [
        {
          title: 'Beginnt mit echter Duplikatbereinigung',
          detail:
            'Der Modus „Exakt“ ist für die Kernaufgabe gebaut: wirklich identische Dateien finden und helfen, überflüssige Kopien zu entfernen.',
        },
        {
          title: 'Geht tiefer, wenn „exakt“ nicht reicht',
          detail:
            '„Ähnlich“ hilft bei verkleinerten Bildern, neu codiertem Audio und Dokumenten mit gleichem Inhalt. „Tief“ ergänzt Videobild-Treffer, bearbeitete Dokumentversionen sowie gedrehte, gespiegelte oder zugeschnittene Fotos.',
        },
        {
          title: 'Macht Sicherheit zum Teil des Produkts',
          detail:
            'NoDupe verbindet Erkennung mit Vorschauen, Gründen zum Behalten, geschützten Abläufen, Papierkorb-Bereinigung, optionalem Guaranteed Undo und auditfreundlichen Protokollen.',
        },
      ],
      coverage: [
        {
          title: 'Exakte doppelte Dateien',
          detail:
            'Schnelle Duplikaterkennung über Dateigröße, Teilprüfungen und Hashes ganzer Dateien.',
        },
        {
          title: 'Ähnliche Fotos und Medien',
          detail:
            '„Ähnlich“ prüft Bilder und Audio, die verkleinert, umbenannt oder neu codiert sein können. „Tief“ ergänzt Videoclips und Fotos, die gedreht, gespiegelt, zugeschnitten oder begradigt wurden.',
        },
        {
          title: 'Dokumente und Revisionen',
          detail:
            'Abgleich von Dokumentinhalten in PDFs, Office-Dateien und Textformaten sowie tiefere Analyse bearbeiteter Versionen.',
        },
        {
          title: 'Archive, Datenmüll und Abläufe',
          detail:
            'Duplikatsuche in ZIP-Archiven, Bereinigung von Datenmüll und leeren Ordnern, Explorer-Kontextmenü, geplante Scans, Cloud-synchronisierte Ordner und „Ordner zusammenführen“.',
        },
      ],
      scanModes: {
        title: 'Drei Blickwinkel auf dasselbe Dateichaos',
        intro:
          'NoDupe beginnt mit der klassischen Duplikatbereinigung und geht nur dann tiefer, wenn die Dateien mehr Prüfung verdienen.',
        modes: [
          {
            name: 'Exakt',
            label: 'Schnelle Duplikatbereinigung',
            detail:
              'Dateien finden, die wirklich identisch sind. Ideal für Downloads, kopierte Ordner, wiederholte Exporte und offensichtliche Speicherverschwendung.',
          },
          {
            name: 'Ähnlich',
            label: 'Alltägliche Prüfung naher Treffer',
            detail:
              'Ähnliche Fotos, Dokumente mit gleichem Inhalt und neu codiertes Audio untersuchen, wenn sich die Datei geändert hat, der Inhalt aber derselbe sein kann.',
          },
          {
            name: 'Tief',
            label: 'Explorative Analyse',
            detail:
              'Weiter gehen mit Videobild-Ähnlichkeit, bearbeiteten Dokumentversionen und Fotos, die gedreht, gespiegelt oder zugeschnitten wurden. Die optionale Foto-Qualitätsprüfung hilft, das beste Foto zum Behalten zu wählen.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Loslegen',
        title: 'Kostenlos testen, dann eine Lizenz wählen',
        copy:
          'NoDupe startet mit einer kostenlosen Testphase mit Scans in jedem Modus. Um weiter zu scannen, kaufen Sie eine Lizenz auf technowizsolutions.com. Die Microsoft-Store-Version ist kostenlos installierbar, und die Lizenz hält sie nach der Testphase am Laufen.',
        points: [
          'Die Testphase umfasst fünf Scans im Modus „Exakt“, drei im Modus „Ähnlich“ und einen im Modus „Tief“. Beim ersten Scan werden Name und E-Mail-Adresse einmalig abgefragt, und dieser eine Schritt braucht eine Internetverbindung.',
          'Eine Einzellizenz gilt für eine Person. Eine Geschäftslizenz gilt für eine Organisation und ergänzt ein exportierbares Audit-Protokoll von Löschungen und Wiederherstellungen.',
          'Nach der Aktivierung eines Lizenzschlüssels arbeitet NoDupe offline. Die App gibt es auf Englisch, Deutsch, Französisch, Spanisch, Italienisch, Japanisch und Koreanisch.',
        ],
      },
      heroSlides: [
        {
          eyebrow: 'NoDupe Duplikate-Finder',
          headline: 'Doppelte Dateien finden, ohne zu raten.',
          copy:
            'Beginnen Sie mit der Kernaufgabe: echte Duplikate in Ordnern, Laufwerken, Fotos, Videos, Musik, Dokumenten, Archiven und Backups finden.',
        },
        {
          eyebrow: 'Ähnlichkeits- und Tiefenanalyse',
          headline: 'Ähnliche, bearbeitete und neu codierte Dateien finden.',
          copy:
            'Mit den Modi „Ähnlich“ und „Tief“ untersuchen Sie nahe Duplikate bei Fotos, neu codiertes Audio und Video, Dokumente mit gleichem Inhalt, bearbeitete Fassungen und Qualitätshinweise, bevor Sie entscheiden, was bleibt.',
        },
      ],
      finalTitle: 'Bereit, Dateichaos in eine verlässliche Bibliothek zu verwandeln?',
      finalCopy:
        'Nutzen Sie NoDupe, wenn die Duplikatbereinigung starke Erkennung, klare Prüfung und praktische Wiederherstellung braucht.',
    },
  },
  pinchpdf: {
    category: 'Lokaler PDF-Optimierer',
    platform: 'Windows-Desktop',
    seoTitle: 'PinchPDF: lokaler PDF-Optimierer für Windows',
    seoDescription:
      'PinchPDF verkleinert PDFs auf Ihrem eigenen Windows-PC, zeigt jede Seite vor dem Speichern nebeneinander und kann eine von Ihnen gewählte Dateigröße anpeilen. Kostenlos testen.',
    headline: 'PDFs verkleinern, ohne sie hochzuladen oder Einstellungen zu erraten.',
    shortPitch:
      'PinchPDF belässt Dokumente auf Ihrem Computer, zeigt, was ein PDF groß macht, und lässt Sie das Ergebnis vor dem Speichern Seite für Seite vergleichen. Es kann auch eine von Ihnen gewählte Dateigröße anpeilen.',
    moat: {
      title: 'Kleinere Dateien mit einem Prüfschritt vor dem Speichern.',
      detail:
        'PinchPDF hilft, die Dateigröße zu verringern, und behält dabei Datenschutz, visuelle Qualität und das endgültig gespeicherte Dokument unter Ihrer Kontrolle.',
      proofLabel: 'Lokale Komprimierung mit Vorschau zuerst',
    },
    metrics: [
      { label: 'Ideal für', value: 'Private PDFs und Upload-Limits' },
      { label: 'Prüfmodell', value: 'Vorschau vor dem Speichern' },
      { label: 'Größenkontrolle', value: 'Smart, Voreinstellung oder Zielgröße' },
    ],
    highlights: [
      'Private PDFs auf dem eigenen Computer komprimieren, ohne Upload-Dienst',
      'Original und Ergebnis vor dem Speichern Seite für Seite nebeneinander vergleichen',
      'Eine selbst gewählte Dateigröße anpeilen, etwa unter 2 MB für eine E-Mail oder ein Upload-Formular',
      'Mit dem Intelligenten Pinch Bild für Bild über gemischte Dokumente hinweg entscheiden',
      'Viele PDFs auf einmal komprimieren, auch Scans und passwortgeschützte Dateien',
      'Neben dem Original oder in einem gewählten Ordner speichern, ohne eine Datei zu ersetzen',
    ],
    workflow: [
      {
        title: 'PDF lokal öffnen',
        detail:
          'Ziehen Sie ein PDF hinein oder wählen Sie eines im Dateidialog. Das Dokument bleibt auf dem Computer.',
      },
      {
        title: 'Sehen, was Platz braucht',
        detail:
          'Die App zeigt, was die Datei groß macht, und wählt ein sinnvolles Vorgehen. Oder Sie wählen einen Modus oder eine Zielgröße.',
      },
      {
        title: 'Vergleichen, dann speichern',
        detail:
          'Prüfen Sie Original und Ergebnis Seite für Seite nebeneinander. Speichern Sie, wenn es passt. Jeder Versuch bleibt erhalten, sodass Sie zu einem früheren zurückgehen können.',
      },
    ],
    proof: [
      'Gebaut für Nutzer, die private Dokumente nicht wie Wegwerf-Uploads behandeln können.',
      'Zeigt, warum eine Datei groß ist, was die App vorhat und was sie getan hat, statt sich hinter einer blinden Voreinstellung zu verstecken.',
      'Unterstützt die tägliche Desktop-Arbeit: Stapelverarbeitung und ein Explorer-Kontextmenüeintrag, dazu mit einer Geschäftslizenz eine Befehlszeile für wiederkehrende Aufgaben.',
    ],
    audience: [
      'Berufstätige, die Dokumente für E-Mail- oder Upload-Limits vorbereiten',
      'Datenschutzbewusste Nutzer, die Cloud-Verarbeitung von PDFs meiden',
      'Teams mit wiederkehrendem PDF-Optimierungs- und Stapelbedarf',
    ],
    page: {
      eyebrow: 'PinchPDF für private Dokumentenarbeit',
      promise:
        'Für alle, die kleinere PDFs brauchen, Dokumente aber nicht einfach hochladen können: PinchPDF hält die Arbeit lokal und stellt die Prüfung vor das Speichern.',
      marketTitle:
        'Online-Kompressoren verkleinern PDFs, aber der Ablauf verlangt oft Vertrauen in eine Blackbox.',
      marketCopy:
        'Gängige PDF-Tools setzen auf Hochladen, Komprimieren und Herunterladen. Das mag für Wegwerfdateien in Ordnung sein, passt aber schlecht zu privaten Dokumenten, Kundenunterlagen, internen Berichten, signierten Dateien oder wiederkehrender Desktop-Arbeit.',
      advantageTitle: 'PinchPDF ist auf Zuverlässigkeit bei der Komprimierung ausgelegt.',
      advantageCopy:
        'Das Produkt analysiert die Datei lokal, erklärt, was Platz braucht, wählt eine sinnvolle Strategie und lässt Sie die tatsächliche Ausgabe vor dem Speichern ansehen. Es kann auch eine von Ihnen gewählte Größe anpeilen und vorab sagen, wie wahrscheinlich sie erreicht wird. Das Versprechen ist nicht nur ein kleineres PDF, sondern Kontrolle über den Kompromiss.',
      individualUse: {
        title: 'Für persönliche Dokumentaufgaben',
        intro:
          'PinchPDF ist für Nutzer, die PDFs senden, hochladen, archivieren oder teilen müssen, ohne private Dokumente zuerst einer Website zu überlassen.',
        points: [
          'Mit dem Gezielten Pinch ein PDF unter das Limit einer E-Mail oder eines Upload-Formulars bringen, etwa 2 MB.',
          'Persönliche Dokumente während der Komprimierung auf dem Computer behalten.',
          'Das Ergebnis vor dem Überschreiben oder Teilen einer kleineren Datei in der Vorschau ansehen.',
        ],
      },
      businessUse: {
        title: 'Für geschäftliche Dokumentenarbeit',
        intro:
          'PinchPDF hilft Teams, Berichte, Angebote, Rechnungen, gescannte Dokumente, Kundendateien und wiederkehrende PDF-Stapel mit einem kontrollierteren Desktop-Ablauf zu bearbeiten.',
        points: [
          'Vertrauliche Dokumente nicht in browserbasierte Komprimierungstools hochladen.',
          'Viele PDFs auf einmal komprimieren oder wiederkehrende Aufgaben mit einer Geschäftslizenz per Befehlszeile skripten.',
          'Die Qualität prüfen, bevor Dateien an Kunden, Portale oder interne Systeme gehen.',
        ],
      },
      comparison: [
        {
          title: 'Lokal von Grund auf',
          detail:
            'Viele PDF-Kompressoren beginnen mit einem Upload. PinchPDF hält die eigentliche Dateiarbeit auf dem Rechner des Nutzers.',
        },
        {
          title: 'Vorschau vor dem Speichern',
          detail:
            'Statt Nutzer um Vertrauen in die Ausgabe zu bitten, macht das Produkt das Vorher-Nachher-Ergebnis sichtbar.',
        },
        {
          title: 'Klarere Komprimierungsentscheidungen',
          detail:
            'Die App erklärt, was Platz braucht und was sie vorhat. Sie können den Intelligenten Pinch nutzen, eine Voreinstellung wählen, die Qualität fein einstellen oder eine Zielgröße vorgeben.',
        },
      ],
      coverage: [
        {
          title: 'Private PDFs',
          detail:
            'Mit Dokumenten arbeiten, die nicht einfach auf die Seite eines Drittanbieters hochgeladen werden sollten.',
        },
        {
          title: 'Scans und bildlastige Dateien',
          detail:
            'Scans und bildlastige Dateien verkleinern, auch mit CMYK-, JPEG-2000-, JBIG2- und Fax-Bildern, wenn eingebettete Bilder die Größe bestimmen. Text, der nicht Teil eines Bildes ist, bleibt scharf.',
        },
        {
          title: 'E-Mail- und Portal-Limits',
          detail:
            'Mit dem Gezielten Pinch die Größe anpeilen, die ein Formular, eine E-Mail oder ein Portal erlaubt, und vorab erfahren, wie wahrscheinlich sie erreicht wird.',
        },
        {
          title: 'Stapel und wiederkehrende Aufgaben',
          detail:
            'Viele PDFs auf einmal komprimieren, jedes einzeln analysiert. Eine Geschäftslizenz ergänzt eine Befehlszeile für skriptgesteuerte Aufgaben.',
        },
      ],
      scanModes: {
        eyebrow: 'Komprimierungsmodi',
        actionLabel: 'Komprimierungsmodi vergleichen',
        title: 'Wählen Sie, wie PinchPDF entscheidet, oder nennen Sie die Größe, die Sie brauchen',
        intro:
          'Starten Sie mit dem Intelligenten Pinch, legen Sie eine Zielgröße fest oder wählen Sie, wie stark komprimiert wird. Jede Änderung geht von Ihrer Originaldatei aus, sodass die Qualität bei wiederholten Versuchen nicht schleichend sinkt.',
        modes: [
          {
            name: 'Intelligenter Pinch',
            label: 'Automatisch, Bild für Bild',
            detail:
              'Große Fotos werden kleiner, bereits effiziente Bilder bleiben unberührt, und alles Unsichere wird schonend behandelt. Gute Ergebnisse, ohne eine Einstellung anzufassen.',
          },
          {
            name: 'Gezielter Pinch',
            label: 'Eine Dateigröße anpeilen',
            detail:
              'Wählen Sie eine Größe, etwa 2 MB. PinchPDF komprimiert in Durchgängen, bis die Datei passt, hört auf, wenn ein weiterer Durchgang sich nicht lohnt, und sagt vorab, wie wahrscheinlich das Ziel erreicht wird.',
          },
          {
            name: 'Qualitäts-Pinch · Ausgewogener Pinch · Maximaler Pinch',
            label: 'Drei klare Stufen',
            detail:
              'Tauschen Sie Größe gegen Schärfe in drei Stufen, oder legen Sie mit dem Fein abgestimmten Pinch JPEG-Qualität und Auflösung selbst fest.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Loslegen',
        title: 'Kostenlos testen, dann eine Lizenz wählen',
        copy:
          'PinchPDF startet mit einer kostenlosen Testphase. Um es weiter zu nutzen, kaufen Sie eine Lizenz auf technowizsolutions.com. Die Microsoft-Store-Version ist kostenlos installierbar, und die Lizenz hält sie nach der Testphase am Laufen.',
        points: [
          'Die Testphase beginnt, wenn Sie die App zum ersten Mal öffnen. Name und E-Mail-Adresse werden einmalig abgefragt, und dieser eine Schritt braucht eine Internetverbindung.',
          'Eine kostenlose Komprimierung wird verbraucht, wenn Sie ein Ergebnis speichern, nicht beim Komprimieren oder Ansehen der Vorschau.',
          'Eine Einzellizenz gilt für eine Person. Eine Geschäftslizenz gilt für eine Organisation und ergänzt die Befehlszeile.',
          'Nach der Aktivierung eines Lizenzschlüssels arbeitet PinchPDF offline. Die App gibt es auf Englisch, Deutsch, Französisch, Spanisch, Italienisch, Japanisch und Koreanisch.',
        ],
      },
      finalTitle: 'Kleinere PDFs, ohne die Kontrolle abzugeben?',
      finalCopy:
        'Nutzen Sie PinchPDF, wenn die Dateigröße zählt, aber Datenschutz, Qualität und Prüfung ebenso wichtig sind.',
    },
  },
};
