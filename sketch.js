/*
  BUBBLE POP
  BUILD 1.7 — VISUAL REFINEMENT & QUALITY OF LIFE

  A temporary creative ecosystem.

  Changes from Build 1.6:
  - Rainbow-ordered colour palette.
  - Centred palette with full ERASER button.
  - Eraser visible only while drawing.
  - Original demo bubble appearance restored.
  - Original liquid splash animations restored.
  - All popping animations last 750ms.
  - Full decorations during waiting and discovery.
  - Subtle edge decorations while displaying artwork.
  - Reduced effects for version history and final artwork.
  - Existing bubble quantities and movement preserved.
  - Automated turns, voting and Anonymous preserved.
*/

const SHARE_HOST="https://p5-phone-share.npuckett.workers.dev";
const SHARE_ROOM="a1-glade";
const SHARE_APP="bubble-pop";

const INITIAL_SHARED_STATE={
  group:{
    strokes:[],version:0,turnCount:0,lastAction:"created",
    versions:[],zoomLevel:2.5,zoomSetupVersion:1,
    bubblePopCount:0,sessionActive:true,
    drawingLock:null,turnSystem:null
  },
  worldwide:{
    artworks:[],prompts:[],zoomLevel:2.5,
    zoomSetupVersion:1,bubblePopCount:0
  }
};

const BACKGROUND="#000000";
const PAPER="#101010";
const WHITE="#FFFFFF";
const MUTED="#B5B5B5";
const BORDER="#555555";
const WAITING_BUBBLE_COUNT=24;

// Rainbow palette, ordered from pink to white.

const DRAWING_PALETTE=[
  {name:"Pink",color:"#FF9CCB"},
  {name:"Mellow orange",color:"#FFB45C"},
  {name:"Yellow",color:"#FFE66D"},
  {name:"Deep green",color:"#168B63"},
  {name:"Teal",color:"#62D6CE"},
  {name:"Electric blue",color:"#287BFF"},
  {name:"Purple",color:"#B69BFF"},
  {name:"White",color:"#FFFFFF"}
];

const MIN_BRUSH_SIZE=2;
const MAX_BRUSH_SIZE=16;
const MIN_ZOOM=0.5;
const MAX_ZOOM=2.5;
const ZOOM_STEP=0.25;
const ZOOM_SETUP_VERSION=1;

const VERSION_BUBBLE_MIN_SIZE=58;
const VERSION_BUBBLE_MAX_SIZE=76;
const VERSION_BUBBLE_SPEED_MIN=0.35;
const VERSION_BUBBLE_SPEED_MAX=0.75;
const VERSION_PREVIEW_EXPAND_TIME=450;
const VERSION_PREVIEW_SHAKE_COOLDOWN=850;
const VERSION_SHAKE_THRESHOLD=40;

// All bubble pops now use the same duration.

const BUBBLE_POP_DURATION=750;
const VERSION_PREVIEW_POP_TIME=BUBBLE_POP_DURATION;

// Original demo bubble colours.

const ORIGINAL_BUBBLE_COLOURS=[
  [0,220,255],
  [170,80,255],
  [255,80,180],
  [70,130,255],
  [100,255,190],
  [255,230,100]
];

let mainBubbleDecorations=null;
let thankYouDecorations=null;

// Collective turn and round settings

const TURN_WAIT_MS=30000;
const TURN_NOTICE_MS=4000;
const APPRECIATION_MS=5000;
const ROUND_RESULT_MS=4000;
const PRESENCE_GRACE_MS=5000;
const HOST_SETTLE_MS=750;

let bpEntry=null;
let bpJoinedAt=0;
let bpPending=null;
let bpActiveTurn=null;
let bpSeenSession=null;
let bpHostSince=0;
let bpWasHost=false;
let bpNextTick=0;
let bpLastPresenceSignature="";
let bpPresenceChangedAt=0;

// Anonymous settings

const ANONYMOUS_BUBBLE_COUNT=14;
const ANONYMOUS_FREE_COUNT=2;
const ANONYMOUS_POP_DURATION=BUBBLE_POP_DURATION;
const ANONYMOUS_MIN_SIZE=48;
const ANONYMOUS_MAX_SIZE=92;
const ANONYMOUS_MIN_SPEED=0.45;
const ANONYMOUS_MAX_SPEED=1.15;

const STARTING_ARTWORK_FILES=[
  "bubble-pop-starting-artwork-001.json",
  "bubble-pop-starting-artwork-002.json",
  "bubble-pop-starting-artwork-003.json",
  "bubble-pop-starting-artwork-004.json",
  "bubble-pop-starting-artwork-005.json"
];

const DEFAULT_PROMPTS=[
  "Draw your favourite food.",
  "Draw your favourite flower.",
  "Draw a person.",
  "Draw your favourite animal.",
  "Draw your pet.",
  "Draw a silly face.",
  "Draw your favourite fruit.",
  "Draw a funny-looking monster."
];

const FREE_DRAWING_PROMPT="Draw anything you'd like.";

// Local application state

let activeMode="menu";
let drawingMode=false;
let eraserMode=false;
let localStrokes=[];
let currentStroke=null;
let canvasArea=null;
let leftButton=null;
let rightButton=null;
let modeButton=null;
let groupMenuButton=null;
let worldwideMenuButton=null;
let worldwideBackButton=null;
let waitingBubbles=[];
let bubblePopAnimations=[];
let sharedStructureReady=false;

let initialModeConfirmed=false;
let pendingModeSelection=null;
let pendingModeTime=0;
let modeInputBlockedUntil=0;

let versionBubbles=[];
let seenVersionIds=new Set();
let activeVersionPreview=null;
let lastVersionShake=-10000;

let paletteButtons=[];
let brushSizeButton=null;
let brushSizeTrack=null;
let eraserButton=null;
let zoomOutButton=null;
let zoomInButton=null;
let brushAdjustmentActive=false;
let brushPermissionPending=false;
let tiltBaseline=0;

let tiltTutorialSeen=false;
let tiltTutorialOpen=false;
let tiltTutorialButton=null;
let tiltTutorialInputBlockedUntil=0;

let worldwidePage="loading";
let worldwideSelected=null;
let worldwidePrompt="";
let worldwideBase=null;
let worldwideMessage="";
let worldwideVisited=new Set();
let worldwideSeedPending=null;
let worldwideSeedsLoaded=false;

let worldwideLocalColor=WHITE;
let worldwideLocalSize=4;

const worldwideTools={
  zoomLevel:MAX_ZOOM,
  get brushColor(){return worldwideLocalColor;},
  set brushColor(value){worldwideLocalColor=value;},
  get brushSize(){return worldwideLocalSize;},
  set brushSize(value){worldwideLocalSize=value;}
};

let anonymousBubbles=[];
let anonymousCollectionKey="";
let anonymousMediaQueue=[];
let anonymousKnownMedia=new Set();
let anonymousPop=null;
let anonymousPurpose="contribution";
let anonymousPrimaryButton=null;
let anonymousSecondaryButton=null;
let anonymousLoading=false;
let anonymousLastLoadAttempt=-10000;
let anonymousRevealTime=0;
let anonymousLastShake=-10000;
let anonymousDrawingReturnPage="view";

// Setup

function setup(){
  createCanvas(windowWidth,windowHeight);
  pixelDensity(displayDensity());
  textFont("Arial");
  angleMode(DEGREES);
  lockGestures();
  enableGyroTap("Tap to enable motion sensors");
  setShakeThreshold(VERSION_SHAKE_THRESHOLD);

  mainBubbleDecorations=createOriginalBubbleDecorations();
  thankYouDecorations=createOriginalBubbleDecorations();

  shareSetup({
    host:SHARE_HOST,
    room:SHARE_ROOM,
    app:SHARE_APP,
    shared:INITIAL_SHARED_STATE,
    me:{
      role:"participant",
      bpMode:"menu",
      bpEntry:null,
      bpJoinedAt:0,
      bpRequest:null
    },
    keep:true
  });

  showDesktopQr();
  updateLayout();
  createWaitingBubbles();
  console.log("Bubble Pop Build 1.7 — Visual Refinement");
}

function shareReady(){
  ensureSharedStructure();
  publishCollectivePresence();
  console.log("Bubble Pop connected.");
}

function connectToShare(){
  if(!window.shareConnected){shareConnect();}
}

// Shared-state compatibility

function ensureSharedStructure(){
  const room=window.shared;
  if(!room||typeof room!=="object"){return false;}

  const legacyStrokes=Array.isArray(room.strokes)?room.strokes:[];
  const legacyVersion=Number(room.version)||0;
  const legacyTurnCount=Number(room.turnCount)||0;
  const legacyLastAction=room.lastAction||"created";
  const legacyHasData=legacyStrokes.length>0||legacyVersion>0||legacyTurnCount>0;

  if(!room.group||typeof room.group!=="object"){room.group={};}

  const group=room.group;
  const groupHasData=(Array.isArray(group.strokes)&&group.strokes.length>0)||
    (Number(group.version)||0)>0||(Number(group.turnCount)||0)>0;

  if(legacyHasData&&!groupHasData){
    group.strokes=legacyStrokes;
    group.version=legacyVersion;
    group.turnCount=legacyTurnCount;
    group.lastAction=legacyLastAction;
  }

  if(!Array.isArray(group.strokes)){group.strokes=[];}
  if(!Array.isArray(group.versions)){group.versions=[];}
  if(typeof group.version!=="number"){group.version=0;}
  if(typeof group.turnCount!=="number"){group.turnCount=0;}
  if(!group.lastAction){group.lastAction="created";}
  if(typeof group.bubblePopCount!=="number"){group.bubblePopCount=0;}
  if(typeof group.sessionActive!=="boolean"){group.sessionActive=true;}
  if(group.drawingLock===undefined){group.drawingLock=null;}

  if(group.zoomSetupVersion!==ZOOM_SETUP_VERSION){
    group.zoomLevel=MAX_ZOOM;
    group.zoomSetupVersion=ZOOM_SETUP_VERSION;
  }

  if(typeof group.zoomLevel!=="number"){group.zoomLevel=MAX_ZOOM;}
  group.zoomLevel=constrain(group.zoomLevel,MIN_ZOOM,MAX_ZOOM);

  if(!room.worldwide||typeof room.worldwide!=="object"){
    room.worldwide={};
  }

  const worldwide=room.worldwide;

  if(!Array.isArray(worldwide.artworks)){worldwide.artworks=[];}
  if(!Array.isArray(worldwide.prompts)){worldwide.prompts=[];}
  if(typeof worldwide.bubblePopCount!=="number"){worldwide.bubblePopCount=0;}

  if(worldwide.zoomSetupVersion!==ZOOM_SETUP_VERSION){
    worldwide.zoomLevel=MAX_ZOOM;
    worldwide.zoomSetupVersion=ZOOM_SETUP_VERSION;
  }

  if(typeof worldwide.zoomLevel!=="number"){worldwide.zoomLevel=MAX_ZOOM;}
  worldwide.zoomLevel=constrain(worldwide.zoomLevel,MIN_ZOOM,MAX_ZOOM);

  delete room.strokes;
  delete room.version;
  delete room.turnCount;
  delete room.lastAction;

  sharedStructureReady=true;
  return true;
}

let collectiveLocalColor=WHITE;
let collectiveLocalSize=4;

const fallbackToolSettings={zoomLevel:MAX_ZOOM};

const collectiveTools={
  get brushColor(){return collectiveLocalColor;},
  set brushColor(value){collectiveLocalColor=value;},
  get brushSize(){return collectiveLocalSize;},
  set brushSize(value){collectiveLocalSize=value;},
  get zoomLevel(){return(getGroupState()||fallbackToolSettings).zoomLevel;},
  set zoomLevel(value){(getGroupState()||fallbackToolSettings).zoomLevel=value;}
};

function getActiveToolSettings(){
  return activeMode==="worldwide"?worldwideTools:collectiveTools;
}

function getGroupState(){return window.shared?.group||null;}
function getWorldwideState(){return window.shared?.worldwide||null;}

function getSharedData(){
  const room=window.shared||{};
  const group=room.group||room;

  return{
    strokes:Array.isArray(group.strokes)?group.strokes:[],
    version:Number(group.version)||0,
    turnCount:Number(group.turnCount)||0,
    lastAction:group.lastAction||"created",
    versions:Array.isArray(group.versions)?group.versions:[]
  };
}

function cloneData(value){
  return JSON.parse(JSON.stringify(value));
}

// Main draw loop

function draw(){
  background(BACKGROUND);

  if(window.shareConnected&&!sharedStructureReady){
    ensureSharedStructure();
  }

  tickCollectiveHost();

  if(activeMode==="group"){
    updateCollectiveDrawingLock();
  }

  if(!tiltTutorialOpen){
    updateBrushSizeFromTilt();
  }

  if(activeMode==="menu"){
    drawModeSelection();
    return;
  }

  updateLayout();

  if(activeMode==="worldwide"){
    drawAnonymous();
    if(tiltTutorialOpen){drawTiltTutorial();}
    return;
  }

  if(activeMode==="group"){

    if(isCollectiveFinalPhase(getTurnSystem())){
      drawCollectiveFinalScreen();
      return;
    }

    syncVersionBubbles();
    drawHeader();

    // Full bubble appearance while waiting,
    // subtle decorations while actively drawing.

    drawCanvasCircle();
    drawSharedArtwork();
    drawLocalArtwork();

    if(drawingMode&&eraserMode&&!tiltTutorialOpen){
      drawEraserCursor();
    }

    if(!drawingMode&&!activeVersionPreview){
      updateWaitingBubbles();
      drawWaitingBubbles();
      drawBubblePopAnimations();
      updateVersionBubbles();
      drawVersionBubbles();
    }

    drawCollectiveDrawingNotice();
    drawSharedToolControls();
    drawFooter();
    drawVersionPreview();

    if(tiltTutorialOpen){
      drawTiltTutorial();
    }
  }
}

// Mode selection

function drawModeSelection(){
  const buttonWidth=min(width-48,360);
  const buttonHeight=76;
  const gap=13;
  const x=(width-buttonWidth)/2;
  const totalHeight=buttonHeight*2+gap;
  const startY=height/2-totalHeight/2+30;

  groupMenuButton={
    x,y:startY,w:buttonWidth,h:buttonHeight
  };

  worldwideMenuButton={
    x,y:startY+buttonHeight+gap,w:buttonWidth,h:buttonHeight
  };

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(min(40,width*0.1));
  text("bubble pop",width/2,startY-85);

  fill(MUTED);
  textSize(14);
  text("Choose your experience",width/2,startY-50);

  drawMenuCard(
    groupMenuButton,
    "COLLECTIVE",
    "Develop a shared artwork together."
  );

  drawMenuCard(
    worldwideMenuButton,
    "ANONYMOUS",
    "Explore an evolving collection of artworks."
  );

  if(!initialModeConfirmed&&pendingModeSelection){

    const selectedButton=
      pendingModeSelection==="group"?
        groupMenuButton:worldwideMenuButton;

    push();
    noFill();
    stroke("#B69BFF");
    strokeWeight(2);

    rect(
      selectedButton.x,
      selectedButton.y,
      selectedButton.w,
      selectedButton.h,
      14
    );

    pop();
  }

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(11);

  let instruction="Every session creates something different.";

  if(!initialModeConfirmed){

    if(pendingModeSelection){
      instruction="Tap again to enter "+
        (pendingModeSelection==="group"?"Collective":"Anonymous");
    }else{
      instruction="Tap twice to choose your experience.";
    }
  }

  text(instruction,width/2,startY+totalHeight+30);

  textSize(10);

  text(
    window.shareConnected?"CONNECTED":"TAP A MODE TO JOIN",
    width/2,height-20
  );
}

function drawMenuCard(button,heading,description){
  push();

  rectMode(CORNER);
  stroke(110,110,110,180);
  strokeWeight(1);
  fill(16,16,16);

  rect(button.x,button.y,button.w,button.h,14);

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(16);

  text(heading,button.x+button.w/2,button.y+25);

  fill(MUTED);
  textSize(11);

  text(description,button.x+button.w/2,button.y+51);

  pop();
}

