import re, json, os
HERE = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(HERE, '..', 'src', 'canvas', 'site.css')).read()
OUT = os.path.join(HERE, 'static', 'theme'); os.makedirs(OUT+'/tokens', exist_ok=True)
def decls(s):
    d = {}
    for m in re.finditer(r'(--[\w-]+)\s*:\s*([^;]+)', s): d[m.group(1)] = m.group(2).strip()
    return d
base = {}
for m in re.finditer(r':root\{([^}]*)\}', css): base.update(decls(m.group(1)))
base['--acc-d'] = 'color-mix(in srgb, var(--accent) 68%, #000)'
NAMES = [('accent','--accent'),('accentDark','--acc-d'),('onAccent','--on-accent'),('ink','--ink'),('ink2','--ink2'),('ink3','--ink3'),('inkDeep','--ink-deep'),('chalk','--chalk'),('mute','--mute'),('muteDark','--mute-d'),('paper','--paper'),('card','--l-card'),('text','--l-ink'),('strong','--l-strong'),('text2','--l-text2'),('line1','--l-line1'),('line2','--l-line2'),('line3','--l-line3'),('line4','--l-line4'),('soft','--l-soft'),('soft2','--l-soft2'),('fontDisplay','--f-display'),('fontBody','--f-body')]
STYLES = {
 'stadium': {'cards':'solid','headings':'caps','texture':'orbs','shadows':'standard','sections':'straight'},
 'heritage': {'cards':'solid','headings':'caps','texture':'pinstripe','shadows':'standard','sections':'double-rule'},
 'electric': {'cards':'glass','headings':'caps-italic','texture':'aurora','shadows':'glow','sections':'angled'},
 'linen': {'cards':'solid','headings':'sentence','texture':'linen','shadows':'tapered','sections':'straight'}}
LABEL = {'stadium':'Stadium','heritage':'Heritage','electric':'Electric Glass','linen':'Linen'}
for t in STYLES:
    d = dict(base)
    if t != 'stadium':
        for m in re.finditer(r'\.ath\[data-theme="%s"\]\{(--[^}]*)\}' % t, css): d.update(decls(m.group(1)))
    tokens = {k: d[v] for k, v in NAMES if v in d}
    for k in ('--taper','--taper-hi','--taper-dark','--glass-b'):
        if k in d and (t != 'stadium'): tokens[{'--taper':'shadowTaper','--taper-hi':'shadowTaperHi','--taper-dark':'shadowTaperDark','--glass-b':'glassBorder'}[k]] = re.sub(r'\s+',' ',d[k])
    json.dump({'id': t, 'name': LABEL[t], 'tokens': tokens, 'styles': STYLES[t]}, open(f'{OUT}/tokens/{t}.json','w'), indent=2)
print('ok')
