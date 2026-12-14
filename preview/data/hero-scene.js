(function(){
/* مشهد البطل — ستايل مسطّح: خطوط سودا تقيلة، كريمي + أحمر + أسود، نسب أقرب للحقيقي، مفيش حروف */
function HERO(w, h) {
  var ink = '#14110F', cream = '#F3EADA', red = '#F07827';
  var s = '<svg viewBox="0 0 390 220" width="' + w + '" height="' + h + '" fill="none" stroke="' + ink +
    '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">';
  s += '<rect x="0" y="0" width="390" height="220" fill="' + cream + '" stroke="none"/>';
  s += '<path d="M14 198h362"/>';
  s += '<g>';
  s += '<circle cx="146" cy="66" r="13" fill="' + cream + '"/>';
  s += '<path d="M146 79v7"/>';
  s += '<path d="M133 86h26l6 40h-38z" fill="' + red + '"/>';
  s += '<path d="M133 88l-24 20 6 22"/>';
  s += '<path d="M159 88l24 16 10 12"/>';
  s += '<path d="M132 126h30l-2 12h-26z" fill="' + ink + '"/>';
  s += '<path d="M138 138l-8 44"/>';
  s += '<path d="M156 138l12 34 14 10"/>';
  s += '<path d="M124 184h16M180 184h14"/>';
  s += '</g>';
  s += '<g>';
  s += '<circle cx="252" cy="70" r="13" fill="' + cream + '"/>';
  s += '<path d="M252 83v7"/>';
  s += '<path d="M239 90h26l6 38h-38z" fill="' + ink + '"/>';
  s += '<path d="M239 92l-24 18 4 24"/>';
  s += '<path d="M265 92l22 14-4 26"/>';
  s += '<path d="M238 128h30l-2 12h-26z" fill="' + ink + '"/>';
  s += '<path d="M244 140l-10 44"/>';
  s += '<path d="M262 140l10 30 16 14"/>';
  s += '<path d="M226 186h16M286 186h16"/>';
  s += '</g>';
  s += '<circle cx="197" cy="184" r="12" fill="#FFFFFF"/>';
  s += '<path d="M190 177l7 7 7-7M197 184v8" stroke-width="2.6"/>';
  s += '<path d="M92 128c-9-11-9-26 2-34" stroke-width="2.4" opacity=".5"/>';
  s += '<path d="M306 122c9-11 9-26-2-34" stroke-width="2.4" opacity=".5"/>';
  s += '</svg>';
  return s;
}
window.MIDMAR_HERO_SCENE = HERO;
})();