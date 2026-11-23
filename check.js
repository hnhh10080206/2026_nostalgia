const s = require('fs').readFileSync('/Users/jackhuan/.personal-assistant/workspace/tmp/stage_lighting_plan.html', 'utf8');
const m = s.match(/<script>([\s\S]*)<\/script>/);
new Function(m[1]);
console.log('JS OK');