function handleModeSelection(x,y){
  if(millis()<modeInputBlockedUntil){return;}

  let selectedMode=null;

  if(insideButton(x,y,groupMenuButton)){
    selectedMode="group";
  }

  if(insideButton(x,y,worldwideMenuButton)){
    selectedMode="worldwide";
  }

  if(!selectedMode){
    pendingModeSelection=null;
    return;
  }

  if(!initialModeConfirmed){

    const elapsed=millis()-pendingModeTime;

    if(pendingModeSelection!==selectedMode||elapsed>6000){
      pendingModeSelection=selectedMode;
      pendingModeTime=millis();
      return;
    }

    if(elapsed<180){return;}

    initialModeConfirmed=true;
    pendingModeSelection=null;
  }

  connectToShare();

  if(selectedMode==="group"){
    enterCollective();
  }else{
    enterAnonymous();
  }
}

function enterCollective(){
  activeMode="group";

  bpEntry=worldwideId();
  bpJoinedAt=Date.now();
  bpPending=null;
  bpActiveTurn=null;

  publishCollectivePresence();

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  brushAdjustmentActive=false;
  brushPermissionPending=false;
  activeVersionPreview=null;
  bubblePopAnimations=[];

  mainBubbleDecorations=createOriginalBubbleDecorations();

  closeTiltTutorial();
  updateLayout();
  createWaitingBubbles();
}

function enterAnonymous(){
  activeMode="worldwide";

  publishCollectivePresence();
  resetAnonymousDrawing();

  worldwidePage="loading";
  worldwideMessage="";
  anonymousBubbles=[];
  anonymousCollectionKey="";
  anonymousMediaQueue=[];
  anonymousKnownMedia=new Set();
  anonymousPop=null;
  anonymousLastLoadAttempt=-10000;
  anonymousPurpose="contribution";
  bubblePopAnimations=[];

  mainBubbleDecorations=createOriginalBubbleDecorations();

  closeTiltTutorial();
  updateLayout();
}

function returnToModes(){
  if(activeMode==="group"){
    bpEntry=null;
    bpPending=null;
    bpActiveTurn=null;
  }

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  brushAdjustmentActive=false;
  brushPermissionPending=false;
  activeVersionPreview=null;
  anonymousPop=null;

  closeTiltTutorial();

  activeMode="menu";
  publishCollectivePresence();
}// Layout

function updateLayout(){

  const finalScreen=
    activeMode==="group"&&isCollectiveFinalPhase(getTurnSystem());

  const areaTop=finalScreen?199:activeMode==="group"?153:125;
  const areaBottom=finalScreen?height-130:height-245;
  const availableHeight=max(finalScreen?40:180,areaBottom-areaTop);

  const baseDiameter=finalScreen?
    max(40,min(width-48,availableHeight*0.94)):
    max(180,min(width-72,availableHeight*0.88));

  canvasArea={
    x:width/2,
    y:(areaTop+areaBottom)/2,
    radius:baseDiameter/2,
    diameter:baseDiameter,
    baseDiameter
  };

  const buttonY=height-84;
  const buttonH=50;
  const gap=10;
  const buttonW=(width-36-gap)/2;

  leftButton={x:18,y:buttonY,w:buttonW,h:buttonH};

  rightButton={
    x:18+buttonW+gap,y:buttonY,w:buttonW,h:buttonH
  };

  modeButton={x:width-86,y:58,w:66,h:25};
  worldwideBackButton={...modeButton};

  // NEW: dynamically centred palette and eraser.

  paletteButtons=[];
  eraserButton=null;

  const showEraser=drawingMode&&!finalScreen;
  const availableWidth=width-32;
  const numberOfColours=DRAWING_PALETTE.length;

  const eraserWidth=showEraser?
    min(67,max(46,width*0.17)):0;

  const swatchGap=width<350?4:6;
  const eraserGap=showEraser?9:0;

  const swatchSize=min(
    27,
    (
      availableWidth-
      eraserWidth-
      eraserGap-
      swatchGap*(numberOfColours-1)
    )/numberOfColours
  );

  const paletteWidth=
    numberOfColours*swatchSize+
    (numberOfColours-1)*swatchGap+
    eraserGap+
    eraserWidth;

  const paletteStartX=(width-paletteWidth)/2;
  const paletteY=height-215;

  for(let i=0;i<numberOfColours;i++){

    paletteButtons.push({
      x:paletteStartX+i*(swatchSize+swatchGap),
      y:paletteY,
      w:swatchSize,
      h:swatchSize
    });
  }

  if(showEraser){

    eraserButton={
      x:paletteStartX+
        numberOfColours*swatchSize+
        (numberOfColours-1)*swatchGap+
        eraserGap,
      y:paletteY+(swatchSize-29)/2,
      w:eraserWidth,
      h:29
    };
  }

  // Moving the eraser creates additional space
  // for the brush-size control.

  const controlWidth=min(width-134,260);

  brushSizeButton={
    x:18,y:height-174,w:controlWidth,h:32
  };

  brushSizeTrack={
    x:18,y:height-129,w:controlWidth,h:7
  };

  zoomOutButton={
    x:width-103,y:height-174,w:36,h:32
  };

  zoomInButton={
    x:width-58,y:height-174,w:36,h:32
  };
}

// Button rendering

function drawSmallTextButton(button,label){
  if(!button)return;

  push();
  rectMode(CORNER);
  stroke(BORDER);
  strokeWeight(1);
  fill(PAPER);
  rect(button.x,button.y,button.w,button.h,8);

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(11);
  text(label,button.x+button.w/2,button.y+button.h/2);
  pop();
}

function drawButton(button,label){
  if(!button)return;

  push();
  rectMode(CORNER);
  noStroke();
  fill(window.shareConnected?WHITE:"#555555");

  rect(button.x,button.y,button.w,button.h,8);

  fill(window.shareConnected?BACKGROUND:WHITE);
  textAlign(CENTER,CENTER);
  textSize(13);
  text(label,button.x+button.w/2,button.y+button.h/2);
  pop();
}

function drawSecondaryButton(button,label){
  if(!button)return;

  push();
  rectMode(CORNER);
  stroke(BORDER);
  strokeWeight(1);
  fill(PAPER);
  rect(button.x,button.y,button.w,button.h,8);

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(12);
  text(label,button.x+button.w/2,button.y+button.h/2);
  pop();
}

function drawDisabledCollectiveButton(button,label){
  if(!button)return;

  push();
  rectMode(CORNER);
  stroke("#333333");
  strokeWeight(1);
  fill("#181818");
  rect(button.x,button.y,button.w,button.h,8);

  noStroke();
  fill("#777777");
  textAlign(CENTER,CENTER);
  textSize(13);
  text(label,button.x+button.w/2,button.y+button.h/2);
  pop();
}

// Collective header

function drawHeader(){
  const data=getSharedData();

  noStroke();
  fill(WHITE);
  textAlign(LEFT,TOP);
  textSize(25);
  text("bubble pop",20,18);

  fill(MUTED);
  textSize(13);
  text("Collective",21,53);

  textAlign(RIGHT,TOP);
  textSize(12);
  fill(window.shareConnected?WHITE:MUTED);
  text(window.shareConnected?"CONNECTED":"CONNECTING...",width-20,25);

  if(!drawingMode){
    drawSmallTextButton(modeButton,"MODES");
  }

  textAlign(LEFT,TOP);
  fill(MUTED);
  textSize(13);
  text("Version "+data.version+" · "+data.turnCount+" turns",21,88);

  textSize(11);

  text(
    "Bubbles popped: "+(getGroupState()?.bubblePopCount||0),
    21,105
  );

  const q=getTurnSystem();
  const roster=liveCollectivePresence();
  const mine=q?.roster?.find(p=>p.id===bpEntry);
  const current=q?.roster?.find(p=>p.id===q.current);

  text(
    "Participants: "+roster.length+
    (q?.phase!=="lobby"&&q?" · Round "+(q.round||1):""),
    21,121
  );

  text(
    mine?.number?"You: player "+mine.number:"Awaiting player number",
    21,136
  );

  textAlign(RIGHT,TOP);

  text(
    current?.number?"Current player: "+current.number:"",
    width-20,136
  );
}

// Drawing bubble background

function drawCircleBackground(subtle=true){

  drawOriginalLargeBubble(
    canvasArea.x,
    canvasArea.y,
    canvasArea.diameter,
    mainBubbleDecorations,
    subtle,
    1
  );
}

function drawCanvasCircle(){

  // Waiting participants see the full effects.
  // Drawing participants see the quieter design.

  drawCircleBackground(drawingMode);

  const data=getSharedData();

  if(data.strokes.length===0&&localStrokes.length===0&&!currentStroke){

    noStroke();
    fill(MUTED);
    textAlign(CENTER,CENTER);
    textSize(15);

    text(
      "A drawing will begin here.",
      canvasArea.x,canvasArea.y
    );
  }
}

function drawSharedArtwork(){
  const data=getSharedData();

  for(const strokeData of data.strokes){
    drawStroke(strokeData);
  }
}

function drawLocalArtwork(){

  for(const strokeData of localStrokes){
    drawStroke(strokeData);
  }

  if(currentStroke){
    drawStroke(currentStroke);
  }
}

// Stroke rendering is independent of bubble decorations.

function drawStroke(strokeData,zoomOverride,targetArea){

  if(!strokeData||!Array.isArray(strokeData.points)||!strokeData.points.length){
    return;
  }

  const points=strokeData.points;
  const area=targetArea||canvasArea;

  const zoom=constrain(
    Number(
      zoomOverride!==undefined?
      zoomOverride:getActiveToolSettings().zoomLevel
    )||MAX_ZOOM,
    MIN_ZOOM,MAX_ZOOM
  );

  push();

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.arc(area.x,area.y,area.radius,0,Math.PI*2);
  drawingContext.clip();

  stroke(strokeData.color||WHITE);
  strokeWeight(strokeData.weight||4);
  strokeCap(ROUND);
  strokeJoin(ROUND);
  noFill();

  if(points.length===1){

    const px=area.x+(points[0].x-0.5)*area.baseDiameter*zoom;
    const py=area.y+(points[0].y-0.5)*area.baseDiameter*zoom;

    noStroke();
    fill(strokeData.color||WHITE);
    circle(px,py,strokeData.weight||4);

  }else{

    beginShape();

    for(const point of points){

      const px=area.x+(point.x-0.5)*area.baseDiameter*zoom;
      const py=area.y+(point.y-0.5)*area.baseDiameter*zoom;

      vertex(px,py);
    }

    endShape();
  }

  drawingContext.restore();
  pop();
}

// Drawing controls

function drawSharedToolControls(){

  const settings=getActiveToolSettings();

  for(let i=0;i<paletteButtons.length;i++){

    const button=paletteButtons[i];

    const selected=
      !eraserMode&&settings.brushColor===DRAWING_PALETTE[i].color;

    push();

    if(selected){
      noFill();
      stroke(WHITE);
      strokeWeight(1.8);

      circle(
        button.x+button.w/2,
        button.y+button.h/2,
        button.w+5
      );
    }

    stroke(220,220,220,100);
    strokeWeight(1);
    fill(DRAWING_PALETTE[i].color);

    circle(
      button.x+button.w/2,
      button.y+button.h/2,
      button.w
    );

    pop();
  }

  // Eraser belongs to the palette row.

  if(drawingMode&&eraserButton){
    drawEraserButton();
  }

  push();
  rectMode(CORNER);
  stroke(brushAdjustmentActive?"#FFE66D":BORDER);
  strokeWeight(brushAdjustmentActive?2:1);
  fill(brushAdjustmentActive?"#29251A":PAPER);

  rect(
    brushSizeButton.x,brushSizeButton.y,
    brushSizeButton.w,brushSizeButton.h,8
  );

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(width<350?9:10);

  text(
    brushAdjustmentActive?
      "TILT LEFT / RIGHT TO CHANGE SIZE":
      "BRUSH SIZE · TAP, THEN TILT",
    brushSizeButton.x+brushSizeButton.w/2,
    brushSizeButton.y+brushSizeButton.h/2
  );

  pop();

  const ratio=constrain(
    (settings.brushSize-MIN_BRUSH_SIZE)/
    (MAX_BRUSH_SIZE-MIN_BRUSH_SIZE),
    0,1
  );

  noStroke();
  fill("#444444");

  rect(
    brushSizeTrack.x,brushSizeTrack.y,
    brushSizeTrack.w,brushSizeTrack.h,4
  );

  fill(brushAdjustmentActive?"#FFE66D":WHITE);

  rect(
    brushSizeTrack.x,brushSizeTrack.y,
    brushSizeTrack.w*ratio,brushSizeTrack.h,4
  );

  circle(
    brushSizeTrack.x+brushSizeTrack.w*ratio,
    brushSizeTrack.y+brushSizeTrack.h/2,
    12
  );

  fill(MUTED);
  textAlign(LEFT,CENTER);
  textSize(10);

  text(
    "SIZE "+Math.round(settings.brushSize),
    brushSizeTrack.x,brushSizeTrack.y+17
  );

  const zoomAllowed=drawingMode;

  drawZoomButton(zoomOutButton,"−",zoomAllowed);
  drawZoomButton(zoomInButton,"+",zoomAllowed);

  fill(zoomAllowed?MUTED:"#666666");
  textAlign(CENTER,CENTER);
  textSize(10);

  text(
    zoomAllowed?
      Math.round((settings.zoomLevel||MAX_ZOOM)*100)+"%":
      "TURN ONLY",
    width-63,height-128
  );
}

function drawEraserButton(){
  if(!eraserButton||!drawingMode){return;}

  push();

  rectMode(CORNER);
  stroke(eraserMode?"#FFE66D":BORDER);
  strokeWeight(eraserMode?2:1);
  fill(eraserMode?"#29251A":PAPER);

  rect(
    eraserButton.x,eraserButton.y,
    eraserButton.w,eraserButton.h,7
  );

  noStroke();
  fill(eraserMode?"#FFE66D":WHITE);
  textAlign(CENTER,CENTER);
  textSize(10);

  // Keep the full label even when selected.

  text(
    "ERASER",
    eraserButton.x+eraserButton.w/2,
    eraserButton.y+eraserButton.h/2
  );

  pop();
}

function drawZoomButton(button,label,enabled){
  push();

  rectMode(CORNER);
  stroke(enabled?BORDER:"#333333");
  strokeWeight(1);
  fill(enabled?PAPER:"#080808");

  rect(button.x,button.y,button.w,button.h,7);

  noStroke();
  fill(enabled?WHITE:"#555555");
  textAlign(CENTER,CENTER);
  textSize(20);

  text(label,button.x+button.w/2,button.y+button.h/2-1);

  pop();
}

// First-time tilt tutorial

function openTiltTutorial(){
  mouseReleased();
  brushAdjustmentActive=false;
  brushPermissionPending=false;
  tiltTutorialOpen=true;
  tiltTutorialButton=null;
  tiltTutorialInputBlockedUntil=millis()+180;
}

function closeTiltTutorial(){
  tiltTutorialOpen=false;
  tiltTutorialButton=null;
}

function drawTiltTutorialPhone(x,y,angle,brushDiameter,phoneScale){

  push();

  translate(x,y);
  scale(phoneScale);
  rotate(angle);

  rectMode(CENTER);
  stroke(WHITE);
  strokeWeight(1.5);
  fill(PAPER);
  rect(0,0,40,76,8);

  noStroke();
  fill("#202020");
  rect(0,0,30,57,4);

  fill("#666666");
  rect(0,-33,9,2,1);

  fill("#B69BFF");
  circle(0,0,brushDiameter);

  fill("#555555");
  rect(0,33,10,2,1);

  pop();
}

