import type { Article } from "@/lib/content";

export const misurareConsumiPompaCalore: Article = {
  "slug": "misurare-consumi-reali-pompa-di-calore",
  "category": "impianti",
  "title": "Consumi reali della pompa di calore: come misurarli in sette giorni",
  "metaTitle": "Come misurare i consumi reali della pompa di calore",
  "metaDescription": "Misura i kWh della pompa di calore per sette giorni. Distingui riscaldamento, acqua calda, resistenza e prelievi di rete con un esempio replicabile.",
  "abstract": "Per misurare i consumi reali della pompa di calore, usa un contatore elettrico dedicato già presente e confronta le letture in kWh a orari uguali per sette giorni. Annota meteo, acqua calda e integrazione. Non usare il contatore di casa per attribuire i consumi al generatore e non dedurre il COP senza misurare il calore fornito.",
  "keywordPrimary": "misurare i consumi reali della pompa di calore",
  "keywordsSecondary": [
    "contatore dedicato pompa di calore",
    "consumi elettrici pompa di calore kWh",
    "monitorare pompa di calore per sette giorni"
  ],
  "author": "redazione",
  "publishedAt": "2026-12-12",
  "updatedAt": "2026-12-12",
  "cover": {
    "src": "/editorial-assets/misurare-consumi-reali-pompa-di-calore.webp",
    "alt": "Unità esterna di una pompa di calore accanto alla parete di una casa; in primo piano un telefono.",
    "caption": "Immagine illustrativa generata con IA; non documenta un impianto reale."
  },
  "ogImage": "/editorial-assets/misurare-consumi-reali-pompa-di-calore.webp",
  "faq": [
    {
      "q": "Posso misurare la pompa di calore dal contatore generale?",
      "a": "Il contatore generale misura il prelievo di tutta la casa, non il consumo della pompa di calore. Usa un misuratore elettrico dedicato già installato oppure una lettura dell’app dichiarando se il valore è stimato."
    },
    {
      "q": "Quanti valori servono per misurare sette giorni?",
      "a": "Servono otto letture cumulative in kWh, prese allo stesso orario: una iniziale e una al termine di ciascun giorno. Sottrai la lettura iniziale da quella finale e controlla che la somma delle sette differenze dia lo stesso risultato."
    },
    {
      "q": "Il consumo in kWh basta per calcolare il COP?",
      "a": "No. Serve anche il calore fornito nello stesso intervallo. Il rapporto è interpretabile solo se misure elettrica e termica hanno confini coerenti."
    }
  ],
  "related": [
    "pompe-di-calore-guida",
    "caldaia-o-pompa-di-calore",
    "fotovoltaico-con-accumulo"
  ],
  "pillar": false,
  "schemaType": "Article",
  "body": [
    {
      "type": "h2",
      "text": "Il numero da cercare prima della bolletta",
      "id": "il-numero-da-cercare-prima-della-bolletta"
    },
    {
      "type": "p",
      "text": "Per sapere quanto consuma davvero una pompa di calore, la prima domanda è dove si trova il dato. Un misuratore elettrico dedicato, se è già presente, registra l’energia che attraversa il circuito a cui è collegato. Segna il valore cumulativo in kWh all’inizio e alla fine dell’intervallo e fai la differenza. Il risultato è utile anche senza un sistema sofisticato, purché tu sappia se quel circuito comprende solo il generatore o anche la resistenza integrativa e altri componenti. Se non conosci il perimetro, scrivi «da verificare»: un numero preciso non risolve il dubbio su cosa abbia misurato."
    },
    {
      "type": "p",
      "text": "La potenza istantanea e il consumo non si scambiano. Se lo schermo indica 1,8 kW mentre l’impianto sta lavorando, stai osservando un istante. Il consumo giornaliero è l’energia che si accumula lungo il giorno; comprende soste, ripartenze e funzionamento a carico diverso. Un valore di 1,8 kW mantenuto per due ore corrisponderebbe a 3,6 kWh, ma nessuna lettura istantanea dimostra che la potenza sia rimasta a quel livello per due ore. Se hai una serie di potenze ma non sai la frequenza e la durata dei campioni, preferisci il registro di energia cumulativa."
    },
    {
      "type": "p",
      "text": "Un’app può già mostrare un totale giornaliero. Verifica nella documentazione del modello se sia letto da un misuratore o stimato dal controllore e se includa la resistenza. Una stima dichiarata può bastare per vedere che cosa è successo dopo un cambio del meteo. Per discutere una differenza precisa o confrontare la macchina con altri strumenti servono un dato più solido e lo stesso intervallo. Non aprire quadri né montare sensori per questa prova: usa strumenti accessibili già predisposti o chiedi a un installatore come ottenere una misura dedicata."
    },
    {
      "type": "h2",
      "text": "Prima della prova: disegna il perimetro in una riga",
      "id": "prima-della-prova-disegna-il-perimetro-in-una-riga"
    },
    {
      "type": "p",
      "text": "Usa una frase così: «Il dato proviene da questo contatore; include riscaldamento e acqua calda; l’integrazione elettrica è sullo stesso circuito / su circuito separato / non verificato». Completa la frase usando solo fatti che puoi riscontrare. Se l’app divide già riscaldamento e acqua calda sanitaria, controlla il modo in cui sono calcolate le due voci: possono essere stime di ripartizione dello stesso assorbimento, non contatori indipendenti. Sommare un totale e le sue sottovoci produrrebbe un doppio conteggio."
    },
    {
      "type": "p",
      "text": "Il perimetro dipende dalla domanda. Se vuoi capire quanta elettricità usa l’intero riscaldamento della casa, una pompa di circolazione esterna al generatore e un’eventuale integrazione separata vanno considerate. Se vuoi invece diagnosticare quando il solo generatore lavora, il suo contatore può essere il punto di partenza. Conserva i subtotali disponibili al posto di fondere misure diverse senza etichette: potrai sempre ricostruire un perimetro più ampio aggiungendo voci non sovrapposte, ma non potrai più dividere un numero privo di origine."
    },
    {
      "type": "p",
      "text": "Un impianto ibrido può anche usare gas. Quel contributo non compare nel contatore elettrico della pompa di calore. Se stai monitorando un sistema ibrido, annota quando risulta attivo l’altro generatore, tieni il gas in una colonna distinta quando il dato è disponibile e non spacciarlo per un consumo assente. Se non sai separare il gas per il riscaldamento da quello usato per altri scopi, la procedura elettrica rimane utile: semplicemente non spiega il costo di tutto il calore consegnato alla casa."
    },
    {
      "type": "h2",
      "text": "Giorno zero: scegli orario, condizioni e fonte",
      "id": "giorno-zero-scegli-orario-condizioni-e-fonte"
    },
    {
      "type": "p",
      "text": "Leggi il contatore a un orario pratico, ad esempio alle 20, e torna alla stessa ora per sette giorni. Ti servono otto letture per ottenere sette differenze. Indica data e ora anche se l’app esporta da sola; alcune schermate raggruppano dalla mezzanotte, mentre il tuo foglio raggruppa da sera a sera. Se confronti curve orarie o dati di rete, allinea i due intervalli. Annota l’ora effettiva in caso di ritardo: un intervallo di 26 ore non equivale a un giorno di 24 ore."
    },
    {
      "type": "p",
      "text": "Scegli una fonte meteo coerente per tutto il registro. Una media giornaliera di una stazione ragionevolmente vicina è un indicatore di contesto, non la temperatura esatta dell’aria che attraversa la macchina. Se nella tua app compare la temperatura esterna misurata dalla sonda dell’impianto, annota quale hai scelto e non sostituirla a metà prova. La media può nascondere una notte fredda e un pomeriggio mite: conserva anche la minima quando hai dubbi su episodi di integrazione o brina."
    },
    {
      "type": "p",
      "text": "Durante la settimana osserva il comportamento normale. Annota orari di riscaldamento e impostazione abituale della temperatura interna, senza cambiare apposta diverse condizioni insieme. Un weekend fuori casa, ospiti, abbondanti docce o l’accensione del camino spostano l’interpretazione prima ancora dei dati del generatore. Non cercare di eliminare queste giornate: segnalarle è ciò che rende utile il registro. Se vuoi provare un nuovo programma concordato con l’installatore, fallo in un secondo periodo e tieni nota di quale singola impostazione è cambiata."
    },
    {
      "type": "h2",
      "text": "Il registro di sette giorni, senza salti logici",
      "id": "il-registro-di-sette-giorni-senza-salti-logici"
    },
    {
      "type": "p",
      "text": "Per ogni intervallo prendi l’ultima lettura cumulativa e sottrai la lettura di inizio periodo. Accanto scrivi temperatura esterna media, condizioni di occupazione, eventi dell’acqua calda e segnalazioni di integrazione disponibili. I cinque valori principali stanno anche su carta: giorno e ore coperte, kWh del circuito, meteo, eventi e controlli da fare. Non serve sostituire le celle vuote con ipotesi. La nota «integrazione non visibile» è più utile di uno zero, perché uno zero suggerisce che il dato sia stato misurato e che il componente non abbia lavorato."
    },
    {
      "type": "p",
      "text": "Nell’esempio illustrativo, la lettura del circuito parte da 1.280,0 kWh. Le letture serali successive sono 1.290,4, 1.302,2, 1.316,7, 1.333,3, 1.348,2, 1.359,8 e 1.370,0 kWh. La differenza settimanale è esattamente 90,0 kWh. Le differenze dei singoli giorni permettono di individuare quando aprire un grafico orario, se già disponibile. Per una verifica semplice, somma i sette differenziali e confrontali con l’ultima lettura meno la prima. Una differenza inattesa spesso segnala un arrotondamento o un’ora saltata, non un nuovo consumo."
    },
    {
      "type": "table",
      "headers": [
        "Intervallo (20→20)",
        "Lettura finale (kWh)",
        "Consumo (kWh)",
        "Contesto dell’esempio"
      ],
      "rows": [
        [
          "1",
          "1.290,4",
          "10,4",
          "—"
        ],
        [
          "2",
          "1.302,2",
          "11,8",
          "—"
        ],
        [
          "3",
          "1.316,7",
          "14,5",
          "—"
        ],
        [
          "4",
          "1.333,3",
          "16,6",
          "2 °C di media, più acqua calda"
        ],
        [
          "5",
          "1.348,2",
          "14,9",
          "—"
        ],
        [
          "6",
          "1.359,8",
          "11,6",
          "—"
        ],
        [
          "7",
          "1.370,0",
          "10,2",
          "8 °C di media, nessun evento annotato"
        ],
        [
          "Sette giorni",
          "Da 1.280,0 a 1.370,0",
          "90,0",
          "Dati illustrativi"
        ]
      ]
    },
    {
      "type": "p",
      "text": "Nella riga con 16,6 kWh la media esterna scende a 2 °C e la famiglia annota più utilizzi di acqua calda. Il giorno da 10,2 kWh ha 8 °C di media esterna e nessun evento registrato. È sensato approfondire la riga da 16,6 kWh, ma non attribuire tutti i 6,4 kWh di differenza alla sola temperatura. Il secondo giorno potrebbe avere avuto più sole o una casa meno occupata; il primo potrebbe avere richiesto più acqua calda. Sono numeri inventati per spiegare il metodo, non consumi medi da aspettarsi né una soglia di buon funzionamento."
    },
    {
      "type": "p",
      "text": "Se manca la lettura del giovedì, non inventare due numeri da confrontare. Hai una differenza valida che copre mercoledì sera–venerdì sera, non due giornate individuali. Puoi mantenerla nel totale settimanale ma non usarla per attribuire il consumo al meteo del giovedì. Un intervallo più ampio con dati affidabili vale più di un grafico giornaliero ricostruito a occhio; dove c’è un grafico storico effettivo, annota la fonte e recupera le letture con gli stessi confini temporali."
    },
    {
      "type": "h2",
      "text": "Riscaldamento, acqua calda e resistenza: come leggere gli scostamenti",
      "id": "riscaldamento-acqua-calda-e-resistenza-come-leggere-gli-scostamenti"
    },
    {
      "type": "p",
      "text": "Un aumento elettrico dopo un periodo intenso di docce può essere coerente con più acqua calda, ma non ti dice quanti kWh siano andati in quella voce. Prima di fare un’ipotesi prova a vedere se il controllore registra un ciclo di produzione per l’accumulo. Se non hai una serie distinta per l’acqua calda, lascia il totale com’è e annota l’evento. Evita prove che disattivano protezioni o cambiano impostazioni igieniche dell’acqua sanitaria: questa è una procedura di osservazione, non di modifica dell’impianto."
    },
    {
      "type": "p",
      "text": "La resistenza integrativa è un altro caso in cui gli orari aiutano più dei totali. Se il controllore la segnala, registra l’evento e verifica nel manuale a quale modalità si riferisce. Un assorbimento più alto può invitare a guardare l’integrazione, ma da solo non ne prova l’attivazione; anche altri componenti e fasi di lavoro cambiano la curva. Non provare a isolarla scollegando circuiti o disabilitando sicurezze. Invia al tecnico il nome della voce com’è sul registro, con la data e l’ora, così può correlare il dato con la configurazione reale."
    },
    {
      "type": "p",
      "text": "Una macchina aria-acqua può eseguire sbrinamenti in determinate condizioni. La guida ENEA sulle [tecnologie per il riscaldamento](https://www.efficienzaenergetica.enea.it/servizi-per/cittadini/interventi-di-efficienza-e-risparmio-energetico-nelle-abitazioni/impianti/riscaldamento/tecnologie-e-etichetta-energetica-riscaldamento.html) spiega perché questa fase può incidere sul consumo. Non c’è però motivo di attribuire ogni breve rialzo del grafico allo sbrinamento. Se l’app non distingue gli eventi, scrivi «picco alle 06:40» anziché «sbrinamento alle 06:40»: è una descrizione che chi fa assistenza può controllare."
    },
    {
      "type": "h2",
      "text": "Con il fotovoltaico, prelievo non significa consumo dell’impianto",
      "id": "con-il-fotovoltaico-prelievo-non-significa-consumo-dell-impianto"
    },
    {
      "type": "p",
      "text": "Il contatore della fornitura dice quanta energia viene prelevata dalla rete da tutta l’abitazione. Un misuratore a valle, dedicato alla pompa di calore, legge la quota che attraversa quel circuito indipendentemente da dove arrivi l’elettricità. Con un impianto fotovoltaico, i due dati possono muoversi in modo diverso: di giorno parte dell’energia può essere autoconsumata; di notte può intervenire l’accumulo, se presente e configurato. Anche senza fotovoltaico, l’energia della lavatrice o del piano a induzione si somma alla lettura di casa e non diventa energia della pompa."
    },
    {
      "type": "p",
      "text": "Prendi lo stesso esempio da 90,0 kWh della pompa di calore. Nella stessa settimana il contatore di rete registra 75,0 kWh prelevati dall’intera casa. La sottrazione di 75 da 90 non misura l’autoconsumo del generatore: 75 comprende anche i carichi domestici e 90 conta energia di tutte le fonti che raggiunge un solo circuito. Per attribuire l’origine alla pompa servono dati compatibili sugli stessi intervalli e un criterio di allocazione esplicitato, specialmente quando più carichi assorbono insieme. Senza quei dati puoi descrivere bene sia l’energia della macchina sia il prelievo di casa, ma non il contributo preciso dell’autoproduzione a quella macchina."
    },
    {
      "type": "p",
      "text": "Anche il costo richiede prudenza. Moltiplicare 90 kWh per un prezzo ipotetico di 0,25 €/kWh dà 22,50 € come scenario aritmetico se tutti i 90 kWh fossero valorizzati allo stesso prezzo. Non è quanto leggerai necessariamente in bolletta: possono cambiare la quota di rete effettivamente attribuibile, i prezzi nelle diverse fasce, le quote fisse e il valore dell’energia autoprodotta. Quando scrivi una stima per il confronto, indica sempre formula e ipotesi; quando vuoi capire il conto reale, conserva prelievo, consumo dedicato e dati del contratto separatamente."
    },
    {
      "type": "h2",
      "text": "Si può calcolare anche il COP reale?",
      "id": "si-puo-calcolare-anche-il-cop-reale"
    },
    {
      "type": "p",
      "text": "Il consumo elettrico non dà da solo il coefficiente di prestazione. Ti serve anche una misura del calore fornito nello stesso periodo, con un confine coerente tra assorbimenti e uscite. Nel [rapporto ENEA sulle misure in campo](https://www.ricercasistemaelettrico.enea.it/archivio-documenti/send/136-report-2016-progetto-d-2/3881-misura-delle-prestazioni-in-campo-di-una-pompa-di-calore-di-grande-taglia.html#page=16) per ricavare il COP in opera si rilevano insieme la potenza elettrica assorbita e quella termica fornita; per un rapporto energetico di periodo, la logica è confrontare energie accumulate nello stesso intervallo. Il rapporto tratta una macchina di grande taglia: è il principio della misura ad essere utile qui, non le prestazioni riportate per quell’impianto."
    },
    {
      "type": "p",
      "text": "Se in uno scenario distinto misuri 252 kWh termici e 90 kWh elettrici, il rapporto è 2,8. Quel numero descrive solo il periodo e il confine scelti. Se aggiungi 8 kWh di un ausiliario esterno che avevi lasciato fuori e l’energia termica misurata resta la stessa, il rapporto diventa circa 2,57. Se il contatore termico non include l’acqua calda ma quello elettrico la include, il problema non si risolve aggiungendo un decimale: prima devi rendere confrontabili i confini. Non usare il COP nominale per dedurre calore effettivo o chiamare SCOP una settimana misurata in casa."
    },
    {
      "type": "h2",
      "text": "Leggi le differenze nella sequenza giusta",
      "id": "leggi-le-differenze-nella-sequenza-giusta"
    },
    {
      "type": "p",
      "text": "Prima controlla che il misuratore non sia stato azzerato, che ogni ora sia documentata e che l’energia sia espressa in kWh. Poi cerca eventi dovuti alle abitudini o al meteo. Da ultimo verifica, dove accessibile, lo storico delle modalità di funzionamento. Se una sola giornata è alta mentre le altre differenze sono coerenti con il contesto, indaga quell’evento prima di cambiare programma. Se più giornate comparabili divergono e il dato sembra affidabile, raccogli le evidenze e chiedi un controllo mirato. Non basta dire che la bolletta o il contatore «sono saliti»: per il tecnico cambia tutto sapere a quale ora, quale circuito e quale modalità."
    },
    {
      "type": "p",
      "text": "Alla fine consegna un riepilogo che chiunque possa ripetere: modello dell’apparecchio, periodo con orari, fonte del dato, totale, confine elettrico noto, condizioni meteo ed eventi da chiarire. Allega, se disponibile, un grafico orario che mostri l’intervallo di un evento e l’eventuale integrazione registrata, non sette schermate ritagliate senza date. La domanda per chi assiste l’impianto può essere concreta: «In questo intervallo il circuito ha misurato 16,6 kWh. Possiamo confermare se l’acqua calda e la resistenza sono comprese nella lettura e cosa indicano gli eventi dell’app?». Avrai un punto di partenza più utile di un paragone con il consumo di un vicino."
    },
    {
      "type": "p",
      "text": "Ripetere il protocollo in un’altra settimana ti aiuta a capire se lo scostamento si presenta nelle stesse condizioni. Per confrontare periodi molto diversi valuta tempi di riscaldamento, temperature e uso d’acqua invece di annualizzare una singola settimana moltiplicandola per 52. Per capire le distinzioni di base tra gli impianti, la [guida alle pompe di calore](/efficienza-energetica/pompe-di-calore-guida) resta il riferimento; qui lo scopo è rendere il consumo di casa leggibile e discutibile con chi ha installato la macchina. Una buona settimana di misure non risponde a tutte le domande, ma ti permette di formulare quella giusta con dati confrontabili."
    }
  ]
};
