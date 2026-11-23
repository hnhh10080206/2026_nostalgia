p = '/Users/jackhuan/.personal-assistant/workspace/tmp/stage_lighting_plan.html'
b = open('/Users/jackhuan/.personal-assistant/workspace/tmp/logo_b64.txt').read().strip().replace('\n', '')
s = open(p, encoding='utf-8').read()
assert '__LOGO_B64__' in s
s = s.replace('__LOGO_B64__', b)
open(p, 'w', encoding='utf-8').write(s)
print('injected', len(b))
