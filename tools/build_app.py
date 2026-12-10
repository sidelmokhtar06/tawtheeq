"""Builds app/index.html (the real app) from prototype/tawtheeq.html (the approved design).
Swaps every simulated part for the real Supabase calls. Run: python3 tools/build_app.py"""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
s = (ROOT / 'prototype/tawtheeq.html').read_text()
SB_URL = 'https://tssqtocnskimtxrobxvo.supabase.co'      # change both lines for a new project
SB_KEY = 'sb_publishable_m1gYODQIyRL9IfPfENJqrA_DD_nr9d4'  # publishable key: meant to be public

def once(a, b):
    global s
    assert s.count(a) == 1, 'not found once: ' + a[:80]
    s = s.replace(a, b)
def sub(pattern, repl):
    global s
    s2, n = re.subn(pattern, lambda m: repl, s, count=1, flags=re.S)
    assert n == 1, 'pattern not found: ' + pattern[:80]
    s = s2

# ---------- page shell ----------
once('<title>Tawtheeq Prototype</title>', '<title>Tawtheeq · توثيق</title>')
once('html,body{height:100%}', 'html,body{height:100%;margin:0}\n[hidden]{display:none!important}\n#simulate{display:none!important}')
once('<div class="note">Empreinte réelle, calculée sur cet appareil. Serveur simulé : le code, le verrouillage et le 2e téléphone sont joués localement.</div>',
     '<div class="note">Tout est réel : l\'empreinte est calculée sur votre appareil, seuls les 64 caractères vont dans Supabase.</div>')
once('<div class="latin" style="margin-top:10px">TAWTHEEQ · PROTOTYPE</div>', '<div class="latin" style="margin-top:10px">TAWTHEEQ</div>')
once('← retour au prototype', '← retour à l\'application')
once('<b class="ltr">tawtheeq.app</b>', '<b class="ltr" id="wallUrl"></b>')
sub(r'<div class="wall-note">.*?</div>', '')

# ---------- counterparty confirm screen ----------
once('    <!-- RESULT -->', '''    <!-- CONFIRM (the other person opened the share link) -->
    <section class="screen" id="confirm" aria-label="Confirmer">
      <div class="top">
        <div class="mark"><span class="app-icon" data-icon="26"></span><b lang="ar" style="font-size:24px">توثيق</b></div>
        <span class="status"><i></i><span data-i18n="c_chip"></span></span>
      </div>
      <div class="deal-head">
        <div class="seal-wrap glowing" id="cSeal"></div>
        <div class="deal-code ltr" id="cCode"></div>
      </div>
      <h1 class="display" style="font-size:30px" id="cTitle" data-i18n="c_title"></h1>
      <p class="sub" style="margin-top:-8px" id="cSub" data-i18n="c_sub"></p>
      <div class="glass" id="cText" hidden style="padding:18px 20px;display:flex;flex-direction:column;gap:8px;font-size:15px;line-height:1.55;overflow-wrap:anywhere"></div>
      <label class="glass drop vdrop" id="cdrop" for="cfile">
        <input type="file" id="cfile" data-i18n-aria="c_drop">
        <div class="halo" aria-hidden="true">
          <svg width="72" height="72" viewBox="0 0 72 72"><circle class="spin" cx="36" cy="36" r="33" fill="none" stroke="#E8C27A" stroke-width="1.5" stroke-dasharray="3 5"/><circle cx="36" cy="36" r="24" fill="rgba(232,194,122,.10)" stroke="#3A4170"/><path d="M28 36.5l5.5 5.5 11-11" fill="none" stroke="#E8C27A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <span class="t" id="cname" data-i18n="c_drop"></span>
      </label>
      <p class="err" id="cErr" role="alert"></p>
      <div class="foot">
        <button class="cta" type="button" id="cBtn"><span id="cBtnTxt" data-i18n="c_btn"></span></button>
      </div>
    </section>

    <!-- RESULT -->''')

