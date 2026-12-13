import type { Article } from "@/lib/content";

export const potenzaPompaProgetto: Article = {
  "slug": "pompa-di-calore-potenza-temperatura-progetto",
  "category": "impianti",
  "title": "Pompa di calore: come leggere la potenza alla temperatura di progetto",
  "metaTitle": "Pompa di calore: potenza nominale e resa al freddo",
  "metaDescription": "Come confrontare due pompe di calore aria-acqua: capacità alla stessa temperatura esterna e di mandata, carico della casa ed eventuale integrazione.",
  "abstract": "Per confrontare due pompe di calore aria-acqua, leggi la potenza termica alla stessa temperatura esterna di progetto e con la stessa mandata. Poi confrontala con il carico della casa: la potenza in copertina non basta.",
  "keywordPrimary": "potenza pompa di calore alla temperatura di progetto",
  "keywordsSecondary": [
    "potenza nominale pompa di calore al freddo",
    "come leggere A7 W35",
    "confrontare schede pompa di calore aria acqua"
  ],
  "author": "redazione",
  "publishedAt": "2026-12-13",
  "updatedAt": "2026-12-13",
  "cover": {
    "src": "/editorial-assets/pompa-di-calore-potenza-temperatura-progetto.webp",
    "alt": "Unità esterna di una pompa di calore accanto a una casa in una giornata con brina.",
    "caption": "Immagine illustrativa generata con IA, non ritrae un impianto a cui si riferiscono i valori dell’articolo."
  },
  "ogImage": "/editorial-assets/pompa-di-calore-potenza-temperatura-progetto.webp",
  "faq": [
    {
      "q": "Due pompe di calore nominali da 8 kW rendono uguale al freddo?",
      "a": "Non necessariamente. Confronta la potenza alla stessa temperatura esterna e di mandata, per la stessa modalità e con identico trattamento dell’integrazione."
    },
    {
      "q": "Che cosa indica A7/W35?",
      "a": "È un punto di prova con aria esterna a 7 °C e acqua indicata a 35 °C; controlla la legenda per la definizione sul lato acqua."
    },
    {
      "q": "La potenza a −7 °C è sufficiente per stimare la bolletta?",
      "a": "No. È un dato di capacità a una condizione, non una stima stagionale di energia elettrica assorbita."
    }
  ],
  "related": [
    "misurare-consumi-reali-pompa-di-calore",
    "pompe-di-calore-guida",
    "caldaia-o-pompa-di-calore"
  ],
  "pillar": false,
  "schemaType": "Article",
  "body": [
    {
      "type": "h2",
      "text": "Il dato che confronta davvero due macchine",
      "id": "sezione-0"
    },
    {
      "type": "p",
      "text": "Per confrontare due pompe di calore aria-acqua non partire dal numero più grande stampato sulla proposta. Cerca quanti chilowatt termici la macchina può rendere alla temperatura esterna di progetto della casa e alla temperatura dell’acqua richiesta dai suoi terminali. Poi confronta quel valore con la dispersione stimata per lo stesso punto esterno. Se una delle due temperature è diversa o manca, i numeri non rispondono ancora alla stessa domanda."
    },
    {
      "type": "p",
      "text": "Questo vale soprattutto quando una casa esistente conserva i radiatori. Una brochure può mettere in evidenza la potenza con aria esterna mite e acqua a bassa temperatura. Il preventivo, però, può riguardare un edificio in cui l’acqua deve essere più calda nelle giornate fredde. Non è detto che i radiatori impongano una temperatura particolare; è un dato da far verificare, non una proprietà che si deduce dal nome del terminale."
    },
    {
      "type": "p",
      "text": "Prima di chiedere quale macchina convenga, fai quindi scrivere la domanda per esteso: «A quale temperatura fuori, con quale mandata e in quale modalità di funzionamento questa unità riesce a fornire il calore richiesto dalla casa?». Una risposta con il solo nome commerciale non è una risposta incompleta per pignoleria: non consente di ripetere il confronto dopo che cambia il modello o viene rivisto il progetto."
    },
    {
      "type": "p",
      "text": "Nel metodo di [selezione per climi freddi del Pacific Northwest National Laboratory](https://basc.pnnl.gov/resource-guides/cold-climate-heat-pump-sizing-and-selection), fabbisogno dell’edificio e capacità riportata alla temperatura di progetto sono due grandezze distinte. La guida illustra il principio in un contesto nordamericano. Non è una regola italiana di dimensionamento: per l’aria-acqua va aggiunta esplicitamente la condizione sul lato acqua e va usata la documentazione della macchina realmente proposta."
    },
    {
      "type": "h2",
      "text": "Come leggere la coppia aria e acqua sulla scheda",
      "id": "sezione-5"
    },
    {
      "type": "p",
      "text": "Quando una scheda riporta sigle come A7/W35, sta descrivendo un punto di prova: aria esterna a 7 °C e acqua indicata a 35 °C, normalmente come temperatura di uscita nella tabella in cui compare. Verifica nella legenda cosa rappresenta W e se sono indicate anche la temperatura di ritorno o le relative condizioni. Non trasferire queste definizioni da una brochure all’altra quando il documento specifica qualcosa di diverso."
    },
    {
      "type": "p",
      "text": "A−7/W45 indica un altro punto: l’aria è più fredda e l’acqua richiesta è più calda. Una cifra riferita ad A7/W35 non può essere copiata nella riga A−7/W45. Nemmeno due valori riferiti alla stessa aria esterna ma con acqua a temperature diverse sono intercambiabili. Se i cataloghi usano punti differenti, chiedi al proponente di ricavare le due schede di selezione alla medesima condizione, indicando da dove vengono i dati."
    },
    {
      "type": "p",
      "text": "Un esempio concreto di lettura si trova nella [tabella tecnica aria-acqua di un produttore](https://www.vaillant.com/en/products/arothermplus/): accanto alle righe di capacità a carico parziale compaiono righe distinte che riportano potenza resa, assorbimento e COP per condizioni aria-acqua dichiarate. Il riferimento serve solo a riconoscere etichette e campi, non è un confronto fra prodotti né una raccomandazione di acquisto. L’esempio numerico qui sotto è indipendente da quella scheda."
    },
    {
      "type": "p",
      "text": "Nella stessa pagina potresti vedere una potenza termica, un assorbimento elettrico e un coefficiente di prestazione. La potenza termica è il calore utile per unità di tempo; l’assorbimento è la richiesta elettrica nelle condizioni dichiarate. Il COP è un rapporto fra le due potenze in un punto specifico, a parità di confine di misura. I chilowattora in bolletta sono invece energia accumulata nel tempo: non si leggono direttamente da nessuna di queste tre cifre."
    },
    {
      "type": "p",
      "text": "Lo SCOP aggiunge una prospettiva stagionale secondo le condizioni di riferimento usate per dichiararlo. È utile quando il confronto è omogeneo, ma non risponde da solo a «Quanta potenza ho proprio nella giornata fredda?». Al contrario, una riga di potenza al freddo non dice quanta elettricità userai tutto l’anno. Per non confondere i due piani, tieni il confronto di potenza in una scheda e la stima stagionale in un documento distinto."
    },
    {
      "type": "h2",
      "text": "Prima della macchina viene il fabbisogno della casa",
      "id": "sezione-10"
    },
    {
      "type": "p",
      "text": "Chiedi al tecnico il carico per il riscaldamento degli ambienti nel punto di progetto e le ipotesi che lo sostengono: edificio considerato, locali effettivamente riscaldati e situazione prima o dopo gli interventi previsti. Un unico valore di metri quadrati non distingue una casa esposta su quattro lati da un appartamento intermedio. Anche il consumo passato incorpora abitudini, periodi con ambienti spenti e, se presente, produzione di acqua calda."
    },
    {
      "type": "p",
      "text": "La temperatura esterna da usare non è per forza il minimo che ricordi di aver visto sul balcone. È una condizione di progetto che deve risultare dalla valutazione tecnica per il luogo e l’edificio. Non prenderla da una città vicina solo perché compare in un volantino. Se entrambi i preventivi usano lo stesso numero ma nessuno sa da dove arrivi, hai un accordo apparente, non due calcoli confrontabili."
    },
    {
      "type": "p",
      "text": "Sul lato acqua, chiedi quale mandata è stata ipotizzata nella giornata di progetto e perché. La risposta cambia se alcune stanze perdono più calore e i terminali esistenti non lo restituiscono con acqua meno calda. Può cambiare anche dopo un intervento all’involucro o la sostituzione di un terminale critico. Non anticipare una temperatura più bassa nel confronto se quella modifica è solo un’ipotesi e non è inclusa nella proposta."
    },
    {
      "type": "p",
      "text": "Un caso comune sono due offerte vendute come complete ma basate su perimetri diversi. Una presuppone che restino tutti gli elementi esistenti; l’altra include una modifica ai terminali della stanza più fredda. Prima di considerare la seconda macchina più efficace, chiedi una riga separata che dica cosa cambia nell’edificio, quanto cambia il punto di lavoro e quale prestazione è attesa senza quella modifica. Altrimenti la differenza rischia di restare nascosta."
    },
    {
      "type": "h2",
      "text": "Un confronto con due macchine da otto chilowatt",
      "id": "sezione-15"
    },
    {
      "type": "p",
      "text": "Immagina una casa con fabbisogno di 7,1 kW termici a −7 °C, mandata di progetto di 45 °C e ritorno ipotizzato a 40 °C. Sono numeri didattici, non dati di un Comune o di un immobile reale. I proponenti consegnano una tabella con le stesse condizioni e identificano il calore disponibile con la sola pompa, senza il contributo di una resistenza. La chiameremo prova di lettura delle offerte, non progetto dell’impianto."
    },
    {
      "type": "p",
      "text": "La prima macchina è presentata come 8 kW ad A7/W35. Nel punto di progetto restituisce 5,9 kW con la modalità dichiarata. La differenza fra 7,1 e 5,9 è 1,2 kW. Coprirebbe quindi circa l’83% del carico in quel punto, non l’83% del fabbisogno annuale e non l’83% delle ore. Il numero aiuta a chiedere quale fonte copra l’eventuale differenza, quando e con quale assorbimento complessivo."
    },
    {
      "type": "p",
      "text": "La seconda macchina si presenta anch’essa come 8 kW. Nelle medesime condizioni di confronto dichiara 7,4 kW. Il confronto lascia 0,3 kW sopra il carico stimato, circa il 4%: un margine aritmetico, non una garanzia. Se la scheda B usa un picco di breve durata mentre A usa una condizione sostenibile, i numeri vanno chiesti di nuovo con una definizione equivalente. Lo stesso vale se il trattamento dei cicli di sbrinamento è diverso o non è documentato."
    },
    {
      "type": "p",
      "text": "Ora supponi che il sopralluogo mostri la necessità di una mandata di 50 °C, invece di 45 °C, nelle stesse condizioni esterne. Con dati ipotetici aggiornati a 5,5 kW per A e 6,8 kW per B, il divario diventa rispettivamente 1,6 e 0,3 kW. B non copre più quella condizione con la sola pompa. Non è utile inseguire la marca vincente sulla prima tabella: la decisione è cambiata perché è cambiata un’ipotesi esplicita."
    },
    {
      "type": "p",
      "text": "Terzo passaggio: il proponente di A mostra una cifra di 7,9 kW con una fonte ausiliaria attiva. Non va cancellata dalla discussione: è una nuova offerta con un diverso perimetro di erogazione. Va indicato separatamente quanto fa il generatore principale, quanto può fare l’integrazione nelle condizioni considerate e quali componenti restano operative allo stesso tempo. La verifica della compatibilità elettrica o dell’eventuale generatore integrativo è del tecnico, non si conclude col calcolo 5,9 più 2."
    },
    {
      "type": "h2",
      "text": "Chiedi anche cosa succede quando non fa molto freddo",
      "id": "sezione-21"
    },
    {
      "type": "p",
      "text": "Un impianto non vive tutto l’inverno nel punto di progetto. Ha senso chiedere anche a quale potenza minima la macchina riesce a modulare in un punto rappresentativo di una giornata mite e a quale temperatura dell’acqua è riferita quella cifra. Una macchina con una riserva elevata nella giornata fredda non è automaticamente la scelta migliore: se nelle altre giornate il carico è spesso sotto la potenza minima, serve capire come il sistema gestirà quella differenza."
    },
    {
      "type": "p",
      "text": "Nello stesso esempio, considera un carico ipotetico di 2,4 kW in una giornata mite, con mandata più bassa spiegata dal progetto. I due documenti, se confrontabili, potrebbero indicare minimi di 1,9 e 3,1 kW. La prima macchina avrebbe un punto dichiarato sotto il carico, mentre la seconda partirebbe sopra. Questa è una ragione per chiedere una verifica, non per prevedere un numero di accensioni o dichiarare la prima più efficiente."
    },
    {
      "type": "p",
      "text": "In particolare, non confrontare il minimo dichiarato con mandata a 35 °C di una macchina con il minimo a 45 °C dell’altra, né usare curve che appartengono a unità diverse della stessa famiglia. A volte il marchio pubblica tabelle separate per due unità esterne, regolazioni o combinazioni con moduli interni differenti. Chiedere il codice completo e il riferimento alla pagina originale risolve discussioni che non dipendono dal dimensionamento, ma dall’identità del prodotto."
    },
    {
      "type": "p",
      "text": "Anche l’assenza di una riga è un risultato. Se un preventivo ha soltanto il dato nominale e l’altro ha la tabella completa, scrivi «non documentato» nella colonna mancante, non «zero». Non estrapolare potenza da un altro punto quando i valori sono lontani o c’è un limite operativo nel mezzo. Il [NEEP, che pubblica dati e strumenti per la selezione in clima freddo](https://neep.org/heating-electrification/ccashp-specification-product-list), distingue chiaramente tra capacità a una condizione scelta e quota di carico servita: sono campi da calcolare soltanto se esistono i dati necessari."
    },
    {
      "type": "h2",
      "text": "Le domande che fanno emergere le differenze",
      "id": "sezione-26"
    },
    {
      "type": "p",
      "text": "Metti in una pagina una colonna per ciascun preventivo e una riga per ciascuna condizione. Inizia con temperatura esterna, carico della casa, mandata e ritorno assunti; aggiungi codice completo e revisione del selettore o della scheda. Solo dopo scrivi la capacità della macchina in quel punto, la capacità eventualmente assicurata da una fonte ausiliaria e l’assorbimento elettrico alle condizioni dichiarate separando i contributi quando il dato è disponibile."
    },
    {
      "type": "p",
      "text": "Chiedi poi se la riga dichiarata rappresenti un valore nominale, massimo o comunque mantenibile nelle condizioni riportate; il riferimento testuale è meglio di una deduzione. Fatti spiegare se e come il dato considera lo sbrinamento, senza correggere tu la tabella con una percentuale scelta a caso. Non tutti i documenti riportano le informazioni allo stesso modo e le condizioni del laboratorio non esauriscono quelle del sito reale."
    },
    {
      "type": "p",
      "text": "Individua anche se lo stesso generatore è proposto per l’acqua calda sanitaria, oltre agli ambienti. La temperatura necessaria per l’accumulo sanitario e l’organizzazione dei tempi sono una verifica distinta. Non sommare a freddo una stima per il sanitario e il carico di riscaldamento come se fossero necessariamente contemporanei, né trascurare la produzione sanitaria perché la scheda principale riguarda l’acqua dei radiatori. Chiedi il criterio con cui sono stati messi insieme i due servizi."
    },
    {
      "type": "p",
      "text": "Se l’ausiliario è previsto, lascia uno spazio per le sue condizioni d’intervento, la gestione dei consumi e i limiti concordati. Una soluzione integrata dichiarata non equivale a un difetto. Può essere coerente con determinati obiettivi; dipende da come è progettata, dalla frequenza attesa di intervento e dai vincoli del sito. Non è invece confrontabile con una soluzione solo pompa se una delle due viene presentata senza nominare l’integrazione che sostiene il risultato."
    },
    {
      "type": "h2",
      "text": "Una richiesta pronta da inviare prima di firmare",
      "id": "sezione-31"
    },
    {
      "type": "p",
      "text": "Una domanda utile è: «Potete allegare la scheda della combinazione esatta e indicare capacità termica della sola pompa, capacità con eventuale integrazione e assorbimento al punto di carico dell’edificio? Vorrei che fossero scritte esplicitamente temperatura esterna, mandata, ritorno e definizione della potenza. Potete anche mostrare un punto mite rappresentativo e chiarire in quali condizioni vi aspettate l’intervento della fonte ausiliaria?». È una richiesta di dati, non impone una tecnologia."
    },
    {
      "type": "p",
      "text": "Se ti rispondono soltanto con un COP alto, segnala quale riga rimane senza risposta. Se la mandata minima viene motivata solo con un’affermazione commerciale, chiedi se è stata verificata stanza per stanza o se è un’ipotesi da validare. Se un valore viene da uno strumento di scelta del produttore, fatti conservare l’estratto con data, unità e combinazione: un collegamento alla home del marchio non rende replicabile il risultato."
    },
    {
      "type": "p",
      "text": "Una volta omogenee le capacità, puoi passare a verifiche diverse: rumore nel sito reale, spazio, interventi inclusi, strategie di regolazione e stima dei costi di esercizio. Nessuna di queste è risolta dal paragone su due righe. E solo dopo la messa in servizio ha senso seguire la [guida per misurare i consumi reali della pompa di calore](/impianti/misurare-consumi-reali-pompa-di-calore), che tratta misure e contesto d’uso invece di una promessa da catalogo."
    },
    {
      "type": "p",
      "text": "In sintesi, il minimo utile prima della firma è un punto freddo omogeneo per capire il servizio atteso e un punto mite omogeneo per fare domande sulla modulazione. Se manca uno dei due, non trasformare il vuoto in un voto: indica l’informazione assente e chiedi di completarla. I numeri dell’esempio mostrano quanto basta spostare di pochi gradi un’ipotesi per cambiare la lettura delle offerte. Il progetto effettivo e la compatibilità dell’impianto richiedono la valutazione di un professionista qualificato."
    }
  ]
};
