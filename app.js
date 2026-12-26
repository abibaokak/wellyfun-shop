const DURATIONS = [
    { id: "30", short: "30 дней", label: "за 30 дней" }
];

const PAYMENT_ENDPOINT = "https://grand-dragon-53161c.netlify.app/.netlify/functions/pay";

// ID товаров в магазине MyDonate (30 дней).
const RANK_PRODUCTS = {
    anarchy: {
        beglets: 52245,
        maroder: 52246,
        golovorez: 52818,
        palach: 52820,
        vladyka: 52825,
        anarh: 65295
    },
    smp: {
        playerplus: 36652,
        scout: 36653,
        grief: 39015,
        overlord: 39016,
        welly: 39017,
        imperator: 39019
    }
};

const ANARCHY_RANKS = [
    {
        id: "beglets",
        name: "Беглец",
        tag: "I",
        desc: "Первый шаг на анархии. Базовый комфорт без лишнего шума.",
        accent: "#a9bdd2",
        accent2: "#5d7894",
        prices: { "30": 199, "90": 399, forever: 699 },
        perks: ["Базовые команды сервера", "Цветной ник и префикс", "Дополнительный дом", "Доступ к донат-киту"]
    },
    {
        id: "maroder",
        name: "Мародёр",
        tag: "II",
        desc: "Больше мобильности и свободы. Для тех, кто всегда в движении.",
        accent: "#7fd4ff",
        accent2: "#2f8cff",
        prices: { "30": 299, "90": 599, forever: 999 },
        perks: ["Скорость и мобильность", "Больше домов и варпов", "Цветной префикс", "Расширенный донат-кит"]
    },
    {
        id: "golovorez",
        name: "Головорез",
        tag: "III",
        desc: "Боевой ранг для тех, кто решает вопросы силой.",
        accent: "#ff8a7a",
        accent2: "#d63c2f",
        prices: { "30": 399, "90": 799, forever: 1299 },
        perks: ["Боевые плюшки", "Доступ к /feed", "Больше возможностей", "Особый префикс"]
    },
    {
        id: "palach",
        name: "Палач",
        tag: "IV",
        desc: "Тёмная энергия эндера и серьёзные привилегии.",
        accent: "#c08bff",
        accent2: "#7c3aed",
        prices: { "30": 499, "90": 999, forever: 1599 },
        perks: ["Доступ к /heal и /repair", "Мощные привилегии", "Тёмный префикс", "Приоритет в поддержке"]
    },
    {
        id: "vladyka",
        name: "Владыка Хаоса",
        tag: "V",
        desc: "Премиальный ранг для тех, кому мало обычного преимущества.",
        accent: "#ffd166",
        accent2: "#ff8c42",
        prices: { "30": 599, "90": 1199, forever: 1799 },
        perks: ["Премиальные возможности", "Особый префикс", "Максимум удобства", "Уникальный донат-кит"],
        popular: true
    },
    {
        id: "anarh",
        name: "Анарх",
        tag: "VI",
        desc: "Максимальный ранг. Абсолютная власть и легендарный статус.",
        accent: "#ff6b6b",
        accent2: "#ff2d55",
        prices: { "30": 699, "90": 1399, forever: 1999 },
        perks: ["Абсолютная власть", "Все возможности низших рангов", "Легендарный префикс", "Максимальный донат-кит"],
        featured: true
    }
];