# ---------- words ----------
once("      copy_proof: 'Copier mon lien de preuve',",
     "      c_chip: '2/2 · VOUS', c_title: 'On vous demande de confirmer ce sceau.', c_sub: 'Choisissez le même fichier que l\\'autre personne. Rien n\\'est envoyé, seulement son empreinte.',\n"
     "      c_drop: 'Choisir le même fichier', c_btn: 'Confirmer et verrouiller',\n"
     "      c_title_txt: 'Lisez ce texte. S\\'il est juste, confirmez.', c_sub_txt: 'Après confirmation, personne ne pourra le changer : ni vous, ni l\\'autre personne.', c_btn_txt: 'Confirmer ce texte',\n"
     "      err_mismatch: 'Ce n\\'est pas le même fichier. Le sceau reste ouvert.', err_expired: 'Ce sceau a expiré : personne n\\'a confirmé à temps.', err_link: 'Lien invalide ou incomplet.',\n"
     "      err_net: 'Connexion impossible. Vérifiez internet et réessayez.', busy: 'Un instant…',\n"
     "      copy_proof: 'Copier mon lien de preuve',")
once("      copy_proof: 'انسخ رابط الإثبات',",
     "      c_chip: '2/2 · أنت', c_title: 'يُطلب منك تأكيد هذا الختم.', c_sub: 'اختر نفس الملف الذي لدى الطرف الآخر. لا يُرسل شيء سوى بصمته.',\n"
     "      c_drop: 'اختر نفس الملف', c_btn: 'أكّد واقفل',\n"
     "      c_title_txt: 'اقرأ هذا النص. إن كان صحيحًا فأكّده.', c_sub_txt: 'بعد التأكيد لا يستطيع أحد تغييره: لا أنت ولا الطرف الآخر.', c_btn_txt: 'أكّد هذا النص',\n"
     "      err_mismatch: 'ليس نفس الملف. الختم ما زال مفتوحًا.', err_expired: 'انتهت مهلة هذا الختم.', err_link: 'رابط غير صالح.',\n"
     "      err_net: 'تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.', busy: 'لحظة…',\n"
     "      copy_proof: 'انسخ رابط الإثبات',")
once("err_unknown: \"Code inconnu. Scellez d'abord un fichier.\"", "err_unknown: 'Code inconnu. Vérifiez les lettres et les chiffres.'")
once("err_unknown: 'رمز غير معروف. وثّق ملفًا أولاً.'", "err_unknown: 'رمز غير معروف. تحقق من الحروف والأرقام.'")

# ---------- Supabase layer ----------
once("  const state = { kind: 'remise',", f'''  // ---------- Supabase (only the publishable key: every write goes through the 4 checked functions) ----------
  const SB_URL = '{SB_URL}';
  const SB_KEY = '{SB_KEY}';
  const APP_URL = location.origin + location.pathname;
  async function rpc(fn, body) {{
    const res = await fetch(SB_URL + '/rest/v1/rpc/' + fn, {{
      method: 'POST',
      headers: {{ 'Content-Type': 'application/json', apikey: SB_KEY }},
      body: JSON.stringify(body || {{}})
    }});
    const data = await res.json().catch(() => null);
    if (!res.ok) {{ const e = new Error((data && data.message) || 'HTTP ' + res.status); e.server = true; throw e; }}
    return data;
  }}
  async function readDeal(code) {{
    const res = await fetch(SB_URL + '/rest/v1/deals?short_code=eq.' + encodeURIComponent(code) +
      '&select=short_code,kind,status,sha256_hash,expires_at,counterparty_joined_at,locked_at,created_at,chain_hash', {{ headers: {{ apikey: SB_KEY }} }});
    const rows = await res.json();
    return Array.isArray(rows) ? rows[0] || null : null;
  }}
  // Turns a deals row (or a verify_hash answer) into the shape the screens use.
  function dealFromRow(row, extra) {{
    return Object.assign({{
      code: row.short_code, hash: row.sha256_hash || row.sealed_hash, kind: row.kind, name: '',
      at: new Date(row.created_at), chain: row.chain_hash || '',
      expires: new Date(row.expires_at || Date.now() + 600000),
      joined: !!row.counterparty_joined_at || !!row.locked_at,
      joinedAt: row.counterparty_joined_at ? new Date(row.counterparty_joined_at) : null,
      lockedAt: row.locked_at ? new Date(row.locked_at) : null
    }}, extra || {{}});
  }}
  const mine = {{
    add(code) {{ try {{ localStorage.setItem('twq-mine-' + code, '1'); }} catch (e) {{}} }},
    has(code) {{ try {{ return localStorage.getItem('twq-mine-' + code) === '1'; }} catch (e) {{ return false; }} }}
  }};

  const state = {{ kind: 'remise',''')

