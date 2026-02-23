// ═══════════════════════════════════════════════════════════════
// COSMOS — Space Mission Control Dashboard
// main.js — All data, charts, globe, and interactions
// ═══════════════════════════════════════════════════════════════

// ─── DATA ────────────────────────────────────────────────────────────────────

const launchSites = [
    { name: "Kennedy Space Center",    country: "USA",         lat: 28.57,  lon: -80.65,  color: "#00f0ff", launches: 220,  active: true, founded: 1962 },
    { name: "Cape Canaveral SFS",      country: "USA",         lat: 28.49,  lon: -80.56,  color: "#00f0ff", launches: 350,  active: true, founded: 1950 },
    { name: "Vandenberg SFB",          country: "USA",         lat: 34.75,  lon: -120.52, color: "#00f0ff", launches: 180,  active: true, founded: 1958 },
    { name: "Wallops Flight Facility", country: "USA",         lat: 37.94,  lon: -75.47,  color: "#00f0ff", launches: 60,   active: true, founded: 1945 },
    { name: "Boca Chica / Starbase",   country: "USA",         lat: 25.98,  lon: -97.16,  color: "#00f0ff", launches: 12,   active: true, founded: 2019 },
    { name: "Baikonur Cosmodrome",     country: "Russia",      lat: 45.96,  lon: 63.30,   color: "#ff2d78", launches: 1590, active: true, founded: 1955 },
    { name: "Plesetsk Cosmodrome",     country: "Russia",      lat: 62.93,  lon: 40.57,   color: "#ff2d78", launches: 1600, active: true, founded: 1957 },
    { name: "Vostochny Cosmodrome",    country: "Russia",      lat: 51.88,  lon: 128.33,  color: "#ff2d78", launches: 15,   active: true, founded: 2016 },
    { name: "Jiuquan Satellite Launch",country: "China",       lat: 40.96,  lon: 100.29,  color: "#ffe600", launches: 80,   active: true, founded: 1958 },
    { name: "Xichang Satellite Launch",country: "China",       lat: 28.25,  lon: 102.03,  color: "#ffe600", launches: 120,  active: true, founded: 1984 },
    { name: "Taiyuan Satellite Launch",country: "China",       lat: 38.84,  lon: 111.61,  color: "#ffe600", launches: 50,   active: true, founded: 1988 },
    { name: "Wenchang Space Launch",   country: "China",       lat: 19.61,  lon: 110.95,  color: "#ffe600", launches: 20,   active: true, founded: 2016 },
    { name: "Kourou / Guiana Space Ctr",country: "Europe",     lat: 5.24,   lon: -52.77,  color: "#39ff14", launches: 300,  active: true, founded: 1968 },
    { name: "Satish Dhawan Space Ctr", country: "India",       lat: 13.72,  lon: 80.23,   color: "#ff6b00", launches: 65,   active: true, founded: 1971 },
    { name: "Tanegashima Space Ctr",   country: "Japan",       lat: 30.39,  lon: 130.97,  color: "#ff6b00", launches: 50,   active: true, founded: 1969 },
    { name: "Palmachim Airbase",       country: "Israel",      lat: 31.89,  lon: 34.69,   color: "#ff6b00", launches: 12,   active: true, founded: 1988 },
    { name: "Naro Space Ctr",          country: "South Korea", lat: 34.43,  lon: 127.53,  color: "#bf00ff", launches: 4,    active: true, founded: 2009 },
    { name: "Mahia Launch Complex",    country: "New Zealand", lat: -39.26, lon: 177.86,  color: "#bf00ff", launches: 50,   active: true, founded: 2017 },
  ];
  
  const countryData = [
    { name: "🇺🇸 United States", count: 211, color: "#00f0ff" },
    { name: "🇨🇳 China",          count: 67,  color: "#ffe600" },
    { name: "🇷🇺 Russia",          count: 18,  color: "#ff2d78" },
    { name: "🇪🇺 ESA / Europe",    count: 9,   color: "#39ff14" },
    { name: "🇮🇳 India",           count: 8,   color: "#ff6b00" },
    { name: "🌍 Others",           count: 11,  color: "#bf00ff" },
  ];
  
  const milestones = [
    { year: "1957", mission: "Sputnik 1",       desc: "First artificial satellite enters Earth orbit",    color: "#ff2d78" },
    { year: "1969", mission: "Apollo 11",        desc: "Humans set foot on the Moon for the first time",  color: "#00f0ff" },
    { year: "1977", mission: "Voyager 1",        desc: "Launched toward the outer solar system & beyond", color: "#ffe600" },
    { year: "1990", mission: "Hubble Telescope", desc: "Eye in the sky; revolutionizes cosmic observation",color: "#39ff14" },
    { year: "2021", mission: "James Webb ST",    desc: "Peers back 13.6B years to earliest galaxies",    color: "#bf00ff" },
    { year: "2024", mission: "Starship IFT-6",   desc: "Largest rocket ever; full stack test success",    color: "#ff6b00" },
  ];
  
  const trendData = [
    { year: 2000, launches: 85  }, { year: 2001, launches: 59  }, { year: 2002, launches: 62  },
    { year: 2003, launches: 61  }, { year: 2004, launches: 54  }, { year: 2005, launches: 55  },
    { year: 2006, launches: 66  }, { year: 2007, launches: 68  }, { year: 2008, launches: 69  },
    { year: 2009, launches: 79  }, { year: 2010, launches: 74  }, { year: 2011, launches: 84  },
    { year: 2012, launches: 78  }, { year: 2013, launches: 81  }, { year: 2014, launches: 92  },
    { year: 2015, launches: 86  }, { year: 2016, launches: 85  }, { year: 2017, launches: 90  },
    { year: 2018, launches: 114 }, { year: 2019, launches: 102 }, { year: 2020, launches: 114 },
    { year: 2021, launches: 146 }, { year: 2022, launches: 186 }, { year: 2023, launches: 221 },
    { year: 2024, launches: 264 },
  ];
  
  const missionTypes = [
    { type: "Commercial Sat",  pct: 42, color: "#00f0ff" },
    { type: "Scientific",      pct: 18, color: "#ffe600" },
    { type: "Military / Gov",  pct: 20, color: "#ff2d78" },
    { type: "Crewed",          pct: 5,  color: "#39ff14" },
    { type: "Cargo / Resupply",pct: 8,  color: "#ff6b00" },
    { type: "Tech Demo",       pct: 7,  color: "#bf00ff" },
  ];
  
  // ─── ANIMATED COUNTERS ───────────────────────────────────────────────────────
  
  function animateCounter(el, target, suffix = '', duration = 2000) {
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      const val = target * ease;
      el.textContent = isDecimal
        ? val.toFixed(1) + suffix
        : Math.floor(val).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  
  setTimeout(() => {
    animateCounter(document.getElementById('count-launches'), 264);
    animateCounter(document.getElementById('count-agencies'), 72);
    animateCounter(document.getElementById('count-sats'), 10100);
    animateCounter(document.getElementById('count-rate'), 96.4, '%');
  }, 400);
  
  // ─── COUNTRY BAR CHART ───────────────────────────────────────────────────────
  
  const maxCount = countryData[0].count;
  const cl = document.getElementById('country-list');
  
  countryData.forEach(d => {
    const row = document.createElement('div');
    row.className = 'country-row';
    row.innerHTML = `
      <div class="country-meta">
        <div class="country-name">${d.name}</div>
        <div class="country-count" style="color:${d.color};filter:drop-shadow(0 0 5px ${d.color})">${d.count}</div>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="background:${d.color};box-shadow:0 0 6px ${d.color};width:0%"></div>
      </div>`;
    cl.appendChild(row);
  });
  
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach((bar, i) => {
      bar.style.width = (countryData[i].count / maxCount * 100) + '%';
    });
  }, 500);
  
  // ─── MILESTONE TIMELINE ──────────────────────────────────────────────────────
  
  const tl = document.getElementById('timeline');
  
  milestones.forEach(m => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div class="tl-year">${m.year}</div>
      <div class="tl-dot" style="background:${m.color};color:${m.color}"></div>
      <div class="tl-content">
        <div class="tl-mission" style="color:${m.color}">${m.mission}</div>
        <div class="tl-desc">${m.desc}</div>
      </div>`;
    tl.appendChild(item);
  });
  
  // ─── TREND LINE CHART (D3) ───────────────────────────────────────────────────
  
  (function buildTrend() {
    const svg = d3.select('#trend-svg');
    const W = document.getElementById('trend-svg').parentElement.clientWidth - 40;
    const H = 180;
    const margin = { top: 10, right: 10, bottom: 28, left: 34 };
    const w = W - margin.left - margin.right;
    const h = H - margin.top - margin.bottom;
  
    svg.attr('width', W).attr('height', H);
    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);
  
    const x = d3.scaleLinear().domain([2000, 2024]).range([0, w]);
    const y = d3.scaleLinear().domain([0, 280]).range([h, 0]);
  
    // Horizontal grid lines
    g.append('g')
      .call(d3.axisLeft(y).ticks(5).tickSize(-w).tickFormat(''))
      .call(g => g.select('.domain').remove())
      .call(g => g.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.05)'));
  
    // Gradient fill
    const grad = svg.append('defs').append('linearGradient')
      .attr('id', 'areaGrad').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 1);
    grad.append('stop').attr('offset', '0%').attr('stop-color', '#00f0ff').attr('stop-opacity', 0.3);
    grad.append('stop').attr('offset', '100%').attr('stop-color', '#00f0ff').attr('stop-opacity', 0.01);
  
    // Area shape
    const area = d3.area().x(d => x(d.year)).y0(h).y1(d => y(d.launches)).curve(d3.curveCatmullRom);
    g.append('path').datum(trendData).attr('fill', 'url(#areaGrad)').attr('d', area);
  
    // Animated line
    const line = d3.line().x(d => x(d.year)).y(d => y(d.launches)).curve(d3.curveCatmullRom);
    const path = g.append('path').datum(trendData)
      .attr('fill', 'none')
      .attr('stroke', '#00f0ff')
      .attr('stroke-width', 2)
      .attr('filter', 'drop-shadow(0 0 6px #00f0ff)')
      .attr('d', line);
  
    const len = path.node().getTotalLength();
    path.attr('stroke-dasharray', len).attr('stroke-dashoffset', len)
      .transition().duration(2000).ease(d3.easeCubicInOut).attr('stroke-dashoffset', 0);
  
    // 2024 highlight dot
    const last = trendData[trendData.length - 1];
    g.append('circle')
      .attr('cx', x(last.year)).attr('cy', y(last.launches))
      .attr('r', 5).attr('fill', '#00f0ff')
      .attr('filter', 'drop-shadow(0 0 8px #00f0ff)');
  
    // Axes
    g.append('g').attr('transform', `translate(0,${h})`)
      .call(d3.axisBottom(x).ticks(6).tickFormat(d3.format('d')))
      .call(g => g.select('.domain').attr('stroke', 'rgba(255,255,255,0.15)'))
      .call(g => g.selectAll('.tick text').attr('fill', '#7070a0').attr('font-size', '9px').attr('font-family', 'Space Mono, monospace'))
      .call(g => g.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.1)'));
  
    g.append('g').call(d3.axisLeft(y).ticks(5))
      .call(g => g.select('.domain').remove())
      .call(g => g.selectAll('.tick text').attr('fill', '#7070a0').attr('font-size', '9px').attr('font-family', 'Space Mono, monospace'))
      .call(g => g.selectAll('.tick line').remove());
  })();
  
  // ─── DONUT CHART (D3) ────────────────────────────────────────────────────────
  
  (function buildDonut() {
    const size = 160, r = 68, inner = 40;
    const svg = d3.select('#donut-svg');
    const g = svg.append('g').attr('transform', `translate(${size / 2},${size / 2})`);
  
    const pie = d3.pie().value(d => d.pct).sort(null);
    const arc = d3.arc().innerRadius(inner).outerRadius(r);
    const arcHover = d3.arc().innerRadius(inner).outerRadius(r + 6);
  
    const arcs = g.selectAll('path').data(pie(missionTypes)).enter().append('path')
      .attr('fill', d => d.data.color)
      .attr('stroke', 'var(--void)')
      .attr('stroke-width', 2)
      .attr('filter', d => `drop-shadow(0 0 6px ${d.data.color})`)
      .on('mouseover', function() { d3.select(this).transition().duration(200).attr('d', arcHover); })
      .on('mouseout',  function() { d3.select(this).transition().duration(200).attr('d', arc); });
  
    // Animate draw
    arcs.transition().duration(1200).ease(d3.easeCubicInOut)
      .attrTween('d', function(d) {
        const interp = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return t => arc(interp(t));
      });
  
    // Center label
    g.append('text').attr('text-anchor', 'middle').attr('dy', '-0.2em')
      .attr('font-family', 'Orbitron, sans-serif').attr('font-size', '11px')
      .attr('font-weight', '900').attr('fill', '#fff').text('264');
    g.append('text').attr('text-anchor', 'middle').attr('dy', '1em')
      .attr('font-family', 'Space Mono, monospace').attr('font-size', '7px')
      .attr('fill', '#7070a0').attr('letter-spacing', '0.1em').text('MISSIONS');
  
    // Legend
    const legend = document.getElementById('donut-legend');
    missionTypes.forEach(d => {
      const item = document.createElement('div');
      item.className = 'donut-item';
      item.innerHTML = `
        <div class="donut-swatch" style="background:${d.color};box-shadow:0 0 5px ${d.color}"></div>
        <div class="donut-label">${d.type}</div>
        <div class="donut-pct" style="color:${d.color}">${d.pct}%</div>`;
      legend.appendChild(item);
    });
  })();
  
  // ─── GLOBE (D3 + TopoJSON) ───────────────────────────────────────────────────
  
  let rotating = true;
  let rotationTimer;
  
  function toggleRotation() {
    rotating = !rotating;
    const btn = document.getElementById('rotate-btn');
    if (rotating) {
      btn.textContent = '⟳ Rotating';
      btn.className = 'rotate-toggle active';
      startRotation();
    } else {
      btn.textContent = '⏸ Paused';
      btn.className = 'rotate-toggle';
      if (rotationTimer) rotationTimer.stop();
    }
  }
  
  (async function buildGlobe() {
    const svg = d3.select('#globe-svg');
    const W = 500, H = 500;
    const cx = W / 2, cy = H / 2;
  
    const projection = d3.geoOrthographic()
      .scale(210).translate([cx, cy]).clipAngle(90).rotate([0, -20]);
  
    const path = d3.geoPath().projection(projection);
    const graticule = d3.geoGraticule();
    const tooltip = document.getElementById('tooltip');
  
    // SVG glow filter
    const defs = svg.append('defs');
    const filter = defs.append('filter').attr('id', 'glow');
    filter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');
  
    // Atmosphere rings
    svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 212)
      .attr('fill', 'none').attr('stroke', 'rgba(0,100,200,0.15)').attr('stroke-width', 20);
    svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 211)
      .attr('fill', 'none').attr('stroke', 'rgba(0,150,255,0.25)').attr('stroke-width', 2);
  
    // Ocean base
    svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', 210).attr('fill', '#020b1a');
  
    // Load world topology
    let world;
    try {
      const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
      world = await res.json();
    } catch (e) {
      buildGlobeFallback(svg, cx, cy, path, graticule);
      return;
    }
  
    const countries = topojson.feature(world, world.objects.countries);
  
    // Graticule (lat/lon grid)
    svg.append('path').datum(graticule())
      .attr('class', 'graticule').attr('fill', 'none')
      .attr('stroke', 'rgba(0,150,255,0.08)').attr('stroke-width', 0.5).attr('d', path);
  
    // Country shapes
    const countryPaths = svg.append('g').attr('id', 'countries')
      .selectAll('path').data(countries.features).enter().append('path')
      .attr('d', path).attr('fill', '#0a1a2a')
      .attr('stroke', 'rgba(0,150,255,0.2)').attr('stroke-width', 0.5);
  
    // Launch site dots group
    const siteGroup = svg.append('g').attr('id', 'sites');
  
    function isVisible(site) {
      const rotate = projection.rotate();
      const lon = site.lon + rotate[0];
      const lat = site.lat + rotate[1];
      return Math.cos(lat * Math.PI / 180) * Math.cos(lon * Math.PI / 180) > 0;
    }
  
    function renderSites() {
      siteGroup.selectAll('*').remove();
      launchSites.forEach(site => {
        if (!isVisible(site)) return;
        const [px, py] = projection([site.lon, site.lat]);
        const r = Math.max(3, Math.min(12, Math.sqrt(site.launches) * 0.8));
  
        const g = siteGroup.append('g').attr('cursor', 'pointer')
          .on('mouseover', (e) => {
            document.getElementById('tt-name').textContent = site.name;
            document.getElementById('tt-country').textContent = site.country;
            document.getElementById('tt-launches').textContent = site.launches.toLocaleString();
            document.getElementById('tt-active').textContent = site.active ? 'Yes' : 'No';
            document.getElementById('tt-founded').textContent = site.founded;
            tooltip.classList.add('visible');
          })
          .on('mousemove', (e) => {
            tooltip.style.left = (e.clientX + 16) + 'px';
            tooltip.style.top  = (e.clientY - 40) + 'px';
          })
          .on('mouseout', () => tooltip.classList.remove('visible'));
  
        // Pulse ring
        g.append('circle').attr('cx', px).attr('cy', py).attr('r', r + 4)
          .attr('fill', 'none').attr('stroke', site.color).attr('stroke-width', 1).attr('opacity', 0.4);
  
        // Core dot
        g.append('circle').attr('cx', px).attr('cy', py).attr('r', r)
          .attr('fill', site.color).attr('opacity', 0.85).attr('filter', 'url(#glow)');
      });
    }
  
    // Drag to rotate
    let dragStart = null;
    svg.call(d3.drag()
      .on('start', (e) => {
        if (rotationTimer) rotationTimer.stop();
        dragStart = [e.x, e.y];
      })
      .on('drag', (e) => {
        const dx = e.x - dragStart[0];
        const dy = e.y - dragStart[1];
        dragStart = [e.x, e.y];
        const rot = projection.rotate();
        projection.rotate([rot[0] + dx * 0.3, rot[1] - dy * 0.3]);
        svg.select('.graticule').attr('d', path);
        countryPaths.attr('d', path);
        renderSites();
      })
      .on('end', () => { if (rotating) startRotation(); })
    );
  
    function startRotation() {
      if (rotationTimer) rotationTimer.stop();
      rotationTimer = d3.timer(() => {
        const rot = projection.rotate();
        projection.rotate([rot[0] + 0.15, rot[1]]);
        svg.select('.graticule').attr('d', path);
        countryPaths.attr('d', path);
        renderSites();
      });
    }
  
    // Expose to window for toggleRotation()
    window.startRotation = startRotation;
  
    renderSites();
    startRotation();
  })();
  
  function buildGlobeFallback(svg, cx, cy, path, graticule) {
    svg.append('path').datum(graticule())
      .attr('fill', 'none').attr('stroke', 'rgba(0,150,255,0.15)')
      .attr('stroke-width', 0.5).attr('d', path);
    svg.append('text').attr('x', cx).attr('y', cy)
      .attr('text-anchor', 'middle').attr('fill', '#7070a0')
      .attr('font-family', 'Space Mono, monospace').attr('font-size', '12px')
      .text('Globe requires network access');
  }
  
  // Fallback so toggleRotation never throws before globe loads
  window.startRotation = function () {};