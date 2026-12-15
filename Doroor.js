
// ========================================
// ديرة الدرور V8.1 - Public Edition
// ========================================

const fm = FileManager.local();

const path = fm.joinPath(
  fm.documentsDirectory(),
  "DoroorPublic.jpg"
);

const BG = "#202923";
const GOLD = new Color("#D5B36B");
const WHITE = new Color("#F4F4F0");
const MUTED = new Color("#B8C2BA");
const RED = new Color("#D00000");
const LINE = new Color("#465047");

const SIZE = 1000;
const CENTER = 500;
const ZOOM = 2.5;
const LENS = 95;
const DAY = 86400000;

// ========================================
// تحميل الصورة تلقائياً من GitHub
// ========================================

const imageURL =
  "https://raw.githubusercontent.com/abod1206868-design/doroor/main/IMG_2561.jpeg";

if (!fm.fileExists(path)) {

  const request = new Request(imageURL);
  request.timeoutInterval = 20;

  const image = await request.loadImage();

  fm.writeImage(path,image);
}

const original = fm.readImage(path);

// ========================================
// التاريخ بتوقيت الإمارات
// ========================================

const now = new Date();
const df = new DateFormatter();

df.locale = "en_US_POSIX";
df.timeZone = "Asia/Dubai";
df.dateFormat = "yyyy-MM-dd";

const [y,m,d] = df.string(now)
  .split("-").map(Number);

const today = Date.UTC(y,m-1,d);

let dialDay = (
  Date.UTC(2025,m-1,d) -
  Date.UTC(2025,0,1)
) / DAY;

if(m === 2 && d === 29){
  dialDay = 58.5;
}

// ========================================
// حساب سهيل والدرور
// ========================================

const referenceYear =
  m > 8 || (m === 8 && d >= 15)
  ? y : y-1;

const start = Date.UTC(
  referenceYear,7,15
);

const elapsed = Math.floor(
  (today-start)/DAY
);

const suhail = elapsed+1;

const names = [
  "العشر",
  "العشرين",
  "الثلاثين",
  "الأربعين",
  "الخمسين",
  "الستين",
  "السبعين",
  "الثمانين",
  "التسعين",
  "المائة"
];

let season;
let seasonDay;

if(elapsed < 100){

  season = "الصفري";
  seasonDay = elapsed;

}else if(elapsed < 200){

  season = "الشتاء";
  seasonDay = elapsed-100;

}else if(elapsed < 300){

  season = "الصيف";
  seasonDay = elapsed-200;

}else{

  season = "القيظ";
  seasonDay = elapsed-300;
}

const dorName = elapsed >= 360
  ? "الخمس"
  : names[Math.floor(seasonDay/10)];

const dorDay = elapsed >= 360
  ? elapsed-359
  : seasonDay%10+1;

const dorLength = elapsed >= 360
  ? (Date.UTC(referenceYear+1,7,15)-start)/DAY-360
  : 10;

// ========================================
// الطوالع النجمية
// ========================================

const stars = [
  [1,2,"الشولة"],
  [1,15,"النعائم"],
  [1,28,"البلدة"],
  [2,10,"الذابح"],
  [2,23,"بلع"],
  [3,8,"السعود"],
  [3,21,"الأخبية"],
  [4,3,"المقدم"],
  [4,16,"المؤخر"],
  [4,29,"الرشا"],
  [5,12,"الشرطان"],
  [5,25,"البطين"],
  [6,7,"الثريا"],
  [6,20,"الدبران"],
  [7,3,"الهقعة"],
  [7,16,"الهنعة"],
  [7,29,"الذراع"],
  [8,11,"النثرة"],
  [8,24,"الطرفة"],
  [9,6,"الجبهة"],
  [9,20,"الزبرة"],
  [10,3,"الصرفة"],
  [10,16,"العواء"],
  [10,29,"السماك"],
  [11,11,"الغفر"],
  [11,24,"الزبانا"],
  [12,7,"الإكليل"],
  [12,20,"القلب"]
];

let currentStar = "القلب";

for(const [month,day,name] of stars){

  if(
    m > month ||
    (m === month && d >= day)
  ){
    currentStar = name;
  }
}

// ========================================
// حساب طور القمر
// ========================================

