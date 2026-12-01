import './style.css'

const kinds = ['bream', 'trout', 'cod', 'eel', 'salmon', 'pike']
const fish = (kind) => `<svg class="fish-svg ${kind}" viewBox="0 0 260 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 44c26-24 82-31 126-12 22 10 35 10 55 7-5 12-15 20-31 24-23 18-58 24-96 17-25-5-41-14-54-36Z"/><path d="M199 39c18-9 31-18 43-31-1 22-5 38-16 51 12 7 18 15 20 28-18-4-34-14-47-28Z"/><circle cx="43" cy="44" r="3"/><path d="M58 26c9-15 23-21 38-24M75 75c13-6 26-7 38-4M104 30c13 10 20 24 21 42"/></g></svg>`

const lakeMap = `<svg class="lake-map" viewBox="0 0 700 620" aria-label="Illustrative catchment map"><path class="shore" d="M72 238C130 100 313 55 518 116c135 40 156 150 117 250-32 81-126 137-254 155-143 20-269-26-315-126-24-52-24-108 6-157Z"/><path class="contour" d="M92 250c76-85 189-112 315-86 105 22 175 80 185 157"/><path class="river" d="M18 416c112-24 151-75 242-47 75 23 138-30 182-73 54-53 121-42 240-117"/><circle class="data-dot" cx="264" cy="371" r="9"/><circle class="data-dot" cx="443" cy="296" r="9"/><circle class="data-dot" cx="538" cy="238" r="9"/><circle class="data-dot" cx="604" cy="174" r="9"/></svg>`

