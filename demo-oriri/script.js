/* Oriri Agência Cultural · interações da prévia (sem dependências) */
(function () {
  var WHATSAPP = '5516997614775'; // (16) 99761-4775
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function linkWhats(msg) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg); }
  function prepararWhats(raiz) {
    (raiz || document).querySelectorAll('[data-whats]').forEach(function (a) {
      a.href = linkWhats(a.getAttribute('data-whats'));
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* =========================================================
     PROJETOS: fonte = docs/BASE_ORIRI.md (seção 5) + artes oficiais
     dos editais enviadas pela Oriri.
     capa   → arquivo em imagens/ (vazio = arte da marca no lugar)
     fotos  → fotos extras da galeria do modal (imagens/)
     videos → vídeos .mp4 do modal (videos/); o card ganha o selo "Contém vídeo"
     Ano / edital vazios = não informados (o campo some do modal).
     ========================================================= */
  var PROJETOS = [
    { id: 'e-kaabo', titulo: 'E Káàbo – Travessia de Nós', grupo: 'Grupo Corpo Negro', categoria: 'Teatro', edital: 'ProAC Editais', ano: '', cor: 'terra',
      capa: 'ekaabo-01.jpg', fotos: ['ekaabo-02.jpg'],
      descricao: 'Um espetáculo do Grupo Corpo Negro: uma história sobre aquilo que perdemos, aquilo que permanece e os caminhos que nos levam de volta a nós mesmos.' },
    { id: 'sois', titulo: 'SÓIS', grupo: '', categoria: 'Espetáculo', edital: '', ano: '', cor: 'cafe',
      capa: 'sois.png', fotos: ['espetaculo-01.png', 'espetaculo-02.jpg'],
      descricao: 'Um espetáculo para olhar, sentir e reconhecer.' },
    { id: 'o-mundo-comeca-na-cabeca', titulo: 'O Mundo Começa na Cabeça', grupo: 'Grupo Corpo Negro', categoria: 'Teatro', edital: 'Edital Território SESI-SP (2024) · Viagem Teatral SESI · ProAC', ano: '2024', cor: 'ocre',
      capa: 'mundo-na-cabeca-02.png', fotos: ['mundo-na-cabeca-01.png', 'mundo-na-cabeca-02.png', 'espetaculos-01.png'], videos: ['o-mundo-comeca-na-cabeca.mp4', 'video-o-mundo-na-cabeca.mp4'],
      descricao: 'Um espetáculo teatral que incentiva crianças e adultos a pensarem sobre o racismo de forma lúdica.' },
    { id: 'funk-fockers-na-casa', titulo: 'Funk Fockers Na Casa', grupo: 'Funk Fockers', categoria: 'Dança', edital: 'ProAC PNAB Nº 25/2025 · Apoio à circulação e temporada de espetáculos de dança', ano: '', cor: 'verde',
      capa: 'funk-fockers-foto-04.png', fotos: ['funk-fockers-foto-01.png', 'funk-fockers-foto-02.png', 'funk-fockers-foto-03.png', 'funk-fockers-foto-04.png', 'proac-aprovado-03.png'],
      videos: ['funk-fockers-01.mp4', 'funk-fockers-02.mp4'] },
    { id: 'madame-m', titulo: 'Madame M', grupo: 'Cia. Teatro de Riscos', categoria: 'Teatro · Circo', edital: 'Edital Território SESI-SP (2024) · Viagem Teatral SESI · ProAC Editais', ano: '2024', cor: 'cafe',
      capa: 'madame-m-05.png', fotos: ['madame-m-01.png', 'madame-m-02.png', 'madame-m-03.png', 'madame-m-04.png', 'madame-m-05.png', 'madame-m-06.png', 'madame-m-07.png'],
      descricao: 'Criação cênica original, híbrida e musical destinada às infâncias. Madame M vive pelas ruas de uma cidade qualquer e carrega, em seu carrinho, objetos carregados de memória, afeto e imaginação. Com classificação livre e linguagem não verbal, amplia o acesso para pessoas surdas e com deficiência auditiva.' },
    { id: 'boccaccione', titulo: 'Cia. Teatral Boccaccione · Repertório & Circulação', grupo: 'Cia. Teatral Boccaccione', categoria: 'Teatro', edital: 'ProAC · Circuito TUSP', ano: '', cor: 'terra',
      capa: 'boccaccione-07.png', fotos: ['boccaccione-01.png', 'boccaccione-02.png', 'boccaccione-03.png', 'boccaccione-04.png', 'boccaccione-05.png', 'boccaccione-06.png', 'boccaccione-07.png'] },
    { id: 'semana-patrimonio', titulo: 'Semana de Valorização do Patrimônio Cultural', grupo: '', sub: 'Curadoria & Produção Executiva', categoria: 'Patrimônio', edital: '', ano: '', cor: 'ocre',
      capa: 'semana-da-valorizacao-do-patrimonio-01.png',
      fotos: ['semana-da-valorizacao-do-patrimonio-01.png', 'semana-da-valorizacao-do-patrimonio-02.png', 'semana-da-valorizacao-do-patrimonio-03.png', 'semana-da-valorizacao-do-patrimonio-04.png', 'semana-da-valorizacao-do-patrimonio-05.png', 'semana-da-valorizacao-do-patrimonio-06.png'] },
    { id: 'afrocirco-saberes', titulo: 'AfroCirco: Saberes em Encruzilhada', grupo: '', categoria: 'Circo', edital: 'ProAC PNAB Nº 31/2025 · Apoio a espetáculos ou números de circo', ano: '', cor: 'terra',
      capa: 'espetaculo-02.jpg', fotos: ['proac-aprovado-05.png'], videos: ['video-oriri-circo.mp4'] },
    { id: 'auto-retrato', titulo: 'Auto Retrato, Alvo Retrato: Processos Presentes em Circulação', grupo: '', categoria: 'Artes visuais', edital: 'ProAC PNAB Nº 26/2025 · Apoio à circulação de exposição de artes visuais', ano: '', cor: 'areia',
      capa: 'oficinas-01.webp', capaPos: 'right center', fotos: ['proac-aprovado-04.png'] },
    { id: 'acervo-cedep', titulo: 'Digitalização do Acervo CEDEP – Cerâmica São Luiz', grupo: 'ONG Vivacidade', categoria: 'Memória e patrimônio', edital: 'ProAC LAB · Lei Aldir Blanc', ano: '', cor: 'areia',
      capa: 'projetos.png', descricao: 'A Cerâmica é ponto de cultura.' },
    { id: 'afrocirco', titulo: 'AfroCirco: Rir, Resistir e Recriar', grupo: '', categoria: 'Circo', edital: 'Rumos Itaú Cultural', ano: '2023–2024', cor: 'ocre' },
    { id: 'fernanda-marx', titulo: 'Fernanda Marx canta Alcione & Flor de Café 10 anos', grupo: 'Fernanda Marx', categoria: 'Música', edital: 'Edital Território SESI-SP · ProAC', ano: '', cor: 'areia' },
    { id: 'um-tanto-de-sonho', titulo: 'Um Tanto de Sonho', grupo: 'Coletivo CabarElas', categoria: 'Circo', edital: 'Programação Mundo Circo SP', ano: '2024', cor: 'verde' },
    { id: 'electra-vida-e-sonho', titulo: 'Electra Enlutada & A Vida é Sonho', grupo: 'Cia. Teatral Boccaccione / Cia. Teatro de Riscos', categoria: 'Teatro', edital: 'ProAC · Circuito TUSP', ano: '', cor: 'terra' },
    { id: 'danca-rotina', titulo: 'Circulação de Dança Rotina', grupo: 'Funk Fockers e Coletivo Fuligem', categoria: 'Dança', edital: 'ProAC Editais', ano: '', cor: 'ocre' },
    { id: 'mundo-sonha-mundo', titulo: 'Mundo Sonha Mundo', grupo: 'Grupo Teatro de Sobras', categoria: 'Teatro', edital: 'Lei Federal de Incentivo à Cultura', ano: '', cor: 'verde' },
    { id: 'guerra-dos-barbaros', titulo: 'A Guerra dos Bárbaros e a árvore encantada da Jurema', grupo: 'Cia. São Jorge de Variedades', categoria: 'Teatro', edital: 'Prêmio Zé Renato', ano: '', cor: 'terra' },
    { id: 'hamlet-cunqueiro', titulo: 'Clásicas Desfeitas: Hamlet, o de Cunqueiro', grupo: 'Coprodução internacional Brasil/Espanha', categoria: 'Internacional', edital: 'Cidade da Cultura da Galícia (Espanha)', ano: '', cor: 'cafe' }
  ];

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function ph(cor, texto) {
    return '<div class="ph ph-' + cor + '" aria-hidden="true"><svg><use href="#i-traco"/></svg>' + (texto ? '<span>' + texto + '</span>' : '') + '</div>';
  }
  function img(arq, alt, lazy) {
    return '<img src="imagens/' + arq + '" alt="' + esc(alt) + '"' + (lazy ? ' loading="lazy"' : '') + '>';
  }
  function capa(p, lazy) {
    if (!p.capa) return ph(p.cor, p.categoria);
    var tag = img(p.capa, p.titulo, lazy);
    // capaPos: enquadramento próprio da capa no card (ex.: '85% center')
    return p.capaPos && lazy ? tag.replace('<img ', '<img style="object-position:' + p.capaPos + '" ') : tag;
  }

  /* ---------- Monta os cards ---------- */
  var grade = document.querySelector('[data-grade]');
  var VISIVEIS = 9; // quantos cartazes aparecem antes de "Ver Todos os Projetos"
  grade.innerHTML = PROJETOS.map(function (p, i) {
    var extra = i >= VISIVEIS ? ' data-extra hidden' : '';
    var n = (i + 1 < 10 ? '0' : '') + (i + 1);
    var temVideo = p.videos && p.videos.length;
    return '<li class="revela"' + extra + '><button class="cartaz" type="button" data-projeto="' + i + '" aria-haspopup="dialog">' +
      '<span class="cartaz-foto">' + capa(p, true) +
      '<span class="cartaz-num" aria-hidden="true">' + n + '</span>' +
      (temVideo ? '<span class="selo-video"><svg class="ic"><use href="#i-play"/></svg>Contém vídeo</span>' : '') +
      '<span class="cartaz-ver" aria-hidden="true">Ver projeto <svg class="ic"><use href="#i-seta"/></svg></span></span>' +
      '<span class="cartaz-info"><small>' + p.categoria + (p.ano ? ' · ' + p.ano : '') + '</small><strong>' + p.titulo + '</strong><span>' + (p.grupo || p.sub || p.edital || 'Oriri Agência Cultural') + '</span></span>' +
      '</button></li>';
  }).join('');

  /* ---------- Ver todos os projetos ---------- */
  var btnTodos = document.querySelector('[data-ver-todos]');
  if (PROJETOS.length <= VISIVEIS) btnTodos.parentNode.hidden = true;
  btnTodos.addEventListener('click', function () {
    var aberto = btnTodos.getAttribute('aria-expanded') === 'true';
    grade.querySelectorAll('[data-extra]').forEach(function (li) {
      li.hidden = aberto;
      if (!aberto) requestAnimationFrame(function () { li.classList.add('is-visivel'); });
    });
    btnTodos.setAttribute('aria-expanded', String(!aberto));
    btnTodos.firstChild.textContent = aberto ? 'Ver Todos os Projetos ' : 'Mostrar menos ';
    if (aberto) document.getElementById('projetos').scrollIntoView();
  });

  /* ---------- Modal do projeto ---------- */
  var modal = document.querySelector('[data-modal]');
  var q = function (s) { return modal.querySelector(s); };
  var ultimoFoco = null;

  function pausarVideos(raiz) { raiz.querySelectorAll('video').forEach(function (v) { v.pause(); }); }

  function abrir(p) {
    q('[data-m-capa]').innerHTML = capa(p, false);
    q('[data-m-cat]').textContent = p.categoria;
    q('[data-m-titulo]').textContent = p.titulo;
    q('[data-m-grupo]').textContent = p.grupo || p.sub || '—';
    q('[data-m-edital]').textContent = p.edital;
    q('[data-m-edital]').parentNode.hidden = !p.edital;
    q('[data-m-ano]').textContent = p.ano;
    q('[data-m-ano]').parentNode.hidden = !p.ano;
    var resumo = p.descricao ? p.descricao + ' ' : '';
    if (p.edital) {
      resumo += (p.grupo && !p.descricao ? 'Projeto de ' + p.grupo + ' a' : 'A') + 'provado em: ' +
        p.edital.split(' · ').join(', ') + (p.ano && p.edital.indexOf(p.ano) < 0 ? ' (' + p.ano + ')' : '') + '. ';
    }
    if (p.sub) resumo += 'Atuação da Oriri: ' + p.sub.replace(' & ', ' e ').toLowerCase() + '. ';
    resumo += 'Integra o portfólio de projetos, editais e grupos agenciados da Oriri Agência Cultural.';
    q('[data-m-resumo]').textContent = resumo;
    var ficha = [['Linguagem', p.categoria]];
    if (p.grupo) ficha.push(['Grupo / artista', p.grupo]);
    if (p.sub) ficha.push(['Atuação da Oriri', p.sub]);
    if (p.edital) ficha.push(['Edital / fomento', p.edital]);
    if (p.ano) ficha.push(['Ano', p.ano]);
    ficha.push(['Agência', 'Oriri Agência Cultural']);
    q('[data-m-ficha]').innerHTML = ficha.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('');

    var midia = (p.videos || []).map(function (v, i) {
      return '<figure class="m-video"><button type="button" class="m-video-btn" data-vlb-src="videos/' + v + '" aria-label="' + esc('Assistir: ' + p.titulo + ', vídeo ' + (i + 1)) + '">' +
        '<video muted playsinline preload="metadata" tabindex="-1" src="videos/' + v + '#t=0.1"></video>' +
        '<span class="m-play" aria-hidden="true"><svg><use href="#i-play"/></svg></span></button></figure>';
    }).concat((p.fotos || []).map(function (f, i) {
      return '<figure class="m-foto"><button type="button" class="car-btn" data-lightbox="imagens/' + f + '" data-legenda="' + esc(p.titulo) + '">' +
        img(f, p.titulo + ', foto ' + (i + 1), true) + '<span class="car-zoom" aria-hidden="true"><svg class="ic"><use href="#i-ampliar"/></svg></span></button></figure>';
    }));
    q('[data-m-galeria]').innerHTML = midia.join('');
    q('[data-m-galeria]').hidden = !midia.length;
    q('[data-m-galeria-tit]').hidden = !midia.length;
    q('[data-m-galeria-tit]').textContent = p.videos && p.videos.length ? (p.fotos && p.fotos.length ? 'Galeria e vídeo' : 'Vídeo') : 'Galeria';

    var w = q('[data-m-whats]');
    w.setAttribute('data-whats', 'Olá, Oriri! Vi o projeto "' + p.titulo + '" no site e quero conversar sobre um projeto.');
    prepararWhats(modal);
    ultimoFoco = document.activeElement;
    document.querySelectorAll('video[data-auto]').forEach(function (v) { if (!v.muted) { v.pause(); v.muted = true; } });
    modal.showModal();
    document.body.classList.add('modal-aberto');
    q('.modal-caixa').scrollTop = 0;
  }
  function fechar() { modal.close(); }
  modal.addEventListener('close', function () {
    pausarVideos(modal);
    document.body.classList.remove('modal-aberto');
    if (ultimoFoco) ultimoFoco.focus();
  });
  grade.addEventListener('click', function (e) {
    var c = e.target.closest('[data-projeto]');
    if (c) abrir(PROJETOS[+c.getAttribute('data-projeto')]);
  });
  q('[data-fechar]').addEventListener('click', fechar);
  modal.addEventListener('click', function (e) { if (e.target === modal) fechar(); }); // clique fora

  /* ---------- Lightbox (ampliar cards e fotos) ---------- */
  var lb = document.querySelector('[data-lb]');
  var lbImg = lb.querySelector('[data-lb-img]');
  var lbLeg = lb.querySelector('[data-lb-legenda]');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lightbox]');
    if (!b) return;
    lbImg.src = b.getAttribute('data-lightbox');
    lbImg.alt = b.getAttribute('data-legenda') || '';
    lbLeg.textContent = b.getAttribute('data-legenda') || '';
    lb.showModal();
  });
  lb.querySelector('[data-lb-fechar]').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });

  /* ---------- Carrossel "Quem somos" ---------- */
  var car = document.querySelector('[data-carrossel]');
  if (car) {
    var trilho = car.querySelector('[data-car-trilho]');
    var passo = function () { var item = trilho.querySelector('.car-item'); return item ? item.getBoundingClientRect().width + 20 : 300; };
    car.querySelector('[data-car-prox]').addEventListener('click', function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); });
    car.querySelector('[data-car-ant]').addEventListener('click', function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); });
  }


  /* ---------- Na Estrada · Galeria Viva: faixas contínuas em sentidos opostos ----------
     Pausa com o mouse em cima, aceita arraste (mouse ou dedo) e clique para ampliar. */
  document.querySelectorAll('[data-mural]').forEach(function (fila) {
    var trilho = fila.querySelector('.mural-trilho');
    var modelo = Array.prototype.slice.call(trilho.children);
    var dir = fila.getAttribute('data-mural') === 'direita' ? 1 : -1;
    var VEL = 38;               // px por segundo
    var x = 0, larg = 0, pausado = false, arrastando = false, moveu = 0, x0 = 0, px0 = 0, ultimo = null;

    function medir() {
      // largura de uma volta = soma dos itens originais + espaços
      var gap = parseFloat(getComputedStyle(trilho).columnGap || getComputedStyle(trilho).gap) || 0;
      larg = modelo.reduce(function (t, li) { return t + li.getBoundingClientRect().width + gap; }, 0);
      var precisa = Math.ceil(fila.clientWidth / Math.max(larg, 1)) + 1;
      while (trilho.children.length < modelo.length * (precisa + 1)) {
        modelo.forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('button').tabIndex = -1; trilho.appendChild(c); });
      }
      if (dir === 1 && x === 0) x = -larg;
    }
    function ajusta() { if (larg > 0) { while (x <= -larg) x += larg; while (x > 0) x -= larg; } }
    function quadro(t) {
      if (ultimo !== null && !pausado && !arrastando && larg > 0) {
        var dt = Math.min(0.05, (t - ultimo) / 1000);
        x += dir * VEL * dt;
        ajusta();
      }
      ultimo = t;
      trilho.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      requestAnimationFrame(quadro);
    }

    fila.addEventListener('mouseenter', function () { pausado = true; });
    fila.addEventListener('mouseleave', function () { pausado = false; });
    fila.addEventListener('focusin', function () { pausado = true; });
    fila.addEventListener('focusout', function () { pausado = false; });

    fila.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      arrastando = true; moveu = 0; x0 = x; px0 = e.clientX;
    });
    window.addEventListener('pointermove', function (e) {
      if (!arrastando) return;
      var dx = e.clientX - px0;
      moveu = Math.max(moveu, Math.abs(dx));
      if (moveu > 4) fila.classList.add('is-arrastando');
      x = x0 + dx; ajusta();
    });
    function soltar() { if (arrastando) { arrastando = false; fila.classList.remove('is-arrastando'); } }
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
    // depois de arrastar, o clique não abre a imagem
    fila.addEventListener('click', function (e) { if (moveu > 4) { e.stopPropagation(); e.preventDefault(); moveu = 0; } }, true);

    medir();
    window.addEventListener('load', function () { medir(); ajusta(); });
    window.addEventListener('resize', function () { medir(); ajusta(); });
    requestAnimationFrame(quadro);
  });

  /* ---------- Pilar 01: alternar entre os vídeos ---------- */
  document.querySelectorAll('[data-playlist]').forEach(function (pl) {
    var video = pl.querySelector('[data-pl-video]');
    var leg = pl.querySelector('[data-pl-leg-alvo]');
    pl.querySelectorAll('[data-pl-src]').forEach(function (b) {
      b.addEventListener('click', function () {
        pl.querySelectorAll('[data-pl-src]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var tocando = !video.paused;
        video.pause();
        video.src = b.getAttribute('data-pl-src') + '#t=0.1';
        leg.textContent = b.getAttribute('data-pl-leg');
        if (tocando) video.play().catch(function () {});
      });
    });
  });

  /* =========================================================
     VÍDEOS · REGRA 1 — vídeos das seções da página
     Tocam sem som quando entram na tela (45% visível) e pausam/mutam ao sair.
     Botão "Ativar som": liga o áudio, volta ao início e silencia os demais.
     ========================================================= */
  var autos = Array.prototype.slice.call(document.querySelectorAll('video[data-auto]'));

  function rotuloSom(v) {
    if (!v._botaoSom) return;
    v._botaoSom.textContent = v.muted ? '🔊 Ativar som' : '🔇 Mutar';
    v._botaoSom.setAttribute('aria-pressed', String(!v.muted));
  }
  function silenciar(v) { v.pause(); v.muted = true; rotuloSom(v); }
  function silenciarOutros(atual) {
    document.querySelectorAll('video').forEach(function (v) { if (v !== atual && (!v.paused || !v.muted)) silenciar(v); });
  }

  autos.forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    if (v.hasAttribute('data-sem-som')) return; // stop motion sem faixa de áudio: só o controle por rolagem
    var caixa = v.parentNode;
    if (!caixa.classList.contains('vid-caixa')) {
      caixa = document.createElement('div');
      caixa.className = 'vid-caixa';
      v.parentNode.insertBefore(caixa, v);
      caixa.appendChild(v);
    }
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'vid-som';
    caixa.appendChild(b);
    v._botaoSom = b;
    rotuloSom(v);
    b.addEventListener('click', function () {
      if (v.muted) {
        silenciarOutros(v);
        v.muted = false;
        v.currentTime = 0;
        v.play().catch(function () {});
      } else {
        v.muted = true;
      }
      rotuloSom(v);
    });
    // som ligado pelos controles nativos também silencia os demais
    v.addEventListener('volumechange', function () {
      if (!v.muted) silenciarOutros(v);
      rotuloSom(v);
    });
  });

  if ('IntersectionObserver' in window) {
    var obsVideo = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        var v = e.target;
        v._visivel = e.isIntersecting;
        if (e.isIntersecting) {
          if (!document.querySelector('dialog[open]')) v.play().catch(function () {});
        } else {
          silenciar(v);
        }
      });
    }, { threshold: 0.45 });
    autos.forEach(function (v) { obsVideo.observe(v); });
  }

  /* =========================================================
     VÍDEOS · REGRA 2 — vídeos dentro dos modais de Projetos
     Miniatura com "play"; ao clicar abre um lightbox acima do modal,
     com som. Fechar (×, fundo ou ESC) pausa e volta para o mesmo modal.
     ========================================================= */
  var vlb = document.querySelector('[data-vlb]');
  var vlbVideo = vlb.querySelector('[data-vlb-video]');
  var vlbOrigem = null;
  modal.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vlb-src]');
    if (!b) return;
    vlbOrigem = b;
    silenciarOutros(null);
    vlbVideo.src = b.getAttribute('data-vlb-src');
    vlbVideo.muted = false;
    vlb.showModal();
    vlbVideo.play().catch(function () {});
  });
  function fecharVlb() { if (vlb.open) vlb.close(); }
  vlb.querySelector('[data-vlb-fechar]').addEventListener('click', fecharVlb);
  vlb.addEventListener('click', function (e) { if (e.target === vlb) fecharVlb(); });
  vlb.addEventListener('cancel', function (e) { e.preventDefault(); e.stopPropagation(); fecharVlb(); }); // ESC fecha só o vídeo
  // ao fechar o modal do projeto, os vídeos da página que estão na tela voltam a tocar (sem som)
  modal.addEventListener('close', function () {
    autos.forEach(function (v) { if (v._visivel) v.play().catch(function () {}); });
  });
  vlb.addEventListener('close', function () {
    vlbVideo.pause();
    vlbVideo.removeAttribute('src');
    vlbVideo.load();
    if (vlbOrigem) vlbOrigem.focus();
  });

  prepararWhats();

  /* ---------- Navbar ---------- */
  var topo = document.querySelector('[data-topo]');
  function aoRolar() { topo.classList.toggle('is-rolado', window.scrollY > 10); }
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  var btn = document.querySelector('[data-menu-btn]');
  var menu = document.getElementById('menu');
  function fecharMenu() { btn.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-aberto'); }
  btn.addEventListener('click', function () {
    var aberto = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!aberto));
    menu.classList.toggle('is-aberto', !aberto);
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) fecharMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });

  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]:not(.pilula)'));
  if ('IntersectionObserver' in window) {
    var obsSecao = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('is-atual', l.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var a = document.querySelector(l.getAttribute('href')); if (a) obsSecao.observe(a); });
  }

  /* ---------- Revelar ao rolar ---------- */
  var revela = document.querySelectorAll('.revela');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visivel'); obs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revela.forEach(function (el) {
      var irmaos = el.parentElement.children;
      var idx = Array.prototype.indexOf.call(irmaos, el);
      el.style.transitionDelay = (idx % 3) * 110 + 'ms';
      obs.observe(el);
    });
  } else {
    revela.forEach(function (el) { el.classList.add('is-visivel'); });
  }

  /* ---------- Parallax horizontal das faixas (ligado ao scroll) ----------
     Descendo a página: fileira de cima → direita, fileira de baixo → esquerda.
     Subindo: o movimento inverte. Suavizado com requestAnimationFrame. */
  var secFaixas = document.querySelector('[data-faixas]');
  var fileiras = [
    { el: document.querySelector('[data-faixa="direita"] .faixa-trilho'), dir: 1 },
    { el: document.querySelector('[data-faixa="esquerda"] .faixa-trilho'), dir: -1 }
  ];
  fileiras.forEach(function (f) { f.modelo = Array.prototype.slice.call(f.el.children); f.atual = null; });
  var curso = 0;        // quanto cada fileira percorre (px) enquanto a seção atravessa a tela
  var rodando = false;

  // duplica os cards até a fileira cobrir a tela + o percurso, sem buracos nas pontas
  function preencher() {
    var vw = document.documentElement.clientWidth;
    curso = Math.round(Math.min(vw * 0.55, 700));
    fileiras.forEach(function (f) {
      var precisa = vw + curso * 2 + 200;
      var guarda = 0;
      while (f.el.scrollWidth < precisa && guarda++ < 12) {
        f.modelo.forEach(function (t) {
          var c = t.cloneNode(true);
          f.el.appendChild(c);
        });
      }
      f.base = -(f.el.scrollWidth - vw) / 2; // centraliza: sobra igual dos dois lados
    });
  }

  function progresso() {
    var r = secFaixas.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = (vh - r.top) / (vh + r.height); // 0 quando a seção entra por baixo, 1 quando sai por cima
    return Math.max(0, Math.min(1, p));
  }

  function quadro() {
    var p = progresso() - 0.5; // -0,5 … 0,5
    var continuar = false;
    fileiras.forEach(function (f) {
      var alvo = f.base + f.dir * p * curso;
      if (f.atual === null) f.atual = alvo;
      f.atual += (alvo - f.atual) * 0.12; // suavização
      if (Math.abs(alvo - f.atual) > 0.3) continuar = true; else f.atual = alvo;
      f.el.style.transform = 'translate3d(' + f.atual.toFixed(2) + 'px,0,0)';
    });
    if (continuar) requestAnimationFrame(quadro); else rodando = false;
  }
  function mover() { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }

  preencher();
  mover();
  window.addEventListener('scroll', mover, { passive: true });
  window.addEventListener('resize', function () { preencher(); mover(); });

  /* ---------- Contadores (count-up ao entrar na tela) ----------
     O HTML já traz os valores finais (20, 50, 30): se a animação não
     disparar por qualquer motivo, os números certos continuam na tela. */
  var numFmt = new Intl.NumberFormat('pt-BR');
  var contadores = Array.prototype.slice.call(document.querySelectorAll('[data-conta]'));
  var faixaNumeros = document.querySelector('.numeros') || document.querySelector('[data-impacto]');
  var contou = false;
  function valorFinal(el) { el.textContent = numFmt.format(+el.getAttribute('data-conta')); }
  function contar(el) {
    var fim = +el.getAttribute('data-conta');
    var dur = 2000, t0 = null;
    el.textContent = '0';
    function passo(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3); // desacelera no final
      el.textContent = numFmt.format(Math.round(fim * e));
      if (k < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
    // garantia: termina sempre no valor final, mesmo se o requestAnimationFrame for interrompido
    setTimeout(function () { valorFinal(el); }, dur + 1500);
  }
  function iniciarContagem() {
    if (contou) return;
    contou = true;
    contadores.forEach(contar);
    window.removeEventListener('scroll', verificarNaRolagem);
  }
  function naTela(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  // fallback por rolagem: cobre navegadores em que o observer não dispara
  function verificarNaRolagem() { if (faixaNumeros && naTela(faixaNumeros)) iniciarContagem(); }

  if ('IntersectionObserver' in window && faixaNumeros) {
    var obsNum = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) { iniciarContagem(); obsNum.disconnect(); }
      });
    }, { threshold: 0.1 }); // observa só a faixa dos números, sem rootMargin negativo
    obsNum.observe(faixaNumeros);
  }
  window.addEventListener('scroll', verificarNaRolagem, { passive: true });
  // fallback de tempo: 1,5 s depois de carregar, se os números já estiverem na tela, conta
  setTimeout(verificarNaRolagem, 1500);
  // e, se a animação nunca começar, os valores finais já estão no HTML
  contadores.forEach(function (el) { if (!contou) valorFinal(el); });

  var ano = document.querySelector('[data-ano]');
  if (ano) ano.textContent = new Date().getFullYear();
})();
