/* Editorial rules, 9 December 2026. Recommendations are test hypotheses, not guarantees. */
window.MAX_EDITORIAL=(()=>{
const sequence=[['Facebook','image'],['Instagram','image'],['TikTok','video'],['Pinterest','image'],['Facebook','image'],['Instagram','video'],['Pinterest','image'],['TikTok','image'],['Instagram','image'],['TikTok','video'],['Pinterest','image'],['Facebook','image'],['TikTok','video'],['Instagram','image'],['Pinterest','image'],['Facebook','video'],['Instagram','image'],['Facebook','image'],['Pinterest','image'],['TikTok','video']];
const types=['تعريف بالخدمة','مشكلة وحل','شرح عملي','خطوات مصوّرة','سؤال وجواب','عرض طريقة الطلب','دليل اختيار الباقة','تذكير بالشراء','نقطة تحقق مهمة','شرح وإجابة اعتراض'];
const platforms={Facebook:{time:'13:00',alt:'19:00',image:'1080×1350',video:'1080×1920',tags:3},Instagram:{time:'19:30',alt:'13:30',image:'1080×1350',video:'1080×1920',tags:5},TikTok:{time:'21:00',alt:'16:00',image:'1080×1920',video:'1080×1920',tags:4},Pinterest:{time:'15:00',alt:'10:30',image:'1000×1500',video:'1080×1920',tags:0}};
const schedule=i=>({platform:sequence[i%20][0],kind:sequence[i%20][1],angle:types[i%10]});
function tag(s){return String(s||'').trim().replace(/[^\p{L}\p{N}_]/gu,'_').replace(/_+/g,'_').replace(/^_|_$/g,'')}
const categories={'شحن الألعاب':['شحن_ألعاب','قيمرز_سوريا'],'الدردشة واللايف':['شحن_لايف','تطبيقات_الدردشة'],'البطاقات الرقمية':['بطاقات_رقمية','بطاقات_هدايا'],'الاشتراكات والرصيد':['خدمات_رقمية','اشتراكات_رقمية']};
const stage=i=>Math.floor(i/30);
function brief(i,m,d,platform,link,kind){
let s=d[0],tip=m.tip||'راجع شروط الخدمة والتوافق قبل الشراء',p=platforms[platform]||platforms.Facebook,q=schedule(i),a=i%10,st=stage(i),video=kind==='video',angle=q.angle;
let hooks=['بدك '+s+'؟ بلّش من هون.','قبل طلب '+s+'، انتبه لهالنقطة.','كيف تختار '+s+' بدون حيرة؟','طلب '+s+' بخطوات واضحة.','هل '+s+' مناسب لحسابك؟','شوف طريقة طلب '+s+' خطوة بخطوة.','أي خيار من '+s+' بيناسب احتياجك؟','إذا كنت عم تدور على '+s+'، احفظ هالدليل.','معلومة مهمة قبل شراء '+s+'.','عندك سؤال عن '+s+'؟ خلينا نوضّح.'];
let hook=hooks[a],lines=['راجع التفاصيل والباقات الحالية قبل الدفع.','تأكد من التوافق أولاً حتى ما تختار خدمة غير مناسبة.','افتح صفحة الخدمة، راجع المعلومات، ثم أكمل الطلب إذا ناسبتك.','راجع بيانات الطلب والقيمة المعروضة قبل التأكيد.','إذا عندك استفسار، اسأل الدعم الرسمي قبل الشراء.','تابع خطوات الطلب الفعلية وتحقق من السعر والمدة.','قارن الخيارات المعروضة حسب احتياجك، وليس الحجم وحده.','احفظ الرابط وارجع له عند حاجتك للخدمة.','لا تشارك رمز التحقق أو بيانات الدفع مع أي شخص.','تأكد من الشروط، واطلب فقط إذا كانت الخدمة مناسبة لحسابك.'];
let cta=['شوف الباقات المتاحة','تحقق من التفاصيل قبل الطلب','افتح صفحة الخدمة','راجع خيارات الشراء'][st],cat=m.category||'خدمات رقمية',tags=[tag(m.tag||s),...(categories[cat]||['خدمات_رقمية','شراء_رقمي']),'MaxCard','سوريا'].filter(Boolean);tags=[...new Set(tags)].slice(0,p.tags).map(t=>'#'+t).join(' ');
let keywords=[s,tip,cat,'Max Card','سوريا'].join('، '),body;
if(platform==='Pinterest')body=s+' | '+angle+' قبل الشراء\n'+tip+'. '+lines[a]+' دليل مختصر من Max Card للخدمات الرقمية. '+cta+' من الرابط المرفق.';
else if(platform==='Instagram')body=hook+'\n\n'+tip+'. '+lines[a]+'\n\n'+cta+' عبر رابط Max Card في البايو. إذا احتجت مساعدة، تواصل مع الدعم الرسمي.\n\n'+tags;
else if(platform==='TikTok')body=hook+'\n'+tip+'. '+cta+' من رابط Max Card في الملف الشخصي إن كان متاحاً.\n'+tags;
else body=hook+'\n\n'+tip+'. '+lines[a]+'\n'+cta+' من Max Card:\n'+link+'\n\n'+tags;
let headline=[s,'قبل شراء '+s,'طريقة طلب '+s,'خطوات '+s,'سؤال عن '+s,'دليل '+s,'اختيار '+s,'احفظ دليل '+s,'انتبه قبل الطلب','شرح '+s][a];
let onscreen=[headline,tip,cta];
let layout=['أيقونة الخدمة كبيرة في اليمين؛ عنوان واضح يسارها وCTA أسفلها.','بطاقتان: نقطة الخطأ المحتملة ونقطة التحقق الصحيحة.','لقطة شاشة أصلية مشروحة بسهم واحد.','ثلاث بطاقات مرقمة: فتح الخدمة، مراجعة التوافق، اختيار الباقة.','عنوان سؤال واضح ثم جواب مختصر في بطاقة زجاجية.','لقطة شاشة لصفحة الخدمة مع إخفاء البيانات الشخصية.','بطاقتا خيارات دون أرقام أسعار غير مؤكدة.','عنوان كبير ودعوة واحدة للعودة عند الحاجة.','بطاقة تنبيه هادئة مع نقطة تحقق واحدة.','دليل بصري بسيط مع دعوة للتواصل عند الحاجة.'][a];
let script=[['0–3 ث',hook,'عنوان الخدمة على الشاشة؛ لقطة أصلية واضحة.'],['3–9 ث','افتح صفحة '+s+' على Max Card.','سجّل شاشة الصفحة الحقيقية، وأخفِ بيانات الحساب.'],['9–19 ث',tip+'. '+lines[a],'أبرز موضع التحقق فقط دون وعود تنفيذ غير مثبتة.'],['19–26 ث',cta+' من Max Card.','أظهر الرابط أو عبارة رابط البايو بحسب المنصة.']];
let design=video?'تصوير عمودي '+p.video+'، مدة تجريبية 26 ثانية. تعليق صوتي عربي واضح وترجمة مكتوبة؛ أول 3 ثوانٍ للهوك؛ اترك فراغاً حول واجهة التطبيق. استخدم الصوت المملوك أو المرخّص، بلا علامة منصة أخرى.':'صمّم '+p.image+'، '+layout+' خلفية سوداء وبنفسجية هادئة ولمسة ذهبية، الشعار الأصلي أعلى اليسار إن كان متاحاً، ورابط max-card.store كعلامة مائية رفيعة أسفل المنتصف. حافظ على التباين ومساحة آمنة للنص؛ لا تضف أسعاراً أو شعارات أو شهادات غير متحققة.';
if(platform==='TikTok'&&!video)design+=' استخدم Photo Mode إن كان متاحاً، 2–3 بطاقات متتابعة من التصميم نفسه؛ لا تحولها إلى فيديو كي يبقى تصنيفها صورة.';
if(platform==='Pinterest')design+=' عنوان وصفي وكلمات بحث طبيعية، رابط الخدمة في خانة الوجهة.';
let policy=/USDT|Sham Cash/i.test(s)?'خدمة مالية: يلزم مراجعة ترخيص النشاط وأهلية العرض في بلد الجمهور وسياسات المنصة قبل أي ترويج. لا تنشر عند غياب الأهلية.':/IPTV|Netflix|Canva|CapCut|ChatGPT|Claude|VPN|Premium|Adobe|Disney|Spotify/i.test(s)?'تحقق من حقوق التوزيع والترخيص والتوافر الإقليمي؛ لا تعرض حسابات مشتركة غير مصرّح بها.':'تحقق من توفر الخدمة وحق بيعها والسعر، ولا تستخدم إثباتاً غير حقيقي.';
let platformRule=platform==='TikTok'?'فعّل الإفصاح عن المحتوى الترويجي، واستخدم موسيقى مرخصة تجارياً أو صوتك الأصلي.':platform==='Pinterest'?'أدخل عنوان Pin ووصفاً وكلمات بحث ورابط وجهة مطابقاً؛ راقب النقرات الخارجية والحفظ.':platform==='Instagram'?'استخدم 5 هاشتاغات مرتبطة كحد أقصى؛ راقب الوصول لغير المتابعين والحفظ ونقرات الرابط.':'استخدم محتوى أصلياً ونصاً مرتبطاً بالصورة؛ لا تكرر المنشور بشكل مزعج ولا تحشو الهاشتاغات.';
let objective=['زيارة صفحة الخدمة وطلب أول شراء','إزالة اعتراض وزيادة نسبة تحويل الزيارات','تحسين الطلبات الفعلية والربح لكل منشور','تحفيز العودة عند الحاجة والشراء المتكرر'][st];
return {caption:body,hashtags:platform==='Pinterest'?keywords:tags,link,format:video?(platform==='TikTok'?'فيديو TikTok':'Reel'):platform==='TikTok'?'Photo Mode':platform==='Pinterest'?'Pin صورة':a===3||a===6?'كاروسيل صور':'صورة ثابتة',time:p.time,creative:design,headline,onscreen,script:video?script:[],altText:'تصميم Max Card يوضح '+s+' و'+tip,policy,platformRule,objective,angle,kind,keywords,cta};
}
const research=[
['Meta — مركز أفضل الممارسات في Instagram','https://about.fb.com/news/2024/10/best-practices-education-hub-creators-instagram/','استخدم لوحة الاحتراف لتقييم الوصول والتفاعل وتخصيص المحتوى حسب حسابك.'],
['Instagram — تقليل الهاشتاغات (تغطية الإعلان، 18 ديسمبر 2025)','https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/','خمسة وسوم ذات صلة كحد أقصى، لا حشو.'],
['Meta — المحتوى الأصلي في Facebook، مارس 2026','https://about.fb.com/news/2026/03/rewarding-original-creators-on-facebook/','تسجيل وتصميم أصليان بدلاً من إعادة رفع محتوى الغير.'],
['Meta — مكافحة المحتوى المزعج','https://about.fb.com/news/2025/04/cracking-down-spammy-content-facebook/','لا تكرار مزعج ولا وصف أو وسوم غير مرتبطة.'],
['TikTok — إرشادات إبداع الفيديو (إعلانات؛ نستعير مبادئ الإنتاج فقط)','https://ads.tiktok.com/business/en/blog/creative-best-practices-top-performing-ads/','تصوير عمودي عالي الدقة وهوك وقصة ودعوة للإجراء. ليس دليلاً على مبيعات عضوية مضمونة.'],
['TikTok — الإفصاح عن المحتوى التجاري','https://support.tiktok.com/en/business-and-creator/creator-and-business-accounts/promoting-a-brand-product-or-service','فعّل الإفصاح عند ترويج نشاطك التجاري.'],
['TikTok — أهلية الأنشطة المنظمة','https://ads.tiktok.com/help/article/about-business-registration?lang=en','راجع أهلية النشاط التجاري قبل نشر أي خدمة مالية أو منظمة.'],
['Pinterest — بناء الجمهور والكلمات البحثية','https://business.pinterest.com/blog/how-to-build-audience-pinterest/','اكتب عنواناً ووصفاً وكلمات مرتبطة بالرابط؛ محتوى جديد بانتظام.'],
['Pinterest — القياس والأبعاد','https://business.pinterest.com/creative-best-practices/','استخدم 2:3 كمرجع تصميم للصور؛ راقب الأداء العضوي بشكل مستقل.'],
['Pinterest — أداء الدبابيس','https://help.pinterest.com/en/business/article/pin-performance-and-distribution','طابق الصورة والنص والوجهة، وراجع الحفظ والنقرات.'],
['Google Analytics — روابط الحملات','https://support.google.com/analytics/answer/10917952','UTM source/medium/campaign/content لتمييز المصدر والمنشور؛ يلزم إعداد القياس بالموقع.'],
['Buffer — دراسة التفاعل 2026','https://buffer.com/resources/state-of-social-media-engagement-2026/','بيانات واسعة لكنها ليست خاصة بمتجر سوري؛ نختبر المواعيد والصيغ وفق المبيعات.'],
['Buffer — مواعيد النشر 2026','https://buffer.com/resources/best-time-to-post-social-media/','الأوقات المقترحة فرضيات؛ اختبر مواعيد بديلة ثم اختر بحسب النقرات والمبيعات.'],
['DataReportal — سوريا 2027 (نوفمبر 2026)','https://datareportal.com/reports/digital-2027-syria','سياق السوق المحلي، وليس توقعاً لمبيعات المتجر.'],
['Max Card — سياسة الاستخدام','https://max-card.store/policy','أسماء وفئات عامة؛ لا تثبت توفر 120 منتجاً محدداً حالياً.']];
return {schedule,brief,platforms,research};
})();