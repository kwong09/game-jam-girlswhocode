/* VARIABLES */
let canvas, x, y, player, floor, platforms, tokens, arrowSign, family, background1;
let obstacle1, obstacle2, obstacle3, obstacle4, obstacle5, obstacle6;
let font, playerImg, signImg, familyImg, backgroundImg, settingsButtonImg;
let score = 0;
let timer = 60, timerDifficulty = 60;
let directionsButton, playButton, homeButton, backButton, settingsButton, screen = 1;
let settingsTimerButton, settingsBackButton, settingsPlayerButton;
let duckSprite, bowtieSprite, playerImageName = "assets/playerUglyDuckling_none.png", flowerSprite;
let collectSound, losePointSound, youWinSound, mouseClickSound;
let coinAni, swanImg, homeScreenBackground;
let positiveMessage = ["You got this!", "Don't give up!", "I have faith in you!", "You're doing great!", "Keep going!", "Keep it up!", "You can do it!"];
let duckFlyingAni;

/* PRELOAD LOADS FILES */
function preload(){
  font = loadFont("assets/slkscre.ttf");
  playerImg = loadImage("assets/playerUglyDuckling_flower.png");
  playerImg = loadImage("assets/playerUglyDuckling_bowtie.png");
  playerImg = loadImage("assets/playerUglyDuckling_none.png");
  signImg = loadImage("assets/arrowSign.png");
  familyImg = loadImage("assets/familyDucks.png");
  backgroundImg = loadImage("assets/gameJamBackground.png");
  settingsButtonImg = loadImage("assets/settingsImage.png");
  collectSound = loadSound("assets/collectPointsSound.mp3");
  losePointSound = loadSound("assets/losePointSound.mp3");
  youWinSound = loadSound("assets/youWinSound.mp3");
  mouseClickSound = loadSound("assets/mouseClickSound.mp3");
  coinAni = loadAni("assets/coinFrame1.png", "assets/coinFrame2.png", "assets/coinFrame3.png", "assets/coinFrame4.png", "assets/coinFrame5.png", "assets/coinFrame6.png", "assets/coinFrame1.png");
  swanImg = loadImage("assets/swanImage.png");
  homeScreenBackground = loadImage("assets/homeScreenGameJamBackground.png");
  backgroundMusic = loadSound("assets/cuteBackgroundMusic.mp3");
  duckFlyingAni = loadAni("assets/duckFlyingFrame1.png", "assets/duckFlyingFrame2.png", "assets/duckFlyingFrame3.png", "assets/duckFlyingFrame4.png");
}

/* SETUP RUNS ONCE */
function setup() {
  textFont(font);
  canvas = createCanvas(400,400);
  x = (windowWidth - width) / 2;
  y = (windowHeight - height) / 2;
  canvas.position(x, y);
  world.gravity.y = 9;


  //makes the home screen
  homeScreen();
  coinAni.frameDelay = 4;
  duckFlyingAni.frameDelay = 4;
  backgroundMusic.play();
  backgroundMusic.loop();
  backgroundMusic.setVolume(0.5);

}