const lunarCycle = 29.530588853;

const knownNewMoon =
  Date.UTC(2000,0,6,18,14);

const lunarAge = (
  ((now.getTime()-knownNewMoon)/DAY)
  % lunarCycle + lunarCycle
) % lunarCycle;

const phase = lunarAge/lunarCycle;

const illumination = Math.round(
  (1-Math.cos(phase*2*Math.PI))*50
);

const moonNames = [
  "المحاق",
  "هلال متزايد",
  "التربيع الأول",
  "أحدب متزايد",
  "البدر",
  "أحدب متناقص",
  "التربيع الأخير",
  "هلال متناقص"
];

const moonIcons = [
  "🌑","🌒","🌓","🌔",
  "🌕","🌖","🌗","🌘"
];

const moonIndex =
  Math.round(phase*8)%8;

const moonName = moonNames[moonIndex];
const moonIcon = moonIcons[moonIndex];

// ========================================
// رسم الدائرة الأصلية
// ========================================

const ctx = new DrawContext();

ctx.size = new Size(SIZE,SIZE);
ctx.opaque = true;
ctx.respectScreenScale = false;

ctx.setFillColor(new Color(BG));
ctx.fillRect(new Rect(0,0,SIZE,SIZE));

ctx.drawImageInRect(
  original,
  new Rect(0,0,SIZE,SIZE)
);

// إخفاء الزوايا البيضاء

const corners = [
  [0,0,Math.PI,Math.PI*1.5],
  [1000,0,Math.PI*1.5,Math.PI*2],
  [1000,1000,0,Math.PI*0.5],
  [0,1000,Math.PI*0.5,Math.PI]
];

ctx.setFillColor(new Color(BG));

for(const [x,y,a,b] of corners){

  const p = new Path();

  p.move(new Point(x,y));

  for(let i=0;i<=100;i++){

    const t = a+(b-a)*i/100;

    p.addLine(new Point(
      CENTER+497*Math.cos(t),
      CENTER+497*Math.sin(t)
    ));
  }

  p.closeSubpath();
  ctx.addPath(p);
  ctx.fillPath();
}

// ========================================
// العقرب الأحمر
// ========================================

const offset = 165;

const angle = (
  offset-dialDay*360/365
)*Math.PI/180;

const needleLength = 365;

const tipX =
  CENTER+needleLength*Math.sin(angle);

const tipY =
  CENTER-needleLength*Math.cos(angle);

const needle = new Path();

needle.move(new Point(CENTER,CENTER));
needle.addLine(new Point(tipX,tipY));

ctx.addPath(needle);
ctx.setStrokeColor(RED);
ctx.setLineWidth(2);
ctx.strokePath();

ctx.setFillColor(RED);
ctx.fillEllipse(new Rect(497,497,6,6));

// ========================================
// العدسة المكبرة ×2.5
// ========================================

const lensX = Math.round(tipX);
const lensY = Math.round(tipY);

const stripHeight = 4;

for(
  let sy = -LENS;
  sy < LENS;
  sy += stripHeight
){

  const h = Math.min(
    stripHeight,LENS-sy
  );

  const middle = sy+h/2;

  const halfWidth = Math.floor(
    Math.sqrt(
      Math.max(0,LENS*LENS-middle*middle)
    )
  );

  const width = halfWidth*2;

  if(width < 1) continue;

  const strip = new DrawContext();

  strip.size = new Size(width,h);
  strip.opaque = true;
  strip.respectScreenScale = false;

  strip.drawImageInRect(
    original,
    new Rect(
      halfWidth-lensX*ZOOM,
      -sy-lensY*ZOOM,
      SIZE*ZOOM,
      SIZE*ZOOM
    )
  );

  ctx.drawImageAtPoint(
    strip.getImage(),
    new Point(
      lensX-halfWidth,
      lensY+sy
    )
  );
}

ctx.setStrokeColor(GOLD);
ctx.setLineWidth(4);

ctx.strokeEllipse(
  new Rect(
    lensX-LENS,
    lensY-LENS,
    LENS*2,
    LENS*2
  )
);

const marker = new Path();

marker.move(new Point(
  lensX-LENS*0.72*Math.sin(angle),
  lensY+LENS*0.72*Math.cos(angle)
));

