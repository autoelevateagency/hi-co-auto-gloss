export type Locale = "EN" | "UR";

type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    home: string;
    services: string;
    work: string;
    why: string;
    contact: string;
    bookNow: string;
    openMenu: string;
    closeMenu: string;
    ariaMain: string;
  };
  brand: {
    name: string;
    tagline: string;
    homeAria: string;
  };
  hero: {
    location: string;
    line1: string;
    line2: string;
    line3: string;
    copy: string;
    bookCta: string;
    exploreCta: string;
    photoLabel: string;
    ariaLabel: string;
  };
  services: {
    label: string;
    title: string;
    priceFrom: string;
    priceNote: string;
    exterior: {
      title: string;
      copy: string;
      enquire: string;
      photoLabel: string;
    };
    interior: {
      title: string;
      copy: string;
      enquire: string;
      photoLabel: string;
    };
    full: {
      title: string;
      copy: string;
      enquire: string;
      photoLabel: string;
    };
  };
  statement: {
    ariaLabel: string;
    line1: string;
    line2: string;
    line3: string;
    photoLabel: string;
  };
  work: {
    label: string;
    title: string;
    noteBefore: string;
    noteLink: string;
    noteAfter: string;
    tiles: {
      a: string;
      b: string;
      c: string;
      d: string;
      e: string;
      f: string;
      h2: string;
      i: string;
    };
  };
  why: {
    label: string;
    title: string;
    reviewsCount: string;
    starsAria: string;
    reviewsLabel: string;
    mobile: { title: string; copy: string };
    attention: { title: string; copy: string };
    trust: { title: string; copy: string };
  };
  book: {
    label: string;
    title: string;
    copy: string;
    bookCta: string;
    enquireCta: string;
    where: string;
  };
  footer: {
    blurb: string;
    servicesHeading: string;
    locationHeading: string;
    bookLink: string;
    copyright: string;
    metaLine: string;
  };
};

