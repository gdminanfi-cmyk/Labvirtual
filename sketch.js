// ==================================================
// LABORATORIO VIRTUAL COMPLETO + EVALUACIÓN + GRÁFICOS
// Inmovilización de levaduras en alginato
// Ingeniería Agroindustrial – Biotecnología
// ==================================================

let paso = 1;
let totalPasos = 9;

// variables de proceso
let pH = 6.0;
let temperatura = 30;

// interacción
let mezclado = false;
let goteando = false;

// evaluación
let respuestas = ["", "", ""];
let preguntaActual = 0;
let puntaje = 0;
let mostrarResultado = false;

function setup() {
  let canvas = createCanvas(950, 520);
  canvas.parent(document.body);
}

function draw() {
  background(245);
  dibujarMesa();
  indicador();

  if (paso === 1) portada();
  if (paso === 2) materiales();
  if (paso === 3) variablesProceso();
  if (paso === 4) levaduras();
  if (paso === 5) mezcla();
  if (paso === 6) goteo();
  if (paso === 7) perlas();
  if (paso === 8) evaluacion();
  if (paso === 9) graficos();

  botones();
}

// ================= ESCENAS =================

function portada() {
  titulo("Laboratorio Virtual");
  texto("Inmovilización de Levaduras\nAtrapamiento en matriz porosa");
}

function materiales() {
  titulo("Materiales");
  texto("Levaduras  |  Alginato  |  CaCl₂  |  Pipeta");
}

function variablesProceso() {
  titulo("Variables del Proceso");
  texto("Condiciones simuladas del experimento");

  textoPeque("pH: " + pH, 350, 260);
  textoPeque("Temperatura: " + temperatura + " °C", 350, 290);
  textoPeque("Condiciones óptimas: pH 5–6 | 30 °C", 350, 340);
}

function levaduras() {
  titulo("Preparación de Levaduras");
  texto("Haga clic para activar las levaduras");
  vaso(480, 300, color(255,180,200));
  if (mezclado) dibujarLevaduras(480, 300);
}

function mezcla() {
  titulo("Mezcla Levadura + Alginato");
  texto("Haga clic para mezclar");
  vaso(480, 300, color(200,220,255));
  if (mezclado) dibujarLevaduras(480, 300);
}

function goteo() {
  titulo("Goteo en CaCl₂");
  texto("Haga clic para iniciar el goteo");
  recipiente();
  if (goteando) {
    for (let i = 0; i < 6; i++) {
      fill(0,120,255);
      ellipse(480, 200 + i * 30, 12);
    }
  }
}

function perlas() {
  titulo("Perlas Inmovilizadas");
  texto("Formación de perlas de alginato");
  for (let i = 0; i < 6; i++) {
    fill(150,220,255);
    ellipse(300 + i * 70, 330, 45);
  }
}

// ================= EVALUACIÓN =================

function evaluacion() {
  titulo("Evaluación");

  let preguntas = [
    "1) Función del alginato:",
    "2) Ventaja de la inmovilización:",
    "3) Variable crítica del proceso:"
  ];

  let ayudas = [
    "Escriba: ATRAPAR",
    "Escriba: REUTILIZACION",
    "Escriba: PH"
  ];

  texto(preguntas[preguntaActual]);
  textoPeque(ayudas[preguntaActual], width/2, 200);

  fill(220);
  rect(350, 240, 250, 40, 8);

  fill(0);
  textAlign(CENTER, CENTER);
  text(respuestas[preguntaActual], 475, 260);

  if (mostrarResultado) {
    textoPeque("Puntaje: " + puntaje + " / 3", width/2, 340);
    textoPeque("Presione SIGUIENTE para ver resultados", width/2, 370);
  }
}

// ================= GRÁFICOS =================

function graficos() {
  titulo("Resultados del Experimento");
  texto("Estabilidad de perlas vs condiciones");

  let valores = [80, 40]; // óptimas vs no óptimas
  let etiquetas = ["Condiciones óptimas", "Condiciones no óptimas"];

  for (let i = 0; i < valores.length; i++) {
    fill(100,150,240);
    rect(300 + i * 200, 350 - valores[i], 80, valores[i]);
    fill(0);
    textAlign(CENTER);
    text(etiquetas[i], 340 + i * 200, 370);
    text(valores[i] + "%", 340 + i * 200, 330 - valores[i]);
  }
}

// ================= INTERACCIÓN =================

function mousePressed() {
  if (paso === 4 || paso === 5) mezclado = true;
  if (paso === 6) goteando = true;

  if (mouseX > 760 && mouseX < 900 && mouseY > 460 && mouseY < 500 && paso < totalPasos) {
    paso++;
    mezclado = false;
    goteando = false;
  }

  if (mouseX > 50 && mouseX < 190 && mouseY > 460 && mouseY < 500 && paso > 1) {
    paso--;
  }
}

function keyPressed() {
  if (paso === 8 && !mostrarResultado) {
    if (keyCode === BACKSPACE) {
      respuestas[preguntaActual] = respuestas[preguntaActual].slice(0, -1);
    } else if (keyCode === ENTER) {
      verificarRespuesta();
    } else if (key.length === 1) {
      respuestas[preguntaActual] += key.toUpperCase();
    }
  }
}

function verificarRespuesta() {
  let correctas = ["ATRAPAR", "REUTILIZACION", "PH"];

  if (respuestas[preguntaActual] === correctas[preguntaActual]) {
    puntaje++;
  }

  preguntaActual++;

  if (preguntaActual >= 3) {
    mostrarResultado = true;
  }
}

// ================= INTERFAZ Y DIBUJOS =================

function botones() {
  fill(70,130,180);
  rect(760, 460, 140, 40, 10);
  rect(50, 460, 140, 40, 10);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(14);
  text("SIGUIENTE", 830, 480);
  text("ANTERIOR", 120, 480);
}

function indicador() {
  fill(0);
  textSize(14);
  textAlign(CENTER);
  text("Paso " + paso + " de " + totalPasos, width / 2, height - 15);
}

function dibujarMesa() {
  fill(210);
  rect(0, 380, width, 140);
}

function vaso(x, y, c) {
  fill(200);
  rect(x - 40, y - 90, 80, 130, 12);
  fill(c);
  rect(x - 35, y - 30, 70, 70, 10);
}

function recipiente() {
  fill(180,220,255);
  rect(380, 320, 200, 80, 20);
}

function dibujarLevaduras(x, y) {
  for (let i = 0; i < 8; i++) {
    fill(255,160,190);
    ellipse(x + random(-25,25), y + random(-25,25), 12);
  }
}

function titulo(t) {
  fill(30,90,160);
  textAlign(CENTER);
  textSize(28);
  text(t, width / 2, 50);
}

function texto(t) {
  fill(60);
  textSize(18);
  textAlign(CENTER);
  text(t, width / 2, 110);
}

function textoPeque(t, x, y) {
  fill(40);
  textSize(14);
  textAlign(CENTER);
  text(t, x, y);
}
