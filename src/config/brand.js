/**
 * Central Brand Configuration
 * ---------------------------
 * Update this single file (along with src/config/theme.js and src/data/*.json)
 * to rebrand the entire storefront for a new client in minutes.
 * No brand strings are hardcoded inside UI components.
 */
export const brand = {
  brandName: 'NATURE GLOW',
  logoText: 'NATURE GLOW',
  tagline: "Nature's Goodness, Your Everyday Beauty.",
  whatsappNumber: '919999999999',
  email: 'hello@natureglow-demo.example',
  phone: '+91 99999 99999',
  address: 'Sample Studio, Botanical Lane, Demo City 000000',
  instagramUrl: 'https://instagram.com/naturalglow.demo',
  instagramHandle: '@naturalglow.demo',
  facebookUrl: 'https://facebook.com/naturalglow.demo',
  currencySymbol: '₹',
  storageKey: 'nature_glow_demo_cart_v1',

  seo: {
    title: "NATURE GLOW — Nature's Goodness, Your Everyday Beauty",
    description:
      'Discover pure, natural and herbal products crafted to bring nature into your everyday beauty routine. Demo D2C storefront with WhatsApp ordering.',
  },

  demoRibbon: {
    text: 'Demo website by ik_pedia · Get a website like this for your brand',
    ctaLabel: 'WhatsApp',
    whatsappMessage:
      'Hello! I saw the NATURE GLOW demo website and would like to get a storefront like this for my brand.',
  },

  navigation: {
    links: [
      { label: 'Home', href: '#home', sectionId: 'home' },
      { label: 'Shop', href: '#shop', sectionId: 'shop' },
      { label: 'About', href: '#about', sectionId: 'about' },
      { label: 'Contact', href: '#contact', sectionId: 'contact' },
    ],
    searchPlaceholder: 'Search products, herbs, or categories...',
    searchTitle: 'Search Collection',
    searchEmpty: 'No products match that search yet.',
    cartLabel: 'Open shopping bag',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
  },

  hero: {
    eyebrow: '100% Demo Collection',
    headlineBeforeAccent: "Nature's Goodness, Your Everyday ",
    headlineAccent: 'Beauty.',
    headlineAfterAccent: '',
    subtitle:
      'Discover pure, natural and herbal products crafted to bring nature into your everyday beauty routine.',
    primaryCta: 'Explore Products',
    secondaryCta: 'Shop Bestsellers',
    trustPoints: ['Natural Ingredients', 'Everyday Care', 'Order on WhatsApp'],
    featuredProductId: 'neem-herbal-soap',
    featuredBadge: 'Customer Favorite',
  },

  sections: {
    categories: {
      eyebrow: 'Curated Collections',
      title: 'Shop by Category',
      subtitle:
        'Thoughtfully grouped botanical essentials crafted for calm skin, hair, and daily care.',
      exploreLabel: 'Explore',
    },

    shop: {
      eyebrow: 'The Botanical Edit',
      title: 'Shop Bestsellers',
      subtitle:
        'Everyday formulations inspired by traditional herbs, cold-pressed oils, and simple daily rituals.',
      searchPlaceholder: 'Search soaps, oils, creams...',
      allCategoryLabel: 'All',
      sortOptions: [
        { value: 'featured', label: 'Featured' },
        { value: 'price-asc', label: 'Price: Low to High' },
        { value: 'price-desc', label: 'Price: High to Low' },
        { value: 'rating', label: 'Top Rated' },
      ],
      addToCartLabel: 'Add to Cart',
      quickViewLabel: 'Quick view',
      wishlistLabel: 'Save to wishlist',
      emptyTitle: 'No products match your selection',
      emptySubtitle: 'Try adjusting your search phrase or switching back to all categories.',
      resetLabel: 'Reset filters',
      modal: {
        ingredientsHeading: 'Key Ingredients',
        howToUseHeading: 'How to Use',
        sizeLabel: 'Net Content',
        quantityLabel: 'Quantity',
        addToCartLabel: 'Add to Cart',
        whatsappOrderLabel: 'Order on WhatsApp',
      },
    },

    whyChooseUs: {
      eyebrow: 'Our Approach',
      title: 'Why Choose Us',
      subtitle:
        'Designed around calm, honest routines that bring familiar botanicals into your everyday shelf.',
      items: [
        {
          id: 'ingredients',
          icon: 'Leaf',
          title: 'Nature-Inspired Ingredients',
          description: 'Formulated around time-honoured herbs, floral hydrosols, and plant oils.',
        },
        {
          id: 'quality',
          icon: 'Sparkles',
          title: 'Quality-Focused Products',
          description: 'Careful attention to texture, gentle aroma, and batch-to-batch balance.',
        },
        {
          id: 'everyday',
          icon: 'Sun',
          title: 'Everyday Beauty Care',
          description: 'Uncomplicated essentials built to fit effortlessly into daily rituals.',
        },
        {
          id: 'selected',
          icon: 'ShieldCheck',
          title: 'Carefully Selected Products',
          description: 'Thoughtful pairings of clays, roots, and oils suited for daily upkeep.',
        },
      ],
    },

    about: {
      eyebrow: 'Our Philosophy',
      title: 'Inspired by Nature. Made for You.',
      paragraphs: [
        'We believe daily self-care should feel unhurried, grounded, and honest. Every bottle and bar in our collection starts with familiar botanicals — leaves, roots, petals, and cold-pressed oils — thoughtfully blended for modern everyday routines.',
        'Rather than overwhelming your shelf with complicated steps, our focus stays on simple, sensory essentials that turn morning cleansing and evening unwinding into quiet moments of care.',
      ],
      values: [
        { label: 'Botanical Roots', note: 'Familiar herbs and plant extracts' },
        { label: 'Gentle Routines', note: 'Crafted for daily use' },
        { label: 'Mindful Simplicity', note: 'Clear, uncomplicated formulas' },
      ],
    },

    ingredients: {
      eyebrow: 'Botanical Library',
      title: 'Rooted in Familiar Herbs',
      subtitle:
        'Explore the classic botanicals traditionally used across everyday personal care routines.',
    },

    reviews: {
      eyebrow: 'Reader Notes',
      title: 'Loved for Everyday Rituals',
      subtitle: 'Sample impressions illustrating how customer feedback appears on your storefront.',
      demoLabel: 'Sample review · Demo content',
    },

    instagram: {
      eyebrow: 'Daily Journal',
      title: 'Follow Along on Instagram',
      subtitle: 'Botanical flat-lays, morning rituals, and slow-living inspiration.',
      followCta: 'Follow',
    },

    faq: {
      eyebrow: 'Common Questions',
      title: 'Frequently Asked Questions',
      subtitle:
        'Sample answers covering products, ordering on WhatsApp, delivery, and general store info.',
    },

    ctaBand: {
      eyebrow: 'Direct Personal Ordering',
      headline: "Love Natural Products? Let's Get You Started!",
      subtitle:
        'Have a question or ready to place your order? Message us directly on WhatsApp for quick, friendly assistance.',
      buttonLabel: 'Order on WhatsApp',
      whatsappMessage:
        'Hello NATURE GLOW! I would love to explore your products and place an order.',
    },
  },

  cart: {
    title: 'Your Bag',
    emptyTitle: 'Your bag is currently empty',
    emptySubtitle: 'Explore our botanical soaps, oils, and creams to start building your ritual.',
    continueLabel: 'Continue shopping',
    subtotalLabel: 'Subtotal',
    shippingNote: 'Shipping and final confirmation are shared directly on WhatsApp.',
    orderWhatsappLabel: 'Order on WhatsApp',
    removeLabel: 'Remove item',
    addedToastSuffix: 'added to your bag',
    emptyOrderNotice: 'Add at least one item to your bag before ordering on WhatsApp.',
    whatsappGreeting: "Hello NATURE GLOW! I'd like to order:",
    whatsappClosing: 'Please confirm availability. Thank you!',
  },

  floatingWhatsapp: {
    label: 'Chat on WhatsApp',
    message: 'Hello NATURE GLOW! I have a question about your natural products.',
  },

  footer: {
    brandDescription:
      'Quiet, nature-inspired beauty essentials thoughtfully curated for calm everyday routines.',
    quickLinksTitle: 'Quick Links',
    categoriesTitle: 'Categories',
    contactTitle: 'Contact',
    newsletterTitle: 'Botanical Notes',
    newsletterSubtitle: 'Sign up for sample seasonal notes and demo launch updates.',
    newsletterPlaceholder: 'Enter your email',
    newsletterButton: 'Subscribe',
    newsletterSuccess: 'Subscribed to sample updates. Thank you!',
    disclaimer:
      'This is a demo website. All brands, products, prices and reviews are sample content.',
    copyright: '© 2026 NATURE GLOW. Demo Storefront.',
  },
};

export default brand;