function drawTiltTutorial(){
  if(!tiltTutorialOpen){return;}

  push();

  rectMode(CORNER);
  noStroke();
  fill(0,210);
  rect(0,0,width,height);

  const panelScale=min(1,(width-24)/320,(height-24)/350);
  const panelWidth=320*panelScale;
  const panelHeight=350*panelScale;
  const panelX=(width-panelWidth)/2;
  const panelY=(height-panelHeight)/2;

  stroke(BORDER);
  strokeWeight(1);
  fill(PAPER);

  rect(panelX,panelY,panelWidth,panelHeight,14*panelScale);

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(19*panelScale);

  text("change your brush size",width/2,panelY+31*panelScale);

  const phoneY=panelY+99*panelScale;

  drawTiltTutorialPhone(
    panelX+64*panelScale,phoneY,-25,5,panelScale
  );

  drawTiltTutorialPhone(
    panelX+160*panelScale,phoneY,0,12,panelScale
  );

  drawTiltTutorialPhone(
    panelX+256*panelScale,phoneY,25,23,panelScale
  );

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(10*panelScale);

  text("smaller",panelX+64*panelScale,panelY+151*panelScale);
  text("larger",panelX+256*panelScale,panelY+151*panelScale);

  fill(WHITE);
  textSize(13*panelScale);
  textLeading(17*panelScale);

  text(
    "Tilt your phone left or right to change your brush size.",
    panelX+20*panelScale,panelY+167*panelScale,
    panelWidth-40*panelScale,43*panelScale
  );

  text(
    "Tap the brush size button again when you're done.",
    panelX+20*panelScale,panelY+212*panelScale,
    panelWidth-40*panelScale,40*panelScale
  );

  fill(MUTED);
  textSize(11*panelScale);
  textLeading(14*panelScale);

  text(
    "You can also tap the size slider to adjust it manually.",
    panelX+20*panelScale,panelY+255*panelScale,
    panelWidth-40*panelScale,32*panelScale
  );

  tiltTutorialButton={
    x:panelX+20*panelScale,
    y:panelY+299*panelScale,
    w:panelWidth-40*panelScale,
    h:35*panelScale
  };

  noStroke();
  fill(WHITE);

  rect(
    tiltTutorialButton.x,tiltTutorialButton.y,
    tiltTutorialButton.w,tiltTutorialButton.h,
    8*panelScale
  );

  fill(BACKGROUND);
  textSize(13*panelScale);

  text(
    "GOT IT",
    tiltTutorialButton.x+tiltTutorialButton.w/2,
    tiltTutorialButton.y+tiltTutorialButton.h/2
  );

  pop();
}

function handleTiltTutorialPress(x,y){
  if(!tiltTutorialOpen){return false;}
  if(millis()<tiltTutorialInputBlockedUntil){return true;}

  if(insideButton(x,y,tiltTutorialButton)){
    tiltTutorialSeen=true;
    closeTiltTutorial();
    tiltTutorialInputBlockedUntil=millis()+250;
    activateBrushTiltAdjustment();
  }

  return true;
}

function activateBrushTiltAdjustment(){

  if(window.sensorsEnabled){

    brushPermissionPending=false;
    brushAdjustmentActive=true;
    tiltBaseline=rotationY;

  }else{

    brushAdjustmentActive=false;
    brushPermissionPending=true;
    enableGyroTap("Tap to enable tilt controls");
  }
}

function handleToolControlPress(x,y){

  if(tiltTutorialOpen){return true;}

  const settings=getActiveToolSettings();

  for(let i=0;i<paletteButtons.length;i++){

    if(insideButton(x,y,paletteButtons[i])){

      // Selecting a colour exits eraser mode.

      mouseReleased();
      eraserMode=false;
      settings.brushColor=DRAWING_PALETTE[i].color;

      return true;
    }
  }

  if(drawingMode&&insideButton(x,y,eraserButton)){

    mouseReleased();
    eraserMode=!eraserMode;
    brushAdjustmentActive=false;

    return true;
  }

  if(insideButton(x,y,brushSizeButton)){

    if(brushAdjustmentActive){

      brushAdjustmentActive=false;
      brushPermissionPending=false;

    }else if(!tiltTutorialSeen){

      openTiltTutorial();

    }else{

      activateBrushTiltAdjustment();
    }

    return true;
  }

  const sliderHitArea={
    x:brushSizeTrack.x,
    y:brushSizeTrack.y-10,
    w:brushSizeTrack.w,
    h:28
  };

  if(insideButton(x,y,sliderHitArea)){

    const ratio=constrain(
      (x-brushSizeTrack.x)/brushSizeTrack.w,0,1
    );

    settings.brushSize=Math.round(
      map(ratio,0,1,MIN_BRUSH_SIZE,MAX_BRUSH_SIZE)
    );

    brushAdjustmentActive=false;
    brushPermissionPending=false;

    return true;
  }

  if(insideButton(x,y,zoomOutButton)){

    if(drawingMode){

      settings.zoomLevel=max(
        MIN_ZOOM,
        (Number(settings.zoomLevel)||MAX_ZOOM)-ZOOM_STEP
      );
    }

    return true;
  }

  if(insideButton(x,y,zoomInButton)){

    if(drawingMode){

      settings.zoomLevel=min(
        MAX_ZOOM,
        (Number(settings.zoomLevel)||MAX_ZOOM)+ZOOM_STEP
      );
    }

    return true;
  }

  return false;
}

function updateBrushSizeFromTilt(){

  if(
    tiltTutorialOpen||
    !brushAdjustmentActive||
    !window.sensorsEnabled||
    !window.shareConnected
  ){
    return;
  }

  let difference=rotationY-tiltBaseline;

  if(difference>180){difference-=360;}
  if(difference<-180){difference+=360;}

  difference=constrain(difference,-30,30);

  const newSize=Math.round(
    map(difference,-30,30,MIN_BRUSH_SIZE,MAX_BRUSH_SIZE)
  );

  const settings=getActiveToolSettings();

  if(settings.brushSize!==newSize){
    settings.brushSize=newSize;
  }
}

function userSetupComplete(){

  if(brushPermissionPending){

    brushPermissionPending=false;

    if(window.sensorsEnabled&&!tiltTutorialOpen){
      brushAdjustmentActive=true;
      tiltBaseline=rotationY;
    }
  }

  if(activeMode==="menu"){
    pendingModeSelection=null;
    pendingModeTime=0;
    modeInputBlockedUntil=millis()+500;
  }
}

// Local eraser

function getEraserRadius(){
  return max(
    12,
    (Number(getActiveToolSettings().brushSize)||4)*2.5
  );
}

function getStrokeScreenPoint(point){

  const zoom=constrain(
    Number(getActiveToolSettings().zoomLevel)||MAX_ZOOM,
    MIN_ZOOM,MAX_ZOOM
  );

  return{
    x:canvasArea.x+(point.x-0.5)*canvasArea.baseDiameter*zoom,
    y:canvasArea.y+(point.y-0.5)*canvasArea.baseDiameter*zoom
  };
}

