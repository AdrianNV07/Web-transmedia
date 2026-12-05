const START_GINI = 0.40;
const MIN_GINI = 0.14;
const MAX_GINI = 0.70;
const ARTICLE_URL = "https://telegra.ph/EL-COEFICIENTE-DE-GINI-QU%C3%89-MIDE-Y-QU%C3%89-DEJA-FUERA-12-04";
const REEL_URL = "https://www.instagram.com/p/DgjXxY7DeWt/?bqrl=ZXR5ajk3";

const decisions = [
  {
    title: "El presupuesto del primer año",
    context: "Tienes un superávit pequeño. La mitad del país vive con menos del 7% del ingreso. ¿En qué gastas?",
    options: [
      {
        label: "Transferencias condicionadas a las familias más pobres",
        effect: -0.02,
        feedback: "La ayuda llega directamente a los hogares con menos recursos. En Brasil, Bolsa Família se ha estudiado como una política asociada con mejoras en los ingresos de hogares beneficiarios y con una reducción de la desigualdad."
      },
      {
        label: "Subsidio general a la gasolina y la electricidad",
        effect: 0.01,
        feedback: "El beneficio depende del consumo, así que los hogares que consumen más pueden recibir más apoyo. En Ecuador, las reformas a los subsidios de combustibles han generado protestas y debates sobre cómo proteger a los hogares de menores ingresos."
      },
      {
        label: "Recorte del gasto para equilibrar cuentas",
        effect: 0.02,
        feedback: "Los recortes pueden afectar servicios de los que dependen muchas familias. La experiencia de los ajustes fiscales en distintos países muestra la importancia de proteger el acceso a salud, educación y apoyos sociales."
      }
    ]
  },
  {
    title: "La escuela rural",
    context: "En las zonas rurales, la mitad de los niños no termina la secundaria. La ciudad tiene escuelas decentes; el campo, no.",
    options: [
      {
        label: "Invertir en escuelas rurales y transporte escolar",
        effect: -0.01,
        feedback: "La educación y el transporte acercan a estudiantes rurales a más oportunidades, aunque sus efectos tardan en aparecer. En Brasil, programas de transporte escolar buscan facilitar el acceso de estudiantes de zonas rurales a la escuela."
      },
      {
        label: "Ofrecer vales para escuelas privadas",
        effect: 0.01,
        feedback: "El efecto de los vales depende de las reglas y de las escuelas disponibles. En Chile, estudios sobre el sistema de vouchers han documentado debates y evidencia sobre la segmentación entre escuelas según el nivel socioeconómico."
      },
      {
        label: "No hacer nada este año",
        effect: 0,
        feedback: "Mantener las políticas actuales conserva las condiciones y oportunidades existentes. En países con brechas educativas persistentes, la falta de medidas para atenderlas puede dejar sin cambios las diferencias de acceso."
      }
    ]
  },
  {
    title: "La informalidad",
    context: "El 60% de los trabajadores no tiene contrato ni seguridad social. No cotizan, no tienen pensión, no tienen seguro de salud.",
    options: [
      {
        label: "Formalizar con incentivos a las pequeñas empresas",
        effect: -0.02,
        feedback: "La formalización puede ampliar el acceso a derechos laborales y protección social. En Brasil, el programa Simples Nacional simplificó obligaciones para pequeñas empresas y se estudió por su relación con la formalización."
      },
      {
        label: "Flexibilizar el despido para atraer inversión",
        effect: 0.02,
        feedback: "Las reglas laborales influyen en la estabilidad del empleo y del ingreso. Las reformas laborales de España han sido objeto de debate y evaluación por sus efectos en los contratos y el mercado de trabajo."
      },
      {
        label: "Dejar que el mercado lo resuelva",
        effect: 0.01,
        feedback: "Sin cambios en las reglas y los incentivos, la informalidad puede persistir. En América Latina, la OIT ha documentado que una parte importante de las personas trabajadoras se desempeña en empleos informales."
      }
    ]
  },
  {
    title: "El impuesto a las grandes fortunas",
    context: "El 1% más rico concentra más de la mitad de la riqueza del país. Te proponen crear un impuesto anual a los patrimonios altos.",
    options: [
      {
        label: "Crear el impuesto y destinarlo a salud y educación",
        effect: -0.02,
        feedback: "Un impuesto progresivo vincula la contribución con la capacidad económica y puede financiar servicios públicos. Noruega aplica un impuesto sobre el patrimonio neto como parte de su sistema tributario."
      },
      {
        label: "Reducir impuestos a las personas más ricas para incentivar la inversión",
        effect: 0.02,
        feedback: "Reducir impuestos a quienes tienen mayores ingresos modifica cómo se distribuye la carga tributaria. La experiencia de distintos países muestra que los resultados sobre inversión y crecimiento dependen del diseño y el contexto."
      },
      {
        label: "Mantener el sistema actual",
        effect: 0,
        feedback: "Mantener el esquema actual conserva las reglas tributarias y de gasto vigentes. En países de la OCDE, los informes comparativos muestran que los impuestos y las transferencias pueden cambiar la distribución del ingreso."
      }
    ]
  },
  {
    title: "La crisis energética",
    context: "Sube el precio internacional del combustible. La gente protesta. Tienes que decidir cómo subsidiar.",
    options: [
      {
        label: "Subsidio focalizado solo a hogares de bajos ingresos",
        effect: -0.01,
        feedback: "La ayuda se dirige a hogares que cumplen criterios de elegibilidad. En Indonesia, reformas a los subsidios energéticos se acompañaron de transferencias para apoyar a hogares vulnerables."
      },
      {
        label: "Mantener el precio igual para todas las personas",
        effect: 0.01,
        feedback: "El apoyo general se distribuye según el consumo, no según el ingreso. En distintos países, las evaluaciones de subsidios a combustibles han señalado que los hogares de mayores ingresos pueden captar una parte importante del beneficio."
      },
      {
        label: "Quitar el subsidio de golpe",
        effect: 0.02,
        feedback: "Un aumento de precios sin medidas de apoyo puede presionar el presupuesto familiar. Las reformas de subsidios a combustibles en Ecuador y Nigeria han enfrentado protestas y debates sobre compensaciones."
      }
    ]
  },
  {
    title: "La carretera y el internet",
    context: "Hay un presupuesto de infraestructura. Puedes conectarlo a la capital o llevar caminos y fibra óptica a las zonas rurales.",
    options: [
      {
        label: "Llevar caminos, electricidad e internet al campo",
        effect: -0.02,
        feedback: "La infraestructura conecta a las comunidades rurales con servicios y mercados. En Perú, programas de caminos rurales han buscado mejorar la conexión de comunidades con mercados y servicios públicos."
      },
      {
        label: "Ampliar la autopista de la capital",
        effect: 0.01,
        feedback: "La inversión se concentra en las zonas conectadas por esa vía. En muchos países, los planes de transporte urbano y carretero se evalúan por cómo distribuyen el acceso a empleos y servicios entre territorios."
      },
      {
        label: "Repartir el presupuesto en partes iguales sin criterio",
        effect: 0,
        feedback: "Repartir recursos sin considerar necesidades puede dejar brechas territoriales sin atender. Las políticas de inversión regional de la Unión Europea, por ejemplo, usan criterios territoriales para orientar fondos."
      }
    ]
  },
  {
    title: "La salud",
    context: "El sistema de salud es mixto: quien puede pagar tiene clínica privada; quien no, espera meses en el hospital público.",
    options: [
      {
        label: "Cobertura universal con financiamiento progresivo",
        effect: -0.02,
        feedback: "El financiamiento compartido permite organizar el acceso a servicios de salud. El Servicio Nacional de Salud del Reino Unido es un ejemplo de cobertura financiada principalmente con recursos públicos."
      },
      {
        label: "Privatizar y que cada persona pague su seguro",
        effect: 0.02,
        feedback: "Con seguros individuales, los costos y el acceso pueden depender de los recursos y las condiciones de cada persona. En Estados Unidos, los debates sobre cobertura y gasto de bolsillo muestran estos retos."
      },
      {
        label: "Mantener el sistema mixto actual",
        effect: 0,
        feedback: "Un sistema mixto combina servicios públicos y privados, con distintas formas de acceso y financiamiento. En muchos países de América Latina conviven ambos tipos de servicio."
      }
    ]
  }
];

