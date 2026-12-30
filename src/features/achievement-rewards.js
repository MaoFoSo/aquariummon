/* ERFOLGS-BELOHNUNGEN (v21): je freigeschaltetem Erfolg einmalig Perlen abholen */
const ACH_REWARD = 50;
const achOpen = p => achUnlocked(p).filter(id => !((p && p.achClaimed) || []).includes(id));
const achUnlocked = p => ACHIEVEMENTS.filter(a => { try { return !!a.test(p); } catch (e) { return false; } }).map(a => a.id);
