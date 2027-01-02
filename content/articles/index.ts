import { miscelatoreDocciaPressione } from "./miscelatore-termostatico-doccia-pressione-portata";
import { scaldacquaValvolaGocce } from "./scaldacqua-valvola-sicurezza-gocciola";
import { valvolaTendaRemota } from "./valvola-termostatica-tenda-sensore-comando-distanza";
import { pompaCaloreBalcone } from "./pompa-calore-balcone-spazio-manutenzione";
import { scaldacquaSottotetto } from "./scaldacqua-pompa-calore-sottotetto-accesso";
import { pompaCaloreAcquaSbrinamento } from "./pompa-calore-acqua-sbrinamento-scarico-gelo";
import { scaldacquaAriaLocale } from "./scaldacqua-pompa-calore-raffredda-locale";
import grandiCantieri2026 from "./grandi-cantieri-2026-genova-perugia-ancona";
import { lavastoviglieBicchieriBianchi } from "./lavastoviglie-bicchieri-bianchi-durezza-acqua-sale";
import { vmcPareteGocce } from "./vmc-parete-gocce-condensa-pioggia";
import { asciugatriceNicchiaColonna } from "./asciugatrice-pompa-calore-nicchia-colonna-scarico";
import { cappaAspiranteFiltrante } from "./cappa-aspirante-filtrante-vapore-scarico";
import { termostatoCameraFredda } from "./termostato-corridoio-camera-fredda-radiatori";
import { passaportoBatteriaConsegna } from "./passaporto-batteria-fotovoltaica-consegna";
import { vmcPortataBocchetteFiltri } from "./vmc-portata-bocchette-filtri";
import { potenzaPompaProgetto } from "./pompa-di-calore-potenza-temperatura-progetto";
import { acquaCaldaAttesaLitri } from "./acqua-calda-rubinetto-attesa-litri";
import { misurareConsumiPompaCalore } from "./misurare-consumi-reali-pompa-di-calore";
import anasCalabria from "./anas-calabria-28-miliardi-ss-106";
import pedemontanaMarche from "./pedemontana-marche-castelraimondo-terzo-stralcio";
import campiFlegreiDl205 from "./dl-205-2026-campi-flegrei-piano-straordinario";
import condono2027 from "./condono-edilizio-2027-condominio-parti-comuni-documenti";
import nuovaGuida from "./battiscopa-pavimento-raccordi-scelta";
import { editorialNative } from "./editorial-native";
import type { Article } from "@/lib/content";
// Efficienza energetica
import { impiantoFotovoltaicoCosti } from "./impianto-fotovoltaico-costi";
import { cappottoTermicoGuida } from "./cappotto-termico-guida";
import { pompeDiCaloreGuida } from "./pompe-di-calore-guida";
import { fotovoltaicoAccumulo } from "./fotovoltaico-con-accumulo";
import { classeEnergeticaApe } from "./classe-energetica-ape";
import { caldaiaVsPompaCalore } from "./caldaia-o-pompa-di-calore";
// Ristrutturazioni
import { ristrutturareCasaCosti2026 } from "./ristrutturare-casa-costi-2026";
import { rifareTetto } from "./rifare-il-tetto-costi";
// Serramenti e infissi
import { serramentiInfissiComeScegliere } from "./serramenti-infissi-come-scegliere";
import { finestrePvc } from "./finestre-pvc-prezzi";
import { porteBlindate } from "./porte-blindate-come-scegliere";
import { tapparelleoscuranti } from "./tapparelle-persiane-oscuranti";
// Incentivi e bonus
import { superbonusIncentivi2026 } from "./superbonus-incentivi-2026";
import { ecobonus2026 } from "./ecobonus-2026-come-funziona";
import { bonusRistrutturazioni2026 } from "./bonus-ristrutturazioni-2026";
import { contoTermico2026 } from "./conto-termico-2026";
// Impianti
import { impiantoElettricoCasa } from "./impianto-elettrico-casa";
import { impiantoIdraulico } from "./impianto-idraulico-casa";
import { vmcVentilazione } from "./vmc-ventilazione-meccanica";
// Materiali da costruzione
import { materialiDaCostruzioneGuida } from "./materiali-da-costruzione-guida";
import { calcestruzzoTipi } from "./calcestruzzo-tipi-caratteristiche";
import { isolantiTermici } from "./isolanti-termici-a-confronto";
import { vendereAlleImpreseEdili } from "./vendere-alle-imprese-edili-rivendite";
import { cappottoTermicoDifettoso } from "./cappotto-termico-difettoso";
// Tecnologie e innovazione
import { miglioriGestionaliEdilizia } from "./migliori-gestionali-edilizia";
import { bimEdilizia } from "./bim-edilizia-cos-e";
import { casaDomotica } from "./casa-domotica-guida";
// Normative
import { sicurezzaCantiere } from "./sicurezza-cantiere-psc-pos";

// Registro di tutti gli articoli. Aggiungere qui ogni nuovo articolo.
import { unitaEsternaPompaCalore } from "./unita-esterna-pompa-calore-rumore-posizione";

export const articles: Article[] = [
  miscelatoreDocciaPressione,
  scaldacquaValvolaGocce,
  valvolaTendaRemota,
  pompaCaloreBalcone,
  scaldacquaSottotetto,
  pompaCaloreAcquaSbrinamento,
  scaldacquaAriaLocale,
  grandiCantieri2026,
  lavastoviglieBicchieriBianchi,
  vmcPareteGocce,
  asciugatriceNicchiaColonna,
  unitaEsternaPompaCalore,
  cappaAspiranteFiltrante,
  termostatoCameraFredda,
  passaportoBatteriaConsegna,
  vmcPortataBocchetteFiltri,
  potenzaPompaProgetto,
  acquaCaldaAttesaLitri,
  misurareConsumiPompaCalore,
  campiFlegreiDl205,
  pedemontanaMarche,
  anasCalabria,
  condono2027,
  nuovaGuida,
  ...editorialNative,
  impiantoFotovoltaicoCosti,
  cappottoTermicoGuida,
  pompeDiCaloreGuida,
  fotovoltaicoAccumulo,
  classeEnergeticaApe,
  caldaiaVsPompaCalore,
  ristrutturareCasaCosti2026,
  rifareTetto,
  serramentiInfissiComeScegliere,
  finestrePvc,
  porteBlindate,
  tapparelleoscuranti,
  superbonusIncentivi2026,
  ecobonus2026,
  bonusRistrutturazioni2026,
  contoTermico2026,
  impiantoElettricoCasa,
  impiantoIdraulico,
  vmcVentilazione,
  materialiDaCostruzioneGuida,
  calcestruzzoTipi,
  isolantiTermici,
  vendereAlleImpreseEdili,
  cappottoTermicoDifettoso,
  miglioriGestionaliEdilizia,
  bimEdilizia,
  casaDomotica,
  sicurezzaCantiere,
];
