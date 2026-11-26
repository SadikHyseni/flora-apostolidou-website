/* =====================================================================
   FLORA APOSTOLIDOU — SITE LOGIC
   Sections: i18n · routing · home sections · gallery · services page ·
             booking (multi-service, 5 steps) · small UI helpers
   ===================================================================== */
(function () {
'use strict';
document.documentElement.classList.add('js');
const C = window.CONTENT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

/* ---------------- i18n ---------------- */
let lang = 'el';
const tx = o => (o && typeof o === 'object') ? (o[lang] ?? o.el) : o;

// English for the static page. Greek is read from the HTML itself.
const EN = {
  skip:'Skip to content', navLabel:'Main menu', menu:'Menu',
  'nav.home':'Home','nav.services':'Services','nav.work':'Our work','nav.about':'About','nav.reviews':'Reviews','nav.contact':'Contact',
  'cta.book':'Book now','cta.bookLong':'Book an appointment','cta.explore':'Explore services',
  'hero.eyebrow':'Nail & Beauty Studio · Athens','hero.title':'<span>Beauty is</span><span>in the</span><span><em>details.</em></span>',
  'hero.lead':'Discover exceptional nail and beauty treatments in a calm, elegant space. Expert care, attention to detail and results you’ll love.',
  'alt.hero':'White treatment chairs in front of the gold Flora Apostolidou logo','alt.room':'The bright studio with treatment chairs and manicure stations','alt.reception':'The studio reception',
  'reels.eyebrow':'Studio moments','reels.title':'See us <em>at work</em>','reels.more':'More on Instagram →','reels.play':'Play video','reels.pause':'Pause video','hero.tagSmall':'The studio',
  'facts.hours':'<b>Tue–Fri</b> 09–21 · <b>Sat</b> 09–17','facts.online':'Book online in <b>1 minute</b>',
  'svc.eyebrow':'Services & prices','svc.title':'Choose your <em>treatment</em>','svc.lead':'Transparent prices, no surprises. Pick as many treatments as you like and book them together in one visit.','svc.all':'All services with photos →',
  'alt.chairs':'Treatment chairs in front of the gold Flora Apostolidou logo',
  'about.quote':'“Every appointment is a moment just for you.”','about.eyebrow':'The studio','about.title':'A <em>calm</em> space, made for you',
  'about.p1':'In our studio in Agios Artemios, Flora and her team care for nails, brows and lashes in a bright space of white, wood and gold.',
  'about.p2':'We believe beauty lives in the details: the right shape, a clean finish and the time we give to every client.',
  'about.k1':'Precision','about.v1':'Clean, careful work on every nail.','about.k2':'Hygiene','about.v2':'Sterilised tools and a spotless space.','about.k3':'Time for you','about.v3':'No rushing. Your appointment is yours.',
  'gal.eyebrow':'Our work','gal.title':'Detail in <em>every</em> nail',
  'why.eyebrow':'Why us','why.title':'The difference is <em>in the care</em>',
  'why.t1':'Professional care','why.d1':'Every treatment is done with technique, patience and respect for your nails.',
  'why.t2':'Attention to detail','why.d2':'What our clients mention most: clean, careful work.',
  'why.t3':'Premium products','why.d3':'Professional products that last and protect.',
  'why.t4':'A spotless space','why.d4':'Sterilised tools and strict hygiene at every appointment.',
  'why.t5':'An experienced team','why.d5':'Flora, Argyro and Eva, rated 5.0 by their clients.',
  'why.t6':'A relaxing atmosphere','why.d6':'A bright, quiet space to unwind while we look after you.',
  'rev.eyebrow':'Reviews','rev.titleHidden':'What our clients say','rev.all':'All reviews','rev.note':'Rating and review count as shown on Treatwell (editable, not live data).',
  'contact.eyebrow':'Visit us','contact.title':'We look forward to <em>seeing you</em>','contact.directions':'Get directions','contact.hours':'Opening hours','contact.reach':'Contact',
  'band.title':'Time for <em>you</em>.','band.lead':'Choose your treatments, day and time. It takes less than a minute.',
  'sp.title':'The <em>treatment</em> menu','sp.lead':'Every price is shown. Tap “Book this service” and add as many others as you like to the same visit.',
  'foot.desc':'Nail & beauty studio in Agios Artemios. Manicure, pedicure, brows and lashes with attention to detail.','foot.nav':'Navigate','foot.services':'Services','foot.privacy':'Privacy policy','foot.terms':'Terms & conditions',
  'bk.booking':'Online booking','bk.s1':'Services','bk.s2':'Date','bk.s3':'Time','bk.s4':'Details','bk.s5':'Confirmation','bk.close':'Close booking','bk.summary':'Booking summary', close:'Close'
};
const EL = {};

// Dynamic strings
const D = {
  el: {
    min:'λεπτά', h:'ώ', from:'από', approx:'περίπου', priceAsk:'Τιμή κατόπιν επικοινωνίας', ask:'Ρωτήστε μας', popular:'Δημοφιλές',
    add:'Προσθήκη', added:'Προστέθηκε', bookThis:'Κλείστε αυτή την υπηρεσία', inBooking:'✓ Στην κράτηση · Συνέχεια', all:'Όλα',
    cats:{ manicure:'Μανικιούρ', nailart:'Nail art', pedicure:'Πεντικιούρ', beauty:'Ομορφιά', studio:'Studio' },
    galNote:'Οι φωτογραφίες με το μονόγραμμα FA είναι προσωρινές. Θα αντικατασταθούν με πραγματικές φωτογραφίες της δουλειάς μας.',
    ratingLine:n => `${n} κριτικές πελατών`, ratingShort:n => `${n} κριτικές`, ratingLong:(n,s) => `Από ${n} κριτικές στο ${s}.`,
    phoneMissing:'Τηλέφωνο: θα προστεθεί σύντομα', emailMissing:'Email: θα προστεθεί σύντομα', instagram:'Instagram', whatsapp:'WhatsApp', call:'Κλήση',
    demo:'Demo', demoReview:'Δείγμα · θα αντικατασταθεί',
    // booking
    s1t:'Επιλέξτε υπηρεσίες', s1s:'Μπορείτε να επιλέξετε περισσότερες από μία. Η τιμή και η διάρκεια υπολογίζονται αυτόματα.',
    s2t:'Επιλέξτε ημερομηνία', s2s:'Οι ημέρες με χρυσή τελεία έχουν διαθεσιμότητα.',
    s3t:'Επιλέξτε ώρα', s3s:d => `Διαθέσιμες ώρες για ${d}.`,
    s4t:'Τα στοιχεία σας', s4s:'Για να σας στείλουμε επιβεβαίωση και υπενθύμιση.',
    morning:'Πρωί', afternoon:'Απόγευμα', evening:'Βράδυ',
    noTimes:'Δεν υπάρχει ελεύθερη ώρα για τη συνολική διάρκεια αυτή την ημέρα. Δοκιμάστε άλλη ημέρα ή αφαιρέστε μια υπηρεσία.',
    available:'Διαθέσιμη', unavailable:'Μη διαθέσιμη', today:'Σήμερα',
    dows:['Δ','Τ','Τ','Π','Π','Σ','Κ'],
    months:['Ιανουάριος','Φεβρουάριος','Μάρτιος','Απρίλιος','Μάιος','Ιούνιος','Ιούλιος','Αύγουστος','Σεπτέμβριος','Οκτώβριος','Νοέμβριος','Δεκέμβριος'],
    monthsG:['Ιανουαρίου','Φεβρουαρίου','Μαρτίου','Απριλίου','Μαΐου','Ιουνίου','Ιουλίου','Αυγούστου','Σεπτεμβρίου','Οκτωβρίου','Νοεμβρίου','Δεκεμβρίου'],
    days:['Κυριακή','Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο'],
    yourBooking:'Η κράτησή σας', empty:'Δεν έχετε επιλέξει υπηρεσία ακόμα.', services:n => n === 1 ? '1 υπηρεσία' : `${n} υπηρεσίες`,
    total:'Σύνολο', duration:'Διάρκεια', remove:'Αφαίρεση', when:'Πότε', change:'Αλλαγή',
    back:'Πίσω', next:'Συνέχεια', confirmBtn:'Ολοκλήρωση κράτησης', confirmShort:'Κράτηση', sending:'Αποστολή…', showSum:'Σύνοψη',
    name:'Ονοματεπώνυμο', phone:'Κινητό', email:'Email', notes:'Σημειώσεις', optional:'(προαιρετικό)', notesPh:'π.χ. χρώμα, σχέδιο, αλλεργίες',
    consent:'Συμφωνώ με την <button type="button" class="link" data-legal="privacy" style="font-size:inherit;letter-spacing:0;text-transform:none">πολιτική απορρήτου</button> και την επεξεργασία των στοιχείων μου για την κράτηση.',
    errName:'Συμπληρώστε το ονοματεπώνυμό σας.', errPhone:'Συμπληρώστε ένα έγκυρο κινητό (10 ψηφία).', errEmail:'Συμπληρώστε ένα έγκυρο email.', errConsent:'Χρειάζεται η συγκατάθεσή σας.',
    demoAvail:'<b>Demo διαθεσιμότητα.</b> Οι ώρες εδώ είναι ενδεικτικές. Πραγματικές ώρες θα εμφανίζονται όταν συνδεθεί το σύστημα κρατήσεων.',
    cTitle:'Η κράτηση είναι έτοιμη', cTitleDemo:'Το αίτημα κράτησης ολοκληρώθηκε (demo)',
    cDemo:'<b>Δεν έχει σταλεί.</b> Αυτή είναι επίδειξη: για να γίνονται πραγματικές κρατήσεις χρειάζεται σύνδεση με τη βάση δεδομένων (ελεύθερες ώρες), το Stripe (προκαταβολή) και αποστολή email/SMS.',
    cMsg:n => `Ευχαριστούμε, ${n}! Μόλις συνδεθεί το σύστημα, θα λαμβάνετε επιβεβαίωση με email και SMS.`,
    cName:'Όνομα', cServices:'Υπηρεσίες', cDate:'Ημερομηνία', cTime:'Ώρα', cDur:'Συνολική διάρκεια', cPrice:'Συνολική τιμή', cStudio:'Studio',
    addCal:'Προσθήκη στο Google Calendar', newBooking:'Νέα κράτηση', done:'Κλείσιμο',
    timeCleared:'Η ώρα που είχατε επιλέξει δεν χωράει πλέον τη νέα διάρκεια. Επιλέξτε ξανά ώρα.',
    privacyT:'Πολιτική απορρήτου', termsT:'Όροι & προϋποθέσεις',
    privacy:['Πρόχειρο κείμενο για έλεγχο από την επιχείρηση πριν τη δημοσίευση.','Συλλέγουμε μόνο τα στοιχεία που χρειάζονται για την κράτησή σας (όνομα, τηλέφωνο, email, σημειώσεις) και τα χρησιμοποιούμε για την επιβεβαίωση και την υπενθύμιση του ραντεβού.','Δεν πουλάμε ούτε μοιραζόμαστε τα στοιχεία σας για διαφήμιση. Μπορείτε να ζητήσετε διόρθωση ή διαγραφή τους οποιαδήποτε στιγμή.'],
    terms:['Πρόχειρο κείμενο για έλεγχο από την επιχείρηση πριν τη δημοσίευση.','Οι τιμές είναι ενδεικτικές και επιβεβαιώνονται στο κατάστημα. Τιμές «από» εξαρτώνται από την επιλογή σας.','Ακυρώσεις ή αλλαγές γίνονται έως 24 ώρες πριν το ραντεβού.']
  },
  en: {
    min:'min', h:'h', from:'from', approx:'approx.', priceAsk:'Price on request', ask:'Ask us', popular:'Popular',
    add:'Add', added:'Added', bookThis:'Book this service', inBooking:'✓ In your booking · Continue', all:'All',
    cats:{ manicure:'Manicure', nailart:'Nail art', pedicure:'Pedicure', beauty:'Beauty', studio:'Studio' },
    galNote:'Photos marked with the FA monogram are temporary and will be replaced with real photos of our work.',
    ratingLine:n => `${n} client reviews`, ratingShort:n => `${n} reviews`, ratingLong:(n,s) => `From ${n} reviews on ${s}.`,
    phoneMissing:'Phone: coming soon', emailMissing:'Email: coming soon', instagram:'Instagram', whatsapp:'WhatsApp', call:'Call',
    demo:'Demo', demoReview:'Sample · to be replaced',
    s1t:'Choose your services', s1s:'Select as many as you like. Price and duration are calculated automatically.',
    s2t:'Choose a date', s2s:'Days with a gold dot have availability.',
    s3t:'Choose a time', s3s:d => `Available times for ${d}.`,
    s4t:'Your details', s4s:'So we can send your confirmation and reminder.',
    morning:'Morning', afternoon:'Afternoon', evening:'Evening',
    noTimes:'There’s no free time for the total duration on this day. Try another day or remove a service.',
    available:'Available', unavailable:'Unavailable', today:'Today',
    dows:['M','T','W','T','F','S','S'],
    months:['January','February','March','April','May','June','July','August','September','October','November','December'],
    monthsG:['January','February','March','April','May','June','July','August','September','October','November','December'],
    days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
    yourBooking:'Your booking', empty:'You haven’t chosen a service yet.', services:n => n === 1 ? '1 service' : `${n} services`,
    total:'Total', duration:'Duration', remove:'Remove', when:'When', change:'Change',
    back:'Back', next:'Continue', confirmBtn:'Complete booking', confirmShort:'Book', sending:'Sending…', showSum:'Summary',
    name:'Full name', phone:'Mobile', email:'Email', notes:'Notes', optional:'(optional)', notesPh:'e.g. colour, design, allergies',
    consent:'I agree to the <button type="button" class="link" data-legal="privacy" style="font-size:inherit;letter-spacing:0;text-transform:none">privacy policy</button> and to my details being used for this booking.',
    errName:'Please enter your full name.', errPhone:'Please enter a valid mobile number (10 digits).', errEmail:'Please enter a valid email.', errConsent:'Your consent is needed.',
    demoAvail:'<b>Demo availability.</b> These times are examples. Real times will show once the booking system is connected.',
    cTitle:'Your booking is ready', cTitleDemo:'Booking request completed (demo)',
    cDemo:'<b>Not sent.</b> This is a demonstration: real bookings need the database (free times), Stripe (deposit) and email/SMS sending to be connected.',
    cMsg:n => `Thank you, ${n}! Once the system is connected, you’ll receive confirmation by email and SMS.`,
    cName:'Name', cServices:'Services', cDate:'Date', cTime:'Time', cDur:'Total duration', cPrice:'Total price', cStudio:'Studio',
    addCal:'Add to Google Calendar', newBooking:'New booking', done:'Close',
    timeCleared:'Your chosen time no longer fits the new duration. Please choose a time again.',
    privacyT:'Privacy policy', termsT:'Terms & conditions',
    privacy:['Draft text for the business to review before publishing.','We collect only the details needed for your booking (name, phone, email, notes) and use them to confirm and remind you of your appointment.','We never sell or share your details for advertising. You can ask us to correct or delete them at any time.'],
    terms:['Draft text for the business to review before publishing.','Prices are a guide and confirmed in the studio. “From” prices depend on your choice.','Cancellations or changes can be made up to 24 hours before the appointment.']
  }
};
const L = k => D[lang][k];

function applyStatic(){
  $$('[data-t]').forEach(el => { const k = el.dataset.t; if (lang === 'en' && EN[k]) el.textContent = EN[k]; else if (EL[k] != null) el.textContent = EL[k]; });
  $$('[data-t-html]').forEach(el => { const k = el.dataset.tHtml; el.innerHTML = lang === 'en' && EN[k] ? EN[k] : EL['html:' + k]; });
  const ALT_EL = { 'alt.hero':'Λευκές καρέκλες περιποίησης μπροστά στο χρυσό λογότυπο Flora Apostolidou', 'alt.room':'Ο φωτεινός χώρος του studio με τις καρέκλες και τους πάγκους μανικιούρ', 'alt.reception':'Η υποδοχή του studio', 'alt.chairs':'Καρέκλες περιποίησης μπροστά στο χρυσό λογότυπο' };
  $$('[data-t-alt]').forEach(el => { const k = el.dataset.tAlt; el.alt = lang === 'en' ? EN[k] : ALT_EL[k]; });
  $$('[data-t-aria]').forEach(el => { const k = el.dataset.tAria; el.setAttribute('aria-label', lang === 'en' ? EN[k] : EL['aria:' + k]); });
}
function captureGreek(){
  $$('[data-t]').forEach(el => { if (EL[el.dataset.t] == null) EL[el.dataset.t] = el.textContent; });
  $$('[data-t-html]').forEach(el => { EL['html:' + el.dataset.tHtml] = el.innerHTML; });
  $$('[data-t-aria]').forEach(el => { EL['aria:' + el.dataset.tAria] = el.getAttribute('aria-label'); });
}
function setLang(l){
  lang = l;
  document.documentElement.lang = l;
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  document.title = l === 'en' ? 'Flora Apostolidou | Nail & Beauty Studio, Athens' : 'Flora Apostolidou | Nail & Beauty Studio, Αθήνα';
  applyStatic(); renderAll();
  try { localStorage.setItem('fa-lang', l); } catch (e) {}
}

/* ---------------- formatting ---------------- */
const allServices = () => C.categories.flatMap(c => c.services.map(s => ({ ...s, cat:c.id })));
const svcById = id => allServices().find(s => s.id === id);
const bookable = s => s.price != null && s.dur != null;
function fmtDur(m, approx){ if (!m) return '—'; const h = Math.floor(m / 60), r = m % 60; const t = h ? `${h} ${L('h')}${r ? ' ' + r + '′' : ''}` : `${r} ${L('min')}`; return (approx ? '~' : '') + t; }
function fmtPrice(s){ if (s.price == null) return L('priceAsk'); return (s.from ? L('from') + ' ' : '') + '€' + s.price; }
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const hhmm = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const longDate = d => `${L('days')[d.getDay()]} ${d.getDate()} ${L('monthsG')[d.getMonth()]} ${d.getFullYear()}`;

/* ---------------- content bindings ---------------- */
function bindContent(){
  const st = C.studio, r = st.rating;
  const map = {
    address:tx(st.address), addressShort:tx(st.address), metro:tx(st.metro), ratingValue:r.value,
    ratingLine:L('ratingLine')(r.count), ratingCountShort:L('ratingShort')(r.count), ratingLong:L('ratingLong')(r.count, r.source)
  };
  $$('[data-c]').forEach(el => { if (map[el.dataset.c] != null) el.textContent = map[el.dataset.c]; });
  const hrefs = { ratingUrl:r.url, directions:'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(st.mapsQuery) };
  $$('[data-c-href]').forEach(el => { el.href = hrefs[el.dataset.cHref]; el.target = '_blank'; el.rel = 'noopener'; });
}

/* ---------------- routing (home / services page) ---------------- */
function route(){
  const h = location.hash.replace('#', '');
  const isMenu = h === 'menu' || h.startsWith('menu-');
  let isAcc = h === 'account';
  if (isAcc && !user) { isAcc = false; setTimeout(() => openLogin(''), 0); }
  $('#page-home').hidden = isMenu || isAcc; $('#page-menu').hidden = !isMenu; $('#page-account').hidden = !isAcc;
  if (isAcc) { renderAccount(); window.scrollTo(0, 0); revealAll(); return; }
  $$('.nav-links a').forEach(a => a.toggleAttribute('aria-current', false));
  if (isMenu) {
    $$('.nav-links a[data-route="menu"]').forEach(a => a.setAttribute('aria-current', 'page'));
    const cat = h.startsWith('menu-') ? document.getElementById(h) : null;
    if (cat) cat.scrollIntoView(); else window.scrollTo(0, 0);
  } else if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
  revealAll();
}
addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-route]'); if (!a) return;
  closeMenu();
  const target = a.getAttribute('href').replace('#', '');
  if (location.hash === '#' + target) { e.preventDefault(); route(); }
});