const worldCountries = [
  { name: "Albania", gini: 0.294, year: 2020 },
  { name: "Armenia", gini: 0.274, year: 2024 },
  { name: "Australia", gini: 0.338, year: 2020 },
  { name: "Austria", gini: 0.312, year: 2023 },
  { name: "Bangladés", gini: 0.309, year: 2022 },
  { name: "Bielorrusia", gini: 0.244, year: 2020 },
  { name: "Bélgica", gini: 0.268, year: 2023 },
  { name: "Benín", gini: 0.344, year: 2021 },
  { name: "Bután", gini: 0.285, year: 2022 },
  { name: "Bolivia", gini: 0.409, year: 2024 },
  { name: "Bosnia y Herzegovina", gini: 0.303, year: 2021 },
  { name: "Brasil", gini: 0.503, year: 2024 },
  { name: "Bulgaria", gini: 0.395, year: 2023 },
  { name: "Burkina Faso", gini: 0.374, year: 2021 },
  { name: "Burundi", gini: 0.375, year: 2020 },
  { name: "Camerún", gini: 0.422, year: 2021 },
  { name: "Canadá", gini: 0.315, year: 2022 },
  { name: "República Centroafricana", gini: 0.43, year: 2021 },
  { name: "Chad", gini: 0.374, year: 2022 },
  { name: "Chile", gini: 0.43, year: 2024 },
  { name: "China", gini: 0.36, year: 2022 },
  { name: "Colombia", gini: 0.544, year: 2024 },
  { name: "Comoras", gini: 0.303, year: 2024 },
  { name: "Costa Rica", gini: 0.455, year: 2025 },
  { name: "Costa de Marfil", gini: 0.353, year: 2021 },
  { name: "Croacia", gini: 0.301, year: 2023 },
  { name: "Chipre", gini: 0.318, year: 2023 },
  { name: "Chequia", gini: 0.257, year: 2023 },
  { name: "República Democrática del Congo", gini: 0.447, year: 2020 },
  { name: "Dinamarca", gini: 0.299, year: 2023 },
  { name: "República Dominicana", gini: 0.39, year: 2024 },
  { name: "Ecuador", gini: 0.459, year: 2025 },
  { name: "Egipto", gini: 0.285, year: 2021 },
  { name: "El Salvador", gini: 0.398, year: 2023 },
  { name: "Guinea Ecuatorial", gini: 0.385, year: 2022 },
  { name: "Estonia", gini: 0.307, year: 2023 },
  { name: "Etiopía", gini: 0.311, year: 2021 },
  { name: "Finlandia", gini: 0.274, year: 2023 },
  { name: "Francia", gini: 0.318, year: 2023 },
  { name: "Gambia", gini: 0.388, year: 2020 },
  { name: "Georgia", gini: 0.339, year: 2024 },
  { name: "Alemania", gini: 0.337, year: 2022 },
  { name: "Grecia", gini: 0.334, year: 2023 },
  { name: "Guatemala", gini: 0.452, year: 2023 },
  { name: "Guinea-Bisáu", gini: 0.334, year: 2021 },
  { name: "Honduras", gini: 0.457, year: 2024 },
  { name: "India", gini: 0.23, year: 2023 },
  { name: "Indonesia", gini: 0.344, year: 2025 },
  { name: "Irán", gini: 0.359, year: 2023 },
  { name: "Irak", gini: 0.298, year: 2023 },
  { name: "Irlanda", gini: 0.29, year: 2023 },
  { name: "Israel", gini: 0.383, year: 2022 },
  { name: "Italia", gini: 0.343, year: 2023 },
  { name: "Jamaica", gini: 0.399, year: 2021 },
  { name: "Japón", gini: 0.323, year: 2020 },
  { name: "Kazajistán", gini: 0.292, year: 2021 },
  { name: "Kenia", gini: 0.385, year: 2022 },
  { name: "Kiribati", gini: 0.247, year: 2023 },
  { name: "Kosovo", gini: 0.383, year: 2022 },
  { name: "Kirguistán", gini: 0.275, year: 2024 },
  { name: "Laos", gini: 0.347, year: 2024 },
  { name: "Letonia", gini: 0.34, year: 2023 },
  { name: "Líbano", gini: 0.355, year: 2022 },
  { name: "Lituania", gini: 0.36, year: 2023 },
  { name: "Luxemburgo", gini: 0.336, year: 2023 },
  { name: "Madagascar", gini: 0.368, year: 2021 },
  { name: "Malaysia", gini: 0.407, year: 2021 },
  { name: "Malí", gini: 0.357, year: 2021 },
  { name: "Malta", gini: 0.318, year: 2023 },
  { name: "México", gini: 0.426, year: 2024 },
  { name: "Moldavia", gini: 0.268, year: 2024 },
  { name: "Mongolia", gini: 0.314, year: 2022 },
  { name: "Montenegro", gini: 0.343, year: 2021 },
  { name: "Mozambique", gini: 0.496, year: 2022 },
  { name: "Nepal", gini: 0.3, year: 2022 },
  { name: "Países Bajos", gini: 0.257, year: 2021 },
  { name: "Níger", gini: 0.329, year: 2021 },
  { name: "Nigeria", gini: 0.339, year: 2022 },
  { name: "Noruega", gini: 0.265, year: 2023 },
  { name: "Pakistán", gini: 0.335, year: 2024 },
  { name: "Palestina", gini: 0.364, year: 2023 },
  { name: "Panama", gini: 0.497, year: 2024 },
  { name: "Paraguay", gini: 0.442, year: 2024 },
  { name: "Perú", gini: 0.401, year: 2024 },
  { name: "Filipinas", gini: 0.352, year: 2023 },
  { name: "Polonia", gini: 0.285, year: 2023 },
  { name: "Portugal", gini: 0.339, year: 2023 },
  { name: "Rumania", gini: 0.298, year: 2023 },
  { name: "Rusia", gini: 0.361, year: 2020 },
  { name: "Rwanda", gini: 0.394, year: 2023 },
  { name: "Senegal", gini: 0.362, year: 2021 },
  { name: "Serbia", gini: 0.328, year: 2023 },
  { name: "Eslovaquia", gini: 0.238, year: 2023 },
  { name: "Eslovenia", gini: 0.247, year: 2023 },
  { name: "Sudáfrica", gini: 0.541, year: 2022 },
  { name: "Corea del Sur", gini: 0.329, year: 2021 },
  { name: "España", gini: 0.334, year: 2023 },
  { name: "Surinam", gini: 0.392, year: 2022 },
  { name: "Suecia", gini: 0.293, year: 2023 },
  { name: "Suiza", gini: 0.335, year: 2023 },
  { name: "Siria", gini: 0.264, year: 2022 },
  { name: "Taiwan", gini: 0.316, year: 2021 },
  { name: "Tayikistán", gini: 0.361, year: 2024 },
  { name: "Tailandia", gini: 0.333, year: 2024 },
  { name: "Togo", gini: 0.379, year: 2021 },
  { name: "Tonga", gini: 0.271, year: 2021 },
  { name: "Túnez", gini: 0.337, year: 2021 },
  { name: "Turquía", gini: 0.437, year: 2023 },
  { name: "Uganda", gini: 0.382, year: 2023 },
  { name: "Ucrania", gini: 0.256, year: 2020 },
  { name: "Reino Unido", gini: 0.324, year: 2021 },
  { name: "Estados Unidos", gini: 0.418, year: 2024 },
  { name: "Uruguay", gini: 0.4, year: 2024 },
  { name: "Uzbekistán", gini: 0.327, year: 2025 },
  { name: "Vietnam", gini: 0.361, year: 2022 },
  { name: "Zambia", gini: 0.515, year: 2022 }
];