function distanceToSegment(px,py,ax,ay,bx,by){

  const dx=bx-ax;
  const dy=by-ay;

  if(dx===0&&dy===0){
    return dist(px,py,ax,ay);
  }

  const t=constrain(
    ((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy),
    0,1
  );

  return dist(px,py,ax+t*dx,ay+t*dy);
}

function strokeTouchesEraser(strokeData,x,y){

  if(!strokeData||!Array.isArray(strokeData.points)||!strokeData.points.length){
    return false;
  }

  const radius=getEraserRadius()+(Number(strokeData.weight)||4)/2;
  const points=strokeData.points;

  if(points.length===1){

    const point=getStrokeScreenPoint(points[0]);

    return dist(x,y,point.x,point.y)<=radius;
  }

  for(let i=0;i<points.length-1;i++){

    const a=getStrokeScreenPoint(points[i]);
    const b=getStrokeScreenPoint(points[i+1]);

    if(distanceToSegment(x,y,a.x,a.y,b.x,b.y)<=radius){
      return true;
    }
  }

  return false;
}

function eraseLocalStrokesAt(x,y){

  if(!drawingMode||!eraserMode){return;}

  for(let i=localStrokes.length-1;i>=0;i--){

    if(strokeTouchesEraser(localStrokes[i],x,y)){
      localStrokes.splice(i,1);
    }
  }

  if(currentStroke&&strokeTouchesEraser(currentStroke,x,y)){
    currentStroke=null;
  }
}

function drawEraserCursor(){

  if(!insideDrawingCircle(mouseX,mouseY)){return;}

  noFill();
  stroke(255,230,109,210);
  strokeWeight(1.5);

  circle(mouseX,mouseY,getEraserRadius()*2);
}// ==================================================
// ORIGINAL DEMO BUBBLE DESIGN
// ==================================================

function createOriginalBubbleDecorations(){

  const ovals=[];
  const sparkles=[];

  for(const c of ORIGINAL_BUBBLE_COLOURS){

    const angle=random(360);
    const distance=random(0.05,0.28);

    ovals.push({
      x:cos(angle)*distance,
      y:sin(angle)*distance,
      width:random(0.30,0.72),
      height:random(0.25,0.65),
      rotation:random(-30,30),
      r:c[0],
      g:c[1],
      b:c[2],
      alpha:random(18,48)
    });
  }

  const sparkleCount=floor(random(8,14));

  for(let i=0;i<sparkleCount;i++){

    const angle=random(360);
    const distance=random(0.25,0.45);

    sparkles.push({
      x:cos(angle)*distance,
      y:sin(angle)*distance,
      size:random(0.012,0.035),
      alpha:random(100,220),
      rotation:random(360),
      softness:random(0.7,1.3),
      edgeAngle:angle
    });
  }

  return{ovals,sparkles};
}

// Four-point sparkle from the original demo.

function drawOriginalSparkle(x,y,size,alpha,rotation=0){

  push();

  translate(x,y);
  rotate(rotation);

  noStroke();
  fill(255,255,255,alpha);

  beginShape();

  vertex(0,-size);
  vertex(size*0.25,-size*0.25);
  vertex(size,0);
  vertex(size*0.25,size*0.25);
  vertex(0,size);
  vertex(-size*0.25,size*0.25);
  vertex(-size,0);
  vertex(-size*0.25,-size*0.25);

  endShape(CLOSE);

  pop();
}

// Original rainbow edge.
// Angles match the original demo.

function drawOriginalRainbowEdge(x,y,size,alpha,weight){

  push();

  noFill();
  strokeWeight(weight);

  stroke(0,220,255,alpha);
  arc(x,y,size,size,200,285);

  stroke(170,80,255,alpha);
  arc(x,y,size,size,285,350);

  stroke(255,90,190,alpha);
  arc(x,y,size,size,350,415);

  stroke(80,150,255,alpha);
  arc(x,y,size,size,55,130);

  stroke(100,255,190,alpha);
  arc(x,y,size,size,130,200);

  pop();
}

// Compatibility helper for the existing interface.

function drawRainbowRing(x,y,size,alpha,weight){
  drawOriginalRainbowEdge(x,y,size,alpha,weight);
}

// ==================================================
// LARGE BUBBLE
// Full effects for waiting and discovery.
// Reduced edge effects for displaying artwork.
// ==================================================

function drawOriginalLargeBubble(
  x,y,size,decorations,subtle=false,opacity=1
){

  const decor=decorations||
    mainBubbleDecorations||
    createOriginalBubbleDecorations();

  push();

  translate(x,y);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.arc(0,0,size/2,0,Math.PI*2);
  drawingContext.clip();

  noStroke();

  // Preserve a quiet, dark drawing surface
  // when decorations are reduced.

  if(subtle){
    fill(16,18,22,255*opacity);
  }else{
    fill(5,25,35,245*opacity);
  }

  circle(0,0,size);

  // Full original coloured interior glows.

  if(!subtle){

    for(const oval of decor.ovals){

      push();

      translate(oval.x*size,oval.y*size);
      rotate(oval.rotation);

      noStroke();

      fill(
        oval.r,
        oval.g,
        oval.b,
        oval.alpha*opacity
      );

      ellipse(
        0,0,
        size*oval.width,
        size*oval.height
      );

      pop();
    }

  }else{

    // Restrict faint coloured glows to the
    // outer edge of the bubble.

    drawingContext.save();
    drawingContext.beginPath();

    drawingContext.arc(
      0,0,size*0.50,0,Math.PI*2
    );

    drawingContext.arc(
      0,0,size*0.43,0,Math.PI*2
    );

    drawingContext.clip("evenodd");

    const edgeColours=[
      [0,220,255],
      [170,80,255],
      [255,80,180],
      [100,255,190]
    ];

    for(let i=0;i<edgeColours.length;i++){

      const angle=i*90+35;
      const c=edgeColours[i];

      noStroke();
      fill(c[0],c[1],c[2],20*opacity);

      ellipse(
        cos(angle)*size*0.42,
        sin(angle)*size*0.42,
        size*0.24,
        size*0.19
      );
    }

    drawingContext.restore();
  }

  // Rainbow edge.

  drawOriginalRainbowEdge(
    0,0,
    size*0.94,
    (subtle?100:150)*opacity,
    max(1,size*(subtle?0.009:0.018))
  );

  noStroke();

  if(!subtle){

    // Original main reflections.

    fill(255,255,255,120*opacity);

    ellipse(
      -size*0.23,
      -size*0.27,
      size*0.16,
      size*0.08
    );

    ellipse(
      -size*0.17,
      -size*0.20,
      size*0.07,
      size*0.035
    );

    fill(255,255,255,80*opacity);

    ellipse(
      size*0.27,
      size*0.28,
      size*0.055,
      size*0.055
    );

    ellipse(
      size*0.30,
      size*0.23,
      size*0.025,
      size*0.025
    );

  }else{

    // Smaller reflections, positioned
    // closer to the outer edge.

    fill(255,255,255,65*opacity);

    ellipse(
      -size*0.29,
      -size*0.33,
      size*0.10,
      size*0.04
    );

    fill(255,255,255,40*opacity);

    circle(
      size*0.31,
      size*0.30,
      size*0.03
    );
  }

  // Restore the original whimsical sparkles.

  if(!subtle){

    for(const sparkle of decor.sparkles){

      drawOriginalSparkle(
        sparkle.x*size,
        sparkle.y*size,
        size*sparkle.size*sparkle.softness,
        sparkle.alpha*opacity,
        sparkle.rotation
      );
    }

    // Original extra star points.

    for(let i=0;i<5;i++){

      const angle=i*72+20;

      const distance=
        0.32+sin(i*47)*0.06;

      noStroke();
      fill(255,255,255,90*opacity);

      circle(
        cos(angle)*distance*size,
        sin(angle)*distance*size,
        size*0.008
      );
    }

  }else{

    // Only small, low-opacity edge sparkles
    // when drawing or viewing completed artwork.

    const count=min(4,decor.sparkles.length);

    for(let i=0;i<count;i++){

      const sparkle=decor.sparkles[i];

      const angle=sparkle.edgeAngle;
      const distance=size*0.455;

      drawOriginalSparkle(
        cos(angle)*distance,
        sin(angle)*distance,
        size*0.009,
        65*opacity,
        sparkle.rotation
      );
    }
  }

  drawingContext.restore();

  pop();
}

// ==================================================
// ORIGINAL SMALL BUBBLE
// Adapted from drawFinalBubble() in the demo.
// ==================================================

function drawOriginalSmallBubble(b,overallAlpha=1){

  push();

  translate(b.x,b.y);
  rotate(b.rotation||0);

  const alpha=(b.alpha||160)*overallAlpha;

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.arc(0,0,b.size/2,0,Math.PI*2);
  drawingContext.clip();

  // Original dark transparent interior.

  noStroke();
  fill(5,25,35,150*overallAlpha);
  ellipse(0,0,b.size,b.size);

  // Original overlapping coloured glows.

  fill(0,220,255,25*overallAlpha);

  ellipse(
    -b.size*0.15,
    -b.size*0.15,
    b.size*0.7,
    b.size*0.6
  );

  fill(170,80,255,25*overallAlpha);

  ellipse(
    b.size*0.15,
    0,
    b.size*0.65,
    b.size*0.7
  );

  fill(255,80,180,20*overallAlpha);

  ellipse(
    0,
    b.size*0.18,
    b.size*0.7,
    b.size*0.5
  );

  drawOriginalRainbowEdge(
    0,0,
    b.size*0.94,
    alpha,
    max(1,b.size*0.012)
  );

  // Original white reflections.

  noStroke();
  fill(255,255,255,120*overallAlpha);

  ellipse(
    -b.size*0.22,
    -b.size*0.25,
    b.size*0.18,
    b.size*0.09
  );

  fill(255,255,255,70*overallAlpha);

  ellipse(
    b.size*0.25,
    b.size*0.25,
    b.size*0.06,
    b.size*0.06
  );

  drawingContext.restore();

  pop();
}

// ==================================================
// ORIGINAL LIQUID POP ANIMATION
// Adapted from the demo's final bubble wave.
// ==================================================

function createOriginalPop(x,y,size){

  const popDroplets=[];

  const scaleFactor=constrain(size/65,0.55,2.5);

  for(let i=0;i<20;i++){

    const angle=random(360);
    const speed=random(1,4.5)*scaleFactor;

    popDroplets.push({
      x,y,
      vx:cos(angle)*speed,
      vy:sin(angle)*speed,
      size:random(2,6)*scaleFactor,
      r:random(100,255),
      g:random(100,255),
      b:random(180,255),
      alpha:220
    });
  }

  return{
    x,y,size,
    startTime:millis(),
    lastTime:millis(),
    droplets:popDroplets
  };
}

function drawOriginalPopAnimation(animation){

  if(!animation){return true;}

  const elapsed=millis()-animation.startTime;

  const progress=constrain(
    elapsed/BUBBLE_POP_DURATION,
    0,1
  );

  if(progress>=1){
    return true;
  }

  const eased=1-pow(1-progress,3);

  const centerX=animation.x;
  const centerY=animation.y;

  const effectScale=constrain(
    animation.size*4.6,
    120,
    min(width,height)*1.2
  );

  const now=millis();

  const frameStep=constrain(
    (now-animation.lastTime)/16.667,
    0,3
  );

  animation.lastTime=now;

  push();

  // Original 14 white splash streaks.

  for(let i=0;i<14;i++){

    const angle=
      i*(360/14)+sin(i*41)*12;

    const delay=(i%4)*0.035;

    const splashProgress=constrain(
      (progress-delay)/(1-delay),
      0,1
    );

    const splashEased=
      1-pow(1-splashProgress,2.5);

    const innerDistance=effectScale*0.02;

    const outerDistance=
      effectScale*(0.10+(i%3)*0.035);

    const startDistance=
      innerDistance+splashEased*outerDistance;

    const streakLength=
      effectScale*(0.015+splashEased*0.035);

    const startX=
      centerX+cos(angle)*startDistance;

    const startY=
      centerY+sin(angle)*startDistance;

    const endX=
      centerX+cos(angle)*(startDistance+streakLength);

    const endY=
      centerY+sin(angle)*(startDistance+streakLength);

    const alpha=
      190*(1-splashProgress);

    stroke(255,255,255,alpha);
    strokeWeight(max(1,effectScale*0.004));
    strokeCap(ROUND);

    line(startX,startY,endX,endY);
  }

  // Original five coloured splash streaks.

  const splashColours=[
    [0,220,255],
    [170,80,255],
    [255,80,180],
    [100,255,190],
    [255,230,100]
  ];

  for(let i=0;i<splashColours.length;i++){

    const angle=i*72+18;

    const splashProgress=constrain(
      progress-i*0.045,
      0,1
    );

    const splashEased=
      1-pow(1-splashProgress,2.5);

    const distance=
      effectScale*(0.035+splashEased*0.18);

    const length=
      effectScale*(0.02+splashEased*0.02);

    const x1=centerX+cos(angle)*distance;
    const y1=centerY+sin(angle)*distance;

    const x2=centerX+cos(angle)*(distance+length);
    const y2=centerY+sin(angle)*(distance+length);

    stroke(
      splashColours[i][0],
      splashColours[i][1],
      splashColours[i][2],
      170*(1-splashProgress)
    );

    strokeWeight(max(1.5,effectScale*0.006));
    strokeCap(ROUND);

    line(x1,y1,x2,y2);
  }

  // Original central flash.

  noStroke();
  fill(255,255,255,170*(1-progress));

  const flashSize=effectScale*0.07*eased;

  ellipse(
    centerX,centerY,
    flashSize,flashSize
  );

  // Original elongated droplets, with
  // movement adjusted to frame time.

  for(const d of animation.droplets){

    d.x+=d.vx*frameStep;
    d.y+=d.vy*frameStep;
    d.vy+=0.018*frameStep;

    d.alpha*=pow(0.985,frameStep);

    const direction=atan2(d.vy,d.vx);

    push();

    translate(d.x,d.y);
    rotate(direction);

    noStroke();

    fill(
      d.r,
      d.g,
      d.b,
      d.alpha*(1-progress)
    );

    ellipse(
      0,0,
      d.size*2.8,
      d.size*1.7
    );

    fill(
      255,255,255,
      d.alpha*0.35*(1-progress)
    );

    ellipse(
      -d.size*0.35,
      -d.size*0.25,
      d.size*0.55,
      d.size*0.25
    );

    pop();
  }

  pop();

  return false;
}

// ==================================================
// COLLECTIVE WAITING BUBBLES
// Existing quantities and movement retained.
// ==================================================

function createWaitingBubbles(){

  waitingBubbles=[];

  for(let i=0;i<WAITING_BUBBLE_COUNT;i++){
    waitingBubbles.push(makeWaitingBubble());
  }
}

function makeWaitingBubble(){

  const size=random(25,55);

  let x=width/2;
  let y=height/2;
  let found=false;

  for(let attempt=0;attempt<100;attempt++){

    x=random(18+size/2,width-18-size/2);

    y=random(
      110+size/2,
      max(140+size/2,height-115-size/2)
    );

    if(
      !canvasArea||
      dist(x,y,canvasArea.x,canvasArea.y)>
      canvasArea.radius+size*0.55
    ){
      found=true;
      break;
    }
  }

  if(!found){
    x=random(width);
    y=random(height);
  }

  return{
    x,y,size,
    speed:random(0.35,1.15),
    phase:random(360),
    drift:random(0.2,0.65),
    rotation:random(360),
    rotationSpeed:random(-0.35,0.35),
    alpha:random(100,190),
    popping:false
  };
}

function updateWaitingBubbles(){

  for(let i=0;i<waitingBubbles.length;i++){

    const b=waitingBubbles[i];

    if(b.popping){continue;}

    b.y-=b.speed;
    b.x+=sin(frameCount*0.7+b.phase)*b.drift;
    b.rotation+=b.rotationSpeed;

    b.x=constrain(
      b.x,b.size/2,width-b.size/2
    );

    if(
      canvasArea&&
      dist(b.x,b.y,canvasArea.x,canvasArea.y)<
      canvasArea.radius+b.size*0.55
    ){
      b.y-=b.speed+0.5;
    }

    if(b.y<-b.size){

      waitingBubbles[i]=makeWaitingBubble();
      waitingBubbles[i].y=height+random(20,100);
    }
  }
}

function drawWaitingBubbles(){

  for(const b of waitingBubbles){

    if(!b.popping){
      drawWaitingBubble(b);
    }
  }
}

function drawWaitingBubble(b){

  // Use the original demo bubble instead
  // of the simplified rainbow outline.

  drawOriginalSmallBubble(b,1);
}

function popWaitingBubble(b){

  if(b.popping){return;}

  b.popping=true;

  const animation=createOriginalPop(
    b.x,b.y,b.size
  );

  animation.bubble=b;

  bubblePopAnimations.push(animation);

  const state=activeMode==="worldwide"?
    getWorldwideState():
    getGroupState();

  if(state&&window.shareConnected){

    state.bubblePopCount=
      (Number(state.bubblePopCount)||0)+1;
  }
}

function drawBubblePopAnimations(){

  for(let i=bubblePopAnimations.length-1;i>=0;i--){

    const animation=bubblePopAnimations[i];

    const finished=
      drawOriginalPopAnimation(animation);

    if(finished){

      bubblePopAnimations.splice(i,1);

      const index=
        waitingBubbles.indexOf(animation.bubble);

      if(index!==-1){

        waitingBubbles[index]=makeWaitingBubble();

        waitingBubbles[index].y=
          height+random(30,100);
      }
    }
  }
}

// ==================================================
// COLLECTIVE VERSION HISTORY
// Reduced effects keep artwork clearly visible.
// ==================================================

function getVersionId(snapshot){

  if(snapshot?.id!==undefined){
    return String(snapshot.id);
  }

  if(snapshot?.version!==undefined){
    return "version-"+snapshot.version;
  }

  return null;
}

function syncVersionBubbles(){

  if(activeMode!=="group"||!window.shareConnected){
    return;
  }

  const data=getSharedData();

  for(const snapshot of data.versions){

    const id=getVersionId(snapshot);

    if(!id||seenVersionIds.has(id)){
      continue;
    }

    seenVersionIds.add(id);

    versionBubbles.push(
      makeVersionBubble(snapshot,id)
    );
  }
}

function makeVersionBubble(snapshot,id){

  const size=random(
    VERSION_BUBBLE_MIN_SIZE,
    VERSION_BUBBLE_MAX_SIZE
  );

  return{
    id,snapshot,
    x:random(size/2+12,width-size/2-12),
    y:height+random(30,100),
    size,
    speed:random(
      VERSION_BUBBLE_SPEED_MIN,
      VERSION_BUBBLE_SPEED_MAX
    ),
    drift:random(0.2,0.55),
    phase:random(360),
    rotation:random(360),
    rotationSpeed:random(-0.25,0.25),
    alpha:random(150,210),
    decorations:createOriginalBubbleDecorations()
  };
}

function updateVersionBubbles(){

  for(let i=versionBubbles.length-1;i>=0;i--){

    const b=versionBubbles[i];

    b.y-=b.speed;
    b.x+=sin(frameCount*0.6+b.phase)*b.drift;
    b.rotation+=b.rotationSpeed;

    b.x=constrain(
      b.x,b.size/2,width-b.size/2
    );

    if(b.y<-b.size){

      versionBubbles.splice(i,1);
    }
  }
}

function drawVersionBubbles(){

  for(const b of versionBubbles){
    drawVersionBubble(b);
  }
}

function drawVersionBubble(b){

  // Subtle bubble appearance around the
  // miniature artwork.

  drawOriginalLargeBubble(
    b.x,b.y,b.size,
    b.decorations,
    true,
    1
  );

  const drawingDiameter=b.size*0.80;

  const previewArea={
    x:b.x,
    y:b.y,
    radius:drawingDiameter/2,
    diameter:drawingDiameter,
    baseDiameter:drawingDiameter
  };

  const snapshot=b.snapshot;

  if(snapshot&&Array.isArray(snapshot.strokes)){

    for(const strokeData of snapshot.strokes){

      drawStroke(
        strokeData,
        snapshot.zoomLevel||MAX_ZOOM,
        previewArea
      );
    }
  }
}

// ==================================================
// EXPANDED VERSION PREVIEW
// ==================================================

function openVersionPreview(bubble){

  if(
    !bubble||
    activeVersionPreview||
    tiltTutorialOpen
  ){
    return;
  }

  const index=versionBubbles.indexOf(bubble);

  if(index!==-1){
    versionBubbles.splice(index,1);
  }

  const blurredBackground=get();

  blurredBackground.filter(BLUR,2);

  activeVersionPreview={
    snapshot:bubble.snapshot,
    x:bubble.x,
    y:bubble.y,
    startSize:bubble.size,
    startTime:millis(),
    background:blurredBackground,
    popping:false,
    popStartTime:0,
    popAnimation:null,
    decorations:
      bubble.decorations||
      createOriginalBubbleDecorations(),
    displayX:bubble.x,
    displayY:bubble.y,
    displaySize:bubble.size
  };
}

function drawVersionPreview(){

  if(!activeVersionPreview){return;}

  const preview=activeVersionPreview;

  const elapsed=
    millis()-preview.startTime;

  if(preview.background){

    image(
      preview.background,
      0,0,width,height
    );
  }

  noStroke();
  fill(0,185);
  rect(0,0,width,height);

  const maximumSize=
    min(width-64,height*0.42,330);

  const expandProgress=constrain(
    elapsed/VERSION_PREVIEW_EXPAND_TIME,
    0,1
  );

  const easedExpansion=
    1-pow(1-expandProgress,3);

  const previewSize=lerp(
    preview.startSize,
    maximumSize,
    easedExpansion
  );

  const previewX=constrain(
    preview.x,
    previewSize/2+12,
    width-previewSize/2-12
  );

  const previewY=constrain(
    preview.y,
    previewSize/2+65,
    height-previewSize/2-65
  );

  preview.displayX=previewX;
  preview.displayY=previewY;
  preview.displaySize=previewSize;

  // Version previews use the same restored
  // liquid splash when popped.

  if(preview.popping){

    const finished=
      drawOriginalPopAnimation(preview.popAnimation);

    if(finished){
      activeVersionPreview=null;
    }

    return;
  }

  // Keep visual effects at the edges.

  drawOriginalLargeBubble(
    previewX,
    previewY,
    previewSize,
    preview.decorations,
    true,
    1
  );

  const drawingDiameter=previewSize*0.82;

  const previewArea={
    x:previewX,
    y:previewY,
    radius:drawingDiameter/2,
    diameter:drawingDiameter,
    baseDiameter:drawingDiameter
  };

  const snapshot=preview.snapshot;

  if(snapshot&&Array.isArray(snapshot.strokes)){

    for(const strokeData of snapshot.strokes){

      drawStroke(
        strokeData,
        snapshot.zoomLevel||MAX_ZOOM,
        previewArea
      );
    }
  }

  if(expandProgress>=0.92){

    const labelAlpha=map(
      expandProgress,0.92,1,0,255
    );

    drawCurvedVersionLabel(
      "VERSION "+snapshot.version,
      previewX,
      previewY,
      previewSize*0.57,
      labelAlpha
    );

    noStroke();
    fill(255,255,255,labelAlpha);
    textAlign(CENTER,CENTER);
    textSize(12);

    text(
      window.sensorsEnabled?
        "SHAKE TO POP":
        "TAP TO POP",
      previewX,
      previewY+previewSize/2+30
    );
  }
}

function drawCurvedVersionLabel(
  label,x,y,radius,alpha
){

  push();

  textFont("Arial");
  textSize(13);
  textStyle(BOLD);
  textAlign(CENTER,CENTER);
  fill(255,255,255,alpha);
  noStroke();

  const totalWidth=textWidth(label);

  const angleSpan=min(
    125,
    (totalWidth/radius)*57.2958
  );

  let currentWidth=0;

  for(let i=0;i<label.length;i++){

    const character=label[i];

    const characterWidth=
      textWidth(character);

    const characterCenter=
      currentWidth+characterWidth/2;

    const angle=map(
      characterCenter,
      0,totalWidth,
      -90-angleSpan/2,
      -90+angleSpan/2
    );

    push();

    translate(
      x+cos(angle)*radius,
      y+sin(angle)*radius
    );

    rotate(angle+90);

    text(character,0,0);

    pop();

    currentWidth+=characterWidth;
  }

  pop();
}

function popVersionPreview(){

  if(
    !activeVersionPreview||
    activeVersionPreview.popping
  ){
    return;
  }

  const preview=activeVersionPreview;

  if(
    millis()-preview.startTime<
    VERSION_PREVIEW_EXPAND_TIME
  ){
    return;
  }

  if(
    millis()-lastVersionShake<
    VERSION_PREVIEW_SHAKE_COOLDOWN
  ){
    return;
  }

  lastVersionShake=millis();

  preview.popping=true;
  preview.popStartTime=millis();

  // Begin the splash at the actual expanded
  // bubble's position, not its original
  // floating position.

  preview.popAnimation=createOriginalPop(
    preview.displayX,
    preview.displayY,
    preview.displaySize
  );

  const state=getGroupState();

  if(state&&window.shareConnected){

    state.bubblePopCount=
      (Number(state.bubblePopCount)||0)+1;
  }
}

// Existing shake interactions

function deviceShaken(){

  if(tiltTutorialOpen){return;}

  if(activeMode==="group"&&activeVersionPreview){

    popVersionPreview();
    return;
  }

  if(
    activeMode==="worldwide"&&
    worldwidePage==="response"&&
    !drawingMode&&
    window.shareConnected
  ){

    if(millis()-anonymousRevealTime<450){
      return;
    }

    if(millis()-anonymousLastShake<850){
      return;
    }

    anonymousLastShake=millis();

    beginIndependentResponse();
  }
}// ==================================================
// COLLECTIVE PRESENCE
// ==================================================

function publishCollectivePresence(){

  if(!window.me){return;}

  window.me.bpMode=activeMode;
  window.me.bpEntry=activeMode==="group"?bpEntry:null;
  window.me.bpJoinedAt=bpJoinedAt;
  window.me.bpRequest=bpPending;
}

function liveCollectivePresence(){

  if(!window.shareConnected){return[];}

  const others=
    Array.isArray(window.guests)?window.guests:[];

  const records=[window.me,...others].filter(
    p=>p?.bpMode==="group"&&
    typeof p.bpEntry==="string"&&p.bpEntry
  );

  const unique=new Map(
    records.map(p=>[p.bpEntry,p])
  );

  return [...unique.values()].sort(
    (a,b)=>
      (Number(a.bpJoinedAt)||0)-
      (Number(b.bpJoinedAt)||0)||
      a.bpEntry.localeCompare(b.bpEntry)
  );
}

function getTurnSystem(){
  return getGroupState()?.turnSystem||null;
}

function freshTurnSystem(){

  return{
    session:worldwideId(),
    phase:"lobby",
    roster:[],
    nextNumber:1,
    current:null,
    turnId:null,
    deadline:0,
    notice:null,
    emptySince:0,
    round:1,
    voteId:null,
    appreciationUntil:0,
    voteResult:null,
    restartAt:0
  };
}

// ==================================================
// ROUND COMPLETION AND VOTING
// ==================================================

function isCollectiveFinalPhase(q){

  return[
    "complete",
    "appreciation",
    "voting",
    "restart",
    "ended"
  ].includes(q?.phase);
}

function collectiveVoteCounts(q){

  const roster=q?.roster||[];

  const yes=roster.filter(
    p=>p.vote==="yes"
  ).length;

  const no=roster.filter(
    p=>p.vote==="no"
  ).length;

  return{
    yes,
    no,
    total:roster.length,
    cast:yes+no
  };
}

function beginCollectiveAppreciation(q,now){

  q.phase="appreciation";
  q.current=null;
  q.turnId=null;
  q.deadline=0;
  q.notice=null;

  q.round=Number(q.round)||1;
  q.voteId=worldwideId();

  q.appreciationUntil=
    now+APPRECIATION_MS;

  q.voteResult=null;
  q.restartAt=0;

  q.roster.forEach(p=>{
    p.vote=null;
  });
}

function requestCollectiveVote(choice){

  const q=getTurnSystem();

  const mine=q?.roster?.find(
    p=>p.id===bpEntry
  );

  if(
    !window.shareConnected||
    activeMode!=="group"||
    q?.phase!=="voting"||
    !mine||
    mine.vote||
    bpPending||
    !["yes","no"].includes(choice)
  ){
    return;
  }

  bpPending={
    id:worldwideId(),
    type:"vote",
    session:q.session,
    voteId:q.voteId,
    choice,
    at:Date.now()
  };

  publishCollectivePresence();
}

function updateCollectiveVoting(q,map,now){

  for(const p of q.roster){

    const r=map.get(p.id)?.bpRequest;

    if(
      !p.vote&&
      r?.type==="vote"&&
      r.session===q.session&&
      r.voteId===q.voteId&&
      ["yes","no"].includes(r.choice)
    ){
      p.vote=r.choice;
    }
  }

  const c=collectiveVoteCounts(q);

  if(!c.total){return;}

  const yesWins=c.yes>c.total/2;
  const noWins=c.no>c.total/2;

  if(
    yesWins||
    noWins||
    c.cast===c.total
  ){

    q.voteResult={
      ...c,
      choice:yesWins?"yes":"no",
      tie:!yesWins&&!noWins
    };

    q.phase=yesWins?"restart":"ended";

    q.restartAt=
      yesWins?now+ROUND_RESULT_MS:0;
  }
}

function restartCollectiveRound(q,now){

  const next=q.roster.find(
    p=>!p.missingSince
  );

  if(!next){return;}

  q.round=(Number(q.round)||1)+1;

  q.roster.forEach(p=>{
    p.done=false;
    p.vote=null;
  });

  q.voteId=null;
  q.voteResult=null;
  q.restartAt=0;
  q.appreciationUntil=0;

  // Preserve existing artwork, versions,
  // turn count and zoom for the next round.

  beginCollectiveReady(q,next,now);
}

// ==================================================
// COLLECTIVE TURN MANAGEMENT
// ==================================================

function nextCollectivePlayer(q){

  return q.roster.find(
    p=>!p.done&&!p.missingSince
  )||null;
}

function beginCollectiveReady(q,p,now){

  if(!p){

    beginCollectiveAppreciation(q,now);
    return;
  }

  q.phase="ready";
  q.current=p.id;
  q.turnId=worldwideId();
  q.deadline=now+TURN_WAIT_MS;
  q.notice=null;
}

function requestFor(p,q,type){

  const r=p?.bpRequest;

  return r?.type===type&&
    r.session===q.session&&
    (
      type==="volunteer"||
      r.turnId===q.turnId
    )?r:null;
}

function completeCollectiveTurn(
  q,group,kind,marks,now
){

  const player=q.roster.find(
    p=>p.id===q.current
  );

  if(player){
    player.done=true;
  }

  const turn=
    (Number(group.turnCount)||0)+1;

  if(
    kind==="finished"&&
    Array.isArray(marks)&&
    marks.length
  ){

    const version=
      (Number(group.version)||0)+1;

    const strokes=
      cloneData(group.strokes||[])
        .concat(cloneData(marks));

    group.strokes=strokes;
    group.version=version;
    group.lastAction="edited";

    group.versions=
      cloneData(group.versions||[]).concat([
        {
          id:q.turnId,
          version,
          turn,
          zoomLevel:
            Number(group.zoomLevel)||MAX_ZOOM,
          strokes:cloneData(strokes)
        }
      ]);

  }else{

    group.lastAction="passed";

    if(kind==="finished"){
      kind="passed";
    }
  }

  group.turnCount=turn;
  group.drawingLock=null;

  q.phase="transition";

  q.notice={
    turn,
    kind,
    until:now+TURN_NOTICE_MS
  };

  q.deadline=0;
  q.current=null;
}

// ==================================================
// HOST-COORDINATED QUEUE
// ==================================================

function tickCollectiveHost(){

  const now=Date.now();

  if(
    !window.shareConnected||
    !window.shareIsHost
  ){

    bpWasHost=false;
    return;
  }

  if(!bpWasHost){

    bpWasHost=true;
    bpHostSince=now;
    bpNextTick=0;
  }

  if(
    now-bpHostSince<HOST_SETTLE_MS||
    now<bpNextTick
  ){
    return;
  }

  bpNextTick=now+100;

  const group=getGroupState();

  if(!group){return;}

  const live=liveCollectivePresence();

  const map=new Map(
    live.map(p=>[p.bpEntry,p])
  );

  const signature=
    live.map(p=>p.bpEntry).join("|");

  if(signature!==bpLastPresenceSignature){

    bpLastPresenceSignature=signature;
    bpPresenceChangedAt=now;
  }

  let q=getTurnSystem()?
    cloneData(getTurnSystem()):
    freshTurnSystem();

  const original=JSON.stringify(q);

  if(
    now-bpPresenceChangedAt<HOST_SETTLE_MS
  ){
    return;
  }

  // Reconnection grace period.

  for(const p of q.roster){

    if(map.has(p.id)){

      p.missingSince=0;

    }else if(!p.missingSince){

      p.missingSince=now;
    }
  }

  const allOldGone=
    q.roster.length>0&&
    q.roster.every(
      p=>
        !map.has(p.id)&&
        now-p.missingSince>=PRESENCE_GRACE_MS
    );

  if(allOldGone){

    q=freshTurnSystem();
    group.drawingLock=null;

  }else if(
    q.roster.length&&
    q.roster.every(p=>!map.has(p.id))
  ){

    if(JSON.stringify(q)!==original){

      group.turnSystem=q;
    }

    return;
  }

  const expired=q.roster.filter(
    p=>
      p.missingSince&&
      now-p.missingSince>=PRESENCE_GRACE_MS
  );

  if(
    (
      q.phase==="ready"||
      q.phase==="drawing"
    )&&
    expired.some(p=>p.id===q.current)
  ){

    completeCollectiveTurn(
      q,group,"left",null,now
    );
  }

  q.roster=q.roster.filter(
    p=>!expired.some(e=>e.id===p.id)
  );

  // Add late arrivals at the end.

  for(const person of live){

    if(
      !q.roster.some(
        p=>p.id===person.bpEntry
      )
    ){

      q.roster.push({
        id:person.bpEntry,
        number:
          q.phase==="lobby"?0:q.nextNumber++,
        done:false,
        missingSince:0,
        vote:null
      });
    }
  }

  // Volunteer-based starting player.

  if(q.phase==="lobby"){

    const volunteers=q.roster.filter(
      p=>requestFor(
        map.get(p.id),q,"volunteer"
      )
    );

    if(volunteers.length){

      volunteers.sort(
        (a,b)=>
          Number(map.get(a.id).bpRequest.at)-
          Number(map.get(b.id).bpRequest.at)||
          a.id.localeCompare(b.id)
      );

      const first=volunteers[0];

      q.roster=[
        first,
        ...q.roster.filter(p=>p.id!==first.id)
      ];

      q.roster.forEach((p,i)=>{

        p.number=i+1;
        p.done=false;
      });

      q.nextNumber=q.roster.length+1;

      // Clear only the previous Collective
      // artwork when a new session begins.

      group.strokes=[];
      group.versions=[];
      group.version=0;
      group.turnCount=0;
      group.lastAction="created";
      group.drawingLock=null;

      beginCollectiveReady(q,first,now);
    }

  }else if(q.phase==="ready"){

    const p=map.get(q.current);

    if(
      p&&requestFor(p,q,"pass")
    ){

      completeCollectiveTurn(
        q,group,"passed",null,now
      );

    }else if(
      p&&
      requestFor(p,q,"start")&&
      now<=q.deadline+250
    ){

      q.phase="drawing";
      q.deadline=0;

      group.drawingLock={
        owner:q.current,
        turnId:q.turnId
      };

    }else if(now>=q.deadline){

      completeCollectiveTurn(
        q,group,"timeout",null,now
      );
    }

  }else if(q.phase==="drawing"){

    const r=requestFor(
      map.get(q.current),q,"finish"
    );

    if(r){

      completeCollectiveTurn(
        q,group,"finished",r.marks,now
      );
    }

  }else if(
    q.phase==="transition"&&
    now>=q.notice.until
  ){

    const next=nextCollectivePlayer(q);

    if(next){

      beginCollectiveReady(q,next,now);

    }else if(
      !q.roster.some(
        p=>!p.done&&p.missingSince
      )
    ){

      beginCollectiveReady(q,null,now);
    }

  }else if(q.phase==="complete"){

    beginCollectiveAppreciation(q,now);

  }else if(
    q.phase==="appreciation"&&
    now>=q.appreciationUntil
  ){

    q.phase="voting";

  }else if(q.phase==="voting"){

    updateCollectiveVoting(q,map,now);

  }else if(
    q.phase==="restart"&&
    now>=q.restartAt
  ){

    restartCollectiveRound(q,now);
  }

  if(
    !getTurnSystem()||
    JSON.stringify(q)!==original
  ){

    group.turnSystem=q;
  }
}

// Local drawing permissions

function canStartCollectiveTurn(){

  const q=getTurnSystem();

  return !!window.shareConnected&&
    q?.phase==="ready"&&
    q.current===bpEntry&&
    !bpPending;
}

function ownsCollectiveDrawingLock(){

  const q=getTurnSystem();

  return !!window.shareConnected&&
    activeMode==="group"&&
    q?.phase==="drawing"&&
    q.current===bpEntry&&
    q.turnId===bpActiveTurn;
}

function requestCollectiveAction(type,marks){

  const q=getTurnSystem();

  if(
    !q||
    !window.shareConnected||
    !bpEntry||
    bpPending||
    !q.roster.some(p=>p.id===bpEntry)
  ){
    return;
  }

  if(
    type==="volunteer"&&
    q.phase!=="lobby"
  ){
    return;
  }

  bpPending={
    id:worldwideId(),
    type,
    session:q.session,
    turnId:q.turnId,
    at:Date.now()
  };

  if(type==="finish"){

    bpPending.marks=cloneData(marks);
  }

  publishCollectivePresence();
}

function clearCollectiveRequest(){

  bpPending=null;

  publishCollectivePresence();
}

function resetCollectiveLocalDrawing(){

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  brushAdjustmentActive=false;
  brushPermissionPending=false;
  bpActiveTurn=null;

  closeTiltTutorial();
}

function updateCollectiveDrawingLock(){

  if(!window.shareConnected){return;}

  const q=getTurnSystem();

  if(!q){return;}

  if(q.session!==bpSeenSession){

    bpSeenSession=q.session;

    seenVersionIds.clear();

    versionBubbles=[];
    activeVersionPreview=null;

    mainBubbleDecorations=
      createOriginalBubbleDecorations();

    if(drawingMode){

      resetCollectiveLocalDrawing();
    }
  }

  if(bpPending){

    const mine=q.roster.find(
      p=>p.id===bpEntry
    );

    const stale=
      bpPending.session!==q.session||
      !mine||
      (
        bpPending.type==="vote"?

          q.phase!=="voting"||
          bpPending.voteId!==q.voteId||
          !!mine.vote:

        bpPending.type==="volunteer"?

          q.phase!=="lobby":

          bpPending.turnId!==q.turnId||
          q.phase==="transition"||
          isCollectiveFinalPhase(q)||
          (
            bpPending.type==="start"&&
            q.phase==="drawing"
          )
      );

    if(stale){

      clearCollectiveRequest();
    }
  }

  // Remove overlays from the final artwork.

  if(isCollectiveFinalPhase(q)){

    activeVersionPreview=null;

    closeTiltTutorial();

    brushAdjustmentActive=false;
    brushPermissionPending=false;
  }

  const mine=
    q.phase==="drawing"&&
    q.current===bpEntry;

  if(mine&&!drawingMode){

    bpActiveTurn=q.turnId;

    drawingMode=true;
    eraserMode=false;
    localStrokes=[];
    currentStroke=null;
    activeVersionPreview=null;

  }else if(
    drawingMode&&
    (
      !mine||
      q.turnId!==bpActiveTurn
    )
  ){

    resetCollectiveLocalDrawing();
  }

  if(
    q.phase==="ready"&&
    Number(getGroupState()?.version)===0
  ){

    seenVersionIds.clear();
    versionBubbles=[];
  }
}

// Turn buttons

function startTurn(){

  if(
    !tiltTutorialOpen&&
    canStartCollectiveTurn()
  ){

    requestCollectiveAction("start");
  }
}

function passTurn(){

  if(
    !tiltTutorialOpen&&
    canStartCollectiveTurn()
  ){

    requestCollectiveAction("pass");
  }
}

function finishTurn(){

  if(
    tiltTutorialOpen||
    !ownsCollectiveDrawingLock()||
    bpPending
  ){
    return;
  }

  mouseReleased();

  requestCollectiveAction(
    "finish",localStrokes
  );
}

// ==================================================
// COLLECTIVE NOTIFICATIONS
// ==================================================

function drawCollectiveDrawingNotice(){

  const q=getTurnSystem();

  let lines=[];

  if(!window.shareConnected||!q){

    lines=["Connecting to the group..."];

  }else if(q.phase==="lobby"){

    lines=["who wants to start?"];

  }else if(
    q.phase==="ready"&&
    q.current===bpEntry
  ){

    const seconds=Math.max(
      0,
      Math.ceil(
        (q.deadline-Date.now())/1000
      )
    );

    lines=[
      "it's your turn!",
      "press MY TURN to begin",
      seconds+" seconds remaining"
    ];

  }else if(
    q.phase==="drawing"&&
    q.current!==bpEntry
  ){

    lines=["someone is drawing right now"];

  }else if(q.phase==="transition"){

    const n=nextCollectivePlayer(q);
    const notice=q.notice;

    lines=[
      "turn "+notice.turn+
      (
        notice.kind==="finished"?
          " is done!":
        notice.kind==="timeout"?
          " timed out":
        notice.kind==="left"?
          " ended — player left":
          " was passed"
      )
    ];

    if(n){

      lines.push(
        "player "+n.number+" is up next"
      );
    }
  }

  if(!lines.length||activeVersionPreview){
    return;
  }

  push();

  rectMode(CENTER);
  textAlign(CENTER,CENTER);
  textSize(14);

  noStroke();
  fill(0,220);

  const w=min(
    width-24,
    max(...lines.map(t=>textWidth(t)))+28
  );

  rect(
    canvasArea.x,
    canvasArea.y,
    w,
    lines.length*22+18,
    10
  );

  fill(WHITE);

  lines.forEach((t,i)=>{

    text(
      t,
      canvasArea.x,
      canvasArea.y+
      (i-(lines.length-1)/2)*22
    );
  });

  pop();
}

// ==================================================
// FINISHED ARTWORK SCREEN
// Always use reduced edge decorations.
// ==================================================

function drawCollectiveFinalScreen(){

  const q=getTurnSystem();

  drawHeader();

  // True = reduced effects around the edges.

  drawCircleBackground(true);

  // Artwork remains above all decorations.

  drawSharedArtwork();

  push();

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(17);

  text(
    "drawing is finished!",
    width/2,161
  );

  textSize(12);
  fill(MUTED);

  const counts=
    q.voteResult||
    collectiveVoteCounts(q);

  if(q.phase==="voting"){

    text(
      "start another round?",
      width/2,182
    );

    const mine=q.roster.find(
      p=>p.id===bpEntry
    );

    const canVote=
      window.shareConnected&&
      mine&&
      !mine.vote&&
      !bpPending;

    const yesLabel=
      "YES · "+counts.yes+
      (mine?.vote==="yes"?" ✓":"");

    const noLabel=
      "NO · "+counts.no+
      (mine?.vote==="no"?" ✓":"");

    if(canVote){

      drawButton(leftButton,yesLabel);
      drawButton(rightButton,noLabel);

    }else{

      if(mine?.vote==="yes"){

        drawSecondaryButton(
          leftButton,yesLabel
        );

      }else{

        drawDisabledCollectiveButton(
          leftButton,yesLabel
        );
      }

      if(mine?.vote==="no"){

        drawSecondaryButton(
          rightButton,noLabel
        );

      }else{

        drawDisabledCollectiveButton(
          rightButton,noLabel
        );
      }
    }

    noStroke();
    fill(MUTED);
    textAlign(CENTER,CENTER);
    textSize(11);

    text(
      counts.cast+" of "+
      counts.total+" participants voted",
      width/2,
      height-103
    );

    text(
      !window.shareConnected?
        "Reconnecting...":
      mine?.vote?
        "Vote recorded.":
      bpPending?
        "Submitting vote...":
      !mine?
        "Joining the group...":
        "Majority vote wins.",
      width/2,
      height-21
    );

  }else if(q.phase==="restart"){

    text(
      "another round is starting!",
      width/2,182
    );

    text(
      "YES "+counts.yes+
      " · NO "+counts.no,
      width/2,height-75
    );

    text(
      "Keep building on your artwork.",
      width/2,height-48
    );

  }else if(q.phase==="ended"){

    text(
      "thank you for creating together",
      width/2,182
    );

    text(
      "YES "+counts.yes+
      " · NO "+counts.no,
      width/2,height-75
    );

    text(
      q.voteResult?.tie?
        "Tie — this drawing is complete.":
        "This drawing is complete.",
      width/2,height-48
    );

    text(
      "Return to MODES whenever you're ready.",
      width/2,height-21
    );

  }else{

    text(
      "enjoy what you've made together",
      width/2,182
    );
  }

  pop();
}

// Active-round footer

function drawFooter(){

  const q=getTurnSystem();

  const registered=q?.roster?.some(
    p=>p.id===bpEntry
  );

  const lobby=
    window.shareConnected&&
    q?.phase==="lobby"&&
    registered&&
    !bpPending;

  if(lobby){

    drawButton(
      leftButton,"I'LL START"
    );

    drawDisabledCollectiveButton(
      rightButton,"PASS"
    );

  }else if(
    drawingMode&&
    ownsCollectiveDrawingLock()&&
    !bpPending
  ){

    drawDisabledCollectiveButton(
      leftButton,"DRAWING"
    );

    drawButton(
      rightButton,"FINISH"
    );

  }else if(canStartCollectiveTurn()){

    drawButton(leftButton,"MY TURN");
    drawButton(rightButton,"PASS");

  }else{

    drawDisabledCollectiveButton(
      leftButton,
      bpPending?"PLEASE WAIT...":"MY TURN"
    );

    drawDisabledCollectiveButton(
      rightButton,
      drawingMode?"FINISH":"PASS"
    );
  }

  noStroke();
  fill(MUTED);
  textAlign(CENTER,TOP);
  textSize(11);

  text(
    drawingMode?
      (
        eraserMode?
          "Erasing your own strokes. Select a colour to draw.":
          "Add to the drawing, then finish your turn."
      ):
      q?.phase==="complete"?
        "Enjoy the artwork you made together.":
        "Tap the floating bubbles while you wait.",
    width/2,height-22
  );
}

// ==================================================
// ANONYMOUS COLLECTION HELPERS
// ==================================================

function worldwideId(){

  if(
    globalThis.crypto&&
    typeof globalThis.crypto.randomUUID==="function"
  ){

    return globalThis.crypto.randomUUID();
  }

  return(
    Date.now().toString(36)+"-"+
    Math.random().toString(36).slice(2)
  );
}

function worldwideArtworks(){

  const state=getWorldwideState();

  if(!Array.isArray(state?.artworks)){
    return[];
  }

  const valid=state.artworks.filter(
    artwork=>
      artwork&&
      artwork.id&&
      Array.isArray(artwork.strokes)
  );

  const unique=new Map();

  for(const artwork of valid){

    const previous=unique.get(artwork.id);

    if(
      !previous||
      Number(artwork.version)>=
      Number(previous.version)
    ){

      unique.set(artwork.id,artwork);
    }
  }

  return Array.from(unique.values());
}

function worldwidePrompts(){

  return Array.from(
    new Set(
      DEFAULT_PROMPTS
        .map(p=>p.trim())
        .filter(Boolean)
    )
  );
}

function worldwideArtwork(id){

  if(!id){return null;}

  return worldwideArtworks().find(
    artwork=>artwork.id===id
  )||null;
}

function worldwidePick(items){

  if(!items.length){return null;}

  return items[
    Math.floor(Math.random()*items.length)
  ];
}

function anonymousShuffle(items){

  const shuffled=items.slice();

  for(let i=shuffled.length-1;i>0;i--){

    const j=Math.floor(Math.random()*(i+1));

    const temporary=shuffled[i];

    shuffled[i]=shuffled[j];
    shuffled[j]=temporary;
  }

  return shuffled;
}

function isPromptResponse(artwork){

  if(!artwork){return false;}

  return(
    artwork.kind==="prompt-response"||
    artwork.type==="prompt-response"
  );
}

function getArtworkPrompt(artwork){

  if(!artwork){return"";}

  return artwork.prompt||"";
}

function synchronizeOriginalPrompts(){

  const state=getWorldwideState();

  if(!state){return;}

  const prompts=worldwidePrompts().map(
    (text,index)=>({
      id:"seed-prompt-"+index,
      text
    })
  );

  const existing=Array.isArray(state.prompts)?
    state.prompts:[];

  if(
    JSON.stringify(existing)!==
    JSON.stringify(prompts)
  ){

    state.prompts=prompts;
  }
}

// Import original starting artworks.

async function prepareWorldwide(){

  if(
    !window.shareConnected||
    !ensureSharedStructure()
  ){
    return false;
  }

  synchronizeOriginalPrompts();

  const existingArtworks=worldwideArtworks();

  const allStartingArtworksPresent=
    STARTING_ARTWORK_FILES.every(
      (filename,index)=>
        existingArtworks.some(
          artwork=>
            artwork.id===
            "starting-artwork-"+(index+1)
        )
    );

  if(
    worldwideSeedsLoaded&&
    allStartingArtworksPresent
  ){
    return true;
  }

  if(worldwideSeedPending){
    return worldwideSeedPending;
  }

  worldwideSeedPending=(async()=>{

    const importedArtworks=[];

    await Promise.all(

      STARTING_ARTWORK_FILES.map(
        async(filename,index)=>{

          const expectedId=
            "starting-artwork-"+(index+1);

          if(worldwideArtwork(expectedId)){
            return;
          }

          try{

            const response=await fetch(
              "./"+filename,
              {cache:"no-cache"}
            );

            if(!response.ok){

              throw new Error(
                "HTTP "+response.status
              );
            }

            const data=await response.json();

            if(
              data.format!=="bubble-pop-artwork"||
              data.artwork?.id!==expectedId||
              !Array.isArray(data.artwork.strokes)
            ){

              throw new Error(
                "Invalid artwork file"
              );
            }

            importedArtworks.push(data.artwork);

            console.log("Loaded:",filename);

          }catch(error){

            console.warn(
              "Starting artwork unavailable:",
              filename,error
            );
          }
        }
      )
    );

    const state=getWorldwideState();

    if(!window.shareConnected||!state){
      return false;
    }

    const collection=
      cloneData(worldwideArtworks());

    const knownIds=new Set(
      collection.map(artwork=>artwork.id)
    );

    let changed=false;

    for(const artwork of importedArtworks){

      if(!knownIds.has(artwork.id)){

        collection.push(cloneData(artwork));

        knownIds.add(artwork.id);

        changed=true;
      }
    }

    if(changed){

      state.artworks=collection;
    }

    synchronizeOriginalPrompts();

    worldwideSeedsLoaded=true;

    console.log(
      "Anonymous collection:",
      worldwideArtworks().length,
      "artworks"
    );

    console.log(
      "Artwork IDs:",
      worldwideArtworks().map(
        artwork=>artwork.id
      )
    );

    return true;
  })();

  try{

    return await worldwideSeedPending;

  }finally{

    worldwideSeedPending=null;
  }
}// ==================================================
// ANONYMOUS NAVIGATION
// ==================================================

function resetAnonymousDrawing(){

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  brushAdjustmentActive=false;
  brushPermissionPending=false;
  worldwideSelected=null;
  worldwideBase=null;
  worldwideMessage="";

  closeTiltTutorial();
}

function anonymousDiscover(){

  resetAnonymousDrawing();

  worldwidePage="discover";
  worldwidePrompt="";
  anonymousPurpose="contribution";
  anonymousPop=null;
  anonymousCollectionKey="";

  updateAnonymousMediaQueue();

  if(!anonymousBubbles.length){

    buildAnonymousBubbles();
  }
}

function worldwideOpenArtwork(id){

  const artwork=worldwideArtwork(id);

  if(!artwork){

    anonymousDiscover();
    return;
  }

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;

  worldwideSelected=id;
  worldwideBase=null;

  worldwideTools.zoomLevel=
    Number(artwork.zoomLevel)||MAX_ZOOM;

  worldwideMessage="";
  anonymousRevealTime=millis();

  mainBubbleDecorations=
    createOriginalBubbleDecorations();

  if(isPromptResponse(artwork)){

    worldwidePage="response";
    worldwidePrompt=getArtworkPrompt(artwork);
    anonymousPurpose="prompt-response";

  }else{

    worldwidePage="view";
    worldwidePrompt="";
    anonymousPurpose="contribution";
  }
}

function worldwideOpenPrompt(promptText){

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  worldwideSelected=null;

  worldwidePrompt=
    promptText||
    worldwidePick(worldwidePrompts());

  worldwidePage="prompt";
  worldwideBase=null;
  worldwideTools.zoomLevel=MAX_ZOOM;
  worldwideMessage="";
  anonymousPurpose="prompt-response";
  anonymousRevealTime=millis();

  mainBubbleDecorations=
    createOriginalBubbleDecorations();
}

function worldwideOpenFreeBubble(){

  drawingMode=false;
  eraserMode=false;
  localStrokes=[];
  currentStroke=null;
  worldwideSelected=null;

  worldwidePrompt=FREE_DRAWING_PROMPT;
  worldwidePage="free";
  worldwideBase=null;
  worldwideTools.zoomLevel=MAX_ZOOM;
  worldwideMessage="";
  anonymousPurpose="free";
  anonymousRevealTime=millis();

  mainBubbleDecorations=
    createOriginalBubbleDecorations();
}

// Anonymous header

function drawAnonymousHeader(subtitle){

  const state=getWorldwideState();

  noStroke();
  fill(WHITE);
  textAlign(LEFT,TOP);
  textSize(25);

  text("bubble pop",20,18);

  fill(MUTED);
  textSize(13);

  text(
    subtitle||"Anonymous",
    21,53
  );

  textSize(11);

  text(
    "Bubbles popped: "+
    (state?.bubblePopCount||0),
    21,83
  );

  drawSmallTextButton(
    worldwideBackButton,"MODES"
  );

  fill(MUTED);
  textAlign(RIGHT,TOP);
  textSize(10);

  text(
    window.shareConnected?
      "CONNECTED":
      "CONNECTING...",
    width-20,25
  );
}

function setAnonymousButtons(layout){

  if(layout==="single"){

    anonymousPrimaryButton={
      x:18,
      y:height-84,
      w:width-36,
      h:50
    };

    anonymousSecondaryButton=null;

    return;
  }

  anonymousPrimaryButton={...leftButton};

  anonymousSecondaryButton={...rightButton};
}

// Loading screen

function drawAnonymousLoading(){

  drawAnonymousHeader("Anonymous");

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(14);

  text(
    worldwideMessage||
    "Preparing the collection...",
    width/2,height/2
  );

  if(
    !window.shareConnected||
    !getWorldwideState()
  ){
    return;
  }

  if(
    anonymousLoading||
    millis()-anonymousLastLoadAttempt<2000
  ){
    return;
  }

  anonymousLoading=true;

  anonymousLastLoadAttempt=millis();

  prepareWorldwide()

    .then(ready=>{

      if(
        ready&&
        activeMode==="worldwide"&&
        worldwidePage==="loading"
      ){

        anonymousDiscover();
      }
    })

    .catch(error=>{

      console.error(
        "Collection loading failed:",
        error
      );

      worldwideMessage=
        "Unable to load the collection. Retrying...";
    })

    .finally(()=>{

      anonymousLoading=false;
    });
}

// ==================================================
// ANONYMOUS MEDIA COLLECTION
// ==================================================

function getAnonymousMedia(){

  const artworkMedia=worldwideArtworks().map(
    artwork=>({
      type:isPromptResponse(artwork)?
        "response":"artwork",
      id:artwork.id,
      key:"artwork:"+artwork.id
    })
  );

  const promptMedia=worldwidePrompts().map(
    prompt=>({
      type:"prompt",
      id:"prompt:"+prompt,
      key:"prompt:"+prompt,
      text:prompt
    })
  );

  return artworkMedia.concat(promptMedia);
}

function anonymousSignature(){

  return JSON.stringify(
    getAnonymousMedia().map(
      media=>media.key
    )
  );
}

function updateAnonymousMediaQueue(){

  const media=getAnonymousMedia();

  const currentKeys=new Set(
    media.map(item=>item.key)
  );

  anonymousMediaQueue=
    anonymousMediaQueue.filter(
      item=>currentKeys.has(item.key)
    );

  const newMedia=media.filter(
    item=>!anonymousKnownMedia.has(item.key)
  );

  if(newMedia.length){

    anonymousMediaQueue=
      anonymousShuffle(newMedia)
        .concat(anonymousMediaQueue);
  }

  anonymousKnownMedia=currentKeys;

  anonymousCollectionKey=anonymousSignature();
}

function nextAnonymousMedia(ignoredBubble){

  updateAnonymousMediaQueue();

  const media=getAnonymousMedia();

  if(!media.length){

    return{
      type:"free",
      id:"free",
      key:"free"
    };
  }

  const activeKeys=new Set(

    anonymousBubbles

      .filter(
        b=>
          b!==ignoredBubble&&
          b.type!=="free"
      )

      .map(b=>b.key)
  );

  let index=anonymousMediaQueue.findIndex(
    item=>!activeKeys.has(item.key)
  );

  if(index===-1){

    const available=media.filter(
      item=>!activeKeys.has(item.key)
    );

    if(available.length){

      anonymousMediaQueue=
        anonymousShuffle(available);

      index=0;
    }
  }

  if(index!==-1){

    return anonymousMediaQueue.splice(index,1)[0];
  }

  if(!anonymousMediaQueue.length){

    anonymousMediaQueue=
      anonymousShuffle(media);
  }

  return anonymousMediaQueue.shift()||
    worldwidePick(media);
}

// ==================================================
// ANONYMOUS FLOATING BUBBLES
// Existing movement and quantity preserved.
// ==================================================

function makeAnonymousBubble(
  content,initialPosition
){

  const size=random(
    ANONYMOUS_MIN_SIZE,
    min(ANONYMOUS_MAX_SIZE,width*0.25)
  );

  const radius=size/2;
  const top=155;
  const bottom=height-35;

  let x=random(
    radius+8,
    width-radius-8
  );

  let y=initialPosition?

    random(
      top+radius,
      max(top+radius+1,bottom-radius)
    ):

    height+random(5,75);

  if(initialPosition){

    for(let attempt=0;attempt<70;attempt++){

      const overlaps=
        anonymousBubbles.some(
          bubble=>
            dist(x,y,bubble.x,bubble.y)<
            (size+bubble.size)*0.47
        );

      if(!overlaps){break;}

      x=random(
        radius+8,
        width-radius-8
      );

      y=random(
        top+radius,
        max(top+radius+1,bottom-radius)
      );
    }
  }

  return{
    ...content,
    x,y,size,
    speed:random(
      ANONYMOUS_MIN_SPEED,
      ANONYMOUS_MAX_SPEED
    ),
    drift:random(0.25,0.7),
    phase:random(360),
    rotation:random(360),
    rotationSpeed:random(-0.35,0.35),
    alpha:random(155,225)
  };
}

function buildAnonymousBubbles(){

  anonymousBubbles=[];

  updateAnonymousMediaQueue();

  const mediaCount=
    ANONYMOUS_BUBBLE_COUNT-
    ANONYMOUS_FREE_COUNT;

  const media=getAnonymousMedia();

  if(media.length){

    for(let i=0;i<mediaCount;i++){

      const content=nextAnonymousMedia();

      if(!content){continue;}

      anonymousBubbles.push(
        makeAnonymousBubble(content,true)
      );
    }
  }

  for(let i=0;i<ANONYMOUS_FREE_COUNT;i++){

    anonymousBubbles.push(

      makeAnonymousBubble(
        {
          type:"free",
          id:"free-"+i,
          key:"free-"+i
        },
        true
      )
    );
  }

  anonymousBubbles=
    anonymousShuffle(anonymousBubbles);

  anonymousCollectionKey=
    anonymousSignature();
}

function updateAnonymousBubbles(){

  if(
    anonymousSignature()!==
    anonymousCollectionKey
  ){

    updateAnonymousMediaQueue();
  }

  for(let i=0;i<anonymousBubbles.length;i++){

    const bubble=anonymousBubbles[i];

    if(
      anonymousPop&&
      anonymousPop.bubble===bubble
    ){
      continue;
    }

    bubble.y-=bubble.speed;

    bubble.x+=
      sin(
        frameCount*0.7+bubble.phase
      )*bubble.drift;

    bubble.rotation+=bubble.rotationSpeed;

    bubble.x=constrain(
      bubble.x,
      bubble.size/2,
      width-bubble.size/2
    );

    if(bubble.y+bubble.size/2<150){

      let content;

      if(bubble.type==="free"){

        content={
          type:"free",
          id:bubble.id,
          key:bubble.key
        };

      }else{

        content=nextAnonymousMedia(bubble);
      }

      anonymousBubbles[i]=
        makeAnonymousBubble(content,false);
    }
  }
}

// Restore original small bubble appearance,
// keeping the mystery question mark.

function drawAnonymousMediaBubble(bubble){

  drawOriginalSmallBubble(bubble,1);

  push();

  noStroke();
  fill(255,255,255,230);
  textAlign(CENTER,CENTER);
  textSize(bubble.size*0.38);

  text(
    "?",
    bubble.x,bubble.y
  );

  pop();
}

// Anonymous discovery screen

function drawAnonymousDiscovery(){

  if(!anonymousBubbles.length){

    buildAnonymousBubbles();
  }

  updateAnonymousBubbles();

  drawingContext.save();
  drawingContext.beginPath();

  drawingContext.rect(
    0,150,width,max(1,height-185)
  );

  drawingContext.clip();

  for(const bubble of anonymousBubbles){

    if(
      anonymousPop&&
      anonymousPop.bubble===bubble
    ){
      continue;
    }

    drawAnonymousMediaBubble(bubble);
  }

  drawAnonymousPop();

  drawingContext.restore();

  // If the pop just revealed its content,
  // allow the new screen to draw on the
  // next frame.

  if(worldwidePage!=="discover"){
    return;
  }

  drawAnonymousHeader("Anonymous");

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(25);

  text(
    "pop a bubble",
    width/2,119
  );

  fill(MUTED);
  textSize(11);

  text(
    "Discover something within the collection.",
    width/2,140
  );

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(10);

  text(
    worldwideArtworks().length+
    " artworks in this collection",
    width/2,height-24
  );
}

// ==================================================
// ANONYMOUS ORIGINAL POP ANIMATION
// ==================================================

function incrementAnonymousPopCount(){

  if(!window.shareConnected){return;}

  const state=getWorldwideState();

  if(!state){return;}

  state.bubblePopCount=
    (Number(state.bubblePopCount)||0)+1;
}

function beginAnonymousPop(bubble){

  if(
    anonymousPop||
    !window.shareConnected
  ){
    return;
  }

  anonymousPop=createOriginalPop(
    bubble.x,
    bubble.y,
    bubble.size
  );

  anonymousPop.bubble=bubble;

  incrementAnonymousPopCount();
}

function drawAnonymousPop(){

  if(!anonymousPop){return;}

  const animation=anonymousPop;

  const finished=
    drawOriginalPopAnimation(animation);

  if(!finished){
    return;
  }

  const bubble=animation.bubble;

  anonymousPop=null;

  const index=
    anonymousBubbles.indexOf(bubble);

  if(index!==-1){

    let replacement;

    if(bubble.type==="free"){

      replacement={
        type:"free",
        id:bubble.id,
        key:bubble.key
      };

    }else{

      replacement=
        nextAnonymousMedia(bubble);
    }

    anonymousBubbles[index]=
      makeAnonymousBubble(replacement,false);
  }

  if(
    bubble.type==="artwork"||
    bubble.type==="response"
  ){

    worldwideOpenArtwork(bubble.id);

    return;
  }

  if(bubble.type==="prompt"){

    worldwideOpenPrompt(bubble.text);

    return;
  }

  if(bubble.type==="free"){

    worldwideOpenFreeBubble();

    return;
  }
}

// ==================================================
// ANONYMOUS REVEAL
// ==================================================

function drawPromptInsideBubble(promptText){

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(17);

  text(
    promptText,
    canvasArea.x-canvasArea.diameter/2+24,
    canvasArea.y-canvasArea.diameter/2+24,
    canvasArea.diameter-48,
    canvasArea.diameter-48
  );
}

function drawPromptAboveArtwork(promptText){

  const canvasTop=
    canvasArea.y-canvasArea.radius;

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);
  textSize(15);

  const promptY=max(
    113,canvasTop-37
  );

  text(
    promptText,
    24,
    promptY-14,
    width-48,
    28
  );
}

