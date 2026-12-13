/* Данные магазина синхронизированы с donatesmp.mydonate.io (магазин 3191).
   productId и serverId — реальные ID товаров, по ним создаётся заказ. */

const PAYMENT_ENDPOINT = window.WF_PAY_ENDPOINT || "";
const SHOP_URL = "https://donatesmp.mydonate.io/#shop";

const PAYMENT_METHODS = {
    sbp:    { label: "СБП",                 method: "platega",   submethod: "sbp" },
    card:   { label: "Банковская карта РФ", method: "platega",   submethod: "card" },
    crypto: { label: "Криптовалюта",        method: "cryptobot", submethod: null }
};

const ANARCHY_RANKS = [
    {
        id: "beglets",
        name: "Беглец",
        tag: "I",
        productId: 52245,
        serverId: 5106,
        price: 59,
        image: "beglets.png",
        accent: "#a9bdd2",
        accent2: "#5d7894",
        desc: "Первый ранг анархии. Базовый комфорт без лишнего шума.",
        perks: []
    },
    {
        id: "fenix",
        name: "Феникс",
        tag: "II",
        productId: 52246,
        serverId: 5106,
        price: 119,
        image: "rank-an-fenix.jpg",
        accent: "#ffb26b",
        accent2: "#ff7a1a",
        desc: "Все права привилегии «Прайм» и красивый тёплый цвет префикса.",
        perks: ["Все права «Прайма»", "Тёплый цвет префикса"]
    },
    {
        id: "ten",
        name: "Тень",
        tag: "III",
        productId: 52818,
        serverId: 5106,
        price: 139,
        image: "rank-an-ten.jpg",
        accent: "#c08bff",
        accent2: "#7c3aed",
        desc: "Права прошлых привилегий и тёмно-фиолетовый цвет в табе.",
        perks: ["Права прошлых привилегий", "Тёмно-фиолетовый цвет в табе"]
    },
    {
        id: "shtorm",
        name: "Шторм",
        tag: "IV",
        productId: 52820,
        serverId: 5106,
        price: 199,
        image: "rank-an-shtorm.jpg",
        accent: "#7fd4ff",
        accent2: "#2f8cff",
        desc: "Сильный ранг для тех, кто играет агрессивно.",
        perks: []
    },
    {
        id: "killer",
        name: "Киллер",
        tag: "V",
        productId: 52825,
        serverId: 5106,
        price: 249,
        image: "rank-an-killer.jpg",
        accent: "#ff6b6b",
        accent2: "#c1121f",
        desc: "Топовый ранг анархии. Максимум возможностей в PvP.",
        perks: [],
        featured: true
    }
];

const SMP_RANKS = [
    {
        id: "playerplus",
        name: "PLAYER+",
        tag: "I",
        productId: 36652,
        serverId: 3608,
        price: 59,
        image: "rank-smp-playerplus.jpg",
        accent: "#a9bdd2",
        accent2: "#5d7894",
        desc: "Хорошая привилегия для старта на SMP.",
        perks: []
    },
    {
        id: "scout",
        name: "SCOUT",
        tag: "II",
        productId: 36653,
        serverId: 3608,
        price: 89,
        image: "rank-smp-scout.jpg",
        accent: "#7fd4ff",
        accent2: "#2f8cff",
        desc: "Средний донат для игры с удобством.",
        perks: []
    },
    {
        id: "grief",
        name: "GRIEF",
        tag: "III",
        productId: 39015,
        serverId: 3608,
        price: 199,
        image: "rank-smp-grief.jpg",
        accent: "#ff8a7a",
        accent2: "#d63c2f",
        desc: "Хороший кит и полезные команды.",
        perks: ["Хороший кит", "Полезные команды"]
    },
    {
        id: "overlord",
        name: "OVERLORD",
        tag: "IV",
        productId: 39016,
        serverId: 3608,
        price: 259,
        image: "rank-smp-overlord.jpg",
        accent: "#c08bff",
        accent2: "#7c3aed",
        desc: "Идеальная PvP-привилегия: кит с защитой 3–4 и боевые команды.",
        perks: ["Кит с защитой 3–4", "/ec", "/heal", "/near"]
    },
    {
        id: "welly",
        name: "WELLY",
        tag: "V",
        productId: 39017,
        serverId: 3608,
        price: 379,
        image: "rank-smp-welly.jpg",
        accent: "#ffd166",
        accent2: "#ff8c42",
        desc: "Топ-кит и права всех прошлых привилегий.",
        perks: ["Топ-кит", "Права прошлых привилегий", "/invsee — просмотр инвентарей"],
        popular: true
    },
    {
        id: "imperator",
        name: "IMPERATOR",
        tag: "VI",
        productId: 39019,
        serverId: 3608,
        price: 499,
        image: "rank-smp-imperator.jpg",
        accent: "#ff6b6b",
        accent2: "#ff2d55",
        desc: "Лучший PvP-кит и возможность летать, плюс права всех нижних привилегий.",
        perks: ["Лучший PvP-кит", "Возможность летать", "Права всех ниже"],
        featured: true
    }
];

