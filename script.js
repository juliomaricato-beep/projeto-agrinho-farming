const LARGURA_BASE = 1400;
const ALTURA_BASE = 900;

let escala = 1;
let mouseV = 0;
let moeda = 100;
let dia = 1;
let Dbotao;
let pasdia = 0;
let tempo = 0;
let mili;
let taxa = 10;
let tutorial = 1;
let sorte1 = 0;
let sorte2 = 0;
let sorte3 = 0;
let sorte4 = 0;
let sorte5 = 0;
let sorte6 = 0;
let sorte7 = 0;
let sorte8 = 0;
let sorte9 = 0;
let sorte10 = 0;

//(tipo do bloco(0), tipo de planta(1), faze da colheita(2), tem adubo?(3), tem praga?(4), ja foi interagido?(5), produção(6), tem veneno?(7), custo(8))
let Tr1 = [0, 0, 1, 0, 0, 0, 0, 0];
let Tr2 = [0, 0, 1, 0, 0, 0, 0, 0, 1000];
let Tr3 = [0, 0, 1, 0, 0, 0, 0, 0, 1500];
let Tr4 = [0, 0, 1, 0, 0, 0, 0, 0, 2500];
let Tr5 = [0, 0, 1, 0, 0, 0, 0, 0, 3500];
let Tr6 = [0, 0, 1, 0, 0, 0, 0, 0, 5000];
let Tr7 = [0, 0, 1, 0, 0, 0, 0, 0, 6500];
let Tr8 = [0, 0, 1, 0, 0, 0, 0, 0, 8000];
let Tr9 = [0, 0, 1, 0, 0, 0, 0, 0, 10000];

// imagens:

let painel1;
let painel2;
let vendas;
let grama;
let terreno;
let Tsemente;
let BTrigo1;
let BTrigo2;
let BTrigo3;
let BTrigo4;
let BMilho1;
let BMilho2;
let BMilho3;
let BAlgodao1;
let BAlgodao2;
let BAlgodao3;
let BSoja1;
let BSoja2;
let BSoja3;

let Bbotao1;
let Lbotao1;
let trigo = [0, 50, 30, 0];
let Lbotao2;
let milho = [0, 80, 55, 0];
let Lbotao3;
let algodao = [0, 25, 80, 0];
let Lbotao4;
let soja = [0, 55, 110, 0,];
let Lbotao5;
let adubo = [0, 60];
let Lbotao6;
let veneno = [0, 50];

let contaminacao = 10;

function preload() {
  painel1 = loadImage("img/interface1.png");
  painel2 = loadImage("img/lojas.png");
  vendas = loadImage("img/Vendas.png");
  grama = loadImage("img/grama.png");
  terreno = loadImage("img/terrenoVazio.png");
  Tsemente = loadImage("img/semente.png");
  BTrigo1 = loadImage("img/trigo1.png");
  BTrigo3 = loadImage("img/trigo3.png");
  BTrigo4 = loadImage("img/trigo4.png");
  BMilho1 = loadImage("img/milho1.png");
  BMilho2 = loadImage("img/milho2.png");
  BMilho3 = loadImage("img/milho3.png");
  BAlgodao1 = loadImage("img/algodao1.png");
  BAlgodao2 = loadImage("img/algodao2.png");
  BAlgodao3 = loadImage("img/algodao3.png");
  BSoja1 = loadImage("img/soja1.png");
  BSoja2 = loadImage("img/soja2.png");
  BSoja3 = loadImage("img/soja3.png");
}

function setup() {

  let canvas = createCanvas(LARGURA_BASE, ALTURA_BASE);

  canvas.parent('canvas-container');

  frameRate(20);

  ajustarTela();
}

function draw() {
  mili = millis();
  background("lightblue");
  Gbloco1();
 if (Tr2[8] === 1) {
  Gbloco2();
 }
 if (Tr3[8] === 1) {
  Gbloco3();
 }
 if (Tr4[8] === 1) {
  Gbloco4();
 }
 if (Tr5[8] === 1) {
  Gbloco5();
 }
 if (Tr6[8] === 1) {
  Gbloco6();
 }
 if (Tr7[8] === 1) {
  Gbloco7();
 }
 if (Tr8[8] === 1) {
  Gbloco8();
 }
 if (Tr9[8] === 1) {
  Gbloco9();
 }
  strokeWeight(7);
  fill("#915E4B");
  image(painel1, 0, 0, 1000, 200);
  rect(1100, 50, 200, 100);
  fill("black");
  textAlign(RIGHT);
  textSize(35);
  text(moeda + "$", 320, 65);
  textAlign(CENTER);
  textSize(20);
  text("Trigo", 140, 110);
  text("Milho", 305, 110);
  text("Algodão", 470, 110);
  text("Soja", 630, 110);
  textSize(40);
  text(trigo[3], 140, 157);
  text(milho[3], 305, 157);
  text(algodao[3], 470, 157);
  text(soja[3], 630, 157);
  
  image(painel2, 0, 200, 400, 700);
  fill("#C47C62");
  
  // trigo
  image(vendas, 20, 200, 180, 180);
  // milho 
  image(vendas, 200, 200, 180, 180);
  // algodao
  image(vendas, 20, 370, 180, 180);
  // soja
  image(vendas, 200, 370, 180, 180);
  // adubo
  image(vendas, 20, 547, 180, 180);
  // veneno
  image(vendas, 200, 547, 180, 180);
  // terreno novo
  image(vendas, 20, 725, 180, 180);
  image(vendas, 200, 725, 180, 180);
  
  fill("black");
  textAlign(CENTER);
  textSize(30);
  text("Proximo Dia", 1200, 90);
  text("-10$", 1200, 130);
  textSize(30);
  text("Dia", 840, 68);
  textSize(60);
  text(dia, 840, 125);
  textSize(20);
  text("Semente", 110, 252);
  text("de trigo", 110, 272);
  text(trigo[0], 58, 232);
  text(trigo[2] + "$", 110, 320);
  
  text("Semente", 290, 255);
  text("de milho", 290, 275);
  text(milho[0], 238, 232);
  text(milho[2] + "$", 290, 320);
  
  text("Semente", 110, 425);
  text("de algodão", 110, 445);
  text(algodao[0], 58, 402);
  text(algodao[2] + "$", 110, 495);
  
  text("Semente", 290, 425);
  text("de soja", 290, 445);
  text(soja[0], 238, 402);
  text(soja[2] + "$", 290, 495);
  
  text("Fertilizante", 110, 610);
  text(adubo[0], 58, 579);
  text(adubo[1] + "$", 110, 670);
  
  text("Controlaor", 290, 600);
  text("de pragas", 290, 620);
  text(veneno[0], 238, 579);
  text(veneno[1] + "$", 290, 670);

  text("Novo", 110, 775);
  text("terreno", 110, 795);
  if(Tr9[8] === 1) {
  text("9", 58, 757);
  text("Maximo", 110, 845);
  } else if (Tr8[8] === 1) {
  text("8", 58, 757);
  text(Tr9[8] + "$", 110, 845);
  } else if (Tr7[8] === 1) {
  text("7", 58, 757);
  text(Tr8[8] + "$", 110, 845);
  } else if (Tr6[8] === 1) {
  text("6", 58, 757);
  text(Tr7[8] + "$", 110, 845);
  } else if (Tr5[8] === 1) {
  text("5", 58, 757);
  text(Tr6[8] + "$", 110, 845);
  } else if (Tr4[8] === 1) {
  text("4", 58, 757);
  text(Tr5[8] + "$", 110, 845);
  } else if (Tr3[8] === 1) {
  text("3", 58, 757);
  text(Tr4[8] + "$", 110, 845);
  } else if (Tr2[8] === 1) {
  text("2", 58, 757);
  text(Tr3[8] + "$", 110, 845);
  } else {
  text("1", 58, 757);
  text(Tr2[8] + "$" , 110, 845);
  }

  if (mouseX > 55 && mouseX < 162 && mouseY > 225 && mouseY < 345) {   
    Jtrigo();
  }
  
  if (mouseX > 238 && mouseX < 342 && mouseY > 225 && mouseY < 345) {   
    Jmilho();
  }
  
  if (mouseX > 55 && mouseX < 162 && mouseY > 400 && mouseY < 520) {   
    Jalgodao();
  }
  
  if (mouseX > 238 && mouseX < 342 && mouseY > 400 && mouseY < 520) {   
    Jsoja();
  }
  
  if (mouseX > 55 && mouseX < 162 && mouseY > 575 && mouseY < 695) {   
    Jadubo();
  }
  
  if (mouseX > 238 && mouseX < 342 && mouseY > 575 && mouseY < 695) {   
    Jveneno();
  }
  
  if (mouseX > 55 && mouseX < 162 && mouseY > 785 && mouseY < 905) {   
   Jterra();
  }

 // image(vendas, 20, 725, 180, 180); terreno
 // image(vendas, 20, 547, 180, 180); adubo

  if (mouseX > 850 && mouseX < 950 && mouseY > 500 && mouseY < 600) {   
    Jbloco1();
  }
  if (mouseX > 1050 && mouseX < 1150 && mouseY > 500 && mouseY < 600 && Tr2[8] === 1) {   
      Jbloco2();
    }
  if (mouseX > 650 && mouseX < 750 && mouseY > 500 && mouseY < 600 && Tr3[8] === 1) {   
      Jbloco3();
    }
  if (mouseX > 850 && mouseX < 950 && mouseY > 700 && mouseY < 800 && Tr4[8] === 1) {   
      Jbloco4();
    }
  if (mouseX > 850 && mouseX < 950 && mouseY > 300 && mouseY < 400 && Tr5[8] === 1) {   
      Jbloco5();
    }
  if (mouseX > 650 && mouseX < 750 && mouseY > 300 && mouseY < 400 && Tr6[8] === 1) {   
    Jbloco6();
    }
  if (mouseX > 1050 && mouseX < 1150 && mouseY > 300 && mouseY < 400 && Tr7[8] === 1) {   
  Jbloco7();
  }
  if (mouseX > 650 && mouseX < 750 && mouseY > 700 && mouseY < 800 && Tr8[8] === 1) {   
  Jbloco8();
  }
  if (mouseX > 1050 && mouseX < 1150 && mouseY > 700 && mouseY < 800 && Tr9[8] === 1) {   
  Jbloco9();
  }
  
  fill("#915E4B");
  if(pasdia === 1) {
    rect(100, 100, 1200, 700);
    textAlign(LEFT);
    textSize(50);
    fill("black");
    text("Dinheiro atual:", 200, 200);
    text("Trigos vendidos:", 200, 250);
    text("Milhos vendidos:", 200, 330);
    text("Algodões vendidos:", 200, 410);
    text("Sojas vendidos:", 200, 490);
    text("Dinheiro ganho:", 200, 600);
    text("Despesas diarias:", 200, 650);
    text("Dinheiro final:", 200, 700);
    textSize(35);
    text("Valor da venda:", 200, 280);
    text("Valor da venda:", 200, 360);
    text("Valor da venda:", 200, 440);
    text("Valor da venda:", 200, 520);
    textAlign(RIGHT);
    textSize(50);
    text((moeda - trigo[3] * trigo[1] + milho[3] * milho[1] + algodao[3] * algodao[1] + soja[3] * soja[1] + "$"), 1200, 200);
    text(trigo[3], 1200, 250);
    text(milho[3], 1200, 330);
    text(algodao[3], 1200, 410);
    text(soja[3], 1200, 490);
    text("+" + (trigo[3] * trigo[1] + milho[3] * milho[1] + algodao[3] * algodao[1] + soja[3] * soja[1]) + "$", 1200, 600);
    text("-10$", 1200, 650);
    text((moeda + trigo[3] * trigo[1] + milho[3] * milho[1] + algodao[3] * algodao[1] + soja[3] * soja[1]), 1200, 700);
    textSize(35);
    text("+" + trigo[3] * trigo[1] + "$", 1200, 280);
    text("+" + milho[3] * milho[1] + "$", 1200, 360);
    text("+" + algodao[3] * algodao[1] + "$", 1200, 440);
    text("+" + soja[3] * soja[1] + "$", 1200, 520);
    
    if(mili - tempo > 2000) {
      pasdia = 0;
      trigo[3] = 0;
      milho[3] = 0;
      algodao[3] = 0;
      soja[3] = 0;
    }
  }
  fill("#7d7d7d");
  rect(1350, 350, 20, 400);
  if (contaminacao < 400 && contaminacao > 0) {
  fill("#15b100");
  rect(1350, 750 - (contaminacao * 0.4), 20, contaminacao * 0.4);
  } else if  (contaminacao < 600 && contaminacao > 399) {
  fill("#f1ed00");
  rect(1350, 750 - (contaminacao * 0.4), 20, contaminacao * 0.4);
  } else if (contaminacao < 800 && contaminacao > 599) {
  fill("#860000");
  rect(1350, 750 - (contaminacao * 0.4), 20, contaminacao * 0.4);
  } else if (contaminacao < 1001 && contaminacao > 799) {
  fill("#3f3f3f");
  rect(1350, 750 - (contaminacao * 0.4), 20, contaminacao * 0.4);
  }
  if(trigo[3] < 0) {
    trigo[3] = 0;
  } else if (milho[3] < 0) {
    milho[3] = 0;
  } else if (algodao[3] < 0) {
    algodao[3] = 0;
  } else if (soja[3] < 0) {
    soja[3] = 0;
  }
  if((tutorial === 0) === false) {
  Tutorial();
  }
}

