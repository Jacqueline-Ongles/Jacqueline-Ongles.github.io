// Файл перевода сайта. Основной язык — FR, переводы RU и KA.
// Язык сохраняется в localStorage и применяется на всех страницах проекта.
(function () {
    const LANG_KEY = 'jacqueline_ongles_lang';
    let currentLang = 'fr';

    function setCookie(name, value, days) {
        try {
            let expires = '';
            if (days) {
                const d = new Date();
                d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
                expires = '; expires=' + d.toUTCString();
            }
            document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/; SameSite=Lax';
        } catch (e) { /* игнорируем */ }
    }

    function getCookie(name) {
        try {
            const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
            return match ? decodeURIComponent(match[2]) : null;
        } catch (e) {
            return null;
        }
    }

    function saveLang(lang) {
        setCookie(LANG_KEY, lang, 365);
        try {
            localStorage.setItem(LANG_KEY, lang);
        } catch (e) { /* localStorage может быть недоступен */ }
    }

    function getSavedLang() {
        // Приоритет: параметр URL ?lang=xx → cookie → localStorage
        try {
            const params = new URLSearchParams(window.location.search);
            const urlLang = params.get('lang');
            if (urlLang && (urlLang === 'fr' || urlLang === 'ru' || urlLang === 'ka')) return urlLang;
        } catch (e) { /* игнорируем */ }

        const cookieLang = getCookie(LANG_KEY);
        if (cookieLang && (cookieLang === 'fr' || cookieLang === 'ru' || cookieLang === 'ka')) return cookieLang;

        try {
            const lsLang = localStorage.getItem(LANG_KEY);
            if (lsLang && (lsLang === 'fr' || lsLang === 'ru' || lsLang === 'ka')) return lsLang;
        } catch (e) { /* игнорируем */ }

        return 'fr';
    }

    const translations = {
        fr: {
            nav_about: 'À propos',
            nav_works: 'Mes réalisations',
            nav_certs: 'Certificats',
            nav_prices: 'Tarifs',
            nav_contact: 'Contact',

            hero_title: 'Manucure, vernis gel et nail art —<br><span class="text-pink">avec qualité et passion</span>',
            hero_subtitle: 'Approche personnalisée, hygiène irréprochable et couleurs tendance. Prenez rendez-vous en ligne ou par téléphone.',

            about_title: 'À propos de moi',
            about_text: 'Prothésiste ongulaire certifiée spécialisée en manucure et pédicure. Je pratique la manucure classique, combinée et à la ponceuse, pose de vernis gel, renforcement, remodelage et nail art.',
            about_li1: 'Matériel jetable et instruments stérilisés',
            about_li2: 'Large gamme de couleurs tendance',
            about_cta: 'Prendre RDV',

            works_title: 'Mes réalisations',

            certs_title: 'Certificats',
            cert_title: 'Certificat professionnel',

            prices_title: 'Tarifs',
            th_service: 'Prestation',
            th_duration: 'Durée',
            th_price: 'Prix',
            row_russe: 'Manucure russe',
            row_chablon: 'Pose chablon / Extension au chablon',
            row_gel: 'Renforcement au gel sur ongles naturels',
            row_clean: 'Manucure express',
            row_pedi: 'Pédicure + semi-permanent',
            row_capsules: 'Pose américaine / Gel avec capsules',
            row_capsules_note: 'French, baby-boomer et décoration inclus',
            options_title: 'Options',
            opt_depose: 'Dépose ancienne pose',
            opt_renforcement: 'Renforcement / nivellement',
            opt_french: 'French / Baby-boomer',
            opt_nailart: 'Nail art',
            dur_2h30: '2 H 30 min',
            dur_2h30_plus: '2 H 30 min ou plus',
            dur_2h: '2 H',
            dur_15min: '15 min',
            price_from_25: 'à partir de 25 €',
            price_from_5: 'à partir de 5 €',
            promo_title: 'Réductions et promotions',
            promo_1: 'Première visite — <strong>-10%</strong>',
            promo_2: 'Parrainage avec une amie — <strong>-15%</strong>',
            promo_3: 'Forfait prestations — <span class="badge price-badge">tarif préférentiel</span>',

            contact_title: 'Contact',
            contact_info_title: 'Rendez-vous et adresse',
            contact_wa: 'Écrire sur WhatsApp',
            contact_note: 'Je travaille sur rendez-vous uniquement. Merci de me prévenir en cas de retard.',
            form_title: 'Envoyer un message',
            form_name: 'Prénom',
            form_tel: 'Téléphone',
            form_message: 'Message',
            form_submit: 'Envoyer',
            ph_name: 'Votre prénom',
            ph_message: 'Décrivez brièvement la prestation souhaitée',

            modal_title: 'Notre adresse',
            modal_close: 'Fermer',
            modal_open_maps: 'Ouvrir dans Google Maps',

            share_title: 'Partager la page',
            share_hint: 'Scannez le code QR pour ouvrir le site',
            share_copy: 'Copier',

            msg_greeting: 'Bonjour, je souhaite prendre rendez-vous pour :',
            prices_hint: 'Cliquez sur un service pour l\'ajouter au message.',

            merci_text: 'Merci beaucoup pour votre message !<br>Je reviendrai vers vous aussi vite que possible.',
            merci_btn: 'Retour à la page principale',

            _description: 'Manucure professionnelle et nail art. Certificats, portfolio, tarifs et contact.'
        },

        ru: {
            nav_about: 'Обо мне',
            nav_works: 'Мои работы',
            nav_certs: 'Сертификаты',
            nav_prices: 'Цены',
            nav_contact: 'Контакты',

            hero_title: 'Маникюр, гель-лак и нейл-арт —<br><span class="text-pink">качественно и с любовью</span>',
            hero_subtitle: 'Индивидуальный подход, безупречная гигиена и модные цвета. Запишитесь онлайн или по телефону.',

            about_title: 'Обо мне',
            about_text: 'Сертифицированный мастер маникюра и педикюра. Выполняю классический, комбинированный и аппаратный маникюр, покрытие гель-лаком, укрепление, моделирование и нейл-арт.',
            about_li1: 'Одноразовые материалы и стерилизованные инструменты',
            about_li2: 'Широкий выбор модных оттенков',
            about_cta: 'Записаться',

            works_title: 'Мои работы',

            certs_title: 'Сертификаты',
            cert_title: 'Профессиональный сертификат',

            prices_title: 'Цены',
            th_service: 'Услуга',
            th_duration: 'Длительность',
            th_price: 'Цена',
            row_russe: 'Русский маникюр',
            row_chablon: 'Моделирование на формах',
            row_gel: 'Укрепление гелем на натуральные ногти',
            row_clean: 'Экспресс-маникюр',
            row_pedi: 'Педикюр + гель-лак',
            row_capsules: 'Американское наращивание / гель с типсами',
            row_capsules_note: 'Френч, беби-бумер и декор включены',
            options_title: 'Дополнительные услуги',
            opt_depose: 'Снятие старого покрытия',
            opt_renforcement: 'Укрепление / выравнивание',
            opt_french: 'Френч / Беби-бумер',
            opt_nailart: 'Нейл-арт',
            dur_2h30: '2 ч 30 мин',
            dur_2h30_plus: '2 ч 30 мин или более',
            dur_2h: '2 ч',
            dur_15min: '15 мин',
            price_from_25: 'от 25 €',
            price_from_5: 'от 5 €',
            promo_title: 'Скидки и акции',
            promo_1: 'Первое посещение — <strong>-10%</strong>',
            promo_2: 'Приведите подругу — <strong>-15%</strong>',
            promo_3: 'Пакет услуг — <span class="badge price-badge">выгодная цена</span>',

            contact_title: 'Контакты',
            contact_info_title: 'Запись и адрес',
            contact_wa: 'Написать в WhatsApp',
            contact_note: 'Работаю только по предварительной записи. Пожалуйста, предупредите в случае опоздания.',
            form_title: 'Отправить сообщение',
            form_name: 'Имя',
            form_tel: 'Телефон',
            form_message: 'Сообщение',
            form_submit: 'Отправить',
            ph_name: 'Ваше имя',
            ph_message: 'Кратко опишите желаемую услугу',

            modal_title: 'Наш адрес',
            modal_close: 'Закрыть',
            modal_open_maps: 'Открыть в Google Maps',

            share_title: 'Поделиться страницей',
            share_hint: 'Отсканируйте QR-код, чтобы открыть сайт',
            share_copy: 'Скопировать',

            msg_greeting: 'Здравствуйте, я хочу записаться на:',
            prices_hint: 'Нажмите на услугу, чтобы добавить её в сообщение.',

            merci_text: 'Спасибо большое за ваше сообщение!<br>Я свяжусь с вами как можно скорее.',
            merci_btn: 'Вернуться на главную',

            _description: 'Профессиональный маникюр и нейл-арт. Сертификаты, портфолио, цены и контакты.'
        },

        ka: {
            nav_about: 'ჩემ შესახებ',
            nav_works: 'ჩემი ნამუშევრები',
            nav_certs: 'სერტიფიკატები',
            nav_prices: 'ფასები',
            nav_contact: 'კონტაქტი',

            hero_title: 'მანიკური, გელ-ლაქი და ნეილ-არტი —<br><span class="text-pink">ხარისხითა და სიყვარულით</span>',
            hero_subtitle: 'ინდივიდუალური მიდგომა, უნაკლო ჰიგიენა და მოდური ფერები. დაჯავშნეთ ონლაინ ან ტელეფონით.',

            about_title: 'ჩემ შესახებ',
            about_text: 'სერტიფიცირებული სპეციალისტი მანიკურსა და პედიკურში. ვასრულებ კლასიკურ, კომბინირებულ და აპარატულ მანიკურს, გელ-ლაქის დაფარვას, გამაგრებას, მოდელირებას და ნეილ-არტს.',
            about_li1: 'ერთჯერადი მასალები და სტერილიზებული ინსტრუმენტები',
            about_li2: 'მოდური ფერების ფართო არჩევანი',
            about_cta: 'დაჯავშნეთ',

            works_title: 'ჩემი ნამუშევრები',

            certs_title: 'სერტიფიკატები',
            cert_title: 'პროფესიული სერტიფიკატი',

            prices_title: 'ფასები',
            th_service: 'სერვისი',
            th_duration: 'ხანგრძლივობა',
            th_price: 'ფასი',
            row_russe: 'რუსული მანიკური',
            row_chablon: 'მოდელირება ფორმაზე',
            row_gel: 'გამაგრება გელით ბუნებრივ ფრჩხილებზე',
            row_clean: 'ექსპრეს მანიკური',
            row_pedi: 'პედიკური + გელ-ლაქი',
            row_capsules: 'ამერიკული მანიკური / გელი კაფსულებით',
            row_capsules_note: 'ფრანგული, ბეიბი-ბუმერი და დეკორი შედის',
            options_title: 'დამატებითი სერვისები',
            opt_depose: 'ძველი საფარის მოხსნა',
            opt_renforcement: 'გამაგრება / გასწორება',
            opt_french: 'ფრანგული / ბეიბი-ბუმერი',
            opt_nailart: 'ნეილ-არტი',
            dur_2h30: '2 სთ 30 წთ',
            dur_2h30_plus: '2 სთ 30 წთ ან მეტი',
            dur_2h: '2 სთ',
            dur_15min: '15 წთ',
            price_from_25: '25 €-დან',
            price_from_5: '5 €-დან',
            promo_title: 'ფასდაკლებები და აქციები',
            promo_1: 'პირველი ვიზიტი — <strong>-10%</strong>',
            promo_2: 'მოიყვანეთ მეგობარი — <strong>-15%</strong>',
            promo_3: 'სერვისების პაკეტი — <span class="badge price-badge">შეღავათიანი ფასი</span>',

            contact_title: 'კონტაქტი',
            contact_info_title: 'დაჯავშნა და მისამართი',
            contact_wa: 'დაგვიკავშირდით WhatsApp-ში',
            contact_note: 'ვმუშაობ მხოლოდ წინასწარი ჩაწერით. გთხოვთ, შემატყობინოთ დაგვიანების შემთხვევაში.',
            form_title: 'შეტყობინების გაგზავნა',
            form_name: 'სახელი',
            form_tel: 'ტელეფონი',
            form_message: 'შეტყობინება',
            form_submit: 'გაგზავნა',
            ph_name: 'თქვენი სახელი',
            ph_message: 'მოკლედ აღწერეთ სასურველი სერვისი',

            modal_title: 'ჩვენი მისამართი',
            modal_close: 'დახურვა',
            modal_open_maps: 'გახსენით Google Maps-ში',

            share_title: 'გვერდის გაზიარება',
            share_hint: 'დასკანერეთ QR კოდი საიტის გასახსნელად',
            share_copy: 'კოპირება',

            msg_greeting: 'გამარჯობა, მინდა დავჯავშნო:',
            prices_hint: 'დააწკაპუნეთ სერვისზე, რომ ჩაწეროთ იგი შეტყობინებაში.',

            merci_text: 'დიდი მადლობა თქვენი შეტყობინებისთვის!<br>დაგიკავშირდებით რაც შეიძლება მალე.',
            merci_btn: 'მთავარ გვერდზე დაბრუნება',

            _description: 'პროფესიონალური მანიკური და ნეილ-არტი. სერტიფიკატები, პორტფოლიო, ფასები და კონტაქტები.'
        }
    };

    function applyLang(lang) {
        if (!translations[lang]) lang = 'fr';
        currentLang = lang;
        const dict = translations[lang];

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.innerHTML = dict[key];
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });

        const html = document.documentElement;
        html.lang = lang;

        const meta = document.querySelector('meta[name="description"]');
        if (meta && dict._description) meta.setAttribute('content', dict._description);

        saveLang(lang);

        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        const label = document.getElementById('langLabel');
        if (label) label.textContent = lang.toUpperCase();
    }

    function init() {
        if (init._done) return;
        init._done = true;

        const saved = getSavedLang();
        applyLang(saved);

        document.querySelectorAll('[data-lang]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                applyLang(this.getAttribute('data-lang'));
            });
        });
    }

    document.addEventListener('DOMContentLoaded', init);
    if (document.readyState === 'complete' || document.readyState === 'interactive') init();

    window.__t = function (key) {
        return (translations[currentLang] && translations[currentLang][key]) || translations.fr[key] || '';
    };
})();
