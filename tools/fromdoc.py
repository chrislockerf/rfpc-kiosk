# Parse a markdown export of the "RFPC Kiosk Content" doc back into content data.
# Usage: python3 tools/fromdoc.py doc.md current.json out.json
#   current.json = JSON dump of window.RFPC_CONTENT (fields the doc doesn't hold, like img/vid paths, are kept from it)
# Prints a warning for anything it can't map. Then: node tools/writecontent.js out.json content.js
import json, re, sys, copy, html

doc = open(sys.argv[1]).read().replace('\r', '')
C = json.load(open(sys.argv[2]))
OUT = copy.deepcopy(C)
warn = []
SEC = {'1': 'star-wars', '2': 'godzilla', '3': 'james-bond', '4': 'deadpool', '5': 'foo-fighters', '6': 'jurassic-park', '7': 'john-wick', '8': 'monster-bash'}
LAYOUT = [('Two columns', 'columns'), ('Three columns', 'columns3'), ('Simple table', 'table'), ('Bullets', 'bullets')]

def clean(s):
    s = html.unescape(s.replace('&#32;', ' '))
    s = re.sub(r'\\([\\`*_{}\[\]()#+\-.!|<>~])', r'\1', s)
    return s.strip()

def cells(ln):
    return [clean(c) for c in re.split(r'(?<!\\)\|', ln)[1:-1]]

def chunks(text):
    return [c for c in text.strip('\n').split('\n\n') if c.strip()]

def fields(ch):
    out = {}
    for ln in ch.split('\\\n'):
        m = re.match(r'\*\*(.+?):\*\*\s?(.*)$', ln.strip(), re.S)
        if m: out[m.group(1)] = clean(m.group(2).rstrip('\\'))
    return out

def table(ch):
    ls = ch.split('\n'); return cells(ls[0]), [cells(l) for l in ls[2:]]

def split_heading(body, level):
    # returns [(title, text)] for each '#'*level heading, plus preamble
    pat = re.compile(r'^' + '#' * level + r' (.+)$', re.M)
    parts = []; last = None; pos = 0; pre = body
    for m in pat.finditer(body):
        if last is None: pre = body[:m.start()]
        else: parts.append((last[0], body[last[1]:m.start()]))
        last = (m.group(1).strip(), m.end())
    if last: parts.append((last[0], body[last[1]:]))
    return pre, parts

def set_media(obj, flag, label):
    flag = (flag or '').strip().lower()
    if flag == 'video':
        if not obj.get('vid'): warn.append(label + ': doc says video but no video file on record')
    elif flag in ('yes', 'image', 'photo'):
        if not obj.get('img'): warn.append(label + ': doc says image but no image file on record')
    elif flag == '':
        obj.pop('img', None); obj.pop('vid', None)

def boxes_from(hdr, rows, old, label):
    byname = {b['name']: b for b in (old or [])}
    out = []
    for r in rows:
        r = r + [''] * (len(hdr) - len(r))
        b = copy.deepcopy(byname.get(r[0], {}))
        b['name'] = r[0]
        if hdr[0] == 'Multiball':
            b['target'], b['detail'], b['objective'], b['jackpots'], b['tip'] = r[1:6]
            if len(hdr) >= 7: set_media(b, r[6], label + ' / ' + r[0])
        elif hdr[0] == 'Tip':
            b['detail'] = r[1]
            if len(hdr) >= 3: set_media(b, r[2], label + ' / ' + r[0])
        else:
            b['target'], b['detail'] = r[1], r[2]
            if len(hdr) >= 4: set_media(b, r[3], label + ' / ' + r[0])
        # keep key order stable: name, target, detail first
        order = ['name', 'target', 'detail', 'objective', 'jackpots', 'tip']
        nb = {k: b[k] for k in order if k in b}
        if hdr[0] == 'Tip': nb.pop('target', None) if 'target' not in byname.get(r[0], {}) else None
        nb.update({k: v for k, v in b.items() if k not in nb})
        out.append(nb)
    return out