sub(r"  async function makeDeal\(hash, name, kind = state\.kind\) \{.*?state\.lastLocal = null;\n  \}",
'''  async function makeDeal(hash, name, kind = state.kind) {
    const btn = $('sealBtn');
    btn.disabled = true;
    try {
      const r = await rpc('create_deal', { p_sha256: hash, p_kind: kind });
      state.deal = {
        hash, name, kind, code: r.short_code, token: r.confirm_token, at: new Date(r.created_at),
        chain: r.chain_hash, expires: new Date(r.expires_at), joined: r.status === 'LOCKED', joinedAt: null,
        lockedAt: r.status === 'LOCKED' ? new Date(r.created_at) : null
      };
      mine.add(r.short_code);
      state.lastLocal = null;
    } finally {
      btn.disabled = false;
    }
  }''')

# ---------- deal room: real link + real polling ----------
once("  function shareLink(d) { return 'https://tawtheeq.app/deal?code=' + d.code + '&t=' + d.token; }",
     '''  function shareLink(d) { return APP_URL + '?code=' + d.code + '&t=' + d.token + textFrag(d); }
  // A text seal carries its words after "#": browsers never send that part to any server (not even ours).
  function textFrag(d) { return d.text && d.salt ? '#s=' + d.salt + '&b=' + b64u(d.text) : ''; }
  function b64u(str) { let bin = ''; new TextEncoder().encode(str).forEach((c) => { bin += String.fromCharCode(c); }); return btoa(bin).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, ''); }
  function unb64u(b) { const bin = atob(b.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); }''')
# a long text link can be too big for a QR code: never crash, point to WhatsApp instead
once("""    if (window.QRCode) new QRCode(el, { text, width: size, height: size, colorDark: '#0A0D1C', colorLight: '#EDE8DC', correctLevel: QRCode.CorrectLevel.M });
    else el.innerHTML = '<span style="font:500 12px var(--f-mono)">QR</span>';""",
     "    try { if (window.QRCode) new QRCode(el, { text, width: size, height: size, colorDark: '#0A0D1C', colorLight: '#EDE8DC', correctLevel: QRCode.CorrectLevel.L });\n"
     "          else el.innerHTML = '<span style=\"font:500 12px var(--f-mono)\">QR</span>'; }\n"
     "    catch (e) { el.innerHTML = '<span style=\"font:500 13px/1.4 var(--f-ui);color:#0A0D1C;padding:10px;text-align:center\">Texte trop long pour un QR.<br>Partagez par WhatsApp.</span>'; }")
# Al-Katib: the sealed text is the full bilingual agreement, and the deal keeps it (for the share link)
once('''      const text = d.fields.map((f) => f.key + ': ' + f.fr).join('\\n');
      const salt = randHex(16);
      await makeDeal(await sha256Text(salt + '|' + text), t('name_text'), 'texte');
      state.deal.salt = salt;''',
'''      const text = [d.title_fr, d.title_ar].filter(Boolean).concat(d.fields.map((f) => f.key + ' : ' + f.fr + ' / ' + f.ar)).join('\\n');
      const salt = randHex(16);
      await makeDeal(await sha256Text(salt + '|' + text), t('name_text'), 'texte');
      state.deal.salt = salt;
      state.deal.text = text;''')
once("    state.timer = setInterval(paintDeal, 1000);",
'''    try { history.replaceState(null, '', shareLink(d)); } catch (e) {}
    let n = 0;
    state.timer = setInterval(async () => {
      paintDeal();
      if (++n % 2) return;                        // read the deal every 2 s
      const row = await readDeal(d.code).catch(() => null);
      if (!row || state.deal !== d || state.current !== 'deal') return;
      if (row.counterparty_joined_at && !d.joined) { d.joined = true; d.joinedAt = new Date(row.counterparty_joined_at); buzz(20); paintDeal(); }
      if (row.status === 'LOCKED') { d.joined = true; d.lockedAt = new Date(row.locked_at); openLocked(true); }
      if (row.status === 'EXPIRED') { d.expires = new Date(0); paintDeal(); }
    }, 1000);''')

