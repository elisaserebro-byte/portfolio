/* Переключатель RU / EN. Подключается последним (после lang_texts.js): <script src="lang.js"></script>
   Что не найдено в словаре D, остаётся по-русски — добавляйте строки «русский»:"English". */
(function(){
var D={
/* интерфейс */
"Елизавета Серебрякова":"Elizaveta Serebryakova","сценограф":"set designer","медиахудожник":"media artist","художник-технолог сцены":"stage technologist",
"Москва — Санкт-Петербург":"Moscow — Saint Petersburg","Назад":"Back","Дальше":"Next","следующая работа":"next work","подробнее":"more","видео":"video",
"Образование":"Education","Опыт":"Experience","Лаборатории":"Labs","Навыки":"Skills","работа в разработке — страница наполнится, как только спектакль поставят.":"work in progress — the page will be filled in once the production opens.",
/* разделы */
"Постановки":"Productions","Выставки":"Exhibitions","Опыт и навыки":"Experience & skills",
"Спектакли, над которыми я работала: технологическая разработка декораций, документация для цехов, свет.":"Productions I have worked on: technological development of scenery, documentation for workshops, lighting.",
"Робототехника, кинетика, иммерсивные и digital-проекты на стыке сцены и технологий.":"Robotics, kinetics, immersive and digital projects at the intersection of stage and technology.",
"Где показывались макеты и инсталляции.":"Where models and installations have been shown.",
"Сценограф, медиахудожник и художник-технолог сцены.":"Set designer, media artist and stage technologist.",
"Художник по свету":"Lighting designer","«Точка притяжения»":"“Point of Attraction”","Спектакль-прогулка «Глаз/с леса»":"Walking performance “Eye/Wood of the Forest”","спектакль-прогулка":"walking performance",
"генеративный инструмент":"generative tool","Голова Unitree G1":"Unitree G1 head",
/* работы */
"Повод остаться":"A Reason to Stay","Чайка":"The Seagull","Гори, гори, моя звезда":"Burn, Burn, My Star","Преступление и наказание 1994":"Crime and Punishment 1994",
"Новая оптимистическая":"The New Optimistic","Москва, я люблю тебя":"Moscow, I Love You","Вишнёвый сад":"The Cherry Orchard","Ветер никогда не ошибается":"The Wind Is Never Wrong",
"Точка притяжения":"Point of Attraction","Глаз/с леса":"Eye of the Forest","Голова unitree g1":"Unitree G1 head","Сон гулливера":"Gulliver’s Dream","норма":"Norma","зал рамт 1:50":"RAMT auditorium 1:50",
"театр на малой бронной":"Malaya Bronnaya Theatre","театр на малой бронной, сцена мельникова":"Malaya Bronnaya Theatre, Melnikov Stage","театр им. гоголя":"Gogol Theatre",
"летняя школа СТД РФ":"STD RF summer school","XVI международная летняя театральная школа СТД РФ":"16th International Summer Theatre School of the STD RF","в разработке":"in development",
"спектакль в репертуаре":"in repertoire","резиденция БДТ × МФТИ":"BDT × MIPT residency","премьера — 2027":"premiere — 2027","премьера — октябрь 2027":"premiere — October 2027",
"показ — 20 февраля 2027":"showing — 20 February 2027","показ — февраль 2027":"showing — February 2027","ведогонь-театр, зеленоград":"Vedogon Theatre, Zelenograd","ведогонь-театр, Зеленоград":"Vedogon Theatre, Zelenograd",
"показ в сколково":"shown at Skolkovo","декабрь 2026":"December 2026","победитель конкурса digital-step.art":"winner of the digital-step.art competition","финал конкурса «театр+наука»":"finalist, “Theatre+Science” competition",
"лес Комарово":"Komarovo forest","видео":"video","преддипломная практика":"pre-diploma internship","кинетический макет":"kinetic model","диплом Школы-студии МХАТ":"diploma, Moscow Art Theatre School",
"сейчас — на выставке ВЫПУСК26, арт-паркинг «Зарядье»":"now on view at VYPUSK26, Zaryadye Art Parking","макет к опере":"opera model","digital-работа с алёной васильевой":"digital work with Alyona Vasilyeva",
"визуализация сцены":"scene visualization","диэлектрофорез":"dielectrophoresis","центрифугирование":"centrifugation","лазерный скан":"laser scan","исчезновение частиц":"disappearing particles",
"оптические артефакты маршрута":"optical artefacts of the route","unprocessed":"unprocessed","3D-моделирование и печать":"3D modelling and printing","PLA, FDM-печать":"PLA, FDM printing","голова для гуманоидного робота":"head for a humanoid robot",
/* выставки */
"сейчас":"now","постоянно":"permanent","ВЫПУСК26 — «Сон Гулливера»":"VYPUSK26 — “Gulliver’s Dream”","арт-паркинг «Зарядье», Москва":"Zaryadye Art Parking, Moscow",
"Механика сценического пространства — технический директор выставки":"Mechanics of Stage Space — technical director of the exhibition","Механика сценического пространства":"Mechanics of Stage Space",
"фойе РАМТ, Москва":"RAMT foyer, Moscow","Макет зрительного зала РАМТ 1:50":"RAMT auditorium model 1:50","касса РАМТ, Москва":"RAMT box office, Moscow",
"Забыть — значит быть — инсталляция «Синдром потери кота»":"To Forget Is To Be — installation “Lost Cat Syndrome”","Забыть — значит быть — «Синдром потери кота»":"To Forget Is To Be — “Lost Cat Syndrome”","ЦТИ «Фабрика», Москва":"Fabrika CTI, Moscow",
"Театр. Искусство. Наука":"Theatre. Art. Science","Театр + наука":"theatre + science","резидент":"resident","на выставке":"on view",
/* подписи фактов */
"роль":"role","режиссёр":"director","художник":"designer","свет":"lighting","анимация":"animation","фото":"photo","площадки":"venues","площадка":"venue","программы":"software","программа":"programme","материалы":"materials",
"технологии":"techniques","итог":"outcome","жанр":"genre","статус":"status","место":"venue","срок":"dates","участие":"participation","курс":"course","предмет":"subject","руководитель":"supervisor","консультанты":"advisors",
"выставки":"exhibitions","автор пьесы":"playwright","режиссёр и композитор":"director and composer","визуализация":"visualization","команда":"team","команда «Лес»":"“Forest” team","наука на сцене":"science on stage",
"художник по декорациям и костюмам":"set and costume designer","художник по декорациям":"set designer","художник-постановщик":"production designer","автор и режиссёр":"author and director",
"режиссёр и автор инсценировки":"director and adapter","консультант по театру теней":"shadow theatre consultant",
/* значения */
"разработка и изготовление":"design and fabrication","полный цикл разработки и изготовления":"full cycle of design and fabrication","3D-моделирование, печать":"3D modelling, printing","технический директор выставки":"technical director of the exhibition",
"художник-сценограф":"set designer","художник-постановщик «Глаз/с леса»":"production designer of “Eye/Wood of the Forest”","художник по свету":"lighting designer",
"диплом Союза театральных деятелей России":"diploma of the Union of Theatre Workers of Russia","2 курс, Школа-студия МХАТ":"2nd year, Moscow Art Theatre School","макетирование":"model making",
"Елизавета Елгаева — биолог · Виктория Мария Азарова — биолог · Тимофей Соколовский — физик · Александр Гошуков — режиссёр · Елизавета Серебрякова — художник-постановщик":"Elizaveta Elgaeva — biologist · Viktoria Maria Azarova — biologist · Timofey Sokolovsky — physicist · Alexander Goshukov — director · Elizaveta Serebryakova — production designer",
"театр. искусство. наука — резидент, художник-постановщик «глаз/с леса»":"theatre. art. science — resident, production designer of “Eye/Wood of the Forest”","театр + наука — финалист, художник-сценограф":"theatre + science — finalist, set designer",
"финалист лаборатории":"lab finalist","резидент · БДТ × МФТИ · 2026":"resident · BDT × MIPT · 2026",
/* CV */
"2026 — сейчас":"2026 — present","2025 — сейчас":"2025 — present","Магистратура":"Master’s programme","ИТМО, Санкт-Петербург":"ITMO University, Saint Petersburg","Бакалавриат":"Bachelor’s programme","«Художник-технолог сцены»":"“Stage technologist”",
"Школа-студия МХАТ, Москва":"Moscow Art Theatre School, Moscow","Kafedra, школа дизайна и мультимедиа":"Kafedra, school of design and multimedia","грант Dreamlaser":"Dreamlaser grant",
"интенсив «от идеи до концепции мультимедийной инсталляции»":"intensive “from idea to multimedia installation concept”","Художник-технолог":"Technologist","Заместитель технического директора":"Deputy technical director",
"Театрально-производственные мастерские «Сценографика»":"“Scenographika” theatre production workshops","Театральное агентство Entracte":"Entracte theatre agency","Преддипломная практика":"Pre-diploma internship","Театр на Малой Бронной":"Malaya Bronnaya Theatre",
"Ведение проектной документации для театральных производств, координация постановочных цехов и технологическая разработка художественных решений для декораций.":"Project documentation for theatre productions, coordination of production workshops and technological development of design solutions for scenery.",
"Технологическая разработка декораций, планирование и координация производства, документация и коммуникация с постановочными цехами.":"Technological development of scenery, production planning and coordination, documentation and communication with workshops.",
"Разработка головы для гуманоидного робота Unitree G1. Программирование UR-роботов и работа с промышленными манипуляторами KUKA.":"Development of a head for the Unitree G1 humanoid robot. Programming UR robots and working with KUKA industrial manipulators.",
"Документация и сборка макетов, монтаж выставки «Механика сценического пространства» в фойе РАМТ, подготовка спектаклей к гастролям.":"Documentation and assembly of models, installation of the “Mechanics of Stage Space” exhibition in the RAMT foyer, preparing productions for touring.",
"Сценография и свет":"Scenography and lighting","работа со светом, световые решения и партитуры":"working with light, lighting solutions and scores","Технологическая разработка":"Technological development","декорации и механизмы, AutoCAD, SolidWorks, расчёты":"scenery and mechanisms, AutoCAD, SolidWorks, calculations",
"Макеты и 3D-печать":"Models and 3D printing","полный цикл: FDM-печать, доработка, покраска":"full cycle: FDM printing, finishing, painting","Кинетика и робототехника":"Kinetics and robotics","сервоприводы, Arduino, механизмы":"servos, Arduino, mechanisms",
"Медиа":"Media","3D-визуализация":"3D visualization","Рабочая документация":"Working documentation","чертежи для постановочных цехов, спецификации":"drawings for production workshops, specifications","Art & Science":"Art & Science","нейросети, цифровые инструменты, исследование":"neural networks, digital tools, research",
/* ссылки */
"анонс":"announcement","анонс в телеграме":"announcement on Telegram","подробнее о проекте":"project details","кейс-чемпионат":"case championship","видео работы макета — яндекс.диск":"video of the model — Yandex Disk",
/* Life Studio */
"Пуск":"Start","Пауза":"Pause","Шаг":"Step","Очистить":"Clear","Звук: вкл":"Sound: on","Звук: выкл":"Sound: off","Поколение":"Generation","· Сейчас на поле":"· Now on the field","Скорость":"Speed","Случайное поле":"Random field","Рисовать":"Draw",
"Число живых клеток (1–1024)":"Number of live cells (1–1024)","Фигуры: выбери и нажми на поле":"Figures: pick one and click the field","Загрузить поле":"Load field","Загрузить на поле":"Load onto field","Статистика смертности (ВОЗ, 2000–2023)":"Mortality statistics (WHO, 2000–2023)",
"Ввести конфигурацию (O и точки или RLE)":"Enter a pattern (O and dots, or RLE)","оба пола":"both sexes","мужчины":"men","женщины":"women","уровень":"level","изменение за год":"change per year","надрыв N":"rupture N",
"Столбец — возрастная группа, высота — коэффициент смертности.":"Column = age group, height = mortality rate.","Одно правило: B3 / S23":"One rule: B3 / S23","Рождение":"Birth","Выживание":"Survival","Одиночество":"Loneliness","Перенаселение":"Overcrowding",
"Мёртвая клетка ровно с тремя живыми соседями оживает.":"A dead cell with exactly three live neighbours comes alive.","Живая клетка с двумя или тремя соседями остаётся живой.":"A live cell with two or three neighbours stays alive.","Меньше двух соседей: клетка умирает.":"Fewer than two neighbours: the cell dies.","Больше трёх соседей: клетка умирает.":"More than three neighbours: the cell dies.",
"Джон Конвей, 1970 · популяризовано Мартином Гарднером, Scientific American · все клетки обновляются одновременно":"John Conway, 1970 · popularised by Martin Gardner, Scientific American · all cells update at once",
"life studio · игра «жизнь» в браузере · рисуйте клетки и запускайте эволюцию — рождения звучат":"life studio · the Game of Life in the browser · draw cells and start the evolution — births make sound",
"Звучание":"Sound","Простые звуки рождения":"Simple birth sounds","Автопартитура":"Auto-score","бас и фон":"bass and pad","сканер":"scanner","Глайдер":"Glider","Улей":"Beehive","Буханка":"Loaf","Лодка":"Boat","Ванна":"Tub","Пруд":"Pond","Кораблик":"Ship","Поглотитель":"Eater","Жаба":"Toad","Маяк":"Beacon","Пульсар":"Pulsar"
};
D["Театр. Искусство. Наука — резидент, художник-постановщик «Глаз/с леса»"]="Theatre. Art. Science residency · stage director of «Eye of the Forest»";D["Театр + Наука — финалист лаборатории, художник-сценограф"]="Theatre + Science — laboratory finalist, scenographer";D["«От идеи до концепции мультимедийной инсталляций», интенсив"]="«From Idea to Concept of Multimedia Installations», intensive";D["Опыт"]="Experience";D["Лаборатории"]="Laboratories";D["Образование"]="Education";D["Навыки"]="Skills";var PEOPLE=/^(режиссёр|художник|свет|анимация|фото|автор пьесы|режиссёр и композитор|художник по декорациям( и костюмам)?|художник-постановщик|автор и режиссёр|режиссёр и автор инсценировки|консультант по театру теней|консультанты|визуализация|руководитель)$/;
var P=(typeof LANG_P!=="undefined")?LANG_P:{};if(typeof LANG_E!=="undefined")for(var e in LANG_E)D[e]=LANG_E[e];
var DL={};for(var k in D)DL[k.toLowerCase()]=D[k];
var A="абвгдеёжзийклмнопрстуфхцчшщъыьэюя",Z=["a","b","v","g","d","e","yo","zh","z","i","y","k","l","m","n","o","p","r","s","t","u","f","kh","ts","ch","sh","shch","","y","","e","yu","ya"];
function tl(s){return s.replace(/ий(?![А-Яа-яЁё])/g,"y").replace(/ый(?![А-Яа-яЁё])/g,"y").replace(/[А-Яа-яЁё]/g,function(c){var l=c.toLowerCase(),r=Z[A.indexOf(l)];return c==l?r:r.charAt(0).toUpperCase()+r.slice(1)})}
function T(s){var m=s.match(/^← назад · (.+)$/);if(m)return"← back · "+T(m[1]);
 var a="",q=s.match(/^(.*?)(\s*[→↗])$/);if(q){s=q[1];a=q[2]}
 var r=D[s];if(r===undefined)r=DL[s.toLowerCase()];
 if(r===undefined)for(var p in P)if(s.indexOf(p)===0){r=P[p];break}
 if(r===undefined)r=s.indexOf(" · ")>0?s.split(" · ").map(T).join(" · "):s;
 return r+a}
if(typeof module!=="undefined"){module.exports={T:T,tl:tl};}
if(typeof document==="undefined")return;

var orig=new WeakMap(),lang="ru",btn;
try{lang=localStorage.getItem("lang")||"ru"}catch(e){}
function conv(n){var v=n.nodeValue,m=v.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2]||!/[А-Яа-яЁё]/.test(m[2]))return;
 var p=n.parentNode,o=m[2],r=T(o);
 if(p&&p.tagName==="DD"){var dt=p.previousElementSibling,lb=dt?(orig.get(dt.firstChild)||dt.textContent).trim():"";if(PEOPLE.test(lb)&&r===o)r=tl(o)}
;
 if(r!==o){orig.set(n,v);n.nodeValue=m[1]+r+m[3]}}