const SMP_RANKS = [
    {
        id: "playerplus",
        name: "PLAYER+",
        tag: "I",
        desc: "Лёгкий старт для новичков SMP. Базовые команды и приятный бонус.",
        accent: "#a9bdd2",
        accent2: "#5d7894",
        prices: { "30": 99, "90": 199, forever: 349 },
        perks: ["Базовые команды", "Цветной префикс", "Дополнительный дом", "Стартовый кит"]
    },
    {
        id: "scout",
        name: "SCOUT",
        tag: "II",
        desc: "Быстрый и электрический ранг. Скорость и умения разведчика.",
        accent: "#7fd4ff",
        accent2: "#2f8cff",
        prices: { "30": 149, "90": 299, forever: 499 },
        perks: ["Скорость и мобильность", "Больше домов", "Цветной префикс", "Расширенный кит"]
    },
    {
        id: "grief",
        name: "GRIEF",
        tag: "III",
        desc: "Опасный и агрессивный ранг. Лавовый стиль и боевые плюшки.",
        accent: "#ff8a7a",
        accent2: "#d63c2f",
        prices: { "30": 199, "90": 399, forever: 649 },
        perks: ["Боевые плюшки", "Доступ к /feed", "Огненный префикс", "Больше возможностей"]
    },
    {
        id: "overlord",
        name: "OVERLORD",
        tag: "IV",
        desc: "Тёмная энергия эндера и могущественные привилегии.",
        accent: "#c08bff",
        accent2: "#7c3aed",
        prices: { "30": 249, "90": 499, forever: 799 },
        perks: ["Доступ к /heal и /repair", "Мощные привилегии", "Тёмный префикс", "Приоритет в поддержке"]
    },
    {
        id: "welly",
        name: "WELLY",
        tag: "V",
        desc: "Дорогой и премиальный ранг. Золотые привилегии спонсора.",
        accent: "#ffd166",
        accent2: "#ff8c42",
        prices: { "30": 299, "90": 599, forever: 949 },
        perks: ["Премиальные возможности", "Золотой префикс", "Максимум удобства", "Уникальный кит"],
        popular: true
    },
    {
        id: "imperator",
        name: "IMPERATOR",
        tag: "VI",
        desc: "Элитный трёхцветный ранг. Абсолютная власть на сервере.",
        accent: "#ff6b6b",
        accent2: "#ff2d55",
        prices: { "30": 349, "90": 699, forever: 1099 },
        perks: ["Абсолютная власть", "Все возможности низших рангов", "Легендарный префикс", "Максимальный кит"],
        featured: true
    }
];

const ANARCHY_IMAGES = {
    beglets: "beglets.webp",
    maroder: "maroder.webp",
    golovorez: "golovorez.webp",
    palach: "palach.webp",
    vladyka: "vladyka.webp",
    anarh: "anarh.webp"
};

const SMP_IMAGES = {
    playerplus: "rank-smp-playerplus.jpg",
    scout: "rank-smp-scout.jpg",
    grief: "rank-smp-grief.jpg",
    overlord: "rank-smp-overlord.jpg",
    welly: "rank-smp-welly.jpg",
    imperator: "rank-smp-imperator.jpg"
};

const ANARCHY_PRODUCTS = [
    {
        id: "donate_case",
        name: "Донат-кейс",
        icon: "◆",
        art: "case_donate.webp",
        price: 119,
        accent: "#ffd166",
        accent2: "#ff8c42",
        desc: "Кейс с шансом на донат-ранг, жетоны и редкие предметы.",
        perks: ["Случайный донат-ранг", "Жетоны и ресурсы", "Шанс на редкий предмет"]
    },
    {
        id: "donate_tokens",
        name: "Донат с жетонами",
        icon: "✦",
        art: "case_tokens.webp",
        price: 89,
        accent: "#6ce7ff",
        accent2: "#2f8cff",
        desc: "Набор жетонов для донат-магазина и быстрых покупок.",
        perks: ["Набор жетонов", "Для донат-магазина", "Выдаётся сразу"]
    },
    {
        id: "donate_resources",
        name: "Донат с ресурсами",
        icon: "▣",
        art: "case_resources.webp",
        price: 59,
        accent: "#7dffb0",
        accent2: "#2e7d32",
        desc: "Стартовый набор ресурсов для анархии: алмазы, еда и блоки.",
        perks: ["Алмазы и еда", "Блоки для старта", "Поможет закрепиться"]
    }
];

const TOKENS_PER_RUBLE = 25;

const state = {
    page: "shop",
    mode: "anarchy",
    durations: {},
    order: null,
    tokens: 5000
};

const modal = document.getElementById("modal");
const checkoutForm = document.getElementById("checkout-form");
const checkoutSuccess = document.getElementById("checkout-success");
const checkoutSide = document.querySelector(".checkout-side");
const modalCard = document.querySelector(".modal-card.checkout");

function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₽";
}

function formatNumber(value) {
    return value.toLocaleString("ru-RU");
}

function tokenPrice(amount) {
    return Math.max(1, Math.round(amount / TOKENS_PER_RUBLE));
}

function clampTokens(value) {
    const parsed = Math.floor(Number(value) || 1);
    return Math.max(1, Math.min(1000000, parsed));
}

function durationLabel(id) {
    return DURATIONS.find(duration => duration.id === id)?.label || "за 30 дней";
}

function durationShort(id) {
    return DURATIONS.find(duration => duration.id === id)?.short || "30 дней";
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
    const coArt = document.getElementById("co-art");
    if (coArt) coArt.src = order.art || "crown.webp";
    document.getElementById("co-perks").innerHTML =
        order.perks.slice(0, 4).map(perk => `<li>${perk}</li>`).join("");

    checkoutForm.reset();
    clearErrors();
    showCheckoutView();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => document.getElementById("nick").focus(), 120);
}

