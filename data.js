const defaultProperties = [
  {id:1,name:"مزرعة الياسمين الريفية",city:"عمّان",type:"مزرعة",price:110,oldPrice:135,guests:6,rating:4.8,pool:true,offer:true,featured:true,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"],description:"مزرعة هادئة قريبة من عمّان مع مسبح خاص وحديقة واسعة، مناسبة للعائلات الصغيرة والتجمعات الهادئة.",amenities:["مسبح خاص","شواء","جلسات خارجية","مطبخ مجهز","واي فاي"],area:"420 م²",location:"ناحية مرج الحمام - عمّان",categoryTags:["عائلي","هدوء","اقتصادي"]},
  {id:2,name:"شاليه الكورنيش الأزرق",city:"العقبة",type:"شاليه",price:145,oldPrice:null,guests:4,rating:4.7,pool:true,offer:false,featured:true,image:"https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80"],description:"شاليه بإطلالة بحرية وقرب من الواجهة البحرية، مناسب لعطلة هادئة لشخصين أو أربعة أشخاص.",amenities:["مسبح","قرب البحر","واي فاي","مكيف","مطبخ"],area:"210 م²",location:"شارع الكورنيش - العقبة",categoryTags:["بحر","أزواج","عطلة قصيرة"]},
  {id:3,name:"فيلا النخيل الفاخرة",city:"البحر الميت",type:"فيلا",price:260,oldPrice:295,guests:10,rating:4.9,pool:true,offer:true,featured:true,image:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"],description:"فيلا واسعة مع مسبح وإطلالة رائعة، ممتازة للمناسبات العائلية والاجتماعات الخاصة.",amenities:["مسبح كبير","3 غرف نوم","جلسة سطح","شواء","إطلالة"],area:"670 م²",location:"منطقة الفنادق - البحر الميت",categoryTags:["فخامة","مناسبات","خصوصية"]},
  {id:4,name:"شقة اللويبدة ستاي",city:"عمّان",type:"شقة فندقية",price:60,oldPrice:null,guests:2,rating:4.6,pool:false,offer:false,featured:false,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"],description:"شقة أنيقة في قلب عمّان، مناسبة لرحلات العمل والإقامة القصيرة.",amenities:["واي فاي","مطبخ صغير","قريبة من الخدمات","تسجيل ذاتي"],area:"85 م²",location:"اللويبدة - عمّان",categoryTags:["أعمال","مدينة","اقتصادي"]},
  {id:5,name:"مزرعة الوادي الأخضر",city:"مادبا",type:"مزرعة",price:125,oldPrice:null,guests:8,rating:4.7,pool:true,offer:false,featured:false,image:"https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"],description:"مزرعة واسعة بجلسات خارجية وألعاب أطفال ومساحات عشبية مريحة.",amenities:["مسبح","ألعاب أطفال","جلسات خارجية","شواء","موقف سيارات"],area:"510 م²",location:"مادبا الغربية",categoryTags:["عائلة","أطفال","يوم كامل"]},
  {id:6,name:"شاليه الصنوبر",city:"إربد",type:"شاليه",price:88,oldPrice:98,guests:5,rating:4.5,pool:false,offer:true,featured:false,image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80"],description:"شاليه مريح في منطقة هادئة، مناسب للباحثين عن الاسترخاء بسعر مناسب.",amenities:["حديقة","واي فاي","مطبخ","جلسة نار"],area:"190 م²",location:"إربد الشمالية",categoryTags:["هدوء","طبيعة","اقتصادي"]},
  {id:7,name:"فيلا أمواج العقبة",city:"العقبة",type:"فيلا",price:320,oldPrice:350,guests:12,rating:4.9,pool:true,offer:true,featured:true,image:"https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80"],description:"فيلا فاخرة بإطلالة بحرية وتجهيزات راقية ومساحات مثالية للمجموعات الكبيرة.",amenities:["مسبح فاخر","قرب البحر","4 غرف","شواء","سينما منزلية"],area:"740 م²",location:"الشاطئ الجنوبي - العقبة",categoryTags:["فخامة","بحر","مناسبات"]},
  {id:8,name:"شقة البوليفارد بريميوم",city:"عمّان",type:"شقة فندقية",price:78,oldPrice:null,guests:3,rating:4.7,pool:false,offer:false,featured:false,image:"https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80"],description:"شقة حديثة في منطقة البوليفارد، مناسبة للإقامة القصيرة مع وصول سريع للمطاعم والخدمات.",amenities:["واي فاي","مصعد","تكييف","مطبخ","موقع مركزي"],area:"92 م²",location:"العبدلي - عمّان",categoryTags:["مدينة","أعمال","موقع ممتاز"]},
  {id:9,name:"منتجع الهضبة الخاصة",city:"البحر الميت",type:"شاليه",price:175,oldPrice:199,guests:6,rating:4.8,pool:true,offer:true,featured:false,image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"],description:"شاليه أنيق بإطلالة مفتوحة مع مسبح خاص، ممتاز لعطلة مريحة بعيدًا عن الازدحام.",amenities:["مسبح","إطلالة بانورامية","مطبخ","جلسة خارجية","خدمة ذاتية"],area:"260 م²",location:"الهضاب الوسطى - البحر الميت",categoryTags:["استرخاء","إطلالة","أزواج"]},
  {id:10,name:"مزرعة الدار الريفية",city:"عمّان",type:"مزرعة",price:135,oldPrice:null,guests:9,rating:4.6,pool:true,offer:false,featured:false,image:"https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"],description:"مزرعة قريبة من عمّان، مناسبة للتجمعات اليومية مع مسبح وجلسات خارجية.",amenities:["مسبح","مجلس خارجي","شواء","حديقة","غرفة داخلية"],area:"470 م²",location:"شفا بدران - عمّان",categoryTags:["عائلة","أصدقاء","مناسبات بسيطة"]},
  {id:11,name:"شاليه تلال جرش",city:"جرش",type:"شاليه",price:108,oldPrice:122,guests:5,rating:4.7,pool:true,offer:true,featured:false,image:"https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"],description:"شاليه بإطلالة مرتفعة على الطبيعة، مناسب للراحة والخصوصية.",amenities:["مسبح","إطلالة جبلية","شواء","مطبخ","موقف سيارات"],area:"230 م²",location:"مرتفعات جرش",categoryTags:["طبيعة","هدوء","عائلة"]},
  {id:12,name:"فيلا الرحاب الملكية",city:"عمّان",type:"فيلا",price:290,oldPrice:330,guests:14,rating:4.9,pool:true,offer:true,featured:true,image:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"],description:"فيلا واسعة داخل عمّان بتشطيبات فاخرة وغرف متعددة ومسبح خاص.",amenities:["مسبح كبير","5 غرف","حوش واسع","شواء","جلسات داخلية"],area:"810 م²",location:"دابوق - عمّان",categoryTags:["فخامة","مجموعات كبيرة","مناسبات"]},
  {id:13,name:"مزرعة البانوراما",city:"السلط",type:"مزرعة",price:118,oldPrice:129,guests:7,rating:4.7,pool:true,offer:true,featured:false,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80"],description:"مزرعة بإطلالة مرتفعة في السلط مع جلسات غروب ومسبح خاص.",amenities:["إطلالة","مسبح","جلسة غروب","شواء","موقف سيارات"],area:"450 م²",location:"جبال السلط",categoryTags:["غروب","عائلة","إطلالة"]},
  {id:14,name:"شاليه جبال عجلون",city:"عجلون",type:"شاليه",price:95,oldPrice:null,guests:4,rating:4.5,pool:false,offer:false,featured:false,image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80"],description:"شاليه دافئ وسط الجبال، مناسب للهدوء والرحلات الشتوية.",amenities:["جلسة نار","حديقة","مطبخ","إطلالة جبلية"],area:"170 م²",location:"غابات عجلون",categoryTags:["شتاء","هدوء","أزواج"]},
  {id:15,name:"شقة وسط البلد التنفيذية",city:"عمّان",type:"شقة فندقية",price:72,oldPrice:82,guests:3,rating:4.4,pool:false,offer:true,featured:false,image:"https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"],description:"خيار عملي قريب من الأسواق والمطاعم ومناسب لرحلات المدينة السريعة.",amenities:["واي فاي","مطبخ","موقع مركزي","تسجيل ذاتي"],area:"79 م²",location:"وسط البلد - عمّان",categoryTags:["اقتصادي","مدينة","أعمال"]},
  {id:16,name:"منتجع الشروق",city:"مادبا",type:"فيلا",price:210,oldPrice:235,guests:9,rating:4.8,pool:true,offer:true,featured:false,image:"https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"],description:"منتجع خاص مناسب للتجمعات الراقية مع مسبح وصالة داخلية كبيرة.",amenities:["مسبح","صالة كبيرة","جلسات خارجية","شواء","غرفتان"],area:"590 م²",location:"مادبا الجنوبية",categoryTags:["مناسبات","فخامة","عائلة"]},
  {id:17,name:"شاليه الموج الأزرق",city:"العقبة",type:"شاليه",price:158,oldPrice:null,guests:5,rating:4.8,pool:true,offer:false,featured:false,image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80"],description:"شاليه قريب من الشاطئ مع جلسة خارجية ومسبح مناسب للعائلات الصغيرة.",amenities:["مسبح","قرب البحر","جلسة خارجية","مطبخ"],area:"240 م²",location:"العقبة الشمالية",categoryTags:["بحر","عائلة","صيف"]},
  {id:18,name:"مزرعة الزيتون الهادئة",city:"جرش",type:"مزرعة",price:115,oldPrice:128,guests:8,rating:4.6,pool:true,offer:true,featured:false,image:"https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",gallery:["https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=1200&q=80"],description:"مزرعة محاطة بأشجار الزيتون مع مسبح خاص ومساحة جيدة للتجمعات العائلية.",amenities:["مسبح","أشجار زيتون","شواء","جلسات خارجية"],area:"500 م²",location:"ريف جرش",categoryTags:["عائلة","هدوء","طبيعة"]}
];

const STORAGE = {
  favorites: 'tasha-favorites',
  bookings: 'tasha-bookings',
  role: 'tasha-role',
  ownerListings: 'tasha-owner-listings',
  ownerRequests: 'tasha-owner-requests'
};

function readStore(key, fallback){
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeStore(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function getOwnerListings(){ return readStore(STORAGE.ownerListings, []); }
function getProperties(){ return [...defaultProperties, ...getOwnerListings()]; }
function getPropertyById(id){ return getProperties().find(item => Number(item.id) === Number(id)); }
function getFavorites(){ return readStore(STORAGE.favorites, []); }
function toggleFavorite(id){
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  writeStore(STORAGE.favorites, next);
  return next;
}
function getBookings(){ return readStore(STORAGE.bookings, []); }
function saveBooking(booking){
  const bookings = getBookings();
  bookings.unshift({...booking, id: Date.now(), status:'pending', createdAt:new Date().toISOString()});
  writeStore(STORAGE.bookings, bookings);
}
function cancelBooking(id){
  const updated = getBookings().map(item => item.id === id ? {...item, status:'cancelled'} : item);
  writeStore(STORAGE.bookings, updated);
}
function setRole(role){ localStorage.setItem(STORAGE.role, role); }
function getRole(){ return localStorage.getItem(STORAGE.role) || 'guest'; }
function getOwnerRequests(){
  const stored = readStore(STORAGE.ownerRequests, null);
  if (stored) return stored;
  const seed = [
    {id:701, guest:'محمد الخطيب', propertyId:1, dates:'18 - 19 أبريل', amount:110, status:'pending'},
    {id:702, guest:'لينا الشريف', propertyId:3, dates:'25 - 26 أبريل', amount:260, status:'approved'},
    {id:703, guest:'أحمد الزعبي', propertyId:13, dates:'2 - 3 مايو', amount:118, status:'pending'}
  ];
  writeStore(STORAGE.ownerRequests, seed);
  return seed;
}
function updateOwnerRequestStatus(id,status){
  const next = getOwnerRequests().map(req => req.id===id? {...req,status}:req);
  writeStore(STORAGE.ownerRequests,next);
}
function addOwnerListing(listing){
  const existing = getOwnerListings();
  const payload = {
    ...listing,
    id: Date.now(),
    oldPrice: null,
    rating: 4.7,
    featured: false,
    gallery: [listing.image, listing.image],
    categoryTags: [listing.type, listing.city, listing.pool ? 'مسبح' : 'بدون مسبح']
  };
  existing.unshift(payload);
  writeStore(STORAGE.ownerListings, existing);
}
function formatCurrency(value){ return `${value} د.أ`; }
function nightsBetween(start, end){
  if (!start || !end) return 1;
  const s = new Date(start), e = new Date(end);
  const diff = Math.max(1, Math.ceil((e - s) / (1000 * 60 * 60 * 24)));
  return diff;
}
function parsePrompt(prompt){
  const normalized = prompt.replace(/أردني|دينار|دنانير|د\.أ/g,'').trim();
  const budgetMatch = normalized.match(/(\d+)/);
  const guestsMatch = normalized.match(/(\d+)\s*(?:اشخاص|أشخاص|شخص|ضيوف|ضيف)/i);
  const cities = ['عمّان','العقبة','البحر الميت','جرش','إربد','مادبا','السلط','عجلون'];
  const city = cities.find(c => normalized.includes(c)) || '';
  const keywords = {
    pool:'مسبح', family:'عائلة', birthday:'عيد', luxury:'فاخر', sea:'بحر', quiet:'هادئ', city:'مدينة'
  };
  return {
    budget: budgetMatch ? Number(budgetMatch[1]) : null,
    guests: guestsMatch ? Number(guestsMatch[1]) : null,
    city,
    pool: normalized.includes('مسبح'),
    family: normalized.includes('عائلة'),
    luxury: normalized.includes('فاخر') || normalized.includes('فخم'),
    quiet: normalized.includes('هادئ') || normalized.includes('خصوصية'),
    sea: normalized.includes('بحر') || normalized.includes('العقبة'),
    occasion: normalized.includes('عيد') || normalized.includes('مناسبة')
  };
}
function scoreProperty(property, intent){
  let score = 0;
  if (intent.budget !== null) score += property.price <= intent.budget ? 25 : Math.max(0, 15 - (property.price - intent.budget) / 8);
  if (intent.guests) score += property.guests >= intent.guests ? 18 : -10;
  if (intent.city) score += property.city === intent.city ? 18 : 0;
  if (intent.pool) score += property.pool ? 12 : -6;
  if (intent.family) score += property.categoryTags.includes('عائلة') ? 8 : 0;
  if (intent.luxury) score += ['فيلا'].includes(property.type) ? 10 : 0;
  if (intent.quiet) score += property.categoryTags.includes('هدوء') || property.categoryTags.includes('خصوصية') ? 10 : 0;
  if (intent.sea) score += ['العقبة','البحر الميت'].includes(property.city) ? 9 : 0;
  if (intent.occasion) score += property.categoryTags.includes('مناسبات') ? 10 : 0;
  score += property.rating * 2;
  if (property.offer) score += 4;
  return score;
}
function runAiRecommendation(prompt){
  const intent = parsePrompt(prompt);
  const list = getProperties()
    .map(property => ({property, score: scoreProperty(property, intent)}))
    .sort((a,b) => b.score - a.score)
    .slice(0,3)
    .map(item => item.property);

  if (!list.length) {
    return { title:'لم أجد خيارات كافية', summary:'جرّب تعديل الميزانية أو المدينة أو عدد الأشخاص.', matches:[] };
  }

  const summaryBits = [];
  if (intent.budget) summaryBits.push(`اعتمدت على ميزانية تقارب ${intent.budget} د.أ`);
  if (intent.city) summaryBits.push(`وركزت على مدينة ${intent.city}`);
  if (intent.guests) summaryBits.push(`مع مراعاة سعة لا تقل عن ${intent.guests} أشخاص`);
  if (intent.pool) summaryBits.push('مع تفضيل الأماكن التي تحتوي على مسبح');

  return {
    title:'أفضل التوصيات لك',
    summary: summaryBits.length ? summaryBits.join('، ') + '.' : 'تم اختيار أفضل 3 خيارات حسب الوصف العام والميزانية والسعة.',
    matches: list.map(property => ({
      id:property.id,
      name:property.name,
      city:property.city,
      price:property.price,
      reason:[
        property.price <= (intent.budget ?? property.price) ? 'ضمن الميزانية تقريبًا' : 'أعلى قليلًا من الميزانية لكنه يقدم قيمة جيدة',
        property.guests >= (intent.guests ?? 1) ? `يتسع لـ ${property.guests} أشخاص` : 'سعته محدودة',
        property.pool ? 'يوفر مسبحًا خاصًا' : 'بدون مسبح',
        `تقييمه ${property.rating}`
      ]
    }))
  };
}
