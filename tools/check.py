# Compare the content doc (markdown export) with content.js for tips, strategy, table tips, breathers, spare pool.
import json,sys,re
doc=open(sys.argv[1]).read(); C=json.load(open(sys.argv[2]))
SECT={'star-wars':'## 1. ','godzilla':'## 2. ','james-bond':'## 3. ','deadpool':'## 4. ','foo-fighters':'## 5. ','jurassic-park':'## 6. ','john-wick':'## 7. ','monster-bash':'## 8. '}
bad=[];n=0
def chk(label,a,b):
    global n;n+=1
    if a!=b: bad.append((label,a,b))
def unesc(s): return s.replace('\\|','|').strip()
def rows_after(text,start):
    i=text.index('\n|',start); lines=[]
    for ln in text[i+1:].split('\n'):
        if not ln.startswith('|'): break
        lines.append([unesc(c) for c in re.split(r'(?<!\\)\|',ln)[1:-1]])
    return lines[2:]
for g in C['games']:
    k=g['game'];s=doc.index(SECT[k]);e=doc.find('\n## ',s+5);e=e if e>0 else len(doc);sec=doc[s:e]
    m=re.search(r'\*\*Default footer tip:\*\* (.*)',sec);chk(k+' game tip',m.group(1).strip(),g['proTip'])
    for p in g['pages']:
        hs=sec.index(' · '+p['pageTitle']+'\n'); nxt=sec.find('\n### ',hs+5); ps=sec[hs:nxt if nxt>0 else len(sec)]
        m=re.search(r'\*\*Footer tip:\*\* (.*)',ps);chk(k+' '+p['key']+' tip',m.group(1).strip(),p['proTip'])
        if p['key']=='strategy':
            r=rows_after(ps,0);chk(k+' strategy rows',[(x[0],x[1]) for x in r],[(b['name'],b['detail']) for b in p['boxes']])
        if p.get('tableTips'):
            t=p['tableTips']; hi=ps.index('#### '+t['title']); tt=ps[hi:]
            chk(k+' tt kicker',re.search(r'\*\*Kicker:\*\* (.*?)\\?\n',tt).group(1),t['kicker'])
            chk(k+' tt tip',re.search(r'\*\*Tip:\*\* (.*)',tt).group(1).strip(),t['proTip'])
            chk(k+' tt layout',bool(re.search(r'\*\*Layout:\*\* Bullets',tt.split('\n|')[0])),t.get('layout')=='bullets')
            chk(k+' tt rows',[(x[0],x[1]) for x in rows_after(tt,0)],[(r['name'],r['body']) for r in t['rows']])
    bi=sec.index('### Between Games');r=rows_after(sec,bi)
    chk(k+' breathers',[tuple(x) for x in r],[(b['type'],b['title'],b['text'],b['footer']) for b in g['breathers']])
si=doc.index('## Spare Breathers');r=rows_after(doc,si)
chk('pool',[tuple(x) for x in r],[(b['type'],b['title'],b['text'],b['footer']) for b in C['breatherPool']])
print('checks',n,'mismatches',len(bad))
for b in bad: print('MISMATCH',b[0],'\n  doc:',b[1],'\n  js :',b[2])
