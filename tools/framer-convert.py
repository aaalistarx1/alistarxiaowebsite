# Convert published Framer pages (SSR HTML) into static fragments for the Astro site.
# Output per page: src/framer/<slug>.html (body content) and src/framer/<slug>.css (styles).
# Asset URLs become __BASE__/framer/...; the Astro page swaps __BASE__ for the site base path.
import re, os, sys, shutil, json
from bs4 import BeautifulSoup

EXP = "/home/claude/export"
SITE = "/home/claude/site"
FU = re.compile(r"https://framerusercontent\.com/(images|assets)/([A-Za-z0-9_\-]+\.[a-z0-9]+)(\?[^\"')\s,]*)?")

used = set()
def local(m):
    kind, name = m.group(1), m.group(2)
    used.add(f"{kind}/{name}")
    return f"__BASE__/framer/{kind}/{name}"

def fix_urls(s):
    return FU.sub(local, s)

def convert(slug):
    html = open(f"{EXP}/pages/{slug}.html", encoding="utf-8").read()
    soup = BeautifulSoup(html, "html.parser")
    # styles from head
    css = "\n".join(st.get_text() for st in soup.head.find_all("style"))
    main = soup.find(id="main")
    for st in main.find_all("style"):
        css += "\n" + st.get_text()
        st.decompose()
    for sc in main.find_all("script"):
        sc.decompose()
    # drop Framer's header and footer (the site's own components replace them)
    # Keep an emptied header container so pages where the header sat in the flow keep its space.
    for h in main.find_all("header"):
        cont = h.find_parent(lambda t: t.name == "div" and any(c.endswith("-container") for c in t.get("class", [])))
        if cont:
            cont.clear()
            cont["style"] = (cont.get("style", "") + ";pointer-events:none").lstrip(";")
    for h in main.find_all("footer"):
        cont = h.find_parent(lambda t: t.name == "div" and any(c.endswith("-container") for c in t.get("class", [])))
        if cont: cont.decompose()
    for f in main.find_all(attrs={"data-framer-name": "Footer wrapper"}):
        f.decompose()
    for f in main.find_all(attrs={"data-framer-name": re.compile(r"^Footer")}):
        cont = f.find_parent(lambda t: t.name == "div" and any(c.endswith("-container") for c in t.get("class", [])))
        (cont or f).decompose()
    # appear effects: Framer renders them hidden until its JS runs. Mark them and show them.
    hidden = re.compile(r"opacity:\s*0(?:\.0+1)?(?![.\d])")
    for el in main.find_all(lambda t: t.has_attr("data-framer-appear-id") or hidden.search(t.get("style", ""))):
        st = el.get("style", "")
        if not hidden.search(st) and "transform" not in st: continue
        st = re.sub(r"opacity:\s*0(?:\.0+1)?(?![.\d]);?", "", st)
        st = re.sub(r"transform:[^;]+;?", "", st)
        st = re.sub(r"will-change:[^;]+;?", "", st)
        el["style"] = st
        el["data-appear"] = ""
    # images: one local file, no srcset
    for img in main.find_all("img"):
        if img.get("srcset"): del img["srcset"]
        if img.get("sizes"): del img["sizes"]
        img["loading"] = img.get("loading", "lazy")
    # videos: play muted in a loop (the page script starts them when visible)
    for v in main.find_all("video"):
        v["muted"] = ""; v["loop"] = ""; v["playsinline"] = ""; v["preload"] = "metadata"
    # YouTube embeds: Framer swaps its thumbnail for the iframe on click; show the player directly
    for f in main.find_all("iframe"):
        if "youtube" in f.get("src", ""):
            f["style"] = re.sub(r"display:\s*none;?", "", f.get("style", ""))
            for sib in f.parent.find_all(["img", "picture"], recursive=False):
                sib.decompose()
    # links between pages
    # Framer's "nested links" are spans with an href that its runtime makes clickable; make them real links
    for el in main.find_all(lambda t: t.name != "a" and t.has_attr("href")):
        el.name = "a"
        for k in ("role", "tabindex", "data-nested-link"):
            if el.has_attr(k): del el[k]
    for a in main.find_all("a", href=True):
        h = a["href"]
        if h.startswith("./"):
            p = h[2:]
            a["href"] = "__BASE__/" + p
        elif h == ".":
            a["href"] = "__BASE__/"
    body = fix_urls(str(main.decode_contents()))
    # Switzer comes from the site's own font files; drop Framer's copies hosted on its CDN
    css = re.sub(r"@font-face\s*\{[^}]*third-party-assets/fontshare[^}]*\}", "", css)
    css = fix_urls(css)
    root_cls = main.get("class")
    open(f"{SITE}/src/framer/{slug}.html", "w", encoding="utf-8").write(body)
    open(f"{SITE}/src/framer/{slug}.css", "w", encoding="utf-8").write(css)
    title = soup.title.get_text() if soup.title else slug
    return {"slug": slug, "title": title, "bytes": len(body), "css": len(css)}

slugs = sys.argv[1:]
out = [convert(s) for s in slugs]
# copy used assets
n = 0
for u in sorted(used):
    src = f"{EXP}/assets/{u}"
    dst = f"{SITE}/public/framer/{u}"
    if os.path.exists(src):
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if not os.path.exists(dst): shutil.copy(src, dst); n += 1
    else:
        print("MISSING", u)
print(json.dumps(out, indent=0)); print("copied", n, "of", len(used))
