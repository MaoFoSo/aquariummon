/* TRAINING (v42): Perlen gegen EP, begrenzt pro Tag */
const TRAIN_COST = 30, TRAIN_XP = 40, TRAIN_DAILY = 3;
const trainLeft = p => TRAIN_DAILY - (p && p.trainDay === todayStr() ? (p.trainCount || 0) : 0);
/* FÄHRE (v40): Schnellreise in Städte mit gemeisterter Arena */
const FERRY_COST = 20;
const ferryOk = (p, c) => !!(p && c && !c.rival && (p.beaten || []).includes(c.id));
/* HEIMATHAFEN (v58): eine gemeisterte Stadt als Zuhause, Fähre dorthin kostenlos */
const ferryCost = (p, c) => p && c && p.homeCity === c.id ? 0 : FERRY_COST;
/* KAMPFTEMPO (v39): Faktor für Wartezeiten im schnellen Modus */
const BATTLE_FAST = 0.5;
/* PARTNER (v35): genau ein Aquariummon kann Partner sein (Feld m.partner) */
const PARTNER_XP = 1.2;
