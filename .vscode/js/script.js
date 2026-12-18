/* ==========================================================
   RESET Training Club - script.js (نسخة مبسّطة)
   ثلاث ميزات: 1) فلتر المنتجات  2) حاسبة المساحة  3) التحقق من النموذج
   كل ميزة تعمل فقط إذا وجدت عناصرها في الصفحة الحالية.
   ========================================================== */


/* ==========================================================
   الميزة 1: فلتر المنتجات (products.html)
   ========================================================== */

// نجلب كل الأزرار وكل البطاقات ونخزنها في متغيرات  
var buttons = document.querySelectorAll(".filter-btn");
var cards = document.querySelectorAll(".product-card");
var countText = document.getElementById("result-count");

// إذا لم توجد أزرار في هذه الصفحة (مثل index.html) نتجاوز الكود
if (buttons.length > 0) {

    // دالة تطبّق الفلتر: تأخذ اسم الفئة مثل "all" أو "cardio"
    function applyFilter(category) {
        var shown = 0;                    // عدّاد للبطاقات الظاهرة

        // حلقة for: نمر على كل بطاقة
        for (var i = 0; i < cards.length; i++) {
            var cardCategory = cards[i].getAttribute("data-category");

            // if/else: إذا الفئة "all" أو تطابق فئة البطاقة، تظهر البطاقة
            if (category === "all" || category === cardCategory) {
                cards[i].classList.remove("hidden");
                shown = shown + 1;
            } else {
                cards[i].classList.add("hidden");
            }
        }

        // حلقة ثانية: الزر المختار فقط يأخذ الكلاس active
        for (var j = 0; j < buttons.length; j++) {
            if (buttons[j].getAttribute("data-filter") === category) {
                buttons[j].classList.add("active");
            } else {
                buttons[j].classList.remove("active");
            }
        }

        // نكتب عدد النتائج في الصفحة
        countText.textContent = "Showing " + shown + " of " + cards.length + " products";
    }

    // حدث الضغط: لكل زر نربط دالة تعمل عند click
    for (var k = 0; k < buttons.length; k++) {
        buttons[k].addEventListener("click", function () {
            // this = الزر الذي تم الضغط عليه
            applyFilter(this.getAttribute("data-filter"));
        });
    }

    // قراءة الفئة من الرابط، مثال: products.html?category=Cardio
    var startCategory = "all";                     // الافتراضي: عرض الكل
    var query = window.location.search;            // النص الذي يبدأ بـ ? مثل "?category=Cardio"

    if (query.indexOf("category=") !== -1) {       // هل الرابط يحتوي category= ؟
        var value = query.split("category=")[1];     // ناخذ ما بعد category=
        value = decodeURIComponent(value);           // "Free%20Weights" يصير "Free Weights"
        value = value.toLowerCase();                 // أحرف صغيرة: "free weights"

        if (value === "free weights") {
            startCategory = "weights";                 // اسم الزر في الـ HTML هو weights
        } else if (value === "cardio" || value === "strength" || value === "accessories") {
            startCategory = value;
        }
    }

    applyFilter(startCategory);                    // نطبق الفلتر عند فتح الصفحة
}


/* ==========================================================
   الميزة 2: حاسبة المساحة (products.html)
   ========================================================== */

var calcButton = document.getElementById("calc-btn");

if (calcButton !== null) {

    // الدالة تعمل عند الضغط على الزر
    function calculateArea() {
        // نقرأ القيم من الحقول ونحوّلها لأرقام بـ Number()
        var length = Number(document.getElementById("room-length").value);
        var width = Number(document.getElementById("room-width").value);
        var result = document.getElementById("space-result");

        // تحقق: الرقم يجب أن يكون صالحًا وأكبر من صفر
        if (isNaN(length) || isNaN(width) || length <= 0 || width <= 0) {
            result.textContent = "Please enter valid numbers greater than 0.";
            return;                                    // نوقف الدالة هنا
        }

        var area = length * width;                   // عملية حسابية: الطول × العرض
        var advice;                                  // نصيحة حسب المساحة

        if (area < 10) {
            advice = "Compact space: choose a bench and dumbbells.";
        } else if (area < 25) {
            advice = "Medium space: you can add a rower or a treadmill.";
        } else {
            advice = "Large space: a power rack and a full setup will fit.";
        }

        result.textContent = "Your room area is " + area + " m². " + advice;
    }

    calcButton.addEventListener("click", calculateArea);
}


/* ==========================================================
   الميزة 3: التحقق من نموذج التواصل (contact.html)
   ========================================================== */

var contactForm = document.getElementById("contact-form");

if (contactForm !== null) {

    // الدالة تعمل عند إرسال النموذج (حدث submit)
    function checkForm(event) {
        event.preventDefault();                      // نمنع إرسال الصفحة، لأن لا يوجد backend

        // نقرأ القيم. trim() تحذف المسافات من بداية النص ونهايته
        var name = document.getElementById("full-name").value.trim();
        var email = document.getElementById("email").value.trim();
        var category = document.getElementById("category").value;
        var message = document.getElementById("message").value.trim();

        // نمسح الرسائل القديمة
        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("category-error").textContent = "";
        document.getElementById("message-error").textContent = "";
        document.getElementById("form-message").style.display = "none";

        var isValid = true;                          // boolean: نفترض أن النموذج صحيح

        if (name === "") {
            document.getElementById("name-error").textContent = "Please enter your full name.";
            isValid = false;
        }

        // الإيميل: يجب أن يحتوي @ ونقطة
        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            document.getElementById("email-error").textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (category === "") {
            document.getElementById("category-error").textContent = "Please select a category.";
            isValid = false;
        }

        if (message === "") {
            document.getElementById("message-error").textContent = "Please write a short message.";
            isValid = false;
        }

        // إذا كل شيء صحيح نعرض رسالة التأكيد
        if (isValid === true) {
            var box = document.getElementById("form-message");
            box.textContent = "Thank you, " + name + "! Your inquiry has been sent.";
            box.style.display = "block";               // كانت مخفية بالـ CSS
            contactForm.reset();                       // نفرغ الحقول
        }
    }

    contactForm.addEventListener("submit", checkForm);
}