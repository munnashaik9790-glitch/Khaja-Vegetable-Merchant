/**
 * KHAJA VEGETABLE MERCHANT - Main Application Script
 * Dynamic Catalog with Product Selection, Floating Cart Bar, Checkout Modal & WhatsApp Ordering
 * Full Site Bilingual i18n (EN/TE) & Atmospheric Particles
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global Shared State for Selected Produce Items (Cart)
  const selectedOrderItems = new Map();

  /* ==========================================================================
     1. FULL SITE BILINGUAL LANGUAGE SYSTEM (ENGLISH / TELUGU)
     ========================================================================== */
  const translations = {
    en: {
      // Nav & Header Buttons
      nav_home: 'Home',
      nav_products: 'Products',
      nav_builder: 'Bulk Builder',
      nav_wholesale: 'Wholesale',
      nav_events: 'Marriages & Events',
      nav_about: 'About Us',
      nav_contact: 'Contact',
      btn_call: 'Call Now',
      btn_whatsapp: 'WhatsApp',

      // Hero Section
      hero_badge: '🌿 FRESH PRODUCE • WHOLESALE PRICES • RELIABLE SUPPLY',
      hero_title: 'Fresh Fruits & Vegetables, Supplied in Bulk.',
      hero_subtitle: 'Khaja Vegetable Merchant is a trusted wholesale supplier of fresh vegetables and fruits in Nandyala, providing bulk supply and convenient delivery for homes, shops, restaurants, hostels, marriages, events and businesses.',
      hero_cta_wa: '💬 Order on WhatsApp',
      hero_cta_catalog: '🥦 Explore Catalog',
      hero_trust_1: '✓ Wholesale Rates',
      hero_trust_2: '✓ Bulk Quantities',
      hero_trust_3: '✓ Nandyala & Surrounding Areas',
      hero_card_title: '📍 Serving Nandyala & Nearby Areas',
      hero_card_sub: 'Daily Fresh Arrivals • Direct Market Supply',

      // Quick Services
      srv_1_title: 'Wholesale & Bulk',
      srv_1_desc: 'Large-volume supply at wholesale rates for all buyers.',
      srv_2_title: 'Marriage & Events',
      srv_2_desc: 'Fresh produce for weddings, functions and catering orders.',
      srv_3_title: 'Restaurants & Hotels',
      srv_3_desc: 'Reliable daily supply for commercial kitchens and canteens.',
      srv_4_title: 'Shops & Retailers',
      srv_4_desc: 'Regular wholesale supply for vegetable and fruit shopkeepers.',
      srv_5_title: 'Home Delivery',
      srv_5_desc: 'Convenient delivery of fresh fruits & vegetables to homes.',

      // Specialties
      specialty_tag: 'DAILY ESSENTIALS',
      specialty_title: 'Specialized in Fresh Greens & Essentials',
      specialty_subtitle: 'We regularly handle large bulk volumes of high-demand leafy greens and daily essential produce.',
      specialty_cothimeera_title: 'Fresh Coriander & Pudina',
      specialty_cothimeera_desc: 'Hand-picked, high-aroma fresh kothimeera and pudina leaves supplied in bundles, crates & bulk quantities daily.',
      specialty_ginger_title: 'Fresh Ginger & Menthi',
      specialty_ginger_desc: 'Top quality ginger roots and fresh fenugreek leaves ideal for restaurants, caterers, and retail distribution.',

      // Catalog
      catalog_tag: 'FRESH PRODUCE CATALOG',
      catalog_title: 'Everything You Need, From One Place',
      catalog_subtitle: 'Select items below, set quantities, and click "Order on WhatsApp" to place your order.',
      tab_all: 'All Produce',
      tab_veg: 'Vegetables',
      tab_fruits: 'Fruits',

      // Builder Tool & Cart
      builder_tag: 'INTERACTIVE ORDER TOOL',
      builder_title: 'Build Your Bulk Order',
      builder_subtitle: 'Select your produce items, set required quantities and units, and send your request directly to our team via WhatsApp.',
      builder_summary_title: 'Order Summary',
      builder_send_btn: '📲 Send Order Request on WhatsApp',
      cart_selected_items: 'Selected Produce Items',
      cart_sub: 'Click to view details & checkout on WhatsApp',
      btn_proceed_checkout: '🛒 View Order & Checkout →',

      // Modal & Checkout
      modal_title: 'Order Summary & WhatsApp Checkout',
      modal_subtitle: 'Review your selected fruits & vegetables and submit your order directly to Khaja Merchant.',
      modal_items_heading: 'Selected Produce Items',
      modal_details_heading: 'Customer & Delivery Details',
      label_name: 'Customer Name *',
      label_phone: 'Mobile Number *',
      label_address: 'Delivery Address / Area *',
      label_notes: 'Additional Requirements / Special Notes',
      btn_submit_wa: 'Send Order on WhatsApp (9849407863)',
      wa_disclaimer: 'Clicking will format your complete order details and open WhatsApp directly.',

      // Wholesale
      wholesale_tag: 'LARGE SCALE SUPPLY',
      wholesale_title: 'Wholesale Supply at Scale',
      wholesale_desc: 'Whether you need a few kilograms for your shop or a large-volume order for a commercial kitchen, Khaja Vegetable Merchant supplies fresh produce in bulk quantities based on your exact requirement.',
      wholesale_btn: 'Request Bulk Wholesale Supply',

      // Events
      event_tag: 'SPECIAL OCCASIONS',
      event_title: 'Fresh Produce for Marriages, Functions & Events',
      event_desc: 'Planning a marriage, function, catering order or large event in Nandyala? We arrange fresh, hand-picked vegetables and fruits in bulk quantities according to your function menu.',
      event_form_title: 'Plan My Event Order',

      // Process
      process_tag: 'SIMPLE 4-STEP PROCESS',
      process_title: 'How Delivery & Ordering Works',
      process_subtitle: 'Quick, effortless wholesale produce ordering directly through WhatsApp.',
      step1_title: 'Choose Your Products',
      step1_desc: 'Select your desired vegetables and fruits from our catalog or custom order tool.',
      step2_title: 'Tell Us Your Quantity',
      step2_desc: 'Specify kilograms, crates, boxes, quintals or custom bulk bundles.',
      step3_title: 'Send Your Enquiry',
      step3_desc: 'Send your itemized order request instantly to our WhatsApp contact.',
      step4_title: 'Confirm Delivery',
      step4_desc: 'Our team confirms product availability, final wholesale rates, and delivery timing.',

      // Why Choose Us
      why_tag: 'TRUSTED REPUTATION',
      why_title: 'Why Customers Choose Khaja Vegetable Merchant',
      why_subtitle: 'Decades of experience in the produce trade, delivering freshness and reliability to Nandyala.',
      why1_title: 'Decades of Experience',
      why1_desc: 'Deep experience in produce selection, market dynamics, and handling high-volume produce.',
      why2_title: 'Fresh Daily Produce',
      why2_desc: 'Daily morning arrivals ensuring fresh, vibrant greens, vegetables and fruits.',
      why3_title: 'Wholesale & Bulk Rates',
      why3_desc: 'Competitive market pricing tailored for bulk buyers, retail shops, and caterers.',
      why4_title: 'Wide Product Variety',
      why4_desc: 'Complete range from daily staple vegetables to seasonal fresh fruits.',
      why5_title: 'Reliable Supply',
      why5_desc: 'Dependable order fulfillment so your kitchen or shop never runs out of stock.',
      why6_title: 'Custom Bulk Orders',
      why6_desc: 'Flexible quantities matched to your specific event or business requirements.',
      why7_title: 'Local Market Expertise',
      why7_desc: 'Deeply rooted in Nandyala with long-standing grower and market relationships.',
      why8_title: 'Business & Event Partner',
      why8_desc: 'Specialized service for marriages, functions, hostels, hotels, and retail partners.',

      // About
      about_tag: 'OUR STORY',
      about_title: 'Built on Experience. Freshness You Can Trust.',
      about_desc1: 'Khaja Vegetable Merchant is an established fruits and vegetables wholesale business serving customers in Nandyala and surrounding areas. With decades of experience in the produce trade, we specialize in supplying fresh vegetables and fruits in wholesale and bulk quantities.',
      about_desc2: 'From everyday staple vegetables and seasonal fruits to fresh coriander, ginger, pudina and menthi, we serve homes, shops, restaurants, hostels, caterers, marriages, events and businesses with a focus on freshness, dependable supply and convenient delivery.',

      // Contact
      contact_tag: 'GET IN TOUCH',
      contact_title: 'Let\'s Talk About Your Requirement',
      contact_subtitle: 'Reach out for daily wholesale rates, bulk orders, event planning, or delivery enquiries.'
    },
    te: {
      // Nav & Header Buttons
      nav_home: 'హోమ్',
      nav_products: 'ఉత్పత్తులు',
      nav_builder: 'బల్క్ ఆర్డర్',
      nav_wholesale: 'హోల్‌సేల్',
      nav_events: 'వివాహాలు & ఈవెంట్స్',
      nav_about: 'మా గురించి',
      nav_contact: 'సంప్రదించండి',
      btn_call: 'కాల్ చేయండి',
      btn_whatsapp: 'వాట్సాప్',

      // Hero Section
      hero_badge: '🌿 తాజా కూరగాయలు • హోల్‌సేల్ ధరలు • నమ్మకమైన సరఫరా',
      hero_title: 'తాజా పండ్లు & కూరగాయలు, హోల్‌సేల్ బల్క్ సరఫరా.',
      hero_subtitle: 'నంద్యాలలో తాజా కూరగాయలు మరియు పండ్లను హోల్‌సేల్ ధరలకు ఇళ్లు, దుకాణాలు, రెస్టారెంట్లు, హాస్టళ్లు, వివాహాలు మరియు ఈవెంట్లకు నమ్మకంగా సరఫరా చేసే ఖాజా వెజిటెబుల్ మర్చంట్.',
      hero_cta_wa: '💬 వాట్సాప్‌లో ఆర్డర్ చేయండి',
      hero_cta_catalog: '🥦 కేటలాగ్ చూడండి',
      hero_trust_1: '✓ హోల్‌సేల్ ధరలు',
      hero_trust_2: '✓ బల్క్ క్వాంటిటీలు',
      hero_trust_3: '✓ నంద్యాల & చుట్టుపక్కల ప్రాంతాలు',
      hero_card_title: '📍 నంద్యాల & చుట్టుపక్కల ప్రాంతాలకు సేవలు',
      hero_card_sub: 'రోజూ తాజా కూరగాయలు • నేరుగా మార్కెట్ సరఫరా',

      // Quick Services
      srv_1_title: 'హోల్‌సేల్ & బల్క్',
      srv_1_desc: 'అందరి కొనుగోలుదారులకు హోల్‌సేల్ ధరలలో పెద్ద మొత్తంలో సరఫరా.',
      srv_2_title: 'వివాహాలు & ఈవెంట్స్',
      srv_2_desc: 'పెళ్లిళ్లు, శుభకార్యాలు మరియు కేటరింగ్ ఆర్డర్లకు తాజా కూరగాయలు.',
      srv_3_title: 'రెస్టారెంట్లు & హోటళ్లు',
      srv_3_desc: 'వాణిజ్య వంటశాలలు మరియు క్యాంటీన్లకు రోజూ నమ్మకమైన సరఫరా.',
      srv_4_title: 'షాపులు & రిటైలర్లు',
      srv_4_desc: 'కూరగాయలు మరియు పండ్ల వ్యాపారులకు క్రమం తప్పకుండా హోల్‌సేల్ సరఫరా.',
      srv_5_title: 'హోమ్ డెలివరీ',
      srv_5_desc: 'ఇళ్లకు తాజా పండ్లు మరియు కూరగాయల అనుకూలమైన డెలివరీ.',

      // Specialties
      specialty_tag: 'రోజువారీ అత్యవసరాలు',
      specialty_title: 'తాజా ఆకుకూరలు & అత్యవసర సరుకులలో నిపుణులు',
      specialty_subtitle: 'కొత్తిమీర, పుదీనా, అల్లం మరియు మెంతి వంటి అధిక డిమాండ్ ఉన్న సరుకులను ప్రతిరోజూ బల్క్‌గా సరఫరా చేస్తాము.',
      specialty_cothimeera_title: 'తాజా కొత్తిమీర & పుదీనా',
      specialty_cothimeera_desc: 'తాజాగా కోసిన సువాసనగల కొత్తిమీర మరియు పుదీనా ఆకులను రోజువారీ కట్టలు మరియు క్రేట్లలో సరఫరా చేస్తాము.',
      specialty_ginger_title: 'తాజా అల్లం & మెంతి ఆకులు',
      specialty_ginger_desc: 'రెస్టారెంట్లు, కేటరర్లు మరియు రిటైల్ అమ్మకాలకు అనువైన నాణ్యమైన అల్లం మరియు తాజా మెంతి ఆకులు.',

      // Catalog
      catalog_tag: 'తాజా ఉత్పత్తుల కేటలాగ్',
      catalog_title: 'మీకు కావలసినవన్నీ ఒకే చోట',
      catalog_subtitle: 'సరుకులను ఎంచుకుని, పరిమాణాన్ని నమోదు చేసి, వాట్సాప్‌లో ఆర్డర్ చేయడానికి క్లిక్ చేయండి.',
      tab_all: 'అన్ని ఉత్పత్తులు',
      tab_veg: 'కూరగాయలు',
      tab_fruits: 'పండ్లు',

      // Builder Tool & Cart
      builder_tag: 'ఇంటరాక్టివ్ ఆర్డర్ సాధనం',
      builder_title: 'మీ బల్క్ ఆర్డర్‌ను సృష్టించండి',
      builder_subtitle: 'సరుకులను ఎంచుకోండి, పరిమాణం మరియు యూనిట్లను నమోదు చేయండి, వాట్సాప్ ద్వారా నేరుగా ఆర్డర్ పంపండి.',
      builder_summary_title: 'ఆర్డర్ సారాంశం',
      builder_send_btn: '📲 వాట్సాప్‌లో ఆర్డర్ పంపండి',
      cart_selected_items: 'ఎంచుకున్న ఉత్పత్తులు',
      cart_sub: 'వివరాలు చూసి వాట్సాప్‌లో చెక్అవుట్ చేయండి',
      btn_proceed_checkout: '🛒 ఆర్డర్ చూడండి & చెక్అవుట్ →',

      // Modal & Checkout
      modal_title: 'ఆర్డర్ సారాంశం & వాట్సాప్ చెక్అవుట్',
      modal_subtitle: 'మీరు ఎంచుకున్న పండ్లు & కూరగాయలను సరిచూసుకుని నేరుగా ఖాజా మర్చంట్‌కు పంపండి.',
      modal_items_heading: 'ఎంచుకున్న సరుకుల వివరాలు',
      modal_details_heading: 'వినియోగదారుని వివరాలు & డెలివరీ చిరునామా',
      label_name: 'మీ పేరు *',
      label_phone: 'మొబైల్ సంఖ్య *',
      label_address: 'డెలివరీ చిరునామా / ప్రాంతం *',
      label_notes: 'అదనపు వివరాలు / ప్రత్యేక సూచనలు',
      btn_submit_wa: 'వాట్సాప్‌లో ఆర్డర్ పంపండి (9849407863)',
      wa_disclaimer: 'క్లిక్ చేయగానే మీ పూర్తి ఆర్డర్ వివరాలతో వాట్సాప్ ఓపెన్ అవుతుంది.',

      // Wholesale
      wholesale_tag: 'పెద్ద ఎత్తున సరఫరా',
      wholesale_title: 'భారీ స్థాయిలో హోల్‌సేల్ సరఫరా',
      wholesale_desc: 'మీ దుకాణానికి కొన్ని కిలోలు కావాలన్నా లేదా పెద్ద వంటశాలకు భారీ మొత్తంలో కావాలన్నా, ఖాజా వెజిటెబుల్ మర్చంట్ మీ అవసరానికి తగ్గట్టు తాజా సరుకును సరఫరా చేస్తుంది.',
      wholesale_btn: 'హోల్‌సేల్ బల్క్ సరఫరా కోరండి',

      // Events
      event_tag: 'ప్రత్యేక సందర్భాలు',
      event_title: 'వివాహాలు, ఫంక్షన్లు & ఈవెంట్లకు తాజా కూరగాయలు',
      event_desc: 'నంద్యాలలో పెళ్లి లేదా ఫంక్షన్ ప్లాన్ చేస్తున్నారా? మీ ఫంక్షన్ మెనూ ప్రకారం తాజా కూరగాయలు మరియు పండ్లను బల్క్‌గా సమకూరుస్తాము.',
      event_form_title: 'నా ఈవెంట్ ఆర్డర్ ప్లాన్ చేయండి',

      // Process
      process_tag: 'సులభమైన 4-దశల ప్రక్రియ',
      process_title: 'డెలివరీ & ఆర్డరింగ్ విధానం',
      process_subtitle: 'వాట్సాప్ ద్వారా నేరుగా త్వరిత మరియు సులభమైన హోల్‌సేల్ ఆర్డరింగ్.',
      step1_title: 'మీ సరుకులను ఎంచుకోండి',
      step1_desc: 'కేటలాగ్ లేదా బల్క్ టూల్ నుండి మీకు కావలసిన కూరగాయలు మరియు పండ్లను ఎంచుకోండి.',
      step2_title: 'పరిమాణం తెలపండి',
      step2_desc: 'కిలోలు, క్రేట్లు, బాక్సులు లేదా కట్టల సంఖ్యను నమోదు చేయండి.',
      step3_title: 'ఆర్డర్ పంపండి',
      step3_desc: 'మీ వివరాలతో కూడిన ఆర్డర్‌ను వెంటనే వాట్సాప్ ద్వారా పంపండి.',
      step4_title: 'డెలివరీ నిర్ధారించండి',
      step4_desc: 'సరుకుల లభ్యత, హోల్‌సేల్ ధరలు మరియు డెలివరీ సమయాన్ని మా టీమ్ నిర్ధారిస్తుంది.',

      // Why Choose Us
      why_tag: 'నమ్మకమైన పేరు',
      why_title: 'వినియోగదారులు ఖాజా వెజిటెబుల్ మర్చంట్‌ను ఎందుకు ఎంచుకుంటారు',
      why_subtitle: 'కూరగాయల వ్యాపారంలో దశాబ్దాల అనుభవం, నంద్యాలకు తాజాదనం మరియు నమ్మకాన్ని అందిస్తున్నాము.',
      why1_title: 'దశాబ్దాల అనుభవం',
      why1_desc: 'సరుకుల ఎంపిక, మార్కెట్ ధరలు మరియు భారీ ఉత్పత్తి నిర్వహణలో సుదీర్ఘ అనుభవం.',
      why2_title: 'రోజూ తాజా సరుకు',
      why2_desc: 'ప్రతి ఉదయం తాజా కూరగాయలు, ఆకుకూరలు మరియు పండ్ల రాక.',
      why3_title: 'హోల్‌సేల్ & బల్క్ ధరలు',
      why3_desc: 'రిటైలర్లు, కేటరర్లు మరియు బల్క్ కొనుగోలుదారులకు పోటీ మార్కెట్ ధరలు.',
      why4_title: 'రకరకాల ఉత్పత్తులు',
      why4_desc: 'రోజువారీ కూరగాయల నుండి సీజనల్ పండ్ల వరకు పూర్తి శ్రేణి లభ్యం.',
      why5_title: 'నమ్మకమైన సరఫరా',
      why5_desc: 'మీ షాపులో లేదా వంటశాలలో ఎప్పుడూ సరుకు తగ్గకుండా నమ్మకమైన సరఫరా.',
      why6_title: 'కస్టమ్ బల్క్ ఆర్డర్లు',
      why6_desc: 'మీ ఈవెంట్ లేదా వ్యాపార అవసరాలకు తగ్గట్టు ఫ్లెక్సిబుల్ పరిమాణాలు.',
      why7_title: 'స్థానిక మార్కెట్ నిపుణులు',
      why7_desc: 'రైతులు మరియు మార్కెట్‌తో సుదీర్ఘ సంబంధాలతో నంద్యాలలో సుస్థిర స్థానం.',
      why8_title: 'ఈవెంట్ & బిజినెస్ భాగస్వామి',
      why8_desc: 'వివాహాలు, ఫంక్షన్లు, హాస్టళ్లు, హోటళ్లు మరియు రిటైల్ వ్యాపారులకు ప్రత్యేక సేవలు.',

      // About
      about_tag: 'మా కథనం',
      about_title: 'అనుభవంతో నిర్మించబడింది. మీరు నమ్మదగిన తాజాదనం.',
      about_desc1: 'ఖాజా వెజిటెబుల్ మర్చంట్ అనేది నంద్యాల మరియు చుట్టుపక్కల ప్రాంతాలలో సేవలు అందిస్తున్న ఒక ప్రసిద్ధ పండ్లు మరియు కూరగాయల హోల్‌సేల్ వ్యాపారం. దశాబ్దాల అనుభవంతో తాజా కూరగాయలు మరియు పండ్లను హోల్‌సేల్ ధరలకు సరఫరా చేస్తున్నాము.',
      about_desc2: 'రోజువారీ కూరగాయల నుండి తాజా కొత్తిమీర, పుదీనా, అల్లం మరియు మెంతి వరకు ఇళ్లు, షాపులు, రెస్టారెంట్లు, హాస్టళ్లు, కేటరర్లు మరియు పెళ్లిళ్లకు తాజాదనం మరియు సమయపాలనతో సరఫరా చేస్తాము.',

      // Contact
      contact_tag: 'సంప్రదించండి',
      contact_title: 'మీ అవసరాల గురించి మాట్లాడదాం',
      contact_subtitle: 'రోజువారీ హోల్‌సేల్ ధరలు, బల్క్ ఆర్డర్లు లేదా ఈవెంట్ ప్లానింగ్ కోసం వెంటనే సంప్రదించండి.'
    }
  };

  let currentLang = 'en';

  function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    currentLang = lang;

    // Update text nodes for data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Update active class on language toggle
    document.querySelectorAll('.lang-option').forEach(opt => {
      if (opt.getAttribute('data-lang') === lang) {
        opt.classList.add('lang-active');
      } else {
        opt.classList.remove('lang-active');
      }
    });

    document.documentElement.lang = lang === 'te' ? 'te' : 'en';

    // Re-render catalog & builder to sync button labels
    renderCatalog();
    renderBuilderItems();
    updateCartUI();
  }

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', (e) => {
      const option = e.target.closest('.lang-option');
      if (option) {
        const lang = option.getAttribute('data-lang');
        if (lang && lang !== currentLang) {
          applyLanguage(lang);
        }
      } else {
        applyLanguage(currentLang === 'en' ? 'te' : 'en');
      }
    });
  }

  /* ==========================================================================
     2. HEADER & MOBILE NAVIGATION
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
      const isOpen = navMenu.classList.contains('mobile-open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      mobileToggle.innerHTML = isOpen ? '✕' : '☰';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-open');
        mobileToggle.innerHTML = '☰';
      });
    });
  }

  /* ==========================================================================
     3. RENDER PRODUCTS CATALOG WITH ITEM SELECTION & QUANTITY CONTROLS
     ========================================================================== */
  const productsGrid = document.getElementById('productsGrid');
  const catalogSearch = document.getElementById('catalogSearch');
  const tabBtns = document.querySelectorAll('.tab-btn');

  let currentCategory = 'all';

  function renderCatalog() {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    const query = catalogSearch ? catalogSearch.value.toLowerCase().trim() : '';

    const filtered = SITE_CONFIG.products.filter(item => {
      const matchCategory = (currentCategory === 'all') || (item.category === currentCategory);
      const matchQuery = item.name.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: #FFFFFF; border-radius: 12px; border: 1px dashed var(--color-border);">
          <p style="font-size: 1.2rem; font-weight: 700; color: var(--color-primary);">No products matched your search.</p>
          <p style="color: var(--color-text-muted); font-size: 0.95rem;">Try searching for another vegetable or fruit, or contact us directly on WhatsApp!</p>
        </div>
      `;
      return;
    }

    filtered.forEach(product => {
      const card = document.createElement('div');
      const isSelected = selectedOrderItems.has(product.id);
      card.className = `product-card ${isSelected ? 'selected' : ''}`;

      const existingData = selectedOrderItems.get(product.id) || { qty: 10, unit: product.defaultUnit };

      let unitsOptions = SITE_CONFIG.units.map(u => 
        `<option value="${u.value}" ${existingData.unit === u.value ? 'selected' : ''}>${u.label}</option>`
      ).join('');

      const btnLabel = isSelected 
        ? (currentLang === 'te' ? '✓ ఎంచుకోబడింది' : '✓ Selected') 
        : (currentLang === 'te' ? '+ ఎంచుకోండి' : '+ Select Produce');

      const imgSrc = product.image || '';
      const imgMarkup = imgSrc 
        ? `<div class="product-image-wrap"><img src="${imgSrc}" alt="${product.name}" class="product-card-img" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"><div class="product-emoji product-emoji-fallback" style="display:none;">${product.imagePlaceholder}</div></div>`
        : `<div class="product-emoji">${product.imagePlaceholder}</div>`;

      card.innerHTML = `
        <span class="product-badge">${product.availability}</span>
        ${imgMarkup}
        <div class="product-info">
          <h4>${product.name}</h4>
          <p class="product-category">${product.category.toUpperCase()}</p>
        </div>

        <div class="product-select-controls">
          <div class="product-qty-row">
            <input type="number" class="product-qty-input" data-id="${product.id}" value="${existingData.qty}" min="1" max="10000" aria-label="Quantity">
            <select class="product-unit-select" data-id="${product.id}" aria-label="Unit">
              ${unitsOptions}
            </select>
          </div>
          <button class="btn-select-product" data-id="${product.id}">
            ${btnLabel}
          </button>
        </div>
      `;

      productsGrid.appendChild(card);
    });

    bindCatalogEvents();
  }

  function bindCatalogEvents() {
    if (!productsGrid) return;

    // Toggle Select Button
    productsGrid.querySelectorAll('.btn-select-product').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.closest('.btn-select-product').dataset.id;
        const product = SITE_CONFIG.products.find(p => p.id === id);
        const card = e.target.closest('.product-card');

        if (selectedOrderItems.has(id)) {
          selectedOrderItems.delete(id);
          card.classList.remove('selected');
        } else {
          const qtyInput = card.querySelector('.product-qty-input');
          const unitSelect = card.querySelector('.product-unit-select');
          const qty = parseInt(qtyInput.value) || 1;
          const unit = unitSelect.value;
          selectedOrderItems.set(id, { name: product.name, emoji: product.imagePlaceholder, image: product.image, qty, unit });
          card.classList.add('selected');
        }

        renderCatalog();
        renderBuilderItems();
        updateCartUI();
      });
    });

    // Qty Input Change
    productsGrid.querySelectorAll('.product-qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        if (selectedOrderItems.has(id)) {
          const current = selectedOrderItems.get(id);
          current.qty = parseInt(e.target.value) || 1;
          selectedOrderItems.set(id, current);
          updateCartUI();
          renderBuilderItems();
        }
      });
    });

    // Unit Selector Change
    productsGrid.querySelectorAll('.product-unit-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        if (selectedOrderItems.has(id)) {
          const current = selectedOrderItems.get(id);
          current.unit = e.target.value;
          selectedOrderItems.set(id, current);
          updateCartUI();
          renderBuilderItems();
        }
      });
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      renderCatalog();
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener('input', renderCatalog);
  }

  /* ==========================================================================
     4. RENDER & HANDLE BULK ORDER BUILDER
     ========================================================================== */
  const builderItemsList = document.getElementById('builderItemsList');
  const builderSearch = document.getElementById('builderSearch');
  const selectedListContainer = document.getElementById('selectedListContainer');
  const selectedCountBadge = document.getElementById('selectedCountBadge');
  const sendOrderWaBtn = document.getElementById('sendOrderWaBtn');
  const deliveryLocationInput = document.getElementById('builderDeliveryLocation');
  const preferredDateInput = document.getElementById('builderPreferredDate');

  function renderBuilderItems() {
    if (!builderItemsList) return;
    builderItemsList.innerHTML = '';

    const query = builderSearch ? builderSearch.value.toLowerCase().trim() : '';

    const filtered = SITE_CONFIG.products.filter(item => item.name.toLowerCase().includes(query));

    filtered.forEach(item => {
      const row = document.createElement('div');
      const isChecked = selectedOrderItems.has(item.id);
      row.className = `builder-item-row ${isChecked ? 'selected' : ''}`;

      const existingData = selectedOrderItems.get(item.id) || { qty: 10, unit: item.defaultUnit };

      let unitsOptions = SITE_CONFIG.units.map(u => 
        `<option value="${u.value}" ${existingData.unit === u.value ? 'selected' : ''}>${u.label}</option>`
      ).join('');

      const itemImg = item.image 
        ? `<img src="${item.image}" alt="${item.name}" class="builder-item-thumb" loading="lazy" onerror="this.style.display='none';">`
        : `<span class="builder-item-emoji">${item.imagePlaceholder}</span>`;

      row.innerHTML = `
        <label class="builder-item-check">
          <input type="checkbox" data-id="${item.id}" ${isChecked ? 'checked' : ''}>
          ${itemImg}
          <span class="builder-item-name">${item.name}</span>
        </label>
        <div class="builder-item-controls">
          <input type="number" class="builder-qty-input" data-id="${item.id}" value="${existingData.qty}" min="1" max="10000" aria-label="Quantity">
          <select class="builder-unit-select" data-id="${item.id}" aria-label="Unit">
            ${unitsOptions}
          </select>
        </div>
      `;

      builderItemsList.appendChild(row);
    });

    bindBuilderEvents();
  }

  function bindBuilderEvents() {
    if (!builderItemsList) return;

    builderItemsList.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        const product = SITE_CONFIG.products.find(p => p.id === id);
        const row = e.target.closest('.builder-item-row');
        
        if (e.target.checked) {
          if (row) row.classList.add('selected');
          const qty = parseInt(row.querySelector('.builder-qty-input').value) || 1;
          const unit = row.querySelector('.builder-unit-select').value;
          selectedOrderItems.set(id, { name: product.name, emoji: product.imagePlaceholder, image: product.image, qty, unit });
        } else {
          if (row) row.classList.remove('selected');
          selectedOrderItems.delete(id);
        }

        renderCatalog();
        updateCartUI();
      });
    });

    builderItemsList.querySelectorAll('.builder-qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        if (selectedOrderItems.has(id)) {
          const current = selectedOrderItems.get(id);
          current.qty = parseInt(e.target.value) || 1;
          selectedOrderItems.set(id, current);
          updateCartUI();
        }
      });
    });

    builderItemsList.querySelectorAll('.builder-unit-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const id = e.target.dataset.id;
        if (selectedOrderItems.has(id)) {
          const current = selectedOrderItems.get(id);
          current.unit = e.target.value;
          selectedOrderItems.set(id, current);
          updateCartUI();
        }
      });
    });
  }

  if (builderSearch) {
    builderSearch.addEventListener('input', renderBuilderItems);
  }

  if (sendOrderWaBtn) {
    sendOrderWaBtn.addEventListener('click', () => {
      if (selectedOrderItems.size === 0) {
        alert(currentLang === 'te' 
          ? "దయచేసి వాట్సాప్‌లో ఆర్డర్ పంపడానికి కనీసం ఒక కూరగాయ లేదా పండును ఎంచుకోండి!" 
          : "Please select at least one vegetable or fruit to request a bulk order on WhatsApp!");
        return;
      }
      openCheckoutModal();
    });
  }

  /* ==========================================================================
     5. CART STATE SYNC, FLOATING BAR & CHECKOUT MODAL LOGIC
     ========================================================================== */
  const floatingCartBar = document.getElementById('floatingCartBar');
  const cartBadgeCount = document.getElementById('cartBadgeCount');
  const cartSummaryTitle = document.getElementById('cartSummaryTitle');
  const openCheckoutModalBtn = document.getElementById('openCheckoutModalBtn');
  
  const checkoutModal = document.getElementById('checkoutModal');
  const closeCheckoutModalBtn = document.getElementById('closeCheckoutModalBtn');
  const modalCheckoutItemsList = document.getElementById('modalCheckoutItemsList');
  const checkoutItemCount = document.getElementById('checkoutItemCount');
  const whatsappCheckoutForm = document.getElementById('whatsappCheckoutForm');

  function updateCartUI() {
    const totalCount = selectedOrderItems.size;

    // Update Floating Cart Bar
    if (cartBadgeCount) cartBadgeCount.textContent = totalCount;
    if (checkoutItemCount) checkoutItemCount.textContent = `${totalCount} Items`;
    if (selectedCountBadge) selectedCountBadge.textContent = `${totalCount} Items`;

    if (cartSummaryTitle) {
      cartSummaryTitle.textContent = currentLang === 'te' 
        ? `${totalCount} ఉత్పత్తులు ఎంచుకోబడ్డాయి`
        : `${totalCount} Items Selected`;
    }

    if (floatingCartBar) {
      if (totalCount > 0) {
        floatingCartBar.classList.add('visible');
      } else {
        floatingCartBar.classList.remove('visible');
      }
    }

    // Update Builder Right Summary List
    if (selectedListContainer) {
      selectedListContainer.innerHTML = '';
      if (totalCount === 0) {
        selectedListContainer.innerHTML = `
          <p style="color: var(--color-text-muted); font-size: 0.875rem; text-align: center; padding: 1rem;">
            ${currentLang === 'te' ? 'ఇంకా ఏ ఉత్పత్తులు ఎంచుకోలేదు. బల్క్ ఆర్డర్ కోసం ఎడమవైపు సర్కిల్స్‌ను టిక్ చేయండి.' : 'No produce selected yet. Check items to add to your bulk order request!'}
          </p>
        `;
      } else {
        selectedOrderItems.forEach((val) => {
          const tag = document.createElement('div');
          tag.className = 'selected-item-tag';
          tag.innerHTML = `
            <span>☑ ${val.name}</span>
            <strong>${val.qty} ${val.unit}</strong>
          `;
          selectedListContainer.appendChild(tag);
        });
      }
    }

    // Render Modal Items
    renderModalCheckoutItems();
  }

  function renderModalCheckoutItems() {
    if (!modalCheckoutItemsList) return;
    modalCheckoutItemsList.innerHTML = '';

    if (selectedOrderItems.size === 0) {
      modalCheckoutItemsList.innerHTML = `
        <p style="color: var(--color-text-muted); font-size: 0.9rem; text-align: center; padding: 1rem;">
          No items selected. Please select fruits or vegetables from the catalog first!
        </p>
      `;
      return;
    }

    selectedOrderItems.forEach((val, id) => {
      const row = document.createElement('div');
      row.className = 'modal-item-row';
      const thumb = val.image 
        ? `<img src="${val.image}" alt="${val.name}" style="width: 28px; height: 28px; border-radius: 4px; object-fit: cover; flex-shrink: 0;">`
        : `<span style="font-size: 1.1rem;">${val.emoji || '🥦'}</span>`;
      row.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.6rem;">
          ${thumb}
          <div>
            <strong>${val.name}</strong>
            <span style="color: var(--color-text-muted); font-size: 0.85rem; margin-left: 0.5rem;">(${val.qty} ${val.unit})</span>
          </div>
        </div>
        <button type="button" class="item-remove-btn" data-id="${id}" title="Remove item">✕</button>
      `;
      modalCheckoutItemsList.appendChild(row);
    });

    modalCheckoutItemsList.querySelectorAll('.item-remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        selectedOrderItems.delete(id);
        renderCatalog();
        renderBuilderItems();
        updateCartUI();
      });
    });
  }

  function openCheckoutModal() {
    if (selectedOrderItems.size === 0) {
      alert(currentLang === 'te' 
        ? "దయచేసి ఆర్డర్ చేయడానికి ఉత్పత్తులను ఎంచుకోండి!" 
        : "Please select produce items before checking out!");
      return;
    }
    updateCartUI();
    if (checkoutModal) checkoutModal.classList.add('active');
  }

  function closeCheckoutModal() {
    if (checkoutModal) checkoutModal.classList.remove('active');
  }

  if (openCheckoutModalBtn) {
    openCheckoutModalBtn.addEventListener('click', openCheckoutModal);
  }

  if (closeCheckoutModalBtn) {
    closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
  }

  if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) closeCheckoutModal();
    });
  }

  /* ==========================================================================
     6. WHATSAPP CHECKOUT FORM SUBMISSION HANDLER
     ========================================================================== */
  if (whatsappCheckoutForm) {
    whatsappCheckoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (selectedOrderItems.size === 0) {
        alert(currentLang === 'te' 
          ? "దయచేసి కనీసం ఒక ఉత్పత్తిని ఎంచుకోండి!" 
          : "Please select at least one produce item!");
        return;
      }

      const name = document.getElementById('checkoutName').value.trim();
      const phone = document.getElementById('checkoutPhone').value.trim();
      const address = document.getElementById('checkoutAddress').value.trim();
      const notes = document.getElementById('checkoutNotes').value.trim();

      // Format Itemized Produce List
      let itemsListStr = "";
      selectedOrderItems.forEach((val) => {
        itemsListStr += `• ${val.emoji || '🥦'} ${val.name} — *${val.qty} ${val.unit}*\n`;
      });

      const formattedMessage = `🛒 *KHAJA VEGETABLE MERCHANT - ORDER REQUEST*\n\n` +
        `👤 *Customer Name:* ${name}\n` +
        `📞 *Mobile Number:* ${phone}\n` +
        `🏠 *Delivery Address:* ${address}\n` +
        (notes ? `📝 *Notes:* ${notes}\n` : '') +
        `\n📦 *ORDERED PRODUCE ITEMS (${selectedOrderItems.size}):*\n${itemsListStr}\n` +
        `Please confirm wholesale price list & delivery timing. Thank you!`;

      const targetWaUrl = generateWhatsAppUrl(SITE_CONFIG.business.whatsapp, formattedMessage);
      window.open(targetWaUrl, '_blank');

      closeCheckoutModal();
    });
  }

  /* ==========================================================================
     7. SPECIALIZED FORM HANDLERS (EVENTS & B2B)
     ========================================================================== */
  const eventForm = document.getElementById('eventOrderForm');
  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('evtName').value.trim();
      const phone = document.getElementById('evtPhone').value.trim();
      const type = document.getElementById('evtType').value;
      const date = document.getElementById('evtDate').value;
      const guests = document.getElementById('evtGuests').value;
      const requirements = document.getElementById('evtRequirements').value.trim();

      const message = `Hello Khaja Vegetable Merchant,\nMarriage / Event Bulk Order Enquiry:\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n🎉 Type: ${type}\n📅 Date: ${date}\n👥 Guests: ${guests}\n🥬 Requirements:\n${requirements}`;

      window.open(generateWhatsAppUrl(SITE_CONFIG.business.whatsapp, message), '_blank');
    });
  }

  const b2bForm = document.getElementById('b2bSupplyForm');
  if (b2bForm) {
    b2bForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('b2bName').value.trim();
      const businessName = document.getElementById('b2bBusinessName').value.trim();
      const phone = document.getElementById('b2bPhone').value.trim();
      const category = document.getElementById('b2bCategory').value;
      const list = document.getElementById('b2bList').value.trim();

      const message = `Hello Khaja Vegetable Merchant,\nWholesale Supply Enquiry:\n\n🏢 Business: ${businessName} (${category})\n👤 Contact: ${name}\n📞 Phone: ${phone}\n🥦 Requirements:\n${list}`;

      window.open(generateWhatsAppUrl(SITE_CONFIG.business.whatsapp, message), '_blank');
    });
  }

  /* ==========================================================================
     8. ATMOSPHERIC PARTICLES CANVAS
     ========================================================================== */
  (function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particles-canvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.25;';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');

    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;

    const particles = Array.from({ length: 32 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -Math.random() * 0.18 - 0.05,
      alpha: Math.random() * 0.4 + 0.1,
      green: Math.random() > 0.4
    }));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.green ? `rgba(34, 197, 94, ${p.alpha})` : `rgba(217, 119, 6, ${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -4) p.y = H + 4;
        if (p.x < -4) p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
      });
      requestAnimationFrame(draw);
    }
    draw();

    window.addEventListener('resize', () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    }, { passive: true });
  })();

  /* ==========================================================================
     9. INITIAL RENDER & SCROLL ANIMATIONS
     ========================================================================== */
  renderCatalog();
  renderBuilderItems();
  updateCartUI();

  const animatedElements = document.querySelectorAll('.service-card, .product-card, .specialty-card, .trust-card, .process-step');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      observer.observe(el);
    });
  }

  /* ==========================================================================
     10. CHEF KHAJA CATERING PROMOTIONAL FLOATING AD POPUP
     ========================================================================== */
  const initCateringAdPopup = () => {
    const popupEl = document.getElementById('cateringAdPopup');
    const closeBtnEl = document.getElementById('cateringAdCloseBtn');

    if (!popupEl) {
      console.warn('Chef Khaja Catering Popup element (#cateringAdPopup) not found in DOM.');
      return;
    }

    // Check session storage to see if previously dismissed
    const isClosed = sessionStorage.getItem('khaja_catering_ad_closed');
    if (isClosed === 'true') {
      console.log('Chef Khaja Catering Popup is currently hidden by session storage (khaja_catering_ad_closed=true). Clear sessionStorage to reset.');
      return;
    }

    console.log('Chef Khaja Catering Popup initialized. Entrance timer started (2.5s)...');

    // Delay appearance by 2.5 seconds (2500ms) for optimal user experience
    setTimeout(() => {
      if (sessionStorage.getItem('khaja_catering_ad_closed') === 'true') return;

      popupEl.classList.add('visible');
      document.body.classList.add('catering-ad-active');
      console.log('✨ Chef Khaja Catering Popup is now VISIBLE on screen!');
    }, 2500);

    // Close button event listener - prevents link navigation and dismisses popup
    if (closeBtnEl) {
      closeBtnEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        popupEl.classList.remove('visible');
        popupEl.classList.add('dismissed');
        document.body.classList.remove('catering-ad-active');
        sessionStorage.setItem('khaja_catering_ad_closed', 'true');
      });
    }

    // Keyboard accessibility: Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popupEl.classList.contains('visible')) {
        popupEl.classList.remove('visible');
        popupEl.classList.add('dismissed');
        document.body.classList.remove('catering-ad-active');
        sessionStorage.setItem('khaja_catering_ad_closed', 'true');
      }
    });
  };

  initCateringAdPopup();
});