function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())if(!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName))L.push(n);L.forEach(function(x){if(!orig.has(x))conv(x)})}
function restore(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;while(n=w.nextNode())if(orig.has(n)){n.nodeValue=orig.get(n);orig.delete(n)}}
var busy=false,mo=new MutationObserver(function(){if(lang!=="en"||busy)return;busy=true;walk(document.body);busy=false});
function apply(){document.documentElement.lang=lang;btn.textContent=lang==="en"?"RU":"EN";btn.setAttribute("aria-label",lang==="en"?"Перейти на русский":"Switch to English");
 if(lang==="en"){walk(document.body);document.title="Elizaveta Serebryakova — set designer, media artist, stage technologist"}
 else{restore();document.title="Елизавета Серебрякова — сценограф, медиахудожник, художник-технолог сцены"}}
var st=document.createElement("style");st.textContent=".lang{font:500 12px/1 var(--sans);color:var(--dim);border:1px solid var(--line);border-radius:99px;padding:7px 13px;align-self:flex-start}.lang:hover{border-color:var(--acc);color:var(--acc)}";document.head.appendChild(st);
btn=document.createElement("button");btn.className="lang";btn.type="button";
btn.onclick=function(){lang=lang==="en"?"ru":"en";try{localStorage.setItem("lang",lang)}catch(e){}location.reload()};
var top=document.querySelector(".top");top.insertBefore(btn,top.lastElementChild);
mo.observe(document.body,{childList:true,subtree:true});
apply();
})();
