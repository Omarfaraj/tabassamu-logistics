export type Lang = "en" | "sw";

export const COPY = {
  en: {
    skipToContent: "Skip to content",
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      coverage: "Coverage",
      track: "Track Shipment",
      contact: "Contact",
      cta: "Get a Quote",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    footer: {
      tagline: "Moving your cargo, Nairobi to Tanzania and beyond.",
      profile: "Company Profile (PPTX)",
    },
    hero: {
      kicker: "Nairobi · Multiple Border Crossings · Tanzania",
      title: "Your Cargo, Delivered Across Borders — On Time, Every Time",
      lead: "Tabassamu Logistics Ltd moves your goods from Nairobi to Tanzania, with the flexibility to route through multiple border crossings — backed by our team in Mombasa. You focus on your business — we'll handle the road.",
      ctaPrimary: "Get a Quote",
      ctaSecondary: "Track Your Shipment",
      photos: [
        { src: "/photos/jin-neee-CkWGKko2b_I-unsplash.jpg", alt: "A line of freight trucks loaded with shipping containers" },
        { src: "/photos/bernd-dittrich-Xk1IfNnEhRA-unsplash.jpg", alt: "A truck loaded with a container beside stacked shipping containers" },
        { src: "/photos/brian-kairuz-9UbkQW6h_kk-unsplash.jpg", alt: "Close-up of stacked shipping containers at a freight yard" },
      ],
    },
    stats: [
      { value: "2016", label: "Moving cargo since" },
      { value: "4", label: "Border crossings served" },
      { value: "2", label: "Offices — Nairobi & Mombasa" },
      { value: "24/7", label: "Shipment tracking" },
    ],
    homeAbout: {
      kicker: "About us",
      title: "Every shipment carries more than boxes",
      p1: "Tabassamu Logistics Ltd is a Kenya-based freight and cargo transport company connecting Nairobi to Tanzania across multiple border crossings — including Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari — plus additional support from our Mombasa office.",
      p2: "It carries someone's business, income, and promise to a customer — that's why we treat every load, big or small, with the same care and urgency as if it were our own.",
      cta: "Read our full story →",
    },
    homeServices: {
      kicker: "What we do",
      title: "Freight, handled end to end",
      cta: "See all services →",
      items: [
        {
          kicker: "Core route",
          title: "Cross-Border Freight — Nairobi to Tanzania",
          body: "We move cargo across the Kenya–Tanzania border through multiple crossing points, so your shipment isn't tied to a single route.",
        },
        {
          kicker: "Coastal support",
          title: "Mombasa Support",
          body: "A presence in Mombasa positions us to support cargo connected to the port — import/export goods moving inland or onward to Tanzania.",
        },
        {
          kicker: "Visibility",
          title: "Real-Time Shipment Tracking",
          body: "Every shipment can be tracked from pickup to delivery, so you always know exactly where your cargo is.",
        },
      ],
    },
    whyUs: {
      kicker: "Why choose Tabassamu",
      aboutKicker: "Why choose Tabassamu Logistics",
      aboutTitle: "Four reasons shippers stay with us",
      items: [
        {
          title: "Multi-Route Flexibility",
          body: "Not locked to a single border crossing, so a delay at one route doesn't have to mean a delay for your cargo.",
        },
        {
          title: "Real-Time Tracking",
          body: "Know where your shipment is, every step of the way.",
        },
        {
          title: "Friendly, Responsive Team",
          body: "Reach us on WhatsApp or phone, and get a real answer.",
        },
        {
          title: "Reliable Timelines",
          body: "We move on schedule, so your customers don't wait.",
        },
      ],
    },
    testimonials: {
      kicker: "What clients say",
      items: [
        {
          name: "Bella",
          quote:
            "Tabassamu Logistics has made the shipping process much easier and more convenient for us. Their service has been reliable, and we appreciate the support throughout the process.",
        },
        {
          name: "Gideon Chaula",
          quote:
            "What stood out to me was the professionalism and communication throughout the shipping process. Tabassamu Logistics has made it easier to move goods across borders with confidence.",
        },
        {
          name: "Josephine",
          quote:
            "I've had a good experience with Tabassamu Logistics. The process is straightforward, the team is helpful, and I feel confident knowing my shipment is being handled properly.",
        },
        {
          name: "Agnes",
          quote:
            "Tabassamu Logistics provides a dependable shipping service and keeps the process simple from start to finish. Their communication and attention to customers really stood out to me.",
        },
        {
          name: "Mkali",
          quote:
            "Shipping can be stressful, but Tabassamu Logistics makes the process much easier. Their team is responsive, professional, and focused on making sure shipments reach their destination safely.",
        },
      ],
    },
    track: {
      title: "Already Shipping With Us?",
      bodyWithUrl: "Enter your tracking number to see exactly where your cargo is.",
      bodyWhatsApp: "Message our team on WhatsApp with your consignment number to see where your cargo is.",
      ctaWithUrl: "Track Now →",
      ctaWhatsApp: "Track via WhatsApp →",
    },
    finalCta: {
      title: "Ready to Move Your Cargo?",
      body: "Get in touch for a quote, or reach us directly on WhatsApp.",
      button: "Get a Quote",
    },
    aboutPage: {
      kicker: "About us",
      title: "Every shipment carries someone's business, income, and promise to a customer.",
      p1: "Tabassamu Logistics Ltd is a Kenya-based freight and cargo transport company connecting Nairobi to Tanzania at large — across multiple border crossings including Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari, chosen based on what best serves each shipment — plus additional support from our Mombasa office.",
      p2: "We know every shipment carries more than boxes — it carries someone's business, income, and promise to a customer. That's why we treat every load, big or small, with the same care and urgency as if it were our own.",
      p3: "From single-business consignments to full truckloads, our team handles the road, the paperwork, and the border crossing — so your goods arrive safely and on schedule, every time.",
      p4: "Since 2016, we've been moving cargo across the Kenya–Tanzania corridor — a decade on the road between Nairobi and Tanzania.",
      photoAlt: "A container yard road stretching toward the horizon under a dramatic sky",
      ctaTitle: "Want to see what we move, and where?",
      ctaServices: "Our Services",
      ctaQuote: "Get a Quote",
    },
    servicesPage: {
      kicker: "What we do",
      title: "Freight, handled end to end",
      items: [
        {
          kicker: "Core route",
          title: "Cross-Border Freight — Nairobi to Tanzania",
          body: "We move cargo across the Kenya–Tanzania border through multiple crossing points — among them Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari — so your shipment isn't tied to a single route. If one crossing is congested or slow, we route around it.",
        },
        {
          kicker: "Coastal support",
          title: "Mombasa Support",
          body: "With a presence in Mombasa, we're positioned to support cargo connected to the port — whether that's import/export goods moving inland or onward to Tanzania.",
        },
        {
          kicker: "Visibility",
          title: "Real-Time Shipment Tracking",
          body: "Every shipment can be tracked from pickup to delivery, so you always know where your cargo is.",
        },
      ],
      coverageKicker: "Our coverage",
      coverageTitle: "Nairobi to Tanzania, across multiple crossings",
      route: [
        { num: "01", place: "Nairobi", detail: "Head Office / Origin Point" },
        {
          num: "02",
          place: "Kenya–Tanzania Border",
          detail: "Multiple crossing points, including Taveta–Holili, Namanga, Horohoro/Lunga Lunga, and Isebania/Sirari",
        },
        { num: "03", place: "Tanzania", detail: "Nationwide, wherever your cargo needs to go" },
        { num: "—", place: "Mombasa", detail: "Connected office" },
      ],
    },
    map: {
      ariaLabel: "Schematic freight corridor map from Nairobi and Mombasa across four Kenya–Tanzania border crossings into Tanzania",
      kenya: "KENYA",
      tanzania: "TANZANIA (NATIONWIDE)",
      crossingsLabel: "BORDER CROSSINGS",
      nairobi: "Nairobi (HQ)",
      mombasa: "Mombasa",
      destinations: "Arusha · Moshi · Mwanza · Dar es Salaam & beyond",
    },
    contactPage: {
      kicker: "Contact",
      title: "Ready to Move Your Cargo?",
      subtitle: "Get in touch for a quote, or reach us directly on WhatsApp.",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      offices: "Offices",
      nairobiOffice: "Nairobi (HQ)",
      mombasaOffice: "Mombasa",
    },
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      phone: "Phone / WhatsApp",
      phonePlaceholder: "+254 7XX XXX XXX",
      email: "Email (optional)",
      emailPlaceholder: "you@example.com",
      origin: "Origin",
      originPlaceholder: "e.g. Nairobi",
      destination: "Destination",
      destinationPlaceholder: "e.g. Dar es Salaam",
      cargo: "Cargo Details",
      cargoPlaceholder: "What are you shipping?",
      message: "Message",
      messagePlaceholder: "Tell us about your shipment",
      submit: "Send Request",
      sending: "Sending…",
      successTitle: "Thanks — we've got your request.",
      successBody: "Our team will get back to you shortly. For anything urgent, reach us directly on WhatsApp.",
      fallbackError: "Something went wrong. Please try WhatsApp instead.",
    },
    notFound: {
      title: "Page not found",
      body: "The page you're looking for doesn't exist or may have moved.",
      home: "Back to Home",
      quote: "Get a Quote",
    },
  },
  sw: {
    skipToContent: "Ruka hadi maudhui",
    nav: {
      home: "Nyumbani",
      about: "Kuhusu Sisi",
      services: "Huduma",
      coverage: "Maeneo",
      track: "Fuatilia Mzigo",
      contact: "Wasiliana",
      cta: "Omba Bei",
      openMenu: "Fungua menyu",
      closeMenu: "Funga menyu",
    },
    footer: {
      tagline: "Tunasafirisha mzigo wako, Nairobi kwenda Tanzania na kwingineko.",
      profile: "Wasifu wa Kampuni (PPTX)",
    },
    hero: {
      kicker: "Nairobi · Mipaka Mingi · Tanzania",
      title: "Mzigo Wako, Unafika Ng'ambo ya Mpaka — Kwa Wakati, Kila Wakati",
      lead: "Tabassamu Logistics Ltd inasafirisha mizigo yako kutoka Nairobi kwenda Tanzania kupitia mipaka mingi — ikisaidiwa na timu yetu ya Mombasa. Zingatia biashara yako — barabara tuachie sisi.",
      ctaPrimary: "Omba Bei",
      ctaSecondary: "Fuatilia Mzigo Wako",
      photos: [
        { src: "/photos/jin-neee-CkWGKko2b_I-unsplash.jpg", alt: "Msafara wa malori ya mizigo yakiwa na makontena" },
        { src: "/photos/bernd-dittrich-Xk1IfNnEhRA-unsplash.jpg", alt: "Lori lililopakia kontena karibu na makontena yaliyopangwa" },
        { src: "/photos/brian-kairuz-9UbkQW6h_kk-unsplash.jpg", alt: "Picha ya karibu ya makontena ya mizigo bandarini" },
      ],
    },
    stats: [
      { value: "2016", label: "Tunasafirisha tangu" },
      { value: "4", label: "Mipaka tunayohudumia" },
      { value: "2", label: "Ofisi — Nairobi & Mombasa" },
      { value: "24/7", label: "Ufuatiliaji wa mizigo" },
    ],
    homeAbout: {
      kicker: "Kuhusu sisi",
      title: "Kila mzigo unabeba zaidi ya maboksi",
      p1: "Tabassamu Logistics Ltd ni kampuni ya usafirishaji wa mizigo yenye makao yake Kenya inayounganisha Nairobi na Tanzania kupitia mipaka mingi — ikiwemo Taveta–Holili, Namanga, Horohoro/Lunga Lunga, na Isebania/Sirari — pamoja na msaada wa ziada kutoka ofisi yetu ya Mombasa.",
      p2: "Kila mzigo unabeba biashara ya mtu, kipato chake, na ahadi kwa mteja wake — ndiyo sababu tunashughulikia kila mzigo, mkubwa au mdogo, kwa uangalifu na haraka kama wetu wenyewe.",
      cta: "Soma hadithi yetu yote →",
    },
    homeServices: {
      kicker: "Tunachofanya",
      title: "Usafirishaji wa mizigo, mwanzo hadi mwisho",
      cta: "Tazama huduma zote →",
      items: [
        {
          kicker: "Njia kuu",
          title: "Usafirishaji wa Mipakani — Nairobi kwenda Tanzania",
          body: "Tunasafirisha mizigo kuvuka mpaka wa Kenya na Tanzania kupitia vituo vingi vya mpakani, ili mzigo wako usifungwe kwenye njia moja tu.",
        },
        {
          kicker: "Msaada wa pwani",
          title: "Msaada wa Mombasa",
          body: "Uwepo wetu Mombasa unatuwezesha kusaidia mizigo inayohusiana na bandari — mizigo ya kuagiza au kuuza nje inayoelekea bara au Tanzania.",
        },
        {
          kicker: "Uwazi",
          title: "Ufuatiliaji wa Mzigo Papo Hapo",
          body: "Kila mzigo unaweza kufuatiliwa kuanzia kuchukuliwa hadi kufikishwa, ili ujue wakati wote mzigo wako ulipo.",
        },
      ],
    },
    whyUs: {
      kicker: "Kwa nini uchague Tabassamu",
      aboutKicker: "Kwa nini uchague Tabassamu Logistics",
      aboutTitle: "Sababu nne wasafirishaji hubaki nasi",
      items: [
        {
          title: "Unyumbulifu wa Njia Nyingi",
          body: "Hatufungwi na mpaka mmoja pekee, hivyo msongamano kwenye njia moja haupaswi kuchelewesha mzigo wako.",
        },
        {
          title: "Ufuatiliaji wa Papo Hapo",
          body: "Jua mzigo wako ulipo katika kila hatua ya safari.",
        },
        {
          title: "Timu Rafiki na ya Haraka",
          body: "Wasiliana nasi kupitia WhatsApp au simu, na upate jibu la haraka kutoka kwa timu yetu.",
        },
        {
          title: "Ratiba za Kuaminika",
          body: "Tunasafiri kwa ratiba, ili wateja wako wasisubiri.",
        },
      ],
    },
    testimonials: {
      kicker: "Wateja wetu wanasema nini",
      items: [
        {
          name: "Bella",
          quote:
            "Tabassamu Logistics imefanya mchakato wa usafirishaji kuwa rahisi na wa uhakika zaidi kwetu. Huduma yao ni ya kuaminika, na tunathamini msaada wao katika kila hatua.",
        },
        {
          name: "Gideon Chaula",
          quote:
            "Kilichonivutia zaidi ni weledi na mawasiliano mazuri katika safari nzima ya usafirishaji. Tabassamu Logistics imerahisisha kusafirisha mizigo kuvuka mipaka kwa kujiamini.",
        },
        {
          name: "Josephine",
          quote:
            "Nimekuwa na uzoefu mzuri sana na Tabassamu Logistics. Mchakato ni wazi, timu inasaidia sana, na ninakuwa na amani nikijua mzigo wangu unashughulikiwa vizuri.",
        },
        {
          name: "Agnes",
          quote:
            "Tabassamu Logistics inatoa huduma ya kuaminika na inarahisisha mchakato kuanzia mwanzo hadi mwisho. Mawasiliano yao na kujali wateja vimenivutia sana.",
        },
        {
          name: "Mkali",
          quote:
            "Kusafirisha mizigo kunaweza kuleta msongo, lakini Tabassamu Logistics inafanya iwe rahisi zaidi. Timu yao ni ya haraka, ina weledi, na inahakikisha mizigo inafika salama.",
        },
      ],
    },
    track: {
      title: "Tayari Unasafirisha Nasi?",
      bodyWithUrl: "Ingiza namba yako ya ufuatiliaji ili kuona mzigo wako ulipo hasa.",
      bodyWhatsApp: "Tuma ujumbe kwa timu yetu ya WhatsApp ukiwa na namba ya mzigo wako upate taarifa papo hapo.",
      ctaWithUrl: "Fuatilia Sasa →",
      ctaWhatsApp: "Fuatilia kwa WhatsApp →",
    },
    finalCta: {
      title: "Uko Tayari Kusafirisha Mzigo Wako?",
      body: "Wasiliana nasi upate makadirio ya bei, au tupigie moja kwa moja kupitia WhatsApp.",
      button: "Omba Bei",
    },
    aboutPage: {
      kicker: "Kuhusu sisi",
      title: "Kila mzigo unabeba biashara ya mtu, kipato chake, na ahadi kwa mteja.",
      p1: "Tabassamu Logistics Ltd ni kampuni ya usafirishaji wa mizigo yenye makao yake Kenya inayounganisha Nairobi na Tanzania nzima — kupitia mipaka mingi ikiwemo Taveta–Holili, Namanga, Horohoro/Lunga Lunga, na Isebania/Sirari, ikichaguliwa kulingana na njia bora kwa kila mzigo — pamoja na msaada kutoka ofisi yetu ya Mombasa.",
      p2: "Tunajua kila mzigo unabeba zaidi ya maboksi — unabeba biashara ya mtu, kipato chake, na ahadi kwa mteja wake. Ndiyo maana tunashughulikia kila mzigo, mkubwa au mdogo, kwa uangalifu na haraka kama wetu wenyewe.",
      p3: "Kuanzia mizigo ya biashara moja hadi malori kamili, timu yetu inasimamia barabara, nyaraka, na taratibu za mpakani — ili bidhaa zako zifike salama na kwa wakati, kila wakati.",
      p4: "Tangu 2016, tumekuwa tukisafirisha mizigo katika ukanda wa Kenya na Tanzania — muongo mmoja barabarani kati ya Nairobi na Tanzania.",
      photoAlt: "Barabara ya uwanja wa makontena ikielekea mbali chini ya anga",
      ctaTitle: "Ungependa kuona tunachosafirisha, na tunakofika?",
      ctaServices: "Huduma Zetu",
      ctaQuote: "Omba Bei",
    },
    servicesPage: {
      kicker: "Tunachofanya",
      title: "Usafirishaji wa mizigo, mwanzo hadi mwisho",
      items: [
        {
          kicker: "Njia kuu",
          title: "Usafirishaji wa Mipakani — Nairobi kwenda Tanzania",
          body: "Tunasafirisha mizigo kuvuka mpaka wa Kenya na Tanzania kupitia vituo vingi — vikiwemo Taveta–Holili, Namanga, Horohoro/Lunga Lunga, na Isebania/Sirari — ili mzigo wako usifungwe kwenye njia moja. Mpaka mmoja ukiwa na msongamano, tunatumia njia mbadala.",
        },
        {
          kicker: "Msaada wa pwani",
          title: "Msaada wa Mombasa",
          body: "Kwa uwepo wetu Mombasa, tuko tayari kusaidia mizigo inayohusiana na bandari — iwe ni bidhaa za kuagiza au kuuza nje zinazoelekea bara au Tanzania.",
        },
        {
          kicker: "Uwazi",
          title: "Ufuatiliaji wa Mzigo Papo Hapo",
          body: "Kila mzigo unaweza kufuatiliwa kuanzia kuchukuliwa hadi kufikishwa, ili ujue wakati wote mzigo wako ulipo.",
        },
      ],
      coverageKicker: "Maeneo tunayohudumia",
      coverageTitle: "Nairobi kwenda Tanzania, kupitia mipaka mingi",
      route: [
        { num: "01", place: "Nairobi", detail: "Makao Makuu / Kituo cha Kuanzia" },
        {
          num: "02",
          place: "Mpaka wa Kenya–Tanzania",
          detail: "Mipaka mingi, ikiwemo Taveta–Holili, Namanga, Horohoro/Lunga Lunga, na Isebania/Sirari",
        },
        { num: "03", place: "Tanzania", detail: "Nchi nzima, popote mzigo wako unapotakiwa kufika" },
        { num: "—", place: "Mombasa", detail: "Ofisi iliyounganishwa" },
      ],
    },
    map: {
      ariaLabel: "Ramani ya njia za usafirishaji wa mizigo kutoka Nairobi na Mombasa kupitia mipaka minne ya Kenya na Tanzania hadi Tanzania",
      kenya: "KENYA",
      tanzania: "TANZANIA (NCHI NZIMA)",
      crossingsLabel: "MIPAKA YA KUVUKA",
      nairobi: "Nairobi (Makao Makuu)",
      mombasa: "Mombasa",
      destinations: "Arusha · Moshi · Mwanza · Dar es Salaam na kwingineko",
    },
    contactPage: {
      kicker: "Wasiliana nasi",
      title: "Uko Tayari Kusafirisha Mzigo Wako?",
      subtitle: "Wasiliana nasi upate makadirio ya bei, au tupigie moja kwa moja kupitia WhatsApp.",
      phone: "Simu",
      whatsapp: "WhatsApp",
      email: "Barua Pepe",
      offices: "Ofisi",
      nairobiOffice: "Nairobi (Makao Makuu)",
      mombasaOffice: "Mombasa",
    },
    form: {
      name: "Jina",
      namePlaceholder: "Jina lako",
      phone: "Simu / WhatsApp",
      phonePlaceholder: "+254 7XX XXX XXX",
      email: "Barua pepe (si lazima)",
      emailPlaceholder: "wewe@mfano.com",
      origin: "Mahali pa Kutoka",
      originPlaceholder: "mf. Nairobi",
      destination: "Mahali pa Kufika",
      destinationPlaceholder: "mf. Dar es Salaam",
      cargo: "Maelezo ya Mzigo",
      cargoPlaceholder: "Unasafirisha nini?",
      message: "Ujumbe",
      messagePlaceholder: "Tuambie kuhusu mzigo wako",
      submit: "Tuma Ombi",
      sending: "Inatuma…",
      successTitle: "Asante — tumepokea ombi lako.",
      successBody: "Timu yetu itawasiliana nawe hivi karibuni. Kwa dharura yoyote, tupigie moja kwa moja kupitia WhatsApp.",
      fallbackError: "Kuna tatizo limetokea. Tafadhali jaribu WhatsApp.",
    },
    notFound: {
      title: "Ukurasa haupatikani",
      body: "Ukurasa unaoutafuta haupo au huenda umehamishwa.",
      home: "Rudi Nyumbani",
      quote: "Omba Bei",
    },
  },
} as const;

export type Copy = (typeof COPY)[Lang];
