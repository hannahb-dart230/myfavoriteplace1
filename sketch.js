function setup() {
  createCanvas(600,500);
}

function draw() {
  
  //background color(R,G,B)
  //This is the sky
  background(126,200,242);
  strokeWeight(3);
  
  //(x, y, width, height, radius (optional));
  //rect(175,250,50,100,5);
  
   //Green Grass
  fill(65,163,60);
  rect(0,350,700);

  //Roof
  fill(54,46,27);
  triangle(150,100,400,100,275,35);
  
  //House body
  fill(247,245,215);
  rect(150,100,250,250);
  
  //Door
  fill(54,46,27);
  rect(238,200,75,150);
  
  //Door knob
  fill(224,223,126);
  ellipse(255,275,10,10);
  
  //Sun(circle)
  fill(255,255,0);
  ellipse(0,0,150,150);
  
  //(x1,y1, x2, y2)
  line(75,3,140,20);
  line(70,25,125,50);
  line(60,45,115,80);
  line(45,60,100,110);
  line(30,70,70,130);
  line(5,75,40,150);
  
  //Window
  noFill();
  rect(160,220,60);
  line(190,220,190,280);
  line(160,250,220,250);
 
  //Window
  noFill();
  rect(330,220,60);
  line(360,220,360,280);
  line(330,250,390,250);
  
  //Window
  noFill();
  rect(215,125,120,50);
  line(275,125,275,175);
  line(215,150,335,150);
 
  //Cloud
  fill(255,255,255);
  strokeWeight(0);
  ellipse(495,80,40);
  ellipse(480,60,40);
  ellipse(470,90,40);
  ellipse(500,100,40);
  ellipse(530,90,40);
  ellipse(520,60,40);
  
  //Tree Trunk
  fill(89,61,36);
  strokeWeight(2);
  rect(475,229,30,120);
  
  //Tree Leaves
  fill(109,191,78);
  strokeWeight(0);
  ellipse(460,230,50,60);
  ellipse(475,180,50,60);
  ellipse(500,210,50,60);
  ellipse(510,235,50,60);
  ellipse(520,190,50,60);
  
  //Stem
  fill(6,69,3)
  strokeWeight(3);
  line(80,460,80,420);
  line(160,460,160,420);
  line(440,460,440,420);
  line(520,460,520,420);

  //Petals Pink Left
  fill(255,182,193);
  strokeWeight(0);
  ellipse(80,415,25);
  ellipse(70,400,25);
  ellipse(88,400,25);
  
  //Center of Pink Flower
  fill(237,229,69);
  strokeWeight(0);
  ellipse(80,405,10);
  
  //Purple Petals
  fill(56,39,99);
  ellipse(160,410,20);
  ellipse(160,420,20);
  ellipse(160,400,20);

  //Pink Petals Right
  fill(255,182,193);
  strokeWeight(0);
  ellipse(440,415,25);
  ellipse(430,400,25);
  ellipse(450,400,25);
  
  //Center of Pink Flower
  fill(237,229,69);
  strokeWeight(0);
  ellipse(440,405,10);
  
  //Purple Petals
  fill(56,39,99);
  ellipse(520,410,25);
  ellipse(530,420,25);
  ellipse(515,425,25);
  
  //Center of Purple Flower
  fill(237,229,69);
  strokeWeight(0);
  ellipse(520,415,10);
 
}
