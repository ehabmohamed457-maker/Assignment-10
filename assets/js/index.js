////////////////////////
// Dark Mode Toggle  //
//////////////////////
const html = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle-button");

// Toggle theme
const themeToggle = () => {
    if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        localStorage.setItem("themeMode", "light");
    } else {
        html.classList.add("dark");
        localStorage.setItem("themeMode", "dark");
    }
};
// Click event
themeToggleBtn.addEventListener("click", themeToggle);
//////////////////////////////////////////////////////////////////////


///////////////////////////////////
// Load saved theme on refresh  //
/////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("themeMode");
    if (savedTheme === "dark") {
        html.classList.add("dark");
    } else {
        html.classList.remove("dark");
    }


    const savedFont = localStorage.getItem("selectedFont");
    if (savedFont !== null) {
        applyFont(savedFont);

        // Activate correct indicator
        resetOpacity();
        const activeOption = document.querySelector(
            `.font-option[data-font="${savedFont}"] div`
        );

        if (activeOption) {
            activeOption.classList.remove("opacity-0");
        }
    }


    const savedPrimary = localStorage.getItem("themePrimary");
    const savedSecondary = localStorage.getItem("themeSecondary");
    const savedAccent = localStorage.getItem("themeAccent");

    if (savedPrimary && savedSecondary && savedAccent) {
        applyTheme(savedPrimary, savedSecondary, savedAccent);

        // Activate correct button
        themeButtons.forEach(function (btn) {
            if (
                btn.dataset.primary === savedPrimary &&
                btn.dataset.secondary === savedSecondary
            ) {
                resetActiveTheme();
                btn.classList.add(
                    "ring-2",
                    "ring-primary",
                    "ring-offset-2",
                    "ring-offset-white",
                    "dark:ring-offset-slate-900"
                );
            }
        });
    }
});
//////////////////////////////////////////////////////////////////////


//////////////////
// scroll spy  //
////////////////
const sections = document.querySelectorAll("section");
const navA = document.querySelectorAll("nav a");

window.addEventListener("scroll", scrollSpy);
function scrollSpy() {
    let currentSection = "";
    for (let i = 0; i < sections.length; i++) {
        let sectionTop = sections[i].offsetTop;
        let sectionHeight = sections[i].clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            currentSection = sections[i].id;
        }
    }

    for (let j = 0; j < navA.length; j++) {
        navA[j].classList.remove("active");
    }
    if (currentSection) {
        document.querySelector(`nav a[href="#${currentSection}"]`)?.classList.add("active");
    }
    showScrollTopBtn();
};
//////////////////////////////////////////////////////////////////////


/////////////////////////
// scroll to top btn  //
///////////////////////
const scrollTopBtn = document.getElementById("scroll-to-top");

scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

function showScrollTopBtn() {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.remove("opacity-0", "invisible");
        scrollTopBtn.classList.add("opacity-100", "visible");
    } else {
        scrollTopBtn.classList.add("opacity-0", "invisible");
        scrollTopBtn.classList.remove("opacity-100", "visible");
    }
};
//////////////////////////////////////////////////////////////////////


////////////////////////
// Settings Sidebar  //
//////////////////////
const toggleBtn = document.getElementById("settings-toggle");
const sidebar = document.getElementById("settings-sidebar");
const closeBtn = document.getElementById("close-settings");
const allElements = document.querySelectorAll("body *:not(i)");
const resetBtn = document.getElementById("reset-settings");
const themeButtons = document.querySelectorAll("#theme-colors-grid button");
//////////////////////////////////////////////////////////////////////



/////////////////////////////
//  Open & close Sidebar  //
///////////////////////////
const sidebarWidth = sidebar.clientWidth;

function openSettings() {
    sidebar.classList.remove("translate-x-full");
    toggleBtn.style.transform = `translate(-${sidebarWidth}px, -50%)`;
}

function closeSettings() {
    sidebar.classList.add("translate-x-full");
    toggleBtn.style.transform = `translate(0, -50%)`;
}

toggleBtn.addEventListener("click", openSettings);
closeBtn.addEventListener("click", closeSettings);
//////////////////////////////////////////////////////////////////////


///////////////////////
//  reset settings  //
/////////////////////
resetBtn.addEventListener("click", function () {
    // Clear local storage
    localStorage.removeItem("selectedFont");
    localStorage.removeItem("themePrimary");
    localStorage.removeItem("themeSecondary");
    localStorage.removeItem("themeAccent");
    // Reset fonts
    allElements.forEach(el => {
        el.style.fontFamily = "";
        resetOpacity();
    });
    document.documentElement.style.setProperty("--color-primary", "");
    document.documentElement.style.setProperty("--color-secondary", "");
    document.documentElement.style.setProperty("--color-accent", "");
    closeSettings();
});
//////////////////////////////////////////////////////////////////////