marker.addLine(
  new Point(lensX,lensY)
);

ctx.addPath(marker);
ctx.setStrokeColor(RED);
ctx.setLineWidth(2.5);
ctx.strokePath();

ctx.setFillColor(RED);

ctx.fillEllipse(
  new Rect(lensX-3,lensY-3,6,6)
);

// ========================================
// تصميم الويدجت
// ========================================

const widget = new ListWidget();

widget.backgroundColor = new Color(BG);
widget.setPadding(6,12,6,12);
widget.spacing = 0;

const dial = widget.addImage(
  ctx.getImage()
);

dial.centerAlignImage();
dial.imageSize = new Size(225,225);

widget.addSpacer(3);

// ========================================
// تنسيق الكتابة
// ========================================

function txt(
  parent,value,size,color,bold=false
){

  const t = parent.addText(String(value));

  t.font = bold
    ? Font.semiboldSystemFont(size)
    : Font.systemFont(size);

  t.textColor = color;
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.65;

  return t;
}

function center(value,size,color,bold=false){

  const t = txt(
    widget,value,size,color,bold
  );

  t.centerAlignText();

  return t;
}

function symbol(parent,name,size){

  const s = SFSymbol.named(name)
    || SFSymbol.named("cloud.fill");

  const img = parent.addImage(s.image);

  img.imageSize = new Size(size,size);
  img.tintColor = GOLD;

  return img;
}

function divider(){

  widget.addSpacer(4);

  const row = widget.addStack();

  row.layoutHorizontally();
  row.addSpacer(15);

  const line = row.addStack();

  line.backgroundColor = LINE;
  line.size = new Size(0,1);
  line.addSpacer();

  row.addSpacer(15);

  widget.addSpacer(4);
}

// ========================================
// التاريخ والدر الحالي
// ========================================

df.locale = "ar_AE";
df.dateFormat = "EEEE، d MMMM yyyy";

center(df.string(now),9,MUTED);

widget.addSpacer(2);

center(
  dorName+" · "+season,
  15,GOLD,true
);

center(
  "اليوم "+dorDay+" من "+dorLength,
  9,WHITE
);

divider();

// ========================================
// المعلومات الفلكية
// ========================================

const astro = widget.addStack();

astro.layoutHorizontally();
astro.centerAlignContent();
astro.addSpacer();

function astroItem(icon,title,value,detail){

  const col = astro.addStack();

  col.layoutVertically();
  col.centerAlignContent();
  col.spacing = 1;

  const a = txt(col,icon,13,GOLD);
  a.centerAlignText();

  const b = txt(col,title,9,MUTED);
  b.centerAlignText();

  const c = txt(col,value,10,WHITE,true);
  c.centerAlignText();

  const t = txt(
    col,detail || " ",8,MUTED
  );

  t.centerAlignText();
}

astroItem(
  "✦",
  "سهيل",
  suhail+" يوماً",
  ""
);

astro.addSpacer();

astroItem(
  "✧",
  "الطالع",
  currentStar,
  ""
);

astro.addSpacer();

astroItem(
  moonIcon,
  "طور القمر",
  moonName,
  "الإضاءة "+illumination+"%"
);

astro.addSpacer();

divider();

// ========================================
// تحديد الموقع الجغرافي
// ========================================

let lat = 24.45;
let lon = 54.65;
let city = "أبوظبي (افتراضي)";

try{

  Location.setAccuracyToHundredMeters();

  const loc = await Location.current();

  lat = loc.latitude;
  lon = loc.longitude;

  city = "موقعك الحالي";

  try{

    const places =
      await Location.reverseGeocode(
        lat,lon,"ar"
      );

    if(places.length){

      city =
        places[0].locality ||
        places[0].administrativeArea ||
        city;
    }

  }catch(e){}

}catch(e){}

// ========================================
// حالة الجو
// ========================================

