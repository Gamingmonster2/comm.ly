/**
 * Organic-search article program for the comm.ly network.
 *
 * 6 articles per site = 3 Arabic-only + 3 English-only.
 * The two languages cover DIFFERENT topics (not translations) so we can see
 * which language and which long-tail angle brings real users to each tool.
 *
 * Every article targets a 4+ word, low-competition long-tail phrase inside its
 * own site's niche, is medium-length (three short sections), and has a unique
 * publication date spread across several weeks.
 *
 * All imagery is licensed under the Unsplash License: abstract art, mesh,
 * glass, concrete-like textures and mixed "tragedy" colours. No people, no
 * animals, no nature, no trees, no landscapes. The URLs are direct
 * images.unsplash.com files (the Unsplash page itself blocks automated access).
 */

const raw = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const IMAGES = {
  mesh: raw('1550684848-fac1c5b4e853'),      // dark abstract grid / mesh
  paint: raw('1541701494587-cb58502866ab'),  // multicoloured abstract painting
  bloom: raw('1557672172-298e090bd0f1'),     // soft abstract colour field
  mist: raw('1618005182384-a83a8bd57fbe'),   // abstract 3D glass-like mist
  stone: raw('1604871000636-074fa5117945'),  // concrete / stone abstract texture
  spectrum: raw('1579546929518-9e396f3cc809') // modern abstract gradient
};

export const ABSTRACT_IMAGE_IDS = Object.values(IMAGES).map((url) => new URL(url).pathname);

const A = (slug, lang, date, image, title, keyword, desc, intro, sections) =>
  ({ slug, lang, date, image, title, keyword, desc, intro, sections });
const S = (h, p) => ({ h, p: [p] });

/* ------------------------------------------------------------------ */
/* comm.ly — main brand: shortener, QR, analytics, custom domains       */
/* ------------------------------------------------------------------ */
const commly = [
  A('whatsapp-long-link-ar', 'ar', '2026-10-08', 'mesh',
    'طريقة اختصار رابط طويل لحملات واتساب',
    'اختصار رابط طويل لحملات واتساب',
    'حوّل روابطك الطويلة إلى روابط قصيرة مناسبة لرسائل واتساب، مع خطوات بسيطة ونصائح للمشاركة.',
    'الروابط الطويلة تملأ شاشة المحادثة وقد تُقطع تلقائياً في تطبيقات المراسلة. اختصارها يجعل رسالتك أنظف وأسهل للقراءة.',
    [
      S('ابدأ بالرابط الأصلي', 'انسخ الرابط الكامل من متصفحك وتأكد أنه يعمل قبل اختصاره. الصقه في أداة {host} واضغط إنشاء ليصبح جاهزاً للمشاركة خلال ثوانٍ.'),
      S('اكتب اسماً يدل على المحتوى', 'استخدم كلمة قصيرة مثل menu أو offer بدلاً من رمز عشوائي. الاسم الواضح يطمئن القارئ ويسهل تذكره عند العودة للرسالة لاحقاً.'),
      S('اختبر الرابط قبل الإرسال', 'افتح الرابط المختصر مرة على هاتفك، وتأكد من فتحه في المتصفح الصحيح. هذه الخطوة تمنع إرسال رابط خاطئ لمجموعة كاملة.')
    ]),
  A('email-newsletter-links-en', 'en', '2026-10-15', 'paint',
    'How to shorten links for email newsletters',
    'shorten links for email newsletters',
    'Keep newsletters clean by shortening long URLs before you send them, without losing clarity or trust.',
    'A newsletter full of long tracking URLs looks cluttered and can break across lines in email clients. Shorter links fix both problems.',
    [
      S('Shorten only the links you share', 'Copy each destination URL into {host} and create a short link. Keep the original handy so you can check the destination again before sending.'),
      S('Use readable custom endings', 'An ending such as /spring-offer tells the reader what to expect. Avoid random strings, which can look suspicious in an email inbox.'),
      S('Check every link in a test send', 'Send the newsletter to yourself first and open each short link. Catching one broken link now is easier than explaining it to your list later.')
    ]),
  A('weekly-click-stats-ar', 'ar', '2026-10-24', 'mist',
    'كيف تقرأ إحصاءات نقرات الروابط أسبوعياً',
    'قراءة إحصاءات نقرات الروابط',
    'مراجعة بسيطة لعدد النقرات ومصادرها كل أسبوع تكفي لتحسين مشاركاتك دون أدوات معقدة.',
    'إنشاء الرابط خطوة أولى، لكن متابعة ما يحدث بعد نشره هي ما يخبرك بما نجح فعلاً. خصص عشر دقائق كل أسبوع لمراجعة الأرقام.',
    [
      S('ابدأ بعدد النقرات', 'قارن عدد فتحات الرابط هذا الأسبوع بالأسبوع الماضي. الارتفاع المفاجئ يعني أن منشوراً معيناً يستحق تكراره، والانخفاض يعني تغيير التوقيت أو الكلمات.'),
      S('انظر إلى مصدر الزيارة', 'إذا كانت الروابط منشورة في أكثر من قناة، فإن معرفة المصدر تخبرك أي منصة تستحق وقتك. ركز على القناة التي تجلب نقرات حقيقية لا مجرد مشاهدات.'),
      S('لا تُغرق نفسك في البيانات', 'ثلاثة أرقام تكفي: النقرات، المصدر، والوقت. الباقي يمكن تأجيله حتى تكبر قائمتك وتحتاج تفاصيل أدق.')
    ]),
  A('track-short-url-clicks-en', 'en', '2026-11-03', 'stone',
    'Track short URL clicks without a dashboard overload',
    'track short url clicks without overload',
    'A simple weekly habit for reading click numbers and sources on your shortened links.',
    'Analytics tools can produce hundreds of numbers, but most people need only a few. A short weekly review is enough to make better decisions.',
    [
      S('Compare one week with the next', 'Look at total clicks first. If a link suddenly performs better, find the post or channel that drove it and repeat that approach.'),
      S('Check where visitors came from', 'The source field tells you which channel is worth your time. Double down on the one that sends engaged visitors, not just views.'),
      S('Keep the habit small', 'Ten minutes every Monday is more useful than a complex dashboard you never open. Simple numbers, checked often, beat perfect data checked rarely.')
    ]),
  A('custom-domain-short-links-ar', 'ar', '2026-11-12', 'spectrum',
    'اختيار نطاق مخصص لروابط علامتك التجارية',
    'اختيار نطاق مخصص لروابط العلامة',
    'دليل قصير لاختيار نطاق فرعي مختصر وواضح يظهر في كل رابط تنشره علامتك.',
    'النطاق المخصص هو أول ما يراه القارئ في رابطك. اختيار جيد يزيد الثقة، واختيار طويل أو غامض يدفع الناس لتجاهل الرابط.',
    [
      S('اجعله قصيراً وسهل النطق', 'كلما قلّت الحروف، زادت فرصة كتابته يدوياً أو تذكره. جرّب اسماً فرعياً من كلمة واحدة مرتبط بعلامتك بدلاً من عبارات طويلة.'),
      S('تجنّب الأرقام والشرطات الكثيرة', 'الرموز غير المألوفة تبدو كأنها روابط مزعجة. احتفظ بالنطاق بأحرف واضحة، واترك التفاصيل داخل مسار الرابط.'),
      S('ثبّت الاسم ولا تغيّره كثيراً', 'تغيير النطاق كل شهر يفقد جمهورك الثقة. اختر اسماً واحداً واستخدمه في كل القنوات لفترة كافية.')
    ]),
  A('branded-short-domain-en', 'en', '2026-11-19', 'paint',
    'Choose a branded short domain people will trust',
    'choose a branded short domain people trust',
    'What makes a custom short domain readable, memorable and safe-looking in shared links.',
    'Your custom domain appears at the start of every link you publish. It is a small piece of text that carries a lot of trust.',
    [
      S('Prefer short and pronounceable', 'A name people can say out loud is a name they can remember and retype. Keep it to one clear word when you can.'),
      S('Avoid confusing characters', 'Long numbers, extra dashes and odd spellings make a link look like spam. Clean letters are easier to scan on a phone.'),
      S('Be consistent across channels', 'Use the same domain in email, social posts and print. Repetition is what turns a domain into a recognisable brand signal.')
    ])
];

