// WellyFun — прокси для оплаты через магазин MyDonate.
// Разворачивается как Cloudflare Worker (Workers & Pages → Create → Worker).
// Клиент присылает productId/serverId/ник/почту; список товаров проверяется здесь.

const SHOP = "https://donatesmp.mydonate.io";
const SHOP_ID = 3191;
const ALLOWED_ORIGINS = [
  "https://abibaokak.github.io",
  "http://127.0.0.1:8080",
  "http://localhost:8080"
];

// productId -> serverId
const PRODUCTS = {
  52245: 5106, // Беглец
  52246: 5106, // Феникс
  52818: 5106, // Тень
  52820: 5106, // Шторм
  52825: 5106, // Киллер
  36652: 3608, // Player+
  36653: 3608, // Scout
  39015: 3608, // Grief
  39016: 3608, // OverLord
  39017: 3608, // Welly
  39019: 3608  // Imperator
};

const METHODS = {
  sbp: { payment_method: "platega", payment_submethod: "sbp" },
  card: { payment_method: "platega", payment_submethod: "card" },
  crypto: { payment_method: "cryptobot", payment_submethod: null }
};

const encoder = new TextEncoder();

async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
}

async function solveChallenge(challenge, difficulty = 2) {
  for (let i = 0; i < 5000000; i++) {
    const hash = await sha256(challenge + i);
    let ok = true;
    for (let j = 0; j < difficulty; j++) {
      if (hash[j] !== 0) { ok = false; break; }
    }
    if (ok) return i;
  }
  throw new Error("pow_timeout");
}

function readChallenge(token) {
  let payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  payload += "=".repeat((4 - (payload.length % 4)) % 4);
  return JSON.parse(atob(payload)).challenge;
}

function json(data, status, cors) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...cors }
  });
}

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);

    let body;
    try { body = await request.json(); } catch (error) { return json({ error: "Bad JSON" }, 400, cors); }

    const productId = Number(body.productId);
    const serverId = Number(body.serverId);
    const nickname = String(body.nickname || "").trim();
    const email = String(body.email || "").trim();
    const promocode = String(body.promocode || "").trim();
    const methodKey = String(body.payment_method || "sbp").toLowerCase();

    if (!PRODUCTS[productId]) return json({ error: "Неизвестный товар" }, 400, cors);
    if (PRODUCTS[productId] !== serverId) return json({ error: "Неверный сервер для товара" }, 400, cors);
    if (!/^[A-Za-z0-9_]{3,16}$/.test(nickname)) return json({ error: "Некорректный ник" }, 400, cors);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Некорректная почта" }, 400, cors);
    if (body.honeypot) return json({ error: "Некорректный запрос" }, 400, cors);

    const method = METHODS[methodKey] || METHODS.sbp;

    try {
      const powResponse = await fetch(SHOP + "/api-backend/pow", {
        headers: { Accept: "application/json" }
      });
      if (!powResponse.ok) throw new Error("pow_unavailable");
      const { token } = await powResponse.json();
      if (!token) throw new Error("pow_unavailable");

      const solution = await solveChallenge(readChallenge(token), 2);

      const payload = {
        nickname,
        email,
        amount: 1,
        promocode,
        server_id: serverId,
        payment_method: method.payment_method,
        ...(method.payment_submethod ? { payment_submethod: method.payment_submethod } : {}),
        solution,
        honeypot: ""
      };

      const response = await fetch(
        `${SHOP}/api-backend/shops/${SHOP_ID}/products/${productId}/purchase`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-Pow-Token": token
          },
          body: JSON.stringify(payload)
        }
      );

      const text = await response.text();
      let data = {};
      try { data = JSON.parse(text); } catch (error) { data = { message: "Некорректный ответ магазина" }; }

      if (!response.ok) {
        return json(
          { error: data.local_message || data.message || "purchase_failed", ...data },
          response.status,
          cors
        );
      }

      return json(data, 200, cors);
    } catch (error) {
      return json({ error: error.message || "Ошибка создания заказа" }, 502, cors);
    }
  }
};