function getCountryRanking(value) {
  const rank = worldCountries.filter((country) => country.gini < value).length + 1;
  const rankingRows = [
    ...worldCountries.map((country) => ({ ...country, isPlayer: false })),
    { name: "Tu país", gini: value, year: null, isPlayer: true }
  ].sort((a, b) => a.gini - b.gini || Number(b.isPlayer) - Number(a.isPlayer) || a.name.localeCompare(b.name, "es"));
  const rankingList = rankingRows.map((country, index) => `
    <tr class="${country.isPlayer ? "current-player" : ""}">
      <td>${index + 1}</td>
      <td>${escapeHtml(country.name)}</td>
      <td>${formatGini(country.gini)}</td>
      <td>${country.year ?? "—"}</td>
    </tr>
  `).join("");
  return { rank, rankingList };
}

function shuffleOptions(options) {
  for (let index = options.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
  }
  return options;
}

const state = {
  screen: "start",
  presidentName: "",
  decisionIndex: 0,
  gini: START_GINI,
  previousGini: START_GINI,
  delta: 0,
  selectedIndex: null,
  finalValue: START_GINI
};

const app = document.querySelector("#app");
const giniValue = document.querySelector("#gini-value");
const meterFill = document.querySelector("#meter-fill");
const meterChange = document.querySelector("#meter-change");
const meterCurrentMarker = document.querySelector("#meter-current-marker");
const giniMeter = document.querySelector("#gini-meter");
const statusLabel = document.querySelector("#status-label");

