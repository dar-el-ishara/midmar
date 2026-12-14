(function () {
  'use strict';
  if (!window.MidmarNative || !MidmarNative.pendingOriginData) return;
  var raw = MidmarNative.pendingOriginData();
  if (!raw) return;
  var data;
  try {
    data = JSON.parse(raw);
    Object.keys(data.storage).forEach(function (key) {
      if (key !== '__midmar_origin_v1_done' && localStorage.getItem(key) === null) localStorage.setItem(key, data.storage[key]);
    });
  } catch (e) { console.error('Storage upgrade failed'); return; }
  var players = data.players || [];
  if (!players.length) { MidmarNative.originMigrationComplete(); return; }
  var q = indexedDB.open('midmar_players', 1);
  q.onupgradeneeded = function () {
    var db=q.result;
    if (!db.objectStoreNames.contains('players')) db.createObjectStore('players', {keyPath:'id'});
    if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', {keyPath:'k'});
  };
  q.onsuccess = function () {
    var db=q.result, t=db.transaction('players','readwrite'), s=t.objectStore('players');
    players.forEach(function (p) { var r=s.get(p.id); r.onsuccess=function(){if (!r.result) s.put(p);}; });
    t.oncomplete=function(){db.close();MidmarNative.originMigrationComplete();};
    t.onabort=function(){db.close();console.error('Player storage upgrade failed');};
  };
  q.onerror = function () { console.error('Player storage upgrade failed'); };
})();