function weather(code,isDay){

  if(code === 0)
    return [
      isDay ? "sun.max.fill"
      : "moon.stars.fill",
      isDay ? "مشمس" : "صافي"
    ];

  if(code === 1)
    return [
      isDay ? "sun.max.fill"
      : "moon.stars.fill",
      "صافي غالباً"
    ];

  if(code === 2)
    return [
      isDay ? "cloud.sun.fill"
      : "cloud.moon.fill",
      "غائم جزئياً"
    ];

  if(code === 3)
    return ["cloud.fill","غائم"];

  if(code === 45 || code === 48)
    return ["cloud.fog.fill","ضباب"];

  if(code >= 51 && code <= 57)
    return ["cloud.drizzle.fill","رذاذ"];

  if(code >= 61 && code <= 67)
    return ["cloud.rain.fill","أمطار"];

  if(code >= 71 && code <= 77)
    return ["cloud.snow.fill","ثلوج"];

  if(code >= 80 && code <= 82)
    return ["cloud.heavyrain.fill","زخات مطر"];

  if(code === 85 || code === 86)
    return ["cloud.snow.fill","زخات ثلجية"];

  if(code >= 95)
    return ["cloud.bolt.rain.fill","رعد"];

  return ["cloud.fill","غير محدد"];
}

function windDirection(deg){

  const dirs = [
    "شمالية",
    "شمالية شرقية",
    "شرقية",
    "جنوبية شرقية",
    "جنوبية",
    "جنوبية غربية",
    "غربية",
    "شمالية غربية"
  ];

  return dirs[Math.round(deg/45)%8];
}

// ========================================
// بيانات الطقس دون درجات الحرارة
// ========================================

try{

  const url =
    "https://api.open-meteo.com/v1/forecast"
    +"?latitude="+lat
    +"&longitude="+lon
    +"&current=relative_humidity_2m,"
    +"weather_code,is_day,"
    +"wind_speed_10m,wind_direction_10m"
    +"&daily=precipitation_probability_max"
    +"&wind_speed_unit=kmh"
    +"&timezone=Asia%2FDubai"
    +"&forecast_days=1";

  const req = new Request(url);

  req.timeoutInterval = 8;

  const data = await req.loadJSON();

  const c = data.current;
  const daily = data.daily;

  const [weatherIcon,condition] =
    weather(c.weather_code,c.is_day);

  const row = widget.addStack();

  row.layoutHorizontally();
  row.centerAlignContent();
  row.addSpacer();

  symbol(row,weatherIcon,19);

  row.addSpacer(5);

  txt(row,condition,12,WHITE,true);

  row.addSpacer(7);

  txt(row,"·",11,MUTED);

  row.addSpacer(7);

  symbol(row,"location.fill",10);

  row.addSpacer(4);

  txt(row,city,10,MUTED);

  row.addSpacer();

  widget.addSpacer(6);

  const stats = widget.addStack();

  stats.layoutHorizontally();
  stats.centerAlignContent();
  stats.addSpacer();

  function metric(icon,value,label){

    const col = stats.addStack();

    col.layoutVertically();
    col.centerAlignContent();
    col.spacing = 1;

    const image = symbol(col,icon,12);

    image.centerAlignImage();

    const v = txt(
      col,value,10,WHITE,true
    );

    v.centerAlignText();

    const l = txt(
      col,label,8,MUTED
    );

    l.centerAlignText();
  }

  metric(
    "drop.fill",
    c.relative_humidity_2m == null
      ? "—"
      : c.relative_humidity_2m+"%",
    "الرطوبة"
  );

  stats.addSpacer();

  metric(
    "wind",
    c.wind_speed_10m == null
      ? "—"
      : Math.round(c.wind_speed_10m)+" كم/س",
    c.wind_direction_10m == null
      ? "الرياح"
      : windDirection(c.wind_direction_10m)
  );

  stats.addSpacer();

  metric(
    "cloud.rain.fill",
    daily.precipitation_probability_max[0] == null
      ? "—"
      : daily.precipitation_probability_max[0]+"%",
    "الأمطار"
  );

  stats.addSpacer();

}catch(e){

  center(
    "الطقس غير متاح حالياً",
    10,MUTED
  );

  center(city,9,MUTED);
}

widget.addSpacer(3);

center("الطقس: Open-Meteo",7,MUTED);

// ========================================
// التحديث التلقائي
// ========================================

widget.refreshAfterDate =
  new Date(Date.now()+15*60*1000);

if(config.runsInWidget){

  Script.setWidget(widget);

}else{

  await widget.presentLarge();
}

Script.complete();