# ---------- verify: real verify_hash ----------
sub(r"  \$\('verifyBtn'\)\.addEventListener\('click', async \(\) => \{.*?\n  \}\);\n",
'''  $('verifyBtn').addEventListener('click', async () => {
    const code = $('vcode').value.trim().toUpperCase();
    $('verifyErr').textContent = '';
    if (!code) return ($('verifyErr').textContent = t('err_code'));
    if (!vFile) return ($('verifyErr').textContent = t('err_vfile'));
    const btn = $('verifyBtn');
    btn.disabled = true;
    try {
      const local = await sha256(await vFile.arrayBuffer());
      const res = await rpc('verify_hash', { p_code: code, p_sha256: local });
      state.deal = dealFromRow(Object.assign({ short_code: code }, res));
      state.lastLocal = local;
      paintResult(true);
    } catch (e) {
      $('verifyErr').textContent = /unknown code/i.test(e.message) ? t('err_unknown') : t('err_net');
    } finally {
      btn.disabled = false;
    }
  });
''')

# ---------- pronostic proof link: real ----------
once("  function proofLink(d) { return 'https://tawtheeq.app/verify?code=' + d.code + '#s=' + d.salt + '&p=' + encodeURIComponent(d.text); }",
     "  function proofLink(d) { return APP_URL + '?verify=' + d.code + '#s=' + d.salt + '&p=' + encodeURIComponent(d.text); }")
sub(r"  \$\('testReveal'\)\.addEventListener\('click', async \(\) => \{.*?\n  \}\);\n",
'''  $('testReveal').addEventListener('click', () => revealProof(state.deal.code, state.deal.salt, state.deal.text));
  // Opening a proof link: re-hash salt|text on this phone and ask Supabase if it matches the seal.
  async function revealProof(code, salt, text) {
    try {
      const local = await sha256Text(salt + '|' + text);
      const res = await rpc('verify_hash', { p_code: code, p_sha256: local });
      state.deal = dealFromRow(Object.assign({ short_code: code }, res));
      state.lastLocal = local;
      paintResult(true);
    } catch (e) {
      openVerify();
      $('vcode').value = code;
      $('verifyErr').textContent = t('err_net');
    }
  }
''')

# ---------- Al-Katib: real Edge Function, local example as fallback ----------
once("    const items = [...steps.children];",
'''    const aiPromise = (async () => {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        const res = await fetch(SB_URL + '/functions/v1/katib-draft', {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
          body: JSON.stringify({ text: $('katibIn').value })
        });
        clearTimeout(timer);
        const out = await res.json();
        return out && Array.isArray(out.fields) && out.fields.length ? out : null;
      } catch (e) { return null; }
    })();
    const items = [...steps.children];''')
once('''    const key = pickDraft($('katibIn').value);
    const d = DRAFTS[key];
    const miss = d.missing[lang];''',
'''    const ai = await aiPromise;
    const d = ai || DRAFTS[pickDraft($('katibIn').value)];
    const miss = ai ? (Array.isArray(ai.missing) ? ai.missing : []) : d.missing[lang];''')
once("'<h3><span style=\"color:var(--sand)\" dir=\"ltr\">' + d.title_fr + '</span><span dir=\"rtl\">' + d.title_ar + '</span></h3>'",
     "'<h3><span style=\"color:var(--sand)\" dir=\"ltr\">' + esc(d.title_fr || '') + '</span><span dir=\"rtl\">' + esc(d.title_ar || '') + '</span></h3>'")
once("<dt>' + f.key + '</dt>", "<dt>' + esc(f.key) + '</dt>")

