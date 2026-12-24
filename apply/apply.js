(function () {
  var STORAGE_KEY = "pba-apply-lang";
  var copy = {
    en: {
      htmlLang: "en",
      title: "Work With Us | PBA Tile & Marble",
      description: "Share your work interest with PBA Tile & Marble in Palm Beach County. Tile installers, helpers, demolition, and grout or tile repair. Call or text 561-632-7480.",
      crumbHome: "Home",
      crumbHere: "Work With Us",
      langGroup: "Language",
      kicker: "Careers",
      heading: "Work With PBA Tile & Marble",
      intro: "PBA Tile & Marble is a local tile installer serving Palm Beach County. If you are interested in tile installation, helper work, demolition, or grout and tile repair, send this form. It is an expression of interest only. It is not a job offer or a promise of work.",
      introNote: "Applications are emailed to PBA Tile & Marble. You can also call or text 561-632-7480.",
      sideKicker: "Palm Beach County",
      sideTitle: "A clear way to introduce your work",
      sideBody: "Tell us the work you can do, when you can start, and how to reach you. We review each form and follow up when there is a fit.",
      sideItem1: "Tile installation, helper work, demolition, and repair",
      sideItem2: "Jobs across Palm Beach County",
      sideItem3: "Call or text 561-632-7480",
      formKicker: "Work interest form",
      formTitle: "Share your experience",
      formLead: "Required fields are marked. References are optional.",
      contactTitle: "Contact information",
      fullName: "Full name",
      phone: "Phone number",
      email: "Email address (optional)",
      cityZip: "City / ZIP code",
      reach: "Best way and time to reach you",
      reachPh: "Call or text, mornings, after 4 PM…",
      workTitle: "Work interested in",
      workLegend: "Select all that apply",
      workInstaller: "Tile installer",
      workHelper: "Tile helper / laborer",
      workDemo: "Demolition",
      workRepair: "Grout / tile repair",
      workOther: "Other",
      workOtherSpecify: "Please specify",
      workTypeLegend: "How are you looking to work? (Optional)",
      workTypeHelper: "Helper / hourly or day-rate worker",
      workTypeSub: "Independent subcontractor (own tools / crew)",
      pay: "Pay expectation (optional)",
      payPh: "Hourly, per-day, or per-sq-ft rate",
      startDate: "Earliest available start date",
      expTitle: "Experience and skills",
      yearsLegend: "Years of tile or construction experience",
      yearsNew: "New to the trade",
      yearsUnder2: "Under 2 years",
      years2to5: "2–5 years",
      yearsOver5: "Over 5 years",
      expDesc: "Brief description of experience and tile work you can do independently",
      languages: "Languages spoken (optional)",
      training: "Relevant training or certifications (optional)",
      skillsLegend: "Skills",
      skillLayout: "Layout / measuring",
      skillCutting: "Tile cutting",
      skillShower: "Shower installation",
      skillCement: "Cement board / shower prep",
      skillLarge: "Large-format tile / slabs",
      skillFloor: "Floor installation",
      skillGrout: "Grouting / caulking",
      skillDemo: "Demolition / site prep",
      otherSkills: "Other relevant skills (optional)",
      availTitle: "Availability and readiness",
      daysLegend: "Days available",
      dayMon: "Monday",
      dayTue: "Tuesday",
      dayWed: "Wednesday",
      dayThu: "Thursday",
      dayFri: "Friday",
      daySat: "Saturday",
      transportLegend: "Do you have your own reliable transportation?",
      licenseLegend: "Do you have a valid driver's license?",
      toolsLegend: "Own basic work tools",
      yes: "Yes",
      no: "No",
      travel: "Areas you can travel to",
      travelPh: "Palm Beach County",
      schedule: "Schedule limits or notes (optional)",
      refsSummary: "Add references (optional)",
      ref1: "Reference 1",
      ref2: "Reference 2",
      refName: "Name",
      refPhone: "Phone",
      refRel: "Relationship",
      ackTitle: "Applicant acknowledgment",
      ackBody: "I confirm that the information in this form is accurate. I understand this form is an expression of interest only and is not a job offer or a promise of work. I authorize PBA Tile & Marble to contact the references listed above.",
      ackCheck: "I have read and agree to this acknowledgment.",
      signature: "Applicant signature (type your full name)",
      signatureDate: "Signature date",
      submit: "Send work interest form",
      formPhotos: "You can also text 2–3 photos of recent tile work to 561-632-7480.",
      formNote: "This form emails PBA Tile & Marble. Call or text 561-632-7480 if you prefer to talk. Phone and text hours are Monday through Friday, 9:00 AM to 4:30 PM.",
      thanksTitle: "Application received",
      thanksBody: "Thank you. Your work interest form was emailed to PBA Tile & Marble. We will review it and follow up if there is a fit.",
      thanksPhotos: "You can also text 2–3 photos of recent tile work to 561-632-7480.",
      thanksHome: "Back to home",
      callBtn: "Call 561-632-7480",
      textBtn: "Text 561-632-7480",
      errName: "Enter your full name.",
      errPhone: "Enter your phone number.",
      errEmail: "Enter a valid email address.",
      errAck: "Please confirm the acknowledgment.",
      errSignature: "Type your full name as your signature.",
      errWorkOther: "Please specify the other work you are interested in.",
      errGeneric: "Check this field."
    },
    es: {
      htmlLang: "es",
      title: "Trabaje con nosotros | PBA Tile & Marble",
      description: "Comparta su interés de trabajo con PBA Tile & Marble en el condado de Palm Beach. Instaladores de tile, ayudantes, demolición y reparación de grout o tile. Llame o envíe un texto al 561-632-7480.",
      crumbHome: "Inicio",
      crumbHere: "Trabaje con nosotros",
      langGroup: "Idioma",
      kicker: "Empleo",
      heading: "Trabaje con PBA Tile & Marble",
      intro: "PBA Tile & Marble es un instalador local de tile que sirve al condado de Palm Beach. Si le interesa la instalación de losa / tile, el trabajo de ayudante, la demolición o la reparación de grout y tile, envíe este formulario. Es solo una expresión de interés. No es una oferta de empleo ni una promesa de trabajo.",
      introNote: "Las solicitudes se envían por correo a PBA Tile & Marble. También puede llamar o enviar un texto al 561-632-7480.",
      sideKicker: "Condado de Palm Beach",
      sideTitle: "Una forma clara de presentar su trabajo",
      sideBody: "Díganos el trabajo que puede hacer, cuándo puede empezar y cómo comunicarnos con usted. Revisamos cada formulario y damos seguimiento cuando hay una buena coincidencia.",
      sideItem1: "Instalación de losa / tile, trabajo de ayudante, demolición y reparación",
      sideItem2: "Trabajos en todo el condado de Palm Beach",
      sideItem3: "Llame o envíe un texto al 561-632-7480",
      formKicker: "Formulario de interés de trabajo",
      formTitle: "Comparta su experiencia",
      formLead: "Los campos obligatorios están marcados. Las referencias son opcionales.",
      contactTitle: "Información de contacto",
      fullName: "Nombre completo",
      phone: "Número de teléfono",
      email: "Correo electrónico (opcional)",
      cityZip: "Ciudad / código postal",
      reach: "Mejor forma y hora para comunicarnos con usted",
      reachPh: "Llamada o texto, por la mañana, después de las 4 PM…",
      workTitle: "Trabajo de interés",
      workLegend: "Seleccione todas las que correspondan",
      workInstaller: "Instalador de tile",
      workHelper: "Ayudante de tile / labor",
      workDemo: "Demolición",
      workRepair: "Reparación de grout y tile",
      workOther: "Otro",
      workOtherSpecify: "Por favor especifique",
      workTypeLegend: "¿Cómo busca trabajar? (Opcional)",
      workTypeHelper: "Ayudante / trabajador por hora o por día",
      workTypeSub: "Subcontratista independiente (herramientas propias / equipo)",
      pay: "Expectativa de pago (opcional)",
      payPh: "Tarifa por hora, por día o por pie cuadrado",
      startDate: "Fecha más temprana disponible para empezar",
      expTitle: "Experiencia y habilidades",
      yearsLegend: "Años de experiencia en tile o construcción",
      yearsNew: "Nuevo en el oficio",
      yearsUnder2: "Menos de 2 años",
      years2to5: "2–5 años",
      yearsOver5: "Más de 5 años",
      expDesc: "Breve descripción de su experiencia y del trabajo de tile que puede hacer de forma independiente",
      languages: "Idiomas que habla (opcional)",
      training: "Capacitación o certificaciones relevantes (opcional)",
      skillsLegend: "Habilidades",
      skillLayout: "Trazado / medición",
      skillCutting: "Corte de tile",
      skillShower: "Instalación de duchas",
      skillCement: "Panel de cemento / preparación de ducha",
      skillLarge: "Losa / tile de gran formato / slabs",
      skillFloor: "Instalación de pisos",
      skillGrout: "Grout y caulking",
      skillDemo: "Demolición / preparación del sitio",
      otherSkills: "Otras habilidades relevantes (opcional)",
      availTitle: "Disponibilidad y preparación",
      daysLegend: "Días disponibles",
      dayMon: "Lunes",
      dayTue: "Martes",
      dayWed: "Miércoles",
      dayThu: "Jueves",
      dayFri: "Viernes",
      daySat: "Sábado",
      transportLegend: "¿Tiene transporte propio y confiable?",
      licenseLegend: "¿Tiene licencia de conducir válida?",
      toolsLegend: "Herramientas básicas de trabajo propias",
      yes: "Sí",
      no: "No",
      travel: "Áreas a las que puede viajar",
      travelPh: "Condado de Palm Beach",
      schedule: "Límites de horario o notas (opcional)",
      refsSummary: "Agregar referencias (opcional)",
      ref1: "Referencia 1",
      ref2: "Referencia 2",
      refName: "Nombre",
      refPhone: "Teléfono",
      refRel: "Relación",
      ackTitle: "Reconocimiento del solicitante",
      ackBody: "Confirmo que la información de este formulario es correcta. Entiendo que este formulario es solo una expresión de interés y no es una oferta de empleo ni una promesa de trabajo. Autorizo a PBA Tile & Marble a comunicarse con las referencias indicadas arriba.",
      ackCheck: "He leído y acepto este reconocimiento.",
      signature: "Firma del solicitante (escriba su nombre completo)",
      signatureDate: "Fecha de la firma",
      submit: "Enviar formulario de interés",
      formPhotos: "También puede enviar por texto 2 o 3 fotos recientes de trabajos de tile al 561-632-7480.",
      formNote: "Este formulario envía un correo a PBA Tile & Marble. Llame o envíe un texto al 561-632-7480 si prefiere hablar. El horario de llamadas y textos es de lunes a viernes, de 9:00 AM a 4:30 PM.",
      thanksTitle: "Solicitud recibida",
      thanksBody: "Gracias. Su formulario de interés de trabajo se envió por correo a PBA Tile & Marble. Lo revisaremos y nos comunicaremos si hay una coincidencia.",
      thanksPhotos: "También puede enviar por texto 2 o 3 fotos recientes de trabajos de tile al 561-632-7480.",
      thanksHome: "Volver al inicio",
      callBtn: "Llamar 561-632-7480",
      textBtn: "Enviar texto 561-632-7480",
      errName: "Escriba su nombre completo.",
      errPhone: "Escriba su número de teléfono.",
      errEmail: "Escriba un correo electrónico válido.",
      errAck: "Confirme el reconocimiento.",
      errSignature: "Escriba su nombre completo como firma.",
      errWorkOther: "Especifique el otro trabajo de su interés.",
      errGeneric: "Revise este campo."
    }
  };

  var currentLang = "en";

  function dict() {
    return copy[currentLang] || copy.en;
  }

  function t(key) {
    return dict()[key] || copy.en[key] || "";
  }

  function storedLang() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      if (value === "es" || value === "en") return value;
    } catch (err) {}
    return "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {}
  }

  function applyLanguage(lang) {
    currentLang = lang === "es" ? "es" : "en";
    saveLang(currentLang);
    document.documentElement.lang = t("htmlLang");
    document.title = t("title");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    var langField = document.getElementById("form-language");
    if (langField) langField.value = currentLang === "es" ? "Spanish" : "English";

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === currentLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    var form = document.getElementById("apply-form");
    if (form) {
      Array.prototype.forEach.call(form.elements, function (el) {
        if (el.getAttribute && el.getAttribute("aria-invalid") === "true") showError(el);
      });
    }
  }

  function localToday() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function otherWorkChecked() {
    var other = document.getElementById("work-other");
    return other && other.checked;
  }

  function syncOtherWork() {
    var wrap = document.getElementById("work-other-wrap");
    var input = document.getElementById("work-other-specify");
    if (!wrap || !input) return;
    var show = otherWorkChecked();
    wrap.hidden = !show;
    input.required = show;
    if (!show) {
      input.value = "";
      input.setCustomValidity("");
      showError(input);
    }
  }

  function messageFor(input) {
    if (input.validity.valid) return "";
    if (input.name === "Full Name") return t("errName");
    if (input.name === "Phone Number") return t("errPhone");
    if (input.name === "Email Address") return t("errEmail");
    if (input.name === "Acknowledgment") return t("errAck");
    if (input.name === "Applicant Signature") return t("errSignature");
    if (input.name === "Other Work Specified") return t("errWorkOther");
    return t("errGeneric");
  }

  function showError(input) {
    var errorId = input.getAttribute("data-error");
    if (!errorId) return;
    var error = document.getElementById(errorId);
    if (!error) return;
    var message = messageFor(input);
    error.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function checkTrim(input) {
    if (input.name === "Full Name" && input.value.trim() === "") input.setCustomValidity(t("errName"));
    else if (input.name === "Phone Number" && input.value.trim() === "") input.setCustomValidity(t("errPhone"));
    else if (input.name === "Applicant Signature" && input.value.trim() === "") input.setCustomValidity(t("errSignature"));
    else if (input.name === "Other Work Specified") {
      if (otherWorkChecked() && input.value.trim() === "") input.setCustomValidity(t("errWorkOther"));
      else input.setCustomValidity("");
    } else if (input.name === "Full Name" || input.name === "Phone Number" || input.name === "Applicant Signature") {
      input.setCustomValidity("");
    }
  }

  function showSubmitted() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("submitted") !== "1") return;
    var thanks = document.getElementById("apply-thanks");
    var formSection = document.getElementById("apply-form-section");
    if (thanks) thanks.hidden = false;
    if (formSection) formSection.hidden = true;
    document.body.classList.add("apply-submitted");
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(storedLang());
    showSubmitted();

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    var dateField = document.getElementById("signature-date");
    if (dateField && !dateField.value) dateField.value = localToday();

    var other = document.getElementById("work-other");
    if (other) other.addEventListener("change", syncOtherWork);
    syncOtherWork();

    var form = document.getElementById("apply-form");
    if (!form) return;
    form.setAttribute("novalidate", "novalidate");

    form.addEventListener("input", function (event) {
      var input = event.target;
      if (!input.willValidate || input.getAttribute("aria-invalid") !== "true") return;
      checkTrim(input);
      showError(input);
    });

    form.addEventListener("change", function (event) {
      var input = event.target;
      if (!input.willValidate) return;
      checkTrim(input);
      showError(input);
    });

    form.addEventListener("submit", function (event) {
      var firstInvalid = null;
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.willValidate || !el.hasAttribute("data-error")) return;
        checkTrim(el);
        showError(el);
        if (!el.validity.valid && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        event.preventDefault();
        firstInvalid.focus();
      }
    });
  });
})();
