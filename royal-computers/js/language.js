(function () {
  const LANGUAGE_KEY = 'royalLanguage';
  const DEFAULT_LANGUAGE = 'en';

  const translations = {
    en: {
      brand_name: 'Royal Computers',
      nav_home: 'Home',
      nav_courses: 'Courses',
      nav_contact: 'Contact',
      call_header: 'Call: 98480 65529',
      hero_title: 'Royal Computers',
      hero_subtitle: 'Practical Computer Courses in Nalgonda',
      hero_description:
        'Hands-on training for Data Entry, MS-Office, DTP, Tally, C/C++, and Spoken English.',
      btn_view_courses: 'View Courses',
      btn_call_now: 'Call Now',
      courses_section_title: 'Our Courses',
      courses_section_intro:
        'Explore our range of hands-on computer courses designed to make you job-ready.',
      videos_title: 'Royal Computers Videos',
      videos_intro: 'Watch quick clips to know our campus environment and what Royal Computers offers.',
      video_nalgonda_title: 'Royal Computers Nalgonda',
      video_nalgonda_desc: 'A quick look at our institute space and day-to-day learning atmosphere.',
      video_about_title: 'What Is Royal Computers?',
      video_about_desc: 'Overview of our training approach, course focus, and student support.',
      enroll_now: 'Enroll Now',
      features_title: 'Why Choose Royal Computers?',
      feature_exp_title: '22+ Years Experience',
      feature_exp_text: 'Proven computer education and student outcomes for over two decades.',
      feature_practical_title: 'Practical Training',
      feature_practical_text: 'Daily lab practice with real job-focused assignments and guidance.',
      feature_batch_title: 'Small Batches',
      feature_batch_text: 'Focused attention and personalized mentoring in every class.',
      feature_resume_title: 'Resume & Job Support',
      feature_resume_text: 'Interview preparation, resume help, and placement direction.',
      mission_title: 'Our Mission',
      mission_paragraph:
        'Our mission is to equip students with practical computer skills that open paths to employment and higher education. We combine small classes, real exercises, and continuous support.',
      mission_point_1: '22+ years of excellence',
      mission_point_2: 'Hands-on, instructor-led training',
      mission_point_3: 'Resume and job search support',
      director_name: 'Silveru Amarendar',
      director_role: 'Managing Director',
      cta_text: 'Ready to Start? Call: 98480 65529',
      cta_btn: 'Enroll Now',
      footer_address_line: 'Boyawada, Suryapet Road, Nalgonda',
      footer_phone_line: 'Phone: 98480 65529',
      footer_copy: '© 2026. Royal Computers. All rights reserved.',
      courses_page_title: 'Our Courses',
      courses_page_intro:
        'Choose a practical course path that helps you build confidence and job-ready computer skills.',
      details_btn: 'View Details',
      course_deo_title: 'DEO / Data Entry',
      course_deo_desc: 'Typing, MS-Excel, and office data management techniques.',
      course_deo_long: 'Learn fast and accurate typing, spreadsheet handling, and record formatting for office work.',
      course_deo_point_1: 'English and Telugu typing drills',
      course_deo_point_2: 'Data cleanup and formatting practice',
      course_deo_point_3: 'Real office sheet assignments',
      course_ms_title: 'MS Office',
      course_ms_desc: 'Word, Excel, PowerPoint, Notepad, and Paint fundamentals.',
      course_ms_long: 'Master the most used office tools to improve productivity and presentation skills.',
      course_ms_point_1: 'Professional document preparation',
      course_ms_point_2: 'Excel formulas and charts',
      course_ms_point_3: 'Presentation and report building',
      course_dtp_title: 'DTP',
      course_dtp_desc: 'PageMaker, Photoshop, and Telugu/English typing workflows.',
      course_dtp_long: 'Design print-ready posters, forms, and layouts with practical DTP projects.',
      course_dtp_point_1: 'Layout and printing basics',
      course_dtp_point_2: 'Photo editing fundamentals',
      course_dtp_point_3: 'Project-based design practice',
      course_tally_title: 'Tally ERP 9',
      course_tally_desc: 'Accounting basics and practical Tally entry training.',
      course_tally_long: 'Build confidence in accounting entries, vouchers, GST basics, and reports.',
      course_tally_point_1: 'Company creation and ledgers',
      course_tally_point_2: 'Voucher entries and statements',
      course_tally_point_3: 'Tax and report fundamentals',
      course_c_title: 'C & C++',
      course_c_desc: 'Coding syntax, problem solving, and interview preparation.',
      course_c_long: 'Learn core programming concepts with logic-building sessions and practice problems.',
      course_c_point_1: 'C basics, loops, arrays, and functions',
      course_c_point_2: 'C++ classes and object-oriented concepts',
      course_c_point_3: 'Program writing and debugging sessions',
      course_spoken_title: 'Spoken English',
      course_spoken_desc: 'Conversation, vocabulary, and interview communication practice.',
      course_spoken_long: 'Improve confidence in day-to-day conversation and interview speaking skills.',
      course_spoken_point_1: 'Daily speaking activities',
      course_spoken_point_2: 'Vocabulary and pronunciation practice',
      course_spoken_point_3: 'Interview communication drills',
      contact_page_title: 'Contact Royal Computers',
      contact_info_title: 'Contact Royal Computers',
      contact_form_title: 'Contact',
      address_label: 'Address',
      address_full: 'Boyawada, Suryapet Road, Nalgonda',
      phone_primary: '98480 65529',
      map_open_label: 'Open in Google Maps',
      whatsapp_btn: 'Message on WhatsApp',
      label_name: 'Name',
      label_phone: 'Phone',
      label_course: 'Course Interested',
      label_message: 'Message',
      placeholder_name: 'Your full name',
      placeholder_phone: 'Your phone number',
      placeholder_message: 'Write your message',
      select_default: 'Please select',
      send_message: 'Send Message',
      form_success: 'Message sent successfully. We will contact you shortly.',
      settings_title: 'Settings',
      light_mode: 'Light Mode',
      dark_mode: 'Dark Mode',
      language_label: 'Language',
      language_option_en: 'English',
      language_option_te: 'తెలుగు',
      contact_choice_title: 'Choose Contact Method',
      contact_choice_text: 'How would you like to contact Royal Computers?',
      contact_choice_whatsapp: 'WhatsApp',
      contact_choice_call: 'Phone Call',
      contact_choice_cancel: 'Cancel'
    },
    te: {
      brand_name: 'రాయల్ కంప్యూటర్స్',
      nav_home: 'హోమ్',
      nav_courses: 'కోర్సులు',
      nav_contact: 'సంప్రదించండి',
      call_header: 'కాల్: 98480 65529',
      hero_title: 'రాయల్ కంప్యూటర్స్',
      hero_subtitle: 'నల్గొండలో ప్రాక్టికల్ కంప్యూటర్ కోర్సులు',
      hero_description:
        'డేటా ఎంట్రీ, ఎంఎస్ ఆఫీస్, డీటీపీ, టల్లి, C/C++, స్పోకెన్ ఇంగ్లీష్ కోసం ప్రాక్టికల్ ట్రైనింగ్.',
      btn_view_courses: 'కోర్సులు చూడండి',
      btn_call_now: 'ఇప్పుడే కాల్ చేయండి',
      courses_section_title: 'మా కోర్సులు',
      courses_section_intro: 'ఉద్యోగానికి సిద్ధం చేసే ప్రాక్టికల్ కంప్యూటర్ కోర్సులు ఎన్నుకోండి.',
      videos_title: 'రాయల్ కంప్యూటర్స్ వీడియోలు',
      videos_intro: 'మా ఇన్స్టిట్యూట్ వాతావరణం మరియు అందించే శిక్షణ గురించి చిన్న వీడియోలు చూడండి.',
      video_nalgonda_title: 'రాయల్ కంప్యూటర్స్ నల్గొండ',
      video_nalgonda_desc: 'మా ఇన్స్టిట్యూట్ వాతావరణం మరియు రోజువారీ లెర్నింగ్ గురించి ఒక చిన్న చూపు.',
      video_about_title: 'రాయల్ కంప్యూటర్స్ అంటే ఏమిటి?',
      video_about_desc: 'మా శిక్షణ విధానం, కోర్సు దృష్టి, మరియు విద్యార్థి సహాయం గురించి సమగ్ర అవలోకనం.',
      enroll_now: 'ఇప్పుడే నమోదు చేయండి',
      features_title: 'ఎందుకు రాయల్ కంప్యూటర్స్?',
      feature_exp_title: '22+ సంవత్సరాల అనుభవం',
      feature_exp_text: 'రెండు దశాబ్దాలుగా స్థిరమైన కంప్యూటర్ విద్యా ఫలితాలు.',
      feature_practical_title: 'ప్రాక్టికల్ ట్రైనింగ్',
      feature_practical_text: 'రోజువారీ ల్యాబ్ ప్రాక్టీస్ మరియు జాబ్-ఫోకస్డ్ అసైన్‌మెంట్స్.',
      feature_batch_title: 'చిన్న బ్యాచులు',
      feature_batch_text: 'ప్రతి విద్యార్థికి వ్యక్తిగత శ్రద్ధతో శిక్షణ.',
      feature_resume_title: 'రెజ్యూమ్ & జాబ్ సపోర్ట్',
      feature_resume_text: 'ఇంటర్వ్యూ ప్రిపరేషన్ మరియు ఉద్యోగ మార్గదర్శకం.',
      mission_title: 'మా లక్ష్యం',
      mission_paragraph:
        'ప్రాక్టికల్ కంప్యూటర్ నైపుణ్యాలతో విద్యార్థులను ఉద్యోగం మరియు ఉన్నత విద్యకు సిద్ధం చేయడం మా లక్ష్యం. చిన్న బ్యాచులు, రియల్ ఎక్సర్‌సైజులు, నిరంతర సహాయం అందిస్తాము.',
      mission_point_1: '22+ సంవత్సరాల అత్యుత్తమత',
      mission_point_2: 'ఇన్స్ట్రక్టర్‌తో హ్యాండ్స్-ఆన్ శిక్షణ',
      mission_point_3: 'రెజ్యూమ్ మరియు ఉద్యోగ సహాయం',
      director_name: 'సిలివేరు అమరేందర్',
      director_role: 'మేనేజింగ్ డైరెక్టర్',
      cta_text: 'ప్రారంభించడానికి సిద్ధమేనా? కాల్: 98480 65529',
      cta_btn: 'నమోదు చేయండి',
      footer_address_line: 'బోయవాడ, సూర్యపేట రోడ్, నల్గొండ',
      footer_phone_line: 'ఫోన్: 98480 65529',
      footer_copy: '© 2026. రాయల్ కంప్యూటర్స్. అన్ని హక్కులు రిజర్వ్.',
      courses_page_title: 'మా కోర్సులు',
      courses_page_intro:
        'ఆత్మవిశ్వాసం మరియు ఉద్యోగానుకూల కంప్యూటర్ నైపుణ్యాల కోసం సరైన కోర్సును ఎంచుకోండి.',
      details_btn: 'వివరాలు చూడండి',
      course_deo_title: 'డీఈఓ / డేటా ఎంట్రీ',
      course_deo_desc: 'టైపింగ్, MS-Excel మరియు ఆఫీస్ డేటా మేనేజ్‌మెంట్.',
      course_deo_long: 'ఆఫీస్ పనికి వేగవంతమైన టైపింగ్, స్ప్రెడ్‌షీట్ హ్యాండ్లింగ్ నేర్చుకోండి.',
      course_deo_point_1: 'ఇంగ్లీష్ మరియు తెలుగు టైపింగ్ ప్రాక్టీస్',
      course_deo_point_2: 'డేటా క్లీన్‌అప్ మరియు ఫార్మాటింగ్',
      course_deo_point_3: 'రియల్ ఆఫీస్ షీట్ అసైన్‌మెంట్స్',
      course_ms_title: 'ఎంఎస్ ఆఫీస్',
      course_ms_desc: 'Word, Excel, PowerPoint మరియు ప్రాథమిక అప్లికేషన్లు.',
      course_ms_long: 'రోజువారీ ఆఫీస్ పనులకు అవసరమైన టూల్స్‌ను నేర్చుకోండి.',
      course_ms_point_1: 'ప్రొఫెషనల్ డాక్యుమెంట్ తయారీ',
      course_ms_point_2: 'Excel ఫార్ములాస్ మరియు చార్ట్స్',
      course_ms_point_3: 'ప్రెజెంటేషన్ మరియు రిపోర్ట్ బిల్డింగ్',
      course_dtp_title: 'డీటీపీ',
      course_dtp_desc: 'PageMaker, Photoshop మరియు తెలుగు/ఇంగ్లీష్ టైపింగ్.',
      course_dtp_long: 'ప్రింట్‌కు సిద్ధమైన పోస్టర్లు మరియు లేఅవుట్లు డిజైన్ చేయండి.',
      course_dtp_point_1: 'లేఅవుట్ మరియు ప్రింటింగ్ బేసిక్స్',
      course_dtp_point_2: 'ఫోటో ఎడిటింగ్ ఫండమెంటల్స్',
      course_dtp_point_3: 'ప్రాజెక్ట్ ఆధారిత డిజైన్ ప్రాక్టీస్',
      course_tally_title: 'టల్లి ERP 9',
      course_tally_desc: 'అకౌంటింగ్ బేసిక్స్ మరియు టల్లి ప్రాక్టికల్ ట్రైనింగ్.',
      course_tally_long: 'ఎంట్రీలు, వౌచర్లు, GST బేసిక్స్ మరియు రిపోర్ట్స్ నేర్చుకోండి.',
      course_tally_point_1: 'కంపెనీ క్రియేషన్ మరియు లెడ్జర్స్',
      course_tally_point_2: 'వౌచర్ ఎంట్రీలు మరియు స్టేట్‌మెంట్లు',
      course_tally_point_3: 'ట్యాక్స్ మరియు రిపోర్ట్ ఫండమెంటల్స్',
      course_c_title: 'C & C++',
      course_c_desc: 'కోడింగ్, సమస్య పరిష్కారం, ఇంటర్వ్యూ ప్రిపరేషన్.',
      course_c_long: 'ప్రోగ్రామింగ్ కాన్సెప్ట్స్‌ను లాజిక్-బిల్డింగ్ సెషన్స్‌తో నేర్చుకోండి.',
      course_c_point_1: 'C బేసిక్స్, లూప్స్, అరేస్, ఫంక్షన్స్',
      course_c_point_2: 'C++ క్లాసులు మరియు OOP కాన్సెప్ట్స్',
      course_c_point_3: 'ప్రోగ్రామ్ రాయడం మరియు డీబగ్గింగ్ సెషన్స్',
      course_spoken_title: 'స్పోకెన్ ఇంగ్లీష్',
      course_spoken_desc: 'సంభాషణ, పదజాలం, ఇంటర్వ్యూ కమ్యూనికేషన్.',
      course_spoken_long: 'రోజువారీ సంభాషణ మరియు ఇంటర్వ్యూలలో ఆత్మవిశ్వాసం పెంచుకోండి.',
      course_spoken_point_1: 'డైలీ స్పీకింగ్ యాక్టివిటీలు',
      course_spoken_point_2: 'పదజాలం మరియు ఉచ్చారణ ప్రాక్టీస్',
      course_spoken_point_3: 'ఇంటర్వ్యూ కమ్యూనికేషన్ డ్రిల్స్',
      contact_page_title: 'రాయల్ కంప్యూటర్స్‌ను సంప్రదించండి',
      contact_info_title: 'రాయల్ కంప్యూటర్స్ సంప్రదింపు',
      contact_form_title: 'సంప్రదింపు',
      address_label: 'చిరునామా',
      address_full: 'బోయవాడ, సూర్యపేట రోడ్, నల్గొండ',
      phone_primary: '98480 65529',
      map_open_label: 'గూగుల్ మ్యాప్స్‌లో తెరవండి',
      whatsapp_btn: 'వాట్సాప్‌లో మెసేజ్ పంపండి',
      label_name: 'పేరు',
      label_phone: 'ఫోన్',
      label_course: 'ఆసక్తి ఉన్న కోర్సు',
      label_message: 'మెసేజ్',
      placeholder_name: 'మీ పూర్తి పేరు',
      placeholder_phone: 'మీ ఫోన్ నంబర్',
      placeholder_message: 'మీ సందేశం రాయండి',
      select_default: 'దయచేసి ఎంచుకోండి',
      send_message: 'మెసేజ్ పంపండి',
      form_success: 'మీ మెసేజ్ పంపబడింది. మేము త్వరలో సంప్రదిస్తాము.',
      settings_title: 'సెట్టింగ్స్',
      light_mode: 'లైట్ మోడ్',
      dark_mode: 'డార్క్ మోడ్',
      language_label: 'భాష',
      language_option_en: 'English',
      language_option_te: 'తెలుగు',
      contact_choice_title: 'సంప్రదింపు విధానం ఎంచుకోండి',
      contact_choice_text: 'రాయల్ కంప్యూటర్స్‌ను ఎలా సంప్రదించాలనుకుంటున్నారు?',
      contact_choice_whatsapp: 'వాట్సాప్',
      contact_choice_call: 'ఫోన్ కాల్',
      contact_choice_cancel: 'రద్దు'
    }
  };

  function getTranslation(language, key) {
    const lang = translations[language] ? language : DEFAULT_LANGUAGE;
    return translations[lang][key] || translations[DEFAULT_LANGUAGE][key] || '';
  }

  function applyLanguage(language) {
    const lang = translations[language] ? language : DEFAULT_LANGUAGE;

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-translate]').forEach((element) => {
      const key = element.getAttribute('data-translate');
      if (!key) {
        return;
      }
      const text = getTranslation(lang, key);
      if (text) {
        element.textContent = text;
      }
    });

    document.querySelectorAll('[data-translate-placeholder]').forEach((element) => {
      const key = element.getAttribute('data-translate-placeholder');
      if (!key) {
        return;
      }
      const text = getTranslation(lang, key);
      if (text) {
        element.setAttribute('placeholder', text);
      }
    });

    document.querySelectorAll('[data-language-select]').forEach((select) => {
      select.value = lang;
    });

    localStorage.setItem(LANGUAGE_KEY, lang);
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANGUAGE;
    applyLanguage(savedLanguage);

    document.querySelectorAll('[data-language-select]').forEach((select) => {
      select.addEventListener('change', (event) => {
        applyLanguage(event.target.value);
      });
    });
  });

  window.RoyalLanguage = {
    applyLanguage,
    translations,
    getCurrentLanguage: () => localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANGUAGE,
    getTranslation: (key) => {
      const lang = localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANGUAGE;
      return getTranslation(lang, key);
    }
  };
})();
