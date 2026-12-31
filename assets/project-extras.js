/*!
 * project-extras.js — giacomoricciuxui.com
 * Va caricato DOPO main.js e i18n.js. Non modifica main.js: lo estende a runtime.
 * 1) Aggiunge le immagini e la nota "Le slide sono in italiano" nei pannelli dei case study.
 * 2) Traduce in italiano card, pannelli case study e domande della chat quando la lingua è IT.
 */
(function () {
  'use strict';
  if (typeof P === 'undefined' || typeof Q === 'undefined' || !document.getElementById('grid')) return;

  var IMGS = {"homizy": {"0": [{"s": "homizy-mission", "w": 2400, "h": 2547, "c": ["UX mission: put compatibility at the center of the experience. We look for homes, not people.", "UX mission: mettere la compatibilità al centro dell'esperienza. Cerchiamo case, non persone."]}, {"s": "homizy-ux-problem", "w": 2400, "h": 1900, "c": ["The roommate shouldn't be a gamble, but a tangible enrichment.", "Il proprio coinquilino non dovrebbe essere una scommessa, ma un fattore di arricchimento tangibile."]}], "1": [{"s": "homizy-insight-hd", "w": 2400, "h": 1900, "c": ["Practical vs social compatibility, and what it means for the experience.", "Compatibilità pratica e sociale, e cosa significa per l'esperienza."]}], "2": [{"s": "homizy-solution-hd", "w": 2400, "h": 1900, "c": ["ZyMatch & ZyMate: two flows to boost compatibility.", "ZyMatch & ZyMate: due flussi per potenziare la compatibilità."]}, {"s": "homizy-onboarding", "w": 2400, "h": 2154, "c": ["Onboarding questionnaire: the user's habits profile their ideal roommate.", "Questionario di onboarding: le abitudini dell'utente profilano il coinquilino ideale."]}, {"s": "homizy-archetypes-hd", "w": 2400, "h": 2750, "c": ["The four archetypes and their welcome screens.", "I quattro archetipi e le loro schermate di benvenuto."]}]}, "perii": {"1": [{"s": "perii-research-hd", "w": 2400, "h": 1942, "c": ["Four research methods: interviews, desk, field and benchmark.", "Quattro metodi di ricerca: interviste, desk, field e benchmark."]}], "2": [{"s": "perii-onboarding-hd", "w": 2400, "h": 1655, "c": ["Onboarding: a daily tip and guidance to ease bracelet acceptance.", "Onboarding: un consiglio del giorno e indicazioni per facilitare l'accettazione del braccialetto."]}, {"s": "perii-applied", "w": 2400, "h": 2409, "c": ["Applied solutions for caregivers aged 62 on average.", "Soluzioni applicate per caregiver con 62 anni di età media."]}, {"s": "perii-safezone", "w": 2400, "h": 4656, "c": ["The Safe Zone and the emergency phase: reach, call or share the position with a relative.", "La Zona Sicura e la fase di emergenza: raggiungere, chiamare o condividere la posizione con un parente."]}]}, "antianti": {"0": [{"s": "antianti-overview", "w": 2400, "h": 3513, "c": ["Problem overview: for 89% of Gen Z (16-23), an object's value lies in its place within a personal narrative.", "Overview del problema: per l'89% della Gen Z (16-23 anni) il valore di un oggetto sta nella narrazione personale."]}], "1": [{"s": "antianti-problem", "w": 2400, "h": 1655, "c": ["The value drop: Gen Z cares about sustainability, yet only knows the opportunity tied to consumption.", "Il drop di valore: la Gen Z è sensibile alla sostenibilità, ma conosce solo l'opportunità legata al consumo."]}], "2": [{"s": "antianti-solution", "w": 2400, "h": 1655, "c": ["ANTIANTI's goal: counter fast fashion by being fashion, starting from identifying the defect.", "L'obiettivo di ANTIANTI: contrastare il fast fashion essendo fashion, partendo dall'identificazione del difetto."]}, {"s": "antianti-concept", "w": 2400, "h": 1655, "c": ["Ideas, Challenges, Sales: the three pillars of the app.", "Ideas, Sfide, Vendita: i tre pilastri dell'app."]}, {"s": "antianti-features", "w": 2400, "h": 1655, "c": ["Main features: Inspiration, Personal and Sales sections, with Vinted as the marketplace.", "Funzionalità principali: sezioni Ispirazione, Personale e Vendita, con Vinted come marketplace."]}, {"s": "antianti-features-2", "w": 2400, "h": 2439, "c": ["Built to scale: it starts with accessible paths for heavily worn items like T-shirts.", "Pensata per scalare: parte da percorsi accessibili per capi molto consumati come le t-shirt."]}]}, "lumen": {"0": [{"s": "lumen-dashboard", "w": 1280, "h": 839, "c": ["The dashboard: today's priorities, project status, your tasks and risk signals.", "La dashboard: priorità del giorno, stato dei progetti, task personali e segnali di rischio."]}], "2": [{"s": "lumen-ask", "w": 1280, "h": 839, "c": ["Ask Lumen: one search across Slack, Figma and Drive, with suggested questions.", "Chiedi a Lumen: una sola ricerca su Slack, Figma e Drive, con domande suggerite."]}, {"s": "lumen-research", "w": 1280, "h": 839, "c": ["Lumen connects the information: it searches chats, documents, emails and files for the client and project.", "Lumen collega le informazioni: cerca tra chat, documenti, mail e file del cliente e del progetto."]}, {"s": "lumen-answer", "w": 1280, "h": 839, "c": ["The answer: what is relevant now before the call, with the sources to check.", "La risposta: cosa è rilevante ora prima della call, con le fonti da consultare."]}, {"s": "lumen-projects", "w": 1280, "h": 839, "c": ["Workflow tracking, files and resources, decision log and timeline.", "Workflow tracking, file e risorse, decision log e timeline."]}, {"s": "lumen-workload", "w": 1280, "h": 839, "c": ["Workload view: overload risk in the busiest months, with Lumen helping to resolve it.", "Vista sul carico di lavoro: rischio di overload nei mesi più intensi, con Lumen che aiuta a risolverlo."]}]}};
  var IT = {"homizy": {"p": "Piattaforma di coliving", "tag": "Coliving", "d": "Mettere la compatibilità, non i metri quadri, al centro del co-living.", "sec": [{"h": "Il problema", "t": "Homizy nasce da una scelta radicale: credere nella compatibilità, non nei metri quadri. Le persone cercano ancora casa per dimensioni, quartiere e prezzo, ma il co-living non fallisce per mancanza di spazio. Fallisce per mancanza di allineamento.", "sc": 1, "st": [["65%", "delle persone indica gli orari abituali"], ["47%", "indica le abitudini"], ["43%", "indica la comunicazione delle esigenze"]], "pts": [["Dove si rompe davvero", "Il problema non sono mai i metri quadri. È l'allineamento tra le persone.", ["Comunicazione", "Ritmi", "Orari", "Abitudini"]]], "q": "«La convivenza non fallisce a causa degli spazi.»"}, {"h": "Gli insight", "t": "Profilazione utente e room matching nascono da strumenti qualitativi (benchmark e interviste) e quantitativi (sondaggi). Un bisogno è emerso con chiarezza: un sistema capace di trasformare il coinquilino da rischio in un arricchimento concreto.", "sc": 1, "st": [["67%", "compatibilità pratica"], ["33%", "compatibilità sociale"]]}, {"h": "La soluzione: ZyMatch & ZyMate", "t": "Homizy mette le persone al centro e trasforma l'abitare in un'esperienza condivisa costruita sull'affinità. La soluzione ha una doppia anima e potenzia la compatibilità attraverso due flussi distinti: ZyMatch & ZyMate.", "pts": [["1 · Flusso pratico", "Durante l'onboarding l'utente compila un questionario che profila le sue abitudini e gli permette di definire il tipo di coinquilino che cerca. I criteri di matching sono pesati per importanza e il sistema genera tre proposte abitative personalizzate con percentuali di compatibilità complessive e di dettaglio.", ["Orari &amp; pulizia 25%", "Lingua 20%", "Socialità &amp; età 10%", "Cultura, hobby &amp; interessi 5%"]], ["2 · Flusso sociale", "Quattro archetipi definiscono identità e appartenenza, trasformando una casa condivisa in un ecosistema sociale. Dopo l'assegnazione l'utente può esplorare subito la propria casata oppure accedervi in un secondo momento dalla sezione del profilo. Nella pagina dedicata scopre le caratteristiche della casata e i relativi eventi personalizzati. Per chi si trasferisce per lavoro: una comunità già pronta, meno isolamento, più networking e una casa che aiuta a staccare.", ["Metodici", "Sognatori", "Fidati", "Passionali"], "inl"]], "q": "«Mettere la compatibilità al centro dell'esperienza.»"}, {"h": "Riassunto del Progetto", "t": "", "pts": [["Il risultato", "Un prototipo ad alta fedeltà in Figma dell'intero percorso: dal questionario di onboarding alle proposte ordinate con compatibilità complessiva e di dettaglio, fino a un sistema di quattro archetipi che dà un'identità alla parte sociale. Il prototipo è pronto per essere validato con utenti reali.", null, "flat wide"], ["La scelta", "La ricerca ha mostrato che orari (65%), abitudini (47%) e comunicazione delle esigenze (43%) pesano più degli spazi, e che la compatibilità è 67% pratica e 33% sociale. Per questo, invece dei filtri per dimensioni, quartiere e prezzo, ho messo al centro la compatibilità: un questionario pesato che restituisce tre proposte personalizzate, più quattro archetipi che danno un'identità alla parte sociale. La direzione è passata dall'abbinare case all'abbinare persone.", null, "flat wide"], ["Cosa ho imparato", "Con più tempo testerei i pesi dei criteri con coinquilini reali e verificherei se gli archetipi aiutano o limitano il matching. Ho imparato che nei prodotti sociali la logica dietro un abbinamento deve essere chiara quanto l'interfaccia.", null, "flat wide"]]}]}, "lumen": {"p": "Agente AI", "tag": "Agente AI", "d": "Un agente AI, realizzato con Tonidigrigio, che trasforma le informazioni sparse del team in chiarezza.", "sec": [{"h": "Il problema", "po": 1, "t": "È lunedì mattina. Un progetto corre già veloce, ma nessuno ha un quadro chiaro: chiedi a due persone e ricevi due risposte diverse.", "pts": [["Quale task va prioritizzata?", "Dipende da chi chiedi.", null, "flat"], ["Dov'è l'ultimo feedback del cliente?", "Da qualche parte tra Slack, Drive, mail e appunti delle riunioni.", null, "flat"]], "st": [["67%", "del team non sa quanto budget resta su un progetto"], ["73%", "dice che le stime iniziali vengono superate del 30–50%"], ["56%", "vive cambi di priorità almeno tre volte a settimana"], ["40%", "dei documenti di lavoro non raggiunge l'intero team"]]}, {"h": "Gli insight", "t": "Non è un problema di persone. È un problema di informazioni da risolvere. Dove va il tempo? Si perde tra ricerche, allineamenti e recuperi, invece di creare valore. Per questo serve riqualificare il modo di lavorare: nel 2026 abitudini e ambienti di lavoro vanno riqualificati, per migliorare la qualità delle task e delle azioni del team.", "q": "«Non è un problema di persone. È un problema di informazioni.»"}, {"h": "La soluzione: Lumen", "t": "Ora immagina un agente AI integrato direttamente nel flusso di lavoro del team, realizzato in collaborazione con Tonidigrigio. Non un altro strumento da imparare, ma un collega, come un senior gentile: collega le informazioni, monitora lo stato dei progetti, fa emergere i rischi e dà risposte prima che qualcuno debba chiedere. <b>L'agente si fa sentire</b>: meno ricerche, meno incertezza, decisioni migliori:", "ch": ["«Restano 18 ore.»", "«Questa mattina la priorità è cambiata.»", "«Rilevato rischio di sforamento del budget.»"], "pts": [["Chiedi a Lumen", "Una domanda, tante fonti. Lumen cerca tra chat, documenti, mail e file, collega le informazioni e risponde indicando le fonti da consultare, ad esempio «Cosa devo sapere prima della call di oggi?»"], ["Progetti a colpo d'occhio", "Una dashboard con le priorità del giorno, lo stato dei progetti, le tue task e i segnali di rischio, come un budget al 92% con tre settimane rimanenti."], ["Workflow e decisioni", "Il workflow tracking mostra cosa è in corso, in attesa o bloccato, mentre il decision log registra i cambi di priorità e la timeline stima le iterazioni."], ["Carico di lavoro", "Una vista sul carico segnala i mesi a rischio overload e permette a Lumen di aiutare a risolverlo."]], "q": "«Non per lavorare di più, ma per lavorare con chiarezza, in modo più fluido.»"}, {"h": "Riassunto del Progetto", "t": "", "pts": [["Il risultato", "Un prototipo interattivo in Figma con una dashboard giornaliera di priorità e segnali di rischio, una ricerca che risponde con fonti citate, il tracking di workflow e decisioni e una vista sul carico che segnala l'overload.", null, "flat wide"], ["La scelta", "I dati mostravano che il 67% del team non sa quanto budget resta, il 73% vede le stime superate del 30–50%, il 56% affronta cambi di priorità ogni settimana e il 40% dei documenti non raggiunge tutti: non un problema di persone, ma di informazioni. Invece di aggiungere un altro strumento da imparare, la scelta è stata un agente che vive dentro il flusso di lavoro e parla per primo. Collega le fonti, monitora lo stato dei progetti, fa emergere i rischi, e ogni risposta mostra le fonti da cui arriva.", null, "flat wide"], ["Cosa ho imparato", "Con più tempo testerei gli avvisi con team reali per trovare il confine tra utile e rumoroso, e misurerei il tempo risparmiato nella ricerca. Ho imparato che progettare per l'AI significa progettare fiducia: fonti, tono e tempismo contano quanto la risposta.", null, "flat wide"]]}]}, "antianti": {"p": "App mobile", "tag": "App · Fashion", "d": "Un servizio in abbonamento che trasforma i vestiti rovinati in valore.", "sec": [{"h": "Il problema", "t": "In un panorama dominato da fast fashion e acquisti d'impulso, la Generazione Z non ama buttare i vestiti a cui è affezionata, ma è abituata a sostituirli nel momento in cui si rovinano.", "pts": [["Il momento critico", "L'istante in cui un capo smette di rientrare nella storia di chi lo indossa."]], "q": "«Nel XXI secolo nulla è indispensabile.»"}, {"h": "Gli insight", "t": "Il problema non è la mancanza di consapevolezza. È il calo di valore che si verifica quando un capo si rovina: in quel momento non sostiene più l'identità di chi lo indossa e comprare qualcosa di nuovo diventa la soluzione più facile.", "pts": [["Il drop di valore", "Un capo rovinato smette di esprimere chi è l'utente.", null, "tb"], ["Il paradosso", "La Gen Z è molto sensibile alla sostenibilità, ma conosce solo l'opportunità legata al consumo.", null, "tb"]], "q": "«Non una mancanza di consapevolezza: un drop di valore.»"}, {"h": "La soluzione: AntiAnti", "t": "Un servizio digitale in abbonamento che intercetta questo momento critico e lo trasforma in un'opportunità. Non un tutorial di cucito, ma un'esperienza guidata che aiuta a reinterpretare e riparare i capi rovinati per renderli di nuovo desiderabili, e rivendibili.", "pts": [["Sbloccare il potenziale", "Il valore non sta nella perfezione.<br>Ispirato alla filosofia giapponese del Kintsugi, il progetto considera i difetti elementi distintivi, non imperfezioni da nascondere."], ["Sfide graduali", "Le sezioni Ideas, Personale e Vendita permettono di accettare sfide graduali, accumulare punti e sbloccare sfide più complesse ma ad alta vendibilità. Si parte da percorsi accessibili per capi molto consumati come le t-shirt."]], "q": "«Non insegna solo a riparare i vestiti. Cambia il modo in cui si percepisce il valore.»"}, {"h": "Riassunto del Progetto", "t": "", "pts": [["Il risultato", "Un prototipo interattivo in Figma con tre aree (Ideas, Personale, Vendita), un flusso di scansione del difetto, sfide che sbloccano punti e percorsi più complessi e una strada diretta verso Vinted, partendo dalle t-shirt molto consumate.", null, "flat wide"], ["La scelta", "Il problema non è la mancanza di consapevolezza: per la Gen Z il valore di un oggetto sta nel suo posto dentro una narrazione personale, e tra la rottura e il consumo c'è un momento che nessuno progetta. Per questo, invece di un tutorial di cucito, ho scelto un servizio in abbonamento con percorsi guidati che reinterpretano il danno, ispirato al Kintsugi, per rendere il capo di nuovo desiderabile e rivendibile. La vendita è volutamente spostata su Vinted.", null, "flat wide"], ["Cosa ho imparato", "Con più tempo testerei i percorsi con utenti reali per vedere se li completano e mettono in vendita il risultato, ed estenderei oltre le t-shirt. Ho imparato che il valore non sta nella perfezione, ma nello sbloccare il potenziale.", null, "flat wide"]]}]}, "perii": {"p": "Wearable · App mobile", "tag": "Salute", "d": "Un ecosistema digitale di sicurezza che aiuta i malati di Alzheimer e i loro caregiver ad affrontare il wandering.", "sec": [{"h": "Il problema", "t": "In Italia non esistono attualmente soluzioni digitali pensate specificamente per i malati di Alzheimer, e ancora meno per uno dei sintomi più critici e pericolosi: il wandering.", "st": [["3M", "caregiver di malati di Alzheimer in Italia, per lo più familiari del paziente"]], "pts": [["Un rischio che non si può prevedere", "Il wandering non è solo disorientamento. È un comportamento imprevedibile che espone le persone con Alzheimer a rischi seri e lascia i caregiver in uno stato costante di ansia e ipervigilanza: sempre in allerta, senza mai potersi rilassare, anche quando non succede nulla.", null, "tb"], ["Una paura che resta", "È una paura che resta: il pensiero del «e se si allontana?» spesso impedisce alle famiglie di lasciare i propri cari soli, anche per brevi periodi. Anche una commissione veloce diventa motivo di preoccupazione.", null, "tb"]]}, {"h": "Gli insight", "t": "Per capire le persone dietro questo vuoto, la ricerca ha unito interviste, desk research, lavoro sul campo e benchmark. I caregiver hanno in media 62 anni e vivono il wandering come un pensiero frequente: la risposta doveva essere semplice e accessibile.", "sc": 1, "st": [["8", "caregiver intervistati"], ["2", "neuropsicologi"], ["1", "OSS in una struttura specializzata in Alzheimer"], ["62", "età media dei caregiver"]], "pts": [["Come abbiamo ascoltato", "Due script di intervista, uno per i caregiver e uno per i professionisti, più una giornata intera sul campo con un caregiver. Senza progetti digitali italiani da cui imparare, il benchmark ha guardato all'estero e alle app di tracking per animali come Tractive.", ["Interviste", "Desk research", "Field research", "Benchmark"]]]}, {"h": "La soluzione: PERII", "t": "PERII nasce per colmare direttamente questo vuoto: un ecosistema digitale di sicurezza che riduce i rischi del wandering e sostiene pazienti e caregiver. Al centro c'è un braccialetto indossabile con GPS collegato a una semplice app mobile accessibile. L'app è pensata per il caregiver: testi e interlinea più grandi, concetti semplici, attenzione alla thumb zone, una palette simile a WhatsApp e un lettore vocale per chi ha problemi alla vista.", "pts": [["Posizione in tempo reale", "I caregiver possono monitorare la posizione del paziente in qualsiasi momento."], ["Zone sicure", "I caregiver impostano confini predefiniti attorno ai luoghi in cui il paziente può muoversi liberamente."], ["Avvisi immediati", "Un avviso arriva non appena un confine viene superato, con tre scelte: raggiungere la persona, chiamare o condividere la sua posizione con un parente."], ["Un braccialetto pensato per il paziente", "Una batteria facile da cambiare, in un sistema simile ad AirTag, evita lo stress della ricarica quotidiana. Un materiale elastico ma resistente ne impedisce la facile rimozione."]], "q": "«PERII, dove ritrovarti.»"}, {"h": "Riassunto del Progetto", "t": "", "pts": [["Il risultato", "Un concept dell'ecosistema completo, un braccialetto con GPS collegato a un'app pensata per i caregiver, arrivato fino al prototipo. L'onboarding aiuta le famiglie a far accettare il braccialetto, le zone sicure sono disegnate su mappa e gli avvisi immediati arrivano non appena un confine viene superato. Nella fase di emergenza il caregiver ha tre scelte: raggiungere la persona, chiamare o condividere la posizione con un parente.", null, "flat wide"], ["La scelta", "I caregiver hanno in media 62 anni e vivono il wandering come un pensiero frequente: la risposta doveva essere semplice e accessibile. Per questo ho scelto un braccialetto con batteria facile da cambiare, in un sistema simile ad AirTag, per evitare lo stress della ricarica quotidiana, e un materiale elastico ma resistente che ne impedisce la facile rimozione. L'app ha testi e interlinea più grandi, attenzione alla thumb zone, una palette simile a WhatsApp e un lettore vocale per chi ha problemi alla vista.", null, "flat wide"], ["Cosa ho imparato", "Con più tempo testerei l'app con caregiver over 60 nelle routine reali e verificherei GPS e batteria sul campo. Ho imparato che nella cura ogni passaggio in più ha un costo emotivo.", null, "flat wide"]]}]}};
  var QIT = {"sum": ["Riassumi il suo profilo in 2 righe", "Giacomo è un UX/UI Designer junior con sede a Milano, con un background in visual e product design e un Master in UX/UI e Digital Skills a Talent Garden (2025-2026). Progetta esperienze digitali intuitive e significative, con grande attenzione a semplicità, accessibilità e impatto reale sugli utenti."], "skills": ["Quali sono le sue competenze UX/UI più forti?", "User flow mapping, architettura dell'informazione e prototipazione in Figma, supportati da test di usabilità e ragionamento da design system. Si occupa anche di UX writing per sistemi AI."], "results": ["Quali risultati ha ottenuto?", "In Sketchin (2026) ha fatto benchmark dei competitor, mappato le frizioni nella scoperta prodotto e nel checkout, riprogettato la navigazione e ridotto il checkout da 6 a 3 passaggi."], "teams": ["Con che tipo di team lavora meglio?", "I suoi stage sono stati in contesti orientati al prodotto: flussi di checkout e discovery in Sketchin, una piattaforma di coliving in Homizy, progetti di prodotto e spazio in Biagetti Design Group. Si trova bene nei team che valorizzano chiarezza, decisioni centrate sull'utente e cura del dettaglio."], "best": ["Quale progetto lo rappresenta meglio?", "Homizy è la panoramica migliore: flussi end-to-end per prenotazione e spazi condivisi, più prototipi Figma ad alta fedeltà focalizzati su chiarezza e minor carico cognitivo. Lumen, AntiAnti e PERII aggiungono ampiezza. Vuoi approfondire Homizy?"], "h_role": ["Che ruolo ha avuto in Homizy?", "Ha lavorato come UX/UI Designer in stage nel 2026 sulla piattaforma di coliving, occupandosi di user flow, prototipi e iterazioni dell'interfaccia."], "h_flows": ["Come ha ristrutturato la prenotazione in Homizy?", "Ha progettato user flow end-to-end per la piattaforma, ristrutturando il funzionamento di prenotazione e interazioni negli spazi condivisi."], "h_proto": ["Cosa ha prototipato in Figma?", "Prototipi ad alta fedeltà costruiti a partire dai flussi, per migliorare la chiarezza della navigazione e ridurre il carico cognitivo."], "h_iter": ["Come ha iterato sull'interfaccia?", "Ha affinato le soluzioni di interfaccia sulla base del ragionamento sull'usabilità e della coerenza delle interazioni su più punti di contatto."], "others": ["Quali altri progetti sono presenti?", "Il portfolio include anche Lumen, AntiAnti e PERII, ognuno con un case study scorrevole."], "tools": ["Che strumenti usa?", "Figma e Miro per design e collaborazione, Rhinoceros e Blender per il 3D, e la Adobe Suite per il lavoro visivo."], "contact": ["Come posso contattarlo?", "Il modo più semplice è l'email a riccigiacomo300@gmail.com, oppure LinkedIn."], "approach": ["Come affronta il design?", "Come un processo di problem solving: capire i bisogni degli utenti, tradurre gli insight in user flow e costruire wireframe e prototipi che bilanciano usabilità e chiarezza visiva. Progetta con grande attenzione a semplicità, accessibilità e impatto reale sugli utenti."], "interest": ["Cosa cerca adesso?", "Gli interessa soprattutto progettare soluzioni semplici per sistemi complessi e vuole crescere in un team collaborativo in cui contribuire, imparare in fretta e prendersi la responsabilità delle sfide di design."], "where": ["Dove si trova?", "A Milano. È aperto a opportunità in sede, ibride o da remoto."], "projects": ["Quali progetti ci sono nel portfolio?", "Quattro case study, ognuno su un problema reale: Homizy (compatibilità nel co-living), Lumen (un agente AI per la chiarezza nei team), AntiAnti (un'app di moda che trasforma il danno in valore) e PERII (un ecosistema di sicurezza per il wandering nell'Alzheimer). Quale vuoi approfondire?"], "p_homizy": ["Raccontami di Homizy", "Homizy è una piattaforma di coliving nata da una scelta radicale: credere nella compatibilità, non nei metri quadri. Si cerca casa per dimensioni, quartiere e prezzo, ma il co-living non fallisce per mancanza di spazio: fallisce per mancanza di allineamento su comunicazione, ritmi, orari e abitudini."], "h_research": ["Com'è stata fatta la ricerca di Homizy?", "Con strumenti qualitativi (benchmark e interviste) e quantitativi (sondaggi). La ricerca ha indicato come principali frizioni gli orari abituali (65% delle persone), le abitudini (47%) e la comunicazione delle esigenze (43%)."], "h_insights": ["Quali sono stati gli insight di Homizy?", "Le persone contano più degli eventi; l'equilibrio nasce da affinità emotive e di valori; la comunicazione favorisce l'armonia; e il legame tra culture diverse è fonte di valore. La compatibilità si divide inoltre in 67% pratica e 33% sociale: il coinquilino può diventare un arricchimento tangibile, non un rischio."], "h_solution": ["Qual è la soluzione di Homizy?", "Due flussi, ZyMatch & ZyMate. Il flusso pratico profila le abitudini con un questionario di onboarding e pesa i criteri (orari e pulizia 25%, lingua 20%, socialità ed età 10%, cultura, hobby e interessi 5%), poi propone tre case personalizzate con compatibilità complessiva e di dettaglio. Il flusso sociale usa quattro archetipi (Metodici, Sognatori, Fidati, Passionali) per definire identità e appartenenza."], "p_lumen": ["Raccontami di Lumen", "Lumen è un agente AI per i flussi di lavoro dei team, realizzato con Tonidigrigio. È lunedì mattina e un progetto corre veloce, ma nessuno ha un quadro chiaro: ore di budget, priorità e feedback del cliente sono sparsi tra Slack, Drive, mail e appunti delle riunioni. Non è un problema di persone, è un problema di informazioni."], "l_data": ["Quali numeri sostengono il problema di Lumen?", "Il 67% del team non sa quanto budget resta su un progetto, il 73% dice che le stime iniziali vengono superate del 30–50%, il 56% vive cambi di priorità almeno tre volte a settimana e il 40% dei documenti di lavoro non raggiunge l'intero team. Il tempo va in ricerche, allineamenti e recuperi invece che nel creare valore."], "l_solution": ["Cosa fa l'agente di Lumen?", "Un agente AI integrato nel flusso di lavoro, non un altro strumento da imparare: un collega che collega le informazioni, monitora lo stato dei progetti, fa emergere i rischi e dà risposte prima che qualcuno debba chiedere, come «Restano 18 ore» o «Questa mattina la priorità è cambiata». L'obiettivo non è lavorare di più, ma lavorare con chiarezza."], "p_antianti": ["Raccontami di AntiAnti", "AntiAnti è un'app di moda nata da un insight chiaro: la Gen Z non ama buttare i vestiti a cui è affezionata, ma li sostituisce appena si rovinano. Il problema è il calo di valore quando un capo si macchia, si strappa o perde la sua «postabilità»: non sostiene più l'identità di chi lo indossa."], "a_solution": ["Qual è la soluzione di AntiAnti?", "Un servizio digitale in abbonamento che intercetta quel momento critico: non un tutorial di cucito, ma un'esperienza guidata che aiuta a reinterpretare e riparare i capi rovinati per renderli di nuovo desiderabili, e rivendibili. Ispirato al Kintsugi, considera i difetti elementi distintivi e non da nascondere, spostando l'acquisto compulsivo verso un atteggiamento più consapevole, creativo e potenzialmente redditizio."], "p_perii": ["Raccontami di PERII", "PERII è un ecosistema digitale di sicurezza per le persone con Alzheimer e i loro caregiver. In Italia non esistono soluzioni digitali dedicate alla malattia, e ancora meno al wandering: un comportamento imprevedibile che espone i pazienti a rischi seri e lascia i caregiver in ansia e ipervigilanza costanti."], "pe_solution": ["Come funziona PERII?", "Al centro c'è un braccialetto indossabile con GPS collegato a una semplice app mobile accessibile. I caregiver possono monitorare la posizione del paziente in tempo reale, impostare zone sicure e ricevere avvisi immediati se vengono superati i confini stabiliti."], "pe_research": ["Com'è stata fatta la ricerca di PERII?", "Interviste a 8 caregiver, 2 neuropsicologi e 1 OSS in una struttura per l'Alzheimer, più desk research, una giornata sul campo con un caregiver e un benchmark di app estere e prodotti di tracking per animali. I caregiver hanno in media 62 anni, quindi l'app usa testi più grandi, concetti semplici e un lettore vocale."], "topic_me": ["Voglio sapere di Giacomo", "Certo. Il suo profilo, come lavora, cosa cerca adesso, competenze e strumenti, dove si trova: cosa ti interessa?"], "restart": ["↺ Ricomincia", ""], "hello": ["Ciao!", "Ciao! Posso parlarti di Giacomo o dei suoi progetti. Da dove vuoi iniziare?"], "thanks": ["Grazie!", "Prego! Vuoi continuare: Giacomo o i progetti?"], "experience": ["Che esperienze lavorative ha?", "Tre stage: Sketchin (2026, UX/UI Designer), dove ha analizzato discovery e checkout, riprogettato la navigazione e ridotto il checkout da 6 a 3 passaggi; Homizy (2026, UX/UI Designer), con flussi end-to-end e prototipi Figma per una piattaforma di coliving; e Biagetti Design Group (2023, Product Designer), su progetti di prodotto e di spazio."], "education": ["Dove ha studiato?", "Un Master in UX/UI e Digital Skills a Talent Garden Milano (2025-2026) e una laurea triennale in Product Design all'Accademia di Belle Arti di Rimini (2021-2025)."]};
  var KWIT = {"sum": "riassunto riassumi profilo presentazione", "skills": "competenze skill punti forza", "results": "risultati obiettivi impatto checkout", "teams": "team squadra cultura collaborare", "best": "progetto progetti portfolio rappresenta", "tools": "strumenti tool software figma", "contact": "contatto contatti email contattare linkedin assumere", "h_role": "ruolo homizy", "h_flows": "prenotazione flusso flussi", "h_proto": "prototipo prototipi figma", "h_iter": "iterare interfaccia", "others": "altri progetti lumen antianti perii", "approach": "approccio metodo processo progetta", "interest": "cerca obiettivi crescere interessa interessi", "where": "dove basato milano remoto ibrido sede", "projects": "progetti lavori case study portfolio", "p_homizy": "homizy coliving convivenza compatibilità", "h_research": "ricerca sondaggi interviste benchmark", "h_insights": "insight scoperte", "h_solution": "soluzione zymatch zymate archetipi matching", "p_lumen": "lumen agente tonidigrigio", "l_data": "numeri dati statistiche budget", "l_solution": "soluzione agente flusso", "p_antianti": "antianti moda app", "a_solution": "soluzione kintsugi abbonamento riparazione", "p_perii": "perii alzheimer wandering caregiver", "pe_solution": "braccialetto gps soluzione zona sicura", "pe_research": "ricerca interviste", "topic_me": "giacomo lui profilo persona", "experience": "esperienza esperienze lavoro stage tirocinio carriera", "education": "studio studiato formazione laurea master università scuola accademia"};
  var QNEW = {"approach": {"q": "How does he approach design?", "a": "As a problem-solving process: understanding user needs, translating insights into user flows, and building wireframes and prototypes that balance usability and visual clarity. He designs with strong attention to simplicity, accessibility and real user impact.", "n": ["interest", "skills", "projects"]}, "interest": {"q": "What is he looking for next?", "a": "He is particularly interested in designing simple solutions for complex systems, and wants to grow within a collaborative team where he can contribute, learn quickly and take ownership of design challenges.", "n": ["where", "contact", "projects"]}, "where": {"q": "Where is he based?", "a": "Milan. He is open to on-site, hybrid or remote opportunities.", "n": ["contact", "interest", "projects"]}, "projects": {"q": "What projects are in the portfolio?", "a": "Four case studies, each solving a real problem: Homizy (co-living compatibility), Lumen (an AI agent for team clarity), AntiAnti (a fashion app that turns damage into value) and PERII (a safety ecosystem for Alzheimer's wandering). Which one do you want to explore?", "b": [{"p": "homizy"}, {"p": "lumen"}, {"p": "antianti"}, {"p": "perii"}], "n": ["p_homizy", "p_lumen", "p_antianti", "p_perii"]}, "p_homizy": {"q": "Tell me about Homizy", "a": "Homizy is a co-living platform born from a radical choice: believing in compatibility, not in square meters. People search for homes by size, neighborhood and price, but co-living doesn't fail for lack of space. It fails for lack of alignment in communication, rhythms, schedules and habits.", "b": [{"l": "View Homizy", "p": "homizy"}], "n": ["h_research", "h_insights", "h_solution", "projects"]}, "h_research": {"q": "How was Homizy researched?", "a": "With qualitative tools (benchmarks and interviews) and quantitative ones (surveys). Research pointed to usual schedules (65% of people), habits (47%) and how needs are communicated (43%) as the main friction points.", "n": ["h_insights", "h_solution", "projects"]}, "h_insights": {"q": "What were Homizy's key insights?", "a": "People matter more than events; balance is rooted in emotional and value-based affinities; communication fosters harmony; and the connection between different cultures is a source of value. Compatibility also splits into 67% practical and 33% social, so the roommate can become a tangible enrichment, not a risk.", "n": ["h_solution", "h_research", "projects"]}, "h_solution": {"q": "What is Homizy's solution?", "a": "Two flows, ZyMatch & ZyMate. The practical flow profiles habits in an onboarding questionnaire and weights the criteria (schedules and cleanliness 25%, language 20%, sociality and age 10%, culture, hobbies and interests 5%), then proposes three personalized homes with overall and detailed compatibility. The social flow uses four archetypes (Methodical, Dreamers, Trustworthy, Passionate) to define identity and belonging.", "b": [{"l": "View Homizy", "p": "homizy"}], "n": ["h_research", "h_insights", "projects"]}, "p_lumen": {"q": "Tell me about Lumen", "a": "Lumen is an AI agent for team workflows, built with Tonidigrigio. It's Monday morning and a project is moving fast, but no one has a clear picture: budget hours, priorities and client feedback are scattered across Slack, Drive, emails and meeting notes. It isn't a people problem, it's an information problem.", "b": [{"l": "View Lumen", "p": "lumen"}], "n": ["l_data", "l_solution", "projects"]}, "l_data": {"q": "What numbers back Lumen's problem?", "a": "67% of the team doesn't know how much budget remains on a project, 73% say initial estimates are exceeded by 30–50%, 56% see priorities shift at least three times a week, and 40% of working documents never reach the entire team. Time goes into searching, aligning and catching up instead of creating value.", "n": ["l_solution", "p_lumen", "projects"]}, "l_solution": {"q": "What does the Lumen agent do?", "a": "An AI agent embedded in the team's workflow, not another tool to learn: a teammate that connects information, tracks project health, surfaces risks and delivers answers before people have to ask, like “18 hours remaining” or “Priority changed this morning”. The goal isn't to work harder, but to work with clarity.", "b": [{"l": "View Lumen", "p": "lumen"}], "n": ["l_data", "p_lumen", "projects"]}, "p_antianti": {"q": "Tell me about AntiAnti", "a": "AntiAnti is a fashion app born from a clear insight: Gen Z doesn't like throwing away clothes they feel attached to, yet replaces them the moment they get damaged. The issue is the value drop when a garment gets stained, torn or loses its “postability”: it no longer supports the user's identity.", "b": [{"l": "View AntiAnti", "p": "antianti"}], "n": ["a_solution", "projects"]}, "a_solution": {"q": "What is AntiAnti's solution?", "a": "A subscription-based digital service that intercepts that critical moment: not a sewing tutorial, but a guided experience that helps users reinterpret and repair damaged clothes to make them desirable, and resellable, again. Inspired by Kintsugi, it reframes flaws as distinctive elements rather than defects to hide, shifting compulsive purchasing toward a more conscious, creative and potentially profitable mindset.", "b": [{"l": "View AntiAnti", "p": "antianti"}], "n": ["p_antianti", "projects"]}, "p_perii": {"q": "Tell me about PERII", "a": "PERII is a digital safety ecosystem for people with Alzheimer's and their caregivers. In Italy there are no dedicated digital solutions for the disease, and even fewer for wandering: an unpredictable behavior that exposes patients to serious risks and keeps caregivers in constant anxiety and hypervigilance.", "b": [{"l": "View PERII", "p": "perii"}], "n": ["pe_solution", "pe_research", "projects"]}, "pe_solution": {"q": "How does PERII work?", "a": "At its core is a GPS-enabled wearable bracelet connected to a simple, accessible mobile app. Caregivers can monitor the patient's real-time location, set safe zones and receive instant alerts if predefined boundaries are crossed.", "b": [{"l": "View PERII", "p": "perii"}], "n": ["pe_research", "p_perii", "projects"]}, "pe_research": {"q": "How was PERII researched?", "a": "Interviews with 8 caregivers, 2 neuropsychologists and 1 care worker (OSS) in an Alzheimer's facility, plus desk research, a full day in the field with a caregiver and a benchmark of foreign apps and pet-tracking products. Caregivers are 62 on average, so the app uses larger text, simple concepts and a voice reader.", "n": ["pe_solution", "p_perii", "projects"]}, "topic_me": {"q": "I'd like to know about Giacomo", "a": "Of course. His profile, how he works, what he's looking for next, his skills and tools, where he's based: what interests you?", "n": ["sum", "approach", "interest", "skills", "tools", "where", "results", "contact"]}, "restart": {"q": "↺ Start over", "a": ""}, "hello": {"q": "Hi!", "a": "Hi! I can tell you about Giacomo or about his projects. Where do you want to start?", "n": ["topic_me", "projects"]}, "thanks": {"q": "Thanks!", "a": "You're welcome! Want to keep exploring: Giacomo or the projects?", "n": ["topic_me", "projects"]}, "experience": {"q": "What is his work experience?", "a": "Three internships: Sketchin (2026, UX/UI Designer), where he analyzed discovery and checkout, re-architected navigation and cut the checkout from 6 steps to 3; Homizy (2026, UX/UI Designer), with end-to-end flows and Figma prototypes for a coliving platform; and Biagetti Design Group (2023, Product Designer), on product and spatial design.", "n": ["education", "results", "projects"]}, "education": {"q": "Where did he study?", "a": "A Master in UX/UI and Digital Skills at Talent Garden Milan (2025-2026) and a Bachelor's Degree in Product Design at Accademia di Belle Arti, Rimini (2021-2025).", "n": ["experience", "skills", "projects"]}};
  var QEDIT = {"sum": {"a": "Giacomo is a Junior UX/UI Designer based in Milan, with a background in visual and product design and a Master in UX/UI and Digital Skills from Talent Garden (2025-2026). He designs intuitive, meaningful digital experiences with strong attention to simplicity, accessibility and real user impact.", "n": ["approach", "experience", "projects", "where"]}};
  var KWNEW = {"approach": "approach process method design think", "interest": "looking next grow team goals interested", "where": "where based location milan remote hybrid onsite", "projects": "projects work cases portfolio", "p_homizy": "homizy coliving compatibility", "h_research": "homizy research survey interview benchmark", "h_insights": "homizy insights insight findings", "h_solution": "homizy solution zymatch zymate archetypes matching", "p_lumen": "lumen agent tonidigrigio", "l_data": "lumen numbers data stats budget", "l_solution": "lumen solution agent workflow", "p_antianti": "antianti fashion app", "a_solution": "antianti solution kintsugi subscription repair", "p_perii": "perii alzheimer wandering caregiver", "pe_solution": "perii bracelet gps solution safe zone", "pe_research": "perii research interviews", "topic_me": "giacomo about him profile person", "experience": "experience work internship job sketchin biagetti career", "education": "study studied education degree master university school"};
  var ROOTNEW = ["topic_me", "projects", "sum", "skills", "where", "contact"];
  var ENO = {"homizy": {"sec": [{"h": "The problem", "t": "Homizy was born from a radical choice: believing in compatibility, not in square meters. People still search for homes by size, neighborhood and price, but co-living doesn't fail for lack of space. It fails for lack of alignment.", "sc": 1, "st": [["65%", "of people name usual schedules"], ["47%", "name habits"], ["43%", "name how needs are communicated"]], "pts": [["Where it really breaks", "The gap is never the square meters. It is the alignment between people.", ["Communication", "Rhythms", "Schedules", "Habits"]]], "q": "“Co-living doesn't fail because of the spaces.”"}, {"h": "The insights", "t": "User profiling and room matching were built on two kinds of evidence: qualitative tools (benchmarks and interviews) and quantitative ones (surveys). One need came out clearly: a system capable of turning the roommate from a risk into a tangible enrichment.", "sc": 1, "st": [["67%", "practical compatibility"], ["33%", "social compatibility"]]}, {"h": "The Solution: ZyMatch & ZyMate", "t": "Homizy puts people at the center and turns housing into a shared experience built on affinity. The solution has a dual nature, enhancing compatibility through two distinct flows: ZyMatch & ZyMate.", "pts": [["1 · Practical flow", "During onboarding, users complete a questionnaire that profiles their habits and lets them define the type of roommate they are looking for. Matching criteria are weighted by importance, and the system generates three personalized housing proposals showing overall and detailed compatibility percentages.", ["Schedules &amp; cleanliness 25%", "Language 20%", "Sociality &amp; age 10%", "Culture, hobbies &amp; interests 5%"]], ["2 · Social flow", "Four archetypes define identity and belonging, turning a shared flat into a social ecosystem. After the assignment, users can explore their house right away or come back to it later from their profile. On its dedicated page they discover the house's characteristics and its personalized events. For people who move for work: a ready-made community, less isolation, easier networking and a home that helps them switch off.", ["Methodical", "Dreamers", "Trustworthy", "Passionate"], "inl"]], "q": "“Putting compatibility at the center of the experience.”"}, {"h": "Project Summary", "t": "", "pts": [["The outcome", "A high-fidelity Figma prototype of the full journey: from the onboarding questionnaire to ranked proposals with overall and detailed compatibility, up to a system of four archetypes that gives the social side an identity. The prototype is ready to be validated with real users.", null, "flat wide"], ["The choice", "Research showed that schedules (65%), habits (47%) and how needs are communicated (43%) weigh more than the spaces, and that compatibility is 67% practical and 33% social. So, instead of filters by size, neighborhood and price, I put compatibility at the center: a weighted questionnaire that returns three personalized proposals, plus four archetypes that give the social side an identity. The direction shifted from matching homes to matching people.", null, "flat wide"], ["What I learned", "With more time I would test the criteria weights with real roommates and check whether the archetypes help or limit matching. I learned that in social products, the logic behind a match has to be as clear as the interface.", null, "flat wide"]]}]}, "antianti": {"sec": [{"h": "The problem", "t": "In a landscape dominated by fast fashion and impulse buying, Generation Z doesn't like throwing away clothes they feel attached to, yet is used to replacing them the moment they get damaged.", "pts": [["The critical moment", "The instant a piece stops fitting the user's story."]], "q": "“In the 21st century, nothing is indispensable.”"}, {"h": "The insights", "t": "The issue is not lack of awareness. It's the value drop that happens when a garment gets damaged: in that moment the piece no longer supports the user's identity, and the easiest solution becomes buying something new.", "pts": [["The value drop", "A damaged garment stops expressing who the user is.", null, "tb"], ["The paradox", "Gen Z is very sensitive to sustainability, yet only sees the opportunity tied to consumption.", null, "tb"]], "q": "“Not a lack of awareness: a value drop.”"}, {"h": "The Solution: AntiAnti", "t": "A subscription-based digital service that intercepts this critical moment and turns it into an opportunity. Not a sewing tutorial, but a guided experience that helps users reinterpret and repair damaged clothes to make them desirable, and resellable, again.", "pts": [["Unlocking potential", "The value is not in perfection.<br>Inspired by the Japanese philosophy of Kintsugi, flaws become distinctive elements rather than defects to hide."], ["Gradual challenges", "Ideas, Personal and Sales sections let users take on gradual challenges, earn points and unlock more complex ones with high resale potential. It starts with accessible paths for heavily worn items like T-shirts."]], "q": "“It doesn't just teach how to fix clothes. It changes how value is perceived.”"}, {"h": "Project Summary", "t": "", "pts": [["The outcome", "An interactive Figma prototype with three areas (Ideas, Personal, Sales), a defect-scan flow, challenges that unlock points and more complex paths, and a direct route to Vinted, starting with heavily worn T-shirts.", null, "flat wide"], ["The choice", "The issue isn't lack of awareness: for Gen Z an object's value lies in its place within a personal narrative, and between breakage and consumption there is a moment nobody designs. So, instead of a sewing tutorial, I chose a subscription service with guided paths that reinterpret the damage, inspired by Kintsugi, to make the piece desirable and resellable again. Selling is deliberately moved to Vinted.", null, "flat wide"], ["What I learned", "With more time I would test the paths with real users to see whether they finish them and list the result, and extend beyond T-shirts. I learned that the value is not in perfection, but in unlocking potential.", null, "flat wide"]]}]}, "perii": {"sec": [{"h": "The problem", "t": "In Italy there are currently no dedicated digital solutions designed specifically for Alzheimer's patients, and even fewer addressing one of the most critical and dangerous symptoms: wandering.", "st": [["3M", "Alzheimer's caregivers in Italy, most of them related to the patient"]], "pts": [["A risk that can't be predicted", "Wandering is not just disorientation. It is an unpredictable behavior that exposes people with Alzheimer's to serious risks, and it leaves caregivers in a constant state of anxiety and hypervigilance: always alert, never able to relax, even when nothing is happening.", null, "tb"], ["A fear that stays", "It is a fear that stays: the thought of “what if they walk away?” often prevents families from leaving their loved ones alone, even for short periods of time. Even a quick errand becomes a source of worry.", null, "tb"]]}, {"h": "The insights", "t": "To understand the people behind the gap, the research combined interviews, desk research, field work and a benchmark. Caregivers are 62 years old on average and live wandering as a frequent thought, so the answer had to be simple and accessible.", "sc": 1, "st": [["8", "caregivers interviewed"], ["2", "neuropsychologists"], ["1", "care worker (OSS) in an Alzheimer's facility"], ["62", "average age of caregivers"]], "pts": [["How we listened", "Two interview scripts, one for caregivers and one for professionals, plus a full day in the field with a caregiver. With no Italian digital project to learn from, the benchmark looked abroad and at pet-tracking apps like Tractive.", ["Interviews", "Desk research", "Field research", "Benchmark"]]]}, {"h": "The Solution: PERII", "t": "PERII was designed to address this gap directly: a digital safety ecosystem that reduces the risks of wandering while supporting both patients and caregivers. At its core is a GPS-enabled wearable bracelet connected to a simple, accessible mobile app. The app is built around the caregiver: larger text and line spacing, simple concepts, attention to the thumb zone, a WhatsApp-like palette and a voice reader for those with vision problems.", "pts": [["Real-time location", "Caregivers can monitor the patient's location at any moment."], ["Safe zones", "Caregivers set predefined boundaries around places where the patient can move freely."], ["Instant alerts", "An alert arrives as soon as a boundary is crossed, with three choices: reach the person, call, or share their position with a relative."], ["A bracelet built around the patient", "An easy-to-change battery, in an AirTag-like system, avoids the stress of daily recharging. An elastic yet resistant material prevents easy removal."]], "q": "“PERII, where to find you again.”"}, {"h": "Project Summary", "t": "", "pts": [["The outcome", "A concept of the full ecosystem, a GPS bracelet connected to an app built for caregivers, taken through to a prototype. Onboarding helps families make the bracelet acceptable, safe zones are drawn on a map and instant alerts arrive as soon as a boundary is crossed. In the emergency phase the caregiver has three choices: reach the person, call, or share the position with a relative.", null, "flat wide"], ["The choice", "Caregivers are 62 on average and live wandering as a frequent thought: the answer had to be simple and accessible. So I chose a bracelet with an easy-to-change battery, in an AirTag-like system, to avoid the stress of daily recharging, and an elastic yet resistant material that prevents easy removal. The app has larger text and line spacing, thumb-zone attention, a WhatsApp-like palette and a voice reader for those with vision problems.", null, "flat wide"], ["What I learned", "With more time I would test the app with caregivers over 60 in real routines and verify GPS and battery in the field. I learned that in care, every extra step has an emotional cost.", null, "flat wide"]]}]}, "lumen": {"d": "An AI agent, built with Tonidigrigio, that turns scattered team information into clarity.", "sec": [{"h": "The problem", "po": 1, "t": "It's Monday morning. A project is already moving fast, but no one has a clear picture: ask two people and you get two different answers.", "pts": [["Which task should be prioritized?", "It depends on who you ask.", null, "flat"], ["Where's the latest client feedback?", "Somewhere between Slack, Drive, emails and meeting notes.", null, "flat"]], "st": [["67%", "of the team doesn't know how much budget remains on a project"], ["73%", "say initial estimates are exceeded by 30–50%"], ["56%", "experience shifting priorities at least three times a week"], ["40%", "of working documents never reach the entire team"]]}, {"h": "The insights", "t": "This isn't a people problem. It's an information problem that needs to be fixed. Where does the time go? Time is spent searching, aligning and catching up instead of creating value. That is why we need to requalify how we work: in 2026, work habits and environments need to be requalified to improve the quality of tasks, and the quality of the team's actions.", "q": "“It isn't a people problem. It's an information problem.”"}, {"h": "The Solution: Lumen", "t": "Now imagine an AI agent embedded directly into the team's workflow, built in collaboration with Tonidigrigio. Not another tool to learn, but a teammate, like a kind senior colleague: it connects information, tracks project health, surfaces risks and delivers answers before people have to ask. <b>The agent speaks up</b>: less searching, less uncertainty, better decisions:", "ch": ["“18 hours remaining.”", "“Priority changed this morning.”", "“Budget overrun risk detected.”"], "pts": [["Ask Lumen", "One question, many sources. Lumen searches chats, documents, emails and files, links the information and answers with the sources to check, like “What do I need to know before today's call?”"], ["Projects at a glance", "A dashboard with the day's priorities, project status, your tasks and risk signals, such as a budget at 92% with three weeks left."], ["Workflow and decisions", "Workflow tracking shows what is in progress, waiting or blocked, while a decision log records priority changes and a timeline estimates iterations."], ["Workload", "A workload view warns of overload months and lets Lumen help resolve it."]], "q": "“Not to work harder, but to work with clarity, in a smoother way.”"}, {"h": "Project Summary", "t": "", "pts": [["The outcome", "An interactive Figma prototype with a daily dashboard of priorities and risk signals, a search that answers with cited sources, workflow and decision tracking, and a workload view that flags overload.", null, "flat wide"], ["The choice", "The data showed that 67% of the team doesn't know how much budget remains, 73% see estimates exceeded by 30–50%, 56% face shifting priorities every week and 40% of documents never reach everyone: not a people problem, an information problem. Rather than adding another tool to learn, the choice was an agent that lives inside the workflow and speaks first. It connects sources, tracks project health and surfaces risks, and every answer shows the sources it comes from.", null, "flat wide"], ["What I learned", "With more time I would test the alerts with real teams to find the line between useful and noisy, and measure the time saved on searching. I learned that designing for AI means designing trust: sources, tone and timing matter as much as the answer.", null, "flat wide"]]}]}};
   // Rimozioni richieste (italiano e inglese)
  delete IT.perii.sec[1].pts;      // PERII: "Come abbiamo ascoltato" + Interviste, Desk, Field, Benchmark
  delete ENO.perii.sec[1].pts;     // PERII: stessa parte in inglese ("How we listened")
  delete IT.antianti.sec[1].pts;   // ANTIANTI: "Il drop di valore" e "Il paradosso"
  delete ENO.antianti.sec[1].pts;  // ANTIANTI: "The value drop" e "The paradox"
 
    // LUMEN: frasi integrate nel testo de "Il problema"
  delete IT.lumen.sec[0].pts;
  delete ENO.lumen.sec[0].pts;
  IT.lumen.sec[0].t  += " Quale task va prioritizzata? Dipende da chi chiedi. Dov'è l'ultimo feedback del cliente? Da qualche parte tra Slack, Drive, mail e appunti delle riunioni.";
  ENO.lumen.sec[0].t += " Which task should be prioritized? It depends on who you ask. Where's the latest client feedback? Somewhere between Slack, Drive, emails and meeting notes.";
  
   // HOMIZY: tolto il blocco "Dove si rompe davvero" (con Comunicazione, Ritmi, Orari, Abitudini)
  delete IT.homizy.sec[0].pts;
  delete ENO.homizy.sec[0].pts;
  
    // ANTIANTI: "Il momento critico" integrato nel testo de "Il problema"
  delete IT.antianti.sec[0].pts;
  delete ENO.antianti.sec[0].pts;
  IT.antianti.sec[0].t  += " Il momento critico è l'istante in cui un capo smette di rientrare nella storia di chi lo indossa.";
  ENO.antianti.sec[0].t += " The critical moment is the instant a piece stops fitting the user's story.";
  
  
    // ===== RIMOZIONE PROGETTO LUMEN =====
  delete P.lumen; delete IT.lumen; delete ENO.lumen; delete IMGS.lumen;
  delete QNEW.p_lumen; delete QNEW.l_data; delete QNEW.l_solution;
  QNEW.projects.b = QNEW.projects.b.filter(function (x) { return x.p !== 'lumen'; });
  QNEW.projects.n = QNEW.projects.n.filter(function (x) { return x !== 'p_lumen'; });
  QNEW.projects.a = "Three case studies, each solving a real problem: Homizy (co-living compatibility), AntiAnti (a fashion app that turns damage into value) and PERII (a safety ecosystem for Alzheimer's wandering). Which one do you want to explore?";
  QIT.projects[1] = "Tre case study, ognuno su un problema reale: Homizy (compatibilità nel co-living), AntiAnti (un'app di moda che trasforma il danno in valore) e PERII (un ecosistema di sicurezza per il wandering nell'Alzheimer). Quale vuoi approfondire?";
  Q.others.b = Q.others.b.filter(function (x) { return x.p !== 'lumen'; });
  Q.others.a = "The portfolio also features AntiAnti and PERII, each with a scrollable case study.";
  QIT.others[1] = "Il portfolio include anche AntiAnti e PERII, ognuno con un case study scorrevole.";
  Q.best.a = "Homizy is the best overview: end-to-end flows for booking and shared spaces, plus high-fidelity Figma prototypes focused on clarity and lower cognitive load. AntiAnti and PERII add range. Want to dive into Homizy?";
  QIT.best[1] = "Homizy è la panoramica migliore: flussi end-to-end per prenotazione e spazi condivisi, più prototipi Figma ad alta fedeltà focalizzati su chiarezza e minor carico cognitivo. AntiAnti e PERII aggiungono ampiezza. Vuoi approfondire Homizy?";
  
  
    // ===== HOMIZY: rifiniture =====
  // 1) Tolgo i pulsanti-dato (65% / 47% / 43% e 67% / 33%)
  delete IT.homizy.sec[0].st;   delete ENO.homizy.sec[0].st;
  delete IT.homizy.sec[1].st;   delete ENO.homizy.sec[1].st;
  // 2) I due flussi diventano parte del discorso della soluzione (niente più card separate)
  delete IT.homizy.sec[2].pts;  delete ENO.homizy.sec[2].pts;
    IT.homizy.sec[0].q = "«La convivenza non fallisce a causa degli spazi, ma delle abitudini.»";
  ENO.homizy.sec[0].q = "“Co-living doesn't fail because of the spaces, but because of habits.”";
     IT.homizy.d = "Una stanza è solo l'inizio. Capire le abitudini, i bisogni e gli stili di vita delle persone è ciò che fa sentire un posto davvero giusto. HOMIZY collega queste intuizioni attraverso un'esperienza di matching personalizzata e un flusso di prenotazione senza attriti.";
  ENO.homizy.d = "A room is just the beginning. Understanding people's habits, needs and lifestyles is what makes a place feel right. HOMIZY connects these insights through a personalized matching experience and a frictionless booking flow.";
   IT.perii.d = "PERII colma il divario tra indipendenza e protezione attraverso un ecosistema digitale connesso, pensato per sostenere le persone che vivono con l'Alzheimer e chi si prende cura di loro.";
  ENO.perii.d = "PERII bridges the gap between independence and protection through a connected digital ecosystem designed to support people living with Alzheimer's and the ones who care for them."; 
    IT.antianti.d = "Non tutto ciò che si rovina è destinato a essere buttato. Ispirata alla bellezza dell'imperfezione, ANTIANTI ripensa il rapporto tra moda e consumo attraverso un servizio in abbonamento costruito su riparazione, riuso e riscoperta.";
  ENO.antianti.d = "Not everything damaged is meant to be discarded. Inspired by the beauty of imperfection, ANTIANTI reimagines the relationship between fashion and consumption through a subscription service built around repair, reuse and rediscovery.";
    delete IT.antianti.sec[0].q;  delete ENO.antianti.sec[0].q;
    delete IT.antianti.sec[1].q;  delete ENO.antianti.sec[1].q;
  IT.homizy.sec[2].t += "<br><br>Il primo è il flusso pratico: durante l'onboarding l'utente compila un questionario che profila le sue abitudini e gli permette di definire il tipo di coinquilino che cerca. I criteri di matching sono pesati per importanza (orari e pulizia 25%, lingua 20%, socialità ed età 10%, cultura, hobby e interessi 5%) e il sistema genera tre proposte abitative personalizzate con percentuali di compatibilità complessive e di dettaglio.<br><br>Il secondo è il flusso sociale: quattro archetipi (Metodici, Sognatori, Fidati, Passionali) definiscono identità e appartenenza, trasformando una casa condivisa in un ecosistema sociale. Dopo l'assegnazione l'utente può esplorare subito la propria casata oppure accedervi in un secondo momento dalla sezione del profilo. Nella pagina dedicata scopre le caratteristiche della casata e i relativi eventi personalizzati. Per chi si trasferisce per lavoro: una comunità già pronta, meno isolamento, più networking e una casa che aiuta a staccare.";
  ENO.homizy.sec[2].t += "<br><br>The first is the practical flow: during onboarding, users complete a questionnaire that profiles their habits and lets them define the type of roommate they are looking for. Matching criteria are weighted by importance (schedules and cleanliness 25%, language 20%, sociality and age 10%, culture, hobbies and interests 5%), and the system generates three personalized housing proposals showing overall and detailed compatibility percentages.<br><br>The second is the social flow: four archetypes (Methodical, Dreamers, Trustworthy, Passionate) define identity and belonging, turning a shared flat into a social ecosystem. After the assignment, users can explore their house right away or come back to it later from their profile. On its dedicated page they discover the house's characteristics and its personalized events. For people who move for work: a ready-made community, less isolation, easier networking and a home that helps them switch off.";
  // 3) Sottotitolo dentro la pagina del progetto Homizy
  var _metaLine = metaLine;
  metaLine = function (o) {
       var PM = { homizy: ['Coliving Mobile App · UX/UI Project', 'App mobile per il coliving · Progetto UX/UI'], antianti: ['Anti Fashion Mobile App · UX/UI Project', 'App mobile Anti Fashion · Progetto UX/UI'], perii: ['eHealth Mobile App · UX/UI Project', 'App mobile eHealth · Progetto UX/UI'] };
    for (var pk in PM) { if (o === P[pk]) return PM[pk][isIt() ? 1 : 0]; }
    return _metaLine(o);
  };
 
    // ===== PERII: il dato dei caregiver entra nel discorso =====
  delete IT.perii.sec[0].st;    delete ENO.perii.sec[0].st;
    delete IT.perii.sec[0].pts;   delete ENO.perii.sec[0].pts;
  IT.perii.sec[0].t  += " Il wandering non è solo disorientamento. È un comportamento imprevedibile che espone le persone con Alzheimer a rischi seri e lascia i caregiver in uno stato costante di ansia e ipervigilanza: sempre in allerta, senza mai potersi rilassare, anche quando non succede nulla. È una paura che resta: il pensiero del «e se si allontana?» spesso impedisce alle famiglie di lasciare i propri cari soli, anche per brevi periodi. Anche una commissione veloce diventa motivo di preoccupazione. I caregiver di malati di Alzheimer in Italia sono 3 milioni, per lo più familiari del paziente.";
  ENO.perii.sec[0].t += " Wandering is not just disorientation. It is an unpredictable behavior that exposes people with Alzheimer's to serious risks, and it leaves caregivers in a constant state of anxiety and hypervigilance: always alert, never able to relax, even when nothing is happening. It is a fear that stays: the thought of “what if they walk away?” often prevents families from leaving their loved ones alone, even for short periods of time. Even a quick errand becomes a source of worry. Alzheimer's caregivers in Italy number 3 million, most of them related to the patient.";
  IT.perii.sec[0].t  += " I caregiver di malati di Alzheimer in Italia sono 3 milioni, per lo più familiari del paziente.";
  ENO.perii.sec[0].t += " Alzheimer's caregivers in Italy number 3 million, most of them related to the patient.";
  
  
    // ===== PERII: i numeri della ricerca entrano nel discorso degli insight =====
  delete IT.perii.sec[1].st;    delete ENO.perii.sec[1].st;
  IT.perii.sec[1].t  = "Per capire le persone dietro questo vuoto, la ricerca ha unito interviste, desk research, lavoro sul campo e benchmark, coinvolgendo 8 caregiver intervistati, 2 neuropsicologi e 1 OSS di una struttura specializzata in Alzheimer. I caregiver hanno in media 62 anni e vivono il wandering come un pensiero frequente: la risposta doveva essere semplice e accessibile.";
  ENO.perii.sec[1].t = "To understand the people behind the gap, the research combined interviews, desk research, field work and a benchmark, involving 8 caregivers interviewed, 2 neuropsychologists and 1 care worker (OSS) in an Alzheimer's facility. Caregivers are 62 years old on average and live wandering as a frequent thought, so the answer had to be simple and accessible.";
  
    // PERII: via tutta la sezione “Il problema” (titolo, testo, card e dati); le immagini, se ci sono, restano
  IT.perii.sec[0].h = "";  ENO.perii.sec[0].h = "";
  IT.perii.sec[0].t = "";  ENO.perii.sec[0].t = "";
  delete IT.perii.sec[0].pts;  delete ENO.perii.sec[0].pts;
  delete IT.perii.sec[0].st;   delete ENO.perii.sec[0].st;
  (function () {
    var sp = document.createElement('style');
    sp.textContent = '#pv[data-proj="perii"] .sc[data-i="0"] h2:empty,#pv[data-proj="perii"] .sc[data-i="0"] .d:empty{display:none}#pv[data-proj="perii"] .sc[data-i="0"]:not(:has(figure)){display:none}';
    document.head.appendChild(sp);
  })();
  
   delete IT.perii.sec[2].q;  delete ENO.perii.sec[2].q;
    IT.perii.sec[2].pts  = [IT.perii.sec[2].pts[2],  IT.perii.sec[2].pts[3],  IT.perii.sec[2].pts[0],  IT.perii.sec[2].pts[1]];
  ENO.perii.sec[2].pts = [ENO.perii.sec[2].pts[2], ENO.perii.sec[2].pts[3], ENO.perii.sec[2].pts[0], ENO.perii.sec[2].pts[1]];
    // ===== PERII (La soluzione): restano le due card larghe; le altre due diventano citazioni =====
  [IT, ENO].forEach(function (D) {
    var s = D.perii.sec[2];
    var A = s.pts.filter(function (a) { return /^(Avvisi immediati|Instant alerts)$/.test(a[0]); });
    var B = s.pts.filter(function (a) { return /^(Un braccialetto|A bracelet)/.test(a[0]); });
    s.pts = A.concat(B);
  });
  // Sunto dei bisogni mostrato nelle card della home
  var NEEDS = {
    homizy: ['Compatibility between people and social needs.', 'Compatibilità tra persone e bisogni sociali.'],
    lumen: ['Information complexity and work processes.', 'Complessità informativa e processi di lavoro.'],
    antianti: ['Commercial experience and brand identity.', 'Esperienza commerciale e identità di marca.'],
    perii: ['Safety, accessibility and coordination between devices and people.', 'Sicurezza, accessibilità e coordinamento tra dispositivi e persone.']
  };
  // Skill da evidenziare nel Design Stack (inglese e italiano)
  var HL = ['figma', 'rhinoceros', 'blender', 'prototyping', 'prototipazione', 'branding', 'user research', 'adaptability', 'adattabilità', 'ux writing for ai systems', 'ux writing per sistemi ai'];
  // Nuova introduzione della home
  var INTRO = {
        en: 'I\u2019m a UX/UI Designer with a background in Product Design, focused on anticipating evolving user needs and exploring emerging possibilities to shape intuitive, meaningful digital experiences through creative concepts and thoughtful UX Copywriting.',
    it: 'Sono un UX/UI Designer con un background in Product Design, concentrato nell\u2019anticipare i bisogni in evoluzione degli utenti e nell\u2019esplorare le possibilità emergenti per dare forma a esperienze digitali intuitive e significative, attraverso concept creativi e un UX Copywriting curato.',
    chips: ['UX Research', 'Product Thinking', 'Interaction Design']
  };
  var NOTE = ['Slides are in Italian, the original project language.', 'Le slide sono in italiano, la lingua originale del progetto.'];
  var CHAT = {
    hi: ["Hi! I'm Giacomo's AI assistant. Pick a question below, or type your own, for a quick overview of his profile and work.", "Ciao! Sono l'assistente AI di Giacomo. Scegli una domanda qui sotto, o scrivine una tua, per una rapida panoramica del suo profilo e del suo lavoro."],
    nf: ["I can answer questions about Giacomo's profile, skills, tools and projects. Try one of these:", "Posso rispondere a domande sul profilo, le competenze, gli strumenti e i progetti di Giacomo. Prova una di queste:"]
  };

  function isIt() { return document.documentElement.lang === 'it'; }
  function L(en, it) { return isIt() ? it : en; }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  var el = function (id) { return document.getElementById(id); };

  // Testi inglesi aggiornati (prima di salvare le copie originali)
  Object.keys(ENO).forEach(function (k) { P[k].sec = clone(ENO[k].sec); if (ENO[k].d) P[k].d = ENO[k].d; });

  // Chat: nuove domande/risposte su Giacomo e sui progetti
  Object.keys(QNEW).forEach(function (k) { Q[k] = QNEW[k]; KW[k] = KWNEW[k] || ''; });
  Object.keys(QEDIT).forEach(function (k) { Object.keys(QEDIT[k]).forEach(function (f) { Q[k][f] = QEDIT[k][f]; }); });
  ROOT.length = 0; ROOTNEW.forEach(function (r) { ROOT.push(r); });

  // Copie originali (inglese)
  var EN = {}, ENQ = {}, ENKW = {}, lastKey = null;
  Object.keys(IT).forEach(function (k) { var o = P[k]; EN[k] = { p: o.p, tag: o.tag, d: o.d, sec: clone(o.sec) }; });
  Object.keys(Q).forEach(function (k) {
    ENQ[k] = { q: Q[k].q, a: Q[k].a, b: Q[k].b ? clone(Q[k].b) : null };
    ENKW[k] = KW[k] || '';
  });

  // Stile
  var st = document.createElement('style');
  st.textContent = '.shot{margin:28px 0 0}.shot img{display:block;width:100%;height:auto;border-radius:16px}' +
    '.shot figcaption{font-size:13px;opacity:.65;margin-top:8px}.slides-note{font-size:13px;opacity:.65;font-style:italic}' +
    '#pv{transition:opacity .38s cubic-bezier(.65,0,.35,1),transform .38s cubic-bezier(.65,0,.35,1)}' +
    '#pv:not([hidden]){animation:pv-in .5s cubic-bezier(.2,.7,.2,1) both}' +
    '@keyframes pv-in{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}' +
    '#pv.is-closing{opacity:0;transform:translateY(28px);pointer-events:none}' +
    '@media(prefers-reduced-motion:reduce){#pv,#pv:not([hidden]){animation:none;transition:none}}' +
               'html{scrollbar-gutter:stable}html:has(#pv:not([hidden])){scrollbar-width:none;scrollbar-gutter:auto}' +
    '#pv .sc[data-i="3"] .pts{display:grid!important;grid-template-columns:1fr!important;gap:36px!important}#pv .sc[data-i="3"] .d:empty{display:none}#pv .sc[data-i="3"] .pt{position:relative;width:100%!important;max-width:none!important;padding-top:22px!important}#pv .sc[data-i="3"] .pt h3{font-family:inherit;font-style:italic;font-weight:600;font-size:1.3em;margin-bottom:10px}#pv .sc[data-i="3"] .pt p{width:100%;max-width:none;line-height:1.75;text-align:justify;text-justify:inter-word;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:break-word}#pv .sc[data-i="3"] .pt::before{content:"";position:absolute;left:0;top:0;width:100%;height:3px;border-radius:3px;background:linear-gradient(90deg,rgba(90,176,255,.35) 0%,#4aa8ff 35%,#bfeaff 50%,#4aa8ff 65%,rgba(90,176,255,.35) 100%);background-size:220% 100%;transform-origin:left center;animation:sum-sweep 3s linear infinite,hl-glow 2.8s ease-in-out infinite}#pv .sc[data-i="3"].sum-anim .pt{opacity:0;transform:translateY(34px);filter:blur(8px);transition:opacity .7s ease,transform .8s ease,filter .7s ease}#pv .sc[data-i="3"].sum-anim .pt::before{opacity:0;transform:scaleX(0);transition:transform .8s ease,opacity .5s ease}#pv .sc[data-i="3"].sum-anim .pt h3,#pv .sc[data-i="3"].sum-anim .pt p{opacity:0;filter:blur(6px);transition:opacity .6s ease,transform .6s ease,filter .6s ease}#pv .sc[data-i="3"].sum-anim .pt h3{transform:translateX(-16px)}#pv .sc[data-i="3"].sum-anim .pt p{transform:translateY(14px)}#pv .sc[data-i="3"].sum-anim .pt.in{opacity:1;transform:none;filter:blur(0px);transition:opacity 1.4s cubic-bezier(.22,1,.36,1),transform 1.4s cubic-bezier(.22,1,.36,1),filter 1.2s cubic-bezier(.22,1,.36,1)}#pv .sc[data-i="3"].sum-anim .pt.in::before{opacity:1;transform:scaleX(1);transition:transform 1.5s cubic-bezier(.22,1,.36,1) .15s,opacity .9s ease .15s}#pv .sc[data-i="3"].sum-anim .pt.in h3{opacity:1;transform:none;filter:blur(0px);transition:opacity 1.2s ease .3s,transform 1.3s cubic-bezier(.22,1,.36,1) .3s,filter 1.1s ease .3s}#pv .sc[data-i="3"].sum-anim .pt.in p{opacity:1;transform:none;filter:blur(0px);transition:opacity 1.3s ease .5s,transform 1.4s cubic-bezier(.22,1,.36,1) .5s,filter 1.2s ease .5s}@keyframes sum-sweep{from{background-position:110% 0}to{background-position:-110% 0}}@media(prefers-reduced-motion:reduce){#pv .sc[data-i="3"] .pt::before{animation:none}#pv .sc[data-i="3"].sum-anim .pt,#pv .sc[data-i="3"].sum-anim .pt *,#pv .sc[data-i="3"].sum-anim .pt::before{opacity:1!important;transform:none!important;filter:none!important;transition:none!important}}' +
    '#grid .card{position:relative;animation:hl-glow 3.2s ease-in-out infinite}#grid .card::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;z-index:3;pointer-events:none;background:conic-gradient(from var(--hl-a),rgba(90,176,255,0) 0%,rgba(90,176,255,0) 60%,#4aa8ff 80%,#bfeaff 92%,rgba(90,176,255,0) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:hl-spin 3.2s linear infinite}' +
    'a.btn.big{position:relative;animation:hl-glow 3s ease-in-out infinite}a.btn.big::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:2px;z-index:3;pointer-events:none;background:conic-gradient(from var(--hl-a),rgba(90,176,255,0) 0%,rgba(90,176,255,0) 60%,#4aa8ff 80%,#bfeaff 92%,rgba(90,176,255,0) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:hl-spin 3s linear infinite}' +
    '@media(prefers-reduced-motion:reduce){#grid .card,#grid .card::before,a.btn.big,a.btn.big::after{animation:none}}' +
    '#grid .card{position:relative}.hl-ring{position:absolute;inset:0;border-radius:inherit;padding:2.5px;pointer-events:none;z-index:2;background:conic-gradient(from var(--hl-a),rgba(90,176,255,0) 0%,rgba(90,176,255,0) 55%,#4aa8ff 78%,#bfeaff 90%,rgba(90,176,255,0) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:hl-spin 3.2s linear infinite}' +
    '.btn.hl-btn{position:relative}.btn.hl-btn>.hl-ring{inset:-4px}@media(prefers-reduced-motion:reduce){.hl-ring{animation:none}}' +
    '@property --hl-a{syntax:"<angle>";initial-value:0deg;inherits:false}@keyframes hl-spin{to{--hl-a:360deg}}@keyframes hl-glow{0%,100%{box-shadow:0 0 6px rgba(74,168,255,.25)}50%{box-shadow:0 0 16px rgba(74,168,255,.55)}}' +
    '.chips span.hl{position:relative;isolation:isolate;border-color:rgba(90,176,255,.55)!important;animation:hl-glow 2.8s ease-in-out infinite}' +
    '.chips span.hl::before{content:"";position:absolute;inset:-2px;border-radius:inherit;padding:2px;background:conic-gradient(from var(--hl-a),rgba(90,176,255,0) 0%,rgba(90,176,255,0) 60%,#4aa8ff 80%,#bfeaff 92%,rgba(90,176,255,0) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:hl-spin 2.8s linear infinite;pointer-events:none}' +
    '@media(prefers-reduced-motion:reduce){.chips span.hl,.chips span.hl::before{animation:none}}' +
    '.card .need{font-size:.86em;line-height:1.4;opacity:.85;margin:6px 0 10px}' +
    '.intro-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 6px}' +
    '#pv .pt.inl .chips{flex-wrap:nowrap!important;gap:6px!important}#pv .pt.inl .chips span{white-space:nowrap;font-size:.82em!important;padding:.25em .65em!important}@media(max-width:640px){#pv .pt.inl .chips{flex-wrap:wrap!important}}' +
    '#pv .chips.agent{margin:16px 0 26px}' +
    '#pv .pt.wide{grid-column:1/-1!important;width:100%!important;max-width:none!important}' +
    '#pv:is([data-proj="lumen"],[data-proj="antianti"],[data-proj="perii"]) .sc[data-i="2"] .pts{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}' +
    '#pv .chips.tbx{display:block;margin:0 0 12px}#pv .chips.tbx>span{display:block!important;white-space:normal!important;border-radius:18px!important;padding:14px 18px!important;text-align:left;line-height:1.5}#pv .chips.tbx b{display:block;margin-bottom:4px;color:var(--gr-blue,#1d5be0);font-weight:800;font-size:1.1em}#pv .chips.tbx em{display:block;font-style:normal;opacity:.92}' +
    '#pv .chips.blue span{background:var(--gr-grad,linear-gradient(135deg,#5ab0ff 0%,#1d5be0 100%))!important;color:var(--gr-fg,#fff)!important;border-color:transparent!important}' +
    '#pv .pt.sm{padding:10px 14px!important;max-width:460px;align-self:flex-start!important;height:auto!important;min-height:0!important;flex:0 0 auto!important;margin-bottom:0!important}#pv .pt.sm>*:last-child{margin-bottom:0!important}#pv .pt.sm h3{margin:0 0 3px;font-size:.95em}#pv .pt.sm p{font-size:.86em;line-height:1.4;margin:4px 0 0}#pv .pt.sm .chips{margin-top:8px;gap:6px}#pv .pt.sm .chips span{font-size:.8em!important;padding:.2em .65em!important}' +
    '#pv .pt.ctr{grid-column:1/-1;justify-self:center;margin-left:auto!important;margin-right:auto!important;width:min(100%,560px);flex:0 0 min(100%,560px)}' +
    '#pv .pt.flat{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important}' +
    '#pv .chips.tb{margin:0 0 10px}' +
    '#pv[data-proj="lumen"] .stats{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important}' +
    '#pv .chips.data{margin:20px 0 28px}#pv .chips.data b{margin-right:6px}#pv .sc>.chips.data+.pts{margin-top:8px}' +
    ['homizy', 'antianti', 'perii'].map(function (p) { var b = '#pv[data-proj="' + p + '"] .sc[data-i="'; return b + '0"] .stat,' + b + '1"] .stat,' + b + '0"] .pt:not(.tb),' + b + '1"] .pt:not(.tb)'; }).join(',') +
    '{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transform:none!important}' +
    '@keyframes pv-in{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}' +
    '#pv.pv-in{animation:pv-in .5s cubic-bezier(.2,.7,.2,1) both}' +
    '#pv.pv-out{opacity:0;transform:translateY(28px);transition:opacity .38s cubic-bezier(.65,0,.35,1),transform .38s cubic-bezier(.65,0,.35,1);pointer-events:none}' +
    '@media(prefers-reduced-motion:reduce){#pv.pv-in{animation:none}#pv.pv-out{transition:none}}' +
    ':root[data-theme=dark] .shot figcaption,:root[data-theme=dark] .slides-note{color:#fff;opacity:1}' +
    '@media(prefers-color-scheme:dark){:root:not([data-theme=light]) .shot figcaption,:root:not([data-theme=light]) .slides-note{color:#fff;opacity:1}}';
  document.head.appendChild(st);

    var ENIMGS = {
    homizy: {
      "0": ["Homizy copertina en.png", "homizy ux mission english.jpg", "homizy ux research english.jpg"],
      "1": ["homizy insight english.jpg"],
      "2": ["homizy zymatch & zymate english.jpg", "homizy onboarding english.jpg"]
    },
    lumen: {
      "0": ["Lumen Copertina en.png"],
      "2": ["lumen dashboard english.jpg", "Lumen Wiki english.png", "Lumen Wiki 2 english.png", "Lumen Wiki 3 english.png", "lumen answer english.jpg", "Lumen Project english.png", "Lumen Workload 4 prima parte english.png", "Lumen Workload seconda parte english.png"]
    },
    antianti: {
      "0": ["antianti copertina english.png", "antianti il problema overview english.png"],
      "1": ["antianti value drop english .png"],
      "2": ["antianti solution english.png", "antianti ideas english.png", "antianti features english.png"]
    },
    perii: {
      "0": ["perii copertina english.png"],
      "1": ["perii interviews english.jpg"],
      "2": ["perii onboarding english.jpg", "perii caregivers english.jpg"]
    }
  };
  function figs(key, i) {
    if (!isIt() && ENIMGS[key]) {
      var en = ENIMGS[key][String(i)] || [];
      return en.map(function (f) {
        var alt = f.replace(/\.\w+$/, '').replace(/\s+(english|en)\s*$/i, '').replace(/"/g, '&quot;');
        return '<figure class="shot"><img src="assets/images/' + encodeURIComponent(f) + '" alt="' + alt + '" loading="lazy" decoding="async"></figure>';
      }).join('');
    }
    return figsIT(key, i);
  }
  function figsIT(key, i) {
    var list = (IMGS[key] || {})[String(i)] || [];
    return list.map(function (m) {
      return '<figure class="shot"><img src="assets/images/' + m.s + (isIt() ? '' : '-en') + '.webp"' + (isIt() ? '' : ' data-fb="assets/images/' + m.s + '.webp"') + ' width="' + m.w + '" height="' + m.h +
        '" alt="' + m.c[0].replace(/"/g, '&quot;') + '" loading="lazy" decoding="async"><figcaption>' + m.c[isIt() ? 1 : 0] + '</figcaption></figure>';
    }).join('');
  }

  // Versione estesa di secHTML (stessa struttura dell'originale + immagini + nota)
  window.secHTML = function (o) {
    var key = Object.keys(P).filter(function (k) { return P[k] === o; })[0];
    var html = (o.sec || []).map(function (x, i) {
      var h = '<h2>' + x.h + '</h2><p class="d">' + x.t + '</p>' + (x.ch ? '<div class="chips agent">' + x.ch.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' : '');
      var sh = '', ph = ''; if (x.st && x.sc) sh = '<div class="chips data' + (x.sb ? ' blue' : '') + '">' + x.st.map(function (a) { return '<span><b>' + a[0] + '</b> ' + a[1] + '</span>'; }).join('') + '</div>'; else if (x.st) sh = '<div class="stats">' + x.st.map(function (a) { return '<div class="stat"><b>' + a[0] + '</b><span>' + a[1] + '</span></div>'; }).join('') + '</div>';
      if (x.pts) ph = '<div class="pts">' + x.pts.map(function (a) { var cl = a[3] || ''; return '<div class="pt' + (cl ? ' ' + cl : '') + '">' + '<h3>' + a[0] + '</h3>' + '<p>' + a[1] + '</p>' + (a[2] ? '<div class="chips">' + a[2].map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' : '') + '</div>'; }).join('') + '</div>';
      h += x.po ? ph + sh : sh + ph;
      h += figs(key, i);
      if (x.q) h += '<blockquote>' + x.q + '</blockquote>';
      return '<div class="sc" data-i="' + i + '">' + h + '</div>';
    }).join('');
    if (IMGS[key]) html += '<div class="sc" id="slides-note-box" style="display:none"><p class="slides-note">' + NOTE[isIt() ? 1 : 0] + '</p></div>';
    return html;
  };

  function metaLine(o) { return o.p + ' · ' + L('UX/UI & Experience Design', 'UX/UI ed Experience Design') + (o.y ? ' · ' + o.y : ''); }

  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var closing = false;

  // Legge gradiente e colore testo dai pulsanti del sito (stesso blu del design system)
  function syncBlue() {
    var pv = el('pv');
    if (!pv || typeof getComputedStyle === 'undefined') return;
    var ref = document.querySelector('.btn:not(.o)') || document.querySelector('.btn');
    if (!ref) return;
    var cs = getComputedStyle(ref);
    var g = cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage : cs.backgroundColor;
    if (g) pv.style.setProperty('--gr-grad', g);
    if (cs.color) pv.style.setProperty('--gr-fg', cs.color);
    var cols = (g || '').match(/rgba?\([^)]*\)/g);
    if (cols && cols.length) pv.style.setProperty('--gr-blue', cols[cols.length - 1]);
  }

  // Riassunto del Progetto: scendendo i blocchi compaiono in dissolvenza, risalendo svaniscono
  var sumIO = null;
  function animateSummary() {
    if (sumIO) { sumIO.disconnect(); sumIO = null; }
    var sc = document.querySelector('#ps .sc[data-i="3"]');
    if (!sc || reduceMotion || !('IntersectionObserver' in window)) return;
    var blocks = sc.querySelectorAll('.pt');
    sc.classList.add('sum-anim');
    sumIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('in');
        else if (e.boundingClientRect.top > (e.rootBounds ? e.rootBounds.top + e.rootBounds.height / 2 : 0)) e.target.classList.remove('in');
      });
    }, { root: el('pv'), threshold: [0, 0.2], rootMargin: '0px 0px -12% 0px' });
    blocks.forEach(function (b) { sumIO.observe(b); });
  }

  // "Pergamena": ogni blocco si srotola in dissolvenza scendendo e si ripiega risalendo
  (function () {
    var st2 = document.createElement('style');
    var SOFT = 'cubic-bezier(.22,1,.36,1)';
    var TOUT = 'opacity .7s ease,translate .8s ease,filter .7s ease';
    var TIN = 'opacity 1.4s ' + SOFT + ',translate 1.4s ' + SOFT + ',filter 1.2s ' + SOFT;
    var X = { card: ',transform .2s,box-shadow .2s', stat: ',transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s,border-color .25s' };
    st2.textContent =
      '.ur{opacity:0;translate:0 30px;filter:blur(10px);transition:' + TOUT + '}' +
            '.ur.ur-in{opacity:1;translate:0 0;filter:none;transition:' + TIN + '}' +
      '.card.ur,.btn.ur{transition:' + TOUT + X.card + '}.card.ur.ur-in,.btn.ur.ur-in{transition:' + TIN + X.card + '}' +
      '.stat.ur{transition:' + TOUT + X.stat + '}.stat.ur.ur-in{transition:' + TIN + X.stat + '}' +
      '@media(prefers-reduced-motion:reduce){.ur{opacity:1;translate:none;filter:none;transition:none}}';
    document.head.appendChild(st2);
  })();

  function makeUnroll(root) {
    if (reduceMotion || !('IntersectionObserver' in window)) return null;
    var first = true;
    var io = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        var t = e.target;
        if (e.isIntersecting) {
          if (first) {
            t.style.transitionDelay = Math.min(k * 110, 800) + 'ms';
            k++;
            setTimeout(function () { t.style.transitionDelay = ''; }, 2600);
          }
          t.classList.add('ur-in');
        } else if (e.boundingClientRect.top > (e.rootBounds ? e.rootBounds.top + e.rootBounds.height / 2 : window.innerHeight / 2)) {
          t.classList.remove('ur-in');
        }
      });
      first = false;
    }, { root: root, threshold: [0, 0.12], rootMargin: '0px 0px -10% 0px' });
    return {
      add: function (nodes) {
        Array.prototype.forEach.call(nodes, function (n) {
          if (n.classList.contains('ur')) return;
          n.classList.add('ur');
          io.observe(n);
        });
      },
      stop: function () { io.disconnect(); }
    };
  }

  // Pannello progetto: si srotola all'apertura e poi seguendo lo scorrimento
  var panelUR = null;
  function unrollPanel() {
    if (panelUR) { panelUR.stop(); panelUR = null; }
    panelUR = makeUnroll(el('pv'));
    if (!panelUR) return;
    panelUR.add(document.querySelectorAll(
            '#ps .sc[data-i="3"]>h2'));
  }

  // Pagina principale: stessa animazione scorrendo
  function unrollPage() {
    var ur = makeUnroll(null);
    if (!ur) return;
    var sel = '.hero .w>*,section .w>h2,section .w>.sub,section .w>h4,section .w>.chips,.about-stats .stat,.ct';
    ur.add(document.querySelectorAll(sel + ',#grid .card'));
    var grid = el('grid');
    if (grid && 'MutationObserver' in window) {
      new MutationObserver(function () { ur.add(grid.querySelectorAll('.card')); }).observe(grid, { childList: true });
    }
  }

 
  var COVEREN = {
    homizy: "Homizy copertina en.png",
    lumen: "Lumen Copertina en.png",
    antianti: "antianti copertina english.png",
    perii: "perii copertina english.png"
  };
  function nameOf(im) {
    if (!im) return '';
    try { return decodeURIComponent((im.getAttribute('src') || '').split('/').pop()); } catch (e) { return ''; }
  }
  function fixPanel(k) {
    if (isIt()) return;
    var cover = COVEREN[k];
    if (cover) {
      var cv = el('pi') && el('pi').querySelector('img');
      if (cv) {
        var orig = cv.getAttribute('src');
        cv.onerror = function () { cv.onerror = null; cv.src = orig; };
        cv.src = 'assets/images/' + encodeURIComponent(cover);
      }
      Array.prototype.forEach.call(document.querySelectorAll('#ps .shot'), function (f) {
        if (nameOf(f.querySelector('img')) === cover) f.parentNode.removeChild(f);
      });
    }
    if (k === 'lumen') {
      var A = null, B = null;
      Array.prototype.forEach.call(document.querySelectorAll('#ps .shot'), function (f) {
        var n = nameOf(f.querySelector('img'));
        if (n === 'Lumen Workload 4 prima parte english.png') A = f;
        if (n === 'Lumen Workload seconda parte english.png') B = f;
      });
      if (A && B && (A.compareDocumentPosition(B) & 4)) B.parentNode.insertBefore(B, A);
    }
  }

  var langStyle = document.createElement('style');
  langStyle.textContent = '.lang-soft{animation:lang-soft .55s cubic-bezier(.22,1,.36,1)}@keyframes lang-soft{0%{transform:scale(.92);opacity:.55}55%{transform:scale(1.04);opacity:1}100%{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){.lang-soft{animation:none}}';
  document.head.appendChild(langStyle);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,a,[role="button"]');
    if (!b) return;
    var t = (b.textContent || '').trim();
    var meta = ((b.id || '') + ' ' + (typeof b.className === 'string' ? b.className : '')).toLowerCase();
    var isLang = /lang/.test(meta) || /^(it|ita|en|eng)$/i.test(t) || /^(it|ita)\s*[\/|·\-–]\s*(en|eng)$/i.test(t);
    if (!isLang) return;
    b.classList.remove('lang-soft'); void b.offsetWidth; b.classList.add('lang-soft');
    setTimeout(function () { b.classList.remove('lang-soft'); }, 600);
  }, true);

    // Cambio lingua: transizione fluida (dissolvenza + blur)
  var lfxStyle = document.createElement('style');
  lfxStyle.textContent =
    '@media(prefers-reduced-motion:no-preference){' +
    '::view-transition-old(root){animation:lfx-out .5s cubic-bezier(.4,0,.2,1) both}' +
    '::view-transition-new(root){animation:lfx-in .7s cubic-bezier(.22,1,.36,1) both}' +
    '@keyframes lfx-out{to{opacity:0;filter:blur(10px)}}' +
    '@keyframes lfx-in{from{opacity:0;filter:blur(10px)}}' +
    'html.lfx-run #main,html.lfx-run #pv,html.lfx-run #ch,html.lfx-run footer{transition:opacity .6s cubic-bezier(.22,1,.36,1),filter .6s cubic-bezier(.22,1,.36,1)}' +
    'html.lfx-run.lfx-out #main,html.lfx-run.lfx-out #pv,html.lfx-run.lfx-out #ch,html.lfx-run.lfx-out footer{opacity:0;filter:blur(8px);transition-duration:.2s}' +
    '}';
  document.head.appendChild(lfxStyle);

  var lfxBusy = false;
  function isLangBtn(b) {
    var t = (b.textContent || '').trim();
    var meta = ((b.id || '') + ' ' + (typeof b.className === 'string' ? b.className : '')).toLowerCase();
    return /lang/.test(meta) || /^(it|ita|en|eng)$/i.test(t) || /^(it|ita)\s*[\/|·\-–]\s*(en|eng)$/i.test(t);
  }
  document.addEventListener('click', function (e) {
    if (lfxBusy) return;
    var b = e.target.closest && e.target.closest('button,a,[role="button"]');
    if (!b || !isLangBtn(b)) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    lfxBusy = true;
    var root = document.documentElement;
    var safety = setTimeout(function () { lfxBusy = false; root.classList.remove('lfx-run', 'lfx-out'); }, 2000);
    var finish = function () { clearTimeout(safety); lfxBusy = false; };
    var doSwitch = function () {
      return new Promise(function (res) {
        var done = function () { document.removeEventListener('langchange', done); res(); };
        document.addEventListener('langchange', done);
        b.click();
        setTimeout(done, 400);
      });
    };
    if (document.startViewTransition) {
      var vt = document.startViewTransition(doSwitch);
      (vt.finished || Promise.resolve()).then(finish, finish);
    } else {
      root.classList.add('lfx-run', 'lfx-out');
      setTimeout(function () {
        doSwitch().then(function () {
          requestAnimationFrame(function () {
            root.classList.remove('lfx-out');
            setTimeout(function () { root.classList.remove('lfx-run'); finish(); }, 650);
          });
        });
      }, 200);
    }
  }, true);
    var legendStyle = document.createElement('style');
  legendStyle.textContent = '.proj-legend{margin:48px 0 8px;padding-top:20px;border-top:1px solid rgba(128,128,128,.28);font-size:13px;line-height:1.6;opacity:.7;text-align:center}';
  document.head.appendChild(legendStyle);
  var LEGEND = ['Every project was developed in Italian for Italian companies.', 'Ogni progetto è stato sviluppato in italiano per aziende italiane.'];
  function addLegend() {
    var ps = el('ps');
    if (!ps) return;
    var old = ps.querySelector('.proj-legend');
    if (old) old.parentNode.removeChild(old);
    var p = document.createElement('p');
    p.className = 'proj-legend';
    p.textContent = LEGEND[isIt() ? 1 : 0];
    ps.appendChild(p);
  }
  
  var openP0 = window.openP;
  window.openP = function (k) {
    var pv = el('pv');
    var wasHidden = !pv || pv.hidden;
    lastKey = k;
    openP0(k);
    el('pm').textContent = metaLine(P[k]);
    if (pv) pv.setAttribute('data-proj', k);
    fixPanel(k);
    addLegend();
    syncBlue();
    animateSummary();
    unrollPanel();
    // Entrata morbida solo all'apertura (non quando cambia la lingua a pannello aperto)
    if (wasHidden && pv && !reduceMotion) {
      pv.classList.remove('pv-in', 'pv-out');
      void pv.offsetWidth;
      pv.classList.add('pv-in');
    }
  };

  // Chiusura morbida: dissolvenza + leggero scorrimento verso il basso, poi chiusura vera
  var closeP0 = window.closeP;
  window.closeP = function () {
    var pv = el('pv');
    if (!pv || pv.hidden || closing) return;
    if (reduceMotion) { closeP0(); return; }
    closing = true;
    pv.classList.remove('pv-in');
    pv.classList.add('pv-out');
    setTimeout(function () {
      closeP0();
      pv.classList.remove('pv-out');
      closing = false;
    }, 380);
  };
  var backBtn = el('pc');
  if (backBtn) backBtn.onclick = window.closeP;
    // Pulsante Indietro: stessa transizione fluida dello switch lingua
  var bfxStyle = document.createElement('style');
  bfxStyle.textContent = '@media(prefers-reduced-motion:no-preference){#pv.pv-out{filter:blur(8px);transition:opacity .38s cubic-bezier(.65,0,.35,1),transform .38s cubic-bezier(.65,0,.35,1),filter .38s cubic-bezier(.65,0,.35,1)}}';
  document.head.appendChild(bfxStyle);

  var closeInstant = closeP0;
  var backBusy = false;
  window.closeP = function () {
    var pv = el('pv');
    if (!pv || pv.hidden || backBusy) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { closeInstant(); return; }
    backBusy = true;
    var done = function () { backBusy = false; };
    if (document.startViewTransition) {
      var vt = document.startViewTransition(function () { closeInstant(); });
      (vt.finished || Promise.resolve()).then(done, done);
      setTimeout(done, 1500);
    } else {
      pv.classList.remove('pv-in');
      pv.classList.add('pv-out');
      setTimeout(function () { closeInstant(); pv.classList.remove('pv-out'); done(); }, 380);
    }
  };
  
  if (backBtn) backBtn.onclick = window.closeP;

  function renderGrid() {
    el('grid').innerHTML = Object.keys(P).map(function (k) {
      var o = P[k];
      return '<div class="card" data-p="' + k + '" role="button" tabindex="0"><img src="' + o.img + '" alt="' + o.t + ' cover" width="' + o.w + '" height="' + o.h + '" loading="lazy" decoding="async"><div class="t"><div class="row"><h3>' + o.t + '</h3>' + (o.y ? '<span class="y">' + o.y + '</span>' : '') + '</div><div class="m">' + o.p + ' · ' + L('UX/UI &amp; Experience Design', 'UX/UI ed Experience Design') + '</div>' + (NEEDS[k] ? '<div class="need">' + NEEDS[k][isIt() ? 1 : 0] + '</div>' : '') + '<div class="lk"><span class="tag">' + o.tag + '</span><a class="pill" href="' + o.u + '" target="_blank" rel="noopener">Behance ↗</a></div></div><i class="hl-ring" aria-hidden="true"></i></div>';
    }).join('');
  }

  function statics() {
    var it = isIt(), pc = el('pc'), ci = el('ci'), pv = el('pv'), cx = el('cx');
    if (pc) pc.textContent = it ? '\u2190 Indietro' : '\u2190 Back';
    if (ci) { var ph = it ? 'Chiedimi qualsiasi cosa su Giacomo' : 'Ask me anything about Giacomo'; ci.placeholder = ph; ci.setAttribute('aria-label', ph); }
    if (pv) pv.setAttribute('aria-label', it ? 'Dettagli del progetto' : 'Project details');
    if (cx) cx.setAttribute('aria-label', it ? 'Chiudi chat' : 'Close chat');
  }

  function apply() {
    var it = isIt();
    Object.keys(IT).forEach(function (k) {
      var src = it ? IT[k] : EN[k];
      P[k].p = src.p; P[k].tag = src.tag; P[k].d = src.d; P[k].sec = clone(src.sec);
    });
    Object.keys(Q).forEach(function (k) {
      var e = ENQ[k];
      Q[k].q = it && QIT[k] ? QIT[k][0] : e.q;
      Q[k].a = it && QIT[k] ? QIT[k][1] : e.a;
      KW[k] = ENKW[k] + (it && KWIT[k] ? ' ' + KWIT[k] : '');
      if (e.b) {
        Q[k].b = clone(e.b);
        if (it) Q[k].b.forEach(function (b) {
          if (b.l && /^View /.test(b.l)) b.l = b.l.replace(/^View /, 'Vedi ');
          if (b.l === 'Write an email') b.l = "Scrivi un'email";
          if (b.s === 'Connect on LinkedIn') b.s = 'Collegati su LinkedIn';
        });
      }
    });
    renderGrid();
    var pc = el('pc'); if (pc) pc.textContent = L('\u2190 Back', '\u2190 Indietro');
    var ci = el('ci');
    if (ci) { var ph = L('Ask me anything about Giacomo', 'Chiedimi qualcosa su Giacomo'); ci.placeholder = ph; ci.setAttribute('aria-label', ph); }
    var cx = el('cx'); if (cx) cx.setAttribute('aria-label', L('Close chat', 'Chiudi chat'));
    var pv0 = el('pv'); if (pv0) pv0.setAttribute('aria-label', L('Project details', 'Dettagli del progetto'));
    statics();
    var pv = el('pv');
    if (pv && !pv.hidden && lastKey) { var y = pv.scrollTop; window.openP(lastKey); pv.scrollTop = y; }
    if (el('chips') && el('chips').children.length) chips(ROOT);
  }

  // Parole vuote italiane per la ricerca nella chat
  ['che', 'con', 'come', 'sono', 'del', 'della', 'per', 'una', 'uno', 'gli', 'suo', 'sua', 'quali', 'quale', 'cosa', 'puoi', 'posso', 'dove'].forEach(function (w) { STOP.push(w); });

  // Messaggi fissi della chat (saluto e risposta di riserva)
  var msgs = el('msgs');
  if (msgs && 'MutationObserver' in window) {
    new MutationObserver(function (muts) {
      if (!isIt()) return;
      muts.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          var ps = n.tagName === 'P' ? [n] : Array.prototype.slice.call(n.querySelectorAll('p'));
          ps.forEach(function (p) {
            var t = p.textContent;
            if (t === CHAT.hi[0]) p.textContent = CHAT.hi[1];
            else if (t === CHAT.nf[0]) p.textContent = CHAT.nf[1];
          });
        });
      });
    }).observe(msgs, { childList: true });
  }

  // ---------------------------------------------------------------------
  // Chat: algoritmo migliorato (contesto, cambio di argomento, ricomincia)
  // ---------------------------------------------------------------------
  var STOPW = ('about tell talk a an the of to in on at for and or is are was were be do does did you your he his him she her they them it its this that these those which who whom how can could would should with from me my i we us please ' +
    'il lo la le gli un uno una di da con su per tra fra che chi come quando perche quale quali del della dei delle degli al alla ai alle nel nella nei nelle sul sulla si mi ti ci vi ha hanno ho fa fai fanno puoi posso e ed ma se anche piu molto').split(' ');
  var SPECIAL = { restart: 1, hello: 1, thanks: 1, topic_me: 1 };
  var PR = {
    homizy: /homizy|co-?living|zymatch|zymate|archetyp|archetip/,
    lumen: /lumen|tonidigrigio|ai agent|agente ai/,
    antianti: /anti ?anti|kintsugi|fashion|moda|vinted|gen ?z/,
    perii: /perii|alzheimer|wandering|braccialett|bracelet|caregiver/
  };
  var INTENT = [
    ['research', /research|ricerca|interview|intervist|survey|sondagg|benchmark|metodo|method/],
    ['insight', /insight|scopert|finding|emers/],
    ['data', /number|\bdata\b|stat|numer|dati|percent|budget|%/],
    ['role', /\brole\b|ruolo|contribut|responsab/],
    ['proto', /prototyp|prototip|figma/],
    ['solution', /solution|soluzion|how (does )?(it |\w+ )?works?|funzion|solve|risolv|feature|app\b|agent|agente|bracelet|braccialett|archetyp|archetip|matching|flow|flussi/],
    ['overview', /about|tell|what is|cos.e|raccont|parl|present|overview|panoramica|descri|di cosa/]
  ];
  var PMAP = {
    homizy: { research: 'h_research', insight: 'h_insights', solution: 'h_solution', role: 'h_role', proto: 'h_proto', data: 'h_research', overview: 'p_homizy' },
    lumen: { data: 'l_data', insight: 'l_data', research: 'l_data', solution: 'l_solution', overview: 'p_lumen' },
    antianti: { solution: 'a_solution', insight: 'p_antianti', research: 'p_antianti', data: 'p_antianti', overview: 'p_antianti' },
    perii: { research: 'pe_research', insight: 'pe_research', data: 'pe_research', solution: 'pe_solution', overview: 'p_perii' }
  };
  var OWN = { homizy: ['p_homizy', 'h_'], lumen: ['p_lumen', 'l_'], antianti: ['p_antianti', 'a_'], perii: ['p_perii', 'pe_'] };
  
      // ===== HOMIZY: ZyMatch / ZyMate in due card + citazione tra le due immagini =====
  (function () {
    var _secHTML = window.secHTML;
    window.secHTML = function (o) {
      var h = _secHTML(o);
      if (o !== P.homizy) return h;
      // i due flussi diventano due card (ZyMatch e ZyMate)
      h = h.replace(/(<p class="d">[^<]*?)<br><br>(Il primo è[\s\S]*?)<br><br>(Il secondo è[\s\S]*?)<\/p>/,
        '$1</p><div class="pts"><div class="pt"><h3>ZyMatch</h3><p>$2</p></div><div class="pt"><h3>ZyMate</h3><p>$3</p></div></div>');
      h = h.replace(/(<p class="d">[^<]*?)<br><br>(The first is[\s\S]*?)<br><br>(The second is[\s\S]*?)<\/p>/,
        '$1</p><div class="pts"><div class="pt"><h3>ZyMatch</h3><p>$2</p></div><div class="pt"><h3>ZyMate</h3><p>$3</p></div></div>');
      
            // la citazione della soluzione va tra le due card ZyMatch e ZyMate
      if (!document.getElementById('zz-q')) { var stZ = document.createElement('style'); stZ.id = 'zz-q'; stZ.textContent = '#pv[data-proj="homizy"] .sc[data-i="2"] .pts{grid-template-columns:1fr!important}#pv[data-proj="homizy"] .sc[data-i="2"] .pts>blockquote{margin:16px 0;grid-column:1/-1}'; document.head.appendChild(stZ); }
      var s2 = h.indexOf('<div class="sc" data-i="2"');
      if (s2 > -1) {
        var rest2 = h.slice(s2), e2 = rest2.indexOf('<div class="sc" data-i="3"');
        var part = e2 > -1 ? rest2.slice(0, e2) : rest2, tail2 = e2 > -1 ? rest2.slice(e2) : '';
        var q2 = part.match(/<blockquote>[\s\S]*?<\/blockquote>/), cut = part.indexOf('<div class="pt"><h3>ZyMate</h3>');
        if (q2 && cut > -1) {
          part = part.replace(q2[0], '');
          part = part.slice(0, cut) + q2[0] + part.slice(cut);
          h = h.slice(0, s2) + part + tail2;
        }
      }
      // la citazione della prima sezione va tra le due immagini
      var end = h.indexOf('<div class="sc" data-i="1"');
      if (end < 0) return h;
      var seg = h.slice(0, end), rest = h.slice(end);
      var m = seg.match(/<blockquote>[\s\S]*?<\/blockquote>/);
      if (!m) return h;
      seg = seg.replace(m[0], '');
      var at = seg.lastIndexOf('<figure');
      if (at < 0) return h;
      return seg.slice(0, at) + m[0] + seg.slice(at) + rest;
    };
  })();
    // ===== ANTIANTI: la citazione degli insight va tra la penultima e l'ultima immagine del progetto =====
  (function () {
    var _secHTML2 = window.secHTML;
    window.secHTML = function (o) {
      var h = _secHTML2(o);
      if (o !== P.antianti) return h;
      var s1 = h.indexOf('<div class="sc" data-i="1"'), s2 = h.indexOf('<div class="sc" data-i="2"');
      if (s1 < 0 || s2 < 0 || s2 < s1) return h;
      var sec1 = h.slice(s1, s2), m = sec1.match(/<blockquote>[\s\S]*?<\/blockquote>/);
      if (!m) return h;
      var rest = h.slice(s2), nx = rest.indexOf('<div class="sc"', 10);
      var sec2 = nx > -1 ? rest.slice(0, nx) : rest, after = nx > -1 ? rest.slice(nx) : '';
      var at = sec2.lastIndexOf('<figure');
      if (at < 0 || sec2.indexOf('<figure') === at) return h;
      return h.slice(0, s1) + sec1.replace(m[0], '') + sec2.slice(0, at) + m[0] + sec2.slice(at) + after;
    };
  })();
    // ===== ANTIANTI (La soluzione): le due card a tutta larghezza, con la frase in mezzo =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent = '#pv[data-proj="antianti"] .sc[data-i="2"] div.pts{grid-template-columns:1fr!important}#pv[data-proj="antianti"] .sc[data-i="2"] .pts blockquote{margin:12px 0;grid-column:1/-1}';
    document.head.appendChild(sp);
    var Q = ['\u201cThe goal is to shift compulsive buying behavior toward an opportunity for redesign.\u201d', '\u00abL\u2019obiettivo è spostare l\u2019atteggiamento compulsivo di acquisto verso una opportunità di redesign.\u00bb'];
    var _secHTML3 = window.secHTML;
    window.secHTML = function (o) {
      var h = _secHTML3(o);
      if (o !== P.antianti) return h;
      var s2 = h.indexOf('<div class="sc" data-i="2"');
      if (s2 < 0) return h;
      var e2 = h.indexOf('<div class="sc"', s2 + 10);
      if (e2 < 0) e2 = h.length;
      var seg = h.slice(s2, e2), re = /<div class="pt[ "]/g, a = re.exec(seg), b = re.exec(seg);
      if (!a || !b) return h;
      
            seg = seg.slice(0, b.index) + '</div><blockquote>' + Q[isIt() ? 1 : 0] + '</blockquote><div class="pts">' + seg.slice(b.index);
      
      return h.slice(0, s2) + seg + h.slice(e2);
    };
  })();
  
    // ===== PERII (La soluzione): due card a tutta larghezza con due citazioni blu in mezzo =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent = '#pv[data-proj="perii"] .sc[data-i="2"] div.pts{grid-template-columns:1fr!important}';
    document.head.appendChild(sp);
    var QQ = [
      ['\u201cReal-time location. Caregivers can monitor the patient\u2019s location at any moment.\u201d', '\u201cSafe zones. Caregivers set predefined boundaries around places where the patient can move freely.\u201d'],
      ['\u00abPosizione in tempo reale. I caregiver possono monitorare la posizione del paziente in qualsiasi momento.\u00bb', '\u00abZone sicure. I caregiver impostano confini predefiniti attorno ai luoghi in cui il paziente può muoversi liberamente.\u00bb']
    ];
    var _secHTML4 = window.secHTML;
    window.secHTML = function (o) {
      var h = _secHTML4(o);
      if (o !== P.perii) return h;
      var s2 = h.indexOf('<div class="sc" data-i="2"');
      if (s2 < 0) return h;
      var e2 = h.indexOf('<div class="sc"', s2 + 10);
      if (e2 < 0) e2 = h.length;
      var seg = h.slice(s2, e2), re = /<div class="pt[ "]/g, a = re.exec(seg), b = re.exec(seg);
      if (!a || !b) return h;
      var q = QQ[isIt() ? 1 : 0];
           var rest = seg.slice(b.index), f = rest.indexOf('<figure'), bq = '<blockquote>' + q[1] + '</blockquote>';
      rest = f < 0 ? rest + bq : rest.slice(0, f) + bq + rest.slice(f);
      seg = seg.slice(0, b.index) + '</div><blockquote>' + q[0] + '</blockquote><div class="pts">' + rest; + '</div><blockquote>' + q[0] + '</blockquote><blockquote>' + q[1] + '</blockquote><div class="pts">' + seg.slice(b.index);
      return h.slice(0, s2) + seg + h.slice(e2);
    };
  })();
  
  // ===== SCORRIMENTO HOME (versione unica): leggero, senza ascoltatori che bloccano lo scroll =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      '.card,.stat,.pt,.ct,nav,.ovh,.btn,.pill,.cbar,.cpanel{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
      'nav,.ovh{background:color-mix(in srgb,var(--bg) 92%,transparent)!important}' +
      '.ur,.ur.ur-in{filter:none!important}' +
      '#grid .card,#grid .card.ur,#grid .card.ur.ur-in{opacity:1!important;translate:none!important;transition:none!important}' +
      '#grid .card:hover,#grid .card:focus-visible{transform:none!important;box-shadow:var(--sh)!important}' +
      'html.sc-busy #grid{pointer-events:none!important}';
    document.head.appendChild(sp);
    var root = document.documentElement, scrolling = false, t = 0;
    function cards() { return document.querySelectorAll('#grid .card'); }
    function seen(c) { var r = c.getBoundingClientRect(), v = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0); return v >= r.height * 0.35; }
    function wrap(c) {
      if (!c._flSet || c._flSet === c._mine) return;
      var orig = c._flSet;
      c._orig = orig; c._want = seen(c);
      c._mine = function (v) { c._want = v; orig(v && !scrolling); };
      c._flSet = c._mine;
    }
    function begin() {
      scrolling = true; root.classList.add('sc-busy');
      Array.prototype.forEach.call(cards(), function (c) { wrap(c); if (c._orig) c._orig(false); });
    }
    function end() {
      scrolling = false; root.classList.remove('sc-busy');
      Array.prototype.forEach.call(cards(), function (c) { if (c._orig) c._orig(!!c._want); });
    }
    window.addEventListener('scroll', function () {
      if (!scrolling) begin();
      clearTimeout(t);
      t = setTimeout(end, 220);
    }, { passive: true });
  })();

  // ===== HOME: i tre pulsanti sotto la presentazione diventano About / Projects / Resume =====
  (function () {
    var LAB = { en: ['About', 'Projects', 'Resume'], it: ['Chi sono', 'Progetti', 'CV'] };
    var GO = ['#about', '#work', 'assets/Giacomo_Ricci_CV_2026.pdf'];
    var sp = document.createElement('style');
    sp.textContent = '#intro-chips span[data-go]{cursor:pointer}';
    document.head.appendChild(sp);
    function render() {
      var box = document.getElementById('intro-chips');
      if (!box) return false;
      var L = LAB[isIt() ? 'it' : 'en'];
      box.innerHTML = L.map(function (t, i) { return '<span data-go="' + GO[i] + '" role="link" tabindex="0">' + t + '</span>'; }).join('');
      return true;
    }
    function go(el) {
      var g = el.getAttribute('data-go');
      if (g.charAt(0) === '#') { var t = document.querySelector(g); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else window.open(g, '_blank', 'noopener');
    }
    document.addEventListener('click', function (e) {
      var s = e.target.closest && e.target.closest('#intro-chips span[data-go]');
      if (s) go(s);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var s = e.target.closest && e.target.closest('#intro-chips span[data-go]');
      if (s) go(s);
    });
    document.addEventListener('langchange', function () { setTimeout(render, 30); });
    var tries = 0;
    (function wait() { if (render() || ++tries > 40) return; setTimeout(wait, 150); })();
  })();
  
  // ===== HOME: scritta a scorrimento (tipo insegna LED, leggera) nella fascia in alto =====
  (function () {
    var nav = document.querySelector('nav .w');
    if (!nav || document.getElementById('mq')) return;
    var WORDS = ['Interaction Design', 'Product Thinking', 'UX Research'];
    var sp = document.createElement('style');
    sp.textContent =
      '#mq{position:relative;overflow:hidden;width:min(560px,calc(100% - 150px));height:30px;display:flex;align-items:center;' +
        '-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}' +
      '#mq .mq-t{display:flex;align-items:center;width:max-content;will-change:transform;animation:mq-run 40s linear infinite}' +
      '#mq .mq-i{display:inline-flex;align-items:center;white-space:nowrap;font-size:15px;font-weight:500;letter-spacing:.04em;line-height:30px;' +
        'background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;opacity:.9}' +
      '#mq .mq-i::after{content:"";display:inline-block;width:6px;height:6px;margin:0 28px;border-radius:50%;background:var(--tx);opacity:.8}' +
      '@keyframes mq-run{from{transform:translateX(-50%)}to{transform:translateX(0)}}' +
      '@media(prefers-reduced-motion:reduce){#mq .mq-t{animation:none}}';
    document.head.appendChild(sp);
    var items = '';
    for (var r = 0; r < 4; r++) WORDS.forEach(function (w) { items += '<span class="mq-i">' + w + '</span>'; });
    var box = document.createElement('div');
    box.id = 'mq';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="mq-t">' + items + '</div>';
    nav.insertBefore(box, nav.firstChild);
  })();
  
  // ===== APERTURA PROGETTO: compare subito, senza animazione d'ingresso e senza ricalcoli della pagina sotto =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      'html,html:has(#pv:not([hidden])){scrollbar-gutter:auto!important;scrollbar-width:auto!important}' +
      '#pv:not(.pv-out):not(.is-closing){animation:none!important;opacity:1!important;transform:none!important}';
    document.head.appendChild(sp);
    var _open = window.openP;
    if (typeof _open !== 'function') return;
    window.openP = function (k) {
      _open(k);
      requestAnimationFrame(function () {
        var p = el('pv');
        if (p && !p.hidden && p.scrollTop === 0) { p.scrollTop = 1; p.scrollTop = 0; }
      });
    };
  })();
  
 // ===== TASTO INDIETRO: dissolvenza leggera e veloce (niente foto a pagina intera, niente blur) =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      '#pv.pv-fast{opacity:0!important;transform:none!important;filter:none!important;animation:none!important;pointer-events:none;transition:opacity .22s ease!important}';
    document.head.appendChild(sp);
    var busy = false;
    window.closeP = function () {
      var pv = el('pv');
      if (!pv || pv.hidden || busy) return;
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var finish = function () {
        pv.hidden = true;
        document.body.style.overflow = '';
        pv.classList.remove('pv-fast', 'pv-in', 'pv-out', 'is-closing');
        busy = false;
      };
      if (reduce) { finish(); return; }
      busy = true;
      pv.classList.remove('pv-in', 'pv-out');
      pv.classList.add('pv-fast');
      setTimeout(finish, 230);
    };
    var b = el('pc');
    if (b) b.onclick = window.closeP;
  })();
  
  // ===== PROGETTO APERTO: la home dietro si blocca (una sola barra) e le chips dietro si fermano =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      'html:has(#pv:not([hidden])){overflow:hidden!important;scrollbar-gutter:stable!important}';
    document.head.appendChild(sp);
    var pv = document.getElementById('pv');
    if (!pv || !('MutationObserver' in window)) return;
    var wasOpen = false;
    function cards() { return Array.prototype.slice.call(document.querySelectorAll('#grid .card[data-p]')); }
    new MutationObserver(function () {
      var open = !pv.hidden;
      if (open === wasOpen) return;
      wasOpen = open;
      cards().forEach(function (c) {
        if (!c._flSet) return;
        if (open) { c._flSet(false); return; }
        var r = c.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) c._flSet(true);
      });
    }).observe(pv, { attributes: true, attributeFilter: ['hidden'] });
  })();
  
  // ===== BARRA DI SCORRIMENTO DEL PROGETTO tutta a destra + SCRITTA ALTA piu' leggera e con sfumatura =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      // 1) niente spazio riservato alla barra della home mentre il progetto e' aperto: la barra del progetto va al bordo destro
      'html:has(#pv:not([hidden])){scrollbar-gutter:auto!important}' +
      // 2) fascia in alto: fondo pieno e livello proprio, cosi' le card sotto non la rallentano
      'nav{background:var(--bg)!important;transform:translateZ(0);isolation:isolate}' +
      // 3) nuova scritta a scorrimento
      '#mq2{position:relative;overflow:hidden;contain:paint;isolation:isolate;width:min(560px,calc(100% - 150px));height:30px;display:flex;align-items:center;' +
        '-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}' +
      '#mq2 .mq2-t{display:flex;align-items:center;width:max-content;will-change:transform;backface-visibility:hidden;animation:mq2-run 40s linear infinite}' +
      '#mq2 .mq2-i{display:inline-flex;align-items:center;white-space:nowrap}' +
      '#mq2 .mq2-w{display:inline-block;font-size:15px;font-weight:500;letter-spacing:.04em;line-height:30px;padding:0 2px;' +
        'background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;opacity:.92}' +
      '#mq2 .mq2-d{display:block;width:4px;height:4px;margin:0 26px;border-radius:50%;background:var(--tx);opacity:.75}' +
      '@keyframes mq2-run{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}' +
      '@media(prefers-reduced-motion:reduce){#mq2 .mq2-t{animation:none}}';
    document.head.appendChild(sp);

    var old = document.getElementById('mq');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var nav = document.querySelector('nav .w');
    if (!nav || document.getElementById('mq2')) return;
    var WORDS = ['Interaction Design', 'Product Thinking', 'UX Research'];
    var items = '';
    for (var r = 0; r < 4; r++) WORDS.forEach(function (w) { items += '<span class="mq2-i"><span class="mq2-w">' + w + '</span><i class="mq2-d"></i></span>'; });
    var box = document.createElement('div');
    box.id = 'mq2';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="mq2-t">' + items + '</div>';
    nav.insertBefore(box, nav.firstChild);
  })();
  
 // ===== SCRITTA ALTA fluida anche durante lo scorrimento (versione definitiva, contiene tutto) =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      // barra del progetto tutta a destra
      'html:has(#pv:not([hidden])){scrollbar-gutter:auto!important}' +
      // fascia in alto: fondo pieno, livello proprio
      'nav{background:var(--bg)!important;transform:translateZ(0);isolation:isolate}' +
      // l'alone azzurro che segue il cursore si nasconde mentre scorri (e ritorna morbido dopo): e' lui il pezzo piu' pesante
      '.halo-layer{transition:opacity .45s ease}' +
      'html.sc-busy .halo-layer{opacity:0!important;visibility:hidden;transition:none}' +
      // scritta: niente maschera (costosa), le sfumature ai bordi sono due veli del colore dello sfondo
      '#mq3{position:relative;overflow:hidden;contain:paint;width:min(560px,calc(100% - 150px));height:30px;display:flex;align-items:center}' +
      '#mq3::before,#mq3::after{content:"";position:absolute;top:0;bottom:0;width:14%;z-index:2;pointer-events:none}' +
      '#mq3::before{left:0;background:linear-gradient(90deg,var(--bg),color-mix(in srgb,var(--bg) 0%,transparent))}' +
      '#mq3::after{right:0;background:linear-gradient(270deg,var(--bg),color-mix(in srgb,var(--bg) 0%,transparent))}' +
      '#mq3 .mq3-t{display:flex;align-items:center;width:max-content;will-change:transform;backface-visibility:hidden;animation:mq3-run 40s linear infinite}' +
      '#mq3 .mq3-i{display:inline-flex;align-items:center;white-space:nowrap}' +
      '#mq3 .mq3-w{display:inline-block;font-size:15px;font-weight:500;letter-spacing:.04em;line-height:30px;padding:0 2px;' +
        'background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;opacity:.92}' +
      '#mq3 .mq3-d{display:block;width:4px;height:4px;margin:0 26px;border-radius:50%;background:var(--tx);opacity:.75}' +
      '@keyframes mq3-run{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}' +
      '@media(prefers-reduced-motion:reduce){#mq3 .mq3-t{animation:none}}';
    document.head.appendChild(sp);

    ['mq', 'mq2'].forEach(function (id) {
      var o = document.getElementById(id);
      if (o && o.parentNode) o.parentNode.removeChild(o);
    });
    var nav = document.querySelector('nav .w');
    if (!nav || document.getElementById('mq3')) return;
    var WORDS = ['Interaction Design', 'Product Thinking', 'UX Research'];
    var items = '';
    for (var r = 0; r < 4; r++) WORDS.forEach(function (w) { items += '<span class="mq3-i"><span class="mq3-w">' + w + '</span><i class="mq3-d"></i></span>'; });
    var box = document.createElement('div');
    box.id = 'mq3';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="mq3-t">' + items + '</div>';
    nav.insertBefore(box, nav.firstChild);
  })();
  
  // ===== PAGINA PROGETTO (definitivo): apertura sicura, scorrimento leggero, tasto Back delicato =====
  (function () {
    var css =
      // 1) barra di scorrimento tutta a destra e nessun salto in apertura/chiusura
      'html:has(#pv:not([hidden])){overflow:hidden!important;scrollbar-gutter:stable!important}' +
      '#pv{right:auto!important;width:100vw!important}' +
      // 2) con il progetto aperto, quello che sta dietro si ferma (alone del cursore, scritta in alto)
      'html:has(#pv:not([hidden])) .halo-layer{display:none!important}' +
      'html:has(#pv:not([hidden])) #mq3 .mq3-t{animation-play-state:paused}' +
      // 3) dissolvenza dei blocchi mentre scorri: la fa il browser da solo (nessun calcolo in JavaScript)
      '@supports (animation-timeline: view()){' +
        '@keyframes pvfade{from{opacity:1;transform:none}to{opacity:0;transform:scale(.94)}}' +
        '#pt,#pm,#pd,#pi,#ps .sc>h2,#ps .sc>.d,#ps .sc>blockquote,#ps .sc>figure,#ps .stat,#ps .pt,#ps>figure,#ps>p{' +
          'animation:pvfade linear both;animation-timeline:view();animation-range:exit 15% exit 95%}' +
        '#ps .ur,#ps .ur *{animation:none!important}' +
      '}' +
      '@media(prefers-reduced-motion:reduce){#pt,#pm,#pd,#pi,#ps *{animation:none!important}}' +
      // 4) tasto Back: dissolvenza delicata, con un minuscolo allontanamento
      '#pv.pv-soft:not(.pv-out):not(.is-closing){opacity:0!important;transform:scale(.985) translateY(10px)!important;filter:none!important;animation:none!important;pointer-events:none;' +
        'transition:opacity .5s cubic-bezier(.4,0,.2,1),transform .6s cubic-bezier(.22,1,.36,1)!important}';
    var sp = document.createElement('style');
    sp.textContent = css;
    document.head.appendChild(sp);

    // Apertura sicura: immagini subito (niente attesa del caricamento "pigro") e qualche risveglio del disegno mentre il loader sfuma
    var _open = window.openP;
    if (typeof _open === 'function') {
      window.openP = function (k) {
        _open(k);
        Array.prototype.forEach.call(document.querySelectorAll('#ps img'), function (im) { im.loading = 'eager'; });
        [60, 250, 500, 800, 1200].forEach(function (ms) { setTimeout(wake, ms); });
      };
    }
    function wake() {
      var p = el('pv');
      if (!p || p.hidden) return;
      p.style.setProperty('opacity', '.999', 'important');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          p.style.removeProperty('opacity');
          if (p.scrollTop === 0) { p.scrollTop = 1; p.scrollTop = 0; }
        });
      });
    }

    // Tasto Back (e tasto Esc): dissolvenza morbida, poi si chiude
    var busy = false;
    window.closeP = function () {
      var pv = el('pv');
      if (!pv || pv.hidden || busy) return;
      var finish = function () {
        pv.hidden = true;
        document.body.style.overflow = '';
        pv.classList.remove('pv-soft', 'pv-fast', 'pv-in', 'pv-out', 'is-closing');
        busy = false;
      };
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
      busy = true;
      pv.classList.remove('pv-in', 'pv-out', 'pv-fast');
      pv.classList.add('pv-soft');
      setTimeout(finish, 540);
    };
    var b = el('pc');
    if (b) b.onclick = window.closeP;
  })();
  
 // ===== SCRITTA ALTA (definitiva): disegnata UNA volta su una sola immagine che scorre, quindi non puo' rallentare =====
  (function () {
    ['mq', 'mq2', 'mq3', 'mq4'].forEach(function (id) {
      var o = document.getElementById(id);
      if (o && o.parentNode) o.parentNode.removeChild(o);
    });
    var nav = document.querySelector('nav .w');
    if (!nav) return;
    var WORDS = ['Interaction Design', 'Product Thinking', 'UX Research'];
    var FONT_PX = 15, H = 30, DOT = 4, DOT_MARGIN = 26;

    var sp = document.createElement('style');
    sp.textContent =
      'nav{background:var(--bg)!important;transform:translateZ(0)}' +
      '#mq4{position:relative;overflow:hidden;contain:paint;width:min(560px,calc(100% - 150px));height:' + H + 'px}' +
      '#mq4::before,#mq4::after{content:"";position:absolute;top:0;bottom:0;width:14%;z-index:2;pointer-events:none}' +
      '#mq4::before{left:0;background:linear-gradient(90deg,var(--bg),color-mix(in srgb,var(--bg) 0%,transparent))}' +
      '#mq4::after{right:0;background:linear-gradient(270deg,var(--bg),color-mix(in srgb,var(--bg) 0%,transparent))}' +
      '#mq4 canvas{position:absolute;left:0;top:0;display:block;will-change:transform;animation:mq4-run 40s linear infinite}' +
      '@keyframes mq4-run{from{transform:translate3d(-50%,0,0)}to{transform:translate3d(0,0,0)}}' +
      'html:has(#pv:not([hidden])) #mq4 canvas{animation-play-state:paused}' +
      '@media(prefers-reduced-motion:reduce){#mq4 canvas{animation:none}}';
    document.head.appendChild(sp);

    var box = document.createElement('div');
    box.id = 'mq4';
    box.setAttribute('aria-hidden', 'true');
    var cv = document.createElement('canvas');
    box.appendChild(cv);
    nav.insertBefore(box, nav.firstChild);

    function colors() {
      var rs = getComputedStyle(document.documentElement);
      var g = (rs.getPropertyValue('--grad') || '').match(/#[0-9a-fA-F]{3,8}/g) || [];
      return { a: g[0] || '#1d5be0', b: g[g.length - 1] || '#3fb4ff', dot: (rs.getPropertyValue('--tx') || '#66717f').trim() || '#66717f' };
    }

    function draw() {
      var ctx = cv.getContext('2d');
      if (!ctx) return;
      var dpr = Math.min(3, window.devicePixelRatio || 1);
      var fam = getComputedStyle(document.body).fontFamily || 'sans-serif';
      var col = colors();
      ctx.font = '500 ' + FONT_PX + 'px ' + fam;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0.6px';
      var ws = WORDS.map(function (w) { return ctx.measureText(w).width; });
      var step = DOT + DOT_MARGIN * 2;
      var set = ws.reduce(function (s, w) { return s + w + step; }, 0);
      var k = Math.max(1, Math.ceil(640 / set));
      var P = k * set, extra = (Math.ceil(P) - P) / (k * WORDS.length);
      step += extra;
      P = Math.ceil(k * set + extra * k * WORDS.length - 0.001);
      var cssW = P * 2;
      cv.style.width = cssW + 'px'; cv.style.height = H + 'px';
      cv.width = Math.round(cssW * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(cv.width / cssW, 0, 0, dpr, 0, 0);
      ctx.font = '500 ' + FONT_PX + 'px ' + fam;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0.6px';
      ctx.textBaseline = 'middle';
      var x = 0, i, j;
      for (j = 0; j < 2 * k; j++) {
        for (i = 0; i < WORDS.length; i++) {
          var w = ws[i], gr = ctx.createLinearGradient(x, 6, x + w, H - 6);
          gr.addColorStop(0, col.a); gr.addColorStop(1, col.b);
          ctx.globalAlpha = 0.92; ctx.fillStyle = gr;
          ctx.fillText(WORDS[i], x, H / 2 + 1);
          ctx.globalAlpha = 0.75; ctx.fillStyle = col.dot;
          ctx.beginPath(); ctx.arc(x + w + step / 2, H / 2, DOT / 2, 0, Math.PI * 2); ctx.fill();
          x += w + step;
        }
      }
    }

    draw();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    window.addEventListener('load', draw);
    var tm = 0;
    window.addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(draw, 200); });
    if ('MutationObserver' in window) new MutationObserver(function () { setTimeout(draw, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'lang'] });
    if (window.matchMedia) { try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { setTimeout(draw, 30); }); } catch (e) {} }
  })();
  
  // ===== SCORRIMENTO LEGGERO: card con ombra piu' compatta e fondo pieno (sono la parte piu' pesante da muovere) =====
  (function () {
    var sp = document.createElement('style');
    sp.textContent =
      '.card,.stat,.pt{box-shadow:0 4px 12px rgba(29,91,224,.14),inset 0 1px 0 rgba(255,255,255,.45)!important;' +
        'background-color:color-mix(in srgb,var(--card) 78%,var(--bg))!important}' +
      '#grid .card:hover,#grid .card:focus-visible{box-shadow:0 6px 16px rgba(29,91,224,.18),inset 0 1px 0 rgba(255,255,255,.45)!important}';
    document.head.appendChild(sp);
  })();
  
  // ===== PROGETTI: bottone cambio lingua in alto a destra nella barra, accanto a Back =====
  (function () {
    var bar = document.querySelector('#pv .ovh');
    if (!bar || document.getElementById('pvl')) return;
    var sp = document.createElement('style');
    sp.textContent =
      '#pv .ovh{display:flex;align-items:center;justify-content:space-between}' +
      '#pvl{display:flex;flex:none;align-items:center;padding:3px;border-radius:999px;cursor:pointer;font:inherit;' +
        'background:color-mix(in srgb,var(--card) 88%,var(--bg));border:1px solid var(--ln);box-shadow:0 4px 14px rgba(29,91,224,.14)}' +
      '#pvl .pvl-o{display:block;padding:8px 13px;min-width:44px;text-align:center;border-radius:999px;font-size:13px;font-weight:600;letter-spacing:.05em;color:var(--mu);' +
        'transition:background-color .35s,color .35s}' +
      '#pvl .pvl-o::after{content:attr(data-t)}' +
      '#pvl[data-lang="en"] .pvl-o:nth-child(1),#pvl[data-lang="it"] .pvl-o:nth-child(2){color:#fff;background-image:var(--sheen),var(--gb)}';
    document.head.appendChild(sp);
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'pvl';
    b.setAttribute('aria-label', 'Switch language / Cambia lingua');
    b.innerHTML = '<span class="pvl-o" data-t="EN"></span><span class="pvl-o" data-t="IT"></span>';
    bar.appendChild(b);
    function cur() { return document.documentElement.lang === 'it' ? 'it' : 'en'; }
    function sync() { b.setAttribute('data-lang', cur()); }
    b.addEventListener('click', function () {
      var real = document.querySelector('.lang-sw button[data-lang="' + (cur() === 'it' ? 'en' : 'it') + '"]');
      if (real) real.click();
    });
    document.addEventListener('langchange', sync);
    sync();
  })();
  
  // ===== PROGETTI: in alto a destra nella barra c'e' il tasto chiaro/scuro (al posto dell'interruttore lingua) =====
  (function () {
    var old = document.getElementById('pvl');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var bar = document.querySelector('#pv .ovh');
    var th = document.getElementById('th');
    if (!bar || !th || document.getElementById('pvth')) return;
    var sp = document.createElement('style');
    sp.textContent =
      '#pv .ovh{display:flex;align-items:center;justify-content:space-between}' +
      '#pvth{flex:none}' +
      '#pvth span{display:inline-block;transition:transform .7s cubic-bezier(.4,0,.2,1)}' +
      ':root[data-theme="dark"] #pvth span{transform:rotate(180deg)}';
    document.head.appendChild(sp);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pill'; b.id = 'pvth';
    b.setAttribute('aria-label', 'Toggle theme');
    b.innerHTML = '<span>\u25D0</span>';
    b.addEventListener('click', function () { th.click(); });
    bar.appendChild(b);
  })();
  
 // ===== PROGETTI: dissolvenza leggera in scorrimento su TUTTI i testi e le card (browser nuovi e vecchi) =====
  (function () {
    var root = document.documentElement;
    var native = window.CSS && CSS.supports && CSS.supports('animation-timeline', 'view()') && !window.PVX_FORCE_FALLBACK;
    // tutti i blocchi che incontri scorrendo: titoli, testi, card, immagini, citazioni, riassunto, pulsante finale, legenda
    var SEL = '#pt,#pm,#pd,#pi,#ps .sc>h2,#ps .sc>.d,#ps .sc>blockquote,#ps .sc>figure,#ps .sc>.chips,#ps .sc>.stats,#ps .stat,#ps .pt,#ps>figure,#ps>p,#pv .pact,#pv .proj-legend';

    var css =
      '@keyframes pvfade2{from{opacity:1;transform:none}to{opacity:0;transform:scale(.94)}}';
    if (native) {
      root.classList.add('pvx-native');
      css += 'html.pvx-native #pv :is(' + SEL.replace(/#pv /g, '') + '){' +
        'animation:pvfade2 linear forwards!important;animation-timeline:view()!important;animation-range:exit 15% exit 95%!important}';
    } else {
      css += '.pvx{transition:opacity .5s ease,transform .5s ease}.pvx.pvx-out{opacity:.1;transform:scale(.95)}';
    }
    css += '@media(prefers-reduced-motion:reduce){#pv *{animation:none!important}.pvx{transition:none}.pvx.pvx-out{opacity:1;transform:none}}';
    var sp = document.createElement('style');
    sp.textContent = css;
    document.head.appendChild(sp);

    if (native) return;
    // Browser senza dissolvenza nativa (Firefox, iPhone piu' vecchi): stesso effetto, ma a scatto morbido, senza calcoli a ogni frame
    var pv = document.getElementById('pv'), ps = document.getElementById('ps');
    if (!pv || !ps || !('IntersectionObserver' in window)) return;
    var io = null, pending = 0;
    function watch() {
      if (io) io.disconnect();
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var above = !e.isIntersecting && e.rootBounds && e.boundingClientRect.bottom <= e.rootBounds.top + 1;
          e.target.classList.toggle('pvx-out', above);
        });
      }, { root: pv, rootMargin: '-22% 0px 0px 0px', threshold: [0, 0.01] });
      Array.prototype.forEach.call(document.querySelectorAll(SEL), function (el) {
        if (el.closest && el.closest('.ur')) return;
        el.classList.add('pvx');
        io.observe(el);
      });
    }
    new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () { pending = 0; watch(); });
    }).observe(ps, { childList: true, subtree: true });
    watch();
  })();
  
  // ===== PROGETTI: dissolvenza leggera in scorrimento su TUTTI i testi e le card (browser nuovi e vecchi) =====
  (function () {
    var root = document.documentElement;
    var native = window.CSS && CSS.supports && CSS.supports('animation-timeline', 'view()') && !window.PVX_FORCE_FALLBACK;
    // tutti i blocchi che incontri scorrendo: titoli, testi, card, immagini, citazioni, riassunto, pulsante finale, legenda
    var SEL = '#pt,#pm,#pd,#pi,#ps .sc>h2,#ps .sc>.d,#ps .sc>blockquote,#ps .sc>figure,#ps .sc>.chips,#ps .sc>.stats,#ps .stat,#ps .pt,#ps>figure,#ps>p,#pv .pact,#pv .proj-legend';

    var css =
      '@keyframes pvfade2{from{opacity:1;transform:none}to{opacity:0;transform:scale(.94)}}';
    if (native) {
      root.classList.add('pvx-native');
      css += 'html.pvx-native #pv :is(' + SEL.replace(/#pv /g, '') + '){' +
        'animation:pvfade2 linear forwards!important;animation-timeline:view()!important;animation-range:exit 15% exit 95%!important}';
    } else {
      css += '.pvx{transition:opacity .5s ease,transform .5s ease}.pvx.pvx-out{opacity:.1;transform:scale(.95)}';
    }
    css += '@media(prefers-reduced-motion:reduce){#pv *{animation:none!important}.pvx{transition:none}.pvx.pvx-out{opacity:1;transform:none}}';
    var sp = document.createElement('style');
    sp.textContent = css;
    document.head.appendChild(sp);

    if (native) return;
    // Browser senza dissolvenza nativa (Firefox, iPhone piu' vecchi): stesso effetto, ma a scatto morbido, senza calcoli a ogni frame
    var pv = document.getElementById('pv'), ps = document.getElementById('ps');
    if (!pv || !ps || !('IntersectionObserver' in window)) return;
    var io = null, pending = 0;
    function watch() {
      if (io) io.disconnect();
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var above = !e.isIntersecting && e.rootBounds && e.boundingClientRect.bottom <= e.rootBounds.top + 1;
          e.target.classList.toggle('pvx-out', above);
        });
      }, { root: pv, rootMargin: '-22% 0px 0px 0px', threshold: [0, 0.01] });
      Array.prototype.forEach.call(document.querySelectorAll(SEL), function (el) {
        if (el.closest && el.closest('.ur')) return;
        el.classList.add('pvx');
        io.observe(el);
      });
    }
    new MutationObserver(function () {
      if (pending) return;
      pending = requestAnimationFrame(function () { pending = 0; watch(); });
    }).observe(ps, { childList: true, subtree: true });
    watch();
  })();
  
  // ===== SWITCH CHIARO/SCURO stile Apple: identico nella home e nei progetti, con passaggio fluido =====
  (function () {
    var root = document.documentElement;
    var th = document.getElementById('th');
    if (!th || document.getElementById('tsw-css')) return;

    var sp = document.createElement('style');
    sp.id = 'tsw-css';
    sp.textContent =
      '.tsw{position:relative;display:inline-block;flex:none;box-sizing:border-box;width:58px;height:32px;padding:0;margin:0;border-radius:999px;cursor:pointer;' +
        'font:inherit;color:inherit;overflow:visible;-webkit-tap-highlight-color:transparent;' +
        'background:linear-gradient(135deg,color-mix(in srgb,var(--az) 42%,var(--card)),color-mix(in srgb,var(--bl) 22%,var(--card)));' +
        'border:1px solid color-mix(in srgb,var(--az) 60%,transparent);box-shadow:0 4px 14px rgba(29,91,224,.16),inset 0 1px 0 rgba(255,255,255,.5);' +
        '-webkit-backdrop-filter:none;backdrop-filter:none;transition:background .5s cubic-bezier(.4,0,.2,1),border-color .5s,box-shadow .5s}' +
      '.tsw::after{content:"";position:absolute;inset:-7px -4px}' +
      '@media(min-width:641px){html body #th.tsw{right:max(24px,env(safe-area-inset-right,0px))}}' +
      '@media(max-width:640px){html body #th.tsw{position:relative}}' +
      '.tsw .tsw-k{display:block;position:absolute;top:2px;left:2px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(6,20,51,.28),0 0 0 .5px rgba(6,20,51,.08);' +
        'transform:translateX(0);transition:transform .6s cubic-bezier(.3,1.3,.55,1),background-color .4s}' +
      '.tsw svg{position:absolute;inset:5px;width:16px;height:16px;transition:opacity .35s ease,transform .6s cubic-bezier(.4,0,.2,1)}' +
      '.tsw .tsw-sun{opacity:1;transform:rotate(0) scale(1);color:var(--bl)}' +
      '.tsw .tsw-moon{opacity:0;transform:rotate(-70deg) scale(.5);color:#061433}' +
      '.tsw.is-dark{background:linear-gradient(135deg,#2160e6,#0d2354);border-color:rgba(143,211,255,.55);box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.22)}' +
      '.tsw.is-dark .tsw-k{transform:translateX(26px)}' +
      '.tsw.is-dark .tsw-sun{opacity:0;transform:rotate(70deg) scale(.5)}' +
      '.tsw.is-dark .tsw-moon{opacity:1;transform:rotate(0) scale(1)}' +
      '.tsw:active .tsw-k{width:30px}.tsw.is-dark:active .tsw-k{width:30px;transform:translateX(22px)}' +
      '.tsw:focus-visible{outline:2px solid var(--az);outline-offset:3px}' +
      '.tsw.tsw-init,.tsw.tsw-init *{transition:none!important}' +
      'html.tsw-vt::view-transition-old(root),html.tsw-vt::view-transition-new(root){animation-duration:.8s;animation-timing-function:cubic-bezier(.45,0,.2,1)}' +
      /* il tasto esce dalla dissolvenza: la pallina scorre dal vivo mentre la pagina sfuma */
      'html.tsw-vt #th.tsw{view-transition-name:tsw-a}html.tsw-vt #pvth.tsw{view-transition-name:tsw-b}' +
      'html.tsw-vt::view-transition-group(tsw-a),html.tsw-vt::view-transition-group(tsw-b){animation:none}' +
      'html.tsw-vt::view-transition-old(tsw-a),html.tsw-vt::view-transition-old(tsw-b){display:none}' +
      'html.tsw-vt::view-transition-new(tsw-a),html.tsw-vt::view-transition-new(tsw-b){animation:none;opacity:1}' +
      /* durante il passaggio la pagina riposa: niente aloni ne scritta in movimento */
      'html.tsw-vt .halo-layer{visibility:hidden!important}html.tsw-vt #mq4{animation-play-state:paused!important}' +
      '@media(prefers-reduced-motion:reduce){.tsw,.tsw *{transition:none!important}}';
    document.head.appendChild(sp);

    var ICONS =
      '<i class="tsw-k">' +
      '<svg class="tsw-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>' +
      '<svg class="tsw-moon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.7.7 0 0 0-.9-.9A9.7 9.7 0 1 0 21.4 15.5a.7.7 0 0 0-.9-.9Z"/></svg>' +
      '</i>';

    function makeSwitch(b) {
      b.classList.remove('pill');
      b.classList.add('tsw', 'tsw-init');
      b.setAttribute('role', 'switch');
      b.setAttribute('aria-label', 'Toggle theme');
      b.innerHTML = ICONS;
      return b;
    }

    var bar = document.querySelector('#pv .ovh');
    var pb = document.getElementById('pvth');
    if (bar && !pb) { pb = document.createElement('button'); pb.type = 'button'; pb.id = 'pvth'; bar.appendChild(pb); }
    var all = [makeSwitch(th)];
    if (pb) all.push(makeSwitch(pb));

    function isDark() {
      var t = root.getAttribute('data-theme');
      return t === 'dark' || (!t && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    }
    function sync() {
      var d = isDark();
      all.forEach(function (b) { b.classList.toggle('is-dark', d); b.setAttribute('aria-checked', String(d)); });
    }
    function flip() {
      var next = isDark() ? 'light' : 'dark';
      var apply = function () { root.setAttribute('data-theme', next); sync(); };
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !calm) {
        root.classList.add('tsw-vt');
        var vt = document.startViewTransition(apply);
        var done = function () { root.classList.remove('tsw-vt'); };
        vt.finished.then(done, done);
      } else apply();
    }
    all.forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopImmediatePropagation(); e.preventDefault(); flip(); }, true);
    });
    sync();
    requestAnimationFrame(function () { requestAnimationFrame(function () { all.forEach(function (b) { b.classList.remove('tsw-init'); }); }); });
    if (window.matchMedia) { try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync); } catch (e) {} }
  })();
  
  // ===== BARRA LATERALE DEI PROGETTI: identica a quella della home (una sola barra, tutta a destra, stesso aspetto) =====
  (function () {
    var root = document.documentElement;
    if (document.getElementById('pvbar-css')) return;
    var sp = document.createElement('style');
    sp.id = 'pvbar-css';
    sp.textContent =
      /* con il progetto aperto la pagina dietro non lascia nessuna striscia: la barra del progetto e' l'unica e sta a filo del bordo */
      'html:root:has(#pv:not([hidden])){overflow:hidden!important;scrollbar-gutter:auto!important;padding-right:var(--sbw,0px)}' +
      'html body #pv{left:0!important;right:0!important;width:auto!important;scrollbar-width:auto}' +
      /* colori della barra in accordo con il tema, come nella home */
      'html{color-scheme:light dark}html[data-theme="light"]{color-scheme:light}html[data-theme="dark"]{color-scheme:dark}';
    document.head.appendChild(sp);

    /* larghezza della barra della home (0 su telefono e Mac): misurata quando il progetto e' chiuso, serve a non far spostare la home dietro */
    function measure() {
      var v = document.getElementById('pv');
      if (v && !v.hidden) return;
      var w = window.innerWidth - root.clientWidth;
      if (w < 0 || w > 40) w = 0;
      root.style.setProperty('--sbw', w + 'px');
    }
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    window.addEventListener('load', function () { measure(); setTimeout(measure, 600); });
    measure();
  })();
  
  // ===== IMMAGINI GRANDI: riduzione automatica nel browser (stessi file di GitHub, nessun caricamento) =====
  // Le immagini inglesi arrivano fino a 4032 px: il computer le ridisegna a ogni fotogramma della dissolvenza.
  // Qui le porto a 2000 px (piu' che sufficienti anche su schermo 4K) appena sono caricate, senza bloccare lo scorrimento.
  (function () {
    var LIMIT = 2200, TARGET = 2000, queue = [], busy = false;
    function ok(img) {
      return img && img.tagName === 'IMG' && img.complete && img.naturalWidth > LIMIT && !img.__shrunk &&
        /^https?:/.test(img.currentSrc || img.src || '');
    }
    function idle(fn, ms) {
      setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 1500 }); else fn(); }, ms || 0);
    }
    function done() { busy = false; idle(next, 150); }
    function finish(img, canvas) {
      canvas.toBlob(function (b) {
        if (!b) return done();
        var u = URL.createObjectURL(b), t = new Image();
        t.onload = function () { img.src = u; done(); };
        t.onerror = function () { URL.revokeObjectURL(u); done(); };
        t.src = u;
      }, 'image/webp', 0.9);
    }
    var lastScroll = 0;
    document.addEventListener('scroll', function () { lastScroll = Date.now(); }, { capture: true, passive: true });
    function next() {
      if (busy || !queue.length) return;
      // mentre scorri non faccio niente: riprovo quando la pagina e' ferma
      if (Date.now() - lastScroll < 700) { idle(next, 350); return; }
      var img = queue.shift();
      if (!ok(img)) return next();
      busy = true; img.__shrunk = true;
      var w = TARGET, h = Math.round(img.naturalHeight * TARGET / img.naturalWidth);
      var off = window.OffscreenCanvas && window.createImageBitmap;
      try {
        if (off) {
          // tutto fuori dal thread principale: decodifica, ridimensionamento e codifica
          createImageBitmap(img, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }).then(function (bm) {
            var oc = new OffscreenCanvas(w, h); oc.getContext('2d').drawImage(bm, 0, 0); if (bm.close) bm.close();
            return oc.convertToBlob({ type: 'image/webp', quality: 0.9 });
          }).then(function (b) { swap(img, b); }, function () { slow(img, w, h); });
          return;
        }
        slow(img, w, h);
      } catch (e) { done(); }
    }
    function swap(img, b) {
      if (!b) return done();
      var u = URL.createObjectURL(b), t = new Image();
      t.onload = function () { img.src = u; done(); };
      t.onerror = function () { URL.revokeObjectURL(u); done(); };
      t.src = u;
    }
    function slow(img, w, h) {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d');
      try {
        if (window.createImageBitmap) {
          // la decodifica avviene fuori dal thread principale: nessuno scatto
          createImageBitmap(img, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }).then(function (bm) {
            x.drawImage(bm, 0, 0); if (bm.close) bm.close(); finish(img, c);
          }, function () { x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); finish(img, c); });
        } else { x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, w, h); finish(img, c); }
      } catch (e) { done(); }
    }
    function add(img) { if (ok(img)) { queue.push(img); idle(next, 900); } }
    document.addEventListener('load', function (e) { add(e.target); }, true);
    Array.prototype.forEach.call(document.images, add);
  })();
  
  // ===== CARD HOME: sottotitolo azzurro + 4 chips (una per voce) in movimento lento, con zoom in / zoom out a turno =====
  (function () {
    // descrizione grigia sotto il sottotitolo: [inglese, italiano]
    var DESC = {
      homizy:   ['Rethinking co-living through people, habits and everyday connections.', 'Ripensare il co-living partendo dalle persone, dalle abitudini e dalle connessioni quotidiane.'],
      antianti: ['Giving damaged clothes a second life through a new digital experience.', 'Dare una seconda vita ai vestiti danneggiati con una nuova esperienza digitale.'],
      perii:    ['Designing a more supportive digital experience for patients and caregivers.', 'Progettare un\u2019esperienza digitale più di supporto per pazienti e caregiver.']
    };
    var SUB = {
      homizy:   ['Coliving Mobile App · UX/UI Project', 'App mobile per il coliving · Progetto UX/UI'],
      antianti: ['Anti Fashion Mobile App · UX/UI Project', 'App mobile Anti Fashion · Progetto UX/UI'],
      perii:    ['eHealth Mobile App · UX/UI Project', 'App mobile eHealth · Progetto UX/UI']
    };
    // Una chip per voce, con tutte le informazioni. Ordine del turno: Business model, Industry, Target, UX focus. Ogni voce: [inglese, italiano]
    var CH = {
      homizy: [
        ['Business model: B2C', 'Modello di business: B2C'],
        ['Industry: Real Estate Coliving Platform', 'Settore: Real Estate Coliving Platform'],
        ['Target: Young Professionals, Students', 'Target: Giovani professionisti e studenti'],
        ['UX focus: User Profiling & Room Matching', 'UX focus: User profiling e room matching']
      ],
      antianti: [
        ['Business model: B2C', 'Modello di business: B2C'],
        ['Industry: Fashion / E-commerce', 'Settore: Moda / E-commerce'],
        ['Target: Gen Z', 'Target: Gen Z'],
        ['UX focus: Digital Services, DIY Trend, User Engagement', 'UX focus: Servizi digitali, trend DIY, user engagement']
      ],
      perii: [
        ['Business model: B2B', 'Modello di business: B2B'],
        ['Industry: Digital Health / eHealth', 'Settore: Digital Health / eHealth'],
        ["Target: People living with Alzheimer's and their Caregivers", 'Target: Persone con Alzheimer e i loro caregiver'],
        ['UX focus: Patient-centered design, cognitive accessibility, caregiver support', 'UX focus: Design centrato sul paziente, accessibilità cognitiva, supporto ai caregiver']
      ]
    };

    // ---- Regolazioni (cambia questi numeri per cambiare l'effetto) ----
    var TURN_MS  = 3800;   // ogni quanto tocca alla chip successiva (più basso = più veloce)
    var GLOW     = 1.8;    // durata della luce blu in 'turni' (più alto = la luce si sovrappone di più alla chip successiva, più fluido)
    var ZOOM     = 1;      // quanto si ingrandisce la chip di turno (1 = nessuno zoom, 1.32 = zoom in e zoom out)
    var APPROACH = 0;      // quanto la chip di turno si avvicina al centro (0 = resta dov'è, 0.55 = si avvicina)
    var SPEED    = 0.22;   // velocità del movimento: 1 = normale, 0.5 = metà, 0.25 = un quarto, 0.15 = molto lento
    var PERIOD   = [17000, 30000];   // durata base di un giro del movimento in ms (con SPEED 0.5 diventa il doppio)
    var STAGE_H  = 250;    // altezza dello spazio in cui vagano le chips (più alto = movimento più ampio)
    var KICK     = 4.5;      // quanto forte parte una chip quando il mouse si muove su di lei (più alto = parte più veloce)
    var MAXV     = 220;    // velocità massima di una chip colpita, in pixel al secondo
    var FRIC     = 760;    // quanto scivola dopo il colpo, in ms (più alto = scivola più a lungo)
    var CALM     = 650;    // quanto ci mette a tornare al giro lento quando il mouse esce, in ms (più basso = più veloce)
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    var st = document.createElement('style');
    st.textContent =
      '.card .fl-sub{font-size:15px;font-weight:400;line-height:1.4;color:var(--bl);margin:6px 0 0}' +
      '.card .fl{position:relative;height:' + STAGE_H + 'px;margin:10px 0 4px;overflow:hidden;pointer-events:none}' +
      // stesso aspetto dei tag delle card; il testo va a capo dentro la chip e non esce mai
      '.card .fl span{position:absolute;left:0;top:0;display:block;box-sizing:border-box;width:max-content;max-width:58%;white-space:normal;overflow-wrap:anywhere;word-break:normal;' +
        'font-size:12px;padding:3px 10px;border:1px solid var(--ln);border-radius:99px;color:var(--mu);' +
                'background:color-mix(in srgb,var(--card) 94%,transparent);' +
        'opacity:0;will-change:transform,opacity;--fx:0;color:color-mix(in srgb,#2a85ec calc(var(--fx) * 100%),var(--mu))}' +
      '.card .fl span::after{content:"";position:absolute;inset:-1px;border-radius:inherit;border:1px solid color-mix(in srgb,#2a85ec 45%,transparent);box-shadow:0 0 18px rgba(42,133,236,.12);opacity:var(--fx);pointer-events:none}' +
      // il tag in basso (coliving, app fashion, health) va a destra, sullo stesso asse verticale dell'anno 2026
      '.card .lk{justify-content:flex-end}' +
      '.card .fl.fl-static{height:auto;display:flex;flex-wrap:wrap;gap:6px;overflow:visible}' +
      '.card .fl.fl-static span{position:static;opacity:1;max-width:100%;width:auto}';
    document.head.appendChild(st);

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    // zoom-in, pausa breve, zoom-out
    function bump(p) { return p < 0.36 ? ease(p / 0.36) : p < 0.62 ? 1 : ease(1 - (p - 0.62) / 0.38); }

    var stages = [], raf = 0, last = 0, io = null;

    function make(card, stage, texts) {
      var chips = texts.map(function (t) {
        var e = document.createElement('span'); e.textContent = t; stage.appendChild(e);
        var w = function () { return 2 * Math.PI / rnd(PERIOD[0], PERIOD[1]); };
        return { el: e, vis: 0, w: 0, h: 0, ox: 0, oy: 0, vx: 0, vy: 0, ix: 0, iy: 0, cx: 0, cy: 0,
          // orbita ellittica inclinata, con raggio che respira e un piccolo scarto: circolare ma sempre diverso
          th: rnd(0, 6.28), om: w() * (Math.random() < 0.5 ? -1 : 1), rA: rnd(0.46, 0.60), rB: rnd(0.46, 0.60), tilt: rnd(0, 3.14),
          m1: [rnd(0, 6.28), w() * 1.2, rnd(0, 6.28), w() * 1.0], d1: [rnd(0, 6.28), w() * 1.3, rnd(0, 6.28), w() * 1.1] };
      });
      var S = { card: card, stage: stage, chips: chips, on: false, W: 0, H: 0, turn: -1, since: 0, hov: false, b: 0 };
      function measure() {
        S.W = stage.clientWidth || 320; S.H = stage.clientHeight || STAGE_H;
        chips.forEach(function (c) {
          c.w = c.el.offsetWidth; c.h = c.el.offsetHeight;
          if (!c.w) { var L = c.el.textContent.length * 6.3 + 22; c.w = Math.min(L, S.W * 0.58); c.h = Math.ceil(L / c.w) * 17 + 8; }
          // una riga = pillola come i tag; su più righe gli angoli si arrotondano meno così il testo non tocca i bordi
          c.el.style.borderRadius = c.h > 30 ? '12px' : '99px';
        });
      }
      S.measure = measure;
      // Cursore: una chip riceve una spinta SOLO se il mouse si muove sopra di lei, nella direzione opposta al punto toccato; poi scivola e rimbalza sulle pareti.
      // Mouse fermo = nessuna nuova spinta. Appena il mouse esce dallo spazio delle chips, si fermano subito e tornano al giro lento (solo dove c'è un mouse).
      if (window.matchMedia && matchMedia('(hover: hover)').matches) {
        var lx = null, ly = null;
        var rc = null, rcT = 0;
        card.addEventListener('mousemove', function (e) {
          var tn = performance.now();
          if (!rc || tn - rcT > 120) { rc = stage.getBoundingClientRect(); rcT = tn; }
          var r = rc, sc = r.width / (stage.clientWidth || r.width) || 1,
              px = (e.clientX - r.left) / sc, py = (e.clientY - r.top) / sc;
          if (px < 0 || py < 0 || px > S.W || py > S.H) { S.calm = true; lx = null; return; }
          S.calm = false;
          var mx = lx == null ? 0 : px - lx, my = lx == null ? 0 : py - ly, md = Math.sqrt(mx * mx + my * my);
          lx = px; ly = py;
          if (md < 0.5) return;
          var q = Math.min(md, 50) * KICK, mux = mx / md, muy = my / md;
          S.chips.forEach(function (c) {
            if (c.vis < 0.3 || Math.abs(px - c.cx) > c.w / 2 + 8 || Math.abs(py - c.cy) > c.h / 2 + 8) return;
            var ax = c.cx - px, ay = c.cy - py, ad = Math.sqrt(ax * ax + ay * ay) || 1,
                dx = ax / ad * 0.6 + mux * 0.4, dy = ay / ad * 0.6 + muy * 0.4, dl = Math.sqrt(dx * dx + dy * dy) || 1;
            c.ix += dx / dl * q; c.iy += dy / dl * q;
          });
          kick();
        });
        card.addEventListener('mouseleave', function () { S.calm = true; lx = null; rc = null; kick(); });
      }
      card._flSet = function (v) { S.on = v; if (v) { measure(); S.t0 = 0; } kick(); };
      stages.push(S);
      return S;
    }

    function frame(now) {
      raf = 0;
      var dt = Math.min(64, now - (last || now)); last = now;
      var any = false;
      stages.forEach(function (S) {
        var active = S.on && !document.hidden, k = S.chips.length;
        if (!active && S.chips.every(function (c) { return c.vis <= 0.001; })) return;
        any = true;
        if (!S.t0) S.t0 = now;
        var tau = (now - S.t0) / TURN_MS, step = Math.floor(tau);
        if (step !== S.turn) { S.turn = step; S.measure(); }
        // luce blu morbida, in ordine: ogni chip si accende e si spegne con una curva dolce; la successiva parte mentre la precedente sta finendo
        var fxs = S.chips.map(function (c, i) {
          var d = ((tau - i) % k + k) % k;
          return active && d < GLOW ? Math.pow(Math.sin(Math.PI * d / GLOW), 2) : 0;
        });
        var top = Math.max.apply(null, fxs);
        S.chips.forEach(function (c, i) {
          // comparsa / scomparsa morbida
          c.vis += ((active ? 1 : 0) - c.vis) * Math.min(1, dt / 420);
          if (c.vis < 0.001) c.vis = 0;
          // percorso circolare: ellisse inclinata che respira, con un piccolo scarto
          var T = now * SPEED, a = c.th + c.om * T,
              X = c.rA * Math.cos(a) * (1 + 0.12 * Math.sin(c.m1[0] + c.m1[1] * T)),
              Y = c.rB * Math.sin(a) * (1 + 0.12 * Math.sin(c.m1[2] + c.m1[3] * T)),
              u = 0.5 + X * Math.cos(c.tilt) - Y * Math.sin(c.tilt) + 0.07 * Math.sin(c.d1[0] + c.d1[1] * T),
              v = 0.5 + X * Math.sin(c.tilt) + Y * Math.cos(c.tilt) + 0.07 * Math.sin(c.d1[2] + c.d1[3] * T);
          u = 0.5 + 0.5 * Math.tanh(2.2 * (u - 0.5) * 2) / Math.tanh(2.2); v = 0.5 + 0.5 * Math.tanh(2.2 * (v - 0.5) * 2) / Math.tanh(2.2);
          u = Math.max(0, Math.min(1, u)); v = Math.max(0, Math.min(1, v));
          var hw = c.w * ZOOM / 2 + 2, hh = c.h * ZOOM / 2 + 2,
              x0 = Math.min(hw, S.W / 2), x1 = Math.max(S.W - hw, S.W / 2), y0 = Math.min(hh, S.H / 2), y1 = Math.max(S.H - hh, S.H / 2),
              cx = x0 + (x1 - x0) * u, cy = y0 + (y1 - y0) * v;
          // urto del cursore: sposta la chip dal suo giro, la fa scivolare e rimbalzare sulle pareti; a mouse uscito si ferma e rientra piano nel giro
          if (c.ix || c.iy) {
            var g = 1 - Math.exp(-dt / 110), tx = c.ix * g, ty = c.iy * g;
            c.ix -= tx; c.iy -= ty; c.vx += tx; c.vy += ty;
            if (Math.abs(c.ix) + Math.abs(c.iy) < 0.5) { c.ix = 0; c.iy = 0; }
            var sp = Math.sqrt(c.vx * c.vx + c.vy * c.vy); if (sp > MAXV) { c.vx *= MAXV / sp; c.vy *= MAXV / sp; }
          }
          if (c.ox || c.oy || c.vx || c.vy) {
            if (S.calm) {
              c.ix = 0; c.iy = 0;
              var fc = Math.exp(-dt / 180); c.vx *= fc; c.vy *= fc;
              var kk = Math.exp(-dt / CALM); c.ox *= kk; c.oy *= kk;
              c.ox += c.vx * dt / 1000; c.oy += c.vy * dt / 1000;
              if (Math.abs(c.ox) + Math.abs(c.oy) < 0.3 && Math.abs(c.vx) + Math.abs(c.vy) < 4) { c.ox = 0; c.oy = 0; c.vx = 0; c.vy = 0; }
            }
            else { var fr = Math.exp(-dt / FRIC); c.vx *= fr; c.vy *= fr; if (Math.abs(c.vx) + Math.abs(c.vy) < 4) { c.vx = 0; c.vy = 0; } c.ox += c.vx * dt / 1000; c.oy += c.vy * dt / 1000; }
            cx += c.ox; cy += c.oy;
            if (cx < x0) { c.ox += x0 - cx; cx = x0; c.vx = Math.abs(c.vx) * 0.92; } else if (cx > x1) { c.ox += x1 - cx; cx = x1; c.vx = -Math.abs(c.vx) * 0.92; }
            if (cy < y0) { c.oy += y0 - cy; cy = y0; c.vy = Math.abs(c.vy) * 0.92; } else if (cy > y1) { c.oy += y1 - cy; cy = y1; c.vy = -Math.abs(c.vy) * 0.92; }
          }
          c.cx = cx; c.cy = cy;
          var fi = fxs[i], sc = 1 + (ZOOM - 1) * fi;
          cx += (S.W / 2 - cx) * APPROACH * fi; cy += (S.H / 2 - cy) * APPROACH * fi;
          c.el.style.transform = 'translate3d(' + (cx - c.w / 2).toFixed(1) + 'px,' + (cy - c.h / 2).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
          var op = (c.vis * (1 - 0.12 * top * (1 - fi))).toFixed(2), fq = fi.toFixed(2), zi = fi > 0.5 ? '3' : '1';
          if (c._op !== op) { c._op = op; c.el.style.opacity = op; }
          if (c._zi !== zi) { c._zi = zi; c.el.style.zIndex = zi; }
          if (c._fq !== fq) { c._fq = fq; c.el.style.setProperty('--fx', fq); }
        });
      });
      if (any) raf = requestAnimationFrame(frame); else last = 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    function boot() {
      stages.length = 0; if (raf) { cancelAnimationFrame(raf); raf = 0; } last = 0;
      if (io) { io.disconnect(); io = null; }
      var i = isIt() ? 1 : 0, cards = [];
      Array.prototype.forEach.call(document.querySelectorAll('#grid .card[data-p]'), function (c) {
        var k = c.getAttribute('data-p'), sub = SUB[k], ch = CH[k];
        // via il pulsante Behance
        Array.prototype.forEach.call(c.querySelectorAll('.lk .pill'), function (p) { p.parentNode.removeChild(p); });
        
                var im = c.querySelector('img'), cvEn = typeof COVEREN !== 'undefined' ? COVEREN[k] : null;
        if (im && cvEn && !isIt()) { var im0 = im.getAttribute('src'); im.onerror = function () { im.onerror = null; im.src = im0; }; im.src = 'assets/images/' + encodeURIComponent(cvEn); }
        
        if (!sub || !ch) return;
        // via la riga vecchia sotto il titolo (sottotitolo o legenda precedente) e metto il nuovo sottotitolo azzurro
        var old = c.querySelector('.lg, .m'), fresh = document.createElement('div');
        fresh.className = 'fl-sub'; fresh.textContent = sub[i];
        if (old) old.parentNode.replaceChild(fresh, old); else { var row = c.querySelector('.row'); if (row) row.parentNode.insertBefore(fresh, row.nextSibling); else return; }
        // nuova descrizione grigia (stessa classe .need, quindi stesso grigio di prima)
        var need = c.querySelector('.need'), dsc = DESC[k];
        if (need && dsc) need.textContent = dsc[i];
        // via la chip piccola in basso: la data (2026) prende il suo posto in basso a destra
        var lk0 = c.querySelector('.lk'), yr = c.querySelector('.row .y');
        if (lk0) { Array.prototype.forEach.call(lk0.querySelectorAll('.tag'), function (t) { t.parentNode.removeChild(t); }); if (yr) lk0.appendChild(yr); }
        // spazio per le chips, subito prima della riga del tag
        var stage = document.createElement('div'); stage.className = 'fl'; stage.setAttribute('aria-hidden', 'true');
        var lk = c.querySelector('.lk'); lk ? lk.parentNode.insertBefore(stage, lk) : c.querySelector('.t').appendChild(stage);
        var texts = ch.map(function (x) { return x[i]; });
        if (reduce || !('IntersectionObserver' in window) || !window.requestAnimationFrame) {
          stage.className = 'fl fl-static';
          texts.forEach(function (t) { var e = document.createElement('span'); e.textContent = t; stage.appendChild(e); });
          return;
        }
        make(c, stage, texts); cards.push(c);
      });
      if (cards.length) {
        io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target._flSet) e.target._flSet(e.isIntersecting); }); }, { threshold: 0.35 });
        cards.forEach(function (c) { io.observe(c); });
      }
    }
    window.addEventListener('resize', function () { stages.forEach(function (S) { if (S.measure) S.measure(); }); });
    document.addEventListener('visibilitychange', kick);

    var _renderGrid = renderGrid;
    renderGrid = function () { _renderGrid(); boot(); };
  })();

  var ctxProject; // assicura che la variabile esista

  var ctxProject; // assicura che la variabile esista
  var ctxProject; // assicura che la variabile esista

  var ctxProject = null;
  delete PR.lumen; delete PMAP.lumen; delete OWN.lumen;

  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%\s'-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function ownerOf(id) {
    for (var p in OWN) { if (id === OWN[p][0] || id.indexOf(OWN[p][1]) === 0) return p; }
    return null;
  }

  function smartMatch(txt) {
    var n = norm(txt);
    if (!n) return null;
    // comandi
    if (/\b(restart|reset|start over|ricomincia|riparti|da capo|nuova conversazione|nuova chat|new chat)\b/.test(n)) return 'restart';
    if (/\b(thanks|thank you|grazie)\b/.test(n)) return 'thanks';
    if (/^(hi|hello|hey|ciao|salve|buongiorno|buonasera)\b/.test(n) && n.split(' ').length <= 3) return 'hello';
    // progetto: citato esplicitamente oppure ereditato dal contesto
    var explicit = null;
    for (var p in PR) { if (PR[p].test(n)) { explicit = p; break; } }
    var proj = explicit || ctxProject;
    // "progetti" in generale: torna al menu dei progetti
    if (!explicit && /\b(projects?|progett[io]|portfolio|case stud)/.test(n) && !/\b(this|questo|quel|that)\b/.test(n)) return 'projects';
    if (proj) {
      for (var i = 0; i < INTENT.length; i++) {
        if (INTENT[i][1].test(n) && PMAP[proj][INTENT[i][0]]) return PMAP[proj][INTENT[i][0]];
      }
      if (explicit) return PMAP[explicit].overview;
    }
    // punteggio generico su parole chiave e domande (EN + IT)
    var tokens = n.split(' ').filter(function (w) { return w.length > 1 && STOPW.indexOf(w) < 0; });
    var res = [], top = 0;
    Object.keys(Q).forEach(function (k) {
      if (SPECIAL[k]) return;
      var kw = (ENKW[k] || '') + ' ' + (KWIT[k] || '') + ' ' + (ENQ[k] ? ENQ[k].q : '') + ' ' + (QIT[k] ? QIT[k][0] : '');
      var words = norm(kw).split(' ');
      var sc = 0;
      tokens.forEach(function (t) {
        if (words.indexOf(t) > -1) sc += 3;
        else if (t.length >= 5 && words.some(function (w) { return w.length >= 5 && w.indexOf(t.slice(0, 5)) === 0; })) sc += 1;
      });
      if (ctxProject && ownerOf(k) === ctxProject) sc += 1;
      if (sc > top) { top = sc; res = [k]; } else if (sc === top && sc > 0) res.push(k);
    });
    if (top < 3) return null;
    // la stessa parola vale per più progetti (es. "soluzione"): chiedo di scegliere il progetto
    var owners = [];
    res.forEach(function (k) { var o = ownerOf(k); if (o && owners.indexOf(o) < 0) owners.push(o); });
    return owners.length > 1 ? 'projects' : res[0];
  }

  function resetChat() {
    ctxProject = null;
    var m = el('msgs'); if (m) m.innerHTML = '';
    var ci = el('ci'); if (ci) ci.value = '';
    add('ma', '<p>' + CHAT.hi[isIt() ? 1 : 0] + '</p>');
    chips(ROOT);
  }

  var ask0 = window.ask;
  window.ask = function (id) {
    if (id === 'restart') { resetChat(); return; }
    ctxProject = ownerOf(id);
    ask0(id);
  };

  // Ogni risposta offre sempre: cambiare argomento (Giacomo / progetti) e ricominciare
  var chips0 = window.chips;
  window.chips = function (ids) {
    var list = (ids || ROOT).filter(function (x) { return Q[x]; });
    if (ids !== ROOT) {
      ['topic_me', 'projects'].forEach(function (t) { if (list.indexOf(t) < 0) list.push(t); });
      list.push('restart');
    }
    chips0(list);
  };
  window.match = smartMatch;

  function highlightSkills() {
    var spans = document.querySelectorAll('.chips > span');
    Array.prototype.forEach.call(spans, function (sp) {
      if (sp.closest && sp.closest('#pv, #ch')) return;
      if (sp.parentNode && sp.parentNode.classList && sp.parentNode.classList.contains('intro-chips')) return;
      var t = (sp.textContent || '').trim().toLowerCase();
      sp.classList.toggle('hl', HL.indexOf(t) > -1);
    });
  }

  function applyIntro() {
    var p = document.querySelector('.r + p') || document.querySelector('header p');
    if (!p) return;
    p.textContent = isIt() ? INTRO.it : INTRO.en;
    var box = document.getElementById('intro-chips');
    if (!box) {
      box = document.createElement('div');
      box.id = 'intro-chips';
      box.className = 'chips intro-chips';
      box.innerHTML = INTRO.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('');
      p.parentNode.insertBefore(box, p.nextSibling);
    }
    if (typeof getComputedStyle !== 'undefined') box.style.justifyContent = getComputedStyle(p).textAlign === 'center' ? 'center' : 'flex-start';
  }

  function highlightCta() {
    Array.prototype.forEach.call(document.querySelectorAll('a.btn'), function (a) {
      var t = (a.textContent || '').trim().toLowerCase().replace(/[\u2019]/g, "'");
      if (t === "let's get in touch" || t === 'mettiamoci in contatto') {
        a.classList.add('hl-btn');
        if (!a.querySelector('.hl-ring')) {
          var r = document.createElement('i'); r.className = 'hl-ring'; r.setAttribute('aria-hidden', 'true'); a.appendChild(r);
        }
      }
    });
  }

  // Hero: stessa distanza tra paragrafo -> pulsanti delle competenze e pulsanti -> "Chat with my AI"
  function tidyHero() {
    if (typeof getComputedStyle === 'undefined') return;
    var p = document.querySelector('.r + p') || document.querySelector('header p');
    var box = document.getElementById('intro-chips');
    var btn = document.querySelector('header [data-chat]') || document.querySelector('[data-chat]');
    if (!p || !box || !btn) return;
    box.style.marginBottom = '0px';
    btn.style.marginTop = '';
    var gap1 = box.getBoundingClientRect().top - p.getBoundingClientRect().bottom;
    var gap2 = btn.getBoundingClientRect().top - box.getBoundingClientRect().bottom;
    var base = parseFloat(getComputedStyle(btn).marginTop) || 0;
    btn.style.marginTop = Math.max(0, base + (gap1 - gap2)) + 'px';
  }
  var tidyT = null;
  function tidySoon() { clearTimeout(tidyT); tidyT = setTimeout(tidyHero, 60); }
  window.addEventListener('resize', tidySoon);
  window.addEventListener('load', tidySoon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(tidySoon);

  // Rimuove l'emoji della stretta di mano (U+1F91D) dalla pagina
  function removeHandshake() {
    if (!document.createTreeWalker || typeof NodeFilter === 'undefined') return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, hits = [];
    while ((n = w.nextNode())) { if (n.nodeValue.indexOf('\uD83E\uDD1D') > -1) hits.push(n); }
    hits.forEach(function (node) {
      var cleaned = node.nodeValue.replace(/\uD83E\uDD1D\uFE0F?/g, '');
      var par = node.parentNode;
      if (!cleaned.trim() && par && par !== document.body && par.children.length === 0 && par.parentNode) par.parentNode.removeChild(par);
      else node.nodeValue = cleaned;
    });
  }

  function extras() { highlightSkills(); applyIntro(); highlightCta(); removeHandshake(); tidySoon(); }

  // Se manca la versione inglese di un'immagine, usa quella italiana e mostra la nota
  var psEl = el('ps');
  if (psEl) psEl.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.getAttribute('data-fb')) {
      var fb = t.getAttribute('data-fb');
      t.removeAttribute('data-fb');
      t.src = fb;
      var n = el('slides-note-box');
      if (n) n.style.display = '';
    }
  }, true);

  // Smartphone: altezza della dock e tastiera
  (function () {
    var dk = el('dk');
    if (!dk) return;
    var root = document.documentElement;
    function size() { root.style.setProperty('--dock-h', dk.offsetHeight + 'px'); }
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(dk);
    var vv = window.visualViewport;
    if (vv) {
      var adj = function () {
        var off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        dk.style.bottom = off > 80 ? 'calc(' + off + 'px + 10px)' : '';
      };
      vv.addEventListener('resize', adj);
      vv.addEventListener('scroll', adj);
    }
  })(); 
 
  var last = null;
  function onLang() { var l = document.documentElement.lang; if (l !== last) { last = l; apply(); extras(); } }
  document.addEventListener('langchange', onLang);
  onLang();
  unrollPage();
})();