/* ------------------------------------------------------------------ */
/* 3.com.ly — QR generator                                             */
/* ------------------------------------------------------------------ */
const n3 = [
  A('restaurant-menu-qr-ar', 'ar', '2026-10-09', 'paint',
    'إنشاء رمز QR لقائمة مطعم بدون تطبيق',
    'إنشاء رمز QR لقائمة المطعم',
    'حوّل رابط القائمة إلى رمز يمكن مسحه من الطاولة، واطبعه بالحجم الصحيح.',
    'وضع رمز QR على الطاولة يغني عن توزيع قوائم ورقية، ويسمح لك بتحديث الأصناف دون إعادة الطباعة.',
    [
      S('ابدأ برابط القائمة', 'تأكد أن رابط القائمة يفتح على الهاتف قبل إنشاء الرمز. استخدم أداة QR في {host} لتحويل الرابط مباشرة إلى مربع قابل للمسح.'),
      S('اترك هامشاً أبيض', 'المساحة الفارغة حول الرمز جزء منه. لا تقصّ الحواف عند الطباعة، واجعل الحجم كبيراً بما يكفي لقراءته من مسافة الطاولة.'),
      S('اختبره من الطاولة', 'امسح الرمز بهاتفك من مكان الجلوس الفعلي، وليس من أمام الشاشة فقط. هذا يكشف مشاكل الإضاءة والانعكاس قبل طباعة مئات النسخ.')
    ]),
  A('restaurant-menu-qr-en', 'en', '2026-10-16', 'mesh',
    'Generate a QR code for a restaurant menu',
    'generate qr code for restaurant menu',
    'Turn your online menu link into a scannable code for tables without printing new menus.',
    'A QR code on the table gives guests the current menu on their own phone. The whole job takes a few minutes if you follow the right order.',
    [
      S('Start with a working menu link', 'Open the menu URL on a phone first. Once it loads correctly, paste it into the QR tool on {host} and download the code.'),
      S('Print at a scannable size', 'Leave a quiet margin around the square and avoid stretching it. A code that is too small for a phone camera defeats the purpose.'),
      S('Test from the actual table', 'Scan the printed version from where guests will sit. Lighting and glare change everything, so test the real environment before a large print run.')
    ]),
  A('qr-business-cards-ar', 'ar', '2026-10-27', 'stone',
    'طباعة رمز QR على بطاقات العمل',
    'طباعة رمز QR على بطاقات العمل',
    'الحجم والتباعد اللازمان لرمز QR يعمل فعلاً على بطاقة العمل.',
    'إضافة رمز QR إلى بطاقة العمل تحوّلها إلى مدخل لملفك أو موقعك، لكن الطباعة الخاطئة تجعل الرمز عديم الفائدة.',
    [
      S('حدد الوجهة أولاً', 'قرر ما سيفتحه الرمز: صفحة تعريف، ملف أعمال، أو صفحة روابط. أنشئ الرابط المختصر ثم حوّله إلى رمز عبر {host}.'),
      S('احسب المساحة قبل التصميم', 'اترك مربعاً فارغاً بحجم الرمز مع هامشه الأبيض. لا تضع الرمز فوق ألوان متدرجة أو صور مزدحمة.'),
      S('جرّب بطاقة مطبوعة', 'امسح النسخة الورقية النهائية بهاتفين مختلفين. اختلاف الكاميرات يكشف مشاكل لا تظهر على شاشة التصميم.')
    ]),
  A('business-card-qr-size-en', 'en', '2026-11-02', 'spectrum',
    'QR code size for printed business cards',
    'qr code size for printed business cards',
    'How much space a scannable QR needs on a card, and where to place it.',
    'A QR code on a business card is only useful if it scans on the first try. Size and contrast matter more than style.',
    [
      S('Reserve a real square', 'Give the code its own clear area with a white border. Squeezing it beside a logo or text lowers the scan rate sharply.'),
      S('Keep strong contrast', 'Dark modules on a light background are safest. Avoid printing the code over gradients or photographs.'),
      S('Scan the finished card', 'Test two different phones on the printed card. If both scan instantly, the layout is ready for the full print run.')
    ]),
  A('update-printed-qr-ar', 'ar', '2026-11-14', 'mist',
    'تحديث رابط رمز QR بعد طباعته',
    'تحديث رابط رمز QR المطبوع',
    'كيف تغيّر وجهة رمز QR دون إعادة طباعة الملصقات أو القوائم.',
    'طباعة الرمز مباشرة من رابط ثابت تسبب مشكلة عند تغيير الوجهة. الحل هو جعل الرمز يشير إلى رابط قصير تتحكم أنت فيه.',
    [
      S('أنشئ رابطاً وسيطاً', 'استخدم رابطاً مختصراً من {host} كوجهة للرمز. هذا الرابط هو ما يطبع على الملصق، ويمكن تعديل وجهته لاحقاً.'),
      S('غيّر الوجهة عند الحاجة', 'عند تحديث القائمة أو الصفحة، عدّل الرابط الوسيط بدلاً من إنشاء رمز جديد. الملصقات القديمة تستمر في العمل.'),
      S('احتفظ بسجل بسيط', 'دوّن أين طُبع كل رمز والوجهة الحالية. جدول صغير يمنع نسيان رمز ما بعد أشهر.')
    ]),
  A('change-printed-qr-destination-en', 'en', '2026-11-19', 'mesh',
    'Change a printed QR code destination later',
    'change a printed qr code destination',
    'Use a short link as a stable bridge so printed QR codes never go stale.',
    'Printed codes last longer than the pages they point to. A redirecting short link keeps them useful when content moves.',
    [
      S('Point the code at a short link', 'Create the short link first in {host}, then generate the QR from that short URL. The printed square never changes.'),
      S('Edit the destination, not the code', 'When the target page moves, update the short link destination. Every existing sticker and menu keeps working.'),
      S('Track the old codes', 'Keep a simple list of where each code was printed. It makes future updates fast and avoids broken campaigns.')
    ])
];

