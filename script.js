

const API_BASE = "http://localhost:8000";
const STORAGE_KEY = "vc_demo_state_v1";

const DEFAULT_DUMMY = {
  claims: [
    {
      claim_id: "CLM-DUMMY1",
      order_id: "ORD-8821",
      customer_email: "demo.buyer@shop.com",
      product_sku: "ANC-PRO-2",
      order_amount: 249,
      days_since_delivery: 4,
      damage_description: "Left earcup hinge cracked out of the box",
      status: "CHALLENGE_PENDING",
      round_num: 1,
      uncertainty_score: 0.68,
      duplicate_alert: false,
      evidence: [{ evidence_id: "ev_1", round_num: 1, source: "initial", filename: "crack.jpg", duplicate_of_claim_id: null, ai_synth_signal: 0.14 }],
      active_challenge: { challenge_type: "VERIFICATION_CODE", verification_code: "VR-7A9C", prompt: "Capture ANC-PRO-2 damage next to code VR-7A9C." },
      decision: null,
      updated_at: new Date().toISOString(),
    },
  ],
  hashes: {},
};

const state = {
  role: "merchant",
  token: localStorage.getItem("vc_token") || "",
  sessionEmail: localStorage.getItem("vc_email") || "",
  offlineMode: false,
  selectedId: "",
  dummy: loadDummy(),
  claims: [],
};

const $ = (id) => document.getElementById(id);

function loadDummy() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_DUMMY);
  } catch {
    return structuredClone(DEFAULT_DUMMY);
  }
}

function saveDummy() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.dummy));
}

function quickHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function evaluateDummyClaim(claim, hasChallenge) {
  const dups = claim.evidence.filter((e) => e.duplicate_of_claim_id);
  claim.duplicate_alert = dups.length > 0;
  let u = hasChallenge ? 0.24 : 0.68;
  if (dups.length) u = Math.min(0.95, u + 0.25);
  claim.uncertainty_score = Number(u.toFixed(2));

  if (claim.days_since_delivery > 30) {
    claim.status = "REJECTED";
    claim.active_challenge = null;
    claim.decision = { outcome: "REJECT", confidence: 0.92, policy_clauses: ["POL-30D"], recommended_next_action: "Outside 30-day window." };
  } else if (!hasChallenge && claim.round_num < 2) {
    claim.round_num += 1;
    claim.status = "CHALLENGE_PENDING";
    claim.active_challenge = { challenge_type: "VERIFICATION_CODE", verification_code: "VR-D4E2", prompt: "Show damage next to code VR-D4E2." };
    claim.decision = null;
  } else if (dups.length || u > 0.5) {
    claim.status = "ESCALATED";
    claim.active_challenge = null;
    claim.decision = { outcome: "ESCALATE", confidence: 0.58, policy_clauses: ["POL-DUP"], recommended_next_action: "Route to human reviewer." };
  } else {
    claim.status = "APPROVED";
    claim.active_challenge = null;
    claim.decision = { outcome: "APPROVE", confidence: 0.76, policy_clauses: ["POL-APPROVE"], recommended_next_action: "Issue refund." };
  }
  claim.updated_at = new Date().toISOString();
}

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function setModeBadge() {
  const pill = $("mode-pill");
  pill.textContent = state.offlineMode ? "DUMMY FALLBACK" : "LIVE API";
  pill.className = `pill ${state.offlineMode ? "warn" : "ok"}`;
}

function showApp() {
  $("auth-screen").classList.add("hidden");
  $("app-screen").classList.remove("hidden");
  $("session-pill").textContent = `${state.sessionEmail} (${state.role})`;
  setModeBadge();
  syncClaims();
}

function showAuth() {
  $("app-screen").classList.add("hidden");
  $("auth-screen").classList.remove("hidden");
}

async function syncClaims(preferredId) {
  try {
    state.claims = await api("/api/claims");
    state.offlineMode = false;
  } catch {
    state.offlineMode = true;
    state.claims = [...state.dummy.claims].sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  }
  setModeBadge();
  if (preferredId && state.claims.some((c) => c.claim_id === preferredId)) state.selectedId = preferredId;
  else if (!state.claims.some((c) => c.claim_id === state.selectedId)) state.selectedId = state.claims[0]?.claim_id || "";
  renderKPIs();
  renderCustomer();
  renderMerchant();
}

function renderKPIs() {
  const items = state.claims;
  const dups = items.filter((c) => c.duplicate_alert).length;
  const saved = items
    .filter((c) => c.duplicate_alert && c.status !== "APPROVED")
    .reduce((acc, c) => acc + Number(c.order_amount || 0), 0);
  $("kpi-total").textContent = items.length;
  $("kpi-pending").textContent = items.filter((c) => c.status === "CHALLENGE_PENDING").length;
  $("kpi-dups").textContent = dups;
  $("kpi-saved").textContent = `$${saved.toFixed(2)}`;
}

