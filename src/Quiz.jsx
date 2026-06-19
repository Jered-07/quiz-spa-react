import { useState } from "react";

const questions = [
  {
    id: 1,
    category: "SPA",
    question: "¿Cuál es la principal diferencia entre una SPA y una aplicación multipágina (MPA)?",
    options: [
      "La SPA usa CSS y la MPA no",
      "La SPA carga un único HTML y actualiza el contenido dinámicamente sin recargar la página",
      "La SPA solo funciona con React",
      "La MPA no puede comunicarse con un servidor"
    ],
    correct: 1,
    explanation: "Una SPA carga un solo archivo HTML y luego actualiza dinámicamente el contenido mediante JavaScript, sin hacer recargas completas del navegador. La MPA solicita una página nueva al servidor con cada navegación."
  },
  {
    id: 2,
    category: "SPA",
    question: "¿Qué tecnología usa React para mejorar el rendimiento al actualizar la interfaz?",
    options: [
      "Shadow DOM",
      "Direct DOM Manipulation",
      "Virtual DOM",
      "Web Workers"
    ],
    correct: 2,
    explanation: "React utiliza un Virtual DOM que compara los cambios entre el estado anterior y el nuevo, y luego actualiza solamente las partes del DOM real que cambiaron. Esto evita manipulaciones innecesarias del DOM y mejora el rendimiento."
  },
  {
    id: 3,
    category: "Componentes",
    question: "¿Por qué los nombres de los componentes en React deben comenzar con letra mayúscula?",
    options: [
      "Es solo una convención de estilo, no es obligatorio",
      "Porque React trata los elementos con minúscula como etiquetas HTML del DOM y los de mayúscula como componentes personalizados",
      "Para que el compilador de JavaScript no dé errores",
      "Porque JSX no acepta minúsculas"
    ],
    correct: 1,
    explanation: "React diferencia entre etiquetas nativas del DOM (como <div>, <span>) y componentes personalizados usando la primera letra. Si escribes <saludo />, React intentará buscar un elemento HTML llamado 'saludo' en lugar de tu componente."
  },
  {
    id: 4,
    category: "Tipos de Componentes",
    question: "¿Cuál de estas afirmaciones sobre los componentes funcionales es CORRECTA?",
    options: [
      "No pueden manejar estado interno",
      "Requieren obligatoriamente un método render()",
      "Desde React 16.8, pueden manejar estado y efectos secundarios gracias a los Hooks",
      "Son más antiguos que los componentes de clase"
    ],
    correct: 2,
    explanation: "Con la introducción de los Hooks en React 16.8, los componentes funcionales pueden usar useState para estado, useEffect para efectos secundarios, useContext para contexto, entre otros. Antes de los Hooks, esto solo era posible en componentes de clase."
  },
  {
    id: 5,
    category: "Tipos de Componentes",
    question: "¿Para cuál caso de uso los componentes de clase siguen siendo necesarios (sin alternativa en Hooks)?",
    options: [
      "Para hacer llamadas a APIs",
      "Para manejar formularios complejos",
      "Para implementar Error Boundaries",
      "Para usar React Router"
    ],
    correct: 2,
    explanation: "Los Error Boundaries (límites de error) permiten capturar errores en el árbol de componentes y mostrar una interfaz alternativa. Esta funcionalidad solo se puede implementar con los métodos de ciclo de vida componentDidCatch y getDerivedStateFromError, que solo existen en componentes de clase."
  },
  {
    id: 6,
    category: "Nested Components",
    question: "¿Cómo se comunica un componente hijo con su componente padre en React?",
    options: [
      "Modificando directamente el estado del padre",
      "Usando variables globales",
      "Invocando funciones callback que el padre le pasó como props",
      "Enviando eventos HTTP al padre"
    ],
    correct: 2,
    explanation: "React sigue un flujo de datos unidireccional. El hijo no puede modificar el estado del padre directamente. En su lugar, el padre pasa una función como prop al hijo, y el hijo la invoca cuando necesita comunicar un cambio. Por ejemplo: el padre pasa onClic={incrementar} y el hijo ejecuta props.onClic() al hacer clic."
  },
  {
    id: 7,
    category: "Nested Components",
    question: "React favorece la _______ sobre la herencia para construir componentes complejos.",
    options: [
      "Abstracción",
      "Composición",
      "Encapsulación",
      "Polimorfismo"
    ],
    correct: 1,
    explanation: "A diferencia de otros paradigmas como Java donde la herencia es central, React utiliza composición: combinar componentes más pequeños dentro de componentes más grandes. Un componente padre 'compone' su interfaz incluyendo componentes hijos, no extendiendo de ellos."
  },
  {
    id: 8,
    category: "Page Components",
    question: "¿Qué diferencia a un Page Component de un componente regular?",
    options: [
      "Los Page Components son siempre componentes de clase",
      "Los Page Components están asociados a una ruta específica del navegador",
      "Los componentes regulares no pueden recibir props",
      "Los Page Components no pueden contener otros componentes"
    ],
    correct: 1,
    explanation: "Los Page Components (o Views) representan una vista completa de la aplicación y están asociados a una URL específica mediante React Router. Son 'enrutables'. Los componentes regulares son piezas reutilizables que se usan dentro de las páginas."
  },
  {
    id: 9,
    category: "React Router",
    question: "¿Cuál es la función del componente <BrowserRouter> en React Router?",
    options: [
      "Renderiza formularios HTML",
      "Actúa como contenedor principal que sincroniza la URL con la interfaz usando la API de historial de HTML5",
      "Realiza llamadas HTTP al servidor",
      "Compila el código JSX a JavaScript"
    ],
    correct: 1,
    explanation: "BrowserRouter es el contenedor de nivel superior que habilita el enrutamiento. Utiliza la API de historial del navegador (pushState, replaceState) para cambiar la URL sin recargar la página, manteniendo la navegación sincronizada con los componentes que se muestran."
  },
  {
    id: 10,
    category: "Estructura",
    question: "En un proyecto React, ¿en qué carpeta deberían ir los componentes que se pueden reutilizar en múltiples vistas?",
    options: [
      "pages/",
      "routes/",
      "components/",
      "views/"
    ],
    correct: 2,
    explanation: "La convención es mantener los componentes reutilizables (botones, tarjetas, headers, etc.) en la carpeta components/, mientras que los componentes enrutables (páginas completas) van en pages/ o views/. Esta separación facilita encontrar y mantener el código."
  }
];