/* ------------------------------------------------------------------ */
/* 4.com.ly — UTM campaign builder                                     */
/* ------------------------------------------------------------------ */
const n4 = [
  A('instagram-utm-links-ar', 'ar', '2026-10-07', 'mist',
    'إضافة معلمات UTM لروابط إنستغرام',
    'إضافة معلمات UTM لروابط إنستغرام',
    'جهّز رابطاً بمعلمات تتبع قبل نشره في الحالة أو المنشور.',
    'النقرات من إنستغرام تظهر في التحليلات كمصدر عام ما لم تضف معلمات تتبع. دقائق قليلة تجعل التقارير أوضح.',
    [
      S('اختر اسماً للقناة', 'اكتب instagram في حقل المصدر واسم المنشور في حقل الحملة. البساطة هنا أهم من التفاصيل الكثيرة.'),
      S('ابنِ الرابط ثم اختصره', 'أنشئ الرابط بمعلماته عبر أداة UTM في {host}، ثم اختصر النتيجة. ستحصل على رابط قصير يحمل التتبع بداخله.'),
      S('لا تكرر المعلمات يدوياً', 'النسخ اليدوي يسبب أخطاء في القيم والترتيب. اعتمد الأداة لكل منشور حتى تبقى الأرقام قابلة للمقارنة.')
    ]),
  A('instagram-bio-utm-en', 'en', '2026-10-13', 'paint',
    'Build UTM links for your Instagram bio',
    'build utm links for instagram bio',
    'Add tracking to the links in your bio so you can tell which one earns clicks.',
    'A bio with several links is a small campaign of its own. UTM parameters tell you which line people actually tap.',
    [
      S('Name the source once', 'Use instagram as the source and bio as the medium. Keep the same names across every update so the numbers stay comparable.'),
      S('Give each link its own campaign', 'Label the newsletter signup differently from the shop link. Then you can see which promise works, not just how many clicks you got.'),
      S('Shorten the tracked URL', 'Build the tagged URL in {host}, then shorten it. A clean bio link is easier to read and copy.')
    ]),
  A('utm-campaign-traffic-ar', 'ar', '2026-10-25', 'spectrum',
    'تتبع مصدر الزيارات بحملات UTM',
    'تتبع مصدر الزيارات بحملات UTM',
    'نظام تسمية بسيط يجعل تقارير الزيارات مفهومة بعد أسابيع من تشغيل الحملات.',
    'معلمات UTM تعمل فقط إذا كتبتها بنفس الطريقة كل مرة. ضع قاعدة تسمية بسيطة قبل أول حملة.',
    [
      S('اختر ثلاثة حقول فقط', 'المصدر، والحملة، والمحتوى تكفي لمعظم المشاريع. إضافة حقول أكثر دون خطة تنتج تقارير يصعب قراءتها.'),
      S('استخدم أحرفاً صغيرة بلا مسافات', 'اكتب spring_offer بدلاً من Spring Offer. الاتساق في الكتابة يمنع ظهور نفس الحملة كصفين مختلفين في التقرير.'),
      S('راجع الأرقام أسبوعياً', 'انظر إلى الحملات التي جلبت زيارات فعلية، لا إلى الأكثر ظهوراً. ثم خصص وقتك للقنوات التي تحقق نقرات.')
    ]),
  A('name-utm-campaigns-en', 'en', '2026-10-31', 'bloom',
    'Name UTM campaigns so reports still make sense',
    'name utm campaigns so reports make sense',
    'A simple naming convention that keeps your analytics readable months later.',
    'UTM data is only as good as the names you choose. A messy convention turns a useful report into a list of guesses.',
    [
      S('Pick three fields and stop there', 'Source, campaign and content cover most needs. Extra fields without a plan create noise instead of insight.'),
      S('Use lowercase and underscores', 'Write spring_offer, not Spring Offer. Consistent spelling stops one campaign from appearing twice in your reports.'),
      S('Review weekly, not daily', 'A weekly look at campaign clicks is enough to adjust your plan. Daily numbers fluctuate too much to guide decisions.')
    ]),
  A('email-utm-tracking-ar', 'ar', '2026-11-11', 'mesh',
    'تتبع نقرات نشرات البريد بحملات UTM',
    'تتبع نقرات نشرات البريد',
    'طريقة عملية لتمييز روابط النشرة في التحليلات ومعرفة أي قسم يلفت الانتباه.',
    'إرسال النشرة دون تتبع يجعل كل النقرات تظهر كمصدر بريد عام. معلمات بسيطة تخبرك أي رابط استحق النقر.',
    [
      S('سمّ النشرة وتاريخها', 'اجعل اسم الحملة newsletter_2026_11 مثلاً. التاريخ داخل الاسم يغني عن مذكرة خارجية عند مراجعة الشهر التالي.'),
      S('ميّز كل رابط بمحتوى مختلف', 'استخدم حقل المحتوى للدلالة على قسم النشرة. ستعرف إن كان العنوان أم العرض هو ما جذب القارئ.'),
      S('اختصر بعد إضافة المعلمات', 'ابنِ الرابط في أداة UTM على {host} ثم اختصره. يبقى التتبع كاملاً والرابط أنيقاً داخل الرسالة.')
    ]),
  A('email-utm-tracking-en', 'en', '2026-11-17', 'stone',
    'Track email newsletter clicks with UTM links',
    'track email newsletter clicks with utm',
    'Tag newsletter links clearly, then shorten them for a clean email.',
    'Without tags, every click from your newsletter looks the same in analytics. A few fields separate the sections for you.',
    [
      S('Put the issue date in the campaign', 'A name like newsletter_2026_11 tells you which send performed well without opening a separate spreadsheet.'),
      S('Use the content field for each link', 'Mark the hero story and the offer differently. You will learn which part of the email earned the click.'),
      S('Shorten after tagging', 'Build the tagged URL in {host}, then shorten it. Tracking stays intact and the email stays readable.')
    ])
];