document.querySelector('#app').innerHTML = `
<header class="site-header"><a class="brand" href="#top">segáis</a><button class="lang-toggle" type="button" aria-label="Switch to Irish"><span class="active">EN</span><i>/</i><span>GA</span></button></header>
<main>
<section class="hero" id="top">
  <div class="fish-window" aria-label="Animated aquatic species collection"><div class="fish-track">${[...kinds, ...kinds].map((kind) => `<article class="fish-frame">${fish(kind)}</article>`).join('')}</div></div>
  <div class="hero-copy"><h1>segáis</h1><p data-en="Technology for Nature" data-ga="Teicneolaíocht don Dúlra">Technology for Nature</p></div>
  <a class="scroll-cue" href="#ethos" aria-label="Scroll to story"><span></span></a>
</section>

<section class="ethos section-pad" id="ethos">
  <div class="ethos-grid">
    <div class="section-kicker reveal"><b>01</b> Ethos</div>
    <div class="ethos-main reveal"><h2 data-en="Nature's data should be useful to the people who care for it." data-ga="Ba cheart sonraí an dúlra a bheith úsáideach do na daoine a thugann aire dó.">Nature's data should be useful to the people who care for it.</h2><p class="mission" data-en="Segais makes nature's data useful to the people who care for it." data-ga="Déanann Segais sonraí an dúlra úsáideach do na daoine a thugann aire dó.">Segais makes nature's data useful to the people who care for it.</p></div>
    <div class="ethos-copy reveal"><p data-en="There is a huge amount of data about nature and water: sensors, satellites, EPA records, rangers' notes and citizen sightings. Too often, it is scattered, technical and difficult to act on." data-ga="Tá líon mór sonraí ann faoin dúlra agus faoin uisce: braiteoirí, satailítí, taifid an EPA, nótaí maoir agus breathnuithe saorálacha.">There is a huge amount of data about nature and water: sensors, satellites, EPA records, rangers' notes and citizen sightings. Too often, it is scattered, technical and difficult to act on.</p><p data-en="Segais brings it together and turns it into plain answers and tools for the people on the ground: rangers, farmers, plant managers and councils." data-ga="Tugann Segais iad le chéile agus iompraíonn sé ina bhfreagraí soiléire agus ina n-uirlisí do na daoine ar an talamh.">Segais brings it together and turns it into plain answers and tools for the people on the ground: rangers, farmers, plant managers and councils.</p></div>
  </div>
  <div class="origin reveal"><div class="hazel-mark" aria-hidden="true"><span></span><span></span><span></span></div><div><h3 data-en="Why Segais" data-ga="Cén fáth Segais">Why Segais</h3><p data-en="Segais is the well of wisdom in Irish mythology, the source of the River Boyne. The salmon of knowledge ate the hazelnuts that fell into its water. It is a reminder that local knowledge, water and data belong together." data-ga="Is tobar na heagna i miotaseolaíocht na hÉireann é Segais, bun Abhann na Bóinne. Meabhraíonn sé gur chóir go mbeadh eolas áitiúil, uisce agus sonraí le chéile.">Segais is the well of wisdom in Irish mythology, the source of the River Boyne. The salmon of knowledge ate the hazelnuts that fell into its water. It is a reminder that local knowledge, water and data belong together.</p></div></div>
  <div class="values reveal"><span>Practical</span><span>Honest about limits</span><span>Low-cost</span><span>Built in Ireland</span><span>Data stays local</span></div>
</section>

<section class="pillar park" id="parks">
  <div class="pillar-heading section-pad reveal"><div class="section-kicker"><b>02</b> Parks & nature</div><h2 data-en="A virtual visitor centre in your pocket." data-ga="Ionad cuairteoirí fíorúil i do phóca.">A virtual visitor centre in your pocket.</h2></div>
  <div class="park-sticky">
    <div class="park-copy reveal"><p>Open a dedicated app from a QR code on an existing sign. The latest maps and guidance work offline, so the park is useful even beyond the signal.</p><ul><li>Clear reasons for rules</li><li>Quieter places, spread evenly</li><li>A calm, collectable field guide</li><li>Easy reports for rangers</li></ul></div>
    <div class="phone-wrap reveal"><div class="phone"><div class="phone-bar"><span>9:41</span><span>● ●</span></div><div class="phone-screen"><button class="map-pin pin-1 active" data-name="Lake view" data-detail="Keep on the marked path" aria-label="Lake view"></button><button class="map-pin pin-2" data-name="Hazel grove" data-detail="Look for hazel and river life" aria-label="Hazel grove"></button><button class="map-pin pin-3" data-name="Bird hide" data-detail="Keep voices low here" aria-label="Bird hide"></button><svg viewBox="0 0 300 430"><path d="M-20 315c70-82 102-140 193-139 74 1 95-57 143-82v360H-20Z" fill="#cfd9b4"/><path d="M-20 342c80-56 128-65 196-32 56 27 95 17 144-22v162H-20Z" fill="#91aaa1"/><path d="M15 365c55-33 92-28 143 2 43 26 83 25 142 3" fill="none" stroke="#edf1df" stroke-width="13"/></svg><div class="phone-card"><small id="stop-name">Lake view</small><strong id="stop-detail">Keep on the marked path</strong></div></div></div></div>
  </div>
</section>

<section class="pillar agriculture" id="agriculture">
  <div class="pillar-heading section-pad reveal"><div class="section-kicker"><b>03</b> Agriculture</div><h2 data-en="See whether a change helps, before the next spill." data-ga="Féach an gcabhraíonn athrú, sula dtagann an chéad sceitheadh eile.">See whether a change helps, before the next spill.</h2></div>
  <div class="agri-sticky"><div class="stream-card reveal"><div class="weather"><button class="rain-button" type="button" aria-pressed="false">Start rainfall</button><span class="rain-status">Dry</span></div><div class="stream" id="stream"><div class="rainfall"></div><div class="farm-shape"><span>BUFFER</span></div><div class="sensor sensor-up"><b>UPSTREAM</b><strong id="up-reading">18</strong><small>NTU</small></div><div class="sensor sensor-down"><b>DOWNSTREAM</b><strong id="down-reading">21</strong><small>NTU</small></div><div class="water-line"></div></div><div class="reading-caption"><span id="risk-label">Low change detected</span><span id="trend">Stable</span></div></div>
  <div class="agri-copy reveal"><h3>On farms</h3><p>Measure whether buffer strips, fencing and better storage actually work. Combine low-cost stream sensors, lab samples, river insects and satellite imagery into a map of where risk is changing.</p><h3>At dairy plants</h3><p>A retrofit early-warning layer for existing plants catches unusual readings at the drain, before they reach the river. No redesign, just a useful bolt-on.</p></div></div>
</section>

<section class="pillar water" id="water">
  <div class="pillar-heading section-pad reveal"><div class="section-kicker"><b>04</b> Local government & water</div><h2 data-en="One clear picture of a changing lake or catchment." data-ga="Pictiúr soiléir amháin de loch nó de limistéar dobharlae atá ag athrú.">One clear picture of a changing lake or catchment.</h2></div>
  <div class="lake-sticky"><div class="lake-copy reveal"><p>Bring monitoring data, satellite views and citizen reports into a shared picture for councils, lake managers and wastewater teams.</p></div><div class="lake-visual reveal">${lakeMap}<div class="season-control"><span>Mar</span><input id="season" type="range" min="0" max="3" value="0" aria-label="Choose season"><span>Dec</span></div><div class="lake-status"><small>Lake condition</small><strong id="season-name">Spring: normal</strong></div></div></div>
</section>

<section class="progress section-pad" id="progress"><div class="section-kicker reveal"><b>05</b> What we're building now</div><div class="progress-grid"><div class="progress-lead reveal"><h2>Moving from idea to working with people on the ground.</h2><p>We have pilots recently secured with three sites: two software pilots and one pilot that includes hardware. The sensor test rig is working, and live demo apps are ready for careful review.</p></div><div class="milestones reveal"><article><span class="dot"></span><div><small>Pilot programme</small><strong>3 sites secured</strong></div></article><article><span class="dot"></span><div><small>Hardware</small><strong>Sensor test rig live</strong></div></article><article><span class="dot"></span><div><small>Software</small><strong>Demo apps ready</strong></div></article></div></div><button class="demo-button reveal" id="demo-button" type="button">Open demo access <span>→</span></button></section>
</main>
<footer class="site-footer"><a class="brand" href="#top">segáis</a><p>Technology for Nature</p></footer>
<dialog class="demo-dialog" id="demo-dialog"><button class="dialog-close" type="button" aria-label="Close">×</button><p class="dialog-kicker">Demo access</p><h2>Protected preview</h2><p>Demo applications are shared privately while pilots are being prepared.</p><form method="dialog"><button class="dialog-action" value="close">Close</button></form></dialog>`

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.14 })
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

