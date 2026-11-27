export type Locale = "EN" | "UR";

type ServicePackageCopy = {
  title: string;
  copy: string;
  book: string;
  bestFor: string;
  steamNote?: string;
  includedLabels: {
    whatsIncluded?: string;
    exterior?: string;
    interior?: string;
  };
};

type ExtraCopy = {
  title: string;
  priceLabel: string;
  copy: string;
  note?: string;
  benefits: ReadonlyArray<string>;
};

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
    mobileBadge: string;
    popularBadge: string;
    vehicleHeading: string;
    priceHeading: string;
    bestForLabel: string;
    vehicles: {
      hatch: string;
      suv: string;
      ute: string;
    };
    exterior: ServicePackageCopy;
    interior: ServicePackageCopy;
    full: ServicePackageCopy;
    extras: {
      label: string;
      title: string;
      copy: string;
      ceramic: ExtraCopy;
      headlight: ExtraCopy;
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
    contactsHeading: string;
  };
  footer: {
    blurb: string;
    servicesHeading: string;
    locationHeading: string;
    contactsHeading: string;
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
        "HI-CO Auto Gloss is a premium mobile car detailing service in Sydney, NSW. Exterior detail from $90, interior steam detail from $150, full detail from $220. Call Isaiah or Howard to book.",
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
      priceFrom: "From",
      priceNote: "AUD",
      mobileBadge: "Mobile",
      popularBadge: "Most popular",
      vehicleHeading: "Vehicle",
      priceHeading: "Price",
      bestForLabel: "Best for",
      vehicles: {
        hatch: "Hatchback / Sedan / Coupe",
        suv: "SUV / 4WD",
        ute: "Ute",
      },
      exterior: {
        title: "Exterior Detail",
        copy: "A thorough exterior detail that removes everyday dirt, road grime and surface contaminants while restoring shine and gloss.",
        book: "Book Exterior Detail",
        bestFor:
          "Maintaining your vehicle's exterior cleanliness, shine and appearance.",
        includedLabels: {
          whatsIncluded: "What's included",
        },
      },
      interior: {
        title: "Interior Detail + Steam",
        copy: "A full interior refresh with targeted steam cleaning. We pay close attention to the areas most details skip.",
        book: "Book Interior Detail + Steam",
        bestFor:
          "Everyday dirt, dust, food crumbs, interior grime and general wear from regular use.",
        steamNote:
          "Steam cleaning is performed only on suitable materials and surfaces. Extensive stain removal and heavily soiled interiors may require additional services.",
        includedLabels: {
          whatsIncluded: "What's included",
        },
      },
      full: {
        title: "Full Detail",
        copy: "The complete HI-CO treatment: our exterior detail combined with a thorough interior clean and targeted steam cleaning.",
        book: "Book Full Detail",
        bestFor:
          "Pre-sale preparation, special occasions and a comprehensive vehicle refresh.",
        includedLabels: {
          exterior: "Exterior",
          interior: "Interior",
        },
      },
      extras: {
        label: "02 / Additional services",
        title: "Optional upgrades.",
        copy: "Add either of these to any package. Both are priced up front, so the quote you receive is the price you pay.",
        ceramic: {
          title: "Ceramic Sealant Spray",
          priceLabel: "From $40",
          copy: "An optional upgrade to our standard gloss sealant. A ceramic-based spray that adds a protective layer and deepens the finish.",
          note: "Pricing depends on vehicle size. This is a spray sealant upgrade, not a permanent professional ceramic coating.",
          benefits: [
            "Enhanced exterior gloss and shine",
            "Improved water-repellent properties",
            "Added protection against environmental contaminants",
            "Easier maintenance washing",
            "A smooth, glossy finish",
          ],
        },
        headlight: {
          title: "Headlight Restoration",
          priceLabel: "$100 per pair",
          copy: "Headlights cloud, fade and yellow with exposure. We restore clarity so the front of the car looks as sharp as the rest of it.",
          note: "Results depend on the existing condition of the headlights.",
          benefits: [
            "Improved headlight clarity",
            "Reduced yellowing and cloudiness",
            "Improved exterior appearance",
            "A cleaner, more refreshed finish",
          ],
        },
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
      noteBefore: "More from recent HI-CO details — follow the latest work on ",
      noteLink: "Instagram @hicoautogloss",
      noteAfter: ".",
      tiles: {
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
      copy: "Ready to elevate your vehicle’s finish? Call Isaiah or Howard to arrange your next detailing service.",
      bookCta: "Call to book",
      enquireCta: "Enquire now",
      where: "Mobile service · Sydney, NSW, Australia",
      contactsHeading: "Call to book",
    },
    footer: {
      blurb: "Premium mobile car detailing across Sydney, NSW.",
      servicesHeading: "Services",
      locationHeading: "Sydney, NSW",
      contactsHeading: "Contact",
      bookLink: "Call to book",
      copyright: "HI-CO Auto Gloss. All rights reserved.",
      metaLine: "Mobile Detailing · Interior & Exterior",
    },
  },
  UR: {
    meta: {
      title: "HI-CO Auto Gloss | سڈنی میں پریمیم موبائل کار ڈیٹیلنگ",
      description:
        "HI-CO Auto Gloss سڈنی، NSW میں پریمیم موبائل کار ڈیٹیلنگ سروس ہے۔ بیرونی ڈیٹیل $90 سے، اندرونی اسٹیم ڈیٹیل $150 سے، مکمل ڈیٹیل $220 سے۔ Isaiah یا Howard کو کال کریں۔",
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
      priceFrom: "سے",
      priceNote: "AUD",
      mobileBadge: "موبائل",
      popularBadge: "سب سے مقبول",
      vehicleHeading: "گاڑی",
      priceHeading: "قیمت",
      bestForLabel: "بہترین لیے",
      vehicles: {
        hatch: "ہیچ بیک / سیڈان / کوپے",
        suv: "SUV / 4WD",
        ute: "یوٹ",
      },
      exterior: {
        title: "بیرونی ڈیٹیل",
        copy: "ایک مکمل بیرونی ڈیٹیل جو روزمرہ کی گندگی، سڑک کی میل اور سطح کے آلودگی ہٹاتی ہے اور چمک بحال کرتی ہے۔",
        book: "بیرونی ڈیٹیل بک کریں",
        bestFor: "گاڑی کی بیرونی صفائی، چمک اور ظاہری شکل برقرار رکھنے کے لیے۔",
        includedLabels: {
          whatsIncluded: "کیا شامل ہے",
        },
      },
      interior: {
        title: "اندرونی ڈیٹیل + اسٹیم",
        copy: "ٹارگٹڈ اسٹیم کلیننگ کے ساتھ مکمل اندرونی ریفریش۔ ہم ان حصوں پر خاص توجہ دیتے ہیں جنہیں زیادہ تر ڈیٹیلز چھوڑ دیتے ہیں۔",
        book: "اندرونی ڈیٹیل + اسٹیم بک کریں",
        bestFor:
          "روزمرہ کی گندگی، دھول، کھانے کے ذرات، اندرونی میل اور عام استعمال کی ٹوٹ پھوٹ۔",
        steamNote:
          "اسٹیم کلیننگ صرف موزوں مواد اور سطحوں پر کی جاتی ہے۔ شدید داغ اور زیادہ گندی اندرونی جگہوں کے لیے اضافی سروسز درکار ہو سکتی ہیں۔",
        includedLabels: {
          whatsIncluded: "کیا شامل ہے",
        },
      },
      full: {
        title: "مکمل ڈیٹیل",
        copy: "مکمل HI-CO ٹریٹمنٹ: ہماری بیرونی ڈیٹیل کے ساتھ مکمل اندرونی صفائی اور ٹارگٹڈ اسٹیم کلیننگ۔",
        book: "مکمل ڈیٹیل بک کریں",
        bestFor: "فروخت سے پہلے تیاری، خاص مواقع اور مکمل گاڑی ریفریش۔",
        includedLabels: {
          exterior: "بیرونی",
          interior: "اندرونی",
        },
      },
      extras: {
        label: "02 / اضافی سروسز",
        title: "اختیاری اپ گریڈز۔",
        copy: "ان میں سے کوئی بھی کسی بھی پیکج میں شامل کریں۔ دونوں کی قیمت پہلے سے طے ہے، جو کوٹ آپ کو ملتا ہے وہی آپ ادا کرتے ہیں۔",
        ceramic: {
          title: "سیرامک سیلنٹ سپرے",
          priceLabel: "$40 سے",
          copy: "ہمارے معیاری گلاس سیلنٹ کا اختیاری اپ گریڈ۔ سیرامک بیسڈ سپرے جو حفاظتی تہہ بڑھاتا ہے اور فنش گہری کرتا ہے۔",
          note: "قیمت گاڑی کے سائز پر منحصر ہے۔ یہ سپرے سیلنٹ اپ گریڈ ہے، مستقل پروفیشنل سیرامک کوٹنگ نہیں۔",
          benefits: [
            "بہتر بیرونی چمک",
            "بہتر پانی روکنے والی خصوصیات",
            "ماحولیاتی آلودگی سے اضافی حفاظت",
            "آسان مینٹیننس واشنگ",
            "ہموار، چمکدار فنش",
          ],
        },
        headlight: {
          title: "ہیڈ لائٹ ریسٹوریشن",
          priceLabel: "$100 فی جوڑا",
          copy: "ہیڈ لائٹس دھندلی، مدھم اور زرد ہو جاتی ہیں۔ ہم وضاحت بحال کرتے ہیں تاکہ گاڑی کا سامنا بھی باقی حصے جتنا تیز دکھے۔",
          note: "نتائج ہیڈ لائٹس کی موجودہ حالت پر منحصر ہیں۔",
          benefits: [
            "بہتر ہیڈ لائٹ وضاحت",
            "زرد پن اور دھندلاہٹ میں کمی",
            "بہتر بیرونی ظاہری شکل",
            "صاف، تازہ فنش",
          ],
        },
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
      noteBefore: "حالیہ HI-CO ڈیٹیلز سے مزید — تازہ ترین کام دیکھیں ",
      noteLink: "Instagram @hicoautogloss",
      noteAfter: " پر۔",
      tiles: {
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
      copy: "اپنی گاڑی کی فنش بلند کرنے کے لیے تیار ہیں؟ اپنی اگلی ڈیٹیلنگ سروس کے لیے Isaiah یا Howard کو کال کریں۔",
      bookCta: "کال کر کے بک کریں",
      enquireCta: "اب پوچھیں",
      where: "موبائل سروس · سڈنی، NSW، آسٹریلیا",
      contactsHeading: "بک کرنے کے لیے کال کریں",
    },
    footer: {
      blurb: "سڈنی، NSW میں پریمیم موبائل کار ڈیٹیلنگ۔",
      servicesHeading: "سروسز",
      locationHeading: "سڈنی، NSW",
      contactsHeading: "رابطہ",
      bookLink: "کال کر کے بک کریں",
      copyright: "HI-CO Auto Gloss۔ جملہ حقوق محفوظ۔",
      metaLine: "موبائل ڈیٹیلنگ · اندرونی اور بیرونی",
    },
  },
};

export type DictionaryShape = Dictionary;
