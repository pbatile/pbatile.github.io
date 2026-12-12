/* PBA Tile & Marble — scripted chat (no third-party service).
   Approved answers live in QUESTIONS. Do not add prices or new claims. The only fee mentioned is the 3.7% credit card processing fee, worded as in the FAQ. */
(function (root) {
  var GREETING =
    "Hi! I'm the PBA Tile & Marble assistant. Ask me about our tile work, the areas we serve, or a free estimate.";

  var FALLBACK =
    "I'm not sure about that one. Please leave your name and phone number, and Pabel will call or text you back. You can also call or text us directly at 561-632-7480 (Monday to Friday, 9:00 AM to 4:30 PM).";

  var THANKS = "Thanks! Pabel will call or text you back.";

  var SMS_BODY = "Hi, I'm interested in a tile estimate.";

  var QUESTIONS = [
    {
      id: "estimate",
      q: "How do I get a free estimate?",
      a: "Call or text 561-632-7480, use the quote form on our contact page (pbatile.com/contact/#estimate), or email pavzinfo@gmail.com. We come to your home or job site for a free in-home consultation, look at the space, and then prepare a detailed quote, or text a few photos for a faster ballpark.",
      keys: [
        ["free estimate", 8],
        ["get an estimate", 7],
        ["quote", 5],
        ["consultation", 5],
        ["in home", 4],
        ["estimate", 4]
      ]
    },
    {
      id: "price",
      q: "How much does tile installation cost?",
      a: "Pricing depends on the job. You're welcome to send a few photos and rough measurements by text for a ballpark, and we can set up a free in-home estimate. Call or text 561-632-7480.",
      keys: [
        ["how much", 8],
        ["cost", 7],
        ["price", 7],
        ["pricing", 7],
        ["ballpark", 6],
        ["ball park", 6],
        ["expensive", 6],
        ["charge", 5],
        ["measurements", 5]
      ]
    },
    {
      id: "areas",
      q: "Which areas do you serve?",
      a: "We are based in West Palm Beach and come to your home or job site. From Jupiter south to Boca Raton, that includes Palm Beach Gardens, North Palm Beach, Riviera Beach, West Palm Beach, Lake Worth Beach, South Palm Beach, Lantana, Boynton Beach, Ocean Ridge, Gulf Stream, Delray Beach, and Highland Beach. We also come to Jupiter Farms, Wellington, Royal Palm Beach, and Loxahatchee.",
      keys: [
        ["areas we serve", 8],
        ["service area", 8],
        ["which areas", 8],
        ["where do you", 6],
        ["do you serve", 6],
        ["do you come", 5],
        ["jupiter farms", 7],
        ["palm beach gardens", 7],
        ["north palm beach", 7],
        ["riviera beach", 6],
        ["west palm beach", 6],
        ["lake worth", 6],
        ["lantana", 6],
        ["boynton", 6],
        ["delray", 6],
        ["boca", 6],
        ["wellington", 6],
        ["royal palm", 6],
        ["loxahatchee", 6],
        ["south palm beach", 8],
        ["ocean ridge", 8],
        ["gulf stream", 8],
        ["highland beach", 8],
        ["jupiter", 5],
        ["palm beach county", 5],
        ["palm beach", 5]
      ]
    },
    {
      id: "stuart",
      q: "Do you install tile in Stuart, FL?",
      a: "Yes. PBA Tile & Marble does tile installation in Stuart, FL. We come to your home or job site. Send a few photos first so we can give you a ballpark before we drive out. Call or text 561-632-7480 to talk about your project.",
      keys: [["stuart", 12]]
    },
    {
      id: "psl",
      q: "Is there a tile installer near me in Port St. Lucie?",
      a: "Yes. PBA Tile & Marble does tile installation in Port St. Lucie, FL. We come to your home or job site. Send a few photos first so we can give you a ballpark before we drive out. Call or text 561-632-7480 to talk about your project.",
      keys: [
        ["port st lucie", 12],
        ["port saint lucie", 12],
        ["st lucie", 8],
        ["psl", 8]
      ]
    },
    {
      id: "services",
      q: "What tile work do you do?",
      a: "Bathrooms and showers (cement board, waterproofing and tile), niches and benches, floors, LVP installation, marble, backsplashes, large-format tile, tile repairs, and commercial tile.",
      keys: [
        ["what tile work", 8],
        ["what do you do", 8],
        ["what work do you", 8],
        ["services", 6],
        ["bathroom tile", 5],
        ["bathroom", 4],
        ["backsplash", 6],
        ["shower niche", 6],
        ["shower", 4],
        ["bench", 5],
        ["marble floor", 5],
        ["marble", 4],
        ["lvp", 7],
        ["luxury vinyl", 7],
        ["commercial tile", 6],
        ["commercial", 4],
        ["tile repair", 11],
        ["cement board", 6],
        ["kitchen tile", 5],
        ["floor tile", 5]
      ]
    },
    {
      id: "materials",
      q: "Do I pick my own tile?",
      a: "You pick the tile you like, and we handle the installation. We're happy to tell you how much tile to order, including extra for cuts and waste.",
      keys: [
        ["who buys", 8],
        ["buy the tile", 8],
        ["pick my own tile", 8],
        ["pick the tile", 7],
        ["supply tile", 7],
        ["supply the tile", 7],
        ["do you supply", 7],
        ["who provides", 6],
        ["do i buy", 6],
        ["sell tile", 7],
        ["purchase the tile", 6],
        ["materials", 5]
      ]
    },
    {
      id: "duration",
      q: "How long does a bathroom take?",
      a: "Most bathroom remodels take about 2 weeks, depending on size and materials.",
      keys: [
        ["how long does a bathroom", 8],
        ["how long does a shower", 8],
        ["bathroom take", 7],
        ["two weeks", 5],
        ["2 weeks", 5],
        ["full bathroom", 4],
        ["remodel", 4]
      ]
    },
    {
      id: "removal",
      q: "Do you remove the old tile?",
      a: "Yes. Demolition and debris removal can be part of the job.",
      keys: [
        ["remove the old", 8],
        ["remove old", 8],
        ["tear out", 7],
        ["rip out", 7],
        ["demolition", 7],
        ["debris", 5],
        ["demo", 4]
      ]
    },
    {
      id: "overtile",
      q: "Can you put new tile over old tile?",
      a: "Sometimes, after we inspect the floor. It raises the floor height, which can affect doors and transitions, so removal is often better.",
      keys: [
        ["tile over tile", 10],
        ["over old tile", 10],
        ["over the old tile", 8],
        ["over existing", 8],
        ["tile over", 7],
        ["on top of existing", 7],
        ["on top of the old", 7]
      ]
    },
    {
      id: "large",
      q: "Do you install large-format tile and porcelain panels?",
      a: "Yes. We install large-format tile and porcelain panels, in sizes such as 48x48, 63x63, and 48x106.",
      keys: [
        ["large format", 8],
        ["porcelain panel", 8],
        ["48x48", 6],
        ["63x63", 6],
        ["48x106", 6],
        ["porcelain", 4]
      ]
    },
    {
      id: "warranty",
      q: "Do you offer a warranty?",
      a: "We give a 1-year workmanship warranty. Materials are covered by the manufacturer's warranty.",
      keys: [
        ["warranty", 8],
        ["workmanship", 6],
        ["guarantee", 5]
      ]
    },
    {
      id: "contractors",
      q: "Do you work with general contractors?",
      a: "Yes. We work with general contractors, builders, and homeowners, including new-construction tile set while the house is being built.",
      keys: [
        ["general contractor", 8],
        ["contractor", 6],
        ["builder", 6],
        ["new construction", 6]
      ]
    },
    {
      id: "hours",
      q: "What are your hours?",
      a: "Phone and text hours are Monday to Friday, 9:00 AM to 4:30 PM. Saturday and Sunday are closed.",
      keys: [
        ["your hours", 8],
        ["what are your hours", 8],
        ["business hours", 7],
        ["are you open", 7],
        ["hours", 6],
        ["open on", 5],
        ["what time", 5],
        ["saturday", 4],
        ["sunday", 4],
        ["weekend", 5],
        ["closed", 4]
      ]
    },
    {
      id: "experience",
      q: "How long has PBA Tile & Marble installed tile?",
      a: "More than 20 years of experience. Pabel started as an installer in 2003. Highly rated on Google.",
      keys: [
        ["how long have", 8],
        ["how many years", 8],
        ["how long has", 8],
        ["in business", 6],
        ["experience", 6],
        ["years in", 5],
        ["google review", 6],
        ["5 star", 5],
        ["20 years", 5]
      ]
    },
    {
      id: "repairs",
      q: "Do you do small jobs or repairs, like a few broken tiles?",
      a: "Yes. Feel free to send a few photos of the area by text at 561-632-7480 so we can take a look.",
      keys: [
        ["small job", 8],
        ["small repair", 8],
        ["broken tile", 8],
        ["few broken", 7],
        ["a few tiles", 7],
        ["cracked tile", 6],
        ["repair", 5]
      ]
    },
    {
      id: "start",
      q: "How soon can you start?",
      a: "It depends on the job and our schedule. Leave your name and number or call or text 561-632-7480 and we will let you know.",
      keys: [
        ["how soon", 8],
        ["when can you start", 8],
        ["can you start", 6],
        ["when can you come", 7],
        ["start date", 6],
        ["lead time", 6],
        ["availability", 5],
        ["schedule the job", 5]
      ]
    },
    {
      id: "payment",
      q: "Do you require a deposit / how can I pay?",
      a: "A deposit is required to schedule and hold your start date. Cash or check preferred. We also accept Zelle, PayPal and cards. Credit card payments are available on request and include a 3.7% processing fee.",
      keys: [
        ["deposit", 8],
        ["how can i pay", 8],
        ["payment", 7],
        ["pay", 5],
        ["zelle", 6],
        ["paypal", 6],
        ["credit card", 6],
        ["card", 5],
        ["accept cash", 6],
        ["form of payment", 6],
        ["pay by", 5],
        ["cash or check", 6]
      ]
    },
    {
      id: "plumbing",
      q: "Do you do plumbing?",
      a: "We focus on tile. Your plumber handles plumbing and fixtures, and we coordinate with them.",
      keys: [
        ["plumbing", 8],
        ["plumber", 8]
      ]
    }
  ];

  var QUICK = [
    { id: "estimate", label: "Free estimate" },
    { id: "areas", label: "Areas we serve" },
    { id: "services", label: "What tile work do you do?" },
    { id: "materials", label: "Do I pick my own tile?" },
    { id: "hours", label: "Hours" }
  ];

  function norm(s) {
    return (
      " " +
      String(s || "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, " ")
        .replace(/\s+/g, " ")
        .trim() +
      " "
    );
  }

  function has(hay, phrase) {
    var base = String(phrase || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!base) return false;
    var options = [base, base + "s"];
    if (/(s|sh|ch|x|z)$/.test(base)) options.push(base + "es");
    if (/[^aeiou]y$/.test(base)) options.push(base.slice(0, -1) + "ies");
    for (var i = 0; i < options.length; i++) {
      if (hay.indexOf(" " + options[i] + " ") !== -1) return true;
    }
    return false;
  }

  function bonus(id, n) {
    var extra = 0;
    var tileQty =
      has(n, "how much tile") ||
      has(n, "how many tile") ||
      has(n, "how much do i need") ||
      has(n, "how many do i need");
    var priceIntent =
      !tileQty &&
      (has(n, "how much") ||
        has(n, "cost") ||
        has(n, "price") ||
        has(n, "pricing") ||
        has(n, "ballpark") ||
        has(n, "ball park") ||
        has(n, "expensive") ||
        has(n, "charge"));
    var estimateIntent =
      has(n, "free estimate") ||
      has(n, "quote") ||
      has(n, "consultation") ||
      has(n, "get an estimate");
    if (id === "price" && priceIntent && !estimateIntent) extra += 6;
    if (id === "estimate" && priceIntent && !estimateIntent) extra -= 4;
    if (id === "materials" && tileQty) extra += 10;
    if (id === "price" && tileQty) extra -= 10;

    var years =
      has(n, "year") ||
      has(n, "years") ||
      has(n, "in business") ||
      has(n, "experience") ||
      has(n, "how long have") ||
      has(n, "how long has");
    var jobLen =
      has(n, "bathroom") ||
      has(n, "shower") ||
      has(n, "how long does") ||
      has(n, "take");
    if (
      id === "experience" &&
      (has(n, "how long") || has(n, "how many years")) &&
      years &&
      !jobLen
    ) {
      extra += 6;
    }
    if (id === "duration" && has(n, "how long") && jobLen && !years) extra += 6;

    var startIntent =
      has(n, "how soon") ||
      has(n, "can you start") ||
      has(n, "start date") ||
      has(n, "when can you come");
    var hoursIntent =
      has(n, "hours") ||
      has(n, "are you open") ||
      has(n, "saturday") ||
      has(n, "sunday") ||
      has(n, "weekend");
    if (id === "hours" && hoursIntent && !startIntent) extra += 4;
    if (id === "start" && startIntent && !hoursIntent) extra += 4;

    if (
      id === "repairs" &&
      (has(n, "broken") || has(n, "small job") || has(n, "cracked") || has(n, "repair")) &&
      !has(n, "what do you") &&
      !has(n, "what tile work") &&
      !has(n, "tile repair")
    ) {
      extra += 3;
    }
    return extra;
  }

  function scoreQuestion(q, n) {
    var s = 0;
    for (var i = 0; i < q.keys.length; i++) {
      if (has(n, q.keys[i][0])) s += q.keys[i][1];
    }
    return s + bonus(q.id, n);
  }

  var BLOCKED = [
    "drain",
    "pan",
    "electrical",
    "electrician",
    "vanity",
    "toilet",
    "licensed",
    "insured",
    "bonded",
    "showroom",
    "shop",
    "level and straight",
    "indoor only",
    "kerdi",
    "schluter",
    "ditra",
    "wedi",
    "redgard",
    "hydro ban",
    "hydroban"
  ];

  function matchQuery(text) {
    var n = norm(text);
    if (n === "  " || n.trim() === "") return null;
    for (var b = 0; b < BLOCKED.length; b++) {
      if (has(n, BLOCKED[b])) return null;
    }
    var bestId = null;
    var best = 0;
    var second = 0;
    for (var i = 0; i < QUESTIONS.length; i++) {
      var s = scoreQuestion(QUESTIONS[i], n);
      if (s > best) {
        second = best;
        best = s;
        bestId = QUESTIONS[i].id;
      } else if (s > second) {
        second = s;
      }
    }
    if (best < 4) return null;
    if (best - second < 2) return null;
    return bestId;
  }

  function questionById(id) {
    for (var i = 0; i < QUESTIONS.length; i++) {
      if (QUESTIONS[i].id === id) return QUESTIONS[i];
    }
    return null;
  }

  function actionButtons() {
    var items = [
      { label: "Call", href: "tel:+15616327480", aria: "Call 561-632-7480" },
      {
        label: "Text",
        href: "sms:+15616327480?&body=" + encodeURIComponent(SMS_BODY),
        aria: "Text 561-632-7480"
      }
    ];
    return items;
  }

  var api = {
    GREETING: GREETING,
    FALLBACK: FALLBACK,
    THANKS: THANKS,
    SMS_BODY: SMS_BODY,
    QUESTIONS: QUESTIONS,
    matchQuery: matchQuery,
    actionButtons: actionButtons
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  if (!root || !root.document) return;

  var doc = root.document;
  var LINK_RE = /(561-632-7480|pavzinfo@gmail\.com|pbatile\.com\/contact\/#estimate)/g;
  var started = false;
  var panel;
  var launcher;
  var log;
  var live;
  var input;

  function el(tag, cls, text) {
    var node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function appendLinked(parent, text) {
    var p = el("p");
    var parts = String(text).split(LINK_RE);
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      if (part === "561-632-7480") {
        var phone = el("a", null, part);
        phone.href = "tel:+15616327480";
        p.appendChild(phone);
      } else if (part === "pavzinfo@gmail.com") {
        var mail = el("a", null, part);
        mail.href = "mailto:pavzinfo@gmail.com";
        p.appendChild(mail);
      } else if (part === "pbatile.com/contact/#estimate") {
        var page = el("a", null, part);
        page.href = "https://pbatile.com/contact/#estimate";
        p.appendChild(page);
      } else {
        p.appendChild(doc.createTextNode(part));
      }
    }
    parent.appendChild(p);
  }

  function announce(text) {
    if (!live) return;
    live.textContent = "";
    root.setTimeout(function () {
      live.textContent = text;
    }, 30);
  }

  function scrollToNode(node) {
    if (!log || !node) return;
    var top =
      node.getBoundingClientRect().top -
      log.getBoundingClientRect().top +
      log.scrollTop;
    log.scrollTop = Math.max(0, top - 8);
  }

  function appendUser(text) {
    var msg = el("div", "pba-chat-msg pba-chat-user");
    msg.appendChild(el("p", null, text));
    log.appendChild(msg);
    return msg;
  }

  function appendBot(text) {
    var msg = el("div", "pba-chat-msg pba-chat-bot");
    appendLinked(msg, text);
    log.appendChild(msg);
    return msg;
  }

  function askById(id) {
    var item = questionById(id);
    if (!item) return;
    var user = appendUser(item.q);
    var bot = appendBot(item.a);
    announce(item.a);
    scrollToNode(user);
  }

  function askText(text) {
    var cleaned = String(text || "").trim();
    if (!cleaned) return;
    var user = appendUser(cleaned);
    var id = matchQuery(cleaned);
    var item = id ? questionById(id) : null;
    if (item) {
      appendBot(item.a);
      announce(item.a);
      scrollToNode(user);
      return;
    }
    showFallback();
  }

  function showFallback() {
    var bot = appendBot(FALLBACK);
    announce(FALLBACK);
    if (!log.querySelector(".pba-chat-lead") && !log.querySelector(".pba-chat-thanks")) {
      log.appendChild(buildLead());
    }
    if (!log.querySelector(".pba-chat-suggestions")) {
      log.appendChild(buildSuggestions());
    }
    scrollToNode(bot);
  }

  function buildSuggestions() {
    var wrap = el("div", "pba-chat-suggestions");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Suggested questions");
    wrap.appendChild(el("p", "pba-chat-suggest-label", "Or choose a question"));
    for (var i = 0; i < QUESTIONS.length; i++) {
      (function (item) {
        var btn = el("button", "pba-chat-suggest", item.q);
        btn.type = "button";
        btn.addEventListener("click", function () {
          askById(item.id);
        });
        wrap.appendChild(btn);
      })(QUESTIONS[i]);
    }
    return wrap;
  }

  function buildLead() {
    var form = el("form", "pba-chat-lead");
    form.action = "https://formsubmit.co/pavzinfo@gmail.com";
    form.method = "POST";
    form.setAttribute("novalidate", "novalidate");
    form.innerHTML =
      '<input class="pba-chat-hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<input type="hidden" name="_subject" value="New website chat lead">' +
      '<input type="hidden" name="_template" value="table">' +
      '<input type="hidden" name="_captcha" value="true">' +
      '<input type="hidden" name="_next" value="https://pbatile.com/thank-you/">' +
      '<label>Name<input name="name" type="text" required autocomplete="name" maxlength="120"></label>' +
      '<label>Phone<input name="phone" type="tel" required autocomplete="tel" maxlength="40" inputmode="tel"></label>' +
      '<label>What can we help with?<textarea name="message" maxlength="2000"></textarea></label>' +
      '<button type="submit">Send to Pabel</button>' +
      '<p class="pba-chat-form-status" role="status"></p>';

    var nameInput = form.elements.name;
    var phoneInput = form.elements.phone;
    nameInput.addEventListener("input", function () {
      nameInput.setCustomValidity("");
    });
    phoneInput.addEventListener("input", function () {
      phoneInput.setCustomValidity("");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameInput.value.trim();
      var phone = phoneInput.value.trim();
      var digits = phone.replace(/\D/g, "");
      nameInput.setCustomValidity(name ? "" : "Please enter your name.");
      phoneInput.setCustomValidity(digits.length >= 7 ? "" : "Please enter a phone number.");
      if (!form.reportValidity()) return;
      if (form.elements._honey.value) {
        showThanks(form);
        return;
      }
      var button = form.querySelector('button[type="submit"]');
      var status = form.querySelector(".pba-chat-form-status");
      button.disabled = true;
      status.textContent = "";
      var payload = {
        _subject: "New website chat lead",
        _template: "table",
        _captcha: "true",
        _next: "https://pbatile.com/thank-you/",
        name: name,
        phone: phone,
        message: form.elements.message.value.trim()
      };
      root
        .fetch("https://formsubmit.co/ajax/pavzinfo@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        })
        .then(function (res) {
          return res.json().then(function (data) {
            if (!res.ok || String(data && data.success) !== "true") {
              throw new Error("send failed");
            }
            showThanks(form);
          });
        })
        .catch(function () {
          button.disabled = false;
          status.textContent = "We could not send that. Please call or text 561-632-7480.";
        });
    });
    return form;
  }

  function showThanks(form) {
    var thanks = el("p", "pba-chat-thanks", THANKS);
    thanks.setAttribute("role", "status");
    form.replaceWith(thanks);
    announce(THANKS);
    scrollToNode(thanks);
  }

  function renderGreeting() {
    appendBot(GREETING);
    var quick = el("div", "pba-chat-quick");
    quick.setAttribute("role", "group");
    quick.setAttribute("aria-label", "Common questions");
    for (var i = 0; i < QUICK.length; i++) {
      (function (item) {
        var btn = el("button", "pba-chat-chip", item.label);
        btn.type = "button";
        btn.addEventListener("click", function () {
          askById(item.id);
        });
        quick.appendChild(btn);
      })(QUICK[i]);
    }
    log.appendChild(quick);
  }

  function focusables() {
    var sel =
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"])';
    return Array.prototype.filter.call(rootEl.querySelectorAll(sel), function (node) {
      return !node.closest("[hidden]");
    });
  }

  function onKey(e) {
    if (!panel || panel.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closePanel();
      return;
    }
    if (e.key !== "Tab") return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  var rootEl;

  function openPanel() {
    var first = !started;
    if (!started) {
      started = true;
      renderGreeting();
      log.scrollTop = 0;
    }
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", "Close chat");
    launcher.innerHTML = CLOSE_ICON;
    if (first) announce(GREETING);
    panel.focus();
  }

  function closePanel() {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", "Open chat");
    launcher.innerHTML = CHAT_ICON;
    launcher.focus();
  }

  var CHAT_ICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5 4.5h14A2.5 2.5 0 0 1 21.5 7v7.2a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.1a.8.8 0 0 1-1.3-.6V16.7H5A2.5 2.5 0 0 1 2.5 14.2V7A2.5 2.5 0 0 1 5 4.5z"/></svg>';

  var CLOSE_ICON =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.2 5.1 5.1 6.2 10.9 12l-5.8 5.8 1.1 1.1L12 13.1l5.8 5.8 1.1-1.1L13.1 12l5.8-5.8-1.1-1.1L12 10.9z"/></svg>';

  function build() {
    if (doc.getElementById("pba-chat")) return;
    rootEl = el("div", "pba-chat");
    rootEl.id = "pba-chat";

    panel = el("div", "pba-chat-panel");
    panel.id = "pba-chat-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "pba-chat-title");
    panel.tabIndex = -1;

    var header = el("div", "pba-chat-header");
    var titles = el("div");
    titles.appendChild(el("span", "pba-chat-kicker", "Chat"));
    var title = el("h2", null, "PBA Tile & Marble");
    title.id = "pba-chat-title";
    titles.appendChild(title);
    header.appendChild(titles);
    var closeBtn = el("button", "pba-chat-close");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close chat");
    closeBtn.innerHTML = CLOSE_ICON;
    closeBtn.addEventListener("click", closePanel);
    header.appendChild(closeBtn);

    log = el("div", "pba-chat-log");
    log.id = "pba-chat-log";

    var contact = el("div", "pba-chat-contact");
    contact.setAttribute("role", "group");
    contact.setAttribute("aria-label", "Contact PBA Tile & Marble");
    var actions = actionButtons();
    for (var i = 0; i < actions.length; i++) {
      var link = el("a", null, actions[i].label);
      link.href = actions[i].href;
      link.setAttribute("aria-label", actions[i].aria);
      if (actions[i].external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      contact.appendChild(link);
    }

    var composer = el("form", "pba-chat-composer");
    input = el("input");
    input.id = "pba-chat-input";
    input.type = "text";
    input.maxLength = 500;
    input.autocomplete = "off";
    input.placeholder = "Ask about tile work";
    input.setAttribute("aria-label", "Ask a question");
    var send = el("button", null, "Send");
    send.type = "submit";
    send.setAttribute("aria-label", "Send question");
    composer.appendChild(input);
    composer.appendChild(send);
    composer.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = input.value.trim();
      if (!value) return;
      input.value = "";
      askText(value);
      input.focus();
    });

    panel.appendChild(header);
    panel.appendChild(log);
    panel.appendChild(contact);
    panel.appendChild(composer);

    launcher = el("button", "pba-chat-launcher");
    launcher.type = "button";
    launcher.setAttribute("aria-controls", "pba-chat-panel");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.setAttribute("aria-label", "Open chat");
    launcher.innerHTML = CHAT_ICON;
    launcher.addEventListener("click", function () {
      if (panel.hidden) openPanel();
      else closePanel();
    });

    live = el("div", "pba-chat-sr");
    live.id = "pba-chat-live";
    live.setAttribute("aria-live", "polite");
    live.setAttribute("aria-atomic", "true");

    rootEl.appendChild(panel);
    rootEl.appendChild(launcher);
    rootEl.appendChild(live);
    doc.body.appendChild(rootEl);
    doc.addEventListener("keydown", onKey);
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})(typeof window !== "undefined" ? window : globalThis);
