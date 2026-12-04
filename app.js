// Si alguien intenta mostrar esta página dentro de otra web (para engañar
// con clics falsos), no se pinta nada.
if (window.top !== window.self) {
  document.documentElement.style.display = "none";
  throw new Error("Esta página no se puede mostrar dentro de otra.");
}

(function(){

// ---------------------------------------------------------------------
// DATOS DE LA RUTINA
// ---------------------------------------------------------------------
const DEFAULT_DAYS_SEED = [
  { name: "Torso A", sub: "Pecho · Espalda · Hombro", exercises: [
    { name: "Aperturas de pecho en máquina", sets: 4 },
    { name: "Press militar con mancuernas", sets: 4 },
    { name: "Press plano con mancuernas", sets: 3 },
    { name: "Jalón al pecho", sets: 4 },
    { name: "Press inclinado en Smith", sets: 2 },
    { name: "Remo en T", sets: 3 },
    { name: "Crunch de abdomen en polea", sets: 4 },
  ]},
  { name: "Brazos", sub: "Bíceps · Tríceps · Hombro", exercises: [
    { name: "Curl con barra Z", sets: 4 },
    { name: "Press de tríceps unilateral en polea", sets: 2 },
    { name: "Extensión de tríceps en polea alta", sets: 2 },
    { name: "Curl bayesiano en polea", sets: 3 },
    { name: "Fondos en máquina de tríceps", sets: 3 },
    { name: "Curl predicador en máquina", sets: 3 },
    { name: "Press francés en polea", sets: 2 },
    { name: "Aperturas de hombro", sets: 3 },
  ]},
  { name: "Pierna A", sub: "Cuádriceps", exercises: [
    { name: "Aductor externo en máquina", sets: 4 },
    { name: "Prensa de piernas", sets: 3 },
    { name: "Curl femoral sentado", sets: 3 },
    { name: "Zancadas búlgaras", sets: 2 },
    { name: "Extensión de cuádriceps", sets: 3 },
    { name: "Extensión de gemelo sentado", sets: 3 },
  ]},
  { name: "Torso B", sub: "Dominadas · Pecho · Brazos", exercises: [
    { name: "Dominadas", sets: 3 },
    { name: "Press inclinado en Smith", sets: 2 },
    { name: "Aperturas de pecho en máquina", sets: 2 },
    { name: "Curl con barra Z", sets: 2 },
    { name: "Press de tríceps unilateral en polea", sets: 2 },
    { name: "Jalón con agarre cerrado supino", sets: 2 },
    { name: "Crunch de abdomen en polea", sets: 3 },
    { name: "Aperturas de hombro", sets: 3 },
  ]},
  { name: "Pierna B", sub: "Isquios · Glúteo", exercises: [
    { name: "Extensión de cuádriceps", sets: 3 },
    { name: "Aductor externo en máquina", sets: 2 },
    { name: "Peso muerto rumano con mancuernas", sets: 3 },
    { name: "Curl femoral sentado", sets: 3 },
    { name: "Extensión de gemelo sentado", sets: 3 },
    { name: "Dragon flags de abdomen", sets: 3 },
    { name: "Rotación de oblicuos en poleas", sets: 3 },
  ]},
];

// RUTINAS PRECONSTRUIDAS — plantillas para copiar a "Mis rutinas" (sin kilos). Solo se guardan
// nombre y series; reps/RIR/descanso/notas son orientación visible en la vista previa.
const PRESET_PLANS = { "principiante": [ 
  { "name": "Arnold split (3 días)", "days": [ { "name": "Día 1", "sub": "Pecho y Espalda", "exercises": [ { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de pecho en máquina", "sets": 2, "reps": "12-15" }, { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 2, "reps": "10-12" } ] }, { "name": "Día 2", "sub": "Hombro y Brazos", "exercises": [ { "name": "Press militar en máquina", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15" }, { "name": "Pec deck posterior invertido", "sets": 2, "reps": "12-15" }, { "name": "Curl con mancuernas alterno", "sets": 3, "reps": "10-12" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12" }, { "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "10-12" }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "12-15" } ] }, { "name": "Día 3", "sub": "Pierna", "exercises": [ { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Extensión de cuádriceps", "sets": 2, "reps": "12-15" }, { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" } ] } ] }, 
  { "name": "Torso-Pierna (4 días)", "days": [ { "name": "Torso A", "sub": "", "exercises": [ { "name": "Press de pecho en máquina", "sets": 3, "reps": "8-12" }, { "name": "Jalón al pecho", "sets": 3, "reps": "8-12" }, { "name": "Press militar con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "10-12" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "10-12" } ] }, { "name": "Pierna A", "sub": "", "exercises": [ { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Zancadas con mancuernas", "sets": 2, "reps": "10 por pierna" }, { "name": "Extensión de cuádriceps", "sets": 2, "reps": "12-15" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" } ] }, { "name": "Torso B", "sub": "", "exercises": [ { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15" }, { "name": "Face pull", "sets": 2, "reps": "12-15" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12" }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "10-12" } ] }, { "name": "Pierna B", "sub": "", "exercises": [ { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Peso muerto rumano con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral tumbado", "sets": 2, "reps": "12-15" }, { "name": "Aductor externo en máquina", "sets": 2, "reps": "12-15" }, { "name": "Extensión de gemelo sentado", "sets": 3, "reps": "12-15" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15" } ] } ] }, 
  { "name": "Push-Pull-Leg (3 días)", "days": [ { "name": "Push", "sub": "", "exercises": [ { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Press militar en máquina", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15" }, { "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "10-12" }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "12-15" } ] }, { "name": "Pull", "sub": "", "exercises": [ { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 2, "reps": "10-12" }, { "name": "Face pull", "sets": 3, "reps": "12-15" }, { "name": "Curl con mancuernas alterno", "sets": 3, "reps": "10-12" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12" } ] }, { "name": "Leg", "sub": "", "exercises": [ { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Extensión de cuádriceps", "sets": 2, "reps": "12-15" }, { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" } ] } ] }, 
  { "name": "Básica 3 días", "days": [ { "name": "Día 1", "sub": "Pecho Tríceps Hombro", "exercises": [ { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de pecho en máquina", "sets": 2, "reps": "12-15" }, { "name": "Press militar en máquina", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15" }, { "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "10-12" }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "12-15" } ] }, { "name": "Día 2", "sub": "Espalda y Bíceps", "exercises": [ { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Face pull", "sets": 2, "reps": "12-15" }, { "name": "Curl con mancuernas alterno", "sets": 3, "reps": "10-12" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12" } ] }, { "name": "Día 3", "sub": "Pierna y Abdomen", "exercises": [ { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Extensión de cuádriceps", "sets": 2, "reps": "12-15" }, { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15" }, { "name": "Rodillas al pecho", "sets": 2, "reps": "10-12" } ] } ] }, 
  { "name": "Mujer: glúteo, pierna y abdomen con torso general (3 días)", "days": [ { "name": "Día 1", "sub": "Glúteo y Pierna", "exercises": [ { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Extensión de cuádriceps", "sets": 2, "reps": "12-15" }, { "name": "Aductor externo en máquina", "sets": 3, "reps": "12-15" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15" } ] }, { "name": "Día 2", "sub": "Torso General", "exercises": [ { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Press militar con mancuernas", "sets": 2, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 2, "reps": "12-15" }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "12-15" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "12-15" }, { "name": "Rodillas al pecho", "sets": 2, "reps": "10-12" } ] }, { "name": "Día 3", "sub": "Glúteo e Isquios", "exercises": [ { "name": "Peso muerto rumano con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Zancadas con mancuernas", "sets": 3, "reps": "10 por pierna" }, { "name": "Curl femoral tumbado", "sets": 3, "reps": "10-12" }, { "name": "Patada de glúteo en polea", "sets": 3, "reps": "12-15 por pierna" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" }, { "name": "Rodillas al pecho", "sets": 3, "reps": "10-12" }, { "name": "Crunch de abdomen en máquina", "sets": 3, "reps": "12-15" } ] } ] }, 
  { "name": "Full body hombre (3 días)", "days": [ { "name": "Día 1", "sub": "Full Body A", "exercises": [ { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Peso muerto rumano con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 2, "reps": "12-15" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "12-15" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" } ] }, { "name": "Día 2", "sub": "Full Body B", "exercises": [ { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Press militar en máquina", "sets": 2, "reps": "10-12" }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "12-15" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15" } ] }, { "name": "Día 3", "sub": "Full Body C", "exercises": [ { "name": "Zancadas con mancuernas", "sets": 3, "reps": "10 por pierna" }, { "name": "Press plano con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Press militar con mancuernas", "sets": 2, "reps": "10-12" }, { "name": "Face pull", "sets": 2, "reps": "12-15" }, { "name": "Rodillas al pecho", "sets": 3, "reps": "10-12" } ] } ] }, 
  { "name": "Full body mujer (3 días)", "days": [ { "name": "Día 1", "sub": "Full Body A", "exercises": [ { "name": "Hip thrust", "sets": 3, "reps": "10-12" }, { "name": "Prensa de piernas", "sets": 3, "reps": "10-12" }, { "name": "Press de pecho en máquina", "sets": 3, "reps": "10-12" }, { "name": "Jalón al pecho", "sets": 3, "reps": "10-12" }, { "name": "Aperturas de hombro", "sets": 2, "reps": "12-15" }, { "name": "Aductor externo en máquina", "sets": 2, "reps": "12-15" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15" } ] }, { "name": "Día 2", "sub": "Full Body B", "exercises": [ { "name": "Peso muerto rumano con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Hack squat", "sets": 3, "reps": "10-12" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12" }, { "name": "Press militar con mancuernas", "sets": 2, "reps": "10-12" }, { "name": "Patada de glúteo en polea", "sets": 3, "reps": "12-15 por pierna" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" }, { "name": "Rodillas al pecho", "sets": 2, "reps": "10-12" } ] }, { "name": "Día 3", "sub": "Full Body C", "exercises": [ { "name": "Zancadas con mancuernas", "sets": 3, "reps": "10 por pierna" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12" }, { "name": "Press inclinado en máquina", "sets": 3, "reps": "10-12" }, { "name": "Remo con mancuernas", "sets": 3, "reps": "10-12" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15" }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "12-15" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "12-15" }, { "name": "Planchas abdominales", "sets": 3, "reps": "20-30 s" } ] } ] } ], "intermedio": [ 
  { "name": "Torso-Pierna (4 días)", "days": [ { "name": "Día 1", "sub": "Torso A", "exercises": [ { "name": "Press banca", "sets": 4, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off / 8-10 · back-off", "rir": "1-2", "rest": "2-3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Remo con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar con mancuernas", "sets": 3, "reps": "8-10 / 8-10 / 10-12 · back-off", "rir": "1-2", "rest": "90 s - 2 min" }, { "name": "Jalón al pecho", "sets": 3, "reps": "8-10 / 10-12 / 10-12 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl con barra Z", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1", "rest": "90 s" }, { "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] }, { "name": "Día 2", "sub": "Pierna A (cuádriceps)", "exercises": [ { "name": "Sentadilla con barra", "sets": 4, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Prensa de piernas", "sets": 3, "reps": "8-10 / 10-12 / 12-15", "rir": "1", "rest": "2 min" }, { "name": "Curl femoral tumbado", "sets": 3, "reps": "8-10 / 10-12 / 10-12 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de cuádriceps", "sets": 3, "reps": "12-15 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de gemelo de pie", "sets": 4, "reps": "8-10 / 10-12 / 10-12 / 12-15", "rir": "0-1", "rest": "60-90 s", "note": "Pausa de 1-2 s abajo en el estiramiento." }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "10-12 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 3", "sub": "Torso B", "exercises": [ { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Remo con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "90 s - 2 min", "note": "Reps por brazo. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Aperturas de pecho en poleas", "sets": 3, "reps": "12-15 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Pec deck posterior invertido", "sets": 3, "reps": "12-15 / 12-15 / 15-20", "rir": "1", "rest": "60 s" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12 / 10-12", "rir": "1", "rest": "60-90 s" }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "60-90 s" } ] }, { "name": "Día 4", "sub": "Pierna B (isquios)", "exercises": [ { "name": "Peso muerto rumano con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Hip thrust", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "Pausa de 1 s arriba. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Zancadas búlgaras", "sets": 3, "reps": "8-10 / 8-10 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por pierna." }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de gemelo sentado", "sets": 3, "reps": "12-15 / 12-15 / 15-20", "rir": "0-1", "rest": "60 s" }, { "name": "Planchas abdominales", "sets": 3, "reps": "40-60 s / 40-60 s / 40-60 s", "rir": "1-2", "rest": "60 s" } ] } ] }, 
  { "name": "Push-Pull-Legs (6 días)", "days": [ { "name": "Día 1", "sub": "Push A", "exercises": [ { "name": "Press banca", "sets": 4, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off / 8-10 · back-off", "rir": "1-2", "rest": "2-3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar con mancuernas", "sets": 3, "reps": "8-10 · top set / 8-10 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press inclinado en máquina", "sets": 3, "reps": "8-10 / 10-12 / 10-12 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de hombro", "sets": 4, "reps": "12-15 / 12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] }, { "name": "Día 2", "sub": "Pull A", "exercises": [ { "name": "Remo con barra", "sets": 4, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off / 8-10 · back-off", "rir": "1-2", "rest": "2-3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Dominadas", "sets": 3, "reps": "6-8 / 6-8 / 8-10", "rir": "1-2", "rest": "2 min", "note": "Si el cliente no llega a 6 reps limpias, sustituir por Jalón al pecho." }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Face pull", "sets": 3, "reps": "12-15 / 15-20 / 15-20", "rir": "1-2", "rest": "60 s" }, { "name": "Curl con barra Z", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1", "rest": "90 s" }, { "name": "Curl martillo", "sets": 2, "reps": "10-12 / 10-12 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] }, { "name": "Día 3", "sub": "Legs A (cuádriceps)", "exercises": [ { "name": "Sentadilla con barra", "sets": 4, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Prensa de piernas", "sets": 3, "reps": "8-10 / 10-12 / 12-15", "rir": "1", "rest": "2 min" }, { "name": "Curl femoral tumbado", "sets": 3, "reps": "8-10 / 10-12 / 10-12 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de cuádriceps", "sets": 3, "reps": "12-15 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de gemelo de pie", "sets": 4, "reps": "8-10 / 10-12 / 10-12 / 12-15", "rir": "0-1", "rest": "60-90 s", "note": "Pausa de 1-2 s abajo." }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "10-12 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 4", "sub": "Push B", "exercises": [ { "name": "Press inclinado con mancuernas", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar en máquina", "sets": 3, "reps": "8-10 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de pecho en poleas", "sets": 3, "reps": "12-15 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de hombro en poleas", "sets": 3, "reps": "12-15 / 12-15 / 15-20", "rir": "1", "rest": "60 s" }, { "name": "Extensión de tríceps trasnuca", "sets": 3, "reps": "10-12 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] }, { "name": "Día 5", "sub": "Pull B", "exercises": [ { "name": "Jalón al pecho", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 + drop", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set. Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop).", "topSet": 1 }, { "name": "Remo con mancuernas", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por brazo." }, { "name": "Remo en T", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s - 2 min" }, { "name": "Pec deck posterior invertido", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl predicador en máquina", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl bayesiano en polea", "sets": 2, "reps": "12-15 / 12-15", "rir": "0-1", "rest": "60 s", "note": "Reps por brazo." } ] }, { "name": "Día 6", "sub": "Legs B (isquios)", "exercises": [ { "name": "Peso muerto rumano con barra", "sets": 4, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Hip thrust", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Pausa de 1 s arriba. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Zancadas búlgaras", "sets": 3, "reps": "8-10 / 8-10 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por pierna." }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de gemelo sentado", "sets": 4, "reps": "12-15 / 12-15 / 15-20 / 15-20", "rir": "0-1", "rest": "60 s" }, { "name": "Rodillas al pecho", "sets": 3, "reps": "10-12 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] } ] }, 
  { "name": "Mujer: glúteo, pierna y abdomen con torso (4 días)", "days": [ { "name": "Día 1", "sub": "Glúteo e Isquios", "exercises": [ { "name": "Hip thrust", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "Pausa de 1 s arriba. 2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Peso muerto rumano con barra", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Zancadas búlgaras", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por pierna." }, { "name": "Patada de glúteo en polea", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Reps por pierna. Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl femoral sentado", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "90 s" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 2", "sub": "Torso A", "exercises": [ { "name": "Press plano con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Jalón al pecho", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar con mancuernas", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s" }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "60 s" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] }, { "name": "Día 3", "sub": "Cuádriceps y Abdomen", "exercises": [ { "name": "Hack squat", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Prensa de piernas", "sets": 3, "reps": "10-12 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Pies altos y algo abiertos. Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de cuádriceps", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl femoral tumbado", "sets": 3, "reps": "10-12 / 12-15 / 12-15", "rir": "1", "rest": "90 s" }, { "name": "Extensión de gemelo de pie", "sets": 3, "reps": "12-15 / 12-15 / 15-20", "rir": "0-1", "rest": "60 s" }, { "name": "Abdominales con levantamiento de piernas en 90°", "sets": 3, "reps": "12-15 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 4", "sub": "Torso B y Glúteo", "exercises": [ { "name": "Press inclinado en máquina", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s - 2 min" }, { "name": "Remo con mancuernas", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por brazo." }, { "name": "Pec deck posterior invertido", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Hip thrust", "sets": 3, "reps": "10-12 · top set / 12-15 · back-off / 15-20 · back-off", "rir": "1", "rest": "90 s", "note": "Pausa de 1 s arriba, carga más ligera que el día 1. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Patada de glúteo en polea", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Reps por pierna. Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aductor externo en máquina", "sets": 2, "reps": "15-20 / 20-25", "rir": "0-1", "rest": "60 s" }, { "name": "Crunch de abdomen en máquina", "sets": 3, "reps": "12-15 / 12-15 / 15-20", "rir": "1", "rest": "60 s" } ] } ] }, 
  { "name": "Full body hombre (3 días)", "days": [ { "name": "Día 1", "sub": "Full Body A (pesado)", "exercises": [ { "name": "Sentadilla con barra", "sets": 3, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press banca", "sets": 3, "reps": "5-6 · top set / 6-8 · back-off / 6-8 · back-off", "rir": "1-2", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Remo con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar con mancuernas", "sets": 2, "reps": "8-10 / 10-12", "rir": "1-2", "rest": "90 s" }, { "name": "Curl con barra Z", "sets": 2, "reps": "8-10 / 10-12", "rir": "1", "rest": "90 s" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 2", "sub": "Full Body B (medio)", "exercises": [ { "name": "Peso muerto rumano con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Jalón al pecho", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Prensa de piernas", "sets": 3, "reps": "8-10 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "2 min", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl martillo", "sets": 2, "reps": "10-12 / 10-12", "rir": "1", "rest": "60-90 s" }, { "name": "Extensión de gemelo de pie", "sets": 2, "reps": "10-12 / 12-15", "rir": "0-1", "rest": "60 s", "note": "Pausa de 1-2 s abajo." } ] }, { "name": "Día 3", "sub": "Full Body C (volumen)", "exercises": [ { "name": "Hack squat", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press de pecho en máquina", "sets": 3, "reps": "8-10 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Remo con mancuernas", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por brazo." }, { "name": "Pec deck posterior invertido", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Extensión de tríceps trasnuca", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "60-90 s" }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Rodillas al pecho", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "60 s" } ] } ] }, 
  { "name": "Full body mujer (3 días)", "days": [ { "name": "Día 1", "sub": "Full Body A (pesado)", "exercises": [ { "name": "Hip thrust", "sets": 4, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "Pausa de 1 s arriba. 2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Sentadilla con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "2 en la top set, 1-2 en el resto", "rest": "2-3 min", "note": "3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press plano con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Jalón al pecho", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Press militar con mancuernas", "sets": 2, "reps": "8-10 / 10-12", "rir": "1-2", "rest": "90 s" }, { "name": "Crunch de abdomen en polea", "sets": 3, "reps": "12-15 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 2", "sub": "Full Body B (medio)", "exercises": [ { "name": "Peso muerto rumano con barra", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "1-2", "rest": "2 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Zancadas búlgaras", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por pierna." }, { "name": "Remo en máquina", "sets": 3, "reps": "10-12 / 10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Press inclinado en máquina", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s - 2 min" }, { "name": "Aperturas de hombro", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Abdominales con levantamiento de piernas en 90°", "sets": 3, "reps": "12-15 / 12-15 / 12-15", "rir": "1", "rest": "60 s" } ] }, { "name": "Día 3", "sub": "Full Body C (volumen)", "exercises": [ { "name": "Hack squat", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 12-15 · back-off", "rir": "1-2", "rest": "2 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Hip thrust", "sets": 3, "reps": "10-12 · top set / 12-15 · back-off / 15-20 · back-off", "rir": "1", "rest": "90 s", "note": "Pausa de 1 s arriba, carga más ligera que el día 1. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 }, { "name": "Patada de glúteo en polea", "sets": 3, "reps": "12-15 / 12-15 / 15-20 + drop", "rir": "1 (0-1 en el drop)", "rest": "60-90 s", "note": "Reps por pierna. Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Curl femoral sentado", "sets": 3, "reps": "10-12 / 12-15 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }, { "name": "Remo con mancuernas", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1-2", "rest": "90 s", "note": "Reps por brazo." }, { "name": "Curl con mancuernas alterno", "sets": 2, "reps": "10-12 / 12-15", "rir": "1", "rest": "60 s" }, { "name": "Extensión de tríceps en polea alta", "sets": 2, "reps": "10-12 / 12-15 + drop", "rir": "1 (0-1 en el drop)", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." } ] } ] } ], "avanzado": [ 
  { "name": "Push-Pull-Leg hipertrofia (4 días)", "days": [ { "name": "Día 1", "sub": "Push", "exercises": [ { "name": "Press plano con mancuernas", "sets": 4, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off / 10-12 · back-off", "rir": "0-1 en la top set, 1-2 el resto", "rest": "2-3 min", "note": "2-3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Press inclinado en Smith", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "0-1 en la top set, 1 el resto", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Fondos en paralelas", "sets": 3, "reps": "8-12", "rir": "1", "rest": "2 min", "note": "Si pasas de 12 repeticiones, añade lastre." },{ "name": "Aperturas de pecho en poleas", "sets": 3, "reps": "12-15", "rir": "0-1", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." },{ "name": "Press militar con barra", "sets": 3, "reps": "8-10 / 10-12 / 10-12", "rir": "1", "rest": "2 min" },{ "name": "Aperturas de hombro en poleas", "sets": 4, "reps": "12-15", "rir": "0-1", "rest": "60-90 s", "note": "Myo-reps: tras la última serie, descansa 15-20 s y haz mini-series de 3-5 reps (3-4 veces) con la misma carga." },{ "name": "Press francés con barra Z", "sets": 3, "reps": "8-10", "rir": "1", "rest": "90 s" },{ "name": "Extensión de tríceps en polea alta", "sets": 3, "reps": "12-15", "rir": "0-1", "rest": "60 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." }] },{ "name": "Día 2", "sub": "Pull", "exercises": [ { "name": "Jalón al pecho", "sets": 4, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off / 10-12 · back-off", "rir": "0-1 en la top set, 1-2 el resto", "rest": "2-3 min", "note": "2 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Remo con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "0-1 en la top set, 1 el resto", "rest": "2-3 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Pull-over con mancuerna", "sets": 3, "reps": "10-12", "rir": "1", "rest": "90 s" },{ "name": "Remo en máquina", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." },{ "name": "Pec deck posterior invertido", "sets": 3, "reps": "15-20", "rir": "0-1", "rest": "60 s" },{ "name": "Encogimientos con mancuernas", "sets": 3, "reps": "10-12", "rir": "1", "rest": "60 s", "note": "Pausa de 1 s arriba." },{ "name": "Curl con barra Z", "sets": 3, "reps": "8-10", "rir": "1", "rest": "90 s" },{ "name": "Curl bayesiano en polea", "sets": 3, "reps": "12-15", "rir": "0-1", "rest": "60 s" },{ "name": "Curl predicador con barra", "sets": 2, "reps": "10-12", "rir": "0-1", "rest": "60 s" }] },{ "name": "Día 3", "sub": "Pierna", "exercises": [ { "name": "Hack squat", "sets": 4, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off / 10-12 · back-off", "rir": "0-1 en la top set, 1-2 el resto", "rest": "3 min", "note": "2-3 series de aproximación antes. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Peso muerto rumano con barra", "sets": 3, "reps": "6-8 · top set / 8-10 · back-off / 8-10 · back-off", "rir": "1 en la top set, 1-2 el resto", "rest": "2-3 min", "note": "Sin llegar al fallo, para cuidar la zona lumbar. Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Prensa de piernas", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "2 min", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." },{ "name": "Curl femoral sentado", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "90 s", "note": "Myo-reps: tras la última serie, descansa 15-20 s y haz mini-series de 3-5 reps (3-4 veces) con la misma carga." },{ "name": "Extensión de cuádriceps", "sets": 3, "reps": "12-15", "rir": "0-1", "rest": "60-90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." },{ "name": "Aductor interno en máquina", "sets": 2, "reps": "12-15", "rir": "1", "rest": "60 s" },{ "name": "Extensión de gemelo de pie", "sets": 4, "reps": "8-12", "rir": "0-1", "rest": "60-90 s", "note": "Pausa de 2 s abajo, en estiramiento." },{ "name": "Crunch de abdomen en polea", "sets": 3, "reps": "10-15", "rir": "1", "rest": "60 s" }] },{ "name": "Día 4", "sub": "Torso y brazos", "exercises": [ { "name": "Press inclinado con mancuernas", "sets": 3, "reps": "8-10 · top set / 10-12 · back-off / 10-12 · back-off", "rir": "0-1 en la top set, 1 el resto", "rest": "2 min", "note": "Back-off: baja ~8-12% la carga de la top set.", "topSet": 1 },{ "name": "Remo en T", "sets": 3, "reps": "8-10", "rir": "1", "rest": "2 min" },{ "name": "Press de pecho en máquina", "sets": 2, "reps": "10-12", "rir": "0-1", "rest": "90 s", "note": "Drop: al acabar la última serie baja ~20-25% la carga y sigue sin descanso hasta RIR 0-1 (un solo drop)." },{ "name": "Jalón en máquina", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "90 s" },{ "name": "Apertura de hombro en máquina", "sets": 3, "reps": "12-15", "rir": "0-1", "rest": "60 s", "note": "Al llegar al fallo, sigue con repeticiones parciales (medio recorrido)." },{ "name": "Curl predicador en máquina", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "60-90 s" },{ "name": "Extensión de tríceps trasnuca", "sets": 3, "reps": "10-12", "rir": "0-1", "rest": "60-90 s" },{ "name": "Curl en polea", "sets": 2, "reps": "12-15", "rir": "0", "rest": "45 s", "note": "Superserie con la patada de tríceps: un ejercicio detrás de otro y luego descansas." },{ "name": "Patada de tríceps en polea", "sets": 2, "reps": "12-15", "rir": "0", "rest": "45 s", "note": "Superserie con el curl en polea." }] }] } ] };

// -------------------------------------------------------------------------
// LIBRERÍA DE EJERCICIOS — lista cerrada. Solo estos aparecen en el selector
// y son los únicos que la IA puede usar al generar rutinas. Las imágenes
// viven en el repositorio (assets/ejercicios/) para no hinchar la app.
// -------------------------------------------------------------------------
const ASSETS_BASE = "assets/ejercicios/";
const EXERCISE_LIBRARY = [
  { id: "aperturas-pecho-maquina",     name: "Aperturas de pecho en máquina", muscle: "Pecho" },
  { id: "aperturas-pecho-poleas",      name: "Aperturas de pecho en poleas",  muscle: "Pecho" },
  { id: "flexiones",                   name: "Flexiones",                    muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "fondos-maquina",              name: "Fondos en máquina",            muscle: "Pecho", secondary: ["Tríceps"] },
  { id: "fondos-paralelas",            name: "Fondos en paralelas",          muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "press-declinado-barra",       name: "Press declinado con barra",    muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "press-pecho-maquina",         name: "Press de pecho en máquina",    muscle: "Pecho", secondary: ["Tríceps"] },
  { id: "press-inclinado-maquina",     name: "Press inclinado en máquina",   muscle: "Pecho", secondary: ["Tríceps"] },
  { id: "press-inclinado-mancuernas",  name: "Press inclinado con mancuernas", muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "press-inclinado-smith",       name: "Press inclinado en Smith",     muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "press-plano-mancuernas",      name: "Press plano con mancuernas",   muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "press-plano-smith",           name: "Press plano en Smith",         muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "pullover-mancuerna",          name: "Pull-over con mancuerna",      muscle: "Pecho", secondary: ["Espalda"] },
  { id: "press-banca",                 name: "Press banca",                  muscle: "Pecho", secondary: ["Tríceps", "Hombro"] },
  { id: "dominadas",                   name: "Dominadas",                    muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "encogimientos-mancuernas",    name: "Encogimientos con mancuernas", muscle: "Espalda" },
  { id: "jalon-al-pecho",              name: "Jalón al pecho",               muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "jalon-maquina",               name: "Jalón en máquina",             muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "peso-muerto",                 name: "Peso muerto",                  muscle: "Espalda", secondary: ["Glúteo", "Femoral"] },
  { id: "remo-mancuernas",             name: "Remo con mancuernas",          muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "remo-barra",                  name: "Remo con barra",               muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "remo-maquina",                name: "Remo en máquina",              muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "remo-t",                      name: "Remo en T",                    muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "face-pull",                   name: "Face pull",                    muscle: "Espalda", secondary: ["Hombro"] },
  { id: "extension-lumbar",            name: "Extensión lumbar",             muscle: "Espalda", secondary: ["Glúteo", "Femoral"] },
  { id: "jalon-agarre-cerrado-supino", name: "Jalón con agarre cerrado supino", muscle: "Espalda", secondary: ["Bíceps"] },
  { id: "elevaciones-frontales-mancuernas", name: "Elevaciones frontales con mancuernas", muscle: "Hombro" },
  { id: "pajaritos",                   name: "Pajaritos",                    muscle: "Hombro", secondary: ["Espalda"] },
  { id: "pec-deck-posterior-invertido", name: "Pec deck posterior invertido", muscle: "Hombro", secondary: ["Espalda"] },
  { id: "press-militar-mancuernas",    name: "Press militar con mancuernas", muscle: "Hombro", secondary: ["Tríceps"] },
  { id: "aperturas-hombro-poleas",     name: "Aperturas de hombro en poleas", muscle: "Hombro" },
  { id: "aperturas-hombro",            name: "Aperturas de hombro",          muscle: "Hombro" },
  { id: "press-militar-barra",         name: "Press militar con barra",      muscle: "Hombro", secondary: ["Tríceps"] },
  { id: "remo-vertical",               name: "Remo vertical",                muscle: "Hombro", secondary: ["Espalda"] },
  { id: "press-militar-maquina",       name: "Press militar en máquina",     muscle: "Hombro", secondary: ["Tríceps"] },
  { id: "aperturas-hombro-maquina",    name: "Apertura de hombro en máquina", muscle: "Hombro" },
  { id: "press-arnold",                name: "Press Arnold",                 muscle: "Hombro", secondary: ["Tríceps"] },
  { id: "curl-barra-recta",            name: "Curl con barra recta",         muscle: "Bíceps" },
  { id: "curl-barra-z",                name: "Curl con barra Z",             muscle: "Bíceps" },
  { id: "curl-polea",                  name: "Curl en polea",                muscle: "Bíceps" },
  { id: "curl-concentrado",            name: "Curl concentrado",             muscle: "Bíceps" },
  { id: "curl-martillo",               name: "Curl martillo",                muscle: "Bíceps" },
  { id: "curl-predicador-barra",       name: "Curl predicador con barra",    muscle: "Bíceps" },
  { id: "curl-predicador-mancuernas",  name: "Curl predicador con mancuernas", muscle: "Bíceps" },
  { id: "curl-predicador-maquina",     name: "Curl predicador en máquina",   muscle: "Bíceps" },
  { id: "curl-mancuernas-alterno",     name: "Curl con mancuernas alterno",  muscle: "Bíceps" },
  { id: "curl-bayesiano-polea",        name: "Curl bayesiano en polea",      muscle: "Bíceps" },
  { id: "patada-triceps-polea",        name: "Patada de tríceps en polea",   muscle: "Tríceps" },
  { id: "extension-triceps-trasnuca",  name: "Extensión de tríceps trasnuca", muscle: "Tríceps" },
  { id: "patada-triceps-mancuerna",    name: "Patada de tríceps con mancuerna", muscle: "Tríceps" },
  { id: "press-frances-barra-z",       name: "Press francés con barra Z",    muscle: "Tríceps" },
  { id: "press-triceps-maquina",       name: "Press de tríceps en máquina",  muscle: "Tríceps" },
  { id: "flexion-diamante-triceps",    name: "Flexión diamante de tríceps",  muscle: "Tríceps", secondary: ["Pecho", "Hombro"] },
  { id: "fondos-maquina-triceps",      name: "Fondos en máquina de tríceps", muscle: "Tríceps" },
  { id: "fondos-libres-triceps",       name: "Fondos libres de tríceps",     muscle: "Tríceps", secondary: ["Pecho", "Hombro"] },
  { id: "press-cerrado-barra",         name: "Press cerrado con barra",      muscle: "Tríceps", secondary: ["Pecho"] },
  { id: "press-frances-mancuernas",    name: "Press francés con mancuernas", muscle: "Tríceps" },
  { id: "press-frances-polea",         name: "Press francés en polea",       muscle: "Tríceps" },
  { id: "extension-triceps-polea-alta", name: "Extensión de tríceps en polea alta", muscle: "Tríceps" },
  { id: "press-triceps-unilateral-polea", name: "Press de tríceps unilateral en polea", muscle: "Tríceps" },
  { id: "elevacion-piernas-90",        name: "Abdominales con levantamiento de piernas en 90°", muscle: "Abdomen" },
  { id: "crunch-abdomen-polea",        name: "Crunch de abdomen en polea",   muscle: "Abdomen" },
  { id: "crunch-abdomen",              name: "Crunch de abdomen",            muscle: "Abdomen" },
  { id: "dragon-flag-abdomen",         name: "Dragon flags de abdomen",      muscle: "Abdomen" },
  { id: "plancha-abdominal",           name: "Planchas abdominales",         muscle: "Abdomen", secondary: ["Hombro"] },
  { id: "rodillas-pecho",              name: "Rodillas al pecho",            muscle: "Abdomen" },
  { id: "rotacion-oblicuos-poleas",    name: "Rotación de oblicuos en poleas", muscle: "Abdomen" },
  { id: "rueda-abdominal",             name: "Rueda abdominal",              muscle: "Abdomen", secondary: ["Hombro", "Espalda"] },
  { id: "crunch-abdomen-maquina",      name: "Crunch de abdomen en máquina", muscle: "Abdomen" },
  { id: "curl-femoral-tumbado",        name: "Curl femoral tumbado",         muscle: "Pierna", sub: "Femoral" },
  { id: "curl-femoral-sentado",        name: "Curl femoral sentado",         muscle: "Pierna", sub: "Femoral" },
  { id: "hip-thrust",                  name: "Hip thrust",                   muscle: "Pierna", sub: "Glúteo", secondary: ["Femoral"] },
  { id: "patada-gluteo-polea",         name: "Patada de glúteo en polea",    muscle: "Pierna", sub: "Glúteo", secondary: ["Femoral"] },
  { id: "peso-muerto-rumano-barra",    name: "Peso muerto rumano con barra", muscle: "Pierna", sub: "Glúteo", secondary: ["Femoral"] },
  { id: "peso-muerto-rumano-mancuernas", name: "Peso muerto rumano con mancuernas", muscle: "Pierna", sub: "Glúteo", secondary: ["Femoral"] },
  { id: "aductor-externo-maquina",     name: "Aductor externo en máquina",    muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "aductor-interno-maquina",     name: "Aductor interno en máquina",    muscle: "Pierna", sub: "Cuádriceps" },
  { id: "hack-squat",                  name: "Hack squat",                   muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "prensa-piernas",              name: "Prensa de piernas",            muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "sentadilla-barra",            name: "Sentadilla con barra",         muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo", "Abdomen"] },
  { id: "sentadilla-pendular",         name: "Sentadilla pendular",          muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "zancadas-mancuernas",         name: "Zancadas con mancuernas",      muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "zancadas-bulgaras",           name: "Zancadas búlgaras",            muscle: "Pierna", sub: "Cuádriceps", secondary: ["Glúteo"] },
  { id: "extension-cuadriceps",        name: "Extensión de cuádriceps",      muscle: "Pierna", sub: "Cuádriceps" },
  { id: "gemelo-sentado",              name: "Extensión de gemelo sentado",  muscle: "Pierna", sub: "Gemelo" },
  { id: "gemelo-de-pie",               name: "Extensión de gemelo de pie",   muscle: "Pierna", sub: "Gemelo" },
];
function exerciseImgUrl(id){ return ASSETS_BASE + id + ".png"; }

// =======================================================================
// ZONA CARDIO
// =======================================================================
// Lista abierta a crecer: añadir un ejercicio nuevo aquí (más su imagen en
// assets/cardio/{id}.png) es lo único que hace falta — el resto de la
// pantalla, el guardado y los cómputos semanales/mensuales funcionan para
// cualquier ejercicio de esta lista automáticamente.
const CARDIO_LIBRARY = [
  { id: "bicicleta-estatica",  name: "Bicicleta estática" },
  { id: "cinta-de-andar",      name: "Cinta de andar" },
  { id: "eliptica",            name: "Elíptica" },
  { id: "maquina-de-escaleras", name: "Máquina de escaleras" },
];
const CARDIO_ASSETS_BASE = "assets/cardio/";
function cardioImgUrl(id){ return CARDIO_ASSETS_BASE + id + ".png"; }

function cardioSessionsInRange(days){
  const list = (state.cardioSessions || []);
  if(days == null) return list.slice();
  const cutoff = Date.now() - days * 86400000;
  return list.filter(s => new Date(s.date).getTime() >= cutoff);
}
function cardioTotals(sessions){
  return sessions.reduce((acc, s) => {
    acc.minutes += (s.minutes || 0);
    acc.calories += (s.calories || 0);
    return acc;
  }, { minutes: 0, calories: 0 });
}
function cardioTotalsForExercise(exerciseId, days){
  return cardioTotals(cardioSessionsInRange(days).filter(s => s.exerciseId === exerciseId));
}
function findExerciseByName(name){ return EXERCISE_LIBRARY.find(e => e.name === name); }

// -------------------- ICONOS (SVG en línea, sin emojis) --------------------
const ICON_TRAIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="9.5" width="3" height="5" rx="0.8"/><rect x="19.5" y="9.5" width="3" height="5" rx="0.8"/><rect x="5.3" y="7.5" width="2.4" height="9" rx="1"/><rect x="16.3" y="7.5" width="2.4" height="9" rx="1"/><line x1="7.7" y1="12" x2="16.3" y2="12"/></svg>`;
const ICON_PROGRESS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,16 9,10 13,14 21,5"/><polyline points="15,5 21,5 21,11"/></svg>`;
const ICON_PLANS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3.3a1 1 0 011-1h4a1 1 0 011 1V4"/><line x1="8" y1="10.5" x2="16" y2="10.5"/><line x1="8" y1="14" x2="16" y2="14"/><line x1="8" y1="17.5" x2="13" y2="17.5"/></svg>`;
const ICON_HISTORY = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><polyline points="12,9 12,13 14.8,14.8"/><line x1="9" y1="2" x2="15" y2="2"/></svg>`;
const ICON_CARDIO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-7 4 14 2-7h6"/></svg>`;
const ICON_SPARKLE = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.7 5.9 5.9 1.7-5.9 1.7-1.7 5.9-1.7-5.9-5.9-1.7 5.9-1.7z"/></svg>`;
const ICON_TRASH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,6 5,6 21,6"/><path d="M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2"/><path d="M19 6l-1 14a1 1 0 01-1 1H7a1 1 0 01-1-1L5 6"/><line x1="10" y1="10.5" x2="10" y2="17"/><line x1="14" y1="10.5" x2="14" y2="17"/></svg>`;
const ICON_EDIT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z"/></svg>`;
const ICON_CHEVRON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9,6 15,12 9,18"/></svg>`;
const ICON_LOCK_INLINE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;display:inline-block;vertical-align:-2px;margin-right:4px;"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>`;
const ICON_SCALE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8M12 8v8M8.5 12a3.5 3.5 0 007 0"/></svg>`;
const ICON_TIMER = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>`;
const ICON_TROPHY = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z"/><path d="M7 5H4a1 1 0 00-1 1 5 5 0 004 4.9M17 5h3a1 1 0 011 1 5 5 0 01-4 4.9"/></svg>`;

const API_BASE = "https://adeanfit-api.adeangomez873.workers.dev";
const AUTH_TOKEN_KEY = "adeanfit_auth_token";
const AUTH_USER_KEY = "adeanfit_auth_username";

let state = null;
let plans = [];            // [{id, name, createdAt, days:[{name, sub, exercises:[{name,sets,topSet?}]}]}]  (topSet = nº de serie, 1..sets)
let activePlanId = null;
let activeTab = "train";
let progressView = "carga";       // "carga" (progreso de peso levantado) | "peso" (peso corporal)
let progressPanelMode = "dia";       // "dia" | "rutina" | "ejercicio"
let progressPanelDayIndex = 0;
let progressPanelSessionDate = null; // fecha elegida para el informe del día; null = la más reciente
let progressPanelExercise = null;
let progressPanelSearch = "";
let progressPanelChartView = "series"; // "series" | "mensual"
let progressPanelRangeDays = null;   // null = todo, o 7/30/90
let weightChartRange = "absolute"; // "month" | "quarter" | "semester" | "year" | "absolute"
let userProfile = null; // { weightKg, heightCm, timeTraining, updatedAt }
let weightReminderDismissed = false;
let topSetReminderDismissed = false;

// Lleva la cuenta del "_rev" (nº de versión) de los datos que sabemos que
// hay en el servidor. El servidor sube este número en cada guardado y lo
// comprueba en cada PUT /data — así, si esta pestaña guarda con un "_rev"
// desfasado (por ejemplo, restaurada del bfcache con el día antiguo en
// memoria mientras otro dispositivo ya guardó algo más nuevo), el servidor
// RECHAZA el guardado en vez de sobrescribir. Ver apiSaveData() más abajo.
let localDataRev = 0;

const TIME_BRACKETS = [
  { id: "0-3",  label: "0-3 meses" },
  { id: "3-6",  label: "3-6 meses" },
  { id: "6-12", label: "6-12 meses" },
  { id: "1-2a", label: "1-2 años" },
  { id: "+2a",  label: "+2 años" },
];
function timeBracketLabel(id){
  const b = TIME_BRACKETS.find(x => x.id === id);
  return b ? b.label : id;
}

// Multiplicadores orientativos: 1RM esperado ≈ peso corporal (kg) × multiplicador,
// según el tiempo entrenando. Son una referencia aproximada general (peso + tiempo
// entrenando únicamente), no una medida clínica ni ajustada a caso individual.
// Solo cubre los grandes básicos donde existen estándares de fuerza conocidos.
const STRENGTH_STANDARDS = {
  "Press banca":             { "0-3":0.50, "3-6":0.70, "6-12":0.90, "1-2a":1.15, "+2a":1.40 },
  "Peso muerto":             { "0-3":0.75, "3-6":1.00, "6-12":1.35, "1-2a":1.75, "+2a":2.10 },
  "Press militar con barra": { "0-3":0.35, "3-6":0.45, "6-12":0.55, "1-2a":0.70, "+2a":0.85 },
  "Remo con barra":          { "0-3":0.45, "3-6":0.60, "6-12":0.75, "1-2a":0.95, "+2a":1.15 },
};
// Cada ejercicio de la biblioteca se asocia al básico de STRENGTH_STANDARDS
// biomecánicamente más parecido, con un coeficiente de ajuste (estimación
// orientativa, no un estándar certificado por ejercicio). Así se puede
// mostrar una línea de "peso esperado" para cualquier ejercicio, no solo
// para los 4 básicos. Abdomen y los ejercicios de gemelo quedan fuera a
// propósito (trabajo mayormente de peso corporal/repeticiones).
const EXERCISE_EXPECTED_MAP = {
  "Aperturas de pecho en máquina": { table:"Press banca", coef:0.30 },
  "Aperturas de pecho en poleas": { table:"Press banca", coef:0.30 },
  "Flexiones": { table:"Press banca", coef:0.50 },
  "Fondos en máquina": { table:"Press banca", coef:0.90 },
  "Fondos en paralelas": { table:"Press banca", coef:0.60 },
  "Press declinado con barra": { table:"Press banca", coef:0.95 },
  "Press de pecho en máquina": { table:"Press banca", coef:0.90 },
  "Press inclinado en máquina": { table:"Press banca", coef:0.85 },
  "Press inclinado con mancuernas": { table:"Press banca", coef:0.80 },
  "Press inclinado en Smith": { table:"Press banca", coef:0.85 },
  "Press plano con mancuernas": { table:"Press banca", coef:0.85 },
  "Press plano en Smith": { table:"Press banca", coef:0.95 },
  "Pull-over con mancuerna": { table:"Press banca", coef:0.40 },
  "Press banca": { table:"Press banca", coef:1.00 },
  "Dominadas": { table:"Remo con barra", coef:0.50 },
  "Encogimientos con mancuernas": { table:"Remo con barra", coef:1.30 },
  "Jalón al pecho": { table:"Remo con barra", coef:0.90 },
  "Jalón en máquina": { table:"Remo con barra", coef:0.90 },
  "Peso muerto": { table:"Peso muerto", coef:1.00 },
  "Remo con mancuernas": { table:"Remo con barra", coef:0.85 },
  "Remo con barra": { table:"Remo con barra", coef:1.00 },
  "Remo en máquina": { table:"Remo con barra", coef:0.95 },
  "Remo en T": { table:"Remo con barra", coef:1.00 },
  "Face pull": { table:"Remo con barra", coef:0.25 },
  "Extensión lumbar": { table:"Remo con barra", coef:0.30 },
  "Jalón con agarre cerrado supino": { table:"Remo con barra", coef:0.90 },
  "Elevaciones frontales con mancuernas": { table:"Press militar con barra", coef:0.25 },
  "Pajaritos": { table:"Press militar con barra", coef:0.20 },
  "Pec deck posterior invertido": { table:"Press militar con barra", coef:0.30 },
  "Press militar con mancuernas": { table:"Press militar con barra", coef:0.80 },
  "Aperturas de hombro en poleas": { table:"Press militar con barra", coef:0.20 },
  "Aperturas de hombro": { table:"Press militar con barra", coef:0.20 },
  "Press militar con barra": { table:"Press militar con barra", coef:1.00 },
  "Remo vertical": { table:"Press militar con barra", coef:0.60 },
  "Press militar en máquina": { table:"Press militar con barra", coef:0.90 },
  "Apertura de hombro en máquina": { table:"Press militar con barra", coef:0.30 },
  "Press Arnold": { table:"Press militar con barra", coef:0.75 },
  "Curl con barra recta": { table:"Remo con barra", coef:0.35 },
  "Curl con barra Z": { table:"Remo con barra", coef:0.35 },
  "Curl en polea": { table:"Remo con barra", coef:0.32 },
  "Curl concentrado": { table:"Remo con barra", coef:0.18 },
  "Curl martillo": { table:"Remo con barra", coef:0.32 },
  "Curl predicador con barra": { table:"Remo con barra", coef:0.28 },
  "Curl predicador con mancuernas": { table:"Remo con barra", coef:0.26 },
  "Curl predicador en máquina": { table:"Remo con barra", coef:0.30 },
  "Curl con mancuernas alterno": { table:"Remo con barra", coef:0.28 },
  "Curl bayesiano en polea": { table:"Remo con barra", coef:0.20 },
  "Patada de tríceps en polea": { table:"Press banca", coef:0.15 },
  "Extensión de tríceps trasnuca": { table:"Press banca", coef:0.30 },
  "Patada de tríceps con mancuerna": { table:"Press banca", coef:0.15 },
  "Press francés con barra Z": { table:"Press banca", coef:0.30 },
  "Press de tríceps en máquina": { table:"Press banca", coef:0.35 },
  "Flexión diamante de tríceps": { table:"Press banca", coef:0.40 },
  "Fondos en máquina de tríceps": { table:"Press banca", coef:0.35 },
  "Fondos libres de tríceps": { table:"Press banca", coef:0.40 },
  "Press cerrado con barra": { table:"Press banca", coef:0.85 },
  "Press francés con mancuernas": { table:"Press banca", coef:0.28 },
  "Press francés en polea": { table:"Press banca", coef:0.28 },
  "Extensión de tríceps en polea alta": { table:"Press banca", coef:0.30 },
  "Press de tríceps unilateral en polea": { table:"Press banca", coef:0.15 },
  "Curl femoral tumbado": { table:"Peso muerto", coef:0.35 },
  "Curl femoral sentado": { table:"Peso muerto", coef:0.35 },
  "Hip thrust": { table:"Peso muerto", coef:1.30 },
  "Patada de glúteo en polea": { table:"Peso muerto", coef:0.15 },
  "Peso muerto rumano con barra": { table:"Peso muerto", coef:0.80 },
  "Peso muerto rumano con mancuernas": { table:"Peso muerto", coef:0.70 },
  "Aductor externo en máquina": { table:"Peso muerto", coef:0.40 },
  "Aductor interno en máquina": { table:"Peso muerto", coef:0.40 },
  "Hack squat": { table:"Peso muerto", coef:1.10 },
  "Prensa de piernas": { table:"Peso muerto", coef:2.00 },
  "Sentadilla con barra": { table:"Peso muerto", coef:0.90 },
  "Sentadilla pendular": { table:"Peso muerto", coef:1.10 },
  "Zancadas con mancuernas": { table:"Peso muerto", coef:0.40 },
  "Zancadas búlgaras": { table:"Peso muerto", coef:0.35 },
  "Extensión de cuádriceps": { table:"Peso muerto", coef:0.50 },
  "Extensión de gemelo sentado": { table:"Peso muerto", coef:0.70 },
  "Extensión de gemelo de pie": { table:"Peso muerto", coef:0.70 },
};
function computeExpectedMax(exerciseName){
  if(!userProfile || !userProfile.weightKg || !userProfile.timeTraining) return null;
  const map = EXERCISE_EXPECTED_MAP[exerciseName];
  if(!map) return null;
  const table = STRENGTH_STANDARDS[map.table];
  if(!table) return null;
  const mult = table[userProfile.timeTraining];
  if(!mult) return null;
  return Math.round(userProfile.weightKg * mult * map.coef * 2) / 2; // redondeo a 0.5kg
}

// -------------------- CANDADO DE 7 DÍAS PARA ACTUALIZAR EL PESO --------------------
const WEIGHT_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

function canUpdateWeight(){
  if(!userProfile || !userProfile.weightUpdatedAt) return true;
  return (Date.now() - new Date(userProfile.weightUpdatedAt).getTime()) >= WEIGHT_COOLDOWN_MS;
}
function daysUntilWeightUpdate(){
  if(!userProfile || !userProfile.weightUpdatedAt) return 0;
  const elapsed = Date.now() - new Date(userProfile.weightUpdatedAt).getTime();
  const remainingMs = WEIGHT_COOLDOWN_MS - elapsed;
  if(remainingMs <= 0) return 0;
  return Math.ceil(remainingMs / (24*60*60*1000));
}
let plansView = "list";    // list | builder | ai | presets
let planDraft = null;      // { name, days: [{name, exercises:[{name, sets}]}] }

// =======================================================================
// EDICIÓN "SOLO PARA HOY" EN LA PESTAÑA ENTRENAR
// =======================================================================
// Permite cambiar de ejercicio, o añadir/quitar series o ejercicios,
// SOLO para la sesión que se está entrenando ahora mismo — la rutina
// guardada (plans[]) nunca se toca. Se guarda en memoria, ligado al
// plan+día concreto; si cambias de día o recargas la página, vuelve a
// partir de la rutina original.
let sessionOverride = null; // { planId, dayIndex, exercises: [{name, sets}] }

function getTrainExercises(day){
  if(sessionOverride && sessionOverride.planId === (activePlanId||null) && sessionOverride.dayIndex === state.currentDayIndex){
    return sessionOverride.exercises;
  }
  sessionOverride = {
    planId: activePlanId || null,
    dayIndex: state.currentDayIndex,
    exercises: day.exercises.map(e => ({ name: e.name, sets: e.sets, topSet: e.topSet || 0 }))
  };
  return sessionOverride.exercises;
}
function clearSessionOverride(){
  sessionOverride = null;
}
let aiGeneratedPlan = null; // plan propuesto por la IA, pendiente de revisar/guardar

let currentUser = null;
let authToken = null;
let authMode = "login";   // solo "login" — no hay auto-registro
let authBusy = false;

function activePlan(){ return plans.find(p => p.id === activePlanId) || plans[0] || null; }
function activeDays(){ const p = activePlan(); return p ? p.days : []; }

function newPlanId(){ return "plan_" + Date.now() + "_" + Math.random().toString(36).slice(2,7); }

// -------------------- SESIÓN LOCAL (recordar el token en este dispositivo) --------------------
function loadLocalSession(){
  try{
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const username = localStorage.getItem(AUTH_USER_KEY);
    if(token && username) return { token, username };
  }catch(e){}
  return null;
}
function saveLocalSession(token, username){
  try{
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, username);
  }catch(e){}
}
function clearLocalSession(){
  try{
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
  }catch(e){}
}

// -------------------- LLAMADAS AL SERVIDOR (Cloudflare Worker) --------------------
async function apiFetch(path, options = {}){
  const res = await fetch(API_BASE + path, {
    ...options,
    cache: "no-store",
    referrerPolicy: "no-referrer",
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { "Authorization": "Bearer " + authToken } : {}),
      ...(options.headers || {})
    }
  });
  let data = {};
  try{ data = await res.json(); }catch(e){}
  if(!res.ok){
    const e = new Error(data.error || ("Error del servidor (" + res.status + ")"));
    e.status = res.status;
    e.data = data;
    throw e;
  }
  return data;
}

async function apiLogin(username, password){
  return apiFetch("/login", { method: "POST", body: JSON.stringify({ username, password }) });
}
async function apiChangePassword(oldPassword, newPassword){
  return apiFetch("/change-password", { method: "POST", body: JSON.stringify({ oldPassword, newPassword }) });
}
async function apiAnalyzeProgress(){
  return apiFetch("/ai/analyze", { method: "POST" });
}
async function apiGeneratePlan(brief){
  return apiFetch("/ai/generate-plan", { method: "POST", body: JSON.stringify({ brief }) });
}
async function apiLogout(){
  try{ await apiFetch("/logout", { method: "POST" }); }catch(e){}
}
async function apiGetData(){
  const data = await apiFetch("/data", { method: "GET" });
  if(data && typeof data._rev === "number") localDataRev = data._rev;
  return data;
}
async function apiSaveData(){
  try{
    const result = await apiFetch("/data", {
      method: "PUT",
      body: JSON.stringify({ plans, activePlanId, state, profile: userProfile, _rev: localDataRev })
    });
    if(typeof result._rev === "number") localDataRev = result._rev;
    return result;
  }catch(e){
    if(e.status === 409 && e.data){
      // El servidor ha rechazado el guardado porque hay datos más nuevos
      // (guardados desde otra pestaña o dispositivo) de los que esta
      // pestaña sabía. Nos ponemos al día con esos datos y avisamos, en
      // vez de arriesgarnos a perder progreso guardado en otro sitio.
      const fresh = e.data;
      plans = Array.isArray(fresh.plans) ? fresh.plans : plans;
      activePlanId = (fresh.activePlanId && plans.some(p=>p.id===fresh.activePlanId)) ? fresh.activePlanId : activePlanId;
      state = (fresh.state && typeof fresh.state === "object") ? fresh.state : state;
      if(!Array.isArray(state.cardioSessions)) state.cardioSessions = [];
      userProfile = fresh.profile || userProfile;
      if(typeof fresh._rev === "number") localDataRev = fresh._rev;
      try{ if(currentUser && document.getElementById("main")) render(); }catch(err){}
      const conflictErr = new Error("Se han detectado cambios más recientes guardados desde otra pestaña o dispositivo. Se han recargado los datos actuales para no perder información — revisa la pantalla y repite la acción si todavía hace falta.");
      conflictErr.isStaleConflict = true;
      throw conflictErr;
    }
    throw e;
  }
}

// Guarda en el servidor; si falla, avisa con el motivo real (no un mensaje generico)
async function syncToServer(){
  try{
    await apiSaveData();
  }catch(e){
    console.error("Error guardando en el servidor", e);
    alert("No se pudo guardar en el servidor: " + e.message);
  }
}

// Carga los datos del usuario ya autenticado; si no tiene nada aún, siembra la rutina clásica
async function loadUserData(){
  const data = await apiGetData();
  userProfile = (data && data.profile) ? data.profile : null;
  if(data && Array.isArray(data.plans) && data.plans.length > 0){
    plans = data.plans;
    activePlanId = data.activePlanId && plans.some(p=>p.id===data.activePlanId) ? data.activePlanId : plans[0].id;
    state = data.state && typeof data.state === "object" ? data.state : { currentDayIndex: 0, sessions: [] };
    if(!Array.isArray(state.cardioSessions)) state.cardioSessions = [];
  } else {
    const seedPlan = {
      id: "default",
      name: "Rutina clásica (5 días)",
      createdAt: new Date().toISOString(),
      days: DEFAULT_DAYS_SEED.map(d => ({ name: d.name, sub: d.sub, exercises: d.exercises.map(e=>({...e})) }))
    };
    plans = [seedPlan];
    activePlanId = seedPlan.id;
    state = { currentDayIndex: 0, sessions: [] };
    await syncToServer();
  }
  await migrateExerciseNames();
}

// Algunas cuentas creadas antes de que la librería cerrada quedara fijada
// pueden tener nombres de ejercicio antiguos guardados en sus rutinas y su
// historial (p. ej. variantes de "Pec deck / Aperturas de pecho" en vez de
// "Aperturas de pecho en máquina"). Esto rompe el enlace con la foto y las
// estadísticas del ejercicio. Usamos coincidencia flexible (sin depender de
// una cadena exacta) para no fallar por tildes, mayúsculas o pequeñas
// erratas ("pec dec" vs "pec deck", con o sin espacios en las barras, etc.)
function normalizeForMigration(s){
  return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}
function migratedExerciseName(name){
  const n = normalizeForMigration(name);
  if(n.includes("pec dec") || n.includes("pec-deck") || (n.includes("pecdeck"))){
    return "Aperturas de pecho en máquina";
  }
  if(n === normalizeForMigration("Aperturas de pecho")){
    return "Aperturas de pecho en máquina";
  }
  if(n.includes("remo") && n.includes(" t") || n.includes("remo t") || n.includes("remo en barra t")){
    if(name !== "Remo en T") return "Remo en T";
  }
  if(n.includes("bayesian") || n.includes("bayesiano")){
    if(name !== "Curl bayesiano en polea") return "Curl bayesiano en polea";
  }
  // Ejercicios de la rutina por defecto que no coincidían con la biblioteca
  // cerrada (se detectó porque las rutinas de usuarios antiguos los tenían
  // con nombres distintos a los oficiales). Coincidencia flexible para no
  // depender de tildes/mayúsculas exactas.
  if(n.includes("curl") && n.includes("biceps") && n.includes("barra") && n.includes("z")){
    if(name !== "Curl con barra Z") return "Curl con barra Z";
  }
  if(n.includes("triceps") && n.includes("unilateral")){
    if(name !== "Press de tríceps unilateral en polea") return "Press de tríceps unilateral en polea";
  }
  if(n.includes("curl") && n.includes("triceps") && n.includes("barra") && n.includes("v")){
    if(name !== "Extensión de tríceps en polea alta") return "Extensión de tríceps en polea alta";
  }
  if(n.includes("fondos") && n.includes("maquina") && n.includes("libres")){
    if(name !== "Fondos en máquina de tríceps") return "Fondos en máquina de tríceps";
  }
  if(n === normalizeForMigration("Curl predicador")){
    if(name !== "Curl predicador en máquina") return "Curl predicador en máquina";
  }
  if(n.includes("remo") && n.includes("pronado")){
    if(name !== "Jalón con agarre cerrado supino") return "Jalón con agarre cerrado supino";
  }
  // Ejercicios de pierna/abdomen de la rutina por defecto que no coincidían
  // con la biblioteca cerrada (usaban nombres cortos/genéricos en vez del
  // nombre exacto de la biblioteca). Coincidencia EXACTA (no flexible) para
  // no confundir, por ejemplo, "Peso muerto rumano" con la variante ya
  // correcta "Peso muerto rumano con barra", que contiene ese mismo texto.
  if(n === normalizeForMigration("Crunch abdominal")){
    return "Crunch de abdomen en polea";
  }
  if(n === normalizeForMigration("Aductores")){
    return "Aductor externo en máquina";
  }
  if(n === normalizeForMigration("Prensa")){
    return "Prensa de piernas";
  }
  if(n === normalizeForMigration("Femoral sentado")){
    return "Curl femoral sentado";
  }
  if(n === normalizeForMigration("Búlgaras")){
    return "Zancadas búlgaras";
  }
  if(n === normalizeForMigration("Curl de gemelo")){
    return "Extensión de gemelo sentado";
  }
  if(n === normalizeForMigration("Peso muerto rumano")){
    return "Peso muerto rumano con mancuernas";
  }
  if(n === normalizeForMigration("Crunch invertido")){
    return "Dragon flags de abdomen";
  }
  if(n === normalizeForMigration("Rotaciones de oblicuos")){
    return "Rotación de oblicuos en poleas";
  }
  return name;
}
async function migrateExerciseNames(){
  let changed = false;
  const fix = (name) => migratedExerciseName(name);

  (plans || []).forEach(plan => {
    (plan.days || []).forEach(day => {
      (day.exercises || []).forEach(ex => {
        const fixed = fix(ex.name);
        if(fixed !== ex.name){ ex.name = fixed; changed = true; }
      });
    });
  });

  if(state && Array.isArray(state.sessions)){
    state.sessions.forEach(sess => {
      (sess.exercises || []).forEach(ex => {
        const fixed = fix(ex.name);
        if(fixed !== ex.name){ ex.name = fixed; changed = true; }
      });
    });
  }

  if(changed) await syncToServer();
}

// -------------------- HELPERS DE FECHA --------------------
function isoWeekKey(d){
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(),0,1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1)/7);
  return date.getUTCFullYear() + "-W" + String(weekNo).padStart(2,"0");
}
function monthKey(d){ return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0"); }
function fmtDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString("es-ES", { day:"2-digit", month:"short", year:"numeric" });
}

// =======================================================================
// APP (con cuentas cerradas: los usuarios los crea el administrador)
// =======================================================================
function initials(name){ return String(name||"").trim().slice(0,2).toUpperCase(); }
function avatarHtml(extraClass){
  const cls = "avatar" + (extraClass ? " " + extraClass : "");
  if(userProfile && safeAvatarUrl(userProfile.avatarBase64)){
    return `<div class="${cls}" style="background-image:url('${safeAvatarUrl(userProfile.avatarBase64)}')"></div>`;
  }
  return `<div class="${cls}">${escHtml(initials(currentUser))}</div>`;
}

function onboardingScreenHtml(){
  const optionsHtml = TIME_BRACKETS.map(b => `<option value="${b.id}">${b.label}</option>`).join("");
  return `
    <div class="auth-wrap">
      <img class="auth-logo" src="assets/icon-192.png" width="96" height="96" alt="Adeanfit">
      <h1 class="auth-title display">ANTES DE EMPEZAR</h1>
      <div class="auth-sub">Necesitamos estos datos para poder comparar tu progreso con la evolución esperada según tu experiencia. Solo se pide una vez.</div>
      <div class="auth-card">
        <div class="auth-error" id="onboardError"></div>
        <form id="onboardForm">
          <div class="field-group">
            <label>Peso actual (kg)</label>
            <input type="number" id="obWeight" step="0.1" min="30" max="300" placeholder="p. ej. 78">
          </div>
          <div class="field-group">
            <label>Altura actual (cm)</label>
            <input type="number" id="obHeight" step="1" min="120" max="230" placeholder="p. ej. 178">
          </div>
          <div class="field-group">
            <label>Tiempo entrenando</label>
            <select id="obTime">
              <option value="">Selecciona…</option>
              ${optionsHtml}
            </select>
          </div>
          <button type="submit" class="btn-primary" id="onboardSubmit">Guardar y continuar</button>
        </form>
      </div>
    </div>
  `;
}

async function onOnboardSubmit(e){
  e.preventDefault();
  const errEl = document.getElementById("onboardError");
  errEl.classList.remove("show");

  const weight = parseFloat(document.getElementById("obWeight").value);
  const height = parseFloat(document.getElementById("obHeight").value);
  const time = document.getElementById("obTime").value;

  if(!weight || weight < 30 || weight > 300){
    errEl.textContent = "Introduce un peso válido (entre 30 y 300 kg).";
    errEl.classList.add("show");
    return;
  }
  if(!height || height < 120 || height > 230){
    errEl.textContent = "Introduce una altura válida (entre 120 y 230 cm).";
    errEl.classList.add("show");
    return;
  }
  if(!time){
    errEl.textContent = "Selecciona cuánto tiempo llevas entrenando.";
    errEl.classList.add("show");
    return;
  }

  const btn = document.getElementById("onboardSubmit");
  btn.disabled = true; btn.textContent = "Guardando…";

  userProfile = { weightKg: weight, heightCm: height, timeTraining: time, weightUpdatedAt: new Date().toISOString(), updatedAt: new Date().toISOString(), weightHistory: [], consents: pendingConsents };
  userProfile.weightHistory.push({ date: userProfile.weightUpdatedAt, weightKg: weight });
  try{
    await apiSaveData();
    renderApp();
  }catch(e){
    userProfile = null;
    errEl.textContent = "No se pudo guardar: " + e.message;
    errEl.classList.add("show");
  } finally {
    btn.disabled = false; btn.textContent = "Guardar y continuar";
  }
}

function renderApp(){
  const app = document.getElementById("app");
  document.body.classList.toggle("auth-mode", !currentUser || (currentUser && !userProfile) || needsConsent());

  if(!currentUser){
    app.innerHTML = authScreenHtml();
    wireAuthEvents();
    return;
  }

  if(needsConsent()){
    app.innerHTML = consentScreenHtml();
    wireConsentEvents();
    return;
  }

  if(!userProfile){
    app.innerHTML = onboardingScreenHtml();
    document.getElementById("onboardForm").addEventListener("submit", onOnboardSubmit);
    return;
  }

  app.innerHTML = `
    <header class="top">
      <div class="brand">
        <img src="data:image/png;base64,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" alt="Adeanfit" style="width:44px;height:44px;border-radius:11px;margin-right:10px;flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,0.4);">
        <h1 class="display">ADEANEASYFIT</h1>
        <div class="brand-right">
          <div class="account-pill" id="accountPill">
            ${avatarHtml()}
            <span class="uname">${escHtml(currentUser)}</span>
          </div>
        </div>
      </div>
      <div class="tag" id="headerTag">Cargando…</div>
      <div class="track" id="track"></div>
      <div class="track-labels" id="trackLabels"></div>
    </header>
    <main id="main">
      <div class="loading"><div class="spinner"></div><div>Cargando tu progreso…</div></div>
    </main>
    <div id="restTimerWidget"></div>
    <nav class="tabs">
      <button data-tab="train" class="active"><span class="ic">${ICON_TRAIN}</span>Entrenar</button>
      <button data-tab="cardio"><span class="ic">${ICON_CARDIO}</span>Cardio</button>
      <button data-tab="plans"><span class="ic">${ICON_PLANS}</span>Rutinas</button>
      <button data-tab="progress"><span class="ic">${ICON_PROGRESS}</span>Progreso</button>
      <button data-tab="history"><span class="ic">${ICON_HISTORY}</span>Historial</button>
    </nav>
  `;
  document.getElementById("accountPill").addEventListener("click", showAccountModal);
  // Ordenador (ratón): pulsar el logo o el título recarga la página y vuelve a Entrenar
  // (al cargar, la app siempre arranca en esa pestaña; el borrador del entrenamiento se conserva).
  if(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches){
    const volverInicio = ()=>{ activeTab = "train"; location.reload(); };
    document.querySelectorAll(".brand > img, .brand > h1").forEach(el=>{
      el.classList.add("brand-home");
      el.setAttribute("role", "link");
      el.setAttribute("tabindex", "0");
      el.setAttribute("title", "Recargar e ir a Entrenar");
      el.addEventListener("click", volverInicio);
      el.addEventListener("keydown", e=>{ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); volverInicio(); } });
    });
  }
  document.querySelectorAll("nav.tabs button").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      if(btn.dataset.tab === activeTab) return;
      activeTab = btn.dataset.tab;
      const main = document.getElementById("main");
      if(main){ main.style.opacity = "0"; }
      window.scrollTo({top:0, behavior:"smooth"});
      setTimeout(()=>{
        render();
        const m = document.getElementById("main");
        if(m){ m.style.opacity = "1"; }
      }, 90);
    });
  });
  render();
}

function authScreenHtml(){
  return `
    <div class="auth-wrap">
      <img class="auth-logo" src="assets/icon-192.png" width="96" height="96" alt="Adeanfit">
      <h1 class="auth-title display">ADEANFIT</h1>
      <div class="auth-sub">Circuito de entreno personal. El acceso lo gestiona el administrador — si no tienes cuenta, pídesela.</div>
      <div class="auth-card">
        <div class="auth-error" id="authError"></div>
        <form id="authForm">
          <div class="field-group">
            <label>Usuario</label>
            <input type="text" id="authUser" autocomplete="username" autocapitalize="none" placeholder="tu usuario">
          </div>
          <div class="field-group">
            <label>Contraseña</label>
            <input type="password" id="authPass" autocomplete="current-password" placeholder="••••••••">
          </div>
          <button type="submit" class="btn-primary" id="authSubmit">Entrar</button>
        </form>
      </div>
    </div>
  `;
}

function wireAuthEvents(){
  document.getElementById("authForm").addEventListener("submit", onAuthSubmit);
}

function showAuthError(msg){
  const el = document.getElementById("authError");
  el.textContent = msg;
  el.classList.add("show");
}

async function onAuthSubmit(e){
  e.preventDefault();
  if(authBusy) return;
  const errEl = document.getElementById("authError");
  errEl.classList.remove("show");
  const username = document.getElementById("authUser").value.trim();
  const password = document.getElementById("authPass").value;

  if(!username || !password){
    showAuthError("Rellena usuario y contraseña.");
    return;
  }

  authBusy = true;
  const submitBtn = document.getElementById("authSubmit");
  submitBtn.disabled = true;
  submitBtn.textContent = "Un momento…";

  try{
    const res = await apiLogin(username, password);
    authToken = res.token;
    currentUser = res.username || username;
    saveLocalSession(authToken, currentUser);
    await loadUserData();
    renderApp();
    return;
  }catch(e){
    showAuthError(e.message || "No se pudo iniciar sesión.");
  } finally {
    authBusy = false;
    const btn = document.getElementById("authSubmit");
    if(btn){ btn.disabled = false; btn.textContent = "Entrar"; }
  }
}

// Cierra cualquier modal con una animación suave de salida, en vez de desaparecer de golpe
function closeModal(overlay){
  if(!overlay) return;
  overlay.classList.add("closing");
  setTimeout(()=> overlay.remove(), 180);
}

function showAccountModal(){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  const locked = !canUpdateWeight();
  let weightLine = "";
  if(userProfile && userProfile.weightKg){
    weightLine = `Peso actual: <b>${escHtml(userProfile.weightKg)} kg</b>`;
    if(userProfile.weightUpdatedAt){
      const daysAgo = Math.floor((Date.now() - new Date(userProfile.weightUpdatedAt).getTime()) / (24*60*60*1000));
      weightLine += ` <span style="color:var(--text-faint);">· actualizado hace ${daysAgo} día${daysAgo===1?'':'s'}</span>`;
    }
  }
  overlay.innerHTML = `
    <div class="modal-sheet">
      ${avatarHtml("avatar-lg")}
      <h3 style="text-align:center;">${escHtml(currentUser)}</h3>
      <div class="modal-sub" style="text-align:center;">Sesión iniciada en este dispositivo</div>
      <div class="avatar-actions">
        <button class="btn-secondary" id="changeAvatarBtn">Cambiar foto de perfil</button>
        ${userProfile && userProfile.avatarBase64 ? `<button class="btn-secondary" id="removeAvatarBtn">Quitar foto</button>` : ``}
      </div>
      <div class="avatar-hint">Usa una foto adecuada — nada explícito ni ilegal. El administrador puede revisarla y quitarla si hace falta.</div>
      <input type="file" id="avatarFileInput" accept="image/*" style="display:none;">
      ${weightLine ? `<div class="hint" style="text-align:left;margin-top:-8px;margin-bottom:14px;">${weightLine}</div>` : ``}
      <button class="btn-secondary" id="updateWeightBtn" ${locked ? "disabled" : ""}>
        ${locked ? `${ICON_LOCK_INLINE} Podrás actualizar el peso en ${daysUntilWeightUpdate()} día${daysUntilWeightUpdate()===1?'':'s'}` : "Introducir peso en ayunas"}
      </button>
      <button class="btn-secondary" id="changePassBtn">Cambiar contraseña</button>
      <button class="btn-secondary" id="recordatoriosBtn">🔔 Recordatorios de entreno</button>
      <button class="btn-secondary" data-legal-open="privacidad">Política de Privacidad y Cookies</button>
      <button class="btn-secondary" data-legal-open="aviso">Aviso Legal</button>
      <button class="btn-secondary" data-legal-open="condiciones">Condiciones de Uso</button>
      <button class="btn-primary" id="logoutBtn" style="background:var(--card-2);color:var(--text);border:1px solid var(--line);margin-top:10px;">Cerrar sesión</button>
      <button class="btn-secondary" id="closeModalBtn">Cancelar</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("closeModalBtn").addEventListener("click", ()=> closeModal(overlay));
  overlay.querySelectorAll("[data-legal-open]").forEach(b=> b.addEventListener("click", ()=>{
    closeModal(overlay);
    showLegalDoc(b.dataset.legalOpen);
  }));
  document.getElementById("logoutBtn").addEventListener("click", async ()=>{
    closeModal(overlay);
    await apiLogout();
    clearLocalSession();
    currentUser = null; authToken = null; state = null; plans = []; activePlanId = null; userProfile = null; pendingConsents = null; weightReminderDismissed = false; topSetReminderDismissed = false;
    activeTab = "train";
    renderApp();
  });
  document.getElementById("changePassBtn").addEventListener("click", ()=>{
    closeModal(overlay);
    showChangePasswordModal();
  });
  document.getElementById("recordatoriosBtn").addEventListener("click", ()=>{
    closeModal(overlay);
    showRecordatoriosModal();
  });
  if(!locked){
    document.getElementById("updateWeightBtn").addEventListener("click", ()=>{
      closeModal(overlay);
      showUpdateWeightModal();
    });
  }
  wireAvatarControls(overlay);
}

// -------------------- RECORDATORIOS DE ENTRENO (notificaciones push) --------------------
// El cliente elige días y hora; el servidor le manda el aviso a esa hora
// (hora de España) con el día de la rutina que le toca. También avisa
// cuando el entrenador le pone una rutina nueva, y la propia app felicita
// al completar la semana. Los textos no muestran kilos ni datos de salud.
const DIAS_RECORDATORIO = [[1,"L","lunes"],[2,"M","martes"],[3,"X","miércoles"],[4,"J","jueves"],[5,"V","viernes"],[6,"S","sábado"],[7,"D","domingo"]];
const MENSAJES_CONSTANCIA = [
  ["¡Semana completada! 🏆", "Has hecho todos tus entrenos. Así se construyen los resultados 💪"],
  ["Constancia de 10 🔟", "Semana redonda, {nombre}. Disfruta del descanso 😌"],
  ["Objetivo semanal cumplido ✅", "Cada semana como esta te acerca a tu meta. ¡Enhorabuena! 🎉"],
];
function pushSoportado(){ return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
function esIOS(){ return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
function esAppInstalada(){ return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; }
function claveRecordatorios(){ return "adeanfit.recordatorios." + currentUser; }
function primerNombre(){
  const p = String(currentUser || "").split(/[._\-\s]+/)[0] || "";
  return p ? p.charAt(0).toUpperCase() + p.slice(1) : "";
}
function base64UrlABytes(str){
  const s = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}
async function registrarServiceWorker(){
  if(!("serviceWorker" in navigator)) return null;
  try{ return await navigator.serviceWorker.register("sw.js"); }
  catch(e){ console.error("No se pudo registrar el service worker", e); return null; }
}

async function activarPushEnEsteMovil(){
  // El permiso se pide lo primero, dentro del toque del usuario (iPhone lo exige).
  const permiso = await Notification.requestPermission();
  if(permiso !== "granted") throw new Error("Las notificaciones están bloqueadas. Actívalas para esta web en los ajustes del navegador y vuelve a intentarlo.");
  await registrarServiceWorker();
  const reg = await navigator.serviceWorker.ready;
  const { publicKey } = await apiFetch("/push", { method: "GET" });
  let sub = await reg.pushManager.getSubscription();
  if(!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64UrlABytes(publicKey) });
  return sub.toJSON();
}
async function desactivarPushEnEsteMovil(){
  const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
  const sub = reg ? await reg.pushManager.getSubscription() : null;
  if(sub){
    await apiFetch("/push/baja", { method: "POST", body: JSON.stringify({ endpoint: sub.endpoint }) });
    await sub.unsubscribe().catch(()=>{});
  }
}

function showRecordatoriosModal(){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  const horas = Array.from({ length: 18 }, (_, i) => i + 6);
  let prefs = { active: false, days: [1, 3, 5], hour: 18 };
  let aviso = "";
  if(!pushSoportado()){
    aviso = esIOS() && !esAppInstalada()
      ? "En iPhone, primero añade la app a la pantalla de inicio (botón Compartir → «Añadir a pantalla de inicio») y ábrela desde ese icono. Después vuelve aquí."
      : "Este navegador no permite notificaciones. Prueba con Chrome en Android o con la app añadida a la pantalla de inicio del iPhone.";
  }
  const pintar = () => {
    overlay.innerHTML = `
      <div class="modal-sheet">
        <h3>Recordatorios de entreno</h3>
        <div class="modal-sub">Un aviso con ánimo los días que entrenas, otro si llevas 3 días sin entrenar, uno al completar la semana y otro cuando tu entrenador te ponga una rutina nueva.</div>
        ${aviso ? `<div class="hint" style="text-align:left;margin-bottom:12px;color:var(--down);">${escHtml(aviso)}</div>` : ``}
        <label class="consent-row"><input type="checkbox" id="recActivo" ${prefs.active ? "checked" : ""} ${aviso ? "disabled" : ""}><span>Recibir recordatorios en este móvil</span></label>
        <div id="recOpciones" style="${prefs.active ? "" : "display:none;"}">
          <div class="field-group" style="margin-top:12px;">
            <label id="recDiasLabel">Días de entreno</label>
            <div class="filter-row" role="group" aria-labelledby="recDiasLabel" style="flex-wrap:wrap;">
              ${DIAS_RECORDATORIO.map(([n, corto, largo]) => `<button type="button" data-dia="${n}" class="${prefs.days.includes(n) ? "active" : ""}" aria-pressed="${prefs.days.includes(n)}" aria-label="${largo}" style="min-width:44px;min-height:44px;">${corto}</button>`).join("")}
            </div>
          </div>
          <div class="field-group">
            <label for="recHora">Hora del aviso</label>
            <select id="recHora">${horas.map(h => `<option value="${h}" ${h === prefs.hour ? "selected" : ""}>${String(h).padStart(2, "0")}:00</option>`).join("")}</select>
          </div>
        </div>
        <div class="hint" style="text-align:left;margin:10px 0;">Los avisos no muestran tus kilos ni datos de salud, porque se ven con el móvil bloqueado.</div>
        <div id="recMsg" class="hint" style="text-align:left;"></div>
        <button type="button" class="btn-primary" id="recGuardar" ${aviso ? "disabled" : ""}>Guardar</button>
        <button type="button" class="btn-secondary" id="recCerrar">Cerrar</button>
      </div>`;
    overlay.querySelector("#recActivo").addEventListener("change", (e) => {
      prefs.active = e.target.checked;
      overlay.querySelector("#recOpciones").style.display = prefs.active ? "" : "none";
    });
    overlay.querySelectorAll("[data-dia]").forEach(b => b.addEventListener("click", () => {
      const n = Number(b.dataset.dia);
      prefs.days = prefs.days.includes(n) ? prefs.days.filter(d => d !== n) : [...prefs.days, n].sort();
      b.classList.toggle("active", prefs.days.includes(n));
      b.setAttribute("aria-pressed", String(prefs.days.includes(n)));
    }));
    overlay.querySelector("#recHora").addEventListener("change", (e) => { prefs.hour = Number(e.target.value); });
    overlay.querySelector("#recCerrar").addEventListener("click", () => closeModal(overlay));
    overlay.querySelector("#recGuardar").addEventListener("click", guardar);
  };
  const guardar = async () => {
    const btn = overlay.querySelector("#recGuardar");
    const msg = overlay.querySelector("#recMsg");
    if(prefs.active && prefs.days.length === 0){ msg.textContent = "Elige al menos un día."; msg.style.color = "var(--down)"; return; }
    btn.disabled = true; btn.textContent = "Guardando…";
    try{
      if(prefs.active){
        const subscription = await activarPushEnEsteMovil();
        await apiFetch("/push", { method: "POST", body: JSON.stringify({ subscription, reminders: prefs }) });
        msg.textContent = "Guardado. Te avisaremos a las " + String(prefs.hour).padStart(2, "0") + ":00 los días elegidos 💪";
      } else {
        await apiFetch("/push", { method: "POST", body: JSON.stringify({ reminders: prefs }) });
        await desactivarPushEnEsteMovil();
        msg.textContent = "Recordatorios desactivados en este móvil.";
      }
      try{ localStorage.setItem(claveRecordatorios(), prefs.active ? "1" : "0"); }catch(e){}
      msg.style.color = "var(--steel)";
    }catch(e){
      msg.textContent = "No se pudo guardar: " + e.message;
      msg.style.color = "var(--down)";
    }finally{
      btn.disabled = false; btn.textContent = "Guardar";
    }
  };
  pintar();
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e) => { if(e.target === overlay) closeModal(overlay); });
  if(!aviso){
    apiFetch("/push", { method: "GET" }).then(r => {
      if(r && r.reminders && document.body.contains(overlay)){
        prefs = r.reminders;
        // Si este móvil ya no tiene permiso, se muestra apagado aunque el servidor lo tenga activo.
        if(Notification.permission !== "granted") prefs.active = false;
        pintar();
      }
    }).catch(()=>{});
  }
}

// Felicitación local al guardar el último entreno de la semana (lunes a domingo).
function avisarSiSemanaCompletada(){
  try{
    if(!("Notification" in window) || Notification.permission !== "granted") return;
    if(localStorage.getItem(claveRecordatorios()) !== "1") return;
    const plan = activePlan();
    const n = plan && Array.isArray(plan.days) ? plan.days.length : 0;
    if(!n) return;
    const lunes = new Date();
    lunes.setHours(0, 0, 0, 0);
    lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
    const hechas = state.sessions.filter(s => s.planId === plan.id && new Date(s.date) >= lunes).length;
    if(hechas !== n) return;
    const clave = claveRecordatorios() + ".ultimoConstancia";
    const ultimo = Number(localStorage.getItem(clave));
    const candidatos = MENSAJES_CONSTANCIA.map((m, i) => i).filter(i => i !== ultimo);
    const i = candidatos[Math.floor(Math.random() * candidatos.length)];
    localStorage.setItem(clave, String(i));
    const titulo = MENSAJES_CONSTANCIA[i][0];
    const cuerpo = MENSAJES_CONSTANCIA[i][1].replace("{nombre}", primerNombre());
    const opciones = { body: cuerpo, icon: "assets/icon-192.png", tag: "constancia" };
    navigator.serviceWorker.getRegistration().then(reg => {
      if(reg) reg.showNotification(titulo, opciones); else new Notification(titulo, opciones);
    }).catch(()=>{});
  }catch(e){ console.warn("Aviso de semana completada no mostrado", e); }
}

// -------------------- FOTO DE PERFIL --------------------
const AVATAR_SIZE = 200;           // lado del cuadrado final, en píxeles
const AVATAR_JPEG_QUALITY = 0.78;  // calidad de compresión (0-1)
const AVATAR_MAX_FILE_MB = 8;      // tamaño máximo del archivo original que aceptamos

// Recorta la imagen a un cuadrado centrado y la reduce de tamaño, para no
// guardar fotos enormes (cada guardado manda todo el perfil, así que
// conviene que la foto pese poco). Devuelve una cadena "data:image/jpeg;..."
function resizeImageToSquareDataUrl(file, size, quality){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onerror = ()=> reject(new Error("No se pudo leer el archivo."));
    reader.onload = ()=>{
      const img = new Image();
      img.onerror = ()=> reject(new Error("El archivo no es una imagen válida."));
      img.onload = ()=>{
        const canvas = document.createElement("canvas");
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2, sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function wireAvatarControls(overlay){
  const changeBtn = document.getElementById("changeAvatarBtn");
  const removeBtn = document.getElementById("removeAvatarBtn");
  const fileInput = document.getElementById("avatarFileInput");
  if(!changeBtn || !fileInput) return;

  changeBtn.addEventListener("click", ()=> fileInput.click());

  fileInput.addEventListener("change", async (e)=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    if(!file.type.startsWith("image/")){
      alert("Selecciona un archivo de imagen (JPG, PNG…).");
      fileInput.value = "";
      return;
    }
    if(file.size > AVATAR_MAX_FILE_MB * 1024 * 1024){
      alert(`La imagen pesa demasiado (máximo ${AVATAR_MAX_FILE_MB}MB). Prueba con otra o haz una captura más pequeña.`);
      fileInput.value = "";
      return;
    }
    changeBtn.disabled = true;
    changeBtn.textContent = "Procesando…";
    try{
      const dataUrl = await resizeImageToSquareDataUrl(file, AVATAR_SIZE, AVATAR_JPEG_QUALITY);
      userProfile.avatarBase64 = dataUrl;
      await apiSaveData();
      closeModal(overlay);
      renderApp();
    }catch(err){
      alert("No se pudo actualizar la foto: " + err.message);
    }finally{
      changeBtn.disabled = false;
      changeBtn.textContent = "Cambiar foto de perfil";
      fileInput.value = "";
    }
  });

  if(removeBtn){
    removeBtn.addEventListener("click", async ()=>{
      removeBtn.disabled = true;
      removeBtn.textContent = "Quitando…";
      try{
        userProfile.avatarBase64 = null;
        await apiSaveData();
        closeModal(overlay);
        renderApp();
      }catch(err){
        alert("No se pudo quitar la foto: " + err.message);
        userProfile.avatarBase64 = userProfile.avatarBase64 || null;
      }finally{
        removeBtn.disabled = false;
        removeBtn.textContent = "Quitar foto";
      }
    });
  }
}

function showUpdateWeightModal(){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-sheet">
      <h3>Introducir peso en ayunas</h3>
      <div class="modal-sub">Pésate nada más levantarte, antes de comer o beber, para que el dato sea comparable con el anterior.</div>
      <div class="auth-error" id="weightError"></div>
      <form id="weightForm">
        <div class="field-group">
          <label>Peso actual (kg)</label>
          <input type="number" id="newWeightInput" step="0.1" min="30" max="300" placeholder="p. ej. 76.5" value="${userProfile && userProfile.weightKg ? escHtml(userProfile.weightKg) : ''}">
        </div>
        <button type="submit" class="btn-primary" id="weightSubmitBtn">Guardar peso</button>
        <button type="button" class="btn-secondary" id="weightCancelBtn">Cancelar</button>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("weightCancelBtn").addEventListener("click", ()=> closeModal(overlay));
  document.getElementById("weightForm").addEventListener("submit", async (e)=>{
    e.preventDefault();
    const errEl = document.getElementById("weightError");
    errEl.classList.remove("show");
    const weight = parseFloat(document.getElementById("newWeightInput").value);
    if(!weight || weight < 30 || weight > 300){
      errEl.textContent = "Introduce un peso válido (entre 30 y 300 kg).";
      errEl.classList.add("show");
      return;
    }
    const btn = document.getElementById("weightSubmitBtn");
    btn.disabled = true; btn.textContent = "Guardando…";
    try{
      userProfile.weightKg = weight;
      userProfile.weightUpdatedAt = new Date().toISOString();
      if(!Array.isArray(userProfile.weightHistory)) userProfile.weightHistory = [];
      userProfile.weightHistory.push({ date: userProfile.weightUpdatedAt, weightKg: weight });
      await apiSaveData();
      closeModal(overlay);
      render();
    }catch(err){
      errEl.textContent = "No se pudo guardar: " + err.message;
      errEl.classList.add("show");
    } finally {
      btn.disabled = false; btn.textContent = "Guardar peso";
    }
  });
}

// =======================================================================
// TEXTOS LEGALES (LO 3/2018 + RGPD + LSSI-CE). Al cambiar su contenido hay
// que subir LEGAL_VERSION: todos los usuarios tendrán que volver a aceptar.
// =======================================================================
const LEGAL_VERSION = "2026-10-13";
const LEGAL_EMAIL = "adeangomez873@gmail.com";
const LEGAL_INSTAGRAM = "adeangomez";
const LEGAL_CONTACT_HTML = `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> · Instagram <a href="https://instagram.com/${LEGAL_INSTAGRAM}" target="_blank" rel="noopener">@${LEGAL_INSTAGRAM}</a>`;

const LEGAL_DOCS = {
  privacidad: {
    title: "Política de Privacidad y Cookies",
    sections: [
      { h: "1. Responsable del tratamiento", open: true, html: `
        <p><b>Titular:</b> Adrián Gómez Carcedo, persona física.<br><b>Contacto:</b> ${LEGAL_CONTACT_HTML}</p>
        <p>Esta política explica qué datos guarda ADEANEASYFIT, para qué, durante cuánto tiempo y cómo puedes ejercer tus derechos, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).</p>` },
      { h: "2. Qué datos tratamos y para qué", html: `
        <ul>
          <li><b>Cuenta:</b> nombre de usuario y contraseña (se guarda cifrada). Finalidad: que puedas entrar. Base: ejecución del servicio.</li>
          <li><b>Datos de entrenamiento y salud:</b> peso, altura, tiempo entrenando, historial de peso, rutinas, series, kilos, repeticiones y sesiones de cardio. Finalidad: registrar y comparar tu progreso, y que el administrador (tu entrenador) te haga el seguimiento. Base: tu consentimiento expreso (art. 9.2.a RGPD).</li>
          <li><b>Foto de perfil (opcional):</b> la subes tú y el administrador puede revisarla y quitarla. Base: tu consentimiento.</li>
          <li><b>Email para informes (opcional):</b> el que escribas en Progreso, con la frecuencia que elijas. Base: tu consentimiento.</li>
          <li><b>Análisis con inteligencia artificial:</b> si usas esta función, tus datos de entrenamiento se envían a la IA para generar rutinas o análisis. No se toman decisiones automatizadas con efectos jurídicos sobre ti.</li>
          <li><b>Fecha y versión de lo que aceptas:</b> para poder demostrar tu consentimiento (art. 7.1 RGPD).</li>
        </ul>
        <p>El peso, las medidas y los entrenamientos pueden revelar información sobre tu salud, por eso son datos de categoría especial y solo los tratamos con tu consentimiento. No vendemos tus datos ni los usamos para publicidad.</p>` },
      { h: "3. Quién puede ver tus datos", html: `
        <p>Los ve el administrador de la app, que es también tu entrenador. No se ceden a terceros salvo obligación legal. Para funcionar usamos estos proveedores, que actúan como encargados del tratamiento (art. 28 RGPD):</p>
        <ul>
          <li><b>Cloudflare</b> (Workers, base de datos KV y Workers AI): aloja el servidor, guarda tus datos y ejecuta los análisis de IA.</li>
          <li><b>GitHub Pages</b>: sirve la aplicación web. Puede registrar tu dirección IP al descargarla.</li>
          <li><b>Resend</b>: envía los correos de informes que pidas.</li>
          <li><b>QuickChart</b>: dibuja las gráficas que aparecen en esos correos. Recibe los ejercicios y marcas de la gráfica, sin tu nombre de usuario.</li>
        </ul>
        <p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso lo hacen con garantías adecuadas, como las cláusulas contractuales tipo de la Comisión Europea o el Marco de Privacidad de Datos UE-EE. UU.</p>` },
      { h: "4. Cuánto tiempo los guardamos", html: `
        <p>Mientras tu cuenta esté activa. Cuando pidas la baja o la supresión, borramos tus datos, salvo los que una ley obligue a conservar. Esos quedan <b>bloqueados</b>: apartados, sin uso y solo a disposición de jueces, tribunales, Ministerio Fiscal y Administraciones públicas durante el plazo de prescripción de las posibles responsabilidades (art. 32 LOPDGDD). Después se destruyen.</p>` },
      { h: "5. Tus derechos", html: `
        <p>Puedes ejercerlos gratis escribiendo a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, indicando tu usuario y el derecho que ejerces. Si dudamos de tu identidad, podremos pedirte que la acredites. Respondemos en un mes como máximo, ampliable en dos meses más si la solicitud es compleja (art. 12 RGPD).</p>
        <p><b>Derecho de acceso</b> (art. 15 RGPD y art. 13 LOPDGDD). Tienes derecho a acceder a los datos personales que te conciernen y a ejercer este derecho con facilidad y a intervalos razonables, para conocer y verificar la licitud del tratamiento. Se considerará repetitivo si lo pides más de una vez en seis meses sin causa legítima.</p>
        <p><b>Derecho de rectificación</b> (art. 16 RGPD y art. 14 LOPDGDD). Tienes derecho a obtener sin dilación indebida la rectificación de los datos inexactos que te conciernan. En tu solicitud debes indicar a qué datos te refieres y la corrección que hay que hacer, y aportar la documentación que la justifique cuando sea necesario. Tu peso, rutinas y entrenamientos también puedes corregirlos tú desde la app.</p>
        <p><b>Derecho de supresión</b> (art. 17 RGPD y art. 15 LOPDGDD). Puedes pedir que borremos tus datos cuando ya no sean necesarios, retires tu consentimiento o el tratamiento sea ilícito. En algunos casos <b>solo podremos bloquearlos y no borrarlos</b>: cuando una ley obligue a conservarlos, como ocurre con los registros oficiales (por ejemplo, académicos o fiscales), o los necesitemos para formular o defender reclamaciones. Te diremos qué hemos borrado y qué bloqueado, y por qué.</p>
        <p><b>Otros derechos:</b> limitación del tratamiento (art. 18 RGPD), portabilidad (art. 20), oposición (art. 21) y retirada del consentimiento en cualquier momento (art. 7.3), sin que afecte a lo tratado antes. Si retiras el consentimiento de los datos de entrenamiento y salud, no podremos prestarte el servicio.</p>
        <p>Si crees que no hemos atendido bien tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>` },
      { h: "6. Seguridad", html: `
        <p>Las comunicaciones van cifradas, las contraseñas se guardan cifradas y cada usuario solo accede a sus propios datos. Si hubiera una brecha que te afectara con riesgo alto, te lo comunicaremos sin dilación indebida.</p>` },
      { h: "7. Cookies y almacenamiento en tu dispositivo", html: `
        <p>La app <b>no usa cookies</b>. Solo guarda en tu navegador (almacenamiento local) lo imprescindible para funcionar: tu sesión iniciada, tu nombre de usuario, el borrador del entrenamiento que estás rellenando y tus preferencias de pantalla. Al ser estrictamente necesario, no requiere tu consentimiento (art. 22.2 LSSI-CE), y por eso no mostramos un banner.</p>
        <p>No usamos analítica, publicidad ni cookies de terceros. Si algún día las añadiéramos, te pediríamos antes tu consentimiento. Puedes borrar el almacenamiento desde los ajustes de tu navegador o cerrando sesión.</p>` },
      { h: "8. Edad y cambios", html: `
        <p><b>Edad.</b> Puedes dar tu consentimiento por ti mismo si tienes 14 años o más (art. 7 LOPDGDD). Los menores de 14 solo pueden usar la app con el consentimiento de sus padres o tutores. En los casos en que la ley exija expresamente la intervención de los tutores, también la pediremos.</p>
        <p>Si cambiamos esta política de forma relevante, te pediremos que aceptes la nueva versión antes de seguir usándola.</p>
        <p><i>Versión ${LEGAL_VERSION}.</i></p>` },
    ],
  },
  aviso: {
    title: "Aviso Legal",
    sections: [
      { h: "1. Titular", open: true, html: `
        <p>En cumplimiento del art. 10 de la Ley 34/2002 (LSSI-CE), se informa de que la aplicación ADEANEASYFIT es titularidad de <b>Adrián Gómez Carcedo</b>, persona física, sin empresa constituida.<br><b>Contacto:</b> ${LEGAL_CONTACT_HTML}</p>
        <p>Es una aplicación de seguimiento de entrenamiento físico. El acceso está restringido a usuarios con cuenta creada por el administrador.</p>` },
      { h: "2. Propiedad intelectual e industrial", html: `
        <p>El código fuente, el diseño, la estructura, la interfaz, los textos, el nombre ADEANEASYFIT, los logotipos, las ilustraciones de ejercicios y las bases de datos de la aplicación son propiedad del titular o se usan con permiso de sus autores. Están protegidos por el Real Decreto Legislativo 1/1996 (Ley de Propiedad Intelectual), por la Directiva 2009/24/CE sobre programas de ordenador y por la normativa de propiedad industrial.</p>
        <p><b>Queda prohibido</b>, sin autorización previa y por escrito del titular, reproducir, distribuir, comunicar públicamente, transformar, descompilar, extraer o reutilizar la aplicación, su código o sus contenidos, total o parcialmente, salvo lo que la ley permita expresamente.</p>
        <p>El uso de la app te da una licencia personal, limitada, revocable, no exclusiva e intransferible para usarla según su finalidad. No te cede ningún derecho de propiedad sobre ella.</p>
        <p><b>Tus contenidos.</b> Tus datos de entrenamiento y tu foto de perfil siguen siendo tuyos. Nos permites tratarlos solo para prestarte el servicio, como explica la Política de Privacidad.</p>
        <p><b>Si crees que se infringen tus derechos</b>, escribe a ${LEGAL_EMAIL} indicando qué contenido es, cuál es tu derecho y cómo contactarte. Lo revisaremos con rapidez y lo retiraremos si procede.</p>` },
      { h: "3. Responsabilidad", html: `
        <p>Procuramos que la app funcione y sea correcta, pero no garantizamos que no haya interrupciones o errores. Los contenidos de entrenamiento, las gráficas y los análisis (incluidos los hechos con inteligencia artificial) son orientativos y no sustituyen el consejo de un profesional sanitario o del deporte. No respondemos de los daños derivados de un uso indebido de la app ni del contenido de sitios web de terceros.</p>` },
      { h: "4. Modificaciones, ley y jurisdicción", html: `
        <p>Podemos actualizar este aviso; la versión vigente es la publicada en la app. Se rige por la ley española. Si eres consumidor, podrás acudir a los juzgados y tribunales de tu domicilio.</p>
        <p><i>Versión ${LEGAL_VERSION}.</i></p>` },
    ],
  },
  condiciones: {
    title: "Condiciones Generales de Uso",
    sections: [
      { h: "1. Objeto y aceptación", open: true, html: `
        <p>ADEANEASYFIT es una herramienta para registrar y seguir tu entrenamiento. La ofrece Adrián Gómez Carcedo (el "titular"; contacto: ${LEGAL_CONTACT_HTML}). Al usarla aceptas estas condiciones, el Aviso Legal y la Política de Privacidad. Si no estás de acuerdo, no la uses.</p>` },
      { h: "2. Cuenta y acceso", html: `
        <ul>
          <li>Las cuentas las crea el administrador; no hay registro libre.</li>
          <li>Debes tener al menos 14 años (art. 7 LOPDGDD). Los menores de 14 solo pueden usarla con el consentimiento de sus padres o tutores, y también cuando la ley exija expresamente su intervención.</li>
          <li>Los datos que das (peso, altura, experiencia) deben ser veraces y actuales.</li>
          <li>Eres responsable de guardar tu contraseña y de lo que se haga con tu cuenta. No la compartas. Avísanos si sospechas un acceso no autorizado.</li>
        </ul>` },
      { h: "3. Reglas de uso", html: `
        <p>Te comprometes a usar la app de buena fe y conforme a la ley. No puedes acceder a datos de otros usuarios, intentar vulnerar la seguridad, saturar el servicio, copiar o revender la app o sus contenidos, ni subir fotos u otros contenidos ilícitos, ofensivos o explícitos. El titular puede suspender o cerrar tu cuenta si incumples estas reglas.</p>` },
      { h: "4. Salud y entrenamiento", html: `
        <p>La app registra y compara tus marcas, pero no da diagnósticos ni consejo médico. Antes de empezar a entrenar, o si tienes una lesión, una enfermedad o dudas, consulta con un profesional sanitario. Entrenas bajo tu responsabilidad: ajusta las cargas a tu estado y detente si notas dolor o malestar. Las rutinas y los análisis, incluidos los de inteligencia artificial, son orientativos.</p>` },
      { h: "5. Contratación", html: `
        <p>El uso de la app es gratuito y no implica ninguna compra. Si en el futuro se ofrece algún servicio de pago, se mostrará el precio con impuestos incluidos antes de contratar, junto con las condiciones y tu derecho de desistimiento de 14 días como consumidor (arts. 102 y siguientes del Real Decreto Legislativo 1/2007).</p>` },
      { h: "6. Disponibilidad y responsabilidad", html: `
        <p>Hacemos lo posible para que la app funcione sin interrupciones, pero puede haber paradas por mantenimiento, fallos o causas ajenas. No respondemos de los daños indirectos ni de la pérdida de datos por causas fuera de nuestro control, sin limitar la responsabilidad que la ley no permita excluir.</p>` },
      { h: "7. Tus datos y tus derechos", html: `
        <p>Tratamos tus datos como explica la Política de Privacidad. Puedes ejercer tus derechos de acceso, rectificación, supresión y los demás escribiendo a ${LEGAL_EMAIL}.</p>` },
      { h: "8. Baja de la cuenta", html: `
        <p>Puedes dejar de usar la app y pedir la baja cuando quieras. Al darte de baja borramos tus datos, salvo los que la ley obligue a conservar, que quedan bloqueados (ver la Política de Privacidad).</p>` },
      { h: "9. Cambios, ley aplicable y reclamaciones", html: `
        <p>Si cambiamos estas condiciones de forma relevante, subiremos la versión y te pediremos que aceptes la nueva antes de seguir usando la app. Se rigen por la ley española; si eres consumidor, podrás acudir a los juzgados de tu domicilio. Puedes reclamar también escribiendo a ${LEGAL_EMAIL}.</p>
        <p><i>Versión ${LEGAL_VERSION}.</i></p>` },
    ],
  },
};

function showLegalDoc(key){
  const doc = LEGAL_DOCS[key];
  if(!doc) return;
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-sheet legal-sheet">
      <h3>${doc.title}</h3>
      <div class="modal-sub">Versión ${LEGAL_VERSION}</div>
      <div class="legal-scroll">
        ${doc.sections.map(s => `
          <details class="legal-section" ${s.open ? "open" : ""}>
            <summary>${s.h}</summary>
            <div class="legal-body">${s.html}</div>
          </details>`).join("")}
        <div class="legal-disclaimer">Borrador sujeto a revisión por un profesional del derecho.</div>
      </div>
      <button class="btn-secondary" id="closeLegalBtn">Cerrar</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("closeLegalBtn").addEventListener("click", ()=> closeModal(overlay));
}

// ---- Consentimientos obligatorios (sin ellos no se entra en la app) ----
let pendingConsents = null; // aceptados antes de crear el perfil (primer acceso)

function consentsOk(c){
  return !!(c && c.version === LEGAL_VERSION && c.privacidad && c.datosSalud);
}
function needsConsent(){
  if(!currentUser) return false;
  return !consentsOk(userProfile ? userProfile.consents : pendingConsents);
}

function consentScreenHtml(){
  return `
    <div class="auth-wrap">
      <img class="auth-logo" src="assets/icon-192.png" width="96" height="96" alt="Adeanfit">
      <h1 class="auth-title display">ANTES DE ENTRAR</h1>
      <div class="auth-sub">Para guardar tus entrenamientos y que tu entrenador te haga el seguimiento, necesitamos tu permiso. Algunos de estos datos se consideran datos de salud. Puedes retirarlo cuando quieras escribiendo a ${LEGAL_EMAIL}.</div>
      <div class="auth-card">
        <div class="auth-error" id="consentError"></div>
        <div class="legal-links">
          <button type="button" class="btn-text" data-legal="privacidad">Política de Privacidad y Cookies</button>
          <button type="button" class="btn-text" data-legal="aviso">Aviso Legal</button>
          <button type="button" class="btn-text" data-legal="condiciones">Condiciones de Uso</button>
        </div>
        <label class="consent-row"><input type="checkbox" id="consentPriv"><span>He leído y acepto las condiciones de uso y la política de privacidad.</span></label>
        <label class="consent-row"><input type="checkbox" id="consentHealth"><span>Acepto que se guarden mis entrenamientos, peso y medidas, y que mi entrenador los vea para hacer mi seguimiento.</span></label>
        <button type="button" class="btn-primary" id="consentAccept" disabled>Aceptar y continuar</button>
        <button type="button" class="btn-secondary" id="consentDecline" style="margin-top:10px;">No acepto. Cerrar sesión</button>
      </div>
    </div>
  `;
}

function wireConsentEvents(){
  const p = document.getElementById("consentPriv");
  const h = document.getElementById("consentHealth");
  const btn = document.getElementById("consentAccept");
  const errEl = document.getElementById("consentError");
  const refresh = ()=>{ btn.disabled = !(p.checked && h.checked); };
  p.addEventListener("change", refresh);
  h.addEventListener("change", refresh);
  document.querySelectorAll("[data-legal]").forEach(b => b.addEventListener("click", ()=> showLegalDoc(b.dataset.legal)));
  btn.addEventListener("click", async ()=>{
    if(!(p.checked && h.checked)) return;
    errEl.classList.remove("show");
    const now = new Date().toISOString();
    const rec = { version: LEGAL_VERSION, privacidad: now, datosSalud: now };
    btn.disabled = true; btn.textContent = "Guardando…";
    if(userProfile){
      const prev = userProfile.consents;
      userProfile.consents = rec;
      try{
        await apiSaveData();
      }catch(e){
        userProfile.consents = prev;
        errEl.textContent = "No se pudo guardar: " + e.message;
        errEl.classList.add("show");
        btn.disabled = false; btn.textContent = "Aceptar y continuar";
        return;
      }
    } else {
      pendingConsents = rec; // se guarda junto al perfil al terminar el alta
    }
    renderApp();
  });
  document.getElementById("consentDecline").addEventListener("click", async ()=>{
    await apiLogout();
    clearLocalSession();
    currentUser = null; authToken = null; state = null; plans = []; activePlanId = null; userProfile = null; pendingConsents = null; weightReminderDismissed = false; topSetReminderDismissed = false;
    activeTab = "train";
    renderApp();
  });
}

function showChangePasswordModal(){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-sheet">
      <h3>Cambiar contraseña</h3>
      <div class="modal-sub">Introduce tu contraseña actual y la nueva.</div>
      <div class="auth-error" id="pwError"></div>
      <form id="pwForm">
        <div class="field-group">
          <label>Contraseña actual</label>
          <input type="password" id="pwOld" autocomplete="current-password">
        </div>
        <div class="field-group">
          <label>Nueva contraseña</label>
          <input type="password" id="pwNew" autocomplete="new-password">
        </div>
        <div class="field-group">
          <label>Confirmar nueva contraseña</label>
          <input type="password" id="pwNew2" autocomplete="new-password">
        </div>
        <button type="submit" class="btn-primary" id="pwSubmit">Guardar nueva contraseña</button>
        <button type="button" class="btn-secondary" id="pwCancel">Cancelar</button>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("pwCancel").addEventListener("click", ()=> closeModal(overlay));
  document.getElementById("pwForm").addEventListener("submit", async (e)=>{
    e.preventDefault();
    const errEl = document.getElementById("pwError");
    errEl.classList.remove("show");
    const oldPassword = document.getElementById("pwOld").value;
    const newPassword = document.getElementById("pwNew").value;
    const newPassword2 = document.getElementById("pwNew2").value;
    if(!oldPassword || !newPassword){
      errEl.textContent = "Rellena todos los campos."; errEl.classList.add("show"); return;
    }
    if(newPassword !== newPassword2){
      errEl.textContent = "Las contraseñas nuevas no coinciden."; errEl.classList.add("show"); return;
    }
    const btn = document.getElementById("pwSubmit");
    btn.disabled = true; btn.textContent = "Guardando…";
    try{
      const pwRes = await apiChangePassword(oldPassword, newPassword);
      // Al cambiar la contraseña el servidor cierra todas las sesiones
      // anteriores y nos da una nueva para este dispositivo.
      if(pwRes && pwRes.token){ authToken = pwRes.token; saveLocalSession(authToken, currentUser); }
      closeModal(overlay);
      alert("Contraseña actualizada correctamente.");
    }catch(err){
      errEl.textContent = err.message || "No se pudo cambiar la contraseña.";
      errEl.classList.add("show");
    } finally {
      btn.disabled = false; btn.textContent = "Guardar nueva contraseña";
    }
  });
}

// =======================================================================
// TRACK / DÍAS
// =======================================================================
function renderTrack(){
  const headerTag = document.getElementById("headerTag");
  const track = document.getElementById("track");
  const labels = document.getElementById("trackLabels");
  if(!headerTag || !track || !labels) return;

  // El "carril" de días y la etiqueta de sesión solo tienen sentido en la
  // pestaña Entrenar; en el resto, el header se queda solo con el logo,
  // ADEANEASYFIT y el icono de usuario.
  if(activeTab !== "train"){
    headerTag.style.display = "none";
    track.style.display = "none";
    labels.style.display = "none";
    return;
  }
  headerTag.style.display = "";
  track.style.display = "";
  labels.style.display = "";

  const days = activeDays();
  track.innerHTML = ""; labels.innerHTML = "";
  days.forEach((d,i)=>{
    const node = document.createElement("div");
    node.className = "track-node" + (i === state.currentDayIndex ? " active" : (i < state.currentDayIndex ? " done" : ""));
    node.addEventListener("click", ()=> selectTrainDay(i));
    track.appendChild(node);
    const lab = document.createElement("span");
    lab.textContent = d.name.split(" ")[0] + (d.name.split(" ")[1] ? " "+d.name.split(" ")[1] : "");
    if(i === state.currentDayIndex) lab.className = "active";
    lab.addEventListener("click", ()=> selectTrainDay(i));
    labels.appendChild(lab);
  });
  const plan = activePlan();
  headerTag.textContent =
    (plan ? plan.name + " · " : "") + "Sesión " + (state.sessions.length + 1) + " · Toca un día para cambiarlo";
}

// Permite elegir libremente qué día de la rutina entrenar, en vez de forzar
// siempre el orden estricto (útil si te saltas un día o entrenas fuera de
// orden). Al guardar una sesión se sigue avanzando automáticamente al
// siguiente, pero en cualquier momento puedes tocar otro día del carril.
async function selectTrainDay(index){
  const days = activeDays();
  if(index === state.currentDayIndex || index < 0 || index >= days.length) return;
  if(isSavingSession) return;
  const previous = state.currentDayIndex;
  state.currentDayIndex = index;
  render();
  try{
    await apiSaveData();
  }catch(err){
    state.currentDayIndex = previous;
    alert("No se pudo cambiar de día: " + err.message);
    render();
  }
}

// =======================================================================
// BORRADOR DEL ENTRENAMIENTO EN CURSO (localStorage)
// =======================================================================
// Los kg/reps que vas escribiendo solo existen en los campos del formulario
// hasta que guardas — si el móvil mata la pestaña en segundo plano (algo
// habitual pasados unos minutos sin tocar la pantalla, sobre todo con la
// pantalla bloqueada), se perdían sin remedio. Para evitarlo, cada cambio
// se guarda también aquí, en el propio dispositivo, y se recupera al volver
// —incluso si la app se ha recargado del todo— mientras no haya pasado más
// de una hora.
const TRAIN_DRAFT_MAX_AGE_MS = 60 * 60 * 1000; // 1 hora
function trainDraftKey(){
  return "adeanfit_draft_" + (currentUser || "anon");
}
// -----------------------------------------------------------------------
// Duración del entrenamiento: el reloj arranca solo con la PRIMERA marca
// que escribes (o rellenas con el tick) y se detiene al guardar la sesión.
// Se guarda también en el dispositivo para que sobreviva a una recarga.
// -----------------------------------------------------------------------
const WORKOUT_START_MAX_AGE_MS = 6 * 60 * 60 * 1000; // pasadas 6 h se considera abandonado
let workoutStartMem = null;
function workoutStartKey(){
  return "adeanfit_wstart_" + (currentUser || "anon");
}
function readWorkoutStart(){
  let w = workoutStartMem;
  if(!w){
    try{
      const raw = localStorage.getItem(workoutStartKey());
      if(raw) w = JSON.parse(raw);
    }catch(e){ w = null; }
  }
  if(!w || typeof w.startedAt !== "number") return null;
  if(Date.now() - w.startedAt > WORKOUT_START_MAX_AGE_MS){ clearWorkoutStart(); return null; }
  // Solo vale para la misma rutina y el mismo día que se estaban haciendo.
  if(w.planId !== (activePlanId || null) || w.dayIndex !== state.currentDayIndex) return null;
  return w;
}
function startWorkoutClockIfNeeded(){
  if(readWorkoutStart()) return; // ya está en marcha
  const w = { startedAt: Date.now(), planId: activePlanId || null, dayIndex: state.currentDayIndex };
  workoutStartMem = w;
  try{ localStorage.setItem(workoutStartKey(), JSON.stringify(w)); }catch(e){}
}
function clearWorkoutStart(){
  workoutStartMem = null;
  try{ localStorage.removeItem(workoutStartKey()); }catch(e){}
}
// 3725 s -> "1 h 02 min"; 52 min -> "52 min"; menos de un minuto -> "< 1 min"
function fmtWorkoutDuration(sec){
  if(typeof sec !== "number" || !isFinite(sec) || sec < 0) return "";
  const totalMin = Math.round(sec / 60);
  if(totalMin < 1) return "< 1 min";
  const h = Math.floor(totalMin / 60), m = totalMin % 60;
  if(h === 0) return `${m} min`;
  return `${h} h ${String(m).padStart(2,"0")} min`;
}
function fmtClock(ms){
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  const mm = String(m).padStart(2,"0"), ss = String(s).padStart(2,"0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
function startWorkoutClockDisplay(){
  const el = document.getElementById("workoutClock");
  if(!el) return;
  const timer = setInterval(tick, 1000);
  function tick(){
    if(!document.body.contains(el)){ clearInterval(timer); return; }
    const w = readWorkoutStart();
    el.style.display = w ? "" : "none";
    if(w) el.textContent = "⏱ Entrenando: " + fmtClock(Date.now() - w.startedAt);
  }
  tick();
}

function saveTrainDraft(day){
  try{
    const inputs = document.querySelectorAll("#sessionForm input");
    const values = {};
    let hasAny = false;
    inputs.forEach(inp=>{
      if(inp.value !== ""){
        // Se identifica cada serie por el NOMBRE del ejercicio (no por su
        // posición en el array), para que sobreviva a quitar/añadir otros
        // ejercicios o series solo-hoy sin perder lo ya tecleado.
        const key = (inp.dataset.name || "") + "::" + inp.dataset.set + "::" + inp.dataset.type;
        values[key] = inp.value;
        hasAny = true;
      }
    });
    if(!hasAny){
      localStorage.removeItem(trainDraftKey());
      clearWorkoutStart(); // sin ninguna marca no hay entrenamiento en curso
      return;
    }
    startWorkoutClockIfNeeded(); // primera marca registrada: arranca el reloj
    const draft = {
      planId: activePlanId || null,
      dayIndex: state.currentDayIndex,
      dayName: day.name,
      savedAt: Date.now(),
      values
    };
    localStorage.setItem(trainDraftKey(), JSON.stringify(draft));
  }catch(e){ /* si el navegador bloquea localStorage, simplemente no hay borrador */ }
}
function readTrainDraft(){
  try{
    const raw = localStorage.getItem(trainDraftKey());
    if(!raw) return null;
    const draft = JSON.parse(raw);
    if(!draft || typeof draft !== "object") return null;
    if(Date.now() - draft.savedAt > TRAIN_DRAFT_MAX_AGE_MS){
      clearTrainDraft();
      return null;
    }
    return draft;
  }catch(e){ return null; }
}
function clearTrainDraft(){
  try{ localStorage.removeItem(trainDraftKey()); }catch(e){}
  clearWorkoutStart();
}
function restoreTrainDraft(day){
  const draft = readTrainDraft();
  if(!draft) return;
  // Solo se recupera si coincide con la rutina y el día exactos que se
  // estaban rellenando — si has cambiado de día o de rutina desde entonces,
  // no tiene sentido rellenar campos de otro sitio.
  if(draft.planId !== (activePlanId || null) || draft.dayIndex !== state.currentDayIndex) return;
  let restoredAny = false;
  document.querySelectorAll("#sessionForm input").forEach(input=>{
    const key = (input.dataset.name || "") + "::" + input.dataset.set + "::" + input.dataset.type;
    if(draft.values[key] !== undefined){
      input.value = draft.values[key];
      restoredAny = true;
    }
  });
  if(restoredAny){
    const banner = document.createElement("div");
    banner.className = "hint";
    banner.style.cssText = "text-align:center;margin-bottom:12px;";
    banner.textContent = "Se han recuperado los datos que estabas metiendo sin guardar.";
    const form = document.getElementById("sessionForm");
    if(form) form.insertBefore(banner, form.firstChild);
  }
}
function wireTrainDraftAutosave(day){
  document.querySelectorAll("#sessionForm input").forEach(input=>{
    input.addEventListener("input", ()=> saveTrainDraft(day));
  });
}

function wireTodayEditControls(day){
  document.querySelectorAll(".today-edit-ex-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      getTrainExercises(day); // asegura que el override existe antes de editarlo
      openExercisePicker(0, Number(btn.dataset.ex), "train");
    });
  });
  document.querySelectorAll(".today-remove-ex-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const exercises = getTrainExercises(day);
      const exIdx = Number(btn.dataset.ex);
      if(exercises.length <= 1) return;
      exercises.splice(exIdx, 1);
      saveTrainDraft(day);
      renderTrain();
    });
  });
  // Tick: rellena con la sombra (última sesión) solo los campos que estén vacíos
  document.querySelectorAll(".fill-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const sel = `[data-ex="${btn.dataset.fillEx}"][data-set="${btn.dataset.fillSet}"]`;
      document.querySelectorAll(`input${sel}`).forEach(inp=>{
        const ph = parseFloat(inp.placeholder);
        if(inp.value.trim()==="" && ph>0){
          inp.value = inp.placeholder;
          inp.dispatchEvent(new Event("input",{bubbles:true}));
        }
      });
    });
  });
  document.querySelectorAll(".today-add-set-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const exercises = getTrainExercises(day);
      const ex = exercises[Number(btn.dataset.ex)];
      ex.sets = Math.min(12, ex.sets + 1);
      saveTrainDraft(day);
      renderTrain();
    });
  });
  document.querySelectorAll(".today-remove-set-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const exercises = getTrainExercises(day);
      const ex = exercises[Number(btn.dataset.ex)];
      ex.sets = Math.max(1, ex.sets - 1);
      if(ex.topSet > ex.sets) ex.topSet = 0;
      saveTrainDraft(day);
      renderTrain();
    });
  });
  const addBtn = document.getElementById("todayAddExBtn");
  if(addBtn) addBtn.addEventListener("click", ()=>{
    const exercises = getTrainExercises(day);
    exercises.push({ name: "Press banca", sets: 3, topSet: 0 });
    saveTrainDraft(day);
    openExercisePicker(0, exercises.length - 1, "train");
  });
}

function lastTimeFor(exerciseName){
  for(let i = state.sessions.length - 1; i >= 0; i--){
    const s = state.sessions[i];
    const ex = s.exercises.find(e => e.name === exerciseName);
    if(ex){
      let best = 0, bestReps = 0;
      ex.sets.forEach(set => {
        if((set.kg||0) > best){ best = set.kg||0; bestReps = set.reps||0; }
      });
      return { date: s.date, best, bestReps };
    }
  }
  return null;
}

// Series (kg y reps) de la última sesión guardada de un ejercicio, para
// mostrarlas como "sombra" difuminada en los campos de la sesión de hoy.
// Para cada nº de serie se usa la sesión más reciente en la que esa serie
// tuvo carga o repeticiones reales (las series vacías 0/0 se saltan).
function lastSessionSetsFor(exerciseName){
  const result = [];
  let found = false;
  for(let i = state.sessions.length - 1; i >= 0; i--){
    const ex = state.sessions[i].exercises.find(e => e.name === exerciseName);
    if(!ex || !Array.isArray(ex.sets)) continue;
    ex.sets.forEach((st, idx) => {
      if(!result[idx] && ((st.kg || 0) > 0 || (st.reps || 0) > 0)){
        result[idx] = st;
        found = true;
      }
    });
  }
  return found ? result : null;
}

function renderTrain(){
  const days = activeDays();
  if(days.length === 0){
    document.getElementById("main").innerHTML = `<div class="empty">
      <div class="empty-icon">${ICON_PLANS}</div>
      <div>Tu rutina activa todavía no tiene días con ejercicios.<br>Ve a la pestaña <b>Rutinas</b> para crear o activar una.</div>
    </div>`;
    return;
  }
  if(state.currentDayIndex >= days.length) state.currentDayIndex = 0;
  const day = days[state.currentDayIndex];
  const trainExercises = getTrainExercises(day);
  const main = document.getElementById("main");
  let html = "";
  if(!topSetReminderDismissed && trainExercises.some(e => e.topSet && e.topSet <= e.sets)){
    html += `<div class="reminder-card" id="topSetReminderCard">
      <div class="reminder-text" style="padding-right:18px;">
        <b>Recuerda tu top set.</b><br>La serie con el número en <b style="color:var(--iron);">naranja</b> es la top set: tu serie más pesada y exigente. Calienta antes y dale todo lo que tengas; en las demás, baja un poco la carga.
      </div>
      <button type="button" class="reminder-close" id="topSetReminderClose" aria-label="Cerrar recordatorio">✕</button>
    </div>`;
  }
  if(canUpdateWeight() && userProfile && userProfile.weightUpdatedAt && !weightReminderDismissed){
    html += `<div class="reminder-card" id="weightReminderCard">
      <div class="reminder-icon">${ICON_SCALE}</div>
      <div class="reminder-text">
        <b>Ya puedes actualizar tu peso.</b><br>Pésate en ayunas y actualízalo para un seguimiento más preciso.
      </div>
      <button type="button" class="reminder-action" id="weightReminderBtn">Actualizar</button>
      <button type="button" class="reminder-close" id="weightReminderClose">✕</button>
    </div>`;
  }
  html += `
    <div class="section-title">
      <h2>${escHtml(day.name)}</h2>
      <span class="pill">${escHtml(day.sub)}</span>
    </div>
    <div class="hint" style="text-align:left;background:var(--card-2);border-radius:10px;padding:9px 12px;margin-bottom:12px;">
      Puedes ajustar el ejercicio o las series solo para hoy con el lápiz — la rutina guardada no cambia.
    </div>
    <form id="sessionForm">
  `;
  trainExercises.forEach((ex, exIdx)=>{
    const last = lastTimeFor(ex.name);
    const libEx = findExerciseByName(ex.name);
    html += `<div class="exercise-card">
      <div class="exercise-head">
        <div class="exercise-head-top">
          ${libEx ? `<img src="${exerciseImgUrl(libEx.id)}" alt="" class="exercise-thumb" loading="lazy">` : ``}
          <div class="exercise-head-text">
            <h3>${escHtml(ex.name)}</h3>
            <span class="setcount">${escHtml(ex.sets)} ${ex.sets===1?'serie':'series'}${ex.topSet && ex.topSet<=ex.sets ? `<span class="top-tag">Top set: serie ${escHtml(ex.topSet)}</span>` : ``}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
          <button type="button" class="hist-edit-btn today-edit-ex-btn" data-ex="${exIdx}" title="Cambiar ejercicio solo hoy">${ICON_EDIT}</button>
          ${trainExercises.length > 1 ? `<button type="button" class="hist-del-btn today-remove-ex-btn" data-ex="${exIdx}" title="Quitar ejercicio solo hoy">${ICON_TRASH}</button>` : ``}
        </div>
      </div>
      ${last ? `<div class="last-time" style="margin:0 0 10px;padding:0 2px;">Mejor serie: <b>${escHtml(last.best)} kg x ${escHtml(last.bestReps)}</b></div>` : ``}`;
    html += `<div class="col-heads has-fill"><span>#</span><span>Kg</span><span>Reps</span><span></span></div><div class="sets">`;
    const prevSets = lastSessionSetsFor(ex.name);
    for(let s=0; s<ex.sets; s++){
      // Sombra: marca de esa misma serie en la última sesión guardada
      const prev = prevSets && prevSets[s];
      const phKg = prev && prev.kg ? prev.kg : 0;
      const phReps = prev && prev.reps ? prev.reps : 0;
      html += `<div class="set-row has-fill">
        <div class="lbl${ex.topSet===s+1?' top':''}" ${ex.topSet===s+1?'title="Top set" aria-label="Serie '+(s+1)+', top set"':''}>${s+1}</div>
        <div class="field"><input inputmode="decimal" placeholder="${phKg}" data-ex="${exIdx}" data-set="${s}" data-type="kg" data-name="${escapeAttr(ex.name)}"><span class="unit">KG</span></div>
        <div class="field"><input inputmode="numeric" placeholder="${phReps}" data-ex="${exIdx}" data-set="${s}" data-type="reps" data-name="${escapeAttr(ex.name)}"><span class="unit">REP</span></div>
        <button type="button" class="fill-btn" data-fill-ex="${exIdx}" data-fill-set="${s}" ${phKg||phReps ? "" : "disabled"} title="Rellenar con la última sesión" aria-label="Rellenar con la última sesión"><svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#ff5a2e" stroke-width="6"/><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#000" stroke-width="2.6"/></svg></button>
      </div>`;
    }
    html += `</div>
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:10px 2px 0;">
        <button type="button" class="btn-text today-remove-set-btn" data-ex="${exIdx}" style="padding:4px 8px;">− serie</button>
        <button type="button" class="btn-text today-add-set-btn" data-ex="${exIdx}" style="padding:4px 8px;">+ serie</button>
      </div>
    </div>`;
  });
  html += `
    <button type="button" class="btn-secondary" id="todayAddExBtn" style="border-style:dashed;margin-bottom:16px;">+ Añadir ejercicio solo hoy</button>
  `;
  html += `
      <div class="save-bar">
        <div id="workoutClock" class="workout-clock" style="display:none;"></div>
        <button type="submit" class="btn-primary" id="saveSessionBtn">Guardar entrenamiento y pasar al siguiente día</button>
        <div class="hint">Al guardar se registra la sesión de <b>${escHtml(day.name)}</b> y el circuito avanza automáticamente a <b>${escHtml(days[(state.currentDayIndex+1)%days.length].name)}</b>. Puedes tocar cualquier día del carril de arriba para cambiarlo manualmente.</div>
      </div>
    </form>
  `;
  main.innerHTML = html;
  document.getElementById("sessionForm").addEventListener("submit", onSaveSession);
  restoreTrainDraft(day);
  wireTrainDraftAutosave(day);
  wireTodayEditControls(day);
  startSaveCooldownTimer();
  startWorkoutClockDisplay();
  const reminderBtn = document.getElementById("weightReminderBtn");
  if(reminderBtn) reminderBtn.addEventListener("click", ()=> showUpdateWeightModal());
  const topSetClose = document.getElementById("topSetReminderClose");
  if(topSetClose) topSetClose.addEventListener("click", ()=>{
    topSetReminderDismissed = true;
    document.getElementById("topSetReminderCard")?.remove();
  });
  const reminderClose = document.getElementById("weightReminderClose");
  if(reminderClose) reminderClose.addEventListener("click", ()=>{
    weightReminderDismissed = true;
    document.getElementById("weightReminderCard")?.remove();
  });
}

function startSaveCooldownTimer(){
  const btn = document.getElementById("saveSessionBtn");
  if(!btn) return;
  const idleLabel = "Guardar entrenamiento y pasar al siguiente día";
  const timer = setInterval(tick, 250);
  function tick(){
    if(!document.body.contains(btn)){ clearInterval(timer); return; }
    const remaining = Math.max(0, SAVE_COOLDOWN_MS - (Date.now() - lastSaveAt));
    if(remaining <= 0){
      btn.disabled = false;
      btn.textContent = idleLabel;
      clearInterval(timer);
      return;
    }
    btn.disabled = true;
    btn.textContent = `Espera ${Math.ceil(remaining/1000)}s antes de guardar otro día…`;
  }
  tick();
}

// =======================================================================
// TEMPORIZADOR DE DESCANSO
// =======================================================================
let restTimerEndAt = null;
let restTimerTotalMs = null;
let restTimerIntervalId = null;

function renderRestTimerWidget(){
  const el = document.getElementById("restTimerWidget");
  if(!el) return;

  if(restTimerEndAt){
    const remainingMs = Math.max(0, restTimerEndAt - Date.now());
    if(remainingMs <= 0){
      stopRestTimer(true);
      return;
    }
    const totalSec = Math.ceil(remainingMs / 1000);
    const mm = Math.floor(totalSec / 60);
    const ss = totalSec % 60;
    const pct = restTimerTotalMs ? Math.max(0, Math.min(100, 100 - (remainingMs / restTimerTotalMs) * 100)) : 0;
    el.innerHTML = `<div class="rest-timer rest-timer-running">
      <div class="rest-timer-fill" style="width:${pct}%"></div>
      <div class="rest-timer-row">
        <span class="rest-timer-ic">${ICON_TIMER}</span>
        <span class="rest-timer-time">${mm}:${String(ss).padStart(2,"0")}</span>
        <span class="rest-timer-sub">Descansando…</span>
        <button type="button" class="rest-timer-cancel" id="restTimerCancelBtn">Cancelar</button>
      </div>
    </div>`;
    const cancelBtn = document.getElementById("restTimerCancelBtn");
    if(cancelBtn) cancelBtn.addEventListener("click", ()=> stopRestTimer(false));
  } else {
    if(activeTab !== "train"){ el.innerHTML = ""; return; }
    el.innerHTML = `<div class="rest-timer rest-timer-picker">
      <span class="rest-timer-ic" title="Descanso">${ICON_TIMER}</span>
      <div class="rest-timer-options">
        <button type="button" data-sec="60">1:00</button>
        <button type="button" data-sec="90">1:30</button>
        <button type="button" data-sec="120">2:00</button>
        <button type="button" data-sec="150">2:30</button>
        <button type="button" data-sec="180">3:00</button>
      </div>
    </div>`;
    el.querySelectorAll("[data-sec]").forEach(btn=>{
      btn.addEventListener("click", ()=> startRestTimer(Number(btn.dataset.sec)));
    });
  }
}

// Sonido del temporizador. Para que avise aunque la app no esté en primer
// plano, el aviso se PROGRAMA al pulsar el botón (ahí el navegador sí permite
// audio) en vez de generarse al terminar, y mientras corre el descanso se
// reproduce un audio silencioso que evita que el móvil suspenda la página.
let restAudioCtx = null;
let restKeepAliveEl = null;
let restSoundScheduled = false;
let restSilentUrl = null;

function restSilentWavUrl(){
  if(restSilentUrl) return restSilentUrl;
  const sr = 8000, n = sr; // 1 s de silencio, mono, 8 bits
  const buf = new ArrayBuffer(44 + n);
  const v = new DataView(buf);
  const w = (o, s) => { for(let i=0;i<s.length;i++) v.setUint8(o+i, s.charCodeAt(i)); };
  w(0,"RIFF"); v.setUint32(4, 36+n, true); w(8,"WAVE"); w(12,"fmt ");
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr,true); v.setUint16(32,1,true); v.setUint16(34,8,true);
  w(36,"data"); v.setUint32(40,n,true);
  const bytes = new Uint8Array(buf);
  for(let i=44;i<44+n;i++) bytes[i] = 128;
  let bin = ""; bytes.forEach(b => { bin += String.fromCharCode(b); });
  restSilentUrl = "data:audio/wav;base64," + btoa(bin);
  return restSilentUrl;
}

// Dos notas suaves y descendentes→ascendentes, volumen bajo (sutil).
function softChime(ctx, startAt){
  [[0, 660], [0.24, 880]].forEach(([delay, freq]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine"; o.frequency.value = freq;
    const t0 = startAt + delay;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.1, t0 + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);
    o.start(t0); o.stop(t0 + 0.65);
  });
}

function scheduleRestSound(seconds){
  cancelRestSound();
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if(Ctx){
      restAudioCtx = new Ctx();
      if(restAudioCtx.state === "suspended") restAudioCtx.resume();
      softChime(restAudioCtx, restAudioCtx.currentTime + seconds);
      restSoundScheduled = true;
    }
  }catch(e){ restSoundScheduled = false; }
  try{
    restKeepAliveEl = new Audio(restSilentWavUrl());
    restKeepAliveEl.loop = true;
    const p = restKeepAliveEl.play();
    if(p && p.catch) p.catch(()=>{});
  }catch(e){}
  try{
    if("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  }catch(e){}
}

function cancelRestSound(){
  restSoundScheduled = false;
  if(restKeepAliveEl){ try{ restKeepAliveEl.pause(); }catch(e){} restKeepAliveEl = null; }
  if(restAudioCtx){ try{ restAudioCtx.close(); }catch(e){} restAudioCtx = null; }
}

function startRestTimer(seconds){
  restTimerTotalMs = seconds * 1000;
  restTimerEndAt = Date.now() + restTimerTotalMs;
  if(restTimerIntervalId) clearInterval(restTimerIntervalId);
  restTimerIntervalId = setInterval(renderRestTimerWidget, 250);
  scheduleRestSound(seconds);
  renderRestTimerWidget();
}

function stopRestTimer(finished){
  if(restTimerIntervalId){ clearInterval(restTimerIntervalId); restTimerIntervalId = null; }
  restTimerEndAt = null;
  restTimerTotalMs = null;
  renderRestTimerWidget();
  if(!finished){ cancelRestSound(); return; }
  if(navigator.vibrate) navigator.vibrate([200,100,200]);
  if(restSoundScheduled){
    // El aviso ya estaba programado: se deja sonar y se limpia después.
    setTimeout(cancelRestSound, 2000);
  } else {
    playRestTimerSound();
    cancelRestSound();
  }
  try{
    if(document.hidden && "Notification" in window && Notification.permission === "granted"){
      new Notification("Descanso terminado", { body: "Ya puedes empezar la siguiente serie.", tag: "rest-timer", silent: true });
    }
  }catch(e){}
}

// Respaldo si el navegador no permitió programar el sonido.
function playRestTimerSound(){
  try{
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if(!Ctx) return;
    const ctx = new Ctx();
    softChime(ctx, ctx.currentTime);
    setTimeout(()=>{ try{ ctx.close(); }catch(e){} }, 1500);
  }catch(e){ /* silencioso si el navegador bloquea audio */ }
}

async function onSaveSession(e){
  e.preventDefault();
  if(isSavingSession) return;
  const days = activeDays();
  const day = days[state.currentDayIndex];
  const trainExercises = getTrainExercises(day);
  const plan = activePlan();
  const inputs = document.querySelectorAll("#sessionForm input");
  const data = {};
  inputs.forEach(inp=>{
    const exIdx = inp.dataset.ex, setIdx = inp.dataset.set, type = inp.dataset.type;
    if(!data[exIdx]) data[exIdx] = {};
    if(!data[exIdx][setIdx]) data[exIdx][setIdx] = { kg:0, reps:0 };
    const val = parseFloat(inp.value.replace(",", "."));
    data[exIdx][setIdx][type] = isNaN(val) ? 0 : val;
  });

  const hasAnyData = Object.values(data).some(ex => Object.values(ex).some(s => s.kg > 0 || s.reps > 0));
  if(!hasAnyData){
    if(!confirm("No has introducido ningún peso ni repetición. ¿Guardar igualmente la sesión (en blanco) y avanzar al siguiente día?")) return;
  }

  isSavingSession = true;
  const submitBtn = document.getElementById("saveSessionBtn");
  if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = "Guardando…"; }

  try{
    // Duración: desde la primera marca hasta este momento (solo si hubo marcas).
    const workoutStart = hasAnyData ? readWorkoutStart() : null;
    const session = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...(workoutStart ? {
        startedAt: new Date(workoutStart.startedAt).toISOString(),
        durationSec: Math.max(1, Math.round((Date.now() - workoutStart.startedAt) / 1000))
      } : {}),
      dayIndex: state.currentDayIndex,
      dayName: day.name,
      planId: plan ? plan.id : null,
      planName: plan ? plan.name : null,
      exercises: trainExercises.map((ex, exIdx)=>{
        const setsData = data[exIdx] || {};
        const sets = [];
        for(let s=0; s<ex.sets; s++){
          sets.push(setsData[s] || { kg:0, reps:0 });
        }
        return { name: ex.name, sets };
      })
    };

    // Se detectan los récords ANTES de guardar la sesión nueva, comparando
    // contra el historial que había hasta ahora mismo.
    const newRecords = detectSessionRecords(trainExercises, data);
    const eligibleForCelebration = hasBeenTrainingLongEnough();

    const newDayIndex = (state.currentDayIndex + 1) % days.length;
    state.sessions.push(session);
    state.currentDayIndex = newDayIndex;
    lastSaveAt = Date.now();
    await syncToServer();
    avisarSiSemanaCompletada();
    clearTrainDraft();
    clearSessionOverride();

    // Comprobación de seguridad: releemos del servidor para confirmar que el
    // avance de día realmente se guardó, en vez de asumirlo a ciegas.
    try{
      const check = await apiGetData();
      if(check && check.state && check.state.currentDayIndex !== newDayIndex){
        console.warn("El día guardado no coincide con lo esperado, reintentando…");
        await syncToServer();
      }
    }catch(e){
      console.error("No se pudo verificar el guardado del día", e);
    }

    render();
    window.scrollTo({top:0, behavior:"smooth"});

    // Solo se celebra si llevas al menos un mes registrando entrenamientos:
    // al principio casi cualquier sesión sería "récord" por falta de
    // historial, y perdería la gracia si saliera constantemente.
    // Primero la pantalla de "hoy has levantado…"; el récord, al cerrarla.
    const showRecords = ()=>{
      if(newRecords.length > 0 && eligibleForCelebration){
        showRecordCelebration(newRecords);
      }
    };
    showWeightEquivalent(session, showRecords);
  } finally {
    isSavingSession = false;
  }
}

// Compara lo recién introducido (aún sin guardar) contra el historial previo
// de cada ejercicio del día, y devuelve los que superan su máximo anterior.
function detectSessionRecords(exercises, data){
  const records = [];
  exercises.forEach((ex, exIdx)=>{
    const setsData = data[exIdx] || {};
    let sessionMax = 0, sessionMaxReps = 0;
    Object.values(setsData).forEach(s=>{
      if((s.kg||0) > sessionMax){ sessionMax = s.kg||0; sessionMaxReps = s.reps||0; }
    });
    if(sessionMax <= 0) return;
    const priorSeries = buildExerciseTimeSeries(ex.name); // usa state.sessions ANTES de añadir la nueva
    if(priorSeries.length === 0) return; // sin historial previo no hay récord que batir todavía
    const prevMax = Math.max(...priorSeries.map(p=>p.maxKg));
    if(sessionMax > prevMax){
      records.push({ name: ex.name, kg: sessionMax, reps: sessionMaxReps, prevKg: prevMax });
    }
  });
  return records;
}

const RECORD_CELEBRATION_MIN_MS = 30 * 24 * 60 * 60 * 1000;
function hasBeenTrainingLongEnough(){
  if(!state.sessions || state.sessions.length === 0) return false;
  let earliest = null;
  state.sessions.forEach(s=>{
    const t = new Date(s.date).getTime();
    if(earliest === null || t < earliest) earliest = t;
  });
  if(earliest === null) return false;
  return (Date.now() - earliest) >= RECORD_CELEBRATION_MIN_MS;
}

function showRecordCelebration(records){
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal-sheet record-modal">
      <div class="record-trophy">${ICON_TROPHY}</div>
      <h3 style="text-align:center;">${records.length === 1 ? "¡Nuevo récord!" : "¡Nuevos récords!"}</h3>
      <div class="record-list">
        ${records.map(r => `<div class="record-item">
          <div class="record-item-name">${escHtml(r.name)}</div>
          <div class="record-item-value"><b>${escHtml(r.kg)} kg</b> × ${escHtml(r.reps)} <span class="record-item-prev">(antes: ${escHtml(r.prevKg)} kg)</span></div>
        </div>`).join("")}
      </div>
      <button class="btn-primary" id="recordCelebrationClose">Genial</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("recordCelebrationClose").addEventListener("click", ()=> closeModal(overlay));
  if(navigator.vibrate) navigator.vibrate([80,40,80,40,140]);
}

// =======================================================================
// EQUIVALENCIA DEL PESO LEVANTADO ("hoy has levantado 2 elefantes")
// =======================================================================
// Al guardar el día se suma el peso total levantado (kg × reps de cada serie)
// y se enseña a pantalla completa como algo material encima de una báscula,
// para hacer captura y compartirla. Se cierra deslizando hacia abajo (o con Escape).
//
// Pesos aproximados, redondeados para que las cuentas salgan "bonitas".
// Para añadir un objeto: un dibujo en EQUIV_SVG (cabe en 160×90, centrado en
// 0,0, con la base hacia y=46) y una línea aquí.
const WEIGHT_EQUIVALENTS = [
  { id:"gato",       kg:4,      one:"gato",            many:"gatos" },
  { id:"perro",      kg:30,     one:"perro labrador",  many:"perros labradores" },
  { id:"lavadora",   kg:70,     one:"lavadora",        many:"lavadoras" },
  { id:"moto",       kg:200,    one:"moto",            many:"motos" },
  { id:"piano",      kg:450,    one:"piano de cola",   many:"pianos de cola" },
  { id:"caballo",    kg:550,    one:"caballo",         many:"caballos" },
  { id:"coche",      kg:1300,   one:"coche",           many:"coches" },
  { id:"hipopotamo", kg:1800,   one:"hipopótamo",      many:"hipopótamos" },
  { id:"elefante",   kg:4000,   one:"elefante",        many:"elefantes" },
  { id:"trex",       kg:8000,   one:"tiranosaurio",    many:"tiranosaurios" },
  { id:"camion",     kg:12000,  one:"camión",          many:"camiones" },
  { id:"avion",      kg:40000,  one:"avión",           many:"aviones" },
  { id:"ballena",    kg:150000, one:"ballena azul",    many:"ballenas azules" }
];

// Dibujos medio caricatura, medio realistas: contorno oscuro, degradados
// para el volumen y brillos. Cada uno cabe en 160×92, centrado en 0,0, con
// la base en y=46 (donde apoya en la báscula). Los degradados llevan el id
// del objeto delante para no chocar entre sí.
const EQ_OL = "#16171b";               // contorno
const eqLg = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const eqRg = (id, stops, cx = 0.35, cy = 0.3) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="0.8">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</radialGradient>`;
const eqOut = `stroke="${EQ_OL}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

const EQUIV_SVG = {
  gato: `<defs>${eqRg("gatoB", [[0, "#c9ccd2"], [0.6, "#8e939c"], [1, "#5f646d"]])}${eqRg("gatoH", [[0, "#d6d8dd"], [0.7, "#959aa3"], [1, "#666b74"]])}</defs>
    <path d="M30 40 Q62 44 62 20 Q62 -2 46 -10" fill="none" stroke="${EQ_OL}" stroke-width="11" stroke-linecap="round"/>
    <path d="M30 40 Q62 44 62 20 Q62 -2 46 -10" fill="none" stroke="#8e939c" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M-30 44 Q-40 10 -20 -8 Q2 -24 26 -6 Q44 10 38 44 Z" fill="url(#gatoB)" ${eqOut}/>
    <path d="M-8 -14 Q-4 -2 -10 6 M6 -14 Q8 -2 4 8 M20 -6 Q20 6 16 14" stroke="#5f646d" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-22 44 Q-24 30 -14 24 Q-4 30 -6 44 Z" fill="#b9bcc3" ${eqOut}/>
    <path d="M-40 -24 L-44 -50 L-26 -36 Z" fill="url(#gatoH)" ${eqOut}/><path d="M-40 -28 L-42 -44 L-31 -36 Z" fill="#e8a3a8"/>
    <path d="M-12 -36 L-2 -52 L2 -28 Z" fill="url(#gatoH)" ${eqOut}/><path d="M-7 -36 L-2 -46 L0 -32 Z" fill="#e8a3a8"/>
    <ellipse cx="-22" cy="-20" rx="25" ry="21" fill="url(#gatoH)" ${eqOut}/>
    <path d="M-38 -26 Q-30 -30 -26 -24 M-16 -28 Q-10 -30 -6 -24" stroke="#5f646d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-31" cy="-20" rx="5" ry="5.5" fill="#9ccf6a" stroke="${EQ_OL}" stroke-width="1.5"/><ellipse cx="-31" cy="-20" rx="1.6" ry="4.4" fill="${EQ_OL}"/>
    <ellipse cx="-13" cy="-20" rx="5" ry="5.5" fill="#9ccf6a" stroke="${EQ_OL}" stroke-width="1.5"/><ellipse cx="-13" cy="-20" rx="1.6" ry="4.4" fill="${EQ_OL}"/>
    <circle cx="-30" cy="-22" r="1.3" fill="#fff"/><circle cx="-12" cy="-22" r="1.3" fill="#fff"/>
    <ellipse cx="-22" cy="-8" rx="9" ry="6" fill="#dfe1e5"/>
    <path d="M-25 -12 L-19 -12 L-22 -8 Z" fill="#d97b86" stroke="${EQ_OL}" stroke-width="1.2"/>
    <path d="M-22 -8 Q-22 -4 -26 -3 M-22 -8 Q-22 -4 -18 -3" stroke="${EQ_OL}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M-34 -9 L-52 -12 M-34 -6 L-52 -4 M-10 -9 L8 -12 M-10 -6 L8 -4" stroke="#eef0f3" stroke-width="1" opacity="0.8"/>`,

  perro: `<defs>${eqLg("perB", [[0, "#f5d690"], [0.5, "#dcaa4c"], [1, "#a8772a"]])}${eqLg("perF", [[0, "#b98636"], [1, "#7c5620"]])}${eqRg("perH", [[0, "#f7dc9c"], [0.6, "#dcaa4c"], [1, "#a8772a"]], 0.4, 0.3)}</defs>
    <path d="M42 -10 Q60 -8 66 6 Q68 14 62 16 Q58 4 42 2 Z" fill="url(#perB)" ${eqOut}/>
    <path d="M24 8 Q34 14 32 26 L34 40 L28 42 L24 26 Q22 18 16 12 Z" fill="url(#perF)" ${eqOut}/>
    <path d="M-22 10 L-24 40 L-17 42 L-14 12 Z" fill="url(#perF)" ${eqOut}/>
    <path d="M-36 -2 Q-40 -20 -22 -22 Q4 -26 30 -20 Q48 -16 46 0 Q44 14 28 14 Q0 18 -22 14 Q-36 12 -36 -2 Z" fill="url(#perB)" ${eqOut}/>
    <path d="M-16 -18 Q8 -22 34 -16" stroke="#fbe7b8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.75"/>
    <path d="M-28 6 Q-20 14 -6 14" stroke="#a8772a" stroke-width="2" fill="none" opacity="0.6"/>
    <path d="M30 6 Q42 12 40 24 L42 40 L35 43 L32 26 Q30 18 22 12 Z" fill="url(#perB)" ${eqOut}/>
    <path d="M-32 6 L-34 40 L-26 43 L-24 10 Z" fill="url(#perB)" ${eqOut}/>
    ${[[-34, 43], [-24, 42], [35, 43], [28, 42]].map(([x, y]) => `<path d="M${x - 1} ${y} q4 -4 9 0 Z" fill="#a8772a" stroke="${EQ_OL}" stroke-width="1.4"/>`).join("")}
    <path d="M-34 -6 Q-42 -20 -40 -32 L-24 -36 Q-18 -22 -18 -14 Z" fill="url(#perB)" ${eqOut}/>
    <path d="M-30 -46 Q-44 -52 -52 -44 L-64 -42 Q-74 -40 -74 -33 Q-74 -26 -66 -26 L-50 -26 Q-36 -24 -28 -32 Z" fill="url(#perH)" ${eqOut}/>
    <path d="M-52 -44 Q-56 -40 -54 -34" stroke="#a8772a" stroke-width="1.5" fill="none"/>
    <ellipse cx="-72" cy="-36" rx="4.6" ry="3.6" fill="${EQ_OL}"/><ellipse cx="-73" cy="-37.4" rx="1.6" ry="1" fill="#6b6f78"/>
    <path d="M-70 -27 Q-62 -22 -54 -27" stroke="${EQ_OL}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="-48" cy="-41" r="3" fill="#3a2414" stroke="${EQ_OL}" stroke-width="1"/><circle cx="-48.8" cy="-41.8" r="1" fill="#fff"/>
    <path d="M-53 -46 Q-48 -48 -44 -45" stroke="#8a5f22" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M-36 -48 Q-24 -48 -24 -36 Q-24 -24 -30 -20 Q-38 -28 -36 -48 Z" fill="#b4842c" ${eqOut}/>
    <path d="M-38 -26 Q-30 -20 -22 -24" stroke="#c0392b" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <circle cx="-28" cy="-20" r="2.6" fill="#ffd36b" stroke="${EQ_OL}" stroke-width="1"/>`,

  lavadora: `<defs>${eqLg("lavB", [[0, "#ffffff"], [0.7, "#e3e6ea"], [1, "#b9bec6"]], 1, 0)}${eqRg("lavC", [[0, "#9fd0ff"], [0.6, "#4f8fdd"], [1, "#2a5ea8"]], 0.4, 0.35)}${eqLg("lavR", [[0, "#f4f6f8"], [0.5, "#9aa1ab"], [1, "#e6e9ed"]])}</defs>
    <rect x="-40" y="-46" width="80" height="88" rx="9" fill="url(#lavB)" ${eqOut}/>
    <rect x="-40" y="-46" width="80" height="18" rx="9" fill="#d3d7dd" ${eqOut}/>
    <rect x="-34" y="-42" width="22" height="10" rx="2" fill="#1f2a33"/><text x="-23" y="-34" text-anchor="middle" font-size="7" font-family="monospace" fill="#5ee38f">1:20</text>
    <circle cx="16" cy="-37" r="6" fill="#eef0f3" stroke="${EQ_OL}" stroke-width="1.8"/><path d="M16 -41 L16 -37" stroke="${EQ_OL}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="30" cy="-37" r="2.6" fill="#ff5a2e"/>
    <circle cx="0" cy="8" r="27" fill="url(#lavR)" ${eqOut}/>
    <circle cx="0" cy="8" r="20" fill="url(#lavC)" stroke="${EQ_OL}" stroke-width="1.6"/>
    <path d="M-17 14 Q-8 6 0 12 Q8 18 17 10 L17 18 Q8 28 -8 26 Q-16 22 -17 14 Z" fill="#e85c74" opacity="0.85"/>
    <path d="M-12 -2 Q-4 -10 8 -6" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.8"/>
    <rect x="-34" y="42" width="10" height="4" rx="1.5" fill="${EQ_OL}"/><rect x="24" y="42" width="10" height="4" rx="1.5" fill="${EQ_OL}"/>`,

  moto: `<defs>${eqLg("motR", [[0, "#ff8a6e"], [0.45, "#e2372a"], [1, "#8f1a13"]])}${eqLg("motC", [[0, "#ffffff"], [0.5, "#9aa1ab"], [1, "#e6e9ed"]])}${eqLg("motE", [[0, "#6b707a"], [1, "#2c2e34"]])}</defs>
    ${[-50, 50].map(x => `<circle cx="${x}" cy="22" r="23" fill="#2a2c32" ${eqOut}/><circle cx="${x}" cy="22" r="20" fill="none" stroke="#565a63" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${x}" cy="22" r="16" fill="#3a3d45"/>
      <circle cx="${x}" cy="22" r="13" fill="none" stroke="url(#motC)" stroke-width="2.5"/>
      ${[0, 72, 144, 216, 288].map(a => `<path d="M${x} 22 L${(x + 12 * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(22 + 12 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="#b5bcc6" stroke-width="3" stroke-linecap="round"/>`).join("")}
      <circle cx="${x}" cy="22" r="5" fill="url(#motC)" stroke="${EQ_OL}" stroke-width="1.2"/>`).join("")}
    <path d="M40 -10 Q54 -14 64 4" fill="none" stroke="#e2372a" stroke-width="5" stroke-linecap="round"/>
    <path d="M-50 22 L-12 12" stroke="${EQ_OL}" stroke-width="8" stroke-linecap="round"/><path d="M-50 22 L-12 12" stroke="#3a3c43" stroke-width="4" stroke-linecap="round"/>
    <path d="M-24 -10 L20 -12 L30 -26 M-4 -10 L10 14" stroke="#3a3c43" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="-14" y="-6" width="30" height="24" rx="4" fill="url(#motE)" ${eqOut}/>
    ${[0, 6, 12].map(d => `<path d="M-10 ${-1 + d} h22" stroke="#9aa1ab" stroke-width="1.6"/>`).join("")}
    <circle cx="10" cy="14" r="5" fill="url(#motC)" stroke="${EQ_OL}" stroke-width="1.2"/>
    <path d="M14 14 Q-4 30 -36 22 L-46 14" fill="none" stroke="url(#motC)" stroke-width="5" stroke-linecap="round"/>
    <path d="M-36 22 L-56 8 L-52 2 L-30 14 Z" fill="url(#motC)" ${eqOut}/>
    <path d="M-60 -16 L-40 -14 L-32 -8 L-56 -6 Z" fill="url(#motR)" ${eqOut}/>
    <path d="M-44 -14 Q-28 -20 -10 -18 L-8 -10 L-38 -8 Z" fill="#202227" ${eqOut}/>
    <path d="M-12 -18 Q0 -36 24 -30 Q36 -26 34 -16 Q22 -8 -8 -10 Z" fill="url(#motR)" ${eqOut}/>
    <path d="M-2 -26 Q12 -32 26 -28" stroke="#ffc2b3" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"/>
    <path d="M32 -30 L50 22" stroke="url(#motC)" stroke-width="6" stroke-linecap="round"/><path d="M32 -30 L50 22" stroke="${EQ_OL}" stroke-width="1" fill="none"/>
    <path d="M24 -36 L36 -34 L42 -40" stroke="${EQ_OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="42" cy="-24" r="7" fill="#fff4c8" stroke="url(#motC)" stroke-width="3"/><circle cx="42" cy="-24" r="7" fill="none" stroke="${EQ_OL}" stroke-width="1"/>
    <circle cx="40" cy="-26" r="2" fill="#ffffff"/>`,

  piano: `<defs>${eqLg("piaB", [[0, "#3a3d46"], [0.45, "#15161a"], [1, "#050506"]])}${eqLg("piaL", [[0, "#4a4e58"], [1, "#111216"]], 1, 0)}</defs>
    <path d="M-72 -18 L-30 -52 L34 -48 L40 -20 Z" fill="url(#piaL)" ${eqOut}/>
    <path d="M-28 -46 L30 -43" stroke="#7d8390" stroke-width="2" opacity="0.7"/>
    <path d="M10 -20 L22 -46" stroke="#c9a24a" stroke-width="2.5"/>
    <path d="M-72 -20 L38 -20 Q78 -20 78 4 Q78 24 52 24 L-72 24 Z" fill="url(#piaB)" ${eqOut}/>
    <path d="M-64 -14 L34 -14 Q66 -14 70 2" stroke="#6b707c" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8"/>
    <rect x="-74" y="8" width="62" height="12" rx="1.5" fill="#f6f6f2" ${eqOut}/>
    ${[...Array(9)].map((_, i) => `<rect x="${-71 + i * 6.6}" y="8" width="3.6" height="7" fill="${EQ_OL}"/>`).join("")}
    <path d="M-66 24 L-64 42 M54 24 L56 42 M-8 24 L-6 40" stroke="url(#piaB)" stroke-width="7" stroke-linecap="round"/>
    <path d="M-66 24 L-64 42 M54 24 L56 42 M-8 24 L-6 40" stroke="${EQ_OL}" stroke-width="1" fill="none"/>
    ${[-64, 56, -6].map(x => `<circle cx="${x}" cy="${x === -6 ? 42 : 44}" r="3" fill="#c9a24a" stroke="${EQ_OL}" stroke-width="1"/>`).join("")}
    <path d="M-30 24 L-30 36 L-22 36 L-22 24" fill="#1d1f24" stroke="${EQ_OL}" stroke-width="1.5"/><rect x="-31" y="36" width="10" height="3" fill="#c9a24a"/>`,

  caballo: `<defs>${eqLg("cabB", [[0, "#d39a63"], [0.5, "#9c6136"], [1, "#5e371b"]])}${eqLg("cabF", [[0, "#7f4b27"], [1, "#4a2b14"]])}</defs>
    <path d="M42 -16 Q60 -14 62 6 Q62 24 54 38 Q50 22 44 12 Q42 0 38 -8 Z" fill="#2a1a0f" ${eqOut}/>
    <path d="M28 6 Q36 16 32 24 L34 40 L28 41 L26 26 Q26 16 20 10 Z" fill="url(#cabF)" ${eqOut}/>
    <path d="M-22 8 L-20 24 L-22 40 L-16 41 L-14 24 L-14 8 Z" fill="url(#cabF)" ${eqOut}/>
    <path d="M-30 -6 Q-32 -22 -12 -24 Q12 -28 30 -22 Q46 -18 46 -4 Q46 12 32 14 Q8 18 -14 14 Q-30 10 -30 -6 Z" fill="url(#cabB)" ${eqOut}/>
    <path d="M-10 -20 Q12 -25 36 -18" stroke="#ecc195" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.75"/>
    <path d="M36 4 Q46 14 42 24 L44 40 L37 41 L35 26 Q34 16 26 10 Z" fill="url(#cabB)" ${eqOut}/>
    <path d="M-30 6 L-28 24 L-30 40 L-24 41 L-22 24 L-20 8 Z" fill="url(#cabB)" ${eqOut}/>
    ${[[-31, 40], [-23, 40], [35, 40], [27, 40]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="5" rx="1.5" fill="#2a1a0f" stroke="${EQ_OL}" stroke-width="1.2"/>`).join("")}
    <path d="M-12 -20 Q-24 -40 -38 -50 L-50 -46 Q-44 -30 -36 -10 Q-32 2 -24 6 Z" fill="url(#cabB)" ${eqOut}/>
    <path d="M-38 -50 Q-48 -56 -56 -50 L-74 -32 Q-79 -25 -73 -21 Q-67 -18 -60 -23 L-46 -36 Z" fill="url(#cabB)" ${eqOut}/>
    <path d="M-36 -54 Q-26 -44 -14 -20 L-8 -22 Q-20 -46 -32 -58 Z" fill="#2a1a0f" ${eqOut}/>
    <path d="M-44 -54 L-42 -64 L-36 -54 Z" fill="url(#cabB)" ${eqOut}/>
    <path d="M-62 -42 L-52 -50" stroke="#ecc195" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    <circle cx="-52" cy="-44" r="2.6" fill="${EQ_OL}"/><circle cx="-51.3" cy="-44.7" r="0.9" fill="#fff"/>
    <ellipse cx="-73" cy="-28" rx="2" ry="1.4" fill="${EQ_OL}"/>
    <path d="M-76 -23 Q-70 -20 -64 -22" stroke="${EQ_OL}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,

  coche: `<defs>${eqLg("cocB", [[0, "#7fb3f0"], [0.5, "#3f7fd4"], [1, "#22508f"]])}${eqLg("cocV", [[0, "#e8f2fc"], [1, "#9fbedd"]])}</defs>
    <path d="M-76 18 L-76 0 Q-74 -10 -58 -12 L-38 -36 Q-34 -40 -26 -40 L28 -40 Q36 -40 40 -34 L56 -12 Q76 -10 78 2 L78 18 Q78 24 70 24 L-70 24 Q-76 24 -76 18 Z" fill="url(#cocB)" ${eqOut}/>
    <path d="M-30 -34 L-6 -34 L-6 -14 L-48 -14 Z" fill="url(#cocV)" ${eqOut}/>
    <path d="M2 -34 L26 -34 Q31 -34 34 -30 L46 -14 L2 -14 Z" fill="url(#cocV)" ${eqOut}/>
    <path d="M-26 -30 L-34 -18 M10 -30 L4 -18" stroke="#ffffff" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>
    <path d="M-2 -14 L-2 18 M-46 -6 L-40 -6 M6 -6 L12 -6" stroke="${EQ_OL}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-70 -4 Q-20 -10 72 -2" stroke="#a9cdf6" stroke-width="2.5" fill="none" opacity="0.7"/>
    <path d="M70 -6 L78 -4 L78 4 L70 4 Z" fill="#ffe08a" ${eqOut}/><path d="M-76 -2 L-70 -2 L-70 6 L-76 6 Z" fill="#e2372a" ${eqOut}/>
    ${[-46, 46].map(x => `<circle cx="${x}" cy="22" r="17" fill="#202227" ${eqOut}/><circle cx="${x}" cy="22" r="9.5" fill="#c8cdd4" stroke="${EQ_OL}" stroke-width="1.5"/>
      ${[0, 72, 144, 216, 288].map(a => `<circle cx="${(x + 5.5 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(22 + 5.5 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="1.6" fill="#6b717b"/>`).join("")}`).join("")}`,

  hipopotamo: `<defs>${eqRg("hipB", [[0, "#b7aebd"], [0.6, "#8a7f93"], [1, "#5c5266"]], 0.45, 0.25)}${eqRg("hipH", [[0, "#c3bac9"], [0.7, "#93889c"], [1, "#665b70"]])}</defs>
    ${[-14, 46].map(x => `<rect x="${x}" y="18" width="16" height="26" rx="6" fill="#6f6479" ${eqOut}/>`).join("")}
    <path d="M-30 6 Q-34 -32 12 -34 Q62 -34 66 -2 Q68 26 40 30 L-10 30 Q-30 28 -30 6 Z" fill="url(#hipB)" ${eqOut}/>
    <path d="M-10 22 Q20 32 52 22" stroke="#d9a9b4" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
    <path d="M8 -26 Q34 -32 54 -20" stroke="#d3cbd8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
    ${[-22, 32].map(x => `<rect x="${x}" y="20" width="17" height="26" rx="6" fill="url(#hipB)" ${eqOut}/><path d="M${x + 3} 44 l3 -3 M${x + 8} 44 l0 -3 M${x + 13} 44 l-3 -3" stroke="${EQ_OL}" stroke-width="1.2"/>`).join("")}
    <path d="M-30 -18 Q-44 -30 -60 -22 Q-80 -14 -78 4 Q-76 18 -56 18 Q-38 18 -26 4 Z" fill="url(#hipH)" ${eqOut}/>
    <path d="M-76 0 Q-60 8 -40 4" stroke="${EQ_OL}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M-66 4 L-66 10 M-56 5 L-56 11" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="-70" cy="-12" rx="2.4" ry="1.6" fill="${EQ_OL}"/><ellipse cx="-62" cy="-14" rx="2.4" ry="1.6" fill="${EQ_OL}"/>
    <circle cx="-44" cy="-24" r="5" fill="#eef0f3" stroke="${EQ_OL}" stroke-width="1.5"/><circle cx="-45" cy="-24" r="2.4" fill="${EQ_OL}"/>
    <path d="M-34 -30 Q-32 -40 -26 -36 Q-26 -30 -30 -28 Z" fill="#7c718a" ${eqOut}/><path d="M-31 -34 Q-29 -36 -28 -33" stroke="#d9a9b4" stroke-width="1.4" fill="none"/>`,

  elefante: `<defs>${eqRg("eleB", [[0, "#c0c4cc"], [0.6, "#8e949f"], [1, "#5f646e"]], 0.45, 0.25)}${eqLg("eleE", [[0, "#a3a8b2"], [1, "#6d727c"]], 1, 0)}</defs>
    <path d="M62 -10 Q72 2 68 16" stroke="${EQ_OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 14 l4 6 l-6 -2 Z" fill="${EQ_OL}"/>
    ${[-8, 42].map(x => `<rect x="${x}" y="10" width="16" height="34" rx="6" fill="#6f7580" ${eqOut}/>`).join("")}
    <path d="M-28 4 Q-30 -36 16 -38 Q62 -38 64 -4 Q66 20 44 22 L-10 22 Q-28 22 -28 4 Z" fill="url(#eleB)" ${eqOut}/>
    <path d="M6 -32 Q32 -36 54 -24" stroke="#d3d6dc" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
    ${[-20, 30].map(x => `<rect x="${x}" y="12" width="17" height="34" rx="6" fill="url(#eleB)" ${eqOut}/><path d="M${x + 3} 44 h3 M${x + 8} 44 h3" stroke="#eef0f3" stroke-width="2.2" stroke-linecap="round"/><path d="M${x + 2} 30 h12" stroke="#6f7580" stroke-width="1.2"/>`).join("")}
    <path d="M-28 -24 Q-40 -38 -54 -30 Q-66 -22 -64 -4 Q-62 6 -66 16 Q-72 30 -64 40 Q-58 44 -56 38 Q-62 28 -56 18 Q-50 8 -40 4 Z" fill="url(#eleB)" ${eqOut}/>
    <path d="M-62 14 h6 M-60 22 h5 M-60 30 h5" stroke="#6f7580" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M-34 -32 Q-14 -44 -6 -22 Q0 -2 -14 8 Q-26 12 -32 -2 Z" fill="url(#eleE)" ${eqOut}/>
    <path d="M-28 -26 Q-14 -32 -12 -16" stroke="#c3a2a8" stroke-width="3" fill="none" opacity="0.7" stroke-linecap="round"/>
    <path d="M-58 4 Q-52 14 -42 10" stroke="#f4efe2" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-58 4 Q-52 14 -42 10" stroke="${EQ_OL}" stroke-width="1" fill="none"/>
    <circle cx="-48" cy="-18" r="2.6" fill="${EQ_OL}"/><circle cx="-47.4" cy="-18.6" r="0.9" fill="#fff"/>`,

  trex: `<defs>${eqLg("trB", [[0, "#7be0a2"], [0.5, "#34b56e"], [1, "#1d7a46"]])}${eqLg("trL", [[0, "#2f9e60"], [1, "#16603a"]])}</defs>
    <path d="M14 16 L8 40 L0 44 L18 44 L20 18 Z" fill="url(#trL)" ${eqOut}/>
    <path d="M-26 -8 Q-4 -30 28 -18 Q58 -6 84 24 Q56 18 34 18 Q8 28 -16 18 Q-30 10 -26 -8 Z" fill="url(#trB)" ${eqOut}/>
    <path d="M-16 14 Q6 22 30 16" stroke="#c9f0d6" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>
    ${[[0, -18], [14, -18], [28, -12], [42, -4]].map(([x, y]) => `<path d="M${x} ${y} l4 -6 l4 6" fill="#1d7a46" stroke="${EQ_OL}" stroke-width="1.2"/>`).join("")}
    <path d="M30 16 L36 40 L28 44 L48 44 L44 14 Z" fill="url(#trB)" ${eqOut}/>
    <path d="M-20 -4 Q-24 -22 -34 -32 L-64 -36 Q-80 -36 -80 -24 L-80 -14 Q-78 -4 -64 -6 L-46 -6 Q-36 4 -28 12 Z" fill="url(#trB)" ${eqOut}/>
    <path d="M-80 -18 L-50 -17" stroke="${EQ_OL}" stroke-width="2"/>
    ${[-76, -70, -64, -58].map(x => `<path d="M${x} -18 l2.5 5 l2.5 -5 Z" fill="#ffffff" stroke="${EQ_OL}" stroke-width="0.8"/>`).join("")}
    <circle cx="-58" cy="-28" r="4" fill="#ffe08a" stroke="${EQ_OL}" stroke-width="1.4"/><ellipse cx="-58" cy="-28" rx="1.2" ry="3" fill="${EQ_OL}"/>
    <path d="M-64 -33 L-52 -34" stroke="${EQ_OL}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-14 6 L-22 14 L-26 12 M-22 14 L-24 18" stroke="${EQ_OL}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-14 6 L-22 14" stroke="#34b56e" stroke-width="2" stroke-linecap="round"/>`,

  camion: `<defs>${eqLg("camT", [[0, "#ffffff"], [0.8, "#e1e4e9"], [1, "#b8bdc6"]])}${eqLg("camC", [[0, "#ff8a5c"], [0.5, "#ff5a2e"], [1, "#b7381a"]])}</defs>
    <rect x="-80" y="-40" width="104" height="58" rx="4" fill="url(#camT)" ${eqOut}/>
    <rect x="-80" y="-12" width="104" height="8" fill="#ff5a2e"/><path d="M-80 -40 h104" stroke="#ffffff" stroke-width="3" opacity="0.8"/>
    <path d="M26 -26 L54 -26 Q60 -26 64 -20 L76 -4 L78 18 L26 18 Z" fill="url(#camC)" ${eqOut}/>
    <path d="M34 -20 L54 -20 L66 -4 L34 -4 Z" fill="#cfe4fa" ${eqOut}/><path d="M40 -18 L36 -8" stroke="#ffffff" stroke-width="2.5" opacity="0.9" stroke-linecap="round"/>
    <path d="M44 0 v14" stroke="${EQ_OL}" stroke-width="1.4"/><rect x="72" y="4" width="6" height="6" rx="1" fill="#ffe08a" stroke="${EQ_OL}" stroke-width="1.2"/>
    <rect x="22" y="-8" width="4" height="26" fill="#3a3c43"/>
    <path d="M58 -28 l4 -6 l3 1" stroke="${EQ_OL}" stroke-width="2" fill="none"/>
    <rect x="-82" y="16" width="162" height="5" rx="2" fill="#3a3c43" stroke="${EQ_OL}" stroke-width="1.4"/>
    ${[-60, -36, 56].map(x => `<circle cx="${x}" cy="28" r="14" fill="#202227" ${eqOut}/><circle cx="${x}" cy="28" r="6.5" fill="#c8cdd4" stroke="${EQ_OL}" stroke-width="1.4"/><circle cx="${x}" cy="28" r="2" fill="#6b717b"/>`).join("")}`,

  avion: `<defs>${eqLg("aviF", [[0, "#ffffff"], [0.6, "#e6e9ee"], [1, "#a9b0bb"]])}${eqLg("aviW", [[0, "#c8cdd5"], [1, "#8b93a1"]])}</defs>
    <path d="M-10 6 L-40 44 L-26 44 L14 8 Z" fill="url(#aviW)" ${eqOut}/>
    <path d="M-62 -6 L-80 -40 L-68 -40 L-46 -8 Z" fill="#ff5a2e" ${eqOut}/>
    <path d="M-66 -34 L-58 -34" stroke="#ffffff" stroke-width="2"/>
    <path d="M-80 0 Q-80 -14 -60 -14 L54 -14 Q78 -14 84 0 Q78 14 54 14 L-60 14 Q-80 14 -80 0 Z" fill="url(#aviF)" ${eqOut}/>
    <path d="M-70 6 Q0 12 76 4" stroke="#ff5a2e" stroke-width="3" fill="none"/>
    <path d="M60 -10 Q74 -9 80 -3 L66 -3 Z" fill="#2a3644" stroke="${EQ_OL}" stroke-width="1.2"/>
    ${[...Array(10)].map((_, i) => `<rect x="${-46 + i * 10}" y="-7" width="5" height="6" rx="2" fill="#4f6a88"/>`).join("")}
    <path d="M-14 -2 L-44 -30 L-34 -30 L10 -2 Z" fill="url(#aviW)" ${eqOut}/>
    <rect x="-22" y="16" width="26" height="12" rx="6" fill="url(#aviW)" ${eqOut}/><ellipse cx="4" cy="22" rx="2.5" ry="5" fill="${EQ_OL}"/>
    <path d="M-76 -4 L-92 -2 L-76 4 Z" fill="url(#aviW)" ${eqOut}/>`,

  ballena: `<defs>${eqLg("balB", [[0, "#7fa8e0"], [0.5, "#3f6fb5"], [1, "#24477d"]])}</defs>
    <path d="M60 -4 Q70 -12 84 -24 Q86 -10 78 -2 Q86 8 86 22 Q72 10 60 6 Z" fill="url(#balB)" ${eqOut}/>
    <path d="M-80 6 Q-80 -30 -24 -32 Q30 -32 62 -4 L62 6 Q36 30 -24 32 Q-80 32 -80 6 Z" fill="url(#balB)" ${eqOut}/>
    <path d="M-76 12 Q-40 34 30 18" fill="#c9daf2" opacity="0.85"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${-70 + i * 2} ${15 + i * 2.5} Q${-36 + i * 4} ${30 + i * 0.5} ${20 - i * 3} ${18 + i}" stroke="#7a97c6" stroke-width="1.2" fill="none"/>`).join("")}
    <path d="M-58 -22 Q-20 -30 30 -20" stroke="#a7c3ec" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.8"/>
    <path d="M16 -26 L24 -36 L28 -24 Z" fill="#335f9e" ${eqOut}/>
    <path d="M-34 14 Q-28 30 -12 34 Q-20 22 -24 14 Z" fill="#335f9e" ${eqOut}/>
    <circle cx="-56" cy="2" r="2.8" fill="${EQ_OL}"/><circle cx="-55.3" cy="1.3" r="0.9" fill="#fff"/>
    <path d="M-80 8 Q-70 12 -60 10" stroke="${EQ_OL}" stroke-width="1.5" fill="none"/>
    <path d="M-44 -32 Q-48 -46 -58 -50 M-44 -32 Q-40 -46 -30 -50 M-44 -32 L-44 -50" stroke="#bfe0ff" stroke-width="3" fill="none" stroke-linecap="round"/>`
};

// Dibujo completo: el objeto encima de una báscula que marca el peso total.
function equivalenceIllustration(id, totalTxt){
  const obj = EQUIV_SVG[id] || "";
  const size = totalTxt.length > 9 ? 19 : 23;
  return `<svg class="eq-illus" viewBox="0 0 240 270" role="img" aria-hidden="true">
    <ellipse cx="120" cy="262" rx="96" ry="7" fill="rgba(255,255,255,0.06)"/>
    <g class="eq-obj" transform="translate(120 104)">${obj}</g>
    <rect x="14" y="150" width="212" height="12" rx="6" fill="#d7dae0"/>
    <rect x="108" y="162" width="24" height="22" fill="#8b93a1"/>
    <rect x="26" y="182" width="188" height="74" rx="16" fill="#1d1f25" stroke="#2b2d34" stroke-width="2"/>
    <rect x="46" y="196" width="148" height="44" rx="9" fill="#08140d" stroke="rgba(52,197,121,0.45)" stroke-width="1.5"/>
    <text class="eq-scale-num" x="120" y="226" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="${size}" fill="#34c579">${escHtml(totalTxt)}</text>
    <rect x="40" y="254" width="22" height="8" rx="3" fill="#2b2d34"/><rect x="178" y="254" width="22" height="8" rx="3" fill="#2b2d34"/>
  </svg>`;
}

// Peso total del día: suma de kg × repeticiones de todas las series.
function sessionTotalKg(session){
  return (session.exercises || []).reduce((sum, ex)=> sum + exerciseVolume(ex.sets || []), 0);
}

// Elige el objeto entre los que salen de 1,5 a 25 unidades, como sacar bolas
// de una bolsa: al azar y sin repetir ninguno hasta que hayan salido todos
// los que encajan; entonces se vuelve a empezar (sin repetir justo el
// último). Lo ya salido se guarda en este dispositivo, por usuario. Si
// ninguno encaja, el más grande que quepa.
const EQUIV_SEEN_KEY = "adeanfit_eq_vistos";

function readEquivSeen(){
  try{
    const all = JSON.parse(localStorage.getItem(EQUIV_SEEN_KEY) || "{}");
    const mine = all[localStorage.getItem(AUTH_USER_KEY) || ""];
    return mine && Array.isArray(mine.seen) ? mine : { seen: [], last: null };
  }catch(_){ return { seen: [], last: null }; }
}

function writeEquivSeen(data){
  try{
    const all = JSON.parse(localStorage.getItem(EQUIV_SEEN_KEY) || "{}");
    all[localStorage.getItem(AUTH_USER_KEY) || ""] = data;
    localStorage.setItem(EQUIV_SEEN_KEY, JSON.stringify(all));
  }catch(_){ /* sin almacenamiento: simplemente al azar */ }
}

function pickWeightEquivalent(totalKg, rnd = Math.random){
  const fits = WEIGHT_EQUIVALENTS.filter(e => totalKg / e.kg >= 1.5 && totalKg / e.kg <= 25);
  if(!fits.length){
    const below = WEIGHT_EQUIVALENTS.filter(e => totalKg >= e.kg);
    return below.length ? below[below.length - 1] : WEIGHT_EQUIVALENTS[0];
  }
  const mem = readEquivSeen();
  let pool = fits.filter(e => !mem.seen.includes(e.id));
  if(!pool.length){
    // Bolsa vacía: se rellena con los que encajan, sin el último que salió.
    mem.seen = mem.seen.filter(id => !fits.some(e => e.id === id));
    pool = fits.length > 1 ? fits.filter(e => e.id !== mem.last) : fits;
  }
  const pick = pool[Math.floor(rnd() * pool.length)];
  mem.seen.push(pick.id);
  mem.last = pick.id;
  writeEquivSeen(mem);
  return pick;
}

// "1,5" o "12": con un decimal por debajo de 10, entero a partir de ahí.
function formatEquivalentCount(n){
  if(n >= 9.95) return String(Math.round(n));
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : String(r).replace(".", ",");
}

function formatKgThousands(kg){
  return String(Math.round(kg)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function showWeightEquivalent(session, onClose){
  const total = sessionTotalKg(session);
  if(!(total > 0)){ if(onClose) onClose(); return; }
  const eq = pickWeightEquivalent(total);
  const count = total / eq.kg;
  const countTxt = formatEquivalentCount(count);
  const name = countTxt === "1" ? eq.one : eq.many;
  const exCount = (session.exercises || []).filter(ex => exerciseVolume(ex.sets || []) > 0).length;
  const fechaLarga = new Date(session.date).toLocaleDateString("es-ES", { weekday:"long", day:"numeric", month:"long" });
  const fecha = fechaLarga.charAt(0).toUpperCase() + fechaLarga.slice(1);

  const overlay = document.createElement("div");
  overlay.className = "eq-screen";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-label", `Hoy has levantado ${countTxt} ${name}`);
  overlay.innerHTML = `
    <div class="eq-inner">
      <div class="eq-date">${escHtml(fecha)}</div>
      <div class="eq-kicker">Hoy has levantado</div>
      <div class="eq-big display"><span class="eq-num">${escHtml(countTxt)}</span> ${escHtml(name)}</div>
      ${equivalenceIllustration(eq.id, `${formatKgThousands(total)} kg`)}
      <div class="eq-total">${exCount ? `en ${exCount} ejercicio${exCount === 1 ? "" : "s"}` : ""}</div>
      <div class="eq-brand display">ADEAN<span>EASYFIT</span></div>
    </div>
    <div class="eq-hint">Desliza hacia abajo para cerrar</div>`;
  document.body.appendChild(overlay);
  document.body.classList.add("eq-open");
  if(navigator.vibrate) navigator.vibrate([60, 40, 120]);
  // La báscula "pesa": el número sube de 0 al total en algo más de un segundo.
  const scaleNum = overlay.querySelector(".eq-scale-num");
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(scaleNum && !reduceMotion){
    const t0 = performance.now(), dur = 1200;
    const step = (t)=>{
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      scaleNum.textContent = `${formatKgThousands(total * eased)} kg`;
      if(k < 1 && document.body.contains(scaleNum)) requestAnimationFrame(step);
    };
    scaleNum.textContent = "0 kg";
    requestAnimationFrame(step);
  }
  // La pista se va sola para que la captura salga limpia.
  setTimeout(()=> overlay.classList.add("eq-hint-off"), 2800);

  let startY = null, dy = 0, startT = 0, closed = false;
  function close(){
    if(closed) return;
    closed = true;
    document.removeEventListener("keydown", onKey);
    overlay.style.transition = "transform 0.25s ease, opacity 0.25s ease";
    overlay.style.transform = "translateY(100%)";
    overlay.style.opacity = "0";
    setTimeout(()=>{ overlay.remove(); document.body.classList.remove("eq-open"); if(onClose) onClose(); }, 250);
  }
  function onKey(e){ if(e.key === "Escape") close(); }
  document.addEventListener("keydown", onKey);
  overlay.addEventListener("pointerdown", (e)=>{
    startY = e.clientY; dy = 0; startT = Date.now();
    overlay.style.transition = "none";
    try{ overlay.setPointerCapture(e.pointerId); }catch(_){}
  });
  overlay.addEventListener("pointermove", (e)=>{
    if(startY === null) return;
    dy = Math.max(0, e.clientY - startY);
    overlay.style.transform = `translateY(${dy}px)`;
    overlay.style.opacity = String(Math.max(0.35, 1 - dy / 600));
  });
  function end(){
    if(startY === null) return;
    const fast = dy > 40 && (dy / Math.max(1, Date.now() - startT)) > 0.6;
    startY = null;
    if(dy > 110 || fast){ close(); return; }
    overlay.style.transition = "transform 0.2s ease, opacity 0.2s ease";
    overlay.style.transform = ""; overlay.style.opacity = "";
  }
  overlay.addEventListener("pointerup", end);
  overlay.addEventListener("pointercancel", end);
}

// =======================================================================
// PROGRESO
// =======================================================================
function exerciseVolume(sets){ return sets.reduce((sum,s)=> sum + (s.kg||0)*(s.reps||0), 0); }
function exerciseMaxWeight(sets){ return sets.reduce((m,s)=> (s.kg||0) > m ? s.kg : m, 0); }

// Serie cronológica completa de peso máximo para un ejercicio, a lo largo de todo el historial
function buildExerciseTimeSeries(exerciseName){
  const points = [];
  state.sessions.forEach(sess=>{
    const ex = sess.exercises.find(e => e.name === exerciseName);
    if(ex){
      const mx = exerciseMaxWeight(ex.sets);
      if(mx > 0) points.push({ date: sess.date, maxKg: mx });
    }
  });
  return points;
}

// Gráfica de línea en SVG, sin librerías externas. values: array de números.
function buildLineChartSvg(values, expected, emptyMessage){
  if(!values || values.length < 2){
    return `<div class="chart-empty">${emptyMessage || "Necesitas al menos 2 sesiones registradas de este ejercicio para ver la gráfica."}</div>`;
  }
  const W = 100, H = 34, padY = 4;
  let max = Math.max(...values);
  let min = Math.min(...values);
  if(expected != null){ max = Math.max(max, expected); min = Math.min(min, expected); }
  const range = (max - min) || 1;
  const stepX = W / (values.length - 1);
  const pts = values.map((v,i) => {
    const x = i * stepX;
    const y = H - padY - ((v - min) / range) * (H - padY * 2);
    return [x, y];
  });
  const pathD = pts.map((p,i) => (i===0?"M":"L") + p[0].toFixed(2) + "," + p[1].toFixed(2)).join(" ");
  const areaD = pathD + ` L${pts[pts.length-1][0].toFixed(2)},${H} L0,${H} Z`;
  const trendUp = values[values.length-1] >= values[0];
  const lineColor = trendUp ? "#34c579" : "#ff5a2e";
  const dotsLast = `<circle cx="${pts[pts.length-1][0].toFixed(2)}" cy="${pts[pts.length-1][1].toFixed(2)}" r="2.2" fill="${lineColor}"/>`;

  let expectedLine = "";
  if(expected != null){
    const ey = H - padY - ((expected - min) / range) * (H - padY * 2);
    expectedLine = `<line x1="0" y1="${ey.toFixed(2)}" x2="${W}" y2="${ey.toFixed(2)}" stroke="#d9a441" stroke-width="1" stroke-dasharray="3,2" vector-effect="non-scaling-stroke"/>`;
  }

  const svg = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="mini-chart">
      <path d="${areaD}" fill="${lineColor}" opacity="0.12" stroke="none"/>
      ${expectedLine}
      <path d="${pathD}" fill="none" stroke="${lineColor}" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsLast}
    </svg>`;

  const caption = `
    <div class="chart-caption">
      <span>${escHtml(min)}kg</span>
      <span class="${trendUp?'up':'down'}">${trendUp?'▲':'▼'} ${escHtml(values[0])}kg → ${escHtml(values[values.length-1])}kg</span>
      <span>${escHtml(max)}kg</span>
    </div>`;

  let gapHtml = "";
  if(expected != null){
    const current = values[values.length-1];
    const diff = current - expected;
    const pct = (diff/expected)*100;
    const cls = diff >= 0 ? "up" : "down";
    const arrow = diff >= 0 ? "▲" : "▼";
    gapHtml = `<div class="gap-badge ${cls}">${arrow} ${diff>=0?"+":""}${diff.toFixed(1)}kg frente a lo esperado para tu experiencia (${expected}kg) · ${pct>=0?"+":""}${pct.toFixed(0)}%</div>`;
  }

  return svg + caption + gapHtml;
}

// Construye la serie de TODAS las series/sets registrados de un ejercicio
// (no solo el máximo por sesión), en orden cronológico. opts permite acotar
// por día de rutina y/o por una ventana de días hacia atrás (rangeDays).
function buildExerciseSetPoints(exerciseName, opts){
  opts = opts || {};
  const points = [];
  const cutoff = opts.rangeDays ? (Date.now() - opts.rangeDays*24*60*60*1000) : null;
  state.sessions.forEach(sess=>{
    if(cutoff != null && new Date(sess.date).getTime() < cutoff) return;
    if(opts.dayName && sess.dayName !== opts.dayName) return;
    const ex = sess.exercises.find(e => e.name === exerciseName);
    if(ex){
      (ex.sets || []).forEach(s=>{
        if((s.kg||0) > 0){ points.push({ date: sess.date, kg: s.kg, reps: s.reps || 0 }); }
      });
    }
  });
  points.sort((a,b)=> new Date(a.date) - new Date(b.date));
  return points;
}

// Igual que buildExerciseSetPoints pero agregado por mes (máximo kg del mes),
// para la vista de evolución a largo plazo.
function buildExerciseMonthlyPoints(exerciseName, opts){
  opts = opts || {};
  const byMonth = {};
  state.sessions.forEach(sess=>{
    if(opts.dayName && sess.dayName !== opts.dayName) return;
    const ex = sess.exercises.find(e => e.name === exerciseName);
    if(!ex) return;
    const mx = exerciseMaxWeight(ex.sets);
    if(mx <= 0) return;
    const mk = monthKey(new Date(sess.date));
    if(!byMonth[mk] || mx > byMonth[mk].kg){ byMonth[mk] = { kg: mx, reps: (ex.sets.find(s=>s.kg===mx)||{}).reps || 0, date: sess.date }; }
  });
  return Object.keys(byMonth).sort().map(mk => ({ monthKey: mk, kg: byMonth[mk].kg, reps: byMonth[mk].reps, date: byMonth[mk].date }));
}

// Gráfica de línea en SVG marcando cada serie registrada (kg en el eje Y,
// repeticiones como etiqueta sobre cada punto), con línea de peso esperado.
// cssClass: "mini-chart" (por defecto) o "big-chart" (Panel de clientes).
function buildSetChartSvg(points, expected, emptyMessage, cssClass){
  cssClass = cssClass || "mini-chart";
  if(!points || points.length < 2){
    return `<div class="chart-empty">${emptyMessage || "Necesitas al menos 2 series registradas de este ejercicio para ver la gráfica."}</div>`;
  }
  const values = points.map(p=>p.kg);
  const W = 100, H = 40, padY = 4, padTop = 7;
  let max = Math.max(...values);
  let min = Math.min(...values);
  if(expected != null){ max = Math.max(max, expected); min = Math.min(min, expected); }
  const range = (max - min) || 1;
  const stepX = W / (points.length - 1);
  const yOf = (v) => (H - padY) - ((v - min) / range) * (H - padY - padTop);
  const pts = points.map((p,i) => [i*stepX, yOf(p.kg)]);
  const pathD = pts.map((p,i) => (i===0?"M":"L") + p[0].toFixed(2) + "," + p[1].toFixed(2)).join(" ");
  const areaD = pathD + ` L${pts[pts.length-1][0].toFixed(2)},${H} L0,${H} Z`;
  const trendUp = values[values.length-1] >= values[0];
  const lineColor = "#ff7a3d";

  const dots = points.map((p,i) => {
    const [x,y] = pts[i];
    const dateLabel = p.monthKey ? p.monthKey : new Date(p.date).toLocaleDateString("es-ES");
    return `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.6" fill="${lineColor}"><title>${p.kg}kg × ${p.reps} reps — ${dateLabel}</title></circle>`;
  }).join("");

  let expectedLine = "";
  if(expected != null){
    const ey = yOf(expected);
    expectedLine = `<line x1="0" y1="${ey.toFixed(2)}" x2="${W}" y2="${ey.toFixed(2)}" stroke="#d9a441" stroke-width="1" stroke-dasharray="3,2" vector-effect="non-scaling-stroke"/>`;
  }

  const svg = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="${cssClass}">
      <path d="${areaD}" fill="${lineColor}" opacity="0.12" stroke="none"/>
      ${expectedLine}
      <path d="${pathD}" fill="none" stroke="${lineColor}" stroke-width="1.2" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>`;

  const caption = `
    <div class="chart-caption">
      <span>${escHtml(min)}kg</span>
      <span class="${trendUp?'up':'down'}">${trendUp?'▲':'▼'} ${escHtml(values[0])}kg (${escHtml(points[0].reps)}r) → ${escHtml(values[values.length-1])}kg (${escHtml(points[points.length-1].reps)}r)</span>
      <span>${escHtml(max)}kg</span>
    </div>`;

  let gapHtml = "";
  if(expected != null){
    const current = values[values.length-1];
    const diff = current - expected;
    const pct = (diff/expected)*100;
    const cls = diff >= 0 ? "up" : "down";
    const arrow = diff >= 0 ? "▲" : "▼";
    gapHtml = `<div class="gap-badge ${cls}">${arrow} ${diff>=0?"+":""}${diff.toFixed(1)}kg frente a lo esperado para tu experiencia (${expected}kg) · ${pct>=0?"+":""}${pct.toFixed(0)}%</div>`;
  }

  return svg + caption + gapHtml;
}

function getExerciseDayNames(exerciseName){
  const days = new Set();
  state.sessions.forEach(sess=>{
    if(sess.exercises.some(e => e.name === exerciseName)) days.add(sess.dayName);
  });
  return Array.from(days);
}

function renderProgress(){
  if(progressView === "peso") renderWeightProgress();
  else renderStrengthProgress();
}

function progressViewTabsHtml(){
  return `<div class="filter-row" style="margin-bottom:10px;">
    <button data-pv="carga" class="${progressView==='carga'?'active':''}">Progreso de carga</button>
    <button data-pv="peso" class="${progressView==='peso'?'active':''}">Peso corporal</button>
  </div>`;
}
function wireProgressViewTabs(){
  document.querySelectorAll("[data-pv]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ progressView = btn.dataset.pv; renderProgress(); });
  });
}

// =======================================================================
// EMAIL PERIÓDICO DE PROGRESO
// =======================================================================
const PROGRESS_EMAIL_FREQUENCIES = [
  { value: "weekly", label: "Cada semana" },
  { value: "biweekly", label: "Cada 2 semanas" },
  { value: "monthly", label: "Cada mes" },
  { value: "quarterly", label: "Cada trimestre" },
  { value: "never", label: "No enviar nunca" },
];
function getProgressEmailSettings(){
  const s = (userProfile && userProfile.progressEmail) || {};
  return { email: s.email || "", frequency: s.frequency || "never" };
}
function progressEmailCardHtml(){
  const settings = getProgressEmailSettings();
  const options = PROGRESS_EMAIL_FREQUENCIES.map(f =>
    `<option value="${f.value}" ${settings.frequency===f.value?"selected":""}>${f.label}</option>`
  ).join("");
  return `<div class="exercise-card" style="padding:16px;margin-bottom:14px;">
    <h3 style="margin:0 0 4px;font-size:15px;">Recibir tu progreso por email</h3>
    <div class="hint" style="text-align:left;margin-bottom:12px;">Te mandamos un resumen de tu evolución al correo que pongas, con la frecuencia que elijas. Puedes cambiarlo cuando quieras.</div>
    <div class="field-group" style="margin-bottom:12px;">
      <label>Correo electrónico</label>
      <input type="email" id="progressEmailInput" placeholder="tucorreo@ejemplo.com" value="${escapeAttr(settings.email)}">
    </div>
    <div class="field-group" style="margin-bottom:12px;">
      <label>Frecuencia de envío</label>
      <select id="progressEmailFrequency">${options}</select>
    </div>
    <button type="button" class="btn-secondary" id="saveProgressEmailBtn" style="margin-top:0;">Guardar preferencia</button>
    <div id="progressEmailMsg" class="hint" style="margin-top:8px;"></div>
  </div>`;
}
function wireProgressEmailCard(){
  const btn = document.getElementById("saveProgressEmailBtn");
  if(!btn) return;
  btn.addEventListener("click", async ()=>{
    const emailInput = document.getElementById("progressEmailInput");
    const freqSelect = document.getElementById("progressEmailFrequency");
    const msg = document.getElementById("progressEmailMsg");
    const email = emailInput.value.trim();
    const frequency = freqSelect.value;
    if(frequency !== "never" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      msg.textContent = "Escribe un correo válido.";
      msg.style.color = "var(--down)";
      return;
    }
    btn.disabled = true;
    const prevText = btn.textContent;
    btn.textContent = "Guardando…";
    try{
      const prevSettings = getProgressEmailSettings();
      userProfile = userProfile || {};
      userProfile.progressEmail = {
        email,
        frequency,
        // Si cambias de correo o reactivas el envío, se reinicia la cuenta
        // atrás para que no te llegue de golpe algo calculado con el ajuste
        // anterior.
        lastSentAt: (prevSettings.email === email && prevSettings.frequency === frequency)
          ? (userProfile.progressEmail && userProfile.progressEmail.lastSentAt) || null
          : null
      };
      await syncToServer();
      msg.textContent = frequency === "never" ? "Guardado — no se enviará ningún email." : "Guardado — recibirás tu progreso " + PROGRESS_EMAIL_FREQUENCIES.find(f=>f.value===frequency).label.toLowerCase() + ".";
      msg.style.color = "var(--steel)";
    }catch(e){
      msg.textContent = "No se pudo guardar: " + e.message;
      msg.style.color = "var(--down)";
    }finally{
      btn.disabled = false;
      btn.textContent = prevText;
    }
  });
}

// -------------------- Sub-vista: progreso de carga (peso levantado por ejercicio) --------------------
// Panel de progreso de carga. Un solo flujo, de arriba abajo:
//  1) elegir QUÉ ver: Día de rutina / Rutina completa / Ejercicio (buscador)
//  2) elegir el ejercicio de la lista (con foto)
//  3) ajustar el gráfico (por serie o mensual, y el intervalo)
//  4) enviar por correo (informe del día completo o gráfico del ejercicio)
// La preferencia de envío periódico sigue arriba (progressEmailCardHtml()).
function ppExerciseNamesForMode(plan){
  if(progressPanelMode === "dia"){
    const day = plan && plan.days ? plan.days[progressPanelDayIndex] : null;
    return day ? (day.exercises || []).map(e => e.name) : [];
  }
  if(progressPanelMode === "rutina"){
    const out = [];
    ((plan && plan.days) || []).forEach(d => (d.exercises || []).forEach(e => { if(!out.includes(e.name)) out.push(e.name); }));
    return out;
  }
  const logged = [...new Set(state.sessions.flatMap(s => s.exercises.map(e => e.name)))].sort((a,b)=> a.localeCompare(b));
  const q = normalizeText(progressPanelSearch || "");
  return q ? logged.filter(n => normalizeText(n).includes(q)) : logged;
}
function ppRowsHtml(names){
  if(names.length === 0) return `<div class="chart-empty" style="padding:14px 4px;">No hay ejercicios que coincidan.</div>`;
  return names.map(n => {
    const lib = findExerciseByName(n);
    const img = lib ? `<img class="ex-thumb" src="${exerciseImgUrl(lib.id)}" alt="" loading="lazy">` : `<span class="ex-thumb ex-thumb-empty">?</span>`;
    return `<div class="pp-row ${n===progressPanelExercise?'sel':''}" data-ppex="${escapeAttr(n)}">${img}<span>${escHtml(n)}</span></div>`;
  }).join("");
}

function renderStrengthProgress(){
  const main = document.getElementById("main");
  let html = progressViewTabsHtml();
  html += `<div class="section-title"><h2>Progreso</h2></div>`;
  html += progressEmailCardHtml();
  html += `
    <div class="ai-card" id="aiAnalyzeCard">
      <button class="btn-ai" id="aiAnalyzeBtn"><span class="ic">${ICON_SPARKLE}</span>Analizar mi progreso con IA</button>
      <div id="aiAnalyzeResult"></div>
    </div>
  `;
  const finishWiring = () => { wireProgressViewTabs(); wireProgressEmailCard(); wireAiAnalyzeButton(); };
  if(state.sessions.length === 0){
    html += `<div class="empty"><div class="empty-icon">${ICON_PROGRESS}</div>
      <div>Todavía no hay sesiones guardadas.<br>Completa tu primer entrenamiento en la pestaña <b>Entrenar</b> para empezar a ver tu evolución.</div></div>`;
    main.innerHTML = html; finishWiring(); return;
  }

  const plan = activePlan();
  const hasPlan = !!(plan && plan.days && plan.days.length);
  if(!hasPlan && progressPanelMode !== "ejercicio") progressPanelMode = "ejercicio";
  if(hasPlan && progressPanelDayIndex >= plan.days.length) progressPanelDayIndex = 0;

  // 1) Qué quiero ver
  html += `<div class="pp-step">1 · ¿Qué quieres ver?</div>
  <div class="filter-row" style="margin-bottom:8px;">
    ${hasPlan ? `<button data-ppm="dia" class="${progressPanelMode==='dia'?'active':''}">Día de rutina</button>
    <button data-ppm="rutina" class="${progressPanelMode==='rutina'?'active':''}">Rutina completa</button>` : ``}
    <button data-ppm="ejercicio" class="${progressPanelMode==='ejercicio'?'active':''}">Ejercicio</button>
  </div>`;
  if(progressPanelMode === "dia"){
    html += `<div class="filter-row" style="flex-wrap:wrap;margin-bottom:8px;">
      ${plan.days.map((d,i) => `<button data-ppd="${i}" class="${i===progressPanelDayIndex?'active':''}">${escHtml(d.name)}</button>`).join("")}
    </div>`;
  }
  if(progressPanelMode === "ejercicio"){
    html += `<input type="text" id="ppSearch" class="ex-search-input" placeholder="Buscar ejercicio…" value="${escapeAttr(progressPanelSearch)}" style="margin-bottom:8px;">`;
  }

  // 2) Ejercicio
  const names = ppExerciseNamesForMode(plan);
  if(!progressPanelExercise || !names.includes(progressPanelExercise)){
    progressPanelExercise = names.length ? names[0] : null;
  }
  html += `<div class="pp-step">2 · Elige el ejercicio</div><div class="pp-list" id="ppList">${ppRowsHtml(names)}</div>`;
  html += `<div id="ppDetail"></div>`;

  main.innerHTML = html;
  finishWiring();

  main.querySelectorAll("[data-ppm]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ progressPanelMode = btn.dataset.ppm; progressPanelExercise = null; progressPanelSessionDate = null; renderProgress(); });
  });
  main.querySelectorAll("[data-ppd]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ progressPanelDayIndex = parseInt(btn.dataset.ppd,10); progressPanelExercise = null; progressPanelSessionDate = null; renderProgress(); });
  });
  const list = document.getElementById("ppList");
  const wireRows = () => {
    list.querySelectorAll("[data-ppex]").forEach(row=>{
      row.addEventListener("click", ()=>{
        progressPanelExercise = row.dataset.ppex;
        list.querySelectorAll(".pp-row").forEach(r => r.classList.toggle("sel", r === row));
        renderProgressPanelDetail(plan);
      });
    });
  };
  wireRows();
  const search = document.getElementById("ppSearch");
  if(search){
    search.addEventListener("input", (e)=>{
      progressPanelSearch = e.target.value;
      const filtered = ppExerciseNamesForMode(plan);
      if(!filtered.includes(progressPanelExercise)) progressPanelExercise = filtered.length ? filtered[0] : null;
      list.innerHTML = ppRowsHtml(filtered);
      wireRows();
      renderProgressPanelDetail(plan);
    });
  }
  renderProgressPanelDetail(plan);
}

// Pasos 3 y 4: gráfico del ejercicio elegido + envío por correo.
function renderProgressPanelDetail(plan){
  const box = document.getElementById("ppDetail");
  if(!box) return;
  const name = progressPanelExercise;
  if(!name){ box.innerHTML = ""; return; }
  const lib = findExerciseByName(name);
  const expected = computeExpectedMax(name);
  const muscleLabel = lib ? (lib.sub ? `${lib.muscle} — ${lib.sub}` : lib.muscle) : "";
  const dayName = (progressPanelMode === "dia" && plan) ? plan.days[progressPanelDayIndex].name : null;

  let chartHtml;
  if(progressPanelChartView === "mensual"){
    chartHtml = buildSetChartSvg(buildExerciseMonthlyPoints(name, { dayName }), expected, "Necesitas al menos 2 meses con datos de este ejercicio para ver la gráfica mensual.", "big-chart");
  } else {
    chartHtml = buildSetChartSvg(buildExerciseSetPoints(name, { dayName, rangeDays: progressPanelRangeDays }), expected, "Necesitas al menos 2 series registradas con estos filtros para ver la gráfica.", "big-chart");
  }

  let html = `<div class="pp-step">3 · Gráfico</div>
  <div class="exercise-big-card">
    ${lib ? `<img class="ex-thumb lg" src="${exerciseImgUrl(lib.id)}" alt="">` : ``}
    <div><h3>${escHtml(name)}</h3>${muscleLabel ? `<span class="muscle-tag">${muscleLabel}</span>` : ""}</div>
  </div>
  <div class="filter-row" style="margin-bottom:8px;">
    <button data-ppcv="series" class="${progressPanelChartView==='series'?'active':''}">Por serie</button>
    <button data-ppcv="mensual" class="${progressPanelChartView==='mensual'?'active':''}">Mes a mes</button>
  </div>`;
  if(progressPanelChartView === "series"){
    html += `<div class="filter-row" style="margin-bottom:10px;">
      <button data-ppr="7" class="${progressPanelRangeDays===7?'active':''}">7 días</button>
      <button data-ppr="30" class="${progressPanelRangeDays===30?'active':''}">30 días</button>
      <button data-ppr="90" class="${progressPanelRangeDays===90?'active':''}">90 días</button>
      <button data-ppr="all" class="${progressPanelRangeDays==null?'active':''}">Todo</button>
    </div>`;
  }
  html += `<div class="m-label" style="margin:4px 0 6px;">${progressPanelChartView==='mensual' ? 'Máximo de cada mes' : 'Cada serie registrada (kg)'}${expected!=null ? ' · línea discontinua: lo esperado para tu experiencia' : ''}</div>${chartHtml}`;

  // 4) Correo
  const savedEmail = (userProfile && userProfile.progressEmail && userProfile.progressEmail.email) || "";
  html += `<div class="pp-step" style="margin-top:18px;">4 · Enviarme por correo</div><div class="exercise-card" style="padding:14px;">`;
  let daySessions = [];
  if(progressPanelMode === "dia" && dayName){
    daySessions = state.sessions.filter(s => s.dayName === dayName).sort((a,b)=> new Date(b.date) - new Date(a.date));
    if(daySessions.length){
      if(!progressPanelSessionDate || !daySessions.some(s => s.date === progressPanelSessionDate)) progressPanelSessionDate = daySessions[0].date;
      html += `<div class="hint" style="text-align:left;margin-bottom:6px;">Informe completo de <b>${escHtml(dayName)}</b>. Elige la fecha:</div>
      <div class="filter-row" style="flex-wrap:wrap;margin-bottom:10px;">
        ${daySessions.map(s => `<button data-ppsd="${escapeAttr(s.date)}" class="${s.date===progressPanelSessionDate?'active':''}">${new Date(s.date).toLocaleDateString("es-ES")}</button>`).join("")}
      </div>`;
    }
  } else {
    html += `<div class="hint" style="text-align:left;margin-bottom:10px;">Se enviará el gráfico de <b>${escHtml(name)}</b>.</div>`;
  }
  const canSend = !(progressPanelMode === "dia") || daySessions.length > 0;
  html += canSend ? `<div class="copy-row">
      <input type="email" id="ppEmailTo" placeholder="tu-email@ejemplo.com" value="${escapeAttr(savedEmail)}">
      <button id="ppSendBtn">Enviar</button>
    </div><div class="msg" id="ppEmailMsg" style="margin-top:8px;font-size:12px;"></div>`
    : `<div class="hint" style="text-align:left;">Todavía no hay sesiones guardadas de este día.</div>`;
  html += `</div>`;
  box.innerHTML = html;

  box.querySelectorAll("[data-ppcv]").forEach(b => b.addEventListener("click", ()=>{ progressPanelChartView = b.dataset.ppcv; renderProgressPanelDetail(plan); }));
  box.querySelectorAll("[data-ppr]").forEach(b => b.addEventListener("click", ()=>{ progressPanelRangeDays = b.dataset.ppr === "all" ? null : parseInt(b.dataset.ppr,10); renderProgressPanelDetail(plan); }));
  box.querySelectorAll("[data-ppsd]").forEach(b => b.addEventListener("click", ()=>{ progressPanelSessionDate = b.dataset.ppsd; renderProgressPanelDetail(plan); }));
  const sendBtn = document.getElementById("ppSendBtn");
  if(sendBtn){
    sendBtn.addEventListener("click", async ()=>{
      const msg = document.getElementById("ppEmailMsg");
      const to = document.getElementById("ppEmailTo").value.trim();
      if(!to){ msg.textContent = "Escribe a qué email quieres enviarlo."; msg.style.color = "var(--down)"; return; }
      sendBtn.disabled = true; sendBtn.textContent = "Enviando…";
      try{
        const payload = progressPanelMode === "dia"
          ? { kind:"day", dayName, to, sessionDate: progressPanelSessionDate }
          : { kind:"exercise", exerciseName: name, to };
        await apiFetch("/send-report-email", { method:"POST", body: JSON.stringify(payload) });
        msg.textContent = "Enviado correctamente a " + to + ".";
        msg.style.color = "var(--steel)";
      }catch(e){
        msg.textContent = "No se pudo enviar: " + e.message;
        msg.style.color = "var(--down)";
      } finally {
        sendBtn.disabled = false; sendBtn.textContent = "Enviar";
      }
    });
  }
}

// -------------------- Sub-vista: peso corporal --------------------
const WEIGHT_RANGE_DAYS = { month: 30, quarter: 90, semester: 182, year: 365 };
function sortedWeightHistory(){
  const history = (userProfile && Array.isArray(userProfile.weightHistory)) ? userProfile.weightHistory : [];
  return history
    .filter(e => e && typeof e.weightKg === "number" && e.date)
    .sort((a,b) => new Date(a.date) - new Date(b.date));
}
function filterWeightHistory(history, range){
  if(range === "absolute" || !WEIGHT_RANGE_DAYS[range]) return history;
  const cutoff = Date.now() - WEIGHT_RANGE_DAYS[range] * 24 * 60 * 60 * 1000;
  return history.filter(e => new Date(e.date).getTime() >= cutoff);
}
function renderWeightProgress(){
  const main = document.getElementById("main");
  let html = progressViewTabsHtml();
  html += `<div class="section-title"><h2>Peso corporal</h2></div>`;
  html += progressEmailCardHtml();

  const sorted = sortedWeightHistory();
  if(sorted.length === 0){
    html += `<div class="empty"><div class="empty-icon">${ICON_SCALE}</div>
      <div>Todavía no has registrado ningún peso.<br>Usa el icono de la báscula (junto a tu cuenta, arriba) para introducir tu peso en ayunas y empezar a ver tu evolución.</div></div>`;
    main.innerHTML = html;
    wireProgressViewTabs();
    wireProgressEmailCard();
    return;
  }

  html += `<div class="filter-row">
    <button data-r="month" class="${weightChartRange==='month'?'active':''}">Mensual</button>
    <button data-r="quarter" class="${weightChartRange==='quarter'?'active':''}">Trimestral</button>
    <button data-r="semester" class="${weightChartRange==='semester'?'active':''}">Semestral</button>
    <button data-r="year" class="${weightChartRange==='year'?'active':''}">Anual</button>
    <button data-r="absolute" class="${weightChartRange==='absolute'?'active':''}">Absoluto</button>
  </div>`;

  const filtered = filterWeightHistory(sorted, weightChartRange);
  const values = filtered.map(e => e.weightKg);
  const current = sorted[sorted.length - 1].weightKg;
  const rangeLabels = { month: "el último mes", quarter: "el último trimestre", semester: "el último semestre", year: "el último año", absolute: "todo el historial" };

  html += `<div class="stat-card">
    <div class="stat-head"><h3>Evolución del peso corporal</h3></div>
    <div class="stat-grid">
      <div class="metric">
        <div class="m-label">Peso actual</div>
        <div class="m-value">${escHtml(current)} kg</div>
      </div>
      <div class="metric">
        <div class="m-label">Pesajes registrados — ${rangeLabels[weightChartRange]}</div>
        <div class="m-value">${filtered.length}</div>
      </div>
    </div>
    <div class="chart-block">
      <div class="m-label" style="margin-bottom:6px;">Peso corporal (kg) — ${rangeLabels[weightChartRange]}</div>
      ${buildLineChartSvg(values, null, "Necesitas al menos dos pesajes registrados en este periodo para ver la gráfica. Prueba con \"Absoluto\" o sigue registrando tu peso semana a semana.")}
    </div>
  </div>`;

  main.innerHTML = html;
  wireProgressViewTabs();
  wireProgressEmailCard();
  main.querySelectorAll("[data-r]").forEach(btn=>{
    btn.addEventListener("click", ()=>{ weightChartRange = btn.dataset.r; renderWeightProgress(); });
  });
}


function wireAiAnalyzeButton(){
  const btn = document.getElementById("aiAnalyzeBtn");
  if(!btn) return;
  const idleLabel = `<span class="ic">${ICON_SPARKLE}</span>Analizar mi progreso con IA`;
  btn.addEventListener("click", async ()=>{
    const resultEl = document.getElementById("aiAnalyzeResult");
    btn.disabled = true;
    btn.textContent = "Analizando…";
    resultEl.innerHTML = "";
    try{
      const res = await apiAnalyzeProgress();
      resultEl.innerHTML = `<div class="ai-result">${escHtml(res.analysis||"").replace(/\n/g,"<br>")}</div>`;
    }catch(e){
      resultEl.innerHTML = `<div class="ai-result ai-error">No se pudo generar el análisis: ${escHtml(e.message)}</div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = idleLabel;
    }
  });
}

let expandedHistoryIds = new Set();
let lastSaveAt = 0;
let isSavingSession = false;
const SAVE_COOLDOWN_MS = 5000;

function fmtDateFull(iso){
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2,"0");
  const mm = String(d.getMonth()+1).padStart(2,"0");
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function renderHistory(){
  const main = document.getElementById("main");
  let html = `<div class="section-title"><h2>Historial</h2></div>`;
  if(state.sessions.length === 0){
    html += `<div class="empty"><div class="empty-icon">${ICON_HISTORY}</div><div>Aquí aparecerán tus sesiones guardadas.</div></div>`;
    main.innerHTML = html;
    return;
  }
  html += `<div class="hint" style="text-align:left;background:var(--card-2);border-radius:10px;padding:10px 12px;margin-bottom:14px;">Toca una sesión para ver el desglose serie a serie. Al eliminar la sesión más reciente de tu rutina activa, el circuito retrocede un día.</div>`;

  const ordered = [...state.sessions].reverse();
  ordered.forEach(sess=>{
    const isOpen = expandedHistoryIds.has(sess.id);
    html += `<div class="hist-item">
      <div class="hist-top" data-toggle="${escHtml(sess.id)}">
        <div style="flex:1;min-width:0;">
          <div class="hist-date-line">${fmtDateFull(sess.date)}${sess.durationSec ? ` · <span class="hist-dur">⏱ ${fmtWorkoutDuration(sess.durationSec)}</span>` : ``}</div>
          <div class="hist-day">${escHtml(sess.dayName)}${sess.planName ? ` <span class="hist-plan">· ${escHtml(sess.planName)}</span>` : ``}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button class="hist-edit-btn" data-edit="${escHtml(sess.id)}" title="Editar sesión">${ICON_EDIT}</button>
          <button class="hist-del-btn" data-del="${escHtml(sess.id)}" title="Eliminar sesión">${ICON_TRASH}</button>
          <span class="hist-chevron ${isOpen?'open':''}">${ICON_CHEVRON}</span>
        </div>
      </div>`;
    if(isOpen){
      html += `<div class="hist-detail">`;
      sess.exercises.forEach(ex=>{
        html += `<div class="hist-detail-ex">
          <div class="hist-detail-ex-name">${escHtml(ex.name)}</div>
          <div class="hist-detail-sets">
            ${ex.sets.map((s,i)=>`<span class="hist-set-chip">S${i+1}: ${(s.kg>0||s.reps>0) ? `${escHtml(s.kg)}kg × ${escHtml(s.reps)}` : '—'}</span>`).join("")}
          </div>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;
  });
  main.innerHTML = html;

  main.querySelectorAll("[data-toggle]").forEach(el=>{
    el.addEventListener("click", (e)=>{
      if(e.target.closest("[data-del]")) return;
      const id = Number(el.dataset.toggle);
      if(expandedHistoryIds.has(id)) expandedHistoryIds.delete(id);
      else expandedHistoryIds.add(id);
      renderHistory();
    });
  });
  main.querySelectorAll("[data-del]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.stopPropagation();
      deleteSession(Number(btn.dataset.del));
    });
  });
  main.querySelectorAll("[data-edit]").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      e.stopPropagation();
      showEditSessionModal(Number(btn.dataset.edit));
    });
  });
}

function showEditSessionModal(sessionId){
  const sess = state.sessions.find(s => s.id === sessionId);
  if(!sess) return;

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  let bodyHtml = `
    <h3>Editar sesión</h3>
    <div class="modal-sub">${escHtml(sess.dayName)}${sess.planName ? ` · ${escHtml(sess.planName)}` : ``} · ${fmtDateFull(sess.date)}</div>
    <form id="editSessionForm">
  `;
  sess.exercises.forEach((ex, exIdx)=>{
    bodyHtml += `<div class="exercise-card" style="margin-top:14px;">
      <div class="exercise-head">
        <div class="exercise-head-top">
          <div class="exercise-head-text"><h3>${escHtml(ex.name)}</h3></div>
        </div>
      </div>
      <div class="col-heads"><span>#</span><span>Kg</span><span>Reps</span></div>
      <div class="sets">`;
    ex.sets.forEach((s, sIdx)=>{
      bodyHtml += `<div class="set-row">
        <div class="lbl">${sIdx+1}</div>
        <div class="field"><input inputmode="decimal" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-type="kg" value="${s.kg ? escHtml(s.kg) : ""}"><span class="unit">KG</span></div>
        <div class="field"><input inputmode="numeric" placeholder="0" data-ex="${exIdx}" data-set="${sIdx}" data-type="reps" value="${s.reps ? escHtml(s.reps) : ""}"><span class="unit">REP</span></div>
      </div>`;
    });
    bodyHtml += `</div></div>`;
  });
  bodyHtml += `
      <button type="submit" class="btn-primary" id="editSessionSaveBtn" style="margin-top:16px;">Guardar cambios</button>
      <button type="button" class="btn-secondary" id="editSessionCancel">Cancelar</button>
    </form>
  `;
  overlay.innerHTML = `<div class="modal-sheet" style="max-height:82vh;overflow-y:auto;">${bodyHtml}</div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeModal(overlay); });
  document.getElementById("editSessionCancel").addEventListener("click", ()=> closeModal(overlay));
  document.getElementById("editSessionForm").addEventListener("submit", async (e)=>{
    e.preventDefault();
    const btn = document.getElementById("editSessionSaveBtn");
    if(btn){ btn.disabled = true; btn.textContent = "Guardando…"; }
    overlay.querySelectorAll("input").forEach(inp=>{
      const exIdx = Number(inp.dataset.ex), sIdx = Number(inp.dataset.set), type = inp.dataset.type;
      const val = parseFloat(String(inp.value).replace(",", "."));
      sess.exercises[exIdx].sets[sIdx][type] = isNaN(val) ? 0 : val;
    });
    try{
      await syncToServer();
      closeModal(overlay);
      render();
    }catch(err){
      alert("No se pudieron guardar los cambios: " + err.message);
      if(btn){ btn.disabled = false; btn.textContent = "Guardar cambios"; }
    }
  });
}

async function deleteSession(id){
  const idx = state.sessions.findIndex(s => s.id === id);
  if(idx === -1) return;
  const sess = state.sessions[idx];
  const isMostRecent = idx === state.sessions.length - 1;
  const belongsToActivePlan = sess.planId === activePlanId;
  const willRollback = belongsToActivePlan && isMostRecent;

  const msg = willRollback
    ? `¿Eliminar esta sesión (${sess.dayName}, ${fmtDateFull(sess.date)})? Es tu sesión más reciente, así que el circuito retrocederá a este día para que puedas repetirlo.`
    : `¿Eliminar esta sesión (${sess.dayName}, ${fmtDateFull(sess.date)})? No es tu sesión más reciente, así que el día actual del circuito no se verá afectado.`;
  if(!confirm(msg)) return;

  state.sessions.splice(idx, 1);
  expandedHistoryIds.delete(id);

  if(willRollback){
    const days = activeDays();
    if(days.length > 0){
      state.currentDayIndex = ((state.currentDayIndex - 1) % days.length + days.length) % days.length;
    }
  }

  await syncToServer();
  render();
}

// =======================================================================
// RUTINAS: crear, listar, activar, eliminar
// =======================================================================
function emptyDraft(){
  return { name: "", days: [ emptyDraftDay() ], editingPlanId: null };
}
function emptyDraftDay(){
  return { name: "", sub: "", exercises: [ { name: "", sets: 3 } ] };
}
function draftFromPlan(plan){
  return {
    name: plan.name,
    editingPlanId: plan.id,
    days: plan.days.map(d => ({
      name: d.name,
      sub: d.sub || "",
      exercises: d.exercises.map(e => ({ name: e.name, sets: e.sets, topSet: e.topSet || 0 }))
    }))
  };
}

function renderPlans(){
  const main = document.getElementById("main");
  if(plansView === "builder"){
    renderPlanBuilder();
    return;
  }
  if(plansView === "ai"){
    renderAiPlanView();
    return;
  }
  if(plansView === "presets"){
    renderPresetPlans();
    return;
  }
  let html = `
    <div class="section-title">
      <h2>Rutinas</h2>
    </div>
    <div class="hint" style="text-align:left;background:var(--card-2);border-radius:10px;padding:10px 12px;margin-bottom:14px;">
      Tus rutinas, sesiones y progreso se guardan en tu cuenta y están disponibles desde cualquier dispositivo en el que inicies sesión.
    </div>
    <button class="btn-primary" id="newPlanBtn" style="margin-bottom:10px;">+ Crear rutina nueva</button>
    <button class="btn-ai" id="aiPlanBtn" style="margin-bottom:10px;"><span class="ic">${ICON_SPARKLE}</span>Generar rutina con IA</button>
    <button class="btn-ai" id="presetPlansBtn" style="margin-bottom:16px;">Rutinas preconstruidas</button>
  `;
  plans.forEach(p=>{
    const isActive = p.id === activePlanId;
    const totalEx = p.days.reduce((s,d)=> s + d.exercises.length, 0);
    html += `<div class="exercise-card" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div>
          <h3 style="margin:0 0 4px;font-size:16.5px;font-weight:800;">${escHtml(p.name)}</h3>
          <div style="font-size:12px;color:var(--text-faint);">${p.days.length} día${p.days.length===1?'':'s'} · ${totalEx} ejercicio${totalEx===1?'':'s'} en total</div>
        </div>
        ${isActive ? `<span class="pill">Activa</span>` : ``}
      </div>
      <div style="display:flex;gap:8px;margin-top:14px;">
        ${isActive ? `` : `<button class="btn-secondary act-plan-btn" data-id="${escHtml(p.id)}" style="margin-top:0;flex:1;">Activar</button>`}
        <button class="btn-secondary edit-plan-btn" data-id="${escHtml(p.id)}" style="margin-top:0;flex:1;">Editar</button>
        <button class="btn-secondary del-plan-btn" data-id="${escHtml(p.id)}" style="margin-top:0;flex:1;color:var(--down);border-color:rgba(255,90,90,0.35);">Eliminar</button>
      </div>
    </div>`;
  });
  main.innerHTML = html;

  document.getElementById("newPlanBtn").addEventListener("click", ()=>{
    planDraft = emptyDraft();
    plansView = "builder";
    renderPlans();
    window.scrollTo({top:0, behavior:"smooth"});
  });
  document.getElementById("aiPlanBtn").addEventListener("click", ()=>{
    plansView = "ai";
    renderPlans();
    window.scrollTo({top:0, behavior:"smooth"});
  });
  document.getElementById("presetPlansBtn").addEventListener("click", ()=>{
    plansView = "presets";
    renderPlans();
    window.scrollTo({top:0, behavior:"smooth"});
  });
  main.querySelectorAll(".edit-plan-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const plan = plans.find(p=>p.id === btn.dataset.id);
      if(!plan) return;
      planDraft = draftFromPlan(plan);
      plansView = "builder";
      renderPlans();
      window.scrollTo({top:0, behavior:"smooth"});
    });
  });
  main.querySelectorAll(".act-plan-btn").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      activePlanId = btn.dataset.id;
      state.currentDayIndex = 0;
      await syncToServer();
      render();
      window.scrollTo({top:0, behavior:"smooth"});
    });
  });
  main.querySelectorAll(".del-plan-btn").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const id = btn.dataset.id;
      if(id === activePlanId){
        alert("No puedes eliminar la rutina activa. Activa otra rutina primero y luego elimina esta.");
        return;
      }
      if(plans.length <= 1){
        alert("Necesitas al menos una rutina guardada.");
        return;
      }
      if(!confirm("¿Eliminar esta rutina? Las sesiones ya guardadas en el historial no se borran.")) return;
      plans = plans.filter(p=>p.id !== id);
      await syncToServer();
      renderPlans();
    });
  });
}

// ---- Rutinas preconstruidas: vista, vista previa y copia a "Mis rutinas" ----
const PRESET_LEVELS = [
  { key: "principiante", label: "Principiante" },
  { key: "intermedio",   label: "Intermedio" },
  { key: "avanzado",     label: "Avanzado" },
];

// Todo texto escrito por una persona (nombres de rutinas, días, ejercicios…)
// pasa por aquí antes de pintarse, para que nunca se interprete como código.
function escHtml(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
// La foto de perfil solo se pinta si es de verdad una imagen incrustada.
function safeAvatarUrl(s){
  return (typeof s === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(s)) ? s : "";
}

// Convierte una plantilla en una rutina del usuario: solo nombre y series (sin kilos).
function planFromPreset(levelKey, preset){
  const lvl = PRESET_LEVELS.find(l=>l.key===levelKey);
  return {
    id: newPlanId(),
    name: (preset.name + " · " + lvl.label).slice(0, 60),
    createdAt: new Date().toISOString(),
    days: preset.days.map(d => ({
      name: d.name,
      sub: d.sub || "",
      exercises: d.exercises.map(e => ({ name: e.name, sets: e.sets, topSet: e.topSet || 0 }))
    }))
  };
}

function renderPresetPlans(){
  const main = document.getElementById("main");
  let html = `
    <div class="section-title"><h2>Rutinas preconstruidas</h2></div>
    <div class="hint" style="text-align:left;background:var(--card-2);border-radius:10px;padding:10px 12px;margin-bottom:14px;">
      Elige un nivel, mira la rutina y añádela a tus rutinas. Se copia sin kilos: los rellenas tú al entrenar. Después puedes editarla como cualquier otra.
    </div>`;
  PRESET_LEVELS.forEach(lvl=>{
    const list = PRESET_PLANS[lvl.key] || [];
    html += `<details class="legal-section preset-level" data-level="${lvl.key}">
      <summary>${lvl.label} <span style="font-weight:500;color:var(--text-faint);font-size:12px;margin-left:8px;">${list.length} rutina${list.length===1?"":"s"}</span></summary>
      <div class="legal-body">`;
    if(list.length === 0){
      html += `<div style="padding:6px 0 4px;color:var(--text-faint);">Próximamente.</div>`;
    }
    list.forEach((p, i)=>{
      const total = p.days.reduce((s,d)=>s+d.exercises.length,0);
      html += `<div class="exercise-card" style="padding:14px;margin-bottom:10px;">
        <h3 style="margin:0 0 4px;font-size:15.5px;font-weight:800;color:var(--text);">${escHtml(p.name)}</h3>
        <div style="font-size:12px;color:var(--text-faint);">${p.days.length} día${p.days.length===1?"":"s"} · ${total} ejercicios en total</div>
        <details style="margin-top:10px;">
          <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--steel);">Ver detalle</summary>
          ${p.days.map(d=>`<div style="margin-top:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--text);">${escHtml(d.name)}${d.sub?` · <span style="font-weight:500;color:var(--text-dim);">${escHtml(d.sub)}</span>`:""}</div>
            <ul style="margin:4px 0 0;padding-left:18px;">
              ${d.exercises.map(e=>`<li style="font-size:12.5px;color:var(--text-dim);">${escHtml(e.name)} — ${e.sets} × ${escHtml(e.reps||"")}${e.topSet?` · top set: serie ${e.topSet}`:""}${e.rir?` · RIR ${escHtml(e.rir)}`:""}${e.rest?` · desc. ${escHtml(e.rest)}`:""}${e.note?`<div style="font-size:11.5px;color:var(--text-faint);">${escHtml(e.note)}</div>`:""}</li>`).join("")}
            </ul>
          </div>`).join("")}
        </details>
        <button class="btn-primary add-preset-btn" data-level="${lvl.key}" data-idx="${i}" style="margin-top:12px;">Añadir a mis rutinas</button>
      </div>`;
    });
    html += `</div></details>`;
  });
  html += `<button class="btn-secondary" id="presetBackBtn">Volver a mis rutinas</button>`;
  main.innerHTML = html;

  document.getElementById("presetBackBtn").addEventListener("click", ()=>{
    plansView = "list";
    renderPlans();
    window.scrollTo({top:0, behavior:"smooth"});
  });
  main.querySelectorAll(".add-preset-btn").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const preset = (PRESET_PLANS[btn.dataset.level] || [])[parseInt(btn.dataset.idx,10)];
      if(!preset) return;
      const nuevo = planFromPreset(btn.dataset.level, preset);
      if(plans.some(p=>p.name === nuevo.name) && !confirm("Ya tienes una rutina con ese nombre. ¿Añadir otra copia?")) return;
      btn.disabled = true;
      plans.push(nuevo);
      await syncToServer();
      alert("Rutina añadida a tus rutinas. Puedes activarla desde la lista.");
      plansView = "list";
      renderPlans();
      window.scrollTo({top:0, behavior:"smooth"});
    });
  });
}