export const DICTIONARY: Record<Locale, Dictionary> = {
  EN: {
    meta: {
      title: "HI-CO Auto Gloss | Premium Mobile Car Detailing Sydney, NSW",
      description:
        "HI-CO Auto Gloss is a premium mobile car detailing service in Sydney, NSW. Exterior detail from $70, interior steam detail from $100, full detail from $220. Book via Instagram.",
      ogTitle: "HI-CO Auto Gloss | Mobile Car Detailing Sydney",
      ogDescription:
        "Elevating your car's finish. Premium mobile detailing across Sydney, NSW.",
    },
    nav: {
      home: "Home",
      services: "Services",
      work: "Our Work",
      why: "Why HI-CO",
      contact: "Contact",
      bookNow: "Book now",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      ariaMain: "Main",
    },
    brand: {
      name: "HI-CO",
      tagline: "AUTO GLOSS",
      homeAria: "HI-CO Auto Gloss home",
    },
    hero: {
      location: "SYDNEY, NSW",
      line1: "Elevating",
      line2: "your car’s",
      line3: "finish.",
      copy: "Premium mobile car detailing, bringing a superior finish to your vehicle across Sydney.",
      bookCta: "Book your detail",
      exploreCta: "Explore services",
      photoLabel: "Hero photo: customer vehicle",
      ariaLabel: "Introduction",
    },
    services: {
      label: "What we do",
      title: "Precision in every detail.",
      priceFrom: "from $",
      priceNote: "AUD · starting price",
      exterior: {
        title: "Exterior Detail",
        copy: "Exterior-focused vehicle detailing designed to refresh your vehicle’s appearance.",
        enquire: "Enquire about exterior",
        photoLabel: "Photo: exterior finish",
      },
      interior: {
        title: "Interior Detail + Steam",
        copy: "Interior detailing with steam cleaning to refresh your vehicle’s cabin.",
        enquire: "Enquire about interior",
        photoLabel: "Photo: interior steam clean",
      },
      full: {
        title: "Full Detail",
        copy: "Complete interior and exterior detailing in one comprehensive service.",
        enquire: "Enquire about full detail",
        photoLabel: "Photo: full vehicle, wide crop",
      },
    },
    statement: {
      ariaLabel: "Brand statement",
      line1: "Clean.",
      line2: "Gloss.",
      line3: "Repeat.",
      photoLabel: "Photo: paint close-up",
    },
    work: {
      label: "Selected work",
      title: "The results speak for themselves.",
      noteBefore: "These tiles are ready for HI-CO’s own photography. See the latest real work on ",
      noteLink: "Instagram @hicoautogloss",
      noteAfter: ".",
      tiles: {
        a: "Customer vehicle, exterior",
        b: "Interior: leather seats",
        c: "Carpets and floor mats",
        d: "Snow foam wash",
        e: "Steam process",
        f: "Full-width: finished vehicle",
        h2: "Interior: before / after",
        i: "Different vehicle type",
      },
    },
    why: {
      label: "The HI-CO experience",
      title: "More than a detail. A better standard.",
      reviewsCount: "15+",
      starsAria: "5 stars",
      reviewsLabel: "5-star Google reviews",
      mobile: {
        title: "Mobile detailing",
        copy: "Convenient mobile vehicle detailing in Sydney.",
      },
      attention: {
        title: "Attention to detail",
        copy: "A focus on the interior, exterior and overall finish of every vehicle.",
      },
      trust: {
        title: "Customer trust",
        copy: "15+ 5-star Google reviews.",
      },
    },
    book: {
      label: "Location & booking",
      title: "Your next detail starts here.",
      copy: "Ready to elevate your vehicle’s finish? Get in touch with HI-CO Auto Gloss to arrange your next detailing service.",
      bookCta: "Book via Instagram",
      enquireCta: "Enquire now",
      where: "Mobile service · Sydney, NSW, Australia",
    },
    footer: {
      blurb: "Premium mobile car detailing across Sydney, NSW.",
      servicesHeading: "Services",
      locationHeading: "Sydney, NSW",
      bookLink: "Book via Instagram",
      copyright: "HI-CO Auto Gloss. All rights reserved.",
      metaLine: "Mobile Detailing · Interior & Exterior",
    },
  },
  UR: {
    meta: {
      title: "HI-CO Auto Gloss | سڈنی میں پریمیم موبائل کار ڈیٹیلنگ",
      description:
        "HI-CO Auto Gloss سڈنی، NSW میں پریمیم موبائل کار ڈیٹیلنگ سروس ہے۔ بیرونی ڈیٹیل $70 سے، اندرونی اسٹیم ڈیٹیل $100 سے، مکمل ڈیٹیل $220 سے۔ Instagram پر بک کریں۔",
      ogTitle: "HI-CO Auto Gloss | سڈنی موبائل کار ڈیٹیلنگ",
      ogDescription:
        "آپ کی گاڑی کی فنش کو بلند کرنا۔ سڈنی، NSW میں پریمیم موبائل ڈیٹیلنگ۔",
    },
    nav: {
      home: "ہوم",
      services: "سروسز",
      work: "ہمارا کام",
      why: "کیوں HI-CO",
      contact: "رابطہ",
      bookNow: "اب بک کریں",
      openMenu: "مینو کھولیں",
      closeMenu: "مینو بند کریں",
      ariaMain: "مین نیویگیشن",
    },
    brand: {
      name: "HI-CO",
      tagline: "AUTO GLOSS",
      homeAria: "HI-CO Auto Gloss ہوم",
    },
    hero: {
      location: "سڈنی، NSW",
      line1: "بلند کر رہے ہیں",
      line2: "آپ کی گاڑی کی",
      line3: "فنش۔",
      copy: "پریمیم موبائل کار ڈیٹیلنگ جو سڈنی بھر میں آپ کی گاڑی کو بہترین فنش دیتی ہے۔",
      bookCta: "اپنی ڈیٹیل بک کریں",
      exploreCta: "سروسز دیکھیں",
      photoLabel: "ہیرو فوٹو: کسٹمر گاڑی",
      ariaLabel: "تعارف",
    },
    services: {
      label: "ہم کیا کرتے ہیں",
      title: "ہر تفصیل میں درستگی۔",
      priceFrom: "سے $",
      priceNote: "AUD · شروع قیمت",
      exterior: {
        title: "بیرونی ڈیٹیل",
        copy: "بیرونی فوکس والی گاڑی کی ڈیٹیلنگ جو ظاہری شکل تازہ کرتی ہے۔",
        enquire: "بیرونی کے بارے میں پوچھیں",
        photoLabel: "فوٹو: بیرونی فنش",
      },
      interior: {
        title: "اندرونی ڈیٹیل + اسٹیم",
        copy: "اسٹیم کلیننگ کے ساتھ اندرونی ڈیٹیلنگ جو کیبن کو تازہ کرتی ہے۔",
        enquire: "اندرونی کے بارے میں پوچھیں",
        photoLabel: "فوٹو: اندرونی اسٹیم کلین",
      },
      full: {
        title: "مکمل ڈیٹیل",
        copy: "ایک جامع سروس میں مکمل اندرونی اور بیرونی ڈیٹیلنگ۔",
        enquire: "مکمل ڈیٹیل کے بارے میں پوچھیں",
        photoLabel: "فوٹو: مکمل گاڑی، وسیع کراپ",
      },
    },
    statement: {
      ariaLabel: "برانڈ بیان",
      line1: "صاف۔",
      line2: "چمک۔",
      line3: "دہرائیں۔",
      photoLabel: "فوٹو: پینٹ کلوز اپ",
    },
    work: {
      label: "منتخب کام",
      title: "نتائج خود بولتے ہیں۔",
      noteBefore: "یہ ٹائلز HI-CO کی اپنی فوٹوگرافی کے لیے تیار ہیں۔ تازہ ترین کام دیکھیں ",
      noteLink: "Instagram @hicoautogloss",
      noteAfter: " پر۔",
      tiles: {
        a: "کسٹمر گاڑی، بیرونی",
        b: "اندرونی: چمڑے کی سیٹیں",
        c: "قالین اور فلور میٹ",
        d: "سنو فوم واش",
        e: "اسٹیم عمل",
        f: "مکمل چوڑائی: تیار گاڑی",
        h2: "اندرونی: پہلے / بعد",
        i: "مختلف گاڑی کی قسم",
      },
    },
    why: {
      label: "HI-CO تجربہ",
      title: "صرف ڈیٹیل نہیں۔ بہتر معیار۔",
      reviewsCount: "15+",
      starsAria: "5 ستارے",
      reviewsLabel: "5 ستارہ Google ریویوز",
      mobile: {
        title: "موبائل ڈیٹیلنگ",
        copy: "سڈنی میں آسان موبائل گاڑی ڈیٹیلنگ۔",
      },
      attention: {
        title: "تفصیل پر توجہ",
        copy: "ہر گاڑی کے اندرونی، بیرونی اور مجموعی فنش پر توجہ۔",
      },
      trust: {
        title: "گاہک کا اعتماد",
        copy: "15+ 5 ستارہ Google ریویوز۔",
      },
    },
    book: {
      label: "مقام اور بکنگ",
      title: "آپ کی اگلی ڈیٹیل یہاں سے شروع ہوتی ہے۔",
      copy: "اپنی گاڑی کی فنش بلند کرنے کے لیے تیار ہیں؟ اپنی اگلی ڈیٹیلنگ سروس کے لیے HI-CO Auto Gloss سے رابطہ کریں۔",
      bookCta: "Instagram پر بک کریں",
      enquireCta: "اب پوچھیں",
      where: "موبائل سروس · سڈنی، NSW، آسٹریلیا",
    },
    footer: {
      blurb: "سڈنی، NSW میں پریمیم موبائل کار ڈیٹیلنگ۔",
      servicesHeading: "سروسز",
      locationHeading: "سڈنی، NSW",
      bookLink: "Instagram پر بک کریں",
      copyright: "HI-CO Auto Gloss۔ جملہ حقوق محفوظ۔",
      metaLine: "موبائل ڈیٹیلنگ · اندرونی اور بیرونی",
    },
  },
};

export type DictionaryShape = Dictionary;
