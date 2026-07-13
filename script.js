// ===== عناصر DOM =====
const header = document.getElementById("header");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const filterBtns = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");
const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
const newsletterForm = document.getElementById("newsletterForm");
const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const scrollTopBtn = document.getElementById("scrollTop");
const addToCartBtns = document.querySelectorAll(".add-to-cart");

// ===== سلة الطلب =====
let cart = [];

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `${totalPrice} ر.س`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="cart-empty">السلة فارغة</li>';
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <li class="cart-item">
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <span>${item.price} ر.س × ${item.qty}</span>
            </div>
            <button class="cart-item-remove" data-index="${index}" aria-label="حذف">✕</button>
        </li>
    `).join("");

    document.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            cart.splice(parseInt(btn.dataset.index), 1);
            updateCartUI();
        });
    });
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
}

addToCartBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = parseInt(btn.dataset.price);
        addToCart(name, price);

        btn.textContent = "✓ تمت الإضافة";
        btn.classList.add("added");
        setTimeout(() => {
            btn.textContent = "أضف للطلب";
            btn.classList.remove("added");
        }, 1500);
    });
});

// ===== فتح/إغلاق السلة =====
let cartOverlay = document.querySelector(".cart-overlay");
if (!cartOverlay) {
    cartOverlay = document.createElement("div");
    cartOverlay.className = "cart-overlay";
    document.body.appendChild(cartOverlay);
}

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("السلة فارغة! أضف بعض الأطباق أولاً.");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    alert(`شكراً لطلبك!\n\nإجمالي الطلب: ${total} ر.س\n\nسيتم التواصل معك قريباً لتأكيد الطلب.`);
    cart = [];
    updateCartUI();
    closeCart();
});

// ===== القائمة الجانبية للجوال =====
navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navMenu.classList.remove("open");
    });
});

// ===== تفعيل الرابط النشط عند التمرير =====
const sections = document.querySelectorAll("section[id]");

function setActiveLink() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${sectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}

// ===== تأثير الهيدر عند التمرير =====
function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    if (window.scrollY > 400) {
        scrollTopBtn.classList.add("visible");
    } else {
        scrollTopBtn.classList.remove("visible");
    }

    setActiveLink();
}

window.addEventListener("scroll", handleScroll);

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== تصفية القائمة =====
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        menuCards.forEach(card => {
            if (filter === "all" || card.dataset.category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// ===== نموذج الحجز =====
reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!name || !phone || !date || !time) {
        formMessage.textContent = "يرجى ملء جميع الحقول المطلوبة";
        formMessage.className = "form-message error";
        return;
    }

    formMessage.textContent = `تم استلام حجزك بنجاح يا ${name}! سنتواصل معك على ${phone} للتأكيد.`;
    formMessage.className = "form-message success";
    reservationForm.reset();

    setTimeout(() => {
        formMessage.textContent = "";
        formMessage.className = "form-message";
    }, 5000);
});

// ===== نموذج النشرة البريدية =====
newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector("input").value;
    alert(`شكراً للاشتراك!\n\nتم تسجيل ${email} في نشرتنا البريدية.`);
    newsletterForm.reset();
});

// ===== تأثير الظهور عند التمرير =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, observerOptions);

document.querySelectorAll(
    ".menu-card, .offer-card, .testimonial-card, .gallery-item, .about-content, .about-images"
).forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
});

// ===== تعيين الحد الأدنى للتاريخ (اليوم) =====
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// ===== تهيئة =====
updateCartUI();
handleScroll();
