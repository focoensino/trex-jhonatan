// ---------------- VARIÁVEIS PRINCIPAIS ----------------
var trex, trexCorrendo, trexColidiu;
var chao, imagemChao, subchao;
var nuvem, imagemNuvem;
var tempoJogo;

var imagemFim, imagemReiniciar;
var fimDeJogo, reiniciar;

var imagemCacto1, imagemCacto2, imagemCacto3, imagemCacto4, imagemCacto5, imagemCacto6;
var escolherCacto;
var grupoDeCactos, grupoDeNuvens;

// Variáveis de som
var somPulo, somMorrendo, somCheckPoint;

// Estados de jogo
const JOGAR = 1;
const ENCERRAR = 0;
var estadoJogo = JOGAR;

// ---------------- PRELOAD ----------------
function preload() {
  trexCorrendo = loadAnimation("trex1.png", "trex2.png", "trex3.png");
  trexColidiu = loadAnimation("trex_collided.png");

  imagemChao = loadImage("ground2.png");
  imagemNuvem = loadImage("cloud.png");

  imagemCacto1 = loadImage("obstacle1.png");
  imagemCacto2 = loadImage("obstacle2.png");
  imagemCacto3 = loadImage("obstacle3.png");
  imagemCacto4 = loadImage("obstacle4.png");
  imagemCacto5 = loadImage("obstacle5.png");
  imagemCacto6 = loadImage("obstacle6.png");

  imagemFim = loadImage("gameOver.png");
  imagemReiniciar = loadImage("restart.png");

  somPulo = loadSound("jump.mp3");
  somMorrendo = loadSound("die.mp3");
  somCheckPoint = loadSound("checkPoint.mp3");
}

// ---------------- SETUP ----------------
function setup() {
  createCanvas(600, 200);

  // Trex
  trex = createSprite(50, 100, 20, 40);
  trex.addAnimation("correndo", trexCorrendo);
  trex.addAnimation("colidiu", trexColidiu);
  trex.scale = 0.5;
  trex.setCollider("circle", 0, 0, 40);
  trex.debug = false;

  // Chão
  chao = createSprite(200, 180, 500, 10);
  chao.addImage("chao", imagemChao);

  subchao = createSprite(200, 190, 500, 10);
  subchao.visible = false;

  // Game Over
  fimDeJogo = createSprite(300, 80);
  fimDeJogo.addImage(imagemFim);
  fimDeJogo.scale = 0.5;
  fimDeJogo.visible = false;

  // Restart
  reiniciar = createSprite(300, 120);
  reiniciar.addImage(imagemReiniciar);
  reiniciar.scale = 0.5;
  reiniciar.visible = false;

  // Contador de tempo
  tempoJogo = 0;

  // Grupos
  grupoDeCactos = new Group();
  grupoDeNuvens = new Group();
}

// ---------------- DRAW ----------------
function draw() {
  background(0);

  text("TEMPO: " + tempoJogo, 500, 30);

  if (estadoJogo === JOGAR) {
    // Atualiza tempo
    tempoJogo += 1;

    // Esconde telas
    fimDeJogo.visible = false;
    reiniciar.visible = false;

    // Movimento do chão
    chao.velocityX = -2;
    if (chao.x < 0) {
      chao.x = chao.width / 2;
    }

    // Pulo
    if (keyDown("space") && trex.y > 161) {
      trex.velocityY = -10;
      somPulo.play();
    }

    // Gravidade
    trex.velocityY += 0.5;
    trex.collide(subchao);

    // Gerar elementos
    gerarNuvens();
    gerarCactos();

    // Colisão com cactos
    if (grupoDeCactos.isTouching(trex)) {
      estadoJogo = ENCERRAR;
      somMorrendo.play();
    }

  } else if (estadoJogo === ENCERRAR) {
    // Mostra telas
    fimDeJogo.visible = true;
    reiniciar.visible = true;

    // Para tudo
    chao.velocityX = 0;
    trex.velocityY = 0;

    grupoDeNuvens.setVelocityXEach(0);
    grupoDeCactos.setVelocityXEach(0);

    grupoDeNuvens.setLifetimeEach(-1);
    grupoDeCactos.setLifetimeEach(-1);

    trex.changeAnimation("colidiu");
  }
  
  if(mousePressedOver(reiniciar)  ){
    restart()
  }

  drawSprites();
}

function restart(){
  
}

// ---------------- FUNÇÕES AUXILIARES ----------------
function gerarCactos() {
  if (frameCount % 60 === 0) {
    var cacto = createSprite(600, 165, 10, 40);
    cacto.velocityX = -3;

    escolherCacto = Math.round(random(1, 6));
    switch (escolherCacto) {
      case 1: cacto.addImage(imagemCacto1); break;
      case 2: cacto.addImage(imagemCacto2); break;
      case 3: cacto.addImage(imagemCacto3); break;
      case 4: cacto.addImage(imagemCacto4); break;
      case 5: cacto.addImage(imagemCacto5); break;
      case 6: cacto.addImage(imagemCacto6); break;
      default: break;
    }

    cacto.scale = 0.4;
    cacto.lifetime = 300;

    grupoDeCactos.add(cacto);
  }
}

function gerarNuvens() {
  if (frameCount % 100 === 0) {
    var nuvem = createSprite(600, 100, 50, 10);
    nuvem.velocityX = -3;
    nuvem.addImage(imagemNuvem);
    nuvem.y = Math.round(random(10, 60));
    nuvem.scale = 0.4;
    nuvem.lifetime = 300;

    // Camada (profundidade)
    nuvem.depth = trex.depth;
    trex.depth += 1;

    grupoDeNuvens.add(nuvem);
  }
}
  
function restart(){
  estadoJogo = JOGAR
      tempoJogo = 0
  fimDeJogo.visible = false
  reiniciar.visible = false
  
  grupoDeCactos.destroyEach()
  grupoDeNuvens.destroyEach()
  trex.changeAnimation("correndo",trexCorrendo)
  
  
}