/* ------------------------------------------------------------------ */
/* 6.com.ly — bulk shortening for teams                                */
/* ------------------------------------------------------------------ */
const n6 = [
  A('bulk-shorten-hundreds-ar', 'ar', '2026-10-11', 'mesh',
    'اختصار مئات الروابط دفعة واحدة',
    'اختصار مئات الروابط دفعة واحدة',
    'كيف تجهّز قائمة روابط وتختصرها في خطوة واحدة بدل تكرار العمل مئات المرات.',
    'إدخال الروابط واحداً تلو الآخر يستهلك ساعات عند تجهيز حملة أو كتالوج. الأداة الجماعية تنجز العمل في دقيقة.',
    [
      S('جهّز القائمة أولاً', 'اجمع الروابط في ملف نصي سطر لكل رابط، وتأكد من عدم وجود مسافات زائدة. القائمة النظيفة تمنع أخطاء الاستيراد.'),
      S('الصق واضغط مرة واحدة', 'الصق القائمة في أداة الاختصار الجماعي على {host} وابدأ العملية. ستحصل على جدول يجمع الرابط القصير بجانب الأصلي.'),
      S('راجع النتائج قبل النشر', 'افتح عينة عشوائية من الروابط الناتجة. تأكد أن الترتيب لم يختلط وأن كل رابط يفتح الوجهة الصحيحة.')
    ]),
  A('bulk-shorten-links-once-en', 'en', '2026-10-19', 'stone',
    'Shorten hundreds of links at once',
    'shorten hundreds of links at once',
    'Prepare a clean list and turn it into short links in one pass.',
    'Repeating the same shortening step hundreds of times is wasted effort. A bulk tool turns the whole list into a table in one go.',
    [
      S('Clean the list first', 'Put one URL per line and remove blank lines or extra spaces. A tidy input prevents most import errors.'),
      S('Run the batch once', 'Paste the list into the bulk tool on {host} and start. Each short link appears next to its original URL.'),
      S('Spot-check the output', 'Open a few random results before publishing. Confirm the order stayed intact and every destination still loads.')
    ]),
  A('team-link-spreadsheet-ar', 'ar', '2026-10-29', 'bloom',
    'تنظيم روابط الفريق في جدول واحد',
    'تنظيم روابط الفريق في جدول واحد',
    'طريقة بسيطة لحفظ الروابط المختصرة وأصحابها ووجهاتها في مرجع مشترك.',
    'عندما ينشئ كل عضو في الفريق روابطه الخاصة، يصبح العثور على رابط قديم مهمة صعبة. جدول واحد يحل المشكلة.',
    [
      S('اجعل لكل رابط صاحباً', 'أضف عموداً لاسم الشخص أو الحملة. عند توقف حملة ما، تعرف فوراً أي الروابط تحتاج مراجعة.'),
      S('استخدم التصدير الجماعي', 'بعد إنشاء الدفعة على {host}، صدّر النتائج إلى ملف جدول. احتفظ بالرابط الأصلي والقصير في نفس الصف.'),
      S('راجع الجدول شهرياً', 'احذف الروابط المنتهية وحدّث الوجهات القديمة. مراجعة قصيرة تمنع تراكم روابط مكسورة.')
    ]),
  A('csv-links-bulk-shortener-en', 'en', '2026-11-05', 'paint',
    'Import CSV links into a bulk shortener',
    'import csv links into a bulk shortener',
    'Get a spreadsheet of URLs ready for a clean bulk import and export.',
    'A CSV file is the easiest way to move a large link list between tools. A little preparation avoids a confused import.',
    [
      S('Keep one URL per row', 'Put the destination in a single column and remove header rows from the text you paste. Simple columns import more reliably.'),
      S('Check for duplicates', 'Duplicate rows create duplicate short links. Remove them before running the batch on {host} to keep the table clean.'),
      S('Export the results back', 'Save the output with both URLs side by side. The file becomes your shared record for the whole campaign.')
    ]),
  A('csv-link-export-ar', 'ar', '2026-11-15', 'mist',
    'استيراد روابط CSV وتصديرها بعد الاختصار',
    'استيراد روابط CSV وتصديرها',
    'خطوات قصيرة لتحويل ملف CSV إلى روابط مختصرة ثم حفظ النتيجة بصيغة جدول.',
    'ملفات CSV هي لغة مشتركة بين أدوات التسويق. معرفة ترتيب الخطوات توفر وقتاً كبيراً عند التعامل مع مئات الصفوف.',
    [
      S('نظّف الأعمدة قبل الرفع', 'تأكد أن عمود الوجهة لا يحتوي على عناوين بريد أو قيم فارغة. استخدم الأداة الجماعية في {host} لقراءة القائمة.'),
      S('أنشئ الدفعة دفعة واحدة', 'لا تكرر العملية لكل عشرين سطراً. دفعة واحدة تعطي ترتيباً ثابتاً يسهل مطابقته مع ملفك الأصلي.'),
      S('احفظ الملف الناتج', 'صدّر الجدول الذي يضم الرابط القصير بجانب الأصلي، واحتفظ به كمرجع للفريق.')
    ]),
  A('share-bulk-links-team-en', 'en', '2026-11-20', 'spectrum',
    'Share bulk shortened links with your team',
    'share bulk shortened links with your team',
    'A handoff routine that keeps campaigns organised when many people use the same links.',
    'Creating links in bulk is fast; keeping the team in sync is the slower part. A short handoff routine fixes that.',
    [
      S('Export one shared table', 'After the batch on {host}, export the results and place the file in one shared folder. Everyone works from the same version.'),
      S('Add a short note per group', 'Mark which campaign or market each group belongs to. Names take seconds to add and save long explanations later.'),
      S('Set a weekly owner', 'Let one person check new links each week. Rotating the role keeps the table accurate without adding a full-time job.')
    ])
];