function formatGini(value) {
  return value.toFixed(2).replace(".", ",");
}

function formatEffect(effect) {
  if (effect === 0) return "sin cambio · 0,00";
  const sign = effect > 0 ? "+" : "−";
  return `${sign}${Math.abs(effect).toFixed(2).replace(".", ",")} Gini`;
}

function effectDirection(effect) {
  if (effect < 0) return "down";
  if (effect > 0) return "up";
  return "neutral";
}

function clamp(value) {
  return Math.min(MAX_GINI, Math.max(MIN_GINI, Number(value.toFixed(2))));
}

function updateMeter() {
  const valuePercent = state.gini * 100;
  const basePercent = START_GINI * 100;
  const left = Math.min(valuePercent, basePercent);
  const width = Math.abs(valuePercent - basePercent);
  const direction = state.delta < 0 ? "down" : state.delta > 0 ? "up" : "neutral";
  const color = direction === "down" ? "var(--green)" : direction === "up" ? "var(--red)" : "var(--gray)";

  giniValue.textContent = formatGini(state.gini);
  meterFill.style.width = `${valuePercent}%`;
  meterFill.style.background = state.delta < 0 ? "var(--green)" : state.delta > 0 ? "var(--red)" : "var(--gray)";
  meterChange.style.left = `${left}%`;
  meterChange.style.width = `${width}%`;
  meterChange.style.background = color;
  meterCurrentMarker.style.left = `${valuePercent}%`;
  meterCurrentMarker.style.background = color;
  giniMeter.setAttribute(
    "aria-label",
    `Coeficiente de Gini actual: ${formatGini(state.gini)}. La escala va de 0 a 1. ${directionLabel(state.delta)}`
  );
}

