// Minijuegos retro de La tiendita de la esquina:
// 1. Dar cambio contra reloj
// 2. Acomodar mercancía
// 3. Espantar al perro
// 4. Cascarita en la calle
// 5. Robo caricaturesco en "Bodega La Ahorradora" (sigilo, guardias y persecución de municipales)

export function mountMinigames({
  dialogEl,
  titleEl,
  bodyEl,
  onReward,
  onPenalty,
  playSuccess,
  playFail,
}) {
  let activeCleanup = null;

  function close() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    dialogEl.close();
  }

  function openMenu() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    titleEl.textContent = 'Minijuegos del barrio';
    bodyEl.innerHTML = `
      <div class="mg-menu">
        <button type="button" class="retro-btn" data-mg="cambio">Dar cambio contra reloj</button>
        <button type="button" class="retro-btn" data-mg="acomodar">Acomodar mercancía</button>
        <button type="button" class="retro-btn" data-mg="perro">Espantar al perro</button>
        <button type="button" class="retro-btn" data-mg="cascarita">Cascarita en la cancha</button>
        <button type="button" class="retro-btn btn-reject" data-mg="robo">Robo en Bodega La Ahorradora</button>
      </div>
    `;
    bodyEl.querySelectorAll('[data-mg]').forEach((btn) => {
      btn.addEventListener('click', () => start(btn.dataset.mg));
    });
    if (!dialogEl.open) dialogEl.showModal();
  }

  function start(id) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    if (!dialogEl.open) dialogEl.showModal();

    if (id === 'cambio') startCambio();
    else if (id === 'acomodar') startAcomodar();
    else if (id === 'perro') startPerro();
    else if (id === 'cascarita') startCascarita();
    else if (id === 'robo') startRoboBodega();
  }

  // 1. Dar cambio contra reloj
  function startCambio() {
    titleEl.textContent = 'Dar cambio contra reloj';
    const paid = [50, 100, 200][Math.floor(Math.random() * 3)];
    const total = Math.floor(Math.random() * (paid - 12)) + 7;
    const target = paid - total;
    let given = 0;
    let timeLeft = 12;

    bodyEl.innerHTML = `
      <div class="mg-box">
        <p>El cliente pagó con <strong>$${paid}</strong> por una cuenta de <strong>$${total}</strong>.</p>
        <p>Cambio exacto: <strong>$${target}</strong> | Llevas: <strong id="mg-given">$0</strong></p>
        <p>Tiempo: <strong id="mg-timer">12s</strong></p>
        <div class="mg-coins">
          ${[20, 10, 5, 2, 1].map((v) => `<button type="button" class="retro-btn" data-val="${v}">+$${v}</button>`).join('')}
          <button type="button" class="retro-btn btn-reject" id="mg-reset">Reiniciar</button>
        </div>
      </div>
    `;

    const givenEl = bodyEl.querySelector('#mg-given');
    const timerEl = bodyEl.querySelector('#mg-timer');

    const interval = setInterval(() => {
      timeLeft -= 1;
      timerEl.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(interval);
        playFail();
        bodyEl.innerHTML = `<p>¡Se acabó el tiempo! No diste el cambio a tiempo.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
      }
    }, 1000);

    activeCleanup = () => clearInterval(interval);

    bodyEl.querySelector('#mg-reset').addEventListener('click', () => {
      given = 0;
      givenEl.textContent = '$0';
    });

    bodyEl.querySelectorAll('[data-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        given += Number(btn.dataset.val);
        givenEl.textContent = `$${given}`;
        if (given === target) {
          clearInterval(interval);
          playSuccess();
          onReward({ pesos: 15, rep: 2, label: '¡Cambio exacto! +$15 y +2% Rep' });
          bodyEl.innerHTML = `<p>¡Cambio exacto! Ganaste <strong>+$15</strong> y <strong>+2% Reputación</strong>.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
          bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
        } else if (given > target) {
          given = 0;
          givenEl.textContent = '$0 (Te pasaste)';
          playFail();
        }
      });
    });
  }

  // 2. Acomodar mercancía
  function startAcomodar() {
    titleEl.textContent = 'Acomodar mercancía';
    const items = ['Chicles', 'Refresco', 'Papitas', 'Tortillas'];
    let current = [...items].sort(() => Math.random() - 0.5);
    if (current.every((v, i) => v === items[i])) {
      [current[0], current[1]] = [current[1], current[0]];
    }
    let selectedIdx = null;
    let timeLeft = 14;

    bodyEl.innerHTML = `
      <div class="mg-box">
        <p>Ordena los productos en su lugar: <strong>${items.join(' • ')}</strong></p>
        <p>Tiempo: <strong id="mg-timer">14s</strong></p>
        <div id="mg-slots" class="mg-slots"></div>
      </div>
    `;

    const slotsEl = bodyEl.querySelector('#mg-slots');
    const timerEl = bodyEl.querySelector('#mg-timer');

    function renderSlots() {
      slotsEl.innerHTML = '';
      current.forEach((name, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'retro-btn';
        btn.textContent = `${idx + 1}. ${name}`;
        if (selectedIdx === idx) btn.style.borderColor = '#4be374';
        btn.addEventListener('click', () => {
          if (selectedIdx === null) {
            selectedIdx = idx;
            renderSlots();
          } else {
            [current[selectedIdx], current[idx]] = [current[idx], current[selectedIdx]];
            selectedIdx = null;
            renderSlots();
            if (current.every((v, i) => v === items[i])) {
              clearInterval(interval);
              playSuccess();
              onReward({ pesos: 12, stockBonus: 3, label: '¡Estante ordenado! +$12 y +3 pzas' });
              bodyEl.innerHTML = `<p>¡Mercancía acomodada! Ganaste <strong>+$12</strong> y <strong>+3 pzas</strong> de inventario.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
              bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
            }
          }
        });
        slotsEl.appendChild(btn);
      });
    }

    const interval = setInterval(() => {
      timeLeft -= 1;
      timerEl.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(interval);
        playFail();
        bodyEl.innerHTML = `<p>¡Se acabó el tiempo!</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
      }
    }, 1000);
    activeCleanup = () => clearInterval(interval);
    renderSlots();
  }

  // 3. Espantar al perro
  function startPerro() {
    titleEl.textContent = 'Espantar al perro';
    let hits = 0;
    let timeLeft = 8;

    bodyEl.innerHTML = `
      <div class="mg-box">
        <p>¡El solovino se quiere robar el mandado! Tócalo <strong>6 veces</strong> antes de que se acabe el tiempo.</p>
        <p>Toques: <strong id="mg-hits">0 / 6</strong> | Tiempo: <strong id="mg-timer">8s</strong></p>
        <div class="mg-arena">
          <button type="button" id="mg-dog" class="retro-btn mg-dog">PERRO</button>
        </div>
      </div>
    `;

    const dogBtn = bodyEl.querySelector('#mg-dog');
    const hitsEl = bodyEl.querySelector('#mg-hits');
    const timerEl = bodyEl.querySelector('#mg-timer');

    function moveDog() {
      dogBtn.style.left = `${10 + Math.random() * 65}%`;
      dogBtn.style.top = `${10 + Math.random() * 65}%`;
    }
    moveDog();

    const interval = setInterval(() => {
      timeLeft -= 1;
      timerEl.textContent = `${timeLeft}s`;
      moveDog();
      if (timeLeft <= 0) {
        clearInterval(interval);
        playFail();
        bodyEl.innerHTML = `<p>¡El perro se escapó con una bolsa!</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
      }
    }, 1000);
    activeCleanup = () => clearInterval(interval);

    dogBtn.addEventListener('click', () => {
      hits += 1;
      hitsEl.textContent = `${hits} / 6`;
      moveDog();
      if (hits >= 6) {
        clearInterval(interval);
        playSuccess();
        onReward({ pesos: 10, rep: 2, label: '¡Perro espantado! +$10 y +2% Rep' });
        bodyEl.innerHTML = `<p>¡Lo espantaste! Ganaste <strong>+$10</strong> y <strong>+2% Reputación</strong>.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
      }
    });
  }

  // 4. Cascarita en la cancha
  function startCascarita() {
    titleEl.textContent = 'Cascarita en la cancha';
    bodyEl.innerHTML = `
      <div class="mg-box">
        <p>¡Tira 3 penales! Pulsa <strong>Patear</strong> cuando la mira no esté frente al portero.</p>
        <p id="mg-score">Goles: 0 | Tiros: 0 / 3</p>
        <canvas id="mg-canvas" width="260" height="140" class="mg-canvas"></canvas>
        <button type="button" id="mg-kick" class="retro-btn">¡Patear!</button>
      </div>
    `;

    const c = bodyEl.querySelector('#mg-canvas');
    const ctx = c.getContext('2d');
    const scoreEl = bodyEl.querySelector('#mg-score');
    let goals = 0;
    let shots = 0;
    let t = 0;
    let raf = 0;

    function loop() {
      t += 0.05;
      const goalieX = 130 + Math.sin(t * 1.4) * 58;
      const aimX = 130 + Math.cos(t * 2.3) * 75;

      ctx.fillStyle = '#2b6b52';
      ctx.fillRect(0, 0, 260, 140);
      // Goal frame
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeRect(40, 18, 180, 56);
      // Goalie
      ctx.fillStyle = '#e83e8c';
      ctx.fillRect(goalieX - 16, 40, 32, 32);
      // Aim marker
      ctx.fillStyle = '#ffd859';
      ctx.fillRect(aimX - 6, 82, 12, 12);

      raf = requestAnimationFrame(loop);
    }
    loop();
    activeCleanup = () => cancelAnimationFrame(raf);

    bodyEl.querySelector('#mg-kick').addEventListener('click', () => {
      const goalieX = 130 + Math.sin(t * 1.4) * 58;
      const aimX = 130 + Math.cos(t * 2.3) * 75;
      shots += 1;
      if (Math.abs(aimX - goalieX) > 22 && aimX >= 45 && aimX <= 215) {
        goals += 1;
        playSuccess();
      } else {
        playFail();
      }
      scoreEl.textContent = `Goles: ${goals} | Tiros: ${shots} / 3`;

      if (shots >= 3) {
        cancelAnimationFrame(raf);
        if (goals >= 2) {
          onReward({ pesos: 20, rep: 3, label: '¡Ganaste la cascarita! +$20 y +3% Rep' });
          bodyEl.innerHTML = `<p>¡Anotaste <strong>${goals}</strong> goles! Ganaste <strong>+$20</strong> y <strong>+3% Reputación</strong>.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        } else {
          bodyEl.innerHTML = `<p>Solo metiste ${goals} gol(es). ¡Suerte para la otra!</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
        }
        bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
      }
    });
  }

  // 5. Robo caricaturesco en Bodega La Ahorradora (sigilo, guardias y persecución de municipales)
  function startRoboBodega() {
    titleEl.textContent = 'Robo en Bodega La Ahorradora';
    bodyEl.innerHTML = `
      <div class="mg-box">
        <p id="mg-heist-status">SIGILO: Toma 3 cajas de mercancía sin que te vean los guardias y sal por la puerta verde.</p>
        <canvas id="mg-heist" width="260" height="190" class="mg-canvas"></canvas>
        <div class="mg-dpad">
          <button type="button" class="retro-btn" data-dir="up">▲</button>
          <button type="button" class="retro-btn" data-dir="left">◀</button>
          <button type="button" class="retro-btn" data-dir="down">▼</button>
          <button type="button" class="retro-btn" data-dir="right">▶</button>
        </div>
      </div>
    `;

    const c = bodyEl.querySelector('#mg-heist');
    const ctx = c.getContext('2d');
    const statusEl = bodyEl.querySelector('#mg-heist-status');

    const player = { x: 24, y: 162, r: 7, speed: 1.9 };
    const exit = { x: 18, y: 152, w: 20, h: 28 };
    const obstacles = [
      { x: 65, y: 38, w: 28, h: 95 },
      { x: 135, y: 55, w: 28, h: 95 },
      { x: 198, y: 30, w: 24, h: 75 },
    ];
    const crates = [
      { x: 108, y: 32, taken: false },
      { x: 180, y: 152, taken: false },
      { x: 235, y: 80, taken: false },
    ];
    const guards = [
      { x: 112, y: 95, dy: 1.05, minY: 28, maxY: 160, dir: 1 },
      { x: 215, y: 135, dy: 1.15, minY: 108, maxY: 168, dir: -1 },
    ];
    const municipales = [];
    let chaseActive = false;
    let lootCount = 0;
    let raf = 0;

    const held = new Set();
    const onKeyDown = (e) => {
      if (['KeyW', 'ArrowUp'].includes(e.code)) held.add('up');
      if (['KeyS', 'ArrowDown'].includes(e.code)) held.add('down');
      if (['KeyA', 'ArrowLeft'].includes(e.code)) held.add('left');
      if (['KeyD', 'ArrowRight'].includes(e.code)) held.add('right');
    };
    const onKeyUp = (e) => {
      if (['KeyW', 'ArrowUp'].includes(e.code)) held.delete('up');
      if (['KeyS', 'ArrowDown'].includes(e.code)) held.delete('down');
      if (['KeyA', 'ArrowLeft'].includes(e.code)) held.delete('left');
      if (['KeyD', 'ArrowRight'].includes(e.code)) held.delete('right');
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    bodyEl.querySelectorAll('[data-dir]').forEach((btn) => {
      const dir = btn.dataset.dir;
      btn.addEventListener('pointerdown', () => held.add(dir));
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => {
        btn.addEventListener(ev, () => held.delete(dir));
      });
    });

    function cleanup() {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
    activeCleanup = cleanup;

    function triggerChase() {
      if (chaseActive) return;
      chaseActive = true;
      playFail();
      statusEl.textContent = '¡ALARMA! ¡Los municipales te persiguen! Corre a la puerta verde.';
      municipales.push({ x: 240, y: 20, speed: 1.45 });
      municipales.push({ x: 240, y: 170, speed: 1.35 });
    }

    function collidesObstacle(nx, ny) {
      return obstacles.some(
        (o) => nx + player.r > o.x && nx - player.r < o.x + o.w && ny + player.r > o.y && ny - player.r < o.y + o.h
      );
    }

    function endHeist(won) {
      cleanup();
      activeCleanup = null;
      if (won) {
        playSuccess();
        onReward({ pesos: 35, stockBonus: 6, label: '¡Escapaste de La Ahorradora! +$35 y +6 pzas' });
        bodyEl.innerHTML = `<p>¡Lograste escapar de los municipales! Ganaste <strong>+$35</strong> y <strong>+6 pzas</strong> de mercancía.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
      } else {
        playFail();
        onPenalty({ fine: 35, repLoss: 8, label: '¡Te atraparon los municipales! Multa -$35 y -8% Rep' });
        bodyEl.innerHTML = `<p>¡Te atraparon los municipales! Perdiste la mercancía, pagaste multa de <strong>$35</strong> y bajó tu reputación <strong>-8%</strong>.</p><button type="button" class="retro-btn" id="mg-back">Volver</button>`;
      }
      bodyEl.querySelector('#mg-back').addEventListener('click', openMenu);
    }

    function loop() {
      let nx = player.x;
      let ny = player.y;
      if (held.has('up')) ny -= player.speed;
      if (held.has('down')) ny += player.speed;
      if (held.has('left')) nx -= player.speed;
      if (held.has('right')) nx += player.speed;

      nx = Math.max(10, Math.min(250, nx));
      ny = Math.max(10, Math.min(180, ny));
      if (!collidesObstacle(nx, player.y)) player.x = nx;
      if (!collidesObstacle(player.x, ny)) player.y = ny;

      // Update guards & detection
      guards.forEach((g) => {
        g.y += g.dy * g.dir;
        if (g.y < g.minY || g.y > g.maxY) g.dir *= -1;
        if (Math.hypot(player.x - g.x, player.y - g.y) < 26) {
          triggerChase();
        }
        if (Math.hypot(player.x - g.x, player.y - g.y) < 12) {
          endHeist(false);
          return;
        }
      });

      // Update municipales chase
      for (const m of municipales) {
        const angle = Math.atan2(player.y - m.y, player.x - m.x);
        m.x += Math.cos(angle) * m.speed;
        m.y += Math.sin(angle) * m.speed;
        if (Math.hypot(player.x - m.x, player.y - m.y) < 12) {
          endHeist(false);
          return;
        }
      }

      // Check loot crates
      crates.forEach((cr) => {
        if (!cr.taken && Math.hypot(player.x - cr.x, player.y - cr.y) < 16) {
          cr.taken = true;
          lootCount += 1;
          playSuccess();
          if (lootCount >= 3) {
            triggerChase();
          }
        }
      });

      // Check escape
      if (lootCount > 0 && player.x >= exit.x && player.x <= exit.x + exit.w && player.y >= exit.y) {
        endHeist(true);
        return;
      }

      // Draw
      ctx.fillStyle = '#182026';
      ctx.fillRect(0, 0, 260, 190);

      // Exit door
      ctx.fillStyle = lootCount > 0 ? '#4be374' : '#2d5c3b';
      ctx.fillRect(exit.x, exit.y, exit.w, exit.h);

      // Obstacles (shelves)
      ctx.fillStyle = '#4c566a';
      obstacles.forEach((o) => ctx.fillRect(o.x, o.y, o.w, o.h));

      // Loot crates
      crates.forEach((cr) => {
        if (cr.taken) return;
        ctx.fillStyle = '#f5c542';
        ctx.fillRect(cr.x - 6, cr.y - 6, 12, 12);
      });

      // Guards + detection circle
      guards.forEach((g) => {
        ctx.fillStyle = 'rgba(255, 220, 80, 0.22)';
        ctx.beginPath();
        ctx.arc(g.x, g.y, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ff6b2b';
        ctx.fillRect(g.x - 6, g.y - 6, 12, 12);
      });

      // Municipales (blue/red flashing)
      municipales.forEach((m) => {
        ctx.fillStyle = Math.floor(performance.now() / 120) % 2 === 0 ? '#3b82f6' : '#ef4444';
        ctx.fillRect(m.x - 6, m.y - 6, 12, 12);
      });

      // Player
      ctx.fillStyle = '#e83e8c';
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(loop);
    }

    loop();
  }

  return { openMenu, start, close };
}
