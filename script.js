/* VARIABLES */
let canvas, x, y, player, floor, platforms, tokens, arrowSign, family, background1;
let obstacle1, obstacle2, obstacle3, obstacle4, obstacle5, obstacle6;
let font, playerImg, signImg, familyImg, backgroundImg;
let score = 0;
let timer = 60, timerDifficulty = 60;

/* PRELOAD LOADS FILES */
function preload(){
  font = loadFont("assets/slkscre.ttf");
  playerImg = loadImage("assets/playerUglyDuckling_none.png");
  signImg = loadImage("assets/arrowSign.png");
  familyImg = loadImage("assets/familyDucks.png");
  backgroundImg = loadImage("assets/gameJamBackground.png");
}

/* SETUP RUNS ONCE */
function setup() {
  textFont(font);
  canvas = createCanvas(400,400);
  x = (windowWidth - width) / 2;
  y = (windowHeight - height) / 2;
  canvas.position(x, y);
  world.gravity.y = 9;


  //makes the play screen
  playScreen();

}

/* DRAW LOOP REPEATS */
function draw() {
  backgroundImg.resize = 1/2;
  background(backgroundImg);

  //score and timer
  fill(0);
  textAlign(LEFT);
  textSize(20);
  text('Confidence Level = ' + score, 10, 25);
  timer -= 1/60;
  text('Timer: ' + round(timer), 10, 50);

  if (timer <= 0) {
    reset();
  }

  //moves player
  if (kb.presses("up")) {
    player.vel.y = -6;
  }

  if (kb.pressing("left")) {
    player.vel.x = -3;
  } else if (kb.pressing("right")) {
    player.vel.x = 3;
  } else {
    player.vel.x = 0;
  }

  //makes limits on screen so player can't run off
  if (player.x < 20) {
    player.x = 20;
  }

  if (player.x > 3000) {
    player.x = 3000;
  }

  if (player.y < 20){
    player.y = 20;
  }

  //moves obstacles
  if (obstacle1.y < 20) {
    obstacle1.vel.y = random(5,7);
  } else if (obstacle1.y > 360) {
    obstacle1.vel.y = random(-6,-4);
  }
  if (obstacle2.y < 20) {
    obstacle2.vel.y = random(5,7);
  } else if (obstacle2.y > 360) {
    obstacle2.vel.y = random(-6,-4);
  }
  if (obstacle3.y < 20) {
    obstacle3.vel.y = random(5,7);
  } else if (obstacle3.y > 360) {
    obstacle3.vel.y = random(-6,-4);
  }
  if (obstacle4.y < 20) {
    obstacle4.vel.y = random(5,7);
  } else if (obstacle4.y > 360) {
    obstacle4.vel.y = random(-6,-4);
  }
  if (obstacle5.y < 20) {
    obstacle5.vel.y = random(5,7);
  } else if (obstacle5.y > 160) {
    obstacle5.vel.y = random(-6,-4);
  }
  if (obstacle6.x < 1125) {
    obstacle6.vel.x = random(5,7);
  } else if (obstacle6.x > 1375) {
    obstacle6.vel.x = random(-6,-4);
  }

  //if it touches obstacles, then subtract a point
  if (player.collides(obstacle1)) {
    score -= 1;
  }else if (player.collides(obstacle2)) {
    score -= 1;
  }else if (player.collides(obstacle3)) {
    score -= 1;
  }else if (player.collides(obstacle4)) {
    score -= 1;
  }else if (player.collides(obstacle5)) {
    score -= 1;
  }else if (player.collides(obstacle6)) {
    score -= 1;
  }

  //Collect 8 coins and win
  if (player.x >= 2300 && score >= 0) {
    youWin();
  } else if (score < 0) {
    reset();
  }

  //Set camera to follow player
  camera.x = player.x + 100;
  floor.x = camera.x; 
}