function directionLabel(delta) {
  if (delta < 0) return "El Gini bajó respecto al paso anterior.";
  if (delta > 0) return "El Gini subió respecto al paso anterior.";
  return "El Gini no cambió respecto al paso anterior.";
}

function setStatus(label, active = true) {
  statusLabel.textContent = label;
  const dot = document.querySelector(".status-dot");
  dot.style.background = active ? "var(--green)" : "var(--yellow)";
  dot.style.boxShadow = active ? "0 0 0 4px rgba(48, 164, 108, 0.14)" : "0 0 0 4px rgba(245, 217, 10, 0.14)";
}

function render() {
  updateMeter();
  if (state.screen === "start") renderStart();
  if (state.screen === "decision") renderDecision();
  if (state.screen === "final") renderFinal();
  window.requestAnimationFrame(() => {
    app.focus({ preventScroll: true });
  });
}

function renderStart() {
  setStatus("SIMULACIÓN LISTA", false);
  app.innerHTML = `
    <section class="screen start-screen" aria-labelledby="start-title">
      <div class="hero-grid">
        <div class="hero-main">
          <p class="eyebrow">UN PRODUCTO TRANSMEDIA SOBRE DESIGUALDAD</p>
          <h1 class="hero-title" id="start-title">Fuiste elegido presidente.</h1>
          <p class="hero-copy">Ganaste las elecciones de un país cualquiera. El Gini de tu país es 0,40, cerca del promedio mundial. El coeficiente de Gini mide cómo se distribuye el ingreso: 0 representa igualdad total y 1, la concentración de todo el ingreso en una sola persona.</p>
          <div class="hero-actions">
            <label for="president-name">Tu nombre de presidente</label>
            <input id="president-name" name="president-name" type="text" minlength="2" maxlength="20" required autocomplete="name" aria-describedby="name-help" />
            <span id="name-help">De 2 a 20 caracteres: solo letras, números y espacios.</span>
            <button class="primary-button" type="button" data-action="start">Empezar <span aria-hidden="true">→</span></button>
          </div>
          <p class="transmedia-note">Este juego forma parte de un producto transmedia sobre desigualdad. <a href="${REEL_URL}" target="_blank" rel="noopener noreferrer">Ver la publicación de Instagram que originó este juego</a></p>
        </div>
        <aside class="hero-aside" aria-label="Instrucciones de la simulación">
          <p>Tomarás 7 decisiones. Cada una puede mover el Gini y, al final, verás el resultado. Esta es una simulación ilustrativa, no una predicción: la realidad es más lenta y compleja. Tus partidas se guardan en este dispositivo.</p>
          <span class="source-line">Fuente de las cifras: Our World in Data / Banco Mundial (2025).</span>
        </aside>
      </div>
      <div class="intro-stats" role="group" aria-label="Cifras de referencia">
        <div class="intro-stat">
          <span class="intro-stat-value high">0,54</span>
          <span class="intro-stat-label">Colombia · Sudáfrica</span>
        </div>
        <div class="intro-stat">
          <span class="intro-stat-value low">0,23</span>
          <span class="intro-stat-label">India</span>
        </div>
        <div class="intro-stat">
          <span class="intro-stat-value">7</span>
          <span class="intro-stat-label">decisiones por delante</span>
        </div>
      </div>
    </section>
  `;
  bindActions();
}