/* ------------------------------------------------------------------ */
/* 7.com.ly — developer API playground                                 */
/* ------------------------------------------------------------------ */
const n7 = [
  A('api-shortening-in-app-ar', 'ar', '2026-10-10', 'mesh',
    'استخدام API اختصار الروابط داخل تطبيقك',
    'استخدام API اختصار الروابط تطبيقك',
    'ما تحتاج معرفته لإرسال أول طلب اختصار من تطبيقك وقراءة النتيجة.',
    'بدلاً من فتح الموقع يدوياً، يمكن لتطبيقك إنشاء روابط مختصرة تلقائياً عبر واجهة REST بسيطة.',
    [
      S('جهّز مفتاح الوصول', 'أنشئ مفتاح API من حسابك ثم جرّب الطلب في ملعب API على {host}. ابدأ ببيئة تجريبية قبل ربط التطبيق الحقيقي.'),
      S('أرسل الرابط بصيغة صحيحة', 'ضع الوجهة في حقل URL داخل جسم الطلب، واستخدم طريقة POST. تأكد من ترويسة المحتوى قبل إرسال أول طلب.'),
      S('تعامل مع النتيجة والأخطاء', 'احفظ الرابط القصير من الاستجابة، واعرض رسالة واضحة إذا فشل الطلب. لا تفترض أن كل طلب سينجح من أول مرة.')
    ]),
  A('test-api-before-integration-en', 'en', '2026-10-17', 'bloom',
    'Test a link shortener API before integration',
    'test link shortener api before integration',
    'Use a playground to learn the request shape and error responses before writing code.',
    'Integrating an API blind means discovering its quirks inside your production code. A playground lets you make those mistakes safely.',
    [
      S('Start with one request', 'Open the API playground on {host} and send a single URL. Look at the response shape before you write any parsing code.'),
      S('Try the failure cases', 'Send an empty destination and a malformed URL. Knowing the error codes now saves debugging time later.'),
      S('Copy the working example', 'Keep the exact request that worked as a reference. It becomes the template for your first integration.')
    ]),
  A('api-key-testing-ar', 'ar', '2026-10-28', 'paint',
    'إنشاء مفتاح API لتجربة الاختصار',
    'إنشاء مفتاح API لتجربة الاختصار',
    'خطوات آمنة لإنشاء مفتاح اختبار وتخزينه بعيداً عن الكود.',
    'مفتاح API هو بيانات دخول لتطبيقك. إنشاؤه سهل، لكن حمايته تتطلب قراراً بسيطاً من البداية.',
    [
      S('أنشئ مفتاحاً للتجربة أولاً', 'استخدم المفتاح التجريبي في ملعب {host} فقط. لا تضع نفس المفتاح في تطبيق منشور للجمهور.'),
      S('لا تكتب المفتاح داخل الكود', 'احفظه في متغير بيئة أو لوحة إعدادات آمنة. الكود المنشور في مستودع عام ينسى أصحابه إزالة المفاتيح منه أحياناً.'),
      S('استبدل المفتاح عند الانتهاء', 'بعد التجربة، أنشئ مفتاحاً جديداً للإنتاج وألغِ القديم. مفاتيح الاختبار لا يجب أن تعيش طويلاً.')
    ]),
  A('api-rate-limits-app-en', 'en', '2026-11-04', 'mesh',
    'Handle API rate limits in your app',
    'handle api rate limits in your app',
    'What to do when a shortener API answers with too many requests.',
    'Rate limits are normal, not a failure. An app that expects them will keep working when traffic spikes.',
    [
      S('Read the limit response', 'When the API replies with a 429 status, stop sending requests for a moment. The response usually tells you when to retry.'),
      S('Add a simple retry', 'Wait, then try again once or twice. Avoid an endless loop, which can get your key blocked completely.'),
      S('Cache what you can', 'If you shorten the same URL repeatedly, store the result locally. Fewer requests means fewer chances to hit the limit.')
    ]),
  A('api-error-responses-ar', 'ar', '2026-11-13', 'stone',
    'قراءة استجابات API للأخطاء',
    'قراءة استجابات API للأخطاء',
    'كيف تفهم رموز الأخطاء الشائعة وتحوّلها إلى رسائل مفيدة للمستخدم.',
    'الاستجابة غير الناجحة تحمل معلومات أكثر من مجرد كلمة فشل. قراءة رمز الحالة وحقل الخطأ توفر وقتاً طويلاً.',
    [
      S('ابدأ برمز الحالة', '400 يعني أن الطلب نفسه خاطئ، و401 أن المفتاح غير صالح، و429 أنك أسرع من المسموح. لكل رمز سبب مختلف.'),
      S('اقرأ حقل الخطأ', 'الرسالة داخل الاستجابة تخبرك بالحقل الناقص أو الصيغة الخاطئة. سجّلها في سجلات التطبيق أثناء التطوير.'),
      S('ترجمها للمستخدم', 'لا تعرض رمز الحالة الخام للجمهور. اكتب جملة قصيرة تشرح ما حدث وتقترح خطوة تالية.')
    ]),
  A('webhook-events-links-en', 'en', '2026-11-18', 'spectrum',
    'Read webhook events for shortened links',
    'read webhook events for shortened links',
    'Use webhooks to react to link activity instead of polling the API all day.',
    'Polling asks the API the same question every minute. A webhook tells your app when something actually happened.',
    [
      S('Point the webhook at your endpoint', 'Register a public URL in the API settings on {host}. Send a test event to confirm your server receives it.'),
      S('Verify before trusting', 'Check the signature on each event so only real requests are accepted. Ignore duplicates, which can happen during retries.'),
      S('Keep processing short', 'Save the event quickly and handle the heavy work in the background. Fast responses keep the webhook healthy.')
    ])
];

