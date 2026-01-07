// ============================================================
// قاعدة بيانات نظام تحليل وتصحيح الأحاديث النبوية
// ============================================================

class HadithDatabase {
    constructor() {
        this.books = [];
        this.narrators = [];
        this.hadiths = [];
        this.hadithVerdicts = [];
        this.initializeData();
    }

    initializeData() {
        // ============================================================
        // 1. الكتب الحديثية
        // ============================================================
        this.books = [
            {
                id: 1,
                title: "صحيح البخاري",
                arabic_title: "صحيح البخاري",
                author: "محمد بن إسماعيل البخاري",
                author_death_year: 256,
                book_category: "صحيح",
                edition_number: "الطبعة الأولى",
                publisher: "دار طوق النجاة",
                total_volumes: 9,
                hadith_count: 7563,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 2,
                title: "صحيح مسلم",
                arabic_title: "صحيح مسلم",
                author: "مسلم بن الحجاج النيسابوري",
                author_death_year: 261,
                book_category: "صحيح",
                edition_number: "الطبعة الأولى",
                publisher: "دار إحياء التراث العربي",
                total_volumes: 7,
                hadith_count: 12000,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 3,
                title: "سنن أبي داود",
                arabic_title: "سنن أبي داود",
                author: "أبو داود السجستاني",
                author_death_year: 275,
                book_category: "سنن",
                edition_number: "الطبعة الأولى",
                publisher: "دار الرسالة العالمية",
                total_volumes: 5,
                hadith_count: 5274,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 4,
                title: "سنن الترمذي",
                arabic_title: "سنن الترمذي",
                author: "محمد بن عيسى الترمذي",
                author_death_year: 279,
                book_category: "سنن",
                edition_number: "الطبعة الأولى",
                publisher: "دار الغرب الإسلامي",
                total_volumes: 6,
                hadith_count: 3956,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 5,
                title: "سنن النسائي",
                arabic_title: "سنن النسائي",
                author: "أحمد بن شعيب النسائي",
                author_death_year: 303,
                book_category: "سنن",
                edition_number: "الطبعة الأولى",
                publisher: "دار المعرفة",
                total_volumes: 8,
                hadith_count: 5764,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 6,
                title: "سنن ابن ماجه",
                arabic_title: "سنن ابن ماجه",
                author: "محمد بن يزيد ابن ماجه",
                author_death_year: 273,
                book_category: "سنن",
                edition_number: "الطبعة الأولى",
                publisher: "دار إحياء السنة",
                total_volumes: 2,
                hadith_count: 4341,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 7,
                title: "مسند الإمام أحمد",
                arabic_title: "مسند الإمام أحمد بن حنبل",
                author: "أحمد بن حنبل",
                author_death_year: 241,
                book_category: "مسند",
                edition_number: "الطبعة الأولى",
                publisher: "دار الفكر",
                total_volumes: 52,
                hadith_count: 30000,
                is_primary_source: true,
                authentication_level: "محقق"
            },
            {
                id: 8,
                title: "موطأ مالك",
                arabic_title: "الموطأ",
                author: "مالك بن أنس",
                author_death_year: 179,
                book_category: "موطأ",
                edition_number: "الطبعة الأولى",
                publisher: "دار الفكر",
                total_volumes: 2,
                hadith_count: 1720,
                is_primary_source: true,
                authentication_level: "محقق"
            }
        ];

        // ============================================================
        // 2. الرواة
        // ============================================================
        this.narrators = [
            {
                id: 1,
                full_name: "أبو بكر الصديق",
                kunya: "أبو بكر",
                nasab: "عبد الله بن عثمان بن عامر بن عمرو بن كعب بن سعد بن تيم بن مرة",
                nisba: "القريشي التيمي",
                birth_year_hijri: null,
                death_year_hijric: 13,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 142,
                reliability_degree: "ثقة عدل",
                notes: "أول الخلفاء الراشدين، وأفضل الصحابة بعد الأنبياء"
            },
            {
                id: 2,
                full_name: "عمر بن الخطاب",
                kunya: "أبو حفص",
                nasab: "عمر بن الخطاب بن نُفيل بن عبد العزى بن رياح بن عبد الله بن قرط بن رزاح بن عدي بن كعب",
                nisba: "العدوي القرشي",
                birth_year_hijri: null,
                death_year_hijric: 23,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 537,
                reliability_degree: "ثقة عدل",
                notes: "ثاني الخلفاء الراشدين، وفاروق هذه الأمة"
            },
            {
                id: 3,
                full_name: "عثمان بن عفان",
                kunya: "أبو عبد الله",
                nasab: "عثمان بن عفان بن أبي العاص بن أمية بن عبد شمس بن عبد مناف",
                nisba: "الأموي القرشي",
                birth_year_hijri: null,
                death_year_hijric: 35,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 146,
                reliability_degree: "ثقة عدل",
                notes: "ثالث الخلفاء الراشدين، وصاحب الهجرتين"
            },
            {
                id: 4,
                full_name: "علي بن أبي طالب",
                kunya: "أبو الحسن",
                nasab: "علي بن أبي طالب بن عبد المطلب بن هاشم بن عبد مناف",
                nisba: "الهاشمي القرشي",
                birth_year_hijri: 23,
                death_year_hijric: 40,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 586,
                reliability_degree: "ثقة عدل",
                notes: "رابع الخلفاء الراشدين، وابن عم النبي صلى الله عليه وسلم"
            },
            {
                id: 5,
                full_name: "عبد الله بن مسعود",
                kunya: "أبو عبد الرحمن",
                nasab: "عبد الله بن مسعود بن غافل بن حبيب الهذلي",
                nisba: "الهذلي",
                birth_year_hijri: null,
                death_year_hijric: 32,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 848,
                reliability_degree: "ثقة عدل",
                notes: "من كبار الصحابة، ومن أوائل من أسلم"
            },
            {
                id: 6,
                full_name: "أبو هريرة",
                kunya: "أبو هريرة",
                nasab: "عبد الرحمن بن صخر الدوسي",
                nisba: "الدوسي",
                birth_year_hijri: 19,
                death_year_hijric: 59,
                generation_level: "صحابي",
                region: "اليمن",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "وسط",
                hadiths_narrated: 5374,
                reliability_degree: "ثقة",
                notes: "أكثر الصحابة رواية للحديث، وصاحب رسول الله في الليل والنهار"
            },
            {
                id: 7,
                full_name: "عائشة بنت أبي بكر",
                kunya: "أم عبد الله",
                nasab: "عائشة بنت أبي بكر الصديق",
                nisba: "القريشية التيمية",
                birth_year_hijri: null,
                death_year_hijric: 57,
                generation_level: "صحابي",
                region: "مكة المكرمة",
                gender: "أنثى",
                is_companion: true,
                companion_rank: "كبار",
                hadiths_narrated: 2210,
                reliability_degree: "ثقة عدلة",
                notes: "أم المؤمنين، وأكثر النساء رواية للحديث"
            },
            {
                id: 8,
                full_name: "عبد الله بن عمر",
                kunya: "أبو عبد الرحمن",
                nasab: "عبد الله بن عمر بن الخطاب",
                nisba: "العدوي القرشي",
                birth_year_hijri: 10,
                death_year_hijric: 73,
                generation_level: "صحابي",
                region: "المدينة المنورة",
                gender: "ذكر",
                is_companion: true,
                companion_rank: "وسط",
                hadiths_narrated: 2630,
                reliability_degree: "ثقة",
                notes: "صاحب رسول الله، وناقل لكثير من أحكامه"
            },
            {
                id: 9,
                full_name: "الإمام البخاري",
                kunya: "أبو عبد الله",
                nasab: "محمد بن إسماعيل بن إبراهيم بن المغيرة البخاري",
                nisba: "البخاري",
                birth_year_hijri: 194,
                death_year_hijric: 256,
                generation_level: "تابع التابعين",
                region: "بخارى",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب أصح كتاب بعد كتاب الله"
            },
            {
                id: 10,
                full_name: "الإمام مسلم",
                kunya: "أبو الحسين",
                nasab: "مسلم بن الحجاج النيسابوري القشيري",
                nisba: "النيسابوري",
                birth_year_hijri: 204,
                death_year_hijric: 261,
                generation_level: "تابع التابعين",
                region: "نيسابور",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب الصحيح الثاني"
            },
            {
                id: 11,
                full_name: "أبو داود السجستاني",
                kunya: "أبو داود",
                nasab: "سليمان بن الأشعث السجستاني",
                nisba: "السجستاني",
                birth_year_hijri: 202,
                death_year_hijric: 275,
                generation_level: "تابع التابعين",
                region: "سجستان",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "صاحب السنن، من كبار أئمة الحديث"
            },
            {
                id: 12,
                full_name: "الترمذي",
                kunya: "أبو عيسى",
                nasab: "محمد بن عيسى الترمذي",
                nisba: "الترمذي",
                birth_year_hijri: 209,
                death_year_hijric: 279,
                generation_level: "تابع التابعين",
                region: "ترمذ",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب السنن المعروفة"
            },
            {
                id: 13,
                full_name: "النسائي",
                kunya: "أبو عبد الرحمن",
                nasab: "أحمد بن شعيب بن علي النسائي",
                nisba: "النسائي",
                birth_year_hijri: 215,
                death_year_hijric: 303,
                generation_level: "تابع التابعين",
                region: "نيسابور",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب السنن الكبرى والصغرى"
            },
            {
                id: 14,
                full_name: "ابن ماجه",
                kunya: "أبو عبد الله",
                nasab: "محمد بن يزيد بن ماجه القزويني",
                nisba: "القزويني",
                birth_year_hijri: 209,
                death_year_hijric: 273,
                generation_level: "تابع التابعين",
                region: "قزوين",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب السنن"
            },
            {
                id: 15,
                full_name: "ابن حجر العسقلاني",
                kunya: "أبو الفضل",
                nasab: "أحمد بن علي بن محمد بن حجر العسقلاني",
                nisba: "العسقلاني",
                birth_year_hijri: 773,
                death_year_hijric: 852,
                generation_level: "من المحققين المتأخرين",
                region: "القاهرة",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ محقق",
                notes: "إمام الحديث والتاريخ، ومحقق الكتب الستة"
            },
            {
                id: 16,
                full_name: "الذهبي",
                kunya: "أو عبد الله",
                nasab: "محمد بن أحمد بن عثمان الذهبي",
                nisba: "الذهبي",
                birth_year_hijri: 673,
                death_year_hijric: 748,
                generation_level: "من المحققين المتأخرين",
                region: "دمشق",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ محقق",
                notes: "إمام الجرح والتعديل، وصاحب سير أعلام النبلاء"
            },
            {
                id: 17,
                full_name: "ابن رجب الحنبلي",
                kunya: "أو الفضل",
                nasab: "عبد الرحمن بن أحمد بن رجب الحنبلي",
                nisba: "الحنبلي",
                birth_year_hijri: 736,
                death_year_hijric: 795,
                generation_level: "من المحققين المتأخرين",
                region: "بغداد",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب كتب التفسير والحديث"
            },
            {
                id: 18,
                full_name: "ابن حبان",
                kunya: "أو حاتم",
                nasab: "محمد بن حبان بن أحمد التميمي",
                nisba: "التميمي",
                birth_year_hijri: 354,
                death_year_hijric: 354,
                generation_level: "من المحققين",
                region: "نيسابور",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وصاحب الثقات والمجروحين"
            },
            {
                id: 19,
                full_name: "الدارقطني",
                kunya: "أو الحسن",
                nasab: "الحسن بن أحمد بن علي الدارقطني",
                nisba: "الدارقطني",
                birth_year_hijri: 306,
                death_year_hijric: 385,
                generation_level: "من المحققين",
                region: "بغداد",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ محقق",
                notes: "إمام الحديث، وصاحب العلل"
            },
            {
                id: 20,
                full_name: "ابن المديني",
                kunya: "أو عبد الله",
                nasab: "علي بن عبد الله بن جعفر المديني",
                nisba: "المديني",
                birth_year_hijri: 161,
                death_year_hijric: 234,
                generation_level: "تابع التابعين",
                region: "المدينة المنورة",
                gender: "ذكر",
                is_companion: false,
                hadiths_narrated: 0,
                reliability_degree: "ثقة حافظ",
                notes: "إمام الحديث، وشيخ البخاري ومسلم"
            }
        ];

        // ============================================================
        // 3. الأحاديث النبوية
        // ============================================================
        this.hadiths = [
            {
                id: 1,
                hadith_key: "BUK_001_001",
                book_id: 1,
                hadith_number: 1,
                volume_number: 1,
                page_number: 13,
                bab_name: "باب بدء الوحي",
                bab_topic: "الوحي وبداية الرسالة",
                main_topic: "السيرة",
                text_matn: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِامْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا، أَوِ امْرَأَةٍ يَتَزَوَّجُهَا، فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
                text_sanad: "حَدَّثَنَا الْحُمَيْدِيُّ عَبْدُ اللَّهِ بْنُ الزُّبَيْرِ، قَالَ: حَدَّثَنَا سُفْيَانُ، قَالَ: حَدَّثَنَا يَحْيَى بْنُ سَعِيدٍ الْأَنْصَارِيُّ، قَالَ: أَخْبَرَنِي مُحَمَّدُ بْنُ إِبْرَاهِيمَ التَّيْمِيُّ، أَنَّهُ سَمِعَ عَلْقَمَةَ بْنَ وَقَّاصٍ اللَّيْثِيَّ، يَقُولُ: سَمِعْتُ عُمَرَ بْنَ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ، عَلَى الْمِنْبَارِ تِكُونُ، قَالَ...",
                sanad_type: "مرفوع",
                hadith_length: "متوسط",
                isnad_start: "عمر بن الخطاب",
                isnad_end: "الحُميدي",
                chain_length: 7
            },
            {
                id: 2,
                hadith_key: "BUK_001_002",
                book_id: 1,
                hadith_number: 2,
                volume_number: 1,
                page_number: 14,
                bab_name: "باب بدء الوحي",
                bab_topic: "الوحي وبداية الرسالة",
                main_topic: "السيرة",
                text_matn: "وَحَدَّثَنِي عَبْدُ اللَّهِ بْنُ مُحَمَّدٍ بْنِ يَحْيَى بْنِ عَبْدِ اللَّهِ بْنِ عَبَّاسٍ بْنِ عَبْدِ الْمُطَّلِبِ، قَالَ: حَدَّثَنَا يَحْيَى بْنُ آدَمَ، قَالَ: حَدَّثَنَا إِسْرَائِيلُ، عَنْ أَبِي إِسْحَاقَ، عَنْ أَبِي الْأَحْوَصِ، عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ، قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَا يَحِلُّ دَمُ امْرِئٍ مُسْلِمٍ...",
                text_sanad: "عبد الله بن محمد بن يحيى، عن يحيى بن آدم، عن إسرائيل، عن أبي إسحاق، عن أبي الأحوص، عن عبد الله بن مسعود",
                sanad_type: "مرفوع",
                hadith_length: "طويل",
                isnad_start: "عبد الله بن مسعود",
                isnad_end: "عبد الله بن محمد",
                chain_length: 6
            },
            {
                id: 3,
                hadith_key: "MUS_001_001",
                book_id: 2,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الإيمان",
                bab_topic: "الإيمان وأقسامه",
                main_topic: "العقيدة",
                text_matn: "حَدَّثَنَا يَحْيَى بْنُ يَحْيَى، قَالَ: قَرَأْتُ عَلَى مَالِكٍ، عَنْ أَبِي الزِّنَادِ، عَنْ الْأَعْرَجِ، عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، أَنَّ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: مَنْ دَعَا إِلَى ضَلَالَةٍ، كَانَ عَلَيْهِ مِنَ الْإِثْمِ مِثْلُ آثَامِ مَنْ تَبِعَهُ، لَا يَنْقُصُ ذَلِكَ مِنْ آثَامِهِمْ شَيْئًا",
                text_sanad: "يحيى بن يحيى، عن مالك، عن أبي الزناد، عن الأعرج، عن أبي هريرة",
                sanad_type: "مرفوع",
                hadith_length: "متوسط",
                isnad_start: "أبو هريرة",
                isnad_end: "يحيى بن يحيى",
                chain_length: 5
            },
            {
                id: 4,
                hadith_key: "ABU_001_001",
                book_id: 3,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الطهارة",
                bab_topic: "الطهارة وأحكامها",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنَا عَبْدُ اللَّهِ بْنُ مَسْلَمَةَ، قَالَ: حَدَّثَنَا مَالِكٌ، عَنْ صَالِحٍ، عَنِ الْمُسْتَوْرِدِ بْنِ شَدَّادٍ، قَالَ: رَأَيْتُ عُثْمَانَ بْنَ عَفَّانَ رَضِيَ اللَّهُ عَنْهُ، إِذَا تَوَضَّأَ، غَسَلَ يَدَيْهِ ثَلَاثَ مَرَّاتٍ، ثُمَّ تَمَضْمَضَ وَاسْتَنْشَقَ وَاسْتَنْثَرَ، ثُمَّ غَسَلَ وَجْهَهُ ثَلَاثَ مَرَّاتٍ...",
                text_sanad: "عبد الله بن مسلمة، عن مالك، عن صالح، عن المستورد بن شداد",
                sanad_type: "مرفوع",
                hadith_length: "طويل",
                isnad_start: "عثمان بن عفان",
                isnad_end: "عبد الله بن مسلمة",
                chain_length: 5
            },
            {
                id: 5,
                hadith_key: "TRM_001_001",
                book_id: 4,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الطهارة",
                bab_topic: "الطهارة وأحكامها",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنَا مَحْمُودُ بْنُ غَيْلَانَ، قَالَ: حَدَّثَنَا أَبُو دَاوُدَ، عَنْ شُعْبَةَ، عَنْ قَتَادَةَ، عَنْ أَنَسٍ رَضِيَ اللَّهُ عَنْهُ، قَالَ: كَانَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، يُقِيمُ فِي الصَّلَاةِ، وَقْتَ لَا يَقُومُ غَيْرُهُ، وَلَا يَسْتَطِيعُهُ غَيْرُهُ",
                text_sanad: "محمود بن غيلان، عن أبي داود، عن شعبة، عن قتادة، عن أنس",
                sanad_type: "مرفوع",
                hadith_length: "متوسط",
                isnad_start: "أنس بن مالك",
                isnad_end: "محمود بن غيلان",
                chain_length: 5
            },
            {
                id: 6,
                hadith_key: "NSA_001_001",
                book_id: 5,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الطهارة",
                bab_topic: "الطهارة وأحكامها",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنَا مُحَمَّدُ بْنُ عَبْدِ الْأَعْلَى، قَالَ: حَدَّثَنَا خَالِدٌ، عَنْ شُعْبَةَ، عَنْ قَتَادَةَ، عَنْ أَنَسٍ رَضِيَ اللَّهُ عَنْهُ، قَالَ: رَأَيْتُ رَسُولَ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، يَتَوَضَّأُ مِنَ الْمَاءِ الْبَارِدِ، وَيُسَمِّي",
                text_sanad: "محمد بن عبد الأعلى، عن خالد، عن شعبة، عن قتادة، عن أنس",
                sanad_type: "مرفوع",
                hadith_length: "قصير",
                isnad_start: "أنس بن مالك",
                isnad_end: "محمد بن عبد الأعلى",
                chain_length: 5
            },
            {
                id: 7,
                hadith_key: "IBN_001_001",
                book_id: 6,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الطهارة",
                bab_topic: "الطهارة وأحكامها",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنَا أَحْمَدُ بْنُ يُونُسَ، قَالَ: حَدَّثَنَا زُهَيْرٌ، قَالَ: حَدَّثَنَا مَنْصُورٌ، عَنْ إِبْرَاهِيمَ، عَنْ عَلْقَمَةَ، عَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ، قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَا يَقْبَلُ اللَّهُ صَلَاةً أَحَدِكُمْ إِذَا أَحْدَثَ، حَتَّى يَتَوَضَّأَ",
                text_sanad: "أحمد بن يونس، عن زهير، عن منصور، عن إبراهيم، عن علقمة، عن عبد الله بن مسعود",
                sanad_type: "مرفوع",
                hadith_length: "متوسط",
                isnad_start: "عبد الله بن مسعود",
                isnad_end: "أحمد بن يونس",
                chain_length: 6
            },
            {
                id: 8,
                hadith_key: "AHM_001_001",
                book_id: 7,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب الطهورة",
                bab_topic: "الطهارة وأحكامها",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنَا عَبْدُ اللَّهِ بْنُ أَحْمَدَ، قَالَ: حَدَّثَنَا أَبِي، قَالَ: حَدَّثَنَا عَبْدُ الرَّزَّاقِ، عَنْ مَعْمَرٍ، عَنْ هَمَّامٍ، عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ، قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: لَوْ لَا أَنْ أَشُقَّ عَلَى أُمَّتِي، لَأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلَاةٍ",
                text_sanad: "عبد الله بن أحمد، عن أبيه، عن عبد الرزاق، عن معمر، عن همام، عن أبي هريرة",
                sanad_type: "مرفوع",
                hadith_length: "متوسط",
                isnad_start: "أبو هريرة",
                isnad_end: "عبد الله بن أحمد",
                chain_length: 6
            },
            {
                id: 9,
                hadith_key: "MAL_001_001",
                book_id: 8,
                hadith_number: 1,
                volume_number: 1,
                page_number: 1,
                bab_name: "باب ما جاء في الوضوء",
                bab_topic: "الوضوء وأحكامه",
                main_topic: "الفقه",
                text_matn: "حَدَّثَنِي يَحْيَى بْنُ يَحْيَى، عَنْ مَالِكٍ، عَنْ عَمْرِو بْنِ يَحْيَى بْنِ عَمْرِو بْنِ سُلَيْمٍ، عَنْ أَبِيهِ، عَنْ جَدِّهِ، أَنَّهُ رَأَى عُثْمَانَ بْنَ عَفَّانَ رَضِيَ اللَّهُ عَنْهُ، يَتَوَضَّأُ فَغَسَلَ وَجْهَهُ ثَلَاثَ مَرَّاتٍ، وَغَسَلَ يَدَيْهِ إِلَى الْمِرْفَقَيْنِ ثَلَاثَ مَرَّاتٍ...",
                text_sanad: "يحيى بن يحيى، عن مالك، عن عمرو بن يحيى، عن أبيه، عن جده، عن عثمان بن عفان",
                sanad_type: "مرفوع",
                hadith_length: "طويل",
                isnad_start: "عثمان بن عفان",
                isnad_end: "يحيى بن يحيى",
                chain_length: 6
            }
        ];

        // ============================================================
        // 4. أحكام الأحاديث
        // ============================================================
        this.hadithVerdicts = [
            {
                id: 1,
                hadith_id: 1,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "البخاري",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "أشهر أحاديث البخاري، وقد أجمع العلماء على صحته"
            },
            {
                id: 2,
                hadith_id: 2,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "البخاري",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح مشهور، رواه البخاري ومسلم"
            },
            {
                id: 3,
                hadith_id: 3,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "مسلم",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه مسلم في صحيحه"
            },
            {
                id: 4,
                hadith_id: 4,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "أبو داود",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه أبو داود في سننه"
            },
            {
                id: 5,
                hadith_id: 5,
                verdict: "حسن",
                verdict_basis: "السند",
                primary_reason: "اتصال السند مع بعض الضعف في أحد الرواة",
                affected_narrator: "قتادة",
                scholar_name: "الترمذي",
                scholar_era: "العصر الذهبي",
                consensus_level: "جمهور",
                verdict_notes: "حديث حسن، وقد اختلف العلماء في بعض رواته"
            },
            {
                id: 6,
                hadith_id: 6,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "النسائي",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه النسائي في سننه"
            },
            {
                id: 7,
                hadith_id: 7,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "ابن ماجه",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه ابن ماجه في سننه"
            },
            {
                id: 8,
                hadith_id: 8,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "أحمد بن حنبل",
                scholar_era: "العصر الذهبي",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه أحمد في مسنده"
            },
            {
                id: 9,
                hadith_id: 9,
                verdict: "صحيح",
                verdict_basis: "السند",
                primary_reason: "اتصال السند وعدالة وضبط الرواة",
                affected_narrator: null,
                scholar_name: "مالك بن أنس",
                scholar_era: "التابعين",
                consensus_level: "إجماع",
                verdict_notes: "حديث صحيح، رواه مالك في الموطأ"
            }
        ];
    }