# ---------- table wall: real numbers ----------
sub(r"  // ---------- table wall ----------.*?\$\('wallExit'\)\.addEventListener\('click', closeWall\);",
'''  // ---------- table wall: real numbers from get_stats() and recent_activity(), every 3 s ----------
  const FEED_TXT = {
    bad: (c) => 'Fichier modifié détecté sur <code>' + c + '</code>',
    ok: (c) => 'Fichier intact confirmé · <code>' + c + '</code>',
    seal: (c) => 'Nouveau sceau · <code>' + c + '</code>',
    pari: (c) => 'Pronostic scellé · <code>' + c + '</code>'
  };
  const FEED_IC = { bad: ['bad', '!'], ok: ['ok', '✓'], seal: ['seal', '+'], pari: ['seal', '3'] };
  function ago(at) {
    const sec = Math.max(1, Math.round((Date.now() - new Date(at)) / 1000));
    return sec < 60 ? 'il y a ' + sec + ' s' : sec < 3600 ? 'il y a ' + Math.round(sec / 60) + ' min' : 'il y a ' + Math.round(sec / 3600) + ' h';
  }
  function bump(id) { const el = $(id); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  function setNum(id, v) { if ($(id).textContent !== String(v)) { $(id).textContent = v; bump(id); } }
  let wallTimer = null;
  let lastTop = '';
  async function refreshWall() {
    try {
      const st = await rpc('get_stats');
      setNum('wCaught', st.tampered_detected); setNum('wIntact', st.verified); setNum('wSeals', st.seals);
    } catch (e) {}
    try {
      const rows = await rpc('recent_activity', { p_limit: 5 });
      if (!Array.isArray(rows)) return;
      if (!rows.length) { $('wFeed').innerHTML = '<li><span></span><span>Soyez le premier à essayer.</span><time></time></li>'; return; }
      const top = rows[0].code + rows[0].at;
      $('wFeed').innerHTML = rows.map((e, i) => {
        const [cls, sym] = FEED_IC[e.kind] || FEED_IC.seal;
        const code = String(e.code).replace(/[^A-Z0-9-]/g, '');
        return '<li class="' + (i === 0 && lastTop && top !== lastTop ? 'new' : '') + '"><span class="ic ' + cls + '">' + sym + '</span><span>' + (FEED_TXT[e.kind] || FEED_TXT.seal)(code) + '</span><time>' + ago(e.at) + '</time></li>';
      }).join('');
      lastTop = top;
    } catch (e) {}
  }
  function wallEvent() { if (document.body.classList.contains('wallmode')) refreshWall(); }
  function openWall() {
    document.body.classList.add('wallmode');
    nav.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', b.dataset.to === 'table' ? 'true' : 'false'));
    drawQR($('wallQr'), 190, APP_URL);
    $('wallUrl').textContent = (location.host + location.pathname).replace(/\\/$/, '');
    $('wFeed').innerHTML = '<li><span></span><span>Chargement…</span><time></time></li>';
    refreshWall();
    clearInterval(wallTimer);
    wallTimer = setInterval(refreshWall, 3000);
  }
  function closeWall() { document.body.classList.remove('wallmode'); clearInterval(wallTimer); if (location.hash === '#table') history.replaceState(null, '', location.pathname + location.search); }
  $('wallExit').addEventListener('click', closeWall);''')

# ---------- menu: only real screens ----------
once("  const SCREENS = [['home', 'Sceller'], ['sealing', 'Scellement'], ['deal', 'En attente · pass'], ['locked', 'Verrouillé'], ['verify', 'Vérifier'], ['result', 'Résultat · modifié'], ['result-ok', 'Résultat · intact'], ['katib', 'Al-Kātib'], ['table', 'Écran de la table']];",
     "  const SCREENS = [['home', 'Sceller'], ['verify', 'Vérifier'], ['katib', 'Al-Kātib'], ['table', 'Écran de la table']];")