function renderAiPlanView(){
  const main = document.getElementById("main");
  main.innerHTML = `
    <div class="section-title"><h2>Generar rutina con IA</h2></div>
    <div class="exercise-card" style="padding:16px;">
      <div class="field-group" style="margin-bottom:14px;">
        <label>Describe la rutina que quieres</label>
        <textarea id="aiBrief" rows="4" placeholder="p. ej. Rutina de 4 días, fuerza e hipertrofia, priorizando piernas y espalda, sin ejercicios de máquina Smith"
          style="width:100%;background:var(--card-2);border:1px solid var(--line);color:var(--text);border-radius:10px;padding:12px 14px;font-size:14.5px;font-family:'Inter';resize:vertical;"></textarea>
      </div>
      <button class="btn-ai" id="aiGenBtn"><span class="ic">${ICON_SPARKLE}</span>Generar</button>
      <div id="aiGenResult" style="margin-top:16px;"></div>
    </div>
    <button class="btn-secondary" id="aiBackBtn">Cancelar</button>
  `;
  document.getElementById("aiBackBtn").addEventListener("click", ()=>{
    aiGeneratedPlan = null;
    plansView = "list";
    renderPlans();
  });
  document.getElementById("aiGenBtn").addEventListener("click", async ()=>{
    const brief = document.getElementById("aiBrief").value.trim();
    const resultEl = document.getElementById("aiGenResult");
    if(!brief){
      resultEl.innerHTML = `<div class="ai-result ai-error">Describe primero qué tipo de rutina quieres.</div>`;
      return;
    }
    const btn = document.getElementById("aiGenBtn");
    btn.disabled = true; btn.textContent = "Generando…";
    resultEl.innerHTML = `<div class="loading" style="padding:30px 10px;"><div class="spinner"></div><div>Diseñando tu rutina…</div></div>`;
    try{
      const res = await apiGeneratePlan(brief);
      aiGeneratedPlan = res.plan;
      renderAiPlanPreview();
    }catch(e){
      resultEl.innerHTML = `<div class="ai-result ai-error">No se pudo generar la rutina: ${escHtml(e.message)}</div>`;
    } finally {
      btn.disabled = false; btn.innerHTML = `<span class="ic">${ICON_SPARKLE}</span>Generar`;
    }
  });
}