function openModal(mode, id, duration) {
    const rank = findRank(mode, id);
    if (!rank) return;

    const selected = duration || "30";
    const modeLabel = mode === "anarchy" ? "Анархия" : "SMP";
    openCheckout({
        type: "rank",
        mode,
        rank,
        productId: RANK_PRODUCTS[mode]?.[id] || null,
        duration: selected,
        badge: rank.tag,
        name: rank.name,
        category: modeLabel,
        priceLabel: formatPrice(rank.prices[selected]),
        subtitle: durationLabel(selected),
        perks: rank.perks,
        successLabel: `${rank.name} · ${modeLabel} · ${durationShort(selected)}`,
        accent: rank.accent,
        accent2: rank.accent2,
        art: (mode === "anarchy" ? ANARCHY_IMAGES[id] : SMP_IMAGES[id]) || "crown.webp"
    });
}

function openProduct(productId) {
    const product = ANARCHY_PRODUCTS.find(item => item.id === productId);
    if (!product) return;
    openCheckout({
        type: "product",
        product,
        badge: product.icon,
        name: product.name,
        category: "Анархия",
        priceLabel: formatPrice(product.price),
        subtitle: "разовая покупка",
        perks: product.perks,
        successLabel: `${product.name} · Анархия`,
        accent: product.accent,
        accent2: product.accent2,
        art: product.art || "case_donate.webp"
    });
}