const categoryColors = {
  "SPA": { bg: "#EEF2FF", border: "#6366F1", text: "#4338CA" },
  "Componentes": { bg: "#F0FDF4", border: "#22C55E", text: "#15803D" },
  "Tipos de Componentes": { bg: "#FFF7ED", border: "#F97316", text: "#C2410C" },
  "Nested Components": { bg: "#FDF2F8", border: "#EC4899", text: "#BE185D" },
  "Page Components": { bg: "#F5F3FF", border: "#8B5CF6", text: "#6D28D9" },
  "React Router": { bg: "#ECFEFF", border: "#06B6D4", text: "#0E7490" },
  "Estructura": { bg: "#FEF9C3", border: "#EAB308", text: "#A16207" }
};

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const q = questions[current];
  const colors = categoryColors[q?.category] || categoryColors["SPA"];

  const handleSelect = (index) => {
    if (showExplanation) return;
    setSelected(index);
    setShowExplanation(true);
    const isCorrect = index === q.correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswers(prev => [...prev, { questionId: q.id, selected: index, correct: q.correct, isCorrect }]);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const emoji = pct >= 80 ? "🏆" : pct >= 60 ? "👍" : pct >= 40 ? "📖" : "💪";
    const message = pct >= 80
      ? "¡Excelente dominio del tema!"
      : pct >= 60
      ? "Buen nivel, pero hay espacio para repasar."
      : pct >= 40
      ? "Necesitás repasar varios conceptos."
      : "Te recomiendo estudiar el material de nuevo.";

    return (
      <div style={{ fontFamily: "'Inter', system-ui, sans-serif", maxWidth: 640, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>{emoji}</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: "#1E293B", margin: "0 0 4px" }}>Resultados</h1>
          <p style={{ color: "#64748B", fontSize: 14, margin: 0 }}>Quiz: Single Page Application en React</p>
        </div>

        <div style={{
          background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
          borderRadius: 16, padding: 32, textAlign: "center", color: "#fff", marginBottom: 24
        }}>
          <div style={{ fontSize: 48, fontWeight: 800 }}>{score}/{questions.length}</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 4 }}>{pct}% de respuestas correctas</div>
          <div style={{ fontSize: 15, marginTop: 12, fontWeight: 500 }}>{message}</div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: "#64748B", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
            Detalle por pregunta
          </h3>
          {answers.map((a, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
              borderRadius: 10, marginBottom: 6,
              background: a.isCorrect ? "#F0FDF4" : "#FEF2F2",
              border: `1px solid ${a.isCorrect ? "#BBF7D0" : "#FECACA"}`
            }}>
              <span style={{ fontSize: 18 }}>{a.isCorrect ? "✓" : "✗"}</span>
              <span style={{ fontSize: 13, color: "#334155", flex: 1 }}>
                <strong style={{ color: a.isCorrect ? "#15803D" : "#DC2626" }}>P{i + 1}.</strong>{" "}
                {questions[i].question.length > 60 ? questions[i].question.slice(0, 60) + "…" : questions[i].question}
              </span>
              <span style={{
                fontSize: 11, padding: "2px 8px", borderRadius: 20,
                background: categoryColors[questions[i].category]?.bg,
                color: categoryColors[questions[i].category]?.text,
                fontWeight: 600, whiteSpace: "nowrap"
              }}>
                {questions[i].category}
              </span>
            </div>
          ))}
        </div>

        <button onClick={handleRestart} style={{
          width: "100%", padding: "14px", borderRadius: 12, border: "none",
          background: "linear-gradient(135deg, #6366F1, #8B5CF6)", color: "#fff",
          fontSize: 15, fontWeight: 600, cursor: "pointer"
        }}>
          Reiniciar Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", maxWidth: 640, margin: "0 auto", padding: "24px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: "#1E293B", margin: 0 }}>Quiz: SPA en React</h1>
          <p style={{ fontSize: 12, color: "#94A3B8", margin: "2px 0 0" }}>Comprobá tu comprensión</p>
        </div>
        <div style={{
          background: "#F1F5F9", borderRadius: 20, padding: "6px 14px",
          fontSize: 13, fontWeight: 600, color: "#475569"
        }}>
          {current + 1} / {questions.length}
        </div>
      </div>

      <div style={{
        height: 4, borderRadius: 4, background: "#E2E8F0", marginBottom: 24, overflow: "hidden"
      }}>
        <div style={{
          height: "100%", borderRadius: 4, width: `${((current + 1) / questions.length) * 100}%`,
          background: "linear-gradient(90deg, #6366F1, #8B5CF6)",
          transition: "width 0.4s ease"
        }} />
      </div>

      <div style={{
        display: "inline-block", padding: "4px 12px", borderRadius: 20, fontSize: 11,
        fontWeight: 600, marginBottom: 14,
        background: colors.bg, color: colors.text, border: `1px solid ${colors.border}40`
      }}>
        {q.category}
      </div>

      <h2 style={{ fontSize: 17, fontWeight: 600, color: "#1E293B", lineHeight: 1.5, marginBottom: 20, marginTop: 0 }}>
        {q.question}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {q.options.map((opt, i) => {
          let bg = "#FFFFFF";
          let border = "#E2E8F0";
          let textColor = "#334155";
          let icon = null;

          if (showExplanation) {
            if (i === q.correct) {
              bg = "#F0FDF4"; border = "#22C55E"; textColor = "#15803D"; icon = "✓";
            } else if (i === selected && i !== q.correct) {
              bg = "#FEF2F2"; border = "#EF4444"; textColor = "#DC2626"; icon = "✗";
            } else {
              bg = "#F8FAFC"; border = "#E2E8F0"; textColor = "#94A3B8";
            }
          } else if (selected === i) {
            bg = "#EEF2FF"; border = "#6366F1"; textColor = "#4338CA";
          }

          return (
            <button key={i} onClick={() => handleSelect(i)} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "14px 16px", borderRadius: 12,
              border: `2px solid ${border}`, background: bg,
              cursor: showExplanation ? "default" : "pointer",
              textAlign: "left", fontSize: 14, color: textColor,
              fontWeight: i === q.correct && showExplanation ? 600 : 400,
              transition: "all 0.2s ease", width: "100%"
            }}>
              <span style={{
                width: 28, height: 28, borderRadius: "50%", display: "flex",
                alignItems: "center", justifyContent: "center", flexShrink: 0,
                fontSize: 13, fontWeight: 700,
                background: showExplanation
                  ? (i === q.correct ? "#DCFCE7" : i === selected ? "#FEE2E2" : "#F1F5F9")
                  : (selected === i ? "#C7D2FE" : "#F1F5F9"),
                color: showExplanation
                  ? (i === q.correct ? "#15803D" : i === selected ? "#DC2626" : "#94A3B8")
                  : (selected === i ? "#4338CA" : "#64748B")
              }}>
                {icon || String.fromCharCode(65 + i)}
              </span>
              <span style={{ flex: 1 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <div style={{
          background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 12,
          padding: 16, marginBottom: 20
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6366F1", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>
            Explicación
          </div>
          <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, margin: 0 }}>
            {q.explanation}
          </p>
        </div>
      )}

      {showExplanation && (
        <button onClick={handleNext} style={{
          width: "100%", padding: "14px", borderRadius: 12, border: "none",
          background: "linear-gradient(135deg, #6366F1, #8B5CF6)", color: "#fff",
          fontSize: 15, fontWeight: 600, cursor: "pointer"
        }}>
          {current < questions.length - 1 ? "Siguiente pregunta →" : "Ver resultados"}
        </button>
      )}
    </div>
  );
}

export default Quiz;
