document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Translation System (EN & KH)
    // ==========================================
    const translations = {
        en: {
            nav_features: "Features",
            nav_demo: "Try Demo",
            nav_pricing: "Pricing",
            btn_get_app: "Get App",
            hero_title: "Fastest Media Downloader For Windows",
            hero_desc: "Download ultra-high-definition 4K & HD videos, shorts, and high-fidelity audio from Facebook, YouTube, TikTok, Instagram, and more with just one click.",
            btn_free_trial: "Download Free Trial",
            btn_try_simulator: "Try Simulator",
            stat_downloads: "Downloads",
            stat_platforms: "Platforms Supported",
            stat_version: "Latest Version",
            
            // PyQt App mockup translations
            app_tab_source_links: "Source Links",
            app_tab_download: "Download",
            app_tab_logs: "Logs",
            app_tab_update_api: "Update API",
            app_tab_help: "Help",
            app_add_links_title: "Add Video Links",
            app_urls_count: "URLs: 0 Links",
            app_max_thread: "Max Thread:",

            platform_supported_label: "Supported Platforms:",
            
            // Features Section
            features_title: "Packed With Premium Features",
            features_subtitle: "Designed to be lightweight, incredibly fast, and user-friendly for all your media downloading needs.",
            feat_speed_title: "High-Speed Downloads",
            feat_speed_desc: "Utilizes advanced multi-threaded technology to download videos up to 500% faster than standard browsers.",
            feat_queue_title: "Multi-Task Queue Manager",
            feat_queue_desc: "Queue up multiple links at once. Run parallel downloads and pause/resume tasks at your convenience.",
            feat_extract_title: "Smart Link Recognition",
            feat_extract_desc: "Simply copy any valid video URL, and the tool will automatically extract formats, resolutions, and subtitles.",
            feat_audio_title: "MP3/Audio Converter",
            feat_audio_desc: "Extract high-quality audio files from videos instantly. Support for high bitrates (320kbps MP3, M4A, etc.).",
            feat_ext_title: "Browser Extension",
            feat_ext_desc: "Integration with your favorite browsers allowing you to capture media buttons straight from the webpage.",
            feat_sec_title: "Safe & License Secured",
            feat_sec_desc: "Integrated with secure license key validation (KeyAuth) protecting your software and preventing unauthorized usage.",

            // Simulator Section
            sim_title: "Interactive Demo Simulator",
            sim_subtitle: "Test the UI directly in your browser. Paste a link below and watch DT Downloader Pro work its magic!",
            sim_btn: "Simulate Download",
            sim_placeholder: "Enter a link above and click \"Simulate Download\"",
            sim_input_placeholder: "Paste YouTube, Facebook, or TikTok link here...",
            sim_finished: "Finished",
            sim_complete: "Complete",

            // Pricing Section
            pricing_title: "Simple & Transparent Pricing",
            pricing_subtitle: "Choose the license plan that fits your downloading routine.",
            plan_trial_title: "Free Trial",
            plan_trial_period: " / 7 Days",
            plan_trial_desc: "Experience the speed limit-free for one week.",
            plan_trial_feat1: "Standard speed limits",
            plan_trial_feat2: "Max 3 queue tasks",
            plan_trial_feat3: "Audio / Video extraction",
            plan_trial_feat4: "No 4K downloads",
            plan_trial_feat5: "No browser extension",
            plan_btn_trial: "Start Free Trial",
            
            plan_popular_badge: "Best Value",
            plan_pro_title: "Lifetime Pro",
            plan_pro_period: " / Lifetime",
            plan_pro_desc: "Unlock all features forever. One-time payment.",
            plan_pro_feat1: "500% Unlocked Speed",
            plan_pro_feat2: "Unlimited download tasks",
            plan_pro_feat3: "Supports 4K, 1080p, 60fps",
            plan_pro_feat4: "Audio Extractor (320kbps)",
            plan_pro_feat5: "Browser Extension Integration",
            plan_pro_feat6: "Lifetime free updates",
            plan_btn_pro: "Get Lifetime Pro",

            // Download Section
            dl_title: "Ready to Download?",
            dl_subtitle: "Get the latest version of DT Downloader Pro and start downloading media files seamlessly.",
            dl_card_title: "Download for Windows",
            dl_card_subtitle: "Compatible with Windows 10 & 11 (64-bit)",
            dl_btn_text: "Download Installer (v1.6)",
            footer_note: "Designed beautifully for DT Downloader Pro",
            
            // General Simulator Alerts
            alert_url: "Please enter or paste a valid link first!"
        },
        kh: {
            nav_features: "មុខងារពិសេស",
            nav_demo: "សាកល្បង Demo",
            nav_pricing: "តម្លៃសេវាកម្ម",
            btn_get_app: "ទាញយក App",
            hero_title: "កម្មវិធីទាញយកមេឌាលឿនបំផុតសម្រាប់ Windows",
            hero_desc: "ទាញយកវីដេអូកម្រិតច្បាស់ 4K & HD, វីដេអូខ្លីៗ និងសំឡេងគុណភាពខ្ពស់ពី Facebook, YouTube, TikTok, Instagram និងគេហទំព័រជាច្រើនទៀតដោយគ្រាន់តែចុចតែម្តងប៉ុណ្ណោះ។",
            btn_free_trial: "ទាញយកសាកល្បងឥតគិតថ្លៃ",
            btn_try_simulator: "សាកល្បងម៉ាស៊ីនត្រាប់តាម",
            stat_downloads: "ចំនួនទាញយក",
            stat_platforms: "គាំទ្រគេហទំព័រ",
            stat_version: "កំណែទម្រង់ចុងក្រោយ",
            
            // PyQt App mockup translations
            app_tab_source_links: "លីងប្រភព",
            app_tab_download: "ទាញយក",
            app_tab_logs: "ប្រវត្តិដំណើរការ",
            app_tab_update_api: "ធ្វើបច្ចុប្បន្នភាព API",
            app_tab_help: "ជំនួយ",
            app_add_links_title: "បន្ថែមលីងវីដេអូ",
            app_urls_count: "លីងសរុប៖ ០ លីង",
            app_max_thread: "ល្បឿនទាញយក៖",

            platform_supported_label: "ប្រព័ន្ធដែលគាំទ្រ៖",
            
            // Features Section
            features_title: "បំពាក់ដោយមុខងារពិសេសៗ",
            features_subtitle: "រចនាឡើងឱ្យស្រាល ដំណើរការលឿន និងងាយស្រួលប្រើប្រាស់សម្រាប់រាល់តម្រូវការទាញយករបស់អ្នក។",
            feat_speed_title: "ល្បឿនទាញយកលឿនបំផុត",
            feat_speed_desc: "ប្រើប្រាស់បច្ចេកវិទ្យា multi-threaded កម្រិតខ្ពស់ដើម្បីទាញយកវីដេអូលឿនជាង Browser ធម្មតារហូតដល់ ៥០០%។",
            feat_queue_title: "ប្រព័ន្ធគ្រប់គ្រងជួរការងារច្រើន",
            feat_queue_desc: "ដាក់លីងច្រើនក្នុងពេលតែមួយ។ ដំណើរការទាញយកស្របគ្នា និងអាចផ្អាក/បន្តទាញយកឡើងវិញបានតាមចិត្ត។",
            feat_extract_title: "ប្រព័ន្ធសម្គាល់លីងឆ្លាតវៃ",
            feat_extract_desc: "គ្រាន់តែចម្លង (Copy) លីងវីដេអូណាដែលត្រឹមត្រូវ នោះប្រព័ន្ធនឹងស្រង់យកទម្រង់ កម្រិតច្បាស់ និងអក្សររត់ស្វ័យប្រវត្ត។",
            feat_audio_title: "បំលែងទៅជា MP3 / សំឡេង",
            feat_audio_desc: "ស្រង់ចេញជាឯកសារសំឡេងដែលមានគុណភាពខ្ពស់ពីវីដេអូភ្លាមៗ គាំទ្រគុណភាពខ្ពស់បំផុត (320kbps MP3, M4A...)។",
            feat_ext_title: "កម្មវិធីបន្ថែមលើ Browser",
            feat_ext_desc: "សមាហរណកម្មជាមួយ Browser ពេញនិយមរបស់អ្នក ដែលអនុញ្ញាតឱ្យចាប់យកប៊ូតុងទាញយកដោយផ្ទាល់ពីទំព័រវេបសាយ nudge។",
            feat_sec_title: "សុវត្ថិភាព និងអាជ្ញាប័ណ្ណច្បាស់លាស់",
            feat_sec_desc: "រួមបញ្ចូលជាមួយការផ្ទៀងផ្ទាត់សោអាជ្ញាប័ណ្ណសុវត្ថិភាព (KeyAuth) ដើម្បីការពារសោផ្ទាល់ខ្លួនរបស់អ្នក។",

            // Simulator Section
            sim_title: "ម៉ាស៊ីនត្រាប់តាមសាកល្បង",
            sim_subtitle: "សាកល្បងផ្ទាល់នៅលើកម្មវិធីរុករករបស់អ្នក។ គ្រាន់តែបិទភ្ជាប់លីងខាងក្រោម រួចមើលការដំណើរការរបស់ DT Downloader Pro!",
            sim_btn: "ត្រាប់តាមការទាញយក",
            sim_placeholder: "បញ្ចូលលីងខាងលើ រួចចុច \"ត្រាប់តាមការទាញយក\"",
            sim_input_placeholder: "បិទភ្ជាប់លីង YouTube, Facebook, ឬ TikTok នៅទីនេះ...",
            sim_finished: "បានបញ្ចប់",
            sim_complete: "រួចរាល់",

            // Pricing Section
            pricing_title: "តម្លៃសេវាកម្មច្បាស់លាស់",
            pricing_subtitle: "ជ្រើសរើសគម្រោងអាជ្ញាប័ណ្ណដែលសមស្របនឹងការប្រើប្រាស់របស់អ្នក។",
            plan_trial_title: "សាកល្បងឥតគិតថ្លៃ",
            plan_trial_period: " / ៧ ថ្ងៃ",
            plan_trial_desc: "បទពិសោធន៍ទាញយកដោយមិនកំណត់ល្បឿនរយៈពេលមួយសប្តាហ៍ពេញ។",
            plan_trial_feat1: "ល្បឿនទាញយកកម្រិតធម្មតា",
            plan_trial_feat2: "ទាញយកបានច្រើនបំផុត ៣ ក្នុងពេលតែមួយ",
            plan_trial_feat3: "ស្រង់ចេញជាសំឡេង / វីដេអូ",
            plan_trial_feat4: "មិនអាចទាញយកកម្រិត 4K បានទេ",
            plan_trial_feat5: "គ្មានកម្មវិធីបន្ថែមលើ Browser ឡើយ",
            plan_btn_trial: "ចាប់ផ្តើមសាកល្បង",
            
            plan_popular_badge: "តម្លៃល្អបំផុត",
            plan_pro_title: "Pro ពេញមួយជីវិត",
            plan_pro_period: " / មួយជីវិត",
            plan_pro_desc: "បើកដំណើរការមុខងារទាំងអស់ជារៀងរហូត។ បង់ប្រាក់តែម្តងគត់។",
            plan_pro_feat1: "ដោះសោរល្បឿនលឿនជាងមុន ៥០០%",
            plan_pro_feat2: "ទាញយកបានច្រើនមិនកំណត់",
            plan_pro_feat3: "គាំទ្រកម្រិត 4K, 1080p, 60fps",
            plan_pro_feat4: "ទាញយកសំឡេងគុណភាពខ្ពស់ (320kbps)",
            plan_pro_feat5: "សមាហរណកម្មកម្មវិធីបន្ថែមលើ Browser",
            plan_pro_feat6: "ទទួលបានការ Update ថ្មីៗដោយឥតគិតថ្លៃជានិច្ច",
            plan_btn_pro: "ទិញគម្រោង Pro មួយជីវិត",

            // Download Section
            dl_title: "រួចរាល់សម្រាប់ការទាញយកហើយឬនៅ?",
            dl_subtitle: "ទាញយកកំណែចុងក្រោយបំផុតរបស់ DT Downloader Pro ដើម្បីចាប់ផ្ដើមទាញយកឯកសារមេឌាដោយរលូន។",
            dl_card_title: "ទាញយកសម្រាប់ Windows",
            dl_card_subtitle: "ដំណើរការលើ Windows 10 & 11 (64-bit)",
            dl_btn_text: "ទាញយកកម្មវិធីតំឡើង (v1.6)",
            footer_note: "រចនាឡើងយ៉ាងស្រស់ស្អាតសម្រាប់ DT Downloader Pro",
            
            // General Simulator Alerts
            alert_url: "សូមវាយបញ្ចូល ឬបិទភ្ជាប់លីងឱ្យបានត្រឹមត្រូវជាមុនសិន!"
        }
    };

    let currentLang = localStorage.getItem('dt_lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('dt_lang', lang);
        
        // Update all elements with data-i18n attributes
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                const hasIcon = element.querySelector('i');
                if (hasIcon) {
                    const iconClone = hasIcon.cloneNode(true);
                    element.innerHTML = '';
                    element.appendChild(iconClone);
                    element.appendChild(document.createTextNode(' ' + translations[lang][key]));
                } else {
                    element.innerText = translations[lang][key];
                }
            }
        });

        // Update placeholder for simulator input
        const demoInput = document.getElementById('demoUrlInput');
        if (demoInput) {
            demoInput.placeholder = translations[lang].sim_input_placeholder;
        }

        // Update active language indicator in navbar
        const activeLangText = document.getElementById('activeLang');
        if (activeLangText) activeLangText.innerText = lang.toUpperCase();
        
        const mobileActiveLangText = document.getElementById('mobileActiveLang');
        if (mobileActiveLangText) mobileActiveLangText.innerText = lang.toUpperCase();
    }

    // Toggle Dropdown menu
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');

    if (langBtn) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
    }

    // Handle dropdown language click
    document.querySelectorAll('#langDropdown button').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
            langDropdown.classList.remove('show');
        });
    });

    // Close language dropdown clicking outside
    document.addEventListener('click', () => {
        if (langDropdown) {
            langDropdown.classList.remove('show');
        }
    });

    // Mobile Language toggle
    const mobileLangBtn = document.getElementById('mobileLangBtn');
    if (mobileLangBtn) {
        mobileLangBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'en' ? 'kh' : 'en';
            setLanguage(nextLang);
        });
    }

    // Initialize Active Language
    setLanguage(currentLang);


    // ==========================================
    // 2. Light & Dark Theme Controller
    // ==========================================
    const themeBtn = document.getElementById('themeBtn');
    const mobileThemeBtn = document.getElementById('mobileThemeBtn');
    const body = document.body;

    let savedTheme = localStorage.getItem('dt_theme') || 'dark';

    function applyTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-theme');
            updateThemeIcons(true);
        } else {
            body.classList.remove('light-theme');
            updateThemeIcons(false);
        }
        localStorage.setItem('dt_theme', theme);
        savedTheme = theme;
    }

    function updateThemeIcons(isLight) {
        const desktopIcon = document.getElementById('themeIcon');
        const mobileIcon = document.getElementById('mobileThemeIcon');
        
        const iconClass = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        if (desktopIcon) desktopIcon.className = iconClass;
        if (mobileIcon) mobileIcon.className = iconClass;
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const nextTheme = savedTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    if (mobileThemeBtn) {
        mobileThemeBtn.addEventListener('click', () => {
            const nextTheme = savedTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    // Initialize Theme
    applyTheme(savedTheme);


    // ==========================================
    // 3. Mobile Navigation Menu Toggle
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileNav.classList.contains('open')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close mobile nav when clicking a link
    if (mobileNav) {
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }


    // ==========================================
    // 4. Statistics Counters Animation
    // ==========================================
    const stats = document.querySelectorAll('.stat-number');
    const counterSpeed = 150;

    const startCounters = () => {
        stats.forEach(counter => {
            const updateCount = () => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const count = parseFloat(counter.innerText);
                const isFloat = target % 1 !== 0;
                
                let increment;
                if (isFloat) {
                    increment = target / counterSpeed;
                } else {
                    increment = Math.ceil(target / counterSpeed);
                }

                if (count < target) {
                    if (isFloat) {
                        counter.innerText = (count + increment).toFixed(1);
                    } else {
                        counter.innerText = count + increment;
                    }
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    startCounters();


    // ==========================================
    // 5. Interactive Demo Downloader Simulator
    // ==========================================
    const urlInput = document.getElementById('demoUrlInput');
    const startBtn = document.getElementById('demoStartBtn');
    const tasksList = document.getElementById('demoTasksList');
    const emptyState = document.getElementById('emptyState');

    let taskCounter = 0;

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            const urlValue = urlInput.value.trim();
            if (!urlValue) {
                alert(translations[currentLang].alert_url);
                return;
            }

            if (emptyState) {
                emptyState.style.display = 'none';
            }

            taskCounter++;
            createMockTask(urlValue, taskCounter);
        });
    }

    function getPlatformDetails(url) {
        const lowercaseUrl = url.toLowerCase();
        if (lowercaseUrl.includes('youtube.com') || lowercaseUrl.includes('youtu.be')) {
            return { icon: 'fa-brands fa-youtube', colorClass: 'yt', name: 'YouTube Video' };
        } else if (lowercaseUrl.includes('facebook.com') || lowercaseUrl.includes('fb.watch')) {
            return { icon: 'fa-brands fa-facebook', colorClass: 'fb', name: 'Facebook Video' };
        } else if (lowercaseUrl.includes('tiktok.com')) {
            return { icon: 'fa-brands fa-tiktok', colorClass: 'tt', name: 'TikTok Video' };
        } else if (lowercaseUrl.includes('instagram.com')) {
            return { icon: 'fa-brands fa-instagram', colorClass: 'ig', name: 'Instagram Reel' };
        } else {
            return { icon: 'fa-solid fa-video', colorClass: 'generic', name: 'Web Media Link' };
        }
    }

    function createMockTask(url, id) {
        const platform = getPlatformDetails(url);
        const taskName = `${platform.name} #${id} (${new URL(url).hostname || 'stream-source'}).mp4`;
        const totalSize = (Math.random() * 80 + 10).toFixed(1);

        const taskElement = document.createElement('div');
        taskElement.className = 'mock-task active';
        taskElement.id = `task-${id}`;
        
        taskElement.innerHTML = `
            <i class="${platform.icon} platform-icon ${platform.colorClass}"></i>
            <div class="task-details">
                <span class="task-name">${taskName}</span>
                <div class="progress-track">
                    <div class="progress-bar-fill" id="fill-${id}" style="width: 0%;"></div>
                </div>
                <div class="task-meta">
                    <span id="percent-${id}">0% ${translations[currentLang].app_task_completed}</span>
                    <span id="speed-${id}">0 MB/s</span>
                </div>
            </div>
        `;

        tasksList.insertBefore(taskElement, tasksList.firstChild);

        let progress = 0;
        const fillBar = document.getElementById(`fill-${id}`);
        const percentText = document.getElementById(`percent-${id}`);
        const speedText = document.getElementById(`speed-${id}`);

        const interval = setInterval(() => {
            const progressStep = Math.floor(Math.random() * 8) + 2;
            progress += progressStep;

            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                fillBar.style.width = '100%';
                fillBar.className = 'progress-bar-fill success';
                
                percentText.innerText = translations[currentLang].app_task_finished;
                percentText.className = 'text-success';
                speedText.innerText = `${totalSize} MB`;
                taskElement.classList.remove('active');
            } else {
                fillBar.style.width = `${progress}%`;
                percentText.innerText = `${progress}% ${translations[currentLang].app_task_completed}`;
                const speedVal = (Math.random() * 15 + 5).toFixed(1);
                speedText.innerText = `${speedVal} MB/s`;
            }
        }, 250);
    }
});