function drawAnonymousReveal(){

  const isPrompt=
    worldwidePage==="prompt";

  const isFree=
    worldwidePage==="free";

  const isResponse=
    worldwidePage==="response";

  const artwork=
    worldwideArtwork(worldwideSelected);

  if(
    !isPrompt&&
    !isFree&&
    !artwork
  ){

    anonymousDiscover();

    return;
  }

  drawAnonymousHeader("Anonymous");

  // Prompts and free bubbles have full effects.
  // Actual artwork has reduced edge effects.

  const subtle=!(isPrompt||isFree);

  drawCircleBackground(subtle);

  if(isPrompt||isFree){

    drawPromptInsideBubble(worldwidePrompt);

  }else{

    worldwideTools.zoomLevel=
      Number(artwork.zoomLevel)||MAX_ZOOM;

    for(const strokeData of artwork.strokes){

      drawStroke(strokeData);
    }

    if(isResponse){

      drawPromptAboveArtwork(
        getArtworkPrompt(artwork)
      );

    }else{

      noStroke();
      fill(MUTED);
      textAlign(CENTER,CENTER);
      textSize(12);

      text(
        "Version "+artwork.version,
        width/2,118
      );
    }
  }

  if(isResponse){

    const bottomOfArtwork=
      canvasArea.y+canvasArea.radius;

    const instructionY=min(
      height-150,
      max(bottomOfArtwork+42,height-175)
    );

    noStroke();
    fill(WHITE);
    textAlign(CENTER,CENTER);
    textSize(18);

    text(
      window.sensorsEnabled?
        "shake to create your own":
        "create your own",
      width/2,
      instructionY
    );

    fill(MUTED);
    textSize(11);

    text(
      "A different interpretation of the same prompt.",
      width/2,
      instructionY+25
    );

    if(window.sensorsEnabled){

      setAnonymousButtons("single");

      drawSecondaryButton(
        anonymousPrimaryButton,
        "PASS"
      );

    }else{

      setAnonymousButtons("double");

      drawButton(
        anonymousPrimaryButton,
        "CREATE YOUR OWN"
      );

      drawSecondaryButton(
        anonymousSecondaryButton,
        "PASS"
      );
    }

    return;
  }

  const contributed=
    worldwidePage==="view"&&
    worldwideSelected&&
    worldwideVisited.has(worldwideSelected);

  setAnonymousButtons("double");

  if(contributed){

    drawSecondaryButton(
      anonymousPrimaryButton,
      "ALREADY CONTRIBUTED"
    );

  }else{

    drawButton(
      anonymousPrimaryButton,
      "CONTRIBUTE"
    );
  }

  drawSecondaryButton(
    anonymousSecondaryButton,
    "PASS"
  );

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(11);

  let instruction=
    "Become part of this artwork.";

  if(isPrompt){

    instruction=
      "Create your own interpretation.";
  }

  if(isFree){

    instruction=
      "Start something new.";
  }

  if(contributed){

    instruction=
      "You have already added to this artwork.";
  }

  text(
    worldwideMessage||instruction,
    width/2,height-23
  );
}

