/* ==========================================================================
   TOUT le contenu du site est ici. Modifie uniquement ce fichier.

   LANGUES
   - `languages` : les langues actives. La PREMIÈRE est la langue par défaut.
     Une seule langue  -> pas de bouton de langue dans le menu.
     Plusieurs langues -> un bouton apparaît dans le menu pour en changer.
     Exemples : ['fr']   ['fr', 'en']   ['ar', 'fr', 'en']
   - Chaque texte peut être :
       une simple chaîne  'Bonjour'                      (identique partout)
       ou un objet        { fr: 'Bonjour', en: 'Hello', ar: 'مرحبا' }
     Si une langue manque dans un objet, la langue par défaut est utilisée.
   - L'arabe passe automatiquement en droite-à-gauche.

   IMAGES : laisse `images` vide pour des visuels provisoires, ou liste des
   chemins, ex. images: ['img/marque-01/1.jpg', 'img/marque-01/2.jpg'] (4:5).
   ========================================================================== */
window.SITE = {
  languages: ['fr', 'en', 'ar'],

  title: 'Muhammed Hannachi · Portfolio',
  name: { fr: 'Muhammed Hannachi', en: 'Muhammed Hannachi', ar: 'محمد حناشي' },   // grand titre pixel
  avatar: '',            // ex. 'img/avatar.jpg' (vide = initiale dans un cercle)
  music: '',             // ex. 'audio/piste.mp3' (vide = la radio s'anime sans son)

  nav: {
    home: { fr: 'Accueil', en: 'Home', ar: 'الرئيسية' },
    work: { fr: 'Projets', en: 'Work', ar: 'أعمالي' },
    about: { fr: 'À propos', en: 'About', ar: 'من أنا' },
    contact: { fr: 'Contact', en: 'Contact', ar: 'تواصل' }
  },

  hero: {
    kicker: { fr: 'Disponible pour de nouveaux projets', en: 'Available for new projects', ar: 'متاح لمشاريع جديدة' },
    sub: {
      fr: 'Motion & graphic designer basé en Tunisie. Ajoute ici une phrase sur ta spécialité et ce qui distingue ta façon de travailler.',
      en: 'Motion & graphic designer based in Tunisia. Add a sentence here about your specialty and what sets your work apart.',
      ar: 'مصمم موشن وجرافيك من تونس. أضف هنا جملة عن تخصصك وما الذي يميّز طريقتك في العمل.'
    },
    cta1: { fr: 'Voir mes projets', en: 'See my work', ar: 'شاهد أعمالي' },
    cta2: { fr: 'Me contacter', en: 'Contact me', ar: 'تواصل معي' },
    clients: 20,                       // nombre affiché sur le compteur
    clientsLabel: { fr: 'clients à ce jour', en: 'clients so far', ar: 'عميل حتى الآن' },
    musicPlay: { fr: 'Lancer la musique', en: 'Play music', ar: 'شغّل الموسيقى' },
    musicPause: { fr: 'Couper la musique', en: 'Pause music', ar: 'إيقاف الموسيقى' },
    // 5 autocollants posés sur la carte. Clés prêtes : 'ps' 'ai' 'ae' 'pr' 'claude' 'chatgpt' 'magnific'
    // ou un texte court ('Fg'), ou ton propre fichier : { img: 'img/logo.svg' }
    tools: ['ps', 'ai', 'claude', 'chatgpt', 'magnific'],
    // punaises sur la carte : [libellé, x%, y%] par rapport au bureau
    pins: [
      [{ fr: 'Ville 1', en: 'City 1', ar: 'المدينة 1' }, 41.25, 50.7],
      [{ fr: 'Ville 2', en: 'City 2', ar: 'المدينة 2' }, 54.83, 31.51],
      [{ fr: 'Ville 3', en: 'City 3', ar: 'المدينة 3' }, 65.62, 39.01],
      [{ fr: 'Ville 4', en: 'City 4', ar: 'المدينة 4' }, 76.94, 46.95],
      [{ fr: 'Ville 5', en: 'City 5', ar: 'المدينة 5' }, 60.75, 51.25]
    ]
  },

  // bandeaux défilants (toujours en lettres latines, comme sur le design)
  band1: ['MOTION DESIGN', 'GRAPHIC DESIGN', 'SERVICE THREE', 'SERVICE FOUR', 'SERVICE FIVE'],
  band2: ['YOUR SLOGAN HERE', 'SECOND SLOGAN', 'CITY · CITY · CITY', 'AVAILABLE WORLDWIDE', 'SINCE 0000'],

  work: {
    title: { fr: 'Projets', en: 'Work', ar: 'أعمالي' },
    sub: {
      fr: 'Une ligne courte qui décrit le type de projets présentés ici',
      en: 'A short line describing the kind of projects shown here',
      ar: 'سطر قصير يصف نوع المشاريع التي تعرضها هنا'
    },
    all: { fr: 'Tout', en: 'All', ar: 'الكل' },
    cats: [
      ['mo', { fr: 'Motion design', en: 'Motion design', ar: 'موشن ديزاين' }],
      ['gr', { fr: 'Design graphique', en: 'Graphic design', ar: 'تصميم جرافيك' }]
    ],
    // c = catégorie, n = nom, s = accroche, d = domaine, color = teinte de la visionneuse et du visuel provisoire
    projects: [
      { c: 'mo', n: { fr: 'Projet 01', en: 'Project 01', ar: 'مشروع 01' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Vidéo promo', en: 'Promo video', ar: 'فيديو ترويجي' }, color: '#5b6fd6', count: 6, images: [] },
      { c: 'mo', n: { fr: 'Projet 02', en: 'Project 02', ar: 'مشروع 02' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Vidéo explicative', en: 'Explainer video', ar: 'فيديو توضيحي' }, color: '#3aa6a0', count: 6, images: [] },
      { c: 'mo', n: { fr: 'Projet 03', en: 'Project 03', ar: 'مشروع 03' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Réseaux sociaux', en: 'Social media', ar: 'تواصل اجتماعي' }, color: '#c7503f', count: 8, images: [] },
      { c: 'mo', n: { fr: 'Projet 04', en: 'Project 04', ar: 'مشروع 04' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Animation de logo', en: 'Logo animation', ar: 'تحريك شعار' }, color: '#d39a3a', count: 5, images: [] },
      { c: 'mo', n: { fr: 'Projet 05', en: 'Project 05', ar: 'مشروع 05' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Réseaux sociaux', en: 'Social media', ar: 'تواصل اجتماعي' }, color: '#4a8fd0', count: 9, images: [] },
      { c: 'mo', n: { fr: 'Projet 06', en: 'Project 06', ar: 'مشروع 06' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Publicité', en: 'Advertising', ar: 'إعلان' }, color: '#8a5fc0', count: 6, images: [] },
      { c: 'mo', n: { fr: 'Projet 07', en: 'Project 07', ar: 'مشروع 07' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: 'Reel', color: '#c85c9a', count: 7, images: [] },
      { c: 'mo', n: { fr: 'Projet 08', en: 'Project 08', ar: 'مشروع 08' }, s: { fr: 'Courte description du projet', en: 'Short project description', ar: 'وصف قصير للمشروع' }, d: { fr: 'Vidéo promo', en: 'Promo video', ar: 'فيديو ترويجي' }, color: '#5aa860', count: 6, images: [] },
      { c: 'gr', n: { fr: 'Marque 01', en: 'Brand 01', ar: 'علامة 01' }, s: { fr: 'Courte description de l\'identité', en: 'Short identity description', ar: 'وصف قصير للهوية' }, d: { fr: 'Identité visuelle', en: 'Visual identity', ar: 'هوية بصرية' }, color: '#2f8f6d', count: 10, images: [] },
      { c: 'gr', n: { fr: 'Marque 02', en: 'Brand 02', ar: 'علامة 02' }, s: { fr: 'Courte description de l\'identité', en: 'Short identity description', ar: 'وصف قصير للهوية' }, d: { fr: 'Identité visuelle', en: 'Visual identity', ar: 'هوية بصرية' }, color: '#b06a3a', count: 10, images: [] },
      { c: 'gr', n: { fr: 'Marque 03', en: 'Brand 03', ar: 'علامة 03' }, s: { fr: 'Courte description de l\'identité', en: 'Short identity description', ar: 'وصف قصير للهوية' }, d: { fr: 'Refonte', en: 'Rebrand', ar: 'إعادة هوية' }, color: '#3a5fd0', count: 5, images: [] },
      { c: 'gr', n: { fr: 'Marque 04', en: 'Brand 04', ar: 'علامة 04' }, s: { fr: 'Courte description de l\'identité', en: 'Short identity description', ar: 'وصف قصير للهوية' }, d: { fr: 'Logo', en: 'Logo', ar: 'شعار' }, color: '#b9a06a', count: 4, images: [] }
    ]
  },

  about: {
    title: { fr: 'À propos', en: 'About me', ar: 'من أنا؟' },
    paragraphs: [
      {
        fr: 'Premier paragraphe : d\'où tu viens, depuis quand tu travailles et avec qui tu as collaboré.',
        en: 'First paragraph: where you are from, how long you have been working and who you have worked with.',
        ar: 'فقرة أولى عنك: من أين أنت، منذ متى تعمل، ومع من تعاملت.'
      },
      {
        fr: 'Deuxième paragraphe : ce que tu conçois précisément et comment tu abordes ton travail.',
        en: 'Second paragraph: what exactly you design and how you approach your work.',
        ar: 'فقرة ثانية: ما الذي تصمّمه بالتحديد وكيف تفكّر في عملك.'
      }
    ],
    stats: [
      ['+0', { fr: 'ans d\'expérience', en: 'years of experience', ar: 'سنوات خبرة' }],
      ['00', { fr: 'clients', en: 'clients', ar: 'عميل' }],
      ['00', { fr: 'projets', en: 'projects', ar: 'مشروع' }]
    ],
    servicesTitle: { fr: 'Ce que je propose', en: 'What I offer', ar: 'ماذا أقدّم' },
    services: [
      'Motion design',
      { fr: 'Design graphique', en: 'Graphic design', ar: 'تصميم جرافيك' },
      { fr: 'Identité visuelle', en: 'Visual identity', ar: 'هوية بصرية' },
      'Reels',
      { fr: 'Montage vidéo', en: 'Video editing', ar: 'مونتاج' },
      { fr: 'Visuels IA', en: 'AI visuals', ar: 'صور بالذكاء الاصطناعي' }
    ],
    journeyTitle: { fr: 'Parcours', en: 'Experience', ar: 'مسيرتي' },
    // logo : chemin d'une image, ou vide pour afficher la première lettre
    jobs: [
      {
        co: { fr: 'Nom de l\'entreprise', en: 'Company name', ar: 'اسم الشركة' }, place: { fr: 'Pays', en: 'Country', ar: 'البلد' },
        role: { fr: 'Intitulé du poste · temps plein', en: 'Job title · full-time', ar: 'المسمى الوظيفي · دوام كامل' },
        desc: { fr: 'Une ligne qui décrit ce que tu as fait dans cette expérience.', en: 'One line describing what you did in this role.', ar: 'سطر يصف ما قمت به في هذه التجربة.' },
        time: { fr: '2025 – aujourd\'hui', en: '2025 – present', ar: '2025 – الآن' }, logo: ''
      },
      {
        co: { fr: 'Freelance', en: 'Freelance', ar: 'عمل حر' }, place: { fr: 'À distance', en: 'Remote', ar: 'عن بُعد' },
        role: { fr: 'Motion & graphic designer', en: 'Motion & graphic designer', ar: 'مصمم موشن وجرافيك' },
        desc: { fr: 'Une ligne qui décrit ce que tu as fait dans cette expérience.', en: 'One line describing what you did in this role.', ar: 'سطر يصف ما قمت به في هذه التجربة.' },
        time: { fr: '2023 – aujourd\'hui', en: '2023 – present', ar: '2023 – الآن' }, logo: ''
      },
      {
        co: { fr: 'Nom de l\'entreprise', en: 'Company name', ar: 'اسم الشركة' }, place: { fr: 'Pays', en: 'Country', ar: 'البلد' },
        role: { fr: 'Intitulé du poste · temps partiel', en: 'Job title · part-time', ar: 'المسمى الوظيفي · دوام جزئي' },
        desc: { fr: 'Une ligne qui décrit ce que tu as fait dans cette expérience.', en: 'One line describing what you did in this role.', ar: 'سطر يصف ما قمت به في هذه التجربة.' },
        time: '2024 – 2025', logo: ''
      }
    ],
    edu: { fr: 'Diplôme, nom de l\'université', en: 'Degree, university name', ar: 'الشهادة، اسم الجامعة' }
  },

  contact: {
    title: { fr: 'Travaillons ensemble', en: 'Let us talk', ar: 'لنعمل معًا' },
    text: {
      fr: 'Écris ici une courte invitation à te contacter : le type de projets que tu recherches et comment te joindre.',
      en: 'Write a short invitation here: the kind of projects you are looking for and how to reach you.',
      ar: 'اكتب هنا دعوة قصيرة للتواصل: ما نوع المشاريع التي تبحث عنها وكيف يراسلك العميل.'
    },
    // [libellé, valeur affichée, lien]
    links: [
      [{ fr: 'WhatsApp', en: 'WhatsApp', ar: 'واتساب' }, '+000 00 000 000', '#'],
      [{ fr: 'E-mail', en: 'Email', ar: 'البريد الإلكتروني' }, 'you@example.com', 'mailto:you@example.com'],
      [{ fr: 'Instagram', en: 'Instagram', ar: 'إنستغرام' }, '@username', '#'],
      [{ fr: 'LinkedIn', en: 'LinkedIn', ar: 'لينكدإن' }, 'in/username', '#'],
      [{ fr: 'Behance', en: 'Behance', ar: 'بيهانس' }, 'Portfolio', '#']
    ]
  },

  footer: { fr: '© 2026 Muhammed Hannachi', en: '© 2026 Muhammed Hannachi', ar: '© 2026 محمد حناشي' },

  // petits textes d'interface (visionneuse de projets, compteurs)
  ui: {
    file: { fr: 'Dossier n°', en: 'File no.', ar: 'ملف رقم' },
    field: { fr: 'Domaine', en: 'Field', ar: 'المجال' },
    section: { fr: 'Catégorie', en: 'Category', ar: 'القسم' },
    count: { fr: 'Images', en: 'Images', ar: 'عدد الصور' },
    by: { fr: 'Design', en: 'Design', ar: 'التصميم' },
    paused: { fr: '❚❚ En pause · cliquer pour relancer', en: '❚❚ Paused · click to resume', ar: '❚❚ متوقف · اضغط للتشغيل' },
    images: {
      fr: n => n + (n > 1 ? ' images' : ' image'),
      en: n => n + (n > 1 ? ' images' : ' image'),
      ar: n => n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتان' : n <= 10 ? n + ' صور' : n + ' صورة'
    },
    projects: {
      fr: n => n + (n > 1 ? ' projets' : ' projet'),
      en: n => n + (n > 1 ? ' projects' : ' project'),
      ar: n => n === 1 ? 'مشروع واحد' : n === 2 ? 'مشروعان' : n <= 10 ? n + ' مشاريع' : n + ' مشروعًا'
    }
  }
};