document.querySelectorAll('.map-pin').forEach((pin) => pin.addEventListener('click', () => { document.querySelectorAll('.map-pin').forEach((item) => item.classList.remove('active')); pin.classList.add('active'); document.querySelector('#stop-name').textContent = pin.dataset.name; document.querySelector('#stop-detail').textContent = pin.dataset.detail }))

const rainButton = document.querySelector('.rain-button'), stream = document.querySelector('#stream')
rainButton.addEventListener('click', () => { const raining = rainButton.getAttribute('aria-pressed') === 'true'; rainButton.setAttribute('aria-pressed', String(!raining)); stream.classList.toggle('raining', !raining); rainButton.textContent = raining ? 'Start rainfall' : 'Stop rainfall'; document.querySelector('.rain-status').textContent = raining ? 'Dry' : 'Rainfall'; document.querySelector('#up-reading').textContent = raining ? '18' : '42'; document.querySelector('#down-reading').textContent = raining ? '21' : '27'; document.querySelector('#risk-label').textContent = raining ? 'Low change detected' : 'Run-off pattern detected'; document.querySelector('#trend').textContent = raining ? 'Stable' : 'Downstream +9 NTU' })

const seasonColors = ['rgba(92,143,120,.72)', 'rgba(82,126,112,.82)', 'rgba(116,131,106,.86)', 'rgba(65,104,123,.9)']
const seasonNames = ['Spring: normal', 'Summer: warm', 'Autumn: higher flow', 'Winter: cold']
document.querySelector('#season').addEventListener('input', (event) => { const index = Number(event.target.value); document.querySelector('#season-name').textContent = seasonNames[index]; document.querySelector('.lake-map').style.setProperty('--lake-color', seasonColors[index]) })

const langButton = document.querySelector('.lang-toggle')
langButton.addEventListener('click', () => { const toIrish = langButton.querySelector('.active').textContent !== 'GA'; langButton.querySelectorAll('span').forEach((span) => span.classList.remove('active')); langButton.querySelectorAll('span')[toIrish ? 1 : 0].classList.add('active'); document.querySelectorAll('[data-en][data-ga]').forEach((el) => { el.textContent = toIrish ? el.dataset.ga : el.dataset.en }); langButton.setAttribute('aria-label', toIrish ? 'Switch to English' : 'Switch to Irish') })

const dialog = document.querySelector('#demo-dialog')
document.querySelector('#demo-button').addEventListener('click', () => dialog.showModal())
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close())