function mouseClicked() {
  fullscreen(true);
  if(pasdia === 0 && tutorial === 0) {
    if (mouseX > 1100 && mouseX < 1300 && mouseY > 50 && mouseY < 150 && pasdia === 0) {   
      proximoD();
    }
    if (mouseX > 55 && mouseX < 162 && mouseY > 225 && mouseY < 345) {   
      Ltrigo();
    }
    if (mouseX > 238 && mouseX < 342 && mouseY > 225 && mouseY < 345) {   
      Lmilho();
    }
    if (mouseX > 55 && mouseX < 162 && mouseY > 400 && mouseY < 520) {   
      Lalgodao();
    }
    if (mouseX > 238 && mouseX < 342 && mouseY > 400 && mouseY < 520) {   
      Lsoja();
    }
    if (mouseX > 55 && mouseX < 162 && mouseY > 575 && mouseY < 695) {   
      Ladubo();
    }
    if (mouseX > 238 && mouseX < 342 && mouseY > 575 && mouseY < 695) {   
      Lveneno();
    }
    if (mouseX > 55 && mouseX < 162 && mouseY > 785 && mouseY < 905) {   
      Lterra();
    }
    if (mouseX > 850 && mouseX < 950 && mouseY > 500 && mouseY < 600) {   
      Bbloco1();
    }
    if (mouseX > 1050 && mouseX < 1150 && mouseY > 500 && mouseY < 600 && Tr2[8] === 1) {   
      Bbloco2();
    }
    if (mouseX > 650 && mouseX < 750 && mouseY > 500 && mouseY < 600 && Tr3[8] === 1) {   
      Bbloco3();
    }
    if (mouseX > 850 && mouseX < 950 && mouseY > 700 && mouseY < 800 && Tr4[8] === 1) {   
      Bbloco4();
    }
    if (mouseX > 850 && mouseX < 950 && mouseY > 300 && mouseY < 400 && Tr5[8] === 1) {   
      Bbloco5();
    }
    if (mouseX > 650 && mouseX < 750 && mouseY > 300 && mouseY < 400 && Tr6[8] === 1) {   
      Bbloco6();
    }
    if (mouseX > 1050 && mouseX < 1150 && mouseY > 300 && mouseY < 400 && Tr7[8] === 1) {   
      Bbloco7();
    }
    if (mouseX > 650 && mouseX < 750 && mouseY > 700 && mouseY < 800 && Tr8[8] === 1) {   
      Bbloco8();
    }
    if (mouseX > 1050 && mouseX < 1150 && mouseY > 700 && mouseY < 800) {   
      Bbloco9();
    }
    }
    if (tutorial === 1) {
    tutorial = 2;
    } else if (tutorial === 2) {
    tutorial = 3;
    } else if (tutorial === 3) {
    tutorial = 4;
    } else if (tutorial === 4 && mouseX > 850 && mouseX < 950 && mouseY > 500 && mouseY < 600) {
    Bbloco1();
    tutorial = 5;
   } else if (tutorial === 5 && mouseX > 1100 && mouseX < 1300 && mouseY > 50 && mouseY < 150 && pasdia === 0) {
    proximoD();
    tutorial = 6;
   } else if (tutorial === 6 && pasdia === 0 && mouseX > 55 && mouseX < 162 && mouseY > 225 && mouseY < 345) {
   Ltrigo();
   tutorial = 7;
  } else if (tutorial === 7 && mouseX > 850 && mouseX < 950 && mouseY > 500 && mouseY < 600) {
  Bbloco1();
  tutorial = 8;
  } else if (tutorial === 8) {
  tutorial = 0;
  }
}

function keyPressed() {
  
  if(tutorial === 0){
  if (key === '1') {
    mouseV = 1;
  }

  if (key === '2') {
    mouseV = 2;
  }

  if (key === '3') {
    mouseV = 3;
  }

  if (key === '4') {
    mouseV = 4;
  }

  if (key === '5') {
    mouseV = 5;
  }

  if (key === '6') {
    mouseV = 6;
  }
}
}