/* ---------------- home: services menu ---------------- */
let menuCat = C.categories[0].id;
function renderMenu(){
  $('#menu-tabs').innerHTML = C.categories.map(c => `<button type="button" class="chip" role="tab" aria-selected="${c.id === menuCat}" data-mcat="${c.id}">${esc(tx(c.name))}</button>`).join('');
  $$('#menu-tabs [data-mcat]').forEach(b => b.onclick = () => { menuCat = b.dataset.mcat; renderMenu(); });
  const cat = C.categories.find(c => c.id === menuCat);
  const cover = cat.services.find(s => s.popular) || cat.services[0];
  $('#menu-aside').innerHTML = `<figure><img src="${cover.img}" alt="${esc(tx(cover.name))}" loading="lazy"></figure><div><h3>${esc(tx(cat.name))}</h3><p>${esc(tx(cat.intro))}</p></div>`;
  $('#menu-list').innerHTML = cat.services.map(s => {
    const inB = B.sel.includes(s.id);
    return `<li class="menu-row"><div><h4>${esc(tx(s.name))}${s.popular ? `<span class="pop">${L('popular')}</span>` : ''}</h4><p>${esc(tx(s.desc))}</p></div>
      <div class="meta"><b>${s.price != null ? (s.from ? `<small>${L('from')}</small> ` : '') + '€' + s.price : '—'}</b><small>${s.dur ? fmtDur(s.dur, s.approx) : L('priceAsk')}</small></div>
      ${bookable(s) ? `<button type="button" class="add" data-add="${s.id}" aria-pressed="${inB}" aria-label="${L(inB ? 'added' : 'add')}: ${esc(tx(s.name))}">${inB ? '✓' : '+'}</button>` : `<a class="add ask" href="#contact" data-route="home">${L('ask')}</a>`}</li>`;
  }).join('');
  $$('#menu-list [data-add]').forEach(b => b.onclick = () => openBooking(b.dataset.add));
}

