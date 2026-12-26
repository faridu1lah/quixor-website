import {
  BarChart3,
  Globe,
  LifeBuoy,
  Search,
  ShoppingCart,
  Code2,
  type LucideIcon,
} from 'lucide-react'

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/diensten' },
  { label: 'Werkwijze', href: '/werkwijze' },
  { label: 'Projecten', href: '/projecten' },
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
]

export const contact = {
  email: 'hallo@quixor.nl',
  phone: '+31 (0)85 130 12 34',
  phoneHref: 'tel:+31851301234',
  address: 'Stationsplein 12, 3511 ED Utrecht',
  kvk: 'KvK 87 65 43 21',
  hours: 'Ma t/m vr, 09:00 – 17:30',
}

export type Service = {
  slug: string
  icon: LucideIcon
  title: string
  short: string
  description: string
  features: string[]
}

export const services: Service[] = [
  {
    slug: 'websites',
    icon: Globe,
    title: 'Professionele websites',
    short: 'Snelle, converterende websites die vertrouwen wekken.',
    description:
      'Wij ontwerpen en bouwen professionele websites die uw merk versterken en bezoekers omzetten in klanten. Volledig op maat, razendsnel en gebouwd om te scoren in Google.',
    features: [
      'Uniek maatwerkontwerp',
      'Mobiel-first en supersnel',
      'Zelf teksten en beelden beheren',
      'Ingebouwde SEO-basis',
    ],
  },
  {
    slug: 'webshops',
    icon: ShoppingCart,
    title: 'Webshops',
    short: 'Verkoop online met een shop die groeit met u mee.',
    description:
      'Van eerste product tot duizenden orders per maand. Wij bouwen betrouwbare webshops met soepele checkout, veilige betalingen en koppelingen met uw voorraad en boekhouding.',
    features: [
      'iDEAL, creditcard en meer',
      'Koppeling met voorraad & PostNL',
      'Producten eenvoudig beheren',
      'Geoptimaliseerd voor conversie',
    ],
  },
  {
    slug: 'maatwerk-software',
    icon: Code2,
    title: 'Maatwerk software',
    short: 'Software die precies doet wat uw organisatie nodig heeft.',
    description:
      'Loopt u vast in Excel of losse tools? Wij ontwikkelen maatwerksoftware die uw processen automatiseert, fouten voorkomt en tijd bespaart. Schaalbaar en veilig gebouwd.',
    features: [
      'Procesautomatisering',
      'Koppelingen met bestaande systemen',
      'Veilig en schaalbaar',
      'Gebouwd rond uw workflow',
    ],
  },
  {
    slug: 'webapplicaties',
    icon: BarChart3,
    title: 'Webapplicaties & dashboards',
    short: 'Inzicht en grip met krachtige apps en dashboards.',
    description:
      'Wij bouwen webapplicaties en dashboards waarmee u en uw team altijd en overal grip houden op data, klanten en processen. Overzichtelijk, snel en gebruiksvriendelijk.',
    features: [
      'Realtime dashboards',
      'Gebruikersrollen & rechten',
      'Rapportages op maat',
      'Toegankelijk op elk apparaat',
    ],
  },
  {
    slug: 'hosting-onderhoud',
    icon: LifeBuoy,
    title: 'Hosting & onderhoud',
    short: 'Zorgeloos online met snelle, veilige hosting.',
    description:
      'Wij houden uw website of applicatie snel, veilig en up-to-date. Met proactief onderhoud, dagelijkse back-ups en persoonlijke support zit u altijd goed.',
    features: [
      'Snelle, veilige hosting',
      'Dagelijkse back-ups',
      'Updates & monitoring',
      'Persoonlijke support',
    ],
  },
  {
    slug: 'seo',
    icon: Search,
    title: 'SEO-optimalisatie',
    short: 'Beter gevonden worden en meer klanten aantrekken.',
    description:
      'Wij zorgen dat uw doelgroep u vindt op Google. Met technische SEO, sterke content en een doordachte strategie stijgt u in de zoekresultaten en groeit uw aantal aanvragen.',
    features: [
      'Technische SEO-audit',
      'Zoekwoordonderzoek',
      'Content & structuur',
      'Meetbare resultaten',
    ],
  },
]