function proximoD() {
  if(moeda < 0) {
  contaminacao = 0
  dia = 1;
  moeda = 1000;
  taxa = 10;
  trigo = [0, 50, 30, 0];
  milho = [0, 80, 55, 0];
  algodao = [0, 25, 80, 0];
  soja = [0, 55, 110, 0,];
  adubo = [0, 60];
  veneno = [0, 50];
  Tr1 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr2 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr3 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr4 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr5 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr6 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr7 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr8 = [0, 0, 1, 0, 0, 0, 0, 0];
  Tr9 = [0, 0, 1, 0, 0, 0, 0, 0];
  }
  if (contaminacao > 1000) {
  moeda -= 10000;
  }
  pasdia = 1;
  tempo = mili;
  moeda -= taxa;
  dia += 1;
  Tr1[5] = 0;


  
  if((Tr1[1] === 0) === false && Tr1[2] < 4 && Tr1[4] === 0) {
    if(Tr1[2] === 2 && Tr1[3] === 1){
      Tr1[2] += 1;
    }
    Tr1[2] += 1;
  }
  if((Tr2[1] === 0) === false && Tr2[2] < 4 && Tr2[4] === 0) {
    if(Tr2[2] === 2 && Tr2[3] === 1){
      Tr2[2] += 1;
    }
    Tr2[2] += 1;
  }
  if((Tr3[1] === 0) === false && Tr3[2] < 4 && Tr3[4] === 0) {
    if(Tr3[2] === 2 && Tr3[3] === 1){
      Tr3[2] += 1;
    }
    Tr3[2] += 1;
  }
  if((Tr4[1] === 0) === false && Tr4[2] < 4 && Tr4[4] === 0) {
    if(Tr4[2] === 2 && Tr4[3] === 1){
      Tr4[2] += 1;
    }
    Tr4[2] += 1;
  }
  if((Tr5[1] === 0) === false && Tr5[2] < 4 && Tr5[4] === 0) {
    if(Tr5[2] === 2 && Tr5[3] === 1){
      Tr5[2] += 1;
    }
    Tr5[2] += 1;
  }
  if((Tr6[1] === 0) === false && Tr6[2] < 4 && Tr6[4] === 0) {
    if(Tr6[2] === 2 && Tr6[3] === 1){
      Tr6[2] += 1;
    }
    Tr6[2] += 1;
  }
  if((Tr7[1] === 0) === false && Tr7[2] < 4 && Tr7[4] === 0) {
    if(Tr7[2] === 2 && Tr7[3] === 1){
      Tr7[2] += 1;
    }
    Tr7[2] += 1;
  }
  if((Tr8[1] === 0) === false && Tr8[2] < 4 && Tr8[4] === 0) {
    if(Tr8[2] === 2 && Tr8[3] === 1){
      Tr8[2] += 1;
    }
    Tr8[2] += 1;
  }
  if((Tr9[1] === 0) === false && Tr9[2] < 4 && Tr9[4] === 0) {
    if(Tr9[2] === 2 && Tr9[3] === 1){
      Tr9[2] += 1;
    }
    Tr9[2] += 1;
  }

  Tr1[5] = 0;
  Tr2[5] = 0;
  Tr3[5] = 0;
  Tr4[5] = 0;
  Tr5[5] = 0;
  Tr6[5] = 0;
  Tr7[5] = 0;
  Tr8[5] = 0;
  Tr9[5] = 0;

  moeda += trigo[3] * trigo[1];
  moeda += milho[3] * milho[1];
  moeda += algodao[3] * algodao[1];
  moeda += soja[3] * soja[1];
  
  if (round((dia / 7)) === dia / 7) {
    if ((trigo[1] * 2 - 70 < trigo[2]) === false) {
      trigo[1] += round(random(-5, 5));
      trigo[2] += round(random(-5, 5));
    } else {
      trigo[1] += round(random(-5, 5));
      trigo[2] += round(random(-5, 5));
    }
    if ((milho[1] - 25 < milho[2]) === false) {
      milho[1] += round(random(-5, 5));
      milho[2] += round(random(-5, 5));
    } else {
      milho[1] += round(random(-5, 5));
      milho[2] += round(random(-5, 5));
    }
    if ((algodao[1] * 5 - 45 < algodao[2]) === false) {
      algodao[1] += round(random(-2, 2));
      algodao[2] += round(random(-2, 2));
    } else {
      algodao[1] += round(random(-2, 2));
      algodao[2] += round(random(-2, 2));
    }
    if ((soja[1] * 2 - 50 < soja[2]) === false) {
      soja[1] += round(random(-10, 10));
      soja[2] += round(random(-10, 10));
    } else {
      soja[1] += round(random(-10, 10));
      soja[2] += round(random(-10, 10));
    }
    if ((adubo[1] < 30 + dia / 2) === false) {
      adubo[1] += round(random(-10, 10));
    } else {
      adubo[1] += round(random(-10, 10));
    }
    if ((veneno[1] < 40 + dia / 1.5) === false) {
      veneno[1] += round(random(-10, 10));
    } else {
      veneno[1] += round(random(-10, 10));
    }
  }
  sorte10 = round(random(1, 100));
  if(sorte10 < 12 && contaminação > 15) { 
  contaminacao -= 10;
  }
  if(round((dia / 30)) === dia / 30) {
      taxa *= 1.3;
    }

  sorte1 = round(random(1, 100));
  sorte2 = round(random(1, 100));
  sorte3 = round(random(1, 100));
  sorte4 = round(random(1, 100));
  sorte5 = round(random(1, 100));
  sorte6 = round(random(1, 100));
  sorte7 = round(random(1, 100));
  sorte8 = round(random(1, 100));
  sorte9 = round(random(1, 100));

  if (dia > 7 && Tr1[0] === 2 && Tr1[2] > 1 && Tr1[2] < 4 && Tr1[4] === 0 && Tr1[7] === 0){
  if (sorte1 < 10){
  Tr1[4] = 1;
  }
  } else if (Tr1[4] > 0 && dia > 7){
  if (Tr1[1] === 1 && Tr1[4] < 3) {
  Tr1[4] +=1;
  } else if (Tr1[1] === 2 && Tr1[4] < 3) {
  Tr1[4] += 1;
  } else if (Tr1[1] === 3 && Tr1[4] < 7) {
  Tr1[4] += 2;
  } else if (Tr1[1] === 4 && Tr1[4] < 3) {
  Tr1[4] += 1;
  }
  if (Tr1[4] === 3 && Tr1[1] === 1 && (Tr1[7] === 0) === false) {
  Tr1[0] = 1;
  } else if (Tr1[4] === 2 && Tr1[1] === 2 && (Tr1[7] === 0) === false){
  Tr1[0] = 1;
} else if (Tr1[4] === 7 && Tr1[1] === 3 && (Tr1[7] === 0) === false){
  Tr1[0] = 1;
} else if (Tr1[4] === 3 && Tr1[1] === 4 && (Tr1[7] === 0) === false){
  Tr1[0] = 1;
  }
}

  if (dia > 7 && Tr2[0] === 2 && Tr2[2] > 1 && Tr2[2] < 4 && Tr2[4] === 0 && Tr2[7] === 0){
  if (sorte2 < 10){
  Tr2[4] = 1;
  }
  } else if (Tr2[4] > 0 && dia > 7){
  if (Tr2[1] === 1 && Tr2[4] < 3) {
  Tr2[4] +=1;
  } else if (Tr2[1] === 2 && Tr2[4] < 3) {
  Tr2[4] += 1;
  } else if (Tr2[1] === 3 && Tr2[4] < 7) {
  Tr2[4] += 2;
  } else if (Tr2[1] === 4 && Tr2[4] < 3) {
  Tr2[4] += 1;
  }
  if (Tr2[4] === 3 && Tr2[1] === 1 && (Tr2[7] === 0) === false) {
  Tr2[0] = 1;
  } else if (Tr2[4] === 2 && Tr2[1] === 2 && (Tr2[7] === 0) === false){
  Tr2[0] = 1;
} else if (Tr2[4] === 7 && Tr2[1] === 3 && (Tr2[7] === 0) === false){
  Tr2[0] = 1;
} else if (Tr2[4] === 3 && Tr2[1] === 4 && (Tr2[7] === 0) === false){
  Tr2[0] = 1;
  }
}

if (dia > 7 && Tr3[0] === 2 && Tr3[2] > 1 && Tr3[2] < 4 && Tr3[4] === 0 && Tr3[7] === 0){
  if (sorte3 < 10){
  Tr3[4] = 1;
  }
  } else if (Tr3[4] > 0 && dia > 7){
  if (Tr3[1] === 1 && Tr3[4] < 3) {
  Tr3[4] +=1;
  } else if (Tr3[1] === 2 && Tr3[4] < 3) {
  Tr3[4] += 1;
  } else if (Tr3[1] === 3 && Tr3[4] < 7) {
  Tr3[4] += 2;
  } else if (Tr3[1] === 4 && Tr3[4] < 3) {
  Tr3[4] += 1;
  }
  if (Tr3[4] === 3 && Tr3[1] === 1 && (Tr3[7] === 0) === false) {
  Tr3[0] = 1;
  } else if (Tr3[4] === 2 && Tr3[1] === 2 && (Tr3[7] === 0) === false){
  Tr3[0] = 1;
} else if (Tr3[4] === 7 && Tr3[1] === 3 && (Tr3[7] === 0) === false){
  Tr3[0] = 1;
} else if (Tr3[4] === 3 && Tr3[1] === 4 && (Tr3[7] === 0) === false){
  Tr3[0] = 1;
  }
}

if (dia > 7 && Tr4[0] === 2 && Tr4[2] > 1 && Tr4[2] < 4 && Tr4[4] === 0 && Tr4[7] === 0){
  if (sorte4 < 10){
  Tr4[4] = 1;
  }
  } else if (Tr4[4] > 0 && dia > 7){
  if (Tr4[1] === 1 && Tr4[4] < 3) {
  Tr4[4] +=1;
  } else if (Tr4[1] === 2 && Tr4[4] < 3) {
  Tr4[4] += 1;
  } else if (Tr4[1] === 3 && Tr4[4] < 7) {
  Tr4[4] += 2;
  } else if (Tr4[1] === 4 && Tr4[4] < 3) {
  Tr4[4] += 1;
  }
  if (Tr4[4] === 3 && Tr4[1] === 1 && (Tr4[7] === 0) === false) {
  Tr4[0] = 1;
  } else if (Tr4[4] === 2 && Tr4[1] === 2 && (Tr4[7] === 0) === false){
  Tr4[0] = 1;
} else if (Tr4[4] === 7 && Tr4[1] === 3 && (Tr4[7] === 0) === false){
  Tr4[0] = 1;
} else if (Tr4[4] === 3 && Tr4[1] === 4 && (Tr4[7] === 0) === false){
  Tr4[0] = 1;
  }
}

if (dia > 7 && Tr5[0] === 2 && Tr5[2] > 1 && Tr5[2] < 4 && Tr5[4] === 0 && Tr5[7] === 0){
  if (sorte5 < 10){
  Tr5[4] = 1;
  }
  } else if (Tr5[4] > 0 && dia > 7){
  if (Tr5[1] === 1 && Tr5[4] < 3) {
  Tr5[4] +=1;
  } else if (Tr5[1] === 2 && Tr5[4] < 3) {
  Tr5[4] += 1;
  } else if (Tr5[1] === 3 && Tr5[4] < 7) {
  Tr5[4] += 2;
  } else if (Tr5[1] === 4 && Tr5[4] < 3) {
  Tr5[4] += 1;
  }
  if (Tr5[4] === 3 && Tr5[1] === 1 && (Tr5[7] === 0) === false) {
  Tr5[0] = 1;
  } else if (Tr5[4] === 2 && Tr5[1] === 2 && (Tr5[7] === 0) === false){
  Tr5[0] = 1;
} else if (Tr5[4] === 7 && Tr5[1] === 3 && (Tr5[7] === 0) === false){
  Tr5[0] = 1;
} else if (Tr5[4] === 3 && Tr5[1] === 4 && (Tr5[7] === 0) === false){
  Tr5[0] = 1;
  }
}

if (dia > 7 && Tr6[0] === 2 && Tr6[2] > 1 && Tr6[2] < 4 && Tr6[4] === 0 && Tr6[7] === 0){
  if (sorte6 < 10){
  Tr6[4] = 1;
  }
  } else if (Tr6[4] > 0 && dia > 7){
  if (Tr6[1] === 1 && Tr6[4] < 3) {
  Tr6[4] +=1;
  } else if (Tr6[1] === 2 && Tr6[4] < 3) {
  Tr6[4] += 1;
  } else if (Tr6[1] === 3 && Tr6[4] < 7) {
  Tr6[4] += 2;
  } else if (Tr6[1] === 4 && Tr6[4] < 3) {
  Tr6[4] += 1;
  }
  if (Tr6[4] === 3 && Tr6[1] === 1 && (Tr6[7] === 0) === false) {
  Tr6[0] = 1;
  } else if (Tr6[4] === 2 && Tr6[1] === 2 && (Tr6[7] === 0) === false){
  Tr6[0] = 1;
} else if (Tr6[4] === 7 && Tr6[1] === 3 && (Tr6[7] === 0) === false){
  Tr6[0] = 1;
} else if (Tr6[4] === 3 && Tr6[1] === 4 && (Tr6[7] === 0) === false){
  Tr6[0] = 1;
  }
}

  if (dia > 7 && Tr7[0] === 2 && Tr7[2] > 1 && Tr7[2] < 4 && Tr7[4] === 0 && Tr7[7] === 0){
  if (sorte7 < 10){
  Tr7[4] = 1;
  }
  } else if (Tr7[4] > 0 && dia > 7){
  if (Tr7[1] === 1 && Tr7[4] < 3) {
  Tr7[4] +=1;
  } else if (Tr7[1] === 2 && Tr7[4] < 3) {
  Tr7[4] += 1;
  } else if (Tr7[1] === 3 && Tr7[4] < 7) {
  Tr7[4] += 2;
  } else if (Tr7[1] === 4 && Tr7[4] < 3) {
  Tr7[4] += 1;
  }
  if (Tr7[4] === 3 && Tr7[1] === 1 && (Tr7[7] === 0) === false) {
  Tr7[0] = 1;
  } else if (Tr7[4] === 2 && Tr7[1] === 2 && (Tr7[7] === 0) === false){
  Tr7[0] = 1;
} else if (Tr7[4] === 7 && Tr7[1] === 3 && (Tr7[7] === 0) === false){
  Tr7[0] = 1;
} else if (Tr7[4] === 3 && Tr7[1] === 4 && (Tr7[7] === 0) === false){
  Tr7[0] = 1;
  }
}

if (dia > 7 && Tr8[0] === 2 && Tr8[2] > 1 && Tr8[2] < 4 && Tr8[4] === 0 && Tr8[7] === 0){
  if (sorte8 < 10){
  Tr8[4] = 1;
  }
  } else if (Tr8[4] > 0 && dia > 7){
  if (Tr8[1] === 1 && Tr8[4] < 3) {
  Tr8[4] +=1;
  } else if (Tr8[1] === 2 && Tr8[4] < 3) {
  Tr8[4] += 1;
  } else if (Tr8[1] === 3 && Tr8[4] < 7) {
  Tr8[4] += 2;
  } else if (Tr8[1] === 4 && Tr8[4] < 3) {
  Tr8[4] += 1;
  }
  if (Tr8[4] === 3 && Tr8[1] === 1 && (Tr8[7] === 0) === false) {
  Tr8[0] = 1;
  } else if (Tr8[4] === 2 && Tr8[1] === 2 && (Tr8[7] === 0) === false){
  Tr8[0] = 1;
} else if (Tr8[4] === 7 && Tr8[1] === 3 && (Tr8[7] === 0) === false){
  Tr8[0] = 1;
} else if (Tr8[4] === 3 && Tr8[1] === 4 && (Tr8[7] === 0) === false){
  Tr8[0] = 1;
  }
}

if (dia > 7 && Tr9[0] === 2 && Tr9[2] > 1 && Tr9[2] < 4 && Tr9[4] === 0 && Tr9[7] === 0){
  if (sorte9 < 10){
  Tr9[4] = 1;
  }
  } else if (Tr9[4] > 0 && dia > 7){
  if (Tr9[1] === 1 && Tr9[4] < 3) {
  Tr9[4] +=1;
  } else if (Tr9[1] === 2 && Tr9[4] < 3) {
  Tr9[4] += 1;
  } else if (Tr9[1] === 3 && Tr9[4] < 7) {
  Tr9[4] += 2;
  } else if (Tr9[1] === 4 && Tr9[4] < 3) {
  Tr9[4] += 1;
  }
  if (Tr9[4] === 3 && Tr9[1] === 1 && (Tr9[7] === 0) === false) {
  Tr9[0] = 1;
  } else if (Tr9[4] === 2 && Tr9[1] === 2 && (Tr9[7] === 0) === false){
  Tr9[0] = 1;
} else if (Tr9[4] === 7 && Tr9[1] === 3 && (Tr9[7] === 0) === false){
  Tr9[0] = 1;
} else if (Tr9[4] === 3 && Tr9[1] === 4 && (Tr9[7] === 0) === false){
  Tr9[0] = 1;
  }
}

}

