export const siteContent = {
  nav: {
    logo: "VideoMajstor",
    links: [
      { label: "Kursevi", href: "#kursevi" },
      { label: "Šta ćeš naučiti", href: "#vestine" },
      { label: "O predavaču", href: "#predavac" },
      { label: "Cene", href: "#cene" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Upiši se",
  },
  hero: {
    badge: "🎬 Novo · Sezona 2025",
    title: "Postani profesionalni video editor",
    titleHighlight: "za 3 meseca",
    subtitle:
      "Nauči sve od osnova do naprednih tehnika — od prvog reza do motion graphicsa i rada sa pravim klijentima. Kurs koji je napravio srpski editor za srpsko tržište.",
    cta: "Upiši se odmah",
    ctaSecondary: "Pogledaj program",
    stats: [
      { value: "500+", label: "Polaznika" },
      { value: "3", label: "Nivoa kursa" },
      { value: "40+", label: "Video lekcija" },
      { value: "100%", label: "Online" },
    ],
  },
  benefits: {
    title: "Zašto baš ovaj kurs?",
    subtitle:
      "Kurs je osmišljen za ljude koji žele da zarade od video editinga — ne samo da nauče hobi.",
    items: [
      {
        icon: "Zap",
        title: "Učiš brzo i efikasno",
        description:
          "Nema teorije zarad teorije. Svaka lekcija ima praktičan zadatak koji možeš da odradiš odmah.",
      },
      {
        icon: "Monitor",
        title: "Svaki softver, svaki računar",
        description:
          "Radimo u DaVinci Resolve (besplatno!) i CapCut-u. Nema potrebe za skupim pretplatama.",
      },
      {
        icon: "Users",
        title: "Privatna Discord zajednica",
        description:
          "Dobijaš pristup grupi gde možeš da pitaš, dobijaš feedback i umrežiš se sa kolegama.",
      },
      {
        icon: "Award",
        title: "Sertifikat po završetku",
        description:
          "Dobijate digitalni sertifikat koji možeš da staviš na LinkedIn ili portfolio.",
      },
    ],
  },
  courses: [
    {
      id: "pocetni",
      slug: "pocetni",
      level: "Početni",
      badge: "Idealno za početnike",
      tagline: "Od nule do prvog projekta",
      description:
        "Savladaj osnove video editinga i napravi prve projekte koje možeš ponosno da podeliš.",
      duration: "4 nedelje · 12 lekcija",
      price: { eur: 49, rsd: 5800 },
      color: "from-emerald-500 to-teal-600",
      envKey: "NEXT_PUBLIC_LS_BEGINNER_URL",
      lessons: [
        "Uvod u DaVinci Resolve",
        "Uvoz i organizacija materijala",
        "Osnove sekvence i timeline-a",
        "Rez, trim i osnovno montiranje",
        "Dodavanje muzike i zvučnih efekata",
        "Osnove titlova i teksta",
        "Export za YouTube, Instagram, TikTok",
        "Tvoj prvi projekat — vlog",
      ],
      modules: [
        {
          title: "Modul 1: Počinjemo od nule",
          lessons: [
            { title: "Uvod i šta te čeka", duration: "8 min" },
            { title: "Instalacija DaVinci Resolve", duration: "12 min" },
            { title: "Interfejs i navigacija", duration: "20 min" },
          ],
        },
        {
          title: "Modul 2: Osnove montaže",
          lessons: [
            { title: "Uvoz klipova i organizacija", duration: "18 min" },
            {
              title: "Timeline — sekvenca, markeri, zoom",
              duration: "22 min",
            },
            { title: "Rez i trim — cut, ripple, roll", duration: "25 min" },
          ],
        },
        {
          title: "Modul 3: Zvuk i tekst",
          lessons: [
            { title: "Muzika, SFX i audio mixing", duration: "20 min" },
            { title: "Titlovi i animirani tekst", duration: "18 min" },
          ],
        },
        {
          title: "Modul 4: Export i distribucija",
          lessons: [
            {
              title: "Export preset za svaku platformu",
              duration: "15 min",
            },
            {
              title: "Kompresija bez gubitka kvaliteta",
              duration: "12 min",
            },
            {
              title: "Tvoj prvi vlog — live projekat",
              duration: "30 min",
            },
          ],
        },
      ],
    },
    {
      id: "srednji",
      slug: "srednji",
      level: "Srednji",
      badge: "Najpopularniji",
      tagline: "Napredne tehnike za pravi nivo",
      description:
        "Color grading, napredne tranzicije, čišćenje zvuka i tempo editing koji oduševljava gledaoce.",
      duration: "6 nedelja · 20 lekcija",
      price: { eur: 89, rsd: 10500 },
      color: "from-violet-500 to-purple-600",
      envKey: "NEXT_PUBLIC_LS_MEDIOR_URL",
      lessons: [
        "Napredne tranzicije i efekti",
        "Color grading i LUT-ovi",
        "Profesionalno čišćenje zvuka",
        "Tempo editing i ritam montaže",
        "Multicam editing",
        "Green screen i keying",
        "Napredni titlovi i lower thirds",
        "Animirani intro i outro",
      ],
      modules: [
        {
          title: "Modul 1: Napredno montiranje",
          lessons: [
            {
              title: "Tranzicije koje izgledaju profesionalno",
              duration: "22 min",
            },
            { title: "Tempo editing i J/L cuts", duration: "28 min" },
            { title: "Multicam editing", duration: "25 min" },
          ],
        },
        {
          title: "Modul 2: Color Grading",
          lessons: [
            {
              title: "Uvod u Color page — scopes i wheels",
              duration: "30 min",
            },
            { title: "LUT-ovi — besplatni i premium", duration: "20 min" },
            { title: "Skin tones i match color", duration: "25 min" },
            {
              title: "Cinematic look — od snimke do finala",
              duration: "35 min",
            },
          ],
        },
        {
          title: "Modul 3: Zvuk kao profesionalac",
          lessons: [
            { title: "Noise reduction i EQ osnove", duration: "20 min" },
            {
              title: "Mixing za YouTube i podcast",
              duration: "22 min",
            },
            {
              title: "Muzika i licensing — šta smeš da koristiš",
              duration: "15 min",
            },
          ],
        },
        {
          title: "Modul 4: Green screen i efekti",
          lessons: [
            { title: "Chroma keying u DaVinci", duration: "25 min" },
            {
              title: "Fusion efekti — blur, glow, grain",
              duration: "20 min",
            },
          ],
        },
        {
          title: "Modul 5: Finalni projekat",
          lessons: [
            { title: "Animirani intro od nule", duration: "30 min" },
            {
              title: "Finalni projekat — music video edit",
              duration: "45 min",
            },
          ],
        },
      ],
    },
    {
      id: "napredni",
      slug: "napredni",
      level: "Napredni",
      badge: "Za ozbiljne editore",
      tagline: "Profesionalni workflow i monetizacija",
      description:
        "Motion graphics, profesionalni workflow, rad sa klijentima i kako da od editinga napraviš posao.",
      duration: "8 nedelja · 30 lekcija",
      price: { eur: 149, rsd: 17600 },
      color: "from-orange-500 to-rose-600",
      envKey: "NEXT_PUBLIC_LS_ADVANCED_URL",
      lessons: [
        "Motion graphics u Fusion-u",
        "Advanced color grading (HDR, DCI-P3)",
        "Audio mastering za film",
        "Profesionalni workflow i predaja",
        "Rad sa klijentima i ponude",
        "Pravljenje portfija",
        "Kako naći prve klijente",
        "Cene i pregovaranje",
      ],
      modules: [
        {
          title: "Modul 1: Motion Graphics",
          lessons: [
            {
              title: "Fusion osnove — nodes i kompoziting",
              duration: "35 min",
            },
            {
              title: "Animirani tekst i kinetic typography",
              duration: "30 min",
            },
            { title: "Logo sting animacija", duration: "40 min" },
            {
              title: "Lower thirds i broadcast grafika",
              duration: "28 min",
            },
          ],
        },
        {
          title: "Modul 2: Napredni color",
          lessons: [
            { title: "HDR workflow", duration: "25 min" },
            { title: "DCI-P3 i filmski color space", duration: "30 min" },
            { title: "Remote grades i gallery", duration: "20 min" },
          ],
        },
        {
          title: "Modul 3: Audio mastering",
          lessons: [
            {
              title: "Fairlight — profesionalni DAW u DaVinci",
              duration: "35 min",
            },
            {
              title: "Dialogue, ambijent i muzika — mix za film",
              duration: "30 min",
            },
            {
              title: "Loudness standard (LUFS) za broadcast",
              duration: "18 min",
            },
          ],
        },
        {
          title: "Modul 4: Profesionalni workflow",
          lessons: [
            {
              title: "Delivery checklist i client review",
              duration: "20 min",
            },
            {
              title: "Backup sistemi i organizacija projekata",
              duration: "18 min",
            },
            { title: "Collaboration u DaVinci", duration: "22 min" },
          ],
        },
        {
          title: "Modul 5: Biznis i klijenti",
          lessons: [
            {
              title: "Kako napraviti portfolio koji prodaje",
              duration: "25 min",
            },
            {
              title: "Gde naći prve klijente (Srbija i regija)",
              duration: "30 min",
            },
            { title: "Ponuda, ugovor i faktura", duration: "28 min" },
            {
              title: "Cene — kako ne raditi ispod vrednosti",
              duration: "22 min",
            },
            {
              title: "Skaliranje — od freelancera do agencije",
              duration: "35 min",
            },
          ],
        },
      ],
    },
  ],
  whatYouLearn: {
    title: "Šta ćeš naučiti",
    subtitle: "Konkretne veštine koje možeš da primeniš odmah",
    skills: [
      "Profesionalna montaža u DaVinci Resolve",
      "Color grading i primenjen LUT workflow",
      "Čišćenje i mixing zvuka",
      "Motion graphics i animacija teksta",
      "Export za sve platforme — YouTube, TikTok, Instagram, Film",
      "Green screen i vizuelni efekti",
      "Rad u tempu — brzi editing za social media",
      "Pravljenje portfolia i pronalaženje klijenata",
      "Cene, ugovori i profesionalna komunikacija",
      "Kako zaraditi od video editinga u Srbiji",
    ],
  },
  instructor: {
    name: "Marko Nikolić",
    title: "Video editor · 8+ godina iskustva",
    bio: "Počeo sam da editujem kao tinejdžer u Windows Movie Makeru, a danas radim sa brendovima, muzičarima i produkcijskim kućama u Srbiji i regionu. Kroz ove kurseve delim sve što sam naučio — bez skrivanja trikova i bez prazne priče.",
    stats: [
      { value: "8+", label: "Godina iskustva" },
      { value: "200+", label: "Projekata" },
      { value: "500+", label: "Polaznika" },
    ],
  },
  testimonials: [
    {
      name: "Jovana M.",
      role: "Content kreatorka, Beograd",
      text: "Prešla sam od apsolutne nule do toga da editujem za klijente za samo 2 meseca. Kurs je jasan, praktičan i bez gubljenja vremena.",
      rating: 5,
      avatar: "J",
    },
    {
      name: "Stefan K.",
      role: "Freelance editor, Novi Sad",
      text: "Srednji nivo mi je promenio igru. Color grading koji sam naučio ovde odmah sam primenio na commercial projektu i klijent je bio oduševljen.",
      rating: 5,
      avatar: "S",
    },
    {
      name: "Milica T.",
      role: "YouTube kreatorka",
      text: "Konačno kurs na srpskom koji ne zvuči kao robotski prevod. Marko objašnjava kao da si mu drug, a nauči te sve što treba.",
      rating: 5,
      avatar: "M",
    },
  ],
  faq: [
    {
      question: "Da li mi treba jak računar?",
      answer:
        "Za početni i srednji nivo dovoljan je i stariji laptop sa 8GB RAM-a. DaVinci Resolve radi i na skromnijim mašinama. Za napredni nivo (HDR, motion graphics) preporučujemo 16GB RAM i dedikovan GPU, ali i bez toga možeš pratiti lekcije.",
    },
    {
      question: "Koji softver koristimo?",
      answer:
        "Koristimo DaVinci Resolve Free — 100% besplatna verzija koja ima sve funkcije koje su nam potrebne. Nema pretplata, nema skrivenih troškova. Instalacija je jednostavna na Windows, Mac i Linux.",
    },
    {
      question: "Da li dobijam sertifikat?",
      answer:
        "Da! Po završetku svakog nivoa dobijate digitalni sertifikat koji možete podeliti na LinkedIn-u, staviti u portfolio ili priložiti uz ponudu klijentu.",
    },
    {
      question: "Kako mogu da platim?",
      answer:
        "Plaćanje je moguće karticom (Visa, Mastercard) putem Lemon Squeezy sigurnog checkout-a koji radi u Srbiji. Na Apple uređajima možeš koristiti Apple Pay, a na Android uređajima Google Pay. Takođe je dostupan PayPal.",
    },
    {
      question: "Koliko dugo imam pristup kursu?",
      answer:
        "Pristup je doživotan — jedno plaćanje, trajni pristup. Ako dodamo nove lekcije u nivo koji si kupio, dobijaš ih besplatno.",
    },
    {
      question: "Mogu li da kupim sve nivoe odjednom?",
      answer:
        "Trenutno se nivoi kupuju zasebno, što ti daje fleksibilnost da kreneš od onog koji ti odgovara. Pratite nas na Instagramu jer ćemo povremeno imati bundle popuste.",
    },
  ],
  contact: {
    title: "Imaš pitanje? Piši nam",
    subtitle: "Odgovaramo u roku od 24 sata radnim danima.",
    levels: ["Početni", "Srednji", "Napredni", "Nisam siguran/a"],
    submitLabel: "Pošalji poruku",
    successMessage: "Hvala! Javićemo ti se uskoro.",
  },
  footer: {
    tagline: "Naučite video editing od pravih profesionalaca.",
    social: {
      instagram: "#",
      youtube: "#",
      tiktok: "#",
    },
    links: [
      { label: "Politika privatnosti", href: "#" },
      { label: "Uslovi korišćenja", href: "#" },
      { label: "Kontakt", href: "#kontakt" },
    ],
    copyright: `© ${new Date().getFullYear()} VideoMajstor. Sva prava zadržana.`,
    email: "hello@videomajstor.rs",
  },
}

export type Course = (typeof siteContent.courses)[0]
export type CourseModule = (typeof siteContent.courses)[0]["modules"][0]