# ---------- routing from the address + friendly errors ----------
once("  window.addEventListener('hashchange', fromHash);\n  fromHash();",
'''  window.addEventListener('hashchange', fromHash);
  fromHash();

  // Any failed network call that was not handled shows a calm message, never a raw error.
  window.addEventListener('unhandledrejection', (e) => {
    e.preventDefault();
    const box = { home: 'homeErr', verify: 'verifyErr', confirm: 'cErr' }[state.current];
    if (box) $(box).textContent = t('err_net');
    else if (state.current === 'sealing') { show('home'); $('homeErr').textContent = t('err_net'); }
  });

  // ---------- the other person: /?code=TWQ-XXXX&t=<secret> ----------
  let cFile = null;
  $('cfile').addEventListener('change', (e) => {
    cFile = e.target.files[0] || null;
    $('cname').textContent = cFile ? cFile.name + ' · ' + fmtSize(cFile.size) : t('c_drop');
    $('cdrop').classList.toggle('has', !!cFile);
  });
  async function openFromLink(code, token, tx) {
    const row = await readDeal(code).catch(() => null);
    if (!row) { show('home'); $('homeErr').textContent = t('err_link'); return; }
    // A text in the link must match the sealed fingerprint: an edited link is refused, never shown.
    if (tx && await sha256Text(tx.salt + '|' + tx.text) !== row.sha256_hash) { show('home'); $('homeErr').textContent = t('err_link'); return; }
    state.deal = dealFromRow(row, Object.assign({ token, name: '' }, tx || {}));
    if (mine.has(code) && row.status !== 'LOCKED') return openDeal();   // the creator reloaded the page
    if (row.status === 'LOCKED') return openLocked(false);
    rpc('join_deal', { p_code: code, p_token: token }).catch(() => {});  // shows "2/2" on the creator's phone
    $('cSeal').innerHTML = sealSVG(row.sha256_hash, { size: 170 });
    $('cCode').textContent = code;
    // Text seal: the other person reads the words (FR + AR) and confirms them. No file needed.
    const isText = !!(tx && tx.text);
    [['cTitle', 'c_title'], ['cSub', 'c_sub'], ['cBtnTxt', 'c_btn']].forEach(([id, k]) => {
      $(id).dataset.i18n = isText ? k + '_txt' : k;
      $(id).textContent = t($(id).dataset.i18n);
    });
    $('cText').hidden = !isText;
    $('cdrop').hidden = isText;
    $('cText').innerHTML = isText ? tx.text.split('\\n').map((l, i) => '<div dir="auto"' + (i < 2 ? ' style="font-weight:600;color:var(--gold)"' : '') + '>' + esc(l) + '</div>').join('') : '';
    show('confirm');
    if (isExpired(state.deal) || row.status === 'EXPIRED') $('cErr').textContent = t('err_expired');
  }
  $('cBtn').addEventListener('click', async () => {
    const d = state.deal;
    $('cErr').textContent = '';
    if (!d.text && !cFile) return ($('cErr').textContent = t('err_vfile'));
    $('cBtn').disabled = true;
    try {
      const local = d.text ? await sha256Text(d.salt + '|' + d.text) : await sha256(await cFile.arrayBuffer());
      const res = await rpc('confirm_deal', { p_code: d.code, p_token: d.token, p_sha256: local });
      if (res.ok || res.reason === 'ALREADY_LOCKED') {
        d.joined = true;
        d.lockedAt = new Date(res.locked_at || Date.now());
        return openLocked(true);
      }
      $('cErr').textContent = res.reason === 'EXPIRED' ? t('err_expired') : t('err_mismatch');
      buzz([60, 40, 60]);
    } catch (e) {
      $('cErr').textContent = /invalid link/i.test(e.message) ? t('err_link') : t('err_net');
    } finally {
      $('cBtn').disabled = false;
    }
  });

  (function route() {
    const q = new URLSearchParams(location.search);
    const code = (q.get('code') || '').trim().toUpperCase();
    const token = q.get('t');
    const vcode = (q.get('verify') || '').trim().toUpperCase();
    if (code && token) {
      const h = new URLSearchParams(location.hash.slice(1));
      let tx = null;
      try { if (h.get('s') && h.get('b')) tx = { salt: h.get('s'), text: unb64u(h.get('b')) }; } catch (e) { tx = null; }
      return openFromLink(code, token, tx);
    }
    if (vcode) {
      const h = new URLSearchParams(location.hash.slice(1));
      if (h.get('s') && h.get('p') !== null) return revealProof(vcode, h.get('s'), h.get('p'));
      openVerify();
      $('vcode').value = vcode;
    }
  })();''')

# ---------- full HTML document for hosting ----------
head, body = s.split('</style>', 1)
out = ('<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
       '<meta name="theme-color" content="#0A0D1C">\n'
       '<link rel="icon" type="image/png" href="icon-32.png">\n<link rel="apple-touch-icon" href="icon-180.png">\n'
       + head + '</style>\n</head>\n<body>\n' + body + '\n</body>\n</html>\n')
(ROOT / 'app/index.html').write_text(out)
print('app/index.html written,', len(out), 'bytes')
