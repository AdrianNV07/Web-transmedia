const START_GINI = 0.54;
const MIN_GINI = 0.4;
const MAX_GINI = 0.68;
const ARTICLE_URL = "article.html";
const REEL_URL = "https://www.instagram.com/";

const decisions = [
  {
    title: "El presupuesto del primer año",
    context: "Tienes un superávit pequeño. La mitad del país vive con menos del 7% del ingreso. ¿En qué gastas?",
    options: [
      {
        label: "Transferencias condicionadas a las familias más pobres",
        effect: -0.02,
        feedback: "Llega directo al decil más pobre. Es la política con mayor efecto redistributivo documentado en América Latina."
      },
      {
        label: "Subsidio general a la gasolina y la electricidad",
        effect: 0.01,
        feedback: "El subsidio general beneficia más a quien más consume, que suele ser el quintil más rico. Es regresivo aunque suene ‘para todos’."
      },
      {
        label: "Recorte del gasto para equilibrar cuentas",
        effect: 0.02,
        feedback: "La austeridad golpea más a los hogares pobres que dependen de servicios públicos."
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
        feedback: "La educación es el canal más potente de movilidad, pero tarda una generación. Baja poco a corto plazo y mucho a largo."
      },
      {
        label: "Dar vouchers para escuelas privadas",
        effect: 0.01,
        feedback: "La evidencia muestra que los vouchers pueden segmentar y aumentar la brecha entre quienes pueden complementar el pago y quienes no."
      },
      {
        label: "No hacer nada este año",
        effect: 0,
        feedback: "El statu quo mantiene la desigualdad: no la empeora, pero tampoco la corrige."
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
        feedback: "La formalización da acceso a protección social y reduce la brecha entre trabajadores con y sin derechos."
      },
      {
        label: "Flexibilizar el despido para atraer inversión",
        effect: 0.02,
        feedback: "Sin protección, el ingreso del trabajador se vuelve más volátil y la brecha entre capital y trabajo crece."
      },
      {
        label: "Dejar que el mercado lo resuelva",
        effect: 0.01,
        feedback: "La informalidad se reproduce sola: sin intervención, el sector informal crece y concentra a los más pobres."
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
        feedback: "Los impuestos progresivos sobre patrimonio o rentas altas son la herramienta redistributiva más directa que existe."
      },
      {
        label: "Bajar impuestos a los ricos para incentivar la inversión",
        effect: 0.02,
        feedback: "La evidencia sobre el efecto derrame es débil: la mayor parte del beneficio se queda arriba y no llega a los hogares pobres."
      },
      {
        label: "Mantener el sistema actual",
        effect: 0,
        feedback: "El sistema actual ya es regresivo en muchos países de la región; mantenerlo reproduce la brecha."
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
        feedback: "Llega a quien lo necesita sin regalarle a quien no. Es la recomendación estándar de organismos fiscales."
      },
      {
        label: "Congelar el precio para todos",
        effect: 0.01,
        feedback: "El congelamiento general beneficia más al que más consume, que no es el pobre."
      },
      {
        label: "Quitar el subsidio de golpe",
        effect: 0.02,
        feedback: "El ‘gasolinazo’ sin compensación golpea el ingreso real de los pobres y puede disparar la desigualdad."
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
        feedback: "Conectar territorios aislados reduce la brecha urbano-rural, una de las dimensiones más fuertes del Gini en la región."
      },
      {
        label: "Ampliar la autopista de la capital",
        effect: 0.01,
        feedback: "Concentra la inversión donde ya hay más ingreso y actividad; puede aumentar la brecha territorial."
      },
      {
        label: "Repartir el presupuesto en partes iguales sin criterio",
        effect: 0,
        feedback: "Sin focalización, el gasto se dispersa y no corrige la desigualdad."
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
        feedback: "La salud universal reduce el gasto de bolsillo, que es el principal mecanismo por el que la enfermedad empobrece a los hogares."
      },
      {
        label: "Privatizar y que cada uno pague su seguro",
        effect: 0.02,
        feedback: "Sin pool de riesgo, el que nace enfermo o pobre paga más o no accede; la brecha de salud se vuelve brecha de ingreso."
      },
      {
        label: "Mantener el sistema mixto actual",
        effect: 0,
        feedback: "El sistema mixto reproduce la desigualdad de acceso, pero no la agrava en el corto plazo."
      }
    ]
  }
];