function renderAiPlanPreview(){
  const resultEl = document.getElementById("aiGenResult");
  if(!resultEl || !aiGeneratedPlan) return;
  const p = aiGeneratedPlan;
  let html = `<div style="border-top:1px solid var(--line-soft);padding-top:14px;margin-top:4px;">
    <h3 style="margin:0 0 10px;font-size:16px;">${escHtml(p.name)}</h3>`;
  p.days.forEach(d=>{
    html += `<div style="margin-bottom:10px;">
      <div style="font-weight:700;font-size:13.5px;color:var(--steel);margin-bottom:4px;">${escHtml(d.name)}</div>
      <ul style="margin:0;padding-left:18px;">
        ${d.exercises.map(e=>`<li style="font-size:13px;color:var(--text-dim);">${escHtml(e.name)} — ${escHtml(e.sets)} series</li>`).join("")}
      </ul>
    </div>`;
  });
  html += `
    <button class="btn-primary" id="aiSavePlanBtn" style="margin-top:8px;">Guardar esta rutina</button>
    <button class="btn-secondary" id="aiDiscardBtn">Descartar y volver a escribir</button>
  </div>`;
  resultEl.innerHTML = html;

  document.getElementById("aiSavePlanBtn").addEventListener("click", async ()=>{
    const newPlan = {
      id: newPlanId(),
      name: aiGeneratedPlan.name,
      createdAt: new Date().toISOString(),
      days: aiGeneratedPlan.days
    };
    plans.push(newPlan);
    await syncToServer();
    aiGeneratedPlan = null;
    plansView = "list";
    renderPlans();
    window.scrollTo({top:0, behavior:"smooth"});
  });
  document.getElementById("aiDiscardBtn").addEventListener("click", ()=>{
    aiGeneratedPlan = null;
    resultEl.innerHTML = "";
  });
}

