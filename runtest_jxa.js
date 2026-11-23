ObjC.import('Foundation');
function run() {
    var s = $.NSString.stringWithContentsOfFileEncodingError('/Users/jackhuan/.personal-assistant/workspace/tmp/stage_lighting_plan.html', $.NSUTF8StringEncoding, null).js;
    var a = s.indexOf('<script>') + 8;
    var b = s.lastIndexOf('</script>');
    var code = s.substring(a, b);
    var log = [];
    var noop = function () { return { addColorStop: function () {} }; };
    var ctx = new Proxy({}, { get: function (t, k) { return noop; }, set: function () { return true; } });
    var colors = { col_mover: '#b3a6ff', col_face: '#fff1cc', col_boom: '#ffe0a0', col_wash: '#ff8a3d', col_wash2: '#2f6bff', col_washer: '#3fe0c5', wr: '255', wg: '138', wb: '61', wspeed: '6', wdim: '100', mtilt: '100', wash_mode: 'static' };
    var els = {};
    function el(id) {
        if (!els[id]) {
            els[id] = {
                id: id, innerHTML: '', checked: true, value: colors[id] || '#ffffff', width: 0, height: 0, outerHTML: '<svg>',
                getContext: function () { return ctx; },
                getBoundingClientRect: function () { return { width: 1000, height: 680 }; },
                addEventListener: function () {}, classList: { toggle: function () {} }, dataset: {}
            };
        }
        return els[id];
    }
    var rafCb = null;
    var env = {
        document: { getElementById: el, querySelectorAll: function () { return []; }, createElement: function () { return {}; } },
        window: { addEventListener: function () {}, devicePixelRatio: 1 },
        requestAnimationFrame: function (cb) { rafCb = cb; }
    };
    try {
        var f = new Function('document', 'window', 'requestAnimationFrame', code + '\n;active3d = true; resize(); var out=[]; ["static","rainbow","chase","breathe","strobe","alt","split"].forEach(function(m){ document.getElementById("wash_mode").value=m; render(1000); out.push(m+":"+JSON.stringify(washColor(fixtures[12], 1.3))); }); document.getElementById("anim").checked=false; var hits=fixtures.filter(function(f){return f.type==="mover";}).map(function(f,i){ var P=[f.x,f.y,f.z], d=moverDir(f,0,i), L=hit(P,d,14); var q=add(P,mul(d,L)); return f.id+"@z"+q[2].toFixed(2)+",y"+q[1].toFixed(2); }); out.push(hits.join(" ")); return [fixtures.length, solids.length, document.getElementById("plan").innerHTML.length, out.join(" ")];');
        var r = f(env.document, env.window, env.requestAnimationFrame);
        return 'OK ' + JSON.stringify(r);
    } catch (e) { return 'ERR ' + e + ' ' + (e.stack || ''); }
}