const state = {
  screen: "start",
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
          <h1 class="hero-title" id="start-title">Sos el presidente.<br />El país tiene un<br /><span class="accent">Gini de 0,54.</span></h1>
          <p class="hero-copy">El coeficiente de Gini mide cómo se reparte el ingreso: 0 es igualdad total, 1 es que uno se lleva todo. Colombia y Sudáfrica están en 0,54, los más desiguales del mundo. Eslovaquia está en 0,24.</p>
          <div class="hero-actions">
            <button class="primary-button" type="button" data-action="start">Empezar <span aria-hidden="true">→</span></button>
          </div>
          <p class="transmedia-note">Este juego forma parte de un producto transmedia sobre desigualdad. <a href="${REEL_URL}" target="_blank" rel="noopener noreferrer">Ver el reel que originó este juego</a></p>
        </div>
        <aside class="hero-aside" aria-label="Instrucciones de la simulación">
          <p>Vas a tomar 7 decisiones. Cada una mueve el Gini. Al final vas a ver cuánto pudiste bajarlo. Aviso: es una simulación ilustrativa, no una predicción. Los efectos están basados en mecanismos conocidos de desigualdad, pero la realidad es más lenta y más compleja.</p>
          <span class="source-line">Fuente de las cifras: Our World in Data / Banco Mundial (2025).</span>
        </aside>
      </div>
      <div class="intro-stats" role="group" aria-label="Cifras de referencia">
        <div class="intro-stat">
          <span class="intro-stat-value high">0,54</span>
          <span class="intro-stat-label">Colombia · Sudáfrica</span>
        </div>
        <div class="intro-stat">
          <span class="intro-stat-value low">0,24</span>
          <span class="intro-stat-label">Eslovaquia</span>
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
  const feedbackLabel = selectedOption ? (selectedOption.effect < 0 ? "GINI MÁS BAJO" : selectedOption.effect > 0 ? "GINI MÁS ALTO" : "SIN CAMBIO") : "";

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
                class="option-button effect-${effectDirection(option.effect)} ${state.selectedIndex === index ? "selected" : ""}"
                type="button"
                data-option-index="${index}"
                ${hasSelection ? "disabled" : ""}
                ${state.selectedIndex === index ? `style="--selected-color: ${feedbackColor}"` : ""}
              >
                <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
                <span class="option-copy">${option.label}</span>
                <span class="option-effect">${formatEffect(option.effect)}</span>
              </button>
            `).join("")}
          </div>
          ${hasSelection ? `
            <div class="feedback-panel" style="--feedback-color: ${feedbackColor}" role="status" aria-live="polite">
              <div class="feedback-bar" aria-hidden="true"></div>
              <div>
                <p class="feedback-label">${feedbackLabel} · ${directionLabel(selectedOption.effect)}</p>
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
    return `Bajaste el Gini de 0,54 a ${finalValue}. Parece poco, pero en la realidad es mucho: Brasil tardó 35 años en bajar 0,10. La desigualdad se mueve lento y cada decisión cuenta.`;
  }
  if (state.finalValue > START_GINI) {
    return `El Gini subió de 0,54 a ${finalValue}. Las decisiones que parecían neutras o ‘para todos’ pueden ser regresivas. En la realidad, hay países que llevan décadas sin poder bajarlo.`;
  }
  return "El Gini quedó en 0,54. No cambió. Eso también es una decisión: el statu quo reproduce la desigualdad. En la realidad, no decidir también tiene consecuencias.";
}

function renderFinal() {
  const finalValue = formatGini(state.finalValue);
  const resultClass = state.finalValue < START_GINI ? "down" : state.finalValue > START_GINI ? "up" : "same";
  const currentClass = state.finalValue > START_GINI ? "up" : "";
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
              <span>Eslovaquia</span>
              <strong>0,24</strong>
            </div>
          </div>
        </aside>
      </div>
      <div class="final-detail">
        <p class="limit-note"><strong>Recordá:</strong> el Gini no mide pobreza ni dice cuánto gana cada persona. Mide cómo se reparte el ingreso.</p>
        <p class="final-source">Fuente de las cifras: Our World in Data / Banco Mundial (2025). Simulación ilustrativa: los efectos son ejemplos de mecanismos conocidos, no predicciones.</p>
        <div class="final-actions">
          <a class="primary-button" href="${ARTICLE_URL}">Leer el artículo: de dónde salen estos datos y qué no dicen <span aria-hidden="true">→</span></a>
          <button class="replay-button" type="button" data-action="restart">Volver a jugar</button>
        </div>
      </div>
      <div class="footer-note">
        <span>El Juego del Gini · una exploración sobre desigualdad</span>
        <a class="footer-link" href="${REEL_URL}" target="_blank" rel="noopener noreferrer">Ver el reel que originó este juego</a>
      </div>
    </section>
  `;
  bindActions();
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
    state.screen = "decision";
    state.decisionIndex = 0;
    state.selectedIndex = null;
    state.previousGini = START_GINI;
    state.delta = 0;
    render();
  });
  app.querySelector("[data-action=\"continue\"]")?.addEventListener("click", continueSimulation);
  app.querySelector("[data-action=\"restart\"]")?.addEventListener("click", restart);
}

render();
