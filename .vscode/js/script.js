
var buttons = document.querySelectorAll(".filter-btn");
var cards = document.querySelectorAll(".product-card");
var countText = document.getElementById("result-count");

if (buttons.length > 0) {


    function applyFilter(category) {
        var shown = 0;


        for (var i = 0; i < cards.length; i++) {
            var cardCategory = cards[i].getAttribute("data-category");

            if (category === "all" || category === cardCategory) {
                cards[i].classList.remove("hidden");
                shown = shown + 1;
            } else {
                cards[i].classList.add("hidden");
            }
        }

        for (var j = 0; j < buttons.length; j++) {
            if (buttons[j].getAttribute("data-filter") === category) {
                buttons[j].classList.add("active");
            } else {
                buttons[j].classList.remove("active");
            }
        }

        countText.textContent = "Showing " + shown + " of " + cards.length + " products";
    }


    for (var k = 0; k < buttons.length; k++) {
        buttons[k].addEventListener("click", function () {

            applyFilter(this.getAttribute("data-filter"));
        });
    }


    var startCategory = "all";
    var query = window.location.search;

    if (query.indexOf("category=") !== -1) {
        var value = query.split("category=")[1];
        value = decodeURIComponent(value);
        value = value.toLowerCase();

        if (value === "free weights") {
            startCategory = "weights";
        } else if (value === "cardio" || value === "strength" || value === "accessories") {
            startCategory = value;
        }
    }

    applyFilter(startCategory);
}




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



var contactForm = document.getElementById("contact-form");

if (contactForm !== null) {


    function checkForm(event) {
        event.preventDefault();


        var name = document.getElementById("full-name").value.trim();
        var email = document.getElementById("email").value.trim();
        var category = document.getElementById("category").value;
        var message = document.getElementById("message").value.trim();


        document.getElementById("name-error").textContent = "";
        document.getElementById("email-error").textContent = "";
        document.getElementById("category-error").textContent = "";
        document.getElementById("message-error").textContent = "";
        document.getElementById("form-message").style.display = "none";

        var isValid = true;

        if (name === "") {
            document.getElementById("name-error").textContent = "Please enter your full name.";
            isValid = false;
        }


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


        if (isValid === true) {
            var box = document.getElementById("form-message");
            box.textContent = "Thank you, " + name + "! Your inquiry has been sent.";
            box.style.display = "block";
            contactForm.reset();
        }
    }

    contactForm.addEventListener("submit", checkForm);
}