def parse_page(text, page, label, welcome=False):
    pre, secs = split_heading(text, 4)
    lists = []; tables = []; extra = []
    for ch in chunks(pre):
        if ch.startswith('**'):
            f = fields(ch)
            M = {'Eyebrow': 'eyebrow', 'Footer tip': 'proTip', 'Kicker': 'kicker', 'Intro': 'intro', 'Closing line': 'line',
                 'Title': 'title', 'QR link': 'qrUrl', 'QR caption': 'qrCaption'}
            for k, v in f.items():
                if k == 'Kicker': v = re.sub(r' · chips colored by \w+$', '', v)
                if k in M: page[M[k]] = v
                else: warn.append(label + ': unknown field ' + k)
        elif ch.startswith('- '):
            lists.append([clean(x[2:]) for x in ch.split('\n') if x.startswith('- ')])
        elif ch.startswith('|'):
            tables.append(table(ch))
        else:
            extra.append(ch)
    for items in lists:
        if page.get('key') == 'splash': page['taglines'] = items
        else: page['bullets'] = items
    for hdr, rows in tables:
        h0 = hdr[0]
        if h0 == 'Role': page['credits'] = [{'role': r[0], 'names': r[1]} for r in rows]
        elif h0 == 'Machine':
            old = {r['name']: r for r in page.get('rows', [])}
            page['rows'] = [dict(old.get(r[0], {'game': re.sub(r'[^a-z0-9]+', '-', r[0].lower()).strip('-')}), name=r[0], line=r[1]) for r in rows]
            for r in page['rows']:
                if r['name'] not in old: warn.append(label + ': new lineup row ' + r['name'])
        elif h0 == 'Term': page['rows'] = [{'term': r[0], 'def': r[1]} for r in rows]
        elif h0 == 'Faction':
            hdr2 = ['Name', 'Shot', 'Detail', 'Image']
            rows2 = [[r[0] + ' – ' + r[1]] + r[2:] for r in rows]
            page['boxes'] = boxes_from(hdr2, rows2, page.get('boxes'), label)
            for b, r in zip(page['boxes'], rows): b['faction'], b['job'] = r[0], r[1]
        elif h0 in ('Name', 'Multiball', 'Tip'): page['boxes'] = boxes_from(hdr, rows, page.get('boxes'), label)
        else: warn.append(label + ': unknown table ' + ' | '.join(hdr))
    for title, stext in secs:
        key = None
        for k in ['modes', 'keyMultiballs', 'skills', 'button', 'wizard', 'tableTips']:
            if page.get(k) and page[k].get('title') == title: key = k
        if not key:
            warn.append(label + ': unknown rundown section ' + title); continue
        s = page[key]; notes = []
        for ch in chunks(stext):
            if ch.startswith('**'):
                f = fields(ch)
                M = {'Kicker': 'kicker', 'Lead': 'lead', 'Name': 'name', 'Body': 'body', 'Chip': 'chip', 'Tip': 'proTip'}
                for k, v in f.items():
                    if k in M: s[M[k]] = v
                    elif k == 'Layout':
                        for p, val in LAYOUT:
                            if v.startswith(p): s['layout'] = val
                    elif k == 'Image': set_media(s, v, label + ' / ' + title)
                    elif k == 'Footer tip': pass
                    else: warn.append(label + ' / ' + title + ': unknown field ' + k)
            elif ch.startswith('|'):
                hdr, rows = table(ch)
                if hdr[0] == 'Label': s['rows'] = [{'label': r[0], 'target': r[1], 'desc': r[2]} for r in rows]
                elif hdr[0] == 'Name': s['rows'] = [{'name': r[0], 'body': r[1]} for r in rows]
                elif hdr[0] == 'Mode': s['rows'] = [{'label': r[0], 'target': r[1]} for r in rows]
                else: warn.append(label + ' / ' + title + ': unknown table ' + ' | '.join(hdr))
            else:
                notes.append(clean(ch))
        if notes: s['note'] = ' '.join(notes)
        elif 'note' in s and key == 'wizard': s.pop('note')
    return page

def pool_from(text):
    for ch in chunks(text):
        if ch.startswith('|'):
            hdr, rows = table(ch)
            return [{'type': r[0], 'title': r[1], 'text': r[2], 'footer': r[3]} for r in rows]
    return []

def slug(t): return re.sub(r'[^a-zA-Z0-9]+', ' ', t).title().replace(' ', '')

pre, top = split_heading(doc, 2)
for title, text in top:
    if title.startswith('Welcome'):
        _, pages = split_heading(text, 3)
        wp = OUT['welcome']['pages']
        if len(pages) != len(wp): warn.append('welcome: page count changed %d -> %d (not handled)' % (len(wp), len(pages)))
        for i, (pt, ptext) in enumerate(pages):
            m = re.match(r'Page \d+ · (.*)', pt)
            wp[i]['pageTitle'] = m.group(1).strip()
            parse_page(ptext, wp[i], 'welcome p%d' % (i + 1), welcome=True)
    elif title.startswith('Spare Breathers'):
        OUT['breatherPool'] = pool_from(text)
    else:
        m = re.match(r'(\d)\. (.*)', title)
        if not m: continue
        gk = SEC[m.group(1)]; g = next(x for x in OUT['games'] if x['game'] == gk)
        gpre, pages = split_heading(text, 3)
        for ch in chunks(gpre):
            f = fields(ch)
            if 'Maker line' in f: g['maker'] = f['Maker line']
            if 'Default footer tip' in f: g['proTip'] = f['Default footer tip']
        old = g['pages']; byt = {p['pageTitle']: p for p in old}; new = []; used = set()
        for pt, ptext in pages:
            if pt == 'Between Games':
                g['breathers'] = pool_from(ptext); continue
            mm = re.match(r'Page \d+ · (.*)', pt); ttl = mm.group(1).strip()
            if ttl in byt and ttl not in used:
                p = copy.deepcopy(byt[ttl]); used.add(ttl)
            else:
                k = ttl[0].lower() + slug(ttl)[1:]
                p = {'pageTitle': ttl, 'eyebrow': '', 'proTip': '', 'key': k}
                warn.append(gk + ': new page "%s" (key %s)' % (ttl, k))
            p['pageTitle'] = ttl
            new.append(parse_page(ptext, p, gk + ' / ' + ttl))
        for p in old:
            if p['pageTitle'] not in used: warn.append(gk + ': page removed "%s"' % p['pageTitle'])
        g['pages'] = new

json.dump(OUT, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)
for w in warn: print('WARN', w)
print('ok', len(warn), 'warnings')