/* DRAW LOOP REPEATS */
function draw() {
  if (screen == 1) {
    if (playButton.mouse.presses()) {
      screen = 4;
      mouseClickSound.play();
      directionsButton.pos =  {x: -200, y: -200};
      playButton.pos =  {x: -200, y: -200};
      settingsButton.pos = {x: -400, y: -400};
      textSize(15);
      playScreen();
    }
    if (settingsButton.mouse.presses()) {
      screen = 3;
      mouseClickSound.play();
      directionsButton.pos =  {x: -200, y: -200};
      playButton.pos =  {x: -200, y: -200};
      settingsButton.pos = {x: -400, y: -400};
      settingsScreen();
    }
    if (directionsButton.mouse.presses()) {
      screen = 2;
      mouseClickSound.play();
      directionsButton.pos =  {x: -200, y: -200};
      playButton.pos =  {x: -200, y: -200};
      settingsButton.pos = {x: -400, y: -400};
      directionsScreen();
    }
  }

  if (screen == 2) {
    if (backButton.mouse.presses()) {
      screen = 1;
      mouseClickSound.play();
      backButton.pos = {x: -150, y: -150};
      homeScreen();
    }
  }

  if (screen == 3) {
      if (settingsBackButton.mouse.presses()) {
        settingsBackButton.pos = {x: -400, y: -400};
        settingsPlayerButton.pos = {x: -400, y: -400};
        settingsTimerButton.pos = {x: -400, y: -400};
        screen = 1;
        mouseClickSound.play();
        homeScreen();
      } else if (settingsTimerButton.mouse.presses()) {
        settingsBackButton.pos = {x: -400, y: -400};
        settingsPlayerButton.pos = {x: -400, y: -400};
        settingsTimerButton.pos = {x: -400, y: -400};
        screen = 5;
        mouseClickSound.play();
        timerScreen();
      } else if (settingsPlayerButton.mouse.presses()) {
      settingsBackButton.pos = {x: -400, y: -400};
      settingsPlayerButton.pos = {x: -400, y: -400};
      settingsTimerButton.pos = {x: -400, y: -400};
      screen = 6;
        mouseClickSound.play();
      playerScreen();
    }
  }

  if (screen == 5) {
    if (easyButton.mouse.presses()) {
      screen = 1
      mouseClickSound.play();
      timerDifficulty = 60;
      easyButton.pos = {x: -500, y: -500};
      hardButton.pos = {x: -500, y: -500};
      difficultButton.pos = {x: -500, y: -500};
      homeScreen();
    } else if (hardButton.mouse.presses()) {
      screen = 1
      mouseClickSound.play();
      timerDifficulty = 45;
      easyButton.pos = {x: -500, y: -500};
      hardButton.pos = {x: -500, y: -500};
      difficultButton.pos = {x: -500, y: -500};
      homeScreen();
    } else if (difficultButton.mouse.presses()) {
      screen = 1
      mouseClickSound.play();
      timerDifficulty = 30;
      easyButton.pos = {x: -500, y: -500};
      hardButton.pos = {x: -500, y: -500};
      difficultButton.pos = {x: -500, y: -500};
      homeScreen();
    }
  }

  if (screen == 6) {
    if (bowtieSprite.mouse.presses()) {
      bowtieSprite.pos = {x: -400, y: -400};
      flowerSprite.pos = {x: -400, y: -400};
      duckSprite.pos = {x: -400, y: -400};
      screen = 1;
      mouseClickSound.play();
      playerImg = "assets/playerUglyDuckling_bowtie.png";
      homeScreen();
    } else if (flowerSprite.mouse.presses()) {
      bowtieSprite.pos = {x: -400, y: -400};
      flowerSprite.pos = {x: -400, y: -400};
      duckSprite.pos = {x: -400, y: -400};
      screen = 1;
      mouseClickSound.play();
      playerImg = "assets/playerUglyDuckling_flower.png";
      homeScreen();
    } else if (duckSprite.mouse.presses()) {
      bowtieSprite.pos = {x: -400, y: -400};
      flowerSprite.pos = {x: -400, y: -400};
      duckSprite.pos = {x: -400, y: -400};
      screen = 1;
      mouseClickSound.play();
      playerImg = "assets/playerUglyDuckling_none.png";
      homeScreen();
    }
  }
    
  
  if (screen == 4) {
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
      textAlign(CENTER, CENTER);
      floor.textColor = "white";
      floor.text = random(positiveMessage);
      reset();
      fill(0);
    }
  
  
    //moves player
    if (kb.presses("up")) {
      player.vel.y = -6;
      player.addAni(duckFlyingAni);
    }
  
    if (kb.pressing("left")) {
      player.vel.x = -3;
      player.image = playerImg; 
      if (player.y < 250) {
        if (!player.collides(platforms)) {
          player.addAni(duckFlyingAni);
        } else if (player.collides(platforms)) {
          player.image = playerImg;
        }
      }
    } else if (kb.pressing("right")) {
      player.vel.x = 3;
      player.image = playerImg; 
      if (player.y < 250) {
        if (!player.collides(platforms)) {
          player.addAni(duckFlyingAni);
        } else if (player.collides(platforms)) {
          player.image = playerImg;
        }
      }
    } else if (!keyIsPressed) {
      player.vel.x = 0;
      player.image = playerImg;
    } else if (player.y == 250) {
      player.image = playerImg;
    } else if (player.y < 250) {
      player.addAni(duckFlyingAni);
    } 


    if (player.collides(platforms)) {
      player.image = playerImg;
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
      obstacle5.vel.y = 2;
    } else if (obstacle5.y > 160) {
      obstacle5.vel.y = -2;
    }
    if (obstacle6.x < 1125) {
      obstacle6.vel.x = random(5,7);
    } else if (obstacle6.x > 1375) {
      obstacle6.vel.x = random(-6,-4);
    }
  
    //if it touches obstacles, then subtract a point
    if (player.collides(obstacle1)) {
      score -= 1;
      losePointSound.play();
    }else if (player.collides(obstacle2)) {
      score -= 1;
      losePointSound.play();
    }else if (player.collides(obstacle3)) {
      score -= 1;
      losePointSound.play();
    }else if (player.collides(obstacle4)) {
      score -= 1;
      losePointSound.play();
    }else if (player.collides(obstacle5)) {
      score -= 1;
      losePointSound.play();
    }else if (player.collides(obstacle6)) {
      score -= 1;
      losePointSound.play();
    }
  
    //Collect 8 coins and win
    if (player.x >= 2300 && score >= 0) {
      youWin();
      if (mouseIsPressed) {
        reset();
      }
    } else if (score < 0) {
      textAlign(CENTER, CENTER);
      floor.textColor = "white";
      floor.text = random(positiveMessage);
      reset();
      fill(0);
    }
  
    //Set camera to follow player
    camera.x = player.x + 100;
    floor.x = camera.x; 
  }
}

