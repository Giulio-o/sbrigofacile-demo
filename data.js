/* Banca dati locale delle procedure — nessuna interrogazione IA, nessuna raccolta di dati. */
window.SBRIGO_DATA = {
  reviewedOn:'2026-11-26',
  sources: {
    isee:{label:'INPS · Portale unico ISEE',url:'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.Portale-unico-ISEE.html',kind:'istruzioni ente'},
    iseeTipi:{label:'INPS · Tipologie di ISEE',url:'https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.49936.tipologie-di-isee.html',kind:'guida istituzionale'},
    delega:{label:'INPS · Delega dell’identità digitale',url:'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.delega-dell-identit-digitale-per-accedere-ai-servizi-online.html',kind:'istruzioni ente'},
    delegaModulo:{label:'INPS · Modulo AA08 per la delega',url:'https://www.inps.it/it/it/moduli/dettaglio-moduli.moduli.aa08.IT.it_aa08.html',kind:'modulo ufficiale'},
    delegaAccesso:{label:'INPS · Le credenziali per accedere ai servizi',url:'https://www.inps.it/it/it/assistenza/le-credenziali-per-accedere-ai-servizi.html',kind:'istruzioni ente'},
    suap:{label:'Impresa in un giorno · Trova il SUAP del Comune',url:'https://www.impresainungiorno.gov.it/',kind:'portale istituzionale'},
    suapGuida:{label:'Impresa in un giorno · Avviare un’attività',url:'https://www.impresainungiorno.gov.it/web/l-impresa-e-l-europa/licences_and_permits?inheritRedirect=true',kind:'istruzioni istituzionali'},
    normattiva:{label:'Normattiva · Avviso legale e limiti della banca dati',url:'https://www.normattiva.it/staticPage/legal',kind:'nota ufficiale'},
    gazzetta:{label:'Gazzetta Ufficiale della Repubblica Italiana',url:'https://www.gazzettaufficiale.it/',kind:'pubblicazione ufficiale'}
  },
  personas:[
    {id:'famiglia',icon:'👨‍👩‍👧‍👦',title:'Per me e la mia famiglia',desc:'ISEE e orientamento alle pratiche familiari',topics:['isee','altro']},
    {id:'anziano',icon:'👵',title:'Aiuto un genitore o una persona anziana',desc:'Delega INPS e servizi da usare con una persona di fiducia',topics:['delega','altro']},
    {id:'impresa',icon:'🏪',title:'Ho una partita IVA o una piccola attività',desc:'Sportello SUAP e orientamento agli adempimenti',topics:['suap','altro']}
  ],
  topics:{
    isee:{title:'ISEE: da dove comincio?',icon:'📄',teaser:'ISEE ordinario, possibile aggiornamento e documenti',personas:['famiglia','anziano'],
      questions:[
        {id:'attestazione',label:'Hai già un’attestazione ISEE in corso di validità?',hint:'Non inserire il numero dell’attestazione.',options:[['si','Sì'],['no','No'],['nonso','Non lo so']]},
        {id:'cambiato',label:'Dopo l’ultimo ISEE sono cambiati reddito, lavoro o patrimonio?',hint:'La possibilità di aggiornamento dipende dalla natura e dalla data del cambiamento.',options:[['si','Sì'],['no','No'],['nonso','Non sono sicuro/a']]},
        {id:'rifiuto',label:'Un ente ti ha già comunicato che non puoi accedere a una prestazione?',hint:'Non caricare lettere personali né dati economici.',options:[['si','Sì'],['no','No'],['nonso','Non ricordo']]}
      ],
      intro:'L’ISEE serve a valutare una condizione economica, ma non garantisce da solo l’accesso a una prestazione.',
      base:[{head:'Verifica se la DSU e l’ISEE sono disponibili',body:'Apri il Portale unico ISEE dell’INPS e controlla la procedura e l’attestazione pertinente, senza comunicarci codici o documenti.',refs:['isee']},{head:'Controlla i requisiti della prestazione',body:'L’ente che gestisce il beneficio può richiedere condizioni ulteriori e un ISEE specifico; verifica sempre la pagina della prestazione.',refs:['isee']}],
      alternatives:[{when:{cambiato:'si'},head:'Valuta l’ISEE corrente',body:'Per alcune variazioni rilevanti e nelle condizioni previste è possibile valutare un ISEE corrente. Non è automatico: controlla requisiti, date e documentazione nell’INPS.',refs:['isee','iseeTipi']},{when:{cambiato:'nonso'},head:'Ricostruisci data e natura del cambiamento',body:'Un cambiamento di reddito o patrimonio non basta da solo: servono tipo di variazione e tempistica per verificare la strada dell’ISEE corrente.',refs:['iseeTipi']},{when:{attestazione:'no'},head:'Parti dalla DSU ordinaria',body:'Consulta il Portale unico ISEE per la DSU; solo dopo valuta le ulteriori attestazioni eventualmente richieste.',refs:['isee']},{when:{rifiuto:'si'},head:'Chiedi quale requisito non risulta soddisfatto',body:'Distingui una mancanza nell’ISEE da altri requisiti della prestazione. Per termini o impugnazioni rivolgiti subito all’ente o a un patronato/CAF competente.',refs:['isee']}],
      questionsOut:['Quale prestazione devi richiedere, e a quale ente?','Qual è la data del cambiamento economico e che cosa è cambiato?'],
      documents:['Documento d’identità e dati necessari alla DSU, richiesti nel canale ufficiale','Dati su nucleo, redditi e patrimoni secondo le istruzioni INPS','Eventuali prove del cambiamento, solo se la procedura le richiede'],refs:['isee','iseeTipi']},
    delega:{title:'Aiutare un familiare con INPS',icon:'🤝',teaser:'Delega dell’identità digitale e canali ufficiali',personas:['anziano','famiglia'],
      questions:[
        {id:'puoAccedere',label:'La persona da aiutare riesce a entrare autonomamente in MyINPS con SPID, CIE o CNS?',hint:'Non chiederle mai di comunicarti password o PIN.',options:[['si','Sì'],['no','No'],['nonso','Non lo so']]},
        {id:'puoRecarsi',label:'Può recarsi personalmente a uno sportello INPS, se necessario?',hint:'Esistono casistiche e modalità diverse: vanno verificate con l’ente.',options:[['si','Sì'],['no','No'],['nonso','Non lo so']]},
        {id:'ruolo',label:'Stai aiutando come familiare o come rappresentante legalmente nominato?',hint:'La rappresentanza formale può richiedere atti diversi.',options:[['familiare','Familiare/persona di fiducia'],['legale','Tutore, curatore o amministratore di sostegno'],['nonso','Non so']]}
      ],
      intro:'L’INPS prevede una delega dell’identità digitale per consentire a una persona di fiducia di operare in determinate condizioni con le proprie credenziali.',
      base:[{head:'Esamina la procedura ufficiale di delega',body:'Apri il servizio INPS per capire chi può richiedere la delega, quali modalità sono ammesse e quali documenti servono.',refs:['delega']},{head:'Usa credenziali personali del delegato',body:'Una volta registrata la delega, il delegato si identifica con le proprie credenziali nelle modalità ammesse dall’INPS, non con quelle del familiare.',refs:['delega','delegaAccesso']}],
      alternatives:[{when:{puoAccedere:'si'},head:'Esamina la registrazione online',body:'L’INPS indica modalità per registrare la delega da MyINPS; controlla se sono applicabili e chi deve svolgere l’operazione.',refs:['delega','delegaAccesso']},{when:{puoAccedere:'no'},head:'Controlla il percorso tramite sportello',body:'La procedura ufficiale include moduli e modalità presso l’INPS; verifica prima la documentazione richiesta e la possibilità di accesso.',refs:['delega','delegaModulo']},{when:{puoRecarsi:'no'},head:'Segnala l’impossibilità a recarsi in sede',body:'Per situazioni particolari l’INPS indica percorsi dedicati; verifica il modulo e la procedura specifica prima di agire.',refs:['delega']},{when:{ruolo:'legale'},head:'Usa la procedura per il rappresentante legalmente nominato',body:'Per tutori e amministratori di sostegno non dare per scontata la normale delega familiare: verifica gli atti e il canale INPS specifico.',refs:['delega']}],
      questionsOut:['La persona può presentare la richiesta in prima persona?','Esistono atti di tutela o amministrazione di sostegno?'],
      documents:['Moduli INPS previsti per la specifica modalità','Documento di riconoscimento e altri allegati richiesti dal servizio','Eventuali atti di rappresentanza, se applicabili'],refs:['delega','delegaModulo','delegaAccesso']},
    suap:{title:'Dove avvio una pratica per l’attività?',icon:'🏪',teaser:'Individua lo sportello territoriale e prepara la richiesta',personas:['impresa'],
      questions:[
        {id:'tipo',label:'Che tipo di situazione devi affrontare?',hint:'Alcune pratiche richiedono anche professionisti o ulteriori enti.',options:[['avvio','Apro una nuova attività'],['modifica','Modifico un’attività esistente'],['chiusura','Cesso o sospendo l’attività'],['nonso','Non so']]},
        {id:'settore',label:'In quale settore opera l’attività?',hint:'Le autorizzazioni cambiano secondo attività e Comune.',options:[['commercio','Commercio o negozio'],['ristoro','Ristorazione o somministrazione'],['servizi','Servizi o professioni'],['altro','Altro / non so']]},
        {id:'localita',label:'Conosci il Comune in cui ha sede o opererà l’attività?',hint:'Non serve inserire l’indirizzo o altri dati personali.',options:[['si','Sì'],['no','No']]}
      ],
      intro:'Lo Sportello Unico per le Attività Produttive (SUAP) è il punto di riferimento per numerosi adempimenti amministrativi legati all’attività economica, ma non sostituisce le verifiche fiscali o previdenziali.',
      base:[{head:'Individua il SUAP del Comune',body:'Apri Impresa in un giorno e usa la ricerca per Comune. Controlla se il portale è gestito direttamente o rimanda al sito comunale.',refs:['suap']},{head:'Seleziona la procedura corretta',body:'Nel portale locale cerca il tipo di attività e l’operazione desiderata; verifica moduli, requisiti, allegati e modalità di invio.',refs:['suap','suapGuida']}],
      alternatives:[{when:{tipo:'modifica'},head:'Verifica la procedura di variazione',body:'Potresti non dover ripetere una procedura di apertura: controlla gli adempimenti di variazione previsti dal SUAP competente.',refs:['suapGuida']},{when:{tipo:'chiusura'},head:'Distingui cessazione SUAP e obblighi verso altri enti',body:'La cessazione amministrativa e gli adempimenti fiscali, camerali o previdenziali non vanno confusi. Verifica ciascun canale appropriato.',refs:['suap']},{when:{settore:'ristoro'},head:'Verifica eventuali requisiti specifici della somministrazione',body:'Le condizioni locali e di settore possono aggiungere adempimenti. Controlla i riferimenti e i requisiti del Comune prima di presentare documenti.',refs:['suap','suapGuida']},{when:{localita:'no'},head:'Prima individua il Comune competente',body:'Senza Comune è prematuro elencare autorizzazioni e moduli come se fossero uguali ovunque.',refs:['suap']}],
      questionsOut:['In quale Comune opera l’attività?','Qual è il codice o la descrizione esatta dell’attività e quale operazione serve?'],
      documents:['Dati dell’attività richiesti nella specifica procedura','Eventuali planimetrie, titoli e dichiarazioni richiesti dal SUAP competente','Ulteriori documenti di settore, solo quando indicati dall’ente'],refs:['suap','suapGuida']}
  }
};