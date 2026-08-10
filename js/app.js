/* ==========================================================================
   CampPulse - Main Application Logic & View Controllers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Global State initialized from initialCampData
  window.campData = JSON.parse(JSON.stringify(initialCampData));
  
  let currentView = 'dashboard';
  let searchQuery = '';
  let groupFilter = 'All';
  let activeWeather = window.campData.settings.currentWeather;

  // Initialize Application
  initApp();

  function initApp() {
    setupNavigation();
    setupHeaderControls();
    renderCurrentView();
    updateHeaderClock();
    setInterval(updateHeaderClock, 1000);
  }

  // Header Time Clock
  function updateHeaderClock() {
    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
      const now = new Date();
      clockEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }

  // Navigation Event Handling
  function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        currentView = link.getAttribute('data-view');
        renderCurrentView();
      });
    });
  }

  // Setup Header Bar Buttons (Weather Switcher, SOS, QR Scanner)
  function setupHeaderControls() {
    const weatherSelect = document.getElementById('weatherSelect');
    if (weatherSelect) {
      weatherSelect.value = activeWeather;
      weatherSelect.addEventListener('change', (e) => {
        activeWeather = e.target.value;
        window.campData.settings.currentWeather = activeWeather;
        handleWeatherChange(activeWeather);
      });
    }

    const sosBtn = document.getElementById('sosTriggerBtn');
    if (sosBtn) {
      sosBtn.addEventListener('click', () => {
        triggerSosEmergency();
      });
    }

    const qrScanBtn = document.getElementById('headerScanQrBtn');
    if (qrScanBtn) {
      qrScanBtn.addEventListener('click', () => {
        openQrScannerModal();
      });
    }
  }

  // Handle Weather Contingency auto-trigger
  function handleWeatherChange(newWeather) {
    const alertBanner = document.getElementById('weatherAlertBanner');
    const alertText = document.getElementById('weatherAlertText');

    if (newWeather === 'Rainstorm') {
      window.campData.settings.weatherDetails.temp = "17°C";
      window.campData.settings.weatherDetails.alertLevel = "Amber";
      if (alertBanner && alertText) {
        alertBanner.classList.remove('hidden');
        alertText.innerHTML = `<strong>RAIN ALERT:</strong> Rainstorm active! High-rope & water activities automatically re-routed to Dining Hall & Lodge.`;
      }
      // Auto adapt schedule
      window.campData.activities.forEach(act => {
        if (act.weatherRequirement.includes('Outdoor')) {
          act.status = 'Contingency Swapped';
        }
      });
    } else if (newWeather === 'Heatwave') {
      window.campData.settings.weatherDetails.temp = "36°C";
      window.campData.settings.weatherDetails.alertLevel = "Amber";
      if (alertBanner && alertText) {
        alertBanner.classList.remove('hidden');
        alertText.innerHTML = `<strong>HEATWAVE ADVISORY:</strong> Temperature >35°C! Mandatory hydration breaks active. High rope climbing moved to shade.`;
      }
    } else {
      window.campData.settings.weatherDetails.temp = "24°C";
      window.campData.settings.weatherDetails.alertLevel = "Green";
      if (alertBanner) alertBanner.classList.add('hidden');
      window.campData.activities.forEach(act => {
        act.status = 'Scheduled';
      });
    }

    renderCurrentView();
  }

  // Trigger SOS Emergency
  function triggerSosEmergency() {
    window.campData.settings.sosActive = !window.campData.settings.sosActive;
    const isSos = window.campData.settings.sosActive;

    const modal = document.getElementById('sosModal');
    if (isSos) {
      modal.classList.remove('hidden');
      const protocol = AiEngine.getEmergencyProtocol('MedicalSOS');
      document.getElementById('sosProtocolContent').innerHTML = `
        <div class="p-4 bg-red-950/60 border border-red-500/40 rounded-xl mb-4">
          <h3 class="text-xl font-bold text-red-400 mb-2">${protocol.title}</h3>
          <p class="text-sm text-red-200 mb-3">Priority Level: <strong>${protocol.priority}</strong></p>
          <ul class="list-disc pl-5 text-sm text-red-100 space-y-1">
            ${protocol.actions.map(act => `<li>${act}</li>`).join('')}
          </ul>
        </div>
      `;
    } else {
      modal.classList.add('hidden');
    }
  }

  // Global View Renderer Router
  function renderCurrentView() {
    const mainContainer = document.getElementById('mainContentArea');
    if (!mainContainer) return;

    switch (currentView) {
      case 'dashboard':
        renderDashboard(mainContainer);
        break;
      case 'map':
        renderCampMap(mainContainer);
        break;
      case 'roster':
        renderCamperRoster(mainContainer);
        break;
      case 'schedule':
        renderSchedulePlanner(mainContainer);
        break;
      case 'medical':
        renderMedicalHub(mainContainer);
        break;
      case 'inventory':
        renderInventoryManager(mainContainer);
        break;
      case 'aiCopilot':
        renderAiCopilotView(mainContainer);
        break;
      case 'finance':
        renderFinanceView(mainContainer);
        break;
      default:
        renderDashboard(mainContainer);
    }
  }

  /* ==========================================================================
     1. DASHBOARD VIEW
     ========================================================================== */
  function renderDashboard(container) {
    const totalCampers = window.campData.campers.length;
    const checkedIn = window.campData.campers.filter(c => c.status === 'Checked In').length;
    const inTransit = window.campData.campers.filter(c => c.status === 'In Transit').length;
    const totalStaff = window.campData.staff.length;
    const allergyCount = window.campData.campers.filter(c => c.allergies.length > 0 && !c.allergies.includes('None')).length;

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Top Stats Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="glass-panel glass-panel-hover p-5 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-xl font-bold">
              <i class="fa-solid fa-users"></i>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium uppercase">Active Campers</p>
              <div class="flex items-baseline gap-2 mt-1">
                <h3 class="text-2xl font-extrabold text-white">${totalCampers}</h3>
                <span class="text-xs text-emerald-400 font-semibold"><i class="fa-solid fa-circle-check"></i> ${checkedIn} On-Site</span>
              </div>
            </div>
          </div>

          <div class="glass-panel glass-panel-hover p-5 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-xl font-bold">
              <i class="fa-solid fa-user-shield"></i>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium uppercase">Staff & Instructors</p>
              <div class="flex items-baseline gap-2 mt-1">
                <h3 class="text-2xl font-extrabold text-white">${totalStaff}</h3>
                <span class="text-xs text-gray-300">Ratio 1:${Math.round(totalCampers/totalStaff)}</span>
              </div>
            </div>
          </div>

          <div class="glass-panel glass-panel-hover p-5 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xl font-bold">
              <i class="fa-solid fa-shield-virus"></i>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium uppercase">Diet & Medical Alerts</p>
              <div class="flex items-baseline gap-2 mt-1">
                <h3 class="text-2xl font-extrabold text-amber-400">${allergyCount}</h3>
                <span class="text-xs text-amber-300 font-medium">Allergy Matrix Active</span>
              </div>
            </div>
          </div>

          <div class="glass-panel glass-panel-hover p-5 flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 text-xl font-bold">
              <i class="fa-solid fa-cloud-sun font-bold"></i>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium uppercase">Weather Status</p>
              <div class="flex items-baseline gap-2 mt-1">
                <h3 class="text-2xl font-extrabold text-white">${window.campData.settings.weatherDetails.temp}</h3>
                <span class="badge ${activeWeather === 'Clear' ? 'badge-emerald' : 'badge-amber'}">${activeWeather}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Middle Section: Zone Map Preview & Today's Schedule -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Zone Live Monitor -->
          <div class="lg:col-span-2 glass-panel p-6">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="text-lg font-bold text-white flex items-center gap-2">
                  <span class="live-dot"></span> Live Camp Zone Occupancy
                </h3>
                <p class="text-xs text-gray-400">Real-time camper & staff distribution</p>
              </div>
              <button onclick="document.querySelector('[data-view=map]').click()" class="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold transition-all">
                Full Interactive Map <i class="fa-solid fa-arrow-right ml-1"></i>
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              ${window.campData.zones.map(z => `
                <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-700/50 hover:border-cyan-500/40 transition-all">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-semibold text-gray-400 flex items-center gap-1.5">
                      <i class="fa-solid ${z.icon}" style="color: ${z.color};"></i> ${z.name}
                    </span>
                    <span class="badge ${z.occupancy >= z.capacity ? 'badge-rose' : 'badge-emerald'}">
                      ${z.occupancy}/${z.capacity}
                    </span>
                  </div>
                  <div class="w-full bg-slate-800 rounded-full h-2 overflow-hidden mt-2">
                    <div class="h-2 rounded-full transition-all duration-500" style="width: ${(z.occupancy/z.capacity)*100}%; background-color: ${z.color};"></div>
                  </div>
                  <p class="text-[11px] text-gray-500 mt-2 flex justify-between">
                    <span>Staff Assigned: ${z.staffCount}</span>
                    <span class="font-medium text-slate-300">${z.status}</span>
                  </p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Quick Activity Feed -->
          <div class="glass-panel p-6 flex flex-col justify-between">
            <div>
              <h3 class="text-lg font-bold text-white mb-1 flex items-center gap-2">
                <i class="fa-solid fa-calendar-day text-emerald-400"></i> Daily Activity Timeline
              </h3>
              <p class="text-xs text-gray-400 mb-4">Current weather: ${activeWeather}</p>

              <div class="space-y-3">
                ${window.campData.activities.slice(0, 4).map(act => `
                  <div class="p-3 rounded-xl bg-slate-800/50 border border-slate-700/40 flex items-start gap-3">
                    <div class="w-2 h-10 rounded-full ${act.status.includes('Contingency') ? 'bg-amber-400' : 'bg-emerald-400'}"></div>
                    <div class="flex-1">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-semibold text-cyan-300">${act.time}</span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-700 text-gray-300">${act.group}</span>
                      </div>
                      <h4 class="text-sm font-semibold text-white mt-0.5">${act.status.includes('Contingency') ? act.backupTitle : act.title}</h4>
                      <p class="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <i class="fa-solid fa-location-dot text-amber-400 text-[10px]"></i>
                        ${act.status.includes('Contingency') ? act.backupLocation : act.location}
                      </p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <button onclick="document.querySelector('[data-view=schedule]').click()" class="w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-gray-200 transition-all text-center">
              View Full Timetable & Weather Swaps
            </button>
          </div>
        </div>

        <!-- Recent Medical & Safety Log -->
        <div class="glass-panel p-6">
          <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <i class="fa-solid fa-notes-medical text-rose-400"></i> Live Health & Medical Duty Stream
          </h3>
          <div class="overflow-x-auto">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Camper Name</th>
                  <th>Medical Detail / Action</th>
                  <th>Verification Status</th>
                </tr>
              </thead>
              <tbody>
                ${window.campData.medicalLogs.map(log => `
                  <tr>
                    <td class="font-mono text-cyan-400 text-xs">${log.timestamp}</td>
                    <td class="font-semibold text-white">${log.camperName}</td>
                    <td class="text-gray-300 text-xs">${log.detail}</td>
                    <td>
                      <span class="badge ${log.status === 'Verified' ? 'badge-emerald' : 'badge-amber'}">
                        ${log.status}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     2. INTERACTIVE CAMP MAP VIEW
     ========================================================================== */
  function renderCampMap(container) {
    const selectedZone = window.campData.zones[0];

    container.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-5">
          <div>
            <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
              <i class="fa-solid fa-map-location-dot text-cyan-400"></i> Interactive Camp Zone & Spatial Map
            </h2>
            <p class="text-xs text-gray-400">Click any zone polygon to inspect capacity, assigned counselors, and emergency status.</p>
          </div>

          <div class="flex items-center gap-3">
            <button id="evacuateAllBtn" class="px-4 py-2 rounded-xl bg-red-600/30 border border-red-500/50 hover:bg-red-600/50 text-red-200 text-xs font-bold transition-all flex items-center gap-2">
              <i class="fa-solid fa-triangle-exclamation"></i> Toggle Zone Evacuation Test
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Visual SVG Map Canvas -->
          <div class="lg:col-span-2 glass-panel p-6 relative overflow-hidden flex flex-col items-center">
            <svg id="interactiveCampSvg" viewBox="0 0 700 400" class="w-full h-auto rounded-xl border border-slate-800 bg-slate-950/80 shadow-2xl">
              <!-- Grid background lines -->
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1" />
                </pattern>
              </defs>
              <rect width="700" height="400" fill="url(#grid)" />

              <!-- Lake Water SVG Blob -->
              <ellipse cx="160" cy="120" rx="90" ry="50" fill="rgba(6, 182, 212, 0.15)" stroke="#06b6d4" stroke-dasharray="4,4" />

              <!-- Zones Rendering -->
              ${window.campData.zones.map(z => `
                <g class="map-zone-group" data-zone-id="${z.id}">
                  <rect x="${z.svgPath.x}" y="${z.svgPath.y}" width="${z.svgPath.width}" height="${z.svgPath.height}" rx="16"
                    class="map-zone ${z.status === 'Evacuated' ? 'evacuated' : ''}"
                    fill="${z.color}22"
                    stroke="${z.color}"
                  />
                  <text x="${z.svgPath.x + 15}" y="${z.svgPath.y + 30}" fill="#ffffff" font-size="14" font-weight="700" font-family="Outfit">
                    ${z.name}
                  </text>
                  <text x="${z.svgPath.x + 15}" y="${z.svgPath.y + 55}" fill="${z.color}" font-size="12" font-weight="600">
                    Occupancy: ${z.occupancy}/${z.capacity}
                  </text>
                  <text x="${z.svgPath.x + 15}" y="${z.svgPath.y + 75}" fill="#9ca3af" font-size="11">
                    Staff: ${z.staffCount} on duty
                  </text>
                </g>
              `).join('')}
            </svg>

            <div class="w-full mt-4 flex items-center justify-around text-xs text-gray-400 border-t border-slate-800 pt-3">
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400"></span> Water Zone</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-purple-400"></span> Climbing & Rope</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-400"></span> Cabins</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-400"></span> Dining & Crafts</span>
              <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-400"></span> Medical Post</span>
            </div>
          </div>

          <!-- Zone Detail Side Inspector -->
          <div class="glass-panel p-6 flex flex-col justify-between" id="zoneInspectorCard">
            <div>
              <span class="badge badge-cyan mb-2" id="inspectorBadge">${selectedZone.type}</span>
              <h3 class="text-xl font-bold text-white mb-1" id="inspectorName">${selectedZone.name}</h3>
              <p class="text-xs text-gray-400 mb-4" id="inspectorRisk">Weather Advisory: ${selectedZone.weatherRisk}</p>

              <div class="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800 mb-4">
                <div class="flex justify-between text-xs">
                  <span class="text-gray-400">Current Occupancy:</span>
                  <span class="font-bold text-white" id="inspectorOccupancy">${selectedZone.occupancy} / ${selectedZone.capacity}</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="text-gray-400">Staff Assigned:</span>
                  <span class="font-bold text-emerald-400" id="inspectorStaff">${selectedZone.staffCount} Counselors</span>
                </div>
                <div class="flex justify-between text-xs">
                  <span class="text-gray-400">Zone Status:</span>
                  <span class="font-bold text-cyan-300" id="inspectorStatus">${selectedZone.status}</span>
                </div>
              </div>

              <h4 class="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">Campers Currently in Zone:</h4>
              <div class="space-y-2 max-h-48 overflow-y-auto pr-1" id="inspectorCamperList">
                ${window.campData.campers.filter(c => c.zone === selectedZone.name).map(c => `
                  <div class="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
                    <div class="flex items-center gap-2">
                      <img src="${c.photo}" class="w-7 h-7 rounded-full object-cover" />
                      <div>
                        <p class="text-xs font-bold text-white">${c.name}</p>
                        <p class="text-[10px] text-gray-400">${c.group} • ${c.cabin}</p>
                      </div>
                    </div>
                    <span class="text-[10px] font-mono text-cyan-400">${c.wristbandUid}</span>
                  </div>
                `).join('') || `<p class="text-xs text-gray-500 italic">No campers checked into this zone right now.</p>`}
              </div>
            </div>

            <button id="toggleZoneLockBtn" class="w-full mt-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-all shadow-lg shadow-cyan-600/30">
              Lock Zone & Transfer Campers
            </button>
          </div>
        </div>
      </div>
    `;

    // Add interactivity to map zones
    setTimeout(() => {
      const zoneGroups = document.querySelectorAll('.map-zone-group');
      zoneGroups.forEach(group => {
        group.addEventListener('click', () => {
          const zoneId = group.getAttribute('data-zone-id');
          const z = window.campData.zones.find(item => item.id === zoneId);
          if (z) {
            document.getElementById('inspectorName').innerText = z.name;
            document.getElementById('inspectorBadge').innerText = z.type;
            document.getElementById('inspectorRisk').innerText = `Weather Advisory: ${z.weatherRisk}`;
            document.getElementById('inspectorOccupancy').innerText = `${z.occupancy} / ${z.capacity}`;
            document.getElementById('inspectorStaff').innerText = `${z.staffCount} Counselors`;
            document.getElementById('inspectorStatus').innerText = z.status;

            const camperList = window.campData.campers.filter(c => c.zone === z.name);
            document.getElementById('inspectorCamperList').innerHTML = camperList.map(c => `
              <div class="flex items-center justify-between p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
                <div class="flex items-center gap-2">
                  <img src="${c.photo}" class="w-7 h-7 rounded-full object-cover" />
                  <div>
                    <p class="text-xs font-bold text-white">${c.name}</p>
                    <p class="text-[10px] text-gray-400">${c.group} • ${c.cabin}</p>
                  </div>
                </div>
                <span class="text-[10px] font-mono text-cyan-400">${c.wristbandUid}</span>
              </div>
            `).join('') || `<p class="text-xs text-gray-500 italic">No campers checked into this zone right now.</p>`;
          }
        });
      });

      const evacBtn = document.getElementById('evacuateAllBtn');
      if (evacBtn) {
        evacBtn.addEventListener('click', () => {
          const waterZone = window.campData.zones.find(z => z.id === 'Z-1');
          if (waterZone) {
            waterZone.status = waterZone.status === 'Evacuated' ? 'Active' : 'Evacuated';
            renderCampMap(container);
          }
        });
      }
    }, 100);
  }

  /* ==========================================================================
     3. CAMPER ROSTER & DIGITAL QR PASS VIEW
     ========================================================================== */
  function renderCamperRoster(container) {
    let filteredCampers = window.campData.campers.filter(c => {
      const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.wristbandUid.toLowerCase().includes(searchQuery.toLowerCase());
      const matchGroup = groupFilter === 'All' || c.group === groupFilter;
      return matchSearch && matchGroup;
    });

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Top Filter Bar -->
        <div class="glass-panel p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
              <i class="fa-solid fa-id-card text-cyan-400"></i> Camper & Staff Master Roster
            </h2>
            <p class="text-xs text-gray-400">Click any camper to inspect Digital QR Badge & RFID pass.</p>
          </div>

          <div class="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <!-- Group Filters -->
            <div class="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
              ${['All', 'Sunrisers', 'Mavericks', 'Trailblazers'].map(g => `
                <button class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${groupFilter === g ? 'bg-cyan-500 text-white shadow-md' : 'text-gray-400 hover:text-white'}"
                  onclick="window.setGroupFilter('${g}')">
                  ${g}
                </button>
              `).join('')}
            </div>

            <!-- Search Bar -->
            <div class="relative flex-1 md:w-64">
              <i class="fa-solid fa-magnifying-glass absolute left-3 top-3 text-gray-500 text-xs"></i>
              <input type="text" placeholder="Search camper, ID or RFID..." value="${searchQuery}" id="camperSearchInput"
                class="w-full bg-slate-900/90 border border-slate-800 text-xs text-white rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-cyan-500" />
            </div>

            <button onclick="window.openQrScannerModal()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/30">
              <i class="fa-solid fa-qrcode"></i> Scan QR Wristband
            </button>
          </div>
        </div>

        <!-- Camper Cards Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          ${filteredCampers.map(c => `
            <div class="glass-panel glass-panel-hover p-5 cursor-pointer flex flex-col justify-between" onclick="window.openCamperQrModal('${c.id}')">
              <div>
                <div class="flex items-start justify-between mb-3">
                  <img src="${c.photo}" alt="${c.name}" class="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-500/40 shadow-md" />
                  <span class="badge ${c.status === 'Checked In' ? 'badge-emerald' : 'badge-amber'}">${c.status}</span>
                </div>

                <h3 class="text-lg font-bold text-white">${c.name}</h3>
                <p class="text-xs font-semibold text-cyan-400">${c.group} • ${c.cabin}</p>

                <div class="mt-3 space-y-1.5 border-t border-slate-800/80 pt-3 text-xs">
                  <p class="text-gray-400 flex items-center justify-between">
                    <span>RFID Pass:</span> <span class="font-mono text-gray-200">${c.wristbandUid}</span>
                  </p>
                  <p class="text-gray-400 flex items-center justify-between">
                    <span>Current Zone:</span> <span class="font-medium text-emerald-400">${c.zone}</span>
                  </p>
                  <p class="text-gray-400 flex items-center justify-between">
                    <span>Allergies:</span> 
                    <span class="font-semibold ${c.allergies.includes('None') ? 'text-gray-300' : 'text-rose-400'}">
                      ${c.allergies.join(', ')}
                    </span>
                  </p>
                </div>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span class="text-gray-500">Age: ${c.age}</span>
                <span class="text-cyan-400 font-bold hover:underline flex items-center gap-1">
                  View Pass <i class="fa-solid fa-qrcode"></i>
                </span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Bind Search Input listener
    setTimeout(() => {
      const searchInput = document.getElementById('camperSearchInput');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value;
          renderCamperRoster(container);
        });
      }
    }, 50);
  }

  // Set Group Filter helper
  window.setGroupFilter = function(group) {
    groupFilter = group;
    renderCurrentView();
  };

  // Open Camper QR Badge Modal
  window.openCamperQrModal = function(camperId) {
    const camper = window.campData.campers.find(c => c.id === camperId);
    if (!camper) return;

    const modal = document.getElementById('qrModal');
    const content = document.getElementById('qrModalContent');

    content.innerHTML = `
      <div class="qr-badge-card p-6 text-center max-w-sm mx-auto">
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-bold text-cyan-400 uppercase tracking-widest">CampPulse Digital ID</span>
          <span class="badge badge-emerald">${camper.status}</span>
        </div>

        <img src="${camper.photo}" class="w-24 h-24 rounded-full object-cover mx-auto border-4 border-cyan-500/50 shadow-xl mb-3" />
        
        <h3 class="text-2xl font-extrabold text-white">${camper.name}</h3>
        <p class="text-xs text-gray-300 font-medium mb-1">${camper.group} • ${camper.cabin}</p>
        <p class="text-xs text-cyan-400 font-mono mb-4">UID: ${camper.wristbandUid}</p>

        <!-- Simulated SVG QR Code -->
        <div class="bg-white p-4 rounded-2xl inline-block shadow-lg mb-4">
          <svg width="140" height="140" viewBox="0 0 100 100" class="mx-auto">
            <path d="M0,0 h30 v30 h-30 z M10,10 h10 v10 h-10 z" fill="#0f172a" />
            <path d="M70,0 h30 v30 h-30 z M80,10 h10 v10 h-10 z" fill="#0f172a" />
            <path d="M0,70 h30 v30 h-30 z M10,80 h10 v10 h-10 z" fill="#0f172a" />
            <rect x="40" y="10" width="10" height="20" fill="#0f172a" />
            <rect x="10" y="40" width="30" height="10" fill="#0f172a" />
            <rect x="50" y="50" width="20" height="20" fill="#06b6d4" />
            <rect x="80" y="40" width="10" height="30" fill="#0f172a" />
            <rect x="40" y="80" width="20" height="10" fill="#0f172a" />
          </svg>
        </div>

        <div class="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-left text-xs space-y-1 mb-4">
          <p class="text-gray-400"><strong class="text-gray-200">Medical Alert:</strong> ${camper.medicalAlert}</p>
          <p class="text-gray-400"><strong class="text-gray-200">Allergies:</strong> ${camper.allergies.join(', ')}</p>
          <p class="text-gray-400"><strong class="text-gray-200">Emergency:</strong> ${camper.emergencyContact}</p>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="window.simulateCheckInTap('${camper.id}')" class="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all">
            Simulate Wristband Tap
          </button>
          <button onclick="document.getElementById('qrModal').classList.add('hidden')" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-gray-300 font-bold text-xs">
            Close
          </button>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  };

  // Simulate Wristband Scanner Tap
  window.simulateCheckInTap = function(camperId) {
    const camper = window.campData.campers.find(c => c.id === camperId);
    if (!camper) return;

    camper.status = camper.status === 'Checked In' ? 'In Transit' : 'Checked In';
    alert(` Wristband Scan Success! ${camper.name} status updated to: ${camper.status}`);
    document.getElementById('qrModal').classList.add('hidden');
    renderCurrentView();
  };

  // Open QR Scanner Simulator
  window.openQrScannerModal = function() {
    const modal = document.getElementById('qrModal');
    const content = document.getElementById('qrModalContent');

    content.innerHTML = `
      <div class="glass-panel p-6 text-center max-w-md mx-auto">
        <h3 class="text-xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <i class="fa-solid fa-camera text-cyan-400"></i> RFID / QR Wristband Scanner
        </h3>
        <p class="text-xs text-gray-400 mb-4">Simulate scanning a camper's RFID wristband at an activity gate or dining hall.</p>

        <div class="w-full h-48 bg-slate-950 rounded-2xl border-2 stroke-dasharray border-cyan-500/50 flex flex-col items-center justify-center relative overflow-hidden mb-4">
          <div class="w-44 h-1 bg-cyan-400 shadow-[0_0_15px_#06b6d4] animate-bounce mb-2"></div>
          <p class="text-xs text-cyan-300 font-mono">ALIGN WRISTBAND QR CODE HERE</p>
        </div>

        <p class="text-xs text-gray-400 font-bold mb-2">Select Camper Wristband to Simulate:</p>
        <div class="space-y-2 mb-4 max-h-36 overflow-y-auto">
          ${window.campData.campers.map(c => `
            <button onclick="window.openCamperQrModal('${c.id}')" class="w-full text-left p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-xs transition-all">
              <span class="font-semibold text-white">${c.name}</span>
              <span class="font-mono text-cyan-400">${c.wristbandUid}</span>
            </button>
          `).join('')}
        </div>

        <button onclick="document.getElementById('qrModal').classList.add('hidden')" class="w-full py-2.5 rounded-xl bg-slate-800 text-xs font-bold text-gray-300">
          Close Scanner
        </button>
      </div>
    `;

    modal.classList.remove('hidden');
  };

  /* ==========================================================================
     4. DYNAMIC ACTIVITY SCHEDULE PLANNER
     ========================================================================== */
  function renderSchedulePlanner(container) {
    container.innerHTML = `
      <div class="space-y-6">
        <div class="glass-panel p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
              <i class="fa-solid fa-calendar-check text-cyan-400"></i> Dynamic Activity & Weather Contingency Timetable
            </h2>
            <p class="text-xs text-gray-400">Automated instructor assignment & weather contingency auto-switcher.</p>
          </div>

          <div class="flex items-center gap-3">
            <span class="badge ${activeWeather === 'Clear' ? 'badge-emerald' : 'badge-amber'}">
              Weather Mode: ${activeWeather}
            </span>
          </div>
        </div>

        <div class="glass-panel p-6">
          <div class="space-y-4">
            ${window.campData.activities.map(act => {
              const isSwapped = activeWeather !== 'Clear' && act.weatherRequirement.includes('Outdoor');
              return `
                <div class="p-5 rounded-2xl ${isSwapped ? 'bg-amber-950/30 border-2 border-amber-500/40' : 'bg-slate-900/60 border border-slate-800'} transition-all">
                  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div class="flex items-start gap-4">
                      <div class="w-12 h-12 rounded-2xl ${isSwapped ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'} flex items-center justify-center font-bold text-lg">
                        <i class="fa-solid ${isSwapped ? 'fa-cloud-showers-heavy' : 'fa-sun'}"></i>
                      </div>
                      <div>
                        <div class="flex items-center gap-2">
                          <span class="text-xs font-mono font-semibold text-cyan-300">${act.time}</span>
                          <span class="badge badge-purple">${act.group}</span>
                          ${isSwapped ? '<span class="badge badge-amber"><i class="fa-solid fa-arrows-rotate"></i> WEATHER SWAPPED</span>' : ''}
                        </div>
                        <h3 class="text-lg font-bold text-white mt-1">
                          ${isSwapped ? act.backupTitle : act.title}
                        </h3>
                        <p class="text-xs text-gray-400 mt-1 flex items-center gap-4">
                          <span><i class="fa-solid fa-location-dot text-amber-400"></i> ${isSwapped ? act.backupLocation : act.location}</span>
                          <span><i class="fa-solid fa-user-tie text-emerald-400"></i> Lead: ${act.instructor}</span>
                        </p>
                      </div>
                    </div>

                    <div class="text-right">
                      <p class="text-xs text-gray-400 font-medium">Requirement:</p>
                      <span class="text-xs font-semibold text-gray-200">${act.weatherRequirement}</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     5. MEDICAL HUB & DIETARY SAFETY MATRIX
     ========================================================================== */
  function renderMedicalHub(container) {
    container.innerHTML = `
      <div class="space-y-6">
        <div class="glass-panel p-5">
          <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
            <i class="fa-solid fa-kit-medical text-rose-400"></i> Medical Center & Allergy Matrix Hub
          </h2>
          <p class="text-xs text-gray-400">Real-time allergy monitoring, EpiPen registry, and medication schedules.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Allergy & Medical Alert Matrix -->
          <div class="lg:col-span-2 glass-panel p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-shield-halved text-amber-400"></i> Camper Medical & Allergy Registry
            </h3>

            <div class="overflow-x-auto">
              <table class="custom-table">
                <thead>
                  <tr>
                    <th>Camper</th>
                    <th>Group / Cabin</th>
                    <th>Allergies</th>
                    <th>Medical Alert & Action</th>
                    <th>EpiPen Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${window.campData.campers.map(c => `
                    <tr>
                      <td class="font-bold text-white flex items-center gap-2">
                        <img src="${c.photo}" class="w-8 h-8 rounded-full object-cover" />
                        ${c.name}
                      </td>
                      <td class="text-xs text-gray-300">${c.group}<br><span class="text-gray-500">${c.cabin}</span></td>
                      <td>
                        <span class="badge ${c.allergies.includes('None') ? 'badge-emerald' : 'badge-rose'}">
                          ${c.allergies.join(', ')}
                        </span>
                      </td>
                      <td class="text-xs text-gray-300 font-medium">${c.medicalAlert}</td>
                      <td>
                        ${c.allergies.some(a => a.toLowerCase().includes('peanut') || a.toLowerCase().includes('bee')) ? 
                          '<span class="badge badge-amber"><i class="fa-solid fa-syringe"></i> EpiPen Assigned</span>' : 
                          '<span class="text-xs text-gray-500">Standard</span>'}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Medication Log Feed -->
          <div class="glass-panel p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <i class="fa-solid fa-pills text-cyan-400"></i> Daily Medication Log
            </h3>

            <div class="space-y-3">
              ${window.campData.medicalLogs.map(log => `
                <div class="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-xs font-bold text-white">${log.camperName}</span>
                    <span class="text-[10px] font-mono text-cyan-400">${log.timestamp}</span>
                  </div>
                  <p class="text-xs text-gray-300">${log.detail}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     6. INVENTORY & GEAR MANAGER
     ========================================================================== */
  function renderInventoryManager(container) {
    container.innerHTML = `
      <div class="space-y-6">
        <div class="glass-panel p-5 flex items-center justify-between">
          <div>
            <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
              <i class="fa-solid fa-boxes-packing text-cyan-400"></i> Gear, Equipment & Ration Inventory
            </h2>
            <p class="text-xs text-gray-400">Track kayaks, safety vests, medical kits, and food supplies in real time.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${window.campData.inventory.map(item => `
            <div class="glass-panel glass-panel-hover p-5">
              <div class="flex items-start justify-between mb-3">
                <span class="badge badge-cyan">${item.category}</span>
                <span class="text-xs text-gray-400 font-mono">${item.id}</span>
              </div>

              <h3 class="text-lg font-bold text-white mb-2">${item.item}</h3>

              <div class="space-y-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
                <div class="flex justify-between">
                  <span class="text-gray-400">Total Stock:</span>
                  <span class="font-bold text-white">${item.total} ${item.unit}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Available Now:</span>
                  <span class="font-bold text-emerald-400">${item.available} ${item.unit}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Checked Out:</span>
                  <span class="font-bold text-amber-400">${item.checkedOut} ${item.unit}</span>
                </div>
              </div>

              <div class="mt-4 flex items-center gap-2">
                <button onclick="window.handleGearCheckout('${item.id}', -1)" class="flex-1 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-all">
                  Check Out 1
                </button>
                <button onclick="window.handleGearCheckout('${item.id}', 1)" class="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-gray-300 font-bold text-xs transition-all">
                  Return 1
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Handle Gear Check Out / In
  window.handleGearCheckout = function(itemId, delta) {
    const item = window.campData.inventory.find(i => i.id === itemId);
    if (!item) return;

    if (delta === -1 && item.available > 0) {
      item.available -= 1;
      item.checkedOut += 1;
    } else if (delta === 1 && item.checkedOut > 0) {
      item.available += 1;
      item.checkedOut -= 1;
    }

    renderCurrentView();
  };

  /* ==========================================================================
     7. AI CO-PILOT & PARENT DIGEST VIEW
     ========================================================================== */
  function renderAiCopilotView(container) {
    const mealPlan = AiEngine.generateSmartMealPlan(window.campData.campers);
    const sampleCamper = window.campData.campers[0];
    const parentDigest = AiEngine.generateParentDigest(sampleCamper);

    container.innerHTML = `
      <div class="space-y-6">
        <div class="glass-panel p-5">
          <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
            <i class="fa-solid fa-robot text-purple-400"></i> AI Camp Operations Co-Pilot
          </h2>
          <p class="text-xs text-gray-400">Smart meal generator, automated parent email digests, and emergency AI advisor.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- AI Meal Planner -->
          <div class="glass-panel p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-bold text-white flex items-center gap-2">
                <i class="fa-solid fa-utensils text-amber-400"></i> AI Daily Meal Planner (${mealPlan.date})
              </h3>
              <span class="badge badge-emerald">Nut-Free Certified</span>
            </div>

            <div class="space-y-4">
              <div class="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <h4 class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">Breakfast (08:00 AM)</h4>
                <p class="text-sm font-semibold text-white">${mealPlan.breakfast.main}</p>
                <p class="text-xs text-emerald-400 mt-1">Allergen Alt: ${mealPlan.breakfast.allergenAlternative}</p>
                <p class="text-[11px] text-gray-400 mt-1 italic">${mealPlan.breakfast.safetyNote}</p>
              </div>

              <div class="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <h4 class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">Lunch (12:30 PM)</h4>
                <p class="text-sm font-semibold text-white">${mealPlan.lunch.main}</p>
                <p class="text-xs text-emerald-400 mt-1">Allergen Alt: ${mealPlan.lunch.allergenAlternative}</p>
                <p class="text-[11px] text-gray-400 mt-1 italic">${mealPlan.lunch.safetyNote}</p>
              </div>

              <div class="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
                <h4 class="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">Dinner (06:30 PM)</h4>
                <p class="text-sm font-semibold text-white">${mealPlan.dinner.main}</p>
                <p class="text-xs text-emerald-400 mt-1">Allergen Alt: ${mealPlan.dinner.allergenAlternative}</p>
                <p class="text-[11px] text-gray-400 mt-1 italic">${mealPlan.dinner.safetyNote}</p>
              </div>
            </div>
          </div>

          <!-- AI Parent Digest Preview -->
          <div class="glass-panel p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-white flex items-center gap-2">
                  <i class="fa-solid fa-paper-plane text-cyan-400"></i> AI Parent Daily Update Digest Generator
                </h3>
                <span class="badge badge-cyan">Automated Dispatch</span>
              </div>

              <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-gray-300 overflow-y-auto max-h-80">
                <p class="text-cyan-400 mb-2 font-bold">${parentDigest.subject}</p>
                <div class="border-t border-slate-800 pt-2">
                  ${parentDigest.bodyHtml}
                </div>
              </div>
            </div>

            <button onclick="alert(' Dispatching AI Parent Updates to all registered parent email addresses!')" class="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white font-bold text-xs transition-all shadow-lg">
              <i class="fa-solid fa-paper-plane mr-2"></i> Broadcast Daily Digest to All Parents
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     8. FINANCE & PARENT PORTAL VIEW
     ========================================================================== */
  function renderFinanceView(container) {
    const totalTuitionCollected = "$48,500.00";
    const totalTuckShopBalance = "$292.50";

    container.innerHTML = `
      <div class="space-y-6">
        <div class="glass-panel p-5">
          <h2 class="text-xl font-extrabold text-white flex items-center gap-2">
            <i class="fa-solid fa-coins text-amber-400"></i> Finance, Tuck-Shop & Billing Hub
          </h2>
          <p class="text-xs text-gray-400">Tuition balances, cashless wristband tuck-shop accounts, and parent billing.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="glass-panel p-5">
            <p class="text-xs text-gray-400 uppercase font-semibold">Total Tuition Revenue</p>
            <h3 class="text-2xl font-extrabold text-emerald-400 mt-1">${totalTuitionCollected}</h3>
            <p class="text-xs text-gray-500 mt-1">100% Cleared for Session 1</p>
          </div>

          <div class="glass-panel p-5">
            <p class="text-xs text-gray-400 uppercase font-semibold">Camper Tuck-Shop Funds</p>
            <h3 class="text-2xl font-extrabold text-cyan-400 mt-1">${totalTuckShopBalance}</h3>
            <p class="text-xs text-gray-500 mt-1">Available across RFID wristbands</p>
          </div>

          <div class="glass-panel p-5">
            <p class="text-xs text-gray-400 uppercase font-semibold">Gear Rental Add-ons</p>
            <h3 class="text-2xl font-extrabold text-purple-400 mt-1">$3,420.00</h3>
            <p class="text-xs text-gray-500 mt-1">Kayaks & climbing gear rentals</p>
          </div>
        </div>

        <div class="glass-panel p-6">
          <h3 class="text-lg font-bold text-white mb-4">Camper Tuck-Shop RFID Balances</h3>
          <table class="custom-table">
            <thead>
              <tr>
                <th>Camper</th>
                <th>RFID Wristband</th>
                <th>Tuck Shop Balance</th>
                <th>Quick Reload Action</th>
              </tr>
            </thead>
            <tbody>
              ${window.campData.campers.map(c => `
                <tr>
                  <td class="font-bold text-white flex items-center gap-2">
                    <img src="${c.photo}" class="w-7 h-7 rounded-full object-cover" />
                    ${c.name}
                  </td>
                  <td class="font-mono text-cyan-400 text-xs">${c.wristbandUid}</td>
                  <td class="font-bold text-emerald-400">$${c.tuckShopBalance.toFixed(2)}</td>
                  <td>
                    <button onclick="window.reloadTuckShop('${c.id}')" class="px-3 py-1 bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-300 text-xs font-semibold rounded-lg border border-cyan-500/40">
                      + $20.00 Reload
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Reload Tuck Shop balance
  window.reloadTuckShop = function(camperId) {
    const camper = window.campData.campers.find(c => c.id === camperId);
    if (camper) {
      camper.tuckShopBalance += 20.00;
      alert(` Reloaded $20.00 onto ${camper.name}'s wristband! New balance: $${camper.tuckShopBalance.toFixed(2)}`);
      renderCurrentView();
    }
  };
});