function openTokens(amount) {
    const safe = clampTokens(amount);
    openCheckout({
        type: "tokens",
        amount: safe,
        badge: "✦",
        name: "Жетоны",
        category: "Анархия",
        priceLabel: formatPrice(tokenPrice(safe)),
        subtitle: `${formatNumber(safe)} жетонов`,
        perks: [
            `${formatNumber(safe)} жетонов на баланс`,
            "Для донат-магазина",
            "Выдаётся сразу после оплаты"
        ],
        successLabel: `${formatNumber(safe)} жетонов · Анархия`,
        accent: "#6ce7ff",
        accent2: "#2f8cff",
        art: "tokens.webp"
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

function durationButtons(rank) {
    const active = state.durations[rank.id] || "30";
    return DURATIONS.map(duration => `
        <button class="duration-btn ${duration.id === active ? "active" : ""}"
                type="button" data-duration="${duration.id}">
            ${duration.short}
        </button>
    `).join("");
}

function rankCard(rank, mode) {
    const active = state.durations[rank.id] || "30";
    const image = mode === "anarchy" ? ANARCHY_IMAGES[rank.id] : SMP_IMAGES[rank.id];
    const art = image
        ? `<div class="rank-art ${mode === "smp" ? "smp" : ""}"><img src="${image}" alt="${rank.name} — ${mode === "anarchy" ? "Анархия" : "SMP"}"></div>`
        : `<div class="rank-art placeholder"><strong>${rank.name}</strong><span>${mode === "anarchy" ? "ANARCHY" : "SMP"}</span></div>`;
    return `
        <article class="rank-card ${rank.featured ? "featured" : ""}"
                 data-rank-card="${rank.id}" data-mode="${mode}"
                 style="--accent:${rank.accent}; --accent-2:${rank.accent2}">
            ${art}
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
            <ul class="rank-perks">
                ${rank.perks.map(perk => `<li>${perk}</li>`).join("")}
            </ul>
            <div class="rank-bottom">
                ${DURATIONS.length > 1 ? `<div class="duration-switch" data-duration-group>
                    ${durationButtons(rank)}
                </div>` : ""}
                <div class="rank-price-row">
                    <div class="rank-price">${formatPrice(rank.prices[active])}</div>
                    <div class="rank-term">${durationLabel(active)}</div>
                </div>
                <button class="buy-btn" data-buy="${mode}:${rank.id}:${active}">Купить</button>
            </div>
        </article>
    `;
}

function render() {
    document.getElementById("cards-anarchy").innerHTML =
        ANARCHY_RANKS.map(rank => rankCard(rank, "anarchy")).join("");
    document.getElementById("cards-smp").innerHTML =
        SMP_RANKS.map(rank => rankCard(rank, "smp")).join("");
    renderProducts();
}

function productCard(product) {
    const art = product.art
        ? `<div class="product-art"><img src="${product.art}" alt="${product.name}"></div>`
        : `<div class="product-art"><span style="font-size:56px">${product.icon}</span></div>`;
    return `
        <article class="product-card"
                 style="--accent:${product.accent}; --accent-2:${product.accent2}">
            ${art}
            <h4>${product.name}</h4>
            <p>${product.desc}</p>
            <div class="product-bottom">
                <b>${formatPrice(product.price)}</b>
                <button class="buy-btn" type="button" disabled title="Скоро добавим в магазин">Скоро</button>
            </div>
        </article>
    `;
}

function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (grid) {
        grid.innerHTML = ANARCHY_PRODUCTS.map(productCard).join("");
    }
}

function updateTokens(value) {
    const safe = clampTokens(value);
    state.tokens = safe;
    const amount = document.getElementById("token-amount");
    const range = document.getElementById("token-range");
    const price = document.getElementById("token-price");
    if (amount && document.activeElement !== amount) amount.value = safe;
    if (range) {
        range.value = safe;
        const percent = ((safe - 1) / 999999) * 100;
        range.style.background = `linear-gradient(90deg, var(--orange) 0%, var(--orange) ${percent}%, #eceef5 ${percent}%)`;
    }
    if (price) price.textContent = formatPrice(tokenPrice(safe));
}

function initTokens() {
    const amount = document.getElementById("token-amount");
    const range = document.getElementById("token-range");
    if (!amount || !range) return;

    amount.addEventListener("input", () => {
        if (amount.value === "") return;
        updateTokens(amount.value);
    });
    amount.addEventListener("blur", () => updateTokens(amount.value));

    range.addEventListener("input", () => updateTokens(range.value));

    document.querySelectorAll("[data-tokens]").forEach(button => {
        button.addEventListener("click", () => updateTokens(button.dataset.tokens));
    });

    document.getElementById("token-buy")?.addEventListener("click", () => openTokens(state.tokens));
    updateTokens(state.tokens);
}

function setPage(page) {
    state.page = page;
    document.body.classList.toggle("shop-page", page === "shop");
    document.querySelectorAll(".page").forEach(section => {
        section.classList.toggle("active", section.id === "page-" + page);
    });
    document.querySelectorAll(".nav-link, .bn-link").forEach(link => {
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
    document.getElementById("anarchy-extra").classList.toggle("hidden", mode !== "anarchy");
}

function findRank(mode, id) {
    const list = mode === "anarchy" ? ANARCHY_RANKS : SMP_RANKS;
    return list.find(rank => rank.id === id) || null;
}

function updateCardDuration(card, duration) {
    const mode = card.dataset.mode;
    const id = card.dataset.rankCard;
    const rank = findRank(mode, id);
    if (!rank) return;

    state.durations[id] = duration;
    const price = card.querySelector(".rank-price");
    const term = card.querySelector(".rank-term");
    const buy = card.querySelector(".buy-btn");

    if (price) price.textContent = formatPrice(rank.prices[duration]);
    if (term) term.textContent = durationLabel(duration);
    if (buy) buy.dataset.buy = `${mode}:${id}:${duration}`;

    card.querySelectorAll(".duration-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.duration === duration);
    });
}

checkoutForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!state.order) return;

    clearErrors();
    const nick = document.getElementById("nick").value.trim();
    const email = document.getElementById("email").value.trim();
    const agree = document.getElementById("agree").checked;
    const method = document.getElementById("method")?.value || "sbp";
    const promo = document.getElementById("promo")?.value.trim() || "";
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

    if (!state.order.productId) {
        setText("form-error", "Этот товар пока нельзя купить на сайте — скоро добавим.");
        return;
    }

    const submit = document.querySelector(".checkout-submit");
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
                nickname: nick,
                email,
                promocode: promo,
                payment_method: method,
                honeypot: ""
            })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.local_message || data.error || data.message || "Не удалось создать заказ");
        }

        if (data.url) {
            window.location.href = data.url;
            return;
        }
        if (data.qr) {
            setText("success-rank", state.order.successLabel);
            setText("success-nick", nick);
            setText("success-price", state.order.priceLabel);
            setText("success-order", data.order_id || "—");
            const qr = document.getElementById("success-qr");
            if (qr) {
                qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=" + encodeURIComponent(data.qr);
                qr.hidden = false;
            }
            showSuccessView();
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

    const duration = event.target.closest(".duration-btn");
    if (duration) {
        const card = duration.closest(".rank-card");
        if (card) updateCardDuration(card, duration.dataset.duration);
        return;
    }

    const product = event.target.closest("[data-product]");
    if (product) {
        openProduct(product.dataset.product);
        return;
    }

    const buy = event.target.closest("[data-buy]");
    if (buy) {
        const [mode, id, selectedDuration] = buy.dataset.buy.split(":");
        openModal(mode, id, selectedDuration);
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
initTokens();
setMode("anarchy");
document.body.classList.add("shop-page");