/* ------------------------------------------------------------------ */
/* 8.com.ly — link checker and URL expander                            */
/* ------------------------------------------------------------------ */
const n8 = [
  A('check-short-link-ar', 'ar', '2026-10-12', 'spectrum',
    'فحص رابط مختصر قبل فتحه',
    'فحص رابط مختصر قبل فتحه',
    'تعرّف على وجهة الرابط القصير قبل أن تفتحه على هاتفك أو جهاز العمل.',
    'الروابط القصيرة تخفي وجهتها، وهذا مفيد للمشاركة لكنه مزعج عند تلقي رابط من مصدر غير متوقع. الفحص خطوة وقائية بسيطة.',
    [
      S('الصق الرابط في أداة الفحص', 'استخدم فاحص الروابط في {host} لعرض الوجهة النهائية قبل النقر. لا تحتاج لتسجيل أو تطبيق إضافي.'),
      S('اقرأ النطاق بتمهّل', 'انظر إلى اسم النطاق الأساسي وليس فقط الكلمات الظاهرة في الرسالة. التشابه في الحروف يُستخدم أحياناً للخداع.'),
      S('قرر بعد الفحص', 'إن كانت الوجهة متوقعة، افتح الرابط بثقة. وإن بدت غريبة، احذف الرسالة ولا تشاركها مع الآخرين.')
    ]),
  A('check-short-link-redirect-en', 'en', '2026-10-20', 'mist',
    'Check where a short link redirects first',
    'check where a short link redirects first',
    'See the final destination of a short URL before you open it on your device.',
    'Short links hide their destination by design. That is handy for sharing and inconvenient when a stranger sends you one.',
    [
      S('Paste before you tap', 'Put the URL into the checker on {host} and read the resolved destination. No account and no extra software needed.'),
      S('Read the domain carefully', 'Look at the base domain, not the friendly words around it. Lookalike spelling is a common trick.'),
      S('Then decide', 'If the destination matches the context, open it. If it does not, delete the message instead of forwarding it.')
    ]),
  A('expand-short-url-ar', 'ar', '2026-10-30', 'paint',
    'معرفة وجهة رابط قصير دون فتحه',
    'معرفة وجهة رابط قصير',
    'خطوة واحدة تكشف الرابط الطويل المخفي خلف أي رابط مختصر.',
    'أحياناً تريد أن تعرف أين يذهب الرابط لأسباب تنظيمية أو للتحقق من مصدره. التوسيط يتم دون زيارة الصفحة نفسها.',
    [
      S('انسخ الرابط كما هو', 'انسخ النص الكامل بما فيه البادئة. الصقه في أداة التوسيع على {host} لتحصل على الوجهة.'),
      S('تحقق من سلسلة التحويلات', 'بعض الروابط تمر بأكثر من تحويل قبل الوصول للصفحة النهائية. اقرأ النتيجة الأخيرة وليس الوسيطة فقط.'),
      S('احفظ الوجهة إن احتجتها', 'أنشئ رابطاً مختصراً جديداً إذا أردت مشاركة الوجهة بشكل أنظف، مع الاحتفاظ بالأصل للمرجعية.')
    ]),
  A('expand-url-before-clicking-en', 'en', '2026-11-06', 'mesh',
    'Expand a shortened URL before clicking it',
    'expand shortened url before clicking it',
    'Resolve a short link to its final URL without loading the destination page.',
    'Expanding a link is different from visiting it. You get the destination address without running anything on the target site.',
    [
      S('Copy the full short URL', 'Include the scheme and the whole code, then paste it into the expander on {host}. The long destination appears immediately.'),
      S('Follow the chain to the end', 'Some links redirect more than once. Read the last address in the chain, which is where you would actually land.'),
      S('Decide with the full picture', 'A known destination is safe to open. An unexpected one is a good reason to stop.')
    ]),
  A('suspicious-message-links-ar', 'ar', '2026-11-16', 'bloom',
    'التحقق من روابط الرسائل المشبوهة',
    'التحقق من روابط الرسائل المشبوهة',
    'علامات سريعة تساعدك على الحكم على رابط وصل في رسالة غير متوقعة.',
    'الرسائل المفاجئة التي تحتوي على رابط قصير تستحق دقائق من الفحص قبل أي نقرة. هذه عادات بسيطة تقلل المخاطر.',
    [
      S('اسأل نفسك عن المصدر', 'هل تتوقع رسالة من هذا الشخص؟ هل الوقت مناسب؟ غياب السياق وحده سبب كافٍ للتوقف قبل الفتح.'),
      S('افحص الوجهة أولاً', 'أداة الفحص في {host} تعرض الرابط النهائي. قارنه بالموقع الذي تتوقعه، ولا تكتفِ بالكلمات داخل الرسالة.'),
      S('لا تعطِ بيانات بعد الفتح', 'حتى لو بدت الصفحة مألوفة، لا تدخل كلمة مرور أو بيانات بنكية جاءتك عبر رابط رسالة.')
    ]),
  A('spot-suspicious-message-links-en', 'en', '2026-11-21', 'stone',
    'Spot suspicious links in direct messages',
    'spot suspicious links in direct messages',
    'A quick checklist for strange short links that arrive without context.',
    'An unexpected message with a short link deserves a pause. You do not need special tools to notice most warning signs.',
    [
      S('Question the context', 'Were you expecting a message from this person at this time? Missing context alone is a good reason to slow down.'),
      S('Reveal the destination', 'Use the checker on {host} to see the final URL. Compare the domain with the site you expected to visit.'),
      S('Never hand over credentials', 'Even a familiar-looking page can be fake. Do not type a password or card details reached through a message link.')
    ])
];

