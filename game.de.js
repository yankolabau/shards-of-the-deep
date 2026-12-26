const HDICT={"WASD — ход, мышь или J — удар, пробел — перекат, Q, F, R — навыки, K — прокачка, 1–4 — предметы, E — лавка": "WASD — laufen, Maus oder J — Angriff, Leertaste — Rolle, Q, F, R — Fertigkeiten, K — aufleveln, 1–4 — Gegenstände, E — Laden", "Атака": "Angriff", "Бесконечные враги, 10 000 монет и максимальный уровень. Пробуйте навыки и предметы без риска.": "Endlose Gegner, 10.000 Münzen und Höchststufe. Teste Fertigkeiten und Gegenstände ohne Risiko.", "Битва 3 на 3: три линии, башни, крипы и лесные лагеря. Разрушьте трон врага.": "3-gegen-3-Schlacht: drei Lanes, Türme, Creeps und Dschungellager. Zerstöre den feindlichen Thron.", "Больше": "Größer", "Босс": "Boss", "В бой": "In den Kampf", "В меню": "Menü", "Включён": "An", "Войти": "Beitreten", "Враги: вкл": "Gegner: an", "Выберите двух героев и посмотрите их характеристики и навыки рядом.": "Wähle zwei Helden und vergleiche ihre Werte und Fertigkeiten nebeneinander.", "Выберите режим": "Modus wählen", "Выбор героя": "Heldenauswahl", "Вызвать героя-противника": "Gegnerischen Helden rufen", "Выключен": "Aus", "Готово": "Fertig", "Джойстик": "Joystick", "Закрыть": "Schließen", "Звук": "Ton", "Играть": "Spielen", "Идти глубже": "Tiefer gehen", "КОД": "CODE", "Кнопки": "Tasten", "Код комнаты": "Raumcode", "Кооператив": "Koop", "Лавка": "Laden", "Меньше": "Kleiner", "Навыки": "Fertigkeiten", "Нажмите на имя, чтобы сменить героя": "Tippe auf einen Namen, um den Helden zu wechseln", "Нажмите, чтобы продолжить": "Tippen zum Fortfahren", "Назад": "Zurück", "Настройки": "Einstellungen", "Начать": "Starten", "Обучение": "Training", "Ожидание напарника…": "Warte auf Partner …", "Осколки глубин": "Shards of the Deep", "Основы игры": "Grundlagen", "Пауза": "Pause", "Перекат": "Rolle", "Перетаскивайте кнопки пальцем, размер меняется кнопками − и +.": "Ziehe die Tasten mit dem Finger, die Größe änderst du mit − und +.", "Перетащите кнопку, чтобы передвинуть её": "Ziehe eine Taste, um sie zu verschieben", "Песочница": "Sandkasten", "Песочница ▾": "Sandkasten ▾", "Плавающий": "Schwebend", "Поделиться": "Teilen", "Подземелья": "Verliese", "Подземелья вдвоём с другом по сети. Создайте комнату и пришлите код.": "Verliese zu zweit mit einem Freund online. Erstelle einen Raum und schick den Code.", "Подробнее": "Mehr", "Продолжить забег": "Lauf fortsetzen", "Расставить кнопки и джойстик": "Tasten und Joystick anordnen", "Сброс": "Zurücksetzen", "Создать комнату": "Raum erstellen", "Состязание": "Arena", "Спуск по комнатам с монстрами и боссами. Пройдите четыре этапа и соберите билд.": "Steig durch Räume voller Monster und Bosse hinab. Schaffe vier Stufen und stell deinen Build zusammen.", "Сравнение героев": "Heldenvergleich", "Управление, уровни и навыки, мана, лавка и как собирать свой билд. Около 5 минут.": "Steuerung, Stufen und Fertigkeiten, Mana, der Laden und wie du deinen Build baust. Etwa 5 Minuten.", "Ур. 1": "St. 1", "Фиксированный": "Fest", "Этап 1": "Stufe 1", "Язык": "Sprache", "Авто": "Auto", "Музыка": "Musik", "Эффекты": "Effekte", "Уроки": "Lektionen", "Святилище": "Heiligtum", "осколков": "Splitter", "Осколки даются за каждый забег, даже неудачный: за пройденные этапы, убийства и боссов. Улучшения действуют в подземельях и кооперативе.": "Splitter gibt es für jeden Lauf, auch einen gescheiterten: für Stufen, Kills und Bosse. Verbesserungen gelten in Verliesen und im Koop.", "Герои": "Helden"};
/* ---------- ЯЗЫК: переводы подставляются сборкой (game.en.js, game.de.js) ---------- */
(function(){if(typeof HDICT==='undefined')return;const tr=t=>{const k=t.trim();const v=HDICT[k];return v==null?t:t.replace(k,v)};const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);for(const n of ns){if(n.parentNode&&n.parentNode.tagName==='SCRIPT')continue;if(/[А-Яа-яЁё]/.test(n.nodeValue))n.nodeValue=tr(n.nodeValue)}for(const el of document.querySelectorAll('[aria-label],[placeholder],[title]'))for(const a of['aria-label','placeholder','title']){const v=el.getAttribute(a);if(v&&/[А-Яа-яЁё]/.test(v))el.setAttribute(a,tr(v))}})();
'use strict';
const $=i=>document.getElementById(i),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),MR=Math.random,vr=(a,b)=>a+MR()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)],clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const INK='#1b1216',CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const angd=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return Math.abs(d)};

/* ---------- ГЕРОИ, ОРУЖИЕ: новые добавляются сюда ---------- */
const WEAPONS={
 sword:{name:'Wächterschwert',dmg:11,cd:.5,range:66,arc:1.15,text:'Weiter Hieb, 11 Schaden, 2 Schläge pro Sekunde. Ein gut getimter Schlag wehrt ein Geschoss ab.'},
 dagger:{name:'Zwillingsdolche',dmg:7,cd:.36,range:56,arc:.85,text:'Schnelle kurze Stiche: 7 Schaden, fast 3 Schläge pro Sekunde. Ein gut getimter Schlag wehrt ein Geschoss ab.'},
 claw:{name:'Klauen',dmg:8,cd:.42,range:52,arc:1,text:'Schnelle reißende Hiebe: 8 Schaden, fast 2,4 Schläge pro Sekunde. Ein gut getimter Schlag wehrt ein Geschoss ab.'},
 cleaver:{name:'Fleischerbeil',dmg:14,cd:.6,range:62,arc:1.2,text:'Schwere Hackschläge: 14 Schaden, 1,7 Schläge pro Sekunde. Ein gut getimter Schlag wehrt ein Geschoss ab.'},
 rifle:{name:'Langgewehr',dmg:16,cd:.72,range:260,arc:.05,ranged:1,text:'Schießt 260 Schritte weit (etwas weniger als ein Turm): 16 Schaden, 1,4 Schüsse pro Sekunde. Kugeln prallen an Säulen ab.'}};
const HEROES={
 bran:{name:'Bran',title:'Bran, Klingenmeister',hp:110,ms:172,weapon:'sword',passive:'Klingenwirbel',every:4,ptext:'Jeder 4. Schlag ist ein Rundumangriff mit 140 % Schaden. Der Wirbel löst Gegenstandseffekte aus.',sk:['fury','ward','dance','omni']},
 mira:{name:'Mira',title:'Mira, Phantommörderin',hp:90,ms:188,weapon:'dagger',passive:'Doppelstich',every:3,ptext:'Jeder 3. Schlag trifft doppelt. Der Doppelstich löst Gegenstandseffekte aus.',sk:['dagger','pstrike','blur','coup']},
 grox:{name:'Grox',title:'Grox, der Verschlinger',hp:92,ms:176,weapon:'claw',passive:'Zerfetzen',every:4,ptext:'Jeder 4. Schlag zerreißt den Gegner: +60 % Schaden, und Grox heilt sich um 15 % dieses Schlags. Zerfetzen löst Gegenstandseffekte aus.',sk:['rage','wounds','feast','infest']},
 gurt:{name:'Gurt',title:'Gurt, der Schlächter',hp:118,ms:164,weapon:'cleaver',passive:'Schweres Beil',every:4,ptext:'Jeder 4. Schlag ist ein weiter Rückhandhieb: +50 % Schaden im breiten Bogen und 0,5 s Betäubung. Löst Gegenstandseffekte aus. Gurt hat ein dickes Fell: +1,5 Leben pro Sekunde.',sk:['hook','rot','heap','dism']}};
const HID=['bran','mira','grox','gurt'],ranged=()=>!!WEAPONS[HEROES[G.hero].weapon].ranged;
let SELH='bran';try{const h=localStorage.getItem('odg-hero');if(HEROES[h])SELH=h}catch{}

/* ---------- ПРЕДМЕТЫ ---------- */
const sv=s=>`<svg viewBox="0 0 32 32" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const P_=(d,f)=>`<path d="${d}" fill="${f}"/>`,C_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const bootI=(a,b,x='')=>P_('M9 4h9v12l8 4q3 2 2 6H9z',a)+P_('M8 26h20v3H8z',b)+P_('M8 4h11v4H8z',b)+x;
const swordI=(a,b,g)=>P_('M26 3l3 3L14 22l-4-4z',a)+P_('M6 15l11 11-2 2L4 17z',g)+P_('M9 21l2 2-5 6-3-3z',b);
const I={}; // id -> предмет
const add=(id,name,tier,cost,st,from,text,act)=>I[id]={id,name,tier,cost,st,from:from||[],text:text||'',act};
add('salve','Heilsalbe',0,30,{},0,'Stellt sofort 45 Leben wieder her. Belegt keinen Platz in der Tasche. Kann nicht gekauft werden, solange im Raum gekämpft wird.');
add('boots','Boots of Speed',1,50,{ms:.1});
add('blades','Blades of Attack',1,45,{dmg:4});
add('gloves','Gloves of Haste',1,45,{as:.14});
add('ring','Ring of Health',1,45,{rg:.5});
add('chain','Chainmail',1,50,{ar:3});
add('belt','Vitality Belt',1,60,{hp:25});
add('mask','Morbid Mask',1,70,{ls:.05});
add('energy','Energy Booster',1,60,{mp:75});
add('sobi','Sage\'s Mask',1,45,{mr:1});
add('ogre','Ogre Axe',1,90,{hp:20,dmg:4});
add('clay','Claymore',1,90,{dmg:8});
add('phase','Phase Boots',2,130,{ms:.16,dmg:6},['boots','blades'],'Die Ausweichrolle lädt 30 % schneller auf und verletzt Gegner auf dem Weg.');
add('treads','Power Treads',2,180,{ms:.12,as:.22,hp:25},['boots','gloves','belt']);
add('vang','Vanguard',2,150,{hp:35,rg:.8},['ring','belt'],'50 % Chance, 5 Schaden zu blocken.');
add('yasha','Yasha',2,150,{as:.2,ms:.08,dmg:4},['gloves','blades']);
add('sange','Sange',2,170,{hp:30,dmg:8},['ogre','blades'],'Heilung durch Treffer und Regeneration sind 25 % stärker.');
add('bmail','Blade Mail',2,190,{ar:5,dmg:6},['chain','clay'],'Wirft 60 % des Schadens auf den Angreifer zurück. Der Spezialschlag des Helden macht 1,5 Schaden mehr pro Rüstungspunkt.',{n:'Stacheln',cd:18,mc:30,t:'3,5 s: Du erleidest halben Schaden und wirfst 300 % zurück.'});
add('crys','Crystalys',2,200,{dmg:11},['blades','clay'],'18 % Chance auf kritischen Treffer ×1,6. Ein Krit stellt 3 Leben wieder her.');
add('mael','Maelstrom',2,210,{dmg:9,as:.1},['gloves','clay'],'20 % Chance auf Kettenblitz: 12 Schaden, bis zu 3 Ziele.');
add('arcane','Arcane Boots',2,150,{ms:.12,mp:75,mr:.5},['boots','energy'],'',{n:'Auffüllen',cd:35,mc:0,t:'stellt sofort 70 Mana wieder her.'});
add('soul','Soul Ring',2,140,{mr:1.5,hp:20},['sobi','ring'],'Kills stellen 4 zusätzliches Mana wieder her.');
add('basher','Skull Basher',2,200,{dmg:12,hp:20},['clay','belt'],'12 % Chance, einen Gegner 0,9 s zu betäuben. Bosse werden stattdessen stark verlangsamt.');
add('blink','Blink Dagger',2,200,{},0,'',{n:'Sprung',cd:9,mc:20,t:'teleportiert sofort nach vorn, der nächste Schlag macht doppelten Schaden.'});
add('abyssal','Abyssal Blade',3,470,{dmg:24,hp:60,rg:.8},['basher','vang'],'22 % Chance, einen Gegner 1,2 s zu betäuben (Bosse werden verlangsamt). 50 % Chance, 5 Schaden zu blocken.');
add('armlet','Armlet of Mordiggian',2,200,{dmg:9,as:.15,ar:4,rg:.8},['chain','gloves','blades'],'',{n:'Unheilige Stärke',cd:14,mc:15,t:'8 s: +14 Schaden und +20 % Angriffstempo, aber das Leben schwindet um 2 % pro Sekunde (nicht unter 10 %).'});
add('halberd','Heaven\'s Halberd',3,430,{hp:30,dmg:12,ev:.15},['sange','chain'],'',{n:'Entwaffnen',cd:18,mc:35,t:'der nächste Gegner kann 3 s nicht angreifen. Bosse werden stattdessen stark verlangsamt.'});
add('deso','Desolator',3,370,{dmg:20},['clay','blades','blades'],'Treffer zersetzen Rüstung: Das Ziel erleidet 4 s lang 22 % mehr Schaden.');
add('sy','Sange and Yasha',3,380,{dmg:16,hp:45,as:.3,ms:.14},['sange','yasha'],'Heilung durch Treffer und Regeneration sind 25 % stärker.');
add('bkb','BKB',3,380,{hp:35,dmg:12},['ogre','clay'],'',{n:'Immunität',cd:30,mc:50,t:'4,5 s schaden Geschosse und Explosionen nicht. Jede Nutzung ist 0,5 s kürzer (min. 2,5), wird auf neuer Stufe zurückgesetzt.'});
add('bfury','Battle Fury',3,410,{dmg:15,rg:1},['ring','clay','blades'],'Nahkampf: Schläge reichen 25 % weiter und breiter. Alle: Der Spezialschlag des Helden kommt 1 Schlag früher.');
add('ac','Assault Cuirass',3,460,{ar:9,as:.3},['chain','chain','gloves'],'Gegner in der Nähe erleiden 12 % mehr Schaden.');
add('mjol','Mjollnir',3,500,{dmg:15,as:.4},['mael','gloves','gloves'],'25 % Chance auf Kettenblitz: 28 Schaden, bis zu 6 Ziele.');
add('daed','Daedalus',3,500,{dmg:26},['crys','clay'],'25 % Chance auf kritischen Treffer ×2,2. Ein Krit stellt 5 Leben wieder her.');
add('heart','Heart of Tarrasque',3,510,{hp:95},['vang','ogre'],'Stellt 1 % Leben pro Sekunde wieder her. Der Spezialschlag des Helden macht zusätzlich 8 % deines maximalen Lebens.');
add('rad','Radiance',3,520,{dmg:20},['clay','clay'],'Verbrennt Gegner in der Nähe: 24 Schaden pro Sekunde. Ihre Angriffe verfehlen in 10 % der Fälle.');
add('fly','Butterfly',3,530,{dmg:15,as:.35,ev:.22},['yasha','clay']);
add('shiva','Shiva\'s Guard',3,480,{ar:10,mp:75},['chain','chain','energy'],'',{n:'Arktische Welle',cd:24,mc:45,t:'eine Kältewelle um dich herum: Schaden und 40 % Verlangsamung für 3 s.'});
add('aghs','Aghanim\'s Scepter',3,420,{hp:30,mp:75,dmg:8},['ogre','energy','blades'],'Verbessert die Ultimate: Bran — +3 Omnislash-Schläge, Mira — +8 % Krit-Chance, Grox — die Explosion nach Befallen ist 150 % stärker, Gurt — Zerstückeln dauert 4,5 s und heilt doppelt so stark.');
add('sat','Satanic',3,530,{hp:45,dmg:13,ls:.1},['mask','ogre','clay'],'',{n:'Blutdurst',cd:32,mc:40,t:'5 s: Treffer heilen um 40 % des Schadens ohne Obergrenze.'});
const IC={
armlet:P_('M6 10h20v12H6z','#8a2030')+P_('M6 13h20M6 19h20','none')+C_(16,16,4,'#ff5a4a')+P_('M10 6l2 4M22 6l-2 4','none'),
halberd:P_('M14 10h4v21h-4z','#a8693c')+P_('M16 1l9 7-9 6-9-6z','#e7ecee')+P_('M18 9q9-2 10 7-6-3-10-2z','#ef6a5a'),
basher:P_('M14 17l3 3L6 31l-4-4z','#6d3f26')+P_('M12 4h14l4 5v8l-4 5H12z','#9aa7ad')+C_(20,13,3,'#e23a3f'),
abyssal:P_('M27 2l3 3-14 19-6-6z','#4b2a5e')+P_('M24 3l-2 7 7 1','#b99cff')+P_('M6 14l12 12-3 3L3 17z','#9aa7ad')+P_('M8 21l3 3-5 6-4-4z','#1b1216'),
salve:P_('M9 12h14l3 15H6z','#6fbf5a')+P_('M11 6h10v6H11z','#f6e8cd')+P_('M16 16v8M12 20h8','none'),
boots:bootI('#a8693c','#6d3f26'),phase:bootI('#7d8aa0','#e23a3f',P_('M2 12h5M1 17h6M2 22h5','none')),treads:bootI('#d09a3a','#8a2f2c',C_(14,14,3,'#e23a3f')),
blades:P_('M5 27Q4 12 13 4q0 12-4 23z','#d8dde0')+P_('M17 27Q16 12 26 4q0 13-5 23z','#d8dde0')+P_('M3 25h21v4H3z','#a8693c'),
gloves:P_('M8 28V14l-4-4 3-3 5 4V4h3v7h2V3h3v8h2V5h3v13l-3 10z','#4fa3a8')+P_('M7 24h16v5H7z','#2f6166'),
ring:`<circle cx="16" cy="19" r="8" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="16" cy="19" r="8" fill="none" stroke="#f5bb3a" stroke-width="3.6"/>`+P_('M11 8l5-5 5 5-5 5z','#e23a3f'),
chain:P_('M7 5l5 2q4 3 8 0l5-2 4 8-4 2v13H7V15l-4-2z','#9aa7ad')+P_('M7 17h18M7 22h18M12 12v15M20 12v15','none'),
belt:P_('M2 12h28v9H2z','#a8693c')+P_('M10 9h12v15H10z','#f5bb3a')+C_(16,16.5,3.5,'#e23a3f'),
energy:C_(16,16,11,'#3d7fe0')+C_(13,12,4,'#bfe0ff')+`<circle cx="16" cy="16" r="14" fill="none" stroke="#6fb7ff" stroke-width="2"/>`,
sobi:P_('M6 5h20v12q-3 11-10 12Q9 28 6 17z','#6fb7ff')+P_('M9 12l5 2-1 4-4-1zM23 12l-5 2 1 4 4-1z','#1b3a6a')+P_('M12 23h8','none'),
arcane:bootI('#3d6fc0','#1b3a6a',P_('M17 2l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z','#bfe0ff')),
soul:`<circle cx="16" cy="19" r="8" fill="none" stroke="#1b1216" stroke-width="7"/><circle cx="16" cy="19" r="8" fill="none" stroke="#6fb7ff" stroke-width="3.6"/>`+P_('M16 3q6 5 0 11-6-6 0-11z','#bfe0ff'),
mask:P_('M6 5h20v12q-3 11-10 12Q9 28 6 17z','#f6e8cd')+P_('M9 12l5 2-1 4-4-1zM23 12l-5 2 1 4 4-1z','#e23a3f')+P_('M12 23l2-2 2 2 2-2 2 2','none'),
ogre:P_('M4 29l-2-3L14 13l4 4z','#6d3f26')+P_('M12 13Q14 3 23 3q8 2 6 10-2 7-11 6z','#a8693c')+C_(20,9,1.6,'#f6e8cd')+C_(25,11,1.6,'#f6e8cd')+C_(19,15,1.6,'#f6e8cd'),
clay:swordI('#d8dde0','#6d3f26','#f5bb3a'),
vang:P_('M16 2l12 4v10q-2 9-12 14Q6 25 4 16V6z','#a33038')+P_('M16 7v17M9 13h14','none')+C_(16,13,4,'#f5bb3a'),
yasha:P_('M27 3Q30 16 13 24l-4-4Q22 14 27 3z','#7fd08a')+P_('M11 18l4 5-8 6-4-5z','#6d3f26'),
sange:P_('M27 3Q30 16 13 24l-4-4Q22 14 27 3z','#ef6a5a')+P_('M11 18l4 5-8 6-4-5z','#6d3f26'),
sy:P_('M28 4Q28 18 11 25l-3-4Q20 14 28 4z','#ef6a5a')+P_('M4 4Q4 18 21 25l3-4Q12 14 4 4z','#7fd08a')+P_('M8 23l3 3-4 4-3-3zM24 23l-3 3 4 4 3-3z','#6d3f26'),
bmail:P_('M8 7l5 2q3 2 6 0l5-2 2 6-2 2v13H8V15l-2-2z','#7d8aa0')+P_('M8 7L3 2l1 9zM24 7l5-5-1 9zM8 17l-6 3 6 3zM24 17l6 3-6 3z','#e7ecee')+P_('M16 13v12','none'),
crys:swordI('#9be0ee','#2f6166','#4fa3a8'),
daed:P_('M27 2l3 3-13 17-6-6z','#ffd0c4')+P_('M22 4l-1 6 7 1','#ff8b6b')+P_('M6 14l12 12-3 3L3 17z','#e23a3f')+P_('M8 21l3 3-5 6-4-4z','#6d3f26'),
mael:P_('M14 17l3 3L7 31l-4-4z','#6d3f26')+P_('M11 8l8-6 11 12-7 7z','#8aa0c8')+P_('M20 6l-4 7 6 0-4 7','none'),
mjol:P_('M14 18l3 3L7 31l-4-4z','#a8693c')+P_('M9 8l9-7 13 14-8 8z','#e7ecee')+`<path d="M21 4l-6 8h7l-5 8" fill="none" stroke="#2aa7d8" stroke-width="3"/>`,
blink:P_('M16 1l5 8-3 12h-4L11 9z','#8fe3e8')+P_('M9 20h14v4H9z','#f5bb3a')+P_('M14 24h4v7h-4z','#2f6166'),
deso:P_('M26 3l3 3-2 5-2 0-1 4-3 0-7 8-4-4z','#d8443f')+P_('M6 15l11 11-2 2L4 17z','#4b1d23')+P_('M9 21l2 2-5 6-3-3z','#1b1216'),
bkb:P_('M13 16h6v14h-6z','#a8693c')+P_('M7 3h18l4 5v5l-4 5H7l-4-5V8z','#f5bb3a')+P_('M11 6h10v9H11z','#ffe9a8'),
bfury:P_('M14 8h4v23h-4z','#6d3f26')+P_('M14 5Q4 1 2 12q1 8 12 5zM18 5q10-4 12 7-1 8-12 5z','#d8dde0')+C_(16,11,3.6,'#e23a3f'),
ac:P_('M7 6l5 2q4 3 8 0l5-2 5 7-5 3-1 12q-8 3-16 0L7 16l-5-3z','#4fa3a8')+P_('M16 13l5 4-5 7-5-7z','#f5bb3a'),
heart:P_('M16 29Q1 19 3 10 6 2 13 5l3 4 3-4q7-3 10 5 2 9-13 19z','#e23a3f')+P_('M9 10q1-2 3-2','none')+P_('M16 9l-2 6 4 3-3 6','none'),
rad:P_('M16 1l3 6 7-3-3 7 8 4-8 3 4 7-7-2-3 7-4-7-7 3 3-7-8-4 8-3-4-7 7 3z','#f5bb3a')+C_(16,15,6,'#fff3c4'),
fly:P_('M16 14Q8 1 3 6q-3 8 10 11Q3 20 7 27q6 2 9-9z','#7fd08a')+P_('M16 14q8-13 13-8 3 8-10 11 10 3 6 10-6 2-9-9z','#57b777')+P_('M15 9h2v17h-2z','#f6e8cd'),
shiva:C_(16,16,13,'#2a5a8a')+P_('M16 3l3 8 8-3-5 7 7 4-9 1 1 9-5-7-5 7 1-9-9-1 7-4-5-7 8 3z','#bfe8ff')+C_(16,16,3.5,'#fff'),
aghs:P_('M14 30l2-18 2 18z','#c9a24a')+P_('M10 10l6-8 6 8-6 6z','#5fb7ff')+C_(16,9,2.5,'#e8f6ff')+P_('M9 12h14l-2 3H11z','#f5bb3a'),
sat:P_('M5 3l6 5h10l6-5-1 12q-2 11-10 15Q8 26 6 15z','#8a2030')+P_('M9 13l5 2-1 3-4-1zM23 13l-5 2 1 3 4-1z','#f5bb3a')+P_('M12 22h8l-2 4-2-3-2 3z','#f6e8cd')};
const icon=id=>sv(IC[id]);
const HB={bran:{thunder:['Donnerwirbel','Mehr Schläge — mehr Wirbel und Blitze.',['treads','mael','yasha','bfury','mjol','fly']],exec:['Henker','Ein Schlag, eine Leiche: Krits und Rüstungsbruch.',['phase','blink','crys','deso','daed','sat']],rock:['Lebender Fels','Der Wirbel wächst mit Leben und Rüstung.',['vang','bmail','heart','ac','rad','bkb']]},
 mira:{blood:['Blutiger Tanz','Ausweichen und Krits: Mira ist schwer zu treffen und tödlich.',['phase','yasha','crys','fly','daed','sat']],stun:['Betäuber','Jeder Schlag kann betäuben, und schnelle Schläge machen es dauerhaft.',['treads','basher','gloves','abyssal','deso','bkb']],storm:['Dolchsturm','Viele Schläge pro Sekunde und Blitze von jedem.',['treads','mael','yasha','mjol','sy','fly']]},
 gurt:{meat:['Fleischberg','Leben sammelt sich durch Kills: Herz und Fleischhaufen machen Gurt fast unsterblich.',['phase','vang','heart','shiva','aghs','bkb']],hook:['Hakenjäger','Heranziehen und zerstückeln: Blink und Schaden für schnelle Kills.',['treads','blink','aghs','basher','bkb','abyssal']],plague:['Seuchenträger','Fäulnis, Radiance und Rüstung: steht in der Menge und schmilzt alle um sich herum.',['vang','rad','shiva','ac','heart','halberd']]},
 grox:{glut:['Unersättlich','Lebensraub und Leben: Grox stirbt nicht, solange er kaut.',['phase','armlet','sat','sy','heart','bkb']],stun:['Schlächter','Schnelle Schläge mit Betäubung und Rüstungsbruch.',['treads','armlet','basher','abyssal','deso','sat']],tank:['Verschlinger','Radiance und Hellebarde: steht in der Menge und entwaffnet die Gefährlichsten.',['yasha','armlet','rad','sy','halberd','sat']]}};
const BLD=()=>({all:['Alle'],...HB[G.hero]});
const BOOTS=['boots','phase','treads','arcane'];
/* ---------- НАВЫКИ ГЕРОЯ (по мотивам Джаггернаута) ---------- */
const SK={
 fury:{n:'Klingensturm',key:'Q',slot:'sk',mc:[0,35,40,45],t:'Bran wirbelt mit dem Schwert, schneidet alle um sich herum und ist unverwundbar. Normale Schwertschläge sind währenddessen nicht möglich.',cd:[0,16,14,12],r:['3 s, 160 % Schaden pro Sekunde, Abklingzeit 16 s','3,5 s, 220 % Schaden pro Sekunde, Abklingzeit 14 s','4 s, 280 % Schaden pro Sekunde, Abklingzeit 12 s'],i:C_(16,16,13,'#ffb35c')+`<path d="M16 3a13 13 0 0 1 13 13M16 29A13 13 0 0 1 3 16M29 16a13 13 0 0 1-6 11M3 16A13 13 0 0 1 9 5" fill="none" stroke="#fff3c4" stroke-width="3"/>`+P_('M10 22L22 10l2 2-12 12z','#e7ecee')},
 ward:{n:'Heiltotem',key:'F',slot:'sk2',mc:[0,40,40,40],t:'Das Totem folgt Bran und heilt ihn, solange er in der Nähe bleibt.',cd:[0,24,21,18],r:['2 % Leben pro Sekunde für 8 s, Abklingzeit 24 s','3 % pro Sekunde für 8 s, Abklingzeit 21 s','4 % pro Sekunde für 8 s, Abklingzeit 18 s'],i:P_('M12 12h8v17h-8z','#a8693c')+C_(16,9,7,'#7fd08a')+`<path d="M16 5v8M12 9h8" stroke="#fff" stroke-width="2.6"/>`},
 dance:{n:'Klingentanz',t:'Passive Krit-Chance ×1,8. Stapelt mit Crystalys und Daedalus.',r:['+12 % Krit-Chance','+18 % Krit-Chance','+24 % Krit-Chance'],i:P_('M4 26L24 4l3 2L7 29z','#e7ecee')+P_('M28 26L8 4 5 6l20 23z','#ffd0c4')+C_(16,16,3,'#e23a3f')},
 omni:{n:'Omnislash',key:'R',ult:1,slot:'sk3',mc:[0,90,110],t:'Ultimate. Eine Serie blitzschneller Schläge gegen Gegner in der Nähe, Bran ist unverwundbar.',cd:[0,50,40],r:['5 Schläge mit 160 % Schaden, Abklingzeit 50 s','8 Schläge mit 160 % Schaden, Abklingzeit 40 s'],i:C_(16,16,14,'#6a4fa0')+`<path d="M6 10l20 3M5 18l22-1M8 25l17-5" stroke="#fffaf0" stroke-width="3"/>`}};
Object.assign(SK,{
 rage:{n:'Raserei',key:'Q',slot:'sk',mc:[0,40,45,50],cd:[0,16,14,12],t:'Grox gerät in Raserei: erleidet 20 % weniger Schaden und schlägt deutlich schneller zu.',r:['3 s, +40 % Angriffstempo','3,5 s, +50 % Angriffstempo','4 s, +60 % Angriffstempo'],i:C_(16,17,13,'#c0392b')+P_('M9 24q-3-9 3-13 0 5 3 5 1-6 6-9q-1 5 3 7 1-4 4-4 1 8-3 14z','#ff9d4a')+P_('M11 15l4 2M21 15l-4 2','none')},
 wounds:{n:'Offene Wunden',key:'F',slot:'sk2',mc:[0,35,35,35],cd:[0,16,14,12],t:'Grox zerreißt den nächsten Gegner: Er ist 4 s stark verlangsamt, und jeder Schlag von Grox gegen ihn heilt Grox.',r:['50 % Verlangsamung, heilt 10 % des Schadens','55 % Verlangsamung, heilt 15 % des Schadens','60 % Verlangsamung, heilt 20 % des Schadens'],i:C_(16,16,13,'#4b1d23')+`<path d="M9 8l6 16M14 6l6 18M19 7l5 14" stroke="#ff5a4a" stroke-width="2.8"/>`},
 feast:{n:'Festmahl',t:'Passiv. Jeder Schlag beißt einen Teil des aktuellen Lebens des Gegners ab, und Grox frisst ihn.',r:['+1 % des aktuellen Gegnerlebens, heilt um ein Drittel davon','+1,5 % des aktuellen Gegnerlebens','+2 % des aktuellen Gegnerlebens'],i:P_('M4 12q12-10 24 0l-3 4H7z','#f6e8cd')+P_('M4 20q12 10 24 0l-3-4H7z','#f6e8cd')+P_('M8 12l2 4 2-4 2 4 2-4 2 4 2-4 2 4 2-4','none')+C_(16,16,2.5,'#c0392b')},
 infest:{n:'Befallen',key:'R',ult:1,slot:'sk3',mc:[0,100,120],cd:[0,40,30],t:'Ultimate. Grox versteckt sich unverwundbar im nächsten Gegner und bricht nach 2,5 s heraus, wobei er alle in der Nähe verletzt.',r:['Explosion mit 400 % Schaden, heilt 25 % Leben','Explosion mit 600 % Schaden, heilt 35 % Leben'],i:C_(16,16,13,'#3f6b3a')+C_(16,16,7,'#7fd08a')+P_('M10 11l3 3M22 11l-3 3M12 21q4 3 8 0','none')},
 dagger:{n:'Erstickender Dolch',key:'Q',slot:'sk',mc:[0,25,25,25],cd:[0,8,7,6],t:'Wirft einen Dolch auf den nächsten Gegner: Schaden und starke Verlangsamung.',r:['60 % Schaden +20, 50 % Verlangsamung für 2 s','90 % Schaden +30, Verlangsamung für 2,5 s','120 % Schaden +40, Verlangsamung für 3 s'],i:P_('M4 28L22 10l3 3L7 31z','#6d3f26')+P_('M20 4l8 0 0 8-6-2-4-4z','#d8e6ff')+`<path d="M3 12h8M2 17h6M5 22h5" stroke="#b99cff" stroke-width="2.6"/>`},
 pstrike:{n:'Phantomstoß',key:'F',slot:'sk2',mc:[0,35,40,45],cd:[0,12,10,8],t:'Teleportiert sich sofort hinter einen Gegner und schlägt schneller zu.',r:['+50 % Angriffstempo für 3 s','+75 % Angriffstempo für 3,5 s','+100 % Angriffstempo für 4 s'],i:C_(10,18,6,'#b99cff80')+C_(22,14,7,'#b99cff')+P_('M9 18q6-10 13-4','none')+P_('M20 9l4 5-5 2','none')},
 blur:{n:'Verschwimmen',t:'Passiv. Mira flackert, und manche Angriffe gehen daneben. Die Ausweich-Obergrenze steigt auf 55 %.',r:['+15 % Ausweichen','+22 % Ausweichen','+30 % Ausweichen'],i:C_(13,16,9,'#4b2a5e80')+C_(19,16,9,'#8a5cff')+P_('M15 12h8M15 16h9M15 20h7','none')},
 hook:{n:'Fleischerhaken',key:'Q',slot:'sk',mc:[0,30,35,40],cd:[0,12,11,10],t:'Wirft einen Kettenhaken auf den nächsten Gegner. Der erste Getroffene wird verletzt und zu Gurt gezogen. Schwere Gegner und Bosse werden nur verletzt.',r:['150 % Schaden +30, Reichweite 480','200 % Schaden +50, Reichweite 540','250 % Schaden +70, Reichweite 600'],i:C_(16,16,13,'#5a6b4a')+'<path d="M8 6l9 9" stroke="#c9c9c9" stroke-width="3" stroke-dasharray="3 2"/>'+P_('M17 14q8-1 8 7t-8 6q-3-2-1-4 3 2 5 0t-1-6q-3 0-4 2z','#dfe6ea')},
 rot:{n:'Fäulnis',key:'F',slot:'sk2',tog:1,mc:[0,0,0,0],cd:[0,.5,.5,.5],t:'Schaltet eine Giftwolke um Gurt ein und aus: Sie verletzt und verlangsamt alle Gegner in der Nähe, raubt Gurt aber selbst 1,5 % Leben pro Sekunde (nicht unter 1) und schaltet seine passive Lebensregeneration ab. Kostet kein Mana.',r:['50 % Schaden pro Sekunde, 20 % Verlangsamung','80 % Schaden pro Sekunde, 27 % Verlangsamung','110 % Schaden pro Sekunde, 34 % Verlangsamung'],i:C_(16,17,13,'#3f5a1f')+C_(11,14,5,'#9fe05a')+C_(20,12,4,'#c6f07a')+C_(19,21,5,'#7fc046')},
 heap:{n:'Fleischhaufen',t:'Passiv. Jeder von Gurt getötete Gegner erhöht dauerhaft sein Leben, und Gurt erleidet weniger Schaden.',r:['+0,5 Leben pro Kill (+8 pro Held), −8 % erlittener Schaden','+0,75 (+12 pro Held), −12 % erlittener Schaden','+1 (+16 pro Held), −16 % erlittener Schaden'],i:C_(16,17,13,'#c8a08a')+'<path d="M16 6v22M12 10h8M12 16h8M12 22h8" stroke="#5a2a2d" stroke-width="2.2"/>'},
 dism:{n:'Zerstückeln',key:'R',ult:1,slot:'sk3',mc:[0,100,120],cd:[0,30,24],t:'Ultimate. Gurt packt den nächsten Gegner und zerlegt ihn 3 Sekunden lang: Er kann sich nicht bewegen oder angreifen, und Gurt heilt sich durch den verursachten Schaden.',r:['200 % Schaden pro Sekunde, heilt 60 % des Schadens','300 % Schaden pro Sekunde, heilt 75 % des Schadens'],i:C_(16,16,14,'#5a1a20')+P_('M7 9h13l-2 9H7z','#dfe6ea')+P_('M19 10l7-2v4z','#6d3f26')+C_(20,23,4,'#ff5a4a')+C_(12,25,2.5,'#ff5a4a')},
 coup:{n:'Gnadenstoß',ult:1,t:'Passive Ultimate. Seltene, aber verheerende kritische Treffer.',r:['+15 % Krit-Chance, Krit ×3','+20 % Krit-Chance, Krit ×3,5'],i:C_(16,16,14,'#8a2030')+P_('M8 26L24 6l3 2L11 28z','#f6e8cd')+P_('M6 9l20 14','none')}});
let SKO=HEROES.bran.sk,SKB={};const MAXL=11,need=l=>220+120*(l-1);
function setHero(){SKO=HEROES[G.hero].sk;SKB=Object.fromEntries(SKO.filter(k=>SK[k].slot).map(k=>[k,SK[k].slot]));G.sk=Object.assign(Object.fromEntries(SKO.map(k=>[k,0])),G.sk)}
const slotSk=sl=>SKO.find(k=>SK[k].slot===sl);
const req=(k,n)=>SK[k].ult?[6,10][n]:2*n+1,maxR=k=>SK[k].r.length;
const pts=()=>Math.min(G.lvl,MAXL)-SKO.reduce((a,k)=>a+G.sk[k],0);
const skWhy=k=>G.sk[k]>=maxR(k)?'Vollständig erlernt':pts()<1?'Keine Fertigkeitspunkte':G.lvl<req(k,G.sk[k])?`Benötigt Stufe ${req(k,G.sk[k])}`:'';

const TAL={bran:[['Langer Wirbel','Klingensturm dauert 1,5 s länger'],['Klingenorkan','Omnislash trifft 3-mal öfter']],mira:[['Schattendolch','Erstickender Dolch: −3 s Abklingzeit und +50 % Schaden'],['Tödliche Präzision','+10 % Krit-Chance']],grox:[['Unstillbare Raserei','Raserei: weitere +25 % Angriffstempo'],['Tiefe Wunden','Offene Wunden: −5 s Abklingzeit']],gurt:[['Lange Kette','Fleischerhaken: +150 Reichweite und −3 s Abklingzeit'],['Pestgestank','Fäulnis: +60 % Schaden und größere Wolke']]};
const tl=(hh,i)=>G.hero===hh&&G.tal===i,talCd=k=>k==='dagger'&&tl('mira',1)?3:k==='wounds'&&tl('grox',2)?5:k==='hook'&&tl('gurt',1)?3:0;
const talUp=()=>G.lvl>=10&&!G.tal&&TAL[G.hero]?1:0;
function pickTal(i){if(G.lvl<10||G.tal||!TAL[G.hero])return false;G.tal=i;calc();sfx('clear');save();return true}
function learn(k){if(skWhy(k))return false;G.sk[k]++;calc();sfx('act');save();return true}
function gainXp(v){if(G.lvl>=MAXL)return;if(G.meta)v*=1+.1*(G.meta.xp||0);G.xp+=v;while(G.lvl<MAXL&&G.xp>=need(G.lvl)){G.xp-=need(G.lvl);G.lvl++;if(!sim){pop(P.x,P.y-56,'Stufe '+G.lvl+'!','#b99cff',true);puff(P.x,P.y,'#b99cff',16,160);sfx('clear')}}if(G.lvl>=MAXL)G.xp=0}

/* ---------- ЭТАПЫ ---------- */
const BIO=[
{n:'Vergessene Katakomben',f:'#4b7a72',f2:'#43706a',l:'#39625d',w:'#24474a',wt:'#1a3438',face:'#63928a',o:'#8fb3a4',od:'#5d8479',gl:'#ffd27a',en:['slime','slime','archer','bomber'],boss:'Schleimkönig',p:['slam','ring','summon'],m:'slime',c:'#7ccf5c'},
{n:'Pilzgrotte',f:'#8c5560',f2:'#814d59',l:'#70414d',w:'#4d2836',wt:'#351a27',face:'#a96a6e',o:'#e8825c',od:'#f3dfc0',gl:'#ffb08a',en:['slime','archer','bomber','shaman','boar'],boss:'Pilzmatrone',p:['spiral','zones','fan','summon'],m:'bomber',c:'#e8604f'},
{n:'Eishallen',f:'#7fa9b5',f2:'#759fac',l:'#648c9a',w:'#375868',wt:'#233d4b',face:'#a5cbd3',o:'#d7eef0',od:'#8fbac6',gl:'#d8fbff',en:['archer','boar','shaman','totem','slime'],boss:'Eiswächter',p:['charge','fan','ring','zones'],m:'archer',c:'#bfe9f2'},
{n:'Abgrundschmiede',f:'#6b3a30',f2:'#61332a',l:'#4d2721',w:'#33191a',wt:'#210f12',face:'#8a4a38',o:'#55444a',od:'#ff8a3c',gl:'#ff9d4a',en:['boar','shaman','totem','bomber','archer'],boss:'Herr der Esse',p:['slam','spiral','charge','zones','summon'],m:'boar',c:'#b5443a'}];
const EN={ // hp, радиус, скорость, урон, вес
eh:[0,16,0,0,4],slime:[26,17,62,9,1],archer:[22,15,70,9,1.2],bomber:[15,14,112,16,.9],boar:[46,20,58,13,1.7],shaman:[34,16,48,9,1.6],totem:[52,19,0,9,1.7]};
const mulHP=s=>s<4?[1,1.9,3.3,5.8][s]:5.8*Math.pow(1.45,s-3),mulD=s=>s<4?[1,1.3,1.65,2.4][s]:2.4*Math.pow(1.2,s-3),mulG=s=>1+.3*s;
const bossHP=s=>s<4?[460,1250,2800,5800][s]:5800*Math.pow(1.5,s-3);

/* ---------- СОСТОЯНИЕ ---------- */
let PB=[],PZ=[],G=null,P=null,S=null,E=[],B=[],Z=[],FX=[],POP=[],COIN=[],waves=[],portal=0,mode='menu',fade=0,shake=0,stop=0,lock=false,clock=0;
let In={mx:0,my:0,atk:false,key:{},joy:null,mouse:null};const LIVE=In;
const has=id=>G.inv.includes(id);
function calc(){const h=HEROES[G.hero],w=WEAPONS[h.weapon],s={dmg:w.dmg,as:1,ms:1,hp:h.hp,rg:0,ar:1,ls:0,ev:0,rn:0};
 for(const id of G.inv)for(const k in I[id].st)s[k]+=I[id].st[k];
 if(P&&P.arm>0&&has('armlet')){s.dmg+=14;s.as+=.2}
 if(G.moba){s.hp+=h.hp+20*((G.lvl||1)-1);s.dmg+=2*((G.lvl||1)-1)}s.hp+=G.heap||0;if(G.hero==='gurt')s.rg+=1.5;
 s.as=Math.min(s.as,2.5);s.ls=Math.min(s.ls,.2);if(has('rad'))s.ev+=.1;s.ev=Math.min(s.ev,.35);if(has('heart'))s.rg+=s.hp*.01;
 s.hl=has('sange')||has('sy')?1.25:1;s.rg*=s.hl;s.cr=has('daed')?[.25,2.2,5]:has('crys')?[.18,1.6,3]:[0,1,0];
 s.ch=has('mjol')?[.25,28,6]:has('mael')?[.2,12,3]:null;s.rng=w.range*(has('bfury')&&!w.ranged?1.25:1)*(1+s.rn);s.arc=has('bfury')?1.7:w.arc;s.every=h.every-(has('bfury')?1:0);
 s.dcd=1.15*(has('phase')?.7:1);const k=G.sk||{};s.wm=1;s.wr=1;if(k.dance)s.cr=[Math.min(.5,s.cr[0]+[0,.12,.18,.24][k.dance]),Math.max(s.cr[1],1.8),s.cr[2]];if(k.coup)s.cr=[Math.min(.68,s.cr[0]+[0,.15,.2][k.coup]+(has('aghs')?.08:0)),Math.max(s.cr[1],[0,3,3.5][k.coup]),s.cr[2]];if(k.blur)s.ev=Math.min(.55,s.ev+[0,.15,.22,.3][k.blur]);s.mp=100+8*((G.lvl||1)-1);s.mr=1.2;for(const id of G.inv){s.mp+=I[id].st.mp||0;s.mr+=I[id].st.mr||0}const om=S?S.mp:s.mp;if(G.mp==null)G.mp=s.mp;else if(s.mp>om)G.mp+=s.mp-om;G.mp=Math.min(G.mp,s.mp);if(G.meta){s.hp*=1+.06*(G.meta.hp||0);s.dmg*=1+.05*(G.meta.dmg||0)}if(G.tal&&G.hero==='mira'&&G.tal===2)s.cr=[Math.min(.75,s.cr[0]+.1),s.cr[1],s.cr[2]];const old=S?S.hp:s.hp;S=s;if(s.hp>old)G.hp+=s.hp-old;G.hp=Math.min(G.hp,s.hp)}
function newSand(){G={v:1,sand:1,sEn:1,hero:SELH,stage:0,hp:100,gold:10000,inv:[],cds:{},bkbT:4.5,kills:0,earned:0,time:0,win:false,rooms:[],cur:0,lvl:MAXL,xp:0,sk:{}};setHero();S=null;calc();G.hp=S.hp;G.mp=S.mp;Wd=null;
 G.rooms=[{t:'sand',x:0,y:0,W:1000,H:560,o:[{x:240,y:170,r:24},{x:760,y:390,r:24}],d:{},ok:true,seen:true,took:true,sd:7}];enter(0,null);lock=true;say('Sandkasten')}
function newTut(){newSand();Object.assign(G,{tut:1,ts:0,sEn:0,lvl:1,xp:0,gold:0});S=null;calc();G.hp=S.hp;G.mp=S.mp;say('Tutorial')}
const TCMB={bran:()=>`„${SK.fury.n}“ macht Bran unverwundbar, und der Gegenstand „${I.mjol.name}“ fügt jedem Schlag Kettenblitze hinzu — zusammen mähen sie Horden nieder. Gegen einen Boss helfen der Gegenstand „${I.bkb.name}“ und die Ultimate „${SK.omni.n}“.`,
 mira:()=>`„${SK.pstrike.n}“ überbrückt sofort die Distanz, und „${SK.coup.n}“ sorgt für starke Krits. Mit dem Gegenstand „${I.daed.name}“ werden Krits riesig, und der Gegenstand „${I.basher.name}“ betäubt das Ziel, damit es nicht flieht.`,
 gurt:()=>`„${SK.hook.n}“ zieht den Gegner heran, und „${SK.dism.n}“ lässt ihn nicht entkommen. Der Gegenstand „${I.blink.name}“ erlaubt Würfe aus nächster Nähe, und „${I.heart.name}“ zusammen mit „${SK.heap.n}“ macht jeden Kill zu mehr Überlebenskraft.`,
 grox:()=>`„${SK.feast.n}“ heilt Grox mit jedem Schlag, daher wird Angriffstempo vom Gegenstand „${I.armlet.name}“ sofort zu Überlebenskraft. „${SK.rage.n}“ verringert den Schaden, solange du mitten im Kampf bist.`};
const KB=matchMedia('(pointer:fine)').matches;
const TUT=[
 {h:'Bewegung',s:()=>KB?'Lauf durch den Raum (WASD)':'Lauf mit dem Joystick durch den Raum',p:()=>KB?'Bewege dich mit <em>WASD</em> oder den Pfeiltasten. Lauf durch den Raum.':'Bewege dich mit dem <em>Joystick</em> auf der linken Bildschirmseite. Lauf durch den Raum.',go:()=>{G.tm=0},ok:dt=>(G.tm=(G.tm||0)+hyp(P.x-(G.tpx??P.x),P.y-(G.tpy??P.y)))>250},
 {h:'Ausweichrolle',s:()=>'Mach eine Ausweichrolle'+(KB?' (Leertaste)':''),p:()=>`Die Ausweichrolle ist ein schneller Sprint, bei dem dich Gegner nicht treffen. Drücke ${KB?'<em>Leertaste</em>':'die <em>Rollen-Taste</em> neben dem Angriff'}. Sie hat eine Abklingzeit.`,ok:()=>P.dash>0},
 {h:'Angriff',s:()=>'Besiege die Schleime',p:()=>`Greif mit ${KB?'die <em>linke Maustaste</em> oder <em>J</em>':'die <em>rote Taste</em>'} an. Dein Held zielt automatisch auf den nächsten Gegner. Jeder ${S.every}. Schlag ist besonders: „${HEROES[G.hero].passive}“. Besiege die Schleime.`,go:()=>{for(let i=0;i<3;i++)spawn('slime')},ok:()=>!E.some(e=>!e.dead&&e.hp>0)},
 {h:'Stufen und Fertigkeiten',arw:'lv',s:()=>'Tippe auf LVL UP! und lerne eine Fertigkeit',p:()=>`Gegner geben Erfahrung und Stufen. Jede Stufe bringt einen Fertigkeitspunkt. Wenn oben links im Stufenfeld <em>LVL UP!</em> leuchtet, tippe darauf${KB?' (oder <em>K</em>)':''} und lerne deine erste Fertigkeit.`,ok:()=>Object.values(G.sk).some(v=>v>0)},
 {h:'Fertigkeiten und Mana',s:()=>'Setze eine Fertigkeit gegen Gegner ein',p:()=>`Fertigkeiten erscheinen als Tasten rechts. Die Zahl auf der Taste zeigt, wie viel <em>Mana</em> sie kostet (blaue Leiste). Setze eine Fertigkeit gegen Gegner ein.`,go:()=>{for(let i=0;i<4;i++)spawn(pick(['slime','boar']))},ok:()=>Object.keys(G.cds).some(k=>k[0]==='_'&&G.cds[k]>0)},
 {h:'Woher Mana kommt',s:()=>'Erledige die Gegner — Treffer laden Mana auf',p:()=>'Mana regeneriert langsam von selbst, füllt sich mit jedem Treffer und jedem Kill auf und auf einer neuen Stufe komplett. Je aktiver du kämpfst, desto öfter kannst du Fertigkeiten einsetzen. Erledige die übrigen Gegner.',ok:()=>!E.some(e=>!e.dead&&e.hp>0)},
 {h:'Laden',arw:'sbtn',s:()=>'Öffne den Laden und kauf einen Gegenstand',p:()=>`Hier sind 600 Münzen. Gegner lassen Münzen fallen. Öffne den Laden mit der <em>Münztaste</em> oben${KB?' (oder <em>E</em>)':''} und kauf einen beliebigen Gegenstand. Im Laden siehst du einen Beispiel-Build für deinen Helden.`,go:()=>{G.gold+=600},ok:()=>G.inv.length>0},
 {h:'Rezepte und aktive Gegenstände',p:()=>'Starke Gegenstände werden <em>aus einfachen gebaut</em>: Gekaufte Teile werden auf den Preis angerechnet. So wächst ein Build Schritt für Schritt — erst die Basis, dann das Upgrade. Manche Gegenstände kann man <em>aktivieren</em>: Ihre Tasten erscheinen über den Fertigkeiten und kosten ebenfalls Mana.',btn:'Verstanden'},
 {h:'Kombos',p:()=>`Die Stärke eines Builds liegt in der Kombination von Fertigkeiten und Gegenständen. Beispiel für „${HEROES[G.hero].name}“: ${TCMB[G.hero]()}`,btn:'Weiter'},
 {h:'Dein Build ist einzigartig',p:()=>'Es gibt kein richtiges Set. Von Horden umzingelt — nimm Flächenschaden. Gegen einen starken Boss — Überlebenskraft und Schutz vor Kontrolle. Du stirbst oft — Leben und Rüstung. Oder bau einfach, was dir gefällt. Der Laden hat <em>Richtungshinweise</em>, aber du entscheidest.',btn:'Ausprobieren'},
 {h:'Übung',s:()=>`Stell einen Build zusammen und besiege Gegner: ${Math.min(10,G.kills-G.tk)}/10`,p:()=>'Du bist jetzt Stufe 6 und hast 2500 Münzen. Lerne Fertigkeiten, stell deinen Build zusammen und besiege <em>10 Gegner</em>.',go:()=>{G.lvl=6;G.xp=0;G.gold+=2500;calc();G.mp=S.mp;G.tk=G.kills;G.sEn=1;G.tlim=1},ok:()=>G.kills-G.tk>=10},
 {h:'Tutorial abgeschlossen!',p:()=>'Jetzt kennst du die Grundlagen. Probier „Verliese“ oder kämpfe 3 gegen 3 in der „Arena“. Im Sandkasten kannst du jeden Build ohne Risiko testen.',fin:1,go:()=>{G.sEn=0;G.tlim=0}}];
const TEX={bran:['mael','fury'],mira:['crys','coup'],grox:['armlet','feast'],gurt:['vang','heap']};
function tutShop(){const[id,sk]=TEX[G.hero],it=I[id],up=Object.values(I).filter(i=>i.from.includes(id)),ch=k=>`<span>${icon(k)}${I[k].name}</span>`;
 const ef={bran:'Blitze treffen mehrere Gegner auf einmal, und der Wirbel „'+SK.fury.n+'“ schlägt viele Male hintereinander — jeder Schlag kann einen Blitz auslösen.',mira:'Der Krit des Gegenstands stapelt mit der Fertigkeit „'+SK.coup.n+'“: Je höher die Krit-Chance, desto öfter kommen riesige Treffer.',grox:'Die Fertigkeit „'+SK.feast.n+'“ heilt mit jedem Schlag, und der Gegenstand beschleunigt die Angriffe — also heilt Grox schneller.',gurt:'«'+SK.heap.n+'“ gibt Leben für Kills, und der Gegenstand noch mehr Leben und Regeneration. Je dicker Gurt ist, desto länger hält er in seiner eigenen Fäulnis aus.'}[G.hero];
 return`<div class="stut"><b>Beispiel-Build für „${HEROES[G.hero].name}“</b><div class="tree">${it.from.map(ch).join('+')}=<span class="big">${icon(id)}${it.name}</span>${up.length?'→'+`<span>${icon(up[0].id)}${up[0].name}</span>`:''}</div>Teile kann man einzeln kaufen — ihr Preis wird auf den Build angerechnet. ${up.length?`Später wird „${it.name}“ mit weiteren Teilen zu „${up[0].name}“. `:''}${ef} Kauf einen beliebigen Gegenstand, um fortzufahren.</div>`}
function tarw(){const T=G&&G.tut&&mode==='play'&&TUT[G.ts],el=$('tarw'),on=T&&T.arw&&!(T.arw==='lv'&&!pts());for(const k of['lv','sbtn'])$(k).classList.toggle('thl',!!on&&T.arw===k);if(!on){el.hidden=true;return}const t=$(T.arw),hd=$('hud');let x=t.offsetWidth/2,y=t.offsetHeight,n=t;while(n&&n!==hd){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}el.hidden=false;el.style.left=x+'px';el.style.top=(y+4)+'px'}
let tutO=false;
function tutUI(){if(sim)return;const T=TUT[G.ts],el=$('tut');el.hidden=false;const mini=!!T.s;el.classList.toggle('mini',mini);el.classList.toggle('open',mini&&tutO);el.classList.toggle('ok',!!T.fin);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');
 $('tutN').textContent=T.fin?'Fertig':`Schritt ${G.ts+1} von ${TUT.length-1}`+(mini?'':'');$('tutH').textContent=T.h;$('tutP').innerHTML=T.p();$('tutS').textContent=T.s?T.s():'';
 $('tutB').innerHTML=T.fin?'<button id="tM">Menü</button><button class="alt" id="tF">Freies Spiel</button>':T.btn?`<button id="tN">${T.btn}</button>`:'';const nb=$('tN');if(nb)nb.onclick=()=>tutNext();if(T.fin){$('tM').onclick=()=>{$('tut').hidden=true;menu()};$('tF').onclick=()=>{$('tut').hidden=true;G.tut=0;G.sEn=1;G.lvl=MAXL;G.gold+=10000;calc();$('sbar').hidden=false;sbL();hud.lk='';tarw()}}tarw()}
$('tutQ').onclick=e=>{e.stopPropagation();tutO=!tutO;$('tut').classList.toggle('open',tutO)};
function tutNext(){G.ts++;tutO=false;const T=TUT[G.ts];T.go&&T.go();hud.lk='';tutUI();sfx('buy')}
function tutStep(dt){const T=TUT[G.ts];if(T.ok&&T.ok(dt)){pop(P.x,P.y-60,'Super!','#8fe07a',true);tutNext()}G.tpx=P.x;G.tpy=P.y;if(!sim){if(T.s){const t=T.s();if($('tutS').textContent!==t)$('tutS').textContent=t}tarw()}}
function newRun(){G={v:1,hero:SELH,meta:{...META.up},stage:0,hp:100,gold:100+40*upL('gold'),inv:[],lvl:1,xp:0,sk:{},cds:{},bkbT:4.5,kills:0,earned:0,time:0,win:false,rooms:[],cur:0};setHero();S=null;calc();G.hp=S.hp;Wd=null;newStage(0)}
const DIR={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]},OPP={n:'s',e:'w',s:'n',w:'e'};

/* ---------- ЛОВУШКИ И РАЗРУШАЕМЫЕ ОБЪЕКТЫ ---------- */
function genProps(r){const L=[];if(G.moba||G.sand||G.tut||r.t==='start'||r.t==='shop')return L;const st=G.stage,W=r.W,H=r.H,T=44;
 const doors=[[W/2,34],[W/2,H-24],[26,H/2],[W-26,H/2],[W/2,H*.72]].concat(r.t==='chest'?[[W/2,H*.42]]:[]);
 const ok=(x,y,R,k)=>x>R+14&&x<W-R-14&&y>R+30&&y<H-R-14&&doors.every(d=>hyp(d[0]-x,d[1]-y)>R+(k==='cr'?80:62))&&r.o.every(o=>hyp(o.x-x,o.y-y)>o.r+R+(k==='cr'?30:10))&&L.every(p=>k==='sp'&&p.k==='sp'?hyp(p.x-x,p.y-y)>T-2:hyp(p.x-x,p.y-y)>p.r+R+(p.k===k?4:16));
 const add=(k,x,y)=>{const R=k==='sp'?T/2:17;if(!ok(x,y,R,k))return 0;L.push({k,x,y,r:R,hp:2,t:0,d:0});return 1};
 // ---- ящики: штабеля в углах и ряды вдоль стен
 const cr=()=>{const c=pick([[0,0],[1,0],[0,1],[1,1]]),sx=c[0]?-1:1,sy=c[1]?-1:1,x0=c[0]?W-46:46,y0=c[1]?H-44:62,n=ri(1,3),off=[[0,0],[38,0],[0,36],[38,36]];let m=0;for(let i=0;i<4&&m<n;i++)m+=add('cr',x0+sx*off[i][0],y0+sy*off[i][1]);return m};
 const crRow=()=>{const top=rnd(0,1)<.5,y=top?62:H-44,x0=rnd(0,1)<.5?W*.2:W*.62;let m=0;for(let i=0;i<3;i++)m+=add('cr',x0+i*38,y);return m};
 // ---- шипы: узоры
 const P1={
  line:()=>{const y=H*rnd(.42,.58),n=ri(3,5),x0=W/2-(n-1)*T/2;let m=0;for(let i=0;i<n;i++)m+=add('sp',x0+i*T,y);return m},
  col:()=>{const x=W*rnd(.4,.6),n=ri(2,4),y0=H/2-(n-1)*T/2;let m=0;for(let i=0;i<n;i++)m+=add('sp',x,y0+i*T);return m},
  ring:()=>{if(!r.o.length)return 0;const o=pick(r.o),d=o.r+T*.75;let m=0;for(let i=0;i<6;i++){const a=i/6*TAU;m+=add('sp',o.x+Math.cos(a)*d,o.y+Math.sin(a)*d)}return m},
  gap:()=>{if(r.o.length<2)return 0;const o=pick(r.o);let q=null,best=1e9;for(const p of r.o)if(p!==o){const d=hyp(p.x-o.x,p.y-o.y);if(d<best){best=d;q=p}}const n=Math.max(1,Math.floor((best-o.r-q.r-10)/T));let m=0;for(let i=0;i<n;i++){const k=(o.r+T/2+5+i*T)/best;m+=add('sp',o.x+(q.x-o.x)*k,o.y+(q.y-o.y)*k)}return m},
  check:()=>{const cx=W*pick([.3,.7]),cy=H*pick([.32,.68]);let m=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if((i+j+2)%2===0)m+=add('sp',cx+i*T,cy+j*T);return m},
  cross:()=>{const cx=W*rnd(.4,.6),cy=H*rnd(.42,.58);let m=add('sp',cx,cy);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])m+=add('sp',cx+dx*T,cy+dy*T);return m}};
 const pool=st<1?['line','col','ring']:st<2?['line','col','ring','gap']:st<3?['ring','gap','check','line','cross']:['check','cross','gap','ring','line'];
 let want=r.t==='boss'?(st<2?0:2+st):r.t==='chest'?(st<1?0:Math.min(2+st,6)):Math.min(3+st*3,18);let tries=0;
 while(want>0&&tries++<12){const m=P1[pick(pool)]();want-=m}
 let nc=r.t==='chest'?ri(3,4):r.t==='boss'?2:ri(1,2)+(st>1?1:0),t2=0;while(nc>0&&t2++<10)nc-=rnd(0,1)<.7?cr():crRow();
 // шипы срабатывают волной: сосед поднимается чуть позже
 const ph=rnd(0,3);for(const p of L)if(p.k==='sp')p.t=ph+(st>1?(p.x+p.y)/400:0);return L}
const PR=()=>room().pr||[];
const spUp=p=>p.t%3>2.1,spWarn=p=>p.t%3>1.5&&!spUp(p);
function propHurt(p,d){if(p.d||p.k==='sp')return;p.hp-=d;p.sq=.15;if(p.hp<=0)breakProp(p);else{sfx('hit');puff(p.x,p.y-8,'#c99a62',4,80)}}
function breakProp(p){if(p.d)return;p.d=1;const st=G.stage;
 if(p.k==='cr'){sfx('boom');puff(p.x,p.y-6,'#c99a62',12,170);puff(p.x,p.y-10,'#7a4a2a',6,120);const q=rnd(0,1);if(q<.38){dropGold(p.x,p.y,10+5*st);if(q<.12)dropGold(p.x+8,p.y,8+4*st)}else if(q<.48)COIN.push({x:p.x,y:p.y,vx:0,vy:60,h:12,t:0})}
 else if(p.k==='br'){const R=95;sfx('boom');shake=Math.max(shake,9);FX.push({k:'r',x:p.x,y:p.y,R,l:.35,m:.35});puff(p.x,p.y,'#ff8a3a',22,260);puff(p.x,p.y-10,'#ffd23f',10,160);
  for(const e of E)if(e.hp>0&&e.born<=0&&hyp(e.x-p.x,e.y-p.y)<R+e.r)dmgE(e,(S.dmg*1.6+45)*(1+.35*st),{c:'#ff8a3a',kb:300});
  const k0=CUR;for(const x of(G.coop?PL:[0])){if(x)setCtx(x);if(!P.dead&&hyp(P.x-p.x,P.y-p.y)<R+12)hurt(S.hp*.12,'p')}if(G.coop)setCtx(k0);
  for(const q of PR())if(!q.d&&q!==p&&hyp(q.x-p.x,q.y-p.y)<R+q.r){if(q.k==='br'){if(q.fz==null)q.fz=.18}else if(q.k==='cr')breakProp(q)}}}
const crateT=R=>{let b=null,m=R;for(const p of PR()){if(p.d||p.k!=='cr')continue;const d=hyp(p.x-P.x,p.y-P.y)-p.r;if(d<m){m=d;b=p}}return b};
const autoCrate=()=>!G.moba&&!G.sand&&P.cd<=0&&!target(260)&&!!crateT(S.rng*.85);
function propsMelee(R,arc,w){for(const p of PR()){if(p.d||p.k==='sp')continue;const q=hyp(p.x-P.x,p.y-P.y);if(q-p.r<R&&(w||q<p.r+10||angd(Math.atan2(p.y-P.y,p.x-P.x),P.f)<arc))propHurt(p,1)}}
function propsShot(b){for(const p of PR())if(!p.d&&p.k!=='sp'&&hyp(p.x-b.x,p.y-b.y)<p.r+6){propHurt(p,1);return true}return false}
function propsStep(dt){const L=PR();if(!L.length)return;for(const p of L){if(p.d)continue;p.sq=Math.max(0,(p.sq||0)-dt);if(p.fz!=null){p.fz-=dt;if(p.fz<=0){p.fz=null;breakProp(p)}continue}
  if(p.k!=='sp')continue;const was=spUp(p);p.t+=dt;const up=spUp(p);if(up&&!was)sfx('swing');if(!up)continue;
  for(const e of E)if(e.hp>0&&e.born<=0&&!(e.z>0)&&!e.heavy&&e.k!=='boss'&&hyp(e.x-p.x,e.y-p.y)<p.r+e.r*.4&&(e.spk||-9)<clock-.9){e.spk=clock;dmgE(e,e.mx*.12,{c:'#d8d0c0',kb:0})}
  const k0=CUR;for(const x of(G.coop?PL:[0])){if(x)setCtx(x);if(!P.dead&&hyp(P.x-p.x,P.y-p.y)<p.r+8&&(P.spk||-9)<clock-.9){P.spk=clock;hurt(S.hp*.07+4,'p')}}if(G.coop)setCtx(k0)}}
function propsSolid(e,rad){const L=room().pr;if(!L)return;for(const p of L){if(p.d||p.k==='sp')continue;const dx=e.x-p.x,dy=e.y-p.y,d=hyp(dx,dy)||1,m=p.r+rad*.8;if(d<m){e.x=p.x+dx/d*m;e.y=p.y+dy/d*m;e.bump=true}}}
function propD(c,p){const x=p.x,y=p.y,s=1-(p.sq||0)*.8,k=G.stage%4,dp=G.stage>=4,bb=bio();
 if(p.k==='sp'){const up=spUp(p),wn=spWarn(p),h=p.r-2,art=k===0&&ART.spb1&&ART.spu1;
  const base=['#4a4a48','#5a3440','#5f8796','#3a2a26'][k],rim=['#2e2e2c','#3a1f28','#3d5f6e','#1e1412'][k];
  if(art)c.drawImage(ART.spb1,x-25.6,y-30.4,51.2,51.2);else{rr(c,x-h,y-h*.62,h*2,h*1.24,k===2?3:5);c.fillStyle=base;c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();
  c.strokeStyle=rim;c.lineWidth=1.5;c.beginPath();if(k===3){for(let i=-1;i<=1;i++){c.moveTo(x+i*h*.6,y-h*.5);c.lineTo(x+i*h*.6,y+h*.5)}c.moveTo(x-h*.9,y);c.lineTo(x+h*.9,y)}else{c.moveTo(x-h*.9,y-h*.1);c.lineTo(x+h*.9,y-h*.1)}c.stroke()}
  if(wn){c.globalAlpha=.35+.3*Math.sin(clock*30);rr(c,x-h,y-h*.62,h*2,h*1.24,5);c.fillStyle=k===2?'#d8fbff':'#ff5a3a';c.fill();c.globalAlpha=1}
  if(k===3&&up){c.globalAlpha=.4;el(c,x,y,h*1.3,h*.9);c.fillStyle='#ff7a2a';c.fill();c.globalAlpha=1}
  if(art&&up)c.drawImage(ART.spu1,x-25.6,y-30.4,51.2,51.2);
  const pts=k===0?[[-.5,-.2],[.5,-.2],[0,.25]]:k===1?[[-.55,-.25],[0,-.3],[.55,-.25],[-.3,.25],[.3,.25]]:[[-.6,-.25],[-.2,-.28],[.2,-.28],[.6,-.25],[-.4,.25],[0,.22],[.4,.25]];
  for(const[u,v]of pts){const sx=x+u*h*1.4,sy=y+v*h*1.3+2;
   if(!up){el(c,sx,sy,3,2);c.fillStyle=wn?(k===2?'#d8fbff':'#ff6a3a'):INK;c.fill();continue}
   if(art)continue;
   if(k===0){pa(c,[sx-4,sy+2,sx-1,sy-14,sx+1,sy-14,sx+4,sy+2]);ol(c,'#e9dcc0',1.5);el(c,sx,sy-14,2.5,2.5);c.fillStyle='#e9dcc0';c.fill()}
   else if(k===1){c.beginPath();c.moveTo(sx-5,sy+2);c.quadraticCurveTo(sx-6,sy-8,sx+2,sy-16);c.quadraticCurveTo(sx,sy-6,sx+5,sy+2);c.closePath();ol(c,'#6a8a3a',1.5);el(c,sx+1,sy-15,1.6,1.6);c.fillStyle='#ff6a8a';c.fill()}
   else if(k===2){pa(c,[sx-5,sy+2,sx-2,sy-10,sx,sy-19,sx+2,sy-10,sx+5,sy+2]);ol(c,'#d8f4ff',1.5);c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(sx-1,sy-3);c.lineTo(sx,sy-16);c.stroke()}
   else{pa(c,[sx-4,sy+2,sx,sy-18,sx+4,sy+2]);ol(c,'#8a8088',1.5);pa(c,[sx-1.5,sy-8,sx,sy-18,sx+1.5,sy-8]);c.fillStyle='#ffb35c';c.fill()}}
  if(dp){c.strokeStyle='#b99cff';c.globalAlpha=.5+.3*Math.sin(clock*3+x);c.lineWidth=1.5;el(c,x,y,4,2.5);c.stroke();c.globalAlpha=1}
  return}
 if(p.k==='br'){return}
 shd(c,x,y+p.r*.7,p.r*1.05);c.save();c.translate(x,y);c.scale(1/s,s);const R=p.r,dm=p.hp<2,art=k===0&&ART.crate1&&ART.crate1b;
 if(art)c.drawImage(dm?ART.crate1b:ART.crate1,-25.6,-36.8,51.2,51.2);
 else if(k===0){rr(c,-R,-R*1.7,R*2,R*2.1,4);ol(c,dm?'#8a5a34':'#a8693c');c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(-R+3,-R*1.7+3);c.lineTo(R-3,R*.4-3);c.moveTo(R-3,-R*1.7+3);c.lineTo(-R+3,R*.4-3);c.stroke()}
 else if(k===1){rr(c,-R,-R*1.6,R*2,R*2,6);ol(c,dm?'#7a5a3a':'#9a7448');c.strokeStyle='#5a3a22';c.lineWidth=1.5;c.beginPath();for(let i=-1;i<=1;i++){c.moveTo(-R+2,-R*.6+i*R*.5);c.lineTo(R-2,-R*.6+i*R*.5)}c.stroke();c.fillStyle='#6a8a3a';rr(c,-R,-R*1.62,R*2,5,3);c.fill();
  el(c,R*.45,-R*1.62,6,4);ol(c,bb.o,1.5);c.fillRect(R*.45-1.5,-R*1.62,3,6);el(c,R*.4,-R*1.7,1.4,1.2);c.fillStyle='#fff0d8';c.fill()}
 else if(k===2){rr(c,-R-2,-R*1.8,R*2+4,R*2.3,5);c.fillStyle='#bfe9f2cc';c.fill();c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();rr(c,-R*.7,-R*1.4,R*1.4,R*1.5,3);ol(c,dm?'#7a5a3a':'#8a6440',1.5);
  c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(-R+2,-R*1.5);c.lineTo(-R*.4,-R*1.75);c.moveTo(R*.3,R*.3);c.lineTo(R-1,-R*.2);c.stroke();pa(c,[-R-2,R*.1,-R-6,R*.5,-R+3,R*.4]);ol(c,'#d8f4ff',1)}
 else{rr(c,-R,-R*1.7,R*2,R*2.1,3);ol(c,dm?'#3a3236':'#4e4248');c.fillStyle='#8a8088';c.fillRect(-R,-R*1.2,R*2,4);c.fillRect(-R,-R*.1,R*2,4);for(const[u,v]of[[-R+4,-R*1.45],[R-4,-R*1.45],[-R+4,R*.2],[R-4,R*.2]]){el(c,u,v,2,2);c.fillStyle='#c8bcc4';c.fill()}
  c.globalAlpha=.5+.4*Math.sin(clock*4+x);c.strokeStyle='#ff8a3a';c.lineWidth=2;c.beginPath();c.moveTo(-R*.4,-R*.9);c.lineTo(0,-R*.5);c.lineTo(R*.3,-R*.8);c.stroke();c.globalAlpha=1}
 if(dm&&!art){c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(-R*.2,-R*1.6);c.lineTo(R*.1,-R*1.1);c.lineTo(-R*.1,-R*.7);c.stroke()}
 if(dp){c.globalAlpha=.6+.3*Math.sin(clock*3);c.strokeStyle='#b99cff';c.lineWidth=1.5;c.beginPath();c.arc(0,-R*.7,5,0,TAU);c.moveTo(0,-R*.7-8);c.lineTo(0,-R*.7+8);c.stroke();c.globalAlpha=1}
 c.restore()}
function genMap(s){for(;;){const R=[],at=(x,y)=>R.findIndex(r=>r.x===x&&r.y===y);
 const put=(t,from)=>{if(from<0){R.push(mk(t,0,0,s));return 0}const r=R[from],ds=Object.keys(DIR).filter(d=>at(r.x+DIR[d][0],r.y+DIR[d][1])<0);if(!ds.length)return -1;
  const ew=ds.filter(d=>d==='e'||d==='w'),d=ew.length&&Math.random()<.5?pick(ew):pick(ds),n=mk(t,r.x+DIR[d][0],r.y+DIR[d][1],s);R.push(n);const i=R.length-1;r.d[d]=i;n.d[OPP[d]]=from;return i};
 let a=put('start',-1),b=put('fight',a),c=put('fight',b),d=put('fight',c),bad=[a,b,c,d];
 const bo=put('boss',d),ch=put('chest',c),ex=put('fight',s%2?b:c);bad.push(bo,ch,ex);
 if(bad.every(i=>i>=0))return R}}
function mk(t,x,y,s){const big=t==='boss',sm=t==='shop'||t==='chest'||t==='start',W=big?940:sm?540:ri(760,940),H=big?540:sm?340:ri(400,480),o=[];
 if(!sm){const T=big?[[.2,.22],[.8,.22],[.2,.8],[.8,.8]]:pick([[[.28,.3],[.72,.3],[.28,.72],[.72,.72]],[[.3,.5],[.7,.5],[.5,.28],[.5,.74]],[[.25,.28],[.38,.28],[.62,.74],[.75,.74]],[[.5,.45],[.42,.55],[.58,.55],[.2,.25],[.8,.78]],[[.26,.34],[.26,.64],[.74,.34],[.74,.64],[.5,.5]],[[.3,.35],[.65,.62]]]);
  for(const[a,b]of T)o.push({x:W*a+rnd(-8,8),y:H*b+rnd(-8,8),r:rnd(20,27)})}
 return{t,x,y,W,H,o,d:{},ok:sm,seen:false,took:false,sd:ri(1,1e6)}}
function newStage(s){G.stage=s;if(S)G.mp=S.mp;G.rooms=genMap(s);G.bkbT=4.5;enter(0,null);say(`Stufe ${s+1}: ${BIO[s%4].n}`)}
const room=()=>G.rooms[G.cur],bio=()=>BIO[G.stage%4];
function enter(i,from){ENT++;for(const c of COIN)take(c);G.cur=i;const r=room();r.seen=true;if(!r.pr)r.pr=genProps(r);E=[];B=[];Z=[];PB=[];PZ=[];FX=[];POP=[];COIN=[];waves=[];portal=0;fade=1;lock=false;
 const X={n:[r.W/2,34],s:[r.W/2,r.H-24],w:[26,r.H/2],e:[r.W-26,r.H/2]}[from]||[r.W/2,r.H*.72];
 const rstP=(xx,yy)=>{P=Object.assign(P||{f:0,n:0},{x:xx,y:yy,vx:0,vy:0,cd:0,dash:0,dcd:0,inv:.8,sw:0,fx:0,bkb:P?.bkb||0,sat:P?.sat||0,thorn:P?.thorn||0,walk:0,flash:0,regen:0,lsb:0,whirl:0,buf:0,lg:0,om:null,ifs:null,rgT:0,asn:null,hk:null,dm:null,pl:null,ps:0,aimT:0,ux:0,uy:0,amp:0,wu:0,ln:0,sqz:0,ra:null});};if(G.coop){const k0=CUR;PL.forEach((x,i)=>{setCtx(x);rstP(X[0]+(i?26:-26),X[1]);P.dead=P.dead&&true});setCtx(k0)}else rstP(X[0],X[1]);
 if(!r.ok){lock=true;sfx('door');if(r.t==='boss'){spawnBoss();say(bio().boss)}else{const s=G.stage,n=Math.min(2+(s>2?1:0)+(s>5?1:0),4);let k=0;
   for(let w=0;w<n;w++){const a=[];let bud=(3.6+s*.65+w*.5)*(G.coop?1.35:1);while(bud>0){const e=pick(bio().en);if(e==='totem'&&a.includes('totem'))continue;a.push(e);bud-=EN[e][4];k+=EN[e][4]}waves.push(a)}r.k=k;nextWave()}}
 else if(r.t==='boss')portal=1;
 cache=null;drawMap();hud();if(r.ok)save()}
function nextWave(){for(const k of waves.shift())spawn(k)}
function free(r,min){const q=room();for(let i=0;i<60;i++){const x=rnd(50,q.W-50),y=rnd(60,q.H-50);if(hyp(x-P.x,y-P.y)>min&&q.o.every(o=>hyp(o.x-x,o.y-y)>o.r+r+6))return[x,y]}return[q.W/2,q.H/2]}
function spawn(k,mini){const d=EN[k],[x,y]=free(d[1],150),s=G.stage,cm=G.coop?1.7:1;E.push({k,x,y,r:d[1],hp:d[0]*mulHP(s)*cm,mx:d[0]*mulHP(s)*cm,sp:d[2]*(1+Math.min(s,6)*.05),dmg:d[3]*mulD(s),w:d[4],mini,born:.75,st:0,t:rnd(.4,1.4),a:0,vx:0,vy:0,fl:0,am:0,ph:rnd(0,9),burn:0,n:0})}
function spawnHero(h){const H=HEROES[h],W=WEAPONS[H.weapon],s=G.stage,[x,y]=free(16,180);const hp=H.hp*6*mulHP(s);E.push({k:'eh',h,x,y,r:16,hp,mx:hp,sp:H.ms*.82,dmg:W.dmg*1.2*mulD(s),w:4,born:.75,st:0,t:1,a:0,vx:0,vy:0,fl:0,am:0,ph:rnd(0,9),burn:0,n:0,cd:1,sw:0,swm:.2,side:1,walk:0,amp:0,ra:null,cds:{q:2,f:4,r:8}});say(`${H.name} fordert dich heraus!`)}
function ehAI(e,dt,dx,dy,d,A){const H=HEROES[e.h],W=WEAPONS[H.weapon],c=e.cds;e.cd-=dt;e.sw=Math.max(0,e.sw-dt);for(const k in c)c[k]-=dt;e.a=A;if(e.rgT>0)e.rgT-=dt;
 if(e.hk){const k=e.hk,hx=e.x+Math.cos(k.a)*k.d,hy=e.y-8+Math.sin(k.a)*k.d;if(k.st===1){k.d+=1000*dt;if(hyp(P.x-hx,P.y-hy)<22&&!P.dead){k.st=2;hurt(e.dmg*2,'p',e);if(!P.dash&&!(P.inv>.6)){P.pl={s:e,t:.6};blood(P.x,P.y,k.a,6)}sfx('heavy');shake=Math.max(shake,7)}else if(k.d>520)k.st=2}else{k.d-=1100*dt;if(k.d<20)e.hk=null}}
 if(e.dm>0){e.dm-=dt;P.stn=Math.max(P.stn||0,.3);e.amp*=.8;e.dtk=(e.dtk||0)-dt;if(e.dtk<=0){e.dtk=.25;hurt(e.dmg*.6,'m',e);P.inv=0;e.hp=Math.min(e.mx,e.hp+e.dmg*.4);e.sw=e.swm=.18;e.side=-e.side;blood(P.x,P.y-6,A+Math.PI+rnd(-1,1),4);FX.push({k:'os',x:P.x,y:P.y-6,R:44,pal:['#7a0a12','#ff6a5a'],c:[{a:rnd(0,TAU),d:0,w:1}],l:.35,m:.35})}return}
 if(e.rot){e.rtk=(e.rtk||0)-dt;if(e.rtk<=0){e.rtk=.25;if(d<140){hurt(e.dmg*.3,'m',e);P.inv=0;P.slw=Math.max(P.slw||0,.4)}e.hp=Math.max(1,e.hp-e.mx*.006)}if(Math.random()<dt*10)FX.push({k:'p',x:e.x+rnd(-90,90),y:e.y+rnd(-50,40),vx:rnd(-12,12),vy:-rnd(20,50),r:rnd(2,4.5),c:pick(['#9fe05a','#7fc046']),l:.7,m:.7})}
 if(e.fy>0){e.fy-=dt;e.ra=(e.ra||0)+dt*24;go(e,dx,dy,e.sp*1.1,dt);e.ftk=(e.ftk||0)-dt;if(e.ftk<=0&&d<80){e.ftk=.25;hurt(e.dmg*.7,'p',e);P.inv=0}return}
 if(e.h==='bran'&&c.q<=0&&d<100){e.fy=2.5;c.q=13;sfx('whirl')}
 if(e.h==='mira'){if(c.q<=0&&d>90&&d<430){shot(e,A,330);P.slw=Math.max(P.slw||0,0);c.q=7;sfx('swing')}if(c.f<=0&&d>120&&d<380){puff(e.x,e.y,'#b99cff',10,120);e.x=P.x+Math.cos(A)*30;e.y=P.y+Math.sin(A)*30;puff(e.x,e.y,'#b99cff',10,120);sfx('dash');e.cd=0;c.f=10}}
 if(e.h==='grox'&&c.q<=0&&d<150){e.rgT=4;c.q=14;puff(e.x,e.y,'#ff5a4a',12,140)}
 if(e.h==='gurt'){e.rot=d<170;if(c.q<=0&&d>100&&d<480&&!e.hk){e.hk={a:A,d:18,st:1};c.q=11;sfx('swing')}if(c.r<=0&&d<70){e.dm=2.5;c.r=28;sfx('heavy');pop(P.x,P.y-50,'Zerstückeln!','#ff3b2f',true)}}
 const reach=W.range*.8+e.r+12;if(d>reach-4){go(e,dx,dy,e.sp*(e.sl>0?e.slf??1:1),dt);e.walk+=e.sp*dt/15;e.amp=1}else{e.amp*=.8;if(e.cd<=0){e.n++;const big=e.n>=H.every;if(big)e.n=0;let dm=e.dmg*(big?(e.h==='mira'?1:1.5):1);hurt(dm,'p',e);if(big&&e.h==='mira'){P.inv=0;hurt(dm,'p',e)}if(big&&e.h==='gurt')P.stn=Math.max(P.stn||0,.5);e.cd=W.cd*1.3/(e.rgT>0?1.5:1);e.sw=e.swm=.2;e.side=-e.side;FX.push({k:'i',x:P.x,y:P.y-8,a:A,big,l:.16,m:.16});sfx(big?'heavy':'hit')}}}
function spawnBoss(){const r=room(),s=G.stage,h=bossHP(s)*(G.coop?1.7:1);E.push({k:'boss',b:s%4,x:r.W/2,y:r.H*.32,r:44,hp:h,mx:h,sp:46+s*3,dmg:12*mulD(s),w:0,born:1.2,st:0,t:1,a:0,vx:0,vy:0,fl:0,am:0,ph:0,act:null,pi:0,n:0,z:0})}

/* ---------- БОЙ ---------- */
function pop(x,y,t,c,b){if(POP.length<36)POP.push({x:x+vr(-8,8),y,t,c,b,l:.7})}
function puff(x,y,c,n,v=120){if(FX.length>220)return;for(let i=0;i<n;i++){const a=vr(0,TAU),q=vr(.3,1)*v;FX.push({k:'p',x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,r:vr(2,5),c,l:vr(.25,.5),m:.5})}}
function heal(v,show){if(v<=0||G.hp<=0)return;const b=G.hp;G.hp=Math.min(S.hp,G.hp+v);if(show&&G.hp>b)pop(P.x,P.y-40,'+'+Math.round(G.hp-b),'#8fe07a')}
function dmgE(e,d,o={}){if(e.hp<=0||e.born>0||e.ivl||e.fy>0||e.om||e.dead)return;if(G.moba){e.last=PT;if(e.k==='hb')PT.ag=clock;if(e.nt&&e.camp)for(const q of e.camp.u)if(!q.dead&&!alive(q.ag))q.ag=PT}if(o.proc&&G.sk&&G.sk.feast&&!e.heavy){const x=Math.min(e.hp*[0,.01,.015,.02][G.sk.feast]*(e.k==='boss'?.35:1),S.dmg*1.2);d+=x;heal(x*.35);if(G.hero==='grox')blood(e.x,e.y-e.r*.4,Math.atan2(e.y-P.y,e.x-P.x),3)}let cr=false;if(o.crit!==false&&Math.random()<S.cr[0]){d*=S.cr[1];cr=true;if(clock-(P.ct||0)>.3){P.ct=clock;heal(S.cr[2])}if(!sim&&!o.quiet&&clock-(P.cfx||0)>.12){P.cfx=clock;stop=Math.max(stop,.045);shake=Math.max(shake,5);sfx('crit')}}
 if(e.am>0)d*=1.22;if(has('ac')&&hyp(e.x-P.x,e.y-P.y)<190)d*=1.12;
 d=Math.min(d,e.hp);e.hp-=d;if(e.wd>0&&!o.quiet)heal(d*e.wdh);if(!o.quiet){e.fl=.1;if(cr&&!o.c){if(!sim)FX.push({k:'cn',x:e.x+rnd(-6,6),y:e.y-e.r-14,t:String(Math.max(1,Math.round(d))),a:rnd(-.5,-.2)*(Math.random()<.5?1:-1),l:.95,m:.95})}else pop(e.x,e.y-e.r-8,Math.max(1,Math.round(d)),o.c||'#fff',false)}
 if(o.ls){let l=S.ls;if(P.sat>0)l+=.4;let h=d*l*S.hl*o.ls;if(P.sat<=0){h=Math.min(h,Math.max(0,S.hp*.05-P.lsb));P.lsb+=h}heal(h)}
 if(o.proc&&S.ch&&Math.random()<S.ch[0]*o.proc&&clock-(P.lt||0)>.12){P.lt=clock;chain(e)}
 if(o.proc&&has('deso'))e.am=4;
 if(o.proc&&e.hp>0){const bs=has('abyssal')?[.22,1.2]:has('basher')?[.12,.9]:null;if(bs&&Math.random()<bs[0]*o.proc){if(e.k==='boss')slowE(e,1.5,.5);else e.stg=Math.max(e.stg||0,bs[1]);if(!sim&&clock-(P.bst||0)>.3){P.bst=clock;pop(e.x,e.y-e.r-26,'betäubt','#ffd23f')}}
  if(has('mkb')&&Math.random()<.35*o.proc){const x=Math.min(e.hp,S.dmg*.6);e.hp-=x;if(!sim)pop(e.x+10,e.y-e.r-18,Math.round(x),'#9be8ff');if(e.hp<=0)return kill(e)}}
 if(o.kb&&e.k!=='boss'&&e.k!=='totem'&&!e.heavy){const a=Math.atan2(e.y-P.y,e.x-P.x);e.vx+=Math.cos(a)*o.kb;e.vy+=Math.sin(a)*o.kb}
 if(e.hp<=0)kill(e)}
function chain(e){let c=e,hit=[],f={x:P.x,y:P.y-14};sfx('zap');for(let i=0;i<S.ch[2]&&c;i++){hit.push(c);const p=[];for(let j=0;j<=5;j++)p.push([f.x+(c.x-f.x)*j/5+(j%5?rnd(-9,9):0),f.y+(c.y-f.y)*j/5+(j%5?rnd(-9,9):0)]);FX.push({k:'z',p,l:.18,m:.18});f={x:c.x,y:c.y};const z=c;c=E.filter(q=>!hit.includes(q)&&q.hp>0&&q.born<=0&&hyp(q.x-z.x,q.y-z.y)<150).sort((a,b)=>hyp(a.x-z.x,a.y-z.y)-hyp(b.x-z.x,b.y-z.y))[0];dmgE(z,S.ch[1],{c:'#9be8ff',crit:false})}}
function dropGold(x,y,v){const n=clamp(Math.round(v/3),1,18);for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(40,150);COIN.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,v:v/n,t:0})}}
function heapG(hero){const r=G.sk&&G.sk.heap;if(!r)return;G.heap=(G.heap||0)+(hero?[0,8,12,16][r]:[0,.5,.75,1][r]);calc();if(hero&&!sim)pop(P.x,P.y-56,'+'+[0,8,12,16][r]+' Leben','#c8a08a',true)}
function kill(e){if(G.moba)return mobaDie(e,PT);e.dead=true;G.kills++;metaKill(e);heapG(e.k==='boss');G.mp=Math.min(S.mp,G.mp+2+(has('soul')?4:0));coopXp(e.k==='boss'?120*(1+G.stage*.5):e.mini?3:EN[e.k][4]*10*(1+.25*G.stage));sfx('die');puff(e.x,e.y,e.k==='boss'?bio().c:'#f6e8cd',e.k==='boss'?40:9,e.k==='boss'?300:150);
 if(e.k==='boss'){metaBoss();shake=14;stop=.08;if(!sim){slow=1.7;zoom=.16}for(const q of E)if(q!==e&&!q.dead){q.hp=0;kill(q)}B=[];Z=[];dropGold(e.x,e.y,75*mulG(G.stage))}
 else if(!e.mini){dropGold(e.x,e.y,40*mulG(G.stage)*e.w/(room().k||6));if(Math.random()<.07)COIN.push({x:e.x,y:e.y,vx:0,vy:60,h:12,t:0})}}
function take(c){if(c.h)heal(c.h,true);else if(G.coop){for(const x of PL){x.G.gold+=c.v;x.G.earned+=c.v}}else{G.gold+=c.v;G.earned+=c.v}}
function hurt(d,ty,src){if(P.dead||P.ifs||P.inv>0||P.dash>.07||P.lg>0||P.om||G.hp<=0)return;
 if(P.fy>0)return;if(ty==='m'&&P.bkb>0){P.inv=.15;pop(P.x,P.y-44,'immun','#ffd23f');return}
 if(Math.random()<S.ev){P.inv=.4;P.evd=.3;P.evs=Math.random()<.5?-1:1;FX.push({k:'ev',x:P.x,y:P.y,f:P.f,s:P.evs,l:.42,m:.42});pop(P.x,P.y-48,'verfehlt','#d6c4ff');sfx('dash');return}
 const raw=d;d/=1+.06*S.ar;if(P.rgT>0)d*=.8;if(G.sk&&G.sk.heap)d*=1-[0,.08,.12,.16][G.sk.heap];if(P.thorn>0)d*=.5;if((has('vang')||has('abyssal'))&&Math.random()<.5)d=Math.max(1,d-5);
 G.hp-=d;P.inv=G.moba?.04:.55;P.flash=.15;shake=Math.max(shake,G.moba?2.5:6);sfx('hurt');pop(P.x,P.y-40,'−'+Math.round(d),'#ff6a5e',true);
 if(has('bmail')&&src&&src.hp>0)dmgE(src,raw*(P.thorn>0?3:.6),{c:'#ffb35c',crit:false});
 if(G.hp<=0&&G.meta&&G.meta.rev&&!G.revU&&!G.moba&&!G.sand){G.revU=1;G.hp=S.hp*.4;P.inv=2;pop(P.x,P.y-56,'Zweiter Atem!','#b99cff',true);puff(P.x,P.y,'#b99cff',24,200);sfx('clear');return}
 if(G.hp<=0){if(G.moba)playerDie(src);else if(G.sand){G.hp=S.hp;P.inv=1.5;pop(P.x,P.y-50,'Wiederbelebt','#8fe07a',true)}else if(G.coop){G.hp=0;P.dead=true;P.rv=0;P.rot=false;P.hk=null;P.dm=null;puff(P.x,P.y,'#f6e8cd',12,140);sfx('die');say(CUR===LOC?'Du bist am Boden! Dein Partner kann dich wiederbeleben':HEROES[G.hero].name+' ist am Boden! Stell dich daneben, um wiederzubeleben');if(PL.every(x=>x.P.dead))finish(false)}else{G.hp=0;finish(false)}}}
function target(R){let b=null,m=R;for(const e of E){if(e.hp<=0||e.born>0||e.z>30||e.ivl||e.dead)continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<m){m=d;b=e}}return b}
const okT=e=>e.hp>0&&e.born<=0&&!(e.z>30)&&!e.ivl&&!e.dead;
function selT(){const R=S.rng*(P.aimT>0?1+[0,.25,.35,.45][P.aimR]:1);let b=null,m=1e9;const j=In.aj;
 if(j&&hyp(j.dx,j.dy)>12){const da=Math.atan2(j.dy,j.dx);for(const e of E){if(!okT(e))continue;const d=hyp(e.x-P.x,e.y-P.y);if(d-e.r>R)continue;const ad=angd(Math.atan2(e.y-P.y,e.x-P.x),da);if(ad>.9)continue;const q=ad*2+d/R;if(q<m){m=q;b=e}}}
 else if(In.mouse&&In.mouse.on){const w=toWorld(In.mouse.x,In.mouse.y);for(const e of E){if(!okT(e)||hyp(e.x-P.x,e.y-P.y)-e.r>R)continue;const d=hyp(e.x-w[0],e.y-w[1]);if(d<m){m=d;b=e}}}
 else b=target(R);P.sel=b;if(b)P.selT=1;return b}
function aim(){if(ranged()){const t=selT();if(t)P.f=Math.atan2(t.y-P.y,t.x-P.x);else if(In.aj&&hyp(In.aj.dx,In.aj.dy)>12)P.f=Math.atan2(In.aj.dy,In.aj.dx);else if(In.mouse&&In.mouse.on){const w=toWorld(In.mouse.x,In.mouse.y);P.f=Math.atan2(w[1]-P.y,w[0]-P.x)}if(!t){const k=crateT(S.rng*1.2+40);if(k&&!target(260))P.f=Math.atan2(k.y-P.y,k.x-P.x)}return t}const t=target(190);if(In.mouse&&In.mouse.on){const w=toWorld(In.mouse.x,In.mouse.y);P.f=Math.atan2(w[1]-P.y,w[0]-P.x)}else if(t)P.f=Math.atan2(t.y-P.y,t.x-P.x);else{const k=crateT(S.rng+30);if(k)P.f=Math.atan2(k.y-P.y,k.x-P.x)}return t}
// замах: меч уходит назад, тело отклоняется; сам удар — в strike()
function attack(){P.cd=WEAPONS[HEROES[G.hero].weapon].cd/(S.as*(P.ps>0?1+P.psb:1)*(P.rgT>0?1+P.rgB:1));aim();P.side=-(P.side||1);P.big=P.n+1>=S.every;P.wu=P.wum=ranged()?(P.big?.09:.05):Math.min(P.big?.13:.085,P.cd*(P.big?.34:.24))}
function strike(){if(ranged())return shoot();const t=aim(),w=P.big,k=P.buf?2:1,cx=Math.cos(P.f),cy=Math.sin(P.f);P.n=w?0:P.n+1;P.buf=0;
 const far=t?hyp(t.x-P.x,t.y-P.y)-t.r:999,push=w?60:far>S.rng*.6?250:far>26?120:30;P.vx+=cx*push;P.vy+=cy*push;
 const dbl=w&&G.hero==='mira',rip=w&&G.hero==='grox',cl=w&&G.hero==='gurt',ns=dbl||rip||cl;P.twin=dbl;P.swm=Math.min(w&&!ns?.34:.24,P.cd*.8);P.sw=P.swm*.66;P.whirl=w&&!ns?1:0;P.ln=w&&!ns?0:1;P.sqz=w?.2:.13;let d=S.dmg*k,R=S.rng;
 if(w&&!ns){R*=1.3*S.wr;d=S.dmg*1.4*S.wm*k+spB()}if(rip)d=S.dmg*1.6*k+spB();if(cl){d=S.dmg*1.5*k+spB();R*=1.1}
 P.R=R;P.blk=w&&!ns?0:1;sfx(w&&!ns?'whirl':'swing');if(G.hero==='grox')FX.push({k:'cr',x:P.x,y:P.y-6,a:P.f,R:R*1.05,s:P.side,big:rip,l:rip?.34:.24,m:rip?.34:.24});else FX.push({k:w&&!ns?'w':'s',a:P.f,R,arc:S.arc*(cl?1.4:1),cl:G.hero==='gurt',s:P.side,l:w?.27:.2,m:w?.38:.28});if(dbl)FX.push({k:'s',a:P.f,R:R*1.05,arc:S.arc,s:-P.side,l:.26,m:.3});puff(P.x-cx*8,P.y+10,'#e9dcc088',w?8:3,w?150:70);
 let h=0,dead=0;for(const e of E){if(e.z>30)continue;const q=hyp(e.x-P.x,e.y-P.y);if(e.hp>0&&e.born<=0&&q-e.r<R&&(w||q<e.r+8||angd(Math.atan2(e.y-P.y,e.x-P.x),P.f)<S.arc*(cl?1.4:1))){
  const a=Math.atan2(e.y-P.y,e.x-P.x),ix=e.x-Math.cos(a)*e.r*.6,iy=e.y-Math.sin(a)*e.r*.6;if(G.hero!=='grox')FX.push({k:'i',x:ix,y:iy,a,big:w,l:.16,m:.16});if(G.hero==='grox'){if(rip)FX.push({k:'cw',wt:1,x:ix,y:iy-4,a:a+Math.PI/2+rnd(-.4,.4),R:e.r+14,l:.35,m:.35})}else sparks(ix,iy,w?a:a+P.side*.5,w?7:5);e.sq=.2;e.sa=a;if(clock-(e.sg||-9)>.45){e.stg=w?.2:.13;e.sg=clock}if(cl&&e.k!=='boss'&&!e.heavy){e.stg=Math.max(e.stg||0,.5);e.sg=clock}
  dmgE(e,d*rnd(.92,1.08),{proc:w&&!ns?.6:1,ls:w&&!ns?.5:1,kb:w&&!ns?360:235});if(dbl&&!e.dead)dmgE(e,(d+spB())*rnd(.92,1.08),{proc:1,ls:1,kb:120});h++;if(e.dead)dead=1}}
 propsMelee(R,S.arc*(cl?1.4:1),w);
 if(rip&&h){heal(d*.15,true);puff(P.x,P.y-10,'#ff5a4a',6,90)}
 if(h){G.mp=Math.min(S.mp,G.mp+Math.min(h,2));const f=clamp(P.cd/.45,.35,1);stop=Math.max(stop,(w?.105:dead?.085:.06)*f);sfx(w?'heavy':'hit');shake=Math.max(shake,(w?8:3.5)*(.5+f/2));kick[0]+=cx*(w?4:8)*f;kick[1]+=cy*(w?4:8)*f;if(w)zoom=.045;if(touch)try{navigator.vibrate?.(w?35:14)}catch{}}
 pips()}
const kick=[0,0];let zoom=0,omc=0;
const spB=()=>(has('heart')?S.hp*.08:0)+(has('bmail')?S.ar*1.5:0);
function shoot(){const t=aim(),w=P.big,k=P.buf?2:1,cx=Math.cos(P.f),cy=Math.sin(P.f),am=P.aimT>0?P.aimR:0;P.n=w?0:P.n+1;P.buf=0;
 const d=(S.dmg*(w?1.5:1)+(w?spB():0))*k*(1+[0,.2,.3,.4][am]),R=S.rng*(1+[0,.25,.35,.45][am]),mx=P.x+cx*30,my=P.y-8+cy*24;
 PB.push({x:mx,y:my,vx:cx*980,vy:cy*980,d,R,tr:0,pierce:w||am>=3,hit:[],big:w,l:1});P.vx-=cx*(w?90:45);P.vy-=cy*(w?90:45);P.sw=P.swm=w?.16:.11;P.ln=0;
 FX.push({k:'mf',x:mx,y:my,a:P.f,big:w,l:.08,m:.08});puff(mx,my,'#f3dfc0',w?5:2,60);sfx(w?'heavy':'gun');shake=Math.max(shake,w?5:2);kick[0]-=cx*(w?5:2.5);kick[1]-=cy*(w?5:2.5);pips()}
function hitShot(e,b){if(b.kind==='dg'){const r=b.r;dmgE(e,(tl('mira',1)?1.5:1)*(S.dmg*[0,.6,.9,1.2][r]+[0,20,30,40][r]*(1+.35*G.stage)),{proc:.5,ls:.5,kb:90});slowE(e,[0,2,2.5,3][r],.5);if(!e.dead&&e.hp>0){e.shk=[0,2,2.5,3][r];e.shkT=clock;sfx('door')}sparks(e.x,e.y,Math.atan2(b.vy,b.vx),6);sfx('hit');return}
 if(b.kind==='as'){dmgE(e,b.d,{proc:1,ls:1,kb:300,crit:false,c:'#ff5a4a'});sparks(e.x,e.y,Math.atan2(b.vy,b.vx),18);if(e.k==='boss')slowE(e,2,.5);else e.stg=Math.max(e.stg||0,b.st);stop=Math.max(stop,.12);shake=14;zoom=.1;wflash=.35;sfx('boom');sfx('crit');return}
 const a=Math.atan2(b.vy,b.vx);dmgE(e,b.d*rnd(.92,1.08),{proc:b.big?.6:1,ls:1,kb:b.big?220:110});sparks(e.x,e.y,a,b.big?8:4);e.sq=.2;e.sa=a;G.mp=Math.min(S.mp,G.mp+1.5);
 const hr=G.sk.head;if(hr&&!e.dead&&Math.random()<[0,.25,.3,.35][hr]){dmgE(e,S.dmg*[0,.6,.9,1.2][hr],{crit:false,c:'#ff9d4a',kb:260});if(hr>=3&&e.k!=='boss')e.stg=Math.max(e.stg||0,.3);if(clock-(P.hst||0)>.4){P.hst=clock;pop(e.x,e.y-e.r-30,'Kopfschuss!','#ff9d4a')}}
 stop=Math.max(stop,b.big?.05:.025);sfx('hit')}
function slowE(e,t,f){if(e.k==='boss')f=1-(1-f)*.6;e.slf=e.sl>0?Math.min(e.slf??1,f):f;e.sl=Math.max(e.sl||0,t)}
function blood(x,y,a,n,sp=1){if(sim||FX.length>240)return;for(let i=0;i<n;i++){const b=a+vr(-.8,.8),v=vr(70,230)*sp;FX.push({k:'bd',x,y,vx:Math.cos(b)*v,vy:Math.sin(b)*v-vr(60,140),gy:y+vr(14,30),r:vr(1.8,3.2),l:1.6,m:1.6})}}
function sparks(x,y,a,n){if(sim||FX.length>220)return;for(let i=0;i<n;i++){const b=a+vr(-.7,.7),v=vr(180,460);FX.push({k:'l',x,y,vx:Math.cos(b)*v,vy:Math.sin(b)*v,l:vr(.14,.28),m:.28})}}
const RT=0.36;let Wd=null;
function useSk(k){const r=G.sk[k];if(!r||mode!=='play'||P.om||P.ifs||P.dead||P.stn>0||(G.cds['_'+k]||0)>0)return;const mc=SK[k].mc[r];if(G.mp<mc){if(clock-(useSk.t||0)>.6){useSk.t=clock;pop(P.x,P.y-50,'Zu wenig Mana','#6fb7ff')}return}
 if(k==='omni'){if(!E.some(e=>e.hp>0&&e.born<=0&&!(e.z>30)&&!e.heavy&&hyp(e.x-P.x,e.y-P.y)<340)){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}P.om={n:[0,5,8][r]+(has('aghs')?3:0)+(tl('bran',2)?3:0),t:.08,last:null};P.wu=0;P.dash=0;P.fy=0;sfx('act');shake=6;zoom=.06}
 else if(k==='fury'){P.fy=[0,3,3.5,4][r]+(tl('bran',1)?1.5:0);P.ft=0;P.wu=0;P.sw=0;sfx('whirl')}
 else if(k==='rage'){P.rgT=[0,3,3.5,4][r];P.rgB=[0,.4,.5,.6][r]+(tl('grox',1)?.25:0);sfx('whirl');shake=Math.max(shake,4);puff(P.x,P.y,'#ff5a4a',14,140)}
 else if(k==='wounds'){const t=target(220);if(!t){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}t.wd=4;t.wdh=[0,.1,.15,.2][r];slowE(t,4,1-[0,.5,.55,.6][r]);P.f=Math.atan2(t.y-P.y,t.x-P.x);dmgE(t,S.dmg,{proc:1,ls:1,kb:60});t.wdA=P.f+Math.PI/2+.5;t.wdT=clock;stop=Math.max(stop,.07);shake=Math.max(shake,7);sfx('heavy');sfx('crit')}
 else if(k==='infest'){let t=null,m=260;for(const e of E){if(!okT(e)||e.heavy)continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<m){m=d;t=e}}if(!t){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}P.ifs={e:t,t:2.5,r};P.wu=0;P.sw=0;puff(P.x,P.y,'#7fd08a',16,160);sfx('dash')}
 else if(k==='dagger'){const t=target(430);if(!t){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}const a=Math.atan2(t.y-P.y,t.x-P.x);P.f=a;PB.push({kind:'dg',r,tg:t,x:P.x+Math.cos(a)*14,y:P.y-10,vx:Math.cos(a)*720,vy:Math.sin(a)*720,R:600,tr:0,hit:[],l:1});sfx('swing')}
 else if(k==='pstrike'){const t=target(380);if(!t){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}const a=Math.atan2(t.y-P.y,t.x-P.x),rr=room();const x0=P.x,y0=P.y,f0=P.f;puff(P.x,P.y,'#b99cff',12,130);P.x=clamp(t.x+Math.cos(a)*(t.r+20),16,rr.W-16);P.y=clamp(t.y+Math.sin(a)*(t.r+20),20,rr.H-16);P.f=a+Math.PI;P.ps=[0,3,3.5,4][r];P.psb=[0,.5,.75,1][r];P.cd=0;P.wu=0;P.inv=Math.max(P.inv,.25);puff(P.x,P.y,'#b99cff',12,140);sfx('dash');FX.push({k:'ps',x0,y0,x1:P.x,y1:P.y,f:a,l:.5,m:.5});for(let i=1;i<8;i++){const u=i/8;FX.push({k:'p',x:x0+(P.x-x0)*u+rnd(-8,8),y:y0+(P.y-y0)*u-rnd(4,24),vx:rnd(-30,30),vy:-rnd(20,70),r:rnd(1.5,3),c:Math.random()<.5?'#e9dcff':'#8a5cff',l:.55,m:.55})}}
 else if(k==='shrap'){const t=target(380),x=t?t.x:P.x+Math.cos(P.f)*220,y=t?t.y:P.y+Math.sin(P.f)*220;PZ.push({x,y,R:105,t:5,tk:0,r});sfx('boom');shake=Math.max(shake,4)}
 else if(k==='aim'){P.aimT=5;P.aimR=r;sfx('act');pop(P.x,P.y-50,'Zielen','#ffd23f')}
 else if(k==='assa'){const c=E.filter(e=>e.hp>0&&e.born<=0&&!e.heavy&&!e.dead&&hyp(e.x-P.x,e.y-P.y)<900);if(!c.length){pop(P.x,P.y-50,'Keine Ziele','#f6e8cd');return}const t=c.find(e=>e.k==='boss')||c.filter(e=>e.k==='hb').sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0]||c.sort((a,b)=>b.hp-a.hp)[0];P.asn={t:1,e:t,r};P.wu=0;sfx('act')}
 else if(k==='hook'){const R=[0,480,540,600][r]+(tl('gurt',1)?150:0),t=target(R+40),a=t?Math.atan2(t.y-P.y,t.x-P.x):P.f;P.f=a;P.hk={a,d:18,st:1,R,r,e:null};P.sw=0;sfx('swing');puff(P.x,P.y,'#c9c9c9',4,80)}
 else if(k==='rot'){P.rot=!P.rot;pop(P.x,P.y-50,P.rot?'Fäulnis':'Fäulnis aus','#9fe05a');sfx(P.rot?'act':'door');if(P.rot)puff(P.x,P.y,'#9fe05a',14,120)}
 else if(k==='dism'){let t=null,m=110;for(const e of E){if(!okT(e)||G.moba&&isS(e))continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<m){m=d;t=e}}if(!t){pop(P.x,P.y-50,'Keine Ziele in der Nähe','#f6e8cd');return}P.dm={e:t,t:has('aghs')?4.5:3,r,tk:0,n:0};P.wu=0;P.f=Math.atan2(t.y-P.y,t.x-P.x);sfx('heavy');sfx('boom');shake=Math.max(shake,12);stop=.1;zoom=.14;wflash=.5;pop(t.x,t.y-t.r-30,'ZERSTÜCKELN','#ff3b2f',true);dmSl(t,1);blood(t.x,t.y-6,P.f,14,1.6)}
 else if(k==='ward'){Wd={x:P.x+rnd(-30,30),y:P.y+34,t:8,h:[0,.02,.03,.04][r]};sfx('act');puff(Wd.x,Wd.y,'#7fd08a',10,110)}
 G.cds['_'+k]=Math.max(1,SK[k].cd[r]-talCd(k));G.mp-=mc}
function dmSl(e,big){if(sim)return;const n=big===2?4:big?2:1,R=e.r+(big?46:30),b=P.f+Math.PI/2;FX.push({k:'os',x:e.x,y:e.y-e.r*.3,R,pal:['#7a0a12','#ff6a5a'],c:Array.from({length:n},(_,i)=>({a:big===2?b+(i%2?.8:-.8)+vr(-.15,.15):b+vr(-1.1,1.1),d:i*.06,w:vr(.85,1.2)})),l:big?.6:.38,m:big?.6:.38});
 FX.push({k:'cw',x:e.x+vr(-4,4),y:e.y-6+vr(-4,4),a:b+vr(-.6,.6),R:e.r+10,l:.45,m:.45});for(let i=0;i<(big?8:3);i++){const a=vr(0,TAU),v=vr(120,260);FX.push({k:'p',x:e.x,y:e.y-8,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,r:vr(3,5.5),c:['#c8505a','#8a1a20','#e88a8a'][MR()*3|0],l:.5,m:.5})}}
function gurtStep(dt){
 if(P.pl){const s=P.pl.s;P.pl.t-=dt;const dx=s.x-P.x,dy=s.y-P.y,d=hyp(dx,dy);if(P.pl.t<=0||d<44||!alive(s))P.pl=null;else{const v=Math.min(d-40,1100*dt);P.x+=dx/d*v;P.y+=dy/d*v}}
 if(P.hk){const h=P.hk,sp=1150,hx=P.x+Math.cos(h.a)*h.d,hy=P.y-8+Math.sin(h.a)*h.d;
  if(h.st===1){h.d+=sp*dt;for(const e of E){if(!okT(e)||G.moba&&isS(e))continue;if(hyp(e.x-hx,e.y-hy)<e.r+12){const r=h.r;dmgE(e,S.dmg*[0,1.5,2,2.5][r]+[0,30,50,70][r]*(G.moba?1:1+.35*G.stage),{proc:.5,ls:.5,kb:0});h.st=2;if(!(e.heavy||e.k==='boss'||e.dead||e.hp<=0)){h.e=e;e.stg=Math.max(e.stg||0,.9)}sfx('heavy');shake=Math.max(shake,6);stop=Math.max(stop,.06);sparks(hx,hy,h.a+Math.PI,8);blood(hx,hy,h.a,7);break}}
   const rr=room();if(h.st===1&&(h.d>=h.R||!G.moba&&(hx<4||hy<4||hx>rr.W-4||hy>rr.H-4)))h.st=2}
  else{h.d-=sp*1.1*dt;const e=h.e;if(e&&okT(e)){const q=Math.max(h.d,24+e.r);e.x=P.x+Math.cos(h.a)*q;e.y=P.y+Math.sin(h.a)*q;e.stg=Math.max(e.stg||0,.35)}if(h.d<=24+(e?e.r:0)){P.hk=null;if(e&&okT(e))pop(e.x,e.y-e.r-26,'erwischt!','#ff5a4a')}}}
 if(P.rot&&G.sk.rot&&!P.dead){P.rtk=(P.rtk||0)-dt;if(P.rtk<=0){P.rtk=.25;const r=G.sk.rot;for(const e of E)if(okT(e)&&!(G.moba&&isS(e))&&hyp(e.x-P.x,e.y-P.y)<(tl('gurt',2)?150:120)+e.r){dmgE(e,S.dmg*[0,.5,.8,1.1][r]*.25*(tl('gurt',2)?1.6:1),{crit:false,kb:0});slowE(e,.4,1-[0,.2,.27,.34][r])}G.hp=Math.max(1,G.hp-S.hp*.015*.25)}if(!sim&&Math.random()<dt*14)FX.push({k:'p',x:P.x+rnd(-90,90),y:P.y+rnd(-50,40),vx:rnd(-12,12),vy:-rnd(20,50),r:rnd(2,4.5),c:pick(['#9fe05a','#7fc046','#c6f07a']),l:.7,m:.7})}
 if(P.dm){const m=P.dm,e=m.e;m.t-=dt;if(m.t<=0||!okT(e)){P.dm=null;P.cd=.2;if(!sim){dmSl(e,2);blood(e.x,e.y-8,-Math.PI/2,30,2.2);puff(e.x,e.y,'#8a1a20',16,260);sfx('boom');shake=16;stop=.1;zoom=.12;wflash=.45;if(e.dead||e.hp<=0)pop(e.x,e.y-e.r-34,'ZERSTÜCKELT!','#ff3b2f',true)}}else{P.f=Math.atan2(e.y-P.y,e.x-P.x);if(e.k!=='boss'&&!e.heavy)e.stg=Math.max(e.stg||0,.3);zoom=Math.max(zoom,.1);m.tk-=dt;if(m.tk<=0){m.tk=.25;m.n++;const ag=has('aghs'),d=S.dmg*[0,2,3][m.r]*.25;dmgE(e,d,{crit:false,kb:0});heal(d*[0,.6,.75][m.r]*(ag?2:1));P.side=-(P.side||1);P.swm=.18;P.sw=.18;e.sq=.2;e.sa=P.f;if(!sim){dmSl(e,0);blood(e.x,e.y-6,P.f+rnd(-1,1),6,1.3);sfx('hit');if(m.n%2)sfx('crit')}shake=Math.max(shake,5);stop=Math.max(stop,.03)}}}}
function dash(){if(P.dcd>0||P.dash>0||mode!=='play'||P.dead||P.ifs||P.stn>0||P.pl)return;P.dm=null;const m=hyp(In.mx,In.my);P.da=m>.2?Math.atan2(In.my,In.mx):Math.abs(P.ux)+Math.abs(P.uy)>20?Math.atan2(P.uy,P.ux):P.f;P.f=P.da;if(P.wu>0){P.wu=0;P.cd=0}P.sw=0;P.dash=RT;P.dcd=S.dcd;P.hit=[];P.dp=0;sfx('dash');puff(P.x,P.y+10,'#e9dcc0',6,90)}
function use(id){if(mode!=='play'||!id||G.cds[id]>0||P.dead||P.ifs)return;const a=I[id].act;if(G.mp<(a.mc||0)){if(clock-(useSk.t||0)>.6){useSk.t=clock;pop(P.x,P.y-50,'Zu wenig Mana','#6fb7ff')}return}G.mp-=a.mc||0;G.cds[id]=a.cd;sfx('act');
 if(id==='bkb'){P.bkb=G.bkbT;G.bkbT=Math.max(2.5,G.bkbT-.5);pop(P.x,P.y-50,'Immun!','#ffd23f',true)}
 if(id==='shiva'){FX.push({k:'r',x:P.x,y:P.y,R:280,l:.5,m:.5});puff(P.x,P.y,'#bfe8ff',26,320);for(const e of E)if(okT(e)&&!(G.moba&&isS(e))&&hyp(e.x-P.x,e.y-P.y)<280+e.r){dmgE(e,S.dmg*2+30*(G.moba?1:1+.3*G.stage),{crit:false,kb:120});slowE(e,3,.6)}pop(P.x,P.y-50,'Arktische Welle!','#bfe8ff',true);shake=Math.max(shake,6)}
 if(id==='sat'){P.sat=5;pop(P.x,P.y-50,'Blutdurst!','#ff6a5e',true)}
 if(id==='bmail'){P.thorn=3.5;pop(P.x,P.y-50,'Stacheln!','#ffb35c',true)}
 if(id==='armlet'){P.arm=8;P.armOn=1;calc();pop(P.x,P.y-50,'Unheilige Stärke!','#ff5a4a',true)}
 if(id==='halberd'){let t=null,m=220;for(const e of E){if(!okT(e)||e.heavy)continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<m){m=d;t=e}}if(t){if(t.k==='boss')slowE(t,3,.5);else t.stg=Math.max(t.stg||0,3);pop(t.x,t.y-t.r-26,'entwaffnet','#ffd23f')}}
 if(id==='arcane'){G.mp=Math.min(S.mp,G.mp+70);pop(P.x,P.y-50,'+70 Mana','#6fb7ff',true);puff(P.x,P.y,'#6fb7ff',12)}
 if(id==='blink'){const m=hyp(In.mx,In.my),A=m>.2?Math.atan2(In.my,In.mx):P.f;puff(P.x,P.y,'#8fe3e8',14);P.x+=Math.cos(A)*170;P.y+=Math.sin(A)*170;const r=room();P.x=clamp(P.x,16,r.W-16);P.y=clamp(P.y,20,r.H-16);P.buf=1;P.inv=Math.max(P.inv,.25);puff(P.x,P.y,'#8fe3e8',14)}}
function shot(e,a,v,r=6,k=1){if(B.length<260)B.push({x:e.x+Math.cos(a)*e.r*.6,y:e.y+Math.sin(a)*e.r*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,d:e.dmg*k,o:e,l:5})}
function ring(e,n,v,o=0,r=6){for(let i=0;i<n;i++)shot(e,o+i/n*TAU,v,r);sfx('shot')}
function fan(e,a,n,w,v){for(let i=0;i<n;i++)shot(e,a+(n>1?(i/(n-1)-.5)*w:0),v);sfx('shot')}
const zone=(x,y,r,T,d,o)=>Z.push({x,y,r,T,t:0,d,o});
function boom(z){sfx('boom');shake=Math.max(shake,5);FX.push({k:'r',x:z.x,y:z.y,R:z.r,l:.3,m:.3});puff(z.x,z.y,'#ffb35c',8,170);const k0=CUR;for(const x of(G.coop?PL:[0])){if(x)setCtx(x);if(hyp(P.x-z.x,P.y-z.y)<z.r+9)hurt(z.d,z.p?'p':'m',z.o)}if(G.coop)setCtx(k0)}
function go(e,dx,dy,v,dt){const m=hyp(dx,dy)||1;e.x+=dx/m*v*dt;e.y+=dy/m*v*dt}
function ai(e,dt){if(e.mb)return mobaAI(e,dt);const dx=P.x-e.x,dy=P.y-e.y,d=hyp(dx,dy),A=Math.atan2(dy,dx);e.t-=dt;if(e.st===0)e.a=A;
 switch(e.k){
 case'slime':if(e.st===0){go(e,dx,dy,e.sp,dt);if(d<125&&e.t<0){e.st=1;e.t=.45}}else if(e.st===1){if(e.t<0){e.st=2;e.t=.36}}else{e.x+=Math.cos(e.a)*320*dt;e.y+=Math.sin(e.a)*320*dt;if(e.t<0){e.st=0;e.t=rnd(1,1.7)}}break;
 case'archer':if(e.st===0){if(d<150)go(e,-dx,-dy,e.sp,dt);else if(d>250)go(e,dx,dy,e.sp,dt);else go(e,-dy,dx,e.sp*.5*(e.ph>4.5?1:-1),dt);if(e.t<0){e.st=1;e.t=.55}}else if(e.t<0){shot(e,e.a,235);sfx('shot');e.n++;if(G.stage>1&&e.n%3){e.t=.17;e.a=A}else{e.st=0;e.t=rnd(1.5,2.4)}}break;
 case'bomber':if(e.st===0){go(e,dx,dy,e.sp,dt);if(d<52){e.st=1;e.t=.7}}else if(e.t<0){boom({x:e.x,y:e.y,r:74,d:e.dmg,o:e});for(const q of E)if(q!==e&&hyp(q.x-e.x,q.y-e.y)<74)dmgE(q,e.mx,{crit:false});if(!e.dead){e.hp=0;kill(e)}}break;
 case'boar':if(e.st===0){go(e,dx,dy,e.sp,dt);if(d<270&&e.t<0){e.st=1;e.t=.65}}else if(e.st===1){if(e.t<0){e.st=2;e.t=.6}}else if(e.st===2){e.x+=Math.cos(e.a)*430*dt;e.y+=Math.sin(e.a)*430*dt;if(e.bump){e.st=3;e.t=.9;shake=Math.max(shake,4);puff(e.x,e.y,'#f6e8cd',6)}else if(e.t<0){e.st=3;e.t=.45}}else if(e.t<0){e.st=0;e.t=rnd(1,1.8)}break;
 case'shaman':if(e.st===0){if(d<170)go(e,-dx,-dy,e.sp,dt);else go(e,-dy,dx,e.sp*(e.ph>4.5?1:-1),dt);if(e.t<0){e.st=1;e.t=.6}}else if(e.t<0){if(e.n++%2)ring(e,10,115,e.a);else fan(e,e.a,5,1,160);e.st=0;e.t=rnd(2,2.8)}break;
 case'totem':if(e.st===0){if(e.t<0){e.st=1;e.t=1.6;e.n=0;e.q=A}}else{e.n-=dt;e.q+=dt*1.6;if(e.n<=0){e.n=.2;for(let i=0;i<3;i++)shot(e,e.q+i*TAU/3,125)}if(e.t<0){e.st=0;e.t=rnd(1.6,2.2)}}break;
 case'eh':ehAI(e,dt,dx,dy,d,A);break;
 case'boss':bossAI(e,dt,dx,dy,d,A)}}
function bossAI(e,dt,dx,dy,d,A){const rage=e.hp<e.mx*.5,q=rage?1.25:1;e.t-=dt*(q-1);if(rage&&!e.rg){e.rg=1;shake=10;sfx('boom');say('Raserei!');ring(e,16,130)}
 if(!e.act){e.a=A;if(d>70)go(e,dx,dy,e.sp*q,dt);if(e.t<0){const p=bio().p;e.act=p[e.pi++%p.length];e.n=0;e.st=1;e.t=.55;if(e.act==='summon'&&E.length>4)e.act='fan'}return}
 const end=()=>{e.act=null;e.st=0;e.t=rage?.8:1.25;e.z=0},s=G.stage;
 switch(e.act){
 case'ring':if(e.t<0){ring(e,12+Math.min(s,5)*2,135,e.n*.14);e.t=.5;if(++e.n>(rage?3:2))end()}break;
 case'fan':if(e.t<0){fan(e,A,rage?7:5,.95,190);e.t=.42;if(++e.n>(rage?3:2))end()}break;
 case'spiral':if(e.st===1){if(e.t<0){e.st=2;e.t=2.4;e.q=A;e.c=0}}else{e.q+=dt*2.1;e.c-=dt;if(e.c<0){e.c=.11;sfx('shot');for(let i=0;i<(rage?3:2);i++)shot(e,e.q+i*TAU/(rage?3:2),150)}if(e.t<0)end()}break;
 case'slam':if(e.st===1){if(e.t<0){e.st=2;e.T=e.t=.85;e.ox=e.x;e.oy=e.y;e.tx=P.x;e.ty=P.y;Z.push({x:P.x,y:P.y,r:82,T:.85/q,t:0,d:e.dmg*1.25,o:e,p:1})}}else{const k=clamp(1-e.t/e.T,0,1);e.x=e.ox+(e.tx-e.ox)*k;e.y=e.oy+(e.ty-e.oy)*k;e.z=Math.sin(k*Math.PI)*130;if(e.t<0){e.z=0;ring(e,10+Math.min(s,4),125,rnd(0,1));if(++e.n>=(rage?3:2))end();else{e.st=1;e.t=.4}}}break;
 case'charge':if(e.st===1){e.st=4;e.t=.6;e.a=A}else if(e.st===4){if(e.t<0){e.st=2;e.t=.65}}else{e.x+=Math.cos(e.a)*480*dt;e.y+=Math.sin(e.a)*480*dt;if(e.bump||e.t<0){if(e.bump){ring(e,10,125);shake=8}if(++e.n>=(rage?3:2))end();else e.st=1}}break;
 case'zones':if(e.t<0){const r=room();zone(clamp(P.x+P.mvx*.35+rnd(-25,25),30,r.W-30),clamp(P.y+P.mvy*.35+rnd(-25,25),30,r.H-30),58,.95,e.dmg,e);zone(rnd(50,r.W-50),rnd(50,r.H-50),58,.95,e.dmg,e);e.t=.32;if(++e.n>=(rage?8:6))end()}break;
 case'summon':if(e.t<0){const k=bio().m;for(let i=0;i<(k==='boar'?2:3);i++)spawn(k,true);sfx('door');end()}}}
function solid(e,rad){const r=room();e.bump=false;for(const o of r.o){const dx=e.x-o.x,dy=e.y-o.y,d=hyp(dx,dy)||1,m=o.r+rad*.8;if(d<m){e.x=o.x+dx/d*m;e.y=o.y+dy/d*m;e.bump=true}}propsSolid(e,rad);
 const a=rad,b=r.W-rad,c=rad,f=r.H-rad*.7;if(e.x<a||e.x>b||e.y<c||e.y>f)e.bump=true;if(r.dia){const dx=e.x-MC,dy=e.y-MC,m=Math.abs(dx)+Math.abs(dy),lim=r.dia-rad;if(m>lim){const k=lim/m;e.x=MC+dx*k;e.y=MC+dy*k;e.bump=true}}return[a,b,c,f]}
function pose(dt){P.rgG=(P.rgG||0)+((P.rgT>0?1:0)-(P.rgG||0))*(1-Math.exp(-(P.rgT>0?7:4)*dt));if(ranged()){P.ra=0;P.ln*=Math.exp(-9*dt);P.sqz*=Math.exp(-13*dt);return}if(P.fy>0){P.ra=(P.ra||0)+dt*24;P.ln=0;return}if(P.lg>0){P.ra=0;P.ln=.7;return}const rest=Math.cos(P.f)<0?.9:-.9,sd=P.side||1,ez=(a,k)=>P.ra+=(a-P.ra)*(1-Math.exp(-k*dt));if(P.ra==null)P.ra=rest;
 if(P.wu>0){ez(-2.2*sd,38);P.ln+=(-.6-P.ln)*(1-Math.exp(-30*dt));P.sqz+=(-.1-P.sqz)*(1-Math.exp(-30*dt))}
 else{P.ln*=Math.exp(-9*dt);P.sqz*=Math.exp(-13*dt);if(P.sw>0){const p=1-Math.pow(P.sw/P.swm,3);P.ra=P.whirl?sd*(p*TAU-2.2):sd*(-2.2+p*4)}else{if(Math.abs(P.ra)>Math.PI)P.ra-=Math.sign(P.ra)*TAU;ez(rest,P.cd>.12?5:14)}}}
function stepP(dt,r){
 for(const k of['cd','dash','dcd','inv','sw','bkb','sat','thorn','flash','ps','aimT','slw','stn','selT','rgT','arm','evd'])P[k]=Math.max(0,P[k]-dt);for(const k in G.cds)G.cds[k]=Math.max(0,G.cds[k]-dt);P.lsb=Math.max(0,P.lsb-S.hp*.05*dt);
 if(G.moba){mobaStep(dt);if(mode!=='play')return}if(P.ifs){const f=P.ifs,e=f.e;f.t-=dt;if(okT(e)){P.x=e.x;P.y=e.y+2}if(f.t<=0||!okT(e)){const x=P.x,y=P.y;P.ifs=null;for(const q of E)if(okT(q)&&hyp(q.x-x,q.y-y)<150+q.r)dmgE(q,S.dmg*([0,4,6][f.r]+(has('aghs')?1.5:0)),{proc:1,ls:0,kb:300});heal(S.hp*[0,.25,.35][f.r],true);P.inv=Math.max(P.inv,.5);FX.push({k:'r',x,y,R:150,l:.35,m:.35});puff(x,y,'#7fd08a',24,260);puff(x,y,'#c0392b',16,200);blood(x,y,-Math.PI/2,26,2);sfx('boom');shake=12;stop=.08;zoom=.08}}
 gurtStep(dt);
 if(P.armOn&&!(P.arm>0)){P.armOn=0;calc()}if(P.arm>0)G.hp=Math.max(Math.min(G.hp,S.hp*.1),G.hp-S.hp*.02*dt);
 if(lock&&!(P.rot&&G.sk.rot))heal(S.rg*dt);
 if(P.asn){P.ux=P.uy=0;const e=P.asn.e;if(e.hp<=0||e.dead){P.asn=null}else{P.f=Math.atan2(e.y-P.y,e.x-P.x);P.asn.t-=dt;if(P.asn.t<=0){const a=P.f,r=P.asn.r;PB.push({kind:'as',tg:e,x:P.x+Math.cos(a)*30,y:P.y-8+Math.sin(a)*24,vx:Math.cos(a)*1600,vy:Math.sin(a)*1600,d:S.dmg*[0,6,9][r],st:[0,1,1.5][r],R:3000,tr:0,hit:[],l:1});FX.push({k:'mf',x:P.x+Math.cos(a)*30,y:P.y-8+Math.sin(a)*24,a,big:1,l:.12,m:.12});P.vx-=Math.cos(a)*160;P.vy-=Math.sin(a)*160;sfx('boom');shake=8;P.asn=null}}}
 for(const b of PB){if(b.tg&&b.tg.hp>0&&!b.tg.dead){const a=Math.atan2(b.tg.y-b.y,b.tg.x-b.x),v=hyp(b.vx,b.vy);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}const st=hyp(b.vx,b.vy)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.tr+=st;b.sp=(b.sp||0)+dt*30;
  if(b.tr>b.R||b.x<0||b.y<0||b.x>r.W||b.y>r.H||(!b.tg&&r.o.some(o=>hyp(o.x-b.x,o.y-b.y)<o.r))||(!b.tg&&propsShot(b))){b.l=0;puff(b.x,b.y,'#f3dfc0',2,50);continue}
  for(const e of E)if(e.hp>0&&e.born<=0&&!(e.z>30)&&!b.hit.includes(e)&&(!b.tg||e===b.tg)&&hyp(e.x-b.x,e.y-b.y)<e.r+7){b.hit.push(e);hitShot(e,b);if(!b.pierce||b.kind){b.l=0;break}}}
 PB=PB.filter(b=>b.l);
 for(const z of PZ){z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=.25;for(const e of E)if(e.hp>0&&e.born<=0&&!e.heavy&&hyp(e.x-z.x,e.y-z.y)<z.R+e.r*.5){dmgE(e,S.dmg*[0,.5,.8,1.1][z.r]*.25,{crit:false,kb:0});slowE(e,.4,1-[0,.25,.3,.35][z.r])}}}PZ=PZ.filter(z=>z.t>0);G.mp=Math.min(S.mp,G.mp+S.mr*dt);
 if(P.om){P.ux=P.uy=0;P.om.t-=dt;if(P.om.t<=0){const o=P.om,cs=E.filter(e=>e.hp>0&&e.born<=0&&!(e.z>30)&&!e.heavy&&hyp(e.x-P.x,e.y-P.y)<380);if(!o.n||!cs.length){P.om=null;P.inv=Math.max(P.inv,.4);P.cd=.2}else{let q=cs.filter(e=>e!==o.last);const e=pick(q.length?q:cs);o.last=e;const a=rnd(0,TAU),x0=P.x,y0=P.y,rr=room();P.x=clamp(e.x+Math.cos(a)*(e.r+22),16,rr.W-16);P.y=clamp(e.y+Math.sin(a)*(e.r+22),20,rr.H-16);P.f=Math.atan2(e.y-P.y,e.x-P.x);P.side=-(P.side||1);P.swm=.14;P.sw=.1;P.whirl=0;const fin=o.n===1;FX.push({k:'gh',x:x0,y:y0,f:P.f,l:.32,m:.32});FX.push({k:'v',x0,y0,x1:P.x,y1:P.y,l:.32,m:.32});FX.push({k:'os',x:e.x,y:e.y-e.r*.3,R:e.r+(fin?50:30),c:Array.from({length:fin?5:3},(_,i)=>({a:P.f+rnd(-1.4,1.4),d:i*.07,w:rnd(.8,1.2)})),l:fin?.7:.5,m:fin?.7:.5});dmgE(e,S.dmg*1.6*(fin?1.5:1),{proc:1,ls:1,kb:fin?320:120});sparks(e.x,e.y,P.f,fin?16:10);e.sq=.2;e.sa=P.f;if(e.k!=='boss')e.stg=.4;sfx('heavy');sfx('crit');if(fin){sfx('boom');wflash=.5;zoom=.12}stop=Math.max(stop,fin?.12:.06);shake=Math.max(shake,fin?12:7);o.n--;o.t=.15}}}
 if(P.fy>0){P.fy-=dt;P.ft-=dt;if(P.ft<=0){P.ft=.25;sfx('swing');for(const e of E)if(e.hp>0&&e.born<=0&&!(e.z>30)&&hyp(e.x-P.x,e.y-P.y)<e.r+92){dmgE(e,S.dmg*[0,1.6,2.2,2.8][G.sk.fury]*.25,{kb:70,ls:.3});sparks(e.x,e.y,rnd(0,TAU),2)}}}
 if(Wd){Wd.t-=dt;const d=hyp(P.x-Wd.x,P.y-Wd.y);if(d>70){const q=1-Math.exp(-2.5*dt);Wd.x+=(P.x-Wd.x)*q;Wd.y+=(P.y+20-Wd.y)*q}if(d<170)heal(S.hp*Wd.h*dt);if(Wd.t<=0){puff(Wd.x,Wd.y,'#7fd08a',8);Wd=null}}
  const top=HEROES[G.hero].ms*S.ms*(P.slw>0?.6:1),mm=P.om||P.asn||P.ifs||P.dead||P.stn>0||P.dm||P.pl?0:hyp(In.mx,In.my),mag=clamp((mm-.1)/.75,0,1),slow=P.wu>0?.5:P.sw>0?.65:1,gx=mm?In.mx/mm*mag*top*slow:0,gy=mm?In.my/mm*mag*top*slow:0,acc=1-Math.exp(-(mag?13:17)*dt);
 if(P.dash>0){const p=1-P.dash/RT,v=top*4.3*(1-p*.82);P.ux=Math.cos(P.da)*v;P.uy=Math.sin(P.da)*v;P.x+=P.ux*dt;P.y+=P.uy*dt;if(P.dash-dt<=0){P.ux*=.38;P.uy*=.38;puff(P.x,P.y+10,'#e9dcc0',4,70)}
  if(has('phase'))for(const e of E)if(!P.hit.includes(e)&&hyp(e.x-P.x,e.y-P.y)<e.r+18){P.hit.push(e);dmgE(e,S.dmg*.8,{kb:80})}if((P.dp+=dt)>.05){P.dp=0;puff(P.x-Math.cos(P.da)*6,P.y+12,'#e9dcc0',2,40)}}
 else if(P.lg>0){P.lg-=dt;const v=950;P.ux=Math.cos(P.la)*v;P.uy=Math.sin(P.la)*v;P.x+=P.ux*dt;P.y+=P.uy*dt;P.lv.x1=P.x;P.lv.y1=P.y;P.lv.l=P.lv.m;
  for(const e of E)if(!P.lh.includes(e)&&e.hp>0&&e.born<=0&&!(e.z>30)&&hyp(e.x-P.x,e.y-P.y)<e.r+30){P.lh.push(e);const r=G.sk.lunge;dmgE(e,S.dmg*LM[r],{proc:1,ls:1,kb:260});sparks(e.x,e.y,P.la,8);e.sq=.2;e.sa=P.la;if(e.k!=='boss')e.stg=r>=3?1:.3;stop=Math.max(stop,.07);sfx('heavy');shake=Math.max(shake,7)}
  if(P.lg<=0){P.ux*=.25;P.uy*=.25;P.cd=Math.max(P.cd,.15)}}
 else{P.ux+=(gx-P.ux)*acc;P.uy+=(gy-P.uy)*acc;P.x+=P.ux*dt;P.y+=P.uy*dt;
  if(ranged()&&In.atk){const t=selT();if(!t&&In.aj&&hyp(In.aj.dx,In.aj.dy)>12)P.f=Math.atan2(In.aj.dy,In.aj.dx);if(t){let d=Math.atan2(t.y-P.y,t.x-P.x)-P.f;d=Math.atan2(Math.sin(d),Math.cos(d));P.f+=d*(1-Math.exp(-25*dt))}}
  else if(mag&&P.sw<=0&&P.wu<=0&&!(In.mouse&&In.mouse.on)){let d=Math.atan2(gy,gx)-P.f;d=Math.atan2(Math.sin(d),Math.cos(d));P.f+=d*(1-Math.exp(-22*dt))}}
 P.mvx=P.ux;P.mvy=P.uy;const sp=hyp(P.ux,P.uy),w0=P.walk;P.amp=clamp(sp/top,0,1);if(sp>8&&P.dash<=0)P.walk+=sp*dt/15;else P.walk*=Math.exp(-10*dt);if(P.dash<=0&&P.amp>.6&&Math.floor(w0/Math.PI)!==Math.floor(P.walk/Math.PI))puff(P.x-P.ux*.04,P.y+13,'#e9dcc0',1,25);
 P.x+=P.vx*dt;P.y+=P.vy*dt;P.vx*=Math.exp(-11*dt);P.vy*=Math.exp(-11*dt);
 const L=solid(P,15);for(const d in r.d){if(lock)break;if(d==='n'||d==='s'){if(Math.abs(P.x-r.W/2)<32&&(d==='n'?P.y<L[2]+2:P.y>L[3]-2)){if(d==='n')L[2]=-60;else L[3]=r.H+60;if(P.y<0||P.y>r.H)P.x=clamp(P.x,r.W/2-24,r.W/2+24);if(P.y<-26||P.y>r.H+22){enter(r.d[d],OPP[d]);return}}}
  else if(Math.abs(P.y-r.H/2)<32&&(d==='w'?P.x<L[0]+2:P.x>L[1]-2)){if(d==='w')L[0]=-60;else L[1]=r.W+60;if(P.x<0||P.x>r.W)P.y=clamp(P.y,r.H/2-24,r.H/2+24);if(P.x<-24||P.x>r.W+24){enter(r.d[d],OPP[d]);return}}}
 P.x=clamp(P.x,L[0],L[1]);P.y=clamp(P.y,L[2],L[3]);
 if(P.wu>0){P.wu-=dt;if(P.wu<=0){P.wu=0;strike();if(mode!=='play')return}}else if((In.atk||autoCrate())&&P.cd<=0&&P.dash<=0&&!(P.lg>0)&&!P.om&&!P.asn&&!(P.fy>0)&&!P.dead&&!P.ifs&&!(P.stn>0)&&!P.dm&&!P.pl)attack();
 pose(dt);
 if(P.sw>0&&P.blk&&P.swm-P.sw<.08)for(const b of B){const q=hyp(b.x-P.x,b.y-P.y);if(b.l>0&&q<P.R*.8&&angd(Math.atan2(b.y-P.y,b.x-P.x),P.f)<.6){b.l=0;P.blk=0;puff(b.x,b.y,'#fff',4,90);sparks(b.x,b.y,Math.atan2(b.y-P.y,b.x-P.x),4);pop(b.x,b.y-12,'abgewehrt','#fff');break}}}
function step(dt){clock+=dt;G.time+=dt;const r=room();
 if(G.coop){const en=ENT;for(const x of PL){setCtx(x);stepP(dt,r);if(mode!=='play'||ENT!==en){setCtx(PL[0]);return}}coopRev(dt);setCtx(PL[0])}else{const en=ENT;stepP(dt,r);if(mode!=='play'||ENT!==en)return}
 for(const e of E){if(e.dead)continue;if(e.born>0){e.born-=dt;continue}if(G.coop)setCtx(tgtC(e));e.fl=Math.max(0,e.fl-dt);e.am=Math.max(0,e.am-dt);e.ph+=dt;if(e.sl>0)e.sl-=dt;if(e.wd>0)e.wd-=dt;if(e.shk>0)e.shk-=dt;e.sq=Math.max(0,(e.sq||0)-dt);
  if(e.stg>0&&e.k!=='boss'&&e.k!=='totem'&&!e.heavy)e.stg-=dt;else ai(e,dt*(e.sl>0?e.slf??1:1));if(mode!=='play')return;if(e.dead)continue;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=Math.exp(-9*dt);e.vy*=Math.exp(-9*dt);
  for(const q of E)if(!e.mb&&q!==e&&q.born<=0&&!q.dead&&e.k!=='totem'&&e.k!=='boss'){const dx=e.x-q.x,dy=e.y-q.y,d=hyp(dx,dy)||1,mm=(e.r+q.r)*.85;if(d<mm){e.x+=dx/d*(mm-d)*.5;e.y+=dy/d*(mm-d)*.5}}
  if(e.z>0||e.heavy){}else{const l=solid(e,e.r);e.x=clamp(e.x,l[0],l[1]);e.y=clamp(e.y,l[2],l[3])}
  if(has('rad')&&hyp(e.x-P.x,e.y-P.y)<135){e.burn+=dt;dmgE(e,24*dt,{quiet:true,crit:false});if(e.burn>.5){e.burn=0;if(!e.dead)pop(e.x,e.y-e.r,'12','#ffb35c')}}
  if(!e.mb&&!e.dead&&!(e.z>30)&&e.k!=='bomber'&&e.k!=='eh'&&hyp(e.x-P.x,e.y-P.y)<e.r+11)hurt(e.dmg*(e.st===2&&(e.k==='boar'||e.k==='boss')?1.3:1),'p',e);if(mode!=='play'){if(G.coop)setCtx(PL[0]);return}}if(G.coop)setCtx(PL[0]);
 for(const b of B){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.x<0||b.y<0||b.x>r.W||b.y>r.H||r.o.some(o=>hyp(o.x-b.x,o.y-b.y)<o.r))b.l=0;else if(b.l>0)for(const x of(G.coop?PL:[0])){if(x)setCtx(x);if(!P.dead&&P.dash<=.07&&!(P.lg>0)&&!P.om&&hyp(b.x-P.x,b.y-P.y)<b.r+10){b.l=0;hurt(b.d,'m',b.o);break}}if(G.coop)setCtx(PL[0]);if(mode!=='play')return}
 propsStep(dt);if(mode!=='play')return;
 for(const z of Z){z.t+=dt;if(z.t>=z.T){z.x0=1;boom(z);if(mode!=='play')return}}Z=Z.filter(z=>!z.x0);
 E=E.filter(e=>!e.dead);B=B.filter(b=>b.l>0);
 for(const f of FX){f.l-=dt;if(f.k==='p'||f.k==='l'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.94;f.vy*=.94}else if(f.k==='bd'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=650*dt;if(f.vy>0&&f.y>=f.gy){f.k='sp';f.y=f.gy;f.l=f.m=1.4;f.r*=1.8}}}FX=FX.filter(f=>f.l>0);for(const p of POP){p.l-=dt;p.y-=34*dt}POP=POP.filter(p=>p.l>0);
 for(const c of COIN){c.t+=dt;if(G.coop)setCtx(nearC(c));const dx=P.x-c.x,dy=P.y-c.y,d=hyp(dx,dy)||1;if(c.t>.45&&(d<80||!lock)){c.vx=dx/d*460;c.vy=dy/d*460}else{c.vx*=Math.exp(-5*dt);c.vy*=Math.exp(-5*dt)}c.x=clamp(c.x+c.vx*dt,6,r.W-6);c.y=clamp(c.y+c.vy*dt,6,r.H-6);if(c.t>.3&&d<18&&!(c.h&&G.hp>=S.hp&&lock)){c.g=1;take(c);sfx('coin')}}if(G.coop)setCtx(PL[0]);COIN=COIN.filter(c=>!c.g);
 if(G.sand){if(G.tut)tutStep(dt);G.sT=(G.sT||0)-dt;if(G.sEn&&G.sT<=0&&E.filter(e=>e.k!=='boss').length<(G.tlim?4:6)){G.sT=.7;const t=E.some(e=>e.k==='totem');spawn(pick(['slime','archer','bomber','boar','shaman',...(t?[]:['totem'])]))}}
 else if(lock&&!E.length){if(waves.length)nextWave();else{lock=false;r.ok=true;B=[];Z=[];sfx('clear');say(r.t==='boss'?'Boss besiegt':'Sauber!');if(r.t==='boss')portal=1;drawMap();save()}}
 const anyN=(x,y,d)=>G.coop?PL.some(q=>!q.P.dead&&hyp(q.P.x-x,q.P.y-y)<d):hyp(P.x-x,P.y-y)<d;
 if(r.t==='chest'&&!r.took&&anyN(r.W/2,r.H*.42,46)){r.took=true;sfx('clear');dropGold(r.W/2,r.H*.42,45*mulG(G.stage));COIN.push({x:r.W/2,y:r.H*.42,vx:50,vy:90,h:15,t:0})}
 if(portal&&!COIN.length&&anyN(r.W/2,r.H*.5,26)){if(G.stage===3&&!G.win){G.win=true;finish(true)}else descend()}}

/* ================= КООПЕРАТИВ ================= */
let PL=[],LOC=null,CUR=null,ENT=0;
function setCtx(c){if(!c)return;if(c!==CUR){if(CUR){CUR.P=P;CUR.G=G;CUR.S=S;CUR.Wd=Wd;CUR.PB=PB;CUR.PZ=PZ;CUR.SKO=SKO;CUR.SKB=SKB}CUR=c;P=c.P;G=c.G;S=c.S;Wd=c.Wd;PB=c.PB;PZ=c.PZ;SKO=c.SKO;SKB=c.SKB}In=c.In||In}
const tgtC=e=>{let b=null,m=1e9;for(const x of PL){if(x.P.dead)continue;const d=hyp(x.P.x-e.x,x.P.y-e.y);if(d<m){m=d;b=x}}return b||PL[0]};
const nearC=c=>tgtC(c);
const isRem=()=>G&&G.coop&&CUR!==LOC;
function coopRev(dt){for(const x of PL){if(!x.P.dead)continue;const h=PL.find(y=>y!==x&&!y.P.dead&&hyp(y.P.x-x.P.x,y.P.y-x.P.y)<60);x.P.rv=Math.max(0,(x.P.rv||0)+(h?dt:-dt*.5));if(x.P.rv>=3){setCtx(x);P.dead=false;P.rv=0;G.hp=S.hp*.4;P.inv=1.5;pop(P.x,P.y-50,'Wieder im Kampf!','#8fe07a',true);puff(P.x,P.y,'#8fe07a',16,160);sfx('clear')}}}
function coopXp(v){if(!G.coop)return gainXp(v);const k=CUR;for(const x of PL){setCtx(x);gainXp(v)}setCtx(k)}
const NET={ws:null,me:0,code:'',on:false,T:0,D:4,IN:[{},{}],q:[],acc:0,peer:false,heroes:['bran','gurt'],stall:0,exec:false,SR:null,hs:{},warn:0};
const TK=1/30;
function netURL(){return(location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws'}
function netSend(d){if(NET.ws&&NET.ws.readyState===1)NET.ws.send(JSON.stringify({t:'m',d}))}
function netOpen(cb){if(NET.ws&&NET.ws.readyState===1)return cb();let ws;try{ws=new WebSocket(netURL())}catch{return coopMsg('Verbindung zum Server fehlgeschlagen.',1)}coopMsg('Verbinde mit dem Server …');
 const to=setTimeout(()=>{if(ws.readyState!==1){try{ws.close()}catch{}coopMsg('Der Server antwortet nicht. Koop funktioniert nur in der Spielversion auf deinem eigenen Server (Render). Falls der Server geschlafen hat, warte eine Minute und versuch es erneut.',1)}},12000);
 let op=false;ws.onopen=()=>{op=true;clearTimeout(to);NET.ws=ws;cb()};ws.onerror=()=>{if(!op){clearTimeout(to);coopMsg('Koop funktioniert nur in der Spielversion auf deinem eigenen Server (Render), nicht in Claude. Falls der Server geschlafen hat, warte eine Minute und versuch es erneut.',1)}};ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}netMsg(m)};
 ws.onclose=()=>{if(NET.ws===ws){NET.ws=null;NET.peer=false;if(NET.on&&mode!=='end'&&mode!=='menu')coopLost('Verbindung zum Server verloren');else coopUI()}}}
function netMsg(m){if(m.t==='room'){NET.code=m.code;NET.me=m.idx;NET.peer=m.idx===1;if(NET.me===1){if(!isUnl(SELH))SELH='bran';NET.heroes[1]=SELH;netSend({k:'h',h:SELH,m:META.up})}coopUI()}
 else if(m.t==='peer'){NET.peer=true;netSend({k:'h',h:NET.heroes[NET.me],m:META.up});coopUI();sfx('door')}
 else if(m.t==='left'){NET.peer=false;if(NET.on&&mode!=='end'&&mode!=='menu')coopLost('Dein Partner hat das Spiel verlassen');else{if(NET.me===1){coopMsg('Der Raum-Host ist gegangen.',1);NET.code=''}coopUI()}}
 else if(m.t==='err')coopMsg(m.msg,1);
 else if(m.t==='m'){const d=m.d,o=1-NET.me;if(!d)return;
  if(d.k==='h'&&HEROES[d.h]){NET.heroes[o]=d.h;NET.metas=NET.metas||[{},{}];if(d.m)NET.metas[o]=d.m;coopUI()}
  else if(d.k==='start'&&NET.me===1)coopStart(d.seed,d.heroes,d.metas);
  else if(d.k==='i'){NET.IN[o][d.T]=d.f}
  else if(d.k==='x'){const mine=NET.hs[d.T];if(mine!=null&&mine!==d.h&&NET.on){NET.warn=3;NET.dsc=(NET.dsc||0)+1;if(NET.me===0)netSend({k:'sync',T:NET.T,s:snapW()})}else if(mine==null)NET.hs['p'+d.T]=d.h}
  else if(d.k==='sync'&&NET.me===1)NET.pend=d}}
function snapW(){const sp=v=>JSON.parse(JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&(x.k==='eh'||x.k||x.e||x.tg||x.s)&&k&&['tg','e','s','o','last','camp','avo','ob','hit','lh'].includes(k)?undefined:x));
 return{E:sp(E),COIN:sp(COIN),waves:sp(waves),lock,portal,W:{cur:G.cur,stage:G.stage},ok:G.rooms.map(q=>[q.ok,q.took,q.seen]),P:PL.map(x=>({P:sp(x.P),G:JSON.parse(JSON.stringify({hp:x.G.hp,mp:x.G.mp,gold:x.G.gold,inv:x.G.inv,lvl:x.G.lvl,xp:x.G.xp,sk:x.G.sk,heap:x.G.heap||0}))}))}}
function applySync(d){const w=d.s;E=w.E;COIN=w.COIN;waves=w.waves;lock=w.lock;portal=w.portal;if(G.cur!==w.W.cur||G.stage!==w.W.stage){G.stage=w.W.stage;G.cur=w.W.cur;cache=null}w.ok.forEach((v,i)=>{const q=G.rooms[i];if(q){q.ok=v[0];q.took=v[1];q.seen=v[2]}});
 w.P.forEach((v,i)=>{const x=PL[i];Object.assign(x.P,v.P,{hk:null,dm:null,pl:null,om:null,ifs:null,asn:null,hit:[]});Object.assign(x.G,v.G);setCtx(x);calc()});setCtx(LOC);In=LIVE;hud.lk='';actBar();drawMap()}
function hsh(){let h=E.length*7+COIN.length*3;for(const e of E)h+=e.x*1.3+e.y*.7+e.hp;for(const x of PL)h+=x.P.x+x.P.y+x.G.hp+x.G.gold;return Math.round(h*10)}
function coopStart(seed,heroes,metas){metas=metas||[{},{}];NET.heroes=heroes;NET.on=true;NET.T=0;NET.IN=[{},{}];NET.q=[];NET.acc=0;NET.hs={};NET.pend=null;for(let t=0;t<NET.D;t++){NET.IN[0][t]={mx:0,my:0,atk:0,c:[]};NET.IN[1][t]={mx:0,my:0,atk:0,c:[]}}
 const R0=Math.random;NET.SR=mulb(seed);Math.random=NET.SR;try{const W={rooms:[],cur:0,stage:0,time:0,win:false};CUR=null;
  PL=heroes.map((h,i)=>{const mt=metas[i]||{};const g={v:1,coop:1,hero:h,meta:{...mt},hp:100,gold:100+40*(mt.gold||0),inv:[],lvl:1,xp:0,sk:{},cds:{},bkbT:4.5,kills:0,earned:0};for(const k of['rooms','cur','stage','time','win'])Object.defineProperty(g,k,{get:()=>W[k],set:v=>{W[k]=v},enumerable:true});
   return{i,G:g,P:{f:0,n:0},S:null,Wd:null,PB:[],PZ:[],SKO:null,SKB:null,In:{mx:0,my:0,atk:false,key:{},joy:null,mouse:null}}});
  LOC=PL[NET.me];for(const x of PL){setCtx(x);setHero();S=null;calc();G.hp=S.hp;G.mp=S.mp}setCtx(PL[0]);E=[];B=[];Z=[];COIN=[];FX=[];POP=[];newStage(0)}finally{Math.random=R0}
 setCtx(LOC);In=LIVE;$('coop').hidden=true;$('hsel').hidden=true;start();$('ally').hidden=false;say('Koop: Steigt gemeinsam hinab!')}
function sampleIn(){const t=mode==='play';return{mx:t?Math.round(In.mx*100)/100:0,my:t?Math.round(In.my*100)/100:0,atk:t&&In.atk?1:0,c:NET.q.splice(0)}}
function runTick(){const lm=mode,R0=Math.random;Math.random=NET.SR;mode='play';let ui=false;
 try{for(let i=0;i<PL.length;i++){const f=NET.IN[i][NET.T],x=PL[i];x.In={mx:f.mx,my:f.my,atk:!!f.atk,key:{},joy:null,mouse:null,aj:null};if(f.c&&f.c.length){setCtx(x);NET.exec=true;for(const c of f.c){try{const fn=CMD[c[0]];if(fn)fn(...c.slice(1))}catch(e){}}NET.exec=false;if(x===LOC)ui=true}}
  setCtx(LOC);for(let k=0;k<2&&mode==='play';k++)step(TK/2)}
 finally{NET.exec=false;Math.random=R0;setCtx(LOC);In=LIVE;if(mode==='play')mode=lm}
 delete NET.IN[0][NET.T];delete NET.IN[1][NET.T];NET.T++;
 if(NET.T%60===0){const h=hsh();NET.hs[NET.T]=h;netSend({k:'x',T:NET.T,h});const p=NET.hs['p'+NET.T];if(p!=null&&p!==h){NET.warn=3;if(NET.me===0)netSend({k:'sync',T:NET.T,s:snapW()})}for(const k in NET.hs)if(+String(k).replace('p','')<NET.T-600)delete NET.hs[k]}
 if(NET.pend&&NET.pend.T<=NET.T){applySync(NET.pend);NET.pend=null}
 if(ui){hud.lk='';actBar();if(!$('shop').hidden)shopUI();if(!$('skl').hidden)skUI()}}
function netLoop(dt){if(!NET.on)return;NET.acc=Math.min(NET.acc+dt,.3);let n=0;
 while(NET.acc>=TK&&n<6){const tt=NET.T+NET.D;if(!NET.IN[NET.me][tt]){const f=sampleIn();NET.IN[NET.me][tt]=f;netSend({k:'i',T:tt,f})}if(!NET.IN[0][NET.T]||!NET.IN[1][NET.T])break;runTick();NET.acc-=TK;n++;if(!NET.on)break}
 if(n)NET.stall=0;else NET.stall+=dt;$('nwait').hidden=NET.stall<.6;if(NET.warn>0)NET.warn-=dt}
function coopLost(msg){NET.on=false;mode='end';$('end').hidden=false;$('et').textContent='Spiel unterbrochen';$('ep').textContent=msg+'.';$('deep').hidden=true;$('est').innerHTML='';$('einv').innerHTML='';$('nwait').hidden=true;$('ally').hidden=true}
function coopLeave(){NET.on=false;try{NET.ws&&NET.ws.send(JSON.stringify({t:'leave'}))}catch{}NET.code='';NET.peer=false;PL=[];LOC=CUR=null;$('ally').hidden=true;$('nwait').hidden=true}
const CMD={dash,useSk,use,buy,sell,learn,pickTal};
for(const n of Object.keys(CMD)){const f=CMD[n],w=function(...a){if(G&&G.coop&&NET.on&&!NET.exec){NET.q.push([n,...a]);return n==='learn'||n==='buy'||n==='pickTal'?false:undefined}return f(...a)};if(n==='dash')dash=w;else if(n==='useSk'){w.t=0;useSk=w}else if(n==='use')use=w;else if(n==='buy')buy=w;else if(n==='sell')sell=w;else if(n==='pickTal')pickTal=w;else learn=w}
function coopMsg(t,err){const e=$('cmsg');if(e){e.textContent=t;e.className=err?'err':''}}
function coopUI(){if($('coop').hidden)return;const on=!!NET.code;$('cstart').hidden=on;$('croom').hidden=!on;
 if(on){$('ccode').textContent=NET.code;$('cpl').innerHTML=[0,1].map(i=>{const h=NET.heroes[i],here=i===0||NET.peer;return`<div class="cp${here?'':' wait'}" style="--hc:${here?HCOL[h]:'#3a2a30'}"><b>${i===NET.me?'Du':i===0?'Host':'Partner'}</b>${here?`<canvas width="120" height="120" data-h="${h}"></canvas><span>${HEROES[h].name}</span>`:'<span>Warten …</span>'}</div>`}).join('');
  for(const cv2 of $('cpl').querySelectorAll('canvas')){const q=cv2.getContext('2d');q.scale(2,2);q.lineJoin='round';q.translate(30,44);hero(q,0,0,.3,{h:cv2.dataset.h,ns:1})}
  $('chero').innerHTML=HID.map(k=>`<button data-h="${k}" class="${k===NET.heroes[NET.me]?'on':''}${isUnl(k)?'':' lk'}" style="--hc:${HCOL[k]}">${isUnl(k)?'':'🔒 '}${HEROES[k].name}</button>`).join('');
  $('cgo').hidden=NET.me!==0;$('cgo').disabled=!NET.peer;$('cgo').textContent=NET.peer?'Starten':'Warte auf Partner …';
  coopMsg(NET.me===0?(NET.peer?'Dein Partner ist da. Wählt Helden und legt los.':'Schick deinem Partner den Code oder Link.'):'Warte, bis der Host das Spiel startet.')}}
function openCoop(){$('modes').hidden=true;$('coop').hidden=false;if(!isUnl(SELH))SELH='bran';NET.heroes[0]=NET.heroes[1]=SELH;NET.metas=[{},{}];coopMsg('');coopUI();const m=/[?&]room=([A-Z0-9]{4})/i.exec(location.search);if(m&&!NET.code){$('cin').value=m[1].toUpperCase()}}
$('cnew').onclick=()=>netOpen(()=>NET.ws.send(JSON.stringify({t:'create'})));
$('cjoin').onclick=()=>{const c=$('cin').value.trim().toUpperCase();if(!/^[A-Z0-9]{4}$/.test(c))return coopMsg('Gib einen 4-stelligen Code ein.',1);netOpen(()=>NET.ws.send(JSON.stringify({t:'join',code:c})))};
$('cshare').onclick=async()=>{const u=location.origin+location.pathname+'?room='+NET.code;try{if(navigator.share){await navigator.share({title:'Shards of the Deep',text:'Komm in mein Koop-Spiel! Code: '+NET.code,url:u});return}await navigator.clipboard.writeText(u);coopMsg('Link kopiert.')}catch{}};
$('chero').onclick=e=>{const b=e.target.closest('button[data-h]');if(!b||!isUnl(b.dataset.h))return;NET.heroes[NET.me]=b.dataset.h;SELH=b.dataset.h;netSend({k:'h',h:SELH,m:META.up});coopUI();sfx('buy')};
$('cgo').onclick=()=>{if(NET.me!==0||!NET.peer)return;const seed=(Math.random()*2**31)|0;const hs=[...NET.heroes];const ms=[{...META.up},(NET.metas&&NET.metas[1])||{}];netSend({k:'start',seed,heroes:hs,metas:ms});coopStart(seed,hs,ms)};
$('cback').onclick=()=>{coopLeave();$('coop').hidden=true;$('modes').hidden=false};
$('mCoop').onclick=openCoop;
$('mmeta').onclick=openMeta;$('metab').onclick=()=>{$('meta').hidden=true;$('menu').hidden=false;menuHero()};
$('mupg').onclick=e=>{const b=e.target.closest('button[data-u]');if(!b)return;const u=UPG.find(x=>x[0]===b.dataset.u),c=upCost(u);if(upL(u[0])>=u[3]||META.sh<c)return;META.sh-=c;META.up[u[0]]=upL(u[0])+1;saveMeta();sfx('buy');metaUI()};
if(/[?&]room=[A-Z0-9]{4}/i.test(location.search))setTimeout(()=>{$('menu').hidden=true;openCoop();$('cjoin').click()},400);
function allyD(D){for(const x of PL){if(x===LOC)continue;const p=x.P,h=x.G.hero;D.push([p.y,()=>{if(p.rot&&x.G.sk.rot&&!p.dead)rotD(p.x,p.y);
  if(p.dead){c.save();c.translate(p.x,p.y+8);c.rotate(-1.35);c.globalAlpha=.75;hero(c,0,0,0,{h,amp:0,ns:1});c.restore();c.globalAlpha=1;const k=(p.rv||0)/3;c.beginPath();c.arc(p.x,p.y-36,15,-Math.PI/2,-Math.PI/2+TAU*k);c.lineWidth=5;c.strokeStyle='#8fe07a';c.stroke();el(c,p.x,p.y-36,10,10);c.fillStyle=INK;c.fill();c.font='900 12px Rubik,sans-serif';c.textAlign='center';c.fillStyle='#ff6a5e';c.fillText('+',p.x,p.y-32)}
  else{hero(c,p.x,p.y,p.f,{...p,vw:branV(p,p.f),h,rg:p.rgG||0,hkOut:!!p.hk});if(p.hk){const k=p.hk;hookD(p.x+Math.cos(k.a)*14,p.y-8+Math.sin(k.a)*8,p.x+Math.cos(k.a)*k.d,p.y-8+Math.sin(k.a)*k.d,k.a)}}
  c.font='700 12px Rubik,sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle=INK;const nm=HEROES[h].name;c.strokeText(nm,p.x,p.y-62);c.fillStyle='#8fe3e8';c.fillText(nm,p.x,p.y-62);barD(p.x,p.y-54,40,clamp(x.G.hp/x.S.hp,0,1),'#7fd08a')}])}}
let near=false;
function descend(){if(G.coop){const k=CUR;for(const x of PL){setCtx(x);if(P.dead){P.dead=false;G.hp=S.hp*.3}else G.hp=Math.min(S.hp,G.hp+S.hp*.4);G.mp=S.mp}setCtx(k)}else G.hp=Math.min(S.hp,G.hp+S.hp*.4);newStage(G.stage+1)}


/* ================= СОСТЯЗАНИЕ: 3 на 3 ================= */
const MC=1300,MDI=1150,FT=[[1300,2340],[1300,260]],THP=[[1300,2185],[1300,415]],
 LNS=[[[1235,2125],[330,1300],[1235,475]],[[1300,2110],[1300,490]],[[1365,2125],[2270,1300],[1365,475]]],
 TWP=[[[825,1756],[1300,1790],[1775,1756]],[[825,844],[1300,810],[1775,844]]],
 CMPS=[{x:1000,y:1455,ty:'slime'},{x:1600,y:1455,ty:'boar'},{x:1000,y:1145,ty:'shm'},{x:1600,y:1145,ty:'slime'}],
 TNM=['Morgenröte','Dämmerung'],TCOL=['#4fb3ff','#ff5a4a'],BB={bran:['phase','bmail','sy','bkb','daed','heart'],mira:['phase','crys','basher','daed','abyssal','fly'],grox:['phase','armlet','sy','basher','abyssal','sat'],gurt:['phase','vang','heart','shiva','bkb','aghs']};
let SPX=0,SPY=0,A=[],BOTS=[],MP=[],EZ=[],FO=[[],[]],MS={};const PT={isP:1,team:0,r:15};
const lnT=(t,l)=>t?[...LNS[l]].reverse():LNS[l],isH=t=>t&&(t.isP||t.k==='hb'),isS=t=>t&&(t.k==='tw'||t.k==='th'),alive=t=>t&&(t.isP?!P.dead:!t.dead&&t.hp>0);
const hr=t=>t.isP?G.hp/S.hp:t.hp/t.mx,dst=(a,b)=>hyp(a.x-b.x,a.y-b.y);
function mkU(team,k,x,y,o){const u=Object.assign({mb:1,team,k,x,y,r:14,hp:100,dmg:5,rng:30,acd:1,cd:0,sp:100,ar:0,born:0,st:0,t:0,a:team?Math.PI/2:-Math.PI/2,vx:0,vy:0,fl:0,am:0,ph:rnd(0,9),n:0,sl:0,walk:0,amp:0,rt:0,b:0,xp:0},o);u.mx=u.mx||u.hp;(team===0?A:E).push(u);return u}
function genTrees(r){const R=mulb(91),segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);return hyp(x-a[0]-dx*t,y-a[1]-dy*t)};
 for(let i=0;i<600&&r.o.length<95;i++){const x=200+R()*2200,y=200+R()*2200;if(Math.abs(x-MC)+Math.abs(y-MC)>MDI-60)continue;if(Math.abs(y-MC)<95)continue;
  if(LNS.some(L=>L.some((p,j)=>j&&segD(x,y,L[j-1],p)<125)))continue;if(CMPS.some(c=>hyp(c.x-x,c.y-y)<130))continue;if(FT.some(f=>hyp(f[0]-x,f[1]-y)<420))continue;if(r.o.some(o=>hyp(o.x-x,o.y-y)<70))continue;r.o.push({x,y,r:20+R()*8,tree:1})}}
function newMoba(){G={v:1,moba:1,hero:SELH,stage:0,hp:100,gold:120,inv:[],lvl:1,xp:0,sk:{},cds:{},bkbT:4.5,kills:0,deaths:0,earned:0,time:0,win:false,rooms:[],cur:0,sc:[0,0]};setHero();S=null;calc();G.hp=S.hp;G.mp=S.mp;Wd=null;PT.ks=PT.mk=0;PT.lk=-99;ANQ=[];clearTimeout(anT);anT=0;$('ann').hidden=true;
 const r={t:'moba',x:0,y:0,W:2600,H:2600,dia:MDI,o:[],d:{},ok:true,seen:true,took:true,sd:3};G.rooms=[r];genTrees(r);enter(0,null);lock=true;
 A=[];E=[];BOTS=[];MP=[];EZ=[];MS={wave:4,wn:0,mini:0,sec:0,camps:CMPS.map(c=>({...c,u:[],t:25}))};P.dead=false;P.x=FT[0][0];P.y=FT[0][1]-60;P.f=-Math.PI/2;
 for(const t of[0,1]){TWP[t].forEach((p,l)=>{const u=mkU(t,'tw',p[0],p[1],{r:30,hp:2600,ar:8,dmg:24,rng:290,sp:0,heavy:1,b:120,xp:110,lane:l,ramp:0,tk:0});r.o.push(u.ob={x:u.x,y:u.y,r:30})});
  const th=mkU(t,'th',THP[t][0],THP[t][1],{r:46,hp:4500,ar:10,sp:0,heavy:1,ivl:1});r.o.push(th.ob={x:th.x,y:th.y,r:44})}
 const mine=HID.filter(h=>h!==SELH).sort(()=>Math.random()-.5),foe=[...HID].sort(()=>Math.random()-.5).slice(0,3);mkBot(0,mine[0],0);mkBot(0,mine[1],2);foe.forEach((h,i)=>mkBot(1,h,i));
 drawMap();say('Zerstöre den feindlichen Thron')}
function mkBot(team,h,lane){const u=mkU(team,'hb',FT[team][0]+rnd(-50,50),FT[team][1]+(team?50:-50),{h,lvl:1,xp:0,gold:120,items:[],lane,st:'lane',r:15,cds:{s1:0,s2:0,s3:0},ra:null,sw:0,swm:.2,side:1});botStats(u);u.hp=u.mx;shopBot(u);BOTS.push(u);return u}
function botStats(u){const H=HEROES[u.h],W=WEAPONS[H.weapon],s={dmg:W.dmg+2*(u.lvl-1),as:1,ms:0,hp:H.hp*2+20*(u.lvl-1)+(u.heap||0),ar:1,ev:0,ls:0,rg:0,rn:0};for(const id of u.items)for(const k in I[id].st)if(k in s)s[k]+=I[id].st[k];
 const old=u.mx||0;u.mx=s.hp;if(old)u.hp+=Math.max(0,u.mx-old);u.dmg=s.dmg;u.ar=s.ar;u.ev=Math.min(.35,s.ev+(u.h==='mira'&&u.lvl>=3?.15:0));u.ls=Math.min(.2,s.ls);u.rgs=1+s.rg+(u.h==='gurt'?1.5:0);u.acd=W.cd/Math.min(2.5,s.as);u.sp=H.ms*(1+s.ms);u.rng=W.ranged?W.range*(1+s.rn):W.range*.8*(1+s.rn);u.proj=!!W.ranged;
 const it=u.items;u.cr=it.includes('daed')?[.25,2.2]:it.includes('crys')?[.18,1.6]:[0,1];if(u.h==='mira'&&u.lvl>=6)u.cr=[Math.min(.6,u.cr[0]+.15),Math.max(u.cr[1],3)];if(u.h==='bran'&&u.lvl>=5)u.cr=[Math.min(.5,u.cr[0]+.12),Math.max(u.cr[1],1.8)]}
function leaves(id,inv){const out=[];const f=k=>{const j=inv.indexOf(k);if(j>=0){inv.splice(j,1);return}if(I[k].from.length)I[k].from.forEach(f);else out.push(k)};I[id].from.forEach(f);return out}
function shopBot(u){for(let n=0;n<8;n++){const nx=BB[u.h].find(id=>!u.items.includes(id));if(!nx)return;const p=plan(nx,[...u.items]);
 if(u.gold>=p.cost&&p.inv.length<6){u.gold-=p.cost;u.items=[...p.inv,nx];botStats(u);continue}
 const lf=leaves(nx,[...u.items]).find(k=>I[k].cost<=u.gold);if(lf&&u.items.length<6){u.gold-=I[lf].cost;u.items.push(lf);botStats(u);continue}return}}
function botXp(u,v){if(u.lvl>=MAXL)return;u.xp+=v;while(u.lvl<MAXL&&u.xp>=need(u.lvl)){u.xp-=need(u.lvl);u.lvl++;botStats(u)}}
const rk=(u,i)=>u.h==='grox'&&i===3?(u.lvl>=5?Math.min(3,1+Math.floor((u.lvl-5)/2)):0):i===1?Math.min(3,1+Math.floor((u.lvl-1)/2)):i===2?(u.lvl<3?0:Math.min(3,1+Math.floor((u.lvl-3)/2))):u.lvl>=10?2:u.lvl>=6?1:0;
function dealTo(t,d,src,ty='p'){if(!alive(t))return;if(src&&isH(src)&&isH(t))src.ag=clock;
 if(t.isP){hurt(d,ty,src&&!src.isP?src:null);return}
 if(t.fy>0||t.om||t.ivl)return;if(t.rgT>0)d*=.8;if(t.h==='gurt'&&t.lvl>=2)d*=1-[0,.08,.12,.16][Math.min(3,1+Math.floor((t.lvl-2)/2))];if(t.ev&&Math.random()<t.ev)return;if(isS(t)&&!isH(src))d*=.5;d/=1+.06*(t.ar||0);t.hp-=d;t.fl=.08;t.last=src;
 if(src&&src.nt&&(t.k==='cm'||t.k==='cr')&&!(alive(t.tg)&&t.tg.nt))t.tg=src;if(t.nt&&t.camp&&src&&src.k!=='tw')for(const q of t.camp.u)if(!q.dead&&!alive(q.ag))q.ag=src;
 if(t.hp<=0)mobaDie(t,src)}
function nearP(x,y,R){return!P.dead&&hyp(P.x-x,P.y-y)<R}
function mobaDie(u,src){if(u.dead)return;u.dead=true;u.hp=0;if(nearP(u.x,u.y,700)){puff(u.x,u.y,u.k==='tw'||u.k==='th'?'#c9b59a':'#f6e8cd',u.heavy?30:8,u.heavy?260:140);sfx(u.heavy?'boom':'die')}
 const kt=src?(src.isP?0:src.team):-1,et=u.team===2?kt:1-u.team;
 if(u.k==='hb'){heroKill(src,u);u.b=100+10*u.lvl;u.xp=70+26*u.lvl;u.resp=4+1.5*u.lvl;u.om=null;u.asn=null;u.fy=0;if(et>=0)G.sc[et]++;
  if(!sim)say(`Gefallen: ${HEROES[u.h].name}${u.team?' (Feind)':' (Verbündeter)'}${src?.isP?'. Das warst du!':src&&src.k==='hb'?' — '+HEROES[src.h].name:''}`)}
 if(src&&src.isP&&u.team!==0&&!isS(u))heapG(u.k==='hb');if(src&&src.k==='hb'&&src.h==='gurt'&&!isS(u)){const hr2=src.lvl>=2?Math.min(3,1+Math.floor((src.lvl-2)/2)):0;if(hr2){src.heap=(src.heap||0)+(u.k==='hb'?[0,8,12,16][hr2]:[0,.4,.6,.8][hr2]);botStats(src)}}
 if(src&&isH(src)&&src.team!==u.team&&u.b){const g=Math.round(u.b);if(src.isP){G.gold+=g;G.earned+=g;if(!sim){pop(u.x,u.y-34,'+'+g,'#f5bb3a');sfx('coin')}if(u.k==='hb')G.kills++}else src.gold+=g}
 if(et>=0&&u.xp){const hs=[...BOTS.filter(b=>b.team===et&&!b.dead&&dst(b,u)<800),...(et===0&&nearP(u.x,u.y,800)?[PT]:[])];const v=u.xp/Math.max(1,hs.length)*(hs.length>1?1.4:1);for(const h of hs)h.isP?gainXp(v):botXp(h,v)}
 if(u.k==='tw'){const r=room();r.o=r.o.filter(o=>o!==u.ob);for(const b of BOTS)if(b.team!==u.team)b.gold+=120;if(u.team===1){G.gold+=120;G.earned+=120}const th=(u.team?E:A).find(q=>q.k==='th');if(th)th.ivl=0;if(!sim)say(u.team?'Feindlicher Turm zerstört! +120':'Unser Turm ist gefallen')}
 if(u.k==='th'){const r=room();r.o=r.o.filter(o=>o!==u.ob);if(sim||G.vic)finish(u.team===1);else vicStart(u)}}
const KS=[,,,['Killing Spree','Killing Spree','#7fd08a'],['Dominating','Dominating','#8fd0ff'],['Mega Kill','Mega Kill','#b98cff'],['Unstoppable','Unstoppable','#ff9b3d'],['Wicked Sick','Wicked Sick','#ff6aa0'],['Monster Kill','Monster Kill','#ff5a4a'],['Godlike','Godlike','#ffd27a'],['Beyond Godlike','Beyond Godlike','#ffd27a']],
 MK=[,,['Double Kill','Doppelkill','#8fd0ff'],['Triple Kill','Dreifachkill','#b98cff'],['Ultra Kill','Ultrakill','#ff9b3d'],['Rampage','Rampage','#ff3b2f']];
const hNm=u=>u.isP?'Du':HEROES[u.h].name;let ANQ=[],anT=0;
function ann(a,sub,col,big,team){if(sim)return;ANQ.push({a,sub,col,big,team});if(ANQ.length>4)ANQ.splice(1,1);if(!anT)annNext()}
function annNext(){const q=ANQ.shift(),el=$('ann');if(!q){el.hidden=true;anT=0;return}el.hidden=false;el.style.setProperty('--ac',q.col);el.className=q.big?'big':'';$('annA').textContent=q.a;$('annS').innerHTML=q.sub;void el.offsetWidth;el.classList.add('on');sfx(q.big?'boom':'lvl');anT=setTimeout(annNext,q.big?2600:2000)}
function heroKill(k,v){const kc=k&&isH(k)?k:null,vs=v.ks||0;v.ks=0;v.mk=0;if(!kc)return;
 const tc=c=>`<em style="color:${TCOL[c.isP?0:c.team]}">${hNm(c)}</em>`;
 if(vs>=3){const g=30*(vs-2);if(kc.isP){G.gold+=g;G.earned+=g}else kc.gold+=g;ann('Shutdown',`${tc(kc)} beendet die Serie von ${tc(v)} (+${g})`,'#ffd27a',0)}
 kc.ks=(kc.ks||0)+1;kc.mk=G.time-(kc.lk??-99)<14?(kc.mk||1)+1:1;kc.lk=G.time;
 const fb=!G.fb;G.fb=1;
 if(kc.mk>=2){const m=MK[Math.min(5,kc.mk)];ann(m[0],`${tc(kc)} — ${m[1].toLowerCase()}`,m[2],kc.mk>=4)}
 else if(fb)ann('First Blood',`${tc(kc)} vergießt das erste Blut, ${tc(v)} ist gefallen`,'#ff5a4a',1);
 if(kc.ks>=3&&!(kc.mk>=2&&kc.ks<5)){const m=KS[Math.min(10,kc.ks)];ann(m[0],`${tc(kc)}: ${m[1].toLowerCase()} — ${kc.ks} Kills in Folge`,m[2],kc.ks>=9)}}
function playerDie(src){heroKill(src,PT);P.hk=null;P.dm=null;P.pl=null;P.dead=true;SPX=P.x;SPY=P.y;G.hp=0;G.deaths++;P.resp=4+1.5*G.lvl;G.sc[1]++;P.om=null;P.asn=null;P.fy=0;P.dash=0;if(src&&src.k==='hb'){src.gold+=100+10*G.lvl;botXp(src,70+26*G.lvl)}puff(P.x,P.y,'#f6e8cd',14,160);sfx('die');say(`Du bist gestorben. Wiederbelebung in ${Math.ceil(P.resp)} s`);setTimeout(()=>{if(P.dead)say('Wische über den Bildschirm, um die Karte anzusehen')},1800)}
function goTo(u,x,y,dt,stop=6){const dx=x-u.x,dy=y-u.y,d=hyp(dx,dy);if(d<stop){u.amp*=.8;return true}const v=u.sp*(u.sl>0?u.slf??1:1)*dt,m=Math.min(v,d-stop+1);let ux=dx/d,uy=dy/d;
 if(G.moba&&u.mb){const O=room().o;let sx=0,sy=0;for(const o of O){if(o===u.ob)continue;const ox=o.x-u.x,oy=o.y-u.y,R=o.r+(u.r||14)+10;if(Math.abs(ox)>R+70||Math.abs(oy)>R+70)continue;const ah=ox*ux+oy*uy;if(ah<-4||ah>Math.min(d-o.r*.6,R+70))continue;const p=-ox*uy+oy*ux;if(Math.abs(p)>=R)continue;
  if(u.av==null||u.avo!==o){u.avo=o;u.av=p>0?-1:1}const k=(R-Math.abs(p))/R*1.8*(1-Math.max(0,ah-R)/70*.6);sx+=-uy*u.av*k;sy+=ux*u.av*k}
  if(sx||sy){ux+=sx;uy+=sy;const n=hyp(ux,uy)||1;ux/=n;uy/=n}}
 u.x+=ux*m;u.y+=uy*m;
 if(G.moba&&u.mb)for(const o of room().o){if(o===u.ob)continue;const ox=u.x-o.x,oy=u.y-o.y,R=o.r+(u.r||14)*.6,q=ox*ox+oy*oy;if(q<R*R&&q>.01){const n=Math.sqrt(q);u.x=o.x+ox/n*R;u.y=o.y+oy/n*R}}
 u.a=Math.atan2(uy,ux);u.walk+=v/15;u.amp=1;return false}
function engage(u,t,dt){const d=dst(u,t),reach=u.rng+u.r+(t.r||14);if(d>reach){goTo(u,t.x,t.y,dt);return}u.a=Math.atan2(t.y-u.y,t.x-u.x);u.amp*=.85;if(u.cd<=0)uAtk(u,t)}
function uAtk(u,t){u.cd=u.acd/(u.ps>0?1.6:1)/(u.rgT>0?1.6:1);let d=u.dmg,big=false;
 if(u.k==='hb'){const H=HEROES[u.h];u.n++;const sp=u.n>=H.every;if(sp)u.n=0;if(Math.random()<u.cr[0])d*=u.cr[1];if(u.h==='grox'&&rk(u,3)&&!isS(t)&&t.hp){const x=Math.min((t.isP?G.hp:t.hp)*[0,.012,.018,.024][rk(u,3)],u.dmg*1.5);d+=x;u.hp=Math.min(u.mx,u.hp+x*.5)}
  if(sp){big=true;if(u.h==='mira')d*=2;else if(u.h==='grox'){d*=1.6;u.hp=Math.min(u.mx,u.hp+d*.25)}else{d*=1.4;for(const q of FO[u.team])if(q!==t&&alive(q)&&!isS(q)&&dst(q,u)<95)dealTo(q,d,u)}}if(u.ls)u.hp=Math.min(u.mx,u.hp+d*u.ls)}
 if(u.proj)MP.push({x:u.x+Math.cos(u.a)*18,y:u.y-10+Math.sin(u.a)*12,t,d,src:u,sp:u.k==='hb'?950:520,col:u.team===0?'#8fd0ff':u.team===1?'#ff7a5c':'#e8c27a',big});
 else{dealTo(t,d,u);u.sw=u.swm=.2;u.side=-(u.side||1);if(nearP(u.x,u.y,420))sfx('hit')}}
function laneMove(u,dt){const L=lnT(u.team,u.lane),own=(u.team?E:A).filter(c=>(c.k==='cm'||c.k==='cr')&&c.lane===u.lane&&!c.dead);let f=null,m=-1e9;for(const c of own){const p=c.wi*5000-hyp(c.x-L[c.wi][0],c.y-L[c.wi][1]);if(p>m){m=p;f=c}}
 if(f){goTo(u,f.x-Math.cos(f.a)*50,f.y-Math.sin(f.a)*50,dt,30);return}const tw=(u.team?E:A).find(q=>q.k==='tw'&&q.lane===u.lane&&!q.dead);const p=tw?[tw.x+(u.team?30:-30)*0,tw.y+(u.team?-60:60)]:L[0];goTo(u,p[0],p[1],dt,40)}
function creepNear(t,team,R=300){return(team?E:A).some(c=>(c.k==='cm'||c.k==='cr')&&!c.dead&&dst(c,t)<R)}
function botPick(u,F){let h=null,hm=9;for(const t of F)if(isH(t)&&alive(t)&&dst(t,u)<400){const r=hr(t);if(r<hm){hm=r;h=t}}if(h&&(hm<.4||u.hp/u.mx>=hm-.1)){const tw=F.find(q=>q.k==='tw'&&!q.dead&&dst(q,h)<q.rng+20);if(!tw||hm<.25)return h}
 let c=null,cm=1e9;for(const t of F)if((t.k==='cm'||t.k==='cr')&&!t.dead&&dst(t,u)<340&&t.hp<cm){cm=t.hp;c=t}if(c)return c;
 for(const t of F)if(isS(t)&&!t.dead&&!t.ivl&&dst(t,u)<330&&(t.k==='th'||(t.tg!==u&&creepNear(t,u.team,t.rng))))return t;return null}
function botSkills(u,F){const c=u.cds;let eh=null,ed=1e9;for(const t of F)if(isH(t)&&alive(t)){const d=dst(t,u);if(d<ed){ed=d;eh=t}}const r1=rk(u,1),r2=rk(u,2),r3=rk(u,3);
 if(u.h==='bran'){if(r1&&c.s1<=0&&(ed<110||F.filter(t=>alive(t)&&!isS(t)&&dst(t,u)<110).length>=3)){u.fy=[0,3,3.5,4][r1];u.ft=0;c.s1=17}
  if(r2&&c.s2<=0&&u.hp<u.mx*.55){u.ward=7;c.s2=25}if(r3&&c.s3<=0&&eh&&ed<300){u.om={n:[0,5,8][r3],t:.1,last:null};c.s3=55}}
 else if(u.h==='mira'){if(r1&&c.s1<=0&&eh&&ed<420){MP.push({kind:'dg',x:u.x,y:u.y-10,t:eh,d:u.dmg*.9+20+6*u.lvl,src:u,sp:720,col:'#d8e6ff'});c.s1=9}
  if(r2&&c.s2<=0&&isH(u.tg)&&alive(u.tg)){const d=dst(u.tg,u);if(d>110&&d<380){const a=Math.atan2(u.tg.y-u.y,u.tg.x-u.x);if(nearP(u.x,u.y,700))puff(u.x,u.y,'#b99cff',8,110);u.x=u.tg.x+Math.cos(a)*(u.tg.r+20||35);u.y=u.tg.y+Math.sin(a)*(u.tg.r+20||35);u.ps=3;u.cd=0;c.s2=13}}}
 else if(u.h==='grox'){if(r1&&c.s1<=0&&(ed<160||u.hp<u.mx*.6&&ed<300)){u.rgT=[0,3,3.5,4][r1];c.s1=17}if(r2&&c.s2<=0&&eh&&ed<200){if(eh.isP)P.slw=Math.max(P.slw||0,3);else slowE(eh,3,.5);u.hp=Math.min(u.mx,u.hp+u.dmg*1.5);dealTo(eh,u.dmg*1.2,u);c.s2=13}}
 else if(u.h==='gurt'){if(r1&&c.s1<=0&&eh&&ed>80&&ed<[0,480,540,600][r1]-20){MP.push({kind:'hk',x:u.x,y:u.y-8,t:eh,d:u.dmg*[0,1.5,2,2.5][r1]+[0,30,50,70][r1],src:u,sp:1000,col:'#ccc'});c.s1=12}else if(r1&&c.s1<=0)c.s1=1.5;
  u.rot=!!r2&&u.hp>u.mx*.3&&F.some(t=>alive(t)&&!isS(t)&&dst(t,u)<135);
  if(r3&&c.s3<=0&&eh&&ed<110){u.dm={t:3,tg:eh,tk:0};if(eh.isP)P.stn=Math.max(P.stn||0,3);else eh.stg=Math.max(eh.stg||0,3);c.s3=32}}
 else{if(r1&&c.s1<=0){let p=eh&&ed<450?eh:null;if(!p)p=F.find(t=>(t.k==='cm'||t.k==='cr')&&!t.dead&&dst(t,u)<420&&F.filter(q=>!q.dead&&dst(q,t)<100).length>=3);if(p){EZ.push({team:u.team,x:p.x,y:p.y,R:100,t:4,tk:0,dps:u.dmg*(.5+.3*r1)});c.s1=11}}
  if(r3&&c.s3<=0){const v=F.find(t=>isH(t)&&alive(t)&&dst(t,u)<900&&hr(t)<.45);if(v){u.asn={t:1,tg:v};c.s3=45}}}}
function botAI(u,dt){const F=FO[u.team],own=FT[u.team];if(!u.rot)u.hp=Math.min(u.mx,u.hp+u.rgs*dt);for(const k in u.cds)u.cds[k]-=dt;if(u.rgT>0)u.rgT-=dt;if(u.ps>0)u.ps-=dt;if(u.ward>0){u.ward-=dt;u.hp=Math.min(u.mx,u.hp+u.mx*.03*dt)}
 if(u.rot){u.rtk=(u.rtk||0)-dt;if(u.rtk<=0){u.rtk=.25;const r2=rk(u,2);for(const t of F)if(alive(t)&&!isS(t)&&dst(t,u)<135){dealTo(t,u.dmg*[0,.5,.8,1.1][r2]*.25,u,'m');if(t.isP)P.slw=Math.max(P.slw||0,.4);else slowE(t,.4,.75)}u.hp=Math.max(1,u.hp-u.mx*.015*.25)}if(nearP(u.x,u.y,600)&&Math.random()<dt*10)FX.push({k:'p',x:u.x+rnd(-90,90),y:u.y+rnd(-50,40),vx:rnd(-12,12),vy:-rnd(20,50),r:rnd(2,4.5),c:pick(['#9fe05a','#7fc046']),l:.7,m:.7})}
 if(u.dm){const m=u.dm,t=m.tg;m.t-=dt;if(m.t<=0||!alive(t))u.dm=null;else{u.a=Math.atan2(t.y-u.y,t.x-u.x);if(t.isP)P.stn=Math.max(P.stn||0,.3);else t.stg=Math.max(t.stg||0,.3);m.tk-=dt;if(m.tk<=0){m.tk=.25;const d=u.dmg*[0,2,3][rk(u,3)||1]*.25*(u.items.includes('aghs')?1.2:1);dealTo(t,d,u);u.hp=Math.min(u.mx,u.hp+d*.6);u.sw=u.swm=.18;u.side=-(u.side||1);if(nearP(u.x,u.y,600))blood(t.x,t.y-6,u.a+rnd(-1,1),3)}return}}
 if(u.om){u.om.t-=dt;if(u.om.t<=0){const cs=F.filter(t=>alive(t)&&!isS(t)&&dst(t,u)<380);if(!u.om.n||!cs.length)u.om=null;else{let q=cs.filter(t=>t!==u.om.last);const t=pick(q.length?q:cs);u.om.last=t;const a=rnd(0,TAU),x0=u.x,y0=u.y;if(nearP(u.x,u.y,700))FX.push({k:'gh',x:x0,y:y0,f:u.a,h:u.h,l:.3,m:.3});u.x=t.x+Math.cos(a)*((t.r||15)+20);u.y=t.y+Math.sin(a)*((t.r||15)+20);u.a=Math.atan2(t.y-u.y,t.x-u.x);if(nearP(u.x,u.y,700)){FX.push({k:'v',x0,y0,x1:u.x,y1:u.y,l:.3,m:.3});FX.push({k:'os',x:t.x,y:t.y-10,R:40,c:Array.from({length:3},(_,i)=>({a:u.a+rnd(-1.4,1.4),d:i*.07,w:rnd(.8,1.2)})),l:.5,m:.5});sfx('heavy')}dealTo(t,u.dmg*1.6,u);u.om.n--;u.om.t=.15}}return}
 if(u.asn){u.asn.t-=dt;const t=u.asn.tg;if(!alive(t))u.asn=null;else{u.a=Math.atan2(t.y-u.y,t.x-u.x);if(u.asn.t<=0){MP.push({kind:'as',x:u.x,y:u.y-10,t,d:u.dmg*6,src:u,sp:1500,col:'#ff3b2f',big:1});if(nearP(u.x,u.y,800))sfx('boom');u.asn=null}}return}
 if(u.fy>0){u.fy-=dt;u.ra=(u.ra||0)+dt*24;u.ft-=dt;if(u.ft<=0){u.ft=.25;for(const t of F)if(alive(t)&&!isS(t)&&dst(t,u)<95+(t.r||14))dealTo(t,u.dmg*[0,1.6,2.2,2.8][rk(u,1)]*.25,u,'m')}}
 if(G.time>540)u.lane=1;if(u.st!=='back'&&u.hp<u.mx*.28)u.st='back';
 if(u.st==='back'){goTo(u,own[0],own[1],dt,20);if(hyp(u.x-own[0],u.y-own[1])<150&&u.hp>u.mx*.95){shopBot(u);u.st='lane'}poseB(u,dt);return}
 for(const t of F)if(t.k==='tw'&&!t.dead&&dst(t,u)<t.rng+t.r+25&&(t.tg===u||!creepNear(t,u.team,t.rng))&&!(isH(u.tg)&&hr(u.tg)<.2)){const a=Math.atan2(u.y-t.y,u.x-t.x);goTo(u,u.x+Math.cos(a)*80,u.y+Math.sin(a)*80,dt);poseB(u,dt);return}
 u.rt-=dt;if(u.rt<=0||!alive(u.tg)){u.rt=.3;u.tg=botPick(u,F)}botSkills(u,F);
 if(u.proj&&alive(u.tg)&&!isS(u.tg)&&dst(u.tg,u)<130&&u.cd>.12){const a=Math.atan2(u.y-u.tg.y,u.x-u.tg.x);goTo(u,u.x+Math.cos(a)*60,u.y+Math.sin(a)*60,dt)}
 else if(alive(u.tg)&&!(u.fy>0&&isS(u.tg)))u.fy>0?goTo(u,u.tg.x,u.tg.y,dt,20):engage(u,u.tg,dt);else laneMove(u,dt);poseB(u,dt)}
function poseB(u,dt){if(u.sw>0)u.sw-=dt;if(u.fy>0)return;if(u.proj){u.ra=0;return}const rest=Math.cos(u.a)<0?.9:-.9;if(u.ra==null)u.ra=rest;if(u.sw>0){const p=1-Math.pow(Math.max(0,u.sw)/u.swm,3);u.ra=(u.side||1)*(-2.2+p*4)}else{if(Math.abs(u.ra)>Math.PI)u.ra-=Math.sign(u.ra)*TAU;u.ra+=(rest-u.ra)*(1-Math.exp(-10*dt))}}
const ntOk=t=>alive(t.ag)||hyp(t.x-t.home[0],t.y-t.home[1])>50;
function creepAI(u,dt){const F=FO[u.team];if(u.sw>0)u.sw-=dt;u.rt-=dt;if(u.rt<=0||!alive(u.tg)){u.rt=.35;if(!alive(u.tg)||dst(u.tg,u)>u.rng+200){let b=null,m=260;for(const t of[...F,...NTL.filter(ntOk)]){if(!alive(t)||t.ivl)continue;const d=dst(t,u)-(t.r||14);if(d<m){m=d;b=t}}u.tg=b}}
 if(alive(u.tg)&&!u.tg.ivl){engage(u,u.tg,dt);return}const L=lnT(u.team,u.lane),w=L[u.wi],pv=L[Math.max(0,u.wi-1)],nx=L[Math.min(L.length-1,u.wi+1)],da=Math.atan2(nx[1]-pv[1],nx[0]-pv[0]),lo=u.lo||0,bk=u.bk||0,wx=w[0]-Math.sin(da)*lo-Math.cos(da)*bk*.5,wy=w[1]+Math.cos(da)*lo-Math.sin(da)*bk*.5;if(goTo(u,wx,wy,dt,30)&&u.wi<L.length-1)u.wi++;if(u.wi===L.length-1&&hyp(u.x-w[0],u.y-w[1])<60){const th=F.find(q=>q.k==='th');if(th&&!th.ivl)u.tg=th}}
function towerAI(u,dt){const F=FO[u.team];if(u.tg&&(!alive(u.tg)||u.tg.ivl||dst(u.tg,u)>u.rng||u.tg.nt&&!ntOk(u.tg)))u.tg=null;
 if(!u.tg){let b=null,m=u.rng;for(const t of[...F,...NTL.filter(ntOk)]){if(!alive(t)||t.ivl)continue;const d=dst(t,u);if(d<=m){m=d;b=t}}if(b){u.tg=b;u.ramp=0;u.tk=0}}
 if(u.tg){u.ramp+=dt;u.tk-=dt;if(u.tk<=0){u.tk=.25;dealTo(u.tg,u.dmg*(1+3*Math.min(1,u.ramp/4))*.25,u,'p')}}}
function ntAI(u,dt){if(u.sw>0)u.sw-=dt;const h=u.home;if(u.ag&&u.ag.k==='tw')u.ag=null;if(!alive(u.ag)||hyp(u.x-h[0],u.y-h[1])>430||(u.ag.isP&&P.dead)){u.ag=null;if(goTo(u,h[0],h[1],dt,8))u.hp=Math.min(u.mx,u.hp+u.mx*.25*dt);return}engage(u,u.ag,dt)}
function mobaAI(u,dt){if(u.pl){const p=u.pl,s=p.s;p.t-=dt;const dx=s.x-u.x,dy=s.y-u.y,d=hyp(dx,dy);if(p.t<=0||d<(u.r||14)+30||!alive(s))u.pl=null;else{const v=Math.min(d-(u.r||14)-26,1100*dt);u.x+=dx/d*v;u.y+=dy/d*v;return}}u.cd-=dt;if(u.k==='hb')return botAI(u,dt);if(u.k==='cm'||u.k==='cr')return creepAI(u,dt);if(u.k==='tw')return towerAI(u,dt);if(u.nt)return ntAI(u,dt)}
const NT={slime:[[200,11,30,1,30,45],3],boar:[[360,16,34,1.2,47,70],2],shm:[[260,13,170,1.4,38,60],1],archer:[[170,9,190,1.3,30,45],2]};
function spawnCamp(c){const sets=c.ty==='shm'?[['shaman',1],['archer',2]]:[[c.ty,NT[c.ty][1]]];c.u=[];let i=0;for(const[k,n]of sets)for(let j=0;j<n;j++,i++){const s=NT[k==='shaman'?'shm':k][0],a=i*2.1,x=c.x+Math.cos(a)*34,y=c.y+Math.sin(a)*26;
 c.u.push(mkU(2,k,x,y,{nt:1,camp:c,home:[x,y],r:EN[k][1],hp:s[0]*(1+G.time/600),dmg:s[1]*(1+G.time/900),rng:s[2],acd:s[3],b:s[4],xp:s[5],sp:90,proj:s[2]>60,st:0}))}}
function spawnWave(){MS.wn++;const w=MS.wn,ex=w>8?1:0;for(const t of[0,1])for(let l=0;l<3;l++){const L=lnT(t,l);const d0=Math.atan2(L[1][1]-L[0][1],L[1][0]-L[0][0]);for(let i=0;i<4+ex;i++){const rg=i===3,SL=[[-17,0],[17,0],[0,-30],[0,-62],[-24,-34]][i],lo=SL[0],bk=-SL[1],o=[L[0][0]+Math.cos(d0)*-bk-Math.sin(d0)*lo,L[0][1]+Math.sin(d0)*-bk+Math.cos(d0)*lo];
 mkU(t,rg?'cr':'cm',o[0],o[1],{lane:l,wi:1,lo,bk,r:rg?12:13,hp:(rg?80:120)*(1+.04*w),dmg:(rg?9:7)*(1+.03*w),rng:rg?170:22,acd:rg?1.3:1,proj:rg,sp:102,ar:rg?0:1,b:(rg?29:23)+w*.5,xp:rg?44:37,a:t?Math.PI/2:-Math.PI/2})}}}
let NTL=[];const VR={tw:420,th:420,hb:400,cm:300,cr:300};let VS=[];
function visSrc(){VS=[];if(!P.dead)VS.push([P.x,P.y,400]);for(const u of A)if(!u.dead)VS.push([u.x,u.y,VR[u.k]||300])}
const seen=u=>!G.moba||u.team===0||isS(u)||VS.some(v=>(u.x-v[0])**2+(u.y-v[1])**2<v[2]*v[2]);
function sepC(){for(const L of[A,E]){const cs=L.filter(u=>(u.k==='cm'||u.k==='cr'||u.nt)&&!u.dead);for(let i=0;i<cs.length;i++){const a=cs[i];for(let j=i+1;j<cs.length;j++){const b=cs[j],dx=b.x-a.x,dy=b.y-a.y,R=a.r+b.r;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const q=dx*dx+dy*dy;if(q<R*R&&q>.01){const n=Math.sqrt(q),p=(R-n)*.25;a.x-=dx/n*p;a.y-=dy/n*p;b.x+=dx/n*p;b.y+=dy/n*p}}}}}
function mobaStep(dt){sepC();PT.x=P.x;PT.y=P.y;PT.dead=!!P.dead;PT.fy=P.fy>0;PT.mx=S.hp;PT.hp=G.hp;
 FO[0]=E.filter(e=>e.team===1&&!e.dead);NTL=E.filter(e=>e.team===2&&!e.dead);FO[1]=A.filter(u=>!u.dead);if(!P.dead)FO[1].push(PT);
 
 if(P.dead){P.resp-=dt;SPX=clamp(SPX+In.mx*700*dt,MC-MDI,MC+MDI);SPY=clamp(SPY+In.my*700*dt,MC-MDI,MC+MDI);if(Math.ceil(P.resp)!==Math.ceil(P.resp+dt)&&P.resp>0)say(`Wiederbelebung in ${Math.ceil(P.resp)} s`);if(P.resp<=0){P.dead=false;P.x=FT[0][0];P.y=FT[0][1]-50;G.hp=S.hp;G.mp=S.mp;P.inv=2;say('Du bist wieder im Kampf')}}
 for(const u of BOTS)if(u.dead){u.resp-=dt;if(u.resp<=0){u.dead=false;u.hp=u.mx;u.x=FT[u.team][0]+rnd(-40,40);u.y=FT[u.team][1]+(u.team?50:-50);u.st='lane';u.tg=null;u.n=0;shopBot(u);(u.team?E:A).push(u)}}
 MS.wave-=dt;if(MS.wave<=0){MS.wave=30;spawnWave()}
 for(const c of MS.camps)if(c.u.every(q=>q.dead)){c.t-=dt;if(c.t<=0&&!(nearP(c.x,c.y,280))&&!BOTS.some(b=>!b.dead&&dst(b,c)<280)){spawnCamp(c);c.t=60}}
 MS.sec-=dt;if(MS.sec<=0){MS.sec=.25;for(const t of[0,1]){const f=FT[t];for(const u of t?E:A)if(!u.dead&&!u.heavy&&u.team===t&&hyp(u.x-f[0],u.y-f[1])<260)u.hp=Math.min(u.mx,u.hp+u.mx*.025);if(t===0&&!P.dead&&hyp(P.x-f[0],P.y-f[1])<260){heal(S.hp*.025);G.mp=Math.min(S.mp,G.mp+S.mp*.025)}
  for(const u of FO[t])if(alive(u)&&!u.heavy&&hyp(u.x-f[0],u.y-f[1])<260)dealTo(u,60,null,'p')}}
 for(const u of A){if(u.dead)continue;u.fl=Math.max(0,u.fl-dt);u.ph+=dt;if(u.sl>0)u.sl-=dt;if(u.stg>0&&!u.heavy)u.stg-=dt;else mobaAI(u,dt*(u.sl>0?u.slf??1:1));if(mode!=='play')return;u.x+=u.vx*dt;u.y+=u.vy*dt;u.vx*=Math.exp(-9*dt);u.vy*=Math.exp(-9*dt)}
 const mv=[...A,...E].filter(u=>!u.dead&&!u.heavy);for(let i=0;i<mv.length;i++){const a=mv[i];for(let j=i+1;j<mv.length;j++){const b=mv[j],dx=a.x-b.x,dy=a.y-b.y;if(Math.abs(dx)>40||Math.abs(dy)>40)continue;const d=hyp(dx,dy)||1,m=(a.r+b.r)*.8;if(d<m){const k=(m-d)*.5/d;a.x+=dx*k;a.y+=dy*k;b.x-=dx*k;b.y-=dy*k}}}
 for(const u of mv)if(u.team===0){const l=solid(u,u.r);u.x=clamp(u.x,l[0],l[1]);u.y=clamp(u.y,l[2],l[3])}
 for(const m of MP){if(!alive(m.t)){m.l=0;continue}const dx=m.t.x-m.x,dy=(m.t.y-8)-m.y,d=hyp(dx,dy)||1,v=m.sp*dt;if(d<v+6){m.l=0;if(m.kind==='hk'){dealTo(m.t,m.d,m.src,'p');if(alive(m.t)&&!isS(m.t)&&alive(m.src)){if(m.t.isP){P.pl={s:m.src,t:.6};P.hk=null;P.dm=null}else if(!m.t.heavy)m.t.pl={s:m.src,t:.6}}if(nearP(m.x,m.y,700)){sfx('heavy');blood(m.x,m.y,m.a||0,6)}}else if(m.kind==='dg'){dealTo(m.t,m.d,m.src,'m');if(m.t.isP)P.slw=2.5;else slowE(m.t,2.5,.5)}else if(m.kind==='as'){dealTo(m.t,m.d,m.src,'p');if(m.t.isP)P.stn=1;else if(!isS(m.t))m.t.stg=1}else dealTo(m.t,m.d,m.src);continue}m.x+=dx/d*v;m.y+=dy/d*v;m.a=Math.atan2(dy,dx)}MP=MP.filter(m=>m.l!==0);
 for(const z of EZ){z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=.25;for(const u of FO[z.team])if(alive(u)&&!isS(u)&&hyp(u.x-z.x,u.y-z.y)<z.R){dealTo(u,z.dps*.25,null,'m');if(u.isP)P.slw=Math.max(P.slw||0,.4);else slowE(u,.4,.7)}}}EZ=EZ.filter(z=>z.t>0);
 A=A.filter(u=>!u.dead);MS.mini-=dt;if(MS.mini<=0&&!sim){MS.mini=.25;drawMap();const t=Math.floor(G.time);$('score').innerHTML=`<b style="color:${TCOL[0]}">${TNM[0]} ${G.sc[0]}</b> : <b style="color:${TCOL[1]}">${G.sc[1]} ${TNM[1]}</b> · ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`}}
/* ---------- рисование карты ---------- */
let GPAT=null;function grassPat(){const t=document.createElement('canvas');t.width=t.height=96;const q=t.getContext('2d');q.fillStyle='#4f8048';q.fillRect(0,0,96,96);const R=mulb(5);for(let i=0;i<40;i++){q.strokeStyle=R()<.5?'#5d9152':'#45733f';q.lineWidth=2;const x=R()*96,y=R()*96;q.beginPath();q.moveTo(x,y);q.lineTo(x+R()*4-2,y-5-R()*4);q.stroke()}return c.createPattern(t,'repeat')}
let DPAT=null;function darkPat(){const t=document.createElement('canvas');t.width=t.height=96;const q=t.getContext('2d');q.fillStyle='#4a3f45';q.fillRect(0,0,96,96);const R=mulb(9);for(let i=0;i<26;i++){q.fillStyle=R()<.5?'#55474d':'#3d3439';q.beginPath();q.ellipse(R()*96,R()*96,2+R()*5,1+R()*3,R()*3,0,TAU);q.fill()}for(let i=0;i<5;i++){q.strokeStyle='#2f272c';q.lineWidth=1.5;const x=R()*96,y=R()*96;q.beginPath();q.moveTo(x,y);q.lineTo(x+R()*14-7,y+R()*12);q.lineTo(x+R()*20-10,y+R()*18);q.stroke()}return c.createPattern(t,'repeat')}
function mobaBG(){const dia=()=>{c.beginPath();c.moveTo(MC,MC-MDI-30);c.lineTo(MC+MDI+30,MC);c.lineTo(MC,MC+MDI+30);c.lineTo(MC-MDI-30,MC);c.closePath()};
 c.fillStyle='#22301f';c.fillRect(-200,MC,3000,1600);c.fillStyle='#24191f';c.fillRect(-200,-200,3000,MC+200);dia();c.fillStyle='#3a3a33';c.fill();c.lineWidth=6;c.strokeStyle=INK;c.stroke();
 c.save();c.beginPath();c.moveTo(MC,MC-MDI);c.lineTo(MC+MDI,MC);c.lineTo(MC,MC+MDI);c.lineTo(MC-MDI,MC);c.closePath();c.clip();GPAT=GPAT||grassPat();DPAT=DPAT||darkPat();c.fillStyle=GPAT;c.fillRect(0,MC,2600,1400);c.fillStyle=DPAT;c.fillRect(0,0,2600,MC);
 const lanes=(ws)=>{c.lineCap='round';c.lineJoin='round';for(const[w,cl]of ws)for(const L of LNS){c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineWidth=w;c.strokeStyle=cl;c.stroke()}c.lineCap='butt'};
 c.save();c.beginPath();c.rect(0,MC,2600,1400);c.clip();lanes([[128,'#7a6448'],[112,'#c2a578'],[70,'#cfb487']]);c.restore();
 c.save();c.beginPath();c.rect(0,0,2600,MC);c.clip();lanes([[128,'#2a1e22'],[112,'#6e5a52'],[70,'#7d6a60']]);c.restore();
 c.fillStyle='#3f86b0';c.fillRect(0,MC-70,2600,140);c.fillStyle='#5aa3c8';c.fillRect(0,MC-52,2600,104);c.strokeStyle='#9fd3ea55';c.lineWidth=3;for(let i=0;i<14;i++){const x=(i*190+clock*30)%2600;c.beginPath();c.moveTo(x,MC-20+(i%3)*18);c.lineTo(x+60,MC-20+(i%3)*18);c.stroke()}
 c.fillStyle='#b8a17a';for(const L of LNS){for(const p of L)if(Math.abs(p[1]-MC)<5){c.fillRect(p[0]-60,MC-74,120,148)}}c.fillStyle='#c2a578';c.fillRect(MC-60,MC-74,120,148);
 for(const cp of CMPS){el(c,cp.x,cp.y,95,70);c.fillStyle=cp.y>MC?'#6f8a52':'#5a4a4f';c.fill()}
 for(const t of[0,1]){const p=THP[t];el(c,p[0],p[1]+(t?-40:40),330,230);c.fillStyle=t?'#4a3438':'#5a6676';c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke();el(c,p[0],p[1]+(t?-40:40),300,205);c.strokeStyle=t?'#7a3a40':'#73829a';c.lineWidth=4;c.stroke();
  if(t){for(let i=0;i<8;i++){const a=i/8*TAU,x=p[0]+Math.cos(a)*300,y=p[1]-40+Math.sin(a)*205;pa(c,[x-9,y+6,x,y-26,x+9,y+6]);ol(c,'#2a1e22',3)}}else{for(let i=0;i<8;i++){const a=i/8*TAU,x=p[0]+Math.cos(a)*300,y=p[1]+40+Math.sin(a)*205;el(c,x,y-8,9,9);ol(c,'#e9dcc0',3)}}
  const f=FT[t];el(c,f[0],f[1],120,80);c.fillStyle=TCOL[t]+'40';c.fill();c.lineWidth=4;c.strokeStyle=TCOL[t];c.stroke();el(c,f[0],f[1],50,32);c.fillStyle=t?'#c0392b':'#8fd0ff';c.fill();c.strokeStyle=INK;c.stroke();el(c,f[0],f[1]-4+Math.sin(clock*3)*2,18,11);c.fillStyle=t?'#ff9b7a':'#fff';c.globalAlpha=.6;c.fill();c.globalAlpha=1}
 c.restore()}
function treeD(o){const x=o.x,y=o.y,r=o.r;shd(c,x,y+6,r*1.1);if(y<MC){c.strokeStyle=INK;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y+2);c.lineTo(x,y-26);c.moveTo(x,y-14);c.lineTo(x-12,y-30);c.moveTo(x,y-20);c.lineTo(x+13,y-36);c.moveTo(x-6,y-24);c.lineTo(x-4,y-40);c.stroke();c.lineWidth=3.5;c.strokeStyle='#4b3a3a';c.stroke();c.lineCap='butt';el(c,x+2,y-36,r*.7,r*.45);c.fillStyle='#5b2a3a';c.globalAlpha=.85;c.fill();c.globalAlpha=1;c.lineWidth=2.5;c.strokeStyle=INK;c.stroke();return}c.fillStyle='#5a3a24';c.fillRect(x-4,y-12,8,16);el(c,x,y-26,r*1.15,r);ol(c,'#2f6b3a',3);el(c,x-r*.3,y-32,r*.6,r*.5);c.fillStyle='#4f9a52';c.fill()}
function creepD(u){const t=u.team,col=TCOL[t],dk=t?'#7a1f1a':'#1f4f9a',x=u.x,y=u.y,L=Math.cos(u.a)<0?-1:1,b=Math.abs(Math.sin(u.walk))*2*u.amp,C=a=>u.fl>0?'#fff':a;shd(c,x,y+10,11);c.save();c.translate(x,y-b);c.scale(L,1);
 if(u.k==='cm'){c.save();c.translate(6,0);c.rotate(u.sw>0?-.9+1.8*(1-u.sw/u.swm):-.5);c.fillStyle='#d8dde0';c.fillRect(0,-2,18,3);c.strokeStyle=INK;c.lineWidth=1.5;c.strokeRect(0,-2,18,3);c.restore();
  c.beginPath();c.roundRect(-7,-6,14,15,5);ol(c,C(col),2.5);el(c,1,-12,7.5,7);ol(c,'#f3dfc0',2.5);c.beginPath();c.arc(1,-12,8,Math.PI,0);c.lineTo(9,-11);c.lineTo(-7,-11);c.closePath();ol(c,dk,2.5);eyes(c,4,-11,2.6,1.8);el(c,-8,2,5,6.5);ol(c,dk,2.5)}
 else{c.beginPath();c.moveTo(-8,9);c.lineTo(8,9);c.lineTo(5,-6);c.lineTo(-5,-6);c.closePath();ol(c,C(col),2.5);c.beginPath();c.moveTo(-8,-6);c.quadraticCurveTo(1,-26,9,-6);c.closePath();ol(c,dk,2.5);eyes(c,2,-9,2.4,1.8,'#fff3c4');c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(10,8);c.lineTo(10,-16);c.stroke();el(c,10,-18,4);ol(c,t?'#ffb08a':'#bfe9ff',2)}
 c.restore();if(u.hp<u.mx)barD(x,y-26,26,u.hp/u.mx,col)}
function barD(x,y,w,k,col){c.fillStyle=INK;c.fillRect(x-w/2-1.5,y-1.5,w+3,7);c.fillStyle=col;c.fillRect(x-w/2,y,w*clamp(k,0,1),4)}
function towerD(u){const t=u.team,col=TCOL[t],x=u.x,y=u.y,C=a=>u.fl>0?'#fff':a;shd(c,x,y+16,34);pa(c,[x-26,y+16,x+26,y+16,x+18,y-46,x-18,y-46]);ol(c,C('#8d9aa2'),3);c.fillStyle='#6d7a83';c.fillRect(x-22,y-6,44,4);c.fillRect(x-20,y-28,40,4);
 c.beginPath();c.roundRect(x-24,y-58,48,13,4);ol(c,'#6d7a83',3);const g=Math.sin(clock*3+t)*2;el(c,x,y-76+g,22,22);c.fillStyle=col+'30';c.fill();pa(c,[x,y-100+g,x+13,y-76+g,x,y-60+g,x-13,y-76+g]);ol(c,col,3);c.fillStyle='#ffffffa0';pa(c,[x-2,y-94+g,x+4,y-78+g,x-2,y-68+g]);c.fill();barD(x,y-112,58,u.hp/u.mx,col)}
function throneD(u){const t=u.team,col=TCOL[t],x=u.x,y=u.y;shd(c,x,y+22,60);pa(c,[x-52,y+20,x+52,y+20,x+40,y-16,x-40,y-16]);ol(c,'#7d8a92',4);c.beginPath();c.roundRect(x-34,y-30,68,16,5);ol(c,'#6d7a83',3);const g=Math.sin(clock*2)*3;
 el(c,x,y-80+g,44,44);c.fillStyle=col+'28';c.fill();pa(c,[x,y-140+g,x+24,y-80+g,x,y-30+g,x-24,y-80+g]);ol(c,u.fl>0?'#fff':col,4);c.fillStyle='#ffffffa0';pa(c,[x-4,y-128+g,x+8,y-84+g,x-4,y-50+g]);c.fill();
 if(u.ivl){el(c,x,y-60,70,90);c.strokeStyle=col+'aa';c.setLineDash([8,6]);c.lineWidth=3;c.stroke();c.setLineDash([])}barD(x,y-156,80,u.hp/u.mx,col)}
function botD(u){el(c,u.x,u.y+12,20,8);c.lineWidth=3;c.strokeStyle=TCOL[u.team];c.stroke();if(u.fy>0)for(let i=0;i<2;i++){c.beginPath();c.arc(u.x,u.y-6,60+i*10,clock*15+i*2,clock*15+i*2+2.3);c.lineWidth=6-i*2;c.strokeStyle='#ffb35c99';c.stroke()}
 hero(c,u.x,u.y,u.a,{h:u.h,vw:branV(u,u.a),walk:u.walk,amp:u.amp,ra:u.ra,sw:u.sw,swm:u.swm,fy:u.fy,flash:u.fl,rg:u.rgT>0?1:0,hkOut:MP.some(m=>m.kind==='hk'&&m.src===u)});c.font='700 12px Rubik,sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle=INK;const nm=HEROES[u.h].name;c.strokeText(nm,u.x+6,u.y-62);c.fillStyle=TCOL[u.team];c.fillText(nm,u.x+6,u.y-62);barD(u.x+6,u.y-54,40,u.hp/u.mx,u.team?'#ff5a4a':'#7fd08a');lvlB(u.x-22,u.y-52,u.lvl,TCOL[u.team])}
function lvlB(x,y,l,col){c.beginPath();c.roundRect(x-9,y-9,18,16,4);c.fillStyle=INK;c.fill();c.lineWidth=2;c.strokeStyle=col;c.stroke();c.font='900 11px Rubik,sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText(l,x,y+3)}
function unitD(u){if(u.k==='hb')return botD(u);if(u.k==='tw')return towerD(u);if(u.k==='th')return throneD(u);if(u.nt)return enemy(c,u);creepD(u)}
function mobaFG(){for(const u of[...A,...E])if(u.k==='tw'&&u.tg&&alive(u.tg)){const k=Math.min(1,u.ramp/4),g=Math.sin(clock*3+u.team)*2,x0=u.x,y0=u.y-76+g,tx=u.tg.x,ty=u.tg.y-10;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(tx+rnd(-2,2),ty+rnd(-2,2));c.lineWidth=4+k*9;c.strokeStyle=`rgba(255,${Math.round(150-110*k)},40,.45)`;c.stroke();c.lineWidth=2+k*3;c.strokeStyle='#fff3c4';c.stroke();c.lineCap='butt';el(c,tx,ty,6+k*6);c.fillStyle='#ffb35caa';c.fill()}
 for(const m of MP)if(m.kind==='hk'&&alive(m.src)){const a=Math.atan2(m.y-m.src.y+8,m.x-m.src.x);hookD(m.src.x,m.src.y-8,m.x,m.y,a)}for(const u of[...A,...E,{...P,isP:1,pl:P.pl}])if(u.pl&&alive(u.pl.s)&&(!u.isP||!P.dead)){const s=u.pl.s,a=Math.atan2(u.y-s.y,u.x-s.x);hookD(s.x,s.y-8,u.x-Math.cos(a)*10,u.y-8-Math.sin(a)*10,a)}
 for(const m of MP){if(m.kind==='hk')continue;if(m.kind==='dg'){c.save();c.translate(m.x,m.y);c.rotate(clock*30);pa(c,[-10,-3,8,-3,13,0,8,3,-10,3]);ol(c,'#d8e6ff',2);c.restore();continue}el(c,m.x,m.y,m.big?5:4);c.fillStyle=m.col;c.fill();c.lineWidth=2;c.strokeStyle=INK;c.stroke()}
 for(const u of BOTS)if(u.asn&&alive(u.asn.tg)){const e=u.asn.tg,k=u.asn.t;c.beginPath();c.moveTo(u.x,u.y-8);c.lineTo(e.x,e.y);c.lineWidth=2;c.strokeStyle='#ff3b2f90';c.stroke();c.save();c.translate(e.x,e.y);c.rotate(clock*3);const R=24+k*30;c.lineWidth=3;c.strokeStyle='#ff3b2f';c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();c.restore()}}
function mobaUnder(){for(const z of EZ){el(c,z.x,z.y,z.R,z.R*.62);c.fillStyle='rgba(255,90,60,.14)';c.fill();c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#ff5a4acc';c.stroke();c.setLineDash([])}
 if(!P.dead)for(const u of E)if(u.k==='tw'&&!u.dead&&dst(u,P)<u.rng+170){el(c,u.x,u.y,u.rng,u.rng);c.fillStyle=u.tg===PT?'rgba(255,60,40,.12)':'rgba(255,60,40,.05)';c.fill();c.setLineDash([12,8]);c.lineWidth=3;c.strokeStyle='#ff5a4a99';c.stroke();c.setLineDash([])}}
let FOG=null;function fogD(tx,ty){const k=4,w=Math.ceil(vw/k),h=Math.ceil(vh/k);if(!FOG){FOG=document.createElement('canvas')}if(FOG.width!==w||FOG.height!==h){FOG.width=w;FOG.height=h}const q=FOG.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.fillStyle='rgba(8,12,22,.55)';q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';
 const zs=sc*(CALM?1:1+zoom);for(const v of VS){const x=(vw/2+(v[0]-tx)*zs)/k,y=(vh/2+(v[1]-ty)*zs)/k,R=v[2]*zs/k;if(x<-R||y<-R||x>w+R||y>h+R)continue;const g=q.createRadialGradient(x,y,R*.6,x,y,R);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(x-R,y-R,2*R,2*R)}q.globalCompositeOperation='source-over';c.drawImage(FOG,0,0,vw,vh)}
function miniMoba(){const q=$('map').getContext('2d'),s=.062,X=x=>104+(x-MC)*s,Y=y=>78+(y-MC)*s;q.clearRect(0,0,208,156);q.beginPath();q.moveTo(X(MC),Y(MC-MDI));q.lineTo(X(MC+MDI),Y(MC));q.lineTo(X(MC),Y(MC+MDI));q.lineTo(X(MC-MDI),Y(MC));q.closePath();q.fillStyle='#3f6b3a';q.fill();q.save();q.clip();q.fillStyle='#4a3a40';q.fillRect(0,0,208,Y(MC));q.restore();q.strokeStyle='#1b1216';q.lineWidth=2;q.stroke();if(P.dead){q.strokeStyle='#fff';q.lineWidth=1.5;const hw=vw/sc/2*s,hh=vh/sc/2*s;q.strokeRect(X(SPX)-hw,Y(SPY)-hh,hw*2,hh*2)}
 q.fillStyle='#5aa3c8';q.fillRect(X(MC-MDI),Y(MC)-3,MDI*2*s,6);q.strokeStyle='#cfb487';q.lineWidth=3;for(const L of LNS){q.beginPath();L.forEach((p,i)=>i?q.lineTo(X(p[0]),Y(p[1])):q.moveTo(X(p[0]),Y(p[1])));q.stroke()}
 visSrc();for(const u of[...A,...E]){if(u.dead||!seen(u))continue;const x=X(u.x),y=Y(u.y);q.fillStyle=u.team===2?'#c9b59a':TCOL[u.team];if(u.k==='tw'){q.fillRect(x-4,y-4,8,8);q.strokeStyle='#1b1216';q.lineWidth=1.5;q.strokeRect(x-4,y-4,8,8)}else if(u.k==='th'){q.fillRect(x-6,y-6,12,12);q.strokeRect(x-6,y-6,12,12)}else if(u.k==='hb'){q.beginPath();q.arc(x,y,5,0,TAU);q.fill();q.lineWidth=2;q.strokeStyle='#1b1216';q.stroke()}else q.fillRect(x-1.5,y-1.5,3,3)}
 if(!P.dead){q.beginPath();q.arc(X(P.x),Y(P.y),6,0,TAU);q.fillStyle='#fff';q.fill();q.lineWidth=2.5;q.strokeStyle='#1b1216';q.stroke()}}

/* ---------- ЗВУК ---------- */
let ac=null,mute=false,VOL={m:.6,s:.8};try{const v=JSON.parse(localStorage.getItem('odg-vol'));if(v&&typeof v.m==='number')VOL=v;else if(localStorage.getItem('odg-mute')==='1')VOL.s=0}catch{}mute=VOL.s<=0;
let SB=null,MB=null;const sbus=()=>{if(!SB){SB=ac.createGain();SB.gain.value=VOL.s;SB.connect(ac.destination)}return SB};
function saveVol(){mute=VOL.s<=0;try{localStorage.setItem('odg-vol',JSON.stringify(VOL))}catch{}if(SB)SB.gain.setTargetAtTime(VOL.s,ac.currentTime,.05);musVol()}
const lastS={};
let nb=null;function noise(t,ty,f1,f2,d,v){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type=ty;f.Q.value=ty==='bandpass'?1.4:.7;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v*.25,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f).connect(g).connect(sbus());s.start(t,Math.random()*.2);s.stop(t+d)}
function thump(t,f1,f2,d,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f1*rnd(.94,1.06),t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(sbus());o.start(t);o.stop(t+d)}
function sfx(n){if(mute||!ac||sim)return;const t=ac.currentTime;if(t-(lastS[n]||0)<.045)return;lastS[n]=t;
 if(n==='gun'){noise(t,'lowpass',4000,300,.12,.35);return thump(t,220,60,.12,.35)}
 if(n==='swing')return noise(t,'bandpass',500,1700,.15,.2);
 if(n==='whirl'){noise(t,'bandpass',300,2200,.3,.32);return thump(t,120,50,.2,.16)}
 if(n==='hit'){noise(t,'lowpass',2600,300,.09,.34);return thump(t,170,46,.15,.42)}
 if(n==='crit'){noise(t,'bandpass',2600,7000,.14,.3);thump(t,1200,500,.12,.12);return thump(t,150,38,.24,.55)}
 if(n==='heavy'){noise(t,'lowpass',3200,180,.2,.45);thump(t,130,32,.3,.6);return thump(t,320,90,.08,.2)}
 const D={hurt:['sawtooth',220,60,.2,.1],die:['square',300,60,.14,.05],zap:['sawtooth',1400,200,.12,.05],shot:['triangle',520,300,.07,.03],boom:['sawtooth',120,30,.3,.12],coin:['square',980,1480,.07,.025],dash:['sine',300,800,.12,.06],door:['square',110,60,.2,.06],clear:['triangle',440,1100,.35,.08],act:['triangle',330,990,.25,.09],buy:['square',660,1320,.14,.04]}[n];
 if(!D)return;const o=ac.createOscillator(),g=ac.createGain();o.type=D[0];o.frequency.setValueAtTime(D[1],t);o.frequency.exponentialRampToValueAtTime(D[2],t+D[3]);g.gain.setValueAtTime(D[4],t);g.gain.exponentialRampToValueAtTime(.0008,t+D[3]);o.connect(g).connect(sbus());o.start(t);o.stop(t+D[3])}
let sim=false;

/* ---------- МУЗЫКА: синтезированные треки ---------- */
const SCL={min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,3,5,7,8,10],hm:[0,2,3,5,7,8,11],maj:[0,2,4,5,7,9,11]};
const TRK={
 menu:{bpm:72,root:50,sc:'min',prog:[0,5,3,4,0,5,6,4],pad:'saw',padV:.05,bass:'x...............',arp:'0..1..2..1..0...',arpW:'triangle',arpV:.035,arpO:12,k:'x.......x.......',s:'',h:'',lead:.04,leadW:'triangle',seed:11,tim:1},
 d0:{bpm:84,root:45,sc:'hm',prog:[0,0,5,4],pad:'tri',padV:.045,bass:'x.......x..o....',arp:'0...2...1...2...',arpW:'triangle',arpV:.03,arpO:12,k:'x.......x.......',s:'........x.......',h:'',lead:.03,leadW:'sine',seed:21},
 d1:{bpm:96,root:48,sc:'dor',prog:[0,3,0,6],pad:'tri',padV:.035,bass:'x..x..o.x..x..f.',arp:'0.2.1.2.3.2.1.2.',arpW:'square',arpV:.018,arpO:12,k:'x.....x...x.....',s:'....x.......x...',h:'..x...x...x...x.',lead:.025,leadW:'triangle',seed:31},
 d2:{bpm:68,root:52,sc:'min',prog:[0,5,2,6],pad:'sin',padV:.05,bass:'x...............',bell:'0.....2.....4...',arp:'',arpV:0,k:'',s:'',h:'....x.......x...',lead:.03,leadW:'sine',seed:41},
 d3:{bpm:128,root:40,sc:'phr',prog:[0,1,0,6],pad:'saw',padV:.03,bass:'xxoxxxoxxxoxxfox',bassW:'sawtooth',arp:'',arpV:0,k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',lead:.035,leadW:'sawtooth',seed:51,dist:1},
 boss:{bpm:150,root:45,sc:'hm',prog:[0,5,6,4],pad:'saw',padV:.03,bass:'xoxoxoxoxoxofofo',bassW:'sawtooth',arp:'0.1.2.1.0.1.2.4.',arpW:'square',arpV:.016,arpO:12,k:'x..x..x.x..x..x.',s:'....x.......x..x',h:'xxxxxxxxxxxxxxxx',lead:.035,leadW:'square',seed:61,dist:1},
 sand:{bpm:104,root:53,sc:'maj',prog:[0,4,5,3],pad:'tri',padV:.03,bass:'x...o...x...o...',arp:'0.1.2.1.0.1.2.1.',arpW:'triangle',arpV:.028,arpO:12,k:'x.......x.......',s:'....x.......x...',h:'..x...x...x...x.',lead:.03,leadW:'square',seed:71},
 mE:{bpm:100,root:50,sc:'dor',prog:[0,6,5,6],pad:'saw',padV:.035,bass:'x...x...x...x.o.',arp:'0...1...2...1...',arpW:'triangle',arpV:.025,arpO:12,k:'x.......x.......',s:'....x..x....x.xx',h:'',lead:.03,leadW:'triangle',seed:81,tim:1},
 mM:{bpm:118,root:50,sc:'min',prog:[0,5,3,4],pad:'saw',padV:.035,bass:'x.xox.xox.xox.xo',bassW:'sawtooth',arp:'0.1.2.1.0.1.2.1.',arpW:'square',arpV:.016,arpO:12,k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',lead:.032,leadW:'square',seed:91},
 mL:{bpm:138,root:52,sc:'hm',prog:[0,5,6,4,0,3,4,4],pad:'saw',padV:.04,bass:'xoxoxoxoxoxoxoxo',bassW:'sawtooth',arp:'0.1.2.4.2.1.0.1.',arpW:'square',arpV:.016,arpO:12,k:'x..xx...x..xx...',s:'....x.......x.xx',h:'xxxxxxxxxxxxxxxx',lead:.038,leadW:'sawtooth',seed:101,tim:1,dist:1},
 win:{bpm:112,root:53,sc:'maj',prog:[0,3,4,0],pad:'saw',padV:.04,bass:'x...o...x...o...',arp:'0.1.2.4.2.4.6.4.',arpW:'square',arpV:.02,arpO:12,k:'x.......x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',lead:.04,leadW:'square',seed:111,tim:1},
 lose:{bpm:60,root:45,sc:'min',prog:[0,5,3,4],pad:'tri',padV:.05,bass:'x...............',arp:'0.......1.......',arpW:'sine',arpV:.03,arpO:12,k:'',s:'',h:'',lead:.03,leadW:'sine',seed:121}};
const mf=m=>440*Math.pow(2,(m-69)/12);
function dn(T,d){const sc=SCL[T.sc];return T.root+sc[((d%7)+7)%7]+12*Math.floor(d/7)}
function genMel(T){const R=mulb(T.seed),bars=T.prog.length,out=[];let cur=T.prog[0]+7;const rh=[[0,4,8,12],[0,6,8,12,14],[0,2,4,8,10,12],[0,8,10,12],[0,3,6,8,12]];
 for(let b=0;b<bars;b++){const ch=T.prog[b]+7,pat=rh[Math.floor(R()*rh.length)];for(let i=0;i<pat.length;i++){const st=pat[i],len=(pat[i+1]??16)-st;if(R()<.18&&i>0)continue;if(i===0||st===8){const opts=[ch,ch+2,ch+4,ch+7];let best=opts[0];for(const o of opts)if(Math.abs(o-cur)<Math.abs(best-cur))best=o;cur=best}else cur+=R()<.5?(R()<.5?1:-1):(R()<.5?2:-2);cur=Math.max(ch-2,Math.min(ch+9,cur));out.push([b*16+st,len,cur])}}return out}
for(const k in TRK)TRK[k].mel=genMel(TRK[k]);
let MUS={want:null,cur:null,duck:1};
function musVol(){if(!MB)return;MB.gain.setTargetAtTime(VOL.m*MUS.duck,ac.currentTime,.3)}
function mOut(Tr){return Tr.g}
function vox(Tr,t,f,d,type,v,o={}){const os=ac.createOscillator(),g=ac.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.det)os.detune.value=o.det;const a=o.a??.01,rl=o.r??.15;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d-rl));g.gain.linearRampToValueAtTime(0,t+d+.02);let n=os;if(o.lp){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);n=fl}n.connect(g).connect(mOut(Tr));os.start(t);os.stop(t+d+.05)}
function mnoise(Tr,t,ty,f,d,v){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=MR()*2-1}const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;fl.type=ty;fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(fl).connect(g).connect(mOut(Tr));s.start(t,MR()*.3);s.stop(t+d+.02)}
function mkick(Tr,t,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.22);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(mOut(Tr));o.start(t);o.stop(t+.32)}
const PADW={saw:'sawtooth',tri:'triangle',sin:'sine'};
function mStep(Tr,t){const T=Tr.T,sd=60/T.bpm/4,bars=T.prog.length,st=Tr.step%(16*bars),bar=Math.floor(st/16),s=st%16,dg=T.prog[bar],ch=[dg,dg+2,dg+4,dg+7,dg+9,dg+11,dg+14];
 if(s===0&&T.padV){for(let i=0;i<3;i++)for(const det of[-7,7])vox(Tr,t,mf(dn(T,ch[i])),sd*16,PADW[T.pad],T.padV/2,{a:.5,r:.8,lp:T.pad==='saw'?900:2400,det})}
 const bc=T.bass[s];if(bc&&bc!=='.'){const n=dn(T,dg)-12+(bc==='o'?12:bc==='f'?7:0);vox(Tr,t,mf(n),sd*(T.bassW==='sawtooth'?.9:1.8),T.bassW||'triangle',T.bassW==='sawtooth'?.05:.1,{lp:T.bassW==='sawtooth'?(T.dist?700:500):900,a:.005,r:.05})}
 const ac2=T.arp&&T.arp[s];if(ac2&&ac2!=='.'&&T.arpV){vox(Tr,t,mf(dn(T,ch[+ac2])+(T.arpO||0)),sd*1.6,T.arpW,T.arpV,{a:.004,r:sd*1.2,lp:3500})}
 const bl=T.bell&&T.bell[s];if(bl&&bl!=='.'){const f=mf(dn(T,ch[+bl])+24);vox(Tr,t,f,1.6,'sine',.035,{a:.002,r:1.5});vox(Tr,t,f*2.76,.8,'sine',.012,{a:.002,r:.75})}
 if(T.k&&T.k[s]==='x')mkick(Tr,t,.32);if(T.s&&T.s[s]==='x'){mnoise(Tr,t,'bandpass',1800,.16,.16);vox(Tr,t,190,.08,'triangle',.06,{a:.002,r:.06})}if(T.h&&T.h[s]==='x')mnoise(Tr,t,'highpass',7500,.045,.05);
 if(T.tim&&s===0&&bar%2===0)vox(Tr,t,mf(dn(T,dg)-24),.9,'sine',.16,{a:.004,r:.8});
 for(const m of T.mel)if(m[0]===st)vox(Tr,t,mf(dn(T,m[2])+12),sd*m[1]*.92,T.leadW,T.lead,{a:.02,r:Math.min(.2,sd*m[1]*.4),lp:T.leadW==='sine'?5000:2600})}
function musPick(){if(mode==='menu'||!G||!$('menu').hidden||!$('modes').hidden||!$('hsel').hidden||!$('coop').hidden||!$('learn').hidden||!$('hcmp').hidden)return'menu';
 if(G.vic)return G.vic.w?'win':'lose';if(mode==='end')return $('et').textContent&&G.win?'win':'lose';
 if(G.moba){const tf=[...A,...E].filter(u=>u.k==='tw'&&u.dead).length;return G.time>=540||tf>=3?'mL':G.time>=240||tf>=1?'mM':'mE'}
 if(G.sand||G.tut)return'sand';const r=room();if(r&&r.t==='boss'&&E.some(e=>e.k==='boss'&&!e.dead))return'boss';return'd'+(G.stage%4)}
function musTick(){if(!ac||ac.state!=='running')return;if(!MB){MB=ac.createGain();MB.gain.value=0;MB.connect(ac.destination);musVol()}
 const w=VOL.m>0?musPick():null,dk=mode==='pause'?.35:1;if(dk!==MUS.duck){MUS.duck=dk;musVol()}
 if(w!==MUS.want){MUS.want=w;const old=MUS.cur;if(old){old.g.gain.cancelScheduledValues(ac.currentTime);old.g.gain.setTargetAtTime(0,ac.currentTime,.5);setTimeout(()=>{try{old.g.disconnect()}catch{}},4000)}MUS.cur=null;
  if(w){const T=TRK[w],g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,ac.currentTime+.2,.6);g.connect(MB);const tr={T,g,step:0,next:ac.currentTime+.25};if(w==='boss'){tr.T={...T,root:45+[0,3,-2,5][G.stage%4]}}MUS.cur=tr}}
 const tr=MUS.cur;if(!tr)return;const sd=60/tr.T.bpm/4;if(tr.next<ac.currentTime-.5)tr.next=ac.currentTime+.05;while(tr.next<ac.currentTime+.25){mStep(tr,tr.next);tr.step++;tr.next+=sd}}
setInterval(()=>{try{musTick()}catch(e){}},60);
document.addEventListener('pointerdown',()=>wake(),{capture:true});document.addEventListener('keydown',()=>wake(),{capture:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend?.();else ac.resume?.()});
const wake=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()?.catch?.(()=>{})}catch{}};


/* ---------- МЕТА-ПРОГРЕСС: осколки, улучшения, открытие героев ---------- */
let META={sh:0,tot:0,up:{},st:{kills:0,boss:{}},unl:{}};try{const m=JSON.parse(localStorage.getItem('odg-meta'));if(m&&m.st)META=Object.assign(META,m)}catch{}
const saveMeta=()=>{try{localStorage.setItem('odg-meta',JSON.stringify(META))}catch{}};
const UPG=[['hp','Standhaftigkeit','+6 % Leben',5,25],['dmg','Härtung','+5 % Schaden',5,30],['gold','Geldbeutel','+40 Startmünzen',5,20],['xp','Weisheit','+10 % Erfahrung',3,35],['disc','Beziehungen','−5 % Ladenpreise',3,40],['rev','Zweiter Atem','Einmal pro Lauf mit 40 % Leben aufstehen statt zu verlieren',1,150]];
const upL=k=>META.up[k]||0,upCost=u=>u[4]*(upL(u[0])+1);
const bossMax=()=>Math.max(0,...Object.values(META.st.boss));
const UNL={mira:{t:'Besiege den Boss von Stufe 2 mit Bran',pr:()=>[Math.min(2,META.st.boss.bran||0),2]},grox:{t:'Töte 300 Gegner in Verliesen',pr:()=>[Math.min(300,META.st.kills),300]},gurt:{t:'Besiege den Boss von Stufe 3 mit einem beliebigen Helden',pr:()=>[Math.min(3,bossMax()),3]}};
const isUnl=h=>h==='bran'||!!META.unl[h]||!UNL[h];
function chkUnl(){for(const h in UNL){const[a,b]=UNL[h].pr();if(!META.unl[h]&&a>=b){META.unl[h]=1;saveMeta();if(!sim)ann('Neuer Held!',`Held freigeschaltet: <em>${HEROES[h].name}</em>`,'#ffd27a',1)}}}
function metaKill(e){if(sim||G.moba||G.sand||G.tut||(G.coop&&CUR!==LOC))return;META.st.kills++;if(META.st.kills%25===0)saveMeta();chkUnl()}
function metaBoss(){if(sim||G.moba||G.sand||G.tut)return;const g=G.coop?LOC.G:G;g.bk=(g.bk||0)+1;META.st.boss[g.hero]=Math.max(META.st.boss[g.hero]||0,G.stage+1);saveMeta();chkUnl()}
function grantShards(w){if(sim||G.sand||G.tut)return 0;const g=G.coop&&LOC?LOC.G:G;let n=G.moba?8+2*(g.kills||0)+(w?15:0):4+6*G.stage+Math.floor((g.kills||0)/10)+10*(g.bk||0)+(w?20:0);n=Math.round(n);META.sh+=n;META.tot+=n;saveMeta();return n}
function metaUI(){$('mshv').textContent=META.sh;$('msh2').textContent=META.sh;
 $('mupg').innerHTML=UPG.map(u=>{const l=upL(u[0]),mx=l>=u[3],c=upCost(u);return`<div class="mu"><b>${u[1]}</b><span>${u[2]}</span><div class="rk">${Array.from({length:u[3]},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div><button data-u="${u[0]}" ${mx||META.sh<c?'disabled':''}>${mx?'Maximum':SHI+' '+c}</button></div>`}).join('');
 $('mher').innerHTML=HID.map(k=>{const u=isUnl(k),q=UNL[k];const[a,b]=q?q.pr():[1,1];return`<div class="mh ${u?'':'lk'}" style="--hc:${HCOL[k]}"><b>${HEROES[k].name}</b><span>${u?'Freigeschaltet':q.t}</span>${u?'':`<i><s style="width:${a/b*100}%"></s></i><small>${a} / ${b}</small>`}</div>`}).join('')}
const SHI='<svg viewBox="0 0 16 16" class="shi"><path d="M8 1l5 5-5 9-5-9z" fill="#b99cff" stroke="#1b1216" stroke-width="1.5"/><path d="M8 1v14M3 6h10" stroke="#e7dcff" stroke-width=".8"/></svg>';
function openMeta(){$('menu').hidden=true;$('meta').hidden=false;metaUI()}
/* ---------- СОХРАНЕНИЕ ---------- */
function save(){if(sim||G.sand||G.moba||G.coop)return;const g=COIN.reduce((a,c)=>a+(c.v||0),0);try{localStorage.setItem('odg-run',JSON.stringify({...G,gold:G.gold+g,earned:G.earned+g}))}catch{}}
function loadRun(){try{const g=JSON.parse(localStorage.getItem('odg-run'));if(!(g&&g.v===1&&g.hp>0&&g.inv.every(i=>I[i])))return null;g.lvl=g.lvl||1;if(g.mp==null)g.mp=100;g.xp=g.xp||0;if(!HEROES[g.hero])return null;g.sk=Object.assign(Object.fromEntries(HEROES[g.hero].sk.map(k=>[k,0])),g.sk);return g}catch{return null}}
const wipe=()=>{try{localStorage.removeItem('odg-run')}catch{}};

/* ---------- РИСОВАНИЕ ---------- */
const cv=$('cv'),c=cv.getContext('2d');let vw=0,vh=0,sc=1,dpr=1,cache=null,cam=[0,0],vig=null;
let turn=false,SA={t:0,b:0,l:0,r:0},TW=0,TT=0,TL=0;const loc=e=>turn?[e.clientY-TT,TW-e.clientX]:[e.clientX-TL,e.clientY-TT];
function safeA(){const d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(d);const c=getComputedStyle(d),o={t:parseFloat(c.paddingTop)||0,r:parseFloat(c.paddingRight)||0,b:parseFloat(c.paddingBottom)||0,l:parseFloat(c.paddingLeft)||0};d.remove();return o}
function size(){dpr=Math.min(devicePixelRatio||1,2);let iw=innerWidth,ih=innerHeight;const A=$('app').style;SA=safeA();
 const app=navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;if(app&&screen.width&&screen.height){const lo=Math.min(screen.width,screen.height),hi=Math.max(screen.width,screen.height);if(ih>iw){iw=Math.max(iw,lo);ih=Math.max(ih,hi)}else{iw=Math.max(iw,hi);ih=Math.max(ih,lo)}}
 turn=ih>iw&&matchMedia('(pointer:coarse)').matches;TW=iw;
 if(turn){vw=Math.round(ih-SA.t-SA.b);vh=Math.round(iw-SA.l-SA.r);TT=SA.t;TL=0;A.left=A.top='0';A.transform=`translate(${iw-SA.r}px,${SA.t}px) rotate(90deg)`;TW=iw-SA.r}else{vw=Math.round(iw-SA.l-SA.r);const ah=ih-SA.t-SA.b;vh=Math.min(ah,Math.max(320,Math.round(vw*.7)));TL=SA.l;TT=Math.round(SA.t+(ah-vh)/2);A.left=TL+'px';A.top=TT+'px';A.transform='none'}A.width=vw+'px';A.height=vh+'px';cv.width=vw*dpr;cv.height=vh*dpr;sc=clamp(Math.min(vw/740,vh/410),.6,2.4);cache=null;place($('hud'));if(!$('edit').hidden)edUI();
 vig=document.createElement('canvas');vig.width=vig.height=128;const q=vig.getContext('2d'),g=q.createRadialGradient(64,64,34,64,64,90);g.addColorStop(0,'#12080c00');g.addColorStop(1,'#12080cb0');q.fillStyle=g;q.fillRect(0,0,128,128);if(mode==='menu')drawScene()}
const toWorld=(x,y)=>[(x-vw/2)/sc+cam[0],(y-vh/2)/sc+cam[1]];
const M=110;
function mulb(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function rr(q,x,y,w,h,r){q.beginPath();q.roundRect(x,y,w,h,r)}
/* Растровые текстуры. Пока файл не загружен или не загрузился, виден нарисованный кодом пол */
const ART={};function artLoad(k,src,cb){const im=new Image();im.src=src;im.decode().then(()=>{ART[k]=im;cache=null;if(cb)cb()}).catch(()=>{})}
artLoad('floor1','art-floor-1.webp');
artLoad('wall1','art-wall-1.webp');
artLoad('torch1','art-torch-1.webp');
artLoad('door1','art-door-1-open.webp');artLoad('bars1','art-door-1-bars.webp');artLoad('pillar1','art-pillar-1.webp');artLoad('crate1','art-crate-1.webp');artLoad('crate1b','art-crate-1-broken.webp');artLoad('spb1','art-spikes-1-base.webp');artLoad('spu1','art-spikes-1-up.webp');artLoad('chest1','art-chest-1.webp');artLoad('chest1o','art-chest-1-open.webp');
const BR={torso:[8,8,392,420,272,394],sword:[420,8,624,140,1,71],head:[420,160,232,240,363,213],headb:[668,160,236,240,363,213],tails:[420,412,256,156,138,358],hair:[692,412,228,188,254,160],legL:[8,624,100,136,328,751],legR:[124,624,124,124,523,764],fore:[264,624,100,92,571,541],
 btorso:[8,8,364,444,336,366,1],bhead:[384,168,216,236,403,215,1],bhair:[612,168,232,212,293,160,1],btails:[384,416,264,152,184,357,1],blegL:[660,416,108,144,569,746,1],blegR:[780,416,104,136,371,751,1],bfore:[856,168,76,72,651,504,1],bpad:[856,252,112,124,554,418,1],bsword:[384,8,620,148,2,43,1]},BM=[],BKM=[],BVS=new WeakMap;let BS=null;
// Бран: слои вырезаны из утверждённого арта, 12 px на единицу, точка героя (512,690)
function branMip(M,s){M.length=0;M.push(s);for(let i=0;i<2;i++){const n=document.createElement('canvas');n.width=s.width/2;n.height=s.height/2;const q=n.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(s,0,0,n.width,n.height);M.push(s=n)}}
artLoad('bran1','art-bran-1.webp',()=>{branMip(BM,ART.bran1);if(!$('hsel').hidden)hselUI();coopUI()});
artLoad('bran1b','art-bran-1-back.webp',()=>branMip(BKM,ART.bran1b));
// ракурс и сторона с запасом у границы, чтобы герой не мигал при прицеливании почти вверх; только для рисования
function branV(e,f){let s=BVS.get(e);if(!s)BVS.set(e,s={b:false,L:Math.cos(f)<0?-1:1});s.b=Math.sin(f)<(s.b?-.4:-.58);if(Math.cos(f)*s.L<-.1)s.L=-s.L;return s}
function branP(q,m,n,px,py,a,dx=0,dy=0,sk=0){const[x,y,w,h,ox,oy,bs]=BR[n],k=1/(1<<m);q.save();q.translate((px-512)/12+dx,(py-690)/12+dy);q.rotate(a);if(sk)q.transform(1,sk,0,1,0,0);q.drawImage((bs?BKM:BM)[m],x*k,y*k,w*k,h*k,(ox-px)/12,(oy-py)/12,w/12,h/12);q.restore()}
function branArt(q,f,o,v){const A=q.globalAlpha,t=q.getTransform(),z=hyp(t.a,t.b);if(A>.99&&!(o.flash>0))return branL(q,f,o,v,z);
 const k=Math.min(12,Math.max(1,Math.ceil((o.al?z*.6:z)*2)/2)),n=Math.ceil(150*k);if(!BS)BS=document.createElement('canvas');if(BS.width<n)BS.width=BS.height=n;const s=BS.getContext('2d');s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,n,n);s.setTransform(k,0,0,k,n/2,n/2);branL(s,f,o,v,k);
 if(o.flash>0){s.globalCompositeOperation='source-atop';s.globalAlpha=.6;s.fillStyle='#fff';s.fillRect(-75,-75,150,150);s.globalAlpha=1;s.globalCompositeOperation='source-over'}q.drawImage(BS,0,0,n,n,-n/2/k,-n/2/k,n/k,n/k)}
function branL(q,f,o,{L,SQ,sp,g,sa,am,by,rl,hot},z){if(sp)SQ=.45+.55*Math.abs(Math.cos(g));const has=BKM.length>0,bk=has&&(sp?Math.sin(g)<0:o.vw?o.vw.b:Math.sin(f)<-.5);if(!sp&&o.vw)L=o.vw.L;
 const m=z>6?0:z>3?1:2,T=o.t??clock,cw=o.walk?Math.cos(o.walk)*am:0,w=o.walk?Math.sin(o.walk)*am:0,up=rl?0:-Math.abs(cw)*1.5,br=Math.sin(T*2.1)*.22,D=180/Math.PI,nm=v=>Math.atan2(Math.sin(v),Math.cos(v));
 let a=nm(L>0?sa:Math.PI-sa);if(rl)a=2.75;else if(bk&&!sp&&!(o.sw>0)){const rs=Math.cos(f)<0?.9:-.9,k=clamp(1-Math.abs(nm((o.ra??rs)-rs))/1.2,0,1);a=nm(a+nm(-48/D-(L>0?f+rs:Math.PI-f-rs))*k)}else if(!has&&!(o.sw>0||o.wu>0||sp||o.ln>.3)&&a*D<-100)a=-100/D;
 const ad=a*D,back=ad<-100||ad>(bk?100:150),E=bk?[639,540.5,8.43,-28,-3.1]:[588,568,8.25,0,20],
 u=Math.max(o.sw>0?Math.min(1,o.sw/(o.swm||.2)*3):0,clamp((o.ln||0)*1.6,0,1),sp?1:0),ph=((32.5+E[3]+55*Math.sin(a+40/D))*(1-u)+clamp(ad*.55+8,-60,75)*u)/D,hx=(E[0]-512)/12+Math.cos(ph)*E[2],hy=(E[1]-690)/12+Math.sin(ph)*E[2]+br*.5,h2=1+(hot-1)*.5;
 q.save();if(!rl)q.translate(0,up-by);
 const arm=()=>{q.save();q.scale(L*SQ,1);branP(q,m,bk?'bfore':'fore',E[0],E[1],ph-E[4]/D,0,br*.5);if(bk&&!back)branP(q,m,'bpad',512,690,0);q.restore();q.save();q.translate(hx*L*SQ,hy);q.scale(L,1);q.rotate(a);q.scale(h2,h2);if(o.wu>0&&o.big){q.beginPath();q.roundRect(10,-8,38,16,8);q.fillStyle='#8fe3e8b0';q.fill()}const[x,y,sw,sh,ox,oy]=BR[bk?'bsword':'sword'],k=1/(1<<m);q.drawImage((bk?BKM:BM)[m],x*k,y*k,sw*k,sh*k,(ox-96)/12,(oy-128)/12,sw/12,sh/12);q.restore()};
 if(back)arm();q.save();q.scale(L*SQ,1);
 const fl=Math.sin(T*3.1),mv=am*(o.walk?1:0),tail=(n,x,y)=>branP(q,m,n,x,y,.05*fl+mv*(.1+.06*Math.sin(T*11)),0,br,.07*Math.sin(T*2.3+1)+mv*.08*Math.sin(T*9)),hair=(n,x,y)=>branP(q,m,n,x,y,.045*Math.sin(T*1.9+.6)-mv*(.05+.05*Math.sin(T*10)),0,br*1.4+mv*w*.3),leg=(n,s,x)=>branP(q,m,n,x,800,s*w*.12,s*w*2.9,-up-Math.max(0,s*cw)*2.4),head=(n,x)=>branP(q,m,n,x,430,.012*Math.sin(T*2.1+.8)+w*.025,0,br*1.4);
 if(bk){tail('btails',421,405);leg('blegR',1,434);leg('blegL',-1,611);branP(q,m,'btorso',512,690,0);head('bhead',509);hair('bhair',472,258)}
 else{tail('tails',378,392);hair('hair',420,235);leg('legL',1,388);leg('legR',-1,566);branP(q,m,'torso',512,690,0);head(sp&&Math.sin(g)<-.15?'headb':'head',480)}
 q.restore();if(!back)arm();q.restore()}
function paintRoom(q,r,b){const R=mulb(r.sd);q.fillStyle=b.wt;q.fillRect(-M,-M,r.W+2*M,r.H+2*M);q.fillStyle=b.w;rr(q,-30,-92,r.W+60,r.H+122,26);q.fill();
 q.fillStyle=b.face;q.fillRect(0,-66,r.W,68);q.fillStyle=b.w;for(let y=0;y<3;y++)for(let x=-(y%2)*26;x<r.W;x+=52){if(R()<.8){q.globalAlpha=.34;q.fillRect(Math.max(0,x+1),-64+y*22,2.5,20)}q.globalAlpha=.34;q.fillRect(0,-66+y*22,r.W,2.5)}q.globalAlpha=1;
 if(b===BIO[0]&&ART.wall1){q.save();try{const p=q.createPattern(ART.wall1,'repeat');p.setTransform(new DOMMatrix().translate(0,-68.5).scale(376/1024));q.fillStyle=p;q.fillRect(0,-66,r.W,68)}catch{}q.restore()}
 q.fillStyle=b.f;q.fillRect(0,0,r.W,r.H);const t=47;for(let y=0;y<r.H;y+=t)for(let x=0;x<r.W;x+=t){const w=Math.min(t,r.W-x)-3,h=Math.min(t,r.H-y)-3;if(w<4||h<4)continue;if(R()<.45){q.fillStyle=b.f2;rr(q,x+1.5,y+1.5,w,h,5);q.fill()}q.strokeStyle=b.l;q.lineWidth=2;q.globalAlpha=.55;rr(q,x+1,y+1,w+1,h+1,5);q.stroke();q.globalAlpha=1;
  if(R()<.09){q.beginPath();q.moveTo(x+8,y+10);q.lineTo(x+20,y+22);q.lineTo(x+17,y+34);q.stroke()}}
 if(b===BIO[0]&&ART.floor1){q.save();try{const p=q.createPattern(ART.floor1,'repeat');p.setTransform(new DOMMatrix().scale(376/1024));q.fillStyle=p;q.fillRect(0,0,r.W,r.H)}catch{}q.restore()}
 for(let i=0;i<14;i++){const x=20+R()*(r.W-40),y=20+R()*(r.H-40),k=G?G.stage%4:0;q.strokeStyle=INK;q.lineWidth=1.5;if(k===0){q.fillStyle='#e9dcc0';q.beginPath();q.ellipse(x,y,6,2,R()*3,0,TAU);q.fill();q.beginPath();q.ellipse(x+5,y+4,5,1.8,R()*3,0,TAU);q.fill()}else if(k===1){q.fillStyle=R()<.5?'#f2a65c':'#f3dfc0';q.beginPath();q.arc(x,y,3+R()*4,Math.PI,0);q.fill();q.fillRect(x-1.5,y,3,5)}else if(k===2){q.fillStyle='#e6f7f8';q.globalAlpha=.6;q.beginPath();q.ellipse(x,y,14+R()*14,5+R()*5,0,0,TAU);q.fill();q.globalAlpha=1}else{q.strokeStyle='#ff8a3c';q.lineWidth=2.5;q.globalAlpha=.8;q.beginPath();q.moveTo(x,y);q.lineTo(x+9,y+6);q.lineTo(x+15,y+2);q.lineTo(x+24,y+9);q.stroke();q.globalAlpha=1}}
 q.fillStyle='#12080c55';q.fillRect(0,0,r.W,14);q.fillRect(0,0,8,r.H);
 for(const fx of r.W>600?[.2,.8]:[.18,.82]){const x=r.W*fx,g=q.createRadialGradient(x,-22,4,x,10,130);g.addColorStop(0,b.gl+'99');g.addColorStop(1,b.gl+'00');q.fillStyle=g;q.fillRect(x-130,-92,260,240);if(b===BIO[0]&&ART.torch1){q.save();q.imageSmoothingEnabled=true;q.imageSmoothingQuality='high';q.drawImage(ART.torch1,x-127.5*28/256,-30.5-288*56/512,28,56);q.restore();continue}q.fillStyle='#3b2420';q.strokeStyle=INK;q.lineWidth=2.5;rr(q,x-4,-30,8,20,3);q.fill();q.stroke();q.fillStyle=b.gl;q.beginPath();q.moveTo(x,-52);q.quadraticCurveTo(x+11,-36,x,-28);q.quadraticCurveTo(x-11,-36,x,-52);q.fill();q.stroke()}
 q.strokeStyle=INK;q.lineWidth=4;q.strokeRect(0,-68,r.W,r.H+70);q.lineWidth=3;q.beginPath();q.moveTo(0,0);q.lineTo(r.W,0);q.stroke()}
const ol=(q,f,w=3)=>{q.fillStyle=f;q.fill();q.lineWidth=w;q.strokeStyle=INK;q.stroke()};
const el=(q,x,y,a,b=a,r=0)=>{q.beginPath();q.ellipse(x,y,a,b,r,0,TAU)};
const pa=(q,s)=>{q.beginPath();for(let i=0;i<s.length;i+=2)i?q.lineTo(s[i],s[i+1]):q.moveTo(s[i],s[i+1]);q.closePath()};
const shd=(q,x,y,r)=>{q.fillStyle='#12080c55';el(q,x,y,r,r*.42);q.fill()};
const SLB=[],SLF=[];artLoad('slime1','art-slime-1.webp',()=>branMip(SLB,ART.slime1));artLoad('slime1f','art-slime-1-face.webp',()=>branMip(SLF,ART.slime1f));
// слизень катакомб: якорь тела (256,432) на полу, 12 px на единицу; лицо отдельно и сдвигается к герою
function slimeArt(q,e,r,L){const t=q.getTransform(),z=hyp(t.c,t.d)*r/17,m=z>6?0:z>3?1:2,k=1/(1<<m),B=SLB[m],F=SLF[m],c=e.st?256:0;q.save();q.scale(r/204,r/204);q.drawImage(B,0,0,512*k,512*k,-256,-432,512,512);
 if(e.fl>0){if(!SLB.w){const n=SLB.w=document.createElement('canvas');n.width=n.height=256;const w=n.getContext('2d');w.drawImage(SLB[1],0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff';w.fillRect(0,0,256,256)}q.drawImage(SLB.w,0,0,256,256,-240,-414,480,480)}
 q.drawImage(F,c*k,0,256*k,256*k,24*L-128,-126-128,256,256);q.restore()}
function hero(q,x,y,f,o={}){const h=o.h||G?.hero||'bran',RG=h==='oto',sp=o.fy>0,g=sp?f+(o.ra||0):f,L=Math.cos(g)<0?-1:1,SQ=sp?.28+.72*Math.abs(Math.cos(g)):1,am=o.amp??1,w=o.walk?Math.sin(o.walk)*am:0,by=-Math.abs(w)*3.4,rl=o.dash>0?1-o.dash/0.36:0;if(!o.ns)shd(q,x,y+12,rl?13:16);q.save();q.translate(x,y+by);if(h==='grox'){const gs=1.15*(1+.22*(o.rg||0));q.translate(0,12);q.scale(gs,gs);q.translate(0,-12)}else if(h==='gurt'){q.translate(0,12);q.scale(1.2,1.2);q.translate(0,-12)}if(rl){const e=1-(1-rl)**2.2,sq=Math.sin(rl*Math.PI);q.translate(0,-2-sq*7);q.rotate(e*TAU*(Math.cos(o.da)<0?-1:1));q.scale(1-sq*.22,1-sq*.22);q.translate(0,6)}else if(am>.05)q.rotate((o.ux||0)/600);if(o.al)q.globalAlpha=o.al;if(o.sqz||o.ln){const z=o.sqz||0;q.translate(Math.cos(f)*(o.ln||0)*5,12+Math.sin(f)*(o.ln||0)*4);q.rotate((o.ln||0)*.2*L);q.scale(1+z,1-z);q.translate(0,-12)}if(sp){q.translate(0,-5);q.rotate(Math.sin(g*2)*.07)}
 const sa=RG?f:f+(o.ra==null?(L>0?-.9:.9):o.ra),hot=RG?1:o.sw>0?1.22:o.wu>0?1.1:1,behind=Math.sin(sa)<(RG?-.35:-.2);if(sp&&!o.al){q.save();q.lineCap='round';for(const[R,wd,cl]of[[50,12,'#fff3c440'],[50,5,'#ffffffa0']]){q.beginPath();q.arc(0,-4,R,sa-1.4,sa-.05);q.lineWidth=wd;q.strokeStyle=cl;q.stroke()}q.restore()}
 if(h==='bran'&&BM.length){branArt(q,f,o,{L,SQ,sp,g,sa,am,by,rl,hot});q.restore();return}
 const sword=()=>{if(h==='mira'){const tw=(o.twin&&o.sw>0)||(o.wu>0&&o.big);dag(q,sa,hot,{...o,tw});if(tw)dag(q,2*f-sa,hot,{...o,tw});return}if(h==='grox')return claw(q,sa,hot,o);if(h==='gurt')return cleaver(q,sa,hot,o);if(RG)return gun(q,f,o);q.save();q.translate(Math.cos(sa)*(sp?16:11),Math.sin(sa)*(sp?11:8)+1);q.rotate(sa);q.scale(hot,hot);if(o.wu>0&&o.big){q.beginPath();q.roundRect(4,-9,44,18,9);q.fillStyle='#8fe3e8b0';q.fill()}pa(q,[7,-4.5,36,-4,44,0,36,4,7,4.5]);ol(q,'#e7ecee',2.5);q.fillStyle='#b5c3c8';q.fillRect(9,.5,28,2.6);q.beginPath();q.roundRect(3,-9,5,18,2);ol(q,'#f5bb3a',2.5);q.beginPath();q.roundRect(-5,-3,8,6,2);ol(q,'#6d3f26',2.5);q.restore()};
 if(behind&&!rl)sword();q.scale(L*SQ,1);
 if(h==='mira')miraB(q,w,(o.twin&&o.sw>0)||(o.wu>0&&o.big));else if(h==='grox')groxB(q,w,o.rg||0);else if(h==='gurt')gurtB(q,w,o);else if(RG)otoB(q,w);else{
 q.beginPath();q.moveTo(-2,-12);q.quadraticCurveTo(-22-w*2,-4,-19-w*3,13);q.lineTo(-10,9);q.lineTo(-4,14);q.lineTo(6,6);q.closePath();ol(q,'#c92f36');
 q.beginPath();q.roundRect(-8+w*3,6,7,9,3);ol(q,'#4b3136',2.5);q.beginPath();q.roundRect(2-w*3,6,7,9,3);ol(q,'#4b3136',2.5);
 q.beginPath();q.roundRect(-10,-9,20,19,8);ol(q,'#7d8f98');q.fillStyle='#f5bb3a';q.fillRect(-8,2,17,3.5);
 q.beginPath();q.moveTo(-14,-14);q.quadraticCurveTo(-14,-34,1,-34);q.quadraticCurveTo(16,-34,16,-15);q.quadraticCurveTo(14,-7,2,-7);q.quadraticCurveTo(-13,-7,-14,-14);ol(q,'#f6e8cd');
 q.fillStyle='#d9c4a2';q.beginPath();q.moveTo(-12,-14);q.quadraticCurveTo(-11,-8,2,-8.5);q.quadraticCurveTo(-7,-13,-9,-27);q.quadraticCurveTo(-13,-22,-12,-14);q.fill();
 if(!(sp&&Math.sin(g)<-.15)){q.beginPath();q.roundRect(-2,-23,17,8,4);q.fillStyle=INK;q.fill();q.fillStyle='#8fe3e8';el(q,4,-19,2,2.8);q.fill();el(q,11,-19,2,2.8);q.fill();}else{q.strokeStyle='#d9c4a2';q.lineWidth=2.5;q.beginPath();q.moveTo(1,-31);q.lineTo(1,-10);q.stroke()}
 q.beginPath();q.moveTo(0,-34);q.quadraticCurveTo(-6,-46,-18,-41-w*2);q.quadraticCurveTo(-12,-38,-8,-31);q.closePath();ol(q,'#e23a3f');
 }
 q.scale(1/(L*SQ),1);if(!behind&&!rl)sword();if(o.flash>0){q.globalAlpha=.6;q.fillStyle='#fff';el(q,0,-12,17,24);q.fill()}q.restore()}
function dag(q,sa,hot,o){if(o.tw)hot*=1.25;q.save();q.translate(Math.cos(sa)*12,Math.sin(sa)*8+2);q.rotate(sa);q.scale(hot,hot);if(o.wu>0&&o.big){q.beginPath();q.roundRect(2,-8,34,16,8);q.fillStyle='#b99cffa0';q.fill()}pa(q,[6,-3.5,24,-5,31,-1,22,3.5,6,3.5]);ol(q,'#d8e6ff',2.5);q.beginPath();q.roundRect(3,-7,4,14,2);ol(q,'#8a5cff',2.5);q.beginPath();q.roundRect(-4,-2.5,7,5,2);ol(q,'#2a1d33',2.5);q.restore()}
function gun(q,f,o){const k=o.sw>0?o.sw/(o.swm||.1):0,fl=Math.cos(f)<0?-1:1;q.save();q.translate(Math.cos(f)*(8-k*5),Math.sin(f)*5+2-k*2);q.rotate(f-k*.25*fl);q.scale(1,fl);
 q.beginPath();q.roundRect(-12,-3,15,7,3);ol(q,'#a8693c',2.5);q.beginPath();q.roundRect(1,-3.5,22,6,2);ol(q,'#4b4f5a',2.5);q.beginPath();q.roundRect(21,-2,27,3.4,1.5);ol(q,'#2a2d33',2.2);q.beginPath();q.roundRect(6,-9,13,4.5,2);ol(q,'#2a2d33',2.2);q.fillStyle='#8fe3e8';q.fillRect(17,-8.2,2,3);q.beginPath();q.roundRect(8,2,4,6,1.5);ol(q,'#4b4f5a',2);q.restore()}
function claw(q,sa,hot,o){q.save();q.translate(Math.cos(sa)*11,Math.sin(sa)*8+3);q.rotate(sa);q.scale(hot,hot);if(o.wu>0&&o.big){q.beginPath();q.roundRect(2,-10,30,20,10);q.fillStyle='#ff5a4aa0';q.fill()}
 q.beginPath();q.roundRect(-3,-3.5,14,7,3.5);ol(q,'#8fa394',2.5);for(const y of[-4.5,0,4.5]){q.beginPath();q.moveTo(10,y-1.6);q.quadraticCurveTo(20,y-3,25,y+1.5);q.quadraticCurveTo(18,y+.4,10,y+1.6);q.closePath();ol(q,'#f3ead6',1.8)}q.restore()}
function flames(q,k,back){const t=clock;q.save();q.globalAlpha=Math.min(1,k*1.4)*(back?.85:.75);const F=back?[[-14,-6,15],[-6,-22,18],[6,-24,16],[14,-8,14],[0,4,12]]:[[-10,-14,9],[11,-12,8],[2,-28,8]];
 for(const[x,y,h]of F){const fl=Math.sin(t*18+x)*.25+1,hh=h*fl*k;for(const[c2,w2,s2]of[['#ff5a1f',.55,1],['#ffd23f',.3,.6]]){q.beginPath();q.moveTo(x-hh*w2,y+4);q.quadraticCurveTo(x-hh*w2*.6,y-hh*s2*.6,x+Math.sin(t*9+y)*3,y-hh*s2);q.quadraticCurveTo(x+hh*w2*.6,y-hh*s2*.6,x+hh*w2,y+4);q.closePath();q.fillStyle=c2;q.fill()}}q.restore()}
function cleaver(q,sa,hot,o){q.save();q.translate(Math.cos(sa)*12,Math.sin(sa)*8+2);q.rotate(sa);q.scale(hot,hot);if(o.wu>0&&o.big){q.beginPath();q.roundRect(4,-14,40,26,10);q.fillStyle='#ff5a4a90';q.fill()}
 q.beginPath();q.roundRect(-5,-3,16,6,3);ol(q,'#6d3f26',2.5);q.beginPath();q.moveTo(11,-5);q.lineTo(38,-7);q.quadraticCurveTo(42,2,38,11);q.lineTo(11,8);q.closePath();ol(q,'#cfd8dc',2.5);q.fillStyle='#9aa6ab';q.fillRect(13,4,24,3);el(q,33,-2,2.6,2.6);q.fillStyle=INK;q.fill();q.fillStyle='#b8323a';q.beginPath();q.moveTo(36,6);q.quadraticCurveTo(39,8,37.5,10.5);q.lineTo(30,10);q.closePath();q.fill();q.restore()}
function gurtB(q,w,o){q.beginPath();q.roundRect(-10+w*3,5,9,10,3);ol(q,'#4b3a30',2.5);q.beginPath();q.roundRect(2-w*3,5,9,10,3);ol(q,'#4b3a30',2.5);
 q.beginPath();q.ellipse(-12,-6,5,7,-.4,0,TAU);ol(q,'#c8a08a',2.5);
 q.beginPath();q.ellipse(0,-4,16,15,0,0,TAU);ol(q,'#c8a08a');q.fillStyle='#b48a74';q.beginPath();q.ellipse(-6,0,8,10,0,0,TAU);q.fill();
 q.beginPath();q.moveTo(-9,-8);q.lineTo(9,-8);q.lineTo(11,10);q.quadraticCurveTo(0,14,-11,10);q.closePath();ol(q,'#6b3e2a',2.5);q.strokeStyle='#4a2a1c';q.lineWidth=2;q.beginPath();q.moveTo(-9,-8);q.lineTo(-4,-17);q.moveTo(9,-8);q.lineTo(5,-17);q.stroke();
 q.fillStyle='#9a2a30';el(q,-3,2,2.6,2);q.fill();el(q,4,6,1.8,1.4);q.fill();el(q,6,-2,1.4,1.1);q.fill();
 q.strokeStyle='#5a2a2d';q.lineWidth=1.6;q.beginPath();q.moveTo(12,-12);q.lineTo(14,0);for(let i=0;i<3;i++){q.moveTo(11,-10+i*4);q.lineTo(15,-9+i*4)}q.stroke();
 q.beginPath();q.ellipse(3,-21,9,8,0,0,TAU);ol(q,'#c8a08a');q.strokeStyle='#5a2a2d';q.lineWidth=1.5;q.beginPath();q.moveTo(-3,-27);q.quadraticCurveTo(2,-30,8,-27);for(let i=0;i<3;i++){q.moveTo(-1+i*3.5,-29.5);q.lineTo(0+i*3.5,-26.5)}q.stroke();
 q.fillStyle=INK;el(q,6,-22,1.6,1.8);q.fill();q.fillStyle='#fff3c4';el(q,10,-22,2.3,2.3);q.fill();q.fillStyle=INK;el(q,10.4,-22,1,1);q.fill();
 q.beginPath();q.moveTo(4,-16);q.quadraticCurveTo(8,-14,11,-17);q.lineWidth=1.8;q.strokeStyle=INK;q.stroke();q.fillStyle='#f6e8cd';q.fillRect(6,-16.5,1.6,2);q.fillRect(9,-16.5,1.6,2);
 if(!o.hkOut){q.save();q.translate(-15,2);q.strokeStyle='#8a8f93';q.lineWidth=2;q.setLineDash([2.5,2]);q.beginPath();q.moveTo(0,-6);q.lineTo(-1,6);q.stroke();q.setLineDash([]);q.beginPath();q.moveTo(-1,6);q.quadraticCurveTo(-7,10,-3,15);q.quadraticCurveTo(2,16,3,11);q.lineWidth=3;q.strokeStyle=INK;q.stroke();q.lineWidth=1.6;q.strokeStyle='#dfe6ea';q.stroke();q.restore()}}
function hookD(x0,y0,x1,y1,a){const d=hyp(x1-x0,y1-y0),n=Math.max(1,Math.floor(d/9));c.lineCap='round';for(let i=0;i<n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;c.save();c.translate(x,y);c.rotate(a+(i%2?Math.PI/2:0));el(c,0,0,4.5,2.4);c.lineWidth=2;c.strokeStyle=INK;c.stroke();c.lineWidth=1;c.strokeStyle='#b8c0c4';c.stroke();c.restore()}
 c.save();c.translate(x1,y1);c.rotate(a);c.beginPath();c.moveTo(-4,0);c.lineTo(6,0);c.quadraticCurveTo(16,0,14,10);c.quadraticCurveTo(11,17,4,13);c.lineTo(7,10);c.quadraticCurveTo(10,10,9,5);c.quadraticCurveTo(8,3,4,3);c.lineTo(-4,3);c.closePath();c.fillStyle='#dfe6ea';c.fill();c.lineWidth=2;c.strokeStyle=INK;c.stroke();c.restore()}
function rotD(x,y,k=1){c.save();for(let i=0;i<9;i++){const a=i/9*TAU+clock*.8,R=70+Math.sin(clock*2+i)*14;el(c,x+Math.cos(a)*R*.9,y+8+Math.sin(a)*R*.5,34+Math.sin(clock*3+i*2)*6,20);c.fillStyle=`rgba(${i%2?'127,192,70':'159,224,90'},${.13*k})`;c.fill()}el(c,x,y+10,120,66);c.fillStyle=`rgba(120,190,60,${.1*k})`;c.fill();c.restore()}
function groxB(q,w,rg=0){if(rg>.05){const k=rg,sw=Math.sin(clock*5)*.25;q.save();q.translate(-12,2);q.rotate(-.4+sw);q.beginPath();q.moveTo(0,-3);q.bezierCurveTo(-10*k,-2,-16*k,-12*k,-20*k,-22*k);q.lineTo(-17*k,-21*k);q.bezierCurveTo(-13*k,-10*k,-8*k,1,0,3);q.closePath();ol(q,'#3a1218',2);
  q.translate(-20*k,-22*k);q.rotate(-.6);pa(q,[0,-5*k,4*k,2*k,0,0,-4*k,2*k]);ol(q,'#3a1218',2);q.restore()}
q.beginPath();q.roundRect(-8+w*3,5,8,10,3);ol(q,'#5d6e62',2.5);q.beginPath();q.roundRect(1-w*3,5,8,10,3);ol(q,'#5d6e62',2.5);
 q.save();q.translate(-9,0);q.rotate(.5);q.beginPath();q.roundRect(-3,-3,12,6,3);ol(q,'#7d9488',2);q.restore();
 el(q,-1,-4,14,12);ol(q,'#8fa394');q.fillStyle='#7d1f22';q.beginPath();q.moveTo(-13,0);q.lineTo(12,2);q.lineTo(10,8);q.lineTo(-11,7);q.closePath();q.fill();q.strokeStyle=INK;q.lineWidth=2;q.stroke();
 for(const[x,y,a]of[[-12,-10,-.9],[-8,-15,-.5],[-2,-17,-.1]]){q.save();q.translate(x,y);q.rotate(a);pa(q,[-3,1,0,-9,3,1]);ol(q,'#e9dcc0',1.8);q.restore()}
 el(q,7,-15,9,8);ol(q,'#8fa394');if(rg>.05){const k=rg;for(const[x,d]of[[3,-1],[11,1]]){q.beginPath();q.moveTo(x-2.5,-21);q.quadraticCurveTo(x+d*3*k,-30*k-2,x+d*9*k,-34*k);q.quadraticCurveTo(x+d*2*k,-27*k,x+2.5,-21);q.closePath();ol(q,'#3a1218',1.8);q.fillStyle='#6b2a30';q.beginPath();q.moveTo(x-1,-22);q.quadraticCurveTo(x+d*2*k,-28*k,x+d*7*k,-32*k);q.lineTo(x+d*6*k,-30*k);q.quadraticCurveTo(x+d*1.5*k,-26*k,x,-22);q.fill()}}
 q.fillStyle='#2a1416';q.beginPath();q.moveTo(4,-11);q.lineTo(15,-12);q.lineTo(13,-7);q.lineTo(5,-8);q.closePath();q.fill();q.fillStyle='#fff';for(const x of[7,10,13]){pa(q,[x,-11.6,x+1.4,-9.5,x+2.6,-11.8]);q.fill()}
 if(rg>.05){const f=Math.sin(clock*22);for(const ex of[6,11]){q.fillStyle=`rgba(255,40,30,${.25+.1*f})`;el(q,ex,-18,4.5*rg,3.6*rg);q.fill();q.fillStyle='#ff2a1f';el(q,ex,-18,2.4,1.9);q.fill();q.fillStyle='#ffd0c0';el(q,ex,-18,.9,.7);q.fill()}
  const dl=4+((clock*3)%1)*7*rg;q.strokeStyle='#b3121b';q.lineWidth=2.2;q.lineCap='round';q.beginPath();q.moveTo(8,-8);q.lineTo(8,-8+dl);q.moveTo(13,-8);q.lineTo(13.5,-8+dl*.6);q.stroke();q.lineCap='butt';q.fillStyle='#b3121b';el(q,8,-7+dl,1.6,2);q.fill()}else{q.fillStyle='#ff3b2f';el(q,6,-18,1.8,1.4);q.fill();el(q,11,-18,1.8,1.4);q.fill()}q.strokeStyle=INK;q.lineWidth=2;q.beginPath();q.moveTo(3,-21);q.lineTo(8,-19.5);q.moveTo(14,-21);q.lineTo(10,-19.5);q.stroke()}
function miraB(q,w,tw){q.beginPath();q.moveTo(0,-10);q.quadraticCurveTo(-20-w*2,-8,-22-w*4,4);q.lineTo(-14,2);q.lineTo(-10,8);q.lineTo(2,-4);q.closePath();ol(q,'#2fb5a8');
 if(!tw){q.save();q.translate(-9,3);q.rotate(2.4);pa(q,[4,-2.5,17,-3.5,22,0,16,2.5,4,2.5]);ol(q,'#d8e6ff',2);q.restore()}
 q.beginPath();q.roundRect(-7+w*3,6,6,9,3);ol(q,'#2a1d33',2.5);q.beginPath();q.roundRect(2-w*3,6,6,9,3);ol(q,'#2a1d33',2.5);
 q.beginPath();q.roundRect(-9,-9,18,18,7);ol(q,'#3b2f4a');q.fillStyle='#2fb5a8';q.fillRect(-7,3,15,3);
 q.beginPath();q.moveTo(-13,-11);q.quadraticCurveTo(-15,-33,1,-39);q.quadraticCurveTo(17,-33,15,-11);q.quadraticCurveTo(1,-5,-13,-11);ol(q,'#5b3478');
 el(q,5,-19,8,6.5);q.fillStyle='#1b1216';q.fill();q.fillStyle='#ff5fd2';el(q,3,-20,1.7,2.4);q.fill();el(q,9,-20,1.7,2.4);q.fill();
 q.beginPath();q.roundRect(-5,-16,19,5,2.5);ol(q,'#2fb5a8',2);q.fillStyle='#7a4a9a';q.beginPath();q.moveTo(-11,-14);q.quadraticCurveTo(-11,-30,0,-35);q.quadraticCurveTo(-7,-27,-8,-13);q.fill()}
function otoB(q,w){q.beginPath();q.roundRect(-7+w*3,6,7,9,3);ol(q,'#4b3126',2.5);q.beginPath();q.roundRect(2-w*3,6,7,9,3);ol(q,'#4b3126',2.5);
 q.beginPath();q.moveTo(-12,-9);q.lineTo(12,-9);q.lineTo(15+w,9);q.lineTo(-15-w,9);q.closePath();ol(q,'#d9662b');q.fillStyle='#f5bb3a';q.fillRect(-13,1,27,2.6);q.fillStyle='#8a2f2c';q.fillRect(-14,5,29,2);
 el(q,2,-17,10,9);ol(q,'#e8b88a');q.fillStyle='#a8693c';q.beginPath();q.moveTo(-8,-13);q.quadraticCurveTo(2,-4,11,-12);q.quadraticCurveTo(3,-9,-8,-13);q.fill();
 q.strokeStyle=INK;q.lineWidth=2;q.beginPath();q.moveTo(-8,-20);q.lineTo(12,-20);q.stroke();for(const gx of[4,10]){el(q,gx,-20,3.4);ol(q,'#ffcf5a',2)}
 el(q,1,-25,18,5);ol(q,'#7a4a2a');q.beginPath();q.roundRect(-7,-36,16,12,5);ol(q,'#7a4a2a');q.fillStyle='#8a2f2c';q.fillRect(-6,-28,14,2.6)}
function eyes(q,x,y,d,r,c1=INK){q.fillStyle=c1;el(q,x-d,y,r*.8,r);q.fill();el(q,x+d,y,r*.8,r);q.fill()}
function enemy(q,e){const x=e.x,y=e.y,r=e.r,L=Math.cos(e.a)<0?-1:1,b=bio(),s=Math.sin(e.ph*7);
 if(e.born>0){const k=1-e.born/(e.k==='boss'?1.2:.75);q.strokeStyle='#ffd9a0';q.lineWidth=3;el(q,x,y+6,r*(1.3-k*.3),r*.6);q.stroke();q.globalAlpha=k;q.fillStyle=INK;el(q,x,y+4-r*k*.5,r*.8*k,r*k);q.fill();q.globalAlpha=1;return}
 if(e.sl>0){el(q,x,y+r*.7,r*1.05,r*.42);q.fillStyle='#8fd0ff40';q.fill();q.strokeStyle='#8fd0ffaa';q.lineWidth=2.5;q.stroke()}
 if(e.stg>.25&&e.k!=='boss'&&e.k!=='totem'){q.fillStyle='#ffd23f';for(let i=0;i<3;i++){el(q,x+Math.cos(clock*6+i*2.1)*14,y-r-12+Math.sin(clock*6+i*2.1)*4,3);q.fill()}}
 if(e.k==='boss')return boss(q,e,L,b,s);
 if(e.k==='eh'){if(e.rot)rotD(x,y,.85);el(q,x,y+12,20,8);q.lineWidth=3;q.strokeStyle='#ff5a4a';q.stroke();if(e.fy>0)for(let i=0;i<2;i++){q.beginPath();q.arc(x,y-6,60+i*10,clock*15+i*2,clock*15+i*2+2.3);q.lineWidth=6-i*2;q.strokeStyle='#ffb35c99';q.stroke()}
  hero(q,x,y,e.a,{h:e.h,vw:branV(e,e.a),walk:e.walk,amp:e.amp,ra:e.fy>0?e.ra:null,sw:e.sw,swm:e.swm,fy:e.fy,flash:e.fl,rg:e.rgT>0?1:0,hkOut:!!e.hk});
  if(e.hk){const k=e.hk;hookD(x+Math.cos(k.a)*14,y-8+Math.sin(k.a)*8,x+Math.cos(k.a)*k.d,y-8+Math.sin(k.a)*k.d,k.a)}
  if(P.pl&&P.pl.s===e){const a=Math.atan2(P.y-y,P.x-x);hookD(x,y-8,P.x-Math.cos(a)*10,P.y-8-Math.sin(a)*10,a)}
  q.font='700 12px Rubik,sans-serif';q.textAlign='center';q.lineWidth=3;q.strokeStyle=INK;q.strokeText(HEROES[e.h].name,x,y-62);q.fillStyle='#ff7a6a';q.fillText(HEROES[e.h].name,x,y-62);barD(x,y-54,44,e.hp/e.mx,'#ff5a4a');return}
 if(e.st===1&&(e.k==='boar'||e.k==='archer')){q.save();q.translate(x,y);q.rotate(e.a);q.fillStyle='#ff4b3e55';e.k==='boar'?q.fillRect(0,-16,258,32):q.fillRect(0,-2,260,4);q.restore()}
 shd(q,x,y+r*.7,r);q.save();q.translate(x,y);if(e.sq>0){const z=e.sq/.2*.32,w=Math.cos(e.sa)**2;q.scale(1-z*w+z*.6*(1-w),1-z*(1-w)+z*.6*w)}const C=(a)=>e.fl>0?'#fff':a;
 if(e.k==='slime'){const k=e.st===1?.68:e.st===2?1.2:1+s*.07;q.translate(0,r*.7);q.scale(1/Math.sqrt(k),k);if(SLB.length&&SLF.length&&G.stage%4===0&&!G.moba)slimeArt(q,e,r,L);else{q.beginPath();q.moveTo(-r,0);q.bezierCurveTo(-r*1.1,-r*2.1,r*1.1,-r*2.1,r,0);q.quadraticCurveTo(0,r*.35,-r,0);ol(q,C(['#7ccf5c','#e0777f','#9fdde6','#ff9447'][G.stage%4]));q.fillStyle='#ffffff80';el(q,-6,-r*1.2,4,2.5,-.5);q.fill();eyes(q,4*L,-r*.72,5,3.4);q.fillStyle=INK;el(q,4*L,-r*.38,3,e.st?3:1.2);q.fill()}}
 else if(e.k==='archer'){q.scale(L,1);q.beginPath();q.roundRect(-7,-4,14,16,5);ol(q,C('#6a4a3c'));el(q,0,-13,12,11);ol(q,C('#f3ead6'));eyes(q,3,-13,4.5,3.5);q.fillStyle='#ff5a4a';el(q,-1,-13,1.2);q.fill();el(q,8,-13,1.2);q.fill();pa(q,[-13,-15,0,-29,13,-15,0,-20]);ol(q,C('#8a3b46'));q.save();q.scale(L,1);q.rotate(e.a);q.beginPath();q.arc(8,0,13,-1.2,1.2);q.lineWidth=6;q.strokeStyle=INK;q.stroke();q.lineWidth=3;q.strokeStyle='#d09a3a';q.stroke();q.restore()}
 else if(e.k==='bomber'){const f=e.st===1&&Math.sin(e.ph*40)>0,k=e.st===1?1.18:1;if(e.st===1){q.strokeStyle='#ff4b3e';q.lineWidth=3;el(q,0,4,74,74);q.stroke();q.fillStyle='#ff4b3e22';q.fill()}q.scale(k,k);q.fillStyle=INK;el(q,-6+s*3,12,5,3);q.fill();el(q,6-s*3,12,5,3);q.fill();el(q,0,-2,14);ol(q,f?'#ff5a4a':C('#453640'));q.fillStyle='#ffffff55';el(q,-5,-8,4,2.6,-.6);q.fill();q.fillStyle='#ffd23f';el(q,3*L-4,-2,3,4);q.fill();el(q,3*L+5,-2,3,4);q.fill();q.beginPath();q.moveTo(0,-15);q.quadraticCurveTo(4,-24,10,-22);q.lineWidth=3;q.strokeStyle='#d8b183';q.stroke();q.fillStyle=s>0?'#ffd23f':'#ff7a2f';el(q,11,-22,4.5);q.fill()}
 else if(e.k==='boar'){q.scale(L,1);const j=e.st===2?Math.sin(e.ph*40)*2:0;q.fillStyle=INK;for(const a of[-11,-4,6,12]){q.fillRect(a+j-2,8,5,9)}q.beginPath();q.ellipse(-2,-1+j,21,15,0,0,TAU);ol(q,C('#8f5a45'));pa(q,[-17,-12,-11,-22,-5,-15,1,-24,6,-14]);ol(q,C('#4b2b28'));el(q,14,1+j,11,10);ol(q,C('#b87a5c'));el(q,21,4+j,5,6);ol(q,'#e8a68c',2.5);eyes(q,14,-3+j,4,2.6,e.st===1?'#ff2f2f':INK);pa(q,[15,9+j,25,-1+j,21,11+j]);ol(q,'#f6e8cd',2);if(e.st===3){q.fillStyle='#ffd23f';for(let i=0;i<3;i++){el(q,Math.cos(e.ph*5+i*2.1)*16,-26+Math.sin(e.ph*5+i*2.1)*4,3);q.fill()}}}
 else if(e.k==='shaman'){q.scale(L,1);q.translate(0,s*2);q.beginPath();q.moveTo(0,-26);q.quadraticCurveTo(16,-16,14,14);q.lineTo(6,9);q.lineTo(0,15);q.lineTo(-7,9);q.lineTo(-14,14);q.quadraticCurveTo(-16,-16,0,-26);ol(q,C('#35707a'));el(q,3,-11,9,8);q.fillStyle=INK;q.fill();eyes(q,4,-11,3.5,3,'#ffd23f');q.beginPath();q.moveTo(15,14);q.lineTo(15,-18);q.lineWidth=5;q.strokeStyle=INK;q.stroke();el(q,15,-22,e.st===1?8:6);ol(q,e.st===1?'#fff3c4':'#ff7a5c',2.5)}
 else{q.beginPath();q.roundRect(-15,-34,30,48,7);ol(q,C('#8d9aa2'));q.fillStyle='#6d7a83';q.fillRect(-13,-12,26,4);q.fillRect(-13,4,26,4);const g=e.st?'#ff7a2f':'#4a3a3a';eyes(q,0,-22,6,5,g);q.beginPath();q.roundRect(-7,-4,14,5,2);q.fillStyle=g;q.fill()}
 q.restore();if(e.hp<e.mx){q.fillStyle=INK;q.fillRect(x-17,y-r-24,34,6);q.fillStyle='#ff6a5e';q.fillRect(x-15.5,y-r-22.5,31*e.hp/e.mx,3)}if(e.am>0){q.fillStyle='#d8443f';pa(q,[x-5,y+r+6,x+5,y+r+6,x,y+r+13]);q.fill()}}
function boss(q,e,L,b,s){const x=e.x,y=e.y,W=e.act&&e.st===1,k=1+s*.03-(W?.1:0),C=a=>e.fl>0?'#fff':a;shd(q,x,y+34,46-e.z*.1);if(e.st===4){q.save();q.translate(x,y);q.rotate(e.a);q.fillStyle='#ff4b3e55';q.fillRect(0,-38,312,76);q.restore()}
 q.save();q.translate(x,y+34-e.z);q.scale((2-k)+(e.sq||0)*.35,k-(e.sq||0)*.35);const red=e.rg?'#ff3b2f':INK;
 if(e.b===0){q.beginPath();q.moveTo(-50,0);q.bezierCurveTo(-58,-98,58,-98,50,0);q.quadraticCurveTo(0,16,-50,0);ol(q,C('#7ccf5c'),4);q.fillStyle='#5aa744';el(q,0,-6,38,8);q.fill();q.fillStyle='#ffffff80';el(q,-22,-56,9,5,-.6);q.fill();eyes(q,8*L,-38,14,8,red);q.beginPath();q.roundRect(8*L-14,-22,28,e.act?13:6,5);q.fillStyle=INK;q.fill();pa(q,[-24,-70,-28,-98,-12,-84,0,-104,12,-84,28,-98,24,-70]);ol(q,'#f5bb3a',4);q.fillStyle='#e23a3f';el(q,0,-79,5);q.fill()}
 else if(e.b===1){q.beginPath();q.moveTo(-26,-40);q.quadraticCurveTo(-36,2,-22,4);q.lineTo(22,4);q.quadraticCurveTo(36,2,26,-40);ol(q,C('#f3dfc0'),4);eyes(q,6*L,-24,11,7,red);q.fillStyle=INK;el(q,6*L,-8,8,e.act?6:2.5);q.fill();q.beginPath();q.moveTo(-58,-36);q.bezierCurveTo(-54,-112,54,-112,58,-36);q.quadraticCurveTo(0,-54,-58,-36);ol(q,C('#e8604f'),4);q.fillStyle='#fff0d8';for(const[a,d,g]of[[-28,-60,9],[4,-78,11],[32,-58,8],[-6,-54,5]]){el(q,a,d,g,g*.8);q.fill()}}
 else if(e.b===2){pa(q,[-40,2,-50,-40,-30,-74,30,-74,50,-40,40,2]);ol(q,C('#a9d7e4'),4);q.fillStyle='#d9f3f7';pa(q,[-42,-40,-28,-68,-6,-68,-20,-40]);q.fill();pa(q,[-50,-44,-70,-86,-34,-66]);ol(q,C('#d9f3f7'),4);pa(q,[50,-44,70,-86,34,-66]);ol(q,C('#d9f3f7'),4);pa(q,[-12,-72,0,-108,12,-72]);ol(q,C('#d9f3f7'),4);q.beginPath();q.roundRect(-26+6*L,-54,52,16,7);q.fillStyle=INK;q.fill();eyes(q,6*L,-46,12,5,e.rg?'#ff5a4a':'#6fe6ff');pa(q,[-14,-18,0,-30,14,-18,0,-4]);ol(q,'#6fc7e0',3)}
 else{pa(q,[-34,-82,-62,-104,-50,-66]);ol(q,'#f3dfc0',4);pa(q,[34,-82,62,-104,50,-66]);ol(q,'#f3dfc0',4);q.beginPath();q.roundRect(-46,-92,92,96,26);ol(q,C('#9c3a32'),4);q.beginPath();q.roundRect(-30,-40,60,36,12);ol(q,'#2a1416',4);q.fillStyle=e.act?'#ffd23f':'#ff7a2f';pa(q,[-22,-6,-16,-26,-7,-14,0,-32,8,-14,17,-27,22,-6]);q.fill();eyes(q,6*L,-64,15,7,e.rg?'#fff3c4':'#ffd23f');q.beginPath();q.moveTo(-28+6*L,-78);q.lineTo(-6+6*L,-70);q.moveTo(28+6*L,-78);q.lineTo(6+6*L,-70);q.lineWidth=5;q.strokeStyle=INK;q.stroke()}
 q.restore()}
function pillar(q,o,b){const a=G.stage%4===0&&ART.pillar1;if(a){const s=o.r/24;shd(q,o.x+5,o.y+6,o.r*1.25);q.drawImage(a,o.x-32*s,o.y-51.25*s,64*s,80*s)}else pillar0(q,o,b);pillarX(q,o,b,a)}
function pillarX(q,o,b,a){const k=G.stage%4,x=o.x,y=o.y,R=o.r;q.lineWidth=2;
 if(k===0){if(!a){q.strokeStyle=b.od;q.beginPath();q.moveTo(x-R+4,y-28);q.lineTo(x-R*.2,y-28);q.moveTo(x+R*.1,y-10);q.lineTo(x+R-4,y-10);q.stroke()}el(q,x-R-4,y+6,6,4);ol(q,'#e9dcc0',1.5);el(q,x-R-6,y+5,1.5,1.5);q.fillStyle=INK;q.fill()}
 else if(k===1){q.fillStyle='#fff0d8';el(q,x+2,y-48,4,3);q.fill();for(const[u,s2]of[[-R-2,1],[R+3,.8]]){q.fillStyle=b.od;q.fillRect(x+u-1.5,y-2,3,8*s2);el(q,x+u,y-3,6*s2,4*s2);ol(q,b.o,1.5)}}
 else if(k===2){for(const[u,h]of[[-R-2,16],[R,12],[-R*.4,10]]){pa(q,[x+u-4,y+8,x+u,y+8-h,x+u+4,y+8]);ol(q,'#d8f4ff',1.5)}q.globalAlpha=.5+.5*Math.sin(clock*2+x);q.fillStyle='#fff';el(q,x+R*.3,y-34,2,2);q.fill();q.globalAlpha=1}
 else{q.globalAlpha=.55+.35*Math.sin(clock*3+y);q.strokeStyle='#ff8a3a';q.lineWidth=2.5;q.beginPath();q.moveTo(x-6,y-30);q.lineTo(x+2,y-20);q.lineTo(x-3,y-8);q.lineTo(x+5,y+2);q.stroke();q.globalAlpha=1;q.strokeStyle='#8a8088';q.lineWidth=2;q.beginPath();q.moveTo(x-R,y-34);q.quadraticCurveTo(x,y-22,x+R,y-34);q.stroke()}
 if(G.stage>=4){q.globalAlpha=.5+.3*Math.sin(clock*2+x);q.strokeStyle='#b99cff';q.lineWidth=2;q.beginPath();q.arc(x,y-20,6,0,TAU);q.moveTo(x-9,y-20);q.lineTo(x+9,y-20);q.stroke();q.globalAlpha=1}}
function pillar0(q,o,b){const k=G.stage%4;shd(q,o.x+5,o.y+6,o.r*1.25);if(k===1){q.beginPath();q.roundRect(o.x-o.r*.5,o.y-24,o.r,32,8);ol(q,b.od);q.beginPath();q.moveTo(o.x-o.r*1.3,o.y-18);q.bezierCurveTo(o.x-o.r*1.2,o.y-64,o.x+o.r*1.2,o.y-64,o.x+o.r*1.3,o.y-18);q.quadraticCurveTo(o.x,o.y-30,o.x-o.r*1.3,o.y-18);ol(q,b.o);q.fillStyle='#fff0d8';el(q,o.x-8,o.y-36,5,4);q.fill();el(q,o.x+9,o.y-42,4,3);q.fill()}
 else if(k===2){pa(q,[o.x-o.r,o.y+6,o.x-o.r*.8,o.y-28,o.x-4,o.y-54,o.x+o.r*.7,o.y-30,o.x+o.r,o.y+6]);ol(q,b.od);q.fillStyle=b.o;pa(q,[o.x-o.r*.7,o.y-25,o.x-4,o.y-48,o.x,o.y+3,o.x-o.r*.85,o.y+3]);q.fill()}
 else{q.beginPath();q.roundRect(o.x-o.r,o.y-40,o.r*2,o.r+34,9);ol(q,b.od===undefined?b.o:k===3?b.o:b.od);el(q,o.x,o.y-38,o.r,o.r*.5);ol(q,k===3?'#75606a':b.o);if(k===3){q.strokeStyle=b.od;q.lineWidth=3;q.beginPath();q.moveTo(o.x-8,o.y-22);q.lineTo(o.x-1,o.y-12);q.lineTo(o.x-6,o.y-2);q.moveTo(o.x+9,o.y-18);q.lineTo(o.x+5,o.y-7);q.stroke()}else{q.fillStyle='#3d6a61';q.fillRect(o.x-o.r+3,o.y-18,o.r*2-6,4)}}}
function keeper(q,x,y){q.fillStyle='#8a2f2c';rr(q,x-84,y+16,168,62,8);q.fill();q.strokeStyle='#f5bb3a';q.lineWidth=3;rr(q,x-78,y+22,156,50,5);q.stroke();shd(q,x,y+18,26);q.save();q.translate(x,y+Math.sin(clock*2)*1.5);q.beginPath();q.moveTo(0,-46);q.bezierCurveTo(34,-38,30,4,32,18);q.lineTo(-32,18);q.bezierCurveTo(-30,4,-34,-38,0,-46);ol(q,'#4a6b4f');el(q,0,-16,17,15);q.fillStyle=INK;q.fill();eyes(q,0,-17,7,5,'#ffd23f');el(q,-18,10,9,7);ol(q,'#8fb86a');el(q,18,10,9,7);ol(q,'#8fb86a');q.restore();for(const[id,dx]of[['heart',-54],['mjol',0],['bkb',54]]){const im=img(id);if(im.complete&&im.naturalWidth)q.drawImage(im,x+dx-15,y+32,30,30)}}
const IM={};function img(id){if(!IM[id]){IM[id]=new Image();IM[id].src='data:image/svg+xml,'+encodeURIComponent(icon(id).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"'))}return IM[id]}
function sign(q,x,y,t){if(t!=='shop'&&t!=='boss'&&t!=='chest')return;el(q,x,y,13);ol(q,t==='boss'?'#e23a3f':t==='shop'?'#f5bb3a':'#4fa3a8');q.fillStyle=INK;if(t==='boss'){q.fillStyle='#f6e8cd';el(q,x,y-2,7,6);q.fill();q.fillRect(x-4,y+2,8,5);eyes(q,x,y-2,2.8,2)}else if(t==='shop'){q.font='900 16px Rubik';q.textAlign='center';q.fillText('$',x,y+6)}else{q.fillRect(x-6,y-5,12,10);q.fillStyle='#f5bb3a';q.fillRect(x-1.5,y-2,3,4)}}
function draw(){const r=room(),b=bio();let tx=P.x+P.ux*.16,ty=P.y-10+P.uy*.12;if(G.moba&&P.dead){tx=SPX;ty=SPY}if(G.vic){tx=G.vic.x;ty=G.vic.y-10}const hw=vw/sc/2,hh=vh/sc/2,px=70,py=100;tx=r.W+px*2<hw*2?r.W/2:clamp(tx,hw-px,r.W+px-hw);ty=r.H+py*2<hh*2?r.H/2-10:clamp(ty,hh-py-20,r.H+46-hh);const nw=performance.now(),cd=Math.min(.05,(nw-(draw.t||nw))/1000);draw.t=nw;if(draw.r!==r||sim){cam=[tx,ty];draw.r=r}else{const k=1-Math.exp(-9*cd);cam=[cam[0]+(tx-cam[0])*k,cam[1]+(ty-cam[1])*k]}tx=cam[0];ty=cam[1];
 if(!G.moba&&(!cache||cache.r!==r)){const k=Math.min(sc*dpr,2.4),cc=document.createElement('canvas');cc.width=(r.W+2*M)*k;cc.height=(r.H+2*M)*k;const q=cc.getContext('2d');q.scale(k,k);q.translate(M,M);paintRoom(q,r,b);cache={r,cc}}
 const sx=CALM?0:rnd(-shake,shake)*.6,sy=CALM?0:rnd(-shake,shake)*.6;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=b.wt;c.fillRect(0,0,vw,vh);const zs=sc*(CALM?1:1+zoom),kx=CALM?0:kick[0],ky=CALM?0:kick[1];c.setTransform(zs*dpr,0,0,zs*dpr,(vw/2-(tx+sx+kx)*zs)*dpr,(vh/2-(ty+sy+ky)*zs)*dpr);c.lineJoin='round';if(G.moba){mobaBG();mobaUnder()}else c.drawImage(cache.cc,-M,-M,r.W+2*M,r.H+2*M);if(P.rot&&G.sk.rot&&!P.dead)rotD(P.x,P.y);if(G.moba)for(const u of BOTS)if(u.rot&&!u.dead&&seen(u))rotD(u.x,u.y,.8);omd+=((P.om||P.dm?1:0)-omd)*Math.min(1,cd*9);if(omd>.01){c.fillStyle=P.dm||omc?`rgba(46,4,10,${omd*.6})`:`rgba(18,6,42,${omd*.55})`;omc=P.dm?1:P.om?0:omc;c.fillRect(-M,-M,r.W+2*M,r.H+2*M)}
 for(const d in r.d){const n=G.rooms[r.d[d]],cx=r.W/2,cy=r.H/2;if(d==='n'&&b===BIO[0]&&ART.door1&&ART.bars1){c.drawImage(ART.door1,cx-64,-94,128,96);if(lock)c.drawImage(ART.bars1,cx-64,-94,128,96);else sign(c,cx,-50,n.t);continue}c.fillStyle=b.f2;const q=d==='n'?[cx-40,-92,80,94]:d==='s'?[cx-40,r.H-2,80,50]:d==='w'?[-50,cy-40,52,80]:[r.W-2,cy-40,52,80];c.fillRect(...q);c.strokeStyle=INK;c.lineWidth=4;c.beginPath();if(d==='n'||d==='s'){c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]+q[3]);c.moveTo(q[0]+80,q[1]);c.lineTo(q[0]+80,q[1]+q[3])}else{c.moveTo(q[0],q[1]);c.lineTo(q[0]+q[2],q[1]);c.moveTo(q[0],q[1]+80);c.lineTo(q[0]+q[2],q[1]+80)}c.stroke();
  const[sxx,syy]=d==='n'?[cx,-50]:d==='s'?[cx,r.H+24]:d==='w'?[-26,cy]:[r.W+26,cy];if(lock){for(let i=0;i<5;i++){c.beginPath();if(d==='n')c.roundRect(cx-37+i*16,-66,9,68,3);else if(d==='s')c.roundRect(cx-37+i*16,r.H-2,9,30,3);else c.roundRect(d==='w'?-28:r.W-2,cy-37+i*16,30,9,3);ol(c,'#a33038',2.5)}}else sign(c,sxx,syy,n.t)}
  if(portal){const x=r.W/2,y=r.H/2;for(let i=3;i>0;i--){el(c,x,y,i*13+Math.sin(clock*4+i)*2,i*8+Math.sin(clock*4+i));c.fillStyle=['','#fff','#8fe3e8','#2f7f86'][i];c.fill()}c.lineWidth=4;c.strokeStyle=INK;c.stroke()}
 for(const z of Z){const k=z.t/z.T;el(c,z.x,z.y,z.r);c.fillStyle='#ff4b3e30';c.fill();c.lineWidth=3;c.strokeStyle='#ff4b3e';c.stroke();el(c,z.x,z.y,z.r*k);c.fillStyle='#ff4b3e60';c.fill()}
 if(has('rad')){el(c,P.x,P.y,135+Math.sin(clock*5)*3);c.fillStyle='#ffc24a20';c.fill();c.strokeStyle='#ffc24a80';c.lineWidth=2;c.stroke()}
 for(const z of PZ){el(c,z.x,z.y,z.R,z.R*.62);c.fillStyle=`rgba(217,102,43,${.12+.06*Math.sin(clock*12)})`;c.fill();c.setLineDash([8,6]);c.lineWidth=3;c.strokeStyle='#ff9d4acc';c.stroke();c.setLineDash([]);for(let i=0;i<6;i++){const a=i*2.4+clock*3,d=(i*37+clock*240)%z.R;c.fillStyle='#f5bb3a';el(c,z.x+Math.cos(a)*d,z.y+Math.sin(a)*d*.62,2.6);c.fill()}}
 if(P.aimT>0&&ranged()){c.beginPath();c.moveTo(P.x+Math.cos(P.f)*30,P.y-8+Math.sin(P.f)*24);const L=S.rng*(1+[0,.25,.35,.45][P.aimR]);c.lineTo(P.x+Math.cos(P.f)*L,P.y-8+Math.sin(P.f)*L);c.lineWidth=2;c.strokeStyle='#ff3b2f70';c.stroke()}
 if(P.asn){const e=P.asn.e,k=P.asn.t;c.beginPath();c.moveTo(P.x,P.y-8);c.lineTo(e.x,e.y);c.lineWidth=2;c.strokeStyle='#ff3b2f90';c.stroke();c.save();c.translate(e.x,e.y);c.rotate(clock*3);const R=e.r+14+k*30;c.lineWidth=3;c.strokeStyle='#ff3b2f';c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(R-8,0);c.lineTo(R+8,0);c.stroke()}c.restore()}
 const D=[];const vx0=cam[0]-vw/sc/2-90,vx1=cam[0]+vw/sc/2+90,vy0=cam[1]-vh/sc/2-60,vy1=cam[1]+vh/sc/2+170,inV=u=>u.x>vx0&&u.x<vx1&&u.y>vy0&&u.y<vy1;
 if(r.pr)for(const p of r.pr)if(!p.d)D.push([p.k==='sp'?-1e5+p.y:p.y,()=>propD(c,p)]);
 for(const o of r.o)if(!G.moba)D.push([o.y,()=>pillar(c,o,b)]);else if(o.tree&&inV(o))D.push([o.y,()=>treeD(o)]);if(G.moba)visSrc();if(G.coop)allyD(D);for(const e of E)if(!e.mb)D.push([e.y,()=>enemy(c,e)]);else if(inV(e)&&seen(e))D.push([e.y,()=>unitD(e)]);if(G.moba)for(const u of A)if(inV(u))D.push([u.y,()=>unitD(u)]);
 for(const k of COIN)D.push([k.y,()=>{if(k.h){c.beginPath();c.moveTo(k.x,k.y+7);c.bezierCurveTo(k.x-14,k.y-4,k.x-6,k.y-12,k.x,k.y-4);c.bezierCurveTo(k.x+6,k.y-12,k.x+14,k.y-4,k.x,k.y+7);ol(c,'#ff5a5e',2)}else{el(c,k.x,k.y,Math.abs(Math.cos(k.t*5))*3.5+1.8,5.5);ol(c,'#f5bb3a',2)}}]);
 if(r.t==='chest')D.push([r.H*.42,()=>{const x=r.W/2,y=r.H*.42;shd(c,x,y+14,28);if(b===BIO[0]&&ART.chest1&&ART.chest1o){c.drawImage(r.took?ART.chest1o:ART.chest1,x-32,y-43.2,64,64);return}rr(c,x-24,y-8,48,24,5);ol(c,'#a8693c');rr(c,x-25,r.took?y-34:y-24,50,r.took?14:18,7);ol(c,'#c5813f');c.fillStyle='#f5bb3a';c.fillRect(x-4,y-10,8,12);if(r.took){c.fillStyle=INK;c.fillRect(x-20,y-18,40,9)}}]);
 if(Wd){D.push([-1e9,()=>{el(c,Wd.x,Wd.y,170,170*.62);c.fillStyle='#7fd08a16';c.fill();c.setLineDash([10,8]);c.lineWidth=3;c.strokeStyle='#7fd08a88';c.stroke();c.setLineDash([])}]);D.push([Wd.y,()=>{const x=Wd.x,y=Wd.y+Math.sin(clock*3)*2;shd(c,x,Wd.y+4,12);rr(c,x-6,y-34,12,36,4);ol(c,'#a8693c');el(c,x,y-40,11);ol(c,'#7fd08a');c.fillStyle='#fff';c.fillRect(x-1.6,y-47,3.2,14);c.fillRect(x-7,y-41.6,14,3.2);if(Wd.t<2&&Math.sin(clock*20)>0){c.globalAlpha=.4;el(c,x,y-40,11);c.fill();c.globalAlpha=1}}])}
 D.push([P.y,()=>{if(P.dead)return;if(P.ifs){const e=P.ifs.e;el(c,e.x,e.y-e.r*.4,e.r+8+Math.sin(clock*14)*3,e.r+8+Math.sin(clock*14)*3);c.lineWidth=4;c.strokeStyle='#7fd08a';c.stroke();c.fillStyle='#7fd08a30';c.fill();return}if(P.arm>0){el(c,P.x,P.y-12,24+Math.sin(clock*20)*2,30);c.fillStyle='#8a203022';c.fill();c.lineWidth=2.5;c.strokeStyle='#8a2030aa';c.stroke()}if(G.moba){el(c,P.x,P.y+12,20,8);c.lineWidth=3;c.strokeStyle=TCOL[0];c.stroke();c.font='700 12px Rubik,sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle=INK;c.strokeText('Du',P.x+6,P.y-62);c.fillStyle='#fff';c.fillText('Du',P.x+6,P.y-62);barD(P.x+6,P.y-54,40,G.hp/S.hp,'#7fd08a');lvlB(P.x-22,P.y-52,G.lvl,TCOL[0])}if(P.stn>0){c.fillStyle='#ffd23f';for(let i=0;i<3;i++){el(c,P.x+Math.cos(clock*6+i*2.1)*14,P.y-50+Math.sin(clock*6+i*2.1)*4,3);c.fill()}}if(P.fy>0)for(let i=0;i<3;i++){c.beginPath();c.arc(P.x,P.y-6,62+i*10,clock*15+i*2,clock*15+i*2+2.3);c.lineWidth=7-i*2;c.strokeStyle=i?'#ffb35c99':'#fff3c4dd';c.stroke()}if(P.inv>0&&P.dash<=0&&Math.sin(clock*40)>.3&&P.flash<=0)c.globalAlpha=.55;if(P.fy>0)for(const[d,a]of[[.75,.14],[.38,.28]])hero(c,P.x,P.y,P.f,{...P,ra:P.ra-d,al:a,flash:0,ns:1});if(G.coop&&P.dead){c.save();c.translate(P.x,P.y+8);c.rotate(-1.35);c.globalAlpha=.75;hero(c,0,0,0,{h:G.hero,amp:0,ns:1});c.restore();c.globalAlpha=1;const k=(P.rv||0)/3;c.beginPath();c.arc(P.x,P.y-36,15,-Math.PI/2,-Math.PI/2+TAU*k);c.lineWidth=5;c.strokeStyle='#8fe07a';c.stroke()}else{const dv=P.evd>0?Math.sin(P.evd/.3*Math.PI)*10*P.evs:0;hero(c,P.x+dv,P.y,P.f,{...P,vw:branV(P,P.f),rg:P.rgG||0,hkOut:!!P.hk})}if(P.hk){const h=P.hk,hx=P.x+Math.cos(h.a)*h.d,hy=P.y-8+Math.sin(h.a)*h.d;hookD(P.x+Math.cos(h.a)*14,P.y-8+Math.sin(h.a)*8,hx,hy,h.a)}c.globalAlpha=1;for(const[k,q]of[['bkb','#ffd23f'],['sat','#ff4b3e'],['thorn','#ffb35c']])if(P[k]>0){el(c,P.x,P.y-12,27,32);c.strokeStyle=q;c.lineWidth=3;c.stroke();c.fillStyle=q+'22';c.fill()}}]);
 D.sort((a,b)=>a[0]-b[0]);for(const d of D)d[1]();
 for(const f of FX){const k=f.l/f.m;if(f.k==='p'){c.globalAlpha=Math.min(1,k*1.5);c.fillStyle=f.c;el(c,f.x,f.y,f.r*k+.5);c.fill()}
  else if(f.k==='z'){c.beginPath();f.p.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.lineWidth=7;c.strokeStyle='#2aa7d888';c.stroke();c.lineWidth=2.5;c.strokeStyle='#f2fdff';c.stroke()}
  else if(f.k==='r'){c.globalAlpha=k;el(c,f.x,f.y,f.R*(1.1-k*.4));c.fillStyle='#ffb35c90';c.fill();c.lineWidth=5;c.strokeStyle='#fff3c4';c.stroke()}
  else if(f.k==='mf'){c.save();c.translate(f.x,f.y);c.rotate(f.a);c.globalAlpha=k;c.fillStyle='#ffe9a8';const s2=f.big?1.6:1;pa(c,[0,-5*s2,10*s2,-2*s2,22*s2,0,10*s2,2*s2,0,5*s2]);c.fill();el(c,2,0,6*s2);c.fill();c.restore()}
  else if(f.k==='ev'){const p=1-k;for(const[sgn,cl]of[[f.s,'#b99cff'],[-f.s,'#8fe3e8']]){const ox=sgn*(4+p*22);c.globalAlpha=k*.55;el(c,f.x+ox,f.y-12,18,26);c.fillStyle=cl+'55';c.fill();c.globalAlpha=k*.4;hero(c,f.x+ox,f.y,f.f,{ra:0,ns:1,al:k*.4})}
   c.globalAlpha=k*.8;c.strokeStyle='#e9dcff';c.lineWidth=2;c.lineCap='round';for(let i=0;i<4;i++){const y=f.y-30+i*10,x=f.x-f.s*(10+p*30);c.beginPath();c.moveTo(x,y);c.lineTo(x-f.s*(10+i*4),y);c.stroke()}c.lineCap='butt'}
  else if(f.k==='ps'){const dx=f.x1-f.x0,dy=f.y1-f.y0,g=c.createLinearGradient(f.x0,f.y0,f.x1,f.y1);g.addColorStop(0,'rgba(138,92,255,0)');g.addColorStop(.7,`rgba(138,92,255,${.55*k})`);g.addColorStop(1,`rgba(233,220,255,${.9*k})`);c.lineCap='round';
   c.beginPath();c.moveTo(f.x0,f.y0-12);c.lineTo(f.x1,f.y1-12);c.lineWidth=30*k+4;c.strokeStyle=g;c.stroke();c.lineWidth=5*k+1;c.strokeStyle=`rgba(255,255,255,${.8*k})`;c.stroke();c.lineCap='butt';
   for(let i=1;i<=4;i++){const u=i/5;c.globalAlpha=k*.18+u*.25*k;hero(c,f.x0+dx*u,f.y0+dy*u,f.f,{ra:0,ns:1,al:(k*.18+u*.25*k),walk:u*6,amp:1})}}
  else if(f.k==='gh'){c.globalAlpha=k*.6;el(c,f.x,f.y-12,22,30);c.fillStyle='#b99cff55';c.fill();hero(c,f.x,f.y,f.f,{ra:0,h:f.h})}
  else if(f.k==='os'){const p=f.m-f.l;c.save();c.translate(f.x,f.y);for(const q of f.c){const t=clamp((p-q.d)/.09,0,1);if(!t)continue;const L=f.R*q.w,fa=clamp(1-(p-q.d-.12)/(f.m*.6),0,1);if(fa<=0)continue;c.save();c.rotate(q.a);const e0=-L,e1=-L+2*L*t,mid=(e0+e1)/2;
    for(const[th,col,al]of(f.pal?[[16,f.pal[0],.55],[7,f.pal[1],.95],[2.6,'#ffffff',1]]:[[13,'#8a5cff',.45],[6,'#e9dcff',.9],[2.4,'#ffffff',1]])){c.globalAlpha=fa*al;c.beginPath();c.moveTo(e0,0);c.quadraticCurveTo(mid,-th,e1,0);c.quadraticCurveTo(mid,th*.35,e0,0);c.fillStyle=col;c.fill()}c.restore()}c.restore()}
  else if(f.k==='bd'){c.globalAlpha=1;el(c,f.x,f.y,f.r*.8,f.r*1.2);c.fillStyle='#b3121b';c.fill();c.lineWidth=1;c.strokeStyle='#5a070c';c.stroke()}
  else if(f.k==='sp'){c.globalAlpha=Math.min(1,k*2)*.85;el(c,f.x,f.y,f.r*1.6,f.r*.7);c.fillStyle='#8a0f15';c.fill()}
  else if(f.k==='cw'){const p=1-k,t=Math.min(1,p*4.5);c.save();c.translate(f.x,f.y);c.rotate(f.a);c.lineCap='round';c.globalAlpha=Math.min(1,k*2.2);for(let i=-1;i<=1;i++){const L=f.R*(1-Math.abs(i)*.15),y=i*9,x0=-L,x1=-L+2*L*t;if(f.wt){const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.95)');c.beginPath();c.moveTo(x0,y-L*.18);c.quadraticCurveTo((x0+x1)/2,y+4,x1,y+(x1/L)*L*.18);c.lineWidth=3*(p<.25?1:k*1.3);c.strokeStyle=g;c.stroke()}else for(const[w2,cl]of[[8,'#5a070c'],[5,'#d01f2a'],[1.8,'#ffe9e0']]){c.beginPath();c.moveTo(x0,y-L*.18);c.quadraticCurveTo((x0+x1)/2,y+4,x1,y+(x1/L)*L*.18);c.lineWidth=w2*(p<.25?1:k*1.3);c.strokeStyle=cl;c.stroke()}}c.lineCap='butt';c.restore()}
  else if(f.k==='cr'){const p=1-k,t=Math.min(1,p*3.4),N=14;c.lineCap='round';for(const st of f.big?[1,-1]:[1]){const a0=f.a-st*f.s*.95,span=st*f.s*1.9*t;for(let i=-1;i<=1;i++){const R=f.R*(.66+i*.15)+(st<0?6:0);
   for(let j=0;j<N;j++){const u=(j+1)/N,b0=a0+span*j/N,b1=a0+span*(j+1)/N;c.globalAlpha=Math.min(1,k*2.4)*Math.pow(u,1.6)*.9;c.beginPath();c.arc(f.x,f.y,R,Math.min(b0,b1),Math.max(b0,b1));c.lineWidth=(.8+u*(f.big?3.6:2.8));c.strokeStyle='#ffffff';c.stroke()}}}c.lineCap='butt';c.globalAlpha=1}
  else if(f.k==='cn'){const p=1-k,y=f.y-Math.min(p,.3)*40,sc=p<.12?1.7-p/.12*.7:1,cut=.32,al=p<.55?1:Math.max(0,1-(p-.55)/.45);
   const T=()=>{c.font='900 30px Rubik,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=6;c.strokeStyle=INK;c.strokeText(f.t,0,0);c.fillStyle='#ff2d2d';c.fillText(f.t,0,0);c.fillStyle='#ffffff55';c.fillText(f.t,0,-1.5)};
   c.save();c.translate(f.x,y);c.globalAlpha=al;c.font='900 13px Rubik,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=4;c.strokeStyle=INK;c.strokeText('KRIT!',0,-26);c.fillStyle='#ffd23f';c.fillText('KRIT!',0,-26);
   if(p<cut){c.scale(sc,sc);T()}else{const q=(p-cut)/(1-cut),sep=4+q*q*26,nx=-Math.sin(f.a),ny=Math.cos(f.a);
    for(const g of[-1,1]){c.save();c.translate(nx*sep*g+Math.cos(f.a)*q*10*g,ny*sep*g+q*q*30);c.rotate(f.a);c.beginPath();c.rect(-120,g<0?-80:0,240,80);c.clip();c.rotate(-f.a+g*q*.35);T();c.restore()}}
   if(p>.2&&p<.46){const s2=(p-.2)/.26,L=48;c.rotate(f.a);c.globalAlpha=1-Math.max(0,s2-.6)/.4;c.lineCap='round';c.beginPath();c.moveTo(-L,0);c.lineTo(-L+2*L*Math.min(1,s2*1.6),0);c.lineWidth=7;c.strokeStyle='#ffffff66';c.stroke();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.lineCap='butt'}
   c.restore();c.textBaseline='alphabetic'}
  else if(f.k==='v'){const g=c.createLinearGradient(f.x0,f.y0,f.x1,f.y1);g.addColorStop(0,'#b99cff00');g.addColorStop(1,'#fffaf0');c.globalAlpha=k;c.lineCap='round';c.lineWidth=24*k;c.strokeStyle='#6a4fa055';c.beginPath();c.moveTo(f.x0,f.y0-6);c.lineTo(f.x1,f.y1-6);c.stroke();c.lineWidth=9*k;c.strokeStyle=g;c.stroke();c.lineCap='butt'}
  else if(f.k==='l'){c.globalAlpha=Math.min(1,k*2);c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x-f.vx*.045,f.y-f.vy*.045);c.lineWidth=3.2*k+.8;c.strokeStyle=k>.5?'#fff':'#ffd27a';c.stroke()}
  else if(f.k==='i'){const g=(f.big?34:25)*(.55+(1-k)*.6),n=f.big?8:6;c.save();c.translate(f.x,f.y);c.rotate(f.a);c.beginPath();for(let i=0;i<n*2;i++){const a=i/n*Math.PI,R=i%2?g*.3:g*(i%4?1:.62)*(.4+k*.6);c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.closePath();c.fillStyle='#fff6dc';c.fill();c.lineWidth=2.5;c.strokeStyle=f.big?'#2f7f86':'#ff9d4a';c.stroke();c.restore()}
  else{const w=f.k==='w',p=1-Math.pow(k,3),h=(w?TAU:f.arc*2+.5),lead=f.a+f.s*((w?-2.2:-f.arc-.25)+h*p),len=h*Math.min(p,w?.8:.95)*(.35+k*.65),y=P.y-4;
   for(const[col,wd,al]of[[w?'#2f9aa5':'#f0a35a',1,.55],[w?'#c9f7f9':'#fffaf0',.62,.95]]){c.globalAlpha=al*Math.min(1,k*1.8);c.beginPath();const O=[];for(let i=0;i<=16;i++){const t=i/16,a=lead-f.s*len*t;c.lineTo(P.x+Math.cos(a)*f.R*1.04,y+Math.sin(a)*f.R*1.04);O.push([a,f.R*(1.04-(1-t)**.7*.5*wd*Math.min(1,t*9+.15))])}for(const[a,q]of O.reverse())c.lineTo(P.x+Math.cos(a)*q,y+Math.sin(a)*q);c.closePath();c.fillStyle=col;c.fill()}}c.globalAlpha=1}
 if(G.moba)mobaFG();
 for(const e of E)if(e.shk>0&&!e.dead){const t=Math.min(1,(clock-(e.shkT??-9))/.18),sc=1+(1-t)*.8,r=e.r,y=e.y+r*.62,dx=r*.55,j=Math.sin(clock*18)*1.2;c.save();c.globalAlpha=Math.min(1,e.shk*2);
  c.lineWidth=2;c.strokeStyle=INK;for(let i=0;i<=5;i++){const u=i/5,x=e.x-dx+2*dx*u,yy=y+6+Math.sin(u*Math.PI)*5+j*(i%2);el(c,x,yy,3.2,i%2?1.6:2.4);c.fillStyle='#7d8a92';c.fill();c.stroke()}
  for(const s2 of[-1,1]){el(c,e.x+s2*dx,y,6*sc,3.6*sc);c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.lineWidth=3;c.strokeStyle='#9aa7ad';c.stroke();c.fillStyle='#d8dde0';c.fillRect(e.x+s2*dx-1.5,y-4*sc,3,2)}
  if(t<1){c.globalAlpha=1-t;el(c,e.x,y,r*1.4*sc,r*.6*sc);c.lineWidth=3;c.strokeStyle='#fff';c.stroke()}c.restore()}
 for(const e of E)if(e.wd>0&&!e.dead){const t=Math.min(1,(clock-(e.wdT??-9))/.16),L=e.r+12;c.save();c.translate(e.x,e.y-e.r*.4);c.rotate(e.wdA??.6);c.globalAlpha=Math.min(.9,e.wd);c.lineCap='round';for(const i of[-1,0,1]){const y=i*7,l=L*(1-Math.abs(i)*.15),x0=-l,x1=-l+2*l*t;for(const[w2,cl]of[[4,'rgba(30,3,6,.7)'],[1.8,'rgba(140,22,30,.8)']]){c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo((x0+x1)/2,y+3,x1,y);c.lineWidth=w2*(t<1?1+.4*(1-t):1);c.strokeStyle=cl;c.stroke()}}c.lineCap='butt';c.restore()}
 if(ranged()&&!P.dead){const t=P.sel;if(t&&okT(t)&&(In.atk||P.selT>0)){c.save();c.translate(t.x,t.y);c.rotate(clock*2.5);c.setLineDash([9,6]);c.lineWidth=3.5;c.strokeStyle='#ffd23f';c.beginPath();c.arc(0,0,(t.r||14)+12,0,TAU);c.stroke();c.setLineDash([]);c.restore();const y=t.y-(t.r||14)-(t.k==='tw'?118:t.k==='th'?160:t.k==='hb'?74:30)+Math.sin(clock*8)*3;pa(c,[t.x-8,y-10,t.x+8,y-10,t.x,y]);ol(c,'#ffd23f',2.5)}
  const j=In.aj;if(j&&hyp(j.dx,j.dy)>12){const a=Math.atan2(j.dy,j.dx),R=S.rng*(P.aimT>0?1+[0,.25,.35,.45][P.aimR]:1);c.setLineDash([10,8]);c.lineWidth=3;c.strokeStyle='#ffffff80';c.beginPath();c.moveTo(P.x,P.y-8);c.lineTo(P.x+Math.cos(a)*R,P.y-8+Math.sin(a)*R);c.stroke();c.setLineDash([])}}
 for(const b of PB){if(b.kind==='dg'){c.save();c.translate(b.x,b.y);c.rotate(b.sp);pa(c,[-10,-3,8,-3,13,0,8,3,-10,3]);ol(c,'#d8e6ff',2);c.restore();continue}const L=b.kind==='as'?.06:.028;c.lineCap='round';c.beginPath();c.moveTo(b.x-b.vx*L,b.y-b.vy*L);c.lineTo(b.x,b.y);c.lineWidth=b.kind==='as'?10:b.big?7:5;c.strokeStyle=b.kind==='as'?'#ff3b2f88':b.big?'#8fe3e888':'#ff9d4a88';c.stroke();c.lineWidth=b.kind==='as'?4:b.big?3:2;c.strokeStyle='#fffaf0';c.stroke();c.lineCap='butt'}
 for(const q of B){el(c,q.x,q.y,q.r+1.5);ol(c,'#ff5a4a',2.5);el(c,q.x-1,q.y-1,q.r*.45);c.fillStyle='#ffe9c9';c.fill()}
 c.textAlign='center';for(const p of POP){c.globalAlpha=Math.min(1,p.l*3);c.font=`900 ${p.b===2?Math.round(24*(1+Math.max(0,p.l-.55)*3)):p.b?19:14}px Rubik,sans-serif`;c.lineWidth=4;c.strokeStyle=INK;c.strokeText(p.t,p.x,p.y);c.fillStyle=p.c;c.fillText(p.t,p.x,p.y)}c.globalAlpha=1;
 c.setTransform(dpr,0,0,dpr,0,0);if(G.moba)fogD(tx,ty);c.drawImage(vig,0,0,vw,vh);if(wflash>0){wflash=Math.max(0,wflash-cd*3);c.fillStyle=`rgba(233,220,255,${wflash*.7})`;c.fillRect(0,0,vw,vh)}if(G.hp<S.hp*.28&&!P.dead){c.strokeStyle=`rgba(226,58,63,${.35+Math.sin(clock*6)*.15})`;c.lineWidth=14;c.strokeRect(0,0,vw,vh)}
 const j=In.joy;if(j){c.fillStyle='#f6e8cd22';el(c,j.x,j.y,j.R);c.fill();c.strokeStyle='#f6e8cd66';c.lineWidth=3;c.stroke();el(c,j.x+In.mx*j.R*.62,j.y+In.my*j.R*.62,j.R*.42);c.fillStyle='#f6e8cdb0';c.fill()}
 else if(touch&&mode==='play'&&!G.vic){const J=lay('joy'),f=SET.joy==='fixed';c.strokeStyle=f?'#f6e8cd70':'#f6e8cd40';c.lineWidth=3;el(c,J.x,J.y,J.z/2);if(f){c.fillStyle='#f6e8cd14';c.fill()}c.stroke();el(c,J.x,J.y,J.z*.21);if(f){c.fillStyle='#f6e8cd60';c.fill()}c.stroke()}
 if(fade>0){c.fillStyle=INK;c.globalAlpha=fade;c.fillRect(0,0,vw,vh);c.globalAlpha=1}}
let touch=matchMedia('(hover:none)').matches;
function drawMap(){if(G.moba)return miniMoba();const q=$('map').getContext('2d');q.clearRect(0,0,208,156);const R=G.rooms,vis=i=>R[i].seen||Object.values(R[i].d).some(j=>R[j].seen),V=R.filter((r,i)=>vis(i)),xs=V.map(r=>r.x),ys=V.map(r=>r.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min(190/(x1-x0+1),138/(y1-y0+1),44),ox=104-(x0+x1)/2*s,oy=78-(y0+y1)/2*s;
 R.forEach((r,i)=>{for(const j of Object.values(r.d))if(r.seen){q.strokeStyle='#8a6f66';q.lineWidth=6;q.beginPath();q.moveTo(ox+r.x*s,oy+r.y*s);q.lineTo(ox+R[j].x*s,oy+R[j].y*s);q.stroke()}});
 R.forEach((r,i)=>{if(!vis(i))return;const x=ox+r.x*s,y=oy+r.y*s,w=s*.68;q.fillStyle=i===G.cur?'#f6e8cd':r.t==='boss'?'#e23a3f':r.t==='shop'?'#f5bb3a':r.t==='chest'?'#4fa3a8':r.ok&&r.seen?'#a8887c':'#5d444a';q.beginPath();q.roundRect(x-w/2,y-w*.38,w,w*.76,5);q.fill();if(i===G.cur&&r.t!=='start'){q.fillStyle={boss:'#e23a3f',shop:'#f5bb3a',chest:'#4fa3a8'}[r.t]||'#5d444a';el(q,x,y,5);q.fill()}})}
const MSC={bran:['#ffb347','#7a2e1a','#2a1022'],mira:['#b98cff','#3a2470','#140f2a'],grox:['#ff4a3a','#6a0f18','#1a0a0e'],gurt:['#9fe05a','#2f4a1a','#0f1a0a']};let scT0=0,scRaf=0,EMB=[];
function drawScene(){cancelAnimationFrame(scRaf);scT0=performance.now();EMB=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),v:.03+Math.random()*.07,r:1+Math.random()*2.6,p:Math.random()*6}));$('mhn').textContent=HEROES[SELH].name;const f=t=>{if($('menu').hidden)return;sceneF(t);scRaf=requestAnimationFrame(f)};scRaf=requestAnimationFrame(f)}
function sceneF(now){const s=$('scene'),w=s.clientWidth,h=s.clientHeight;if(!w)return;if(s.width!==Math.round(w*dpr)||s.height!==Math.round(h*dpr)){s.width=w*dpr;s.height=h*dpr}const q=s.getContext('2d');q.setTransform(dpr,0,0,dpr,0,0);q.lineJoin='round';const T=(now-scT0)/1000,[c1,c2,c3]=MSC[SELH],cx=w/2,gy=h-142,k=Math.min(h/360,w/640);
 let g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,c3);g.addColorStop(.62,c2);g.addColorStop(1,'#0b070c');q.fillStyle=g;q.fillRect(0,0,w,h);
 q.save();q.translate(cx,gy-120*k);q.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i/14*TAU+T*.05;q.rotate(TAU/14);q.beginPath();q.moveTo(0,0);q.lineTo(Math.max(w,h)*1.2,-34*k);q.lineTo(Math.max(w,h)*1.2,34*k);q.closePath();q.fillStyle=c1+(i%2?'0d':'16');q.fill()}q.restore();
 g=q.createRadialGradient(cx,gy-110*k,10,cx,gy-110*k,300*k);g.addColorStop(0,c1+'aa');g.addColorStop(.45,c1+'33');g.addColorStop(1,c1+'00');q.fillStyle=g;q.fillRect(0,0,w,h);
 q.fillStyle='#0d0910';const mt=(o,amp,sh)=>{q.beginPath();q.moveTo(0,h);for(let x=0;x<=w+40;x+=40){q.lineTo(x,gy-amp*k-Math.abs(Math.sin(x*.013+o))*sh*k-Math.abs(Math.sin(x*.031+o*2))*sh*.4*k)}q.lineTo(w,h);q.fill()};q.globalAlpha=.55;mt(1.3,70,90);q.globalAlpha=1;mt(4.1,20,46);
 q.strokeStyle=c1;q.lineWidth=3*k;q.globalAlpha=.5+.2*Math.sin(T*2);el(q,cx,gy,170*k,34*k);q.stroke();q.globalAlpha=.25;el(q,cx,gy,210*k,44*k);q.stroke();q.globalAlpha=1;
 for(let i=0;i<10;i++){const a=i/10*TAU+T*.25,x=cx+Math.cos(a)*190*k,y=gy+Math.sin(a)*39*k;q.fillStyle=c1;q.globalAlpha=.4+.3*Math.sin(T*3+i);q.save();q.translate(x,y);q.rotate(a);q.fillRect(-3*k,-3*k,6*k,6*k);q.restore()}q.globalAlpha=1;
 g=q.createRadialGradient(cx,gy,0,cx,gy,160*k);g.addColorStop(0,'#000000a0');g.addColorStop(1,'#00000000');q.fillStyle=g;el(q,cx,gy,160*k,30*k);q.fill();
 const sc=Math.min(3.2*k,(gy-86)/58),br=Math.sin(T*1.6)*1.2,o={h:SELH,amp:0,walk:0,t:T};if(SELH==='grox')o.rg=.55+.15*Math.sin(T*1.3);q.save();q.translate(cx,gy-12*sc+(SELH==='bran'&&BM.length?0:br));q.scale(sc,sc);hero(q,0,0,.35,o);q.restore();
 q.globalCompositeOperation='lighter';for(const e of EMB){const y=((e.y-T*e.v)%1+1)%1,x=e.x+Math.sin(T*.7+e.p)*.02;q.globalAlpha=Math.min(1,y*2)*(.5+.5*Math.sin(T*3+e.p));q.fillStyle=c1;q.beginPath();q.arc(x*w,y*h,e.r*k*1.4,0,TAU);q.fill()}q.globalAlpha=1;q.globalCompositeOperation='source-over';
 g=q.createRadialGradient(cx,h/2,Math.min(w,h)*.35,cx,h/2,Math.max(w,h)*.75);g.addColorStop(0,'#00000000');g.addColorStop(1,'#000000b0');q.fillStyle=g;q.fillRect(0,0,w,h)}

/* ---------- ИНТЕРФЕЙС ---------- */
let msgT=0,hk='';const say=t=>{if(sim)return;$('msg').textContent=t;$('msg').style.opacity=1;clearTimeout(msgT);msgT=setTimeout(()=>$('msg').style.opacity=0,1700)};
const acts=()=>G.inv.filter(i=>I[i].act);
function pips(){if(sim||isRem())return;$('pips').innerHTML=Array.from({length:S.every},(_,i)=>`<b class="${i<P.n?'on':''}"></b>`).join('')}
function hud(){if(sim||isRem())return;if(G.coop&&PL.length){const o=PL.find(x=>x!==LOC);if(o){const t=HEROES[o.G.hero].name+(o.P.dead?' — am Boden!':' · '+Math.ceil(o.G.hp)+'/'+Math.round(o.S.hp));if(t!==hud.al){hud.al=t;$('ally').innerHTML=`${t}<i><s style="width:${clamp(o.G.hp/o.S.hp,0,1)*100}%"></s></i>`}}}const lk=G.lvl+'|'+pts()+'|'+Math.floor(G.xp/5)+'|'+(G.tal||0);if(lk!==hud.lk){hud.lk=lk;for(const b of $('skb').children)b.hidden=!G.sk[b.dataset.s];{const un=pts()+talUp();$('lv').textContent=un>0?'LVL UP!'+(un>1?' ×'+un:''):'St. '+G.lvl;$('lv').className=un>0?'up':''}$('xpf').style.transform=`scaleX(${G.lvl>=MAXL?1:G.xp/need(G.lvl)})`}
 const rs=v=>v>0?`   +${v<10?v.toFixed(1):Math.round(v)}/s`:v<0?`   −${-v<10?(-v).toFixed(1):Math.round(-v)}/s`:'',mk=Math.floor(G.mp)+'/'+Math.round(S.mp)+rs(S.mr);if(mk!==hud.mk){hud.mk=mk;$('mpf').style.transform=`scaleX(${clamp(G.mp/S.mp,0,1)})`;$('mpt').textContent=mk}
 const sk=[Math.round(S.dmg),(S.as*2).toFixed(1),S.ar,Math.round(S.ms*100),Math.round(S.cr[0]*100)].join();if(sk!==hud.sk){hud.sk=sk;$('hst').innerHTML=[['Schaden',Math.round(S.dmg)],['Schl./s',(S.as*2).toFixed(1)],['Rüstung',S.ar],['Tempo',Math.round(S.ms*100)+'%'],S.cr[0]?['Krit',Math.round(S.cr[0]*100)+'%']:null].filter(Boolean).map(([a,b])=>`<span>${a} <b>${b}</b></span>`).join('')}
 for(const b of $('skb').children){const k=b.dataset.s,v=G.cds['_'+k]||0,n=G.sk[k];if(!n)continue;b.classList.toggle('nom',G.mp<SK[k].mc[n]);b.classList.toggle('on',!!SK[k].tog&&!!P.rot);b.children[1].style.clipPath=`inset(${(1-v/SK[k].cd[n])*100}% 0 0 0)`;b.children[3].textContent=SK[k].tog?(P.rot?'an':'aus'):SK[k].mc[n];b.children[2].textContent=v>0?Math.ceil(v):''}const rt=P.rot&&G.sk.rot&&!P.dead,hr=(lock&&!rt?S.rg:0)+(Wd&&hyp(P.x-Wd.x,P.y-Wd.y)<170?S.hp*Wd.h:0)-(rt?S.hp*.015:0),ht=Math.ceil(G.hp)+' / '+Math.round(S.hp)+(G.hp<S.hp||rt?rs(hr):''),h=ht+'|'+Math.floor(G.gold);if(h!==hk){hk=h;$('hpf').style.transform=`scaleX(${clamp(G.hp/S.hp,0,1)})`;$('hpt').textContent=ht;$('gn').textContent=Math.floor(G.gold)}
 const b=E.find(e=>e.k==='boss');$('boss').hidden=!b;if(b){$('bn').textContent=bio().boss;$('bf').style.transform=`scaleX(${Math.max(0,b.hp/b.mx)})`}
 $('dash').lastElementChild.style.transform=`scaleY(${P.dcd/S.dcd})`;for(const a of document.querySelectorAll('#acts button')){const k=a.dataset.i,v=G.cds[k]||0,mc=I[k].act.mc||0;a.children[1].style.clipPath=`inset(${(1-v/I[k].act.cd)*100}% 0 0 0)`;a.children[2].textContent=v>0?Math.ceil(v):'';a.children[3].textContent=mc||'';a.children[3].hidden=!mc;a.classList.toggle('nom',G.mp<mc)}}
function actBar(){if(isRem())return;$('acts').innerHTML=acts().slice(0,4).map((k,i)=>`<button data-i="${k}" aria-label="${I[k].act.n}" class="ctl k-a" data-k="a${i}">${icon(k)}<span class="cd"></span><span class="cdn"></span><span class="mcb"></span></button>`).join('');for(const b of document.querySelectorAll('#acts button'))b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();use(b.dataset.i)});place($('hud'))}
const ST={rn:v=>`+${Math.round(v*100)} % Angriffsreichweite`,mp:v=>`+${v} Mana`,mr:v=>`+${v} Mana/s`,dmg:v=>`+${v} Schaden`,as:v=>`+${Math.round(v*100)} % Angriffstempo`,ms:v=>`+${Math.round(v*100)} % Lauftempo`,hp:v=>`+${v} Leben`,rg:v=>`+${v} Leben/s im Kampf`,ar:v=>`+${v} Rüstung`,ls:v=>`${Math.round(v*100)} % Lebensraub`,ev:v=>`${Math.round(v*100)} % Ausweichen`};
const stTxt=i=>Object.entries(i.st).map(([k,v])=>ST[k](v)).join(', '),full=i=>[stTxt(i),i.text,i.act?`${i.act.n} (${i.act.mc?i.act.mc+' Mana, ':''}Abklingzeit ${i.act.cd} s): ${i.act.t}`:''].filter(Boolean).map(t=>/[.]$/.test(t)?t:t+'.').join(' ');
function plan(id,inv=[...G.inv]){let cost=I[id].cost;const used=[];const eat=k=>{const j=inv.indexOf(k);if(j>=0){inv.splice(j,1);cost-=I[k].cost;used.push(k)}else I[k].from.forEach(eat)};I[id].from.forEach(eat);if(G&&G.meta&&G.meta.disc)cost=Math.round(cost*(1-.05*G.meta.disc));return{cost,used,inv}}
function statsFor(inv){const a=G.inv,b=G.hp,c=G.mp,d=S;G.inv=inv;calc();const r=S;G.inv=a;G.hp=b;G.mp=c;S=d;return r}
const SR=[['Schaden',s=>s.dmg,150,0],['Schläge pro Sekunde',s=>s.as*2,5,1],['Leben',s=>s.hp,450,0],['Mana',s=>s.mp,350,0],['Rüstung',s=>s.ar,30,0],['Lauftempo',s=>s.ms*100,170,0,'%'],['Krit-Chance',s=>s.cr[0]*100,50,0,'%'],['Leben/s im Kampf',s=>s.rg,10,1],['Mana/s',s=>s.mr,6,1],['Lebensraub',s=>s.ls*100,20,0,'%'],['Ausweichen',s=>s.ev*100,35,0,'%']];
const fmtS=(v,dp,u='')=>(dp?v.toFixed(dp):Math.round(v))+u;
function cmpHTML(N,t){const R=SR.map((q,i)=>[q,i,+(q[1](N)-q[1](S)).toFixed(3)]).filter(([,i,d])=>d||i<5).sort((a,b)=>(!a[2])-(!b[2])||a[1]-b[1]);return`<h4>${t}</h4>`+R.map(([[l,f,mx,dp,u]])=>{const x=f(S),y=f(N),d=+(y-x).toFixed(3);const w1=clamp(Math.min(x,y)/mx,0,1)*100,w2=Math.min(100-w1,Math.abs(d)/mx*100);return`<div class="cr"><span>${l}</span><i><b style="width:${w1}%"></b>${d?`<em class="${d<0?'neg':''}" style="left:${w1}%;width:${Math.max(w2,1.5)}%"></em>`:''}</i><span>${fmtS(x,dp,u)}${d?` → <strong class="${d<0?'neg':'pos'}">${fmtS(y,dp,u)}</strong>`:''}</span></div>`}).join('')}
function canBuy(id){if(id==='salve')return lock&&!G.moba?'Nicht im Kampf':G.hp>=S.hp?'Leben ist voll':G.gold<30?'Nicht genug Münzen':'';const p=plan(id);if(I[id].tier>1&&has(id))return'Bereits gebaut';if(id==='sange'||id==='yasha'){if(has('sy'))return'Du hast schon Sange and Yasha'}if(id==='crys'&&has('daed')||id==='mael'&&has('mjol'))return'Du hast schon die verbesserte Version';if(BOOTS.includes(id)&&p.inv.some(k=>BOOTS.includes(k)))return'Du trägst schon Stiefel';if(p.inv.length>=6)return'Tasche ist voll';if(Math.floor(G.gold)<p.cost)return'Nicht genug Münzen: '+(p.cost-Math.floor(G.gold));return''}
function buy(id){if(canBuy(id))return false;if(id==='salve'){G.gold-=30;heal(45)}else{const p=plan(id);G.gold-=p.cost;G.inv=[...p.inv,id];calc()}sfx('buy');save();return true}
function sell(i){const id=G.inv[i];G.inv.splice(i,1);G.gold+=Math.floor(I[id].cost/2);calc();sfx('coin');save()}
let sel='boots',selInv=-1,chip='all';
function openShop(){if(mode!=='play')return;if(G.moba&&(P.dead?false:hyp(P.x-FT[0][0],P.y-FT[0][1])>480)){say('Der Laden funktioniert nur an der Basis');return}mode='shop';In.atk=false;In.joy=null;In.mx=In.my=0;if(G.tut&&G.ts===6){sel=TEX[G.hero][0];selInv=-1;chip='all'}$('shop').hidden=false;$('tarw').hidden=true;shopUI()}
function shopUI(){if(isRem())return;$('sg').textContent=Math.floor(G.gold);$('chips').innerHTML=Object.entries(BLD()).map(([k,b])=>`<button data-c="${k}" class="${k===chip?'on':''}">${b[0]}</button>`).join('');
 const B2=BLD()[chip][2],want=new Set;if(B2){const w=k=>{want.add(k);I[k].from.forEach(w)};B2.forEach(w);want.add('salve')}
 const row=(t,n)=>`<h3>${n}</h3><div class="grid">${Object.values(I).filter(i=>t.includes(i.tier)).map(i=>`<button class="it ${canBuy(i.id)?'':'can'} ${has(i.id)?'own':''} ${sel===i.id&&selInv<0?'sel':''} ${B2&&!want.has(i.id)?'no':''}" data-i="${i.id}" aria-label="${i.name}">${icon(i.id)}${i.id==='salve'?30:plan(i.id).cost}</button>`).join('')}</div>`;
 const sct=$('goods').scrollTop;$('goods').innerHTML=(G.tut&&G.ts===6?tutShop():'')+(B2?`<h3 style="color:var(--bone)">${BLD()[chip][1]}</h3>`:'')+row([0,1],'Basis')+row([2],'Aufbau')+row([3],'Legendär');$('goods').scrollTop=sct;
 const it=I[sel],own=selInv>=0;$('dh').innerHTML=icon(sel)+`<div><b>${it.name}</b><span>${stTxt(it)||'Spezialeffekt'}</span></div>`;$('dt').textContent=[it.text,it.act?`${it.act.n} (${it.act.mc?it.act.mc+' Mana, ':''}Abklingzeit ${it.act.cd} s): ${it.act.t}`:''].filter(Boolean).join(' ')||(it.from.length?'':'Ein Rezeptbestandteil.');
 const left=[...G.inv];$('rec').innerHTML=it.from.length?'Besteht aus: '+it.from.map(k=>{const j=left.indexOf(k);if(j>=0)left.splice(j,1);return`<button data-i="${k}" class="${j>=0?'h':''}">${icon(k)}${I[k].name}</button>`}).join(''):(()=>{const u=Object.values(I).filter(i=>i.from.includes(sel));return u.length?'Benötigt für: '+u.map(i=>`<button data-i="${i.id}" aria-label="${i.name}" style="padding:3px">${icon(i.id)}</button>`).join(''):''})();
 const b=$('buy');if(own){b.disabled=false;b.className='btn alt';b.textContent=`Verkaufen für ${Math.floor(it.cost/2)}`}else{const w=canBuy(sel);b.className='btn';b.disabled=!!w;b.textContent=w||`${it.from.length?'Bauen':'Kaufen'} für ${sel==='salve'?30:plan(sel).cost}`}
 $('cmp').innerHTML=own?cmpHTML(statsFor(G.inv.filter((_,i)=>i!==selInv)),'Bei Verkauf'):sel==='salve'?'':cmpHTML(statsFor([...plan(sel).inv,sel]),canBuy(sel)?'Bei Kauf (gerade nicht möglich)':'Bei Kauf');$('sinv').innerHTML=slots(selInv)}
const slots=(s=-1)=>Array.from({length:6},(_,i)=>`<button data-s="${i}" class="${i===s?'sel':''}" aria-label="${G.inv[i]?I[G.inv[i]].name:'Leerer Platz'}">${G.inv[i]?icon(G.inv[i]):''}</button>`).join('');
$('shop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(d.c){chip=d.c;$('goods').scrollTop=0}else if(d.i){sel=d.i;selInv=-1}else if(d.s){if(G.inv[d.s]){selInv=+d.s;sel=G.inv[selInv]}}else if(b.id==='buy'){if(selInv>=0){sell(selInv);selInv=-1}else buy(sel)}else if(b.id==='sx'){closeShop();return}shopUI()});
function closeShop(){$('shop').hidden=true;mode='play';if(G.tut)setTimeout(tarw,0);actBar();pips();hud();last=0}
const stats=()=>[['Schaden',Math.round(S.dmg)],['Schläge pro Sekunde',(S.as*2).toFixed(1)],['Leben',Math.round(S.hp)],['Rüstung',S.ar],['Verteidigung',Math.round((1-1/(1+.06*S.ar))*100)+'%'],['Lebensraub',Math.round(S.ls*100)+'%'],['Ausweichen',Math.round(S.ev*100)+'%'],['Wirbel',`jeder ${S.every}.`],['Mana',Math.round(S.mp)],['Mana pro Sekunde',S.mr.toFixed(1)],['Stufe',G.lvl]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
let skFrom='play';
function openSkills(){if(mode!=='play')return;mode='skill';$('tarw').hidden=true;In.atk=false;In.joy=null;In.mx=In.my=0;In.key={};$('skl').hidden=false;skUI()}
function skUI(){if(isRem())return;talUI();const first=!G.sand&&G.stage===0&&SKO.every(k=>!G.sk[k]);$('kl').textContent=`Stufe ${G.lvl}${G.lvl<MAXL?` · EP ${Math.floor(G.xp)}/${need(G.lvl)}`:' · max'} · Punkte: ${pts()}`;
 $('kh').textContent=first?(G.moba?'Wähle deine erste Fertigkeit vor dem Match. Stufen durch besiegte Gegner und zerstörte Türme bringen neue Punkte.':'Wähle deine erste Fertigkeit vor dem Abstieg. Stufen durch besiegte Gegner bringen neue Punkte.'):`Rang 2 ab Stufe 3, Rang 3 ab Stufe 5, die Ultimate „${SK[SKO[3]].n}“ ab Stufe 6 und 10.`;
 $('kc').innerHTML=SKO.map(k=>{const d=SK[k],n=G.sk[k],w=skWhy(k),M=n>=d.r.length,j=M?n-1:n,mc=d.mc?d.mc[j+1]:0;return`<div class="sc ${n?'on':''}"><header>${sv(d.i)}<b>${d.n}${d.key?` <small>${d.key}</small>`:''}</b></header><div class="rk">${d.r.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div><small>${d.t}</small><p class="nx"><span>${M?'Rang '+n:n?'Rang '+(n+1):'Rang 1'}:</span> ${d.r[j]}${mc?` <em>Mana ${mc}</em>`:''}</p><button class="btn" data-k="${k}" ${w?'disabled':''}>${M?'Erlernt':w||(n?'Verbessern':'Lernen')}</button></div>`}).join('')}
 function talUI(){const T=TAL[G.hero];if(!T){$('ktal').hidden=true;return}$('ktal').hidden=false;const lv=G.lvl>=10;$('ktal').innerHTML=`<b>Talent · ${lv?(G.tal?'gewählt':'wähle eines'):'ab Stufe 10'}</b>`+T.map((t,i)=>`<button data-t="${i+1}" class="${G.tal===i+1?'on':''}" ${!lv||G.tal?'disabled':''}><strong>${t[0]}</strong><span>${t[1]}</span></button>`).join('')}
$('kc').onclick=e=>{const b=e.target.closest('button[data-k]');if(b&&learn(b.dataset.k)){skUI();hud.lk=''}};
$('ktal').onclick=e=>{const b=e.target.closest('button[data-t]');if(b&&pickTal(+b.dataset.t)){skUI();hud.lk=''}};
function closeSkills(){$('skl').hidden=true;mode='play';if(G.tut)setTimeout(tarw,0);last=0;hud.lk='';hud()}
$('kx').onclick=closeSkills;$('lv').onclick=openSkills;$('skb').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();useSk(b.dataset.s)});
function pause(){if(mode!=='play')return;mode='pause';In.atk=false;In.joy=null;In.mx=In.my=0;$('pause').hidden=false;$('pinv').innerHTML=slots();$('pst').innerHTML=stats();$('pi').textContent=G.inv.length?'Tippe auf einen Gegenstand, um die Beschreibung zu lesen.':'Deine Tasche ist leer. Den Laden kannst du jederzeit mit der Münztaste oben öffnen.'}
$('pinv').addEventListener('click',e=>{const b=e.target.closest('button'),k=b&&G.inv[b.dataset.s];if(k)$('pi').textContent=I[k].name+'. '+full(I[k])});
$('pbtn').onclick=pause;$('res').onclick=()=>{$('pause').hidden=true;mode='play';last=0};
$('quit').onclick=()=>{$('pause').hidden=true;menu()};$('again').onclick=()=>{$('end').hidden=true;menu()};$('deep').onclick=()=>{$('end').hidden=true;mode='play';last=0;descend()};
function vicStart(u){G.vic={w:u.team===1,x:u.x,y:u.y,t:0,n:0,big:0,ban:0};P.inv=99;P.dead&&(SPX=u.x,SPY=u.y);$('hud').classList.add('vicm');$('tut').hidden=true;sfx('boom');shake=Math.max(shake,14);wflash=.9}
function vicT(dt){const v=G.vic;v.t+=dt;In.atk=false;In.joy=null;In.mx=In.my=0;P.inv=99;zoom=Math.max(zoom,.14);
 while(v.n<14&&v.t>v.n*.1){v.n++;const x=v.x+rnd(-70,70),y=v.y+rnd(-60,30);puff(x,y,pick(['#ffb35c','#ff6a3d','#ffd27a']),10,220);FX.push({k:'r',x,y,R:rnd(50,100),l:.35,m:.35});if(v.n%3===0)sfx('boom');shake=Math.max(shake,7)}
 if(!v.big&&v.t>1.45){v.big=1;FX.push({k:'r',x:v.x,y:v.y,R:340,l:.6,m:.6});puff(v.x,v.y,'#c9b59a',50,460);puff(v.x,v.y,'#ffd27a',30,360);sfx('boom');shake=Math.max(shake,22);wflash=1}
 if(!v.ban&&v.t>1.8){v.ban=1;const el=$('vic');el.className=v.w?'win':'lose';$('vicH').textContent=v.w?'Sieg':'Niederlage';$('vicP').textContent=v.w?'Der Thron der Dämmerung ist zerstört':'Der Thron der Morgenröte ist gefallen';
  $('vicC').innerHTML=v.w?Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#ffd27a','#8fd0ff','#fff','#7fd08a'][i%4]};animation-delay:${(Math.random()*1.2).toFixed(2)}s;animation-duration:${(2.2+Math.random()*1.6).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg"></i>`).join(''):'';el.hidden=false;sfx(v.w?'lvl':'die');if(!v.w)$('cv').classList.add('gray')}
 if(v.t>6.5)vicEnd()}
function vicEnd(){const v=G.vic;if(!v||v.done)return;v.done=1;$('vic').hidden=true;$('cv').classList.remove('gray');$('hud').classList.remove('vicm');finish(v.w)}
$('vic').addEventListener('pointerdown',()=>{if(G.vic&&G.vic.t>2.6)vicEnd()});
function finish(w){if(G.moba){mode='end';In.atk=false;In.joy=null;In.mx=In.my=0;if(sim)return;$('end').hidden=false;$('et').textContent=w?'Sieg!':'Niederlage';$('ep').textContent=w?`Der Thron von ${TNM[1]} ist zerstört.`:`Der Thron von ${TNM[0]} ist gefallen.`;$('deep').hidden=true;const t=Math.floor(G.time);$('est').innerHTML=[['Zeit',Math.floor(t/60)+':'+String(t%60).padStart(2,'0')],['Punktestand',G.sc[0]+' : '+G.sc[1]],['Kills / Tode',G.kills+' / '+G.deaths],['Gold',Math.floor(G.earned)],['Stufe',G.lvl]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');const sh=grantShards(w);$('est').innerHTML+=`<div>Splitter<b>+${sh}</b></div>`;$('einv').innerHTML=slots();return}mode='end';In.atk=false;In.joy=null;In.mx=In.my=0;if(sim)return;if(G.coop){NET.on=false;$('nwait').hidden=true}if(w)save();else if(!G.coop)wipe();$('end').hidden=false;$('et').textContent=w?'Der Abgrund ist bezwungen':G.coop?'Die Gruppe ist gefallen':HEROES[G.hero].name+' ist gefallen';$('ep').textContent=w?'Du kannst hier aufhören oder weiter hinabsteigen: Die Gegner werden mit jeder Stufe stärker.':`Stufe ${G.stage+1}, ${bio().n}.`;$('deep').hidden=!w||!!G.coop;
 const t=Math.floor(G.time);$('est').innerHTML=[['Zeit',Math.floor(t/60)+':'+String(t%60).padStart(2,'0')],['Besiegte Gegner',G.kills],['Gesammelte Münzen',Math.floor(G.earned)],['Schaden',Math.round(S.dmg)]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');$('einv').innerHTML=slots();{const sh=grantShards(w);if(sh)$('est').innerHTML+=`<div>Splitter<b>+${sh}</b></div>`}}
function menu(){if(G&&G.coop)coopLeave();mode='menu';if(!isUnl(SELH))SELH='bran';$('mshv').textContent=META.sh;$('tut').hidden=true;$('tarw').hidden=true;$('lv').classList.remove('thl');$('sbtn').classList.remove('thl');$('hud').hidden=true;$('menu').hidden=false;$('cont').hidden=!loadRun();drawScene()}
function start(){wake();chip='all';$('atk').innerHTML=WI[HEROES[G.hero].weapon]+(ranged()?'<i class="knob"></i>':'');$('score').hidden=!G.moba;$('atk').classList.toggle('aimj',ranged());In.aj=null;$('sbar').hidden=!G.sand||!!G.tut;$('tut').hidden=!G.tut;if(G.tut)setTimeout(tutUI,0);$('boss').style.top=G.sand?'58px':'';if(G.sand)sbL();place($('hud'));$('skb').innerHTML=Object.keys(SKB).map(k=>`<button class="ctl k-sk" data-k="${SKB[k]}" data-s="${k}" aria-label="${SK[k].n}" hidden>${sv(SK[k].i)}<span class="cd"></span><span class="cdn"></span><span class="mcb"></span></button>`).join('');place($('hud'));hud.lk='';$('menu').hidden=true;$('hud').hidden=false;mode='play';last=0;actBar();pips();hud()}
$('play').onclick=()=>{$('menu').hidden=true;$('modes').hidden=false};
$('mDun').onclick=()=>openHsel('dun');
$('mMoba').onclick=()=>openHsel('moba');
$('mBack').onclick=()=>{$('modes').hidden=true;$('menu').hidden=false;drawScene()};
$('mLearn').onclick=()=>{$('modes').hidden=true;$('learn').hidden=false};$('lBack').onclick=()=>{$('learn').hidden=true;$('modes').hidden=false};$('lSand').onclick=()=>{$('learn').hidden=true;openHsel('sand')};
$('cont').onclick=()=>{const g=loadRun();if(!g)return;G=g;setHero();S=null;P=null;calc();const hp=G.hp;enter(G.cur,null);G.hp=hp;start();say(`Stufe ${G.stage+1}: ${bio().n}`)};
const WI={sword:icon('clay'),dagger:sv(SK.dagger.i),claw:sv(P_('M4 18h12v6H4z','#8fa394')+P_('M15 14q9-4 14 2-7-1-14 1zM15 19q9-1 14 4-7-2-14-1zM15 24q8 2 12 7-6-4-12-4z','#f3ead6')),cleaver:sv(P_('M3 20h12v5H3z','#6d3f26')+P_('M14 10l14-2q3 7 0 15l-14-1z','#cfd8dc')+C_(24,13,1.8,'#1b1216')+P_('M27 20q2 3 0 4l-6-1z','#b8323a'))},PI={bran:icon('bfury'),mira:sv(SK.coup.i),grox:sv(SK.feast.i),gurt:sv(C_(16,16,13,'#5a1a20')+P_('M7 10h14l-2 9H7z','#dfe6ea')+P_('M20 11l7-2v4z','#6d3f26'))};
const HROLE={bran:'Nahkämpfer',mira:'Assassine',grox:'Zäher Kämpfer',gurt:'Tank und Jäger'},HCOL={bran:'#c92f36',mira:'#5b3478',grox:'#4f6b5c',gurt:'#7a5a3a'};let hMode='dun',hT0=0;
function menuHero(){if(!isUnl(SELH))SELH='bran';$('mshv').textContent=META.sh;drawScene()}
function openHsel(m){hMode=m;$('modes').hidden=true;$('menu').hidden=true;$('hsel').hidden=false;$('hmode').textContent={dun:'Verliese',moba:'Arena',sand:'Sandkasten',tut:'Tutorial'}[m];hselUI();hT0=performance.now();requestAnimationFrame(hAnim)}
function hselUI(){const fr=hMode==='sand'||hMode==='tut';$('hgrid').innerHTML=HID.map(k=>`<button data-h="${k}" class="${k===SELH?'on':''}${fr||isUnl(k)?'':' lk'}" style="--hc:${HCOL[k]}"><canvas width="144" height="144"></canvas><b>${fr||isUnl(k)?'':'🔒 '}${HEROES[k].name}</b></button>`).join('');const lkd=!fr&&!isUnl(SELH);$('hgo').disabled=lkd;$('hgo').textContent=lkd?'Gesperrt':'In den Kampf';
 for(const b of $('hgrid').children){const q=b.firstElementChild.getContext('2d');q.scale(2,2);q.lineJoin='round';q.translate(38,58);q.scale(1.2,1.2);hero(q,0,0,.3,{h:b.dataset.h})}
 const h=HEROES[SELH],w=WEAPONS[h.weapon],ac=SK[h.sk[0]],role=HROLE[SELH];
 $('htxt').innerHTML=(!fr&&!isUnl(SELH)?(()=>{const q=UNL[SELH],[a,b]=q.pr();return`<div class="hlk">🔒 <b>Freischalten:</b> ${q.t}<i><s style="width:${a/b*100}%"></s></i><small>${a} / ${b}</small></div>`})():'')+`<h3>${h.title}</h3><p class="rl">${role}</p><div class="hst">${[['Leben',h.hp],['Schaden',w.dmg],['Schläge pro Sekunde',(1/w.cd).toFixed(1)],['Tempo',h.ms]].map(([a,b])=>`<span>${a} <b>${b}</b></span>`).join('')}</div>\n <div class="hsk">${PI[SELH]}<div><b>${h.passive}</b> · passiv<p>${h.ptext}</p></div></div><div class="hsk">${WI[h.weapon]}<div><b>${w.name}</b> · Waffe<p>${w.text}</p></div></div>\n ${h.sk.map(k=>{const d=SK[k];return`<div class="hsk">${sv(d.i)}<div><b>${d.n}</b> · ${d.ult?'Ultimate':d.key?'Taste '+d.key:'passiv'}${d.mc?`, Mana ${d.mc[1]}`:''}<p>${d.t}</p></div></div>`}).join('')}`;$('htxt').scrollTop=0}
function hAnim(t){if($('hsel').hidden)return;if(mode!=='play')clock=t/1000;requestAnimationFrame(hAnim);const cv=$('hcv'),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)){cv.width=W*d;cv.height=H*d}const q=cv.getContext('2d');q.setTransform(d,0,0,d,0,0);q.lineJoin='round';
 const hc=HCOL[SELH],T=((t-hT0)/1000)%5;q.fillStyle=hc;q.fillRect(0,0,W,H);const g=q.createRadialGradient(W/2,H*.6,10,W/2,H*.6,W*.7);g.addColorStop(0,'#ffffff33');g.addColorStop(1,'#1b121660');q.fillStyle=g;q.fillRect(0,0,W,H);
 const s=Math.min(W/80,H/95),cx=W/2,cy=H*.72;el(q,cx,cy+12*s,34*s,11*s);q.fillStyle='#1b121650';q.fill();el(q,cx,cy+8*s,30*s,9*s);q.lineWidth=3;q.strokeStyle='#f6e8cd66';q.stroke();
 const o={h:SELH,amp:0,walk:0,ra:null,sw:0,swm:.24,side:1},sw=(p,sd)=>{o.sw=o.swm*(1-p);o.ra=sd*(-2.2+Math.pow(p,.5)*4)};
 if(T<1.6){o.walk=T*11;o.amp=1}else if(T<3.4){const k=(T-1.6)/.6,i=Math.floor(k),p=k-i;sw(Math.min(1,p*1.6),i%2?-1:1)}else if(T<4.4){const p=(T-3.4);if(SELH==='bran'){o.fy=1;o.ra=p*24}else if(SELH==='mira'){o.twin=1;o.sw=o.sw||.01;sw(Math.min(1,(p%.5)*3.2),p<.5?1:-1)}else{o.rg=Math.min(1,p*3);o.wu=p<.3?.1:0;o.big=1;if(p>=.3)sw(Math.min(1,(p-.3)*2.4),1);o.sqz=p<.3?-.1:0}}else{o.ra=null}
 q.save();q.translate(cx,cy);q.scale(s,s);hero(q,0,0,.25,o);q.restore()}
$('hgrid').onclick=e=>{const b=e.target.closest('button[data-h]');if(!b)return;SELH=b.dataset.h;try{localStorage.setItem('odg-hero',SELH)}catch{}hselUI();hT0=performance.now()};
$('hback').onclick=()=>{$('hsel').hidden=true;$(hMode==='sand'||hMode==='tut'?'learn':'modes').hidden=false};const HRT={bran:[3,4,1,2,1],mira:[2,5,2,5,3],grox:[4,3,2,3,2],gurt:[5,2,4,1,3]};let CA='bran',CB='gurt',cT0=0;
function cmpUI(){for(const[id,k,ot]of[['cA',CA,CB],['cB',CB,CA]]){const H=HEROES[k];$(id).innerHTML=`<div class="cch">${HID.map(x=>`<button data-c="${id}" data-h="${x}" class="${x===k?'on':''}" style="--hc:${HCOL[x]}">${HEROES[x].name}</button>`).join('')}</div><canvas></canvas><b class="cn">${H.title}</b><span class="cr">${HROLE[k]}</span><div class="csk">${H.sk.map(s=>`<span title="${SK[s].n}">${sv(SK[s].i)}</span>`).join('')}</div>`}
 const st=k=>{const H=HEROES[k],W=WEAPONS[H.weapon];return[H.hp,W.dmg,1/W.cd,W.dmg/W.cd,H.ms,W.range,...HRT[k]]},A=st(CA),B=st(CB),AL=HID.map(st),L=['Leben','Schlagschaden','Schläge pro Sekunde','Schaden pro Sekunde','Lauftempo','Angriffsreichweite','Überlebenskraft','Schaden','Kontrolle','Beweglichkeit','Schwierigkeit'];
 $('crows').innerHTML=L.map((n,i)=>{const mx=Math.max(...AL.map(v=>v[i]))*(i<6?1.05:1),f=v=>i>=6?'●'.repeat(v)+'○'.repeat(5-v):i===2?v.toFixed(1):Math.round(v),wl=i===10?0:A[i]>B[i]?1:A[i]<B[i]?2:0;
  return`<div class="crw${i===6?' sep':''}"><div class="cbar l${wl===1?' w':''}" style="--bc:${HCOL[CA]}"><s style="width:${A[i]/mx*100}%"></s><b>${f(A[i])}</b></div><i>${n}</i><div class="cbar r${wl===2?' w':''}" style="--bc:${HCOL[CB]}"><s style="width:${B[i]/mx*100}%"></s><b>${f(B[i])}</b></div></div>`}).join('')}
function cmpAnim(t){if($('hcmp').hidden)return;requestAnimationFrame(cmpAnim);if(mode!=='play')clock=t/1000;const T=((t-cT0)/1000)%3.2;
 for(const[id,k,dir]of[['cA',CA,1],['cB',CB,-1]]){const cv=$(id).querySelector('canvas');if(!cv)continue;const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)continue;const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=W*d;cv.height=H*d}const q=cv.getContext('2d');q.setTransform(d,0,0,d,0,0);q.lineJoin='round';
  q.fillStyle=HCOL[k];q.fillRect(0,0,W,H);const g=q.createRadialGradient(W/2,H*.62,8,W/2,H*.62,W*.75);g.addColorStop(0,'#ffffff30');g.addColorStop(1,'#1b121670');q.fillStyle=g;q.fillRect(0,0,W,H);
  const sc=Math.min(W/70,H/80),cx=W/2,cy=H*.68,o={h:k,amp:0,walk:0,ra:null,sw:0,swm:.24,side:1},f=dir>0?.25:Math.PI-.25;el(q,cx,cy+12*sc,26*sc,8*sc);q.fillStyle='#1b121650';q.fill();
  if(T<1.4){o.walk=T*11;o.amp=1}else if(T<2.6){const k2=(T-1.4)/.4,i=Math.floor(k2),p=Math.min(1,(k2-i)*1.6);o.sw=o.swm*(1-p);o.ra=(i%2?-1:1)*(-2.2+Math.pow(p,.5)*4)}
  q.save();q.translate(cx,cy);q.scale(sc*.9,sc*.9);hero(q,0,0,f,o);q.restore()}}
function openCmp(){$('learn').hidden=true;$('hcmp').hidden=false;cmpUI();cT0=performance.now();requestAnimationFrame(cmpAnim)}
$('lCmp').onclick=openCmp;$('cBack').onclick=()=>{$('hcmp').hidden=true;$('learn').hidden=false};
$('cw').onclick=e=>{const b=e.target.closest('button[data-c]');if(!b)return;if(b.dataset.c==='cA')CA=b.dataset.h;else CB=b.dataset.h;cmpUI();sfx('buy')};
$('lTut').onclick=()=>{$('learn').hidden=true;openHsel('tut')};
$('hgo').onclick=()=>{if($('hgo').disabled)return;$('hsel').hidden=true;P=null;if(hMode==='moba')newMoba();else if(hMode==='sand')newSand();else if(hMode==='tut')newTut();else newRun();start()};
menuHero();
$('sbtn').onclick=openShop;

const sbL=()=>{$('sbS').textContent='Stufe '+(G.stage+1);$('sbE').textContent=G.sEn?'Gegner: an':'Gegner: aus'};
$('sbB').onclick=()=>{if(mode==='play'&&!E.some(e=>e.k==='boss')){spawnBoss();say(bio().boss)}};
$('sbS').onclick=()=>{G.stage=(G.stage+1)%4;cache=null;sbL()};
$('sbG').onclick=()=>{G.gold+=1000;sfx('coin')};
$('sbE').onclick=()=>{G.sEn=!G.sEn;sbL()};
$('sbT').onclick=()=>{const m=$('sbP');m.hidden=!m.hidden;$('sbT').classList.toggle('on',!m.hidden);if(!m.hidden)$('sbHm').innerHTML=HID.map(k=>`<button data-h="${k}" style="background:${HCOL[k]}">${HEROES[k].name}</button>`).join('')};
$('sbHm').onclick=e=>{const b=e.target.closest('button[data-h]');if(!b||mode!=='play')return;spawnHero(b.dataset.h);sfx('door')};

/* ---------- НАСТРОЙКИ, РАСКЛАДКА ---------- */
let SET={joy:'float',lay:{}};try{const o=JSON.parse(localStorage.getItem('odg-set'));if(o&&typeof o==='object')SET={joy:o.joy==='fixed'?'fixed':'float',lay:o.lay&&typeof o.lay==='object'?o.lay:{}}}catch{}
const saveSet=()=>{try{localStorage.setItem('odg-set',JSON.stringify(SET))}catch{}};
const CT={joy:[112,'Joystick',v=>[84,v[1]-92]],atk:[92,'Angriff',v=>[v[0]-60,v[1]-66]],dash:[64,'Ausweichrolle',v=>[v[0]-150,v[1]-54]],sk:[62,'Fertigkeit Q',v=>[v[0]-196,v[1]-118]],sk2:[62,'Fertigkeit F',v=>[v[0]-188,v[1]-188]],sk3:[66,'Ultimate R',v=>[v[0]-252,v[1]-58]],a0:[56,'Gegenstand 1',v=>[v[0]-60,v[1]-152]],a1:[56,'Gegenstand 2',v=>[v[0]-128,v[1]-124]],a2:[56,'Gegenstand 3',v=>[v[0]-46,v[1]-216]],a3:[56,'Gegenstand 4',v=>[v[0]-116,v[1]-188]]};
function lay(k){const d=CT[k],l=SET.lay[k]||{},s=clamp(+l.s||1,.6,1.8),z=d[0]*s,p=l.x!=null?[l.x*vw,l.y*vh]:d[2]([vw,vh]);return{x:clamp(p[0],z/2,vw-z/2),y:clamp(p[1],z/2,vh-z/2),z,s}}
function place(root){for(const e of root.querySelectorAll('[data-k]')){const L=lay(e.dataset.k);Object.assign(e.style,{left:L.x+'px',top:L.y+'px',width:L.z+'px',height:L.z+'px'})}}
let setFrom='menu',esel='atk',drag=null;
function openSet(from){setFrom=from;$(from).hidden=true;$('set').hidden=false;setUI()}
function setUI(){for(const b of $('lpick').children)b.className=b.dataset.l===window.LANG?'on':'';for(const b of $('jpick').children)b.className=b.dataset.j===SET.joy?'on':'';$('vM').value=Math.round(VOL.m*100);$('vS').value=Math.round(VOL.s*100);$('vMt').textContent=VOL.m>0?Math.round(VOL.m*100)+'%':'aus';$('vSt').textContent=VOL.s>0?Math.round(VOL.s*100)+'%':'aus';
 $('jtxt').textContent=SET.joy==='fixed'?'Der Joystick bleibt an einer Stelle. Um zu laufen, berühre seinen Kreis.':'Der Joystick erscheint dort, wo du die linke Bildschirmhälfte berührst.'}
$('jpick').onclick=e=>{const b=e.target.closest('button');if(!b)return;SET.joy=b.dataset.j;saveSet();setUI()};
const setLang=e=>{const b=e.target.closest('button[data-l]');if(!b)return;if(b.dataset.l===window.LANG)return;try{localStorage.setItem('odg-lang',b.dataset.l)}catch{}location.reload()};$('lpick').onclick=setLang;$('mlang').onclick=setLang;for(const b of $('mlm').children)b.className=b.dataset.l===window.LANG?'on':'';{const cb=$('mlm').querySelector(`[data-l="${window.LANG}"] svg`);if(cb)$('mlcur').innerHTML=cb.outerHTML}$('mlcur').onclick=e=>{e.stopPropagation();$('mlm').hidden=!$('mlm').hidden};document.addEventListener('pointerdown',e=>{if(!e.target.closest('#mlang'))$('mlm').hidden=true});
$('vM').oninput=()=>{wake();VOL.m=$('vM').value/100;saveVol();setUI()};$('vS').oninput=()=>{wake();VOL.s=$('vS').value/100;saveVol();setUI()};$('vS').onchange=()=>sfx('coin');
$('sback').onclick=()=>{$('set').hidden=true;$(setFrom).hidden=false};
$('mopt').onclick=()=>openSet('modes');$('popt').onclick=()=>openSet('pause');
$('lay').onclick=()=>{$('set').hidden=true;$('edit').hidden=false;
 $('ef').innerHTML=Object.keys(CT).map(k=>`<div class="ctl ${k==='joy'?'k-joy':/^a\d/.test(k)?'k-a':/^sk/.test(k)?'k-sk':'k-'+k}" data-k="${k}">${k==='joy'?'<i></i>':k==='atk'?icon('clay'):k==='dash'?$('dash').firstElementChild.outerHTML:/^sk/.test(k)?sv(SK[HEROES[SELH].sk.find(q=>SK[q].slot===k)||'fury'].i):`<b>${+k[1]+1}</b>`}</div>`).join('');edUI()};
function edUI(){place($('ef'));for(const e of $('ef').children)e.classList.toggle('on',e.dataset.k===esel);$('en').textContent=CT[esel][1];$('ez').textContent=Math.round(lay(esel).s*100)+'%'}
const resize=d=>{const L=lay(esel);SET.lay[esel]={...(SET.lay[esel]||{}),s:Math.round(clamp(L.s+d,.6,1.8)*10)/10};edUI()};
const tapB=(id,f)=>{$(id).addEventListener('pointerdown',e=>{e.preventDefault();f()});$(id).addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})};tapB('em',()=>resize(-.1));tapB('eplus',()=>resize(.1));
tapB('er',()=>{SET.lay={};edUI()});
tapB('ed',()=>{drag=null;saveSet();$('edit').hidden=true;$('set').hidden=false;place($('hud'))});
$('ef').addEventListener('pointerdown',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.preventDefault();esel=t.dataset.k;const[ex,ey]=loc(e),L=lay(esel);drag={id:e.pointerId,ox:ex-L.x,oy:ey-L.y};$('ehint').hidden=true;try{t.setPointerCapture(e.pointerId)}catch{}edUI()});
$('ef').addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const[ex,ey]=loc(e);SET.lay[esel]={...(SET.lay[esel]||{}),x:clamp((ex-drag.ox)/vw,0,1),y:clamp((ey-drag.oy)/vh,0,1)};edUI()});
for(const t of['pointerup','pointercancel'])$('ef').addEventListener(t,()=>{drag=null});

/* ---------- УПРАВЛЕНИЕ ---------- */
const gm=$('game');
function joyAt(ex,ey){const j=In.joy,R=j.R;let dx=ex-j.x,dy=ey-j.y,d=hyp(dx,dy);if(d>R){if(!j.fix){j.x+=dx*(1-R/d);j.y+=dy*(1-R/d)}dx*=R/d;dy*=R/d}In.mx=dx/R;In.my=dy/R}
gm.addEventListener('pointerdown',e=>{if(mode!=='play')return;wake();if(e.target.closest('button'))return;const[ex,ey]=loc(e);if(G.moba&&P.dead){In.pan={id:e.pointerId,x:ex,y:ey};try{gm.setPointerCapture(e.pointerId)}catch{}return}if(e.pointerType==='mouse'){In.mouse={x:ex,y:ey,on:true};In.atk=true;return}touch=true;if(!In.joy){const J=lay('joy'),R=J.z/2;if(SET.joy==='fixed'){if(hyp(ex-J.x,ey-J.y)<R*1.7)In.joy={id:e.pointerId,x:J.x,y:J.y,R,fix:1}}else if(ex<vw*.55)In.joy={id:e.pointerId,x:ex,y:ey,R};if(!In.joy)return;In.mx=In.my=0;joyAt(ex,ey);try{gm.setPointerCapture(e.pointerId)}catch{}}});
gm.addEventListener('pointermove',e=>{const[ex,ey]=loc(e);if(In.pan&&In.pan.id===e.pointerId){SPX=clamp(SPX-(ex-In.pan.x)/sc,MC-MDI,MC+MDI);SPY=clamp(SPY-(ey-In.pan.y)/sc,MC-MDI,MC+MDI);In.pan.x=ex;In.pan.y=ey;return}if(e.pointerType==='mouse'){In.mouse={x:ex,y:ey,on:true};return}const j=In.joy;if(!j||j.id!==e.pointerId)return;joyAt(ex,ey)});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(In.pan&&In.pan.id===e.pointerId)In.pan=null;if(In.joy&&In.joy.id===e.pointerId){In.joy=null;In.mx=In.my=0}if(e.pointerType==='mouse'||e.pointerId===In.ap){In.atk=false;if(In.aj){In.aj=null;const k=$('atk').querySelector('.knob');if(k)k.style.transform=''}}});
$('atk').addEventListener('pointerdown',e=>{e.preventDefault();if(In.mouse)In.mouse.on=false;In.atk=true;In.ap=e.pointerId;if(G&&ranged()){const[x,y]=loc(e);In.aj={id:e.pointerId,x,y,dx:0,dy:0};try{$('atk').setPointerCapture(e.pointerId)}catch{}}});
$('atk').addEventListener('pointermove',e=>{const j=In.aj;if(!j||j.id!==e.pointerId)return;const[x,y]=loc(e);let dx=x-j.x,dy=y-j.y;const d=hyp(dx,dy),R=lay('atk').z*.42;if(d>R){dx*=R/d;dy*=R/d}j.dx=dx;j.dy=dy;const k=$('atk').querySelector('.knob');if(k)k.style.transform=`translate(${dx}px,${dy}px)`});
$('dash').addEventListener('pointerdown',e=>{e.preventDefault();dash()});
const K={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
const mv=()=>{const k=In.key;In.mx=(k.r?1:0)-(k.l?1:0);In.my=(k.d?1:0)-(k.u?1:0);if(In.mx&&In.my){In.mx*=.707;In.my*=.707}};
addEventListener('keydown',e=>{if(e.code==='Escape'){if(mode==='skill')closeSkills();else if(mode==='shop')closeShop();else if(mode==='play')pause();else if(mode==='pause')$('res').onclick();return}if(mode!=='play')return;if(K[e.code]){In.key[K[e.code]]=1;mv();e.preventDefault()}else if(e.code==='KeyJ'){if(In.mouse)In.mouse.on=false;In.atk=true}else if(e.code==='Space'){e.preventDefault();if(!e.repeat)dash()}else if(/^Digit[1-4]$/.test(e.code)&&!e.repeat)use(acts()[+e.code[5]-1]);else if(!e.repeat&&{KeyQ:1,KeyF:1,KeyR:1}[e.code])useSk(slotSk({KeyQ:'sk',KeyF:'sk2',KeyR:'sk3'}[e.code]));else if(e.code==='KeyK'){In.key={};openSkills()}else if(e.code==='KeyE'){In.key={};openShop()}});
addEventListener('keyup',e=>{if(K[e.code]){In.key[K[e.code]]=0;if(mode==='play')mv()}else if(e.code==='KeyJ')In.atk=false});
addEventListener('blur',()=>{In.key={};In.atk=false;In.mx=In.my=0;In.joy=null});document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('resize',size);addEventListener('orientationchange',()=>setTimeout(size,300));setTimeout(size,600);
let last=0,slow=0,wflash=0,omd=0;
function loop(t){requestAnimationFrame(loop);if(sim)return;let dt=last?Math.min((t-last)/1000,.05):0;last=t;if(NET.on&&G&&G.coop){netLoop(dt);fade=Math.max(0,fade-dt*3.5);shake=Math.max(0,shake-dt*32);const q=Math.exp(-13*dt);kick[0]*=q;kick[1]*=q;zoom*=Math.exp(-11*dt);stop=0;slow=0;if(mode==='play')hud()}else if(mode==='play'){if(G.vic&&!G.vic.done){vicT(dt);dt*=.3}if(slow>0){slow-=dt;zoom=Math.max(zoom,.15*Math.min(1,slow/.5));dt*=slow>.5?.18:.18+.82*(1-Math.max(0,slow)/.5)}if(stop>0)stop-=dt;else if(dt>0){const n=dt>.025?2:1;for(let i=0;i<n&&mode==='play';i++)step(dt/n)}fade=Math.max(0,fade-dt*3.5);shake=Math.max(0,shake-dt*32);const q=Math.exp(-13*dt);kick[0]*=q;kick[1]*=q;zoom*=Math.exp(-11*dt);hud()}if(mode!=='menu'&&mode!=='shop'&&mode!=='pause'&&G)draw()}
size();menu();requestAnimationFrame(loop);document.fonts?.ready.then(()=>{if(mode==='menu')drawScene()});