/* ---------------- gallery + lightbox ---------------- */
let galCat = 'all', lbIndex = 0, lbItems = [];
function renderGallery(){
  const cats = ['all', ...['manicure', 'nailart', 'pedicure', 'beauty', 'studio'].filter(k => C.gallery.some(g => g.cat === k))];
  $('#gal-filters').innerHTML = cats.map(k => `<button type="button" class="chip" aria-pressed="${galCat === k}" data-gcat="${k}">${k === 'all' ? L('all') : L('cats')[k]}</button>`).join('');
  $$('#gal-filters [data-gcat]').forEach(b => b.onclick = () => { galCat = b.dataset.gcat; renderGallery(); });
  lbItems = C.gallery.filter(g => galCat === 'all' || g.cat === galCat);
  $('#masonry').innerHTML = lbItems.map((g, i) => `<button type="button" class="tile" data-lb="${i}" aria-label="${esc(tx(g.alt))}"><img src="${g.img}" ${g.w ? `width="${g.w}" height="${g.h}"` : ''} alt="${esc(tx(g.alt))}" loading="lazy"><span class="cap">${L('cats')[g.cat]}</span></button>`).join('');
  $$('#masonry [data-lb]').forEach(b => b.onclick = () => openLb(Number(b.dataset.lb)));
  $('#gal-note').textContent = C.gallery.some(g => g.placeholder) ? L('galNote') : '';
}
let lbReturn = null;
function openLb(i){ lbReturn = document.activeElement; lbIndex = i; showLb(); $('#lightbox').classList.add('show'); lockScroll(true); $('#lb-close').focus(); }
function showLb(){ const g = lbItems[lbIndex]; $('#lb-img').src = g.img; $('#lb-img').alt = tx(g.alt); $('#lb-cap').textContent = `${L('cats')[g.cat]} · ${lbIndex + 1} / ${lbItems.length}`; }
function closeLb(){ $('#lightbox').classList.remove('show'); lockScroll(false); if (lbReturn) lbReturn.focus(); }
$('#lb-close').onclick = closeLb;
$('#lb-prev').onclick = () => { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; showLb(); };
$('#lb-next').onclick = () => { lbIndex = (lbIndex + 1) % lbItems.length; showLb(); };
$('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLb(); });

/* ---------------- reviews / contact / footer ---------------- */
/* ---------------- studio moments (videos) ---------------- */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let reelIO = null;
function renderReels(){
  const box = $('#reels'); if (!box || !C.reels) return;
  box.innerHTML = C.reels.map((r, i) => `<figure class="reel rv"><video muted loop playsinline preload="none" poster="${r.poster}" aria-label="${esc(tx(r.title))}"><source src="${r.src}" type="video/mp4"></video>
    <button type="button" class="reel-btn" data-reel="${i}" aria-label="${lang === 'en' ? 'Play video' : 'Αναπαραγωγή βίντεο'}: ${esc(tx(r.title))}"><span aria-hidden="true">▶</span></button>
    <figcaption>${esc(tx(r.title))}</figcaption></figure>`).join('');
  $$('#reels .reel').forEach(fig => {
    const v = $('video', fig), b = $('.reel-btn', fig);
    const sync = () => { fig.classList.toggle('playing', !v.paused); b.innerHTML = `<span aria-hidden="true">${v.paused ? '▶' : '❚❚'}</span>`; };
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    b.onclick = () => { fig.dataset.user = '1'; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  });
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  if (reelIO) reelIO.disconnect();
  reelIO = new IntersectionObserver(es => es.forEach(en => { const fig = en.target, v = $('video', fig); if (fig.dataset.user) return; if (en.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold:.6 });
  $$('#reels .reel').forEach(f => reelIO.observe(f));
}

function renderReviews(){
  $('#rev-list').innerHTML = C.reviews.map(r => `<figure class="rev ${r.demo ? 'demo' : ''}" style="margin:0"><span class="q" aria-hidden="true">“</span><div><blockquote ${r.lang ? `lang="${r.lang}"` : ''}>${esc(r.demo ? tx(r.text) : (r.lang === lang ? r.text[r.lang] : tx(r.text)))}</blockquote><cite>${esc(tx(r.who))}${r.source ? ' · ' + esc(r.source) : ''}${r.demo ? `<span class="demo-tag">${L('demoReview')}</span>` : ''}</cite></div></figure>`).join('');
}
function renderContact(){
  const st = C.studio;
  const hoursHtml = C.hoursText.map(h => `<dt>${esc(tx(h.days))}</dt><dd>${esc(tx(h.time))}</dd>`).join('');
  $('#hours').innerHTML = hoursHtml;
  $('#foot-hours').innerHTML = C.hoursText.map(h => `<li>${esc(tx(h.days))}: ${esc(tx(h.time))}</li>`).join('');
  const lines = [
    `<p>${esc(tx(st.address))}</p>`,
    st.phone ? `<p><a href="tel:${esc(st.phone.replace(/\s/g, ''))}">${esc(st.phone)}</a></p>` : `<p class="muted">${L('phoneMissing')}</p>`,
    st.email ? `<p><a href="mailto:${esc(st.email)}">${esc(st.email)}</a></p>` : `<p class="muted">${L('emailMissing')}</p>`
  ];
  $('#contact-lines').innerHTML = lines.join('');
  const ig = `https://www.instagram.com/${st.instagram}/`;
  $('#contact-btns').innerHTML = [
    `<a class="btn btn-line btn-sm" href="${ig}" target="_blank" rel="noopener">${L('instagram')}</a>`,
    st.whatsapp ? `<a class="btn btn-line btn-sm" href="https://wa.me/${esc(st.whatsapp)}" target="_blank" rel="noopener">${L('whatsapp')}</a>` : '',
    st.phone ? `<a class="btn btn-line btn-sm" href="tel:${esc(st.phone.replace(/\s/g, ''))}">${L('call')}</a>` : ''
  ].join('');
  $('#foot-contact').innerHTML = [`<li>${esc(tx(st.address))}</li>`, st.phone ? `<li><a href="tel:${esc(st.phone)}">${esc(st.phone)}</a></li>` : '', st.email ? `<li><a href="mailto:${esc(st.email)}">${esc(st.email)}</a></li>` : '', `<li><a href="${ig}" target="_blank" rel="noopener">@${esc(st.instagram)}</a></li>`].join('');
  $('#foot-svc').innerHTML = C.categories.map(c => `<li><a href="#menu-${c.id}" data-route="menu">${esc(tx(c.name))}</a></li>`).join('');
  const wa = $('#wa'); if (st.whatsapp) { wa.hidden = false; wa.href = `https://wa.me/${st.whatsapp}`; wa.target = '_blank'; wa.rel = 'noopener'; }
}

/* ---------------- services page ---------------- */
function renderServicesPage(){
  $('#sp-nav').innerHTML = C.categories.map(c => `<a class="chip" href="#menu-${c.id}" style="display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap">${esc(tx(c.name))}</a>`).join('');
  $('#sp-cats').innerHTML = C.categories.map(c => `<section class="sp-cat" id="menu-${c.id}" aria-labelledby="h-${c.id}"><div class="wrap">
    <div class="sp-cat-head"><h2 id="h-${c.id}">${esc(tx(c.name))}</h2><p>${esc(tx(c.intro))}</p></div>
    <div class="cards">${c.services.map(s => {
      const inB = B.sel.includes(s.id);
      return `<article class="card"><figure><img src="${s.img}" alt="${esc(tx(s.name))}" loading="lazy"></figure><div class="body">
        <h3>${esc(tx(s.name))}</h3><p>${esc(tx(s.desc))}</p>
        <div class="meta"><b>${s.price != null ? (s.from ? `<small style="font-family:var(--sans);font-size:.8rem">${L('from')}</small> ` : '') + '€' + s.price : '<small style="font-family:var(--sans);font-size:.85rem">' + L('priceAsk') + '</small>'}</b><span>${s.dur ? fmtDur(s.dur, s.approx) : ''}</span></div>
        ${bookable(s) ? `<button type="button" class="btn ${inB ? 'btn-gold' : 'btn-dark'}" data-bookthis="${s.id}">${inB ? L('inBooking') : L('bookThis')}</button>` : `<a class="btn btn-line" href="#contact" data-route="home">${L('ask')}</a>`}
      </div></article>`; }).join('')}</div></div></section>`).join('');
  $$('[data-bookthis]').forEach(b => b.onclick = () => openBooking(b.dataset.bookthis));
}

/* =====================================================================
   BOOKING
   ===================================================================== */
const B = { open:false, step:1, sel:[], date:null, time:null, month:null, details:{ name:'', phone:'', email:'', notes:'', consent:false }, submitting:false, done:false, ref:null };
try { const saved = JSON.parse(localStorage.getItem('fa-booking') || 'null'); if (saved && Array.isArray(saved.sel)) B.sel = saved.sel.filter(id => svcById(id)); } catch (e) {}
const persist = () => { try { localStorage.setItem('fa-booking', JSON.stringify({ sel:B.sel })); } catch (e) {} };

function totals(){
  const list = B.sel.map(svcById).filter(Boolean);
  return { list, count:list.length, price:list.reduce((t, s) => t + s.price, 0), from:list.some(s => s.from), dur:list.reduce((t, s) => t + s.dur, 0), approx:list.some(s => s.approx) };
}
const priceText = t => (t.from ? L('from') + ' ' : '') + '€' + t.price;

// ---- availability (DEMO until connected to the real booking API) ----
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function dayOpen(d){
  if (d < today0()) return null;
  const max = new Date(today0()); max.setDate(max.getDate() + C.bookingDaysAhead); if (d > max) return null;
  if (C.closedDates.includes(ymd(d))) return null;
  return C.openingHours[d.getDay()] || null;
}
function slotsFor(d){
  const oh = dayOpen(d); if (!oh) return [];
  const dur = totals().dur || 15, ds = ymd(d), out = [];
  const now = new Date(), minStart = ymd(now) === ds ? now.getHours() * 60 + now.getMinutes() + 120 : 0;
  if (hash(ds) % 9 === 0) return [];                                   // demo: fully booked day
  for (let m = oh[0]; m + dur <= oh[1]; m += 15) {
    if (m < minStart) continue;
    if (hash(ds + m) % 4 === 0) continue;                              // demo: taken slot
    out.push(m);
  }
  return out;
}

// ---- open / close ----
let bkReturn = null;
function openBooking(preselect){
  if (B.done) resetBooking();
  if (preselect && !B.sel.includes(preselect) && bookable(svcById(preselect))) { B.sel.push(preselect); persist(); onSelectionChange(); }
  B.step = 1;
  bkReturn = document.activeElement;
  B.open = true; closeMenu();
  const bk = $('#bk'); bk.classList.add('open'); bk.setAttribute('aria-hidden', 'false');
  lockScroll(true); renderBooking();
  setTimeout(() => { const first = preselect ? $(`#bk-content [data-svc="${preselect}"]`) : null; if (first) first.scrollIntoView({ block:'center' }); $('#bk-content').focus(); }, 60);
}
function closeBooking(){
  B.open = false; const bk = $('#bk'); bk.classList.remove('open'); bk.setAttribute('aria-hidden', 'true');
  $('#bk-bar').classList.remove('expanded');
  lockScroll(false); renderMenu(); renderServicesPage();
  if (bkReturn && document.contains(bkReturn)) bkReturn.focus();
}
function resetBooking(){ Object.assign(B, { step:1, sel:[], date:null, time:null, month:null, submitting:false, done:false, ref:null, reschedule:null, saved:null }); B.details = { name:'', phone:'', email:'', notes:'', consent:false }; persist(); }
$('#bk-close').onclick = closeBooking;
document.addEventListener('click', e => { const b = e.target.closest('[data-book]'); if (b) { e.preventDefault(); openBooking(); } });

function onSelectionChange(){
  // if the chosen time no longer fits, clear it (date stays)
  if (B.date && B.time != null && !slotsFor(parseYmd(B.date)).includes(B.time)) { B.time = null; B.timeCleared = true; }
}
function toggleSvc(id){
  const s = svcById(id); if (!s || !bookable(s)) return;
  B.sel = B.sel.includes(id) ? B.sel.filter(x => x !== id) : [...B.sel, id];
  persist(); onSelectionChange(); renderBooking(true);
}
function canGo(step){
  if (step >= 2 && !B.sel.length) return false;
  if (step >= 3 && !B.date) return false;
  if (step >= 4 && B.time == null) return false;
  return true;
}
function go(step){
  if (B.done && step < 5) return;
  if (!canGo(step)) return;
  B.step = step; $('#bk-bar').classList.remove('expanded');
  renderBooking(); $('#bk-content').scrollTop = 0; $('#bk-content').focus();
}

// ---- render ----
function renderBooking(keepScroll){
  const t = totals();
  $$('#steps li').forEach((li, i) => { li.className = i + 1 < B.step ? 'done' : i + 1 === B.step ? 'cur' : ''; li.toggleAttribute('aria-current', i + 1 === B.step); });
  $('#bk-prog').style.width = (B.step * 20) + '%';
  const sc = $('#bk-content').scrollTop;
  $('#bk-content').innerHTML = [null, step1, step2, step3, step4, step5][B.step]();
  if (keepScroll) $('#bk-content').scrollTop = sc;
  wireStep();
  const sum = summaryHtml(t);
  $('#sum-desktop').innerHTML = sum; $('#sum-mobile').innerHTML = sum;
  $$('.sum-list .rm').forEach(b => b.onclick = () => toggleSvc(b.dataset.rm));
  $$('[data-goto]').forEach(b => b.onclick = () => go(Number(b.dataset.goto)));
  // actions
  const backBtn = B.step > 1 && !B.done ? `<button type="button" class="btn btn-line back" data-nav="back" aria-label="${L('back')}">${'←'}<span class="vh">${L('back')}</span></button>` : '';
  const nextLabel = B.step === 4 ? (B.submitting ? L('sending') : (innerWidth < 960 ? L('confirmShort') : L('confirmBtn'))) : L('next');
  const nextBtn = B.step < 5 ? `<button type="button" class="btn btn-dark" data-nav="next" ${(B.step < 4 && !canGo(B.step + 1)) || B.submitting ? 'disabled' : ''}>${nextLabel}${B.step < 4 ? ' <span class="arr" aria-hidden="true">→</span>' : ''}</button>` : `<button type="button" class="btn btn-dark" data-nav="close">${L('done')}</button>`;
  $('#sum-actions').innerHTML = backBtn + nextBtn;
  $('#bar-row').innerHTML = `<button type="button" class="bar-sum" id="bar-toggle" aria-expanded="${$('#bk-bar').classList.contains('expanded')}" aria-controls="bar-sheet"><b>${t.count ? priceText(t) : '€0'}</b><small>${L('services')(t.count)} · ${fmtDur(t.dur, t.approx)} · ${L('showSum')} ▴</small></button>` + backBtn + nextBtn;
  $('#bar-toggle').onclick = () => { const bar = $('#bk-bar'); bar.classList.toggle('expanded'); $('#bar-toggle').setAttribute('aria-expanded', String(bar.classList.contains('expanded'))); };
  $$('[data-nav]').forEach(b => b.onclick = () => {
    const a = b.dataset.nav;
    if (a === 'back') go(B.step - 1);
    else if (a === 'close') { closeBooking(); resetBooking(); renderMenu(); renderServicesPage(); }
    else if (B.step === 4) submitBooking();
    else go(B.step + 1);
  });
}

function summaryHtml(t){
  const when = B.date ? `<div class="sum-when"><small class="muted">${L('when')}</small><b>${longDate(parseYmd(B.date))}${B.time != null ? ' · ' + hhmm(B.time) : ''}</b>${!B.done ? `<button type="button" class="link" data-goto="2" style="align-self:flex-start;margin-top:.3rem">${L('change')}</button>` : ''}</div>` : '';
  return `<h3>${L('yourBooking')}</h3>
    ${t.count ? `<ul class="sum-list">${t.list.map(s => `<li><div>${esc(tx(s.name))}<small>${fmtDur(s.dur, s.approx)}</small></div><span>${s.from ? L('from') + ' ' : ''}€${s.price}</span>${B.done ? '<span></span>' : `<button type="button" class="rm" data-rm="${s.id}" aria-label="${L('remove')}: ${esc(tx(s.name))}">✕</button>`}</li>`).join('')}</ul>` : `<p class="sum-empty">${L('empty')}</p>`}
    ${when}
    <div class="totals"><span class="lbl">${L('duration')}</span><span>${fmtDur(t.dur, t.approx)}</span><span class="lbl">${L('total')} · ${L('services')(t.count)}</span><span class="big">${t.count ? priceText(t) : '€0'}</span></div>`;
}

function step1(){
  return `<h2 id="bk-title">${L('s1t')}</h2><p class="sub">${L('s1s')}</p>
    <div class="bk-cats">${C.categories.map(c => `<button type="button" class="chip" data-jump="${c.id}">${esc(tx(c.name))}</button>`).join('')}</div>
    ${C.categories.map(c => `<h3 class="bk-cat-title" id="bkc-${c.id}">${esc(tx(c.name))}</h3><div class="svc-grid">${c.services.map(s => {
      const on = B.sel.includes(s.id), ok = bookable(s);
      return `<button type="button" class="svc ${ok ? '' : 'na'}" data-svc="${s.id}" ${ok ? `aria-pressed="${on}"` : 'aria-disabled="true"'}><img src="${s.img}" alt="" loading="lazy"><span><h4>${esc(tx(s.name))}</h4><p>${esc(tx(s.desc))}</p><span class="m"><span>${ok ? fmtDur(s.dur, s.approx) : L('priceAsk')}</span><b>${ok ? fmtPrice(s) : ''}</b></span></span><span class="tick" aria-hidden="true">${on ? '✓' : '+'}</span></button>`;
    }).join('')}</div>`).join('')}`;
}
function step2(){
  const t0 = today0();
  if (!B.month) { const base = B.date ? parseYmd(B.date) : t0; B.month = [base.getFullYear(), base.getMonth()]; }
  const [y, m] = B.month, first = new Date(y, m, 1), start = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  const maxD = new Date(t0); maxD.setDate(maxD.getDate() + C.bookingDaysAhead);
  const prevOk = new Date(y, m, 1) > new Date(t0.getFullYear(), t0.getMonth(), 1), nextOk = new Date(y, m + 1, 1) <= maxD;
  let cells = L('dows').map(d => `<span class="dow" aria-hidden="true">${d}</span>`).join('');
  for (let i = 0; i < start; i++) cells += '<span class="day out" aria-hidden="true"></span>';
  for (let d = 1; d <= days; d++) {
    const dt = new Date(y, m, d), ds = ymd(dt), av = slotsFor(dt).length > 0;
    cells += `<button type="button" class="day ${av ? 'av' : ''} ${B.date === ds ? 'sel' : ''} ${ds === ymd(t0) ? 'today' : ''}" data-day="${ds}" ${av ? '' : 'disabled'} aria-pressed="${B.date === ds}" aria-label="${longDate(dt)}, ${av ? L('available') : L('unavailable')}">${d}</button>`;
  }
  return `<h2 id="bk-title">${L('s2t')}</h2><p class="sub">${L('s2s')}</p>${B.reschedule ? `<div class="demo-banner" role="status">${AL('rescheduling')}</div>` : ''}
    <div class="demo-banner" role="note"><span aria-hidden="true">ⓘ</span><span>${L('demoAvail')}</span></div>
    <div class="cal"><div class="cal-head"><button type="button" data-month="-1" ${prevOk ? '' : 'disabled'} aria-label="‹">‹</button><b aria-live="polite">${L('months')[m]} ${y}</b><button type="button" data-month="1" ${nextOk ? '' : 'disabled'} aria-label="›">›</button></div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span><i></i>${L('available')}</span><span style="text-decoration:line-through">12</span><span>${L('unavailable')}</span></div></div>`;
}
function step3(){
  const d = parseYmd(B.date), slots = slotsFor(d);
  const groups = [[L('morning'), slots.filter(m => m < 720)], [L('afternoon'), slots.filter(m => m >= 720 && m < 1020)], [L('evening'), slots.filter(m => m >= 1020)]].filter(g => g[1].length);
  const cleared = B.timeCleared ? `<div class="demo-banner" role="status">${L('timeCleared')}</div>` : ''; B.timeCleared = false;
  return `<h2 id="bk-title">${L('s3t')}</h2><p class="sub">${L('s3s')(longDate(d))} ${L('duration')}: ${fmtDur(totals().dur, totals().approx)}.</p>
    <div class="demo-banner" role="note"><span aria-hidden="true">ⓘ</span><span>${L('demoAvail')}</span></div>${cleared}
    ${groups.length ? `<div class="time-groups">${groups.map(([lbl, list]) => `<div><h3>${lbl}</h3><div class="times">${list.map(m => `<button type="button" class="time" data-time="${m}" aria-pressed="${B.time === m}">${hhmm(m)}</button>`).join('')}</div></div>`).join('')}</div>` : `<div class="no-times">${L('noTimes')}</div>`}`;
}
function step4(){
  if (user && !B.details.name && !B.details.email) B.details = { ...B.details, name:user.name, phone:user.phone, email:user.email };
  const v = B.details;
  return `<h2 id="bk-title">${L('s4t')}</h2><p class="sub">${L('s4s')}</p>
    <form class="form" id="bk-form" novalidate>
      <div class="f full"><label for="f-name">${L('name')}</label><input id="f-name" autocomplete="name" value="${esc(v.name)}" required><span class="err">${L('errName')}</span></div>
      <div class="f"><label for="f-phone">${L('phone')}</label><div class="phone"><span>+30</span><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel-national" value="${esc(v.phone)}" required></div><span class="err">${L('errPhone')}</span></div>
      <div class="f"><label for="f-email">${L('email')}</label><input id="f-email" type="email" autocomplete="email" value="${esc(v.email)}" required><span class="err">${L('errEmail')}</span></div>
      <div class="f full"><label for="f-notes">${L('notes')} <span class="opt">${L('optional')}</span></label><textarea id="f-notes" placeholder="${L('notesPh')}">${esc(v.notes)}</textarea></div>
      <div class="f full"><label class="consent"><input type="checkbox" id="f-consent" ${v.consent ? 'checked' : ''}><span>${L('consent')}</span></label><span class="err">${L('errConsent')}</span></div>
      <button type="submit" class="vh">${L('confirmBtn')}</button>
    </form>`;
}
function step5(){
  const t = totals(), d = parseYmd(B.date), end = B.time + t.dur;
  const g = (dt, m) => `${ymd(dt).replace(/-/g, '')}T${pad(Math.floor(m / 60))}${pad(m % 60)}00`;
  const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Flora Apostolidou · ' + t.list.map(s => tx(s.name)).join(', '))}&dates=${g(d, B.time)}/${g(d, end)}&ctz=Europe/Athens&location=${encodeURIComponent(tx(C.studio.address))}&details=${encodeURIComponent(t.list.map(s => tx(s.name)).join('\n'))}`;
  return `<div class="confirm"><div class="seal" aria-hidden="true">✓</div>
    <h2 id="bk-title">${L('cTitleDemo')}</h2>
    <p class="sub">${L('cMsg')(esc(B.details.name.split(' ')[0]))}</p>
    <div class="demo-banner" role="note"><span aria-hidden="true">ⓘ</span><span>${L('cDemo')}</span></div>
    <dl>
      <dt>${L('cName')}</dt><dd>${esc(B.details.name)}</dd>
      <dt>${L('cServices')}</dt><dd>${t.list.map(s => esc(tx(s.name))).join('<br>')}</dd>
      <dt>${L('cDate')}</dt><dd>${longDate(d)}</dd>
      <dt>${L('cTime')}</dt><dd>${hhmm(B.time)} – ${hhmm(end)}</dd>
      <dt>${L('cDur')}</dt><dd>${fmtDur(t.dur, t.approx)}</dd>
      <dt>${L('cPrice')}</dt><dd>${priceText(t)}</dd>
      <dt>${L('cStudio')}</dt><dd>${esc(tx(C.studio.address))}</dd>
    </dl>
    <div class="row"><a class="btn btn-line" href="${cal}" target="_blank" rel="noopener">${L('addCal')}</a><button type="button" class="btn btn-dark" id="new-booking">${L('newBooking')}</button></div>
    ${user ? `<div class="acct-cta"><p>${AL('ctaSaved')}</p><button type="button" class="btn btn-line btn-sm" id="go-account">${AL('ctaView')}</button></div>`
           : `<div class="acct-cta"><p>${AL('ctaAcc')}</p><button type="button" class="btn btn-line btn-sm" id="make-account">${AL('ctaBtn')}</button></div>`}</div>`;
}

function wireStep(){
  $$('#bk-content [data-svc]').forEach(b => b.onclick = () => toggleSvc(b.dataset.svc));
  $$('#bk-content [data-jump]').forEach(b => b.onclick = () => { const el = document.getElementById('bkc-' + b.dataset.jump); if (el) el.scrollIntoView({ behavior:'smooth', block:'start' }); });
  $$('#bk-content [data-month]').forEach(b => b.onclick = () => { const [y, m] = B.month; const d = new Date(y, m + Number(b.dataset.month), 1); B.month = [d.getFullYear(), d.getMonth()]; renderBooking(true); });
  $$('#bk-content [data-day]').forEach(b => b.onclick = () => { if (B.date !== b.dataset.day) B.time = null; B.date = b.dataset.day; renderBooking(true); setTimeout(() => go(3), 180); });
  $$('#bk-content [data-time]').forEach(b => b.onclick = () => { B.time = Number(b.dataset.time); renderBooking(true); setTimeout(() => go(4), 180); });
  const form = $('#bk-form');
  if (form) {
    const save = () => { B.details = { name:$('#f-name').value, phone:$('#f-phone').value, email:$('#f-email').value, notes:$('#f-notes').value, consent:$('#f-consent').checked }; };
    form.addEventListener('input', save); form.addEventListener('change', save);
    form.addEventListener('submit', e => { e.preventDefault(); submitBooking(); });
  }
  const ga = $('#go-account'); if (ga) ga.onclick = () => { closeBooking(); resetBooking(); goAccount(); };
  const ma = $('#make-account'); if (ma) ma.onclick = () => openLogin(B.details.email, () => { recordBooking(); closeBooking(); resetBooking(); goAccount(); });
  const nb = $('#new-booking'); if (nb) nb.onclick = () => { resetBooking(); renderBooking(); renderMenu(); renderServicesPage(); };
}

function validate(){
  const v = B.details, digits = v.phone.replace(/\D/g, '');
  const checks = [['f-name', v.name.trim().split(/\s+/).filter(Boolean).length >= 1 && v.name.trim().length >= 3], ['f-phone', digits.length >= 10], ['f-email', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())], ['f-consent', v.consent]];
  let first = null;
  checks.forEach(([id, ok]) => { const f = $('#' + id).closest('.f'); f.classList.toggle('bad', !ok); $('#' + id).setAttribute('aria-invalid', String(!ok)); if (!ok && !first) first = id; });
  if (first) $('#' + first).focus();
  return !first;
}
function submitBooking(){
  if (B.submitting || B.done) return;                 // prevents duplicate bookings
  if (!validate()) return;
  B.submitting = true; renderActionsOnly();
  // >>> CONNECT HERE: POST /api/checkout { services:B.sel, date:B.date, time:B.time, ...B.details } and redirect to Stripe for the deposit.
  setTimeout(() => { B.submitting = false; B.done = true; B.saved = recordBooking(); B.step = 5; renderBooking(); $('#bk-content').scrollTop = 0; $('#bk-content').focus(); }, 700);
}
function renderActionsOnly(){ $$('[data-nav="next"]').forEach(b => { b.disabled = true; b.textContent = L('sending'); }); }


/* =====================================================================
   CLIENT ACCOUNT (login by email link + "My bookings")
   DEMO: stored in this browser only. Real version: Supabase Auth
   (signInWithOtp = email link) + the bookings table.
   ===================================================================== */
const A = {
  el: {
    login:'Σύνδεση', my:'Τα ραντεβού μου', hello:n => `Γεια σας, ${n}`,
    lTitle:'Σύνδεση', lSub:'Γράψτε το email σας και θα σας στείλουμε έναν σύνδεσμο σύνδεσης. Χωρίς κωδικό.',
    send:'Στείλτε μου σύνδεσμο', emailErr:'Συμπληρώστε ένα έγκυρο email.',
    sentTitle:'Ελέγξτε το email σας', sentSub:e => `Στείλαμε σύνδεσμο σύνδεσης στο <b>${e}</b>. Πατήστε τον για να συνδεθείτε.`,
    sentDemo:'<b>Demo:</b> η αποστολή email δεν έχει συνδεθεί ακόμα. Πατήστε το κουμπί για να προσομοιώσετε το άνοιγμα του συνδέσμου.',
    openLink:'Άνοιγμα συνδέσμου (demo)', otherEmail:'Άλλο email',
    pTitle:'Λίγα στοιχεία ακόμα', pSub:'Μόνο την πρώτη φορά. Τα χρησιμοποιούμε για τις κρατήσεις σας.', save:'Συνέχεια',
    why:'Με λογαριασμό βλέπετε, αλλάζετε και ακυρώνετε τα ραντεβού σας.',
    upcoming:'Επερχόμενα ραντεβού', past:'Προηγούμενα', none:'Δεν έχετε επερχόμενο ραντεβού.', book:'Κλείστε ραντεβού',
    change:'Αλλαγή ώρας', cancel:'Ακύρωση', rebook:'Ξανά τα ίδια', cancelled:'Ακυρώθηκε', demoTag:'Demo',
    cancelQ:'Σίγουρα θέλετε να ακυρώσετε αυτό το ραντεβού;', yesCancel:'Ναι, ακύρωση', keep:'Όχι, το κρατάω',
    tooLate:h => `Ακύρωση ή αλλαγή online γίνεται έως ${h} ώρες πριν. Επικοινωνήστε μαζί μας.`,
    profile:'Τα στοιχεία μου', savedOk:'✓ Αποθηκεύτηκε', saveBtn:'Αποθήκευση', logout:'Αποσύνδεση',
    accDemo:'<b>Demo λογαριασμός.</b> Τα ραντεβού και τα στοιχεία αποθηκεύονται μόνο σε αυτή τη συσκευή μέχρι να συνδεθεί το σύστημα.',
    ctaAcc:'Θέλετε να βλέπετε και να αλλάζετε τα ραντεβού σας;', ctaBtn:'Δημιουργία λογαριασμού', ctaSaved:'Το ραντεβού αποθηκεύτηκε στα «Τα ραντεβού μου».', ctaView:'Δείτε τα ραντεβού μου',
    rescheduling:'Αλλαγή ώρας για το ραντεβού σας. Επιλέξτε νέα ημέρα και ώρα.',
    adminWelcome:'Καλώς ήρθατε', adminSub:'Αυτός είναι λογαριασμός διαχείρισης. Συνδεθείτε με τον κωδικό σας.',
    password:'Κωδικός', pwErr:'Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.', adminLogin:'Σύνδεση στη διαχείριση', forgot:'Ξέχασα τον κωδικό',
    pwDemo:'<b>Demo:</b> δεκτός οποιοσδήποτε κωδικός 8+ χαρακτήρων. Στην πραγματική έκδοση ο κωδικός ελέγχεται από το Supabase, με προαιρετικό κωδικό από το κινητό (2FA).',
    adminIn:'Συνδεθήκατε ως διαχειρίστρια', adminInSub:'Ανοίξτε τον πίνακα διαχείρισης για το ημερολόγιο, τους πελάτες και τις ρυθμίσεις.',
    openAdmin:'Άνοιγμα πίνακα διαχείρισης', stayHere:'Παραμονή στην ιστοσελίδα', adminBtn:'Διαχείριση', adminCard:'Πίνακας διαχείρισης', adminCardSub:'Ημερολόγιο, πελάτες, υπηρεσίες, ωράρια.',
    forgotSent:'Demo: θα σταλεί email επαναφοράς κωδικού όταν συνδεθεί το σύστημα.'
  },
  en: {
    login:'Log in', my:'My bookings', hello:n => `Hello, ${n}`,
    lTitle:'Log in', lSub:'Enter your email and we’ll send you a login link. No password needed.',
    send:'Send me a link', emailErr:'Please enter a valid email.',
    sentTitle:'Check your email', sentSub:e => `We sent a login link to <b>${e}</b>. Tap it to log in.`,
    sentDemo:'<b>Demo:</b> email sending isn’t connected yet. Tap the button to simulate opening the link.',
    openLink:'Open link (demo)', otherEmail:'Different email',
    pTitle:'Just a few details', pSub:'Only the first time. We use them for your bookings.', save:'Continue',
    why:'With an account you can see, change and cancel your appointments.',
    upcoming:'Upcoming appointments', past:'Past', none:'You have no upcoming appointment.', book:'Book an appointment',
    change:'Change time', cancel:'Cancel', rebook:'Book again', cancelled:'Cancelled', demoTag:'Demo',
    cancelQ:'Are you sure you want to cancel this appointment?', yesCancel:'Yes, cancel', keep:'No, keep it',
    tooLate:h => `Online cancellations and changes are possible up to ${h} hours before. Please contact us.`,
    profile:'My details', savedOk:'✓ Saved', saveBtn:'Save', logout:'Log out',
    accDemo:'<b>Demo account.</b> Bookings and details are kept only on this device until the system is connected.',
    ctaAcc:'Want to see and change your appointments?', ctaBtn:'Create an account', ctaSaved:'This appointment was saved to “My bookings”.', ctaView:'View my bookings',
    rescheduling:'Changing the time of your appointment. Choose a new day and time.',
    adminWelcome:'Welcome', adminSub:'This is an admin account. Log in with your password.',
    password:'Password', pwErr:'The password must be at least 8 characters.', adminLogin:'Log in to admin', forgot:'Forgot password',
    pwDemo:'<b>Demo:</b> any password of 8+ characters is accepted. In the real version Supabase checks the password, with an optional code from your phone (2FA).',
    adminIn:'You’re logged in as admin', adminInSub:'Open the admin panel for the diary, clients and settings.',
    openAdmin:'Open admin panel', stayHere:'Stay on the website', adminBtn:'Admin', adminCard:'Admin panel', adminCardSub:'Diary, clients, services, opening hours.',
    forgotSent:'Demo: a password reset email will be sent once the system is connected.'
  }
};
const AL = k => A[lang][k];
function goAccount(){ if (location.hash === '#account') route(); else location.hash = '#account'; }
Object.assign(EN, { 'acct.login':'Log in', 'acct.my':'My bookings' });
const CANCEL_HOURS = 24;
const isAdminEmail = e => (C.studio.adminEmails || []).map(x => x.toLowerCase()).includes(String(e).toLowerCase());
const isAdmin = () => !!(user && user.role === 'admin');
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let user = store.get('fa-user', null);          // { email, name, phone }
let myBookings = store.get('fa-my-bookings', []); // { id, services:[ids], date, time, dur, price, from, status, created }
const saveMine = () => store.set('fa-my-bookings', myBookings);

function updateAcctBtn(){
  const lbl = $('#acct-label'), btn = $('#acct-btn');
  if (user && user.name) { btn.innerHTML = `<span class="ini" aria-hidden="true">${esc(user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())}</span><span id="acct-label">${isAdmin() ? AL('adminBtn') : AL('my')}</span>`; btn.setAttribute('aria-label', isAdmin() ? AL('adminBtn') : AL('my')); }
  else { btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6"/></svg><span id="acct-label">${AL('login')}</span>`; btn.setAttribute('aria-label', AL('login')); }
}

// ---- login dialog ----
let loginStep = 'email', loginEmail = '', afterLogin = null, loginReturn = null;
function openLogin(prefillEmail, then){
  loginReturn = document.activeElement; afterLogin = then || null;
  loginEmail = prefillEmail || ''; loginStep = 'email';
  $('#login').classList.add('show'); lockScroll(true); renderLogin();
}
function closeLogin(){ if (!$('#login').classList.contains('show')) return; $('#login').classList.remove('show'); lockScroll(false); if (loginReturn && document.contains(loginReturn)) loginReturn.focus(); }
$('#login-close').onclick = closeLogin;
$('#login').addEventListener('click', e => { if (e.target.id === 'login') closeLogin(); });
function renderLogin(){
  const b = $('#login-body');
  if (loginStep === 'email') {
    b.innerHTML = `<h2 id="login-title">${AL('lTitle')}</h2><p class="sub">${AL('lSub')}</p>
      <form id="login-form" novalidate><div class="f"><label for="l-email">${L('email')}</label><input id="l-email" type="email" autocomplete="email" value="${esc(loginEmail)}" required><span class="err">${AL('emailErr')}</span></div>
      <button type="submit" class="btn btn-dark">${AL('send')}</button></form><p class="alt">${AL('why')}</p>`;
    $('#login-form').onsubmit = e => {
      e.preventDefault(); const v = $('#l-email').value.trim(); const ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
      $('#l-email').closest('.f').classList.toggle('bad', !ok); $('#l-email').setAttribute('aria-invalid', String(!ok));
      if (!ok) { $('#l-email').focus(); return; }
      // >>> CONNECT HERE: supabase.auth.signInWithOtp({ email: v, options:{ emailRedirectTo: SITE_URL + '/#account' } })
      loginEmail = v; loginStep = isAdminEmail(v) ? 'password' : 'sent'; renderLogin();
    };
    setTimeout(() => { const el = $('#l-email'); if (el) el.focus(); }, 30);
  } else if (loginStep === 'password') {
    b.innerHTML = `<h2 id="login-title">${AL('adminWelcome')}</h2><p class="sub">${AL('adminSub')}</p>
      <form id="pw-form" novalidate>
        <div class="f"><label for="pw-email">${L('email')}</label><input id="pw-email" type="email" autocomplete="username" value="${esc(loginEmail)}" readonly></div>
        <div class="f"><label for="pw">${AL('password')}</label><input id="pw" type="password" autocomplete="current-password" required><span class="err">${AL('pwErr')}</span></div>
        <div class="demo-banner" role="note" style="margin:0"><span aria-hidden="true">ⓘ</span><span>${AL('pwDemo')}</span></div>
        <button type="submit" class="btn btn-dark">${AL('adminLogin')}</button>
      </form>
      <p class="alt"><button type="button" class="link" id="pw-forgot" style="font-size:.72rem">${AL('forgot')}</button> · <button type="button" class="link" id="l-other" style="font-size:.72rem">${AL('otherEmail')}</button></p>
      <p class="alt" id="pw-msg" role="status"></p>`;
    $('#pw-form').onsubmit = e => {
      e.preventDefault();
      const ok = $('#pw').value.length >= 8;
      $('#pw').closest('.f').classList.toggle('bad', !ok); $('#pw').setAttribute('aria-invalid', String(!ok));
      if (!ok) return $('#pw').focus();
      // >>> CONNECT HERE: supabase.auth.signInWithPassword({ email, password }) then check profiles.role === 'admin'
      finishLogin({ email:loginEmail, name:'Φλώρα', phone:'', role:'admin' }, true);
    };
    $('#pw-forgot').onclick = () => { $('#pw-msg').textContent = AL('forgotSent'); };
    $('#l-other').onclick = () => { loginStep = 'email'; renderLogin(); };
    setTimeout(() => { const el = $('#pw'); if (el) el.focus(); }, 30);
  } else if (loginStep === 'adminIn') {
    b.innerHTML = `<div class="sent" aria-hidden="true">✓</div><h2 id="login-title">${AL('adminIn')}</h2><p class="sub">${AL('adminInSub')}</p>
      <a class="btn btn-dark" href="${esc(C.studio.adminUrl)}" target="_blank" rel="noopener" id="go-admin">${AL('openAdmin')} ↗</a>
      <p class="alt"><button type="button" class="link" id="stay" style="font-size:.72rem">${AL('stayHere')}</button></p>`;
    $('#go-admin').onclick = () => setTimeout(closeLogin, 100);
    $('#stay').onclick = () => { closeLogin(); goAccount(); };
    setTimeout(() => { const el = $('#go-admin'); if (el) el.focus(); }, 30);
  } else if (loginStep === 'sent') {
    b.innerHTML = `<div class="sent" aria-hidden="true">✉</div><h2 id="login-title">${AL('sentTitle')}</h2><p class="sub">${AL('sentSub')(esc(loginEmail))}</p>
      <div class="demo-banner" role="note"><span aria-hidden="true">ⓘ</span><span>${AL('sentDemo')}</span></div>
      <button type="button" class="btn btn-dark" id="l-open">${AL('openLink')}</button><p class="alt"><button type="button" class="link" id="l-other" style="font-size:.72rem">${AL('otherEmail')}</button></p>`;
    $('#l-open').onclick = () => {
      const known = store.get('fa-users', {})[loginEmail.toLowerCase()];
      if (known && known.name) finishLogin(known); else { loginStep = 'profile'; renderLogin(); }
    };
    $('#l-other').onclick = () => { loginStep = 'email'; renderLogin(); };
    $('#l-open').focus();
  } else {
    b.innerHTML = `<h2 id="login-title">${AL('pTitle')}</h2><p class="sub">${AL('pSub')}</p>
      <form id="prof-form" novalidate>
        <div class="f"><label for="p-name">${L('name')}</label><input id="p-name" autocomplete="name" value="${esc(B.details.name || '')}" required><span class="err">${L('errName')}</span></div>
        <div class="f"><label for="p-phone">${L('phone')}</label><div class="phone"><span>+30</span><input id="p-phone" type="tel" inputmode="tel" autocomplete="tel-national" value="${esc(B.details.phone || '')}" required></div><span class="err">${L('errPhone')}</span></div>
        <button type="submit" class="btn btn-dark">${AL('save')}</button></form>`;
    $('#prof-form').onsubmit = e => {
      e.preventDefault();
      const name = $('#p-name').value.trim(), phone = $('#p-phone').value.trim();
      const okN = name.length >= 3, okP = phone.replace(/\D/g, '').length >= 10;
      $('#p-name').closest('.f').classList.toggle('bad', !okN); $('#p-phone').closest('.f').classList.toggle('bad', !okP);
      if (!okN) return $('#p-name').focus(); if (!okP) return $('#p-phone').focus();
      finishLogin({ email:loginEmail, name, phone });
    };
    setTimeout(() => { const el = $('#p-name'); if (el) el.focus(); }, 30);
  }
}
function finishLogin(u, admin){
  user = { email:u.email, name:u.name, phone:u.phone, role:u.role || 'customer' };
  store.set('fa-user', user);
  const users = store.get('fa-users', {}); users[user.email.toLowerCase()] = user; store.set('fa-users', users);
  updateAcctBtn();
  if (admin) { loginStep = 'adminIn'; renderLogin(); return; }
  closeLogin();
  const then = afterLogin; afterLogin = null;
  if (then) then(); else goAccount();
}
function logout(){ user = null; store.set('fa-user', null); updateAcctBtn(); location.hash = '#top'; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-account]'); const l = e.target.closest('[data-account-link]');
  if (!b && !l) return;
  e.preventDefault(); closeMenu();
  if (user) goAccount(); else openLogin('');
});

// ---- My bookings page ----
const startsAt = b => { const d = parseYmd(b.date); d.setMinutes(b.time); return d; };
const mine = () => myBookings.filter(b => user && b.email === user.email);
let confirmCancelId = null, profileSaved = false;
function renderAccount(){
  if (!user) return;
  const now = new Date(), list = mine();
  const up = list.filter(b => b.status !== 'cancelled' && startsAt(b) >= now).sort((a, b) => startsAt(a) - startsAt(b));
  const past = list.filter(b => b.status === 'cancelled' || startsAt(b) < now).sort((a, b) => startsAt(b) - startsAt(a));
  $('#acc-head').innerHTML = `<p class="eyebrow">${AL('my')}</p><h1>${esc(AL('hello')(user.name.split(' ')[0]))}</h1>
    <div class="demo-banner" role="note" style="max-width:760px"><span aria-hidden="true">ⓘ</span><span>${AL('accDemo')}</span></div>
    <div class="row">${isAdmin() ? `<a class="btn btn-gold" href="${esc(C.studio.adminUrl)}" target="_blank" rel="noopener">${AL('openAdmin')} ↗</a>` : ''}<button type="button" class="btn ${isAdmin() ? 'btn-line' : 'btn-dark'}" data-book>${AL('book')}</button></div>`;
  const card = (b, isPast) => {
    const d = parseYmd(b.date), names = b.services.map(id => { const s = svcById(id); return s ? tx(s.name) : id; }).join(' · ');
    const hoursLeft = (startsAt(b) - now) / 3600000, canChange = !isPast && hoursLeft >= CANCEL_HOURS;
    return `<article class="bcard ${isPast ? 'past' : ''} ${b.status === 'cancelled' ? 'cancelled' : ''}">
      <div class="dt"><small>${L('days')[d.getDay()].slice(0, 3)}</small><b>${d.getDate()}</b><small>${L('monthsG')[d.getMonth()].slice(0, 3)} · ${hhmm(b.time)}</small></div>
      <div><h3>${esc(names)}${b.status === 'cancelled' ? `<span class="tag-st">${AL('cancelled')}</span>` : `<span class="tag-st demo">${AL('demoTag')}</span>`}</h3>
        <p class="meta">${longDate(d)} · ${hhmm(b.time)}–${hhmm(b.time + b.dur)} · ${fmtDur(b.dur, b.approx)} · ${(b.from ? L('from') + ' ' : '')}€${b.price}</p>
        <div class="acts">${isPast
          ? `<button type="button" class="btn btn-line btn-sm" data-rebook="${b.id}">${AL('rebook')}</button>`
          : canChange
            ? `<button type="button" class="btn btn-line btn-sm" data-resched="${b.id}">${AL('change')}</button><button type="button" class="btn btn-line btn-sm" data-cancel="${b.id}">${AL('cancel')}</button>`
            : `<span class="muted" style="font-size:.88rem">${AL('tooLate')(CANCEL_HOURS)}</span>`}</div>
        ${confirmCancelId === b.id ? `<div class="confirm-cancel" role="alert"><span>${AL('cancelQ')}</span><button type="button" class="btn btn-dark btn-sm" data-yes="${b.id}">${AL('yesCancel')}</button><button type="button" class="btn btn-line btn-sm" data-keep>${AL('keep')}</button></div>` : ''}
      </div></article>`;
  };
  $('#acc-bookings').innerHTML = `<h2>${AL('upcoming')}</h2>
    ${up.length ? up.map(b => card(b, false)).join('') : `<div class="acc-empty"><p>${AL('none')}</p><button type="button" class="btn btn-dark btn-sm" data-book>${AL('book')}</button></div>`}
    ${past.length ? `<h2 class="small">${AL('past')}</h2>${past.map(b => card(b, true)).join('')}` : ''}`;
  $('#acc-profile').innerHTML = `<form class="profile" id="acc-form" novalidate><h2>${AL('profile')}</h2>
      <div class="f"><label for="a-name">${L('name')}</label><input id="a-name" autocomplete="name" value="${esc(user.name)}"></div>
      <div class="f"><label for="a-phone">${L('phone')}</label><div class="phone"><span>+30</span><input id="a-phone" type="tel" value="${esc(user.phone)}"></div><span class="err">${L('errPhone')}</span></div>
      <div class="f"><label for="a-email">${L('email')}</label><input id="a-email" type="email" value="${esc(user.email)}" disabled></div>
      <button type="submit" class="btn btn-dark btn-sm">${AL('saveBtn')}</button><span class="saved" role="status">${profileSaved ? AL('savedOk') : ''}</span>
      <button type="button" class="link" id="a-logout" style="align-self:flex-start">${AL('logout')}</button></form>`;
  profileSaved = false;
  $('#acc-form').onsubmit = e => {
    e.preventDefault(); const ph = $('#a-phone').value.trim();
    const ok = ph.replace(/\D/g, '').length >= 10; $('#a-phone').closest('.f').classList.toggle('bad', !ok); if (!ok) return;
    user.name = $('#a-name').value.trim() || user.name; user.phone = ph;
    store.set('fa-user', user); const users = store.get('fa-users', {}); users[user.email.toLowerCase()] = user; store.set('fa-users', users);
    profileSaved = true; updateAcctBtn(); renderAccount();
  };
  $('#a-logout').onclick = logout;
  $$('[data-cancel]').forEach(b => b.onclick = () => { confirmCancelId = b.dataset.cancel; renderAccount(); const y = $(`[data-yes="${confirmCancelId}"]`); if (y) y.focus(); });
  $$('[data-keep]').forEach(b => b.onclick = () => { confirmCancelId = null; renderAccount(); });
  // >>> CONNECT HERE: cancel via API (refund the deposit if within the policy)
  $$('[data-yes]').forEach(b => b.onclick = () => { const bk = myBookings.find(x => x.id === b.dataset.yes); if (bk) bk.status = 'cancelled'; saveMine(); confirmCancelId = null; renderAccount(); });
  $$('[data-resched]').forEach(b => b.onclick = () => { const bk = myBookings.find(x => x.id === b.dataset.resched); startReschedule(bk); });
  $$('[data-rebook]').forEach(b => b.onclick = () => { const bk = myBookings.find(x => x.id === b.dataset.rebook); resetBooking(); B.sel = bk.services.filter(id => svcById(id) && bookable(svcById(id))); persist(); openBooking(); });
}
function startReschedule(bk){
  resetBooking();
  B.sel = bk.services.filter(id => svcById(id)); B.reschedule = bk.id; persist();
  openBooking(); go(2);
}
function recordBooking(){
  if (!user) return null;
  const t = totals();
  if (B.reschedule) {
    const old = myBookings.find(b => b.id === B.reschedule);
    if (old) Object.assign(old, { date:B.date, time:B.time, dur:t.dur, price:t.price, from:t.from, approx:t.approx, services:[...B.sel] });
    saveMine(); return old;
  }
  const bk = { id:'b' + Date.now(), email:user.email, services:[...B.sel], date:B.date, time:B.time, dur:t.dur, price:t.price, from:t.from, approx:t.approx, status:'requested', created:Date.now() };
  myBookings.push(bk); saveMine(); return bk;
}

/* ---------------- small UI ---------------- */
let scrollLocks = 0;
function lockScroll(on){ scrollLocks = Math.max(0, scrollLocks + (on ? 1 : -1)); document.body.style.overflow = scrollLocks ? 'hidden' : ''; }
const nav = $('#nav');
function closeMenu(){ document.body.classList.remove('menu-open'); $('#burger').setAttribute('aria-expanded', 'false'); }
$('#burger').onclick = () => { const o = document.body.classList.toggle('menu-open'); $('#burger').setAttribute('aria-expanded', String(o)); };
$$('#mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 8);
  $('#m-cta').classList.toggle('show', scrollY > innerHeight * 0.7 && !$('#page-home').hidden);
}, { passive:true });
$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

// legal dialogs
document.addEventListener('click', e => {
  const b = e.target.closest('[data-legal]'); if (!b) return;
  e.preventDefault();
  const k = b.dataset.legal;
  $('#legal-title').textContent = L(k + 'T');
  $('#legal-body').innerHTML = L(k).map(p => `<p>${esc(p)}</p>`).join('');
  $('#legal').classList.add('show'); lockScroll(true); $('#legal-close').focus();
});
const closeLegal = () => { if ($('#legal').classList.contains('show')) { $('#legal').classList.remove('show'); lockScroll(false); } };
$('#legal-close').onclick = closeLegal;
$('#legal').addEventListener('click', e => { if (e.target.id === 'legal') closeLegal(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#legal').classList.contains('show')) return closeLegal();
    if ($('#login').classList.contains('show')) return closeLogin();
    if ($('#lightbox').classList.contains('show')) return closeLb();
    if (B.open) return closeBooking();
    closeMenu();
  }
  if ($('#lightbox').classList.contains('show')) {
    if (e.key === 'ArrowLeft') $('#lb-prev').click();
    if (e.key === 'ArrowRight') $('#lb-next').click();
  }
});

// reveal on scroll
let io = null;
function revealAll(){
  const els = $$('.rv:not(.in), .rv-img:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  if (!io) io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold:.12, rootMargin:'0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

function renderAll(){
  bindContent(); renderMenu(); renderGallery(); renderReels(); renderReviews(); renderContact(); renderServicesPage();
  if (B.open) renderBooking(true);
  updateAcctBtn(); if (!$('#page-account').hidden) renderAccount(); if ($('#login').classList.contains('show')) renderLogin();
  revealAll();
}

/* ---------------- start ---------------- */
captureGreek();
$('#year').textContent = new Date().getFullYear();
let savedLang = null; try { savedLang = localStorage.getItem('fa-lang'); } catch (e) {}
setLang(savedLang === 'en' ? 'en' : 'el');
route();
requestAnimationFrame(() => document.body.classList.add('loaded'));
window.FA = { openBooking, B };   // handy for testing in the console
})();
