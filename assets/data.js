/* Content for the site. Edit titles here; every string has an Arabic (ar) and English (en) version. */
window.SITE = {
  whatsapp: '971566193324',
  waMsg: { ar: 'مرحبا أحمد، شفت موقعك وعندي فكرة فيلم:', en: 'Hi Ahmed, I saw your site and I have a film idea:' },
  instagram: 'https://www.instagram.com/ahmed_nagy.20/',

  email: 'nagy49055@gmail.com',

  /* numbers from the CV */
  stats: [
    { n: '150', p: '+', ar: 'فيديو من التصوير للتسليم', en: 'videos, shoot to delivery' },
    { n: '1M', p: '+', ar: 'مشاهدة على المنصات', en: 'views across platforms' },
    { n: '5', p: '+', ar: 'سنين خبرة', en: 'years behind the camera' },
    { n: '3', p: '', ar: 'دول: مصر وتركيا والإمارات', en: 'countries: Egypt, Türkiye, UAE' }
  ],

  clients: ['Sharjah TV', 'inDrive Türkiye', 'Al-Futtaim', 'Ajman Municipality', 'Fujairah Media Forum', 'Sharjah Research, Technology & Innovation Park', 'Ajman Businesswomen Council', 'Emirates Pride Perfume', 'Kayan School', 'NNC UAE', 'UFO Company', 'Maraya', 'TTP Player Development', 'El Mashhad'],

  /* experience, newest first */
  roles: [
    { y: '2025 –', ar: 'صانع محتوى بالذكاء الاصطناعي', en: 'AI content creator', par: 'فريلانس، الإمارات', pen: 'Freelance, UAE', dar: 'فيديوهات AI لشركة الفطيم اتعرضت على الشاشات الرئيسية في فعالياتها، وإعلان لمجلس سيدات أعمال عجمان.', den: 'AI films for Al-Futtaim shown on the main screens at its corporate events, and an ad for the Ajman Businesswomen Council.' },
    { y: '2025 – 2026', ar: 'مدير تصوير', en: 'Director of photography', par: 'UFO Company، الإمارات', pen: 'UFO Company, UAE', dar: 'تصوير إنتاجات تجارية وترويجية، ومشاركة في إنتاج برنامج إذاعي من 8 حلقات على منصة مرايا.', den: 'Cinematography for corporate and promo productions, and co-producing an 8-episode radio show on Maraya.' },
    { y: '2024 –', ar: 'مصوّر', en: 'Videographer', par: 'تلفزيون الشارقة والشارقة الرياضية والإذاعة', pen: 'Sharjah TV, Sharjah Sports & Radio', dar: 'تغطية فعاليات للسوشيال ميديا، وحملة تفاعلية تخطت 100 ألف مشاهدة، وحملة الموسم الكروي.', den: 'Event coverage for social media, an interactive campaign past 100K views, and the football season promo.' },
    { y: '2025', ar: 'مخرج فيديو', en: 'Video director', par: 'inDrive، تركيا', pen: 'inDrive, Türkiye', dar: 'إخراج ريلز لحملة على مستوى تركيا، وإدارة فريق إنتاج من 10 أشخاص.', den: 'Directed Reels for a national campaign and led a 10-person production team.' },
    { y: '2020 –', ar: 'مصوّر ومونتير فريلانس', en: 'Freelance videographer and editor', par: 'مصر، تركيا، الإمارات', pen: 'Egypt, Türkiye, UAE', dar: 'أكتر من 150 فيديو تجاري ووثائقي وسوشيال، من الفكرة والتصوير للمونتاج والتلوين والتسليم.', den: '150+ commercial, documentary and social videos, from concept and shoot to edit, grade and delivery.' }
  ],

  awards: [
    { y: '2024', ar: 'البداية', en: 'The Beginning', dar: 'أفضل فيلم قصير ضد التدخين، من جمعية Sarıay.', den: 'Best Anti-Smoking Short Film, Sarıay Derneği.' },
    { y: '2025', ar: 'أوهام الواقع', en: 'Illusions of Reality', dar: 'فيلم التخرج، وأعلى مشروع تقييمًا في البرنامج.', den: 'Graduation film, the highest-rated project in the programme.' },
    { y: '2022 – 2025', ar: 'بكالوريوس راديو وسينما وتلفزيون', en: 'B.A. Radio, Cinema and Television', dar: 'جامعة إستينيه، إسطنبول، بتقدير امتياز.', den: 'Istinye University, Istanbul, graduated with excellence.' }
  ],

  cats: [
    { k: 'all', ar: 'الكل', en: 'All' },
    { k: 'films', ar: 'أفلام', en: 'Films' },
    { k: 'brands', ar: 'براندات', en: 'Brands' },
    { k: 'events', ar: 'فعاليات وتراث', en: 'Events and heritage' },
    { k: 'sports', ar: 'رياضة', en: 'Sports' }
  ],

  /* wide: true for 16:9 films. featured: shown as the big banner. */
  work: [
    { id: 'flag', cat: 'events', big: true, dur: '0:25', ar: 'يوم العلم', en: 'Flag Day', rar: 'فيلم وطني', ren: 'National film', dar: 'أحدث شغلي: فيلم يوم العلم، متصوّر بالكامل بدقة 4K.', den: 'My latest work: the Flag Day film, shot entirely in 4K.' },
    { id: 'illusions', cat: 'films', wide: true, featured: true, dur: '7:19', ar: 'أوهام الواقع', en: 'Illusions of Reality', rar: 'فيلم قصير', ren: 'Short film', dar: 'مدينة تتكرر، وطبيب يكتشف إن مريضه مش حالة عادية.', den: 'A city that keeps repeating, and a doctor who finds his patient is no ordinary case.' },
    { id: 'alqara', cat: 'films', wide: true, dur: '0:39', ar: 'القارة', en: 'Alqara', rar: 'إعلان فيلم وثائقي', ren: 'Documentary trailer' },
    { id: 'workshop', cat: 'events', wide: true, dur: '1:11', ar: 'ورشة فنية', en: 'Art workshop', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'falcon', cat: 'events', dur: '1:50', ar: 'الصقّارة', en: 'Falconry', rar: 'فيلم تراثي', ren: 'Heritage film' },
    { id: 'runner', cat: 'sports', dur: '1:26', ar: 'حكاية عدّاء', en: 'A runner’s story', rar: 'فيلم رياضي', ren: 'Sports film' },
    { id: 'grounds', cat: 'brands', dur: '0:55', ar: 'ذا غراوندز', en: 'The Grounds', rar: 'ريل عقاري', ren: 'Real estate reel' },
    { id: 'qand', cat: 'brands', dur: '1:06', ar: 'قند QAND', en: 'QAND chocolate', rar: 'فيلم منتج', ren: 'Product film' },
    { id: 'uaeday', cat: 'events', dur: '1:10', ar: 'عيد الاتحاد', en: 'UAE National Day', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'horses', cat: 'events', dur: '1:46', ar: 'موكب الخيل', en: 'The horse parade', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'venice', cat: 'brands', dur: '1:18', ar: 'فينيسيا', en: 'Venice', rar: 'ريل سفر', ren: 'Travel reel' },
    { id: 'interview', cat: 'events', dur: '1:19', ar: 'لقاء تلفزيوني', en: 'TV interview', rar: 'تقرير', ren: 'News feature' },
    { id: 'omani', cat: 'events', dur: '1:11', ar: 'الزي العماني', en: 'Omani dress', rar: 'فيلم تراثي', ren: 'Heritage film' },
    { id: 'ramadan', cat: 'events', dur: '1:21', ar: 'رمضان في الفرجان', en: 'Ramadan in the Freej', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'mica', cat: 'sports', dur: '0:51', ar: 'أكاديمية برشلونة', en: 'Barça Academy', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'umrah', cat: 'events', dur: '1:21', ar: 'رحلة العمرة', en: 'Umrah journey', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'ttp3', cat: 'sports', dur: '0:32', ar: 'TTP في الضباب', en: 'TTP in the fog', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'nursery', cat: 'events', dur: '1:12', ar: 'يوم في الحضانة', en: 'A day at the nursery', rar: 'فيلم فعالية', ren: 'Event film' },
    { id: 'ttp2', cat: 'sports', dur: '0:32', ar: 'TTP القوة والمرونة', en: 'TTP strength', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'wave2', cat: 'sports', dur: '0:20', ar: 'TTP على الشاطئ', en: 'TTP beach session', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'ttp', cat: 'sports', dur: '0:33', ar: 'TTP تدريب داخلي', en: 'TTP indoor session', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'fitness', cat: 'sports', dur: '0:33', ar: 'برنامج لياقة', en: 'Fitness programme', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'wave4', cat: 'sports', dur: '0:25', ar: 'TTP الملعب', en: 'TTP on the pitch', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'ttp1', cat: 'sports', dur: '0:17', ar: 'TTP السرعة', en: 'TTP speed', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'week2', cat: 'sports', dur: '0:20', ar: 'TTP الأسبوع الثاني', en: 'TTP week two', rar: 'ريل رياضي', ren: 'Sports reel' },
    { id: 'wave3', cat: 'sports', dur: '0:11', ar: 'TTP تمارين الرمل', en: 'TTP sand drills', rar: 'ريل رياضي', ren: 'Sports reel' }
  ],

  ai: [
    { id: 'ai_v2_villa_sunset', ar: 'فيلا وقت الغروب', en: 'Villa at sunset' },
    { id: 'ai_fpv1_dive_community', ar: 'درون FPV فوق الكوميونيتي', en: 'FPV dive over the community' },
    { id: 'ai_v1_townhouse_sunrise', ar: 'تاون هاوس مع الشروق', en: 'Townhouse at sunrise' },
    { id: 'ai_fpv3_villa_pullup', ar: 'وصول للفيلا', en: 'Arriving at the villa' },
    { id: 'ai_v3_garden_night', ar: 'الحديقة بالليل', en: 'The garden at night' },
    { id: 'ai_fpv2_street_race', ar: 'جولة في الشوارع', en: 'Through the streets' },
    { id: 'ai_v4_community_dusk', ar: 'الكوميونيتي مع المغرب', en: 'The community at dusk' },
    { id: 'ai_fpv_family', ar: 'عيلة في البيت الجديد', en: 'A family at home' },
    { id: 'ai_fpv_villa', ar: 'لفة حول الفيلا', en: 'Around the villa' }
  ],

  photos: ['ph_n7','ph_01744','ph_n21','ph_01984','ph_n53','ph_01196','ph_n38','ph_ramadan','ph_n46','ph_02148','ph_n16','ph_01816','ph_n54','ph_01187','ph_n9','ph_trainer','ph_n44','ph_02052','ph_n26','ph_01138','ph_n50','ph_01726','ph_n36','ph_01814','ph_n52','ph_02146','ph_01962','ph_01090'],

  faq: [
    { qa: 'تشتغل في أي مدن؟', qe: 'Where do you work?', aa: 'في الإمارات والسعودية. لو مشروعك في مكان تاني، ابعت التفاصيل ونشوف.', ae: 'Across the UAE and Saudi Arabia. If your project is somewhere else, send the details and we will see.' },
    { qa: 'الفيلم بيكلف كام؟', qe: 'How much does a film cost?', aa: 'السعر بيعتمد على مدة التصوير، وعدد المواقع، وعدد النسخ النهائية. ابعت الفكرة وتوصلك تسعيرة واضحة قبل أي التزام.', ae: 'It depends on shoot length, number of locations and how many final versions you need. Send the idea and you get a clear quote before you commit to anything.' },
    { qa: 'التسليم بياخد قد إيه؟', qe: 'How long until delivery?', aa: 'ريل واحد عادة بيخلص خلال أيام من التصوير. المشاريع الأكبر بنتفق على جدولها من الأول.', ae: 'A single reel is usually ready within days of the shoot. Bigger projects get a schedule we agree on at the start.' },
    { qa: 'تقدر تعدّل على فيديو أنا مصوّره؟', qe: 'Can you edit footage I already shot?', aa: 'أيوه. ابعت عيّنة من اللقطات وأقولك نقدر نطلع منها إيه.', ae: 'Yes. Send a sample of the footage and I will tell you what we can make from it.' },
    { qa: 'بتسلّم بمقاسات مختلفة؟', qe: 'Do you deliver in different formats?', aa: 'أيوه: طولي للريلز وتيك توك، عرضي ليوتيوب والشاشات، ومربع لو احتجت.', ae: 'Yes: vertical for Reels and TikTok, horizontal for YouTube and screens, and square if you need it.' },
    { qa: 'فيه ترجمة على الفيديو؟', qe: 'Do you add subtitles?', aa: 'أيوه، عربي أو إنجليزي أو الاتنين، بتصميم يناسب البراند.', ae: 'Yes, Arabic, English or both, styled to fit your brand.' },
    { qa: 'يعني إيه فيديو بالذكاء الاصطناعي؟', qe: 'What do you mean by AI video?', aa: 'مشاهد وإعلانات بتتعمل بأدوات الذكاء الاصطناعي بدل التصوير، زي لقطات الدرون والفلل اللي فوق، أو بتنضاف لفيلم متصوّر.', ae: 'Scenes and ads made with AI tools instead of a camera, like the drone and villa shots above, or added to a filmed piece.' },
    { qa: 'لازم أكون عارف كل التفاصيل قبل ما أكلمك؟', qe: 'Do I need a full brief before I message?', aa: 'لأ. كفاية تقولّي الفكرة وفين هينزل الفيديو، وأنا أسألك الباقي.', ae: 'No. Tell me the idea and where the video will be posted, and I will ask you the rest.' }
  ],

  tagline: {
    ar: ['كل','لقطة','ليها','سبب،','وكل','ثانية','لازم','تخلّي','اللي','بيتفرج','يكمّل.'],
    en: ['Every','shot','has','a','reason,','and','every','second','has','to','earn','the','next.']
  }
};