    // ============================================================
    // دوال البحث والاستعلام
    // ============================================================

    // البحث في الأحاديث
    searchHadiths(query, filters = {}) {
        let results = this.hadiths;

        // البحث في النص
        if (query) {
            const searchTerm = query.toLowerCase();
            results = results.filter(hadith => 
                hadith.text_matn.toLowerCase().includes(searchTerm) ||
                hadith.bab_name.toLowerCase().includes(searchTerm) ||
                hadith.bab_topic.toLowerCase().includes(searchTerm)
            );
        }

        // فلترة حسب الكتاب
        if (filters.bookId) {
            results = results.filter(hadith => hadith.book_id === filters.bookId);
        }

        // فلترة حسب الموضوع
        if (filters.topic) {
            results = results.filter(hadith => hadith.main_topic === filters.topic);
        }

        // فلترة حسب الحكم
        if (filters.verdict) {
            results = results.filter(hadith => {
                const verdict = this.hadithVerdicts.find(v => v.hadith_id === hadith.id);
                return verdict && verdict.verdict === filters.verdict;
            });
        }

        return results.map(hadith => ({
            ...hadith,
            book: this.books.find(b => b.id === hadith.book_id),
            verdict: this.hadithVerdicts.find(v => v.hadith_id === hadith.id)
        }));
    }