const state = {
    page: "shop",
    mode: "anarchy",
    order: null
};

const modal = document.getElementById("modal");
const checkoutForm = document.getElementById("checkout-form");
const checkoutSuccess = document.getElementById("checkout-success");
const checkoutSide = document.querySelector(".checkout-side");
const modalCard = document.querySelector(".modal-card.checkout");

function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₽";
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
}

function clearErrors() {
    ["nick", "email"].forEach(id => {
        document.getElementById(id).closest(".field").classList.remove("invalid");
        setText(id + "-error", "");
    });
    const formError = document.getElementById("form-error");
    if (formError) formError.textContent = "";
}

function showCheckoutView() {
    modalCard.classList.remove("is-success");
    checkoutForm.hidden = false;
    checkoutSide.hidden = false;
    checkoutSuccess.hidden = true;
    checkoutForm.style.display = "";
    checkoutSide.style.display = "";
}

function showSuccessView() {
    modalCard.classList.add("is-success");
    checkoutForm.style.display = "none";
    checkoutSide.style.display = "none";
    checkoutSuccess.hidden = false;
}

function openCheckout(order) {
    state.order = order;
    modalCard.style.setProperty("--rank-accent", order.accent);
    modalCard.style.setProperty("--rank-accent-2", order.accent2);

    setText("co-badge", order.badge);
    setText("co-name", order.name);
    setText("co-mode", order.category);
    setText("co-price", order.priceLabel);
    setText("co-duration", order.subtitle);
    const perks = order.perks && order.perks.length
        ? order.perks
        : ["Выдаётся автоматически после оплаты"];
    document.getElementById("co-perks").innerHTML =
        perks.slice(0, 4).map(perk => `<li>${perk}</li>`).join("");

    checkoutForm.reset();
    clearErrors();
    showCheckoutView();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => document.getElementById("nick").focus(), 120);
}

function openModal(mode, id) {
    const rank = findRank(mode, id);
    if (!rank) return;

    const modeLabel = mode === "anarchy" ? "Анархия" : "SMP";
    openCheckout({
        type: "rank",
        mode,
        rank,
        productId: rank.productId,
        serverId: rank.serverId,
        badge: rank.tag,
        name: rank.name,
        category: modeLabel,
        priceLabel: formatPrice(rank.price),
        subtitle: "разовая покупка",
        perks: rank.perks,
        successLabel: `${rank.name} · ${modeLabel}`,
        accent: rank.accent,
        accent2: rank.accent2
    });
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    state.order = null;
    setTimeout(() => {
        checkoutForm.reset();
        clearErrors();
        showCheckoutView();
    }, 220);
}

function rankCard(rank, mode) {
    const perks = rank.perks && rank.perks.length
        ? `<ul class="rank-perks">${rank.perks.map(perk => `<li>${perk}</li>`).join("")}</ul>`
        : "";
    return `
        <article class="rank-card ${rank.featured ? "featured" : ""}"
                 data-rank-card="${rank.id}" data-mode="${mode}"
                 style="--accent:${rank.accent}; --accent-2:${rank.accent2}">
            <div class="rank-art"><img src="${rank.image}" alt="${rank.name} — ${mode === "anarchy" ? "Анархия" : "SMP"}"></div>
            <div class="rank-top">
                <div class="rank-badge">${rank.tag}</div>
                <div class="rank-tags">
                    ${rank.featured ? '<span class="chip hot">TOP</span>' : ""}
                    ${rank.popular ? '<span class="chip">ПОПУЛЯРНЫЙ</span>' : ""}
                    <span class="chip">${mode === "anarchy" ? "ANARCHY" : "SMP"}</span>
                </div>
            </div>
            <h3 class="rank-name">${rank.name}</h3>
            <p class="rank-desc">${rank.desc}</p>
            ${perks}
            <div class="rank-bottom">
                <div class="rank-price-row">
                    <div class="rank-price">${formatPrice(rank.price)}</div>
                    <div class="rank-term">разово</div>
                </div>
                <button class="buy-btn" data-buy="${mode}:${rank.id}">Купить</button>
            </div>
        </article>
    `;
}

function render() {
    document.getElementById("cards-anarchy").innerHTML =
        ANARCHY_RANKS.map(rank => rankCard(rank, "anarchy")).join("");
    document.getElementById("cards-smp").innerHTML =
        SMP_RANKS.map(rank => rankCard(rank, "smp")).join("");
}

function setPage(page) {
    state.page = page;
    document.body.classList.toggle("shop-page", page === "shop");
    document.querySelectorAll(".page").forEach(section => {
        section.classList.toggle("active", section.id === "page-" + page);
    });
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });
    document.getElementById("nav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".shop-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    document.getElementById("cards-anarchy").classList.toggle("hidden", mode !== "anarchy");
    document.getElementById("cards-smp").classList.toggle("hidden", mode !== "smp");
}

