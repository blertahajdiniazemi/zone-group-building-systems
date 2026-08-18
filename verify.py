#!/usr/bin/env python3
"""Static checks: IDs, anchors, CSS variables, assets, class usage."""
import os, re, subprocess, sys
from html.parser import HTMLParser

os.chdir(os.path.dirname(os.path.abspath(__file__)))
html = open("index.html", encoding="utf-8").read()
css = open("style.css", encoding="utf-8").read()
js = {f: open(f, encoding="utf-8").read() for f in ("script.js", "system.js", "content.js")}
problems = []


class Collect(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.classes, self.hrefs, self.srcs = set(), set(), [], []
        self.stack, self.mismatch = [], []
        self.void = {"meta", "link", "img", "br", "hr", "input", "source", "path", "circle",
                     "line", "rect", "use", "stop", "polyline", "polygon", "ellipse", "area", "col"}

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            if a["id"] in self.ids:
                problems.append(f"duplicate id: {a['id']}")
            self.ids.add(a["id"])
        for c in (a.get("class") or "").split():
            self.classes.add(c)
        if a.get("href"):
            self.hrefs.append(a["href"])
        if a.get("src"):
            self.srcs.append(a["src"])
        if tag not in self.void:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in self.void:
            return
        if not self.stack:
            self.mismatch.append(f"stray </{tag}>")
        elif self.stack[-1] != tag:
            self.mismatch.append(f"</{tag}> closes <{self.stack[-1]}>")
            if tag in self.stack:
                while self.stack and self.stack.pop() != tag:
                    pass
        else:
            self.stack.pop()


p = Collect()
p.feed(html)
problems += p.mismatch
if p.stack:
    problems.append("unclosed tags: " + ", ".join(p.stack))

# 1. every id the scripts reach for must exist in the markup
for name, text in js.items():
    for match in set(re.findall(r'(?:el|getElementById)\(\s*"([^"]+)"', text)):
        if match not in p.ids:
            problems.append(f"{name}: getElementById('{match}') has no matching id")

# 2. every in-page anchor must resolve
for href in p.hrefs:
    if href.startswith("#") and len(href) > 1 and href[1:] not in p.ids:
        problems.append(f"anchor {href} points at nothing")

# 3. assets referenced anywhere must exist on disk
refs = set(s for s in p.srcs if not s.startswith(("http", "data:")))
refs |= set(re.findall(r'"(images/[^"]+)"', js["content.js"]))
for ref in sorted(refs):
    if ref.endswith(".js"):
        continue
    if not os.path.exists(ref):
        problems.append(f"missing asset: {ref}")

# 4. every var(--x) must be declared
declared = set(re.findall(r'^\s*(--[a-z0-9-]+)\s*:', css, re.M))
for used in set(re.findall(r'var\((--[a-z0-9-]+)', css)):
    if used not in declared:
        problems.append(f"undeclared CSS variable: {used}")

# 5. brand palette must be centralised: no stray brand hex outside :root
root_block = css[css.index(":root"):css.index("* { box-sizing")]
for hexcode in ("#091513", "#10201E", "#4CB5A7", "#96D6C8", "#EFFAF7"):
    outside = css.replace(root_block, "").upper().count(hexcode.upper())
    if outside:
        problems.append(f"{hexcode} hardcoded {outside}x outside :root")

# 6. classes emitted by the scripts should have styles
emitted = set()
for text in (js["script.js"], js["system.js"]):
    for chunk in re.findall(r'class=\\?"([^"\\]+)', text):
        emitted |= set(chunk.split())
    for chunk in re.findall(r'make\("[a-z]+", "([^"]+)"', text):
        emitted |= set(chunk.split())
styled = set(re.findall(r'\.([a-zA-Z][\w-]*)', css))
state_flags = {"is-in", "is-on", "is-active", "is-lit", "is-cleared", "is-current"}
# Class strings built by concatenation leave fragments behind; only check
# tokens that are actually valid class names.
emitted = {c for c in emitted if re.fullmatch(r'[a-z][\w-]*', c)}
for cls in sorted(emitted - styled - state_flags):
    problems.append(f"class '{cls}' is emitted by JS but has no CSS rule")

# 6b. the state modifiers used by the rules table must all be styled
for state in set(re.findall(r'state:\s*"(\w+)"', js["content.js"])):
    if f"state--{state}" not in css:
        problems.append(f"rules table uses state '{state}' with no .state--{state} rule")

# 7. JS must parse
for name in ("content.js", "script.js", "system.js"):
    r = subprocess.run(["node", "--check", name], capture_output=True, text=True)
    if r.returncode:
        problems.append(f"{name} syntax: {r.stderr.strip().splitlines()[-1]}")

# 8. balanced braces in CSS
if css.count("{") != css.count("}"):
    problems.append(f"CSS braces unbalanced: {css.count('{')} open, {css.count('}')} close")

print(f"ids: {len(p.ids)}  anchors: {len(p.hrefs)}  assets: {len(refs)}  css vars: {len(declared)}")
if problems:
    print("\nPROBLEMS")
    for problem in problems:
        print(" -", problem)
    sys.exit(1)
print("\nAll checks passed.")
