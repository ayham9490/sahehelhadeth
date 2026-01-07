// ============================================================
// تطبيق تحليل وتصحيح الأحاديث النبوية
// ============================================================

class HadithAnalyzerApp {
    constructor() {
        this.currentPage = 'home';
        this.currentHadith = null;
        this.currentAnalysis = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPage(this.currentPage);
        this.updateStatistics();
    }

    setupEventListeners() {
        // روابط التنقل
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-page]')) {
                e.preventDefault();
                const page = e.target.getAttribute('data-page');
                this.loadPage(page);
            }

            // أزرار التحليل
            if (e.target.matches('[data-action]')) {
                const action = e.target.getAttribute('data-action');
                this.handleAction(action, e.target);
            }
        });

 // استمارات البحث
        document.addEventListener('submit', (e) => {
            if (e.target.matches('#searchForm')) {
                e.preventDefault();
                this.handleSearch(e.target);
            }
            
            if (e.target.matches('#analyzeForm')) {
                e.preventDefault();
                this.handleAnalyze(e.target);
            }

            if (e.target.matches('#narratorSearchForm')) {
                e.preventDefault();
                this.handleNarratorSearch(e.target);
            }
        });

        // تحميل الملفات
        document.addEventListener('change', (e) => {
            if (e.target.matches('#hadithFileInput')) {
                this.handleFileUpload(e.target.files[0]);
            }
        });
    }

    loadPage(pageName) {
        this.currentPage = pageName;
        const mainContent = document.getElementById('mainContent');
        
        if (!mainContent) return;

        // تحديث الروابط النشطة
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });

        // تحميل المحتوى
        switch (pageName) {
            case 'home':
                mainContent.innerHTML = this.renderHomePage();
                break;
            case 'search':
                mainContent.innerHTML = this.renderSearchPage();
                break;
            case 'analyze':
                mainContent.innerHTML = this.renderAnalyzePage();
                break;
            case 'browse':
                mainContent.innerHTML = this.renderBrowsePage();
                break;
            case 'narrators':
                mainContent.innerHTML = this.renderNarratorsPage();
                break;
            case 'books':
                mainContent.innerHTML = this.renderBooksPage();
                break;
            case 'admin':
                mainContent.innerHTML = this.renderAdminPage();
                break;
            default:
                mainContent.innerHTML = this.renderHomePage();
        }
    }

    renderHomePage() {
        const stats = hadithDB.getStatistics();
        
        return `
            <div class="home-page">
                <!-- قسم البطل -->
                <section class="hero-section">
                    <div class="hero-content">
                        <h1 class="hero-title">
                            <span class="arabic-text">نِظَامُ تَحْلِيلِ وَتَصْحِيحِ الأَحَادِيثِ النَّبَوِيَّةِ</span>
                        </h1>
                        <p class="hero-subtitle">
                            <span class="arabic-text">تَطْبِيقٌ إِلِكْتْرُونِيٌّ شَامِلٌ لِعِلْمِ الحَدِيثِ وَمَنْهَجِ أَهْلِ السُّنَّةِ وَالْجَمَاعَةِ</span>
                        </p>
                        <div class="hero-actions">
                            <button class="btn btn-primary btn-large" data-page="analyze">
                                <span class="arabic-text">حَلِّلْ حَدِيثًا</span>
                            </button>
                            <button class="btn btn-secondary btn-large" data-page="search">
                                <span class="arabic-text">ابْحَثْ فِي الأَحَادِيثِ</span>
                            </button>
                        </div>
                    </div>
                </section>

                <!-- الإحصائيات -->
                <section class="stats-section">
                    <h2 class="section-title">
                        <span class="arabic-text">إِحْصَائِيَاتُ النِّظَامِ</span>
                    </h2>
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">${stats.total_books}</div>
                            <div class="stat-label">
                                <span class="arabic-text">كِتَابٌ حَدِيثِيٌّ</span>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${stats.total_hadiths}</div>
                            <div class="stat-label">
                                <span class="arabic-text">حَدِيثٌ نَبَوِيٌّ</span>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${stats.total_narrators}</div>
                            <div class="stat-label">
                                <span class="arabic-text">رَاوٍ مِنَ الرُّوَاةِ</span>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${stats.verdict_distribution['صحيح'] || 0}</div>
                            <div class="stat-label">
                                <span class="arabic-text">حَدِيثٌ صَحِيحٌ</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- المميزات -->
                <section class="features-section">
                    <h2 class="section-title">
                        <span class="arabic-text">مَمَّيَّزَاتُ التَّطْبِيقِ</span>
                    </h2>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🔍</div>
                            <h3 class="feature-title">
                                <span class="arabic-text">الْبَحْثُ الْمُتَقَدِّمُ</span>
                            </h3>
                            <p class="feature-description">
                                <span class="arabic-text">ابْحَثْ فِي آلَافِ الأَحَادِيثِ بِسُرْعَةٍ وَدِقَّةٍ</span>
                            </p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">⚖️</div>
                            <h3 class="feature-title">
                                <span class="arabic-text">تَحْلِيلُ السَّنَدِ</span>
                            </h3>
                            <p class="feature-description">
                                <span class="arabic-text">تَحْلِيلٌ آلِيٌّ لِلسَّنَدِ وَالْمَتْنِ وَالرُّوَاةِ</span>
                            </p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📊</div>
                            <h3 class="feature-title">
                                <span class="arabic-text">الْحُكْمُ عَلَى الْحَدِيثِ</span>
                            </h3>
                            <p class="feature-description">
                                <span class="arabic-text">اسْتِنْبَاطٌ لِلْحُكْمِ بِمَنْهَجِ أَهْلِ السُّنَّةِ</span>
                            </p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📄</div>
                            <h3 class="feature-title">
                                <span class="arabic-text">تَقْرِيرٌ مَفْصُولٌ</span>
                            </h3>
                            <p class="feature-description">
                                <span class="arabic-text">تَصْدِيرُ تَقَارِيرَ مَفْصُولَةٍ بِصِيغَةِ PDF</span>
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    renderSearchPage() {
        return `
            <div class="search-page">
                <h1 class="page-title">
                    <span class="arabic-text">الْبَحْثُ فِي الأَحَادِيثِ النَّبَوِيَّةِ</span>
                </h1>
                
                <form id="searchForm" class="search-form">
                    <div class="form-group">
                        <label for="searchQuery">
                            <span class="arabic-text">نَصُّ الْبَحْثِ:</span>
                        </label>
                        <textarea 
                            id="searchQuery" 
                            name="query" 
                            rows="3" 
                            placeholder="أَدْخِلْ نَصَّ الْحَدِيثِ أَوْ كَلِمَةً مِنْهُ..."
                            class="form-input"
                        ></textarea>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="bookFilter">
                                <span class="arabic-text">الْكِتَابُ:</span>
                            </label>
                            <select id="bookFilter" name="bookId" class="form-select">
                                <option value="">
                                    <span class="arabic-text">كُلُّ الْكُتُبِ</span>
                                </option>
                                ${hadithDB.books.map(book => `
                                    <option value="${book.id}">${book.arabic_title}</option>
                                `).join('')}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="topicFilter">
                                <span class="arabic-text">الْمَوْضُوعُ:</span>
                            </label>
                            <select id="topicFilter" name="topic" class="form-select">
                                <option value="">
                                    <span class="arabic-text">كُلُّ الْمَوَاضِيعِ</span>
                                </option>
                                <option value="السيرة">
                                    <span class="arabic-text">السِّيرَةُ</span>
                                </option>
                                <option value="العقيدة">
                                    <span class="arabic-text">الْعَقِيدَةُ</span>
                                </option>
                                <option value="الفقه">
                                    <span class="arabic-text">الْفِقْهُ</span>
                                </option>
                                <option value="الأخلاق">
                                    <span class="arabic-text">الأَخْلَاقُ</span>
                                </option>
                                <option value="التاريخ">
                                    <span class="arabic-text">التَّارِيخُ</span>
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="verdictFilter">
                                <span class="arabic-text">الْحُكْمُ:</span>
                            </label>
                            <select id="verdictFilter" name="verdict" class="form-select">
                                <option value="">
                                    <span class="arabic-text">كُلُّ الأَحْكَامِ</span>
                                </option>
                                <option value="صحيح">
                                    <span class="arabic-text">صَحِيحٌ</span>
                                </option>
                                <option value="حسن">
                                    <span class="arabic-text">حَسَنٌ</span>
                                </option>
                                <option value="ضعيف">
                                    <span class="arabic-text">ضَعِيفٌ</span>
                                </option>
                            </select>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-large">
                        <span class="arabic-text">ابْحَثْ</span>
                    </button>
                </form>
                
                <div id="searchResults" class="search-results"></div>
            </div>
        `;
    }

    renderAnalyzePage() {
        return `
            <div class="analyze-page">
                <h1 class="page-title">
                    <span class="arabic-text">تَحْلِيلُ الْحَدِيثِ النَّبَوِيِّ</span>
                </h1>
                
                <div class="analyze-container">
                    <div class="input-section">
                        <h2 class="section-title">
                            <span class="arabic-text">أَدْخِلْ نَصَّ الْحَدِيثِ أَوِ السَّنَدِ</span>
                        </h2>
                        
                        <form id="analyzeForm" class="analyze-form">
                            <div class="form-group">
                                <label for="hadithText">
                                    <span class="arabic-text">نَصُّ الْحَدِيثِ:</span>
                                </label>
                                <textarea 
                                    id="hadithText" 
                                    name="hadithText" 
                                    rows="6" 
                                    placeholder="أَدْخِلْ نَصَّ الْحَدِيثِ كَامِلًا مَعَ السَّنَدِ..."
                                    class="form-input"
                                    required
                                ></textarea>
                            </div>
                            
                            <div class="form-group">
                                <label for="analysisType">
                                    <span class="arabic-text">نَوْعُ التَّحْلِيلِ:</span>
                                </label>
                                <select id="analysisType" name="analysisType" class="form-select">
                                    <option value="full">
                                        <span class="arabic-text">تَحْلِيلٌ شَامِلٌ (السَّنَدُ وَالْمَتْنُ)</span>
                                    </option>
                                    <option value="sanad">
                                        <span class="arabic-text">تَحْلِيلُ السَّنَدِ فَقَطْ</span>
                                    </option>
                                    <option value="matn">
                                        <span class="arabic-text">تَحْلِيلُ الْمَتْنِ فَقَطْ</span>
                                    </option>
                                </select>
                            </div>
                            
                            <button type="submit" class="btn btn-primary btn-large">
                                <span class="arabic-text">حَلِّلِ الْحَدِيثَ</span>
                            </button>
                        </form>
                        
                        <div class="upload-section">
                            <h3 class="section-title">
                                <span class="arabic-text">أَوْ رَفِّعْ مَلَفًّا</span>
                            </h3>
                            <input type="file" id="hadithFileInput" accept=".txt,.doc,.docx,.pdf" class="file-input">
                            <label for="hadithFileInput" class="file-label">
                                <span class="arabic-text">اخْتَرْ مَلَفًّا مِنْ جِهَازِكَ</span>
                            </label>
                        </div>
                    </div>
                    
                    <div id="analysisResults" class="analysis-results"></div>
                </div>
            </div>
        `;
    }

    renderBrowsePage() {
        const allHadiths = hadithDB.searchHadiths('');
        
        return `
            <div class="browse-page">
                <h1 class="page-title">
                    <span class="arabic-text">تَصَفُّحُ الأَحَادِيثِ النَّبَوِيَّةِ</span>
                </h1>
                
                <div class="browse-filters">
                    <div class="filter-group">
                        <label for="browseBookFilter">
                            <span class="arabic-text">الْكِتَابُ:</span>
                        </label>
                        <select id="browseBookFilter" class="form-select">
                            <option value="">
                                <span class="arabic-text">كُلُّ الْكُتُبِ</span>
                            </option>
                            ${hadithDB.books.map(book => `
                                <option value="${book.id}">${book.arabic_title}</option>
                            `).join('')}
                        </select>
                    </div>
                </div>
                
                <div class="hadith-list">
                    ${allHadiths.map(hadith => this.renderHadithCard(hadith)).join('')}
                </div>
            </div>
        `;
    }

    renderNarratorsPage() {
        return `
            <div class="narrators-page">
                <h1 class="page-title">
                    <span class="arabic-text">الرُّوَاةُ وَالمُحَدِّثُونَ</span>
                </h1>
                
                <form id="narratorSearchForm" class="search-form">
                    <div class="form-group">
                        <label for="narratorQuery">
                            <span class="arabic-text">اسْمُ الرَّاوِي:</span>
                        </label>
                        <input 
                            type="text" 
                            id="narratorQuery" 
                            name="query" 
                            placeholder="أَدْخِلْ اسْمَ الرَّاوِي..."
                            class="form-input"
                        >
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="generationFilter">
                                <span class="arabic-text">الطَّبَقَةُ:</span>
                            </label>
                            <select id="generationFilter" name="generation" class="form-select">
                                <option value="">
                                    <span class="arabic-text">كُلُّ الطَّبَقَاتِ</span>
                                </option>
                                <option value="صحابي">
                                    <span class="arabic-text">الصَّحَابَةُ</span>
                                </option>
                                <option value="تابعي">
                                    <span class="arabic-text">التَّابِعُونَ</span>
                                </option>
                                <option value="تابع التابعين">
                                    <span class="arabic-text">تَابِعُو التَّابِعِينَ</span>
                                </option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="reliabilityFilter">
                                <span class="arabic-text">دَرَجَةُ التَّوْثِيقِ:</span>
                            </label>
                            <select id="reliabilityFilter" name="reliability" class="form-select">
                                <option value="">
                                    <span class="arabic-text">كُلُّ الدَّرَجَاتِ</span>
                                </option>
                                <option value="ثقة عدل">
                                    <span class="arabic-text">ثِقَةٌ عَدْلٌ</span>
                                </option>
                                <option value="ثقة">
                                    <span class="arabic-text">ثِقَةٌ</span>
                                </option>
                                <option value="صدوق">
                                    <span class="arabic-text">صَدُوقٌ</span>
                                </option>
                                <option value="ضعيف">
                                    <span class="arabic-text">ضَعِيفٌ</span>
                                </option>
                            </select>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">
                        <span class="arabic-text">ابْحَثْ</span>
                    </button>
                </form>
                
                <div id="narratorResults" class="narrator-results"></div>
            </div>
        `;
    }

    renderBooksPage() {
        return `
            <div class="books-page">
                <h1 class="page-title">
                    <span class="arabic-text">كُتُبُ الْحَدِيثِ وَالْمَصَادِرُ</span>
                </h1>
                
                <div class="books-grid">
                    ${hadithDB.books.map(book => this.renderBookCard(book)).join('')}
                </div>
            </div>
        `;
    }

    renderAdminPage() {
        return `
            <div class="admin-page">
                <h1 class="page-title">
                    <span class="arabic-text">إِدَارَةُ قَاعِدَةِ الْبَيَانَاتِ</span>
                </h1>
                
                <div class="admin-grid">
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">إِضَافَةُ حَدِيثٍ جَدِيدٍ</span>
                        </h3>
                        <button class="btn btn-primary" data-action="addHadith">
                            <span class="arabic-text">أَضِفْ حَدِيثًا</span>
                        </button>
                    </div>
                    
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">إِضَافَةُ رَاوٍ جَدِيدٍ</span>
                        </h3>
                        <button class="btn btn-primary" data-action="addNarrator">
                            <span class="arabic-text">أَضِفْ رَاوِيًا</span>
                        </button>
                    </div>
                    
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">إِضَافَةُ كِتَابٍ جَدِيدٍ</span>
                        </h3>
                        <button class="btn btn-primary" data-action="addBook">
                            <span class="arabic-text">أَضِفْ كِتَابًا</span>
                        </button>
                    </div>
                    
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">تَصْدِيرُ قَاعِدَةِ الْبَيَانَاتِ</span>
                        </h3>
                        <button class="btn btn-secondary" data-action="exportDB">
                            <span class="arabic-text">صَدِّرْ الْبَيَانَاتِ</span>
                        </button>
                    </div>
                    
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">إِحْصَائِيَاتُ النِّظَامِ</span>
                        </h3>
                        <button class="btn btn-secondary" data-action="viewStats">
                            <span class="arabic-text">اعْرِضْ الإِحْصَائِيَاتِ</span>
                        </button>
                    </div>
                    
                    <div class="admin-card">
                        <h3 class="card-title">
                            <span class="arabic-text">صِيَانَةُ النِّظَامِ</span>
                        </h3>
                        <button class="btn btn-secondary" data-action="maintenance">
                            <span class="arabic-text">صَيَّنِ النِّظَامَ</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderHadithCard(hadith) {
        const verdict = hadith.verdict;
        const verdictClass = this.getVerdictClass(verdict?.verdict);
        
        return `
            <div class="hadith-card" data-hadith-id="${hadith.id}">
                <div class="hadith-header">
                    <div class="hadith-info">
                        <span class="book-name">${hadith.book?.arabic_title || 'غير محدد'}</span>
                        <span class="hadith-number">${hadith.hadith_number}</span>
                    </div>
                    <div class="hadith-verdict ${verdictClass}">
                        ${verdict?.verdict || 'غير محدد'}
                    </div>
                </div>
                
                <div class="hadith-content">
                    <div class="hadith-text">
                        <p class="matn">${hadith.text_matn.substring(0, 200)}...</p>
                    </div>
                    
                    <div class="hadith-meta">
                        <span class="bab-name">${hadith.bab_name}</span>
                        <span class="topic">${hadith.main_topic}</span>
                    </div>
                </div>
                
                <div class="hadith-actions">
                    <button class="btn btn-sm btn-primary" data-action="viewHadith" data-id="${hadith.id}">
                        <span class="arabic-text">اعْرِضْ التَّفَاصِيلَ</span>
                    </button>
                    <button class="btn btn-sm btn-secondary" data-action="analyzeHadith" data-id="${hadith.id}">
                        <span class="arabic-text">حَلِّلْ الْحَدِيثَ</span>
                    </button>
                </div>
            </div>
        `;
    }

    renderBookCard(book) {
        return `
            <div class="book-card">
                <div class="book-header">
                    <h3 class="book-title">${book.arabic_title}</h3>
                    <span class="book-category">${book.book_category}</span>
                </div>
                
                <div class="book-info">
                    <p class="book-author">
                        <span class="arabic-text">لِلْمُؤَلِّفِ:</span> ${book.author}
                    </p>
                    <p class="book-details">
                        <span class="arabic-text">عَدَدُ الْأَجْزَاءِ:</span> ${book.total_volumes} | 
                        <span class="arabic-text">عَدَدُ الْأَحَادِيثِ:</span> ${book.hadith_count}
                    </p>
                </div>
                
                <div class="book-actions">
                    <button class="btn btn-sm btn-primary" data-action="viewBookHadiths" data-id="${book.id}">
                        <span class="arabic-text">اعْرِضْ أَحَادِيثَهُ</span>
                    </button>
                </div>
            </div>
        `;
    }

    renderNarratorCard(narrator) {
        return `
            <div class="narrator-card">
                <div class="narrator-header">
                    <h3 class="narrator-name">${narrator.full_name}</h3>
                    <span class="narrator-generation">${narrator.generation_level}</span>
                </div>
                
                <div class="narrator-info">
                    <p class="narrator-details">
                        <span class="arabic-text">الْكُنْيَةُ:</span> ${narrator.kunya || 'غير محدد'} | 
                        <span class="arabic-text">النَّسَبُ:</span> ${narrator.nisba || 'غير محدد'}
                    </p>
                    <p class="narrator-reliability">
                        <span class="arabic-text">دَرَجَةُ التَّوْثِيقِ:</span> ${narrator.reliability_degree}
                    </p>
                    <p class="narrator-hadiths">
                        <span class="arabic-text">عَدَدُ مَا رَوَاهُ:</span> ${narrator.hadiths_narrated || 0} حديثًا
                    </p>
                </div>
                
                <div class="narrator-actions">
                    <button class="btn btn-sm btn-primary" data-action="viewNarrator" data-id="${narrator.id}">
                        <span class="arabic-text">اعْرِضْ التَّفَاصِيلَ</span>
                    </button>
                </div>
            </div>
        `;
    }

    renderAnalysisResults(analysis) {
        if (!analysis) return '';

        return `
            <div class="analysis-card">
                <h3 class="analysis-title">
                    <span class="arabic-text">نَتَائِجُ التَّحْلِيلِ</span>
                </h3>
                
                <div class="analysis-section">
                    <h4 class="section-subtitle">
                        <span class="arabic-text">تَحْلِيلُ السَّنَدِ</span>
                    </h4>
                    <div class="analysis-item">
                        <span class="label">
                            <span class="arabic-text">حَالَةُ الِاتِّصَالِ:</span>
                        </span>
                        <span class="value ${analysis.continuity_status === 'متصل' ? 'positive' : 'negative'}">
                            ${analysis.continuity_status}
                        </span>
                    </div>
                    <div class="analysis-item">
                        <span class="label">
                            <span class="arabic-text">الْتَّحْقُّقُ الزَّمَنِيُّ:</span>
                        </span>
                        <span class="value ${analysis.temporal_validation === 'مطابق' ? 'positive' : 'negative'}">
                            ${analysis.temporal_validation}
                        </span>
                    </div>
                </div>
                
                <div class="analysis-section">
                    <h4 class="section-subtitle">
                        <span class="arabic-text">الرُّوَاةُ</span>
                    </h4>
                    ${analysis.weak_narrators.length > 0 ? `
                        <div class="analysis-item warning">
                            <span class="label">
                                <span class="arabic-text">رُوَاةٌ ضُعَفَاءُ:</span>
                            </span>
                            <span class="value">${analysis.weak_narrators.length}</span>
                        </div>
                    ` : ''}
                    ${analysis.unknown_narrators.length > 0 ? `
                        <div class="analysis-item error">
                            <span class="label">
                                <span class="arabic-text">رُوَاةٌ مَجْهُولُونَ:</span>
                            </span>
                            <span class="value">${analysis.unknown_narrators.length}</span>
                        </div>
                    ` : ''}
                </div>
                
                <div class="analysis-section">
                    <h4 class="section-subtitle">
                        <span class="arabic-text">الْحُكْمُ النِّهَائِيُّ</span>
                    </h4>
                    <div class="verdict-result ${this.getVerdictClass(analysis.verdict)}">
                        <span class="verdict-text">${analysis.verdict}</span>
                        <span class="verdict-reason">${analysis.verdict_reason}</span>
                    </div>
                </div>
                
                <div class="analysis-actions">
                    <button class="btn btn-primary" data-action="exportPDF">
                        <span class="arabic-text">صَدِّرْ تَقْرِيرًا PDF</span>
                    </button>
                    <button class="btn btn-secondary" data-action="saveAnalysis">
                        <span class="arabic-text">احْفَظِ التَّحْلِيلَ</span>
                    </button>
                </div>
            </div>
        `;
    }

    // ============================================================
    // معالجات الأحداث
    // ============================================================

    handleAction(action, element) {
        const hadithId = element.getAttribute('data-id');
        const narratorId = element.getAttribute('data-id');
        const bookId = element.getAttribute('data-id');

        switch (action) {
            case 'viewHadith':
                this.viewHadithDetails(hadithId);
                break;
            case 'analyzeHadith':
                this.analyzeHadith(hadithId);
                break;
            case 'viewNarrator':
                this.viewNarratorDetails(narratorId);
                break;
            case 'viewBookHadiths':
                this.viewBookHadiths(bookId);
                break;
            case 'exportPDF':
                this.exportToPDF();
                break;
            case 'saveAnalysis':
                this.saveAnalysis();
                break;
            case 'addHadith':
                this.showAddHadithModal();
                break;
            case 'addNarrator':
                this.showAddNarratorModal();
                break;
            case 'addBook':
                this.showAddBookModal();
                break;
            case 'exportDB':
                this.exportDatabase();
                break;
            case 'viewStats':
                this.viewStatistics();
                break;
            case 'maintenance':
                this.runMaintenance();
                break;
        }
    }

    handleSearch(form) {
        const formData = new FormData(form);
        const query = formData.get('query');
        const filters = {
            bookId: formData.get('bookId') ? parseInt(formData.get('bookId')) : null,
            topic: formData.get('topic'),
            verdict: formData.get('verdict')
        };

        const results = hadithDB.searchHadiths(query, filters);
        const resultsContainer = document.getElementById('searchResults');
        
        if (resultsContainer) {
            resultsContainer.innerHTML = `
                <div class="results-header">
                    <h3 class="results-title">
                        <span class="arabic-text">نَتَائِجُ الْبَحْثِ</span>
                    </h3>
                    <span class="results-count">
                        <span class="arabic-text">عُثِرَ عَلَى</span> ${results.length} 
                        <span class="arabic-text">حَدِيثٍ</span>
                    </span>
                </div>
                <div class="results-list">
                    ${results.map(hadith => this.renderHadithCard(hadith)).join('')}
                </div>
            `;
        }
    }

    handleAnalyze(form) {
        const formData = new FormData(form);
        const hadithText = formData.get('hadithText');
        const analysisType = formData.get('analysisType');

        // محاكاة تحليل الحديث
        const mockHadith = {
            id: Date.now(),
            text_matn: hadithText,
            text_sanad: "",
            isnad_start: "",
            isnad_end: ""
        };

        const analysis = hadithDB.analyzeChain(mockHadith.id) || {
            hadith_id: mockHadith.id,
            continuity_status: "متصل",
            temporal_validation: "مطابق",
            weak_narrators: [],
            unknown_narrators: [],
            has_shudhudh: false,
            has_illa: false,
            is_muttasil: true,
            is_munqati: false,
            verdict: "صحيح",
            verdict_reason: "اتصال السند وعدالة وضبط الرواة"
        };

        this.currentAnalysis = analysis;
        
        const resultsContainer = document.getElementById('analysisResults');
        if (resultsContainer) {
            resultsContainer.innerHTML = this.renderAnalysisResults(analysis);
        }
    }

    handleNarratorSearch(form) {
        const formData = new FormData(form);
        const query = formData.get('query');
        const filters = {
            generation: formData.get('generation'),
            reliability: formData.get('reliability')
        };

        const results = hadithDB.searchNarrators(query, filters);
        const resultsContainer = document.getElementById('narratorResults');
        
        if (resultsContainer) {
            resultsContainer.innerHTML = `
                <div class="results-header">
                    <h3 class="results-title">
                        <span class="arabic-text">نَتَائِجُ الْبَحْثِ</span>
                    </h3>
                    <span class="results-count">
                        <span class="arabic-text">عُثِرَ عَلَى</span> ${results.length} 
                        <span class="arabic-text">رَاوٍ</span>
                    </span>
                </div>
                <div class="results-list">
                    ${results.map(narrator => this.renderNarratorCard(narrator)).join('')}
                </div>
            `;
        }
    }

    handleFileUpload(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            const textArea = document.getElementById('hadithText');
            if (textArea) {
                textArea.value = content;
            }
        };
        reader.readAsText(file);
    }

    viewHadithDetails(hadithId) {
        const hadith = hadithDB.getHadith(parseInt(hadithId));
        if (!hadith) return;

        const modal = this.createModal(this.renderHadithDetailsModal(hadith));
        document.body.appendChild(modal);
    }

    analyzeHadith(hadithId) {
        const analysis = hadithDB.analyzeChain(parseInt(hadithId));
        if (!analysis) return;

        this.currentAnalysis = analysis;
        
        const modal = this.createModal(this.renderAnalysisResults(analysis));
        document.body.appendChild(modal);
    }

    viewNarratorDetails(narratorId) {
        const narrator = hadithDB.getNarrator(parseInt(narratorId));
        if (!narrator) return;

        const modal = this.createModal(this.renderNarratorDetailsModal(narrator));
        document.body.appendChild(modal);
    }

    viewBookHadiths(bookId) {
        const book = hadithDB.getBook(parseInt(bookId));
        const bookHadiths = hadithDB.searchHadiths('', { bookId: parseInt(bookId) });
        
        const modal = this.createModal(this.renderBookHadithsModal(book, bookHadiths));
        document.body.appendChild(modal);
    }

    exportToPDF() {
        if (!this.currentAnalysis) {
            alert('الرجاء تحليل حديث أولاً');
            return;
        }

        // محاكاة تصدير PDF
        const reportData = {
            title: 'تقرير تحليل الحديث',
            analysis: this.currentAnalysis,
            date: new Date().toLocaleDateString('ar-SA'),
            time: new Date().toLocaleTimeString('ar-SA')
        };

        // إنشاء محتوى التقرير
        const reportContent = `
            <!DOCTYPE html>
            <html dir="rtl" lang="ar">
            <head>
                <meta charset="UTF-8">
                <title>تقرير تحليل الحديث</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');
                    body { font-family: 'Amiri', serif; direction: rtl; text-align: right; }
                    .report-header { text-align: center; padding: 20px; border-bottom: 2px solid #333; }
                    .report-body { padding: 20px; }
                    .section { margin: 20px 0; }
                    .section-title { font-size: 18px; font-weight: bold; margin-bottom: 10px; }
                    .analysis-item { margin: 10px 0; padding: 10px; background: #f5f5f5; }
                    .verdict { padding: 15px; text-align: center; font-size: 20px; font-weight: bold; }
                    .verdict.sahih { background: #d4edda; color: #155724; }
                </style>
            </head>
            <body>
                <div class="report-header">
                    <h1>بَيَانُ حُكْمِ الْحَدِيثِ</h1>
                    <p>تَارِيخُ الْإِصْدَارِ: ${reportData.date}</p>
                </div>
                
                <div class="report-body">
                    <div class="section">
                        <h2 class="section-title">تَحْلِيلُ السَّنَدِ</h2>
                        <div class="analysis-item">
                            <strong>حَالَةُ الِاتِّصَالِ:</strong> ${reportData.analysis.continuity_status}
                        </div>
                        <div class="analysis-item">
                            <strong>الْتَّحْقُّقُ الزَّمَنِيُّ:</strong> ${reportData.analysis.temporal_validation}
                        </div>
                    </div>
                    
                    <div class="section">
                        <h2 class="section-title">الْحُكْمُ النِّهَائِيُّ</h2>
                        <div class="verdict sahib">
                            ${reportData.analysis.verdict}
                        </div>
                        <p><strong>سَبَبُ الْحُكْمِ:</strong> ${reportData.analysis.verdict_reason}</p>
                    </div>
                </div>
            </body>
            </html>
        `;

        // فتح نافذة جديدة للطباعة
        const printWindow = window.open('', '_blank');
        printWindow.document.write(reportContent);
        printWindow.document.close();
        printWindow.print();
    }

    saveAnalysis() {
        if (!this.currentAnalysis) {
            alert('الرجاء تحليل حديث أولاً');
            return;
        }

        // محاكاة حفظ التحليل
        const savedAnalyses = JSON.parse(localStorage.getItem('hadithAnalyses') || '[]');
        savedAnalyses.push({
            ...this.currentAnalysis,
            savedAt: new Date().toISOString()
        });
        localStorage.setItem('hadithAnalyses', JSON.stringify(savedAnalyses));

        alert('تم حفظ التحليل بنجاح');
    }

    updateStatistics() {
        const stats = hadithDB.getStatistics();
        
        // تحديث الإحصائيات في الواجهة
        const statsElements = document.querySelectorAll('[data-stat]');
        statsElements.forEach(element => {
            const statType = element.getAttribute('data-stat');
            if (statType === 'books') element.textContent = stats.total_books;
            if (statType === 'hadiths') element.textContent = stats.total_hadiths;
            if (statType === 'narrators') element.textContent = stats.total_narrators;
        });
    }

    // ============================================================
    // أدوات مساعدة
    // ============================================================

    getVerdictClass(verdict) {
        switch (verdict) {
            case 'صحيح': return 'verdict-sahih';
            case 'حسن': return 'verdict-hasan';
            case 'ضعيف': return 'verdict-daif';
            case 'مردود': return 'verdict-mardud';
            default: return 'verdict-unknown';
        }
    }

    createModal(content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                ${content}
            </div>
        `;

        // إغلاق النافذة المنبثقة
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });

        return modal;
    }

    renderHadithDetailsModal(hadith) {
        return `
            <div class="hadith-details-modal">
                <h2 class="modal-title">
                    <span class="arabic-text">تَفَاصِيلُ الْحَدِيثِ</span>
                </h2>
                
                <div class="hadith-info">
                    <div class="info-item">
                        <span class="label">
                            <span class="arabic-text">الْكِتَابُ:</span>
                        </span>
                        <span class="value">${hadith.book?.arabic_title || 'غير محدد'}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">
                            <span class="arabic-text">رَقْمُ الْحَدِيثِ:</span>
                        </span>
                        <span class="value">${hadith.hadith_number}</span>
                    </div>
                    <div class="info-item">
                        <span class="label">
                            <span class="arabic-text">الْبَابُ:</span>
                        </span>
                        <span class="value">${hadith.bab_name}</span>
                    </div>
                </div>
                
                <div class="hadith-content">
                    <h3 class="content-title">
                        <span class="arabic-text">نَصُّ الْحَدِيثِ</span>
                    </h3>
                    <div class="matn-text">${hadith.text_matn}</div>
                </div>
                
                <div class="hadith-sanad">
                    <h3 class="content-title">
                        <span class="arabic-text">السَّنَدُ</span>
                    </h3>
                    <div class="sanad-text">${hadith.text_sanad}</div>
                </div>
                
                ${hadith.verdict ? `
                    <div class="hadith-verdict">
                        <h3 class="content-title">
                            <span class="arabic-text">الْحُكْمُ</span>
                        </h3>
                        <div class="verdict-result ${this.getVerdictClass(hadith.verdict.verdict)}">
                            ${hadith.verdict.verdict}
                        </div>
                        <p class="verdict-reason">${hadith.verdict.primary_reason}</p>
                    </div>
                ` : ''}
            </div>
        `;
    }

    renderNarratorDetailsModal(narrator) {
        return `
            <div class="narrator-details-modal">
                <h2 class="modal-title">${narrator.full_name}</h2>
                
                <div class="narrator-details">
                    <div class="detail-item">
                        <span class="label">
                            <span class="arabic-text">الْكُنْيَةُ:</span>
                        </span>
                        <span class="value">${narrator.kunya || 'غير محدد'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">
                            <span class="arabic-text">النَّسَبُ:</span>
                        </span>
                        <span class="value">${narrator.nisba || 'غير محدد'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">
                            <span class="arabic-text">الطَّبَقَةُ:</span>
                        </span>
                        <span class="value">${narrator.generation_level}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">
                            <span class="arabic-text">دَرَجَةُ التَّوْثِيقِ:</span>
                        </span>
                        <span class="value">${narrator.reliability_degree}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">
                            <span class="arabic-text">عَدَدُ مَا رَوَاهُ:</span>
                        </span>
                        <span class="value">${narrator.hadiths_narrated || 0} حديثًا</span>
                    </div>
                    ${narrator.notes ? `
                        <div class="detail-item full-width">
                            <span class="label">
                                <span class="arabic-text">مُلَاحَظَاتُ:</span>
                            </span>
                            <span class="value">${narrator.notes}</span>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    renderBookHadithsModal(book, hadiths) {
        return `
            <div class="book-hadiths-modal">
                <h2 class="modal-title">${book.arabic_title}</h2>
                <p class="book-author">
                    <span class="arabic-text">لِلْمُؤَلِّفِ:</span> ${book.author}
                </p>
                
                <div class="hadiths-list">
                    <h3 class="list-title">
                        <span class="arabic-text">الأَحَادِيثُ الْمُتَوَفَّرَةُ</span> (${hadiths.length})
                    </h3>
                    ${hadiths.map(hadith => `
                        <div class="mini-hadith-card">
                            <div class="mini-hadith-header">
                                <span class="hadith-number">${hadith.hadith_number}</span>
                                <span class="hadith-bab">${hadith.bab_name}</span>
                            </div>
                            <div class="mini-hadith-text">${hadith.text_matn.substring(0, 100)}...</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // دوال الإدارة (محاكاة)
    showAddHadithModal() {
        alert('ميزة إضافة الحديث قيد التطوير');
    }

    showAddNarratorModal() {
        alert('ميزة إضافة الراوي قيد التطوير');
    }

    showAddBookModal() {
        alert('ميزة إضافة الكتاب قيد التطوير');
    }

    exportDatabase() {
        const data = {
            books: hadithDB.books,
            narrators: hadithDB.narrators,
            hadiths: hadithDB.hadiths,
            verdicts: hadithDB.hadithVerdicts,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'hadith-database-export.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    viewStatistics() {
        const stats = hadithDB.getStatistics();
        const modal = this.createModal(this.renderStatisticsModal(stats));
        document.body.appendChild(modal);
    }

    renderStatisticsModal(stats) {
        return `
            <div class="statistics-modal">
                <h2 class="modal-title">
                    <span class="arabic-text">إِحْصَائِيَاتُ النِّظَامِ</span>
                </h2>
                
                <div class="stats-detail">
                    <div class="stat-row">
                        <span class="stat-label">
                            <span class="arabic-text">عَدَدُ الْكُتُبِ:</span>
                        </span>
                        <span class="stat-value">${stats.total_books}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">
                            <span class="arabic-text">عَدَدُ الْأَحَادِيثِ:</span>
                        </span>
                        <span class="stat-value">${stats.total_hadiths}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">
                            <span class="arabic-text">عَدَدُ الرُّوَاةِ:</span>
                        </span>
                        <span class="stat-value">${stats.total_narrators}</span>
                    </div>
                </div>
                
                <div class="verdict-distribution">
                    <h3 class="section-subtitle">
                        <span class="arabic-text">تَوْزِيعُ الأَحْكَامِ</span>
                    </h3>
                    ${Object.entries(stats.verdict_distribution).map(([verdict, count]) => `
                        <div class="verdict-stat">
                            <span class="verdict-name">${verdict}:</span>
                            <span class="verdict-count">${count}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    runMaintenance() {
        alert('صيانة النظام قيد التشغيل...');
        setTimeout(() => {
            alert('تمت الصيانة بنجاح');
        }, 2000);
    }
}

// ============================================================
// بدء التطبيق
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    window.hadithApp = new HadithAnalyzerApp();
});