//////////////////
// font change //
////////////////
// Select font options
const fontOptions = document.querySelectorAll(".font-option");

// Reset indicator
function resetOpacity() {
    document.querySelectorAll(".font-option div").forEach(d => {
        d.classList.add("opacity-0");
    });
}

// Apply font function
function applyFont(font) {
    allElements.forEach(el => {
        el.style.fontFamily = font;
    });
}

// Click events
fontOptions.forEach(option => {
    option.addEventListener("click", () => {
        resetOpacity();

        // Show active indicator
        option.querySelector("div").classList.remove("opacity-0");

        const font = option.dataset.font;
        applyFont(font);

        // Save font
        localStorage.setItem("selectedFont", font);
    });
});
//////////////////////////////////////////////////////////////////////


///////////////////
// color change //
/////////////////

// Apply theme colors
function applyTheme(primary, secondary, accent) {
    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    document.documentElement.style.setProperty("--color-accent", accent);
}

// Reset active ring
function resetActiveTheme() {
    themeButtons.forEach(function (btn) {
        btn.classList.remove(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );
    });
}

// Click events
themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let primary = button.dataset.primary;
        let secondary = button.dataset.secondary;

        // لو معندكش accent في الـ HTML
        let accent = primary;
        applyTheme(primary, secondary, accent);

        // Save to localStorage
        localStorage.setItem("themePrimary", primary);
        localStorage.setItem("themeSecondary", secondary);
        localStorage.setItem("themeAccent", accent);

        // Active state
        resetActiveTheme();
        button.classList.add(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );
    });
});
//////////////////////////////////////////////////////////////////////


////////////////////
// navs and tabs //
//////////////////

const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");



filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        
        filterButtons.forEach(btn => {
            btn.classList.remove(
                "active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        });

        button.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white");
        const filter = button.dataset.filter;

        portfolioItems.forEach(item => {
            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hidden");
                item.classList.add("block");
            }

            else {
                item.classList.add("hidden");
                item.classList.remove("block");
            }
        });
    });
});



//////////////////////////////////////////////////////////////////////


///////////////
// carousel //
/////////////


const track = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const container = track.parentElement;

const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentIndex = 0;

/* =========================
Helpers
========================= */

function getVisibleCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
}

function getMaxIndex() {
    return cards.length - getVisibleCards();
}

function getStepWidth() {
    return container.offsetWidth / getVisibleCards();
}

/* =========================
Update Carousel (RTL)
========================= */

function updateCarousel() {
    const step = getStepWidth();
    track.style.transform = `translateX(${currentIndex * step}px)`;
    updateIndicators();
}

/* =========================
Indicators Logic
========================= */

function updateIndicators() {
    indicators.forEach((indicator, index) => {
        const isActive = index === currentIndex;

        indicator.classList.toggle("bg-accent", isActive);
        indicator.classList.toggle("scale-125", isActive);
        indicator.classList.toggle("bg-slate-400", !isActive);
        indicator.setAttribute("aria-selected", isActive);
    });
}



indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
        currentIndex = Number(indicator.dataset.index);
        updateCarousel();
    });
});

function updateIndicators() {
    indicators.forEach((indicator, index) => {
        const isActive = index === currentIndex;

        if (isActive) {
            indicator.classList.add("bg-accent");
            indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
        } else {
            indicator.classList.remove("bg-accent");
            indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
        }

        indicator.classList.toggle("scale-125", isActive);
        indicator.setAttribute("aria-selected", isActive);
    });
}


/* =========================
Navigation (Loop)
========================= */

nextBtn.addEventListener("click", () => {
    if (currentIndex >= getMaxIndex()) {
        currentIndex = 0; // 🔁 من الآخر للأول
    } else {
        currentIndex++;
    }
    updateCarousel();
});

prevBtn.addEventListener("click", () => {
    if (currentIndex <= 0) {
        currentIndex = getMaxIndex(); // 🔁 من الأول للآخر
    } else {
        currentIndex--;
    }
    updateCarousel();
});

/* =========================
Resize Fix
========================= */

window.addEventListener("resize", () => {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    updateCarousel();
});

/* =========================
Init
========================= */

updateCarousel();
//////////////////////////////////////////////////////////////////////






