function renderCustomer() {
  const chips = $("claim-chips");
  chips.innerHTML = state.claims
    .map((c) => `<button type="button" class="chip ${c.claim_id === state.selectedId ? "active" : ""}" data-id="${c.claim_id}">${c.claim_id} · ${c.status}</button>`)
    .join("");
  chips.querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      state.selectedId = b.dataset.id;
      renderCustomer();
    })
  );

  const claim = state.claims.find((c) => c.claim_id === state.selectedId);
  const detail = $("claim-detail");
  if (!claim) {
    detail.className = "empty";
    detail.textContent = "No claim selected.";
    return;
  }
  detail.className = "";

  const chHtml = claim.active_challenge
    ? `<div class="box challenge">
        <strong>Challenge: ${claim.active_challenge.challenge_type}</strong> · <code>${claim.active_challenge.verification_code}</code>
        <p>${claim.active_challenge.prompt}</p>
        <div class="row-2">
          <input id="ch-file" value="proof.jpg" />
          <input id="ch-seed" value="proof-${Date.now()}" />
        </div>
        <button id="ch-btn" class="btn primary" style="margin-top:8px" type="button">Submit Proof</button>
      </div>`
    : "";

  const decHtml = claim.decision
    ? `<div class="box decision"><strong>Decision: ${claim.decision.outcome}</strong> (${Math.round(claim.decision.confidence * 100)}%)<p>${claim.decision.recommended_next_action}</p></div>`
    : "";

  const evHtml = (claim.evidence || [])
    .map((e) => `<div class="ev"><span>${e.filename} (${e.source})</span><span>${e.duplicate_of_claim_id ? `DUP ${e.duplicate_of_claim_id}` : "UNIQUE"}</span></div>`)
    .join("");

  detail.innerHTML = `
    <div style="display:flex;justify-content:space-between"><strong>${claim.claim_id}</strong><span>${claim.status}</span></div>
    <div class="box decision">SKU: ${claim.product_sku} · $${claim.order_amount} · Uncertainty ${Math.round(claim.uncertainty_score * 100)}%</div>
    ${chHtml}${decHtml}
    <div>${evHtml}</div>
    <div class="appeal-row">
      <input id="appeal-text" placeholder="Appeal reason..." />
      <button id="appeal-btn" class="btn" type="button">Appeal</button>
    </div>`;

  $("ch-btn")?.addEventListener("click", async () => {
    const ev = { filename: $("ch-file").value.trim() || "proof.jpg", content: $("ch-seed").value, notes: "" };
    try {
      await api(`/api/claims/${claim.claim_id}/challenge-response`, { method: "POST", body: JSON.stringify({ evidence: ev }) });
    } catch {
      const target = state.dummy.claims.find((c) => c.claim_id === claim.claim_id);
      if (target) {
        const h = quickHash(ev.content);
        target.evidence.push({ evidence_id: `ev_${Date.now()}`, round_num: target.round_num, source: "challenge_response", filename: ev.filename, duplicate_of_claim_id: state.dummy.hashes[h] || null, ai_synth_signal: 0.12 });
        state.dummy.hashes[h] = state.dummy.hashes[h] || target.claim_id;
        evaluateDummyClaim(target, true);
        saveDummy();
      }
    }
    await syncClaims(claim.claim_id);
  });

  $("appeal-btn")?.addEventListener("click", async () => {
    const reason = $("appeal-text").value.trim();
    if (!reason) return;
    try {
      await api(`/api/claims/${claim.claim_id}/appeal`, { method: "POST", body: JSON.stringify({ reason }) });
    } catch {
      const target = state.dummy.claims.find((c) => c.claim_id === claim.claim_id);
      if (target) {
        target.status = "ESCALATED";
        target.active_challenge = null;
        target.decision = { outcome: "ESCALATE", confidence: 0.5, policy_clauses: ["POL-APPEAL"], recommended_next_action: `Appeal: ${reason}` };
        target.updated_at = new Date().toISOString();
        saveDummy();
      }
    }
    await syncClaims(claim.claim_id);
  });
}

