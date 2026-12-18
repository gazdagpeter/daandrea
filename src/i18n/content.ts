export type Lang = 'sk' | 'en' | 'it';

export const langs: Lang[] = ['sk', 'en', 'it'];
export const path = (l: Lang) => (l === 'sk' ? '/' : `/${l}/`);

const RES = 'https://daandrea.utaliana.sk/rezervacia';

export const content = {
  sk: {
    htmlTitle: 'Da Andrea · Talianska reštaurácia pri Horskom parku, Bratislava',
    description:
      'Da Andrea – talianska reštaurácia šéfkuchára Andreu Enu na okraji Horského parku v Bratislave. Degustačné menu, domáce cestoviny, talianske vína.',
    nav: { menu: 'Menu', rooms: 'Priestory', awards: 'Ocenenia', instagram: 'Instagram', contact: 'Kontakt', reserve: 'Rezervovať' },
    hero: {
      subtitle: 'Taliansko na tanieri.\nBratislava za oknom.',
      call: 'alebo zavolajte',
      reserve: 'Rezervovať stôl',
      scroll: 'Posuňte',
      // Editable message (CMS field). Shown as the chef's quote in the scrolled state.
      message:
        'Počas vianočných sviatkov máme od 24. 12. do 1. 1. zatvorené. Opäť sa na vás tešíme 2. januára 2027.',
      signature: 'Andrea Ena',
    },
    banner: {
      label: 'Darčekový poukaz',
      text: 'Doprajte zážitok iným — aj eventy na mieru: svadby, firemné a súkromné oslavy.',
      cta: 'Objednať',
    },
    menu: {
      title: 'Gastronomický\nzážitok',
      intro:
        'Sezónna talianska kuchyňa, domáce cestoviny a pizza z pece. Vyberte si lístok, alebo nechajte šéfkuchára rozhodnúť za vás.',
      items: [
        { title: 'Jedálny lístok', meta: 'PDF', href: '/menu/jedalny-listok.pdf', img: 'polievka' },
        { title: 'Pizza', meta: 'PDF', href: '/menu/pizza.pdf', img: 'diavola' },
        { title: 'Nápojový lístok', meta: 'PDF', href: '/menu/napojovy-listok.pdf', img: 'dezert' },
        { title: 'Vínna karta', meta: 'Online', href: 'https://daandrea.utaliana.sk/vinn%C3%A1-karta', img: 'bufala' },
        { title: 'Degustačné menu', meta: 'od 60 €', href: '#degustacia', img: 'salat', tasting: true },
      ],
      note: 'Degustačné menu: 3, 5 alebo 7 chodov, voliteľne s párovaním vín.',
      bigCaption: 'Pizza Diavola — z pece, s pikantným salámom',
      tastingTitle: 'Nechajte to na šéfkuchára.',
      tastingWine: 's vínom',
      tasting: [
        { name: '3 chody · Variante A', dishes: 'Vitello tonnato · Tagliatelle della casa · Millefoglie', price: '60 €', wine: '+25 €' },
        { name: '3 chody · Variante B', dishes: 'Tartare di tonno · Risotto il mare d’inverno · Panna cotta vegana', price: '60 €', wine: '+25 €' },
        { name: '5 chodov', dishes: 'Tartare di tonno · Capesante · Culurgiones · Polpo · Tiramisu', price: '85 €', wine: '+40 €' },
        { name: '7 chodov', dishes: 'Od tuniakového tataráku až po bignè al cioccolato', price: '115 €', wine: '+55 €' },
      ],
      tastingCta: 'Rezervovať degustáciu',
      close: 'Zavrieť',
    },
    rooms: {
      title: 'Tri miestnosti,\ntri nálady.',
      tour: ['Virtuálna', 'prehliadka'],
      list: [
        { name: 'Zimná záhrada', img: 'telikert', text: 'Presklené steny, luster a stoly prestreté do bielej. Cez deň svetlo, večer koruny stromov za oknom ako kulisa.', caption: 'Zimná záhrada — denné svetlo a stromy Horského parku za sklom' },
        { name: 'Kruhová sála', img: 'korterem', text: 'Oblé steny s patinou, sklenený luster a klavír. Miestnosť pre večere, ktoré sa pamätajú.', caption: 'Kruhová sála — luster, klavír a oblé steny s patinou' },
        { name: 'Terasa', img: 'terasz', text: 'Pod starými stromami Horského parku, v tieni slnečníkov. Od jari do neskorej jesene.', caption: 'Terasa — pod korunami stromov Horského parku' },
      ],
    },
    awards: {
      title: 'V spoločnosti\nnajlepších.',
      text: 'I Migliori Ristoranti Italiani nel Mondo 2026 zaradil Da Andrea na 50. miesto medzi talianskymi reštauráciami sveta. Pre nás je to záväzok: každý deň rovnaká starostlivosť o suroviny, remeslo aj hosťa.',
      pillars: [
        { h: 'Suroviny', t: 'Taliansky pôvod, sezóna a malí dodávatelia.' },
        { h: 'Remeslo', t: 'Cestoviny a dezerty z vlastnej kuchyne.' },
        { h: 'Víno', t: 'Lístok talianskych vín k párovaniu.' },
      ],
      caption: 'Guida ai Migliori Ristoranti Italiani nel Mondo · 2026',
      zoom: 'Zväčšiť diplom',
    },
    instagram: { follow: 'Sledovať na Instagrame', view: 'Pozrieť na Instagrame' },
    contact: {
      title: 'Príďte\nk nám.',
      note: 'Na okraji Horského parku. Najjednoduchšie autom — navigácia vás dovedie priamo k vchodu.',
      navigate: 'Navigovať · Google Maps',
      open: 'Otvorené',
      hours: 'Po – Ne\n11:00 – 22:00',
      phone: 'Telefón',
      email: 'E-mail',
      mapHint: 'Prejdite myšou po mape',
    },
    footer: { reserve: 'Rezervácia', terms: 'Podmienky rezervácie', privacy: 'Ochrana osobných údajov' },
    reserveUrl: RES,
  },
  en: {
    htmlTitle: 'Da Andrea · Italian restaurant by Horský park, Bratislava',
    description:
      'Da Andrea – chef Andrea Ena’s Italian restaurant on the edge of Horský park in Bratislava. Tasting menus, homemade pasta, Italian wines.',
    nav: { menu: 'Menu', rooms: 'Rooms', awards: 'Awards', instagram: 'Instagram', contact: 'Contact', reserve: 'Book' },
    hero: {
      subtitle: 'Italy on the plate.\nBratislava through the window.',
      call: 'or call us',
      reserve: 'Book a table',
      scroll: 'Scroll',
      message: 'We are closed over the Christmas holidays from 24 Dec to 1 Jan. We look forward to welcoming you again on 2 January 2027.',
      signature: 'Andrea Ena',
    },
    banner: { label: 'Gift voucher', text: 'Give someone an evening to remember — and private events: weddings, company and family celebrations.', cta: 'Order' },
    menu: {
      title: 'A culinary\nexperience',
      intro: 'Seasonal Italian cooking, homemade pasta and wood-fired pizza. Pick a menu, or let the chef decide for you.',
      items: [
        { title: 'Food menu', meta: 'PDF', href: '/menu/jedalny-listok.pdf', img: 'polievka' },
        { title: 'Pizza', meta: 'PDF', href: '/menu/pizza.pdf', img: 'diavola' },
        { title: 'Drinks', meta: 'PDF', href: '/menu/napojovy-listok.pdf', img: 'dezert' },
        { title: 'Wine list', meta: 'Online', href: 'https://daandrea.utaliana.sk/vinn%C3%A1-karta', img: 'bufala' },
        { title: 'Tasting menu', meta: 'from €60', href: '#degustacia', img: 'salat', tasting: true },
      ],
      note: 'Tasting menu: 3, 5 or 7 courses, with optional wine pairing.',
      bigCaption: 'Pizza Diavola — wood-fired, with spicy salami',
      tastingTitle: 'Leave it to the chef.',
      tastingWine: 'with wine',
      tasting: [
        { name: '3 courses · Variant A', dishes: 'Vitello tonnato · Tagliatelle della casa · Millefoglie', price: '€60', wine: '+€25' },
        { name: '3 courses · Variant B', dishes: 'Tartare di tonno · Risotto il mare d’inverno · Panna cotta vegana', price: '€60', wine: '+€25' },
        { name: '5 courses', dishes: 'Tartare di tonno · Capesante · Culurgiones · Polpo · Tiramisu', price: '€85', wine: '+€40' },
        { name: '7 courses', dishes: 'From smoked tuna tartare to bignè al cioccolato', price: '€115', wine: '+€55' },
      ],
      tastingCta: 'Book the tasting menu',
      close: 'Close',
    },
    rooms: {
      title: 'Three rooms,\nthree moods.',
      tour: ['Virtual', 'tour'],
      list: [
        { name: 'Winter garden', img: 'telikert', text: 'Glass walls, a chandelier and tables laid in white. Daylight by day; by night the treetops outside become the backdrop.', caption: 'Winter garden — daylight and the trees of Horský park behind the glass' },
        { name: 'Round hall', img: 'korterem', text: 'Curved walls with a patina, a glass chandelier and a piano. A room for dinners you remember.', caption: 'Round hall — chandelier, piano and curved patinated walls' },
        { name: 'Terrace', img: 'terasz', text: 'Under the old trees of Horský park, in the shade of parasols. From spring to late autumn.', caption: 'Terrace — under the treetops of Horský park' },
      ],
    },
    awards: {
      title: 'In the company\nof the best.',
      text: 'I Migliori Ristoranti Italiani nel Mondo 2026 ranked Da Andrea 50th among the world’s Italian restaurants. For us it is a commitment: the same care for ingredients, craft and guests, every day.',
      pillars: [
        { h: 'Ingredients', t: 'Italian origin, seasonality and small producers.' },
        { h: 'Craft', t: 'Pasta and desserts made in our own kitchen.' },
        { h: 'Wine', t: 'An Italian wine list made for pairing.' },
      ],
      caption: 'Guida ai Migliori Ristoranti Italiani nel Mondo · 2026',
      zoom: 'Enlarge certificate',
    },
    instagram: { follow: 'Follow on Instagram', view: 'View on Instagram' },
    contact: {
      title: 'Come and\nsee us.',
      note: 'On the edge of Horský park. Easiest by car — navigation takes you right to the entrance.',
      navigate: 'Navigate · Google Maps',
      open: 'Open',
      hours: 'Mon – Sun\n11:00 – 22:00',
      phone: 'Phone',
      email: 'E-mail',
      mapHint: 'Hover over the map',
    },
    footer: { reserve: 'Reservations', terms: 'Booking terms', privacy: 'Privacy policy' },
    reserveUrl: RES,
  },
  it: {
    htmlTitle: 'Da Andrea · Ristorante italiano al Horský park, Bratislava',
    description:
      'Da Andrea – il ristorante italiano dello chef Andrea Ena ai margini dell’Horský park a Bratislava. Menu degustazione, pasta fatta in casa, vini italiani.',
    nav: { menu: 'Menu', rooms: 'Sale', awards: 'Riconoscimenti', instagram: 'Instagram', contact: 'Contatti', reserve: 'Prenota' },
    hero: {
      subtitle: 'L’Italia nel piatto.\nBratislava dalla finestra.',
      call: 'oppure chiamateci',
      reserve: 'Prenota un tavolo',
      scroll: 'Scorri',
      message: 'Durante le feste natalizie siamo chiusi dal 24/12 al 1/1. Vi aspettiamo di nuovo dal 2 gennaio 2027.',
      signature: 'Andrea Ena',
    },
    banner: { label: 'Buono regalo', text: 'Regalate un’esperienza — ed eventi su misura: matrimoni, feste aziendali e private.', cta: 'Ordina' },
    menu: {
      title: 'Un’esperienza\ngastronomica',
      intro: 'Cucina italiana di stagione, pasta fatta in casa e pizza dal forno. Scegliete un menu, oppure lasciate decidere lo chef.',
      items: [
        { title: 'Menu', meta: 'PDF', href: '/menu/jedalny-listok.pdf', img: 'polievka' },
        { title: 'Pizza', meta: 'PDF', href: '/menu/pizza.pdf', img: 'diavola' },
        { title: 'Carta bevande', meta: 'PDF', href: '/menu/napojovy-listok.pdf', img: 'dezert' },
        { title: 'Carta dei vini', meta: 'Online', href: 'https://daandrea.utaliana.sk/vinn%C3%A1-karta', img: 'bufala' },
        { title: 'Menu degustazione', meta: 'da 60 €', href: '#degustacia', img: 'salat', tasting: true },
      ],
      note: 'Menu degustazione: 3, 5 o 7 portate, con abbinamento vini facoltativo.',
      bigCaption: 'Pizza Diavola — dal forno, con salame piccante',
      tastingTitle: 'Lasciate fare allo chef.',
      tastingWine: 'con vino',
      tasting: [
        { name: '3 portate · Variante A', dishes: 'Vitello tonnato · Tagliatelle della casa · Millefoglie', price: '60 €', wine: '+25 €' },
        { name: '3 portate · Variante B', dishes: 'Tartare di tonno · Risotto il mare d’inverno · Panna cotta vegana', price: '60 €', wine: '+25 €' },
        { name: '5 portate', dishes: 'Tartare di tonno · Capesante · Culurgiones · Polpo · Tiramisù', price: '85 €', wine: '+40 €' },
        { name: '7 portate', dishes: 'Dalla tartare di tonno affumicato al bignè al cioccolato', price: '115 €', wine: '+55 €' },
      ],
      tastingCta: 'Prenota la degustazione',
      close: 'Chiudi',
    },
    rooms: {
      title: 'Tre sale,\ntre atmosfere.',
      tour: ['Tour', 'virtuale'],
      list: [
        { name: 'Giardino d’inverno', img: 'telikert', text: 'Pareti di vetro, un lampadario e tavoli apparecchiati di bianco. Di giorno la luce, di sera le chiome degli alberi come scenografia.', caption: 'Giardino d’inverno — luce naturale e gli alberi dell’Horský park oltre il vetro' },
        { name: 'Sala rotonda', img: 'korterem', text: 'Pareti curve patinate, un lampadario di vetro e un pianoforte. Una sala per cene da ricordare.', caption: 'Sala rotonda — lampadario, pianoforte e pareti curve patinate' },
        { name: 'Terrazza', img: 'terasz', text: 'Sotto i vecchi alberi dell’Horský park, all’ombra degli ombrelloni. Dalla primavera al tardo autunno.', caption: 'Terrazza — sotto le chiome dell’Horský park' },
      ],
    },
    awards: {
      title: 'In compagnia\ndei migliori.',
      text: 'I Migliori Ristoranti Italiani nel Mondo 2026 ha collocato Da Andrea al 50° posto tra i ristoranti italiani del mondo. Per noi è un impegno: ogni giorno la stessa cura per materie prime, mestiere e ospiti.',
      pillars: [
        { h: 'Materie prime', t: 'Origine italiana, stagionalità e piccoli produttori.' },
        { h: 'Mestiere', t: 'Pasta e dolci della nostra cucina.' },
        { h: 'Vino', t: 'Una carta di vini italiani pensata per l’abbinamento.' },
      ],
      caption: 'Guida ai Migliori Ristoranti Italiani nel Mondo · 2026',
      zoom: 'Ingrandisci il diploma',
    },
    instagram: { follow: 'Seguici su Instagram', view: 'Vedi su Instagram' },
    contact: {
      title: 'Venite\na trovarci.',
      note: 'Ai margini dell’Horský park. Il modo più semplice è in auto — il navigatore vi porta fino all’ingresso.',
      navigate: 'Naviga · Google Maps',
      open: 'Aperto',
      hours: 'Lun – Dom\n11:00 – 22:00',
      phone: 'Telefono',
      email: 'E-mail',
      mapHint: 'Passate il mouse sulla mappa',
    },
    footer: { reserve: 'Prenotazioni', terms: 'Condizioni di prenotazione', privacy: 'Privacy' },
    reserveUrl: RES,
  },
} as const;

