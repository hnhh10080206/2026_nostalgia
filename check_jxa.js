ObjC.import('Foundation');
function run() {
    var s = $.NSString.stringWithContentsOfFileEncodingError('/Users/jackhuan/.personal-assistant/workspace/tmp/stage_lighting_plan.html', $.NSUTF8StringEncoding, null).js;
    var a = s.indexOf('<script>') + 8;
    var b = s.lastIndexOf('</script>');
    try { new Function(s.substring(a, b)); return 'JS OK'; } catch (e) { return 'ERR ' + e; }
}