function renderPlanBuilder(){
  const main = document.getElementById("main");
  const isEditing = !!planDraft.editingPlanId;
  let html = `
    <div class="section-title">
      <h2>${isEditing ? "Editar rutina" : "Nueva rutina"}</h2>
    </div>
    <div class="exercise-card" style="padding:16px;">
      <div class="field-group" style="margin-bottom:16px;">
        <label>Nombre de la rutina</label>
        <input type="text" id="planNameInput" placeholder="p. ej. Fuerza 4 días" value="${escapeAttr(planDraft.name)}">
      </div>
    </div>
  `;

  planDraft.days.forEach((day, dIdx)=>{
    html += `<div class="exercise-card" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
        <div class="field-group" style="margin-bottom:0;flex:1;">
          <label>Día ${dIdx+1} · Nombre</label>
          <input type="text" class="day-name-input" data-day="${dIdx}" placeholder="p. ej. Empuje" value="${escapeAttr(day.name)}">
        </div>
        ${planDraft.days.length > 1 ? `<button type="button" class="btn-text remove-day-btn" data-day="${dIdx}" style="margin-top:18px;">Quitar día</button>` : ``}
      </div>
    `;
    day.exercises.forEach((ex, eIdx)=>{
      const libEx = findExerciseByName(ex.name);
      html += `<div class="ex-picker-row">
        <button type="button" class="ex-picker-btn" data-day="${dIdx}" data-ex="${eIdx}">
          ${libEx ? `<img src="${exerciseImgUrl(libEx.id)}" class="ex-thumb" alt="">` : `<span class="ex-thumb ex-thumb-empty">＋</span>`}
          <span class="ex-picker-label">${ex.name ? escapeAttr(ex.name) : "Elegir ejercicio…"}</span>
        </button>
        <div class="field ex-sets-field"><input inputmode="numeric" class="ex-sets-input" data-day="${dIdx}" data-ex="${eIdx}" placeholder="3" value="${escHtml(ex.sets)}"><span class="unit">SETS</span></div>
        <button type="button" class="btn-text remove-ex-btn" data-day="${dIdx}" data-ex="${eIdx}" style="padding:6px;color:var(--text-faint);">✕</button>
      </div>
      <div class="ex-top-row"><label>Top set</label>
        <select class="ex-top-select" data-day="${dIdx}" data-ex="${eIdx}" aria-label="Serie que es la top set de este ejercicio">${topSetOptionsHtml(ex.sets, ex.topSet)}</select>
      </div>`;
    });
    html += `<button type="button" class="btn-secondary add-ex-btn" data-day="${dIdx}" style="margin-top:8px;">+ Añadir ejercicio</button>
    </div>`;
  });

  html += `
    <button type="button" class="btn-secondary" id="addDayBtn" style="border-style:dashed;">+ Añadir día</button>
    <div class="save-bar">
      <button type="button" class="btn-primary" id="savePlanBtn">${isEditing ? "Guardar cambios" : "Guardar rutina"}</button>
      <button type="button" class="btn-secondary" id="cancelPlanBtn">Cancelar</button>
    </div>
  `;

  main.innerHTML = html;
  wirePlanBuilderEvents();
}