// ==================================================
// ANONYMOUS DRAWING
// ==================================================

function worldwideStartDrawing(){

  if(!window.shareConnected){return;}

  anonymousDrawingReturnPage=worldwidePage;

  let artwork=null;

  if(anonymousPurpose==="contribution"){

    if(
      worldwideSelected&&
      worldwideVisited.has(worldwideSelected)
    ){

      worldwideMessage=
        "You have already contributed to this artwork.";

      return;
    }

    artwork=worldwideArtwork(worldwideSelected);

    if(!artwork){

      worldwideMessage=
        "This artwork is unavailable.";

      return;
    }

    if(isPromptResponse(artwork)){
      return;
    }
  }

  worldwideBase=
    artwork?cloneData(artwork):null;

  worldwideTools.zoomLevel=
    Number(artwork?.zoomLevel)||MAX_ZOOM;

  drawingMode=true;
  eraserMode=false;
  brushAdjustmentActive=false;
  brushPermissionPending=false;

  localStrokes=[];
  currentStroke=null;

  worldwidePage="draw";
  worldwideMessage="";
}

function beginAnonymousContribution(){

  if(worldwidePage==="view"){

    anonymousPurpose="contribution";

  }else if(worldwidePage==="prompt"){

    anonymousPurpose="prompt-response";

  }else if(worldwidePage==="free"){

    anonymousPurpose="free";

  }else{

    return;
  }

  worldwideStartDrawing();
}

