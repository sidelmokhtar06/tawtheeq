import './style.css';
import QRCode from 'qrcode';

(() => {
  // ---------- words (FR / AR) ----------
  const T = {
    fr: {
      headline: '<span style="white-space:nowrap">Scellez-le.</span> <em>Personne</em> ne pourra le modifier.',
      k_recu: 'Reçu', k_remise: 'Remise', k_pari: 'Pronostic', kind_group: 'Que voulez-vous sceller ?',
      recu_t: 'Choisir la capture du reçu', recu_h: 'Bankily, Masrvi, virement…',
      remise_t: 'Photos à la remise', remise_h: 'Voiture, appartement, marchandise',
      pari_t: 'Votre Top 3 des projets de ce soir', pari_h: 'Scellé maintenant, révélé après les résultats. Personne ne peut tricher, même pas vous.',
      p_ph: 'Nom du projet',
      pick_file: 'Choisir un fichier',
      ios_hint: 'iPhone : touchez « Choisir un fichier » (Fichiers) pour garder la photo originale.',
      ios_hint_v: 'iPhone : choisissez le fichier par le même chemin qu\'au scellement, de préférence « Choisir un fichier ».',
      ios_conv: 'L\'iPhone a converti cette photo. Pour la vérifier plus tard, choisissez-la exactement de la même façon.',
      ios_red: 'Sur iPhone, une photo choisie depuis Photos peut être convertie. Si c\'est bien la même photo, réessayez via « Choisir un fichier ».',
      privacy_b: 'Votre fichier ne quitte jamais ce téléphone.', privacy_s: "Seule l'empreinte SHA-256 est enregistrée.",
      install: "Installer l'application", install_ios: "Touchez Partager, puis « Sur l'écran d'accueil ».",
      katib_name: 'AL-KĀTIB · الكاتب', bubble: "Pas de fichier ? Je rédige l'accord pour vous.",
      seal_btn: 'Sceller', seal_pred: 'Sceller mon pronostic',
      err_nofile: "Choisissez d'abord un fichier.", err_notext: 'Écrivez au moins votre n°1.',
      cap_hashing: "CALCUL DE L'EMPREINTE · SHA-256", cap_sealed: 'SCELLÉ À {t} UTC · HEURE DU SERVEUR',
      back_new: 'Nouveau', back_home: 'Accueil',
      waiting: 'EN ATTENTE', present2: '2/2 PRÉSENTS', expired: 'EXPIRÉ',
      tl_sealed: 'Scellé', tl_wait: 'En attente de l\'autre partie', tl_joined: 'L\'autre partie a ouvert le lien', tl_lock: 'Verrouillé',
      meta: '{n}',
      pass_label: 'ACCORD À CONFIRMER', m_created: 'CRÉÉ', m_expires: 'EXPIRE', m_parties: 'PARTIES',
      share_b: "Faites scanner ce code par l'autre partie.", qr_tap: 'Touchez le QR pour l\'agrandir', wa: 'Envoyer le lien sur WhatsApp',
      sim: 'simuler le 2e téléphone →', close: 'Fermer',
      expired_line: "Personne n'a confirmé à temps. Ce sceau ne peut plus être verrouillé.", reseal: 'Sceller à nouveau',
      locked_chip: 'VERROUILLÉ · 2/2', pred_chip: 'PRONOSTIC SCELLÉ',
      locked_title: 'Verrouillé pour toujours.', pred_title: 'Pronostic scellé.',
      locked_line: 'Les deux parties ont confirmé à {t} UTC. Personne ne peut le modifier, même pas nous.',
      pred_line: 'Scellé à {t} UTC, avant les résultats. Gardez ce code : vous prouverez votre pronostic après l\'annonce.',
      proof: 'Preuve technique', f_hash: 'EMPREINTE', f_chain: 'CHAÎNE · précédent + empreinte + code', f_salt: 'SEL · gardé dans votre lien, jamais envoyé',
      lock_verify: 'Vérifier un fichier avec ce code',
      verify_title: 'Vérifier un fichier', code_label: 'Code du sceau', vdrop_t: 'Choisir le fichier à vérifier', vdrop_h: 'Même photo : INTACT. Un pixel changé : MODIFIÉ.',
      verify_btn: 'Vérifier', err_code: 'Entrez le code TWQ-XXXX.', err_unknown: 'Code inconnu. Vérifiez les lettres et les chiffres.', err_vfile: "Choisissez d'abord le fichier.",
      intact: 'INTACT', modified: 'MODIFIÉ',
      ok1: 'Même fichier, octet pour octet', ok1s: 'Les 64 caractères de l\'empreinte sont identiques.',
      ok2: 'Scellé le {d} à {t} UTC', ok2s: 'Heure du serveur, pas celle du téléphone.',
      ok3a: 'Confirmé par les 2 parties', ok3b: 'Pas encore confirmé par l\'autre partie', ok3s: 'Verrouillé : personne ne peut le modifier.',
      bad1: '{n} caractères sur 64 ont changé', bad1s: 'Un seul pixel suffit à tout changer.',
      bad2: 'Ce n\'est pas le fichier scellé', bad2s: 'Ne l\'acceptez pas comme preuve.',
      bad3: 'Demandez le fichier original', bad3s: 'Le bon fichier donnera INTACT, en vert.',
      see_proof: 'Voir les deux empreintes', sealed_lbl: 'Empreinte scellée', yours_lbl: 'Votre fichier · calculée sur cet appareil',
      again: 'Vérifier un autre fichier',
      katib_sub: "Collez votre accord WhatsApp. J'en fais un texte clair.",
      k_hello: 'Salam ! Je suis Al-Kātib, votre scribe. Racontez-moi votre accord, comme sur WhatsApp. Je l\'écris clairement, en français et en arabe.',
      k_working: 'J\'écris votre accord…', k_done: 'Voici votre accord. {n} points à préciser avant de sceller.',
      k_s1: 'Je lis votre message', k_s2: 'Je repère les parties, l\'objet et le prix', k_s3: 'Je cherche ce qui manque',
      ex_car: 'Location de voiture', ex_loan: 'Prêt entre proches', ex_phone: 'Vente de téléphone', draft_btn: "Rédiger l'accord", writing: 'Al-Kātib écrit…',
      missing: 'MANQUANT · À PRÉCISER', seal_draft: 'Sceller cet accord',
      katib_note: 'Al-Kātib rédige seulement. Le sceau est calculé par les maths, sur votre téléphone.',
      missing_items: ['Heure de retour ?', 'Caution ?', 'Qui paie si retard ?'],
      name_pari: 'Pronostic Top 3', name_text: 'Accord rédigé',
      c_chip: '2/2 · VOUS', c_title: 'On vous demande de confirmer ce sceau.', c_sub: 'Choisissez le même fichier que l\'autre personne. Rien n\'est envoyé, seulement son empreinte.',
      c_drop: 'Choisir le même fichier', c_btn: 'Confirmer et verrouiller',
      c_title_txt: 'Lisez ce texte. S\'il est juste, confirmez.', c_sub_txt: 'Après confirmation, personne ne pourra le changer : ni vous, ni l\'autre personne.', c_btn_txt: 'Confirmer ce texte',
      err_mismatch: 'Ce n\'est pas le même fichier. Le sceau reste ouvert.', err_expired: 'Ce sceau a expiré : personne n\'a confirmé à temps.', err_link: 'Lien invalide ou incomplet.',
      err_net: 'Connexion impossible. Vérifiez internet et réessayez.', busy: 'Un instant…',
      copy_proof: 'Copier mon lien de preuve', test_reveal: 'Tester la révélation', copied: 'Lien copié', hashing: 'Calcul de l\'empreinte…',
      verify_now: 'Vérifier maintenant', txt_keep: 'Gardez le message WhatsApp ou le lien de preuve : c\'est votre preuve.',
      v_or_link: 'Accord écrit ? Collez le lien ou le message WhatsApp', err_vlink: 'Lien de preuve invalide ou incomplet.',
      ok1_txt: 'Même texte, mot pour mot', ok1s_txt: 'Pas une lettre n\'a changé.', bad1s_txt: 'Une seule lettre suffit à tout changer.',
      bad2_txt: 'Ce n\'est pas le texte scellé', bad3_txt: 'Demandez le lien original', bad3s_txt: 'Le bon lien donnera INTACT, en vert.',
      yours_lbl_txt: 'Votre texte · calculée sur cet appareil'
    },
    ar: {
      headline: 'وثّقه. <em>لن يستطيع أحد</em> تغييره.',
      k_recu: 'إيصال', k_remise: 'تسليم', k_pari: 'توقّع', kind_group: 'ماذا تريد أن توثّق؟',
      recu_t: 'اختر صورة الإيصال', recu_h: 'بنكيلي، مصرفي، تحويل…',
      remise_t: 'صور عند التسليم', remise_h: 'سيارة، شقة، بضاعة',
      pari_t: 'توقّعك لأفضل 3 مشاريع الليلة', pari_h: 'يُوثَّق الآن ويُكشف بعد النتائج. لا أحد يستطيع الغش، ولا حتى أنت.',
      p_ph: 'اسم المشروع',
      pick_file: 'اختر ملفًا',
      ios_hint: 'آيفون: اختر «الملفات» للاحتفاظ بالصورة الأصلية.',
      ios_hint_v: 'آيفون: اختر الملف بنفس الطريقة التي وثّقته بها، ويُفضّل «الملفات».',
      ios_conv: 'حوّل الآيفون هذه الصورة. للتحقق لاحقًا، اخترها بنفس الطريقة تمامًا.',
      ios_red: 'على الآيفون، قد تُحوَّل الصورة المختارة من «الصور». إن كانت نفس الصورة، أعد المحاولة عبر «الملفات».',
      privacy_b: 'ملفك لا يغادر هذا الهاتف أبدًا.', privacy_s: 'تُحفظ بصمة SHA-256 فقط.',
      install: 'تثبيت التطبيق', install_ios: 'اضغط مشاركة، ثم « إضافة إلى الشاشة الرئيسية ».',
      katib_name: 'الكاتب · AL-KĀTIB', bubble: 'لا يوجد ملف؟ أكتب لك الاتفاق.',
      seal_btn: 'وثّق', seal_pred: 'وثّق توقّعي',
      err_nofile: 'اختر ملفًا أولاً.', err_notext: 'اكتب على الأقل المشروع الأول.',
      cap_hashing: 'حساب البصمة · SHA-256', cap_sealed: 'وُثّق الساعة {t} UTC · توقيت الخادم',
      back_new: 'جديد', back_home: 'الرئيسية',
      waiting: 'في الانتظار', present2: '2/2 حاضران', expired: 'منتهي',
      tl_sealed: 'وُثّق', tl_wait: 'في انتظار الطرف الآخر', tl_joined: 'فتح الطرف الآخر الرابط', tl_lock: 'مُقفل',
      meta: '{n}',
      pass_label: 'اتفاق بانتظار التأكيد', m_created: 'أُنشئ', m_expires: 'ينتهي', m_parties: 'الأطراف',
      share_b: 'اطلب من الطرف الآخر مسح هذا الرمز.', qr_tap: 'المس الرمز لتكبيره', wa: 'أرسل الرابط عبر واتساب',
      sim: '← محاكاة الهاتف الثاني', close: 'إغلاق',
      expired_line: 'لم يؤكد أحد في الوقت المحدد. لا يمكن قفل هذا الختم بعد الآن.', reseal: 'وثّق من جديد',
      locked_chip: 'مُقفل · 2/2', pred_chip: 'توقّع موثّق',
      locked_title: 'مُقفل نهائيًا.', pred_title: 'توقّعك موثّق.',
      locked_line: 'أكّد الطرفان الساعة {t} UTC. لا أحد يستطيع تعديله، حتى نحن.',
      pred_line: 'وُثّق الساعة {t} UTC قبل النتائج. احتفظ بهذا الرمز لتثبت توقّعك بعد الإعلان.',
      proof: 'الدليل التقني', f_hash: 'البصمة', f_chain: 'السلسلة · السابق + البصمة + الرمز', f_salt: 'الملح · محفوظ في رابطك ولا يُرسل أبدًا',
      lock_verify: 'تحقّق من ملف بهذا الرمز',
      verify_title: 'تحقّق من ملف', code_label: 'رمز الختم', vdrop_t: 'اختر الملف للتحقق', vdrop_h: 'نفس الصورة: سليم. بكسل واحد مختلف: مُعدَّل.',
      verify_btn: 'تحقّق', err_code: 'أدخل الرمز TWQ-XXXX.', err_unknown: 'رمز غير معروف. تحقق من الحروف والأرقام.', err_vfile: 'اختر الملف أولاً.',
      intact: 'سليم', modified: 'مُعدَّل',
      ok1: 'نفس الملف، بايتًا ببايت', ok1s: 'الأحرف الـ64 للبصمة متطابقة.',
      ok2: 'وُثّق يوم {d} الساعة {t} UTC', ok2s: 'توقيت الخادم، لا توقيت الهاتف.',
      ok3a: 'أكّده الطرفان', ok3b: 'لم يؤكّده الطرف الآخر بعد', ok3s: 'مُقفل: لا أحد يستطيع تعديله.',
      bad1: 'تغيّر {n} حرفًا من 64', bad1s: 'بكسل واحد يكفي لتغيير كل شيء.',
      bad2: 'هذا ليس الملف الموثّق', bad2s: 'لا تقبله كدليل.',
      bad3: 'اطلب الملف الأصلي', bad3s: 'الملف الصحيح سيظهر سليمًا، بالأخضر.',
      see_proof: 'عرض البصمتين', sealed_lbl: 'البصمة الموثّقة', yours_lbl: 'ملفك · محسوبة على هذا الجهاز',
      again: 'تحقّق من ملف آخر',
      katib_sub: 'الصق اتفاقك من واتساب، وسأحوّله إلى نص واضح.',
      k_hello: 'السلام عليكم! أنا الكاتب. احكِ لي اتفاقك كما تكتبه في واتساب، وسأكتبه بوضوح بالعربية والفرنسية.',
      k_working: 'أكتب اتفاقك…', k_done: 'هذا اتفاقك. {n} نقاط يجب توضيحها قبل التوثيق.',
      k_s1: 'أقرأ رسالتك', k_s2: 'أحدد الأطراف والموضوع والسعر', k_s3: 'أبحث عمّا ينقص',
      ex_car: 'تأجير سيارة', ex_loan: 'قرض بين الأقارب', ex_phone: 'بيع هاتف', draft_btn: 'اكتب الاتفاق', writing: 'الكاتب يكتب…',
      missing: 'ناقص · يجب توضيحه', seal_draft: 'وثّق هذا الاتفاق',
      katib_note: 'الكاتب يكتب فقط. الختم تحسبه الرياضيات على هاتفك.',
      missing_items: ['ساعة الإرجاع؟', 'الضمان؟', 'من يدفع عند التأخير؟'],
      name_pari: 'توقّع أفضل 3', name_text: 'اتفاق مكتوب',
      c_chip: '2/2 · أنت', c_title: 'يُطلب منك تأكيد هذا الختم.', c_sub: 'اختر نفس الملف الذي لدى الطرف الآخر. لا يُرسل شيء سوى بصمته.',
      c_drop: 'اختر نفس الملف', c_btn: 'أكّد واقفل',
      c_title_txt: 'اقرأ هذا النص. إن كان صحيحًا فأكّده.', c_sub_txt: 'بعد التأكيد لا يستطيع أحد تغييره: لا أنت ولا الطرف الآخر.', c_btn_txt: 'أكّد هذا النص',
      err_mismatch: 'ليس نفس الملف. الختم ما زال مفتوحًا.', err_expired: 'انتهت مهلة هذا الختم.', err_link: 'رابط غير صالح.',
      err_net: 'تعذّر الاتصال. تحقق من الإنترنت وأعد المحاولة.', busy: 'لحظة…',
      copy_proof: 'انسخ رابط الإثبات', test_reveal: 'جرّب الكشف', copied: 'تم نسخ الرابط', hashing: 'جارٍ حساب البصمة…',
      verify_now: 'تحقّق الآن', txt_keep: 'احتفظ برسالة واتساب أو رابط الإثبات: إنه دليلك.',
      v_or_link: 'اتفاق مكتوب؟ الصق الرابط أو رسالة واتساب', err_vlink: 'رابط الإثبات غير صالح أو ناقص.',
      ok1_txt: 'نفس النص، كلمة بكلمة', ok1s_txt: 'لم يتغيّر حرف واحد.', bad1s_txt: 'حرف واحد يكفي لتغيير كل شيء.',
      bad2_txt: 'هذا ليس النص الموثّق', bad3_txt: 'اطلب الرابط الأصلي', bad3s_txt: 'الرابط الصحيح سيظهر سليمًا، بالأخضر.',
      yours_lbl_txt: 'نصّك · محسوبة على هذا الجهاز'
    }
  };
  let lang = 'fr';
  const other = () => (lang === 'fr' ? 'ar' : 'fr');
  const t = (k, vars = {}) => String(T[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');

  // ---------- helpers ----------
  const $ = (id) => document.getElementById(id);
  const hexOf = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const sha256 = async (data) => hexOf(await crypto.subtle.digest('SHA-256', data));
  const sha256Text = (s) => sha256(new TextEncoder().encode(s));
  const randHex = (n) => hexOf(crypto.getRandomValues(new Uint8Array(n)));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const utcTime = (d) => d.toISOString().slice(11, 19);
  const hhmm = (d) => d.toISOString().slice(11, 16);
  const fmtSize = (n) => n > 1e6 ? (n / 1e6).toFixed(1) + ' Mo' : Math.max(1, Math.round(n / 1e3)) + ' Ko';
  const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const flash = () => { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); };
  // iPhone/iPad (incl. iPadOS that reports as a Mac): photos picked from Photos may be converted (HEIC to JPEG).
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const looksConverted = (f) => isIOS && /^image\/jpe?g$/i.test(f.type || '') && /^(image|IMG_)/i.test(f.name || '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // App icon: a gold wax seal stamped with a khatam (خاتم = seal), the 8-pointed star of Islamic seals.
  const ICON_SVG = "<svg width=\"SIZEX\" height=\"SIZEX\" viewBox=\"0 0 64 64\"><defs><linearGradient id=\"UIDX\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1E2658\"/><stop offset=\"1\" stop-color=\"#0A0D1C\"/></linearGradient><radialGradient id=\"UIDXh\" cx=\".3\" cy=\".18\" r=\".95\"><stop offset=\"0\" stop-color=\"#E8C27A\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#E8C27A\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"64\" height=\"64\" rx=\"15\" fill=\"url(#UIDX)\"/><rect width=\"64\" height=\"64\" rx=\"15\" fill=\"url(#UIDXh)\"/><defs><radialGradient id=\"UIDXw\" cx=\".35\" cy=\".3\" r=\".85\"><stop offset=\"0\" stop-color=\"#F8E4B0\"/><stop offset=\".55\" stop-color=\"#E2B868\"/><stop offset=\"1\" stop-color=\"#A57832\"/></radialGradient><radialGradient id=\"UIDXs\" cx=\".6\" cy=\".7\" r=\".7\"><stop offset=\"0\" stop-color=\"#A27633\"/><stop offset=\"1\" stop-color=\"#76511F\"/></radialGradient></defs><path d=\"M56.54 28.18 Q58.57 33.60 55.71 38.62 Q52.84 43.64 49.94 48.05 Q47.05 52.47 42.54 56.23 Q38.03 60.00 32.09 59.59 Q26.16 59.18 20.77 56.81 Q15.38 54.44 12.63 49.35 Q9.88 44.25 9.50 38.93 Q9.11 33.60 8.60 27.84 Q8.09 22.09 11.66 17.33 Q15.24 12.58 20.71 10.36 Q26.19 8.13 31.96 8.30 Q37.74 8.46 42.00 12.09 Q46.27 15.71 50.39 19.23 Q54.51 22.76 56.54 28.18Z\" fill=\"#05070F\" opacity=\".5\"/><path d=\"M56.54 26.58 Q58.57 32.00 55.71 37.02 Q52.84 42.04 49.94 46.45 Q47.05 50.87 42.54 54.63 Q38.03 58.40 32.09 57.99 Q26.16 57.58 20.77 55.21 Q15.38 52.84 12.63 47.75 Q9.88 42.65 9.50 37.33 Q9.11 32.00 8.60 26.24 Q8.09 20.49 11.66 15.73 Q15.24 10.98 20.71 8.76 Q26.19 6.53 31.96 6.70 Q37.74 6.86 42.00 10.49 Q46.27 14.11 50.39 17.63 Q54.51 21.16 56.54 26.58Z\" fill=\"url(#UIDXw)\"/><circle cx=\"32\" cy=\"32\" r=\"20.4\" fill=\"#D9AC5A\"/><circle cx=\"32\" cy=\"32\" r=\"20.4\" fill=\"none\" stroke=\"#FBEBC4\" stroke-opacity=\".6\" stroke-width=\"1.2\" transform=\"translate(.6 .8)\"/><circle cx=\"32\" cy=\"32\" r=\"20.4\" fill=\"none\" stroke=\"#8A6128\" stroke-width=\"1.4\"/><path d=\"M32.00 16.00 L35.92 22.54 L43.31 20.69 L41.46 28.08 L48.00 32.00 L41.46 35.92 L43.31 43.31 L35.92 41.46 L32.00 48.00 L28.08 41.46 L20.69 43.31 L22.54 35.92 L16.00 32.00 L22.54 28.08 L20.69 20.69 L28.08 22.54Z\" fill=\"#FBEBC4\" fill-opacity=\".55\" transform=\"translate(.7 .9)\"/><path d=\"M32.00 16.00 L35.92 22.54 L43.31 20.69 L41.46 28.08 L48.00 32.00 L41.46 35.92 L43.31 43.31 L35.92 41.46 L32.00 48.00 L28.08 41.46 L20.69 43.31 L22.54 35.92 L16.00 32.00 L22.54 28.08 L20.69 20.69 L28.08 22.54Z\" fill=\"url(#UIDXs)\"/><path d=\"M32.00 25.80 L34.04 27.07 L36.38 27.62 L36.93 29.96 L38.20 32.00 L36.93 34.04 L36.38 36.38 L34.04 36.93 L32.00 38.20 L29.96 36.93 L27.62 36.38 L27.07 34.04 L25.80 32.00 L27.07 29.96 L27.62 27.62 L29.96 27.07Z\" fill=\"#E7BE70\"/><path d=\"M32 29.2l2.8 2.8-2.8 2.8-2.8-2.8z\" fill=\"#76511F\"/></svg>";
  let iconN = 0;
  function appIcon(size) {
    const uid = 'ic' + (iconN++);
    return ICON_SVG.split('UIDX').join(uid).split('SIZEX').join(String(size)).replace('<svg ', '<svg role="img" aria-label="Tawtheeq" ');
  }
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = appIcon(+el.dataset.icon); });
  try {
    const fav = document.createElement('link');
    fav.rel = 'icon';
    fav.href = 'data:image/svg+xml,' + encodeURIComponent(appIcon(64));
    document.head.appendChild(fav);
  } catch (e) {}

  // Small confirmation message at the bottom of the phone.
  let toastTimer = null;
  function toast(text, ms = 2200) {
    const el = $('toast');
    el.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#4BE3A0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(text);
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), ms);
  }

  // ---------- Supabase (only the publishable key: every write goes through the 4 checked functions) ----------
  const SB_URL = import.meta.env.VITE_SUPABASE_URL;
  const SB_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const APP_URL = location.origin + location.pathname;
  async function rpc(fn, body) {
    const res = await fetch(SB_URL + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SB_KEY },
      body: JSON.stringify(body || {})
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) { const e = new Error((data && data.message) || 'HTTP ' + res.status); e.server = true; throw e; }
    return data;
  }
  async function readDeal(code) {
    const res = await fetch(SB_URL + '/rest/v1/deals?short_code=eq.' + encodeURIComponent(code) +
      '&select=short_code,kind,status,sha256_hash,expires_at,counterparty_joined_at,locked_at,created_at,chain_hash', { headers: { apikey: SB_KEY } });
    const rows = await res.json();
    return Array.isArray(rows) ? rows[0] || null : null;
  }
  // Turns a deals row (or a verify_hash answer) into the shape the screens use.
  function dealFromRow(row, extra) {
    return Object.assign({
      code: row.short_code, hash: row.sha256_hash || row.sealed_hash, kind: row.kind, name: '',
      at: new Date(row.created_at), chain: row.chain_hash || '',
      expires: new Date(row.expires_at || Date.now() + 600000),
      joined: !!row.counterparty_joined_at || !!row.locked_at,
      joinedAt: row.counterparty_joined_at ? new Date(row.counterparty_joined_at) : null,
      lockedAt: row.locked_at ? new Date(row.locked_at) : null
    }, extra || {});
  }
  const mine = {
    add(code) { try { localStorage.setItem('twq-mine-' + code, '1'); } catch (e) {} },
    has(code) { try { return localStorage.getItem('twq-mine-' + code) === '1'; } catch (e) { return false; } }
  };

  const state = { kind: 'remise', file: null, hash: null, deal: null, prevChain: '0'.repeat(64), timer: null, current: 'home', lastLocal: null };

  // ---------- language ----------
  function applyLang() {
    const dev = $('device');
    dev.setAttribute('lang', lang);
    dev.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.textContent = T[other()][el.dataset.i18nAlt]; });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
    $('langBtn').textContent = lang === 'fr' ? 'ع' : 'FR';
    const sub = $('subLine');
    sub.innerHTML = T[other()].headline.replace(/<\/?em>/g, '');
    sub.setAttribute('dir', other() === 'ar' ? 'rtl' : 'ltr');
    sub.style.textAlign = 'start';
    refreshKind();
    if (state.deal) { paintDeal(); paintLocked(); }
    if (state.lastLocal && state.deal) paintResult(false);
  }
  $('langBtn').addEventListener('click', () => { lang = other(); applyLang(); });

  // Android shows a sound recorder (microphone permission) when a file input accepts anything.
  // Listing the real types removes it. iPhone keeps no filter so photos stay original files.
  if (!isIOS) ['file', 'vfile', 'cfile'].forEach((id) => $(id).setAttribute('accept', 'image/*,application/*,text/*'));

  // ---------- install (PWA): Chrome/Android get the real prompt, iPhone gets the Share hint ----------
  const installBtn = $('installBtn');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  let installEvt = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (!standalone) installBtn.hidden = false; });
  addEventListener('appinstalled', () => { installEvt = null; installBtn.hidden = true; });
  if (isIOS && !standalone) installBtn.hidden = false;
  installBtn.addEventListener('click', async () => {
    if (installEvt) { installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; installBtn.hidden = true; }
    else toast(t('install_ios'), 6000);
  });

  // ---------- navigation (also reachable by #hash, e.g. #result or #table) ----------
  const SCREENS = [['home', 'Sceller'], ['verify', 'Vérifier'], ['katib', 'Al-Kātib'], ['table', 'Écran de la table']];

  function show(id) {
    state.current = id;
    if (id === 'home' && flown) document.querySelector('.bubble')?.classList.add('in');
    document.querySelectorAll('.screen').forEach((s) => {
      const on = s.id === id;
      s.classList.toggle('on', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (on) s.scrollTop = 0;
    });
  }
  async function ensureDeal() {
    if (!state.deal) await makeDeal(await sha256Text('exemple remise voiture'), 'remise_voiture.jpg', 'remise');
  }
  async function jump(id) {
    closeQR();
    if (id === 'table') return openWall();
    document.body.classList.remove('wallmode');
    if (['sealing', 'deal', 'locked', 'result', 'result-ok'].includes(id)) await ensureDeal();
    if (id === 'deal') { state.deal.lockedAt = null; state.deal.joined = false; return openDeal(); }
    if (id === 'locked') return openLocked(false);
    if (id === 'sealing') return mint();
    if (id === 'verify') return openVerify();
    if (id === 'result') { state.lastLocal = await sha256Text('photo modifiée'); return paintResult(true); }
    if (id === 'result-ok') { state.deal.joined = true; state.deal.lockedAt = state.deal.lockedAt || new Date(); state.lastLocal = state.deal.hash; return paintResult(true); }
    show(id);
  }
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
    stopTimer(); closeQR();
    b.dataset.go === 'verify' ? openVerify() : show(b.dataset.go);
  }));

  // ---------- the seal ----------
  function sealSVG(hash, opts = {}) {
    const size = opts.size || 248;
    const ink = opts.ink || '#E8C27A';
    const fill = opts.fill || '#121733';
    const ring = hash.match(/.{4}/g).join(' ');
    let cells = '';
    let n = 0;
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 4; col++) {
        const strong = parseInt(hash[row * 4 + col], 16) >= 7;
        [col, 7 - col].forEach((c) => {
          cells += '<rect class="cell" style="animation-delay:' + (250 + (n++) * 14) + 'ms" x="' + (74 + c * 12.5) + '" y="' + (74 + row * 12.5) + '" width="9.5" height="9.5" rx="2" fill="' + ink + '" opacity="' + (strong ? 1 : .12) + '"/>';
        });
      }
    }
    const id = 'r' + Math.random().toString(36).slice(2, 8);
    const crackPath = 'M132 6 L118 70 L140 112 L112 150 L134 196 L120 244';
    const crack = opts.cracked
      ? '<path class="crack" d="' + crackPath + '" fill="none" stroke="#0A0D1C" stroke-width="9" stroke-linejoin="round"/><path class="crack" d="' + crackPath + '" fill="none" stroke="#FF6B4A" stroke-width="2.5" stroke-linejoin="round"/>'
      : '';
    return '<svg class="seal ' + (opts.cls || '') + '" role="img" aria-label="Sceau numérique" width="' + size + '" height="' + size + '" viewBox="0 0 248 248" direction="ltr">' +
      '<defs><path id="' + id + '" d="M124,18 a106,106 0 1,1 -0.1,0"/></defs>' +
      '<circle class="ring-outer" cx="124" cy="124" r="120" fill="none" stroke="' + ink + '" stroke-width="1.5"/>' +
      '<circle cx="124" cy="124" r="92" fill="' + fill + '" stroke="' + ink + '" stroke-opacity=".5"/>' +
      '<text class="ringtext" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="2.1" fill="' + ink + '"><textPath href="#' + id + '">' + ring + '</textPath></text>' +
      cells + crack + '</svg>';
  }

  // ---------- home ----------
  function refreshKind() {
    const pari = state.kind === 'pari';
    $('drop').style.display = pari ? 'none' : '';
    $('predictBox').classList.toggle('in', pari);
    $('sealBtn').firstElementChild.textContent = pari ? t('seal_pred') : t('seal_btn');
    if (!pari) { $('promptT').textContent = t(state.kind + '_t'); $('promptH').textContent = t(state.kind + '_h'); }
  }
  document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    state.kind = b.dataset.kind;
    document.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    $('homeErr').textContent = '';
    refreshKind();
  }));

  function scramble(el, finalText, ms = 650) {
    if (reduce) { el.textContent = finalText; return Promise.resolve(); }
    // Plain timer (not requestAnimationFrame) so it always finishes, even in a background tab.
    const t0 = Date.now();
    return new Promise((done) => {
      const step = () => {
        const p = Math.min(1, (Date.now() - t0) / ms);
        const fixed = Math.floor(p * finalText.length);
        el.textContent = finalText.slice(0, fixed) + Array.from({ length: finalText.length - fixed }, () => '0123456789abcdef'[Math.random() * 16 | 0]).join('');
        p < 1 ? setTimeout(step, 30) : done();
      };
      step();
    });
  }
  async function takeFile(file) {
    if (!file) return;
    state.file = file;
    $('drop').classList.add('has');
    $('fname').textContent = file.name + ' · ' + fmtSize(file.size);
    $('fhash').textContent = t('hashing');
    state.hash = await sha256(await file.arrayBuffer());
    $('drop').classList.add('has');
    $('fname').textContent = file.name + ' · ' + fmtSize(file.size);
    $('iosConv').hidden = !looksConverted(file);
    $('homeErr').textContent = '';
    scramble($('fhash'), state.hash);
  }
  $('file').addEventListener('change', (e) => takeFile(e.target.files[0]));
  ['dragenter', 'dragover'].forEach((ev) => $('drop').addEventListener(ev, (e) => { e.preventDefault(); $('drop').classList.add('drag'); }));
  ['dragleave', 'drop'].forEach((ev) => $('drop').addEventListener(ev, () => $('drop').classList.remove('drag')));
  $('drop').addEventListener('drop', (e) => { e.preventDefault(); takeFile(e.dataTransfer.files[0]); });

  async function makeDeal(hash, name, kind = state.kind) {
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
  }

  $('sealBtn').addEventListener('click', async () => {
    if (state.kind === 'pari') {
      const picks = ['p1', 'p2', 'p3'].map((id) => $(id).value.trim());
      if (!picks[0]) return ($('homeErr').textContent = t('err_notext'));
      const text = picks.map((p, i) => (i + 1) + '. ' + p).join('\n');
      const salt = randHex(16);
      await makeDeal(await sha256Text(salt + '|' + text), t('name_pari'), 'pari');
      state.deal.salt = salt;
      state.deal.text = text;
      wallEvent('pari', state.deal.code);
      return mint(true);
    }
    if (!state.hash) return ($('homeErr').textContent = t('err_nofile'));
    await makeDeal(state.hash, state.file.name, state.kind);
    wallEvent('seal', state.deal.code);
    mint();
  });

  // ---------- the sealing moment ----------
  async function typeCode(el, code) {
    el.innerHTML = '<span></span><i class="caret"></i>';
    const span = el.firstChild;
    for (let i = 1; i <= code.length; i++) { span.textContent = code.slice(0, i); await wait(reduce ? 0 : 70); }
    el.querySelector('.caret')?.remove();
  }
  async function mint(lockRightAway = false) {
    const d = state.deal;
    show('sealing');
    $('sealCap').textContent = t('cap_hashing');
    $('mintCode').textContent = '';
    // Show the person's own photo with a gold scan line while the fingerprint appears.
    // The photo is only displayed on this phone; nothing is sent.
    const photo = d.kind !== 'pari' && d.kind !== 'texte' && state.file && /^image\//.test(state.file.type || '') ? state.file : null;
    $('mintSeal').innerHTML = '';
    if (photo && !reduce) {
      const url = URL.createObjectURL(photo);
      $('scanImg').onerror = () => { $('scanBox').hidden = true; };   // e.g. HEIC the browser cannot draw
      $('scanImg').src = url;
      $('scanBox').hidden = false;
      await scramble($('stream'), d.hash, 1500);
      $('scanBox').hidden = true;
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      $('mintSeal').innerHTML = sealSVG(d.hash, { size: 236, cls: 'minting' });
      await wait(700);
    } else {
      $('mintSeal').innerHTML = sealSVG(d.hash, { size: 236, cls: 'minting' });
      await scramble($('stream'), d.hash, 900);
    }
    await wait(reduce ? 0 : 450);
    if (state.current !== 'sealing') return;
    flash();
    buzz(40);
    $('mintSeal').querySelector('.seal')?.classList.add('landed');
    $('sealCap').textContent = t('cap_sealed', { t: utcTime(d.at) });
    await typeCode($('mintCode'), d.code);
    await wait(reduce ? 200 : 1100);
    if (state.current !== 'sealing') return;
    if (lockRightAway) { d.joined = true; d.lockedAt = new Date(); return openLocked(true); }
    openDeal();
  }

  // ---------- deal room ----------
  function stopTimer() { clearInterval(state.timer); state.timer = null; }
  function isExpired(d) { return !d.lockedAt && Date.now() > d.expires.getTime(); }
  const tick = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0A0D1C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function paintDeal() {
    const d = state.deal;
    const dead = isExpired(d);
    const left = Math.max(0, d.expires - Date.now());
    const mmss = String(Math.floor(left / 60000)).padStart(2, '0') + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0');
    $('dealMeta').textContent = t('meta', { n: d.name });
    $('passCode').textContent = d.code;
    $('mCreated').textContent = hhmm(d.at);
    $('mExpires').textContent = dead ? '—' : mmss;
    $('mParties').textContent = d.joined ? '2/2' : '1/2';
    const steps = [
      { cls: 'done', label: t('tl_sealed'), time: hhmm(d.at) },
      d.joined ? { cls: 'done', label: t('tl_joined'), time: d.joinedAt ? hhmm(d.joinedAt) : '' } : { cls: dead ? 'todo' : 'now', label: t('tl_wait'), time: dead ? '' : mmss },
      { cls: 'todo', label: t('tl_lock'), time: '' }
    ];
    $('timeline').innerHTML = steps.map((s) => '<li class="tl ' + s.cls + '"><span class="dot">' + (s.cls === 'done' ? tick : '') + '</span><b>' + s.label + '</b><time class="ltr">' + s.time + '</time></li>').join('');
    $('dealStatus').classList.toggle('dead', dead);
    $('countdown').textContent = dead ? t('expired') : (d.joined ? t('present2') : t('waiting')) + ' · ' + mmss;
    ['passBox', 'waLink', 'simulate'].forEach((id) => { $(id).style.display = dead ? 'none' : ''; });
    $('expiredBox').classList.toggle('in', dead);
    $('dealSeal').querySelector('.seal')?.classList.toggle('expired', dead);
    $('dealSeal').classList.toggle('glowing', !dead);
  }
  function shareLink(d) { return APP_URL + '?code=' + d.code + '&t=' + d.token + textFrag(d); }
  // A text seal carries its words after "#": browsers never send that part to any server (not even ours).
  function textFrag(d) { return d.text && d.salt ? '#s=' + d.salt + '&b=' + b64u(d.text) : ''; }
  function b64u(str) { let bin = ''; new TextEncoder().encode(str).forEach((c) => { bin += String.fromCharCode(c); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(b) { const bin = atob(b.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); }
  function drawQR(el, size, text) {
    el.innerHTML = '';
    const canvas = document.createElement('canvas');
    QRCode.toCanvas(canvas, text, { width: size, margin: 0, errorCorrectionLevel: 'L', color: { dark: '#0A0D1C', light: '#EDE8DC' } }, (err) => {
      if (err) el.innerHTML = '<span style="font:500 13px/1.4 var(--f-ui);color:#0A0D1C;padding:10px;text-align:center">Texte trop long pour un QR.<br>Partagez par WhatsApp.</span>';
      else el.appendChild(canvas);
    });
  }
  function openDeal() {
    const d = state.deal;
    show('deal');
    $('dealSeal').innerHTML = sealSVG(d.hash, { size: 150 });
    $('waLink').href = 'https://wa.me/?text=' + encodeURIComponent('Tawtheeq ' + d.code + ' : ' + shareLink(d));
    drawQR($('qr'), 184, shareLink(d));
    stopTimer();
    paintDeal();
    try { history.replaceState(null, '', shareLink(d)); } catch (e) {}
    let n = 0;
    state.timer = setInterval(async () => {
      paintDeal();
      if (++n % 2) return;                        // read the deal every 2 s
      const row = await readDeal(d.code).catch(() => null);
      if (!row || state.deal !== d || state.current !== 'deal') return;
      if (row.counterparty_joined_at && !d.joined) { d.joined = true; d.joinedAt = new Date(row.counterparty_joined_at); buzz(20); paintDeal(); }
      if (row.status === 'LOCKED') { d.joined = true; d.lockedAt = new Date(row.locked_at); openLocked(true); }
      if (row.status === 'EXPIRED') { d.expires = new Date(0); paintDeal(); }
    }, 1000);
  }
  function openQR() {
    if (!state.deal) return;
    drawQR($('qrBig'), 270, shareLink(state.deal));
    $('qrCode').textContent = state.deal.code;
    $('qrFull').classList.add('on');
    $('qrClose').focus();
  }
  function closeQR() { $('qrFull').classList.remove('on'); }
  $('qr').addEventListener('click', openQR);
  $('qrClose').addEventListener('click', closeQR);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeQR(); if (document.body.classList.contains('wallmode')) closeWall(); } });

  $('simulate').addEventListener('click', async () => {
    const d = state.deal;
    if (!d || d.lockedAt || isExpired(d)) return;
    d.joined = true;
    d.joinedAt = new Date();
    paintDeal();
    buzz(20);
    await wait(reduce ? 100 : 1600);
    if (state.current !== 'deal') return;
    d.lockedAt = new Date();
    openLocked(true);
  });

  // ---------- locked ----------
  function paintLocked() {
    const d = state.deal;
    if (!d || !d.lockedAt) return;
    const pred = d.kind === 'pari';
    $('lockChip').textContent = pred ? t('pred_chip') : t('locked_chip');
    $('lockCode').textContent = d.code;
    $('lockedTitle').textContent = pred ? t('pred_title') : t('locked_title');
    // A written deal (loan, sale…) has no file: its proof is the text + salt, carried by a link.
    const txt = !!d.text && !!d.salt;
    $('lockedLine').textContent = t(pred ? 'pred_line' : 'locked_line', { t: utcTime(d.lockedAt) }) + (txt && !pred ? ' ' + t('txt_keep') : '');
    $('predBox').classList.toggle('in', txt);
    $('predText').textContent = d.text || '';
    $('testReveal').dataset.i18n = pred ? 'test_reveal' : 'verify_now';
    $('testReveal').textContent = t($('testReveal').dataset.i18n);
    $('lockToVerify').style.display = pred || txt ? 'none' : '';
    const rows = [[t('f_hash'), d.hash], [t('f_chain'), d.chain], d.salt ? [t('f_salt'), d.salt] : null].filter(Boolean);
    $('facts').innerHTML = rows.map(([k, v]) => '<div><dt>' + k + '</dt><dd class="ltr">' + v + '</dd></div>').join('');
  }
  function openLocked(animate) {
    stopTimer();
    const d = state.deal;
    if (!d.lockedAt) { d.joined = true; d.lockedAt = new Date(); }
    show('locked');
    $('lockSeal').innerHTML = sealSVG(d.hash, { size: 210, ink: '#0A0D1C', fill: '#E2DAC6', cls: animate ? 'stamp' : '' });
    paintLocked();
    if (animate) buzz([30, 60, 90]);
  }
  $('lockToVerify').addEventListener('click', () => openVerify());
  // An agreement's lines; the first two (titles FR + AR) in gold.
  function textHTML(text) { return text.split('\n').map((l, i) => '<div dir="auto"' + (i < 2 ? ' style="font-weight:600;color:var(--gold)"' : '') + '>' + esc(l) + '</div>').join(''); }
  // The proof link carries the text and salt after "#": that part never reaches a server.
  function proofLink(d) { return APP_URL + '?verify=' + d.code + '#s=' + d.salt + '&p=' + encodeURIComponent(d.text); }
  $('copyProof').addEventListener('click', () => {
    const link = proofLink(state.deal);
    const done = () => toast(t('copied'));
    try {
      navigator.clipboard.writeText(link).then(done, () => { $('predText').textContent = link; done(); });
    } catch (e) { $('predText').textContent = link; done(); }
  });
  // What opening the proof link after the results does: re-hash salt|text and compare.
  $('testReveal').addEventListener('click', () => revealProof(state.deal.code, state.deal.salt, state.deal.text));
  // Opening a proof link: re-hash salt|text on this phone and ask Supabase if it matches the seal.
  async function revealProof(code, salt, text) {
    try {
      const local = await sha256Text(salt + '|' + text);
      const res = await rpc('verify_hash', { p_code: code, p_sha256: local });
      state.deal = dealFromRow(Object.assign({ short_code: code }, res), { salt, text });
      state.lastLocal = local;
      paintResult(true);
    } catch (e) {
      openVerify();
      $('vcode').value = code;
      $('verifyErr').textContent = t('err_net');
    }
  }
  $('toVerify').addEventListener('click', () => openVerify());

  // ---------- verify ----------
  let vFile = null;
  function openVerify() {
    stopTimer();
    $('verifyErr').textContent = '';
    if (state.deal) $('vcode').value = state.deal.code;
    show('verify');
  }
  $('vfile').addEventListener('change', (e) => {
    vFile = e.target.files[0] || null;
    $('vname').textContent = vFile ? vFile.name + ' · ' + fmtSize(vFile.size) : t('vdrop_t');
    $('vdrop').classList.toggle('has', !!vFile);
  });
  // Reads a proof link (or a whole WhatsApp message holding one): the share link (#s=&b=) or the proof link (#s=&p=).
  function parseProof(raw) {
    const m = raw.match(/https?:\/\/\S+/);
    if (!m) return null;
    try {
      const u = new URL(m[0]);
      const h = new URLSearchParams(u.hash.slice(1));
      const salt = h.get('s');
      const text = h.get('p') !== null ? h.get('p') : h.get('b') ? unb64u(h.get('b')) : null;
      const code = (u.searchParams.get('verify') || u.searchParams.get('code') || '').trim().toUpperCase();
      return salt && text ? { code, salt, text } : null;
    } catch (e) { return null; }
  }
  $('verifyBtn').addEventListener('click', async () => {
    let code = $('vcode').value.trim().toUpperCase();
    $('verifyErr').textContent = '';
    const raw = $('vlink').value.trim();
    if (raw) {
      const p = parseProof(raw);
      if (!p) return ($('verifyErr').textContent = t('err_vlink'));
      code = p.code || code;
      if (!code) return ($('verifyErr').textContent = t('err_code'));
      $('vcode').value = code;
      return revealProof(code, p.salt, p.text);
    }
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

  // ---------- full-screen verdict with a proof list ----------
  const ICON_OK = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#4BE3A0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_BAD = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 16.5v.5" fill="none" stroke="#FF6B4A" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const ICON_GO = '<svg class="go" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="#FF6B4A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function paintResult(animate) {
    const d = state.deal;
    const local = state.lastLocal;
    const ok = local === d.hash;
    const r = $('result');
    r.classList.toggle('ok', ok);
    r.classList.toggle('bad', !ok);
    let diffCount = 0;
    for (let i = 0; i < 64; i++) if (d.hash[i] !== local[i]) diffCount++;
    const paint = (a, b) => a.split('').map((ch, i) => (ch === b[i] ? ch : '<span class="x" style="animation-delay:' + (i * 12) + 'ms">' + ch + '</span>')).join('');
    $('resIcon').innerHTML = ok
      ? '<svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="56" fill="rgba(75,227,160,.10)" stroke="#4BE3A0" stroke-width="5" style="stroke-dasharray:352;' + (animate ? 'animation:draw .8s var(--ease) both' : '') + '"/><path d="M47 72L63 88L95 55" fill="none" stroke="#4BE3A0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:80;' + (animate ? 'stroke-dashoffset:80;animation:crack .45s var(--ease) .55s forwards' : '') + '"/></svg>'
      : sealSVG(d.hash, { size: 156, ink: '#FF6B4A', fill: '#1A1022', cracked: true });
    $('resCode').textContent = d.code;
    $('iosRed').hidden = ok || !isIOS;
    $('resWord').textContent = ok ? t('intact') : t('modified');
    $('resAlt').textContent = ok ? T[other()].intact : T[other()].modified;
    const date = d.at.toISOString().slice(0, 10).split('-').reverse().join('/');
    const isTxt = !!d.text;                                       // verified from a link, not a file
    const w = (k) => t(isTxt && T[lang][k + '_txt'] ? k + '_txt' : k);
    const items = ok
      ? [[ICON_OK, w('ok1'), w('ok1s')], [ICON_OK, t('ok2', { d: date, t: hhmm(d.at) }), t('ok2s')], [ICON_OK, d.lockedAt ? t('ok3a') : t('ok3b'), d.lockedAt ? t('ok3s') : '']]
      : [[ICON_BAD, t('bad1', { n: diffCount }), w('bad1s')], [ICON_BAD, w('bad2'), t('bad2s')], [ICON_GO, w('bad3'), w('bad3s')]];
    $('resChecks').innerHTML = items.map(([ic, a, b]) => '<li><span class="ic">' + ic + '</span><div>' + a + (b ? '<small>' + b + '</small>' : '') + '</div></li>').join('');
    $('resText').hidden = !(isTxt && ok);
    $('resText').innerHTML = isTxt && ok ? textHTML(d.text) : '';
    $('resDiff').innerHTML =
      '<div><div class="lbl">' + t('sealed_lbl') + '</div><div class="hx">' + (ok ? d.hash : paint(d.hash, local)) + '</div></div>' +
      '<div><div class="lbl">' + w('yours_lbl') + '</div><div class="hx">' + (ok ? local : paint(local, d.hash)) + '</div></div>';
    if (animate) { show('result'); buzz(ok ? 30 : [60, 40, 60]); }
  }

  // ---------- Al-Kātib: mascot + chips + visible steps (same shape the real Edge Function returns) ----------
  function mascotSVG(face) {
    const star = 'M0 -6L1.6 -1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6 -1.6Z';
    return '<svg viewBox="' + (face ? '4 10 104 104' : '0 0 120 120') + '" aria-hidden="true">' +
      '<path class="m-ink" d="M18 112q10-8 20 0t20 0t20 0" fill="none" stroke="#E8C27A" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="m-dots" fill="#E8C27A"><circle class="d1" cx="90" cy="24" r="3"/><circle class="d2" cx="99" cy="17" r="3"/><circle class="d3" cx="108" cy="10" r="3"/></g>' +
      '<g fill="#E8C27A"><path class="m-spark s1" transform="translate(20 26)" d="' + star + '"/><path class="m-spark s2" transform="translate(100 34)" d="' + star + '"/><path class="m-spark s3" transform="translate(94 92)" d="' + star + '"/></g>' +
      '<g class="m-body"><g transform="rotate(-20 60 60)">' +
        '<rect x="44" y="10" width="32" height="74" rx="16" fill="#E8C27A"/>' +
        '<rect x="47" y="14" width="9" height="62" rx="4.5" fill="#F6E2B4" opacity=".75"/>' +
        '<rect x="44" y="70" width="32" height="7" fill="#C99A4E"/>' +
        '<path d="M46 80H74L62 110Q60 114 58 110Z" fill="#C99A4E"/>' +
        '<path d="M60 86V104" stroke="#0A0D1C" stroke-width="1.6" stroke-linecap="round"/>' +
        '<g class="m-eyes"><ellipse cx="53" cy="40" rx="6" ry="7" fill="#FFF8EA"/><ellipse cx="67" cy="40" rx="6" ry="7" fill="#FFF8EA"/>' +
          '<g class="m-pupils"><circle cx="54" cy="41" r="3.1" fill="#0A0D1C"/><circle cx="68" cy="41" r="3.1" fill="#0A0D1C"/><circle cx="55.2" cy="39.6" r="1" fill="#fff"/><circle cx="69.2" cy="39.6" r="1" fill="#fff"/></g></g>' +
        '<circle cx="47.5" cy="51" r="3" fill="#E08A5A" opacity=".45"/><circle cx="72.5" cy="51" r="3" fill="#E08A5A" opacity=".45"/>' +
        '<path d="M55 53q5 5 10 0" fill="none" stroke="#0A0D1C" stroke-width="2" stroke-linecap="round"/>' +
      '</g></g></svg>';
  }
  function mood(el, m) { el.classList.remove('idle', 'thinking', 'writing', 'done'); void el.offsetWidth; el.classList.add(m); }
  $('homeMascot').innerHTML = mascotSVG(true);
  $('katibMascot').innerHTML = mascotSVG();

  // Types text letter by letter (instant when reduced motion is on).
  let typing = 0;
  async function typeInto(el, text, speed = 18) {
    const run = ++typing;
    if (reduce) { el.textContent = text; return; }
    el.textContent = '';
    for (let i = 1; i <= text.length; i++) {
      if (run !== typing) return;
      el.textContent = text.slice(0, i);
      await wait(speed);
    }
  }

  const EXAMPLES = {
    car: 'Salam, nkri sayarti l Ahmed 3 iyam b 15000 MRU, yrajja3ha bel plein',
    loan: 'Mariem slefet Sidi 50 000 MRU, yrajja3hom 3la chahrein',
    phone: 'Nbi3 telefouni iPhone 12 l Oumar b 9000 MRU, ykhallas nos daba w nos lekhmis'
  };
  const DRAFTS = {
    car: { title_fr: 'Accord de location', title_ar: 'اتفاق إيجار', fields: [
      { key: 'Parties', fr: 'Vous → Ahmed', ar: 'أنت ← أحمد' },
      { key: 'Objet', fr: 'Votre voiture', ar: 'سيارتك' },
      { key: 'Durée', fr: '3 jours', ar: '3 أيام' },
      { key: 'Prix', fr: '15 000 MRU', ar: '15000 أوقية' },
      { key: 'Condition', fr: 'Rendue avec le plein', ar: 'تُعاد بخزان ممتلئ' }],
      missing: { fr: ['Heure de retour ?', 'Caution ?', 'Qui paie si retard ?'], ar: ['ساعة الإرجاع؟', 'الضمان؟', 'من يدفع عند التأخير؟'] } },
    loan: { title_fr: 'Prêt entre proches', title_ar: 'قرض بين الأقارب', fields: [
      { key: 'Parties', fr: 'Mariem → Sidi', ar: 'مريم ← سيدي' },
      { key: 'Objet', fr: "Prêt d'argent", ar: 'قرض مالي' },
      { key: 'Prix', fr: '50 000 MRU', ar: '50000 أوقية' },
      { key: 'Durée', fr: 'Remboursé en 2 mois', ar: 'يُسدَّد خلال شهرين' }],
      missing: { fr: ['En une fois ou par mois ?', 'Date du premier paiement ?', 'Un témoin ?'], ar: ['دفعة واحدة أم شهريًا؟', 'تاريخ أول دفعة؟', 'شاهد؟'] } },
    phone: { title_fr: 'Vente de téléphone', title_ar: 'بيع هاتف', fields: [
      { key: 'Parties', fr: 'Vous → Oumar', ar: 'أنت ← عمر' },
      { key: 'Objet', fr: 'iPhone 12', ar: 'آيفون 12' },
      { key: 'Prix', fr: '9 000 MRU', ar: '9000 أوقية' },
      { key: 'Condition', fr: 'Moitié maintenant, moitié jeudi', ar: 'النصف الآن والنصف يوم الخميس' }],
      missing: { fr: ["État de l'écran et de la batterie ?", 'Si jeudi rien n\'est payé ?', 'Garantie ?'], ar: ['حالة الشاشة والبطارية؟', 'ماذا لو لم يُدفع الخميس؟', 'ضمان؟'] } }
  };
  const pickDraft = (text) => /pr[eê]t|slef|qard|سلف|قرض/i.test(text) ? 'loan' : (/t[eé]l[eé]|phone|iphone|هاتف/i.test(text) ? 'phone' : 'car');

  document.querySelectorAll('.chip-btn').forEach((c) => c.addEventListener('click', () => {
    $('katibIn').value = EXAMPLES[c.dataset.ex];
    document.querySelectorAll('.chip-btn').forEach((x) => x.setAttribute('aria-pressed', x === c ? 'true' : 'false'));
    mood($('katibMascot'), 'thinking');
    setTimeout(() => { if (!katibBusy) mood($('katibMascot'), 'idle'); }, 900);
  }));

  // Home: Al-Kātib appears big, says hello, then flies into his corner button. Then the bubble types.
  let flown = false;
  async function flyIn() {
    if (flown) return;
    flown = true;
    const bubble = document.querySelector('.bubble');
    const btn = $('toKatib');
    const home = $('homeMascot');
    if (reduce || state.current !== 'home') { bubble.classList.add('in'); return; }
    const dev = $('device').getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const fly = document.createElement('div');
    fly.className = 'fly mascot done';
    fly.innerHTML = mascotSVG();
    const startX = dev.width / 2 - 75;
    const startY = dev.height * 0.42 - 75;
    fly.style.left = startX + 'px';
    fly.style.top = startY + 'px';
    home.style.opacity = '0';
    $('device').appendChild(fly);
    // Timed CSS steps (no waiting on browser animation events, so it can never get stuck).
    fly.style.opacity = '0';
    fly.style.transform = 'scale(.6)';
    fly.style.transition = 'opacity .35s ease, transform .35s cubic-bezier(.2,.8,.2,1)';
    await wait(30);
    fly.style.opacity = '1';
    fly.style.transform = 'scale(1)';
    await wait(1000);
    // The person already tapped something (e.g. Sceller): skip the flight, land the pen at once.
    if (state.current !== 'home') { fly.remove(); home.style.opacity = '1'; bubble.classList.add('in'); return; }
    fly.classList.remove('done');
    fly.classList.add('writing');
    const dx = (b.left - dev.left + b.width / 2) - (startX + 75);
    const dy = (b.top - dev.top + b.height / 2) - (startY + 75);
    fly.style.transition = 'transform .42s cubic-bezier(.4,0,.6,1)';
    fly.style.transform = 'translate(' + dx * 0.35 + 'px,' + (dy * 0.2 - 50) + 'px) scale(.8) rotate(-14deg)';
    await wait(420);
    fly.style.transition = 'transform .55s cubic-bezier(.5,0,.2,1)';
    fly.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(.37) rotate(0deg)';
    await wait(560);
    if (state.current !== 'home') { fly.remove(); home.style.opacity = '1'; bubble.classList.add('in'); return; }
    fly.remove();
    home.style.opacity = '1';
    btn.classList.add('landed');
    mood(home, 'done');
    setTimeout(() => mood(home, 'idle'), 1400);
    bubble.classList.add('in');
    await wait(300);
    typeInto($('bubbleText'), t('bubble'), 26);
  }
  setTimeout(flyIn, reduce ? 0 : 1700);
  setTimeout(() => { $('homeMascot').style.opacity = '1'; document.querySelector('.bubble').classList.add('in'); document.querySelectorAll('.fly').forEach((f) => f.remove()); }, 6500);

  let katibBusy = false;
  $('toKatib').addEventListener('click', () => {
    $('agreement').classList.remove('in');
    $('kSteps').classList.remove('in');
    show('katib');
    mood($('katibMascot'), 'done');
    setTimeout(() => mood($('katibMascot'), 'idle'), 1500);
    typeInto($('katibSpeech'), t('k_hello'));
  });
  $('draftBtn').addEventListener('click', async () => {
    if (katibBusy) return;
    katibBusy = true;
    const m = $('katibMascot');
    $('agreement').classList.remove('in');
    mood(m, 'thinking');
    typeInto($('katibSpeech'), t('k_working'));
    const steps = $('kSteps');
    steps.innerHTML = ['k_s1', 'k_s2', 'k_s3'].map((k) => '<li><span class="sp"></span><span>' + t(k) + '</span></li>').join('');
    steps.classList.add('in');
    const aiPromise = (async () => {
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
    const items = [...steps.children];
    for (let i = 0; i < items.length; i++) {
      items[i].classList.add('show');
      if (i === 1) mood(m, 'writing');
      await wait(reduce ? 50 : 750);
      items[i].classList.add('done');
      items[i].querySelector('.sp').innerHTML = tick;
    }
    const ai = await aiPromise;
    const d = ai || DRAFTS[pickDraft($('katibIn').value)];
    const miss = ai ? (Array.isArray(ai.missing) ? ai.missing : []) : d.missing[lang];
    $('agreement').innerHTML =
      '<h3><span style="color:var(--sand)" dir="ltr">' + esc(d.title_fr || '') + '</span><span dir="rtl">' + esc(d.title_ar || '') + '</span></h3>' +
      '<dl class="rows">' + d.fields.map((f, i) => '<div class="row" style="animation-delay:' + (i * 90) + 'ms"><dt>' + esc(f.key) + '</dt><dd class="fr">' + esc(f.fr) + '</dd><dd class="ar">' + esc(f.ar) + '</dd></div>').join('') + '</dl>' +
      '<div class="missing"><b>' + t('missing') + '</b><ul>' + miss.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<button class="cta" type="button" id="sealDraft">' + t('seal_draft') + '</button>' +
      '<span class="src">' + t('katib_note') + '</span>';
    $('agreement').classList.add('in');
    setTimeout(() => $('agreement').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 120);
    mood(m, 'done');
    typeInto($('katibSpeech'), t('k_done', { n: miss.length }));
    setTimeout(() => mood(m, 'idle'), 1600);
    katibBusy = false;
    $('sealDraft').addEventListener('click', async () => {
      const text = [d.title_fr, d.title_ar].filter(Boolean).concat(d.fields.map((f) => f.key + ' : ' + f.fr + ' / ' + f.ar)).join('\n');
      const salt = randHex(16);
      await makeDeal(await sha256Text(salt + '|' + text), t('name_text'), 'texte');
      state.deal.salt = salt;
      state.deal.text = text;
      wallEvent('seal', state.deal.code);
      mint();
    });
  });

  // ---------- table wall: real numbers from get_stats() and recent_activity(), every 3 s ----------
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
    drawQR($('wallQr'), 190, APP_URL);
    $('wallUrl').textContent = (location.host + location.pathname).replace(/\/$/, '');
    $('wFeed').innerHTML = '<li><span></span><span>Chargement…</span><time></time></li>';
    refreshWall();
    clearInterval(wallTimer);
    wallTimer = setInterval(refreshWall, 3000);
  }
  function closeWall() { document.body.classList.remove('wallmode'); clearInterval(wallTimer); if (location.hash === '#table') history.replaceState(null, '', location.pathname + location.search); }
  $('wallExit').addEventListener('click', closeWall);

  // ---------- start ----------
  // Splash: the wax seal stamps down (~1.3 s), then fades. Timers only, so it can never get stuck.
  (function splash() {
    const sp = $('splash');
    if (!sp) return;
    if (reduce) { sp.remove(); return; }
    setTimeout(() => sp.classList.add('out'), 1300);
    setTimeout(() => sp.remove(), 1900);
  })();
  if (isIOS) { $('iosHint').hidden = false; $('iosHintV').hidden = false; }
  applyLang();
  show('home');
  const fromHash = () => {
    const id = location.hash.slice(1);
    if (SCREENS.some(([s]) => s === id)) jump(id);
  };
  window.addEventListener('hashchange', fromHash);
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
    $('cText').innerHTML = isText ? textHTML(tx.text) : '';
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
  })();
})();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