function escapeAttr(s){ return escHtml(s); }

function topSetOptionsHtml(sets, topSet){
  let o = `<option value="0">Ninguna</option>`;
  for(let i=1; i<=sets; i++) o += `<option value="${i}" ${topSet===i?"selected":""}>Serie ${i}</option>`;
  return o;
}

function syncDraftFromDom(){
  document.querySelectorAll(".day-name-input").forEach(inp=>{
    planDraft.days[inp.dataset.day].name = inp.value;
  });
  document.querySelectorAll(".ex-sets-input").forEach(inp=>{
    const v = parseInt(inp.value, 10);
    const exD = planDraft.days[inp.dataset.day].exercises[inp.dataset.ex];
    exD.sets = isNaN(v) ? 1 : Math.max(1, Math.min(12, v));
    if(exD.topSet > exD.sets) exD.topSet = 0;
  });
  document.querySelectorAll(".ex-top-select").forEach(sel=>{
    planDraft.days[sel.dataset.day].exercises[sel.dataset.ex].topSet = parseInt(sel.value, 10) || 0;
  });
  const nameInput = document.getElementById("planNameInput");
  if(nameInput) planDraft.name = nameInput.value;
}

function wirePlanBuilderEvents(){
  document.getElementById("addDayBtn").addEventListener("click", ()=>{
    syncDraftFromDom();
    planDraft.days.push(emptyDraftDay());
    renderPlanBuilder();
  });
  document.querySelectorAll(".remove-day-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      syncDraftFromDom();
      planDraft.days.splice(parseInt(btn.dataset.day,10), 1);
      renderPlanBuilder();
    });
  });
  document.querySelectorAll(".add-ex-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      syncDraftFromDom();
      planDraft.days[btn.dataset.day].exercises.push({ name:"", sets:3, topSet:0 });
      renderPlanBuilder();
    });
  });
  document.querySelectorAll(".remove-ex-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      syncDraftFromDom();
      const dIdx = btn.dataset.day, eIdx = btn.dataset.ex;
      if(planDraft.days[dIdx].exercises.length <= 1) return; // al menos 1 ejercicio por día
      planDraft.days[dIdx].exercises.splice(eIdx, 1);
      renderPlanBuilder();
    });
  });
  document.querySelectorAll(".ex-picker-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      syncDraftFromDom();
      openExercisePicker(parseInt(btn.dataset.day,10), parseInt(btn.dataset.ex,10));
    });
  });
  // Al cambiar el nº de series, las opciones de top set se ajustan en el momento
  document.querySelectorAll(".ex-sets-input").forEach(inp=>{
    inp.addEventListener("input", ()=>{
      const v = parseInt(inp.value, 10);
      if(isNaN(v)) return;
      const n = Math.max(1, Math.min(12, v));
      const sel = document.querySelector(`.ex-top-select[data-day="${inp.dataset.day}"][data-ex="${inp.dataset.ex}"]`);
      if(!sel) return;
      const cur = parseInt(sel.value, 10) || 0;
      sel.innerHTML = topSetOptionsHtml(n, cur <= n ? cur : 0);
    });
  });
  document.getElementById("cancelPlanBtn").addEventListener("click", ()=>{
    planDraft = null;
    plansView = "list";
    renderPlans();
  });
  document.getElementById("savePlanBtn").addEventListener("click", onSavePlan);
}