//bloco1 = 850, 500
//bloco2 = 1050, 500
//bloco3 = 650, 500
//bloco4 = 850, 700
//bloco5 = 850, 300
//bloco6 = 650, 300
//bloco7 = 1050, 300
//bloco8 = 650, 700
//bloco9 = 1050, 700
//rect(850, 300, 100, 100);
//rect(850, 700, 100, 100); 
//rect(650, 300, 100, 100); 
//rect(650, 500, 100, 100); 
//rect(650, 700, 100, 100); 
//rect(1050, 300, 100, 100);
//rect(1050, 500, 100, 100); 
//rect(1050, 700, 100, 100);

function Gbloco1() {
  if (Tr1[0] === 0) {
    image(grama, 845, 495, 110, 110);
  } else {
    if (Tr1[0] === 1) {
      image(terreno, 845, 495, 110, 110);
    } else if (Tr1[0] === 2) {
       if (Tr1[2] === 1) {
            image(terreno, 845, 495, 110, 110);
          }
        if (Tr1[1] === 1) {
          if (Tr1[2] === 2){
              image(BTrigo1, 845, 495, 110, 110);
            } else if (Tr1[2] === 3){
                image(BTrigo3, 845, 495, 110, 110);
              } else if (Tr1[2] === 4){
                  image(BTrigo4, 845, 495, 110, 110);
                }
              
        // milho
        } else if (Tr1[1] === 2) {
         if (Tr1[2] === 2){
               image(BMilho1, 845, 495, 110, 110);
              } else if (Tr1[2] === 3){
                  image(BMilho2, 845, 495, 110, 110);
                } else if (Tr1[2] === 4){
                    image(BMilho3, 845, 495, 110, 110);
                  }
              }
          // algodao
          if (Tr1[1] === 3) {
            if (Tr1[2] === 2){
                image(BAlgodao1, 845, 495, 110, 110);
              } else if (Tr1[2] === 3){
                  image(BAlgodao2, 845, 495, 110, 110);
                } 
                if (Tr1[2] === 4){
                  image(BAlgodao3, 845, 495, 110, 110);
                }
              }
          // soja
            if (Tr1[1] === 4) {
               if (Tr1[2] === 2){
                  image(BSoja1, 845, 495, 110, 110);
                } else if (Tr1[2] === 3){
                  image(BSoja2, 845, 495, 110, 110);
                } else if (Tr1[2] === 4){
                  image(BSoja3, 845, 495, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco2() {
  if (Tr2[0] === 0) {
    image(grama, 1045, 495, 110, 110);
  } else {
    if (Tr2[0] === 1) {
      image(terreno, 1045, 495, 110, 110);
    } else if (Tr2[0] === 2) {
       if (Tr2[2] === 1) {
            image(terreno, 1045, 495, 110, 110);
          }
        if (Tr2[1] === 1) {
          if (Tr2[2] === 2){
              image(BTrigo1, 1045, 495, 110, 110);
            } else if (Tr2[2] === 3){
                image(BTrigo3, 1045, 495, 110, 110);
              } else if (Tr2[2] === 4){
                  image(BTrigo4, 1045, 495, 110, 110);
                }
              
        // milho
        } else if (Tr2[1] === 2) {
         if (Tr2[2] === 2){
               image(BMilho1, 1045, 495, 110, 110);
              } else if (Tr2[2] === 3){
                  image(BMilho2, 1045, 495, 110, 110);
                } else if (Tr2[2] === 4){
                    image(BMilho3, 1045, 495, 110, 110);
                  }
              }
          // algodao
          if (Tr2[1] === 3) {
            if (Tr2[2] === 2){
                image(BAlgodao1, 1045, 495, 110, 110);
              } else if (Tr2[2] === 3){
                  image(BAlgodao2, 1045, 495, 110, 110);
                } 
                if (Tr2[2] === 4){
                  image(BAlgodao3, 1045, 495, 110, 110);
                }
              }
          // soja
            if (Tr2[1] === 4) {
               if (Tr2[2] === 2){
                  image(BSoja1, 1045, 495, 110, 110);
                } else if (Tr2[2] === 3){
                  image(BSoja2, 1045, 495, 110, 110);
                } else if (Tr2[2] === 4){
                  image(BSoja3, 1045, 495, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco3() {
  if (Tr3[0] === 0) {
    image(grama, 645, 495, 110, 110);
  } else {
    if (Tr3[0] === 1) {
      image(terreno, 645, 495, 110, 110);
    } else if (Tr3[0] === 2) {
       if (Tr3[2] === 1) {
            image(terreno, 645, 495, 110, 110);
          }
        if (Tr3[1] === 1) {
          if (Tr3[2] === 2){
              image(BTrigo1, 645, 495, 110, 110);
            } else if (Tr3[2] === 3){
                image(BTrigo3, 645, 495, 110, 110);
              } else if (Tr3[2] === 4){
                  image(BTrigo4, 645, 495, 110, 110);
                }
              
        // milho
        } else if (Tr3[1] === 2) {
         if (Tr3[2] === 2){
               image(BMilho1, 645, 495, 110, 110);
              } else if (Tr3[2] === 3){
                  image(BMilho2, 645, 495, 110, 110);
                } else if (Tr3[2] === 4){
                    image(BMilho3, 645, 495, 110, 110);
                  }
              }
          // algodao
          if (Tr3[1] === 3) {
            if (Tr3[2] === 2){
                image(BAlgodao1, 645, 495, 110, 110);
              } else if (Tr3[2] === 3){
                  image(BAlgodao2, 645, 495, 110, 110);
                } 
                if (Tr3[2] === 4){
                  image(BAlgodao3, 645, 495, 110, 110);
                }
              }
          // soja
            if (Tr3[1] === 4) {
               if (Tr3[2] === 2){
                  image(BSoja1, 645, 495, 110, 110);
                } else if (Tr3[2] === 3){
                  image(BSoja2, 645, 495, 110, 110);
                } else if (Tr3[2] === 4){
                  image(BSoja3, 645, 495, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco4() {
  if (Tr4[0] === 0) {
    image(grama, 845, 695, 110, 110);
  } else {
    if (Tr4[0] === 1) {
      image(terreno, 845, 695, 110, 110);
    } else if (Tr4[0] === 2) {
       if (Tr4[2] === 1) {
            image(terreno, 845, 695, 110, 110);
          }
        if (Tr4[1] === 1) {
          if (Tr4[2] === 2){
              image(BTrigo1, 845, 695, 110, 110);
            } else if (Tr4[2] === 3){
                image(BTrigo3, 845, 695, 110, 110);
              } else if (Tr4[2] === 4){
                  image(BTrigo4, 845, 695, 110, 110);
                }
              
        // milho
        } else if (Tr4[1] === 2) {
         if (Tr4[2] === 2){
               image(BMilho1, 845, 695, 110, 110);
              } else if (Tr4[2] === 3){
                  image(BMilho2, 845, 695, 110, 110);
                } else if (Tr4[2] === 4){
                    image(BMilho3, 845, 695, 110, 110);
                  }
              }
          // algodao
          if (Tr4[1] === 3) {
            if (Tr4[2] === 2){
                image(BAlgodao1, 845, 695, 110, 110);
              } else if (Tr4[2] === 3){
                  image(BAlgodao2, 845, 695, 110, 110);
                } 
                if (Tr4[2] === 4){
                  image(BAlgodao3, 845, 695, 110, 110);
                }
              }
          // soja
            if (Tr4[1] === 4) {
               if (Tr4[2] === 2){
                  image(BSoja1, 845, 695, 110, 110);
                } else if (Tr4[2] === 3){
                  image(BSoja2, 845, 695, 110, 110);
                } else if (Tr4[2] === 4){
                  image(BSoja3, 845, 695, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco5() {
  if (Tr5[0] === 0) {
    image(grama, 845, 295, 110, 110);
  } else {
    if (Tr5[0] === 1) {
      image(terreno, 845, 295, 110, 110);
    } else if (Tr5[0] === 2) {
       if (Tr5[2] === 1) {
            image(terreno, 845, 295, 110, 110);
          }
        if (Tr5[1] === 1) {
          if (Tr5[2] === 2){
              image(BTrigo1, 845, 295, 110, 110);
            } else if (Tr5[2] === 3){
                image(BTrigo3, 845, 295, 110, 110);
              } else if (Tr5[2] === 4){
                  image(BTrigo4, 845, 295, 110, 110);
                }
              
        // milho
        } else if (Tr5[1] === 2) {
         if (Tr5[2] === 2){
               image(BMilho1, 845, 295, 110, 110);
              } else if (Tr5[2] === 3){
                  image(BMilho2, 845, 295, 110, 110);
                } else if (Tr5[2] === 4){
                    image(BMilho3, 845, 295, 110, 110);
                  }
              }
          // algodao
          if (Tr5[1] === 3) {
            if (Tr5[2] === 2){
                image(BAlgodao1, 845, 295, 110, 110);
              } else if (Tr5[2] === 3){
                  image(BAlgodao2, 845, 295, 110, 110);
                } 
                if (Tr5[2] === 4){
                  image(BAlgodao3, 845, 295, 110, 110);
                }
              }
          // soja
            if (Tr5[1] === 4) {
               if (Tr5[2] === 2){
                  image(BSoja1, 845, 295, 110, 110);
                } else if (Tr5[2] === 3){
                  image(BSoja2, 845, 295, 110, 110);
                } else if (Tr5[2] === 4){
                  image(BSoja3, 845, 295, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco6() {
  if (Tr6[0] === 0) {
    image(grama, 645, 295, 110, 110);
  } else {
    if (Tr6[0] === 1) {
      image(terreno, 645, 295, 110, 110);
    } else if (Tr6[0] === 2) {
       if (Tr6[2] === 1) {
            image(terreno, 645, 295, 110, 110);
          }
        if (Tr6[1] === 1) {
          if (Tr6[2] === 2){
              image(BTrigo1, 645, 295, 110, 110);
            } else if (Tr6[2] === 3){
                image(BTrigo3, 645, 295, 110, 110);
              } else if (Tr6[2] === 4){
                  image(BTrigo4, 645, 295, 110, 110);
                }
              
        // milho
        } else if (Tr6[1] === 2) {
         if (Tr6[2] === 2){
               image(BMilho1, 645, 295, 110, 110);
              } else if (Tr6[2] === 3){
                  image(BMilho2, 645, 295, 110, 110);
                } else if (Tr6[2] === 4){
                    image(BMilho3, 645, 295, 110, 110);
                  }
              }
          // algodao
          if (Tr6[1] === 3) {
            if (Tr6[2] === 2){
                image(BAlgodao1, 645, 295, 110, 110);
              } else if (Tr6[2] === 3){
                  image(BAlgodao2, 645, 295, 110, 110);
                } 
                if (Tr6[2] === 4){
                  image(BAlgodao3, 645, 295, 110, 110);
                }
              }
          // soja
            if (Tr6[1] === 4) {
               if (Tr6[2] === 2){
                  image(BSoja1, 645, 295, 110, 110);
                } else if (Tr6[2] === 3){
                  image(BSoja2, 645, 295, 110, 110);
                } else if (Tr6[2] === 4){
                  image(BSoja3, 645, 295, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco7() {
  if (Tr7[0] === 0) {
    image(grama, 1045, 295, 110, 110);
  } else {
    if (Tr7[0] === 1) {
      image(terreno, 1045, 295, 110, 110);
    } else if (Tr7[0] === 2) {
       if (Tr7[2] === 1) {
            image(terreno, 1045, 295, 110, 110);
          }
        if (Tr7[1] === 1) {
          if (Tr7[2] === 2){
              image(BTrigo1, 1045, 295, 110, 110);
            } else if (Tr7[2] === 3){
                image(BTrigo3, 1045, 295, 110, 110);
              } else if (Tr7[2] === 4){
                  image(BTrigo4, 1045, 295, 110, 110);
                }
              
        // milho
        } else if (Tr7[1] === 2) {
         if (Tr7[2] === 2){
               image(BMilho1, 1045, 295, 110, 110);
              } else if (Tr7[2] === 3){
                  image(BMilho2, 1045, 295, 110, 110);
                } else if (Tr7[2] === 4){
                    image(BMilho3, 1045, 295, 110, 110);
                  }
              }
          // algodao
          if (Tr7[1] === 3) {
            if (Tr7[2] === 2){
                image(BAlgodao1, 1045, 295, 110, 110);
              } else if (Tr7[2] === 3){
                  image(BAlgodao2, 1045, 295, 110, 110);
                } 
                if (Tr7[2] === 4){
                  image(BAlgodao3, 1045, 295, 110, 110);
                }
              }
          // soja
            if (Tr7[1] === 4) {
               if (Tr7[2] === 2){
                  image(BSoja1, 1045, 295, 110, 110);
                } else if (Tr7[2] === 3){
                  image(BSoja2, 1045, 295, 110, 110);
                } else if (Tr7[2] === 4){
                  image(BSoja3, 1045, 295, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco8() {
  if (Tr8[0] === 0) {
    image(grama, 645, 695, 110, 110);
  } else {
    if (Tr8[0] === 1) {
      image(terreno, 645, 695, 110, 110);
    } else if (Tr8[0] === 2) {
       if (Tr8[2] === 1) {
            image(terreno, 645, 695, 110, 110);
          }
        if (Tr8[1] === 1) {
          if (Tr8[2] === 2){
              image(BTrigo1, 645, 695, 110, 110);
            } else if (Tr8[2] === 3){
                image(BTrigo3, 645, 695, 110, 110);
              } else if (Tr8[2] === 4){
                  image(BTrigo4, 645, 695, 110, 110);
                }
              
        // milho
        } else if (Tr8[1] === 2) {
         if (Tr8[2] === 2){
               image(BMilho1, 645, 695, 110, 110);
              } else if (Tr8[2] === 3){
                  image(BMilho2, 645, 695, 110, 110);
                } else if (Tr8[2] === 4){
                    image(BMilho3, 645, 695, 110, 110);
                  }
              }
          // algodao
          if (Tr8[1] === 3) {
            if (Tr8[2] === 2){
                image(BAlgodao1, 645, 695, 110, 110);
              } else if (Tr8[2] === 3){
                  image(BAlgodao2, 645, 695, 110, 110);
                } 
                if (Tr8[2] === 4){
                  image(BAlgodao3, 645, 695, 110, 110);
                }
              }
          // soja
            if (Tr8[1] === 4) {
               if (Tr8[2] === 2){
                  image(BSoja1, 645, 695, 110, 110);
                } else if (Tr8[2] === 3){
                  image(BSoja2, 645, 695, 110, 110);
                } else if (Tr8[2] === 4){
                  image(BSoja3, 645, 695, 110, 110);
                  }
                  }
                }
              }
            }

function Gbloco9() {
  if (Tr9[0] === 0) {
    image(grama, 1045, 695, 110, 110);
  } else {
    if (Tr9[0] === 1) {
      image(terreno, 1045, 695, 110, 110);
    } else if (Tr9[0] === 2) {
       if (Tr9[2] === 1) {
            image(terreno, 1045, 695, 110, 110);
          }
        if (Tr9[1] === 1) {
          if (Tr9[2] === 2){
              image(BTrigo1, 1045, 695, 110, 110);
            } else if (Tr9[2] === 3){
                image(BTrigo3, 1045, 695, 110, 110);
              } else if (Tr9[2] === 4){
                  image(BTrigo4, 1045, 695, 110, 110);
                }
              
        // milho
        } else if (Tr9[1] === 2) {
         if (Tr9[2] === 2){
               image(BMilho1, 1045, 695, 110, 110);
              } else if (Tr9[2] === 3){
                  image(BMilho2, 1045, 695, 110, 110);
                } else if (Tr9[2] === 4){
                    image(BMilho3, 1045, 695, 110, 110);
                  }
              }
          // algodao
          if (Tr9[1] === 3) {
            if (Tr9[2] === 2){
                image(BAlgodao1, 1045, 695, 110, 110);
              } else if (Tr9[2] === 3){
                  image(BAlgodao2, 1045, 695, 110, 110);
                } 
                if (Tr9[2] === 4){
                  image(BAlgodao3, 1045, 695, 110, 110);
                }
              }
          // soja
            if (Tr9[1] === 4) {
               if (Tr9[2] === 2){
                  image(BSoja1, 1045, 695, 110, 110);
                } else if (Tr9[2] === 3){
                  image(BSoja2, 1045, 695, 110, 110);
                } else if (Tr9[2] === 4){
                  image(BSoja3, 1045, 695, 110, 110);
                  }
                  }
                }
              }
            }

function Bbloco1() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr1[2] === 2 && Tr1[5] === 0) {
    Tr1[3] = 1;
    adubo[0] -= 1;
    Tr1[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr1[4] > 0) {
    Tr1[7] = 1;
    Tr1[4] = 0;
    veneno[0] -= 1;
    Tr1[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr1[0] === 0 && Tr1[5] === 0) {
    Tr1[0] = 1;
    Tr1[5] = 1;
  } else {
    if (Tr1[0] === 1 && Tr1[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr1[1] = mouseV;
        Tr1[0] = 2; 
        Tr1[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr1[1] = mouseV;
          Tr1[0] = 2; 
          Tr1[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr1[1] = 3;
          Tr1[0] = 2; 
          Tr1[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr1[1] = 4;
          Tr1[0] = 2; 
          Tr1[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr1[2] === 4 && Tr1[5] === 0) {
      if (Tr1[1] === 1) {
        Tr1[1] = 0;
        trigo[3] += round(random(2,3)) + Tr1[3] + Tr1[6];
      }
      if (Tr1[1] === 2) {
        Tr1[1] = 0;
        milho[3] += round(random(1,2)) + Tr1[3] + Tr1[6];
      }
      if (Tr1[1] === 3) {
        Tr1[1] = 0;
        algodao[3] += round(random(5,10)) + Tr1[3] + Tr1[6];
      }
      if (Tr1[1] === 4) {
        Tr1[1] = 0;
        soja[3] += round(random(2,5)) + Tr1[3] + Tr1[6];
      }
      Tr1[0] = 1; 
      Tr1[5] = 1;
      Tr1[2] = 1;
      Tr1[3] = 0;
    }
  }
}

function Bbloco2() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr2[2] === 2 && Tr2[5] === 0) {
    Tr2[3] = 1;
    adubo[0] -= 1;
    Tr2[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr2[4] > 0) {
    Tr2[7] = 1;
    Tr2[4] = 0;
    veneno[0] -= 1;
    Tr2[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr2[0] === 0 && Tr2[5] === 0) {
    Tr2[0] = 1;
    Tr2[5] = 1;
  } else {
    if (Tr2[0] === 1 && Tr2[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr2[1] = mouseV;
        Tr2[0] = 2; 
        Tr2[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr2[1] = mouseV;
          Tr2[0] = 2; 
          Tr2[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr2[1] = 3;
          Tr2[0] = 2; 
          Tr2[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr2[1] = 4;
          Tr2[0] = 2; 
          Tr2[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr2[2] === 4 && Tr2[5] === 0) {
      if (Tr2[1] === 1) {
        Tr2[1] = 0;
        trigo[3] += round(random(2,3)) + Tr2[3] + Tr2[6];
      }
      if (Tr2[1] === 2) {
        Tr2[1] = 0;
        milho[3] += round(random(1,2)) + Tr2[3] + Tr2[6];
      }
      if (Tr2[1] === 3) {
        Tr2[1] = 0;
        algodao[3] += round(random(5,10)) + Tr2[3] + Tr2[6];
      }
      if (Tr2[1] === 4) {
        Tr2[1] = 0;
        soja[3] += round(random(2,5)) + Tr2[3] + Tr2[6];
      }
      Tr2[0] = 1; 
      Tr2[5] = 1;
      Tr2[2] = 1;
      Tr2[3] = 0;
    }
  }
}

function Bbloco3() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr3[2] === 2 && Tr3[5] === 0) {
    Tr3[3] = 1;
    adubo[0] -= 1;
    Tr3[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr3[4] > 0) {
    Tr3[7] = 1;
    Tr3[4] = 0;
    veneno[0] -= 1;
    Tr3[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr3[0] === 0 && Tr3[5] === 0) {
    Tr3[0] = 1;
    Tr3[5] = 1;
  } else {
    if (Tr3[0] === 1 && Tr3[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr3[1] = mouseV;
        Tr3[0] = 2; 
        Tr3[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr3[1] = mouseV;
          Tr3[0] = 2; 
          Tr3[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr3[1] = 3;
          Tr3[0] = 2; 
          Tr3[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr3[1] = 4;
          Tr3[0] = 2; 
          Tr3[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr3[2] === 4 && Tr3[5] === 0) {
      if (Tr3[1] === 1) {
        Tr3[1] = 0;
        trigo[3] += round(random(2,3)) + Tr3[3] + Tr3[6];
      }
      if (Tr3[1] === 2) {
        Tr3[1] = 0;
        milho[3] += round(random(1,2)) + Tr3[3] + Tr3[6];
      }
      if (Tr3[1] === 3) {
        Tr3[1] = 0;
        algodao[3] += round(random(5,10)) + Tr3[3] + Tr3[6];
      }
      if (Tr3[1] === 4) {
        Tr3[1] = 0;
        soja[3] += round(random(2,5)) + Tr3[3] + Tr3[6];
      }
      Tr3[0] = 1; 
      Tr3[5] = 1;
      Tr3[2] = 1;
      Tr3[3] = 0;
    }
  }
}

function Bbloco4() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr4[2] === 2 && Tr4[5] === 0) {
    Tr4[3] = 1;
    adubo[0] -= 1;
    Tr4[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr4[4] > 0) {
    Tr4[7] = 1;
    Tr4[4] = 0;
    veneno[0] -= 1;
    Tr4[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr4[0] === 0 && Tr4[5] === 0) {
    Tr4[0] = 1;
    Tr4[5] = 1;
  } else {
    if (Tr4[0] === 1 && Tr4[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr4[1] = mouseV;
        Tr4[0] = 2; 
        Tr4[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr4[1] = mouseV;
          Tr4[0] = 2; 
          Tr4[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr4[1] = 3;
          Tr4[0] = 2; 
          Tr4[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr4[1] = 4;
          Tr4[0] = 2; 
          Tr4[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr4[2] === 4 && Tr4[5] === 0) {
      if (Tr4[1] === 1) {
        Tr4[1] = 0;
        trigo[3] += round(random(2,3)) + Tr4[3] + Tr4[6];
      }
      if (Tr4[1] === 2) {
        Tr4[1] = 0;
        milho[3] += round(random(1,2)) + Tr4[3] + Tr4[6];
      }
      if (Tr4[1] === 3) {
        Tr4[1] = 0;
        algodao[3] += round(random(5,10)) + Tr4[3] + Tr4[6];
      }
      if (Tr4[1] === 4) {
        Tr4[1] = 0;
        soja[3] += round(random(2,5)) + Tr4[3] + Tr4[6];
      }
      Tr4[0] = 1; 
      Tr4[5] = 1;
      Tr4[2] = 1;
      Tr4[3] = 0;
    }
  }
}

function Bbloco5() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr5[2] === 2 && Tr5[5] === 0) {
    Tr5[3] = 1;
    adubo[0] -= 1;
    Tr5[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr5[4] > 0) {
    Tr5[7] = 1;
    Tr5[4] = 0;
    veneno[0] -= 1;
    Tr5[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr5[0] === 0 && Tr5[5] === 0) {
    Tr5[0] = 1;
    Tr5[5] = 1;
  } else {
    if (Tr5[0] === 1 && Tr5[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr5[1] = mouseV;
        Tr5[0] = 2; 
        Tr5[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr5[1] = mouseV;
          Tr5[0] = 2; 
          Tr5[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr5[1] = 3;
          Tr5[0] = 2; 
          Tr5[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr5[1] = 4;
          Tr5[0] = 2; 
          Tr5[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr5[2] === 4 && Tr5[5] === 0) {
      if (Tr5[1] === 1) {
        Tr5[1] = 0;
        trigo[3] += round(random(2,3)) + Tr5[3] + Tr5[6];
      }
      if (Tr5[1] === 2) {
        Tr5[1] = 0;
        milho[3] += round(random(1,2)) + Tr5[3] + Tr5[6];
      }
      if (Tr5[1] === 3) {
        Tr5[1] = 0;
        algodao[3] += round(random(5,10)) + Tr5[3] + Tr5[6];
      }
      if (Tr5[1] === 4) {
        Tr5[1] = 0;
        soja[3] += round(random(2,5)) + Tr5[3] + Tr5[6];
      }
      Tr5[0] = 1; 
      Tr5[5] = 1;
      Tr5[2] = 1;
      Tr5[3] = 0;
    }
  }
}

function Bbloco6() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr6[2] === 2 && Tr6[5] === 0) {
    Tr6[3] = 1;
    adubo[0] -= 1;
    Tr6[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr6[4] > 0) {
    Tr6[7] = 1;
    veneno[0] -= 1;
    Tr6[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr6[0] === 0 && Tr6[5] === 0) {
    Tr6[0] = 1;
    Tr6[5] = 1;
  } else {
    if (Tr6[0] === 1 && Tr6[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr6[1] = mouseV;
        Tr6[0] = 2; 
        Tr6[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr6[1] = mouseV;
          Tr6[0] = 2; 
          Tr6[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr6[1] = 3;
          Tr6[0] = 2; 
          Tr6[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr6[1] = 4;
          Tr6[0] = 2; 
          Tr6[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr6[2] === 4 && Tr6[5] === 0) {
      if (Tr6[1] === 1) {
        Tr6[1] = 0;
        trigo[3] += round(random(2,3)) + Tr6[3] + Tr6[6];
      }
      if (Tr6[1] === 2) {
        Tr6[1] = 0;
        milho[3] += round(random(1,2)) + Tr6[3] + Tr6[6];
      }
      if (Tr6[1] === 3) {
        Tr6[1] = 0;
        algodao[3] += round(random(5,10)) + Tr6[3] + Tr6[6];
      }
      if (Tr6[1] === 4) {
        Tr6[1] = 0;
        soja[3] += round(random(2,5)) + Tr6[3] + Tr6[6];
      }
      Tr6[0] = 1; 
      Tr6[5] = 1;
      Tr6[2] = 1;
      Tr6[3] = 0;
    }
  }
}

function Bbloco7() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr7[2] === 2 && Tr7[5] === 0) {
    Tr7[3] = 1;
    adubo[0] -= 1;
    Tr7[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr7[4] > 0) {
    Tr7[7] = 1;
    Tr7[4] = 0;
    veneno[0] -= 1;
    Tr7[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr7[0] === 0 && Tr7[5] === 0) {
    Tr7[0] = 1;
    Tr7[5] = 1;
  } else {
    if (Tr7[0] === 1 && Tr7[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr7[1] = mouseV;
        Tr7[0] = 2; 
        Tr7[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr7[1] = mouseV;
          Tr7[0] = 2; 
          Tr7[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr7[1] = 3;
          Tr7[0] = 2; 
          Tr7[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr7[1] = 4;
          Tr7[0] = 2; 
          Tr7[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr7[2] === 4 && Tr7[5] === 0) {
      if (Tr7[1] === 1) {
        Tr7[1] = 0;
        trigo[3] += round(random(2,3)) + Tr7[3] + Tr7[6];
      }
      if (Tr7[1] === 2) {
        Tr7[1] = 0;
        milho[3] += round(random(1,2)) + Tr7[3] + Tr7[6];
      }
      if (Tr7[1] === 3) {
        Tr7[1] = 0;
        algodao[3] += round(random(5,10)) + Tr7[3] + Tr7[6];
      }
      if (Tr7[1] === 4) {
        Tr7[1] = 0;
        soja[3] += round(random(2,5)) + Tr7[3] + Tr7[6];
      }
      Tr7[0] = 1; 
      Tr7[5] = 1;
      Tr7[2] = 1;
      Tr7[3] = 0;
    }
  }
}

function Bbloco8() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr8[2] === 2 && Tr8[5] === 0) {
    Tr8[3] = 1;
    adubo[0] -= 1;
    Tr8[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr8[4] > 0) {
    Tr8[7] = 1;
    Tr8[4] = 0;
    veneno[0] -= 1;
    Tr8[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr8[0] === 0 && Tr8[5] === 0) {
    Tr8[0] = 1;
    Tr8[5] = 1;
  } else {
    if (Tr8[0] === 1 && Tr8[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr8[1] = mouseV;
        Tr8[0] = 2; 
        Tr8[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr8[1] = mouseV;
          Tr8[0] = 2; 
          Tr8[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr8[1] = 3;
          Tr8[0] = 2; 
          Tr8[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr8[1] = 4;
          Tr8[0] = 2; 
          Tr8[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr8[2] === 4 && Tr8[5] === 0) {
      if (Tr8[1] === 1) {
        Tr8[1] = 0;
        trigo[3] += round(random(2,3)) + Tr8[3] + Tr8[6];
      }
      if (Tr8[1] === 2) {
        Tr8[1] = 0;
        milho[3] += round(random(1,2)) + Tr8[3] + Tr8[6];
      }
      if (Tr8[1] === 3) {
        Tr8[1] = 0;
        algodao[3] += round(random(5,10)) + Tr8[3] + Tr8[6];
      }
      if (Tr8[1] === 4) {
        Tr8[1] = 0;
        soja[3] += round(random(2,5)) + Tr8[3] + Tr8[6];
      }
      Tr8[0] = 1; 
      Tr8[5] = 1;
      Tr8[2] = 1;
      Tr8[3] = 0;
    }
  }
}

function Bbloco9() {
  // adubo
  if (mouseV === 5 && adubo[0] > 0 && Tr9[2] === 2 && Tr9[5] === 0) {
    Tr9[3] = 1;
    adubo[0] -= 1;
    Tr9[5] = 1;
    contaminacao += 30;
  }
  if(mouseV === 6 && veneno[0] > 0 && Tr9[4] > 0) {
    Tr9[7] = 1;
    veneno[0] -= 1;
    Tr9[5] = 1;
    contaminacao += 50;
  }
  
  if (Tr9[0] === 0 && Tr9[5] === 0) {
    Tr9[0] = 1;
    Tr9[5] = 1;
  } else {
    if (Tr9[0] === 1 && Tr9[5] === 0 && mouseV > 0) {
      if (mouseV === 1 && trigo[0] > 0) {
        trigo[0] -= 1;
        Tr9[1] = mouseV;
        Tr9[0] = 2; 
        Tr9[5] = 1;
      } else {
        if (mouseV === 2 && milho[0] > 0) {
          milho[0] -= 1;
          Tr9[1] = mouseV;
          Tr9[0] = 2; 
          Tr9[5] = 1;
        }
        if (mouseV === 3 && algodao[0] > 0) {
          algodao[0] -= 1;
          Tr9[1] = 3;
          Tr9[0] = 2; 
          Tr9[5] = 1;
        }
        if (mouseV === 4 && soja[0] > 0) {
          soja[0] -= 1;
          Tr9[1] = 4;
          Tr9[0] = 2; 
          Tr9[5] = 1;
        }  
      }
    }
    
    // colheita
    if (Tr9[2] === 4 && Tr9[5] === 0) {
      if (Tr9[1] === 1) {
        Tr9[1] = 0;
        trigo[3] += round(random(2,3)) + Tr9[3] + Tr9[6];
      }
      if (Tr9[1] === 2) {
        Tr9[1] = 0;
        milho[3] += round(random(1,2)) + Tr9[3] + Tr9[6];
      }
      if (Tr9[1] === 3) {
        Tr9[1] = 0;
        algodao[3] += round(random(5,10)) + Tr9[3] + Tr9[6];
      }
      if (Tr9[1] === 4) {
        Tr9[1] = 0;
        soja[3] += round(random(2,5)) + Tr9[3] + Tr9[6];
      }
      Tr9[0] = 1; 
      Tr9[5] = 1;
      Tr9[2] = 1;
      Tr9[3] = 0;
    }
  }
}

function Ltrigo() {
  if (moeda >= trigo[2]) {
    moeda -= trigo[2];
    trigo[0] += 1;
    mouseV = 1;
  }
}

function Lmilho() {
  if (moeda >= milho[2]) {
    moeda -= milho[2];
    milho[0] += 1;
    mouseV = 2;
  }
}

function Lalgodao() {
  if (moeda >= algodao[2]) {
    moeda -= algodao[2];
    algodao[0] += 1;
    mouseV = 3;
  }
}

function Lsoja() {
  if (moeda >= soja[2]) {
    moeda -= soja[2];
    soja[0] += 1;
    mouseV = 4;
  }
}

function Ladubo() {
  if (moeda >= adubo[1]) {
    moeda -= adubo[1];
    adubo[0] += 1;
    mouseV = 5;
  }
}

function Lveneno() {
  if (moeda >= veneno[1]) {
    moeda -= veneno[1];
    veneno[0] += 1;
    mouseV = 6;
  }
}

function Lterra() {
  if (Tr8[8] === 1) {
  if (moeda >= Tr9[8]) {
    moeda -= Tr9[8];
    Tr9[8] = 1;
  }
  } else if (Tr7[8] === 1) {
  if (moeda >= Tr8[8]) {
    moeda -= Tr8[8];
    Tr8[8] = 1;
  }
  } else if (Tr6[8] === 1) {
  if (moeda >= Tr7[8]) {
    moeda -= Tr7[8];
    Tr7[8] = 1;
  }
  } else if (Tr5[8] === 1) {
  if (moeda >= Tr6[8]) {
    moeda -= Tr6[8];
    Tr6[8] = 1;
  }
  } else if (Tr4[8] === 1) {
  if (moeda >= Tr5[8]) {
    moeda -= Tr5[8];
    Tr5[8] = 1;
  }
  } else if (Tr3[8] === 1) {
  if (moeda >= Tr4[8]) {
    moeda -= Tr4[8];
    Tr4[8] = 1;
  }
  } else if (Tr2[8] === 1) {
  if (moeda >= Tr3[8]) {
    moeda -= Tr3[8];
    Tr3[8] = 1;
  }
  } else {
  if (moeda >= Tr2[8]) {
    moeda -= Tr2[8];
    Tr2[8] = 1;
  }
  }
}

function Jtrigo() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Semente de Trigo", 500, 630);
  textSize(18);
  text("Preço: " + trigo[2] + "$", 500, 650);
  text("Comprados:" + trigo[0] , 500, 670);
  text("Valor de colheita:", 500, 690);
  text("2 a 3 trigos", 500, 710);
  text(trigo[1] + "$ por trigo", 500, 730);
  text("descrição:", 500, 750);
  textSize(17);
  text("Pode ser usado para plantar trigo, possui baixo custo, para um rendimento solido, pouco afetado por aumentos e quedas de preços", 402, 758, 195);
}

function Jmilho() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Semente de Milho", 500, 630);
  textSize(18);
  text("Preço: " + milho[2] + "$", 500, 650);
  text("Comprados:" + milho[0] , 500, 670);
  text("Valor de colheita:", 500, 690);
  text("1 a 2 milhos", 500, 710);
  text(milho[1] + "$ por milho", 500, 730);
  text("descrição:", 500, 750);
  textSize(17);
  text("Pode ser usado para plantar milho, produz menas quantidade, porem pussui maior valor por milho, preço e rendimento variam mais", 402, 758, 195);
}

function Jalgodao() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Semente de algodão", 400, 610, 195);
  textSize(18);
  text("Preço: " + algodao[2] + "$", 500, 680);
  text("Comprados:" + algodao[0] , 500, 700);
  text("Valor de colheita:", 500, 720);
  text("5 a 10 algodões", 500, 740);
  text(algodao[1] + "$ por algodão", 500, 760);
  text("descrição:", 500, 780);
  textSize(15);
  text("Pode ser usado para plantar algodão, vem em grandes quantidades, mas possui um preço menor por cada uma delas, mudanças de preços são pequenas", 402, 788, 195);
}

function Jsoja() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Semente de Soja", 500, 630);
  textSize(18);
  text("Preço: " + soja[2] + "$", 500, 650);
  text("Comprados:" + soja[0] , 500, 670);
  text("Valor de colheita:", 500, 690);
  text("2 a 5 sojas", 500, 710);
  text(soja[1] + "$ por soja", 500, 730);
  text("descrição:", 500, 750);
  textSize(17);
  text("Pode ser usado para plantar soja, possui um risco maior, mas pode render muito, mudanças de preço são mais notaveis", 402, 758, 195);
}

function Jadubo() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Fertilizante", 500, 630);
  textSize(18);
  text("Preço: " + adubo[1] + "$", 500, 650);
  text("Comprados:" + adubo[0] , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Pode ser usado para fertilizar o solo, plantações com o solo fertilizado rendem +1 da planta e crescem um dia mais rapido, pode ser aplicado no dia seguinte ao inicio do plantio", 402, 698, 195);
}

function Jveneno() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Controlador de Pragas", 400, 610, 195);
  textSize(18);
  text("Preço: " + veneno[1] + "$", 500, 680);
  text("Comprados:" + veneno[0] , 500, 700);
  text("descrição:", 500, 720);
  textSize(17);
  text("Pode ser usado eliminar pragas e plantas indesejadas das plantações, envitando perca do plantio ou redução de da produção, deve ser aplicado assim que notar a praga", 402, 728, 195);
}

function Jterra() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  text("Novo tereno", 400, 610, 195);
  textSize(18);
  if(Tr9[8] === 1) {
  text("Maximo", 500, 650);
  } else if (Tr8[8] === 1) {
  text("Preço: " + Tr9[1] + "$", 500, 650);
  text("terrenos atuais: 8" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr7[8] === 1) {
  text("Preço: " + Tr8[1] + "$", 500, 650);
  text("terrenos atuais: 7" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr6[8] === 1) {
  text("Preço: " + Tr7[1] + "$", 500, 650);
  text("terrenos atuais: 6"  , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr5[8] === 1) {
  text("Preço: " + Tr6[1] + "$", 500, 650);
  text("terrenos atuais: 5" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr4[8] === 1) {
  text("Preço: " + Tr5[1] + "$", 500, 650);
  text("terrenos atuais: 4" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr3[8] === 1) {
  text("Preço: " + Tr4[1] + "$", 500, 650);
  text("terrenos atuais: 3" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else if (Tr2[8] === 1) {
  text("Preço: " + Tr3[1] + "$", 500, 650);
  text("terrenos atuais: 2" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  } else {
  text("Preço: " + Tr2[1] + "$", 500, 650);
  text("terrenos atuais: 1" , 500, 670);
  text("descrição:", 500, 690);
  textSize(17);
  text("Um novo terreno para plantio", 402, 698, 195);
  }
  } 

function Jbloco1() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr1[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr1[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr1[0] === 2) {
    if(Tr1[1] === 1) {
      if (Tr1[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr1[2]), 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr1[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr1[1] === 2) {
      if (Tr1[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr1[2]), 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr1[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr1[1] === 3) {
        if (Tr1[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr1[2]), 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr1[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr1[1] === 4) {
      if (Tr1[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr1[2]), 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr1[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr1[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr1[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
}

function Jbloco2() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr2[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr2[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr2[0] === 2) {
    if(Tr2[1] === 1) {
      if (Tr2[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr2[2]), 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr2[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr2[1] === 2) {
      if (Tr2[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr2[2]), 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr2[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr2[1] === 3) {
        if (Tr2[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr2[2]), 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr2[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr2[1] === 4) {
      if (Tr2[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr2[2]), 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr2[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr2[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr2[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
}

function Jbloco3() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr3[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr3[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr3[0] === 2) {
    if(Tr3[1] === 1) {
      if (Tr3[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr3[2]), 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr3[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr3[1] === 2) {
      if (Tr3[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr3[2]), 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr3[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr3[1] === 3) {
        if (Tr3[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr3[2]), 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr3[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr3[1] === 4) {
      if (Tr3[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr3[2]), 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr3[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr3[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr3[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
  
}

function Jbloco4() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr4[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr4[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr4[0] === 2) {
    if(Tr4[1] === 1) {
      if (Tr4[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr4[2]), 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr4[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr4[1] === 2) {
      if (Tr4[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr4[2]), 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr4[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr4[1] === 3) {
        if (Tr4[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr4[2]), 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr4[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr4[1] === 4) {
      if (Tr4[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr4[2]), 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr4[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr4[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr4[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
}

function Jbloco5() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr5[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr5[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr5[0] === 2) {
    if(Tr5[1] === 1) {
      if (Tr5[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr5[2]), 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr5[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr5[1] === 2) {
      if (Tr5[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr5[2]), 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr5[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr5[1] === 3) {
        if (Tr5[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr5[2]), 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr5[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr5[1] === 4) {
      if (Tr5[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr5[2]), 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr5[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr5[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr5[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
}

function Jbloco6() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr6[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr6[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr6[0] === 2) {
    if(Tr6[1] === 1) {
      if (Tr6[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr6[2]), 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr6[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr6[1] === 2) {
      if (Tr6[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr6[2]), 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr6[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr6[1] === 3) {
        if (Tr6[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr6[2]), 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr6[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr6[1] === 4) {
      if (Tr6[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr6[2]), 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr6[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr6[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr6[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
}

function Jbloco7() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr7[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr7[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr7[0] === 2) {
    if(Tr7[1] === 1) {
      if (Tr7[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr7[2]), 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr7[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr7[1] === 2) {
      if (Tr7[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr7[2]), 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr7[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr7[1] === 3) {
        if (Tr7[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr7[2]), 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr7[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr7[1] === 4) {
      if (Tr7[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr7[2]), 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr7[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr7[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr7[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
  
  
}

function Jbloco8() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr8[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr8[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr8[0] === 2) {
    if(Tr8[1] === 1) {
      if (Tr8[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr8[2]), 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr8[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr8[1] === 2) {
      if (Tr8[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr8[2]), 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr8[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr8[1] === 3) {
        if (Tr8[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr8[2]), 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr8[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr8[1] === 4) {
      if (Tr8[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr8[2]), 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr8[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr8[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr8[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
}

function Jbloco9() {
  fill("#C47C62");
  rect(400, 600, 200, 300);
  textAlign(CENTER);
  fill("black");
  textSize(23);
  
  if(Tr9[0] === 0) {
    text("Terreno Vazio", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno vazio, tem que arar primeiro para poder plantar algo aqui", 402, 658, 195);
  }
  
  if(Tr9[0] === 1) {
    text("Terreno Arado", 500, 630);
    textSize(18); 
    text("descrição:", 500, 650);
    textSize(18);
    text("Um terreno arado, pronto para começar a plantar", 402, 658, 195);
  }
  
  if(Tr9[0] === 2) {
    if(Tr9[1] === 1) {
      if (Tr9[4] === 0) {
      text("Plantação de Trigo", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr9[2]), 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("3 a 4 trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if((Tr9[2] === 4) === false) {
        text("Uma plantação de trigo, gera trigo ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de trigo, gera trigo ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      text("! Plantação de Trigo !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " trigos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " trigos", 500, 710);
      }
      text(trigo[1] + "$ por trigo", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de trigo com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    }
    
    if(Tr9[1] === 2) {
      if (Tr9[4] === 0) {
      text("Plantação de Milho", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr9[2]), 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("1 a 2 milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 milhos", 500, 710);
      }
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr9[2] < 4) {
        text("Uma milharal, gera trigo ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Uma milharal, gera trigo ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Milho !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650); 
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " milhos", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " milhos", 500, 710);
      } 
      text(milho[1] + "$ por milho", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de milho com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
    
    if(Tr9[1] === 3) {
        if (Tr9[4] === 0) {
      textSize(19);
      text("Plantação de Algodão", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr9[2]), 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("5 a 10 algodão", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr9[2] < 4) {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, ainda não esta pronta", 402, 758, 195);
      } else {
        text("Uma plantação de algodão, gera muito algodao ao ser colhida, já pode ser colhida", 402, 758, 195);
      }
    } else {
      textSize(19);
      text("! Plantação de Algodão !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " algodões", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " algodões", 500, 710);
      }
      text(algodao[1] + "$ por algodão", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Uma plantação de algodão com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195); 
    }
    }
    
    if(Tr9[1] === 4) {
      if (Tr9[4] === 0) {
      text("Plantação de Soja", 500, 630);
      textSize(18);  
      text("Dias até a colheita:" + (4 - Tr9[2]), 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 5 sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Renda da colheita:", 500, 690);
        text("2 a 3 sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      if(Tr9[2] < 4) {
        text("Um plantio de soja, gera soja ao ser colhido, ainda não esta totalmente crescido", 402, 758, 195);
      } else {
        text("Um plantio de soja, gera soja ao ser colhido, já pode ser colhido", 402, 758, 195);
      }
    } else {
      text("! Plantação de Soja !", 500, 630);
      textSize(18);  
      text("Possui pragas", 500, 650);
      if(Tr9[3] === 0) {
        text("Sem fertilizante", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " sojas", 500, 710);
      } else {
        text("Fertilizado", 500, 670);
        text("Perda atual:", 500, 690);
        text(Tr9[4] + " sojas", 500, 710);
      }
      text(soja[1] + "$ por soja", 500, 730);
      text("descrição:", 500, 750);
      textSize(17);
      text("Um plantio de soja com pragas, Não crescerá até remover as pragas, use o controlador de pragas", 402, 758, 195);
    }
    } 
  }
}

function ajustarTela() {

  const escalaX = windowWidth / LARGURA_BASE;
  const escalaY = windowHeight / ALTURA_BASE;

  escala = min(escalaX, escalaY);

  let canvas = document.querySelector("canvas");

  canvas.style.width = (LARGURA_BASE * escala) + "px";

  canvas.style.height = (ALTURA_BASE * escala) + "px";
}

function windowResized() {
  ajustarTela();
}

function Tutorial() {
  if (tutorial === 1){
  fill("#00000083");
  rect(0, 0, 1400, 900);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Nota do Criador", 700, 220);
  textSize(30);
  text("Eu Julio César Maricato desenvolvi esse jogo para o projeto agrinho, ele é uma mistura do genero Tycoon e aqueles classicos simuladores de fazenda, ele foi desenvolvido inteiramente por mim, des da arte a cada linha de código, e espero que gostem do meu jogo", 450, 250, 500);
  } else if (tutorial === 2) {
  fill("#00000083");
  rect(0, 0, 1400, 900);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Introdução", 700, 220);
  textSize(30);
  text("você recentemente adquiriu uma dívida muito grande, por isso acabou perdendo sua casa e bens, ficando apenas com um pequeno terreno que você nem lembrava que tinha, agora seu objetivo é restabelecer sua vida com esse pequeno pedaço de terra, então esse é um  pequeno tutorial para seguir sua vida rural.", 450, 250, 500);
  } else if (tutorial === 3) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 33);
  rect(0, 73, 1400, 827);
  rect(0, 33, 65, 40);
  rect(331, 33, 1069, 40);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Dinheiro", 700, 220);
  textSize(30);
  text("Você manteve 100 reais com você, esse dinheiro pode ser usado para comprar sementes de plantas para cultivar, por algum motivo estranho, essas plantas cresces em apenas 4 dias, o que é perfeito para alguem que precisa urgentemente de mais dinheiro", 450, 250, 500);
  } else if (tutorial === 4) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 495);
  rect(0, 605, 1400, 295);
  rect(0, 495, 845, 110);
  rect(955, 495, 445, 110);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Terrenos", 400, 220);
  textSize(30);
  text("Esse é seu terreno, como pode ver, está cheio de mato, então primeiro é necessário limpar o terreno para poder plantar, click nele para arar, lembre que você pode interagir com um mesmo terreno uma vez por dia.", 150, 250, 500);
  } else if (tutorial === 5) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 50);
  rect(0, 150, 1400, 750);
  rect(0, 50, 1100, 100);
  rect(1300, 50, 200, 100);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Passando o dia", 400, 220);
  textSize(30);
  text("Agora que você arou o terreno, é hora de descançar um pouco, para isso, é possivel passar o dia, quando passar o dia, você vai gastar um pouco com despesas, vender todos os produtos que colher, suas plantações vão crescer, é imporante dizer que suas despesas aumentam todo mês", 150, 250, 500);
  } else if (tutorial === 6 && pasdia === 0) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 225);
  rect(0, 345, 1400, 555);
  rect(0, 225, 55, 120);
  rect(162, 225, 1238, 120);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Plantando", 700, 220);
  textSize(30);
  text("Agora em outro dia e com o terreno preparado, ja podemos plantar, no começo, escolha uma semente que queira plantar, lembre que você precisa guarrdar dinheiro para suas despesas, então vamos começar com o trigo, click para comprar, em seguida interaja com seu terreno para plantar", 150, 250, 500);
  } else if (tutorial === 7) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 495);
  rect(0, 605, 1400, 295);
  rect(0, 495, 845, 110);
  rect(955, 495, 445, 110);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Plantando", 400, 220);
  textSize(30);
  text("Agora em outro dia e com o terreno preparado, ja podemos plantar, no começo, escolha uma semente que queira plantar, lembre que você precisa guarrdar dinheiro para suas despesas, então vamos começar com o trigo, click para comprar, em seguida interaja com seu terreno para plantar", 150, 250, 500);
  } else if (tutorial === 8) {
  strokeWeight(0);
  fill("#00000083");
  rect(0, 0, 1400, 350);
  rect(0, 750, 1400, 150);
  rect(0, 350, 1350, 400);
  rect(1370, 350, 40, 400);
  textAlign(CENTER);
  fill("#ffffff");
  textSize(40);
  text("Tutorial", 400, 220);
  textSize(30);
  text("Agora vou explicar mais algumas coisas, essa barra ao lado é o quão contaminado o solo está, não deixe ela chegar no topo, se não o governo vai te dar uma bela multa, alem disso você tem outro grande inimigo, o aumento e queda dos valores, toda semana os preos aumentam ou diminuem, então é sempre bom ficar esperto, e por ultimo, as pragas, elas podem aparecer nas suas plantações, certifique-se de verificar se elas invadiram sua lavoura antes que elas a destruam", 150, 250, 700);
  }
}


// rect(1350, 350, 20, 400);