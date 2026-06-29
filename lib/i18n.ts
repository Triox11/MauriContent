export const locales = ["fr", "ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const DEFAULT_LOCALE: Locale = "fr";
export const RTL_LOCALES: Locale[] = ["ar"];

export function isRTL(locale: Locale) {
  return RTL_LOCALES.includes(locale);
}

const dict = {
  fr: {
    // Nav
    "nav.browse": "Explorer",
    "nav.myWork": "Mes missions",
    "nav.profile": "Profil",
    "nav.myCampaigns": "Mes campagnes",
    "nav.newCampaign": "+ Nouvelle",
    "nav.admin": "Admin",
    "nav.logIn": "Se connecter",
    "nav.signUp": "S'inscrire",
    "nav.logOut": "Déconnexion",

    // Landing
    "landing.hero1": "Des créateurs authentiques.",
    "landing.hero2": "Votre argent est protégé.",
    "landing.sub":
      "MauriContent connecte les entreprises mauritaniennes avec des créateurs de contenu. Payez en avance, vos fonds sont sécurisés — les créateurs ne sont rémunérés qu'à la livraison.",
    "landing.cta.business": "Je suis une entreprise",
    "landing.cta.creator": "Je suis un créateur",
    "landing.cta.dashboard": "Mon tableau de bord",
    "landing.f1.title": "Payez, argent sécurisé",
    "landing.f1.body":
      "L'entreprise finance en avance. Les fonds restent en séquestre — personne n'y touche tant que le travail n'est pas validé.",
    "landing.f2.title": "De vrais créateurs",
    "landing.f2.body":
      "Choisissez parmi des créateurs TikTok avec leurs vraies statistiques. Regardez les brouillons avant toute publication.",
    "landing.f3.title": "Toujours payés",
    "landing.f3.body":
      "Paiement libéré dès publication — ou automatiquement après 72h. Aucun créateur ne reste impayé.",
    "landing.how.title": "Comment ça marche",
    "landing.how.1":
      "Une entreprise publie une campagne et la finance (rémunération créateurs + petite commission).",
    "landing.how.2":
      "Les créateurs parcourent et postulent avec leur profil.",
    "landing.how.3":
      "L'entreprise accepte des créateurs, examine les brouillons, demande des modifications si besoin.",
    "landing.how.4":
      "Le créateur publie la vidéo et le paiement est libéré du séquestre.",

    // Auth
    "auth.createAccount": "Créer un compte",
    "auth.createSub": "En quelques minutes. Pas de carte requise.",
    "auth.iAm": "Je suis…",
    "auth.business": "Entreprise",
    "auth.creator": "Créateur",
    "auth.name": "Nom ou raison sociale",
    "auth.phone": "Téléphone (WhatsApp / Bankily)",
    "auth.email": "Email",
    "auth.password": "Mot de passe",
    "auth.submit": "Créer mon compte",
    "auth.alreadyHave": "Déjà un compte ?",
    "auth.logIn": "Se connecter",
    "auth.welcome": "Bon retour",
    "auth.welcomeSub": "Connectez-vous à votre compte.",
    "auth.loginSubmit": "Se connecter",
    "auth.noAccount": "Pas encore de compte ?",
    "auth.signUp": "S'inscrire",
    "auth.err.role": "Choisissez si vous êtes une entreprise ou un créateur.",
    "auth.err.missing": "Remplissez votre nom, email et mot de passe.",
    "auth.err.exists": "Un compte avec cet email existe déjà.",
    "auth.err.invalid": "Email ou mot de passe incorrect.",

    // Business dashboard
    "biz.title": "Mes campagnes",
    "biz.hi": "Bonjour",
    "biz.none": "Vous n'avez pas encore de campagnes.",
    "biz.createFirst": "Créer votre première campagne",
    "biz.creators": "créateurs",
    "biz.videoEach": "vidéo(s) chacun",
    "biz.perCreator": "/ créateur",
    "biz.total": "Total",
    "biz.new": "+ Nouvelle",

    // Campaign
    "camp.new.title": "Nouvelle campagne",
    "camp.new.sub":
      "Décrivez votre besoin. Vous financerez avant la mise en ligne.",
    "camp.title": "Titre de la campagne",
    "camp.titlePh": "ex. Promouvoir notre nouveau restaurant",
    "camp.niche": "Niche / thème",
    "camp.nichePh": "ex. Cuisine, Mode, Tech",
    "camp.brief": "Brief — que doivent faire les créateurs ?",
    "camp.briefPh":
      "Expliquez le produit, le message, les hashtags obligatoires…",
    "camp.numCreators": "Nombre de créateurs",
    "camp.videosEach": "Vidéos par créateur",
    "camp.pay": "Rémunération par créateur (MRU)",
    "camp.payHelp":
      "Montant net que chaque créateur reçoit. La commission est ajoutée par-dessus.",
    "camp.creatorsLabel": "Créateurs",
    "camp.platformFee": "Commission plateforme",
    "camp.youPay": "Vous payez aujourd'hui",
    "camp.continue": "Continuer vers le paiement",
    "camp.fundTitle": "Financez la campagne pour la mettre en ligne",
    "camp.totalToPay": "Total à payer",
    "camp.bankilyNote":
      "Payez {amount} sur notre numéro marchand Bankily, puis confirmez ci-dessous. Fonds gardés en séquestre jusqu'à livraison. (Confirmation manuelle pour l'instant.)",
    "camp.fundConfirm": "J'ai payé — financer & mettre en ligne",
    "camp.fundPrompt": "Confirmez-vous avoir payé {amount} via Bankily ?",
    "camp.escrow": "Séquestre",
    "camp.held": "Retenu",
    "camp.released": "Libéré",
    "camp.status": "Statut",
    "camp.applicants": "Candidats",
    "camp.noApplicants":
      "Pas encore de candidats. Les créateurs voient votre campagne.",
    "camp.cancel": "Annuler la campagne",
    "camp.cancelRefund": "Annuler & rembourser",
    "camp.cancelPrompt":
      "Annuler cette campagne ? Si financée, vous serez intégralement remboursé.",
    "camp.back": "← Toutes mes campagnes",

    // Application review (business)
    "app.waitingDraft": "En attente du brouillon du créateur.",
    "app.waitingRevision":
      "Modifications demandées ({count}/2 utilisées). En attente du nouveau brouillon.",
    "app.watchDraft": "▶ Regarder le brouillon",
    "app.revCap":
      "Limite de révisions atteinte (2/2). Envoyé à l'admin pour arbitrage.",
    "app.approve": "Approuver",
    "app.requestRev": "Demander des modifications ({count}/2)",
    "app.sendAdmin": "Envoyer à l'admin",
    "app.approvedWait":
      "Approuvé ! En attente que le créateur publie et partage le lien.",
    "app.seePost": "🔗 Voir la publication",
    "app.autoRelease":
      "Sans action de votre part, paiement libéré automatiquement dans ~{hours}h.",
    "app.autoSoon": "Le paiement sera libéré sous peu.",
    "app.confirmRelease": "Confirmer & libérer le paiement",
    "app.confirmReleasePrompt":
      "Confirmer que la publication est en ligne et libérer le paiement ?",
    "app.paid": "✅ Payé. Paiement libéré vers la file de versements.",
    "app.viewPost": "Voir la publication",
    "app.accept": "Accepter",
    "app.reject": "Refuser",
    "app.unverified": "métriques non vérifiées",
    "app.portfolio": "Portfolio :",
    "app.link": "lien",
    "app.followers": "abonnés",
    "app.avgViews": "vues moy.",

    // Creator browse
    "cr.title": "Campagnes ouvertes",
    "cr.sub":
      "Postulez à celles qui vous correspondent. Votre rémunération est sécurisée en séquestre avant le début.",
    "cr.profileAlert":
      "Complétez votre profil pour que les entreprises voient votre TikTok.",
    "cr.none": "Aucune campagne ouverte pour le moment. Revenez bientôt.",
    "cr.perCreator": "par créateur",
    "cr.by": "par",
    "cr.videos": "vidéo(s)",
    "cr.wanted": "créateurs recherchés",
    "cr.applied": "Déjà candidaté",
    "cr.apply": "Postuler",

    // Creator profile
    "cr.profile.title": "Mon profil",
    "cr.profile.sub":
      "Les entreprises voient ça quand vous postulez. Soyez honnête — métriques affichées comme « non vérifiées ».",
    "cr.profile.saved": "Profil enregistré.",
    "cr.profile.handle": "Compte TikTok",
    "cr.profile.followers": "Abonnés",
    "cr.profile.avgViews": "Vues moyennes",
    "cr.profile.niche": "Niche",
    "cr.profile.portfolio": "Liens portfolio (un par ligne)",
    "cr.profile.note":
      "Métriques déclaratives, affichées comme « non vérifiées ».",
    "cr.profile.save": "Enregistrer le profil",

    // Creator applications
    "cr.apps.title": "Mes missions",
    "cr.apps.sub": "Vos candidatures et leur avancement.",
    "cr.apps.none": "Vous n'avez encore rien postulé.",
    "cr.apps.browse": "Explorer les campagnes",

    // Creator application card
    "ca.applied": "Candidature soumise. En attente de la décision.",
    "ca.rejected": "Non retenu cette fois. Continuez à postuler !",
    "ca.acceptedMsg": "Vous êtes sélectionné ! Soumettez votre brouillon.",
    "ca.revisionMsg":
      "Modifications demandées ({count}/2). Uploadez votre nouveau brouillon.",
    "ca.draftUrl": "URL de la vidéo brouillon",
    "ca.submitDraft": "Soumettre le brouillon",
    "ca.draftPending": "Brouillon soumis. En attente de la revue.",
    "ca.approvedMsg":
      "Approuvé ! Publiez sur TikTok puis collez le lien ici pour être payé.",
    "ca.postUrl": "Lien de la publication en direct",
    "ca.submitPost": "Soumettre le lien de publication",
    "ca.postedMsg":
      "Publié ! Le paiement est libéré quand l'entreprise confirme — ou dans ~{hours}h. Vous ne resterez pas impayé.",
    "ca.postedSoon": "Publié ! Le paiement sera libéré sous peu.",
    "ca.paidMsg":
      "Paiement libéré ! L'admin vous versera {amount} via Bankily.",

    // Admin
    "adm.title": "Administration",
    "adm.sub": "Séquestre, litiges et file de versements.",
    "adm.held": "En séquestre",
    "adm.released": "Libéré",
    "adm.fees": "Commissions",
    "adm.pending": "Versements en attente",
    "adm.queue.title":
      "File de versements — payer les créateurs manuellement ({n})",
    "adm.queue.empty": "Aucun versement en attente. 🎉",
    "adm.markPaid": "Marquer comme payé",
    "adm.markPaidPrompt": "Marquer {amount} comme payé à {name} via Bankily ?",
    "adm.autoReleased": "Libéré automatiquement (72h)",
    "adm.byBiz": "Confirmé par l'entreprise",
    "adm.disputes.title":
      "Litiges — limite de révisions atteinte ({n})",
    "adm.disputes.empty": "Aucun litige.",
    "adm.watchDraft": "▶ Regarder le dernier brouillon",
    "adm.forceApprove": "Forcer approbation",
    "adm.forceReject": "Rejeter",
    "adm.revisions": "révisions utilisées",
    "adm.allCampaigns": "Toutes les campagnes ({n})",
    "adm.none": "Aucune campagne.",
    "adm.paidHistory": "Historique des paiements ({n})",

    // Status labels
    "s.draft": "Brouillon",
    "s.funded": "En ligne — financée",
    "s.in_progress": "En cours",
    "s.completed": "Terminée",
    "s.cancelled": "Annulée",
    "s.applied": "Candidaté",
    "s.accepted": "Accepté",
    "s.rejected": "Non retenu",
    "s.draft_submitted": "Brouillon soumis",
    "s.revision_requested": "Modifications demandées",
    "s.approved": "Approuvé — à publier",
    "s.posted": "Publié — en attente",
    "s.paid": "Payé",

    // Common
    "c.paid": "payé",
    "c.noPhone": "pas de téléphone",
    "c.by": "par",
    "c.view": "voir",
    "c.noPhone2": "Aucun téléphone",
  },

  ar: {
    "nav.browse": "استعرض",
    "nav.myWork": "مهامي",
    "nav.profile": "الملف الشخصي",
    "nav.myCampaigns": "حملاتي",
    "nav.newCampaign": "+ جديد",
    "nav.admin": "الإدارة",
    "nav.logIn": "تسجيل الدخول",
    "nav.signUp": "إنشاء حساب",
    "nav.logOut": "خروج",

    "landing.hero1": "منشئو محتوى حقيقيون.",
    "landing.hero2": "أموالك محمية.",
    "landing.sub":
      "موري كونتنت يربط الشركات الموريتانية بمنشئي المحتوى. ادفع مسبقاً، أموالك آمنة، ولا يُدفع للمنشئين إلا عند تسليم العمل.",
    "landing.cta.business": "أنا شركة",
    "landing.cta.creator": "أنا منشئ محتوى",
    "landing.cta.dashboard": "لوحة التحكم",
    "landing.f1.title": "ادفع مرة، مضمون",
    "landing.f1.body":
      "تموّل الشركة الحملة مسبقاً. الأموال محتجزة في ضمان — لا أحد يلمسها حتى يُنجز العمل.",
    "landing.f2.title": "منشئون حقيقيون",
    "landing.f2.body":
      "اختر من منشئي تيك توك مع إحصائياتهم. راجع المسودات قبل أي نشر.",
    "landing.f3.title": "يُدفع لهم دائماً",
    "landing.f3.body":
      "يُحرَّر الدفع فور النشر — أو تلقائياً بعد 72 ساعة. لا منشئ يبقى دون أجر.",
    "landing.how.title": "كيف يعمل",
    "landing.how.1":
      "تنشر شركة حملة وتموّلها (أجور المنشئين + عمولة صغيرة).",
    "landing.how.2": "يستعرض المنشئون الحملات ويتقدمون بملفاتهم.",
    "landing.how.3":
      "تقبل الشركة المنشئين، تراجع المسودات، وتطلب تعديلات عند الحاجة.",
    "landing.how.4": "ينشر المنشئ الفيديو ويُحرَّر الدفع من الضمان.",

    "auth.createAccount": "إنشاء حساب",
    "auth.createSub": "في دقائق. لا بطاقة مطلوبة.",
    "auth.iAm": "أنا…",
    "auth.business": "شركة",
    "auth.creator": "منشئ محتوى",
    "auth.name": "الاسم أو اسم الشركة",
    "auth.phone": "الهاتف (واتساب / بنكيلي)",
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.submit": "إنشاء الحساب",
    "auth.alreadyHave": "لديك حساب بالفعل؟",
    "auth.logIn": "تسجيل الدخول",
    "auth.welcome": "مرحباً بعودتك",
    "auth.welcomeSub": "سجّل الدخول إلى حسابك.",
    "auth.loginSubmit": "تسجيل الدخول",
    "auth.noAccount": "لا حساب لديك؟",
    "auth.signUp": "سجّل الآن",
    "auth.err.role": "اختر ما إذا كنت شركة أم منشئ محتوى.",
    "auth.err.missing": "يرجى ملء الاسم والبريد وكلمة المرور.",
    "auth.err.exists": "يوجد حساب بهذا البريد الإلكتروني.",
    "auth.err.invalid": "بريد أو كلمة مرور غير صحيحة.",

    "biz.title": "حملاتي",
    "biz.hi": "مرحباً",
    "biz.none": "ليس لديك أي حملات بعد.",
    "biz.createFirst": "أنشئ حملتك الأولى",
    "biz.creators": "منشئون",
    "biz.videoEach": "فيديو لكل منهم",
    "biz.perCreator": "/ منشئ",
    "biz.total": "المجموع",
    "biz.new": "+ جديد",

    "camp.new.title": "حملة جديدة",
    "camp.new.sub": "صف احتياجك. ستموّل قبل النشر.",
    "camp.title": "عنوان الحملة",
    "camp.titlePh": "مثال: الترويج لمطعمنا الجديد",
    "camp.niche": "المجال / الموضوع",
    "camp.nichePh": "مثال: طعام، أزياء، تقنية",
    "camp.brief": "الموجز — ماذا يجب على المنشئين فعله؟",
    "camp.briefPh": "اشرح المنتج، الرسالة، الهاشتاقات الإلزامية...",
    "camp.numCreators": "عدد المنشئين",
    "camp.videosEach": "فيديوهات لكل منشئ",
    "camp.pay": "الأجر لكل منشئ (أوقية)",
    "camp.payHelp":
      "المبلغ الصافي الذي يحصل عليه كل منشئ. تُضاف عمولة المنصة فوق ذلك.",
    "camp.creatorsLabel": "منشئون",
    "camp.platformFee": "عمولة المنصة",
    "camp.youPay": "تدفع اليوم",
    "camp.continue": "المتابعة للدفع",
    "camp.fundTitle": "موّل هذه الحملة لتنشرها",
    "camp.totalToPay": "المجموع للدفع",
    "camp.bankilyNote":
      "ادفع {amount} على رقم التاجر بنكيلي، ثم أكّد أدناه. تُحتجز الأموال في ضمان حتى التسليم. (تأكيد يدوي حالياً.)",
    "camp.fundConfirm": "دفعت — موّل وانشر",
    "camp.fundPrompt": "هل تؤكد دفع {amount} عبر بنكيلي؟",
    "camp.escrow": "الضمان",
    "camp.held": "محتجز",
    "camp.released": "محرَّر",
    "camp.status": "الحالة",
    "camp.applicants": "المتقدمون",
    "camp.noApplicants": "لا متقدمون بعد. سيرى المنشئون حملتك.",
    "camp.cancel": "إلغاء الحملة",
    "camp.cancelRefund": "إلغاء واسترداد",
    "camp.cancelPrompt":
      "إلغاء هذه الحملة؟ إذا كانت ممولة، سيُستردّ المبلغ كاملاً.",
    "camp.back": "← جميع الحملات",

    "app.waitingDraft": "في انتظار المسودة من المنشئ.",
    "app.waitingRevision":
      "طلبت تعديلات ({count}/2). في انتظار المسودة الجديدة.",
    "app.watchDraft": "▶ مشاهدة المسودة",
    "app.revCap": "تم الوصول للحد الأقصى للمراجعات (2/2). أُرسل للإدارة.",
    "app.approve": "موافقة",
    "app.requestRev": "طلب تعديلات ({count}/2)",
    "app.sendAdmin": "إرسال للإدارة",
    "app.approvedWait": "تمت الموافقة! في انتظار نشر المنشئ ومشاركة الرابط.",
    "app.seePost": "🔗 مشاهدة المنشور",
    "app.autoRelease":
      "بدون تحرك منك، يُحرَّر الدفع تلقائياً خلال ~{hours}س.",
    "app.autoSoon": "سيُحرَّر الدفع قريباً.",
    "app.confirmRelease": "تأكيد وتحرير الدفع",
    "app.confirmReleasePrompt": "تأكيد أن المنشور مباشر وتحرير الدفع؟",
    "app.paid": "✅ مدفوع. تم إرسال الدفع لقائمة الصرف.",
    "app.viewPost": "مشاهدة المنشور",
    "app.accept": "قبول",
    "app.reject": "رفض",
    "app.unverified": "مقاييس غير مُحقَّقة",
    "app.portfolio": "ملف الأعمال:",
    "app.link": "رابط",
    "app.followers": "متابع",
    "app.avgViews": "متوسط المشاهدات",

    "cr.title": "الحملات المفتوحة",
    "cr.sub":
      "تقدّم لما يناسبك. أجرك مضمون في الضمان قبل البدء.",
    "cr.profileAlert": "أكمل ملفك الشخصي حتى تراك الشركات.",
    "cr.none": "لا حملات مفتوحة الآن. عد قريباً.",
    "cr.perCreator": "لكل منشئ",
    "cr.by": "بواسطة",
    "cr.videos": "فيديو",
    "cr.wanted": "منشئين مطلوبين",
    "cr.applied": "تقدّمت مسبقاً",
    "cr.apply": "تقدّم",

    "cr.profile.title": "ملفي الشخصي",
    "cr.profile.sub":
      "الشركات ترى هذا عند تقدمك. كن صادقاً — المقاييس تُعرض كـ'غير مُحقَّقة'.",
    "cr.profile.saved": "تم حفظ الملف.",
    "cr.profile.handle": "حساب تيك توك",
    "cr.profile.followers": "المتابعون",
    "cr.profile.avgViews": "متوسط المشاهدات",
    "cr.profile.niche": "المجال",
    "cr.profile.portfolio": "روابط ملف الأعمال (رابط لكل سطر)",
    "cr.profile.note": "المقاييس ذاتية الإبلاغ وتُعرض كـ'غير مُحقَّقة'.",
    "cr.profile.save": "حفظ الملف",

    "cr.apps.title": "مهامي",
    "cr.apps.sub": "طلباتك وحالة كل منها.",
    "cr.apps.none": "لم تتقدم لأي شيء بعد.",
    "cr.apps.browse": "استعرض الحملات",

    "ca.applied": "طلب مُقدَّم. في انتظار قرار الشركة.",
    "ca.rejected": "لم يتم اختيارك هذه المرة. واصل التقدم!",
    "ca.acceptedMsg": "تم قبولك! قدّم مسودتك للمراجعة.",
    "ca.revisionMsg": "طُلبت تعديلات ({count}/2). ارفع مسودتك الجديدة.",
    "ca.draftUrl": "رابط الفيديو المسودة",
    "ca.submitDraft": "إرسال المسودة",
    "ca.draftPending": "تم إرسال المسودة. في انتظار المراجعة.",
    "ca.approvedMsg":
      "تمت الموافقة! انشر على تيك توك ثم الصق الرابط هنا للحصول على أجرك.",
    "ca.postUrl": "رابط المنشور المباشر",
    "ca.submitPost": "إرسال رابط المنشور",
    "ca.postedMsg":
      "نُشر! يُحرَّر الدفع عند تأكيد الشركة — أو تلقائياً خلال ~{hours}س.",
    "ca.postedSoon": "نُشر! سيُحرَّر الدفع قريباً.",
    "ca.paidMsg": "تم تحرير الدفع! ستتلقى {amount} عبر بنكيلي من الإدارة.",

    "adm.title": "الإدارة",
    "adm.sub": "الضمان، النزاعات، وقائمة الصرف.",
    "adm.held": "في الضمان",
    "adm.released": "محرَّر",
    "adm.fees": "العمولات",
    "adm.pending": "صرف معلّق",
    "adm.queue.title": "قائمة الصرف — ادفع للمنشئين يدوياً ({n})",
    "adm.queue.empty": "لا صرف معلق. 🎉",
    "adm.markPaid": "وضع علامة مدفوع",
    "adm.markPaidPrompt": "تأكيد دفع {amount} لـ {name} عبر بنكيلي؟",
    "adm.autoReleased": "حُرِّر تلقائياً (72س)",
    "adm.byBiz": "أكدته الشركة",
    "adm.disputes.title": "النزاعات — الحد الأقصى للمراجعات ({n})",
    "adm.disputes.empty": "لا نزاعات.",
    "adm.watchDraft": "▶ مشاهدة آخر مسودة",
    "adm.forceApprove": "فرض الموافقة",
    "adm.forceReject": "رفض",
    "adm.revisions": "مراجعات مستخدمة",
    "adm.allCampaigns": "جميع الحملات ({n})",
    "adm.none": "لا حملات.",
    "adm.paidHistory": "سجل المدفوعات ({n})",

    "s.draft": "مسودة",
    "s.funded": "مباشر — ممول",
    "s.in_progress": "قيد التنفيذ",
    "s.completed": "مكتمل",
    "s.cancelled": "ملغي",
    "s.applied": "تقدّم",
    "s.accepted": "مقبول",
    "s.rejected": "مرفوض",
    "s.draft_submitted": "مسودة مُرسلة",
    "s.revision_requested": "طُلبت تعديلات",
    "s.approved": "موافق عليه — انشر",
    "s.posted": "منشور — انتظار الدفع",
    "s.paid": "مدفوع",

    "c.paid": "مدفوع",
    "c.noPhone": "لا هاتف",
    "c.by": "بواسطة",
    "c.view": "مشاهدة",
    "c.noPhone2": "لا هاتف",
  },

  en: {
    "nav.browse": "Browse",
    "nav.myWork": "My work",
    "nav.profile": "Profile",
    "nav.myCampaigns": "My campaigns",
    "nav.newCampaign": "+ New",
    "nav.admin": "Admin",
    "nav.logIn": "Log in",
    "nav.signUp": "Sign up",
    "nav.logOut": "Log out",

    "landing.hero1": "Real creators.",
    "landing.hero2": "Your money is protected.",
    "landing.sub":
      "MauriContent connects businesses in Mauritania with content creators. Pay upfront, funds held safely — creators only get paid when the work is done.",
    "landing.cta.business": "I'm a business",
    "landing.cta.creator": "I'm a creator",
    "landing.cta.dashboard": "My dashboard",
    "landing.f1.title": "Pay once, held safely",
    "landing.f1.body":
      "The business funds the campaign upfront. Money sits in escrow — nobody can touch it until the work is done.",
    "landing.f2.title": "Real creators apply",
    "landing.f2.body":
      "Pick from TikTok creators with their real stats. Review drafts before anything goes live.",
    "landing.f3.title": "Creators always get paid",
    "landing.f3.body":
      "Payment releases when the post goes live — or automatically after 72h. No creator is ever left unpaid.",
    "landing.how.title": "How it works",
    "landing.how.1":
      "A business posts a campaign and funds it (creator pay + small fee).",
    "landing.how.2": "Creators browse and apply with their profile.",
    "landing.how.3":
      "The business accepts creators, reviews drafts, requests changes if needed.",
    "landing.how.4": "The creator posts the video and payment is released.",

    "auth.createAccount": "Create your account",
    "auth.createSub": "Takes a minute. No card needed.",
    "auth.iAm": "I am a…",
    "auth.business": "Business",
    "auth.creator": "Creator",
    "auth.name": "Name or business name",
    "auth.phone": "Phone (WhatsApp / Bankily)",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.submit": "Create account",
    "auth.alreadyHave": "Already have an account?",
    "auth.logIn": "Log in",
    "auth.welcome": "Welcome back",
    "auth.welcomeSub": "Log in to your account.",
    "auth.loginSubmit": "Log in",
    "auth.noAccount": "New here?",
    "auth.signUp": "Create an account",
    "auth.err.role": "Please choose whether you're a business or a creator.",
    "auth.err.missing": "Please fill in your name, email and password.",
    "auth.err.exists": "An account with that email already exists.",
    "auth.err.invalid": "Wrong email or password.",

    "biz.title": "My campaigns",
    "biz.hi": "Hi",
    "biz.none": "You don't have any campaigns yet.",
    "biz.createFirst": "Create your first campaign",
    "biz.creators": "creators",
    "biz.videoEach": "video(s) each",
    "biz.perCreator": "/ creator",
    "biz.total": "Total",
    "biz.new": "+ New",

    "camp.new.title": "New campaign",
    "camp.new.sub": "Tell creators what you need. You'll fund it before it goes live.",
    "camp.title": "Campaign title",
    "camp.titlePh": "e.g. Promote our new restaurant",
    "camp.niche": "Niche / topic",
    "camp.nichePh": "e.g. Food, Fashion, Tech",
    "camp.brief": "Brief — what should creators do?",
    "camp.briefPh": "Explain the product, the message, any must-say hashtags…",
    "camp.numCreators": "Number of creators",
    "camp.videosEach": "Videos per creator",
    "camp.pay": "Pay per creator (MRU)",
    "camp.payHelp":
      "The full amount each creator receives. Platform fee is added on top.",
    "camp.creatorsLabel": "Creators",
    "camp.platformFee": "Platform fee",
    "camp.youPay": "You pay today",
    "camp.continue": "Continue to payment",
    "camp.fundTitle": "Fund this campaign to go live",
    "camp.totalToPay": "Total to pay",
    "camp.bankilyNote":
      "Pay {amount} to our Bankily merchant number, then confirm below. Funds held in escrow until delivery. (Manual confirmation for now.)",
    "camp.fundConfirm": "I've paid — fund & go live",
    "camp.fundPrompt": "Confirm you've paid {amount} via Bankily?",
    "camp.escrow": "Escrow",
    "camp.held": "Held",
    "camp.released": "Released",
    "camp.status": "Status",
    "camp.applicants": "Applicants",
    "camp.noApplicants": "No applicants yet. Creators will see your campaign.",
    "camp.cancel": "Cancel campaign",
    "camp.cancelRefund": "Cancel & refund",
    "camp.cancelPrompt":
      "Cancel this campaign? If funded, you'll be fully refunded.",
    "camp.back": "← All campaigns",

    "app.waitingDraft": "Waiting for the creator's draft.",
    "app.waitingRevision":
      "You asked for changes ({count}/2). Waiting for new draft.",
    "app.watchDraft": "▶ Watch draft",
    "app.revCap": "Revision limit reached (2/2). Sent to admin.",
    "app.approve": "Approve",
    "app.requestRev": "Request changes ({count}/2)",
    "app.sendAdmin": "Send to admin",
    "app.approvedWait": "Approved! Waiting for the creator to post and share the link.",
    "app.seePost": "🔗 See the live post",
    "app.autoRelease":
      "Payment auto-releases in ~{hours}h if you do nothing.",
    "app.autoSoon": "Payment will auto-release shortly.",
    "app.confirmRelease": "Confirm & release payment",
    "app.confirmReleasePrompt":
      "Confirm the post is live and release payment from escrow?",
    "app.paid": "✅ Paid. Payment released to the payout queue.",
    "app.viewPost": "View post",
    "app.accept": "Accept",
    "app.reject": "Reject",
    "app.unverified": "metrics unverified",
    "app.portfolio": "Portfolio:",
    "app.link": "link",
    "app.followers": "followers",
    "app.avgViews": "avg views",

    "cr.title": "Open campaigns",
    "cr.sub":
      "Apply to the ones that fit you. Your pay is held in escrow before you start.",
    "cr.profileAlert":
      "Complete your profile so businesses can see your TikTok and metrics.",
    "cr.none": "No open campaigns right now. Check back soon.",
    "cr.perCreator": "per creator",
    "cr.by": "by",
    "cr.videos": "video(s)",
    "cr.wanted": "creators wanted",
    "cr.applied": "Already applied",
    "cr.apply": "Apply",

    "cr.profile.title": "My profile",
    "cr.profile.sub":
      "Businesses see this when you apply. Be honest — metrics shown as 'unverified'.",
    "cr.profile.saved": "Profile saved.",
    "cr.profile.handle": "TikTok handle",
    "cr.profile.followers": "Followers",
    "cr.profile.avgViews": "Average views",
    "cr.profile.niche": "Niche",
    "cr.profile.portfolio": "Portfolio links (one per line)",
    "cr.profile.note": "Metrics are self-reported and shown as 'unverified'.",
    "cr.profile.save": "Save profile",

    "cr.apps.title": "My work",
    "cr.apps.sub": "Your applications and where each one stands.",
    "cr.apps.none": "You haven't applied to anything yet.",
    "cr.apps.browse": "Browse campaigns",

    "ca.applied": "Applied. Waiting for the business to decide.",
    "ca.rejected": "Not selected this time. Keep applying!",
    "ca.acceptedMsg": "You're in! Submit your draft for review.",
    "ca.revisionMsg": "Changes requested ({count}/2). Upload your new draft.",
    "ca.draftUrl": "Draft video URL",
    "ca.submitDraft": "Submit draft",
    "ca.draftPending": "Draft submitted. Waiting for review.",
    "ca.approvedMsg":
      "Approved! Post it live on TikTok then paste the link here to get paid.",
    "ca.postUrl": "Live post link",
    "ca.submitPost": "Submit live link",
    "ca.postedMsg":
      "Posted! Payment releases when the business confirms — or auto in ~{hours}h. You won't be left unpaid.",
    "ca.postedSoon": "Posted! Payment will release shortly.",
    "ca.paidMsg": "Payment released! Admin will send {amount} via Bankily.",

    "adm.title": "Admin",
    "adm.sub": "Escrow, disputes and the payout queue.",
    "adm.held": "In escrow",
    "adm.released": "Released",
    "adm.fees": "Platform fees",
    "adm.pending": "Pending payouts",
    "adm.queue.title": "Payout queue — pay creators by hand ({n})",
    "adm.queue.empty": "No payouts waiting. 🎉",
    "adm.markPaid": "Mark as paid",
    "adm.markPaidPrompt": "Mark {amount} as paid to {name} via Bankily?",
    "adm.autoReleased": "Auto-released (72h)",
    "adm.byBiz": "Confirmed by business",
    "adm.disputes.title": "Disputes — revision cap hit ({n})",
    "adm.disputes.empty": "Nothing flagged.",
    "adm.watchDraft": "▶ Watch latest draft",
    "adm.forceApprove": "Force approve",
    "adm.forceReject": "Reject",
    "adm.revisions": "revisions used",
    "adm.allCampaigns": "All campaigns ({n})",
    "adm.none": "No campaigns.",
    "adm.paidHistory": "Paid history ({n})",

    "s.draft": "Draft",
    "s.funded": "Live — funded",
    "s.in_progress": "In progress",
    "s.completed": "Completed",
    "s.cancelled": "Cancelled",
    "s.applied": "Applied",
    "s.accepted": "Accepted",
    "s.rejected": "Not selected",
    "s.draft_submitted": "Draft submitted",
    "s.revision_requested": "Changes requested",
    "s.approved": "Approved — post it",
    "s.posted": "Posted — waiting",
    "s.paid": "Paid",

    "c.paid": "paid",
    "c.noPhone": "no phone",
    "c.by": "by",
    "c.view": "view",
    "c.noPhone2": "No phone",
  },
} as const;

type Translations = typeof dict.fr;
type Key = keyof Translations;

export function t(
  locale: Locale,
  key: Key,
  vars?: Record<string, string | number>
): string {
  const d = dict[locale] as Record<string, string>;
  let str = d[key] ?? (dict.fr as Record<string, string>)[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}