// =======================================================================
// SELECTOR DE EJERCICIOS (lista cerrada, con búsqueda y sugerencias)
// =======================================================================
let pickerTarget = null; // { dayIdx, exIdx }

let pickerMode = "plan"; // "plan" (editando una rutina) | "train" (solo para hoy)
function openExercisePicker(dayIdx, exIdx, mode){
  pickerTarget = { dayIdx, exIdx };
  pickerMode = mode || "plan";
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "exercisePickerOverlay";
  overlay.innerHTML = `
    <div class="modal-sheet" style="max-height:82vh; display:flex; flex-direction:column;">
      <h3>Elegir ejercicio</h3>
      <input type="text" id="exSearchInput" placeholder="Buscar por nombre…" class="ex-search-input">
      <div id="exPickerGrid" class="ex-picker-grid"></div>
      <div class="ex-suggest-box">
        <button type="button" class="btn-text" id="toggleSuggestBtn">¿No está el que buscas? Sugerir ejercicio nuevo</button>
        <div id="suggestForm" style="display:none;">
          <div class="field-group" style="margin-top:10px;">
            <label>Nombre del ejercicio</label>
            <input type="text" id="suggestNameInput" placeholder="p. ej. Press Arnold">
          </div>
          <div class="field-group">
            <label>Grupo muscular (opcional)</label>
            <input type="text" id="suggestMuscleInput" placeholder="p. ej. Hombro">
          </div>
          <button type="button" class="btn-primary" id="submitSuggestBtn" style="margin-top:4px;">Enviar sugerencia</button>
          <div id="suggestMsg" class="hint" style="margin-top:8px;"></div>
        </div>
      </div>
      <button type="button" class="btn-secondary" id="closePickerBtn">Cerrar</button>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e)=>{ if(e.target === overlay) closeExercisePicker(); });
  document.getElementById("closePickerBtn").addEventListener("click", closeExercisePicker);
  document.getElementById("exSearchInput").addEventListener("input", (e)=>{
    renderExercisePickerGrid(e.target.value);
  });
  document.getElementById("toggleSuggestBtn").addEventListener("click", ()=>{
    const form = document.getElementById("suggestForm");
    form.style.display = form.style.display === "none" ? "block" : "none";
  });
  document.getElementById("submitSuggestBtn").addEventListener("click", onSubmitSuggestion);
  renderExercisePickerGrid("");
}

function closeExercisePicker(){
  const overlay = document.getElementById("exercisePickerOverlay");
  if(overlay) closeModal(overlay);
  pickerTarget = null;
}

const MUSCLE_SYNONYMS = {
  "Pecho": ["pecho", "pectoral", "pectorales", "pecs", "chest"],
  "Espalda": ["espalda", "dorsal", "dorsales", "dorso", "back", "lat", "lats"],
  "Hombro": ["hombro", "hombros", "deltoide", "deltoides", "delt", "delts", "shoulder"],
  "Bíceps": ["biceps", "bíceps", "brazo", "brazos", "curl", "arm", "arms", "bicep"],
  "Tríceps": ["triceps", "tríceps", "tricep"],
  "Abdomen": ["abdomen", "abdominales", "abs", "core", "oblicuos", "oblicuo", "sixpack", "six pack"],
  "Pierna": ["pierna", "piernas", "leg", "legs"],
};
// Sinónimos para los SUBgrupos dentro de "Pierna" (femoral, cuádriceps,
// glúteo, gemelo...). Se buscan aparte de MUSCLE_SYNONYMS para que escribir
// "femoral" encuentre solo ejercicios de femoral, no toda la pierna.
const SUB_SYNONYMS = {
  "Femoral": ["femoral", "femorales", "isquios", "isquiotibiales", "hamstring", "hamstrings"],
  "Cuádriceps": ["cuadriceps", "cuádriceps", "quad", "quads", "quadriceps"],
  "Glúteo": ["gluteo", "glúteo", "gluteos", "glúteos", "gluteus", "glutes", "culo"],
  "Gemelo": ["gemelo", "gemelos", "pantorrilla", "pantorrillas", "calf", "calves"],
};
function normalizeText(s){
  return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function exerciseMatchesQuery(e, q){
  if(!q) return true;
  const nq = normalizeText(q);
  if(normalizeText(e.name).includes(nq)) return true;
  if(e.sub){
    const subSyns = SUB_SYNONYMS[e.sub] || [normalizeText(e.sub)];
    if(subSyns.some(s => normalizeText(s).includes(nq) || nq.includes(normalizeText(s)))) return true;
  }
  const secondaryList = e.secondary || [];
  // Un secundario puede ser un grupo muscular (p.ej. "Hombro") o, dentro de
  // Pierna, un subgrupo (p.ej. "Femoral") — se comprueban los sinónimos de
  // subgrupo primero para que "femoral" encuentre también los ejercicios
  // que lo tienen como secundario, no solo como principal.
  if(secondaryList.some(sec => {
    const subSyns = SUB_SYNONYMS[sec];
    return subSyns ? subSyns.some(s => normalizeText(s).includes(nq) || nq.includes(normalizeText(s))) : false;
  })) return true;
  const allMuscles = [e.muscle, ...secondaryList];
  return allMuscles.some(m => {
    const syns = MUSCLE_SYNONYMS[m] || [];
    return syns.some(s => normalizeText(s).includes(nq) || nq.includes(normalizeText(s)));
  });
}

function renderExercisePickerGrid(query){
  const grid = document.getElementById("exPickerGrid");
  if(!grid) return;
  const q = query.trim();
  const filtered = EXERCISE_LIBRARY.filter(e => exerciseMatchesQuery(e, q));

  if(filtered.length === 0){
    grid.innerHTML = `<div class="hint" style="padding:16px 0;">Ningún ejercicio coincide con "${escapeAttr(query)}". Prueba a sugerirlo abajo.</div>`;
    return;
  }

  // Se agrupa solo por músculo. El subgrupo (p. ej. "Femoral" dentro de
  // "Pierna") existe en los datos para la búsqueda y para que la IA lo use
  // al generar rutinas, pero no se muestra como categoría aparte aquí.
  const byMuscle = {};
  filtered.forEach(e => { (byMuscle[e.muscle] = byMuscle[e.muscle] || []).push(e); });

  let html = "";
  Object.entries(byMuscle).forEach(([muscle, list])=>{
    html += `<div class="ex-picker-group-label">${muscle}</div><div class="ex-picker-list">`;
    list.forEach(e=>{
      html += `<button type="button" class="ex-picker-row-item" data-name="${escapeAttr(e.name)}">
        <img src="${exerciseImgUrl(e.id)}" alt="" loading="lazy">
        <span class="ex-row-name">${e.name}${e.secondary && e.secondary.length ? ` <span class="ex-row-secondary">· también ${e.secondary.join(", ")}</span>` : ``}</span>
        <span class="ex-row-chevron">${ICON_CHEVRON}</span>
      </button>`;
    });
    html += `</div>`;
  });
  grid.innerHTML = html;

  grid.querySelectorAll(".ex-picker-row-item").forEach(row=>{
    row.addEventListener("click", ()=>{
      if(!pickerTarget) return;
      selectExerciseForSlot(pickerTarget.dayIdx, pickerTarget.exIdx, row.dataset.name);
    });
  });
}

function selectExerciseForSlot(dayIdx, exIdx, exerciseName){
  if(pickerMode === "train"){
    const day = activeDays()[state.currentDayIndex];
    if(day) saveTrainDraft(day);
    sessionOverride.exercises[exIdx].name = exerciseName;
    sessionOverride.exercises[exIdx].topSet = 0; // otro ejercicio: la top set de la rutina ya no aplica
    closeExercisePicker();
    renderTrain();
    return;
  }
  syncDraftFromDom();
  planDraft.days[dayIdx].exercises[exIdx].name = exerciseName;
  closeExercisePicker();
  renderPlanBuilder();
}

async function onSubmitSuggestion(){
  const nameInput = document.getElementById("suggestNameInput");
  const muscleInput = document.getElementById("suggestMuscleInput");
  const msg = document.getElementById("suggestMsg");
  const name = nameInput.value.trim();
  if(!name){ msg.textContent = "Escribe el nombre del ejercicio."; return; }

  const btn = document.getElementById("submitSuggestBtn");
  btn.disabled = true; btn.textContent = "Enviando…";
  try{
    await apiFetch("/suggest-exercise", {
      method: "POST",
      body: JSON.stringify({ name, muscle: muscleInput.value.trim() })
    });
    msg.textContent = "¡Gracias! Sugerencia enviada.";
    nameInput.value = ""; muscleInput.value = "";
  }catch(e){
    msg.textContent = "No se pudo enviar: " + e.message;
  } finally {
    btn.disabled = false; btn.textContent = "Enviar sugerencia";
  }
}

async function onSavePlan(){
  syncDraftFromDom();

  const name = planDraft.name.trim();
  if(!name){
    alert("Ponle un nombre a la rutina.");
    return;
  }
  if(planDraft.days.length === 0){
    alert("Añade al menos un día.");
    return;
  }
  for(const day of planDraft.days){
    if(!day.name.trim()){
      alert("Todos los días necesitan un nombre.");
      return;
    }
    if(day.exercises.length === 0){
      alert(`El día "${day.name}" necesita al menos un ejercicio.`);
      return;
    }
    for(const ex of day.exercises){
      if(!ex.name.trim()){
        alert(`Falta el nombre de algún ejercicio en "${day.name}".`);
        return;
      }
      if(!ex.sets || ex.sets < 1){
        alert(`El ejercicio "${ex.name}" necesita al menos 1 serie.`);
        return;
      }
    }
  }

  const isEditing = !!planDraft.editingPlanId;
  const daysOut = planDraft.days.map(d => ({
    name: d.name.trim(),
    sub: d.sub || "",
    exercises: d.exercises.map(e => ({ name: e.name.trim(), sets: e.sets, topSet: (e.topSet && e.topSet <= e.sets) ? e.topSet : 0 }))
  }));

  if(isEditing){
    const idx = plans.findIndex(p => p.id === planDraft.editingPlanId);
    if(idx === -1){
      alert("Esta rutina ya no existe.");
      planDraft = null;
      plansView = "list";
      renderPlans();
      return;
    }
    plans[idx] = { ...plans[idx], name, days: daysOut };
    if(planDraft.editingPlanId === activePlanId){
      const maxDay = daysOut.length - 1;
      if(state.currentDayIndex > maxDay) state.currentDayIndex = 0;
    }
  }else{
    const newPlan = {
      id: newPlanId(),
      name,
      createdAt: new Date().toISOString(),
      days: daysOut
    };
    plans.push(newPlan);
  }
  await syncToServer();
  planDraft = null;
  plansView = "list";
  renderPlans();
  window.scrollTo({top:0, behavior:"smooth"});
}

function render(){
  renderTrack();
  if(activeTab === "train") renderTrain();
  else if(activeTab === "progress") renderProgress();
  else if(activeTab === "cardio") renderCardio();
  else if(activeTab === "plans") renderPlans();
  else renderHistory();
  document.querySelectorAll("nav.tabs button").forEach(b=>{
    b.classList.toggle("active", b.dataset.tab === activeTab);
  });
  renderRestTimerWidget();
}

function renderCardio(){
  const main = document.getElementById("main");
  const weekTotal = cardioTotals(cardioSessionsInRange(7));
  const monthTotal = cardioTotals(cardioSessionsInRange(30));

  let html = `
    <div class="section-title"><h2>Zona Cardio</h2></div>
    <div class="exercise-card" style="padding:16px;margin-bottom:16px;">
      <h3 style="margin:0 0 10px;font-size:15px;">Total de toda la zona cardio</h3>
      <div style="display:flex;gap:10px;">
        <div class="metric" style="flex:1;">
          <div class="m-label">Esta semana</div>
          <div class="m-value">${fmtMinutes(weekTotal.minutes)}</div>
          <div class="m-sub">${Math.round(weekTotal.calories)} kcal</div>
        </div>
        <div class="metric" style="flex:1;">
          <div class="m-label">Este mes</div>
          <div class="m-value">${fmtMinutes(monthTotal.minutes)}</div>
          <div class="m-sub">${Math.round(monthTotal.calories)} kcal</div>
        </div>
      </div>
    </div>
  `;

  CARDIO_LIBRARY.forEach(ex=>{
    const exWeek = cardioTotalsForExercise(ex.id, 7);
    html += `<div class="exercise-card">
      <div class="exercise-head">
        <div class="exercise-head-top">
          <img src="${cardioImgUrl(ex.id)}" alt="" class="exercise-thumb" loading="lazy">
          <div class="exercise-head-text">
            <h3>${ex.name}</h3>
            <span class="setcount">Esta semana: ${fmtMinutes(exWeek.minutes)} · ${Math.round(exWeek.calories)} kcal</span>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:10px;padding:0 2px 14px;">
        <div class="field-group" style="margin-bottom:0;flex:1;">
          <label>Tiempo (min)</label>
          <input inputmode="numeric" placeholder="0" data-cardio-min="${ex.id}">
        </div>
        <div class="field-group" style="margin-bottom:0;flex:1;">
          <label>Calorías</label>
          <input inputmode="numeric" placeholder="0" data-cardio-cal="${ex.id}">
        </div>
      </div>
      <button type="button" class="btn-secondary cardio-save-btn" data-cardio-save="${ex.id}" style="margin-top:0;">Guardar</button>
    </div>`;
  });

  main.innerHTML = html;
  main.querySelectorAll("[data-cardio-save]").forEach(btn=>{
    btn.addEventListener("click", ()=> onSaveCardio(btn.dataset.cardioSave));
  });
}

function fmtMinutes(totalMin){
  const m = Math.round(totalMin || 0);
  if(m < 60) return m + " min";
  const h = Math.floor(m / 60), rem = m % 60;
  return h + "h" + (rem ? " " + rem + "min" : "");
}

async function onSaveCardio(exerciseId){
  const minInput = document.querySelector(`[data-cardio-min="${exerciseId}"]`);
  const calInput = document.querySelector(`[data-cardio-cal="${exerciseId}"]`);
  const minutes = parseFloat(String(minInput.value).replace(",", ".")) || 0;
  const calories = parseFloat(String(calInput.value).replace(",", ".")) || 0;
  if(minutes <= 0 && calories <= 0){
    alert("Introduce al menos el tiempo o las calorías.");
    return;
  }
  const btn = document.querySelector(`[data-cardio-save="${exerciseId}"]`);
  if(btn){ btn.disabled = true; btn.textContent = "Guardando…"; }
  try{
    if(!Array.isArray(state.cardioSessions)) state.cardioSessions = [];
    state.cardioSessions.push({
      id: Date.now(),
      date: new Date().toISOString(),
      exerciseId,
      minutes,
      calories,
    });
    await syncToServer();
    renderCardio();
  }catch(e){
    alert("No se pudo guardar: " + e.message);
    if(btn){ btn.disabled = false; btn.textContent = "Guardar"; }
  }
}

// -------------------- RECUPERACIÓN AL VOLVER A LA PESTAÑA --------------------
// En móvil (sobre todo con la app "añadida a inicio" en iOS/Android) es muy
// común que el navegador restaure la pestaña desde el bfcache al volver a
// primer plano SIN recargarla ni pedir nada por red: el JS sigue vivo con el
// día que tenía en memoria desde que se dejó en segundo plano, que puede
// llevar horas o días desfasado. Al detectar una restauración así (o un
// regreso tras estar oculta mucho tiempo) refrescamos los datos reales del
// servidor antes de que el usuario pueda volver a guardar con datos viejos.
let lastHiddenAt = 0;
async function refreshFromServerOnResume(){
  if(!currentUser || !authToken) return;
  if(isSavingSession) return;
  // Si estás en la pestaña Entrenar, es muy probable que tengas kg/reps
  // escritos sin guardar todavía (típico al volver de descansar entre
  // series, cambiar de app un momento o que se apague la pantalla). Antes
  // esto los sobrescribía sin avisar. Ya no hace falta: el guardado en sí
  // (apiSaveData) comprueba la versión del servidor y avisa si hay datos
  // más nuevos, así que aquí basta con NO tocar nada mientras entrenas.
  if(activeTab === "train") return;
  try{
    const fresh = await apiGetData();
    if(fresh){
      plans = Array.isArray(fresh.plans) ? fresh.plans : plans;
      activePlanId = (fresh.activePlanId && plans.some(p=>p.id===fresh.activePlanId)) ? fresh.activePlanId : activePlanId;
      state = (fresh.state && typeof fresh.state === "object") ? fresh.state : state;
      if(!Array.isArray(state.cardioSessions)) state.cardioSessions = [];
      userProfile = fresh.profile || userProfile;
      if(document.getElementById("main")) render();
    }
  }catch(e){
    console.warn("No se pudo refrescar datos al volver a la pestaña", e.message);
  }
}
window.addEventListener("pageshow", (e)=>{ if(e.persisted) refreshFromServerOnResume(); });
document.addEventListener("visibilitychange", ()=>{
  if(document.visibilityState === "visible"){
    if(lastHiddenAt && (Date.now() - lastHiddenAt) > 60000) refreshFromServerOnResume();
  } else {
    lastHiddenAt = Date.now();
  }
});

// -------------------- INIT --------------------
(async function init(){
  const session = loadLocalSession();
  if(session){
    authToken = session.token;
    currentUser = session.username;
    try{
      await loadUserData();
    }catch(e){
      // token caducado o inválido: volver a pedir login
      console.warn("Sesión no válida, pidiendo login de nuevo.", e.message);
      clearLocalSession();
      authToken = null; currentUser = null; state = null; plans = []; activePlanId = null; userProfile = null; weightReminderDismissed = false; topSetReminderDismissed = false;
    }
  }
  renderApp();
  // Mantiene registrado (y actualizado) el service worker de los avisos.
  if(currentUser && "serviceWorker" in navigator && navigator.serviceWorker.controller) registrarServiceWorker();
})();

})();