function renderMerchant() {
  const q = $("search").value.trim().toLowerCase();
  const st = $("status-filter").value;
  const rows = state.claims.filter(
    (c) => (st === "ALL" || c.status === st) && (!q || `${c.claim_id} ${c.product_sku} ${c.order_id}`.toLowerCase().includes(q))
  );
  $("rows").innerHTML = rows
    .map(
      (c) => `<tr>
        <td><button type="button" class="chip" data-open="${c.claim_id}">${c.claim_id}</button></td>
        <td>${c.product_sku}</td><td>$${Number(c.order_amount).toFixed(2)}</td>
        <td>${Math.round(c.uncertainty_score * 100)}%</td><td>${c.status}</td>
        <td>${c.duplicate_alert ? "YES" : "No"}</td>
        <td class="actions">
          <button class="btn ok" data-ov="${c.claim_id}:APPROVE">Approve</button>
          <button class="btn bad" data-ov="${c.claim_id}:REJECT">Reject</button>
          <button class="btn" data-ov="${c.claim_id}:ESCALATED">Escalate</button>
        </td>
      </tr>`
    )
    .join("");

  $("rows").querySelectorAll("[data-open]").forEach((b) =>
    b.addEventListener("click", () => {
      state.selectedId = b.dataset.open;
      setTab("customer");
      renderCustomer();
    })
  );

  $("rows").querySelectorAll("[data-ov]").forEach((b) =>
    b.addEventListener("click", async () => {
      const [cid, outcome] = b.dataset.ov.split(":");
      const reason = $("override-reason").value.trim() || "Merchant override";
      try {
        await api(`/api/claims/${cid}/override`, { method: "POST", body: JSON.stringify({ outcome, reason }) });
      } catch {
        const target = state.dummy.claims.find((c) => c.claim_id === cid);
        if (target) {
          target.status = outcome === "ESCALATED" ? "ESCALATED" : outcome === "APPROVE" ? "APPROVED" : "REJECTED";
          target.active_challenge = null;
          target.decision = { outcome, confidence: 1, policy_clauses: ["POL-OVERRIDE"], recommended_next_action: reason };
          target.updated_at = new Date().toISOString();
          saveDummy();
        }
      }
      await syncClaims(cid);
    })
  );
}

function setTab(tab) {
  $("tab-customer").classList.toggle("active", tab === "customer");
  $("tab-merchant").classList.toggle("active", tab === "merchant");
  $("view-customer").classList.toggle("hidden", tab !== "customer");
  $("view-merchant").classList.toggle("hidden", tab !== "merchant");
}

document.querySelectorAll(".role-btn").forEach((b) =>
  b.addEventListener("click", () => {
    state.role = b.dataset.role;
    document.querySelectorAll(".role-btn").forEach((x) => x.classList.toggle("active", x === b));
  })
);

$("toggle-pass").addEventListener("click", () => {
  const input = $("login-pass");
  input.type = input.type === "password" ? "text" : "password";
  $("toggle-pass").textContent = input.type === "password" ? "Show" : "Hide";
});

$("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("login-email").value.trim();
  const password = $("login-pass").value;
  try {
    const res = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password, role: state.role }) });
    state.token = res.token;
    state.sessionEmail = res.email;
    state.role = res.role;
    state.offlineMode = false;
  } catch {
    state.token = "dummy-token";
    state.sessionEmail = email;
    state.offlineMode = true;
    $("login-msg").textContent = "Backend unreachable — signed in with dummy fallback.";
  }
  localStorage.setItem("vc_token", state.token);
  localStorage.setItem("vc_email", state.sessionEmail);
  localStorage.setItem("vc_role", state.role);
  showApp();
});

$("claim-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const body = {
    order_id: $("order-id").value.trim(),
    customer_email: $("email").value.trim(),
    product_sku: $("sku").value.trim(),
    order_amount: Number($("amount").value) || 1,
    days_since_delivery: Math.max(0, Number($("days").value) || 0),
    damage_description: $("desc").value.trim(),
    initial_evidence: [{ filename: $("file").value.trim() || "photo.jpg", content: $("seed").value, notes: "" }],
  };
  let createdId = "";
  try {
    const created = await api("/api/claims", { method: "POST", body: JSON.stringify(body) });
    createdId = created.claim_id;
  } catch {
    createdId = `CLM-D${Date.now().toString().slice(-4)}`;
    const h = quickHash(body.initial_evidence[0].content);
    const rec = {
      claim_id: createdId,
      ...body,
      status: "CHALLENGE_PENDING",
      round_num: 1,
      uncertainty_score: 0.68,
      duplicate_alert: false,
      evidence: [{ evidence_id: `ev_${Date.now()}`, round_num: 1, source: "initial", filename: body.initial_evidence[0].filename, duplicate_of_claim_id: state.dummy.hashes[h] || null, ai_synth_signal: 0.14 }],
      active_challenge: null,
      decision: null,
      updated_at: new Date().toISOString(),
    };
    state.dummy.hashes[h] = state.dummy.hashes[h] || createdId;
    evaluateDummyClaim(rec, false);
    state.dummy.claims.unshift(rec);
    saveDummy();
  }
  await syncClaims(createdId);
});

$("tab-customer").addEventListener("click", () => setTab("customer"));
$("tab-merchant").addEventListener("click", () => setTab("merchant"));
$("refresh-btn").addEventListener("click", () => syncClaims());
$("search").addEventListener("input", renderMerchant);
$("status-filter").addEventListener("change", renderMerchant);
$("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("vc_token");
  state.token = "";
  showAuth();
});

if (state.token && state.sessionEmail) {
  state.role = localStorage.getItem("vc_role") || "merchant";
  showApp();
}