/* ------------------------------------------------------------------ */
/* 9.com.ly — link-in-bio page builder                                 */
/* ------------------------------------------------------------------ */
const n9 = [
  A('instagram-bio-page-ar', 'ar', '2026-10-06', 'stone',
    'إنشاء صفحة روابط للإنستغرام',
    'إنشاء صفحة روابط للإنستغرام',
    'اجمع كل روابطك المهمة في صفحة واحدة تضعها في الحالة.',
    'حقل واحد في الحالة لا يكفي لكل ما تريد مشاركته. صفحة الروابط تحل المشكلة وتضع كل شيء في مكان واحد.',
    [
      S('اختر أهم الروابط أولاً', 'ابدأ بثلاثة أو أربعة روابط فقط: الموقع، النشرة، وأحدث عمل. القائمة القصيرة تحصل على نقرات أكثر من القائمة الطويلة.'),
      S('اجمعها في صفحة واحدة', 'أنشئ صفحتك في {host}، واكتب اسماً ووصفاً قصيرين. أضف كل رابط بعنوان واضح يشرح ما سيجده القارئ.'),
      S('ضع الرابط في الحالة', 'انسخ رابط الصفحة وضعه في حقل الحالة. اختبره من حساب آخر للتأكد من ظهوره بشكل صحيح.')
    ]),
  A('build-link-in-bio-free-en', 'en', '2026-10-14', 'paint',
    'Build a link in bio page for free',
    'build a link in bio page for free',
    'Put your most important links on one small page without paying for a tool.',
    'Your profile gives you one link slot. A simple bio page turns that slot into a small directory of everything you share.',
    [
      S('Start with a short list', 'Pick three or four links that matter right now. A focused page earns more clicks than a long list of forgotten projects.'),
      S('Write labels, not URLs', 'Use descriptive titles for each row. Visitors should know what they get before they tap.'),
      S('Test from another account', 'Open the published page from a different profile. Check that the layout and links look right on a phone.')
    ]),
  A('bio-links-order-ar', 'ar', '2026-10-26', 'spectrum',
    'ترتيب روابط صفحة البايو',
    'ترتيب روابط صفحة البايو',
    'كيف تختار ترتيب الروابط داخل الصفحة ليزيد عدد النقرات المفيدة.',
    'ترتيب الروابط ليس ترفاً بصرياً؛ فأول رابط يحصل على معظم الانتباه. ضع الأهم في الأعلى دائماً.',
    [
      S('ابدأ بما تريد نشره', 'العرض الحالي أو أحدث مقال يستحق المركز الأول. استخدم أداة {host} لترتيب الروابط بسهولة عند تغيير الأولويات.'),
      S('اجمع الروابط المتشابهة', 'ضع روابط التواصل معاً، وروابط العمل معاً. التجميع يسهل المسح البصري ويقلل التشتت.'),
      S('راجع الترتيب أسبوعياً', 'إذا لم يحصل رابط على نقرات، انقله للأسفل أو احذفه. الصفحة الجيدة تتغير مع جمهورك.')
    ]),
  A('bio-page-colors-en', 'en', '2026-11-01', 'mesh',
    'Choose colours for your bio page',
    'choose colours for your bio page',
    'A simple colour rule that keeps your link page readable and on-brand.',
    'Colour is the fastest way to make a bio page feel intentional. It is also the fastest way to make links hard to read.',
    [
      S('Start with one dark background', 'A single dark canvas makes bright link cards stand out. Most builders, including {host}, offer ready themes to start from.'),
      S('Use one accent colour', 'Pick one colour for buttons and titles. More than one accent turns the page into a rainbow with no hierarchy.'),
      S('Check contrast on a phone', 'View the page outdoors if you can. Text that looks fine on a laptop may disappear in daylight.')
    ]),
  A('bio-custom-domain-ar', 'ar', '2026-11-10', 'bloom',
    'ربط نطاق مخصص بصفحة الروابط',
    'ربط نطاق مخصص بصفحة الروابط',
    'لماذا يستحق رابط البايو نطاقاً خاصاً، وما الذي يجب مراجعته قبل التفعيل.',
    'رابط مثل links.yourname.com يبدو أكثر احترافية من رابط طويل مكوّن من أرقام وحروف عشوائية.',
    [
      S('اختر اسماً قصيراً', 'استخدم كلمة links أو go مع اسمك أو اسم علامتك. الاسم القصير أسهل في الكتابة والطباعة على البطاقات.'),
      S('فعّل النطاق في إعدادات الصفحة', 'أضف النطاق من لوحة {host} واتبع خطوات التفعيل. تأكد من إعدادات DNS قبل مشاركة الرابط الجديد.'),
      S('حدّث كل الأماكن القديمة', 'استبدل الرابط القديم في الحالات والتوقيعات والمواقع الأخرى. احتفظ بالقديم فترة قصيرة كتحويل احتياطي.')
    ]),
  A('custom-domain-bio-page-en', 'en', '2026-11-19', 'mist',
    'Custom domain for your link in bio page',
    'custom domain for your link in bio page',
    'Make your bio page easier to remember with a short branded address.',
    'A branded address on your bio page is a small detail that travels everywhere your name goes.',
    [
      S('Choose a short prefix', 'links or go plus your name works well. Keep it short enough to fit a business card or a profile field.'),
      S('Activate it in the builder', 'Add the domain in the page settings on {host} and follow the setup steps. Check DNS before you announce the new address.'),
      S('Update old mentions', 'Replace the old URL in profiles, email signatures and printed material. Keep the old link active briefly as a fallback.')
    ])
];

