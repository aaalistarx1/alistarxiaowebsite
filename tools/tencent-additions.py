# Adds the visuals from the Tencent case-review deck to src/framer/tencent.html. Run once.
from bs4 import BeautifulSoup
p='src/framer/tencent.html'; s=BeautifulSoup(open(p).read(),'html.parser')
A='__BASE__/assets/tencent/'
def frag(h): return BeautifulSoup(h,'html.parser')
def rt(t): return [e for e in s.select('[data-framer-component-type="RichTextContainer"]') if e.get_text(' ',strip=True).startswith(t)][0]
def wrapper(key):
    e=s.find(src=lambda x: x and key in x)
    while 'aspect-ratio' not in (e.get('style') or ''): e=e.parent
    return e
def add_class(e,c): e['class']=(e.get('class') or [])+[c]
def fig(src,cap,w=None,h=None,extra=''):
    return f'<figure class="tx-fig {extra}"><img src="{A}{src}" alt="" loading="lazy" decoding="async"{f" width={w} height={h}" if w else ""}/>' + (f'<figcaption class="tx-cap">{cap}</figcaption>' if cap else '') + '</figure>'
def blurvid(src,bg,cap):
    return f'<figure class="tx-fig"><div class="tx-blur" style="background-image:url({A}{bg})"><video src="{src}" muted loop playsinline preload="metadata"></video></div>' + (f'<figcaption class="tx-cap">{cap}</figcaption>' if cap else '') + '</figure>'

assert 'tx-blur' not in str(s), 'already applied'
# Context: the starting point
rt('Drivers listen').insert_after(frag(fig('start-home.jpg','Starting point: the in-car video home',840,473,'tx-two3')))
# Oversized images
add_class(wrapper('vIxoEBhg'),'tx-half')
for k in ['2RrsY7','nRKmfu','yEUFz8']: add_class(wrapper(k),'tx-two3')
# Decision 02: a screenshot on each option card
for title,img in [('All in two rows','cat-tworow.jpg'),('Five visible','cat-swipe.jpg'),('All eight in one row','cat-onerow.jpg')]:
    card=rt(title)
    while 'Pushes' not in card.get_text() and 'Three categories' not in card.get_text() and 'Every category' not in card.get_text(): card=card.parent
    card.insert(0, frag(f'<img class="tx-cardimg" src="{A}{img}" alt="" width="1066" height="600" loading="lazy" decoding="async"/>'))
# Prototype videos on a blurred backdrop
for key,bg in [('tuIFci','blur-tuIFciBTGUNtj0BJnYOFpS5Tp8I.jpg'),('jQEHaw','blur-jQEHawPwbVfryoRv8hY8tYnrs.jpg')]:
    v=s.find('video',src=lambda x: x and key in x)
    c=v
    while not any(cl.endswith('-container') for cl in (c.get('class') or [])): c=c.parent
    box=s.new_tag('div'); box['class']=['tx-blur']; box['style']=f'background-image:url({A}{bg})'
    c.wrap(box)
# TV: before/after and the preview-card prototype
rt('The TV home').insert_after(frag(
    '<div class="tx-pair">'+fig('tv-before.jpg','Before · top navigation',960,1300)+fig('tv-after.jpg','After · left rail',960,1300)+'</div>'
    + blurvid(A+'tv-preview.mp4','blur-tv-preview.jpg','Preview card: focus scales it to 110%, the trailer plays after 3 seconds')))
# WeTV: AI subtitle progress and the ticket-stub reservation
rt('On WeTV').insert_after(frag(
    '<div class="tx-grid2">'+''.join(fig(f'ai-{i}.jpg',c,810,374) for i,c in enumerate(['1 · Pick a language','2 · Toast: generating','3 · Progress in the list','4 · Subtitles ready']))+'</div>'
    + '<figure class="tx-fig"><div class="tx-res"><img class="tx-ticket" src="'+A+'ticket.png" alt="" width="1170" height="174" loading="lazy"/>'
    + '<img src="'+A+'reserve-1.jpg" alt="" width="411" height="1250" loading="lazy"/><img src="'+A+'reserve-2.jpg" alt="" width="411" height="1250" loading="lazy"/></div>'
    + '<figcaption class="tx-cap">Release time and Reserve sit on one ticket stub</figcaption></figure>'))
open(p,'w').write(str(s)); print('ok')
