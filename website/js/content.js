/* =====================================================================
   FLORA APOSTOLIDOU — EDITABLE CONTENT
   Change prices, services, hours, photos and texts here.
   Every text has a Greek (el) and English (en) version.
   ===================================================================== */

window.CONTENT = {

  studio: {
    name: 'Flora Apostolidou',
    address: { el: 'Φιλολάου 188Α, Άγιος Αρτέμιος, Αθήνα', en: 'Filolaou 188A, Agios Artemios, Athens' },
    metro:   { el: '13 λεπτά με τα πόδια από το μετρό Άγιος Ιωάννης', en: '13 minutes’ walk from Agios Ioannis metro' },
    mapsQuery: 'Φιλολάου 188Α, Αθήνα',
    phone: '',            // e.g. '+30 210 000 0000'  (empty = shows "add phone")
    email: '',            // e.g. 'hello@floraapostolidou.gr'
    whatsapp: '',         // e.g. '306900000000' (numbers only) — shows the floating WhatsApp button when set
    instagram: 'flora.apostolidou',
    // Admin login through the website: these emails are asked for a password and sent to the admin.
    // Real version: the role comes from the database (profiles.role = 'admin'), not from this list.
    adminEmails: ['flora@floraapostolidou.gr'],
    adminUrl: '../admin/index.html',   // real version: '/admin'
    rating: {             // shown as editable content, NOT live data
      value: '5,0', count: 224, source: 'Treatwell',
      url: 'https://www.treatwell.gr/katasthma/flora-apostolidou/'
    }
  },

  // Opening hours. Minutes from midnight. 0 = Sunday ... 6 = Saturday. null = closed.
  openingHours: { 0: null, 1: null, 2: [540, 1260], 3: [540, 1260], 4: [540, 1260], 5: [540, 1260], 6: [540, 1020] },
  hoursText: [
    { days: { el: 'Τρίτη – Παρασκευή', en: 'Tuesday – Friday' }, time: '09:00 – 21:00' },
    { days: { el: 'Σάββατο', en: 'Saturday' }, time: '09:00 – 17:00' },
    { days: { el: 'Κυριακή – Δευτέρα', en: 'Sunday – Monday' }, time: { el: 'Κλειστά', en: 'Closed' } }
  ],
  closedDates: ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-06'],
  bookingDaysAhead: 60,

  /* Services. price: number in € (null = "price on request", not bookable online)
     from: true shows "from €X". approx: true marks an estimated duration (~). */
  categories: [
    {
      id: 'nails',
      name: { el: 'Νύχια', en: 'Nails' },
      intro: { el: 'Μανικιούρ, ημιμόνιμο και τεχνητά νύχια με καθαρή, ακριβή δουλειά.', en: 'Manicures, gel polish and nail extensions with clean, precise work.' },
      services: [
        { id: 'semi', name: { el: 'Ημιμόνιμο combi, ενισχυμένο', en: 'Reinforced gel polish manicure' }, desc: { el: 'Combi manicure με ενισχυμένο ημιμόνιμο που μένει λαμπερό για εβδομάδες.', en: 'Combi manicure with reinforced gel polish that stays glossy for weeks.' }, dur: 75, price: 25, img: 'images/manicure/semi-permanent-combi.jpg', popular: true },
        { id: 'combi', name: { el: 'Combi manicure', en: 'Combi manicure' }, desc: { el: 'Περιποίηση επωνυχίων και σχήματος, χωρίς χρώμα.', en: 'Cuticle care and shaping, no colour.' }, dur: 40, price: 18, img: 'images/manicure/combi-manicure.jpg' },
        { id: 'colour', name: { el: 'Μανικιούρ με απλό χρώμα', en: 'Manicure with polish' }, desc: { el: 'Κλασικό μανικιούρ με το χρώμα της επιλογής σας.', en: 'Classic manicure with the polish of your choice.' }, dur: 40, price: 18, img: 'images/manicure/manicure-colour.jpg' },
        { id: 'artificial', name: { el: 'Τεχνητά νύχια', en: 'Nail extensions' }, desc: { el: 'Acrylic ή acrygel, στο σχήμα και μήκος που θέλετε.', en: 'Acrylic or acrygel, in the shape and length you want.' }, dur: 90, approx: true, price: 40, from: true, img: 'images/manicure/artificial-nails.jpg' },
        { id: 'biab', name: { el: 'BIAB', en: 'BIAB' }, desc: { el: 'Builder gel για δυνατά, φυσικά νύχια.', en: 'Builder gel for strong, natural nails.' }, dur: null, price: null, img: 'images/manicure/biab.svg' },
        { id: 'nailart', name: { el: 'Nail art', en: 'Nail art' }, desc: { el: 'Σχέδια και λεπτομέρειες για κάθε στιλ.', en: 'Designs and details for every style.' }, dur: null, price: null, img: 'images/manicure/nail-art.jpg' },
        { id: 'rm-semi', name: { el: 'Αφαίρεση ημιμόνιμου', en: 'Gel polish removal' }, desc: { el: 'Ήπια αφαίρεση χωρίς να ταλαιπωρηθεί το νύχι.', en: 'Gentle removal that protects the nail.' }, dur: 15, price: 7, img: 'images/manicure/removal.svg' },
        { id: 'rm-gel', name: { el: 'Αφαίρεση gel / acrygel / acrylic', en: 'Gel / acrygel / acrylic removal' }, desc: { el: 'Ασφαλής αφαίρεση τεχνητών νυχιών.', en: 'Safe removal of nail extensions.' }, dur: 15, price: 10, img: 'images/manicure/removal.svg' }
      ]
    },
    {
      id: 'pedicure',
      name: { el: 'Πεντικιούρ', en: 'Pedicure' },
      intro: { el: 'Πολύ προσεγμένο πεντικιούρ σε πεντακάθαρο χώρο.', en: 'A meticulous pedicure in a spotless space.' },
      services: [
        { id: 'pedi', name: { el: 'Πεντικιούρ', en: 'Pedicure' }, desc: { el: 'Περιποίηση, σχήμα και χρώμα. Ρωτήστε για τις επιλογές.', en: 'Care, shaping and colour. Ask about the options.' }, dur: 45, approx: true, price: 8, from: true, img: 'images/pedicure/pedicure.svg', popular: true },
        { id: 'massage', name: { el: 'Μασάζ ποδιών', en: 'Foot massage' }, desc: { el: 'Χαλαρωτικό μασάζ, ιδανικό μαζί με πεντικιούρ.', en: 'A relaxing massage, ideal with a pedicure.' }, dur: 15, price: 8, img: 'images/pedicure/foot-massage.svg' },
        { id: 'rm-pedi', name: { el: 'Αφαίρεση πεντικιούρ', en: 'Pedicure polish removal' }, desc: { el: 'Αφαίρεση χρώματος από τα πόδια.', en: 'Polish removal for toes.' }, dur: 15, price: 7, img: 'images/pedicure/pedicure.svg' }
      ]
    },
    {
      id: 'beauty',
      name: { el: 'Φρύδια, βλεφαρίδες & ομορφιά', en: 'Brows, lashes & beauty' },
      intro: { el: 'Το σωστό πλαίσιο για το βλέμμα σας.', en: 'The right frame for your eyes.' },
      services: [
        { id: 'brow', name: { el: 'Σχηματισμός φρυδιών', en: 'Brow shaping' }, desc: { el: 'Καθαρό σχήμα που ταιριάζει στο πρόσωπό σας.', en: 'A clean shape that suits your face.' }, dur: 20, price: 15, img: 'images/beauty/brow-shaping.jpg' },
        { id: 'brow-tint', name: { el: 'Σχηματισμός & βαφή φρυδιών', en: 'Brow shaping & tint' }, desc: { el: 'Σχήμα και χρώμα για πιο έντονο αποτέλεσμα.', en: 'Shape and colour for a defined look.' }, dur: 45, price: 20, img: 'images/beauty/brow-tint.jpg' },
        { id: 'brow-lam', name: { el: 'Brow lamination & tint', en: 'Brow lamination & tint' }, desc: { el: 'Γεμάτα, περιποιημένα φρύδια που κρατούν εβδομάδες.', en: 'Full, groomed brows that last for weeks.' }, dur: 60, price: 45, img: 'images/beauty/brow-lamination.jpg', popular: true },
        { id: 'lash', name: { el: 'Lash lift & tint', en: 'Lash lift & tint' }, desc: { el: 'Φυσική καμπύλη και χρώμα στις βλεφαρίδες σας.', en: 'A natural curl and colour for your own lashes.' }, dur: 45, price: 40, img: 'images/beauty/lash-lift.jpg' },
        { id: 'combo', name: { el: 'Brow lamination, lash lift & tint', en: 'Brow lamination, lash lift & tint' }, desc: { el: 'Φρύδια και βλεφαρίδες μαζί, σε ένα ραντεβού.', en: 'Brows and lashes together in one visit.' }, dur: 90, price: 75, img: 'images/beauty/brow-lash-combo.jpg' },
        { id: 'wax', name: { el: 'Αποτρίχωση με κερί', en: 'Waxing' }, desc: { el: 'Πρόσωπο και σώμα. Η τιμή εξαρτάται από την περιοχή.', en: 'Face and body. Price depends on the area.' }, dur: 20, approx: true, price: 10, from: true, img: 'images/beauty/waxing.svg' },
        { id: 'makeup', name: { el: 'Μακιγιάζ', en: 'Makeup' }, desc: { el: 'Για εκδηλώσεις και ειδικές στιγμές.', en: 'For events and special moments.' }, dur: 60, approx: true, price: 70, from: true, img: 'images/beauty/makeup.svg' }
      ]
    }
  ],

  // Gallery. cat: manicure | nailart | pedicure | beauty | studio. Filters with no photos are hidden automatically.
  gallery: [
    { img: 'images/studio/treatment-chairs-gold-logo.jpg', w: 720, h: 1191, cat: 'studio', alt: { el: 'Καρέκλες περιποίησης μπροστά στο χρυσό λογότυπο', en: 'Treatment chairs in front of the gold logo' } },
    { img: 'images/gallery/manicure-tortoiseshell-01.jpg', w: 900, h: 1600, cat: 'manicure', alt: { el: 'Ημιμόνιμο σε ταρταρούγα', en: 'Tortoiseshell gel polish' } },
    { img: 'images/gallery/nail-art-christmas.jpg', w: 900, h: 1600, cat: 'nailart', alt: { el: 'Χριστουγεννιάτικο nail art', en: 'Christmas nail art' } },
    { img: 'images/gallery/brows-before-after.jpg', w: 736, h: 1600, cat: 'beauty', alt: { el: 'Φρύδια πριν και μετά', en: 'Brows before and after' } },
    { img: 'images/studio/studio-bright-room.jpg', w: 1280, h: 720, cat: 'studio', alt: { el: 'Ο φωτεινός χώρος του studio', en: 'The bright studio' } },
    { img: 'images/gallery/manicure-dark-red.jpg', w: 576, h: 1024, cat: 'manicure', alt: { el: 'Μπορντό ημιμόνιμο', en: 'Burgundy gel polish' } },
    { img: 'images/gallery/nail-art-almond.jpg', w: 900, h: 1600, cat: 'nailart', alt: { el: 'Nail art σε αμυγδαλωτά νύχια', en: 'Nail art on almond nails' } },
    { img: 'images/gallery/lash-lift-brows.jpg', w: 576, h: 614, cat: 'beauty', alt: { el: 'Lash lift και φρύδια', en: 'Lash lift and brows' } },
    { img: 'images/gallery/manicure-milky-nude.jpg', w: 464, h: 549, cat: 'manicure', alt: { el: 'Combi manicure σε milky nude', en: 'Combi manicure in milky nude' } },
    { img: 'images/studio/reception-desk.jpg', w: 1280, h: 720, cat: 'studio', alt: { el: 'Η υποδοχή', en: 'Reception' } },
    { img: 'images/gallery/lash-extensions.jpg', w: 464, h: 832, cat: 'beauty', alt: { el: 'Εφαρμογή βλεφαρίδων', en: 'Lash application' } },
    { img: 'images/gallery/manicure-tortoiseshell-02.jpg', w: 900, h: 1600, cat: 'manicure', alt: { el: 'Ημιμόνιμο σε ταρταρούγα', en: 'Tortoiseshell gel polish' } },
    { img: 'images/studio/manicure-stations.jpg', w: 1280, h: 720, cat: 'studio', alt: { el: 'Οι πάγκοι μανικιούρ', en: 'The manicure stations' } },
    { img: 'images/gallery/brows-result.jpg', w: 464, h: 832, cat: 'beauty', alt: { el: 'Αποτέλεσμα φρυδιών', en: 'Brow result' } },
    { img: 'images/studio/team-at-work.jpg', w: 1280, h: 720, cat: 'studio', alt: { el: 'Η ομάδα στη δουλειά', en: 'The team at work' } },
    { img: 'images/gallery/brow-shaping.jpg', w: 464, h: 832, cat: 'beauty', alt: { el: 'Σχηματισμός φρυδιών', en: 'Brow shaping' } }
  ],

  // Short videos (silent, looping). poster = still image shown before playing.
  reels: [
    { src: 'videos/combi-milky-nude.mp4', poster: 'videos/combi-milky-nude.jpg', title: { el: 'Combi manicure · milky nude', en: 'Combi manicure · milky nude' } },
    { src: 'videos/dark-red-nails.mp4', poster: 'videos/dark-red-nails.jpg', title: { el: 'Μπορντό ημιμόνιμο', en: 'Burgundy gel polish' } },
    { src: 'videos/lash-lift.mp4', poster: 'videos/lash-lift.jpg', title: { el: 'Lash lift', en: 'Lash lift' } },
    { src: 'videos/blue-nails.mp4', poster: 'videos/blue-nails.jpg', title: { el: 'Blue nails', en: 'Blue nails' } },
    { src: 'videos/brow-shaping.mp4', poster: 'videos/brow-shaping.jpg', title: { el: 'Σχηματισμός φρυδιών', en: 'Brow shaping' } },
    { src: 'videos/lash-extensions.mp4', poster: 'videos/lash-extensions.jpg', title: { el: 'Βλεφαρίδες', en: 'Lashes' } }
  ],

  // Reviews. demo: true = placeholder, clearly labelled on the site until replaced.
  reviews: [
    { text: { el: 'Πολύ προσεγμένο πεντικιούρ, πεντακάθαρος χώρος.', en: 'A very meticulous pedicure, a spotless space.' }, lang: 'el', original: 'Πολυ προσεγμένο πεντικιουρ, πεντακαθαρος χωρος', who: { el: 'Πελάτισσα', en: 'Client' }, source: 'Treatwell' },
    { text: { el: 'Πολύ καθαρή δουλειά.', en: 'Very clean work.' }, lang: 'el', original: 'Πολύ καθαρή και δουλειά', who: { el: 'Πελάτισσα', en: 'Client' }, source: 'Treatwell' },
    { text: { el: 'Εδώ θα μπει μια πραγματική κριτική πελάτισσας.', en: 'A real client review will go here.' }, who: { el: 'Demo', en: 'Demo' }, demo: true }
  ]
};
