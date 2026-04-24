// --- TRANSLATIONS ---
const translations = {
    en: {
        flag: "🇬🇧", name: "English",
        nav_home: "Home", nav_ayurveda: "Ayurveda", nav_yoga: "Yoga",
        nav_fitness: "Fitness", nav_community: "Community", nav_profile: "Profile",
        hero_title: "Rooted in Ayurveda. Powered by AI.",
        hero_subtitle: "Your holistic wellness journey begins here.",
        hero_btn: "Get Started",
        chat_placeholder: "Ask Aura anything...",
        chat_title: "Aura AI Assistant",
    },
    hi: {
        flag: "🇮🇳", name: "हिन्दी",
        nav_home: "होम", nav_ayurveda: "आयुर्वेद", nav_yoga: "योग",
        nav_fitness: "फिटनेस", nav_community: "समुदाय", nav_profile: "प्रोफाइल",
        hero_title: "आयुर्वेद में जड़ें। AI से संचालित।",
        hero_subtitle: "आपकी समग्र स्वास्थ्य यात्रा यहाँ से शुरू होती है।",
        hero_btn: "शुरू करें",
        chat_placeholder: "ऑरा से कुछ भी पूछें...",
        chat_title: "ऑरा AI सहायक",
    },
    mr: {
        flag: "🇮🇳", name: "मराठी",
        nav_home: "मुख्यपृष्ठ", nav_ayurveda: "आयुर्वेद", nav_yoga: "योग",
        nav_fitness: "फिटनेस", nav_community: "समुदाय", nav_profile: "प्रोफाइल",
        hero_title: "आयुर्वेदात मूळ. AI ने चालित.",
        hero_subtitle: "तुमचा सर्वांगीण आरोग्य प्रवास इथून सुरू होतो.",
        hero_btn: "सुरू करा",
        chat_placeholder: "ऑराला काहीही विचारा...",
        chat_title: "ऑरा AI सहाय्यक",
    },
    bn: {
        flag: "🇧🇩", name: "বাংলা",
        nav_home: "হোম", nav_ayurveda: "আয়ুর্বেদ", nav_yoga: "যোগ",
        nav_fitness: "ফিটনেস", nav_community: "কমিউনিটি", nav_profile: "প্রোফাইল",
        hero_title: "আয়ুর্বেদে প্রোথিত। AI দ্বারা চালিত।",
        hero_subtitle: "আপনার সামগ্রিক সুস্থতার যাত্রা এখান থেকে শুরু হয়।",
        hero_btn: "শুরু করুন",
        chat_placeholder: "অরাকে যেকোনো কিছু জিজ্ঞাসা করুন...",
        chat_title: "অরা AI সহকারী",
    },
    ta: {
        flag: "🇮🇳", name: "தமிழ்",
        nav_home: "முகப்பு", nav_ayurveda: "ஆயுர்வேதம்", nav_yoga: "யோகா",
        nav_fitness: "உடற்தகுதி", nav_community: "சமூகம்", nav_profile: "சுயவிவரம்",
        hero_title: "ஆயுர்வேதத்தில் வேரூன்றியது. AI ஆல் இயக்கப்படுகிறது.",
        hero_subtitle: "உங்கள் முழுமையான ஆரோக்கிய பயணம் இங்கே தொடங்குகிறது.",
        hero_btn: "தொடங்கு",
        chat_placeholder: "ஆராவிடம் எதையும் கேளுங்கள்...",
        chat_title: "ஆரா AI உதவியாளர்",
    },
    te: {
        flag: "🇮🇳", name: "తెలుగు",
        nav_home: "హోమ్", nav_ayurveda: "ఆయుర్వేదం", nav_yoga: "యోగా",
        nav_fitness: "ఫిట్‌నెస్", nav_community: "కమ్యూనిటీ", nav_profile: "ప్రొఫైల్",
        hero_title: "ఆయుర్వేదంలో వేళ్ళూనుకున్నది. AI చే నడపబడుతోంది.",
        hero_subtitle: "మీ సమగ్ర ఆరోగ్య ప్రయాణం ఇక్కడ మొదలవుతుంది.",
        hero_btn: "ప్రారంభించండి",
        chat_placeholder: "ఆరాను ఏదైనా అడగండి...",
        chat_title: "ఆరా AI సహాయకుడు",
    },
    gu: {
        flag: "🇮🇳", name: "ગુજરાતી",
        nav_home: "હોમ", nav_ayurveda: "આયુર્વેદ", nav_yoga: "યોગ",
        nav_fitness: "ફિટનેસ", nav_community: "સમુદાય", nav_profile: "પ્રોફાઇલ",
        hero_title: "આયુર્વેદમાં મૂળ. AI દ્વારા સંચાલિત.",
        hero_subtitle: "તમારી સર્વગ્રાહી સ્વાસ્થ્ય યાત્રા અહીંથી શરૂ થાય છે.",
        hero_btn: "શરૂ કરો",
        chat_placeholder: "ઓરાને કંઈ પણ પૂછો...",
        chat_title: "ઓરા AI સહાયક",
    },
    kn: {
        flag: "🇮🇳", name: "ಕನ್ನಡ",
        nav_home: "ಮನೆ", nav_ayurveda: "ಆಯುರ್ವೇದ", nav_yoga: "ಯೋಗ",
        nav_fitness: "ಫಿಟ್‌ನೆಸ್", nav_community: "ಸಮುದಾಯ", nav_profile: "ಪ್ರೊಫೈಲ್",
        hero_title: "ಆಯುರ್ವೇದದಲ್ಲಿ ಬೇರೂರಿದೆ. AI ನಿಂದ ಚಾಲಿತ.",
        hero_subtitle: "ನಿಮ್ಮ ಸಮಗ್ರ ಆರೋಗ್ಯ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.",
        hero_btn: "ಪ್ರಾರಂಭಿಸಿ",
        chat_placeholder: "ಆರಾಗೆ ಏನಾದರೂ ಕೇಳಿ...",
        chat_title: "ಆರಾ AI ಸಹಾಯಕ",
    },
    ml: {
        flag: "🇮🇳", name: "മലയാളം",
        nav_home: "ഹോം", nav_ayurveda: "ആയുർവേദം", nav_yoga: "യോഗ",
        nav_fitness: "ഫിറ്റ്നസ്", nav_community: "കമ്മ്യൂണിറ്റി", nav_profile: "പ്രൊഫൈൽ",
        hero_title: "ആയുർവേദത്തിൽ വേരൂന്നിയത്. AI നൽകുന്നത്.",
        hero_subtitle: "നിങ്ങളുടെ സമഗ്ര ആരോഗ്യ യാത്ര ഇവിടെ തുടങ്ങുന്നു.",
        hero_btn: "ആരംഭിക്കുക",
        chat_placeholder: "ഓരയോട് എന്തും ചോദിക്കൂ...",
        chat_title: "ഓരാ AI അസിസ്റ്റന്റ്",
    },
    pa: {
        flag: "🇮🇳", name: "ਪੰਜਾਬੀ",
        nav_home: "ਹੋਮ", nav_ayurveda: "ਆਯੁਰਵੇਦ", nav_yoga: "ਯੋਗਾ",
        nav_fitness: "ਫਿਟਨੈੱਸ", nav_community: "ਕਮਿਊਨਿਟੀ", nav_profile: "ਪ੍ਰੋਫਾਈਲ",
        hero_title: "ਆਯੁਰਵੇਦ ਵਿੱਚ ਜੜ੍ਹਾਂ। AI ਨਾਲ ਸੰਚਾਲਿਤ।",
        hero_subtitle: "ਤੁਹਾਡੀ ਸੰਪੂਰਨ ਸਿਹਤ ਯਾਤਰਾ ਇੱਥੋਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।",
        hero_btn: "ਸ਼ੁਰੂ ਕਰੋ",
        chat_placeholder: "ਔਰਾ ਨੂੰ ਕੁਝ ਵੀ ਪੁੱਛੋ...",
        chat_title: "ਔਰਾ AI ਸਹਾਇਕ",
    },
    ja: {
        flag: "🇯🇵", name: "日本語",
        nav_home: "ホーム", nav_ayurveda: "アーユルヴェーダ", nav_yoga: "ヨガ",
        nav_fitness: "フィットネス", nav_community: "コミュニティ", nav_profile: "プロフィール",
        hero_title: "アーユルヴェーダに根ざし、AIで動く。",
        hero_subtitle: "あなたの総合的なウェルネスの旅がここから始まります。",
        hero_btn: "始める",
        chat_placeholder: "オーラに何でも聞いてください...",
        chat_title: "オーラ AIアシスタント",
    },
    de: {
        flag: "🇩🇪", name: "Deutsch",
        nav_home: "Startseite", nav_ayurveda: "Ayurveda", nav_yoga: "Yoga",
        nav_fitness: "Fitness", nav_community: "Community", nav_profile: "Profil",
        hero_title: "Verwurzelt in Ayurveda. Angetrieben von KI.",
        hero_subtitle: "Deine ganzheitliche Wellness-Reise beginnt hier.",
        hero_btn: "Loslegen",
        chat_placeholder: "Frag Aura alles...",
        chat_title: "Aura KI-Assistent",
    },
    es: {
        flag: "🇪🇸", name: "Español",
        nav_home: "Inicio", nav_ayurveda: "Ayurveda", nav_yoga: "Yoga",
        nav_fitness: "Fitness", nav_community: "Comunidad", nav_profile: "Perfil",
        hero_title: "Arraigado en Ayurveda. Impulsado por IA.",
        hero_subtitle: "Tu viaje de bienestar integral comienza aquí.",
        hero_btn: "Comenzar",
        chat_placeholder: "Pregúntale a Aura lo que quieras...",
        chat_title: "Asistente IA Aura",
    },
    fr: {
        flag: "🇫🇷", name: "Français",
        nav_home: "Accueil", nav_ayurveda: "Ayurveda", nav_yoga: "Yoga",
        nav_fitness: "Fitness", nav_community: "Communauté", nav_profile: "Profil",
        hero_title: "Enraciné dans l'Ayurveda. Propulsé par l'IA.",
        hero_subtitle: "Votre voyage holistique vers le bien-être commence ici.",
        hero_btn: "Commencer",
        chat_placeholder: "Demandez à Aura n'importe quoi...",
        chat_title: "Assistant IA Aura",
    },
    pt: {
        flag: "🇧🇷", name: "Português",
        nav_home: "Início", nav_ayurveda: "Ayurveda", nav_yoga: "Yoga",
        nav_fitness: "Fitness", nav_community: "Comunidade", nav_profile: "Perfil",
        hero_title: "Enraizado no Ayurveda. Alimentado por IA.",
        hero_subtitle: "Sua jornada holística de bem-estar começa aqui.",
        hero_btn: "Começar",
        chat_placeholder: "Pergunte qualquer coisa à Aura...",
        chat_title: "Assistente IA Aura",
    },
    ar: {
        flag: "🇸🇦", name: "العربية",
        nav_home: "الرئيسية", nav_ayurveda: "الأيورفيدا", nav_yoga: "يوغا",
        nav_fitness: "لياقة", nav_community: "مجتمع", nav_profile: "الملف الشخصي",
        hero_title: "جذور في الأيورفيدا. مدعوم بالذكاء الاصطناعي.",
        hero_subtitle: "رحلتك الصحية الشاملة تبدأ من هنا.",
        hero_btn: "ابدأ الآن",
        chat_placeholder: "اسأل أورا أي شيء...",
        chat_title: "مساعد أورا الذكي",
    },
};