    // البحث في الرواة
    searchNarrators(query, filters = {}) {
        let results = this.narrators;

        // البحث في النص
        if (query) {
            const searchTerm = query.toLowerCase();
            results = results.filter(narrator => 
                narrator.full_name.toLowerCase().includes(searchTerm) ||
                narrator.kunya.toLowerCase().includes(searchTerm) ||
                narrator.nisba.toLowerCase().includes(searchTerm)
            );
        }

        // فلترة حسب الطبقة
        if (filters.generation) {
            results = results.filter(narrator => narrator.generation_level === filters.generation);
        }

        // فلترة حسب درجة التوثيق
        if (filters.reliability) {
            results = results.filter(narrator => narrator.reliability_degree === filters.reliability);
        }

        return results;
    }

    // البحث في الكتب
    searchBooks(query) {
        if (!query) return this.books;
        
        const searchTerm = query.toLowerCase();
        return this.books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.book_category.toLowerCase().includes(searchTerm)
        );
    }

    // الحصول على حديث محدد
    getHadith(id) {
        const hadith = this.hadiths.find(h => h.id === id);
        if (!hadith) return null;

        return {
            ...hadith,
            book: this.books.find(b => b.id === hadith.book_id),
            verdict: this.hadithVerdicts.find(v => v.hadith_id === hadith.id)
        };
    }

    // الحصول على راوٍ محدد
    getNarrator(id) {
        return this.narrators.find(n => n.id === id);
    }

    // الحصول على كتاب محدد
    getBook(id) {
        return this.books.find(b => b.id === id);
    }

    // تحليل السند
    analyzeChain(hadithId) {
        const hadith = this.getHadith(hadithId);
        if (!hadith) return null;

        const verdict = hadith.verdict;
        const analysis = {
            hadith_id: hadithId,
            continuity_status: "متصل",
            temporal_validation: "مطابق",
            weak_narrators: [],
            unknown_narrators: [],
            has_shudhudh: false,
            has_illa: false,
            is_muttasil: true,
            is_munqati: false,
            verdict: verdict.verdict,
            verdict_reason: verdict.primary_reason
        };

        // تحليل بسيط للسند
        const narratorsInChain = hadith.text_sanad.split('،');
        narratorsInChain.forEach(narratorName => {
            const narrator = this.narrators.find(n => 
                narratorName.includes(n.full_name) || 
                narratorName.includes(n.kunya)
            );
            
            if (narrator) {
                if (narrator.reliability_degree.includes('ضعيف')) {
                    analysis.weak_narrators.push(narrator.id);
                }
                if (narrator.reliability_degree.includes('مجهول')) {
                    analysis.unknown_narrators.push(narrator.id);
                }
            }
        });

        // التحقق الزمني بسيط
        if (hadith.isnad_start && hadith.isnad_end) {
            const firstNarrator = this.narrators.find(n => 
                n.full_name.includes(hadith.isnad_start) || 
                n.kunya.includes(hadith.isnad_start)
            );
            const lastNarrator = this.narrators.find(n => 
                n.full_name.includes(hadith.isnad_end) || 
                n.kunya.includes(hadith.isnad_end)
            );

            if (firstNarrator && lastNarrator) {
                if (firstNarrator.death_year_hijric < lastNarrator.birth_year_hijri) {
                    analysis.temporal_validation = "في نظر";
                    analysis.continuity_status = "في نظر";
                }
            }
        }

        return analysis;
    }

    // الإحصائيات
    getStatistics() {
        const verdictCounts = {};
        this.hadithVerdicts.forEach(verdict => {
            verdictCounts[verdict.verdict] = (verdictCounts[verdict.verdict] || 0) + 1;
        });

        return {
            total_books: this.books.length,
            total_hadiths: this.hadiths.length,
            total_narrators: this.narrators.length,
            verdict_distribution: verdictCounts,
            books_by_category: this.books.reduce((acc, book) => {
                acc[book.book_category] = (acc[book.book_category] || 0) + 1;
                return acc;
            }, {}),
            narrators_by_generation: this.narrators.reduce((acc, narrator) => {
                acc[narrator.generation_level] = (acc[narrator.generation_level] || 0) + 1;
                return acc;
            }, {})
        };
    }
}

// ============================================================
// مصدر بيانات التطبيق
// ============================================================

const hadithDB = new HadithDatabase();