/* FUNCTIONS */
function playScreen() {

  //makes arrow sign at the end
  arrowSign = new Sprite(signImg, 2100, 340, 51, 61, 'n');
  family = new Sprite(familyImg, 2300, 260, 200, 200, 'n');

  //makes player
  player = new Sprite(50, 250, 52, 62);
  player.image = playerImg;
  player.color = 'white';
  player.rotationLock = true;
  player.vel.x = 0;
  player.vel.y = 0;

  //makes floor
  noStroke();
  floor = new Sprite (150, 380, 600, 40, "k");
  floor.color = 'green';
  floor.friction = 0;

  //make obstacles
  obstacle1 = new Sprite(500, 19, 80, 50, 'k');
  obstacle1.friction = 0;
  obstacle1.text = "You're\nUgly";
  obstacle1.color = "#E85D75";
  obstacle2 = new Sprite(725, 19, 80, 50, 'k');
  obstacle2.friction = 0;
  obstacle2.text = "I Hate\nYou";
  obstacle2.color = "#E85D75";
  obstacle3 = new Sprite(875, 19, 80, 50, 'k');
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
  platforms.collider = 'k';
  platforms.friction = 0;

  //make tokens group
  tokens = new Group();
  tokens.color = 'yellow';
  tokens.collider = 'k';
  tokens.addAni(coinAni);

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
  new platforms.Sprite(650, 340, 55, 40);
  new platforms.Sprite(800, 290, 55, 140);
  new platforms.Sprite(950, 240, 55, 240);
  new platforms.Sprite(1250, 200, 300, 20);
  new platforms.Sprite(1700, 250, 10, 300);
  new platforms.Sprite(1780, 130, 10, 300);
  new platforms.Sprite(1860, 250, 10, 300);
  new platforms.Sprite(1940, 130, 10, 300);

  //makes tokens
  new tokens.Sprite(110, 240, 50);
  new tokens.Sprite(200, 160, 50);
  new tokens.Sprite(420, 330, 50);
  new tokens.Sprite(1020, 180, 50);
  new tokens.Sprite(1020, 300, 50);
  new tokens.Sprite(1375, 160, 50);
  new tokens.Sprite(1200, 240, 50);
  new tokens.Sprite(1300, 240, 50);
  new tokens.Sprite(1550, 200, 50);
  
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
  player.image = playerImg;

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
  obstacle2.pos = {x: 725, y: 19};
  obstacle2.friction = 0;
  obstacle2.text = "I Hate\nYou";
  obstacle2.color = "#E85D75";
  obstacle3.pos = {x: 875, y: 19};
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
  new platforms.Sprite(650, 340, 55, 40);
  new platforms.Sprite(800, 290, 55, 140);
  new platforms.Sprite(950, 240, 55, 240);
  new platforms.Sprite(1250, 200, 300, 20);
  new platforms.Sprite(1700, 250, 10, 300);
  new platforms.Sprite(1780, 130, 10, 300);
  new platforms.Sprite(1860, 250, 10, 300);
  new platforms.Sprite(1940, 130, 10, 300);


  //makes tokens
  new tokens.Sprite(110, 240, 50);
  new tokens.Sprite(200, 160, 50);
  new tokens.Sprite(420, 330, 50);
  new tokens.Sprite(1020, 180, 50);
  new tokens.Sprite(1020, 300, 50);
  new tokens.Sprite(1375, 160, 50);
  new tokens.Sprite(1200, 240, 50);
  new tokens.Sprite(1300, 240, 50);
  new tokens.Sprite(1550, 200, 50);

  
}

//removes token when overlapped
function collect(player, token) {
  token.remove();
  collectSound.play();
  floor.textColor = "white";
  floor.text = random(positiveMessage);
  score = score + 1;
}

