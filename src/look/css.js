/* ═══ GRUNDREGELN FÜR DIE GANZE APP ═══ */
const APP_CSS = `@font-face{font-family:'Press Start 2P';font-style:normal;font-weight:400;font-display:swap;src:url(vendor/fonts/press-start-2p-latin-400-normal.woff2) format('woff2')}@font-face{font-family:Fredoka;font-style:normal;font-weight:400 700;font-display:swap;src:url(vendor/fonts/fredoka-latin-600-normal.woff2) format('woff2')}${LOOK_CSS}*{box-sizing:border-box;margin:0;padding:0}button{cursor:pointer;min-height:34px;touch-action:manipulation}html[data-input=touch] button{min-height:40px}
html[data-input=keys] :focus,html[data-input=pad] :focus{outline:3px solid #f08a2c;outline-offset:2px}
html[data-look=alt][data-input=keys] :focus,html[data-look=alt][data-input=pad] :focus{outline-color:#fde047}html[data-look=alt] ::-webkit-scrollbar-thumb{background:#0e4a7a}
.amon-tabs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;width:100%;max-width:640px}.amon-moves button{overflow-wrap:anywhere}.amon-moves{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-height:600px){.amon-type{display:none}}
@media (max-width:560px){.amon-tabs{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (max-height:480px) and (min-width:561px){.amon-moves button{overflow-wrap:anywhere}.amon-moves{grid-template-columns:repeat(4,minmax(0,1fr))}}::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#c9a86a}@keyframes monIdle{from{transform:translateY(0)}to{transform:translateY(-5px)}}
.lk-page{padding:18px 20px;background:linear-gradient(rgba(255,253,245,.96),rgba(246,236,214,.96));border:2px solid #233a63;border-radius:20px;box-shadow:0 5px 0 rgba(35,58,99,.55)}
@media (max-height:420px){.lk-page{padding:10px 16px}}`;
