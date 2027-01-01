/* Clara, virtual assistant. Runs in the visitor's browser: nothing typed here is sent until they submit the quote form. */
(function () {
  var me = document.currentScript, path = location.pathname, page = document.documentElement.lang.slice(0, 2), AV = me.dataset.a;
  // Words that point to each subject, in French, English and German. "=" means the exact word.
  var W = {
    p: 'prix tarif cout coute combien budget price pricing cost much rate preis kost teuer cher expensive cheap',
    sn: '=sn servicenow itsm csm fsm hrsd instance tma now',
    adm: 'administrat =admin',
    tic: 'ticket incident support assistance helpdesk pack',
    ai: '=ia =ai =ki =rush agent amantra boitier box intelligence robot automat kunstlich pitts slm llm',
    data: 'donnee rgpd gdpr dsgvo securit security confidential souverain sovereign data daten cloud heberge hosting local datenschutz sicher iso soc2',
    tok: 'token gpu jeton',
    hw: 'taille dimension materiel hardware processeur memoire memory spec watt electric serveur server inference',
    cat: 'marketplace catalogue catalog liste metier departement',
    time: 'delai demarr commenc quand vite rapide start begin soon quick long duree wann schnell beginn installation install deploy',
    lang: 'langue language sprache francais anglais allemand french english german deutsch englisch franzos espagnol arabe multilingu',
    loc: 'strasbourg strassburg paris france frankreich bureau office adresse address wo location basé based',
    abs: 'absence absent conge vacance holiday malad sick urlaub krank remplac replace relais cover',
    hire: 'recrut embauch cdi salarie hire hiring recruit employee einstell freelance freelancer interim',
    up: 'upgrade migration version update aktualisier',
    por: 'portail portal libre-service self-service adoption',
    take: 'reprendre reprise prestataire transition handover takeover transfert passation dienstleister',
    proj: 'projet project module integration develop conseil consult implement sap salesforce projekt beratung',
    ref: 'reference client resultat result exemple example preuve proof case kunden ergebnis referenz',
    exp: 'experien annee senior profil competen qualifi erfahrung chef architect architekt projektleiter consultant',
    off: 'offshor onshor nearshor delocalis maroc morocco marokko tunisi =inde =india =indien outsourc externalis',
    sat: 'satisf satisfaction avis review temoign testimonial feedback content happy zufrieden bewertung recommand',
    con: 'contrat contract engagement duree resili cancel commitment location lease vertrag kundig laufzeit',
    rdv: 'contact rendez-vous rdv appel telephone phone call meeting email mail humain human person personne parler talk speak conseiller sales commercial demo devis quote angebot kontakt mensch termin anruf',
    who: 'robot bot humaine real vraie clara appelle',
    co: 'techx entreprise company societe qui equipe team ceo dirigeant unternehmen firma',
    job: 'emploi job stage career carriere poste candidature cv bewerb',
    neg: 'remise discount reduction negoci rabais rabatt',
    why: 'pourquoi why warum bas low gunstig',
    cmp: 'choisir choose aide help comparer compare difference conseille recommend besoin need wahl hilfe entscheid vergleich',
    hi: '=bonjour =salut =hello =hi =hey =hallo =coucou =bonsoir =moin',
    ty: 'merci thank danke super parfait perfect'
  };
  var U = { fr: { rush: '/amantra/rush/', am: '/amantra/', mk: '/amantra/marketplace-agents/', tar: '/servicenow/tarifs/', sn: '/servicenow/', adm: '/servicenow/administrateur/', sup: '/servicenow/support/', tma: '/servicenow/tma/', ref: '/cas-clients/', prj: '/services/', c: '/contact/', priv: '/confidentialite/' } };
  U.en = { rush: '/en/amantra/rush/', am: '/en/amantra/', mk: '/en/amantra/agent-marketplace/', tar: '/en/servicenow/pricing/', sn: '/en/servicenow/', adm: '/en/servicenow/pricing/', sup: '/en/servicenow/', tma: '/en/servicenow/', ref: '/en/use-cases/', prj: '/en/services/', c: '/en/contact/', priv: '/en/privacy/' };
  U.de = { rush: '/de/amantra/rush/', am: '/de/amantra/', mk: '/de/amantra/ki-agenten/', tar: '/de/servicenow/preise/', sn: '/de/servicenow/', adm: '/de/servicenow/preise/', sup: '/de/servicenow/', tma: '/de/servicenow/', ref: '/de/referenzen/', prj: '/de/beratung/', c: '/de/kontakt/', priv: '/en/privacy/' };
  var T = {
    fr: {
      open: 'Demandez à Clara', close: 'Fermer', ph: 'Posez votre question…', send: 'Envoyer', tease: 'Bonjour, je suis Clara. Je vous aide à choisir ?', note: 'Clara est un programme, pas une personne. Votre conversation reste dans votre navigateur.', again: 'Recommencer',
      hello: 'Bonjour, je suis Clara. Je réponds à vos questions sur ServiceNow et les agents IA, et je vous aide à choisir la bonne offre. Par quoi commence-t-on ?',
      c: { f: 'Aidez-moi à choisir', p: 'Quels sont vos prix ?', ai: 'Que font vos agents IA ?', q: 'Demander un devis', sn: 'Support ServiceNow', data: 'Et mes données ?', t: 'En combien de temps ?', ref: 'Des exemples clients ?', h: 'Parler à un humain', pa: 'Prix des agents IA', ps: 'Prix ServiceNow' },
      a: {
        price: 'Voici nos prix de départ, hors taxes :\n• Support ServiceNow, pack de 10 jours : dès 195 € par jour, soit 1 950 € le pack\n• Administrateur dédié, contrat annuel : dès 175 € par jour\n• Agents IA sur RUSH : dès 189 € par agent et par mois, soit dès 1 890 € par mois le boîtier de 10 agents\n• Centre de services complet (TMA) : sur devis',
        p_sn: 'Le support ServiceNow commence à 195 € HT par jour, par pack de 10 tickets minimum, soit dès 1 950 € HT. Avec un contrat annuel, un administrateur dédié revient moins cher : dès 175 € HT par jour. [Comparer les offres]({tar})',
        off: 'Vous n’avez pas besoin de partir offshore. Notre prix de départ, 175 € HT par jour en contrat annuel, en est proche, et l’équipe travaille à Strasbourg, dans votre fuseau horaire et dans votre langue. Des seniors de plus de 8 ans d’expérience contrôlent la qualité. [Comparer les offres]({tar})',
        exp: 'Chaque consultant a au moins 3 ans d’expérience. Un chef de projet technique et un architecte fonctionnel, chacun avec plus de 8 ans d’expérience, encadrent le travail. [Voir l’équipe]({sn})',
        p_adm: 'Un administrateur ServiceNow dédié commence à 175 € HT par jour, en contrat annuel. Il a au moins 3 ans d’expérience, encadré par un chef de projet technique et un architecte fonctionnel de plus de 8 ans d’expérience, et l’équipe prend le relais en cas d’absence. [Voir l’offre]({adm})',
        p_ai: 'RUSH commence à 189 € HT par agent et par mois. Le boîtier se loue en entier : dès 1 890 € HT par mois, au même prix de 5 à 10 agents. Autant le remplir ! Matériel, agents et modèle sont compris. [Voir RUSH]({rush})',
        sn: 'Nous reprenons vos tickets, vos évolutions, vos mises à jour et l’administration de ServiceNow, depuis Strasbourg. Vous pouvez prendre des jours de support, un administrateur dédié ou une équipe complète. [Voir les offres]({sn})',
        adm: 'Un administrateur dédié gère vos utilisateurs, votre catalogue, vos workflows et vos intégrations. Dès 175 € HT par jour, en contrat annuel. [Voir l’offre]({adm})',
        tic: 'Notre support prend vos incidents et vos demandes, et tout reste tracé dans votre instance. Un ticket correspond à une journée de travail, et le pack de 10 commence à 1 950 € HT. [Voir l’offre support]({sup})',
        ai: 'Ils font le travail répétitif : rapprocher des factures, trier des tickets, répondre aux clients, relire des contrats… Vous en choisissez de 5 à 10 par boîtier, parmi 1 042. [Parcourir les agents]({mk})',
        data: 'Avec RUSH, vos données ne quittent jamais vos locaux. Le modèle tourne sur un boîtier branché à votre réseau, rien ne part vers un cloud externe et chaque action est journalisée. Pour ServiceNow, vos données restent dans votre instance.',
        tok: 'Zéro token à payer et aucun GPU à acheter. Le modèle tourne sur le boîtier RUSH, pour un loyer mensuel fixe, même si vous l’utilisez beaucoup plus. [Comparer avec l’IA cloud]({rush})',
        hw: 'RUSH est un boîtier de 15 cm qui se pose sur un bureau, sans salle serveur. Il offre 1 000 TOPS, 128 Go de mémoire et un stockage chiffré. [Voir la fiche technique]({rush})',
        cat: 'Il y a 1 042 agents, classés par métier et par secteur : finance, RH, IT, vente, achats, logistique… [Composer votre équipe]({mk})',
        time: 'Pour ServiceNow, comptez quelques semaines de passation. Un boîtier RUSH est en service en 3 heures environ ; la connexion à vos systèmes dépend de votre environnement.',
        lang: 'Notre support ServiceNow répond en français, en anglais et en allemand, avec des locuteurs natifs. Les agents IA comprennent aussi l’espagnol, l’arabe et bien d’autres langues.',
        loc: 'Nous sommes à Paris, Strasbourg et Mannheim. Le support ServiceNow est assuré depuis Strasbourg, dans votre fuseau horaire.',
        abs: 'L’équipe prend le relais pendant les congés et les absences. C’est un vrai avantage face à un recrutement ou à un freelance seul.',
        hire: 'Recruter prend des mois et repose sur une seule personne. Un freelance coûte environ 505 € par jour en moyenne. Chez nous, vous avez une équipe, dès 175 € HT par jour en contrat annuel. [Comparer]({sn})',
        up: 'Nous testons la nouvelle version sur vos personnalisations, hors production, puis nous planifions la mise en production avec vous.',
        por: 'Nous simplifions les formulaires et automatisons les demandes fréquentes. Chez un fabricant de semi-conducteurs, 50 % des demandes sont passées en libre-service. [Voir nos clients]({ref})',
        take: 'Oui, nous reprenons la suite d’un prestataire ou d’un administrateur. Nous commençons par un audit, documentons votre instance, puis travaillons avec votre équipe avant la bascule.',
        proj: 'Oui, nous faisons aussi des projets : nouveaux modules, intégrations, migrations. Ils sont sur devis. [Voir conseil et projets]({prj})',
        ref: 'Trois exemples : 25 000 heures économisées par an chez un équipementier automobile, 50 % de demandes en libre-service chez un fabricant de semi-conducteurs, et 40 % de délais en moins dans un groupe de bancassurance. [Tous les cas clients]({ref})',
        sat: 'À la Banque de France, 99,8 % des tickets ont été traités dans les délais. Chez un fabricant de semi-conducteurs, le service desk a 30 % de charge en moins, et ses techniciens se consacrent aux incidents de production. Et un groupe logistique international dit de nous : « ils ont repensé la façon dont nos services communiquent ». [Lire les cas clients]({ref})',
        con: 'L’administrateur dédié est en contrat annuel. Les tickets s’achètent par pack de 10 minimum. RUSH se loue sur 30 mois, avec un boîtier remplacé en cas de panne.',
        rdv: 'Avec plaisir. Laissez vos coordonnées : notre équipe répond en général sous 24 heures.',
        who: 'Je suis un programme, pas une personne. Je connais bien les offres TechX, et pour le reste je vous passe l’équipe.',
        co: 'Group TechX est spécialiste de ServiceNow et partenaire d’Amantra pour les agents IA. Le Dr Aziz Fatehi en est le CEO, et Khalid Laiche le directeur commercial.',
        job: 'Je m’occupe seulement des offres. Pour une candidature, écrivez à l’équipe depuis la [page contact]({c}).',
        neg: 'Je ne peux pas accorder de remise. En revanche, RUSH garde le même prix de 5 à 10 agents. Pour un volume plus important, demandez un devis.',
        why: 'Ce sont des prix de départ. Le prix final dépend de l’offre, de la durée et du périmètre ; l’équipe vous le confirme dans un devis, sans engagement.',
        hi: 'Bonjour ! Vous cherchez plutôt de l’aide sur ServiceNow ou des agents IA ?', ty: 'Avec plaisir ! Autre chose ?',
        none: 'Je préfère ne pas inventer. Je peux transmettre cette question à l’équipe, ou vous aider sur un de ces sujets :'
      },
      pass: 'Transmettre ma question', f: {
        need: ['Qu’est-ce qui vous amène ?', ['Mes tickets s’accumulent', 'Je n’ai plus d’administrateur', 'Je veux tout déléguer', 'Automatiser des tâches', 'J’ai un projet précis']],
        use: ['Utilisez-vous déjà ServiceNow ?', ['Oui', 'Pas encore']], loc: ['Vos données doivent-elles rester dans vos locaux ?', ['Oui, c’est important', 'Non, le cloud me va']],
        size: ['Combien de personnes travaillent dans votre entreprise ?', ['Moins de 50', '50 à 199', '200 à 999', '1 000 et plus']]
      },
      r: { tic: 'Je vous conseille le **pack de tickets**. Vous utilisez vos jours de support quand vous en avez besoin. Dès 195 € HT par jour, pack de 10 dès 1 950 € HT.', adm: 'Je vous conseille l’**administrateur dédié**. Une personne suit votre instance, et l’équipe la remplace en cas d’absence. Dès 175 € HT par jour, en contrat annuel.', tma: 'Je vous conseille le **centre de services complet**. Chef de projet technique, architecte fonctionnel, administrateurs et support sous un seul contrat, avec un bilan chaque mois. Le prix est sur devis.', rush: 'Je vous conseille **RUSH**. Jusqu’à 10 agents sur un boîtier installé chez vous, à coût fixe. Dès 189 € HT par agent et par mois, boîtier de 10 dès 1 890 €.', am: 'Je vous conseille la **plateforme Amantra**. Les mêmes agents, dans le cloud de votre choix. L’équipe chiffre selon votre usage.', prj: 'Le mieux est d’en parler avec notre chef de projet technique. Il regarde votre contexte et vous propose un périmètre et un prix.' },
      sum: 'Besoin : #1.', s2: 'ServiceNow déjà en place : #.', s3: 'Données à garder sur site : #.', ask: 'Ma question : #', via: '(Préparé avec Clara)', small: 'Votre demande est prête, il reste à ajouter vos coordonnées.'
    },
    en: {
      open: 'Ask Clara', close: 'Close', ph: 'Ask your question…', send: 'Send', tease: 'Hi, I’m Clara. Can I help you choose?', note: 'Clara is a program, not a person. Your conversation stays in your browser.', again: 'Start again',
      hello: 'Hi, I’m Clara. I answer questions about ServiceNow and AI agents, and help you choose the right plan. Where shall we start?',
      c: { f: 'Help me choose', p: 'What are your prices?', ai: 'What do your AI agents do?', q: 'Get a quote', sn: 'ServiceNow support', data: 'What about my data?', t: 'How long does it take?', ref: 'Any client examples?', h: 'Talk to a human', pa: 'AI agent prices', ps: 'ServiceNow prices' },
      a: {
        price: 'Here are our starting prices, excluding VAT:\n• ServiceNow support, pack of 10 days: from €195 a day, so €1,950 a pack\n• Dedicated administrator, yearly contract: from €175 a day\n• AI agents on RUSH: from €189 per agent per month, which is from €1,890 a month for a box of 10\n• Full support centre (TMA): on quote',
        p_sn: 'ServiceNow support starts at €195 a day excl. VAT, in packs of at least 10 tickets, so from €1,950. On a yearly contract a dedicated administrator costs less: from €175 a day. [Compare the plans]({tar})',
        off: 'You don’t need to go offshore. Our starting price, €175 a day excl. VAT on a yearly contract, is close to it, and the team works in Strasbourg, in the European time zone. Seniors with over 8 years of experience check the quality. [Compare the plans]({tar})',
        exp: 'Every consultant has at least 3 years of experience. A technical project manager and a functional architect, each with over 8 years, supervise the work. [Meet the team]({sn})',
        p_adm: 'A dedicated ServiceNow administrator starts at €175 a day excl. VAT, on a yearly contract. They have at least 3 years of experience, and a technical project manager and a functional architect with over 8 years supervise the work, and the team covers absences. [See the plan]({adm})',
        p_ai: 'RUSH starts at €189 per agent per month excl. VAT. You lease the whole box: from €1,890 a month, the same price from 5 to 10 agents. So you may as well fill it! Hardware, agents and model are included. [See RUSH]({rush})',
        sn: 'We take over your ServiceNow tickets, enhancements, upgrades and administration, from Strasbourg. You can take support days, a dedicated administrator or a full team. [See the plans]({sn})',
        adm: 'A dedicated administrator runs your users, catalogue, workflows and integrations. From €175 a day excl. VAT, on a yearly contract. [See the plan]({adm})',
        tic: 'Our support team handles your incidents and requests, and everything stays tracked in your instance. One ticket is one day of work, and a pack of 10 starts at €1,950 excl. VAT. [See support]({sup})',
        ai: 'They do the repetitive work: matching invoices, sorting tickets, answering customers, reviewing contracts… You choose 5 to 10 per box, out of 1,042. [Browse the agents]({mk})',
        data: 'With RUSH, your data never leaves your building. The model runs on a box plugged into your network, nothing goes to an outside cloud, and every action is logged. For ServiceNow, your data stays in your instance.',
        tok: 'No tokens to pay for and no GPU to buy. The model runs on the RUSH box for a fixed monthly lease, even if you use it much more. [Compare with cloud AI]({rush})',
        hw: 'RUSH is a 15 cm box that sits on a desk, with no server room. It has 1,000 TOPS, 128 GB of memory and encrypted storage. [See the specifications]({rush})',
        cat: 'There are 1,042 agents, sorted by department and industry: finance, HR, IT, sales, procurement, logistics… [Build your team]({mk})',
        time: 'For ServiceNow, allow a few weeks of handover. A RUSH box is running in about 3 hours; connecting your systems depends on your environment.',
        lang: 'Our ServiceNow support team works in English, French and German, with native speakers. The AI agents also understand Spanish, Arabic and many more languages.',
        loc: 'We are in Paris, Strasbourg and Mannheim. ServiceNow support is delivered from Strasbourg, in the European time zone.',
        abs: 'The team covers holidays and absences. That is a real advantage over a single hire or freelancer.',
        hire: 'Hiring takes months and depends on one person. A freelancer costs about €505 a day on average in France. With us you get a team, from €175 a day excl. VAT on a yearly contract. [Compare]({sn})',
        up: 'We test the new version against your customisations, outside production, then plan the go-live with you.',
        por: 'We simplify forms and automate common requests. At a semiconductor manufacturer, 50% of requests moved to self-service. [See our clients]({ref})',
        take: 'Yes, we can take over from a partner or an administrator. We start with a review, document your instance, then work alongside your team before the switch.',
        proj: 'Yes, we also run projects: new modules, integrations, migrations. They are quoted separately. [See consulting and projects]({prj})',
        ref: 'Three examples: 25,000 hours saved a year at a car parts manufacturer, 50% self-service at a semiconductor manufacturer, and 40% faster processing at a banking and insurance group. [All use cases]({ref})',
        sat: 'At Banque de France, 99.8% of tickets were handled on time. At a semiconductor manufacturer, service desk workload fell by 30%, so technicians now focus on production incidents. And an international logistics group said we “completely reimagined how our departments communicate”. [Read the use cases]({ref})',
        con: 'The dedicated administrator is on a yearly contract. Tickets come in packs of at least 10. RUSH is leased for 30 months, with a replacement box if it fails.',
        rdv: 'Happy to arrange that. Leave your details and our team usually replies within 24 hours.',
        who: 'I’m a program, not a person. I know the TechX plans well, and I hand over to the team for anything else.',
        co: 'Group TechX specialises in ServiceNow and is an Amantra partner for AI agents. Dr Aziz Fatehi is the CEO, and Khalid Laiche is the Sales Director.',
        job: 'I only cover our services. For a job application, please write to the team from the [contact page]({c}).',
        neg: 'I can’t grant discounts. But RUSH costs the same from 5 to 10 agents. For larger volumes, ask for a quote.',
        why: 'These are starting prices. The final price depends on the plan, duration and scope; the team confirms it in a quote, with no commitment.',
        hi: 'Hello! Are you looking for help with ServiceNow, or for AI agents?', ty: 'You’re welcome! Anything else?',
        none: 'I’d rather not guess. I can pass this question to the team, or help with one of these:'
      },
      pass: 'Pass on my question', f: {
        need: ['What brings you here?', ['My tickets are piling up', 'I have no administrator', 'I want to hand it all over', 'Automate tasks', 'I have a specific project']],
        use: ['Do you already use ServiceNow?', ['Yes', 'Not yet']], loc: ['Must your data stay on your premises?', ['Yes, it matters', 'No, cloud is fine']],
        size: ['How many people work at your company?', ['Under 50', '50 to 199', '200 to 999', '1,000 or more']]
      },
      r: { tic: 'I suggest the **ticket pack**. You use your support days when you need them. From €195 a day, pack of 10 from €1,950, excl. VAT.', adm: 'I suggest the **dedicated administrator**. One person looks after your instance, and the team covers absences. From €175 a day excl. VAT, on a yearly contract.', tma: 'I suggest the **full support centre**. A technical project manager, a functional architect, administrators and support under one contract, with a monthly review. It is priced on quote.', rush: 'I suggest **RUSH**. Up to 10 agents on a box at your site, at a fixed cost. From €189 per agent per month, box of 10 from €1,890, excl. VAT.', am: 'I suggest the **Amantra platform**. The same agents, in the cloud you choose. The team prices it on your usage.', prj: 'The best next step is a talk with our technical project manager, who will look at your context and propose a scope and price.' },
      sum: 'What we need: #1.', s2: 'Already using ServiceNow: #.', s3: 'Data must stay on site: #.', ask: 'My question: #', via: '(Prepared with Clara)', small: 'Your request is ready. Just add your contact details.'
    },
    de: {
      open: 'Clara fragen', close: 'Schließen', ph: 'Ihre Frage…', send: 'Senden', tease: 'Hallo, ich bin Clara. Darf ich helfen?', note: 'Clara ist ein Programm, keine Person. Ihr Gespräch bleibt in Ihrem Browser.', again: 'Neu beginnen',
      hello: 'Hallo, ich bin Clara. Ich beantworte Fragen zu ServiceNow und KI-Agenten und helfe Ihnen bei der Auswahl. Womit fangen wir an?',
      c: { f: 'Bei der Auswahl helfen', p: 'Was kostet das?', ai: 'Was können die KI-Agenten?', q: 'Angebot anfordern', sn: 'ServiceNow-Support', data: 'Und meine Daten?', t: 'Wie schnell geht es?', ref: 'Gibt es Referenzen?', h: 'Mit einem Menschen sprechen', pa: 'Preise für KI-Agenten', ps: 'Preise für ServiceNow' },
      a: {
        price: 'Unsere Startpreise, zzgl. MwSt.:\n• ServiceNow-Support, Paket mit 10 Tagen: ab 195 € pro Tag, also 1.950 € pro Paket\n• Fester Administrator, Jahresvertrag: ab 175 € pro Tag\n• KI-Agenten auf RUSH: ab 189 € pro Agent und Monat, also ab 1.890 € pro Monat für eine Box mit 10 Agenten\n• Komplettes Support-Center: auf Anfrage',
        p_sn: 'ServiceNow-Support beginnt bei 195 € pro Tag zzgl. MwSt., im Paket ab 10 Tickets, also ab 1.950 €. Im Jahresvertrag ist ein fester Administrator günstiger: ab 175 € pro Tag.',
        off: 'Offshoring ist nicht nötig. Unser Startpreis von 175 € pro Tag zzgl. MwSt. im Jahresvertrag liegt nahe am Offshore-Niveau, und das Team arbeitet in Straßburg, direkt an der deutschen Grenze. Erfahrene Fachleute mit über 8 Jahren Erfahrung prüfen die Qualität. [Angebote vergleichen]({tar})',
        exp: 'Alle Berater haben mindestens 3 Jahre Erfahrung. Ein technischer Projektleiter und ein Functional Architect mit je über 8 Jahren Erfahrung leiten die Arbeit. [Zum Team]({sn})',
        p_adm: 'Ein fester ServiceNow-Administrator beginnt bei 175 € pro Tag zzgl. MwSt., im Jahresvertrag. Er hat mindestens 3 Jahre Erfahrung, geführt von einem technischen Projektleiter und einem Functional Architect mit über 8 Jahren Erfahrung. Das Team vertritt bei Abwesenheit.',
        p_ai: 'RUSH beginnt bei 189 € pro Agent und Monat zzgl. MwSt. Sie mieten die ganze Box: ab 1.890 € pro Monat, zum gleichen Preis für 5 bis 10 Agenten. [RUSH ansehen]({rush})',
        sn: 'Wir übernehmen Tickets, Anpassungen, Upgrades und die Administration Ihrer ServiceNow-Instanz, von Straßburg aus. [Angebote ansehen]({sn})',
        adm: 'Ein fester Administrator betreut Benutzer, Katalog, Workflows und Integrationen. Ab 175 € pro Tag zzgl. MwSt., im Jahresvertrag.',
        tic: 'Unser Support bearbeitet Incidents und Anfragen direkt in Ihrer Instanz. Ein Ticket entspricht einem Arbeitstag, das Paket mit 10 Tickets beginnt bei 1.950 € zzgl. MwSt.',
        ai: 'Sie übernehmen wiederkehrende Arbeit: Rechnungen abgleichen, Tickets sortieren, Kundenfragen beantworten, Verträge prüfen. Pro Box wählen Sie 5 bis 10 von 1.042 Agenten. [Agenten ansehen]({mk})',
        data: 'Mit RUSH verlassen Ihre Daten nie Ihr Gebäude. Das Modell läuft auf einer Box in Ihrem Netzwerk, und jede Aktion wird protokolliert. Bei ServiceNow bleiben Ihre Daten in Ihrer Instanz.',
        tok: 'Keine Token-Kosten und keine GPU, die Sie kaufen müssen. Das Modell läuft auf der RUSH-Box, zu einer festen Monatsmiete.',
        hw: 'RUSH ist eine 15 cm große Box für den Schreibtisch, ohne Serverraum. [Technische Daten]({rush})',
        cat: 'Es gibt 1.042 Agenten, sortiert nach Abteilung und Branche. [Zum Katalog]({mk})',
        time: 'Bei ServiceNow dauert die Übergabe einige Wochen. Eine RUSH-Box läuft nach etwa 3 Stunden; die Anbindung Ihrer Systeme hängt von Ihrer Umgebung ab.',
        lang: 'Unser ServiceNow-Support arbeitet auf Deutsch, Englisch und Französisch, mit Muttersprachlern.',
        loc: 'Wir sind in Paris, Straßburg und Mannheim. Der ServiceNow-Support kommt aus Straßburg, direkt an der deutschen Grenze.',
        abs: 'Das Team vertritt bei Urlaub und Krankheit.', hire: 'Eine Einstellung dauert Monate und hängt an einer Person. Bei uns bekommen Sie ein Team, ab 175 € pro Tag zzgl. MwSt. im Jahresvertrag.',
        up: 'Wir testen die neue Version außerhalb der Produktion und planen den Go-live mit Ihnen.', por: 'Wir vereinfachen Formulare und automatisieren häufige Anfragen. Bei einem Halbleiterhersteller laufen 50 % der Anfragen im Self-Service.',
        take: 'Ja, wir übernehmen auch von einem anderen Dienstleister oder Administrator. Wir beginnen mit einer Analyse und dokumentieren Ihre Instanz.', proj: 'Ja, wir machen auch Projekte: neue Module, Integrationen, Migrationen. Der Preis kommt auf Anfrage.',
        ref: 'Drei Beispiele: 25.000 Stunden Ersparnis pro Jahr bei einem Autozulieferer, 50 % Self-Service bei einem Halbleiterhersteller und 40 % schnellere Bearbeitung bei einer Bank- und Versicherungsgruppe. [Alle Referenzen]({ref})',
        sat: 'Bei der Banque de France wurden 99,8 % der Tickets fristgerecht bearbeitet. Bei einem Halbleiterhersteller sank die Last im Service Desk um 30 %. [Referenzen lesen]({ref})',
        con: 'Der feste Administrator läuft im Jahresvertrag. Tickets gibt es ab 10 Stück. RUSH wird für 30 Monate gemietet.', rdv: 'Gerne. Hinterlassen Sie Ihre Kontaktdaten, unser Team antwortet in der Regel innerhalb von 24 Stunden.',
        who: 'Ich bin ein Programm, keine Person. Für alles Weitere übergebe ich an das Team.', co: 'Group TechX ist auf ServiceNow spezialisiert und Partner von Amantra für KI-Agenten. CEO ist Dr. Aziz Fatehi.',
        job: 'Ich kenne nur unsere Angebote. Für Bewerbungen nutzen Sie bitte die [Kontaktseite]({c}).', neg: 'Rabatte kann ich nicht geben. Für größere Mengen fordern Sie bitte ein Angebot an.', why: 'Das sind Startpreise. Der Endpreis hängt von Angebot, Laufzeit und Umfang ab.',
        hi: 'Hallo! Geht es um ServiceNow oder um KI-Agenten?', ty: 'Gerne! Noch etwas?', none: 'Ich möchte nichts erfinden. Ich kann die Frage an das Team weitergeben oder hier helfen:'
      },
      pass: 'Frage weitergeben', f: {
        need: ['Worum geht es?', ['Zu viele Tickets', 'Kein Administrator', 'Alles auslagern', 'Aufgaben automatisieren', 'Ein konkretes Projekt']],
        use: ['Nutzen Sie ServiceNow bereits?', ['Ja', 'Noch nicht']], loc: ['Müssen Ihre Daten im Haus bleiben?', ['Ja, das ist wichtig', 'Nein, Cloud ist in Ordnung']],
        size: ['Wie viele Menschen arbeiten in Ihrem Unternehmen?', ['Unter 50', '50 bis 199', '200 bis 999', '1.000 und mehr']]
      },
      r: { tic: 'Ich empfehle das **Ticket-Paket**. Ab 195 € pro Tag, 10 Tickets ab 1.950 €, zzgl. MwSt.', adm: 'Ich empfehle den **festen Administrator**. Ab 175 € pro Tag zzgl. MwSt., im Jahresvertrag, mit Vertretung durch das Team.', tma: 'Ich empfehle das **komplette Support-Center**. Technischer Projektleiter, Functional Architect, Administratoren und Support in einem Vertrag. Preis auf Anfrage.', rush: 'Ich empfehle **RUSH**. Bis zu 10 Agenten auf einer Box bei Ihnen. Ab 189 € pro Agent und Monat, Box mit 10 Agenten ab 1.890 €, zzgl. MwSt.', am: 'Ich empfehle die **Amantra-Plattform**: dieselben Agenten, in der Cloud Ihrer Wahl. Preis nach Nutzung.', prj: 'Am besten sprechen Sie mit unserem technischen Projektleiter. Sie erhalten dann einen Umfang und einen Preis.' },
      sum: 'Bedarf: #1.', s2: 'ServiceNow bereits im Einsatz: #.', s3: 'Daten müssen im Haus bleiben: #.', ask: 'Meine Frage: #', via: '(Mit Clara vorbereitet)', small: 'Ihre Anfrage ist vorbereitet. Es fehlen nur Ihre Kontaktdaten.'
    }
  };
  var NEXT = { price: 'f q', p_sn: 'f t q', p_adm: 't ref q', p_ai: 'ai data q', sn: 'ps f ref', adm: 't ref q', tic: 'ps t q', ai: 'pa data q', data: 'pa t q', tok: 'pa data q', hw: 'pa t q', cat: 'pa q', time: 'p q', lang: 'ps q', loc: 'ps q', abs: 'ps q', hire: 'ps f q', up: 'ps q', por: 'ps q', take: 't ps q', proj: 'ref q', ref: 'f q', sat: 'ref q', con: 'p q', rdv: 'q', who: 'f p h', co: 'ref p h', neg: 'f q', why: 'f q', hi: 'sn ai f p', ty: 'f q', none: 'f p ai' };
  var KEY = { p_ai: 'rush', ai: 'rush', data: 'rush', tok: 'rush', hw: 'rush', cat: 'rush', p_adm: 'tma-days', adm: 'tma-days', hire: 'tma-days', p_sn: 'tma-tickets', tic: 'tma-tickets', sn: 'tma-tickets', up: 'tma-tickets', proj: 'servicenow-project', por: 'servicenow-project' };
  var L = T[page] ? page : 'fr', S = { log: [], area: /amantra|agent|ia-|ai-|tuteur|token/.test(path) ? 'ai' : /servicenow|tma/.test(path) ? 'sn' : '', key: '', flow: null, l: L, last: '' };
  try { var old = JSON.parse(sessionStorage.getItem('clara') || 'null'); if (old && old.page === L) { old.area = S.area || old.area; S = old; L = S.l; } } catch (e) {}
  S.page = T[page] ? page : 'fr';
  var keep = function () { S.l = L; S.log = S.log.slice(-40); try { sessionStorage.setItem('clara', JSON.stringify(S)); } catch (e) {} };

  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/œ/g, 'oe'); };
  for (var k in W) W[k] = norm(W[k]).split(' ');
  function near(a, b) { // one typo allowed in longer words
    if (Math.abs(a.length - b.length) > 1) return false; var i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++d > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } } }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  function find(q) {
    var ws = norm(q).split(/[^a-z0-9-]+/).filter(Boolean), s = {};
    Object.keys(W).forEach(function (k) { s[k] = ws.filter(function (w) { return W[k].some(function (t) { return t[0] === '=' ? w === t.slice(1) || w === t.slice(1) + 's' : t.length < 4 ? w === t : w.indexOf(t) === 0 || (t.length > 5 && [-1, 0, 1].some(function (n) { return near(w.slice(0, t.length + n), t); })); }); }).length; });
    return s;
  }
  function tongue(q) { var n = norm(q), c = function (r) { return (n.match(r) || []).length; }, v = { fr: c(/\b(le|la|les|un|une|des|du|vous|votre|vos|est|je|nous|quel|quelle|quels|combien|pour|avec|mes|mon|que|qui|et|faites|bonjour)\b/g), en: c(/\b(the|you|your|is|are|do|does|what|how|much|we|my|our|for|with|can|and|i|of|hello|have)\b/g), de: c(/\b(der|die|das|sie|ihr|ihre|ist|was|wie|wir|mein|und|fur|mit|ein|eine|kostet|haben|ich|hallo)\b/g) }, b = Object.keys(v).sort(function (a, b) { return v[b] - v[a]; })[0]; return v[b] > v[L] && v[b] > 1 ? b : L; }
  function route(q) {
    var s = find(q), n = norm(q), id = '', any = function (k) { return s[k] > 0; };
    if (any('ai') && !any('sn')) S.area = 'ai'; else if ((any('sn') || any('adm') || any('tic')) && !any('ai')) S.area = 'sn';
    var both = any('ai') && any('sn');
    if (/\b(tu es|vous etes|es-tu|etes-vous|are you|sind sie|bist du)\b.*\b(robot|bot|humaine?|human|real|reelle|vraie|personne|person|mensch|ia|ai|ki)\b/.test(n)) return 'who';
    if (/mises? a jour|montee de version/.test(n) && !any('p')) return 'up';
    if (/combien de (temps|jours|semaines|mois)|how (long|soon|fast)|wie (lange|schnell)/.test(n)) return 'time';
    if (/(combien d.? ?|how many |wie viele )(agents|agenten)/.test(n)) return 'ai';
    if (/\b(ou|where|wo) (etes|sont|est|se trouv|are|is|sind|sitz|ist)/.test(n)) return 'loc';
    if (/offshor|nearshor|delocalis/.test(n)) return 'off';
    if (any('job')) return 'job';
    if (any('neg')) return 'neg';
    if (any('why') && (any('p') || S.last.indexOf('p') === 0)) return 'why';
    if (any('p')) return any('tok') ? 'tok' : both ? 'price' : any('adm') ? 'p_adm' : any('hire') ? 'hire' : any('ai') || any('sn') || any('tic') || S.last && S.last !== 'price' ? (S.area === 'ai' ? 'p_ai' : S.area === 'sn' ? 'p_sn' : 'price') : 'price';
    ['tok', 'take', 'up', 'por', 'abs', 'hire', 'data', 'lang', 'hw', 'cat', 'con', 'time', 'off', 'exp', 'sat', 'ref', 'rdv', 'proj', 'loc', 'cmp', 'adm', 'tic', 'ai', 'sn', 'who', 'co', 'hi', 'ty'].reduce(function (m, k) { if (s[k] > m) { id = k; return s[k]; } return m; }, 0);
    return id || 'none';
  }

  var $ = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  function rich(el, s) { // [label](url) and **bold** from our own answers only
    s.replace(/\{(\w+)\}/g, function (m, k) { return U[L][k]; }).split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).forEach(function (p) {
      var a = p.match(/^\[(.+)\]\((.+)\)$/), b = p.match(/^\*\*(.+)\*\*$/), e;
      if (a) { e = $('a', '', a[1]); e.href = a[2]; } else if (b) e = $('strong', '', b[1]); else e = document.createTextNode(p.replace(/(\d) (?=\d{3}|€|%)|(€) (?=HT)| (?=[?:!])/g, function (m, d, h) { return (d || h || '') + '\u00a0'; }));
      el.append(e);
    });
  }
  var root = $('div', 'clara'), btn = $('button', 'clara__b'), pan = $('section', 'clara__p'), log = $('div', 'clara__log'), chips = $('div', 'clara__c'), form = $('form', 'clara__f'), inp = $('input'), tease = $('div', 'clara__t'), head = $('header'), busy = 0;
  var img = function () { var i = $('img'); i.src = AV; i.alt = ''; i.width = i.height = 64; return i; };
  function labels() {
    var t = T[L]; btn.setAttribute('aria-label', t.open); btn.querySelector('.clara__l').textContent = t.open; pan.setAttribute('aria-label', 'Clara'); inp.placeholder = t.ph; inp.setAttribute('aria-label', t.ph); pan.lang = L;
    head.querySelector('.clara__x').setAttribute('aria-label', t.close); head.querySelector('.clara__r').textContent = t.again; form.querySelector('button').textContent = t.send; pan.querySelector('.clara__n').textContent = t.note;
  }
  btn.type = 'button'; btn.append(img(), $('span', 'clara__l')); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'clara'); pan.id = 'clara'; pan.hidden = true; pan.setAttribute('role', 'dialog');
  head.append(img(), (function () { var d = $('div'); d.append($('b', '', 'Clara')); return d; })(), $('button', 'clara__r'), $('button', 'clara__x', '×')); head.querySelectorAll('button').forEach(function (b) { b.type = 'button'; });
  log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); inp.maxLength = 300; inp.autocomplete = 'off'; form.append(inp, $('button')); pan.append(head, log, chips, form, $('p', 'clara__n')); root.append(pan, tease, btn);

  function draw(m) { var d = $('div', 'clara__m' + (m.me ? ' is-me' : '')); if (m.me) d.textContent = m.t; else rich(d, m.t); log.append(d); log.scrollTop = m.me ? log.scrollHeight : Math.max(0, d.offsetTop - 12); return d; }
  function add(t, mine) { var m = { t: t, me: mine ? 1 : 0 }; S.log.push(m); draw(m); keep(); }
  function setChips(list) { S.chips = list; keep(); chips.textContent = ''; list.forEach(function (c) { var b = $('button', c.main ? 'is-main' : '', c.t); b.type = 'button'; b.onclick = function () { act(c); }; chips.append(b); }); }
  function std(ids) { return ids.split(' ').map(function (i) { return { t: T[L].c[i], id: i, main: i === 'q' }; }); }
  function say(t, list) { var n = ++busy, w = $('div', 'clara__m clara__w'); w.append($('i'), $('i'), $('i')); chips.textContent = ''; log.append(w); log.scrollTop = log.scrollHeight; setTimeout(function () { w.remove(); if (n !== busy) return; add(t); setChips(list); var z = log.lastChild; log.scrollTop = Math.max(0, z.offsetTop - 12); }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 450); }
  function answer(id) {
    if (id === 'cmp') return start(); S.last = id; if (KEY[id]) S.key = KEY[id];
    say(T[L].a[id], id === 'none' ? [{ t: T[L].pass, id: 'pass', main: true }].concat(std(NEXT.none)) : id === 'job' ? std('f p') : std(NEXT[id] || 'f q'));
  }
  function start() { S.flow = { at: 'need', a: {} }; step(); }
  function step() { var f = T[L].f[S.flow.at]; say(f[0], f[1].map(function (t, i) { return { t: t, n: i }; })); }
  function pick(i) {
    var f = S.flow, a = f.a; a[f.at] = i;
    if (f.at === 'need') f.at = i === 3 ? 'loc' : i === 4 ? 'size' : 'use'; else if (f.at === 'size') return done(); else f.at = 'size'; step();
  }
  function done() {
    var a = S.flow.a, t = T[L], id = a.need === 3 ? (a.loc ? 'am' : 'rush') : a.need === 4 || a.use === 1 ? 'prj' : ['tic', 'adm', 'tma'][a.need];
    S.key = { tic: 'tma-tickets', adm: 'tma-days', tma: 'servicenow-centre', rush: 'rush', am: 'amantra-demo', prj: 'servicenow-project' }[id]; S.area = a.need === 3 ? 'ai' : 'sn'; S.size = a.size + 1; S.last = id;
    S.msg = [t.sum.replace('#1', t.f.need[1][a.need]), a.use != null ? t.s2.replace('#', t.f.use[1][a.use]) : '', a.loc != null ? t.s3.replace('#', t.f.loc[1][a.loc]) : ''].filter(Boolean).join(' '); S.flow = null;
    say(t.r[id] + '\n' + t.small, std(id === 'rush' || id === 'am' ? 'q ai data' : 'q t ref'));
  }
  function quote(msg) {
    var f = document.querySelector('#quote .cform') || document.querySelector('.cform'), key = S.key || (S.area === 'ai' ? 'rush' : ''); if (!f) { location.href = U[L].c + (key ? '?topic=' + key : ''); return; }
    var o = f.querySelector('[data-key="' + (key || 'x') + '"]') || (key && f.querySelector('[data-key=other]')), z = f.querySelector('select[data-extra]'), m = f.querySelector('[name=message]'), txt = msg || S.msg || '';
    toggle(false); var q = document.getElementById('quote');
    if (q && q.showModal) { var a = $('a'); a.href = '#contact'; a.hidden = true; document.body.append(a); a.click(); a.remove(); } else f.scrollIntoView({ block: 'center' });
    if (o) o.selected = true; if (z && S.size) z.selectedIndex = S.size; if (txt && (!m.value || m.value === S.auto)) { m.value = S.auto = txt + '\n' + T[L].via; keep(); }
  }
  function act(c) {
    if (c.id === 'q' || c.id === 'h') return quote(); if (c.id === 'pass') return quote(T[L].ask.replace('#', function () { return S.q || ''; }));
    add(c.t, true); if (c.n != null && S.flow) return pick(c.n); S.flow = null;
    if (c.id === 'f') return start(); answer({ p: 'price', ps: 'p_sn', pa: 'p_ai', t: 'time' }[c.id] || c.id);
  }
  form.onsubmit = function (e) {
    e.preventDefault(); var q = inp.value.trim(); if (!q) return; inp.value = ''; add(q, true); S.q = q;
    if (S.flow) { var o = T[L].f[S.flow.at][1], i = o.findIndex(function (x) { return norm(x) === norm(q) || norm(x).split(/[ ,]/)[0] === norm(q); }); if (i > -1) return pick(i); S.flow = null; }
    var l = tongue(q); if (l !== L) { L = l; labels(); } answer(route(q));
  };
  function toggle(on, quiet) {
    pan.hidden = !on; root.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on); tease.hidden = true; S.seen = 1; keep();
    if (on) { if (!S.log.length) { add(T[L].hello); setChips(std('f p ai sn')); } log.scrollTop = log.scrollHeight; if (matchMedia('(min-width:62rem)').matches) inp.focus(); } else if (!quiet) btn.focus({ preventScroll: true });
  }
  btn.onclick = function () { toggle(pan.hidden); };
  head.querySelector('.clara__x').onclick = function () { toggle(false); };
  head.querySelector('.clara__r').onclick = function () { busy++; S.log = []; S.flow = null; S.key = S.msg = S.last = ''; S.size = 0; L = S.page; labels(); log.textContent = ''; toggle(true); };
  pan.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  tease.hidden = true; var tb = $('button', '', T[L].tease), tx = $('button', 'clara__tx', '×'); tb.type = tx.type = 'button'; tx.setAttribute('aria-label', T[L].close); tb.onclick = function () { toggle(true); }; tx.onclick = function () { tease.hidden = true; S.seen = 1; keep(); }; tease.append(tb, tx);
  labels(); S.log.forEach(draw); if (S.chips) setChips(S.chips); document.body.append(root);
  if (!S.seen) setTimeout(function () { var c = document.querySelector('.consent'); if (!S.seen && pan.hidden && (!c || c.hidden) && !document.querySelector('dialog[open]')) tease.hidden = false; }, 9000);
  window.claraTest = function (q) { var a = S.area, r; S.area = ''; r = route(q); S.area = a; return r; };
})();
