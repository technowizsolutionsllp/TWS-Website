import type { ProductsMessages } from '../../types';

export const productsText: ProductsMessages = {
  nodupe: {
    category: 'Pulizia dei file duplicati',
    platform: 'Desktop Windows',
    seoTitle: 'NoDupe: pulizia dei file duplicati per Windows',
    seoDescription:
      'NoDupe trova file duplicati e simili su Windows, unisce le cartelle con un piano che controlli prima e pulisce con Cestino e rete di sicurezza per annullare. Prova gratuita.',
    headline: 'Trova i file duplicati senza trasformare la pulizia in un tentativo al buio.',
    shortPitch:
      'NoDupe trova duplicati esatti, file simili e foto modificate, poi ti aiuta a pulire o a unire le cartelle con un piano che controlli prima.',
    moat: {
      title: 'Trova i duplicati, confronta i file simili e pulisci dopo aver controllato.',
      detail:
        'NoDupe è pensato per chi ha bisogno di più di un elenco di nomi di file uguali. Trova duplicati identici byte per byte, segnala contenuti e documenti simili, spiega perché consiglia di conservare un file e mantiene verificabili le decisioni di pulizia.',
      proofLabel: 'Rilevamento esatto, simile e approfondito',
    },
    metrics: [
      { label: 'Modalità di rilevamento', value: 'Esatto, Simile, Approfondito' },
      { label: 'Ideale per', value: 'Foto, contenuti multimediali, documenti, backup' },
      { label: 'Modello di pulizia', value: 'Prima controlla, poi recupera se serve' },
    ],
    highlights: [
      'Trova rapidamente i duplicati identici byte per byte con la modalità Esatto, poi vai più a fondo con Simile e Approfondito',
      'Individua foto simili e modificate, audio e video ricodificati e documenti con lo stesso contenuto',
      'Unisci backup disordinati in un’unica libreria con Consolida cartelle e un piano che controlli prima',
      'Controlla anteprime, dettagli dei file e consigli su cosa conservare, con le relative motivazioni, prima della pulizia',
      'Pulisci foto, video, musica, documenti, archivi ZIP, file inutili e cartelle vuote',
      'Pulisci in modo più sicuro con Cestino, Guaranteed Undo facoltativo, cronologia e registri di controllo',
    ],
    workflow: [
      {
        title: 'Scegli la profondità della scansione',
        detail:
          'Usa Esatto per il controllo dei duplicati più veloce, Simile per foto, audio e documenti, oppure Approfondito quando la libreria richiede l’analisi più accurata.',
      },
      {
        title: 'Esamina i risultati',
        detail:
          'NoDupe raggruppa duplicati e file simili, mostra le anteprime, spiega il metodo di rilevamento e consiglia che cosa conservare.',
      },
      {
        title: 'Pulisci con una rete di sicurezza',
        detail:
          'I file vanno nel Cestino per impostazione predefinita, puoi usare Guaranteed Undo facoltativo per le pulizie più rischiose e consultare la cronologia in un secondo momento.',
      },
    ],
    proof: [
      'La modalità Esatto confronta i file per intero per identificare quelli davvero uguali.',
      'La modalità Simile aggiunge il confronto visivo di immagini, audio e contenuto dei documenti per i file che hanno cambiato formato, dimensione o codifica.',
      'La modalità Approfondito aggiunge la somiglianza dei fotogrammi video, il rilevamento dei documenti modificati, le foto ruotate, specchiate, ritagliate o raddrizzate, una revisione più ampia dei quasi duplicati e una Verifica qualità foto facoltativa.',
      'Le foto modificate sono etichettate come Ruotata, Specchiata, Ritagliata, Inclinata o Più ampia e non vengono mai selezionate automaticamente per l’eliminazione.',
      'I consigli su cosa conservare sono spiegati con motivazioni precise, come risoluzione migliore, nome file più pulito, file più grande, data meno recente o ordine dei percorsi.',
      'La pulizia usa il Cestino per impostazione predefinita, con Guaranteed Undo facoltativo basato su VSS, cronologia persistente, diagnostica dei crash e registri delle azioni locali.',
      'L’uso aziendale può includere registri di controllo esportabili delle azioni di eliminazione e ripristino.',
    ],
    audience: [
      'Utenti domestici che riuniscono vecchie unità e importazioni dal telefono',
      'Creativi che puliscono librerie di foto, video e audio',
      'Piccoli team che hanno bisogno di una pulizia verificabile e di esportazioni di controllo',
    ],
    page: {
      eyebrow: 'NoDupe per una pulizia dei file più sicura',
      promise:
        'NoDupe è innanzitutto uno strumento per la pulizia dei duplicati. Offre anche un modo più approfondito di esplorare foto simili, contenuti ricodificati, documenti modificati, archivi e cartelle di backup quando la corrispondenza esatta non basta.',
      marketTitle:
        'La pulizia dei duplicati parte dalle corrispondenze esatte, ma le librerie di file reali sono più disordinate.',
      marketCopy:
        'Raramente c’è un’unica cartella ordinata con copie evidenti. Ci sono vecchie unità, importazioni dal telefono, album esportati, documenti rinominati, video ricodificati, archivi ZIP e cartelle di backup di cui non si conosce la storia. NoDupe si occupa prima del lavoro classico di pulizia dei duplicati, poi offre strumenti di verifica più potenti per i file che richiedono più giudizio.',
      advantageTitle: 'NoDupe è pensato per trovare meglio e conservare meglio.',
      advantageCopy:
        'Le modalità Esatto, Simile e Approfondito condividono la stessa pipeline di scansione e le stesse cache, così puoi iniziare in fretta e andare più a fondo quando serve. L’app spiega che cosa ha trovato, perché consiglia di conservare un file e dove l’analisi è stata limitata dal formato del file o dal supporto della macchina.',
      individualUse: {
        title: 'Per la pulizia dell’archiviazione personale',
        intro:
          'NoDupe aiuta a liberarsi del disordine quotidiano di file senza perdere le foto, i video, la musica, i documenti e i backup a cui tieni davvero.',
        points: [
          'Trova download duplicati esatti, cartelle copiate e file multimediali ripetuti.',
          'Individua foto o documenti simili che non sono identici byte per byte.',
          'Visualizza l’anteprima dei file, confronta i dettagli e scegli che cosa conservare prima della pulizia.',
        ],
      },
      businessUse: {
        title: 'Per le librerie di file aziendali',
        intro:
          'NoDupe offre ai team un modo più controllato di rivedere cartelle di progetto, consegne ai clienti, unità condivise, lavori archiviati e backup ripetuti.',
        points: [
          'Usa Consolida cartelle per unire una libreria in un’unica destinazione, con un piano da controllare prima che qualcosa venga copiato o rimosso.',
          'Vedi che cosa è già al sicuro, che cosa va copiato e che cosa richiede una decisione prima di agire.',
          'Usa cronologia locale, percorsi di recupero ed esportazioni di controllo quando la pulizia deve lasciare traccia.',
        ],
      },
      comparison: [
        {
          title: 'Parte dalla vera pulizia dei duplicati',
          detail:
            'La modalità Esatto è pensata per il compito principale: trovare i file davvero identici e aiutare a rimuovere le copie ridondanti.',
        },
        {
          title: 'Va più a fondo quando l’esatto non basta',
          detail:
            'La modalità Simile aiuta con immagini ridimensionate, audio ricodificato e documenti con lo stesso contenuto. Approfondito aggiunge corrispondenze di fotogrammi video, versioni modificate dei documenti e foto ruotate, specchiate o ritagliate.',
        },
        {
          title: 'Rende la sicurezza parte del prodotto',
          detail:
            'NoDupe abbina il rilevamento a anteprime, motivi per conservare, flussi protetti, pulizia con il Cestino, Guaranteed Undo facoltativo e registrazioni adatte al controllo.',
        },
      ],
      coverage: [
        {
          title: 'File duplicati esatti',
          detail:
            'Rilevamento rapido dei duplicati tramite dimensione dei file, controlli parziali e hash dei file interi.',
        },
        {
          title: 'Foto e contenuti multimediali simili',
          detail:
            'La modalità Simile controlla immagini e audio che possono essere stati ridimensionati, rinominati o ricodificati. Approfondito aggiunge clip video e foto ruotate, specchiate, ritagliate o raddrizzate.',
        },
        {
          title: 'Documenti e revisioni',
          detail:
            'Confronto del contenuto dei documenti in PDF, file Office e formati di testo, con analisi più approfondita delle versioni modificate.',
        },
        {
          title: 'Archivi, file inutili e flussi di lavoro',
          detail:
            'Scansione dei duplicati negli ZIP, pulizia di file inutili e cartelle vuote, clic destro in Esplora risorse, scansioni pianificate, cartelle sincronizzate nel cloud e Consolida cartelle.',
        },
      ],
      scanModes: {
        title: 'Tre modi di guardare lo stesso disordine di file',
        intro:
          'NoDupe permette di partire dal classico lavoro di pulizia dei duplicati e di andare più a fondo solo quando i file meritano più verifica.',
        modes: [
          {
            name: 'Esatto',
            label: 'Pulizia rapida dei duplicati',
            detail:
              'Trova i file davvero identici. Ideale per download, cartelle copiate, esportazioni ripetute e sprechi di spazio evidenti.',
          },
          {
            name: 'Simile',
            label: 'Verifica quotidiana delle quasi corrispondenze',
            detail:
              'Esplora foto simili, documenti con lo stesso contenuto e audio ricodificato quando il file è cambiato ma il contenuto può essere lo stesso.',
          },
          {
            name: 'Approfondito',
            label: 'Analisi esplorativa',
            detail:
              'Vai oltre con la somiglianza dei fotogrammi video, le versioni modificate dei documenti e le foto ruotate, specchiate o ritagliate. La Verifica qualità foto facoltativa ti aiuta a scegliere la foto migliore da conservare.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Per iniziare',
        title: 'Provalo gratis, poi scegli una licenza',
        copy:
          'NoDupe parte con una prova gratuita che include scansioni in ogni modalità. Per continuare a eseguire scansioni, acquista una licenza su technowizsolutions.com. La copia del Microsoft Store si installa gratis e la licenza è ciò che la fa funzionare dopo la prova.',
        points: [
          'La prova include cinque scansioni Esatto, tre Simile e una Approfondito. La prima scansione chiede una sola volta nome e indirizzo e-mail, e quel passaggio richiede una connessione a Internet.',
          'Una licenza Individuale è per una persona. Una licenza Business è per un’organizzazione e aggiunge un registro di controllo esportabile di eliminazioni e ripristini.',
          'Dopo l’attivazione di una chiave di licenza, NoDupe funziona offline. L’app è disponibile in inglese, tedesco, francese, spagnolo, italiano, giapponese e coreano.',
        ],
      },
      heroSlides: [
        {
          eyebrow: 'Pulizia dei duplicati NoDupe',
          headline: 'Trova i file duplicati senza tirare a indovinare.',
          copy:
            'Parti dal compito principale: trovare i veri duplicati tra cartelle, unità, foto, video, musica, documenti, archivi e backup.',
        },
        {
          eyebrow: 'Somiglianza e analisi approfondita',
          headline: 'Trova file simili, modificati e ricodificati.',
          copy:
            'Usa le modalità Simile e Approfondito per esplorare foto quasi duplicate, audio o video ricodificati, documenti con lo stesso contenuto, revisioni modificate e indizi sulla qualità prima di decidere che cosa conservare.',
        },
      ],
      finalTitle: 'Pronto a trasformare il disordine dei file in una libreria affidabile?',
      finalCopy:
        'Usa NoDupe quando la pulizia dei duplicati richiede un rilevamento solido, una verifica chiara e un recupero pratico.',
    },
  },
  pinchpdf: {
    category: 'Ottimizzatore PDF locale',
    platform: 'Desktop Windows',
    seoTitle: 'PinchPDF: ottimizzatore PDF locale per Windows',
    seoDescription:
      'PinchPDF riduce i PDF sul tuo PC Windows, mostra ogni pagina affiancata prima di salvare e può puntare alla dimensione di file che scegli. Prova gratuita.',
    headline: 'Riduci i PDF senza caricarli e senza tirare a indovinare le impostazioni.',
    shortPitch:
      'PinchPDF tiene i documenti sul tuo computer, mostra che cosa rende pesante un PDF e ti lascia confrontare il risultato pagina per pagina prima di salvare. Può anche puntare alla dimensione di file che scegli.',
    moat: {
      title: 'File più piccoli, con un passaggio di verifica prima del salvataggio.',
      detail:
        'PinchPDF aiuta a ridurre la dimensione dei file lasciandoti il controllo su privacy, qualità visiva e documento finale salvato.',
      proofLabel: 'Compressione locale con anteprima prima di tutto',
    },
    metrics: [
      { label: 'Ideale per', value: 'PDF privati e limiti di caricamento' },
      { label: 'Modello di verifica', value: 'Anteprima prima del salvataggio' },
      { label: 'Controllo delle dimensioni', value: 'Smart, preimpostazione o dimensione obiettivo' },
    ],
    highlights: [
      'Comprimi PDF privati sul tuo computer, senza servizi di caricamento',
      'Confronta originale e risultato pagina per pagina, affiancati, prima di salvare',
      'Punta alla dimensione di file che scegli, per esempio meno di 2 MB per un’e-mail o un modulo di caricamento',
      'Usa Pinch intelligente per scelte immagine per immagine su documenti misti',
      'Comprimi molti PDF in una volta sola, comprese le scansioni e i file protetti da password',
      'Salva accanto all’originale o in una cartella a tua scelta, senza sostituire alcun file',
    ],
    workflow: [
      {
        title: 'Apri il PDF in locale',
        detail:
          'Trascina un PDF o sceglilo dal selettore di file. Il documento resta sul computer.',
      },
      {
        title: 'Vedi che cosa occupa spazio',
        detail:
          'L’app mostra che cosa rende grande il file, poi sceglie un approccio sensato. Oppure scegli tu una modalità o una dimensione a cui puntare.',
      },
      {
        title: 'Confronta, poi salva',
        detail:
          'Controlla originale e risultato pagina per pagina, affiancati. Salva quando ti convince. Ogni tentativo viene conservato, così puoi tornare a uno precedente.',
      },
    ],
    proof: [
      'Pensato per chi non può trattare i documenti privati come caricamenti usa e getta.',
      'Mostra perché un file è grande, che cosa prevede di fare e che cosa ha fatto, invece di nascondersi dietro una preimpostazione cieca.',
      'Supporta il lavoro quotidiano sul desktop: elaborazione in batch e una voce nel menu contestuale di Esplora risorse, più una riga di comando per le attività ripetute con una licenza Business.',
    ],
    audience: [
      'Professionisti che preparano documenti per i limiti di e-mail o di caricamento',
      'Utenti attenti alla privacy che evitano di elaborare i PDF nel cloud',
      'Team con esigenze ripetute di ottimizzazione PDF e di elaborazione in batch',
    ],
    page: {
      eyebrow: 'PinchPDF per il lavoro con documenti privati',
      promise:
        'Per chi ha bisogno di PDF più piccoli ma non può caricare i documenti alla leggera, PinchPDF mantiene il lavoro in locale e mette la verifica prima del salvataggio.',
      marketTitle:
        'I compressori online riducono i PDF, ma il flusso spesso chiede di fidarsi di una scatola nera.',
      marketCopy:
        'Gli strumenti PDF più comuni puntano su carica, comprimi e scarica. Può andare bene per file usa e getta, ma non è adatto a documenti privati, pratiche dei clienti, report interni, file firmati o lavoro ripetuto sul desktop.',
      advantageTitle: 'PinchPDF è pensato attorno alla fiducia nella compressione.',
      advantageCopy:
        'Il prodotto analizza il file in locale, spiega che cosa occupa spazio, sceglie una strategia sensata e ti lascia vedere in anteprima il risultato reale prima di salvare. Può anche puntare a una dimensione a tua scelta e dirti in anticipo quanto è probabile raggiungerla. La promessa non è solo un PDF più piccolo, ma il controllo del compromesso.',
      individualUse: {
        title: 'Per i documenti personali',
        intro:
          'PinchPDF è per chi deve inviare, caricare, archiviare o condividere PDF senza consegnare prima documenti privati a un sito web.',
        points: [
          'Porta un PDF sotto il limite di un’e-mail o di un modulo di caricamento, per esempio 2 MB, con Pinch mirato.',
          'Tieni i documenti personali sul computer durante la compressione.',
          'Controlla l’anteprima del risultato prima di salvare sopra o condividere un file più piccolo.',
        ],
      },
      businessUse: {
        title: 'Per il lavoro documentale aziendale',
        intro:
          'PinchPDF aiuta i team a gestire report, proposte, fatture, documenti scansionati, pratiche dei clienti e batch di PDF ricorrenti con un flusso desktop più controllato.',
        points: [
          'Evita di caricare documenti riservati su strumenti di compressione basati sul browser.',
          'Comprimi molti PDF in una volta sola o automatizza le attività ripetute dalla riga di comando con una licenza Business.',
          'Verifica la qualità prima di inviare i file a clienti, portali o sistemi interni.',
        ],
      },
      comparison: [
        {
          title: 'Locale per progettazione',
          detail:
            'Molti compressori PDF iniziano con un caricamento. PinchPDF tiene il lavoro principale sul file nel computer dell’utente.',
        },
        {
          title: 'Anteprima prima del salvataggio',
          detail:
            'Invece di chiedere all’utente di fidarsi del risultato, il prodotto rende visibile il confronto prima e dopo.',
        },
        {
          title: 'Scelte di compressione più chiare',
          detail:
            'L’app spiega che cosa occupa spazio e che cosa prevede di fare. Puoi usare Pinch intelligente, scegliere una preimpostazione, regolare con precisione la qualità o chiedere una dimensione obiettivo.',
        },
      ],
      coverage: [
        {
          title: 'PDF privati',
          detail:
            'Lavora con documenti che non andrebbero caricati alla leggera sulla pagina di un compressore di terze parti.',
        },
        {
          title: 'Scansioni e file ricchi di immagini',
          detail:
            'Riduci scansioni e file ricchi di immagini, comprese immagini CMYK, JPEG 2000, JBIG2 e fax, quando sono le immagini incorporate a determinare la dimensione. Il testo che non fa parte di un’immagine resta nitido.',
        },
        {
          title: 'Limiti di e-mail e portali',
          detail:
            'Punta alla dimensione consentita da un modulo, un’e-mail o un portale con Pinch mirato, che ti dice in anticipo quanto è probabile raggiungerla.',
        },
        {
          title: 'Batch e attività ripetute',
          detail:
            'Comprimi molti PDF in una volta sola, ciascuno analizzato separatamente. Una licenza Business aggiunge una riga di comando per le attività automatizzate.',
        },
      ],
      scanModes: {
        eyebrow: 'Modalità di compressione',
        actionLabel: 'Confronta le modalità di compressione',
        title: 'Scegli come decide PinchPDF o indica la dimensione che ti serve',
        intro:
          'Parti da Pinch intelligente, imposta una dimensione obiettivo o scegli quanto comprimere. Ogni modifica parte dal file originale, quindi la qualità non si consuma con i tentativi ripetuti.',
        modes: [
          {
            name: 'Pinch intelligente',
            label: 'Automatico, immagine per immagine',
            detail:
              'Le foto grandi diventano più piccole, le immagini già efficienti restano com’è e tutto ciò che è incerto viene trattato con delicatezza. Buoni risultati senza toccare alcuna impostazione.',
          },
          {
            name: 'Pinch mirato',
            label: 'Puntare a una dimensione di file',
            detail:
              'Scegli una dimensione, per esempio 2 MB. PinchPDF comprime a passate finché il file ci rientra, si ferma quando un’altra passata non varrebbe la pena e ti dice in anticipo quanto è probabile raggiungere l’obiettivo.',
          },
          {
            name: 'Pinch qualità · Pinch bilanciato · Pinch massimo',
            label: 'Tre livelli chiari',
            detail:
              'Scambia dimensione e nitidezza in tre livelli, oppure usa Pinch rifinito per impostare tu stesso qualità JPEG e risoluzione.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Per iniziare',
        title: 'Provalo gratis, poi scegli una licenza',
        copy:
          'PinchPDF parte con una prova gratuita. Per continuare a usarlo, acquista una licenza su technowizsolutions.com. La copia del Microsoft Store si installa gratis e la licenza è ciò che la fa funzionare dopo la prova.',
        points: [
          'La prova inizia la prima volta che apri l’app. Ti chiede una sola volta nome e indirizzo e-mail, e quel passaggio richiede una connessione a Internet.',
          'Una compressione gratuita viene consumata quando salvi un risultato, non quando comprimi o guardi l’anteprima.',
          'Una licenza Individuale è per una persona. Una licenza Business è per un’organizzazione e aggiunge anche la riga di comando.',
          'Dopo l’attivazione di una chiave di licenza, PinchPDF funziona offline. L’app è disponibile in inglese, tedesco, francese, spagnolo, italiano, giapponese e coreano.',
        ],
      },
      finalTitle: 'Servono PDF più piccoli senza rinunciare al controllo?',
      finalCopy:
        'Usa PinchPDF quando la dimensione del file conta, ma contano anche privacy, qualità e verifica.',
    },
  },
};