function renderDecision() {
  const decision = decisions[state.decisionIndex];
  const hasSelection = state.selectedIndex !== null;
  const selectedOption = hasSelection ? decision.options[state.selectedIndex] : null;
  const feedbackColor = selectedOption ? (selectedOption.effect < 0 ? "var(--green)" : selectedOption.effect > 0 ? "var(--red)" : "var(--gray)") : "var(--gray)";
  const feedbackLabel = selectedOption ? "MECANISMO DE LA DECISIÓN" : "";

  setStatus(`DECISIÓN ${state.decisionIndex + 1} DE 7`);
  app.innerHTML = `
    <section class="screen decision-screen" aria-labelledby="decision-title">
      <div class="decision-layout">
        <aside class="decision-rail">
          <span class="decision-count">Decisión ${state.decisionIndex + 1} de 7</span>
          <div class="decision-rail-line" aria-hidden="true"></div>
          <p class="decision-rail-note">Cada decisión tiene un efecto ilustrativo sobre la distribución del ingreso.</p>
        </aside>
        <div class="decision-content">
          <h1 class="decision-title" id="decision-title">${decision.title}</h1>
          <p class="decision-context">${decision.context}</p>
          <div class="options-list" role="group" aria-label="Opciones para ${decision.title}">
            ${decision.options.map((option, index) => `
              <button
                class="option-button ${state.selectedIndex === index ? "selected" : ""}"
                type="button"
                data-option-index="${index}"
                ${hasSelection ? "disabled" : ""}
                ${state.selectedIndex === index ? `style="--selected-color: ${feedbackColor}"` : ""}
              >
                <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
                <span class="option-copy">${option.label}</span>
              </button>
            `).join("")}
          </div>
          ${hasSelection ? `
            <div class="feedback-panel" style="--feedback-color: ${feedbackColor}" role="status" aria-live="polite">
              <div class="feedback-bar" aria-hidden="true"></div>
              <div>
                <p class="feedback-label">MECANISMO DE LA DECISIÓN</p>
                <p class="feedback-text">${selectedOption.feedback}</p>
              </div>
            </div>
            <div class="continue-row">
              <button class="primary-button continue-button" type="button" data-action="continue">${state.decisionIndex === decisions.length - 1 ? "Ver resultado" : "Continuar"} <span aria-hidden="true">→</span></button>
            </div>
          ` : ""}
        </div>
      </div>
    </section>
  `;
  bindActions();
}