function beginIndependentResponse(){

  if(
    worldwidePage!=="response"||
    !window.shareConnected
  ){
    return;
  }

  const artwork=
    worldwideArtwork(worldwideSelected);

  if(
    !artwork||
    !isPromptResponse(artwork)
  ){
    return;
  }

  worldwidePrompt=getArtworkPrompt(artwork);
  anonymousPurpose="prompt-response";

  worldwideStartDrawing();
}

function drawAnonymousDrawing(){

  const responding=
    anonymousPurpose==="prompt-response";

  const freeDrawing=
    anonymousPurpose==="free";

  drawAnonymousHeader("Anonymous");

  // Always use subtle effects while drawing.

  drawCircleBackground(true);

  if(
    worldwideBase&&
    Array.isArray(worldwideBase.strokes)
  ){

    for(const strokeData of worldwideBase.strokes){

      drawStroke(strokeData);
    }
  }

  drawLocalArtwork();

  if(eraserMode&&!tiltTutorialOpen){

    drawEraserCursor();
  }

  if(responding){

    drawPromptAboveArtwork(worldwidePrompt);
  }

  if(
    freeDrawing&&
    localStrokes.length===0&&
    !currentStroke
  ){

    noStroke();
    fill(MUTED);
    textAlign(CENTER,CENTER);
    textSize(15);

    text(
      FREE_DRAWING_PROMPT,
      canvasArea.x-canvasArea.radius+25,
      canvasArea.y-canvasArea.radius+25,
      canvasArea.diameter-50,
      canvasArea.diameter-50
    );
  }

  drawSharedToolControls();

  drawSecondaryButton(leftButton,"CANCEL");
  drawButton(rightButton,"FINISH");

  noStroke();
  fill(MUTED);
  textAlign(CENTER,CENTER);
  textSize(11);

  let instruction=
    "Add your own marks to the artwork.";

  if(responding){

    instruction=
      "Draw your own interpretation.";
  }

  if(freeDrawing){

    instruction=
      "Draw anything you'd like.";
  }

  if(eraserMode){

    instruction=
      "Erase your own unsaved marks.";
  }

  if(worldwideMessage){

    instruction=worldwideMessage;
  }

  text(
    instruction,
    width/2,height-22
  );
}// ==================================================
// ANONYMOUS SAVE
// ==================================================

