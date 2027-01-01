/*
 * Shared by the three mockups: sample game, texts, hats, and the click-through. Each direction only
 * draws: `window.DIRECTION = { home, cards, name, word, describe, vote, out, result }`, each taking
 * the context and returning HTML. State lives in the URL hash so index.html can drive the frames.
 */
(() => {
  const TEXT = {
    vi: {
      title: 'Undercover',
      play: 'Ván mới',
      resume: 'Tiếp tục ván đang chơi',
      rules: 'Luật chơi',
      language: 'Tiếng Việt',
      settings: 'Cài đặt',
      back: 'Quay lại',
      round: 'Vòng {n}',
      left: 'Kẻ xâm nhập còn lại',
      civilian: 'Dân thường',
      undercover: 'Gián điệp',
      mrwhite: 'Mũ trắng',
      player: 'Người chơi {n}',
      pick: 'Hãy chọn một lá bài',
      pickHat: 'Hãy chọn một chiếc mũ',
      card: 'Lá bài {n}',
      hat: 'Mũ {n}',
      change: 'Đổi từ khác',
      enter: 'Nhập tên của bạn để xem từ bí mật',
      alone: 'Hãy chắc chắn không ai khác đang nhìn!',
      placeholder: 'Nhập tên',
      get: 'Xem từ bí mật',
      yourWord: 'Từ bí mật của bạn là',
      noWord: 'Bạn không có từ bí mật',
      youAreMrWhite: 'Bạn là Mũ trắng',
      hold: 'Giữ để xem',
      release: 'Thả ra để che',
      ok: 'OK',
      describe: 'Thời gian mô tả',
      rule: 'Mô tả từ bí mật của bạn theo thứ tự hiển thị, chỉ dùng một từ hoặc một cụm từ.',
      speaking: 'Đang mô tả',
      next: 'Tiếp',
      toVote: 'Sang bỏ phiếu',
      vote: 'Thời gian loại người',
      voteHint: 'Thảo luận, rồi cùng chỉ tay vào người muốn loại!',
      again: 'Mô tả lại',
      choose: 'Chọn một người',
      oust: 'Loại {name}',
      outAs: 'Đã bị loại: {role}',
      outUndercover: 'Một Gián điệp đã bị loại!',
      outMrwhite: 'Mũ trắng đã bị loại!',
      outCivilian: 'Một Dân thường đã bị loại!',
      win: 'Dân thường thắng!',
      civilianWord: 'Từ của Dân thường',
      undercoverWord: 'Từ của Gián điệp',
      outRound: 'bị loại ở vòng {n}',
      points: 'điểm',
      home: 'Trang chủ',
      replay: 'Chơi lại',
      wordA: 'Trà sữa',
      wordB: 'Cà phê sữa',
      seconds: 'giây',
    },
    en: {
      title: 'Undercover',
      play: 'New game',
      resume: 'Continue game',
      rules: 'How to play',
      language: 'English',
      settings: 'Settings',
      back: 'Back',
      round: 'Round {n}',
      left: 'Remaining infiltrators',
      civilian: 'Civilian',
      undercover: 'Undercover',
      mrwhite: 'Mr. White',
      player: 'Player {n}',
      pick: 'Please pick a card',
      pickHat: 'Please pick a hat',
      card: 'Card {n}',
      hat: 'Hat {n}',
      change: 'Change word',
      enter: 'Enter your name to unveil your secret word',
      alone: 'Make sure nobody else is looking!',
      placeholder: 'Enter name',
      get: 'Get your secret word',
      yourWord: 'Your secret word is',
      noWord: 'You have no secret word',
      youAreMrWhite: 'You are Mr. White',
      hold: 'Hold to see',
      release: 'Let go to hide',
      ok: 'OK',
      describe: 'Description Time',
      rule: 'Describe your secret word in the indicated order, using just a word or phrase.',
      speaking: 'Now describing',
      next: 'Next',
      toVote: 'Go to Vote',
      vote: 'Elimination Time',
      voteHint: 'Discuss, then vote somebody out by pointing fingers simultaneously!',
      again: 'Describe again',
      choose: 'Choose a player',
      oust: 'Eliminate {name}',
      outAs: 'Eliminated: {role}',
      outUndercover: 'An Undercover has been eliminated!',
      outMrwhite: 'Mr. White has been eliminated!',
      outCivilian: 'A Civilian has been eliminated!',
      win: 'The Civilians win!',
      civilianWord: 'Civilian word',
      undercoverWord: 'Undercover word',
      outRound: 'out in round {n}',
      points: 'pts',
      home: 'Home',
      replay: 'Play again',
      wordA: 'Tennis ball',
      wordB: 'Shuttlecock',
      seconds: 'seconds',
    },
  };

  /** Seat 2 is the worst case: 20 characters without a space. */
  const NAMES =
    'An Trầnnguyễnhoàngkhánh Chi Bình Dũng Em Giang Hà Khoa Linh Minh Ngọc Oanh Phúc Quân Sơn Thảo Uyên Việt Yến'.split(
      ' ',
    );

  const HATS = [
    // fedora
    '<path class="h" d="M33 58C33 30 41 13 52 15q8 6 16 0c11-2 19 15 19 43z"/><path class="b" d="M33 45h54v12H33z"/><path class="h" d="M5 57q55-9 110 0c0 10-24 14-55 14S5 67 5 57z"/>',
    // nón lá
    '<path class="h" d="M60 8l57 54q-57 15-114 0z"/><path class="l" d="M39 29q21 7 42 0M22 46q38 11 76 0"/>',
    // top hat
    '<path class="h" d="M33 62L29 7q31 6 62 0l-4 55z"/><path class="b" d="M32 46h56l-1 13H33z"/><path class="h" d="M10 60q50-6 100 0c0 8-22 11-50 11S10 68 10 60z"/>',
    // cap
    '<path class="h" d="M20 62c-2-28 16-45 38-45s36 15 36 39c12 0 23 4 24 12-14-5-28-6-40-6z"/><path class="l" d="M58 18c9 12 12 26 10 43"/><circle class="b" cx="57" cy="16" r="5"/>',
    // bowler
    '<path class="h" d="M30 58c0-34 12-44 30-44s30 10 30 44z"/><path class="b" d="M30 45h60v12H30z"/><path class="h" d="M11 52c6 7 24 8 49 8s43-1 49-8c5 14-16 20-49 20S6 66 11 52z"/>',
    // beanie
    '<path class="h" d="M27 54c0-25 14-36 33-36s33 11 33 36z"/><rect class="b" x="20" y="50" width="80" height="20" rx="8"/><circle class="b" cx="60" cy="13" r="9"/>',
    // cowboy
    '<path class="h" d="M35 56c0-28 5-42 15-42q10 8 20 0c10 0 15 14 15 42z"/><path class="b" d="M35 44h50v12H35z"/><path class="h" d="M3 38c10 14 31 17 57 17s47-3 57-17c-1 24-26 32-57 32S4 62 3 38z"/>',
    // party cone
    '<path class="h" d="M60 9l29 60q-29 6-58 0z"/><path class="b" d="M48 34l31 12 5 11-43-9z"/><circle class="b" cx="60" cy="9" r="7"/>',
    // beret
    '<path class="h" d="M13 48c-3-25 37-36 66-30 29 5 36 27 18 36l-56 8c-15 1-27-6-28-14z"/><path class="b" d="M38 56l58-7-2 12-51 8z"/><path class="l" d="M62 17l4-10"/>',
    // chef
    '<path class="h" d="M37 50C10 48 13 15 39 20c4-17 38-17 42 0 26-5 29 28 2 30z"/><path class="b" d="M37 46h46v23H37z"/>',
    // wizard
    '<path class="h" d="M66 4c1 18 15 36 21 56H33c8-14 15-34 33-56z"/><path class="b" d="M39 46h43l5 13H33z"/><path class="h" d="M8 61q52-8 104 0c0 7-24 10-52 10S8 68 8 61z"/>',
    // boater
    '<path class="h" d="M32 24h56v34H32z"/><path class="b" d="M32 41h56v14H32z"/><rect class="h" x="6" y="55" width="108" height="13" rx="6"/>',
    // mortarboard
    '<path class="b" d="M32 42h56v20q-28 14-56 0z"/><path class="h" d="M60 14l57 21-57 21L3 35z"/><path class="l" d="M104 40v20"/><circle class="b" cx="104" cy="63" r="5"/>',
    // helmet
    '<path class="h" d="M17 66C9 24 38 10 62 10c33 0 48 25 43 56z"/><path class="b" d="M58 32h45q5 12 2 24H66q-12-10-8-24z"/>',
    // bucket
    '<path class="h" d="M39 16h42l8 30H31z"/><path class="b" d="M33 38h54l2 9H31z"/><path class="h" d="M31 46h58l18 22q-47 9-94 0z"/>',
    // sombrero
    '<path class="h" d="M43 52c0-32 8-45 17-45s17 13 17 45z"/><path class="b" d="M44 40h32l1 11H43z"/><path class="h" d="M1 40c16 13 35 11 59 11s43 2 59-11c-1 41-117 41-118 0z"/>',
    // hard hat
    '<path class="h" d="M21 58c0-30 18-43 39-43s39 13 39 43z"/><path class="b" d="M52 12h16v44H52z"/><rect class="h" x="10" y="56" width="100" height="12" rx="6"/>',
    // jester
    '<path class="h" d="M25 60C21 40 6 38 9 20c17-4 30 7 37 20C48 24 54 13 60 7c6 6 12 17 14 33 7-13 20-24 37-20 3 18-12 20-16 40z"/><path class="b" d="M23 56h74v13H23z"/><circle class="b" cx="9" cy="20" r="5"/><circle class="b" cx="60" cy="8" r="5"/><circle class="b" cx="111" cy="20" r="5"/>',
    // tricorn
    '<path class="h" d="M3 32c22-2 38-19 57-19s35 17 57 19c-10 28-31 37-57 37S13 60 3 32z"/><path class="l" d="M14 42c20-3 32-15 46-15s26 12 46 15"/>',
    // sailor
    '<path class="h" d="M17 38c0-23 86-23 86 0L91 52H29z"/><path class="b" d="M28 48h64v15H28z"/><path class="l" d="M31 62l-7 10M38 63l-3 10"/>',
  ];

  const svg = (box, inner, cls = '') => {
    return `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${inner}</svg>`;
  };

  const GLYPH = {
    civilian:
      '<path fill="currentColor" fill-rule="evenodd" d="M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38zm-7 13a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm14 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM15 29h18c-2 5-5 7-9 7s-7-2-9-7z"/>',
    undercover:
      '<path fill="currentColor" fill-rule="evenodd" d="M3 15c13-4 29-4 42 0 1 13-5 20-12 20-5 0-6-4-9-4s-4 4-9 4C8 35 2 28 3 15zm13 5c-4 0-7 2-7 4 2 3 5 4 8 4s4-2 4-4-2-4-5-4zm16 0c-3 0-5 2-5 4s1 4 4 4 6-1 8-4c0-2-3-4-7-4z"/>',
    mrwhite:
      '<path fill="#fff" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" d="M13 30C13 16 17 9 21 10q3 2 6 0c4-1 8 6 8 20 5 0 9 1 10 3 0 4-9 6-21 6S3 37 3 33c1-2 5-3 10-3z"/><path d="M13 29q11 3 22 0" stroke="currentColor" stroke-width="2.5" fill="none"/>',
  };

  const ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>',
  };

  const KEYS = ['screen', 'theme', 'lang', 'n', 'speaker', 'pick', 'time', 'who', 'held'];
  const state = {
    screen: 'home',
    theme: 'dark',
    lang: 'vi',
    n: 5,
    speaker: 0,
    pick: -1,
    time: 29,
    who: 'word',
    held: 0,
  };
  const TIMER = 30;
  let ticking = 0;

  const escape = (text) => {
    return text.replace(/[&<>"]/g, (char) => {
      return `&#${char.charCodeAt(0)};`;
    });
  };

  /** Characters per line when a name may break into two lines. */
  const perLine = (text) => {
    return text.length <= 10 ? text.length : Math.ceil(text.length / 2);
  };

  /** A long name without spaces breaks in the middle, not one letter before its end. */
  const breakable = (text) => {
    const half = perLine(text);

    return text.length > 10 && !text.includes(' ')
      ? `${escape(text.slice(0, half))}<wbr>${escape(text.slice(half))}`
      : escape(text);
  };

  const buildPlayers = (n) => {
    const spies = n > 5 ? [2, 8, 12, 17] : [2];
    const whites = n > 5 ? [3, 14] : [3];

    return NAMES.slice(0, n).map((name, seat) => {
      const role = spies.includes(seat)
        ? 'undercover'
        : whites.includes(seat)
          ? 'mrwhite'
          : 'civilian';

      return {
        seat,
        name,
        role,
        isOut: seat === 3,
        total: role === 'civilian' ? 3 : (seat * 7) % 17,
      };
    });
  };

  const buildContext = () => {
    const t = (key, values = {}) => {
      return (TEXT[state.lang][key] ?? key).replace(/\{(\w+)\}/g, (_all, name) => {
        return escape(String(values[name]));
      });
    };
    const players = buildPlayers(state.n);
    const alive = players.filter((player) => {
      return !player.isOut;
    });

    return {
      ...state,
      t,
      players,
      alive,
      out: players.filter((player) => {
        return player.isOut;
      }),
      speaking: alive[state.speaker % alive.length],
      picked: players[state.pick],
      left: state.n > 5 ? { undercover: 4, mrwhite: 1 } : { undercover: 1, mrwhite: 0 },
      hat: (seat, cls = '') => {
        return svg('0 0 120 76', HATS[seat % HATS.length], `hat ${cls}`);
      },
      glyph: (role, cls = '') => {
        return svg('0 0 48 48', GLYPH[role], `glyph ${cls}`);
      },
      icon: (name) => {
        return svg('0 0 24 24', ICON[name], 'icon');
      },
      svg,
      /** A name that fits its box: CSS reads --ch (two lines allowed) or --len (one line). */
      name: (player, tag = 'span') => {
        return `<${tag} class="nm" style="--ch:${Math.max(5, perLine(player.name))};--len:${Math.max(5, player.name.length)}">${breakable(player.name)}</${tag}>`;
      },
      top: (title) => {
        return `<header class="top"><button class="ib" data-go="home" aria-label="${t('back')}">${svg('0 0 24 24', ICON.back, 'icon')}</button><h1>${title}</h1></header>`;
      },
      facts: () => {
        const { left } = buildContext();

        return `<div class="facts"><b class="round">${t('round', { n: 2 })}</b><div class="left"><span class="cap">${t('left')}</span><span class="counts"><span>${t('undercover')} <b>${left.undercover}</b></span><span>${t('mrwhite')} <b>${left.mrwhite}</b></span></span></div></div>`;
      },
      btn: (label, attrs, kind = '') => {
        return `<button class="btn ${kind}" ${attrs}><span>${label}</span></button>`;
      },
      voteActs: () => {
        const picked = players[state.pick];

        return `<footer class="acts"><button class="btn" data-go="describe"><span>${t('again')}</span></button><button class="btn danger ${picked && picked.name.length > 12 ? 'long' : ''}" data-go="out" ${picked ? '' : 'disabled'}><span>${picked ? t('oust', { name: '|' }).replace('&#124;', '|').replace('|', breakable(picked.name)) : t('choose')}</span></button></footer>`;
      },
      /** The same two lines for every role; they enter the page only while the button is held. */
      secret: () => {
        return '<p class="s-cap" data-secret="cap">&nbsp;</p><p class="s-word" data-secret="word">&nbsp;</p>';
      },
      holdActs: () => {
        return `<footer class="acts"><button class="btn hold" data-hold><span>${t('hold')}</span></button><button class="btn main" data-go="describe" disabled data-ok><span>${t('ok')}</span></button></footer>`;
      },
      results: () => {
        return players
          .toSorted((one, other) => {
            return Number(one.role !== 'civilian') - Number(other.role !== 'civilian');
          })
          .map((player) => {
            const gain = player.role === 'civilian' ? 3 : 0;
            const round = player.role === 'civilian' ? '' : player.isOut ? 1 : 2;

            return { ...player, gain, round };
          });
      },
    };
  };

  const setSecret = (isShown) => {
    const { t, who } = buildContext();
    const lines =
      who === 'white'
        ? { cap: t('noWord'), word: t('youAreMrWhite') }
        : { cap: t('yourWord'), word: t('wordA') };
    document.body.classList.toggle('holding', isShown);
    for (const line of document.querySelectorAll('[data-secret]')) {
      line.textContent = isShown ? lines[line.dataset.secret] : '\u00a0';
    }
    const hold = document.querySelector('[data-hold] span');
    if (hold) {
      hold.textContent = isShown ? t('release') : t('hold');
    }
    if (isShown) {
      document.querySelector('[data-ok]')?.removeAttribute('disabled');
    }
  };

  const showTime = () => {
    document.documentElement.style.setProperty('--gone', String(1 - state.time / TIMER));
    document.documentElement.classList.toggle('late', state.time <= 5);
    const digits = String(state.time).padStart(2, '0');
    for (const node of document.querySelectorAll('[data-time]')) {
      node.textContent = node.dataset.time === 'all' ? digits : digits[Number(node.dataset.time)];
    }
  };

  const markScroll = () => {
    const list = document.querySelector('.body');
    document.body.classList.toggle(
      'scrolls',
      list !== null && list.scrollHeight > list.clientHeight + 1,
    );
  };

  const render = (focus) => {
    const context = buildContext();
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    root.lang = state.lang;
    document.title = `Undercover: ${state.screen}`;
    document.body.className = `s-${state.screen} ${state.n > 8 ? 'many' : 'few'}`;
    document.body.innerHTML = window.DIRECTION[state.screen](context);
    showTime();
    if (focus) {
      const target = document.querySelector(focus);
      if (target?.tagName === 'H1') {
        target.tabIndex = -1;
      }
      target?.focus({ preventScroll: true });
    }
    if (state.screen === 'describe') {
      document.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
    }
    markScroll();
    if (state.held) {
      setSecret(true);
    }
    clearInterval(ticking);
    if (state.screen === 'describe' && !location.hash.includes('still')) {
      ticking = setInterval(() => {
        state.time = state.time > 0 ? state.time - 1 : 0;
        showTime();
      }, 1000);
    }
  };

  const go = (changes, focus) => {
    Object.assign(state, changes);
    render(focus);
  };

  const readHash = () => {
    const params = new URLSearchParams(location.hash.slice(1));
    Object.assign(state, { speaker: 0, pick: -1, time: 29, who: 'word', held: 0 });
    for (const key of KEYS) {
      const value = params.get(key);
      if (value !== null) {
        state[key] = typeof state[key] === 'number' ? Number(value) : value;
      }
    }
    render();
  };

  addEventListener('hashchange', readHash);
  addEventListener('resize', markScroll);
  document.fonts.addEventListener('loadingdone', markScroll);

  addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button || button.disabled) {
      return;
    }
    const { go: screen, pick, next, lang } = button.dataset;
    if (screen) {
      go({ screen, pick: screen === 'out' ? state.pick : -1, speaker: 0, time: 29, held: 0 }, 'h1');
    }
    if (pick !== undefined) {
      go({ pick: Number(pick) === state.pick ? -1 : Number(pick) }, `[data-pick="${pick}"]`);
    }
    if (next !== undefined) {
      go({ speaker: state.speaker + 1, time: 29 }, '[data-next]');
    }
    if (lang !== undefined) {
      go({ lang: state.lang === 'vi' ? 'en' : 'vi' }, '[data-lang]');
    }
  });

  const isHold = (event) => {
    return event.target instanceof Element && event.target.closest('[data-hold]');
  };
  const hide = () => {
    if (document.body.classList.contains('holding')) {
      setSecret(false);
    }
  };
  addEventListener('pointerdown', (event) => {
    if (isHold(event) && event.button === 0) {
      event.target.closest('[data-hold]').setPointerCapture(event.pointerId);
      setSecret(true);
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'blur', 'keyup', 'resize']) {
    addEventListener(type, hide);
  }
  addEventListener('keydown', (event) => {
    if (isHold(event) && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      if (!event.repeat) {
        setSecret(true);
      }
    }
  });
  addEventListener('contextmenu', (event) => {
    if (isHold(event)) {
      event.preventDefault();
    }
  });
  addEventListener('DOMContentLoaded', readHash);
})();
