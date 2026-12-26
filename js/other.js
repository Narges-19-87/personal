
// ترجمه‌های سایت
const translations = {
    fa: {
        name: "نرگس مافی",
        job: "توسعه‌دهنده وب فرانت‌اند",
        description: "علاقه‌مند به طراحی وب، یادگیری تکنولوژی‌های جدید و ساخت پروژه‌های خلاقانه.",
        contact: "تماس با من",
        resume: "دانلود رزومه",
        skills: "مهارت‌ها ⭐",
        suggestion: "🚀 پیشنهاد طراحی",
        suggestion1: "یک پروفایل زیبا با عکس و نام",
        suggestion2: "لیست مهارت‌ها با آیکون",
        suggestion3: "دکمه‌های کاربردی تماس و دانلود رزومه",
        suggestion4: "ظاهر حرفه‌ای و هماهنگ با رنگ‌بندی مدرن",
        result: "🏆 نتیجه نهایی",
        resultText: "یک صفحه شخصی ساده و حرفه‌ای که مهارت‌ها و شخصیت بنده را به خوبی نمایش دهد.",
        learning: "💡  مواردی که در این پروژه انجام شده است",
        htmlTitle: "۱. ساختار HTML",
        html1: "استفاده از تگ‌های معنایی (header, main, section, footer)",
        html2: "ساختار درست و تمیز کد",
        html3: "استفاده از لینک‌ها و تصاویر",
        cssTitle: "۲. استایل‌دهی با CSS",
        css1: "Grid و Flexbox برای چیدمان",
        css2: "طراحی ریسپانسیو با Media Query",
        css3: "استفاده از متغیرهای CSS و انیمیشن‌های ساده",
        responsiveTitle: "۳. طراحی ریسپانسیو",
        responsive1: "نمایش درست در موبایل، تبلت و دسکتاپ",
        responsive2: "استفاده از Media Query",
        multiTitle: "۴. چندزبانه کردن (اختیاری ولی مفید)",
        multi1: "طراحی نسخه فارسی و انگلیسی",
        multi2: "مدیریت جهت متن (RTL / LTR)",
        extraTitle: "۵. نکات تکمیلی",
        extra1: "استفاده از آیکون‌ها (مثلاً Font Awesome)",
        extra2: "بهینه‌سازی تصاویر و حجم صفحه",
        extra3: "نوشتن کد تمیز و قابل نگهداری"
    },

    en: {
        name: "Narges Mafi",
        job: "Front-End Web Developer",
        description: "Passionate about web design, learning new technologies, and building creative projects.",
        contact: "Contact Me",
        resume: "Download Resume",
        skills: "Skills ⭐",
        suggestion: "🚀 Design Suggestions",
        suggestion1: "A beautiful profile with a photo and name",
        suggestion2: "A list of skills with icons",
        suggestion3: "Useful contact and resume download buttons",
        suggestion4: "A professional look with a modern color scheme",
        result: "🏆 Final Result",
        resultText: "A simple and professional personal page that showcases my skills and personality.",
        success: "✨ Good luck!",
        learning: "💡 Features and Concepts Implemented in This Project:",
        htmlTitle: "1. HTML Structure",
        html1: "Use semantic tags (header, main, section, footer)",
        html2: "Write clean and well-structured code",
        html3: "Use links and images",
        cssTitle: "2. CSS Styling",
        css1: "Use Grid and Flexbox for layout",
        css2: "Responsive design with Media Queries",
        css3: "Use CSS variables and simple animations",
        responsiveTitle: "3. Responsive Design",
        responsive1: "Display correctly on mobile, tablet, and desktop",
        responsive2: "Use Media Queries",
        multiTitle: "4. Multilingual Support",
        multi1: "Create Persian and English versions",
        multi2: "Manage text direction (RTL / LTR)",
        extraTitle: "5. Additional Tips",
        extra1: "Use icons (such as Font Awesome)",
        extra2: "Optimize images and page size",
        extra3: "Write clean and maintainable code"
    }
};

// تغییر زبان سایت
function changeLanguage(lang) {

    // پیدا کردن تمام عناصر ترجمه‌پذیر
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }

    });

    // تغییر زبان سند
    document.documentElement.lang = lang;

    // تغییر جهت صفحه
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

    // تغییر وضعیت دکمه‌ها
    document.querySelectorAll(".language-switch button").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === lang
        );

    });

}

// اتصال دکمه‌ها به تابع تغییر زبان
document.querySelectorAll(".language-switch button").forEach(button => {

    button.addEventListener("click", function () {

        changeLanguage(this.dataset.lang);

    });

});

// زبان پیش‌فرض
changeLanguage("fa");
