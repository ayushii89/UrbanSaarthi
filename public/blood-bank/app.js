document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const btnLogin = document.getElementById('btn-submit-login');
  const btnLogout = document.getElementById('btn-logout');
  const sidebar = document.getElementById('sidebar');

  // Removed topHeader as it was deleted from HTML


  const screens = {
    login: document.getElementById('screen-login'),
    dashboard: document.getElementById('screen-dashboard'),
    database: document.getElementById('screen-database'),
    postReq: document.getElementById('screen-post-req'),
    analytics: document.getElementById('screen-analytics'),
    massNotify: document.getElementById('screen-mass-notify'),
    tracker: document.getElementById('screen-tracker'),
  };

  const navMenuItems = document.querySelectorAll('.menu-item[data-target]');
  const navTargets = document.querySelectorAll('.nav-target');
  let isChartsRendered = false;

  // Animation utility for numbers
  const animateValue = (id, target, duration = 1000) => {
    const obj = document.getElementById(id);
    if (!obj) return;

    // Remove non-numeric characters for calculation
    const currentVal = parseInt(obj.innerText.replace(/,/g, '')) || 0;
    const startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const val = Math.floor(progress * (target - 0) + 0);
      obj.innerHTML = val.toLocaleString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = target.toLocaleString();
        obj.classList.add('animate-count');
      }
    };
    window.requestAnimationFrame(step);
  };

  // Function to switch active screen
  const switchScreen = (targetId) => {
    // Hide all screens
    Object.values(screens).forEach(screen => {
      if (screen) screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(targetId);
    if (targetScreen) {
      targetScreen.classList.add('active');
    }

    // Update Sidebar Active State
    navMenuItems.forEach(item => {
      if (item.getAttribute('data-target') === targetId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Special logic for Analytics loading Chart.js
    if (targetId === 'screen-analytics' && !isChartsRendered) {
      renderCharts();
      isChartsRendered = true;
    }

    // Scroll to top
    document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' });

    // Animate stats if dashboard is shown
    if (targetId === 'screen-dashboard') {
      setTimeout(() => {
        animateValue('stat-donors', 284719);
        animateValue('stat-available', 189234);
        animateValue('stat-requests', 3);
        animateValue('stat-donations', 847);
        animateValue('stat-pending', 234);
        animateValue('stat-lives', 1247);

        // Animate Blood Group Counts
        animateValue('donors-a-plus', 42847);
        animateValue('donors-a-minus', 8234);
        animateValue('donors-b-plus', 38921);
        animateValue('donors-b-minus', 6847);
        animateValue('donors-o-plus', 67234);
        animateValue('donors-o-minus', 4123);
        animateValue('donors-ab-plus', 18472);
        animateValue('donors-ab-minus', 2847);
      }, 300);
    }
  };

  // Live Data Simulation
  setInterval(() => {
    if (screens.dashboard.classList.contains('active')) {
      const stats = ['stat-donors', 'donors-a-plus', 'donors-b-plus', 'donors-o-plus'];
      const randomId = stats[Math.floor(Math.random() * stats.length)];
      const obj = document.getElementById(randomId);
      if (obj) {
        let val = parseInt(obj.innerText.replace(/,/g, ''));
        val += Math.floor(Math.random() * 2) + 1; // Increment by 1-2
        obj.innerText = val.toLocaleString();

        // Add a brief highlight flash
        obj.style.color = 'var(--saffron)';
        setTimeout(() => obj.style.color = '', 500);
      }
    }
  }, 5000); // Every 5 seconds

  // Login action
  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      const usernameInput = document.getElementById('login-username').value;
      const pwdInput = document.getElementById('login-password').value;

      if (usernameInput !== 'hospital named.us' || pwdInput !== 'pass123') {
        alert('Invalid credentials. Please use ID: hospital named.us and Password: pass123');
        return;
      }

      const hospitalSelect = document.getElementById('login-hospital-select');
      const selectedHospitalName = hospitalSelect ? hospitalSelect.value : 'LNJP Hospital';

      // Simulate login delay
      btnLogin.innerHTML = 'Authenticating... <span class="pulse-red"></span>';
      // Hide login screen components
      screens.login.classList.remove('active');

      // Show Sidebar
      sidebar.style.display = 'flex';

      // Update Names
      const sidebarHospital = document.getElementById('sidebar-hospital-name');

      if (sidebarHospital) sidebarHospital.innerText = `🏥 ${selectedHospitalName}`;

      // Show Rakt AI Widget
      const aiWidget = document.getElementById('rakt-ai-widget');
      if (aiWidget) {
        aiWidget.style.display = 'block';

        // Trigger AI Message after 1.5s
        setTimeout(() => {
          const badge = document.getElementById('rakt-badge');
          const msgContainer = document.getElementById('rakt-msg-container');
          if (badge) badge.style.display = 'flex';

          // Add initial message
          if (msgContainer && !msgContainer.querySelector('.incoming')) {
            msgContainer.innerHTML += `
                <div class="rakt-msg incoming">
                  <div class="msg-avatar">🩸</div>
                  <div class="msg-bubble">
                    <div style="color:var(--saffron); font-size:11px; font-weight:bold; margin-bottom:4px;">रक्त Alert</div>
                    Hello Dr. Verma. ${selectedHospitalName} O- blood stock has dropped to critically low levels (4,123 units). Do you want me to initiate an emergency donor scan in Ward 47?
                  </div>
                </div>
              `;
            msgContainer.scrollTop = msgContainer.scrollHeight;
          }
        }, 1500);
      }

      // Switch to Dashboard
      switchScreen('screen-dashboard');
    });
  }

  // Widget Toggle Logic
  const aiToggle = document.getElementById('rakt-ai-toggle');
  const aiBody = document.getElementById('rakt-ai-body');
  if (aiToggle && aiBody) {
    aiToggle.addEventListener('click', () => {
      const isHidden = aiBody.style.display === 'none';
      aiBody.style.display = isHidden ? 'flex' : 'none';
      if (isHidden) {
        document.getElementById('rakt-badge').style.display = 'none'; // Clear badge
        const msgContainer = document.getElementById('rakt-msg-container');
        if (msgContainer) msgContainer.scrollTop = msgContainer.scrollHeight;
      }
    });
  }

  // Rakt Chat Input Logic
  const btnRaktSend = document.getElementById('btn-rakt-send');
  const raktChatInput = document.getElementById('rakt-chat-input');

  const sendRaktMessage = () => {
    const text = raktChatInput.value.trim();
    if (!text) return;
    const msgContainer = document.getElementById('rakt-msg-container');

    // Add User Message
    msgContainer.innerHTML += `
      <div class="rakt-msg outgoing">
        <div class="msg-bubble" style="color:white;">${text}</div>
      </div>
    `;
    raktChatInput.value = '';
    msgContainer.scrollTop = msgContainer.scrollHeight;

    // Simulate Rakt Response / Call Gemini API
    const API_KEY = 'AIzaSyBXLVQO85TKBCZnx_Xx8jKoXSvMJrAvqHw';

    // Add temporary loading message
    const tempId = 'msg-' + Date.now();
    msgContainer.innerHTML += `
      <div class="rakt-msg incoming" id="${tempId}">
        <div class="msg-avatar">🩸</div>
        <div class="msg-bubble">
          <div style="color:var(--saffron); font-size:11px; font-weight:bold; margin-bottom:4px;">रक्त Alert</div>
          <span style="opacity: 0.7;">Analyzing request...</span>
        </div>
      </div>
    `;
    msgContainer.scrollTop = msgContainer.scrollHeight;

    fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + API_KEY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: "You are 'रक्त AI', an intelligent Blood Bank management assistant for hospital staff. Keep responses concise, professional, and helpful. IMPORTANT: Format your responses with simple HTML tags like <b> for bolding and <br> for new breaks. Do NOT use Markdown." }]
        },
        contents: [
          { role: 'user', parts: [{ text }] }
        ],
        generationConfig: {
          temperature: 0.3
        }
      })
    })
      .then(res => res.json())
      .then(data => {
        document.getElementById(tempId).remove();
        const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I was unable to process that request.";
        msgContainer.innerHTML += `
        <div class="rakt-msg incoming">
          <div class="msg-avatar">🩸</div>
          <div class="msg-bubble">
            <div style="color:var(--saffron); font-size:11px; font-weight:bold; margin-bottom:4px;">रक्त AI</div>
            ${aiResponse}
          </div>
        </div>
      `;
        msgContainer.scrollTop = msgContainer.scrollHeight;
      })
      .catch(err => {
        document.getElementById(tempId).remove();
        console.error(err);
        msgContainer.innerHTML += `
        <div class="rakt-msg incoming">
          <div class="msg-avatar">🩸</div>
          <div class="msg-bubble" style="color:var(--red);">
            Connection error. Please try again later.
          </div>
        </div>
      `;
        msgContainer.scrollTop = msgContainer.scrollHeight;
      });
  };

  if (btnRaktSend && raktChatInput) {
    btnRaktSend.addEventListener('click', sendRaktMessage);
    raktChatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendRaktMessage();
    });
  }

  const handleLogout = () => {
    sidebar.style.display = 'none';
    const aiWidget = document.getElementById('rakt-ai-widget');
    if (aiWidget) aiWidget.style.display = 'none';
    switchScreen('screen-login');
  };

  if (btnLogout) btnLogout.addEventListener('click', handleLogout);

  // Sidebar navigation clicks
  navMenuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-target');
      if (target) switchScreen(target);
    });
  });

  // Generic nav-target clicks (buttons, back buttons)
  navTargets.forEach(item => {
    item.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-target');
      if (target) switchScreen(target);
    });
  });

  // Filter Pills selection
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      const parent = e.target.parentElement;
      if (parent.classList.contains('multi-pill-selector')) {
        e.target.classList.toggle('active');
        if (e.target.innerText.includes('✓')) {
          e.target.innerText = e.target.innerText.replace(' ✓', '');
        } else if (e.target.classList.contains('active')) {
          e.target.innerText = e.target.innerText + ' ✓';
        }
      } else {
        parent.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        e.target.classList.add('active');
      }
    });
  });

  // Mass Notification Form Submit Simulation
  const btnFireNotification = document.getElementById('btn-fire-notification');
  if (btnFireNotification) {
    btnFireNotification.addEventListener('click', () => {
      btnFireNotification.innerHTML = 'Sending...';
      btnFireNotification.style.opacity = '0.7';
      btnFireNotification.disabled = true;

      setTimeout(() => {
        btnFireNotification.style.display = 'none';
        const successState = document.getElementById('success-state');
        if (successState) successState.style.display = 'flex';

        // Animate counter
        const confCounter = document.getElementById('conf-counter');
        let count = 247;
        const interval = setInterval(() => {
          count += Math.floor(Math.random() * 5);
          if (count > 280) clearInterval(interval);
          if (confCounter) confCounter.innerText = count.toLocaleString();
        }, 800);
      }, 1500);
    });
  }

  // Dashboard Send Alert buttons
  const alertButtons = document.querySelectorAll('.blood-card button');
  alertButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const originalText = e.target.innerText;
      e.target.innerHTML = 'Sending... <span class="pulse-red" style="display:inline-block;width:6px;height:6px;margin-left:4px;"></span>';
      e.target.disabled = true;
      e.target.style.opacity = '0.7';
      e.target.style.transition = 'all 0.3s ease';

      setTimeout(() => {
        e.target.innerHTML = '✅ Alert Sent';
        e.target.style.opacity = '1';

        // Change styles to indicate success
        e.target.classList.remove('btn-outline-saffron', 'btn-primary-red');
        e.target.style.background = 'rgba(29, 181, 16, 0.1)';
        e.target.style.borderColor = 'var(--green)';
        e.target.style.color = 'var(--green)';

        // Revert back after 3 seconds
        setTimeout(() => {
          e.target.innerHTML = originalText;
          e.target.disabled = false;
          e.target.style.background = '';
          e.target.style.borderColor = '';
          e.target.style.color = '';
          if (originalText.includes('Emergency')) {
            e.target.classList.add('btn-primary-red');
          } else {
            e.target.classList.add('btn-outline-saffron');
          }
        }, 3000);
      }, 1200);
    });
  });

  // AI Donor Scan Simulation (Screen 4)
  const btnRunAi = document.getElementById('btn-run-ai');
  if (btnRunAi) {
    btnRunAi.addEventListener('click', () => {
      const resultsCard = document.getElementById('ai-results-card');
      const progressBar = document.getElementById('ai-scan-progress');
      const scanTime = document.getElementById('ai-scan-time');
      const scanStatus = document.getElementById('ai-scan-status');

      const r1 = document.getElementById('ring-1');
      const r2 = document.getElementById('ring-2');
      const r3 = document.getElementById('ring-3');

      btnRunAi.style.display = 'none';
      resultsCard.style.display = 'block';
      setTimeout(() => resultsCard.style.opacity = '1', 50);

      let progress = 0;
      let timeX = 0;
      let step = 0;

      const interval = setInterval(() => {
        progress += Math.random() * 8;
        timeX += 0.1;

        if (progress > 100) progress = 100;

        progressBar.style.width = `${progress}%`;
        scanTime.innerText = `${timeX.toFixed(1)}s`;

        // Simulate scanning rings
        if (progress > 20 && step === 0) {
          r1.style.borderColor = 'var(--saffron)';
          document.getElementById('ai-ring1-text').innerText = 'Ring 1 (1000m): 234';
          step++;
        }
        if (progress > 50 && step === 1) {
          r2.style.borderColor = 'var(--saffron)';
          document.getElementById('ai-ring2-text').innerText = 'Ring 2 (3000m): 613';
          scanStatus.innerText = 'Cross-referencing eligibility...';
          step++;
        }
        if (progress > 80 && step === 2) {
          r3.style.borderColor = 'var(--saffron)';
          document.getElementById('ai-ring3-text').innerText = 'Ring 3 (5000m): 847';
          scanStatus.innerText = 'Finalizing target list...';
          step++;
        }

        if (progress === 100) {
          clearInterval(interval);
          scanStatus.innerHTML = '✅ Scan Complete: 847 Matches Found';
          scanStatus.style.color = 'var(--green)';

          // Animate numbers
          document.getElementById('ai-stat-total').innerText = '38,921';
          document.getElementById('ai-stat-eligible').innerText = '24,847';
          document.getElementById('ai-stat-nearby').innerText = '1,247';
          document.getElementById('ai-stat-notify').innerText = '847';
        }
      }, 100);
    });
  }

  // Chart Rendering function (Screen 5)
  function renderCharts() {
    // Colors mapped to theme
    const colors = {
      saffron: '#10b981',
      green: '#10b981',
      red: '#EF4444',
      amber: '#F59E0B',
      blue: '#3b82f6',
      purple: '#8B5CF6',
      card: '#ffffff',
      border: 'rgba(0, 0, 0, 0.08)',
      text: '#0f172a'
    };

    // 1. Donut Chart (Blood Groups)
    const ctxDonut = document.getElementById('donutChart');
    if (ctxDonut) {
      new Chart(ctxDonut, {
        type: 'doughnut',
        data: {
          labels: ['O+', 'A+', 'B+', 'AB+', 'A-', 'B-', 'O-', 'AB-'],
          datasets: [{
            data: [67234, 42847, 38921, 18472, 8234, 6847, 4123, 2847],
            backgroundColor: [
              colors.green,
              colors.blue,
              colors.saffron,
              colors.purple,
              colors.blue,
              colors.saffron,
              colors.red,
              colors.red
            ],
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '80%',
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: colors.card,
              titleColor: colors.text,
              bodyColor: colors.text,
              borderColor: colors.border,
              borderWidth: 1,
              padding: 12
            }
          }
        }
      });
    }

    // 2. Line Chart (Activity over time)
    const ctxLine = document.getElementById('lineChart');
    if (ctxLine) {
      new Chart(ctxLine, {
        type: 'line',
        data: {
          labels: ['1 Mar', '2 Mar', '3 Mar', '4 Mar', '5 Mar', '6 Mar', '7 Mar', '8 Mar', '9 Mar', '10 Mar'],
          datasets: [{
            label: 'Donations Collected',
            data: [18, 24, 20, 32, 28, 42, 38, 45, 36, 48],
            borderColor: colors.saffron,
            backgroundColor: 'rgba(255, 107, 0, 0.1)',
            borderWidth: 2,
            pointBackgroundColor: colors.saffron,
            pointBorderColor: colors.card,
            pointBorderWidth: 2,
            pointRadius: 4,
            fill: true,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: colors.card,
              titleColor: colors.text,
              bodyColor: colors.text,
              borderColor: colors.border,
              borderWidth: 1,
              padding: 12
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: colors.border, drawBorder: false },
              ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } }
            },
            x: {
              grid: { display: false, drawBorder: false },
              ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } }
            }
          }
        }
      });
    }
  }

  // Initial dashboard load (since login is bypassed)
  if (sidebar.style.display === 'flex') {
    switchScreen('screen-dashboard');
  }

});