export type Project = {
  title: string
  client: string
  category: string
  image: string
  result: string
  description: string
}

export const projects: Project[] = [
  {
    title: 'Bakkerij De Korenaar',
    client: 'De Korenaar',
    category: 'Webshop',
    image: '/images/project-bakkerij.png',
    result: '+68% online omzet',
    description:
      'Een sfeervolle webshop met dagelijkse bestellingen, bezorgroutes en afhaalmomenten voor een ambachtelijke bakkerij.',
  },
  {
    title: 'Van der Berg Advocaten',
    client: 'Van der Berg',
    category: 'Website',
    image: '/images/project-advocaten.png',
    result: '3x meer aanvragen',
    description:
      'Een professionele, betrouwbare website die de autoriteit van het kantoor uitstraalt en bezoekers naar contact leidt.',
  },
  {
    title: 'GreenTech Solutions',
    client: 'GreenTech',
    category: 'Dashboard',
    image: '/images/project-dashboard.png',
    result: '12 uur/week bespaard',
    description:
      'Een realtime dashboard dat energiedata visualiseert en het salesteam direct inzicht geeft in de belangrijkste cijfers.',
  },
  {
    title: 'FitLife Sportschool',
    client: 'FitLife',
    category: 'Webapplicatie',
    image: '/images/project-fitness.png',
    result: '2.400 actieve leden',
    description:
      'Een ledenportaal met lesroosters, abonnementen en online inschrijvingen, volledig geïntegreerd met de kassa.',
  },
  {
    title: 'Meubelmakerij Hout & Co',
    client: 'Hout & Co',
    category: 'Webshop',
    image: '/images/project-meubels.png',
    result: '+41% conversie',
    description:
      'Een premium webshop voor handgemaakte meubelen met configurator, offerteaanvragen en veilige betalingen.',
  },
  {
    title: 'Zorgpraktijk Vitaal',
    client: 'Vitaal',
    category: 'Website',
    image: '/images/project-zorg.png',
    result: '+55% online afspraken',
    description:
      'Een toegankelijke, rustgevende website met online afsprakenmodule voor een groeiende zorgpraktijk.',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Kennismaking & strategie',
    description:
      'We duiken in uw doelen, doelgroep en markt. Samen bepalen we de aanpak die het meeste oplevert voor uw bedrijf.',
  },
  {
    number: '02',
    title: 'Ontwerp & concept',
    description:
      'U ontvangt een uniek ontwerp op maat. We verfijnen samen tot elk detail klopt en aansluit bij uw merk.',
  },
  {
    number: '03',
    title: 'Ontwikkeling',
    description:
      'Onze developers bouwen uw website, shop of applicatie: snel, veilig en klaar voor groei. Met tussentijdse opleveringen.',
  },
  {
    number: '04',
    title: 'Lancering & groei',
    description:
      'We gaan live en blijven optimaliseren. Met hosting, onderhoud en SEO zorgen we dat uw resultaten blijven groeien.',
  },
]

export const whyPoints = [
  {
    title: 'Vaste aanspreekpunt',
    description:
      'Geen callcenters of wisselende contactpersonen. U heeft een vast aanspreekpunt dat uw bedrijf kent.',
  },
  {
    title: 'Focus op resultaat',
    description:
      'Mooi design is de basis, maar wij bouwen om te scoren: meer aanvragen, meer verkopen, meer groei.',
  },
  {
    title: 'Alles onder één dak',
    description:
      'Van ontwerp tot hosting en SEO. Eén partner voor uw complete online aanwezigheid.',
  },
  {
    title: 'Transparante prijzen',
    description:
      'Heldere afspraken en offertes zonder verrassingen achteraf. U weet altijd waar u aan toe bent.',
  },
]

export const stats = [
  { value: '120+', label: 'Opgeleverde projecten' },
  { value: '9,4', label: 'Gemiddelde klantwaardering' },
  { value: '8 jaar', label: 'Ervaring in het vak' },
  { value: '100%', label: 'In Nederland gebouwd' },
]