const BY_SITE = { commly, n3, n4, n6, n7, n8, n9 };

function fill(text, site) {
  return String(text)
    .replaceAll('{host}', site.host)
    .replaceAll('{tool}', site.tool?.ar || site.tool?.en || site.host)
    .replaceAll('{toolEn}', typeof site.tool === 'string' ? site.tool : (site.tool?.en || site.host));
}

export function articlesFor(site) {
  const source = BY_SITE[site.id] || commly;
  return source.map((article) => {
    const keyword = fill(article.keyword, site);
    const tool = fill('{tool}', site);
    const toolEn = fill('{toolEn}', site);
    const recap = article.lang === 'ar'
      ? S('خلاصة سريعة', `الخطوات السابقة تكفي للبدء مع «${keyword}». طبّقها مرة واحدة على رابط حقيقي باستخدام أداة ${tool} في ${site.host}، ثم كررها. ستتحول العملية إلى عادة بسيطة توفر وقتك وتجعل مشاركاتك أوضح.`)
      : S('Quick recap', `The steps above are enough to get started with ${keyword}. Apply them once to a real link using the ${toolEn} on ${site.host}, then repeat. The process quickly becomes a simple habit that saves time and makes your sharing clearer.`);
    return {
      ...article,
      key: `article:${article.slug}`,
      image: IMAGES[article.image] || IMAGES.mesh,
      title: fill(article.title, site),
      keyword,
      description: fill(article.desc, site),
      intro: fill(article.intro, site),
      sections: [
        ...article.sections.map((s) => ({ h: fill(s.h, site), p: s.p.map((x) => fill(x, site)) })),
        recap
      ],
      imageAlt: article.lang === 'ar'
        ? `رسم تجريدي لمقال: ${article.title}`
        : `Abstract illustration for: ${article.title}`
    };
  });
}

export const IMAGE_CREDIT = 'Abstract artwork via Unsplash (free license)';
