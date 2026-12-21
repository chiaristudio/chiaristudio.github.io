(() => {
  'use strict';
  const choices = [
    {code:'it', name:'Italiano', short:'IT'},
    {code:'en', name:'English', short:'EN'},
    {code:'es', name:'Español', short:'ES'}
  ];
  const entries = [
["MONSTER è un progetto di CGI advertising dedicato alla comunicazione di prodotto attraverso animazione 3D, simulazione dei fluidi e rendering. Il progetto esplora il rapporto tra movimento, materia e identità visiva.","MONSTER is a CGI advertising project focused on product communication through 3D animation, fluid simulation and rendering. The project explores the relationship between motion, material and visual identity.","MONSTER es un proyecto de publicidad CGI centrado en la comunicación de producto mediante animación 3D, simulación de fluidos y renderizado. El proyecto explora la relación entre movimiento, materia e identidad visual."],
  [
    "Studentessa in Progettazione Artistica per l’Impresa presso l’Accademia Albertina di Belle Arti di Torino, con focus su Generative AI, CGI e 3D, Art Direction, visual communication e advertising. Integro strumenti di intelligenza artificiale e workflow digitali nel processo creativo, dalla ricerca e sviluppo del concept alla produzione visiva.",
    "I am an Artistic Design for Business student at the Accademia Albertina di Belle Arti in Turin, focusing on generative AI, CGI and 3D, art direction, visual communication and advertising. I integrate AI tools and digital workflows into my creative process, from research and concept development to visual production.",
    "Estudiante de Diseño Artístico para la Empresa en la Accademia Albertina di Belle Arti de Turín, con especial interés en la IA generativa, CGI y 3D, dirección de arte, comunicación visual y publicidad. Integro herramientas de inteligencia artificial y flujos de trabajo digitales en el proceso creativo, desde la investigación y el desarrollo del concepto hasta la producción visual."
  ],
  [
    "Formazione",
    "Education",
    "Formación"
  ],
  [
    "2024 — IN CORSO",
    "2024 — PRESENT",
    "2024 — EN CURSO"
  ],
  [
    "Accademia Albertina di Belle Arti — Torino",
    "Accademia Albertina di Belle Arti — Turin",
    "Accademia Albertina di Belle Arti — Turín"
  ],
  [
    "Progettazione Artistica per l’Impresa",
    "Artistic Design for Business",
    "Diseño Artístico para la Empresa"
  ],
  [
    "Università di Málaga — Spagna",
    "University of Málaga — Spain",
    "Universidad de Málaga — España"
  ],
  [
    "Competenze",
    "Skills",
    "Competencias"
  ],
  [
    "Interessi professionali",
    "Professional Interests",
    "Intereses profesionales"
  ],
  [
    "Ambiti in cui desidero sviluppare il mio percorso professionale.",
    "Areas in which I would like to develop my professional career.",
    "Ámbitos en los que deseo desarrollar mi trayectoria profesional."
  ],
  [
    "Lingue",
    "Languages",
    "Idiomas"
  ],
  [
    "Italiano",
    "Italian",
    "Italiano"
  ],
  [
    "Spagnolo",
    "Spanish",
    "Español"
  ],
  [
    "Inglese",
    "English",
    "Inglés"
  ],
  [
    "· Madrelingua",
    "· Native speaker",
    "· Lengua materna"
  ],
  [
    "Italiano · Madrelingua",
    "Italian · Native speaker",
    "Italiano · Lengua materna"
  ],
  [
    "Spagnolo · C1",
    "Spanish · C1",
    "Español · C1"
  ],
  [
    "Inglese · B2",
    "English · B2",
    "Inglés · B2"
  ],
  [
    "EMAIL PERSONALE",
    "PERSONAL EMAIL",
    "CORREO PERSONAL"
  ],
  [
    "EMAIL STUDENTE",
    "STUDENT EMAIL",
    "CORREO ACADÉMICO"
  ],
  [
    "CELL.",
    "PHONE",
    "MÓVIL"
  ],
  [
    "MAGMA è una collezione di tre coffee table in Glebanite e acciaio, ispirata alle forme e alla materia vulcanica. Ho sviluppato il progetto dal concept al risultato finale, occupandomi di design, forme, proporzioni e palette cromatica. La parte tecnica è stata sviluppata in AutoCAD, mentre in Blender ho realizzato modellazione 3D, materiali, texture, shading, illuminazione, ambienti e rendering, curando anche art direction e impaginazione.",
    "MAGMA is a collection of three Glebanite and steel coffee tables inspired by volcanic forms and materials. I developed the project from the initial concept to the final outcome, working on design, shapes, proportions and the colour palette. I developed the technical drawings in AutoCAD and used Blender for 3D modelling, materials, texturing, shading, lighting, environments and rendering, as well as overseeing art direction and layout.",
    "MAGMA es una colección de tres mesas de centro de Glebanite y acero, inspirada en las formas y la materia volcánica. Desarrollé el proyecto desde el concepto hasta el resultado final, trabajando en el diseño, las formas, las proporciones y la paleta cromática. Realicé el desarrollo técnico en AutoCAD y utilicé Blender para el modelado 3D, los materiales, las texturas, el shading, la iluminación, los entornos y el renderizado, además de encargarme de la dirección de arte y la maquetación."
  ],
  [
    "ÜBERALL è un progetto di brand identity per un concept di abbigliamento tecnico orientato alla sostenibilità. Il progetto comprende concept, target e posizionamento, oltre allo sviluppo di logotipo, simbolo, tipografia, palette cromatica e linguaggio visivo. L'identità è stata applicata a mockup, comunicazione social, campagne ADV, slogan e progettazione web, utilizzando Adobe Illustrator, Photoshop, InDesign e Figma per costruire un sistema visivo coerente su diversi media.",
    "ÜBERALL is a brand identity project for a sustainability-focused technical apparel concept. It covers the concept, target audience and positioning, as well as logo, symbol, typography, colour palette and visual language development. The identity was applied to mockups, social media communication, advertising campaigns, slogans and web design. I used Adobe Illustrator, Photoshop, InDesign and Figma to build a consistent visual system across different media.",
    "ÜBERALL es un proyecto de identidad de marca para un concepto de ropa técnica orientado a la sostenibilidad. Incluye el concepto, el público objetivo y el posicionamiento, así como el desarrollo del logotipo, símbolo, tipografía, paleta cromática y lenguaje visual. La identidad se aplicó a mockups, comunicación en redes sociales, campañas publicitarias, eslóganes y diseño web, utilizando Adobe Illustrator, Photoshop, InDesign y Figma para construir un sistema visual coherente en distintos medios."
  ],
  [
    "HORA è un calendario perpetuo sviluppato come progetto di gruppo, con l'obiettivo di creare un oggetto compatto, funzionale e facilmente trasportabile. Il processo ha incluso ricerca, schizzi, studio di forme, materiali e ingranaggi, sviluppo tecnico e 3D, identità visiva e prototipazione, dal modello in carta fino alla stampa 3D. Ho partecipato all'intero processo progettuale e alle decisioni condivise del gruppo, occupandomi in particolare di schizzi e sviluppo formale, modellazione 3D e rendering finali.",
    "HORA is a perpetual calendar developed as a team project to create a compact, functional and portable object. The process included research, sketches, studies of forms, materials and gears, technical and 3D development, visual identity and prototyping, from paper models to 3D printing. I contributed to the entire design process and shared team decisions, focusing particularly on sketching, form development, 3D modelling and final renders.",
    "HORA es un calendario perpetuo desarrollado como proyecto de grupo con el objetivo de crear un objeto compacto, funcional y fácil de transportar. El proceso incluyó investigación, bocetos, estudio de formas, materiales y engranajes, desarrollo técnico y 3D, identidad visual y prototipado, desde la maqueta de papel hasta la impresión 3D. Participé en todo el proceso de diseño y en las decisiones compartidas del equipo, especialmente en los bocetos, el desarrollo formal, el modelado 3D y los renders finales."
  ],
  [
    "Progetto personale di ritratto 3D realizzato interamente da zero. Ho sviluppato modellazione e topologia del volto, texture, materiali e shading, oltre a capelli, sopracciglia, ciglia e peluria attraverso sistemi particellari. Ho curato autonomamente l'intero workflow, dalla modellazione e dal look development fino all'illuminazione e al rendering finale.",
    "A personal 3D portrait project created entirely from scratch. I developed the facial modelling and topology, textures, materials and shading, as well as hair, eyebrows, eyelashes and fine facial hair using particle systems. I managed the entire workflow independently, from modelling and look development to lighting and final rendering.",
    "Proyecto personal de retrato 3D realizado íntegramente desde cero. Desarrollé el modelado y la topología del rostro, texturas, materiales y shading, además del cabello, las cejas, las pestañas y el vello mediante sistemas de partículas. Gestioné de forma autónoma todo el flujo de trabajo, desde el modelado y el look development hasta la iluminación y el renderizado final."
  ],
  [
    "Environment 3D ispirato agli interni mediterranei e alle loro atmosfere calde, luminose e materiche. Ho costruito l'intera scena da zero, modellando spazio, elementi architettonici, arredi e singoli oggetti. Ho inoltre realizzato texture, materiali e shading, curando illuminazione, composizione e rendering finale.",
    "A 3D environment inspired by Mediterranean interiors and their warm, luminous and tactile atmosphere. I built the entire scene from scratch, modelling the space, architectural elements, furniture and individual objects. I also created textures, materials and shading, and handled lighting, composition and final rendering.",
    "Entorno 3D inspirado en los interiores mediterráneos y en sus atmósferas cálidas, luminosas y matéricas. Construí toda la escena desde cero, modelando el espacio, los elementos arquitectónicos, el mobiliario y los objetos individuales. También realicé las texturas, los materiales y el shading, cuidando la iluminación, la composición y el renderizado final."
  ],
  [
    "Esperimento audiovisivo interattivo sviluppato in TouchDesigner per esplorare la relazione tra corpo, immagine e suono. Ho costruito un sistema node-based in cui differenti movimenti e posizioni del corpo modificano in tempo reale gli effetti visivi e la componente sonora, creando un'interazione diretta tra gesto e ambiente audiovisivo.",
    "An interactive audiovisual experiment developed in TouchDesigner to explore the relationship between the body, imagery and sound. I built a node-based system in which different body movements and positions modify visual effects and audio in real time, creating direct interaction between gesture and the audiovisual environment.",
    "Experimento audiovisual interactivo desarrollado en TouchDesigner para explorar la relación entre el cuerpo, la imagen y el sonido. Construí un sistema basado en nodos en el que distintos movimientos y posiciones corporales modifican en tiempo real los efectos visuales y el componente sonoro, creando una interacción directa entre el gesto y el entorno audiovisual."
  ],
  [
    "Progetto audiovisivo costruito attraverso registrazioni originali di immagini e suoni naturali, tra cui interazioni con vegetazione e suoni ambientali, successivamente combinati nel sound design. Ho montato ed elaborato il materiale in DaVinci Resolve e sviluppato in TouchDesigner un sistema node-based di riquadri ed effetti visivi sincronizzati e reattivi al suono.",
    "An audiovisual project built from original recordings of natural imagery and sounds, including interactions with vegetation and ambient sounds, later combined through sound design. I edited and processed the material in DaVinci Resolve and developed a node-based system of sound-reactive, synchronised frames and visual effects in TouchDesigner.",
    "Proyecto audiovisual creado a partir de grabaciones originales de imágenes y sonidos naturales, incluidas interacciones con la vegetación y sonidos ambientales, combinados posteriormente mediante el diseño sonoro. Edité y procesé el material en DaVinci Resolve y desarrollé en TouchDesigner un sistema basado en nodos de recuadros y efectos visuales sincronizados y reactivos al sonido."
  ],
  [
    "Composizione audiovisiva audio-reattiva, realizzata in TouchDesigner.",
    "Audio-reactive audiovisual composition created in TouchDesigner.",
    "Composición audiovisual reactiva al sonido, realizada en TouchDesigner."
  ],
  [
    "DRIFT IMPULSE è un esperimento audiovisivo che esplora la relazione tra suono, movimento e immagini generative. Gli impulsi ritmici guidano un sistema visivo monocromatico in continua evoluzione, combinando movimento procedurale, texture granulari e grafica di tracking dinamica.",
    "DRIFT IMPULSE is an audiovisual experiment exploring the relationship between sound, movement and generative imagery. Rhythmic impulses drive an evolving monochromatic visual system, combining procedural motion, granular textures and dynamic tracking graphics.",
    "DRIFT IMPULSE es un experimento audiovisual que explora la relación entre sonido, movimiento e imágenes generativas. Los impulsos rítmicos impulsan un sistema visual monocromático en constante evolución, combinando movimiento procedural, texturas granulares y gráficos dinámicos de seguimiento."
  ],
  [
    "Analisi audio, animazione procedurale, feedback temporale, compositing in tempo reale ed elementi HUD sincronizzati.",
    "Audio analysis, procedural animation, temporal feedback, real-time compositing and synchronised HUD elements.",
    "Análisis de audio, animación procedural, retroalimentación temporal, composición en tiempo real y elementos HUD sincronizados."
  ],
  [
    "Composizione audiovisiva in loop: una griglia dinamica, superfici in vetro e transizioni ritmiche tra scenari biomorfici.",
    "Looping audiovisual composition: a dynamic grid, glass surfaces and rhythmic transitions between biomorphic environments.",
    "Composición audiovisual en bucle: una cuadrícula dinámica, superficies de vidrio y transiciones rítmicas entre escenarios biomórficos."
  ],
  [
    "TR-3 esplora la relazione tra immagini CGI organiche, griglie modulari e ritmo audiovisivo. Un pannello traslucido dall'effetto vetro si muove nella composizione, generando transizioni visive, impulsi e cambi di prospettiva.",
    "TR-3 explores the relationship between organic CGI imagery, modular grids and audiovisual rhythm. A translucent glass-like panel moves through the composition, generating visual transitions, pulses and changes of perspective.",
    "TR-3 explora la relación entre imágenes CGI orgánicas, cuadrículas modulares y ritmo audiovisual. Un panel translúcido con efecto de vidrio se mueve por la composición, generando transiciones visuales, pulsos y cambios de perspectiva."
  ],
  [
    "Compositing digitale, sistemi di griglie animate, effetti vetro, transizioni tra immagini, sincronizzazione sonora e progettazione del loop continuo.",
    "Digital compositing, animated grid systems, glass effects, image transitions, sound synchronisation and continuous loop design.",
    "Composición digital, sistemas de cuadrículas animadas, efectos de vidrio, transiciones de imágenes, sincronización sonora y diseño de bucle continuo."
  ],
  [
    "Il browser non supporta questo formato video.",
    "Your browser does not support this video format.",
    "El navegador no admite este formato de vídeo."
  ],
  [
    "Apri il video con audio",
    "Open video with sound",
    "Abrir el vídeo con sonido"
  ],
  [
    "Apri menu",
    "Open menu",
    "Abrir menú"
  ],
  [
    "Chiudi menu",
    "Close menu",
    "Cerrar menú"
  ],
  [
    "Caricamento modello 3D...",
    "Loading 3D model...",
    "Cargando modelo 3D..."
  ],
  [
    "Modello 3D non disponibile",
    "3D model unavailable",
    "Modelo 3D no disponible"
  ]
];
  const normal = s => String(s ?? '').normalize('NFC').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim();
  const dictionary = new Map();
  entries.forEach(row => row.forEach(value => dictionary.set(normal(value),row)));
  const lookup = s => dictionary.get(normal(s));
  const html = document.documentElement;
  let lang = 'it';
  try {
    const saved = localStorage.getItem('portfolio-language');
    if(choices.some(c=>c.code===saved)) lang=saved;
  } catch {}
  const index = () => choices.findIndex(c=>c.code===lang);

  // Match complete text first, without changing project artwork or technical titles.
  const excluded = el => !el || el.closest('script,style,noscript,svg,canvas,#rayx-stage,.portfolio-language');
  const bound = [];
  const setters = [];
  const candidates = Array.from(document.querySelectorAll('p,h1,h2,h3,h4,h5,h6,dt,dd,li,span,a,button,label,small,strong,em,div,figcaption,summary')).reverse();
  for(const el of candidates){
    if(excluded(el)||bound.some(child=>el.contains(child))) continue;
    const original = el.textContent;
    const record = lookup(original);
    if(!record)continue;
    const markup = el.innerHTML;
    bound.push(el);
    setters.push(()=>{
      const value=record[index()];
      if(normal(el.textContent)===normal(value))return;
      if(normal(value)===normal(original))el.innerHTML=markup;
      else el.textContent=value;
    });
  }
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
    const el=node.parentElement;
    if(excluded(el)||bound.some(parent=>parent.contains(node)))continue;
    const record=lookup(node.nodeValue);
    if(!record)continue;
    const target=node;
    const left=target.nodeValue.match(/^\s*/)[0],right=target.nodeValue.match(/\s*$/)[0];
    setters.push(()=>{target.nodeValue=left+record[index()]+right;});
  }
  for(const el of document.querySelectorAll('[aria-label],[title],[alt]')){
    if(excluded(el)) continue;
    for(const attr of ['aria-label','title','alt']){
      if(!el.hasAttribute(attr))continue;
      const record=lookup(el.getAttribute(attr));
      if(record)setters.push(()=>el.setAttribute(attr,record[index()]));
    }
  }

  // Local CSS-drawn flags; colours are independent of the site's palette.
  const flags = {
    it:'linear-gradient(90deg,#009246 0 33.333%,#fff 33.333% 66.667%,#ce2b37 66.667%)',
    en:'linear-gradient(90deg,transparent 42%,#c8102e 42% 58%,transparent 58%),linear-gradient(0deg,transparent 37%,#c8102e 37% 63%,transparent 63%),linear-gradient(90deg,transparent 35%,#fff 35% 65%,transparent 65%),linear-gradient(0deg,transparent 29%,#fff 29% 71%,transparent 71%),linear-gradient(33deg,transparent 42%,#fff 42% 46%,#c8102e 46% 52%,#fff 52% 58%,transparent 58%),linear-gradient(-33deg,transparent 42%,#fff 42% 48%,#c8102e 48% 54%,#fff 54% 58%,transparent 58%),linear-gradient(#012169,#012169)',
    es:'linear-gradient(0deg,#aa151b 0 25%,#f1bf00 25% 75%,#aa151b 75%)'
  };
  function flag(code){
    const el=document.createElement('span');
    el.className='portfolio-lang-flag';
    el.setAttribute('aria-hidden','true');
    el.style.backgroundImage=flags[code];
    return el;
  }

  const picker=document.createElement('div');
  picker.className='portfolio-language';
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='portfolio-lang-trigger';
  trigger.setAttribute('aria-expanded','false');
  trigger.setAttribute('aria-controls','portfolio-language-options');
  const activeFlag=flag(lang);
  const code=document.createElement('span');
  code.className='portfolio-lang-code';
  const arrow=document.createElement('span');
  arrow.className='portfolio-lang-arrow';
  arrow.setAttribute('aria-hidden','true');
  trigger.append(activeFlag,code,arrow);
  const menu=document.createElement('div');
  menu.className='portfolio-lang-menu';
  menu.id='portfolio-language-options';
  menu.hidden=true;
  const buttons=[];
  for(const c of choices){
    const b=document.createElement('button');
    b.type='button';
    b.className='portfolio-lang-option';
    b.dataset.language=c.code;
    b.setAttribute('aria-pressed','false');
    const label=document.createElement('span');label.textContent=c.name;
    const mark=document.createElement('span');mark.className='portfolio-lang-mark';mark.setAttribute('aria-hidden','true');mark.textContent='✓';
    b.append(flag(c.code),label,mark);
    b.addEventListener('click',()=>select(c.code));
    menu.append(b);buttons.push(b);
  }
  picker.append(trigger,menu);

  const header=document.querySelector('.site-header');
  if(header){
    header.classList.add('portfolio-has-language');
    const mobile=header.querySelector('.menu-toggle');
    header.insertBefore(picker,mobile||null);
  } else {
    picker.classList.add('portfolio-language-floating');
    document.body.append(picker);
  }

  const status=document.querySelector('#rayx-stage > p');
  function translateStatus(){
    if(!status)return;
    const record=lookup(status.textContent);
    if(record && normal(status.textContent)!==normal(record[index()]))status.textContent=record[index()];
  }
  if(status)new MutationObserver(translateStatus).observe(status,{characterData:true,childList:true,subtree:true});

  function update(){
    html.lang=lang;
    setters.forEach(apply=>apply());
    translateStatus();
    const c=choices[index()];
    code.textContent=c.short;
    activeFlag.style.backgroundImage=flags[lang];
    trigger.setAttribute('aria-label',['Lingua: '+c.name,'Language: '+c.name,'Idioma: '+c.name][index()]);
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));
  }
  function close(focus=false){
    menu.hidden=true;trigger.setAttribute('aria-expanded','false');
    if(focus)trigger.focus();
  }
  function open(){
    menu.hidden=false;trigger.setAttribute('aria-expanded','true');
  }
  function select(next){
    lang=next;
    try{localStorage.setItem('portfolio-language',lang);}catch{}
    update();close(true);
  }
  trigger.addEventListener('click',()=>menu.hidden?open():close());
  trigger.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();open();buttons[index()].focus();}
  });
  menu.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const direction=e.key==='ArrowDown'?1:-1;
      const i=buttons.indexOf(document.activeElement);
      buttons[(i+direction+buttons.length)%buttons.length].focus();
    }
  });
  document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)close(true);});
  update();
})();