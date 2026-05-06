/* ===================== DATA ===================== */
var GOALS={kcal:1460,prot:66,carb:183,fat:40,fiber:25,sugar:50,sodium:2300};

var FOOD_DB={
  '2 بياض بيض':{kcal:34,prot:7,carb:0,fat:0,fiber:0,sugar:0,sodium:110},
  '30 جرام دجاج / فراخ مشوي':{kcal:50,prot:9,carb:0,fat:1,fiber:0,sugar:0,sodium:35},
  '30 جرام برجر مشوي':{kcal:68,prot:7,carb:0,fat:4,fiber:0,sugar:0,sodium:60},
  '30 جرام كبدة أو أعضاء داخلية':{kcal:45,prot:7,carb:1,fat:1,fiber:0,sugar:0,sodium:30},
  '30 جرام سجق':{kcal:90,prot:4,carb:1,fat:8,fiber:0,sugar:0,sodium:220},
  '30 جرام شاورما فراخ':{kcal:55,prot:8,carb:1,fat:2,fiber:0,sugar:0,sodium:80},
  '2 ملعقة زيت زيتون':{kcal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
  '20 زيتون أسمر':{kcal:60,prot:0,carb:2,fat:6,fiber:1,sugar:0,sodium:380},
  '50 جرام أفوكادو':{kcal:80,prot:1,carb:4,fat:7,fiber:3,sugar:0,sodium:4},
  '100 جرام خضروات طازجة':{kcal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:20},
  '1 كوب لبن خالي الدسم (250 جرام)':{kcal:90,prot:9,carb:12,fat:0,fiber:0,sugar:12,sodium:130},
  '⅓ رغيف خبز بلدي':{kcal:60,prot:2,carb:13,fat:0,fiber:1,sugar:0,sodium:90},
  '½ رغيف خبز أسمر كبير':{kcal:70,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:110},
  '1 رغيف خبز أسمر صغير':{kcal:50,prot:2,carb:10,fat:0,fiber:1,sugar:0,sodium:80},
  '3 ملاعق شوفان مطهي':{kcal:75,prot:3,carb:13,fat:1,fiber:2,sugar:0,sodium:0},
  '100 جرام بطاطا / قرع عسلي':{kcal:80,prot:2,carb:18,fat:0,fiber:2,sugar:2,sodium:10},
  '60 جرام دجاج / فراخ مشوي':{kcal:99,prot:18,carb:0,fat:2,fiber:0,sugar:0,sodium:70},
  '60 جرام برجر مشوي':{kcal:135,prot:13,carb:0,fat:8,fiber:0,sugar:0,sodium:120},
  '60 جرام أرانب':{kcal:90,prot:14,carb:0,fat:4,fiber:0,sugar:0,sodium:45},
  '60 جرام جمبري مسلوق / مشوي':{kcal:60,prot:13,carb:0,fat:1,fiber:0,sugar:0,sodium:200},
  '1 كوب فول مدشوش (200 جرام)':{kcal:130,prot:8,carb:22,fat:1,fiber:6,sugar:1,sodium:280},
  '1 كوب عدس شوربة (200 جرام)':{kcal:115,prot:9,carb:20,fat:0,fiber:5,sugar:2,sodium:200},
  '50 جرام خضار مطهي':{kcal:20,prot:1,carb:4,fat:0,fiber:1,sugar:2,sodium:15},
  '3 ملاعق أرز (أبيض / بني / بسمتي)':{kcal:75,prot:2,carb:17,fat:0,fiber:0,sugar:0,sodium:2},
  '3 ملاعق ماكرونة / برغل / فريك':{kcal:70,prot:2,carb:15,fat:0,fiber:1,sugar:0,sodium:5},
  '½ رغيف خبز أسمر كبير (غداء)':{kcal:70,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:110},
  '100 جرام بطاطس مطهية':{kcal:85,prot:2,carb:19,fat:0,fiber:2,sugar:1,sodium:10},
  '30 جرام جبنة دومتي / شيدر':{kcal:90,prot:6,carb:0,fat:7,fiber:0,sugar:0,sodium:200},
  '30 جرام موتزاريلا / لبنة':{kcal:70,prot:5,carb:1,fat:5,fiber:0,sugar:1,sodium:180},
  '1 ملعقة فول سوداني / مكسرات':{kcal:100,prot:4,carb:3,fat:8,fiber:1,sugar:1,sodium:3},
  '½ كوب فول مدشوش':{kcal:65,prot:4,carb:11,fat:0,fiber:3,sugar:0,sodium:140},
  '1 كوب لبن كامل الدسم (250 جرام)':{kcal:150,prot:8,carb:12,fat:8,fiber:0,sugar:12,sodium:120},
  '100 جرام موز أخضر / تفاح / كمثرى':{kcal:55,prot:1,carb:14,fat:0,fiber:2,sugar:10,sodium:2},
  '100 جرام برتقال / خوخ / جوافة':{kcal:45,prot:1,carb:11,fat:0,fiber:2,sugar:9,sodium:1},
  '200 جرام شمام / فراولة / بطيخ':{kcal:60,prot:1,carb:15,fat:0,fiber:1,sugar:12,sodium:4},
  '½ كوب كريز / رمان / مانجو':{kcal:60,prot:1,carb:15,fat:0,fiber:1,sugar:12,sodium:2},
  '3 تمرات':{kcal:60,prot:0,carb:16,fat:0,fiber:1,sugar:14,sodium:1},
  '10 حبات عنب':{kcal:35,prot:0,carb:9,fat:0,fiber:0,sugar:8,sodium:1},
  '3 مشمش':{kcal:30,prot:1,carb:7,fat:0,fiber:1,sugar:6,sodium:1},
  '50 جرام فواكه مجففة':{kcal:135,prot:1,carb:35,fat:0,fiber:2,sugar:30,sodium:5},
  '30 جرام دجاج / فراخ':{kcal:50,prot:9,carb:0,fat:1,fiber:0,sugar:0,sodium:35}
};

var MEALS=[
  {id:'m1',name:'الإفطار',time:'8:00 ص',color:'#1D9E75',items:['2 بياض بيض','30 جرام دجاج / فراخ مشوي','30 جرام برجر مشوي','30 جرام كبدة أو أعضاء داخلية','30 جرام سجق','30 جرام شاورما فراخ','2 ملعقة زيت زيتون','20 زيتون أسمر','50 جرام أفوكادو','100 جرام خضروات طازجة','1 كوب لبن خالي الدسم (250 جرام)','⅓ رغيف خبز بلدي','½ رغيف خبز أسمر كبير','1 رغيف خبز أسمر صغير','3 ملاعق شوفان مطهي','100 جرام بطاطا / قرع عسلي']},
  {id:'m2',name:'الغداء',time:'1:00 م',color:'#185FA5',items:['60 جرام دجاج / فراخ مشوي','60 جرام برجر مشوي','60 جرام أرانب','60 جرام جمبري مسلوق / مشوي','1 كوب فول مدشوش (200 جرام)','1 كوب عدس شوربة (200 جرام)','2 ملعقة زيت زيتون','20 زيتون أسمر','50 جرام خضار مطهي','3 ملاعق أرز (أبيض / بني / بسمتي)','3 ملاعق ماكرونة / برغل / فريك','½ رغيف خبز أسمر كبير (غداء)','100 جرام بطاطس مطهية']},
  {id:'m3',name:'العشاء',time:'9:00 م',color:'#BA7517',items:['2 بياض بيض','30 جرام دجاج / فراخ','30 جرام جبنة دومتي / شيدر','30 جرام موتزاريلا / لبنة','1 ملعقة فول سوداني / مكسرات','½ كوب فول مدشوش','2 ملعقة زيت زيتون','20 زيتون أسمر','50 جرام أفوكادو','⅓ رغيف خبز بلدي','3 ملاعق شوفان مطهي','100 جرام بطاطا / قرع عسلي']},
  {id:'m4',name:'الوجبة البينية',time:'على مدار اليوم',color:'#5DCAA5',items:['1 كوب لبن كامل الدسم (250 جرام)','100 جرام موز أخضر / تفاح / كمثرى','100 جرام برتقال / خوخ / جوافة','200 جرام شمام / فراولة / بطيخ','½ كوب كريز / رمان / مانجو','3 تمرات','10 حبات عنب','3 مشمش','50 جرام فواكه مجففة']}
];

var MEDS=[
  {id:'gast',name:'Gast-Reg',desc:'قبل الأكل بـ 30 دقيقة · 3 مرات يومياً',color:'#E1F5EE',iconColor:'#1D9E75',icon:'ti-pill',warn:'خذ الحبة قبل كل وجبة رئيسية بـ 30 دقيقة',doses:[{label:'قبل الإفطار',key:'gast-1'},{label:'قبل الغداء',key:'gast-2'},{label:'قبل العشاء',key:'gast-3'}]},
  {id:'centrum',name:'Centrum',desc:'بعد الإفطار مباشرة · مرة واحدة',color:'#E6F1FB',iconColor:'#185FA5',icon:'ti-heart-plus',warn:'تناول مع أول لقمة من الإفطار لأفضل امتصاص',doses:[{label:'بعد الإفطار',key:'centrum-1'}]},
  {id:'semabot',name:'Semabot',desc:'قرص · مرتين يومياً بعد الإفطار والعشاء',color:'#FAEEDA',iconColor:'#BA7517',icon:'ti-tablet',warn:'قرص بعد الإفطار وقرص بعد العشاء',doses:[{label:'بعد الإفطار',key:'semabot-1'},{label:'بعد العشاء',key:'semabot-2'}]},
  {id:'entero',name:'Enterogermina',desc:'أمبول صباحاً · مرة واحدة',color:'#EAF3DE',iconColor:'#639922',icon:'ti-flask',warn:'هز الأمبول جيداً قبل الاستخدام',doses:[{label:'صباحاً',key:'entero-1'}]}
];

/* ===================== STATE ===================== */
var log=[],checked={},medTaken={},waterCount=0,openMeal=null;
var dayHistory=JSON.parse(localStorage.getItem('nh_history')||'[]');

/* ===================== UTILS ===================== */
function fmt(){var d=new Date(),h=d.getHours(),m=d.getMinutes(),s=h>=12?'م':'ص';h=h%12||12;return h+':'+(m<10?'0'+m:m)+' '+s;}
function getN(food){return FOOD_DB[food]||{kcal:0,prot:0,carb:0,fat:0,fiber:0,sugar:0,sodium:0};}
function calcTotals(){
  var t={kcal:0,prot:0,carb:0,fat:0,fiber:0,sugar:0,sodium:0};
  log.forEach(function(e){var n=getN(e.food);Object.keys(t).forEach(function(k){t[k]+=n[k];});});
  return t;
}
function showToast(msg){
  var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  setTimeout(function(){t.classList.remove('show');},2500);
}
function dateStr(d){
  d=d||new Date();
  var days=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  return days[d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
}
function isoDate(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1<10?'0':'')+(d.getMonth()+1)+'-'+(d.getDate()<10?'0':'')+d.getDate();}

/* ===================== SAVE DAY ===================== */
function saveDay(){
  if(log.length===0){showToast('⚠️ لم تختر أي وجبة بعد');return;}
  var totals=calcTotals();
  var today=isoDate();
  // remove existing entry for today if any
  dayHistory=dayHistory.filter(function(d){return d.date!==today;});
  var entry={
    date:today,
    dateLabel:dateStr(),
    totals:{kcal:Math.round(totals.kcal),prot:Math.round(totals.prot),carb:Math.round(totals.carb),fat:Math.round(totals.fat),fiber:Math.round(totals.fiber),sugar:Math.round(totals.sugar),sodium:Math.round(totals.sodium)},
    water:waterCount,
    meals:{},
    meds:{}
  };
  // meals breakdown
  log.forEach(function(e){
    if(!entry.meals[e.mealName])entry.meals[e.mealName]={color:e.mealColor,items:[]};
    var n=getN(e.food);
    entry.meals[e.mealName].items.push({food:e.food,time:e.time,kcal:Math.round(n.kcal)});
  });
  // meds
  MEDS.forEach(function(med){
    med.doses.forEach(function(d){
      entry.meds[d.key]={label:med.name+' – '+d.label,taken:!!medTaken[d.key],time:medTaken[d.key]||''};
    });
  });
  dayHistory.unshift(entry);
  localStorage.setItem('nh_history',JSON.stringify(dayHistory));
  renderHistory();
  showToast('✅ تم حفظ يوم '+entry.dateLabel);
}

/* ===================== HISTORY RENDER ===================== */
function renderHistory(){
  var el=document.getElementById('hist-list');
  if(!dayHistory.length){el.innerHTML='<div class="empty-hist"><i class="ti ti-calendar-off" style="font-size:28px;display:block;margin-bottom:8px;color:var(--muted)"></i>لا يوجد أيام محفوظة بعد<br><span style="font-size:11px">احفظ اليوم من تبويب الوجبات</span></div>';return;}
  var html='';
  dayHistory.forEach(function(day,idx){
    var pct=Math.min(100,Math.round(day.totals.kcal/GOALS.kcal*100));
    var barColor=pct>110?'#D84040':pct>=85?'#1D9E75':'#BA7517';
    html+='<div class="hist-day">';
    html+='<div class="hist-day-hdr" onclick="toggleHistDay('+idx+')">';
    html+='<span class="hist-date-badge">'+day.dateLabel+'</span>';
    html+='<div style="flex:1;margin:0 10px"><div style="height:5px;background:var(--border2);border-radius:99px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+barColor+';border-radius:99px"></div></div></div>';
    html+='<span class="hist-cal-badge">'+day.totals.kcal+' kcal</span>';
    html+='<i class="ti ti-chevron-down hist-arr" id="harr-'+idx+'"></i>';
    html+='</div>';
    html+='<div class="hist-body" id="hbody-'+idx+'">';
    // summary grid
    html+='<div class="hist-summary-grid">';
    html+='<div class="hist-sum-item"><div class="hist-sum-val">'+day.totals.prot+'g</div><div class="hist-sum-lbl">بروتين</div></div>';
    html+='<div class="hist-sum-item"><div class="hist-sum-val">'+day.totals.carb+'g</div><div class="hist-sum-lbl">كربوهيدرات</div></div>';
    html+='<div class="hist-sum-item"><div class="hist-sum-val">'+day.totals.fat+'g</div><div class="hist-sum-lbl">دهون</div></div>';
    html+='<div class="hist-sum-item"><div class="hist-sum-val" style="color:#185FA5">'+day.water+'/8</div><div class="hist-sum-lbl">أكواب ماء</div></div>';
    html+='</div>';
    // meals
    Object.keys(day.meals).forEach(function(mName){
      var m=day.meals[mName];
      html+='<div class="hist-section">';
      html+='<div class="hist-section-title" style="display:flex;align-items:center;gap:5px"><span style="width:8px;height:8px;border-radius:50%;background:'+m.color+';display:inline-block"></span>'+mName+'</div>';
      m.items.forEach(function(item){
        html+='<div class="hist-food-item">';
        html+='<span class="hist-food-dot" style="background:'+m.color+'"></span>';
        html+='<span class="hist-food-name">'+item.food+'</span>';
        html+='<span style="font-size:10px;color:var(--green);margin-left:4px">'+item.time+'</span>';
        html+='<span class="hist-food-kcal">'+item.kcal+' kcal</span>';
        html+='</div>';
      });
      html+='</div>';
    });
    // meds
    html+='<div class="hist-section">';
    html+='<div class="hist-section-title">الأدوية</div>';
    Object.values(day.meds).forEach(function(m){
      html+='<div class="hist-med-row">';
      html+='<div class="hist-med-check '+(m.taken?'ok':'no')+'">'+(m.taken?'✓':'✗')+'</div>';
      html+='<span style="flex:1">'+m.label+'</span>';
      if(m.taken&&m.time)html+='<span style="font-size:10px;color:var(--muted)">'+m.time+'</span>';
      html+='</div>';
    });
    html+='</div>';
    html+='</div>'; // hist-body
    html+='</div>'; // hist-day
  });
  el.innerHTML=html;
}

var openHistDay=null;
function toggleHistDay(idx){
  var body=document.getElementById('hbody-'+idx);
  var arr=document.getElementById('harr-'+idx);
  if(openHistDay===idx){body.style.display='none';arr.style.transform='';openHistDay=null;}
  else{
    if(openHistDay!==null){
      var ob=document.getElementById('hbody-'+openHistDay);
      var oa=document.getElementById('harr-'+openHistDay);
      if(ob)ob.style.display='none';if(oa)oa.style.transform='';
    }
    body.style.display='block';arr.style.transform='rotate(180deg)';openHistDay=idx;
  }
}

function clearHistory(){
  if(!dayHistory.length)return;
  if(!confirm('هل تريد مسح كامل السجل؟ لا يمكن التراجع.'))return;
  dayHistory=[];localStorage.removeItem('nh_history');renderHistory();showToast('تم مسح السجل');
}

/* ===================== EXCEL EXPORT ===================== */
function exportExcel(){
  if(!dayHistory.length){showToast('⚠️ لا يوجد أيام محفوظة');return;}
  var wb=XLSX.utils.book_new();

  /* ---- Sheet 1: ملخص يومي ---- */
  var summaryRows=[
    ['تقرير التغذية والدواء – عبد الرحمن إبراهيم الشرقاوي','','','','','','','',''],
    ['المستهدف اليومي','1,460 kcal','بروتين: 66g','كربوهيدرات: 183g','دهون: 40g','ألياف: 25g','سكر: 50g','صوديوم: 2300mg',''],
    ['','','','','','','','',''],
    ['التاريخ','السعرات (kcal)','% من الهدف','بروتين (g)','كربوهيدرات (g)','دهون (g)','ألياف (g)','سكر (g)','صوديوم (mg)','ماء (أكواب)']
  ];
  dayHistory.slice().reverse().forEach(function(day){
    summaryRows.push([
      day.dateLabel,
      day.totals.kcal,
      parseFloat((day.totals.kcal/GOALS.kcal*100).toFixed(1)),
      day.totals.prot,
      day.totals.carb,
      day.totals.fat,
      day.totals.fiber,
      day.totals.sugar,
      day.totals.sodium,
      day.water
    ]);
  });
  var wsSummary=XLSX.utils.aoa_to_sheet(summaryRows);
  // col widths
  wsSummary['!cols']=[{wch:22},{wch:14},{wch:12},{wch:14},{wch:16},{wch:12},{wch:10},{wch:10},{wch:14},{wch:14}];
  // merge title
  wsSummary['!merges']=[{s:{r:0,c:0},e:{r:0,c:8}}];
  XLSX.utils.book_append_sheet(wb,wsSummary,'ملخص يومي');

  /* ---- Sheet 2: تفصيل الوجبات ---- */
  var mealRows=[
    ['تفصيل الوجبات اليومية – عبد الرحمن إبراهيم الشرقاوي','','','','',''],
    ['','','','','',''],
    ['التاريخ','الوجبة','الصنف','وقت التناول','السعرات (kcal)','']
  ];
  dayHistory.slice().reverse().forEach(function(day){
    var first=true;
    Object.keys(day.meals).forEach(function(mName){
      day.meals[mName].items.forEach(function(item){
        mealRows.push([
          first?day.dateLabel:'',
          mName,
          item.food,
          item.time,
          item.kcal,
          ''
        ]);
        first=false;
      });
    });
    mealRows.push(['','','','','','']);
  });
  var wsMeals=XLSX.utils.aoa_to_sheet(mealRows);
  wsMeals['!cols']=[{wch:22},{wch:14},{wch:36},{wch:12},{wch:14},{wch:8}];
  wsMeals['!merges']=[{s:{r:0,c:0},e:{r:0,c:5}}];
  XLSX.utils.book_append_sheet(wb,wsMeals,'تفصيل الوجبات');

  /* ---- Sheet 3: الأدوية ---- */
  var medRows=[
    ['سجل الأدوية – عبد الرحمن إبراهيم الشرقاوي','','',''],
    ['','','',''],
    ['التاريخ','الدواء والجرعة','تم الأخذ؟','وقت الأخذ']
  ];
  dayHistory.slice().reverse().forEach(function(day){
    var first=true;
    Object.values(day.meds).forEach(function(m){
      medRows.push([
        first?day.dateLabel:'',
        m.label,
        m.taken?'✓ نعم':'✗ لا',
        m.time||'—'
      ]);
      first=false;
    });
    medRows.push(['','','','']);
  });
  var wsMeds=XLSX.utils.aoa_to_sheet(medRows);
  wsMeds['!cols']=[{wch:22},{wch:30},{wch:12},{wch:12}];
  wsMeds['!merges']=[{s:{r:0,c:0},e:{r:0,c:3}}];
  XLSX.utils.book_append_sheet(wb,wsMeds,'سجل الأدوية');

  /* ---- Sheet 4: الماء ---- */
  var waterRows=[
    ['سجل شرب الماء – عبد الرحمن إبراهيم الشرقاوي','',''],
    ['','',''],
    ['التاريخ','أكواب مشروبة','% من الهدف (8 أكواب)']
  ];
  dayHistory.slice().reverse().forEach(function(day){
    waterRows.push([day.dateLabel,day.water,parseFloat((day.water/8*100).toFixed(1))+'%']);
  });
  var wsWater=XLSX.utils.aoa_to_sheet(waterRows);
  wsWater['!cols']=[{wch:22},{wch:16},{wch:22}];
  wsWater['!merges']=[{s:{r:0,c:0},e:{r:0,c:2}}];
  XLSX.utils.book_append_sheet(wb,wsWater,'الماء');

  /* save */
  var fname='تقرير_تغذية_عبدالرحمن_'+isoDate()+'.xlsx';
  XLSX.writeFile(wb,fname);
  showToast('✅ تم تصدير التقرير بنجاح');
}

/* ===================== NF UPDATE ===================== */
function updateNF(){
  var t=calcTotals();
  var rem=Math.max(0,GOALS.kcal-t.kcal);
  var pct=Math.min(100,Math.round(t.kcal/GOALS.kcal*100));
  document.getElementById('nf-consumed').textContent=Math.round(t.kcal);
  document.getElementById('nf-remaining').textContent=Math.round(rem);
  document.getElementById('cal-bar').style.width=pct+'%';
  document.getElementById('cal-pct').textContent=pct+'%';
  document.getElementById('nf-prot').textContent=Math.round(t.prot)+'g';
  document.getElementById('nf-carb').textContent=Math.round(t.carb)+'g';
  document.getElementById('nf-fat').textContent=Math.round(t.fat)+'g';
  document.getElementById('nf-fiber').textContent=Math.round(t.fiber)+'g';
  document.getElementById('nf-sugar').textContent=Math.round(t.sugar)+'g';
  document.getElementById('nf-sodium').textContent=Math.round(t.sodium)+'mg';
  var pp=Math.min(100,Math.round(t.prot/GOALS.prot*100));
  var cp=Math.min(100,Math.round(t.carb/GOALS.carb*100));
  var fp=Math.min(100,Math.round(t.fat/GOALS.fat*100));
  document.getElementById('bar-prot').style.width=pp+'%';document.getElementById('bpct-prot').textContent=pp+'%';
  document.getElementById('bar-carb').style.width=cp+'%';document.getElementById('bpct-carb').textContent=cp+'%';
  document.getElementById('bar-fat').style.width=fp+'%';document.getElementById('bpct-fat').textContent=fp+'%';
  var mbd=document.getElementById('nf-meal-breakdown');
  if(log.length===0){mbd.innerHTML='<div style="font-size:12px;color:var(--muted);text-align:center;padding:10px">لم تختر وجبات بعد</div>';return;}
  var byMeal={};
  log.forEach(function(e){if(!byMeal[e.mealId])byMeal[e.mealId]={name:e.mealName,color:e.mealColor,kcal:0,prot:0,carb:0,fat:0};var n=getN(e.food);byMeal[e.mealId].kcal+=n.kcal;byMeal[e.mealId].prot+=n.prot;byMeal[e.mealId].carb+=n.carb;byMeal[e.mealId].fat+=n.fat;});
  var html='';
  Object.values(byMeal).forEach(function(m){
    html+='<div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:.5px solid var(--border2)">';
    html+='<div style="width:8px;height:8px;border-radius:50%;background:'+m.color+';flex-shrink:0"></div>';
    html+='<span style="font-size:12px;flex:1;font-weight:600">'+m.name+'</span>';
    html+='<span style="font-size:11px;color:var(--muted)">ب '+Math.round(m.prot)+'g · ك '+Math.round(m.carb)+'g · د '+Math.round(m.fat)+'g</span>';
    html+='<span style="font-size:12px;color:var(--green);font-weight:600;margin-right:8px">'+Math.round(m.kcal)+' kcal</span>';
    html+='</div>';
  });
  mbd.innerHTML=html;
}

/* ===================== LOG RENDER ===================== */
function renderLog(){
  var el=document.getElementById('log-list');
  if(log.length===0){el.innerHTML='<div class="empty-state"><i class="ti ti-fork-knife" style="font-size:18px;display:block;margin-bottom:5px"></i>لم تختر أي وجبة بعد</div>';return;}
  var html='';
  for(var i=log.length-1;i>=0;i--){
    var e=log[i],n=getN(e.food);
    html+='<div class="log-row">';
    html+='<div class="log-dot" style="background:'+e.mealColor+'"></div>';
    html+='<div class="log-info"><div class="log-food">'+e.food+'</div><div class="log-meta">'+e.mealName+' · '+e.time+'</div></div>';
    html+='<span class="log-kcal">'+Math.round(n.kcal)+' kcal</span>';
    html+='<button class="log-del" onclick="delLog('+i+')" aria-label="حذف"><i class="ti ti-trash"></i></button>';
    html+='</div>';
  }
  el.innerHTML=html;
}

function delLog(idx){
  var e=log[idx];
  delete checked[e.mealId+'__'+e.food];
  var chk=document.getElementById('chk-'+e.mealId+'-'+e.itemIdx);
  if(chk)chk.classList.remove('on');
  var tv=document.getElementById('tv-'+e.mealId+'-'+e.itemIdx);
  if(tv)tv.textContent='';
  log.splice(idx,1);
  renderLog();updateNF();
  MEALS.forEach(function(m){updateMealCal(m.id);});
}
function getMealKcal(mealId){var t=0;log.forEach(function(e){if(e.mealId===mealId)t+=getN(e.food).kcal;});return Math.round(t);}
function updateMealCal(mealId){var el=document.getElementById('mcal-'+mealId);if(el){var k=getMealKcal(mealId);el.textContent=k>0?k+' kcal':'';};}

function toggleFood(mealId,idx,food,mealName,mealColor){
  var key=mealId+'__'+food;
  var chk=document.getElementById('chk-'+mealId+'-'+idx);
  var tv=document.getElementById('tv-'+mealId+'-'+idx);
  if(checked[key]){var li=log.findIndex(function(e){return e.mealId===mealId&&e.itemIdx===idx;});if(li>=0)delLog(li);return;}
  checked[key]=true;
  if(chk)chk.classList.add('on');
  var t=fmt();if(tv)tv.textContent=t;
  log.push({mealId:mealId,itemIdx:idx,food:food,mealName:mealName,mealColor:mealColor,time:t});
  renderLog();updateNF();updateMealCal(mealId);
}

function toggleMeal(id){
  var body=document.getElementById('mbody-'+id);
  var arr=document.getElementById('marr-'+id);
  if(openMeal===id){body.style.display='none';arr.style.transform='';openMeal=null;}
  else{
    if(openMeal){document.getElementById('mbody-'+openMeal).style.display='none';document.getElementById('marr-'+openMeal).style.transform='';}
    body.style.display='block';arr.style.transform='rotate(180deg)';openMeal=id;
  }
}

/* ===================== BUILD MEALS ===================== */
var mw=document.getElementById('meals-wrap');
MEALS.forEach(function(m){
  var g=document.createElement('div');g.className='meal-group';
  var hdr='<div class="meal-hdr" onclick="toggleMeal(\''+m.id+'\')">';
  hdr+='<div class="m-dot" style="background:'+m.color+'"></div>';
  hdr+='<span class="m-name">'+m.name+'</span>';
  hdr+='<span class="m-cal" id="mcal-'+m.id+'"></span>';
  hdr+='<span style="font-size:11px;color:var(--muted);margin-right:4px">'+m.time+'</span>';
  hdr+='<i class="ti ti-chevron-down" id="marr-'+m.id+'" style="font-size:14px;color:var(--muted);transition:transform .2s"></i>';
  hdr+='</div>';
  var items='<div class="meal-items" id="mbody-'+m.id+'" style="display:none">';
  m.items.forEach(function(item,idx){
    var n=getN(item);
    items+='<div class="food-row" onclick="toggleFood(\''+m.id+'\','+idx+',\''+item.replace(/'/g,"\\'")+'\',\''+m.name+'\',\''+m.color+'\')">';
    items+='<div class="f-chk" id="chk-'+m.id+'-'+idx+'"><i class="ti ti-check" style="font-size:9px;color:white"></i></div>';
    items+='<span class="f-txt">'+item+'</span>';
    items+='<span class="f-time" id="tv-'+m.id+'-'+idx+'"></span>';
    items+='<span class="f-kcal">'+Math.round(n.kcal)+' kcal</span>';
    items+='</div>';
  });
  items+='</div>';
  g.innerHTML=hdr+items;
  mw.appendChild(g);
});

/* ===================== BUILD WATER ===================== */
var wc=document.getElementById('wcups');
for(var i=0;i<8;i++){
  (function(idx){
    var cup=document.createElement('div');cup.className='wcup';
    cup.innerHTML='<i class="ti ti-droplet"></i>';cup.dataset.idx=idx;
    cup.addEventListener('click',function(){
      var cups=wc.querySelectorAll('.wcup');
      if(this.classList.contains('on')){for(var j=idx;j<8;j++)cups[j].classList.remove('on');waterCount=idx;}
      else{for(var j=0;j<=idx;j++)cups[j].classList.add('on');waterCount=idx+1;}
      document.getElementById('wval').textContent=waterCount+'/8';
    });
    wc.appendChild(cup);
  })(i);
}

/* ===================== BUILD MEDS ===================== */
var mg=document.getElementById('med-grid');
MEDS.forEach(function(med){
  var card=document.createElement('div');card.className='med-card';
  var html='<div class="med-top">';
  html+='<div class="med-icon" style="background:'+med.color+'"><i class="ti '+med.icon+'" style="color:'+med.iconColor+';font-size:18px"></i></div>';
  html+='<div class="med-info"><div class="med-name">'+med.name+'</div><div class="med-desc">'+med.desc+'</div></div>';
  html+='</div><div class="med-doses">';
  med.doses.forEach(function(d){
    html+='<div class="dose-btn" id="dose-'+d.key+'" onclick="takeDose(\''+d.key+'\')">';
    html+='<div class="d-chk"><i class="ti ti-check"></i></div>';
    html+='<span>'+d.label+'</span>';
    html+='<span class="dose-time-tag" id="dtime-'+d.key+'"></span>';
    html+='</div>';
  });
  html+='</div>';
  html+='<div class="med-warn"><i class="ti ti-alert-triangle" style="font-size:13px;flex-shrink:0"></i>'+med.warn+'</div>';
  card.innerHTML=html;
  mg.appendChild(card);
});

function takeDose(key){
  var btn=document.getElementById('dose-'+key);
  var timeEl=document.getElementById('dtime-'+key);
  if(medTaken[key]){delete medTaken[key];btn.classList.remove('taken');timeEl.textContent='';}
  else{medTaken[key]=fmt();btn.classList.add('taken');timeEl.textContent=medTaken[key];}
}

/* ===================== TABS ===================== */
function switchTab(t){
  var tabs=['food','nf','med','hist'];
  document.querySelectorAll('.tab').forEach(function(el,i){el.classList.toggle('active',tabs[i]===t);});
  tabs.forEach(function(name){document.getElementById('panel-'+name).classList.toggle('active',name===t);});
}

/* ===================== INIT ===================== */
var now=new Date();
document.getElementById('top-date').innerHTML=dateStr(now)+'<br><span style="font-size:10px;opacity:.7">'+fmt()+'</span>';
renderHistory();