function finalMessage() {
  const finalValue = formatGini(state.finalValue);
  if (state.finalValue < START_GINI) {
    return `Bajaste el Gini de 0,40 a ${finalValue}. Parece poco, pero en la realidad es mucho: Brasil tardó 35 años en bajar 0,10. La desigualdad se mueve lento y cada decisión cuenta.`;
  }
  if (state.finalValue > START_GINI) {
    return `El Gini subió de 0,40 a ${finalValue}. Las decisiones que parecían neutras o ‘para todos’ pueden ser regresivas. En la realidad, hay países que llevan décadas sin poder bajarlo.`;
  }
  return "El Gini quedó en 0,40. No cambió. Eso también es una decisión: el statu quo reproduce la desigualdad. En la realidad, no decidir también tiene consecuencias.";
}

function renderFinal() {
  const finalValue = formatGini(state.finalValue);
  const resultClass = state.finalValue < START_GINI ? "down" : state.finalValue > START_GINI ? "up" : "same";
  const currentClass = state.finalValue > START_GINI ? "up" : "";
  const ranking = getCountryRanking(state.finalValue);
  let records = [];
  try {
    const storedRecords = JSON.parse(localStorage.getItem("gini-games") || "[]");
    records = Array.isArray(storedRecords) ? storedRecords : [];
  } catch (error) {
    console.warn("No se pudieron leer las partidas guardadas en este dispositivo.", error);
  }
  const rankedRecords = records
    .map((record, index) => ({ ...record, _originalIndex: index }))
    .sort((a, b) => a.finalGini - b.finalGini || new Date(a.date) - new Date(b.date));
  const currentRecordIndex = records.findIndex((record) =>
    record.name === state.presidentName &&
    record.finalGini === state.finalValue &&
    record.date === state.currentGameDate
  );
  const playerPosition = currentRecordIndex === -1
    ? "sin registrar"
    : rankedRecords.findIndex((record) => record._originalIndex === currentRecordIndex) + 1;
  const leaderboardRows = rankedRecords.slice(0, 10).map((record, index) => `
    <tr class="${record._originalIndex === currentRecordIndex ? "current-player" : ""}">
      <td>${index + 1}</td>
      <td>${escapeHtml(record.name)}</td>
      <td>${formatGini(Number(record.finalGini))}</td>
      <td>${Number(record.difference) > 0 ? "+" : ""}${formatGini(Number(record.difference))}</td>
      <td>${new Date(record.date).toLocaleDateString("es-ES")}</td>
    </tr>
  `).join("");
  setStatus("SIMULACIÓN COMPLETADA", false);
  app.innerHTML = `
    <section class="screen final-screen" aria-labelledby="final-title">
      <div class="final-layout">
        <div class="final-main">
          <p class="eyebrow final-kicker">RESULTADO FINAL · 7 DE 7</p>
          <h1 class="final-title" id="final-title">Tu país<br />termina con</h1>
          <strong class="final-number ${resultClass}">${finalValue}</strong>
          <p class="final-copy">${finalMessage()}</p>
        </div>
        <aside class="final-rail" aria-label="Comparación de coeficientes de Gini">
          <div class="comparison-card">
            <div class="comparison-row current ${currentClass}">
              <span>Tu país</span>
              <strong>${finalValue}</strong>
            </div>
            <div class="comparison-row">
              <span>Colombia/Sudáfrica (inicio)</span>
              <strong>0,54</strong>
            </div>
            <div class="comparison-row reference">
              <span>India</span>
              <strong>0,23</strong>
            </div>
          </div>
        </aside>
      </div>
      <div class="final-detail">
        <p class="limit-note"><strong>Recordá:</strong> el Gini no mide pobreza ni dice cuánto gana cada persona. Mide cómo se reparte el ingreso.</p>
        <p class="final-source">Fuente de las cifras: Our World in Data / Banco Mundial (2025). Simulación ilustrativa: los efectos son ejemplos de mecanismos conocidos, no predicciones.</p>
        <section class="player-ranking" aria-labelledby="world-ranking-title">
          <h2 id="world-ranking-title">Ranking mundial</h2>
          <p>Tu país quedó en el puesto ${ranking.rank} de ${worldCountries.length} países.</p>
          <div style="overflow-x: auto;">
            <table>
              <thead>
                <tr>
                  <th scope="col">Puesto</th>
                  <th scope="col">País</th>
                  <th scope="col">Gini</th>
                  <th scope="col">Año del dato</th>
                </tr>
              </thead>
              <tbody>${ranking.rankingList}</tbody>
            </table>
          </div>
        </section>
        <section class="player-leaderboard" aria-labelledby="leaderboard-title">
          <h2 id="leaderboard-title">Tabla de presidentes</h2>
          <p>Tu posición: ${playerPosition} de ${records.length} partidas.</p>
          <div style="overflow-x: auto;">
            <table>
              <thead>
                <tr>
                  <th scope="col">Puesto</th>
                  <th scope="col">Nombre</th>
                  <th scope="col">Gini final</th>
                  <th scope="col">Diferencia</th>
                  <th scope="col">Fecha</th>
                </tr>
              </thead>
              <tbody>${leaderboardRows || '<tr><td colspan="5">Todavía no hay partidas guardadas.</td></tr>'}</tbody>
            </table>
          </div>
          <p>Esta tabla se guarda solo en este dispositivo.</p>
        </section>
        <div class="final-actions">
          <a class="primary-button" href="${ARTICLE_URL}">Leer el artículo: de dónde salen estos datos y qué no dicen <span aria-hidden="true">→</span></a>
          <button class="replay-button" type="button" data-action="restart">Volver a jugar</button>
        </div>
      </div>
      <div class="footer-note">
        <span>El Juego del Gini · una exploración sobre desigualdad</span>
        <a class="footer-link" href="${REEL_URL}" target="_blank" rel="noopener noreferrer">Ver la publicación de Instagram que originó este juego</a>
      </div>
    </section>
  `;
  bindActions();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function chooseOption(index) {
  if (state.selectedIndex !== null) return;
  const decision = decisions[state.decisionIndex];
  const option = decision.options[index];
  state.selectedIndex = index;
  state.previousGini = state.gini;
  state.delta = option.effect;
  state.gini = clamp(state.gini + option.effect);
  render();
}

function continueSimulation() {
  if (state.selectedIndex === null) return;
  if (state.decisionIndex === decisions.length - 1) {
    state.finalValue = state.gini;
    state.currentGameDate = new Date().toISOString();
    try {
      const records = JSON.parse(localStorage.getItem("gini-games") || "[]");
      records.push({
        name: state.presidentName,
        initialGini: START_GINI,
        finalGini: state.finalValue,
        difference: Number((state.finalValue - START_GINI).toFixed(2)),
        date: state.currentGameDate
      });
      localStorage.setItem("gini-games", JSON.stringify(records));
    } catch (error) {
      console.warn("No se pudo guardar la partida en este dispositivo.", error);
    }
    state.screen = "final";
    render();
    return;
  }
  state.decisionIndex += 1;
  state.selectedIndex = null;
  state.previousGini = state.gini;
  render();
}

function restart() {
  state.screen = "start";
  state.decisionIndex = 0;
  state.gini = START_GINI;
  state.previousGini = START_GINI;
  state.delta = 0;
  state.selectedIndex = null;
  state.finalValue = START_GINI;
  render();
}

function bindActions() {
  app.querySelectorAll("[data-option-index]").forEach((button) => {
    button.addEventListener("click", () => chooseOption(Number(button.dataset.optionIndex)));
  });
  app.querySelector("[data-action=\"start\"]")?.addEventListener("click", () => {
    const nameInput = app.querySelector("#president-name");
    const name = nameInput.value.trim();
    if (!/^[\p{L}\p{N} ]{2,20}$/u.test(name)) {
      nameInput.setCustomValidity("Usa entre 2 y 20 caracteres: solo letras, números y espacios.");
      nameInput.reportValidity();
      return;
    }
    nameInput.setCustomValidity("");
    state.presidentName = name;
    state.screen = "decision";
    state.decisionIndex = 0;
    decisions.forEach((decision) => shuffleOptions(decision.options));
    state.selectedIndex = null;
    state.previousGini = START_GINI;
    state.delta = 0;
    render();
  });
  app.querySelector("[data-action=\"continue\"]")?.addEventListener("click", continueSimulation);
  app.querySelector("[data-action=\"restart\"]")?.addEventListener("click", restart);
}

render();