function findRank(mode, id) {
    const list = mode === "anarchy" ? ANARCHY_RANKS : SMP_RANKS;
    return list.find(rank => rank.id === id) || null;
}

function showPaymentQr(data) {
    setText("success-rank", state.order.successLabel);
    setText("success-nick", document.getElementById("nick").value.trim());
    setText("success-price", formatPrice(data.amount || state.order.price));
    setText("success-order", data.order_id || "—");

    const qr = document.getElementById("success-qr");
    if (qr && data.qr) {
        qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=" + encodeURIComponent(data.qr);
        qr.hidden = false;
    }
    showSuccessView();
}

checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!state.order) return;

    clearErrors();
    const nick = document.getElementById("nick").value.trim();
    const email = document.getElementById("email").value.trim();
    const agree = document.getElementById("agree").checked;
    const methodKey = document.getElementById("method").value;
    const promo = document.getElementById("promo").value.trim();
    let valid = true;

    if (!/^[A-Za-z0-9_]{3,16}$/.test(nick)) {
        document.getElementById("nick").closest(".field").classList.add("invalid");
        setText("nick-error", "3–16 символов: латиница, цифры и _");
        valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("email").closest(".field").classList.add("invalid");
        setText("email-error", "Укажи email для чека");
        valid = false;
    }

    if (!agree) {
        setText("form-error", "Подтверди согласие с правилами доната");
        valid = false;
    }

    if (!valid) return;

    if (!PAYMENT_ENDPOINT) {
        setText("form-error", "Оплата временно недоступна. Напиши в Discord.");
        return;
    }

    const method = PAYMENT_METHODS[methodKey] || PAYMENT_METHODS.sbp;
    const submit = document.getElementById("checkout-submit");
    const label = submit ? submit.textContent : "";
    if (submit) {
        submit.disabled = true;
        submit.textContent = "Создаём заказ…";
    }

    try {
        const response = await fetch(PAYMENT_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                productId: state.order.productId,
                serverId: state.order.serverId,
                nickname: nick,
                email: email,
                promocode: promo,
                payment_method: method.method,
                payment_submethod: method.submethod,
                honeypot: ""
            })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.message || data.local_message || data.error || "Не удалось создать заказ");
        }

        if (data.url) {
            window.location.href = data.url;
            return;
        }
        if (data.qr) {
            showPaymentQr(data);
            return;
        }
        throw new Error("Магазин не вернул ссылку на оплату");
    } catch (error) {
        setText("form-error", "Ошибка: " + (error.message || "попробуй ещё раз"));
    } finally {
        if (submit) {
            submit.disabled = false;
            submit.textContent = label;
        }
    }
});

["nick", "email"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
        document.getElementById(id).closest(".field").classList.remove("invalid");
        setText(id + "-error", "");
    });
});

document.getElementById("agree").addEventListener("change", () => {
    setText("form-error", "");
});

const wikiSearch = document.getElementById("wiki-search");
if (wikiSearch) {
    wikiSearch.addEventListener("input", () => {
        const query = wikiSearch.value.trim().toLowerCase();
        let visible = 0;
        document.querySelectorAll(".wiki-article").forEach(article => {
            const matches = !query || article.textContent.toLowerCase().includes(query);
            article.classList.toggle("hidden", !matches);
            if (matches) visible++;
        });
        const empty = document.getElementById("wiki-empty");
        if (empty) empty.hidden = visible > 0;
    });
}

document.addEventListener("click", event => {
    const wikiTarget = event.target.closest("[data-wiki-target]");
    if (wikiTarget) {
        document.querySelectorAll(".wiki-nav-btn").forEach(button => {
            button.classList.toggle("active", button === wikiTarget);
        });
        const target = document.getElementById(wikiTarget.dataset.wikiTarget);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) {
        event.preventDefault();
        setPage(pageButton.dataset.page);
        return;
    }

    const scrollButton = event.target.closest("[data-scroll]");
    if (scrollButton) {
        const target = document.getElementById(scrollButton.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
    }

    const tab = event.target.closest(".shop-tab");
    if (tab) {
        setMode(tab.dataset.mode);
        return;
    }

    const buy = event.target.closest("[data-buy]");
    if (buy) {
        if (!PAYMENT_ENDPOINT) {
            window.open(SHOP_URL, "_blank", "noopener");
            return;
        }
        const [mode, id] = buy.dataset.buy.split(":");
        openModal(mode, id);
        return;
    }

    if (event.target.closest("[data-close]")) {
        closeModal();
    }
});

document.getElementById("burger").addEventListener("click", () => {
    document.getElementById("nav").classList.toggle("open");
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

render();
setMode("anarchy");
document.body.classList.add("shop-page");