function youWin() {
  background("lightblue");
  timer = 100;
  
  //moves sprites off screen
  obstacle1.x = 2000;
  player.x = 3000;
  
  floor.text = " ";

  //you win text!
  textSize(30);
  textAlign(CENTER);
  fill(0);
  text("You win!", width/2, height/2-170); 
  textSize(14);
  text("Congrats! Lucky was reunited with \nher loved ones! They accept and \nlove her just the way she is.\n\nLucky showed resilience and \nbravery when overcoming various \nchallenges through her journey. \nThis brings hope that there is \nalways a chance for things \nto get better.", width/2, height/2-40);
  text("(CLICK SCREEN \nTO PLAY AGAIN)", 300, 290);
  player.image = swanImg;
}

function homeScreen() {
  background(homeScreenBackground);
  textFont(font);

  //TITLE//
  textSize(26);
  textAlign(CENTER, CENTER);
  text('The "Ugly"\nDuckling Adventure!', 200, 180);

  textSize(17);

  //creates play button
  playButton = new Sprite(width/2 + 100, height/2 + 70, 150, 50, 'k');
  playButton.color = "#EDD83D";
  playButton.text = "Play"

  //creates directions button
  directionsButton = new Sprite(width/2 - 100, height/2 + 70, 150, 50, 'k');
  directionsButton.color = "#D8829D"
  directionsButton.text = "Directions"

  settingsButton = new Sprite (settingsButtonImg, 360, 40, 40, 40, 'k')
  settingsButton.color = "blue";
}

function directionsScreen() {

  //prints the directions
  background("lightgreen");
  textAlign(CENTER, CENTER);
  textSize(15);
  text("Use your arrow keys to \nmove Lucky left, right, \nand up! Avoid any negative \ncomments or bullies that \nblock your path. Collect \nconfidence tokens along \nthe way and help Lucky \nfind her loved ones!", 200, 150);


  //creates the back button
  backButton = new Sprite(width/2, height/2 + 70, 170, 50, 'k');
  backButton.color = "#9AC4F8";
  textSize(17);
  backButton.text = "Back";

}

function settingsScreen() {
  background("lightgreen");
  textSize(14);

  //button setup
  settingsTimerButton = new Sprite (width/2, height/2 - 20, 150, 50, 'k');
  settingsTimerButton.text = "Timer";
  settingsTimerButton.color = "#D8829D";

  settingsPlayerButton = new Sprite (width/2, height/2 + 50, 150, 50, 'k');
  settingsPlayerButton.text = "Player";
  settingsPlayerButton.color = "#EDD83D";

  settingsBackButton = new Sprite (width/2, height/2 + 120, 150, 50, 'k');
  settingsBackButton.text = "Back";
  settingsBackButton.color = "#9AC4F8";

  //title setup
  textSize(40);
  text("Settings", 200, height/2 - 120);
  textSize(14);
  text("Customize different features!", 200, height/2 - 90);
}

function timerScreen() {
  background("lightgreen");
  textSize(14);

  //button setup
  easyButton = new Sprite (width/2, height/2 - 40, 150, 50, 'k');
  easyButton.text = "Easy (60)";
  easyButton.color = "#D8829D";

  hardButton = new Sprite (width/2, height/2 + 20, 150, 50, 'k');
  hardButton.text = "Hard (45)";
  hardButton.color = "#EDD83D";

  difficultButton = new Sprite (width/2, height/2 + 80, 150, 50, 'k');
  difficultButton.text = "Difficult (30)";
  difficultButton.color = "#84AFE6";

  //title setup
  textSize(40);
  text("Timer", 200, height/2 - 120);
  textSize(14);
  text("Choose how many seconds!", 200, height/2 - 90);
}

function playerScreen() {
  background("lightblue");
  textSize(14);

  //falling object option setup
  duckSprite = new Sprite (width/2, height/2, 52, 64, 'k');
  duckSprite.image = "assets/playerUglyDuckling_none.png";
  text("Regular", width/2, height/2 + 50);

  flowerSprite = new Sprite (width/2 + 90, height/2, 52, 64, 'k');
  flowerSprite.image = "assets/playerUglyDuckling_flower.png";
  text("Flower", width/2 + 85, height/2 - 50);

  bowtieSprite = new Sprite (width/2 - 90, height/2, 52, 64, 'k');
  bowtieSprite.image = "assets/playerUglyDuckling_bowtie.png";
  text("Bowtie", width/2 - 100, height/2 - 50);
}