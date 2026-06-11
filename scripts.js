const translations = {
  common: {
    navHome: { ar: 'الرئيسية', fr: 'Accueil', en: 'Home' },
    navProducts: { ar: 'المنتجات', fr: 'Produits', en: 'Products' },
    navAbout: { ar: 'عنّا', fr: 'À propos', en: 'About' },
    navContact: { ar: 'تواصل', fr: 'Contact', en: 'Contact' },
    buttonShop: { ar: 'تصفحي المنتجات', fr: 'Voir les produits', en: 'Browse products' },
    buttonOrder: { ar: 'اطلبي الآن', fr: 'Commander', en: 'Order now' },
    buttonSubscribe: { ar: 'اشتركي الآن', fr: 'S\'abonner', en: 'Subscribe' },
    buttonFullCollection: { ar: 'عرض المجموعة الكاملة', fr: 'Voir toute la collection', en: 'View full collection' },
    footerText: { ar: '© 2026 Glow Beauty. كل الحقوق محفوظة.', fr: '© 2026 Glow Beauty. Tous droits réservés.', en: '© 2026 Glow Beauty. All rights reserved.' },
  },
  home: {
    heroTitle: { ar: 'اكتشفي إشراقة بشرتك الطبيعية', fr: 'Découvrez l\'éclat naturel de votre peau', en: 'Discover your natural skin glow' },
    heroDesc: { ar: 'مستحضرات تجميل طبيعية وآمنة مع تركيبات مبتكرة تمنحك إطلالة مشرقة في كل يوم.', fr: 'Des cosmétiques naturels et sûrs avec des formules innovantes pour un teint radieux chaque jour.', en: 'Natural, safe cosmetics with innovative formulas for a radiant daily look.' },
    feature1Title: { ar: 'مكونات طبيعية', fr: 'Ingrédients naturels', en: 'Natural ingredients' },
    feature1Text: { ar: 'تركيبات صديقة للبشرة تعتمد على الزيوت النباتية والفيتامينات المغذية.', fr: 'Des formules douces à base d\'huiles végétales et de vitamines nourrissantes.', en: 'Skin-friendly formulas based on plant oils and nourishing vitamins.' },
    feature2Title: { ar: 'خالٍ من التجارب', fr: 'Sans tests', en: 'Cruelty-free' },
    feature2Text: { ar: 'منتجاتنا لا تُختبر على الحيوانات ونستخدم عبوات صديقة للبيئة.', fr: 'Nos produits ne sont pas testés sur les animaux et utilisent des emballages écologiques.', en: 'Our products are not tested on animals and use eco-friendly packaging.' },
    feature3Title: { ar: 'جمالك الحقيقي', fr: 'Votre beauté réelle', en: 'Your true beauty' },
    feature3Text: { ar: 'منتجات متوازنة تمنحك إشراقة طبيعية وراحة طول اليوم.', fr: 'Des produits équilibrés pour une beauté naturelle et un confort durable.', en: 'Balanced products for natural radiance and all-day comfort.' },
    productsTitle: { ar: 'منتجاتنا المميزة', fr: 'Nos produits phares', en: 'Our featured products' },
    productsDesc: { ar: 'اختاري من بين مجموعة عناية شاملة للبشرة والجسم والشفاه لتنعمي بمظهر نضر وجميل.', fr: 'Choisissez parmi une gamme complète pour le visage, le corps et les lèvres.', en: 'Choose from a full care range for face, body, and lips.' },
    product1Title: { ar: 'سيروم روز جلو', fr: 'Sérum Rose Glow', en: 'Rose Glow Serum' },
    product1Text: { ar: 'تركيبة خفيفة تحتوي على فيتامين C وزيت الورد لبشرة أكثر توهجاً.', fr: 'Formule légère avec vitamine C et huile de rose pour un teint éclatant.', en: 'Light formula with vitamin C and rose oil for glowing skin.' },
    product2Title: { ar: 'كريم العناية الليلية', fr: 'Crème de nuit', en: 'Night care cream' },
    product2Text: { ar: 'مزيج من الألوفيرا وزبدة الشيا لتجديد البشرة أثناء النوم.', fr: 'Aloé vera et beurre de karité pour régénérer pendant le sommeil.', en: 'Aloe vera and shea butter blend to renew skin overnight.' },
    product3Title: { ar: 'بلسم الشفاه الحريري', fr: 'Baume à lèvres soyeux', en: 'Silky lip balm' },
    product3Text: { ar: 'ترطيب فوري مع لمسة خفيفة من اللمعان الطبيعي.', fr: 'Hydratation instantanée avec une touche de brillance légère.', en: 'Instant hydration with a light natural shine.' },
    aboutTitle: { ar: 'عن Glow Beauty', fr: 'À propos de Glow Beauty', en: 'About Glow Beauty' },
    aboutText1: { ar: 'نحن نعمل على تقديم تجربة تجميل بسيطة وأنيقة، مع كل منتج تم تصميمه للفت الانتباه إلى جمالك الطبيعي.', fr: 'Nous offrons une expérience beauté simple et élégante, chaque produit est conçu pour sublimer votre beauté naturelle.', en: 'We offer a simple, elegant beauty experience, with every product designed to highlight your natural beauty.' },
    aboutText2: { ar: 'تجمع تشكيلتنا بين الترطيب، الحماية، والإشراقة مع احترام بشرتك وبيئتك.', fr: 'Notre gamme allie hydratation, protection et éclat tout en respectant votre peau et l\'environnement.', en: 'Our range combines hydration, protection, and radiance while respecting your skin and environment.' },
    aboutCard1Title: { ar: 'تركيبات فعالة', fr: 'Formules efficaces', en: 'Effective formulas' },
    aboutCard1Text: { ar: 'مراقبة الجودة تبدأ من اختيار المكونات وتنتهي بتجربة الاستخدام الفاخرة.', fr: 'Le contrôle qualité commence par le choix des ingrédients et finit par une expérience raffinée.', en: 'Quality control starts with ingredient selection and ends with a luxurious experience.' },
    aboutCard2Title: { ar: 'نهج مستدام', fr: 'Approche durable', en: 'Sustainable approach' },
    aboutCard2Text: { ar: 'عبوات قابلة لإعادة التدوير ومكونات عقلانية تناسب الروتين اليومي.', fr: 'Emballages recyclables et ingrédients élégants adaptés à la routine quotidienne.', en: 'Recyclable packaging and thoughtful ingredients suited for your daily routine.' },
    testimonialsTitle: { ar: 'آراء الزبائن', fr: 'Avis clients', en: 'Customer reviews' },
    testimonialsDesc: { ar: 'قصص نجاح حقيقية من نساء يحتفظن ببشرتهنّ صحية ومتوهجة مع Glow Beauty.', fr: 'Témoignages réels de femmes ayant une peau saine et éclatante.', en: 'Real success stories from women with healthy, glowing skin.' },
    testimonial1Name: { ar: 'سارة', fr: 'Sarah', en: 'Sarah' },
    testimonial1Text: { ar: 'بشرتي أصبحت أنقى وناعمة، والروائح رائعة جداً.', fr: 'Ma peau est plus nette et douce, et les parfums sont superbes.', en: 'My skin feels clearer and softer, and the scents are wonderful.' },
    testimonial2Name: { ar: 'ليلى', fr: 'Laila', en: 'Laila' },
    testimonial2Text: { ar: 'أحببت تجربة الاستخدام وسرعة الشحن. طريقتهم في التعبئة أنيقة جداً.', fr: 'J\'ai adoré l\'expérience et la livraison rapide. L\'emballage est très élégant.', en: 'I loved the experience and the fast shipping. The packaging is very elegant.' },
    testimonial3Name: { ar: 'هدى', fr: 'Hoda', en: 'Hoda' },
    testimonial3Text: { ar: 'المنتجات تمنحني شعوراً مميزاً بالجمال الطبيعي دون ثقل على البشرة.', fr: 'Les produits donnent une sensation naturelle sans alourdir la peau.', en: 'The products give a natural feel without weighing the skin down.' },
    newsletterTitle: { ar: 'اشتركي في النشرة الشهرية', fr: 'Inscrivez-vous à la newsletter', en: 'Join our monthly newsletter' },
    newsletterText: { ar: 'احصلي على أحدث العروض وأفكار العناية بالبشرة مباشرة في بريدك الإلكتروني.', fr: 'Recevez les dernières offres et conseils beauté directement par email.', en: 'Receive latest offers and skincare tips straight to your inbox.' },
    newsletterPlaceholder: { ar: 'بريدك الإلكتروني', fr: 'Votre email', en: 'Your email' },
  },
  products: {
    pageTitle: { ar: 'المنتجات | Glow Beauty', fr: 'Produits | Glow Beauty', en: 'Products | Glow Beauty' },
    heroTitle: { ar: 'مجموعة منتجاتنا المختارة', fr: 'Notre collection sélectionnée', en: 'Our curated collection' },
    heroDesc: { ar: 'اكتشفي أفضل وأحدث مستحضرات Glow Beauty للعناية بالبشرة والمكياج الطبيعي البسيط.', fr: 'Découvrez les meilleurs soins et maquillages naturels de Glow Beauty.', en: 'Discover Glow Beauty\'s best skincare and natural makeup essentials.' },
    sectionTitle: { ar: 'تسوقي حسب الفئة', fr: 'Achetez par catégorie', en: 'Shop by category' },
    sectionDesc: { ar: 'منتجاتنا مصممة لتلبية احتياجات كل بشرة، من الترطيب اليومي إلى الإشراقة الخاصة.', fr: 'Nos produits répondent à tous les besoins de soin, de l\'hydratation quotidienne à l\'éclat spécial.', en: 'Our products are made for every skincare need, from daily hydration to special radiance.' },
    product1Title: { ar: 'سيروم روز جلو', fr: 'Sérum Rose Glow', en: 'Rose Glow Serum' },
    product1Text: { ar: 'تركيبة خفيفة تحتوي على فيتامين C وزيت الورد لبشرة أكثر توهجاً.', fr: 'Formule légère à la vitamine C et huile de rose pour un teint éclatant.', en: 'Light formula with vitamin C and rose oil for glowing skin.' },
    product2Title: { ar: 'كريم العناية الليلية', fr: 'Crème de nuit', en: 'Night care cream' },
    product2Text: { ar: 'مزيج من الألوفيرا وزبدة الشيا لتجديد البشرة أثناء النوم.', fr: 'Aloé vera et beurre de karité pour régénérer pendant la nuit.', en: 'Aloe vera and shea butter blend to renew your skin at night.' },
    product3Title: { ar: 'بلسم الشفاه الحريري', fr: 'Baume à lèvres soyeux', en: 'Silky lip balm' },
    product3Text: { ar: 'ترطيب فوري مع لمسة خفيفة من اللمعان الطبيعي.', fr: 'Hydratation instantanée avec un éclat léger.', en: 'Instant hydration with a subtle natural shine.' },
    product4Title: { ar: 'قناع النعناع المنعش', fr: 'Masque menthe fraîche', en: 'Refreshing mint mask' },
    product4Text: { ar: 'ينظف المسام وينعش البشرة بلمسة من زيت النعناع.', fr: 'Nettoie les pores et rafraîchit la peau avec de l\'huile de menthe.', en: 'Cleans pores and refreshes skin with mint oil.' },
    product5Title: { ar: 'رشاش الترطيب', fr: 'Brume hydratante', en: 'Hydration mist' },
    product5Text: { ar: 'رشّة منعشة للوجه في أي وقت لتعزيز الإشراقة والترطيب.', fr: 'Une brume rafraîchissante pour un coup d\'éclat instantané.', en: 'A refreshing mist for instant glow and hydration.' },
    product6Title: { ar: 'لوشن الجسم العطري', fr: 'Lotion corporelle parfumée', en: 'Scented body lotion' },
    product6Text: { ar: 'ترطيب غني بلمسة من الزهور الطبيعية لرائحة ناعمة وجذابة.', fr: 'Hydratation riche avec une touche florale délicate.', en: 'Rich hydration with a delicate floral scent.' },
  },
  about: {
    pageTitle: { ar: 'عنّا | Glow Beauty', fr: 'À propos | Glow Beauty', en: 'About | Glow Beauty' },
    heroTitle: { ar: 'علامة تجميل مصممة حباً لبشرتك', fr: 'Une marque de beauté pensée pour votre peau', en: 'A beauty brand crafted with love for your skin' },
    heroDesc: { ar: 'نؤمن بأن الجمال يبدأ من العناية اليومية. كل منتج نطوره يحتوي على تركيبة آمنة وفعالة لانتعاش بشرتك.', fr: 'Nous croyons que la beauté commence par un soin quotidien. Chaque produit est sûr et efficace.', en: 'We believe beauty starts with daily care. Every product is safe and effective.' },
    aboutTitle: { ar: 'قصتنا', fr: 'Notre histoire', en: 'Our story' },
    aboutText1: { ar: 'Glow Beauty وُلدت من الرغبة في تقديم مستحضرات تجميل طبيعية، حقيقية، ومناسبة لكل أنواع البشرة.', fr: 'Glow Beauty est née du désir d\'offrir des cosmétiques naturels, authentiques et adaptés à tous les types de peau.', en: 'Glow Beauty was born from the desire to offer natural, authentic cosmetics for all skin types.' },
    aboutText2: { ar: 'نستخدم عبوات مستدامة ونضمن أن جميع منتجاتنا خالية من التجارب على الحيوانات.', fr: 'Nous utilisons des emballages durables et garantissons des produits sans tests sur les animaux.', en: 'We use sustainable packaging and guarantee cruelty-free products.' },
    card1Title: { ar: 'رؤية', fr: 'Vision', en: 'Vision' },
    card1Text: { ar: 'أن تصبح Glow Beauty خيارك الأول لجمال صحي، بسيط، وراقي.', fr: 'Devenir votre choix numéro un pour une beauté saine, simple et raffinée.', en: 'To become your first choice for healthy, simple, elegant beauty.' },
    card2Title: { ar: 'مهمتنا', fr: 'Notre mission', en: 'Our mission' },
    card2Text: { ar: 'تقديم مستحضرات تجميل فعالة بطبيعة تلائم بشرتك وتمنحها إشراقاً طويل الأمد.', fr: 'Offrir des cosmétiques performants qui subliment votre peau durablement.', en: 'Deliver effective cosmetics that suit your skin and bring lasting radiance.' },
    card3Title: { ar: 'قيمنا', fr: 'Nos valeurs', en: 'Our values' },
    card3Text: { ar: 'طبيعي، صادق، محترم للبيئة، ويضعك أنتِ في المقدمة.', fr: 'Naturel, sincère, respectueux de l\'environnement, et centré sur vous.', en: 'Natural, honest, eco-friendly, and centered on you.' },
    sectionTitle: { ar: 'ما الذي يميزنا؟', fr: 'Ce qui nous distingue', en: 'What makes us special' },
    sectionDesc: { ar: 'منتجاتنا تجمع بين المكونات المستخلصة من الطبيعة والتقنية الحديثة لراحة بشرتك وتألقها.', fr: 'Nos produits associent nature et technologie pour le confort et l\'éclat de votre peau.', en: 'Our products blend natural ingredients and technology for comfort and glow.' },
    feature1Title: { ar: 'مكونات نقية', fr: 'Ingrédients purs', en: 'Pure ingredients' },
    feature1Text: { ar: 'زيت الأركان، ماء الورد، فيتامين E وزبدة الشيا ضمن تركيباتنا المغذية.', fr: 'Argan, eau de rose, vitamine E et beurre de karité dans nos formules.', en: 'Argan oil, rose water, vitamin E, and shea butter in our nourishing formulas.' },
    feature2Title: { ar: 'صديقة للحساسية', fr: 'Hypoallergénique', en: 'Hypoallergenic' },
    feature2Text: { ar: 'خالية من العطور الصناعية، البارابين، الكبريتات والسيليكون.', fr: 'Sans parfums synthétiques, parabènes, sulfates et silicones.', en: 'Free from synthetic fragrances, parabens, sulfates, and silicones.' },
    feature3Title: { ar: 'تجربة مميزة', fr: 'Expérience unique', en: 'Unique experience' },
    feature3Text: { ar: 'عبوات أنيقة وتصاميم مرنة تعكس هوية Glow Beauty الراقية.', fr: 'Emballages élégants et design raffiné reflétant notre identité.', en: 'Elegant packaging and refined design reflecting our premium identity.' },
    teamTitle: { ar: 'فريقنا', fr: 'Notre équipe', en: 'Our team' },
    teamDesc: { ar: 'نحن فريق شغوف بالجمال الحقيقي وبناء العلاقات مع كل زبونة تبحث عن الأفضل.', fr: 'Une équipe passionnée par la vraie beauté et le lien avec nos clientes.', en: 'A team passionate about true beauty and connecting with every customer.' },
    testimonial1Name: { ar: 'آية', fr: 'Aya', en: 'Aya' },
    testimonial1Text: { ar: 'منتجات Glow Beauty خلقت فرق كبير في بشرتي. أصبحت أكثر نعومة وإشراقاً بعد أسبوعين فقط.', fr: 'Glow Beauty a transformé ma peau en deux semaines.', en: 'Glow Beauty made a big difference in my skin in just two weeks.' },
    testimonial2Name: { ar: 'مريم', fr: 'Mariam', en: 'Mariam' },
    testimonial2Text: { ar: 'أحببت التصميم البسيط والتركيبة الخفيفة، وبصراحة جودة المنتجات ممتازة جداً.', fr: 'J\'ai adoré le design et la texture légère, la qualité est excellente.', en: 'I loved the simple design and lightweight formula, the quality is excellent.' },
    testimonial3Name: { ar: 'نادية', fr: 'Nadia', en: 'Nadia' },
    testimonial3Text: { ar: 'الشحن كان سريع والدعم رائع. أعجبتني كثيراً روح العلامة ومحتوى الموقع.', fr: 'Livraison rapide et support excellent. J\'aime l\'esprit de la marque.', en: 'Shipping was fast and the support great. I love the brand spirit.' },
  },
  contact: {
    pageTitle: { ar: 'تواصل معنا | Glow Beauty', fr: 'Contactez-nous | Glow Beauty', en: 'Contact us | Glow Beauty' },
    heroTitle: { ar: 'تواصلي معنا اليوم', fr: 'Contactez-nous aujourd\'hui', en: 'Contact us today' },
    heroDesc: { ar: 'نحن هنا لمساعدتك في اختيار أفضل المنتجات والإجابة على أي سؤال يخص جمالك.', fr: 'Nous sommes là pour vous aider à choisir les meilleurs produits et répondre à vos questions.', en: 'We are here to help you choose the best products and answer your beauty questions.' },
    sectionTitle: { ar: 'طرق التواصل', fr: 'Moyens de contact', en: 'Contact ways' },
    sectionDesc: { ar: 'يمكنك إرسال رسالة مباشرة أو التعرف على عناويننا ومواعيد الخدمة.', fr: 'Envoyez un message direct ou découvrez nos coordonnées et horaires.', en: 'Send a direct message or learn our address and service hours.' },
    contactHeading: { ar: 'معلومات الاتصال', fr: 'Coordonnées', en: 'Contact information' },
    contactText1: { ar: 'البريد الإلكتروني: info@glowbeauty.ma', fr: 'Email : info@glowbeauty.ma', en: 'Email: info@glowbeauty.ma' },
    contactText2: { ar: 'الهاتف: +212 600 123 456', fr: 'Téléphone : +212 600 123 456', en: 'Phone: +212 600 123 456' },
    contactText3: { ar: 'المدينة: الدار البيضاء، المغرب', fr: 'Ville : Casablanca, Maroc', en: 'City: Casablanca, Morocco' },
    formHeading: { ar: 'ارسل لنا رسالة', fr: 'Envoyez-nous un message', en: 'Send us a message' },
    placeholderName: { ar: 'اسمك', fr: 'Votre nom', en: 'Your name' },
    placeholderEmail: { ar: 'البريد الإلكتروني', fr: 'Votre email', en: 'Your email' },
    placeholderMessage: { ar: 'رسالتك', fr: 'Votre message', en: 'Your message' },
    buttonSend: { ar: 'أرسل الرسالة', fr: 'Envoyer le message', en: 'Send message' },
  }
};

const languageElement = document.documentElement;
const savedLanguage = localStorage.getItem('siteLanguage') || 'ar';
const pageKey = document.body.dataset.page || 'home';

function getTranslation(key, lang) {
  const pageTranslations = translations[pageKey] || {};
  if (pageTranslations[key] && pageTranslations[key][lang]) {
    return pageTranslations[key][lang];
  }
  if (translations.common[key] && translations.common[key][lang]) {
    return translations.common[key][lang];
  }
  return '';
}

function updateTextElements(lang) {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const text = getTranslation(key, lang);
    if (text) {
      element.textContent = text;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    const text = getTranslation(key, lang);
    if (text) {
      element.placeholder = text;
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const key = element.dataset.i18nAlt;
    const text = getTranslation(key, lang);
    if (text) {
      element.alt = text;
    }
  });

  document.title = getTranslation('pageTitle', lang) || document.title;
}

function updateLanguageButtons(lang) {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.lang === lang);
  });
}

function applyLanguage(lang) {
  languageElement.lang = lang;
  languageElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  updateTextElements(lang);
  updateLanguageButtons(lang);
  localStorage.setItem('siteLanguage', lang);
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn').forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.lang);
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  applyLanguage(savedLanguage);
});
