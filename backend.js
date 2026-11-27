/* Netly — Firebase veri katmanı (Auth + Firestore). Arayüz kodu yalnızca window.NetlyBackend ile konuşur.
   SDK sürümü sabitlenmiştir; yalnızca firebase-config.js doldurulduğunda yüklenir. */
(function () {
  'use strict';
  const CFG = window.NETLY_FIREBASE || {};
  const VER = '11.0.2';
  const BASE = 'https://www.gstatic.com/firebasejs/' + VER + '/';
  const enabled = !!(CFG.apiKey && CFG.projectId && CFG.appId && !/YOUR_/.test(CFG.apiKey + CFG.projectId + CFG.appId));

  let M = null, app = null, auth = null, db = null;

  async function init() {
    if (M) return M;
    if (!enabled) throw new Error('Firebase yapılandırılmamış.');
    const [A, U, F, C] = await Promise.all([
      import(BASE + 'firebase-app.js'), import(BASE + 'firebase-auth.js'), import(BASE + 'firebase-firestore.js'),
      CFG.appCheckSiteKey ? import(BASE + 'firebase-app-check.js') : Promise.resolve(null)
    ]);
    app = A.initializeApp({ apiKey: CFG.apiKey, authDomain: CFG.authDomain, projectId: CFG.projectId, appId: CFG.appId });
    if (C && CFG.appCheckSiteKey) C.initializeAppCheck(app, { provider: new C.ReCaptchaV3Provider(CFG.appCheckSiteKey), isTokenAutoRefreshEnabled: true });
    auth = U.getAuth(app);
    try { await U.setPersistence(auth, U.browserSessionPersistence); } catch (e) { /* yok say */ }
    try { db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) }); }
    catch (e) { db = F.getFirestore(app); }
    M = { U, F };
    return M;
  }

  async function describe(user) {
    if (!user) return null;
    const { F } = await init();
    let isAdmin = false;
    try { const s = await F.getDoc(F.doc(db, 'admins', user.uid)); isAdmin = s.exists(); } catch (e) { isAdmin = false; }
    return { uid: user.uid, email: user.email, isAdmin };
  }

  const B = {
    enabled,
    idleMinutes: CFG.idleMinutes || 15,

    /* ---- Herkese açık: canlı yapılandırma ---- */
    async subscribeConfig(onData, onError) {
      const { F } = await init();
      return F.onSnapshot(F.doc(db, 'config', 'current'), (snap) => {
        if (!snap.exists()) { onData(null, { rev: 0 }); return; }
        const d = snap.data(); let cfg;
        try { cfg = JSON.parse(d.payload); } catch (e) { onError(new Error('Yayındaki yapılandırma okunamadı.')); return; }
        const ts = d.updatedAt && d.updatedAt.toMillis ? d.updatedAt.toMillis() : null;
        onData(cfg, { rev: d.rev | 0, updatedAt: ts, updatedBy: d.updatedBy, fromCache: !!(snap.metadata && snap.metadata.fromCache) });
      }, (e) => onError(e));
    },

    /* ---- Kimlik doğrulama ---- */
    async onAuth(cb) {
      const { U } = await init();
      return U.onAuthStateChanged(auth, async (u) => { cb(await describe(u)); });
    },
    async signIn(email, password) {
      const { U } = await init();
      await U.signInWithEmailAndPassword(auth, email, password);
    },
    async signOut() { const { U } = await init(); await U.signOut(auth); },
    async resetPassword(email) { const { U } = await init(); try { await U.sendPasswordResetEmail(auth, email); } catch (e) { /* hesap varlığını sızdırma */ } },

    /* ---- Yönetici: yayın ve geçmiş (kurallar sunucuda zorlar) ---- */
    async publish(cfgObj, baseRev, note) {
      const { F } = await init(); const user = auth.currentUser; if (!user) throw new Error('Oturum yok.');
      const rev = (baseRev | 0) + 1; const payload = JSON.stringify(cfgObj);
      const data = { schema: 1, rev, payload, updatedAt: F.serverTimestamp(), updatedBy: user.uid };
      if (note) data.note = String(note).slice(0, 200);
      const batch = F.writeBatch(db);
      batch.set(F.doc(db, 'config', 'current'), data);
      batch.set(F.doc(db, 'configHistory', String(rev)), data);
      await batch.commit(); return rev;
    },
    async deleteHistory(rev) { const { F } = await init(); await F.deleteDoc(F.doc(db, 'configHistory', String(rev))); },
    async listHistory(n) {
      const { F } = await init();
      const q = F.query(F.collection(db, 'configHistory'), F.orderBy('rev', 'desc'), F.limit(n || 20));
      const snap = await F.getDocs(q);
      return snap.docs.map((d) => { const x = d.data(); return { rev: x.rev, note: x.note || '', by: x.updatedBy, at: x.updatedAt && x.updatedAt.toMillis ? x.updatedAt.toMillis() : null, payload: x.payload }; });
    }
  };
  window.NetlyBackend = B;
})();