function worldwideFinish(){

  if(tiltTutorialOpen){return;}

  if(!window.shareConnected){

    worldwideMessage=
      "Reconnect before finishing.";

    return;
  }

  const state=getWorldwideState();

  if(!state){

    worldwideMessage=
      "Collection unavailable.";

    return;
  }

  mouseReleased();

  if(!localStrokes.length){

    worldwideMessage=
      "Add something before finishing.";

    return;
  }

  const marks=cloneData(localStrokes);
  const zoom=worldwideTools.zoomLevel;
  const collection=cloneData(worldwideArtworks());
  const purpose=anonymousPurpose;

  let savedArtworkId=null;

  if(purpose==="contribution"){

    if(worldwideVisited.has(worldwideSelected)){

      worldwideMessage=
        "You have already contributed.";

      return;
    }

    const index=collection.findIndex(
      artwork=>artwork.id===worldwideSelected
    );

    if(index===-1){

      worldwideMessage=
        "Artwork unavailable.";

      return;
    }

    const artwork=collection[index];

    if(isPromptResponse(artwork)){

      worldwideMessage=
        "Create your own interpretation instead.";

      return;
    }

    const previousVersion=
      Number(artwork.version)||1;

    const history=
      Array.isArray(artwork.versions)?
        cloneData(artwork.versions):
        [];

    if(
      !history.some(
        version=>
          Number(version.version)===
          previousVersion
      )
    ){

      history.push({
        id:worldwideId(),
        version:previousVersion,
        zoomLevel:artwork.zoomLevel||MAX_ZOOM,
        strokes:cloneData(artwork.strokes)
      });
    }

    const nextVersion=previousVersion+1;

    const completedStrokes=
      cloneData(artwork.strokes).concat(marks);

    history.push({
      id:worldwideId(),
      version:nextVersion,
      baseVersion:
        worldwideBase?.version||previousVersion,
      zoomLevel:zoom,
      strokes:cloneData(completedStrokes)
    });

    collection[index]={
      ...artwork,
      kind:"collaborative",
      version:nextVersion,
      zoomLevel:zoom,
      strokes:completedStrokes,
      versions:history
    };

    state.artworks=collection;

    worldwideVisited.add(artwork.id);

    savedArtworkId=artwork.id;

    console.log(
      "Collaborative artwork updated:",
      artwork.id,
      "Version",
      nextVersion
    );

  }else if(purpose==="prompt-response"){

    const id=worldwideId();

    const artwork={
      id,
      title:"Anonymous interpretation",
      type:"prompt-response",
      kind:"prompt-response",
      prompt:worldwidePrompt,
      version:1,
      zoomLevel:zoom,
      strokes:marks,
      createdAt:new Date().toISOString()
    };

    collection.push(artwork);

    state.artworks=collection;

    savedArtworkId=id;

    console.log(
      "Independent prompt response created:",
      id,
      worldwidePrompt
    );

  }else if(purpose==="free"){

    const id=worldwideId();

    const artwork={
      id,
      title:"Anonymous artwork",
      type:"drawing",
      kind:"collaborative",
      prompt:"",
      version:1,
      zoomLevel:zoom,
      strokes:marks,

      versions:[
        {
          id:worldwideId(),
          version:1,
          zoomLevel:zoom,
          strokes:cloneData(marks)
        }
      ],

      createdAt:new Date().toISOString()
    };

    collection.push(artwork);

    state.artworks=collection;

    worldwideVisited.add(id);

    savedArtworkId=id;

    console.log(
      "Free drawing created:",
      id
    );

  }else{

    worldwideMessage=
      "Unable to identify this contribution.";

    return;
  }

  resetAnonymousDrawing();

  anonymousCollectionKey="";
  anonymousPop=null;
  worldwidePage="thanks";

  // Generate a fresh decorative bubble for
  // the completed contribution message.

  thankYouDecorations=
    createOriginalBubbleDecorations();

  if(purpose==="contribution"){

    worldwideMessage=
      "Thank you for\nyour contribution.";

  }else if(purpose==="prompt-response"){

    worldwideMessage=
      "Your interpretation has\njoined the collection.";

  }else{

    worldwideMessage=
      "Your bubble has\njoined the collection.";
  }

  updateAnonymousMediaQueue();

  if(
    purpose!=="contribution"&&
    savedArtworkId
  ){

    const media=getAnonymousMedia().find(
      item=>item.id===savedArtworkId
    );

    if(media){

      anonymousMediaQueue=
        anonymousMediaQueue.filter(
          item=>item.key!==media.key
        );

      anonymousMediaQueue.unshift(media);

      const mediaSlots=
        anonymousBubbles

          .map(
            (bubble,index)=>({bubble,index})
          )

          .filter(
            item=>item.bubble.type!=="free"
          );

      if(mediaSlots.length){

        const slot=mediaSlots.reduce(
          (lowest,current)=>

            current.bubble.y>lowest.bubble.y?

              current:
              lowest
        );

        const original=slot.bubble;

        anonymousBubbles[slot.index]={
          ...original,
          ...media
        };
      }
    }
  }

  console.log(
    "Current shared collection:",

    worldwideArtworks().map(
      artwork=>({
        id:artwork.id,
        version:artwork.version,
        kind:isPromptResponse(artwork)?
          "prompt-response":
          "collaborative",
        prompt:artwork.prompt||""
      })
    )
  );
}

// ==================================================
// ANONYMOUS THANK-YOU SCREEN
// ==================================================

function drawAnonymousThankYou(){

  drawAnonymousHeader("Anonymous");

  const diameter=min(
    width-90,
    height*0.34,
    300
  );

  const centerX=width/2;
  const centerY=height*0.43;

  // Full original decorations because no
  // participant artwork is displayed here.

  drawOriginalLargeBubble(
    centerX,
    centerY,
    diameter,
    thankYouDecorations,
    false,
    1
  );

  noStroke();
  fill(WHITE);
  textAlign(CENTER,CENTER);

  textSize(
    min(19,diameter*0.077)
  );

  text(
    worldwideMessage||
    "Thank you for\nyour contribution.",
    centerX-diameter/2+15,
    centerY-diameter/2+15,
    diameter-30,
    diameter-30
  );

  setAnonymousButtons("single");

  drawButton(
    anonymousPrimaryButton,
    "CONTINUE"
  );
}

// ==================================================
// ANONYMOUS MAIN DRAW LOOP
// ==================================================

function drawAnonymous(){

  if(worldwidePage==="loading"){

    drawAnonymousLoading();

    return;
  }

  if(!window.shareConnected){

    drawAnonymousHeader("Anonymous");

    noStroke();
    fill(MUTED);
    textAlign(CENTER,CENTER);
    textSize(14);

    text(
      "Reconnecting to the collection...",
      width/2,height/2
    );

    return;
  }

  if(worldwidePage==="discover"){

    drawAnonymousDiscovery();

    return;
  }

  if(
    worldwidePage==="view"||
    worldwidePage==="prompt"||
    worldwidePage==="response"||
    worldwidePage==="free"
  ){

    drawAnonymousReveal();

    return;
  }

  if(worldwidePage==="draw"){

    drawAnonymousDrawing();

    return;
  }

  if(worldwidePage==="thanks"){

    drawAnonymousThankYou();

    return;
  }

  anonymousDiscover();
}

// ==================================================
// ANONYMOUS CANCEL
// ==================================================

function cancelAnonymousDrawing(){

  if(tiltTutorialOpen){return;}

  if(
    (localStrokes.length||currentStroke)&&
    !confirm("Discard your unsaved contribution?")
  ){
    return;
  }

  const previousArtwork=worldwideSelected;

  const returnPage=anonymousDrawingReturnPage;

  drawingMode=false;
  eraserMode=false;

  localStrokes=[];
  currentStroke=null;

  brushAdjustmentActive=false;
  brushPermissionPending=false;

  worldwideBase=null;
  worldwideMessage="";

  closeTiltTutorial();

  if(
    returnPage==="view"||
    returnPage==="response"
  ){

    if(previousArtwork){

      worldwideOpenArtwork(previousArtwork);

    }else{

      anonymousDiscover();
    }

    return;
  }

  if(returnPage==="free"){

    worldwideOpenFreeBubble();

    return;
  }

  if(returnPage==="prompt"){

    worldwideOpenPrompt(worldwidePrompt);

    return;
  }

  anonymousDiscover();
}

// ==================================================
// ANONYMOUS INPUT
// ==================================================

function anonymousPress(x,y){

  if(tiltTutorialOpen){

    handleTiltTutorialPress(x,y);

    return;
  }

  if(
    insideButton(
      x,y,worldwideBackButton
    )
  ){

    if(
      drawingMode&&
      (localStrokes.length||currentStroke)&&
      !confirm("Discard your unsaved contribution?")
    ){
      return;
    }

    resetAnonymousDrawing();

    returnToModes();

    return;
  }

  if(!window.shareConnected){

    return;
  }

  if(worldwidePage==="discover"){

    if(anonymousPop){return;}

    if(y<150||y>height-35){

      return;
    }

    for(let i=anonymousBubbles.length-1;i>=0;i--){

      const bubble=anonymousBubbles[i];

      if(
        dist(x,y,bubble.x,bubble.y)<=
        bubble.size/2+5
      ){

        beginAnonymousPop(bubble);

        return;
      }
    }

    return;
  }

  if(
    worldwidePage==="view"||
    worldwidePage==="prompt"||
    worldwidePage==="free"
  ){

    if(
      insideButton(
        x,y,anonymousPrimaryButton
      )
    ){

      beginAnonymousContribution();

      return;
    }

    if(
      insideButton(
        x,y,anonymousSecondaryButton
      )
    ){

      anonymousDiscover();

      return;
    }

    return;
  }

  if(worldwidePage==="response"){

    if(window.sensorsEnabled){

      if(
        insideButton(
          x,y,anonymousPrimaryButton
        )
      ){

        anonymousDiscover();
      }

      return;
    }

    if(
      insideButton(
        x,y,anonymousPrimaryButton
      )
    ){

      beginIndependentResponse();

      return;
    }

    if(
      insideButton(
        x,y,anonymousSecondaryButton
      )
    ){

      anonymousDiscover();

      return;
    }

    return;
  }

  if(worldwidePage==="draw"){

    if(handleToolControlPress(x,y)){

      return;
    }

    if(insideButton(x,y,rightButton)){

      worldwideFinish();

      return;
    }

    if(insideButton(x,y,leftButton)){

      cancelAnonymousDrawing();

      return;
    }

    if(insideDrawingCircle(x,y)){

      if(eraserMode){

        eraseLocalStrokesAt(x,y);

        return;
      }

      worldwideMessage="";

      currentStroke={
        color:
          worldwideTools.brushColor||WHITE,
        weight:
          worldwideTools.brushSize||4,
        points:[]
      };

      addDrawingPoint(x,y);
    }

    return;
  }

  if(worldwidePage==="thanks"){

    if(
      insideButton(
        x,y,anonymousPrimaryButton
      )
    ){

      anonymousDiscover();

      return;
    }
  }
}

// ==================================================
// COLLECTIVE INPUT
// ==================================================

function collectivePress(x,y){

  if(tiltTutorialOpen){

    handleTiltTutorialPress(x,y);

    return;
  }

  const wasDrawing=drawingMode;

  updateCollectiveDrawingLock();

  if(wasDrawing!==drawingMode){

    return;
  }

  const q=getTurnSystem();

  // Only voting and navigation controls
  // are active on the finished artwork screen.

  if(isCollectiveFinalPhase(q)){

    if(insideButton(x,y,modeButton)){

      returnToModes();

      return;
    }

    if(q.phase==="voting"){

      if(insideButton(x,y,leftButton)){

        requestCollectiveVote("yes");

      }else if(insideButton(x,y,rightButton)){

        requestCollectiveVote("no");
      }
    }

    return;
  }

  // Existing expanded version preview input.

  if(activeVersionPreview){

    if(!window.sensorsEnabled){

      popVersionPreview();
    }

    return;
  }

  if(bpPending){

    return;
  }

  if(
    drawingMode&&
    (
      !window.shareConnected||
      !ownsCollectiveDrawingLock()
    )
  ){

    return;
  }

  // Palette, eraser, slider and zoom controls
  // retain priority over floating bubbles.

  if(handleToolControlPress(x,y)){

    return;
  }

  if(
    !drawingMode&&
    insideButton(x,y,modeButton)
  ){

    returnToModes();

    return;
  }

  if(!window.shareConnected){

    return;
  }

  if(insideButton(x,y,leftButton)){

    if(getTurnSystem()?.phase==="lobby"){

      requestCollectiveAction("volunteer");

    }else if(!drawingMode){

      startTurn();
    }

    return;
  }

  if(insideButton(x,y,rightButton)){

    if(drawingMode){

      finishTurn();

    }else{

      passTurn();
    }

    return;
  }

  // Waiting participants can explore and
  // pop version bubbles or ordinary bubbles.

  if(!drawingMode){

    for(let i=versionBubbles.length-1;i>=0;i--){

      const b=versionBubbles[i];

      if(
        dist(x,y,b.x,b.y)<
        b.size/2+12
      ){

        openVersionPreview(b);

        return;
      }
    }

    for(let i=waitingBubbles.length-1;i>=0;i--){

      const b=waitingBubbles[i];

      if(
        !b.popping&&
        dist(x,y,b.x,b.y)<
        b.size/2+12
      ){

        popWaitingBubble(b);

        return;
      }
    }
  }

  // Only the current participant may draw.

  if(
    drawingMode&&
    ownsCollectiveDrawingLock()&&
    insideDrawingCircle(x,y)
  ){

    if(eraserMode){

      eraseLocalStrokesAt(x,y);

      return;
    }

    const settings=getActiveToolSettings();

    currentStroke={
      color:settings.brushColor||WHITE,
      weight:settings.brushSize||4,
      points:[]
    };

    addDrawingPoint(x,y);
  }
}

// ==================================================
// GENERAL POINTER INPUT
// ==================================================

function mousePressed(){

  if(tiltTutorialOpen){

    handleTiltTutorialPress(mouseX,mouseY);

    return;
  }

  if(millis()<tiltTutorialInputBlockedUntil){

    return;
  }

  if(activeMode==="menu"){

    handleModeSelection(mouseX,mouseY);

    return;
  }

  if(activeMode==="worldwide"){

    anonymousPress(mouseX,mouseY);

    return;
  }

  if(activeMode==="group"){

    collectivePress(mouseX,mouseY);
  }
}

function mouseDragged(){

  if(
    tiltTutorialOpen||
    millis()<tiltTutorialInputBlockedUntil
  ){

    return;
  }

  if(
    (
      activeMode!=="group"&&
      activeMode!=="worldwide"
    )||
    !drawingMode||
    activeVersionPreview
  ){

    return;
  }

  if(
    activeMode==="group"&&
    (
      bpPending||
      !window.shareConnected||
      !ownsCollectiveDrawingLock()
    )
  ){

    return;
  }

  if(
    activeMode==="worldwide"&&
    worldwidePage!=="draw"
  ){

    return;
  }

  if(!insideDrawingCircle(mouseX,mouseY)){

    return;
  }

  if(eraserMode){

    eraseLocalStrokesAt(mouseX,mouseY);

    return;
  }

  if(currentStroke){

    addDrawingPoint(mouseX,mouseY);
  }
}

function mouseReleased(){

  if(currentStroke){

    if(currentStroke.points.length>0){

      localStrokes.push(currentStroke);
    }

    currentStroke=null;
  }
}

// ==================================================
// DRAWING COORDINATES
// ==================================================

function insideDrawingCircle(x,y){

  return(
    canvasArea&&

    dist(
      x,y,
      canvasArea.x,
      canvasArea.y
    )<=canvasArea.radius
  );
}

function insideButton(x,y,button){

  return(
    !!button&&

    x>=button.x&&
    x<=button.x+button.w&&

    y>=button.y&&
    y<=button.y+button.h
  );
}

function addDrawingPoint(x,y){

  if(
    tiltTutorialOpen||
    !currentStroke||
    !canvasArea
  ){

    return;
  }

  const zoom=constrain(
    Number(getActiveToolSettings().zoomLevel)||
    MAX_ZOOM,
    MIN_ZOOM,
    MAX_ZOOM
  );

  const baseDiameter=canvasArea.baseDiameter;

  const normalizedX=
    (x-canvasArea.x)/(baseDiameter*zoom)+0.5;

  const normalizedY=
    (y-canvasArea.y)/(baseDiameter*zoom)+0.5;

  currentStroke.points.push({
    x:normalizedX,
    y:normalizedY
  });
}

// ==================================================
// WINDOW RESIZE
// ==================================================

function windowResized(){

  resizeCanvas(windowWidth,windowHeight);

  updateLayout();

  if(activeMode==="group"){

    createWaitingBubbles();

    // Remove animations belonging to the
    // previous waiting bubble positions.

    bubblePopAnimations=[];
  }

  anonymousCollectionKey="";
  anonymousBubbles=[];
  anonymousPop=null;

  tiltTutorialButton=null;
}

// ==================================================
// END OF BUBBLE POP BUILD 1.7
// ==================================================