export const shared = {
  phone: '+421 902 251 251',
  phoneHref: 'tel:+421902251251',
  email: 'info@utaliana.com',
  giftUrl: 'mailto:info@utaliana.com?subject=Dar%C4%8Dekov%C3%BD%20poukaz%20%2F%20Gift%20voucher',
  address: ['Majakovského 9', '811 04 Bratislava'],
  instagram: 'https://www.instagram.com/andreaena_utaliana/',
  facebook: 'https://www.facebook.com/', // TODO: Da Andrea's Facebook page URL (not on the current site)
  handle: '@andreaena_utaliana',
  tour: 'https://my.vpromo.sk/en/tour/da-andrea?play=1',
  maps: 'https://www.google.com/maps/dir/?api=1&destination=48.1548376,17.0912994',
  waze: 'https://waze.com/ul?ll=48.1548376,17.0912994&navigate=yes',
  company: 'SAPORI 2 s.r.o. · IČO 52 684 989 · Konventná 2, 811 03 Bratislava · Sro, vložka 143743/B',
  terms: 'https://daandrea.utaliana.sk/podmienky-rezervacie',
  privacy: 'https://daandrea.utaliana.sk/ochrana-osobnych-udajov',
  lngLat: [17.0912994, 48.1548376] as [number, number],
  footprint: [[17.0909918,48.1548403],[17.0909517,48.1548329],[17.0909917,48.1547477],[17.0913855,48.1548304],[17.0914884,48.1548148],[17.0915276,48.1548199],[17.0915559,48.1548392],[17.0915723,48.1548619],[17.0915716,48.1548882],[17.0915532,48.1549094],[17.0915207,48.1549248],[17.0914804,48.1549298],[17.0914741,48.1549482],[17.09156,48.1549666],[17.0915342,48.1550227],[17.091399,48.1549968],[17.0913744,48.1550474],[17.0912164,48.1550148],[17.0912483,48.1549464],[17.0909666,48.1548916],[17.0909918,48.1548403]],
};
