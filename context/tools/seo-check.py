"""Print the SEO tags of built pages: title, description, canonical, robots,
og:url, og:image:alt, and whether the JSON-LD structured data parses.

Usage (after `npm run build`, from the project folder):
    python3 context/tools/seo-check.py dist/index.html dist/units/*/index.html
"""
import re,sys,json
for f in sys.argv[1:]:
    print("==", f); h=open(f).read()
    for name,pat in [('title',r'<title>(.*?)</title>'),('desc',r'<meta name="description" content="([^"]*)"'),('canonical',r'<link rel="canonical" href="([^"]*)"'),('robots',r'<meta name="robots" content="([^"]*)"'),('og:url',r'og:url" content="([^"]*)"'),('img-alt',r'og:image:alt" content="([^"]*)"')]:
        m=re.search(pat,h); v=m.group(1) if m else None
        print(f"  {name}: {v} ({len(v) if v else 0})")
    for blk in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',h,re.S):
        d=json.loads(blk); d=d if isinstance(d,list) else [d]
        print("  JSON-LD ok:", [x['@type'] for x in d])
    print("  slot attr leaked:", 'slot="head"' in h, "| ld in head:", h.find('ld+json') < h.find('</head>') if 'ld+json' in h else '-')