let currentLang = 'en';

function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    currentLang = lang;

    // Update the language button display
    const langBtn = document.getElementById('current-lang');
    if (langBtn) langBtn.textContent = `${t.flag} ${t.name}`;

    // Apply to any element with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) el.textContent = t[key];
    });

    // Apply placeholder separately
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.placeholder = t[key];
    });

    // RTL support for Arabic
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    localStorage.setItem('aura-lang', lang);

    // Re-render current page to apply translations to dynamic content
    if (typeof renderRoute === 'function') {
        renderRoute();
    }
}

function toggleLangDropdown() {
    const dropdown = document.querySelector('.lang-dropdown');
    if (dropdown) dropdown.classList.toggle('show');
}

function buildLangDropdown() {
    const dropdown = document.querySelector('.lang-dropdown');
    if (!dropdown) return;

    dropdown.innerHTML = Object.entries(translations).map(([code, t]) => `
        <div class="lang-option" onclick="applyTranslations('${code}'); toggleLangDropdown();">
            <span>${t.flag}</span>
            <span>${t.name}</span>
        </div>
    `).join('');
}

// Close dropdown if clicked outside
document.addEventListener('click', function (event) {
    const selector = document.querySelector('.lang-selector');
    const dropdown = document.querySelector('.lang-dropdown');
    if (selector && dropdown && !selector.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Init on page load
document.addEventListener('DOMContentLoaded', function () {
    buildLangDropdown();
    const saved = localStorage.getItem('aura-lang') || 'en';
    applyTranslations(saved);
});