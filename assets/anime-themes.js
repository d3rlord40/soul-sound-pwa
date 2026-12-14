/* Soul Sound theme picker. Todos os modos liberados, sem selos; a escolha fica salva. */
(function () {
  'use strict';

  var STORAGE_KEY = 'soulSoundAnimeThemeV1';
  var FREE_THEME = 'bleach';
  var themes = [
    { id: 'bleach', name: 'Bleach', accent: '#ff6847', deep: '#291719' },
    { id: 'attack-titan', name: 'Attack on Titan', accent: '#c88950', deep: '#2b211a' },
    { id: 'naruto', name: 'Naruto', accent: '#f19a36', deep: '#302014' },
    { id: 'black-clover', name: 'Black Clover', accent: '#76bb76', deep: '#17251b' },
    { id: 'jujutsu-kaisen', name: 'Jujutsu Kaisen', accent: '#ba83ef', deep: '#251a31' },
    { id: 'demon-slayer', name: 'Demon Slayer', accent: '#65cbb8', deep: '#142824' },
    { id: 'one-piece', name: 'One Piece', accent: '#ffcf4d', deep: '#2a1e08' },
    { id: 'dragon-ball', name: 'Dragon Ball', accent: '#57b6ff', deep: '#0d1b33' },
    { id: 'chainsaw-man', name: 'Chainsaw Man', accent: '#ff7a1a', deep: '#2b1408' },
    { id: 'solo-leveling', name: 'Solo Leveling', accent: '#a855f7', deep: '#150a2e' }
  ];
  var details = {
    'bleach': { meter:'Reiatsu · pressão espiritual', skill:'Bankai', button:'✦ Modo Bankai', choice:'Escolha seu Bankai', card:'Seu Bankai', environments:['Soul Society','Hueco Mundo','Karakura'], options:['Ichigo · Tensa Zangetsu','Byakuya · Senbonzakura Kageyoshi','Hitsugaya · Daiguren Hyōrinmaru','Yamamoto · Zanka no Tachi'], styles:['Lâmina negra, energia concentrada e avanço veloz.','Milhares de lâminas rosadas em uma dança precisa.','Gelo e dragão: uma aura fria, cristalina e expansiva.','Chamas intensas, calor e poder concentrado.'] },
    'jujutsu-kaisen': { meter:'Energia Amaldiçoada', skill:'Expansão de Domínio', button:'✦ Ativar Expansão de Domínio', choice:'Escolha uma técnica visual', card:'Técnica selecionada', environments:['Colégio Técnico','Shibuya à noite','Domínio abstrato'], options:['Véu violeta','Espiral de energia','Círculo de barreira','Fenda prismática'], styles:['Ondas violeta abstratas; animação decorativa.','Espirais luminosas em estilo original.','Anéis concêntricos de luz, sem representar uma técnica real.','Fendas geométricas em cores roxas.'] },
    'naruto': { meter:'Chakra', skill:'Modo Sábio', button:'✦ Ativar Modo Sábio', choice:'Escolha uma forma visual', card:'Forma selecionada', environments:['Vila da Folha','Vale do Fim','Monte Myōboku'], options:['Redemoinho laranja','Folhas ao vento','Espiral de chakra','Aura dourada'], styles:['Redemoinhos laranja abstratos; efeito apenas visual.','Folhas geométricas em movimento lento.','Espirais luminosas originais.','Brilho dourado decorativo, sem medir chakra real.'] },
    'attack-titan': { meter:'Poder de Titã', skill:'Transformação de Titã', button:'✦ Visualizar Transformação', choice:'Escolha uma cena visual', card:'Cena selecionada', environments:['Distrito murado','Muralha ao entardecer','Campo aberto'], options:['Pulso carmesim','Muralha em névoa','Rastro de impacto','Brasa no horizonte'], styles:['Pulso carmesim abstrato; não representa uma transformação real.','Névoa geométrica sobre uma muralha original.','Linhas de impacto estilizadas e decorativas.','Brasa e luz no horizonte, sem personagens oficiais.'] },
    'black-clover': { meter:'Mana', skill:'Grimório', button:'✦ Abrir Grimório', choice:'Escolha um efeito de grimório', card:'Efeito selecionado', environments:['Reino Clover','Floresta encantada','Torre de grimórios'], options:['Página esmeralda','Círculo rúnico','Rajada de folhas','Luz arcana'], styles:['Páginas abstratas em verde; recurso visual decorativo.','Círculo geométrico original, sem símbolos oficiais.','Folhas estilizadas com brilho verde.','Pontos de luz e formas abstratas.'] },
    'demon-slayer': { meter:'Respiração', skill:'Técnica', button:'✦ Ativar Técnica visual', choice:'Escolha um efeito de respiração', card:'Efeito selecionado', environments:['Cidade Taishō','Floresta de glicínias','Montanha noturna'], options:['Onda azul','Fluxo turquesa','Brasa escarlate','Névoa lunar'], styles:['Onda abstrata em azul; não simula uma técnica real.','Fluxos turquesa decorativos.','Brasa escarlate em formas geométricas.','Névoa azulada e brilho suave.'] },
    'one-piece': { meter:'Haki', skill:'Gear 5', button:'✦ Ativar Gear 5', choice:'Escolha seu estilo de luta', card:'Seu Gear 5', environments:['Mar aberto','Ilha do amanhecer','Navio ao pôr do sol'], options:['Tambores da libertação','Haki do Conquistador','Nuvem branca','Punho gigante'], styles:['Batida livre e nuvens brancas em volta.','Ondas de haki que fazem o ar tremer.','Leveza e risada no meio da batalha.','Impacto enorme, direto e sem medo.'] },
    'dragon-ball': { meter:'Ki', skill:'Ultra Instinto', button:'✦ Ativar Ultra Instinto', choice:'Escolha sua transformação', card:'Sua transformação', environments:['Céu sobre as nuvens','Planeta distante','Arena celestial'], options:['Aura prateada','Ki azul profundo','Brilho dourado','Calma absoluta'], styles:['Aura prateada e corpo que se move sozinho.','Ki concentrado, frio e preciso.','Energia dourada explodindo pra cima.','Mente vazia, reflexo perfeito.'] },
    'chainsaw-man': { meter:'Energia do motor', skill:'Motosserra', button:'✦ Ligar a motosserra', choice:'Escolha seu contrato', card:'Seu contrato', environments:['Cidade neon','Beco chuvoso','Oficina abandonada'], options:['Motor acelerado','Corrente em chamas','Fúria laranja','Corte giratório'], styles:['Motor roncando e faíscas voando.','Corrente quente cortando o ar.','Energia bruta, sem freio.','Giro rápido que rasga tudo.'] },
    'solo-leveling': { meter:'Energia das sombras', skill:'Exército das Sombras', button:'✦ Erga-se', choice:'Escolha sua sombra', card:'Sua sombra', environments:['Portal sombrio','Masmorra azul','Trono das sombras'], options:['Soldado das sombras','Chamas violetas','Olhos no escuro','Monarca desperto'], styles:['Uma sombra se levanta ao seu lado.','Chamas violetas subindo em silêncio.','Olhos brilhando na escuridão.','Presença de monarca, calma e pesada.'] },
  };

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var themeIconPaths = {
    bleach: ['M6 18 18 6', 'M13 6h5v5', 'M5 20l5-1'],
    'attack-titan': ['M5 19V8l4-3 4 3v11', 'M15 19V5l2-2 2 2v14', 'M4 19h16'],
    naruto: ['M12 4a8 8 0 1 0 8 8', 'M12 8a4 4 0 1 0 4 4', 'M12 12h.01'],
    'black-clover': ['M5 18c5 0 10-5 14-13', 'M6 7c4 0 7 2 8 5', 'M5 18l1-5'],
    'jujutsu-kaisen': ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10', 'M12 10v4'],
    'demon-slayer': ['M3 14c3-6 6-6 9 0s6 6 9 0', 'M3 18c3-6 6-6 9 0s6 6 9 0', 'M12 4v3'],
    'one-piece': ['M12 3v13', 'M5 12a7 7 0 0 0 14 0', 'M3 12h4M17 12h4', 'M12 16v5'],
    'dragon-ball': ['M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16', 'M9 9l1.5 1.5M15 9l-1.5 1.5M12 14l1.5 1.5'],
    'chainsaw-man': ['M4 14h11l5-4v6l-5-2', 'M6 14a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5', 'M8 8h6'],
    'solo-leveling': ['M12 3l3 6 6 1-4.5 4 1.5 6L12 17l-6 3 1.5-6L3 10l6-1z'],
  };

  function makeThemeIcon(theme) {
    var svg = make('svg', 'anime-theme-choice__icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    (themeIconPaths[theme.id] || themeIconPaths.bleach).forEach(function (d) {
      var path = make('path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  function makePanel(viewName, sequence) {
    var panel = make('section', 'anime-theme-panel');
    panel.setAttribute('aria-labelledby', 'anime-themes-title-' + sequence);
    panel.dataset.animeThemePanel = viewName;
    var head = make('div', 'anime-theme-panel__head');
    var copy = make('div');
    copy.appendChild(make('p', 'anime-theme-panel__eyebrow', 'Visual original · sem artes oficiais'));
    var title = make('h2', '', 'Escolha um tema de anime');
    title.id = 'anime-themes-title-' + sequence;
    copy.appendChild(title);
    var intro = make('p', 'anime-theme-panel__intro', 'Toque em um ícone para mudar as cores, o cenário e os efeitos. Todos os modos estão liberados e a escolha fica salva.');
    intro.id = 'anime-themes-help-' + sequence;
    copy.appendChild(intro);
    head.appendChild(copy);
    panel.appendChild(head);
    var grid = make('div', 'anime-theme-panel__grid');
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', 'Selecionar tema visual');
    grid.setAttribute('aria-describedby', intro.id);
    themes.forEach(function (theme) {
      var button = make('button', 'anime-theme-choice');
      button.type = 'button';
      button.dataset.themeChoice = theme.id;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-label', 'Tema ' + theme.name);
      button.setAttribute('aria-describedby', intro.id);
      button.style.setProperty('--preview-a', theme.accent);
      button.style.setProperty('--preview-b', theme.deep);
      var swatch = make('span', 'anime-theme-choice__swatch');
      swatch.appendChild(makeThemeIcon(theme));
      button.appendChild(swatch);
      var copy = make('span', 'anime-theme-choice__copy');
      copy.appendChild(make('span', 'anime-theme-choice__name', theme.name));
      button.appendChild(copy);
      grid.appendChild(button);
    });
    panel.appendChild(grid);
    var status = make('p', 'anime-theme-panel__status', 'Modo Bleach ativo.');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    panel.appendChild(status);
    panel.appendChild(make('p', 'anime-theme-panel__note', 'Projeto de fã, sem vínculo oficial. Formas e cores são CSS original; sem personagens, logos ou imagens protegidas.'));
    return panel;
  }

  function currentTheme() {
    var id = document.body && document.body.dataset.soulTheme;
    return themes.find(function (theme) { return theme.id === id; }) || themes[0];
  }

  function setStatus(message) {
    document.querySelectorAll('.anime-theme-panel__status').forEach(function (status) { status.textContent = message; });
  }

  function setText(selector, value) {
    var node = document.querySelector(selector);
    if (node && value && node.textContent !== value) node.textContent = value;
  }

  function applyPlayer(theme) {
    var info = details[theme.id] || details[FREE_THEME];
    var bankaiButton = document.getElementById('bankai');
    var enabled = bankaiButton && bankaiButton.getAttribute('aria-pressed') === 'true';
    setText('#bankai', info.button + (enabled ? ' · ligado' : ''));
    var label = document.querySelector('.bankai-choice');
    if (label && label.firstChild && label.firstChild.nodeType === 3) label.firstChild.nodeValue = info.choice;
    var select = document.getElementById('bankai-select');
    if (select) Array.prototype.forEach.call(select.options, function (option, index) { if (info.options[index]) option.textContent = info.options[index]; });
    setText('#bankai-card-heading', info.card);
    var chosen = select && select.options[select.selectedIndex];
    if (chosen) setText('#bankai-name', chosen.textContent);
    var style = document.getElementById('bankai-style');
    if (style) style.textContent = info.styles[select ? select.selectedIndex : 0] || info.styles[0];
    var envButtons = document.querySelectorAll('.environment-button');
    Array.prototype.forEach.call(envButtons, function (button, index) { if (info.environments[index]) button.textContent = info.environments[index]; });
    var currentEnv = document.querySelector('.environment-button[aria-pressed="true"]');
    setText('#environment-status', 'Ambiente: ' + (currentEnv ? currentEnv.textContent : info.environments[0]) + '.');
    var meterLabel = document.querySelector('.reiatsu-label span:first-child');
    if (meterLabel) meterLabel.textContent = info.meter + ' · visualização';
    var meter = document.querySelector('.reiatsu-meter');
    if (meter) {
      meter.setAttribute('aria-label', 'Indicador visual temático de ' + info.meter + '; a forma de onda, quando disponível, representa apenas o espectro do áudio.');
      var note = meter.querySelector('.anime-energy-note');
      if (!note) {
        note = make('p', 'anime-energy-note');
        note.setAttribute('aria-live', 'polite');
        var label = meter.querySelector('.reiatsu-label');
        if (label) label.insertAdjacentElement('afterend', note);
      }
      note.hidden = !enabled;
      note.textContent = info.meter + ' · efeito visual decorativo ativo; o áudio analisável permanece separado.';
    }
    var state = document.getElementById('bankai-state');
    if (state) state.textContent = enabled ? info.skill + ' ligado · efeito visual; espectro do áudio separado' : info.skill + ' desligado';
    var visualLabel = document.getElementById('visual-label');
    if (visualLabel && /reiatsu analisada em tempo real/i.test(visualLabel.textContent)) {
      visualLabel.textContent = 'Espectro do áudio analisado em tempo real · não mede ' + info.meter;
    }
    var toggle = document.getElementById('ambient-toggle');
    if (toggle) toggle.textContent = toggle.getAttribute('aria-pressed') === 'true' ? 'Ambiente decorativo ligado (não analisa áudio)' : 'Ativar ambiente decorativo (não analisa áudio)';
    var romantic = romanticActive || (document.body && document.body.dataset.soulRomanticPending === 'true');
    var kicker = document.querySelector('.player .kicker');
    if (kicker) kicker.textContent = romantic ? 'Uma trilha para você' : (theme.id === 'bleach' ? 'Sua música, sua energia' : 'Sua música, seu universo');
    setText('.player h2', romantic ? 'Seu espaço de música' : 'Reprodutor · ' + theme.name);
  }

  function sanitizeNode(node, theme) {
    if (romanticActive || !node || node.nodeType !== 3 || !node.nodeValue) return;
    var parent = node.parentElement;
    if (!parent || parent.closest('script,style,textarea,input,select,.openverse-results,.favorites-panel,#track-title,#track-subtitle,#player-message,.openverse-links,.anime-theme-panel,.v49-panel,#v49-rank-chip,.reiatsu-label,.v32-meter')) return;
    var info = details[theme.id] || details[FREE_THEME];
    var text = node.nodeValue;
    /* v50: protege frases ja corretas (medidor/habilidade) — sem isso,
       'Reiatsu' virava 'Reiatsu · pressão espiritual' a cada passada do
       observer e a troca de modo travava em loop infinito. */
    var protectedPhrases = [];
    [info.meter, info.skill].forEach(function (phrase) {
      if (phrase && text.indexOf(phrase) >= 0) {
        var token = '\u0001' + protectedPhrases.length + '\u0002';
        protectedPhrases.push(phrase);
        text = text.split(phrase).join(token);
      }
    });
    var energyTerms = /reiatsu|energia amaldiçoada|poder de titã|chakra|mana|respiração/gi;
    var skillTerms = /bankai|expansão de domínio|modo sábio|transformação de titã|grimório|técnica/gi;
    themes.forEach(function (item) { if (item.id !== theme.id) text = text.split(item.name).join(theme.name); });
    text = text.replace('Reprodução iniciada. Bankai analisa a reiatsu quando o áudio chega da fonte.',
      'Reprodução iniciada. A análise disponível é do espectro do áudio quando a fonte permite CORS; o rótulo temático não mede poder.');
    text = text.replace(/Modo (?:Bankai|Expansão de Domínio|Sábio|Transformação de Titã|Grimório|Técnica) ligado · (?:reiatsu|Energia Amaldiçoada|Poder de Titã|Chakra|Mana|Respiração) do áudio Openverse/gi,
      info.skill + ' ligado · análise do espectro do áudio Openverse (rótulo temático; não mede poder)');
    text = text.replace(/(?:Reiatsu|Energia Amaldiçoada|Poder de Titã|Chakra|Mana|Respiração) analisada em tempo real/gi,
      'Espectro do áudio analisado em tempo real · rótulo temático: ' + info.meter);
    text = text.replace(/A (?:reiatsu|Energia Amaldiçoada|Poder de Titã|Chakra|Mana|Respiração) não será simulada/gi, 'A análise do áudio não será simulada');
    text = text.replace(/análise (?:da|de) (?:reiatsu|Energia Amaldiçoada|Poder de Titã|Chakra|Mana|Respiração)/gi,
      'análise do espectro do áudio (rótulo temático: ' + info.meter + ')');
    text = text.replace(energyTerms, info.meter);
    text = text.replace(skillTerms, info.skill);
    text = text.replace(/Soul Society/gi, info.environments[0]);
    text = text.replace(/Hueco Mundo/gi, info.environments[1]);
    text = text.replace(/Karakura/gi, info.environments[2]);
    text = text.replace(/Reprodutor espiritual/gi, 'Reprodutor temático');
    protectedPhrases.forEach(function (phrase, i) {
      text = text.split('\u0001' + i + '\u0002').join(phrase);
    });
    if (text !== node.nodeValue) node.nodeValue = text;
  }

  function sanitizeTree(root, theme) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) sanitizeNode(node, theme);
  }

  var burstModes = {
    'bleach': 'bankai',
    'black-clover': 'grimoire',
    'jujutsu-kaisen': 'domain',
    'naruto': 'sage',
    'attack-titan': 'titan',
    'demon-slayer': 'breathing',
    'one-piece': 'sage',
    'dragon-ball': 'domain',
    'chainsaw-man': 'titan',
    'solo-leveling': 'grimoire'
  };

  function modeEffectsAllowed() {
    return !!(document.body && !romanticActive &&
      document.body.dataset.soulRomantic !== 'true' &&
      document.body.dataset.soulRomanticPending !== 'true');
  }

  function stopModeBurst() {
    var burst = document.querySelector('.anime-mode-burst');
    if (burst) {
      burst.classList.remove('is-playing', 'is-paused');
      burst.hidden = true;
    }
  }

  function playModeBurst() {
    var button = document.getElementById('bankai');
    var player = document.querySelector('.player');
    if (!modeEffectsAllowed() || !button || !player || button.getAttribute('aria-pressed') !== 'true') {
      stopModeBurst();
      return;
    }
    var burst = player.querySelector('.anime-mode-burst');
    if (!burst) {
      burst = make('div', 'anime-mode-burst');
      burst.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 3; i++) burst.appendChild(make('span', 'anime-mode-burst__shape'));
      var head = player.querySelector('.playerhead');
      if (head && head.parentNode === player) head.insertAdjacentElement('afterend', burst);
      else player.insertBefore(burst, player.firstChild);
    }
    burst.dataset.mode = burstModes[currentTheme().id] || 'bankai';
    burst.hidden = false;
    burst.classList.add('is-playing');
    burst.classList.toggle('is-paused', !!document.hidden);
  }

  function applyTheme(theme, message, persist) {
    if (romanticActive) return;
    stopModeBurst();
    document.body.dataset.soulTheme = theme.id;
    document.querySelectorAll('[data-theme-choice]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme.id));
    });
    applyPlayer(theme);
    var modeButton = document.getElementById('bankai');
    if (modeButton && modeButton.getAttribute('aria-pressed') === 'true') playModeBurst();
    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, theme.id); } catch (_) { /* Theme still works for this session. */ }
    }
    setStatus(message);
    var playerRoot = document.getElementById('player-view');
    sanitizeTree(playerRoot, theme);
  }

  /* Login personalization is derived only from the app's verified-session UI state.
     The account address is normalized and hashed in memory; it is never persisted or sent. */
  var ROMANTIC_EMAIL_SHA256 = ''
  var ROMANTIC_MESSAGE = 'Eu te amo meu amor, isso aqui foi pensado em você';
  var romanticActive = false;
  var romanticWelcomeShown = false;
  var romanticCheckSequence = 0;
  var romanticDialog = null;
  var romanticRestoreFocus = null;
  var romanticDialogMode = '';
  var romanticFallbackShell = null;
  var romanticFallbackShellWasInert = false;
  var romanticPreviousTheme = FREE_THEME;
  var romanticPreviousEnvironment = '';
  var romanticPreviousMode = false;
  var ROMANTIC_MESSAGES = [
    'Eu te amo',
    'Você é uma pessoa importante',
    'Obrigado por fazer parte da minha vida'
  ];

  function sha256Hex(value) {
    if (!window.crypto || !window.crypto.subtle || typeof window.TextEncoder !== 'function') return Promise.resolve('');
    return window.crypto.subtle.digest('SHA-256', new window.TextEncoder().encode(value)).then(function (buffer) {
      return Array.prototype.map.call(new Uint8Array(buffer), function (byte) { return byte.toString(16).padStart(2, '0'); }).join('');
    }).catch(function () { return ''; });
  }

  function restoreRomanticDialogFocus() {
    if (romanticFallbackShell) {
      romanticFallbackShell.inert = romanticFallbackShellWasInert;
      romanticFallbackShell = null;
    }
    var previous = romanticRestoreFocus;
    romanticRestoreFocus = null;
    if (previous && previous.isConnected && !previous.closest('[hidden], [inert]')) {
      try { previous.focus({ preventScroll: true }); } catch (_) { /* Focus is best-effort on older WebViews. */ }
    }
  }

  function closeRomanticWelcome(remove, restoreFocus) {
    var dialog = romanticDialog;
    if (!dialog) return;
    if (restoreFocus === false) romanticRestoreFocus = null;
    if (romanticDialogMode === 'fallback') {
      dialog.removeAttribute('open');
      dialog.removeAttribute('aria-modal');
      dialog.classList.remove('romantic-welcome--fallback');
      romanticDialogMode = '';
      restoreRomanticDialogFocus();
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
    if (remove) {
      if (romanticFallbackShell) {
        romanticFallbackShell.inert = romanticFallbackShellWasInert;
        romanticFallbackShell = null;
      }
      dialog.remove();
      romanticDialog = null;
      romanticDialogMode = '';
      romanticRestoreFocus = null;
    }
  }

  function buildRomanticDialog() {
    if (romanticDialog) return romanticDialog;
    var dialog = make('dialog', 'romantic-welcome');
    dialog.setAttribute('aria-labelledby', 'romantic-welcome-title');
    dialog.setAttribute('aria-describedby', 'romantic-welcome-message');
    var card = make('div', 'romantic-welcome__card');
    card.appendChild(make('span', 'romantic-welcome__ornament', '♡'));
    var title = make('h2', '', 'Uma mensagem para você');
    title.id = 'romantic-welcome-title';
    card.appendChild(title);
    var message = make('p', 'romantic-welcome__message', ROMANTIC_MESSAGE);
    message.id = 'romantic-welcome-message';
    card.appendChild(message);
    var close = make('button', 'romantic-welcome__close', 'Fechar');
    close.type = 'button';
    close.autofocus = true;
    close.addEventListener('click', function () { closeRomanticWelcome(false, true); });
    card.appendChild(close);
    dialog.appendChild(card);
    dialog.addEventListener('close', restoreRomanticDialogFocus);
    dialog.addEventListener('keydown', function (event) {
      if (romanticDialogMode !== 'fallback' || !dialog.hasAttribute('open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRomanticWelcome(false, true);
      } else if (event.key === 'Tab') {
        /* Only the close button is tabbable; keep keyboard focus in the fallback modal. */
        event.preventDefault();
        close.focus();
      }
    });
    document.body.appendChild(dialog);
    romanticDialog = dialog;
    return dialog;
  }

  function showRomanticWelcome() {
    var dialog = buildRomanticDialog();
    if (dialog.open) return;
    romanticRestoreFocus = document.activeElement;
    if (typeof dialog.showModal === 'function') {
      try {
        dialog.showModal();
        romanticDialogMode = 'native';
        return;
      } catch (_) { /* Fall through for partially implemented WebView dialog APIs. */ }
    }
    /* Older Android WebViews lack showModal: emulate the modal contract without leaving focus behind. */
    romanticDialogMode = 'fallback';
    dialog.classList.add('romantic-welcome--fallback');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('open', '');
    romanticFallbackShell = document.getElementById('app-shell');
    if (romanticFallbackShell) {
      romanticFallbackShellWasInert = romanticFallbackShell.inert;
      romanticFallbackShell.inert = true;
    }
    var close = dialog.querySelector('.romantic-welcome__close');
    if (close) {
      try { close.focus({ preventScroll: true }); } catch (_) { close.focus(); }
    }
  }

  function setRomanticInactive() {
    var wasActive = romanticActive || (document.body && document.body.dataset.soulRomantic === 'true');
    if (document.body) {
      document.body.removeAttribute('data-soul-romantic');
      document.body.removeAttribute('data-soul-romantic-pending');
    }
    if (wasActive && document.body) {
      document.body.dataset.soulTheme = romanticPreviousTheme || FREE_THEME;
      if (romanticPreviousEnvironment) document.body.dataset.environment = romanticPreviousEnvironment;
      else document.body.removeAttribute('data-environment');
      document.body.classList.toggle('bankai-on', romanticPreviousMode);
      applyPlayer(currentTheme());
    }
    document.querySelectorAll('.romantic-messages').forEach(function (node) { node.remove(); });
    romanticActive = false;
    romanticWelcomeShown = false;
    closeRomanticWelcome(true, false);
  }

  function addRomanticMessages() {
    ['search-view', 'player-view'].forEach(function (viewId) {
      var view = document.getElementById(viewId);
      if (!view || view.querySelector('.romantic-messages')) return;
      var block = make('aside', 'romantic-messages');
      block.setAttribute('aria-label', 'Mensagens carinhosas');
      ROMANTIC_MESSAGES.forEach(function (message) {
        var line = make('p', 'romantic-messages__line');
        line.appendChild(make('span', 'romantic-messages__heart', '♡'));
        line.appendChild(document.createTextNode(' ' + message));
        block.appendChild(line);
      });
      view.insertBefore(block, view.firstChild);
    });
  }

  function activateRomanticMode() {
    if (!romanticActive) {
      romanticPreviousTheme = document.body.dataset.soulTheme || FREE_THEME;
      romanticPreviousEnvironment = document.body.dataset.environment || '';
      romanticPreviousMode = document.body.classList.contains('bankai-on');
      document.body.removeAttribute('data-soul-theme');
      document.body.removeAttribute('data-environment');
      document.body.classList.remove('bankai-on');
      stopModeBurst();
      romanticActive = true;
      document.body.setAttribute('data-soul-romantic', 'true');
      applyPlayer(currentTheme());
      addRomanticMessages();
    }
    document.body.removeAttribute('data-soul-romantic-pending');
  }

  function reconcileRomanticSession() {
    var sequence = ++romanticCheckSequence;
    var shell = document.getElementById('app-shell');
    var gate = document.getElementById('auth-gate');
    var emailNode = document.getElementById('auth-account-email');
    var active = !!(shell && gate && emailNode && !shell.hidden && gate.hidden &&
      shell.getAttribute('aria-hidden') === 'false' && gate.getAttribute('aria-hidden') === 'true' && !shell.inert);
    if (!active) {
      setRomanticInactive();
      return;
    }
    var normalizedEmail = String(emailNode.textContent || '').trim().toLowerCase();
    if (!normalizedEmail) {
      setRomanticInactive();
      return;
    }
    if (document.body && !romanticActive) document.body.setAttribute('data-soul-romantic-pending', 'true');
    sha256Hex(normalizedEmail).then(function (digest) {
      if (sequence !== romanticCheckSequence) return;
      var stillActive = shell && gate && emailNode && !shell.hidden && gate.hidden &&
        shell.getAttribute('aria-hidden') === 'false' && gate.getAttribute('aria-hidden') === 'true' && !shell.inert &&
        String(emailNode.textContent || '').trim().toLowerCase() === normalizedEmail;
      if (!stillActive || digest !== ROMANTIC_EMAIL_SHA256) {
        setRomanticInactive();
        return;
      }
      activateRomanticMode();
      if (!romanticWelcomeShown) {
        romanticWelcomeShown = true;
        showRomanticWelcome();
      }
    });
  }

  function initRomanticPersonalization() {
    var shell = document.getElementById('app-shell');
    var gate = document.getElementById('auth-gate');
    var emailNode = document.getElementById('auth-account-email');
    if (!shell || !gate || !emailNode) return;
    if (!shell.hidden && gate.hidden && shell.getAttribute('aria-hidden') === 'false' && !shell.inert) {
      document.body.setAttribute('data-soul-romantic-pending', 'true');
    }
    var observer = new MutationObserver(reconcileRomanticSession);
    observer.observe(shell, { attributes: true, attributeFilter: ['hidden', 'aria-hidden', 'inert'] });
    observer.observe(gate, { attributes: true, attributeFilter: ['hidden', 'aria-hidden', 'inert'] });
    observer.observe(emailNode, { childList: true, characterData: true, subtree: true });
    reconcileRomanticSession();
  }

  function init() {
    var playerView = document.getElementById('player-view');
    if (!playerView || !document.body || document.querySelector('[data-anime-theme-panel]')) return;
    initRomanticPersonalization();
    document.addEventListener('visibilitychange', function () {
      var burst = document.querySelector('.anime-mode-burst');
      if (!modeEffectsAllowed()) {
        stopModeBurst();
        return;
      }
      if (burst) burst.classList.toggle('is-paused', !!document.hidden);
    });
    playerView.appendChild(makePanel('player', 'player'));
    var selector = document.getElementById('bankai-select');
    if (selector) selector.addEventListener('change', function () { applyPlayer(currentTheme()); });
    var modeButton = document.getElementById('bankai');
    if (modeButton) modeButton.addEventListener('click', function () {
      applyPlayer(currentTheme());
      if (modeButton.getAttribute('aria-pressed') === 'true') playModeBurst();
      else stopModeBurst();
    });
    var visualLabel = document.getElementById('visual-label');
    if (visualLabel) {
      var labelObserver = new MutationObserver(function () {
        var info = details[currentTheme().id] || details[FREE_THEME];
        if (/(?:Reiatsu|Energia Amaldiçoada|Poder de Titã|Chakra|Mana|Respiração) analisada em tempo real/i.test(visualLabel.textContent)) {
          visualLabel.textContent = 'Espectro do áudio analisado em tempo real · não mede ' + info.meter;
        }
      });
      labelObserver.observe(visualLabel, { childList: true, characterData: true, subtree: true });
    }
    document.querySelectorAll('[data-theme-choice]').forEach(function (button) {
      button.addEventListener('click', function () {
        if (romanticActive) return;
        var theme = themes.find(function (item) { return item.id === button.dataset.themeChoice; });
        if (!theme) return;
        applyTheme(theme, 'Modo ' + theme.name + ' ativo e salvo.', true);
      });
    });
    var saved = '';
    try { saved = window.localStorage.getItem(STORAGE_KEY) || ''; } catch (_) { /* Use the free default. */ }
    var initialTheme = themes.find(function (theme) { return theme.id === saved; }) || themes[0];
    applyTheme(initialTheme, 'Modo ' + initialTheme.name + ' ativo.', false);
    var observer = new MutationObserver(function (records) {
      var theme = currentTheme();
      records.forEach(function (record) {
        if (record.type === 'characterData') sanitizeNode(record.target, theme);
        record.addedNodes && record.addedNodes.forEach(function (added) {
          if (added.nodeType === 3) sanitizeNode(added, theme);
          else if (added.nodeType === 1) sanitizeTree(added, theme);
        });
      });
    });
    observer.observe(playerView, { childList: true, characterData: true, subtree: true });
    window.soulSoundAnimeThemes = Object.freeze({
      active: function () { return document.body.dataset.soulTheme || FREE_THEME; },
      available: function () { return themes.map(function (theme) { return { id: theme.id }; }); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
