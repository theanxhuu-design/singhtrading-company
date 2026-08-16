/* ==========================================
   SINGH TRADING COMPANY
   MAIN WEBSITE JAVASCRIPT
========================================== */


const WHATSAPP_NUMBER = "+918700332031";

const EMAIL_ADDRESS =
    "info.stctools@gmail.com";

const WISHLIST_KEY =
    "singh_trading_wishlist";


/* ================= WISHLIST ================= */

function getWishlist() {

    return JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]"
    );

}


function updateWishlistCount() {

    const wishlist =
        getWishlist();

    const total =
        wishlist.reduce(
            (total, product) =>
                total + (Number(product.qty) || 1),
            0
        );


    document
        .querySelectorAll("#wishCount")
        .forEach(element => {

            element.textContent = total;

        });

}


/* ================= MESSAGE ================= */

function createContactMessage(data) {

    return `
Hello Singh Trading Company,

Name: ${data.name || ""}
Phone: ${data.phone || ""}
Email: ${data.email || ""}

Requirement:
${data.subject || ""}

Message:
${data.message || ""}

Please share availability and quotation.
`;

}


/* ================= DOM ================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* Wishlist */

        updateWishlistCount();


        /* Year */

        const year =
            document.getElementById("year");

        if (year) {

            year.textContent =
                new Date().getFullYear();

        }


        /* Mobile Menu */

        const menuButton =
            document.querySelector(".menu-btn");

        const nav =
            document.querySelector(".nav");


        if (menuButton && nav) {

            menuButton.addEventListener(
                "click",
                function () {

                    nav.classList.toggle("open");

                }
            );

        }


        /* ================= CONTACT FORM ================= */

        const form =
            document.getElementById(
                "contactForm"
            );


        if (!form) return;


        function getFormData() {

            return Object.fromEntries(
                new FormData(form).entries()
            );

        }


        /* WhatsApp */

        const whatsappButton =
            document.getElementById(
                "waBtn"
            );


        if (whatsappButton) {

            whatsappButton.addEventListener(
                "click",
                function () {

                    const data =
                        getFormData();


                    const message =
                        createContactMessage(
                            data
                        );


                    const url =
                        "https://wa.me/" +
                        WHATSAPP_NUMBER +
                        "?text=" +
                        encodeURIComponent(
                            message
                        );


                    window.open(
                        url,
                        "_blank"
                    );

                }
            );

        }


        /* Email */

        const emailButton =
            document.getElementById(
                "emailBtn"
            );


        if (emailButton) {

            emailButton.addEventListener(
                "click",
                function () {

                    const data =
                        getFormData();


                    const subject =
                        data.subject ||
                        "Product Enquiry - Singh Trading Company";


                    const body = `
Name: ${data.name || ""}

Phone:
${data.phone || ""}

Email:
${data.email || ""}

Requirement:
${data.subject || ""}

Message:
${data.message || ""}
`;


                    window.location.href =
                        "mailto:" +
                        EMAIL_ADDRESS +
                        "?subject=" +
                        encodeURIComponent(
                            subject
                        ) +
                        "&body=" +
                        encodeURIComponent(
                            body
                        );

                }
            );

        }


        /* Form submit = WhatsApp */

        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                if (whatsappButton) {

                    whatsappButton.click();

                }

            }
        );

    }
);
/* ============================================
   HOME WISHLIST COUNT
============================================ */

function updateHomeWishlistCount() {

    const savedWishlist =
        JSON.parse(
            localStorage.getItem(
                "singh_trading_wishlist"
            ) || "[]"
        );


    const totalQuantity =
        savedWishlist.reduce(
            function(total, item) {

                return total +
                    Number(item.quantity || 1);

            },
            0
        );


    const wishCount =
        document.getElementById(
            "wishCount"
        );


    if (wishCount) {

        wishCount.textContent =
            totalQuantity;

    }

}


/* ============================================
   LOAD HOME WISHLIST COUNT
============================================ */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateHomeWishlistCount();

    }
);


/* ============================================
   UPDATE WHEN STORAGE CHANGES
============================================ */

window.addEventListener(
    "storage",
    function(event) {

        if (
            event.key ===
            "singh_trading_wishlist"
        ) {

            updateHomeWishlistCount();

        }

    }
);