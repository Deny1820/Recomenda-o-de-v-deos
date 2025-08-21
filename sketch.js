function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}let videos = [

  { titulo: "p5.js Tutorial", url: "https://www.youtube.com/embed/8j0UDiN7my4" },

  { titulo: "Creative Coding", url: "https://www.youtube.com/embed/HerCR8bw_GE" },

  { titulo: "Machine Learning with p5.js", url: "https://www.youtube.com/embed/y59-frfKR58" },

  { titulo: "The Coding Train", url: "https://www.youtube.com/embed/ri0u5lzPI3w" },

  { titulo: "p5.js Sound", url: "https://www.youtube.com/embed/M6wlxzHCmjo" }

];

let botao;

let iframe;

let titulo;

function setup() {

  noCanvas();

  

  createElement("h2", "🎥 Recomendador de Vídeos do YouTube");

  

  titulo = createP("Clique no botão para receber uma recomendação!");

  

  botao = createButton("Recomendar Vídeo");

  botao.mousePressed(recomendarVideo);

  

  iframe = createElement("iframe");

  iframe.size(560, 315);

  iframe.attribute("frameborder", "0");

  iframe.attribute("allowfullscreen", "");

}

function recomendarVideo() {

  let indice = floor(random(videos.length));

  let videoEscolhido = videos[indice];

  

  titulo.html("Recomendação: " + videoEscolhido.titulo);

  iframe.attribute("src", videoEscolhido.url);

}