/* FUNCTIONS */
function playScreen() {

  //makes arrow sign at the end
  arrowSign = new Sprite(signImg, 2100, 340, 51, 61, 'n');
  family = new Sprite(familyImg, 2300, 260, 200, 200, 'n');

  //makes player
  player = new Sprite(playerImg, 50, 250, 52, 62);
  player.color = 'white';
  player.rotationLock = true;
  player.vel.x = 0;
  player.vel.y = 0;

  //makes floor
  noStroke();
  floor = new Sprite (150, 380, 600, 40, "s");
  floor.color = 'green';
  floor.friction = 0;

  //make obstacles
  obstacle1 = new Sprite(500, 19, 80, 50, 'k');
  obstacle1.friction = 0;
  obstacle1.text = "You're\nUgly";
  obstacle1.color = "#E85D75";
  obstacle2 = new Sprite(715, 19, 80, 50, 'k');
  obstacle2.friction = 0;
  obstacle2.text = "I Hate\nYou";
  obstacle2.color = "#E85D75";
  obstacle3 = new Sprite(845, 19, 80, 50, 'k');
  obstacle3.friction = 0;
  obstacle3.text = "You're\nWeird";
  obstacle3.color = "#E85D75";
  obstacle4 = new Sprite(1550, 19, 120, 50, 'k');
  obstacle4.friction = 0;
  obstacle4.text = "You don't\nbelong";
  obstacle4.color = "#E85D75";
  obstacle5 = new Sprite(1250, 161, 100, 50, 'k');
  obstacle5.friction = 0;
  obstacle5.text = "I Don't\nLike You";
  obstacle5.color = "#E85D75";
  obstacle6 = new Sprite(1124, 320, 80, 50, 'k');
  obstacle6.friction = 0;
  obstacle6.text = "You're\nso odd";
  obstacle6.color = "#E85D75";

  //make platforms group
  platforms = new Group();
  platforms.color = 'green';
  platforms.collider = 's';
  platforms.friction = 0;

  //make tokens group
  tokens = new Group();
  tokens.color = 'yellow';
  tokens.collider = 'k';
  textSize(20);
  textAlign(CENTER);
  tokens.text = "C";

  //if the player overlaps with a coin, then it collects the coin and runs the collect function
  player.overlaps(tokens, collect);
  timer = timerDifficulty;
  platforms.removeAll();
  tokens.removeAll();

  //move player to start position
  player.x = 50;

  //makes platforms
  new platforms.Sprite(110, 280, 50, 20);
  new platforms.Sprite(200, 200, 50, 20);
  new platforms.Sprite(300, 130, 10, 300);
  new platforms.Sprite(380, 250, 10, 300);
  new platforms.Sprite(650, 340, 50, 40);
  new platforms.Sprite(780, 290, 50, 140);
  new platforms.Sprite(910, 240, 50, 240);
  new platforms.Sprite(1250, 200, 300, 20);
  new platforms.Sprite(1700, 250, 10, 300);
  new platforms.Sprite(1780, 130, 10, 300);
  new platforms.Sprite(1860, 250, 10, 300);
  new platforms.Sprite(1940, 130, 10, 300);

  //makes tokens
  new tokens.Sprite(110, 240, 30);
  new tokens.Sprite(200, 160, 30);
  new tokens.Sprite(445, 340, 30);
  new tokens.Sprite(980, 180, 30);
  new tokens.Sprite(980, 300, 30);
  new tokens.Sprite(1375, 160, 30);
  new tokens.Sprite(1200, 240, 30);
  new tokens.Sprite(1300, 240, 30);
  new tokens.Sprite(1550, 200, 30);
  
}

function reset() {
  score = 0;
  timer = timerDifficulty;

  //makes arrow sign at the end
  arrowSign.pos = {x: 2100, y: 340};
  family.pos = {x: 2300, y: 260};

  //makes player
  player.pos = {x: 50, y: 250};
  player.color = 'white';
  player.rotationLock = true;
  player.vel.x = 0;
  player.vel.y = 0;

  //makes floor
  noStroke();
  floor.pos = {x: 150, y: 380};
  floor.color = 'green';
  floor.friction = 0;

  //make obstacles
  obstacle1.pos = {x: 500, y: 19};
  obstacle1.friction = 0;
  obstacle1.text = "You're\nUgly";
  obstacle1.color = "#E85D75";
  obstacle2.pos = {x: 715, y: 19};
  obstacle2.friction = 0;
  obstacle2.text = "I Hate\nYou";
  obstacle2.color = "#E85D75";
  obstacle3.pos = {x: 845, y: 19};
  obstacle3.friction = 0;
  obstacle3.text = "You're\nWeird";
  obstacle3.color = "#E85D75";
  obstacle4.pos = {x: 1550, y: 19};
  obstacle4.friction = 0;
  obstacle4.text = "You don't\nbelong";
  obstacle4.color = "#E85D75";
  obstacle5.pos = {x: 1250, y: 161};
  obstacle5.friction = 0;
  obstacle5.text = "I Don't\nLike You";
  obstacle5.color = "#E85D75";
  obstacle6.pos = {x: 1124, y: 320};
  obstacle6.friction = 0;
  obstacle6.text = "You're\nso odd";
  obstacle6.color = "#E85D75";

  //if the player overlaps with a coin, then it collects the coin and runs the collect function
  player.overlaps(tokens, collect);
  timer = timerDifficulty;
  platforms.removeAll();
  tokens.removeAll();

  //move player to start position
  player.x = 50;

  //makes platforms
  new platforms.Sprite(110, 280, 50, 20);
  new platforms.Sprite(200, 200, 50, 20);
  new platforms.Sprite(300, 130, 10, 300);
  new platforms.Sprite(380, 250, 10, 300);
  new platforms.Sprite(650, 340, 50, 40);
  new platforms.Sprite(780, 290, 50, 140);
  new platforms.Sprite(910, 240, 50, 240);
  new platforms.Sprite(1250, 200, 300, 20);
  new platforms.Sprite(1700, 250, 10, 300);
  new platforms.Sprite(1780, 130, 10, 300);
  new platforms.Sprite(1860, 250, 10, 300);
  new platforms.Sprite(1940, 130, 10, 300);

  //makes tokens
  new tokens.Sprite(110, 240, 30);
  new tokens.Sprite(200, 160, 30);
  new tokens.Sprite(445, 340, 30);
  new tokens.Sprite(980, 180, 30);
  new tokens.Sprite(980, 300, 30);
  new tokens.Sprite(1375, 160, 30);
  new tokens.Sprite(1200, 240, 30);
  new tokens.Sprite(1300, 240, 30);
  new tokens.Sprite(1550, 200, 30);

  
}

//removes token when overlapped
function collect(player, token) {
  token.remove();
  score = score + 1;
}

function youWin() {
  background("lightblue");
  timer = 100;
  
  //moves sprites off screen
  obstacle1.x = 2000;
  player.x = 3000;

  //you win text!
  textSize(30);
  textAlign(CENTER);
  fill(0);
  text("You win!", width/2, height/2-120); 
  textSize(15);
  text("Congrats! Lucky was reunited with \nher loved ones! They accept and \nlove her just the way she is.\n\nLucky showed resilience and \nbravery when overcoming various \nchallenges through her journey. \nThis brings hope that there is \nalways a chance for things to get \nbetter.", width/2, height/2-80);
}