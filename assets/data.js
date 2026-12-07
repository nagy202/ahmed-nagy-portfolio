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
    { id: 'flag', cat: 'events', big: true, dur: '0:25', ar: 'يوم العلم', en: 'Flag Day', rar: 'فيلم وطني', ren: 'National film', dar: 'فيلم يوم العلم لهيئة الشارقة للإذاعة والتلفزيون، متصوّر بالكامل بدقة 4K.', den: 'The Flag Day film for Sharjah Broadcasting Authority, shot entirely in 4K.' },
    { id: 'illusions', cat: 'films', wide: true, featured: true, dur: '7:19', ar: 'أوهام الواقع', en: 'Illusions of Reality', rar: 'فيلم قصير، مشروع التخرج', ren: 'Short film, graduation project', dar: 'شاب تايه بين بيوت مهجورة، وناس بتقول إن فيه شيخ عنده قدرات خارقة. فيلم فلسفي عن الذهان وفين بيخلص الواقع.', den: 'A young man drifting through abandoned houses while people speak of a sheikh with miraculous powers. A philosophical film about psychosis and where reality ends.' },
    { id: 'alqara', cat: 'films', wide: true, dur: '0:39', ar: 'القارة', en: 'Al Qara', rar: 'إعلان فيلم وثائقي', ren: 'Documentary trailer', dar: 'رحلة استكشاف جوّه ممرات الكهوف الضيقة، بإضاءة الكشافات بس.', den: 'An expedition through narrow cave passages, lit only by torches.' },
    { id: 'workshop', cat: 'events', wide: true, dur: '1:11', ar: 'ورشة فنون سجايا', en: 'Sajaya art workshop', rar: 'فيلم فعالية', ren: 'Event film', dar: 'ورشة رسم وفنون يدوية لمنتسبات سجايا في كلباء، مع لقاءات مع المشاركات.', den: 'A drawing and crafts workshop for Sajaya members in Kalba, with interviews with the participants.' },
    { id: 'falcon', cat: 'events', dur: '1:50', ar: 'تغطية الصقّارة', en: 'Falconry coverage', rar: 'تقرير تلفزيوني', ren: 'TV report', dar: 'تقرير لهيئة الشارقة للإذاعة والتلفزيون من فعالية نادي الشارقة للصقّارين ومجلس الشارقة الرياضي.', den: 'A Sharjah Broadcasting Authority report from the Sharjah Falconers Club and Sharjah Sports Council event.' },
    { id: 'runner', cat: 'sports', dur: '1:26', ar: 'سباق مصفوت', en: 'The Masfout run', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'ريل من سباق الجري في مصفوت، أفضل قرية سياحية في العالم، مع المتسابقين وعائلاتهم.', den: 'A reel from the run in Masfout, named the world’s best tourism village, with the runners and their families.' },
    { id: 'grounds', cat: 'brands', dur: '0:55', ar: 'ذا غراوندز من الدار', en: 'The Grounds by Aldar', rar: 'ريل عقاري', ren: 'Real estate reel', dar: 'ريل بيعرّف بمشروع ذا غراوندز في دبي: الموقع والفلل والتاون هاوس، مع لقطات AI.', den: 'A reel introducing The Grounds in Dubai: the location, villas and townhouses, with AI shots.' },
    { id: 'qand', cat: 'brands', dur: '1:06', ar: 'شوكولاتة قند', en: 'QAND chocolate', rar: 'فيلم منتج', ren: 'Product film', dar: 'لقطات قريبة لشوكولاتة قند وعلبها بإضاءة ناعمة.', den: 'Close-up product shots of QAND chocolates and their boxes in soft light.' },
    { id: 'uaeday', cat: 'events', dur: '1:10', ar: 'احتفال عيد الاتحاد', en: 'Eid Al Etihad celebration', rar: 'فيلم فعالية', ren: 'Event film', dar: 'يولة وحِرف وأكل شعبي وأجواء التراث في احتفال عيد الاتحاد.', den: 'Yowla dance, crafts, local food and heritage at an Eid Al Etihad celebration.' },
    { id: 'horses', cat: 'events', dur: '1:46', ar: 'مسيرة عيد الاتحاد', en: 'Eid Al Etihad parade', rar: 'تقرير تلفزيوني', ren: 'TV report', dar: 'موكب سيارات وخيل وأعلام في الشارع، مع لقاءات مع المشاركين.', den: 'A parade of cars, horses and flags through the streets, with interviews with the people taking part.' },
    { id: 'venice', cat: 'brands', dur: '1:18', ar: 'فينيسيا', en: 'Venice', rar: 'ريل سفر', ren: 'Travel reel', dar: 'جولة في شوارع وقنوات فينيسيا وركوب الجندول.', den: 'A walk through the streets and canals of Venice and a gondola ride.' },
    { id: 'interview', cat: 'events', dur: '1:19', ar: 'رالي السيارات الكلاسيكية', en: 'Classic car rally', rar: 'تقرير تلفزيوني', ren: 'TV report', dar: 'تغطية تجمع للسيارات الكلاسيكية عند حصن تراثي، مع لقاءات مع الملّاك.', den: 'Coverage of a classic car gathering at a heritage fort, with interviews with the owners.' },
    { id: 'omani', cat: 'events', dur: '1:11', ar: 'معرض بهاء عُمان', en: 'Baha’a Oman exhibition', rar: 'فيلم تراثي', ren: 'Heritage film', dar: 'جولة في معرض أزياء المرأة العمانية التقليدية مع المرشدة.', den: 'A guided tour of an exhibition of traditional Omani women’s dress.' },
    { id: 'ramadan', cat: 'events', dur: '1:21', ar: 'رمضان في الفرجان', en: 'Ramadan in the Freej', rar: 'فيلم فعالية', ren: 'Event film', dar: 'أمسية رمضانية في المسجد: تلاوة وإنشاد ومسابقات للأطفال.', den: 'A Ramadan evening at the mosque: recitation, nasheed and contests for children.' },
    { id: 'mica', cat: 'sports', dur: '0:51', ar: 'لاعب صغير في FitMate', en: 'A young player at FitMate', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'تمارين قوة ومرونة لطفل من أكاديمية برشلونة في صالة FitMate.', den: 'Strength and mobility work for a Barça Academy kid at the FitMate gym.' },
    { id: 'umrah', cat: 'events', dur: '1:21', ar: 'قافلة العمرة', en: 'The Umrah convoy', rar: 'تقرير تلفزيوني', ren: 'TV report', dar: 'لقاءات مع المعتمرين قبل وأثناء انطلاق الباصات في رحلة العمرة.', den: 'Interviews with pilgrims as the buses set off on the Umrah trip.' },
    { id: 'ttp3', cat: 'sports', dur: '0:32', ar: 'TTP تدريب القوة', en: 'TTP strength session', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'تمارين سرعة وقوة للاعبي TTP في الملعب المغطى.', den: 'Speed and strength drills for TTP players on the indoor pitch.' },
    { id: 'nursery', cat: 'events', dur: '1:12', ar: 'مدينة المهن للأطفال', en: 'Kids’ career city', rar: 'فيلم فعالية', ren: 'Event film', dar: 'أطفال بيجرّبوا مهن زي الدكتور والشرطة والبناء في مدينة مصغّرة.', den: 'Children trying out jobs like doctor, police officer and builder in a mini city.' },
    { id: 'ttp2', cat: 'sports', dur: '0:32', ar: 'TTP القوة واللياقة', en: 'TTP strength and conditioning', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'برنامج القوة واللياقة للاعبي TTP، من الإحماء للتمارين بالأحبال.', den: 'TTP’s strength and conditioning programme, from warm-ups to resistance-band work.' },
    { id: 'wave2', cat: 'sports', dur: '0:20', ar: 'معسكر TTP الشتوي', en: 'TTP winter camp', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'تدريبات على الشاطئ ولقاء مع المسؤولة عن معسكر الشتاء.', den: 'Beach training and a talk with the head of the winter camp.' },
    { id: 'ttp', cat: 'sports', dur: '0:33', ar: 'FitMate لياقة الأطفال', en: 'FitMate kids fitness', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'مدرّبة FitMate بتشرح برنامج الحركة والجري الأفضل للأطفال.', den: 'A FitMate coach explains the programme that helps kids move and run better.' },
    { id: 'wave4', cat: 'sports', dur: '0:25', ar: 'TTP مهارات في الملعب', en: 'TTP skills outdoors', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'تمارين مهارات وسرعة للاعبين الصغار في الملعب المفتوح.', den: 'Skill and speed drills for young players on the outdoor pitch.' },
    { id: 'ttp1', cat: 'sports', dur: '0:17', ar: 'TTP يوم تدريب', en: 'TTP training day', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'يوم تدريب في الملعب المغطى: كرة وإطالات وتمارين مقاومة.', den: 'A training day indoors: ball work, stretching and resistance drills.' },
    { id: 'week2', cat: 'sports', dur: '0:20', ar: 'TTP الأسبوع الثاني', en: 'TTP week two', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'الأسبوع التاني من البرنامج: تمرير وتسديد ومراوغة.', den: 'Week two of the programme: passing, shooting and dribbling.' },
    { id: 'wave3', cat: 'sports', dur: '0:11', ar: 'TTP تمارين الرمل', en: 'TTP sand drills', rar: 'ريل رياضي', ren: 'Sports reel', dar: 'تمارين كرة على رمل الشاطئ.', den: 'Ball drills on the beach sand.' }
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
