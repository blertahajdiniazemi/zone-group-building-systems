#!/usr/bin/env python3
"""
Draws the illustration set for Zone Building Systems.

Every image shares one visual language: an elevation view, a blueprint
grid, a single teal light source behind the subject, thin line-art
architecture, and small entry-status indicators. Run once; the SVGs are
committed to the repository afterwards.

    python3 build-images.py
"""

import os

BG, SURF, SURF2 = "#091513", "#10201E", "#16302C"
PRI, SEC, TXT = "#4CB5A7", "#96D6C8", "#EFFAF7"

HEAD = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="{SURF}"/>
    <stop offset="100%" stop-color="{BG}"/>
  </linearGradient>
  <radialGradient id="glow" cx="50%" cy="42%" r="56%">
    <stop offset="0%" stop-color="{PRI}" stop-opacity="0.30"/>
    <stop offset="55%" stop-color="{PRI}" stop-opacity="0.07"/>
    <stop offset="100%" stop-color="{BG}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="teal" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="{PRI}"/>
    <stop offset="100%" stop-color="{SEC}"/>
  </linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="0.4" y2="1">
    <stop offset="0%" stop-color="{SEC}" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="{PRI}" stop-opacity="0.05"/>
  </linearGradient>
  <linearGradient id="floorfade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="{PRI}" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="{PRI}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="{SEC}" stop-opacity="0.22"/>
    <stop offset="100%" stop-color="{SEC}" stop-opacity="0"/>
  </linearGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M40 0H0V40" fill="none" stroke="{SEC}" stroke-opacity="0.05" stroke-width="1"/>
  </pattern>
  <filter id="soft" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur stdDeviation="9"/>
  </filter>
</defs>

<rect width="800" height="600" fill="url(#bg)"/>
<rect width="800" height="600" fill="url(#grid)"/>
<rect width="800" height="600" fill="url(#glow)"/>
'''

FOOT = '''
<rect width="800" height="600" fill="none" stroke="''' + SEC + '''" stroke-opacity="0.10" stroke-width="2"/>
</svg>
'''


def indicator(x, y, on=True):
    """Small open/closed state indicator: a dot plus two rule marks."""
    color = PRI if on else SEC
    op = "1" if on else "0.35"
    return f'''
<g opacity="{op}">
  <circle cx="{x}" cy="{y}" r="4" fill="{color}"/>
  <circle cx="{x}" cy="{y}" r="9" fill="none" stroke="{color}" stroke-opacity="0.4" stroke-width="1"/>
  <path d="M{x+18} {y-3}h34M{x+18} {y+4}h20" stroke="{color}" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
</g>'''


def floor(y=470):
    """Ground plane with a soft reflected wash under the subject."""
    return f'''
<rect x="0" y="{y}" width="800" height="{600-y}" fill="{BG}" fill-opacity="0.55"/>
<line x1="0" y1="{y}" x2="800" y2="{y}" stroke="{SEC}" stroke-opacity="0.22" stroke-width="1.5"/>
<rect x="150" y="{y}" width="500" height="90" fill="url(#floorfade)"/>
<g stroke="{SEC}" stroke-opacity="0.07" stroke-width="1">
  <line x1="0" y1="{y+34}" x2="800" y2="{y+34}"/>
  <line x1="0" y1="{y+74}" x2="800" y2="{y+74}"/>
</g>'''


IMAGES = {}

# ---------------------------------------------------------------- doors
IMAGES["dyer-automatike"] = f'''
<!-- lobby wall + ceiling -->
<g stroke="{SEC}" stroke-opacity="0.13" stroke-width="1.4" fill="none">
  <path d="M0 96h800"/>
  <path d="M96 96V470M704 96V470"/>
  <path d="M40 150h56M704 150h56"/>
  <path d="M40 300h56M704 300h56"/>
</g>
<rect x="96" y="96" width="608" height="374" fill="{SURF}" fill-opacity="0.55"/>

<!-- header beam holding the operator -->
<rect x="150" y="118" width="500" height="34" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.28"/>
<path d="M168 135h180M452 135h180" stroke="{PRI}" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round"/>
<circle cx="400" cy="135" r="7" fill="{PRI}"/>
<circle cx="400" cy="135" r="14" fill="none" stroke="{PRI}" stroke-opacity="0.35"/>

<!-- presence sensor cone -->
<path d="M400 150 L300 300 H500 Z" fill="url(#beam)"/>

<!-- door track -->
<line x1="150" y1="160" x2="650" y2="160" stroke="{PRI}" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>

<!-- sliding leaves, parted -->
<g>
  <rect x="152" y="166" width="168" height="304" rx="4" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.4" stroke-width="2"/>
  <path d="M182 196v244M212 196v244" stroke="{SEC}" stroke-opacity="0.14" stroke-width="1.5"/>
  <rect x="300" y="286" width="10" height="70" rx="4" fill="{PRI}" fill-opacity="0.8"/>
</g>
<g>
  <rect x="480" y="166" width="168" height="304" rx="4" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.4" stroke-width="2"/>
  <path d="M588 196v244M618 196v244" stroke="{SEC}" stroke-opacity="0.14" stroke-width="1.5"/>
  <rect x="490" y="286" width="10" height="70" rx="4" fill="{PRI}" fill-opacity="0.8"/>
</g>

<!-- opening: light spilling through -->
<rect x="320" y="166" width="160" height="304" fill="{PRI}" fill-opacity="0.05"/>
<path d="M330 470 L400 200 L470 470 Z" fill="{SEC}" fill-opacity="0.05"/>

<!-- fixed side panels -->
<rect x="96" y="166" width="52" height="304" fill="{SURF2}" fill-opacity="0.6" stroke="{SEC}" stroke-opacity="0.16"/>
<rect x="652" y="166" width="52" height="304" fill="{SURF2}" fill-opacity="0.6" stroke="{SEC}" stroke-opacity="0.16"/>

{floor()}
{indicator(120, 512)}
'''

# ------------------------------------------------------- access control
IMAGES["kontroll-qasjes"] = f'''
<!-- wall + door edge -->
<rect x="0" y="0" width="470" height="600" fill="{SURF}" fill-opacity="0.5"/>
<rect x="470" y="60" width="330" height="480" rx="4" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
<path d="M470 60V540" stroke="{PRI}" stroke-opacity="0.5" stroke-width="3"/>
<path d="M520 110v380M560 110v380" stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.5"/>
<rect x="500" y="290" width="12" height="86" rx="6" fill="{PRI}" fill-opacity="0.75"/>

<!-- magnetic lock at the head of the door -->
<rect x="470" y="42" width="120" height="18" rx="4" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.3"/>
<circle cx="600" cy="51" r="5" fill="{PRI}"/>

<!-- the reader -->
<rect x="196" y="196" width="150" height="208" rx="16" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
<rect x="214" y="214" width="114" height="86" rx="9" fill="{BG}" stroke="{PRI}" stroke-opacity="0.4"/>
<circle cx="271" cy="257" r="20" fill="none" stroke="{PRI}" stroke-opacity="0.55" stroke-width="2"/>
<circle cx="271" cy="257" r="8" fill="{PRI}"/>
<path d="M296 240a24 24 0 0 1 0 34M310 231a38 38 0 0 1 0 52" fill="none" stroke="{SEC}" stroke-opacity="0.45" stroke-width="2.4" stroke-linecap="round"/>
<g fill="{SEC}" fill-opacity="0.2">
  <rect x="216" y="322" width="30" height="22" rx="4"/>
  <rect x="256" y="322" width="30" height="22" rx="4"/>
  <rect x="296" y="322" width="30" height="22" rx="4"/>
  <rect x="216" y="352" width="30" height="22" rx="4"/>
  <rect x="256" y="352" width="30" height="22" rx="4"/>
  <rect x="296" y="352" width="30" height="22" rx="4"/>
</g>

<!-- credential card presented to the reader -->
<g transform="rotate(-14 120 300)">
  <rect x="56" y="262" width="130" height="82" rx="10" fill="url(#teal)" fill-opacity="0.85"/>
  <rect x="70" y="278" width="34" height="26" rx="4" fill="{BG}" fill-opacity="0.45"/>
  <path d="M70 320h96M70 332h58" stroke="{BG}" stroke-opacity="0.4" stroke-width="4" stroke-linecap="round"/>
</g>

<!-- controller in the ceiling void -->
<rect x="60" y="72" width="150" height="86" rx="8" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.24"/>
<path d="M80 96h110M80 114h74M80 132h96" stroke="{SEC}" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round"/>
<circle cx="196" cy="88" r="4" fill="{PRI}"/>
<path d="M210 115h60a12 12 0 0 1 12 12v56" fill="none" stroke="{PRI}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="5 6"/>

{indicator(70, 500)}
'''

# ------------------------------------------------------------- parking
IMAGES["parking"] = f'''
<!-- garage soffit -->
<rect x="0" y="0" width="800" height="128" fill="{SURF}" fill-opacity="0.65"/>
<line x1="0" y1="128" x2="800" y2="128" stroke="{SEC}" stroke-opacity="0.2" stroke-width="2"/>
<g stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.4">
  <path d="M120 0v128M320 0v128M520 0v128M700 0v128"/>
</g>

<!-- entrance portal, set back -->
<rect x="120" y="128" width="560" height="342" fill="{BG}" fill-opacity="0.45" stroke="{SEC}" stroke-opacity="0.12"/>
<path d="M196 470V206h408v264" fill="{SURF}" fill-opacity="0.45" stroke="{SEC}" stroke-opacity="0.16" stroke-width="1.5"/>

<!-- parking sign on the soffit -->
<rect x="330" y="26" width="76" height="76" rx="10" fill="{SURF2}" stroke="{PRI}" stroke-opacity="0.5" stroke-width="2"/>
<path d="M354 84V44h18a11 11 0 0 1 0 22h-18" fill="none" stroke="url(#teal)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="424" y="46" width="120" height="8" rx="4" fill="{SEC}" fill-opacity="0.2"/>
<rect x="424" y="66" width="80" height="8" rx="4" fill="{SEC}" fill-opacity="0.13"/>

<!-- ANPR camera on a pole -->
<line x1="86" y1="470" x2="86" y2="196" stroke="{SEC}" stroke-opacity="0.4" stroke-width="7" stroke-linecap="round"/>
<g transform="translate(86 196)">
  <rect x="-12" y="-36" width="92" height="46" rx="8" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.38" stroke-width="2"/>
  <path d="M80 -28l24 -12v46l-24 -12z" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.38" stroke-width="2"/>
  <circle cx="10" cy="-13" r="7" fill="{PRI}"/>
</g>
<path d="M196 208 L392 372 L196 372 Z" fill="url(#beam)" opacity="0.5"/>

<!-- car, elevation, reading the lane -->
<g>
  <path d="M196 470v-56l42 -58h158l44 58v56z" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.42" stroke-width="2.5"/>
  <path d="M244 414l26 -40h108l30 40z" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.32" stroke-width="1.5"/>
  <path d="M320 374v40" stroke="{SEC}" stroke-opacity="0.2" stroke-width="2"/>
  <rect x="200" y="428" width="26" height="12" rx="5" fill="{SEC}" fill-opacity="0.55"/>
  <rect x="414" y="428" width="24" height="12" rx="5" fill="{PRI}" fill-opacity="0.5"/>
  <rect x="272" y="446" width="88" height="20" rx="4" fill="{PRI}" fill-opacity="0.22" stroke="{PRI}" stroke-opacity="0.55" stroke-width="1.5"/>
  <circle cx="252" cy="470" r="24" fill="{BG}" stroke="{SEC}" stroke-opacity="0.42" stroke-width="3.5"/>
  <circle cx="386" cy="470" r="24" fill="{BG}" stroke="{SEC}" stroke-opacity="0.42" stroke-width="3.5"/>
</g>

<!-- control pedestal: ticket, card and intercom -->
<rect x="488" y="336" width="58" height="134" rx="10" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
<rect x="502" y="352" width="30" height="24" rx="5" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
<circle cx="517" cy="364" r="5" fill="{PRI}"/>
<path d="M502 392h30M502 404h18" stroke="{SEC}" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round"/>
<rect x="502" y="424" width="30" height="14" rx="3" fill="{SEC}" fill-opacity="0.18"/>

<!-- barrier: housing with the arm raised, clear of the lane -->
<rect x="592" y="316" width="52" height="154" rx="9" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.38" stroke-width="2.5"/>
<rect x="606" y="338" width="24" height="32" rx="5" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
<circle cx="618" cy="398" r="6" fill="{PRI}"/>
<circle cx="618" cy="398" r="13" fill="none" stroke="{PRI}" stroke-opacity="0.3"/>
<g transform="rotate(-62 618 324)">
  <rect x="612" y="317" width="182" height="15" rx="7" fill="url(#teal)"/>
  <g fill="{BG}" fill-opacity="0.55">
    <rect x="656" y="317" width="24" height="15"/>
    <rect x="712" y="317" width="24" height="15"/>
    <rect x="768" y="317" width="24" height="15"/>
  </g>
</g>
<rect x="686" y="452" width="16" height="18" rx="4" fill="{SEC}" fill-opacity="0.18"/>

{floor()}
<g stroke="{SEC}" stroke-opacity="0.2" stroke-width="4" stroke-linecap="round">
  <path d="M60 508h60M160 508h60M260 508h60M360 508h60M460 508h60M560 508h60M660 508h60"/>
</g>
{indicator(660, 556)}
'''

# ------------------------------------------------------------ barriers
IMAGES["barriera"] = f'''
<!-- perimeter wall behind the lane -->
<rect x="0" y="150" width="800" height="150" fill="{SURF}" fill-opacity="0.45"/>
<line x1="0" y1="150" x2="800" y2="150" stroke="{SEC}" stroke-opacity="0.18" stroke-width="2"/>
<g stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.4">
  <path d="M110 150v150M230 150v150M350 150v150M470 150v150M590 150v150M710 150v150"/>
</g>
<line x1="0" y1="300" x2="800" y2="300" stroke="{SEC}" stroke-opacity="0.14" stroke-width="1.5"/>

<!-- barrier housing -->
<rect x="120" y="286" width="84" height="176" rx="12" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.4" stroke-width="2.5"/>
<rect x="140" y="310" width="44" height="56" rx="7" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
<path d="M150 328h24M150 342h16" stroke="{PRI}" stroke-opacity="0.7" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="162" cy="400" r="7" fill="{PRI}"/>
<circle cx="162" cy="400" r="15" fill="none" stroke="{PRI}" stroke-opacity="0.3" stroke-width="1.5"/>
<path d="M136 434h52" stroke="{SEC}" stroke-opacity="0.28" stroke-width="3" stroke-linecap="round"/>

<!-- the arm, down across the lane -->
<rect x="196" y="336" width="470" height="20" rx="10" fill="url(#teal)"/>
<g fill="{BG}" fill-opacity="0.55">
  <rect x="272" y="336" width="38" height="20"/>
  <rect x="376" y="336" width="38" height="20"/>
  <rect x="480" y="336" width="38" height="20"/>
  <rect x="584" y="336" width="38" height="20"/>
</g>
<!-- arm rest post on the far side -->
<rect x="656" y="356" width="18" height="106" rx="9" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>

<!-- RFID reader post on the approach -->
<rect x="40" y="352" width="46" height="110" rx="9" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.32" stroke-width="2"/>
<rect x="52" y="368" width="22" height="28" rx="5" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
<path d="M92 364a22 22 0 0 1 0 32M104 354a34 34 0 0 1 0 52" fill="none" stroke="{SEC}" stroke-opacity="0.4" stroke-width="2.4" stroke-linecap="round"/>

<!-- bollards guarding the edge -->
<g fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.26" stroke-width="2">
  <rect x="712" y="382" width="22" height="80" rx="11"/>
  <rect x="754" y="382" width="22" height="80" rx="11"/>
</g>

{floor(462)}
<g stroke="{SEC}" stroke-opacity="0.2" stroke-width="4" stroke-linecap="round">
  <path d="M226 502h70M336 502h70M446 502h70M556 502h70"/>
</g>
{indicator(60, 548)}
'''

# ---------------------------------------------------------------- gates
IMAGES["porta-automatike"] = f'''
<!-- pillars -->
<rect x="60" y="150" width="72" height="320" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
<rect x="668" y="150" width="72" height="320" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
<path d="M60 150h72M668 150h72" stroke="{PRI}" stroke-opacity="0.5" stroke-width="3"/>

<!-- intercom on the left pillar -->
<rect x="76" y="212" width="40" height="66" rx="7" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
<circle cx="96" cy="232" r="6" fill="{PRI}"/>
<path d="M84 252h24M84 264h16" stroke="{SEC}" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>

<!-- rail -->
<line x1="132" y1="466" x2="668" y2="466" stroke="{PRI}" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>

<!-- sliding gate leaf, partly open -->
<g>
  <rect x="170" y="212" width="392" height="254" rx="4" fill="{SURF}" fill-opacity="0.4" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2.5"/>
  <path d="M170 244h392M170 434h392" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
  <g stroke="{SEC}" stroke-opacity="0.22" stroke-width="3">
    <path d="M206 244v190M246 244v190M286 244v190M326 244v190M366 244v190M406 244v190M446 244v190M486 244v190M526 244v190"/>
  </g>
  <rect x="170" y="212" width="392" height="12" rx="4" fill="url(#teal)" fill-opacity="0.6"/>
</g>

<!-- motor unit -->
<rect x="574" y="392" width="82" height="74" rx="8" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2"/>
<circle cx="615" cy="424" r="15" fill="none" stroke="{PRI}" stroke-opacity="0.6" stroke-width="2.5"/>
<circle cx="615" cy="424" r="5" fill="{PRI}"/>
<path d="M592 450h46" stroke="{SEC}" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round"/>

<!-- safety photocell beam across the opening -->
<rect x="140" y="330" width="16" height="30" rx="4" fill="{SURF2}" stroke="{PRI}" stroke-opacity="0.5"/>
<rect x="644" y="330" width="16" height="30" rx="4" fill="{SURF2}" stroke="{PRI}" stroke-opacity="0.5"/>
<path d="M156 345h488" stroke="{SEC}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="8 9"/>

{floor(466)}
{indicator(96, 522)}
'''

# ------------------------------------------------------------ turnstile
IMAGES["turnstile"] = f'''
<!-- lobby backdrop -->
<rect x="0" y="0" width="800" height="290" fill="{SURF}" fill-opacity="0.45"/>
<g stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.4">
  <path d="M0 290h800M140 0v290M400 0v290M660 0v290"/>
</g>
<rect x="296" y="70" width="208" height="120" rx="6" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.18"/>
<rect x="330" y="106" width="140" height="9" rx="4" fill="{SEC}" fill-opacity="0.2"/>
<rect x="330" y="130" width="92" height="9" rx="4" fill="{SEC}" fill-opacity="0.13"/>

<!-- three pedestals, two lanes between them -->
<g>
  <rect x="86" y="286" width="120" height="184" rx="20" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2.5"/>
  <rect x="340" y="286" width="120" height="184" rx="20" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2.5"/>
  <rect x="594" y="286" width="120" height="184" rx="20" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2.5"/>
</g>

<!-- reader plates -->
<g>
  <rect x="112" y="306" width="68" height="30" rx="6" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
  <rect x="366" y="306" width="68" height="30" rx="6" fill="{BG}" stroke="{PRI}" stroke-opacity="0.5"/>
  <rect x="620" y="306" width="68" height="30" rx="6" fill="{BG}" stroke="{SEC}" stroke-opacity="0.3"/>
  <path d="M130 321h30l-8 -7m8 7l-8 7" fill="none" stroke="{PRI}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M384 321h30l-8 -7m8 7l-8 7" fill="none" stroke="{PRI}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M638 321h30l-8 -7m8 7l-8 7" fill="none" stroke="{SEC}" stroke-opacity="0.35" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
</g>

<!-- LANE 1 — cleared: flaps retracted into the pedestals, floor light on -->
<rect x="196" y="352" width="14" height="106" rx="5" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.3" stroke-width="1.5"/>
<rect x="336" y="352" width="14" height="106" rx="5" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.3" stroke-width="1.5"/>
<rect x="206" y="462" width="134" height="8" rx="4" fill="url(#teal)"/>
<rect x="206" y="286" width="134" height="6" rx="3" fill="{PRI}" fill-opacity="0.35"/>

<!-- LANE 2 — closed: two glass leaves meeting mid-lane -->
<g>
  <rect x="464" y="336" width="62" height="126" rx="5" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.45" stroke-width="2"/>
  <rect x="530" y="336" width="62" height="126" rx="5" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.45" stroke-width="2"/>
  <path d="M486 358v82M562 358v82" stroke="{SEC}" stroke-opacity="0.14" stroke-width="1.5"/>
</g>
<rect x="464" y="462" width="128" height="8" rx="4" fill="{SEC}" fill-opacity="0.2"/>

<!-- status strips along the pedestal tops -->
<rect x="100" y="348" width="92" height="7" rx="3.5" fill="{PRI}"/>
<rect x="354" y="348" width="92" height="7" rx="3.5" fill="{PRI}"/>
<rect x="608" y="348" width="92" height="7" rx="3.5" fill="{SEC}" fill-opacity="0.28"/>

{floor()}
{indicator(102, 512)}
{indicator(608, 512, on=False)}
'''

# ------------------------------------------------------------- intercom
IMAGES["interfon"] = f'''
<rect x="0" y="0" width="430" height="600" fill="{SURF}" fill-opacity="0.5"/>
<g stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.4">
  <path d="M0 120h430M0 380h430M215 0v600"/>
</g>

<!-- entrance door to the right -->
<rect x="470" y="70" width="300" height="470" rx="5" fill="url(#glass)" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
<path d="M470 70v470" stroke="{PRI}" stroke-opacity="0.45" stroke-width="3"/>
<path d="M540 130v350M600 130v350" stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.5"/>
<rect x="500" y="290" width="12" height="90" rx="6" fill="{PRI}" fill-opacity="0.7"/>

<!-- video intercom panel -->
<rect x="120" y="150" width="196" height="300" rx="20" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.36" stroke-width="2.5"/>
<rect x="142" y="174" width="152" height="112" rx="10" fill="{BG}" stroke="{PRI}" stroke-opacity="0.4"/>
<!-- a caller framed on the screen -->
<circle cx="218" cy="216" r="17" fill="none" stroke="{SEC}" stroke-opacity="0.5" stroke-width="2"/>
<path d="M190 268v-14a28 28 0 0 1 56 0v14" fill="none" stroke="{SEC}" stroke-opacity="0.5" stroke-width="2"/>
<circle cx="160" cy="192" r="4" fill="{PRI}"/>

<!-- camera lens + speaker + call buttons -->
<circle cx="218" cy="316" r="15" fill="{BG}" stroke="{SEC}" stroke-opacity="0.45" stroke-width="2"/>
<circle cx="218" cy="316" r="6" fill="{PRI}" fill-opacity="0.8"/>
<g fill="{SEC}" fill-opacity="0.22">
  <rect x="150" y="352" width="60" height="20" rx="5"/>
  <rect x="226" y="352" width="60" height="20" rx="5"/>
  <rect x="150" y="384" width="60" height="20" rx="5"/>
  <rect x="226" y="384" width="60" height="20" rx="5"/>
</g>
<rect x="150" y="418" width="136" height="16" rx="8" fill="url(#teal)" fill-opacity="0.7"/>

<!-- release signal running to the door -->
<path d="M316 300h60a14 14 0 0 1 14 14v40a14 14 0 0 0 14 14h66" fill="none" stroke="{PRI}" stroke-opacity="0.4" stroke-width="2" stroke-dasharray="6 7"/>

{floor(540)}
{indicator(120, 566)}
'''

# -------------------------------------------------------------- visitors
IMAGES["vizitore"] = f'''
<rect x="0" y="0" width="800" height="250" fill="{SURF}" fill-opacity="0.45"/>
<g stroke="{SEC}" stroke-opacity="0.1" stroke-width="1.4">
  <path d="M0 250h800M180 0v250M620 0v250"/>
</g>

<!-- reception desk -->
<path d="M96 470V330h420v140z" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
<path d="M96 366h420" stroke="{SEC}" stroke-opacity="0.2" stroke-width="2"/>
<rect x="120" y="392" width="150" height="8" rx="4" fill="{SEC}" fill-opacity="0.15"/>
<rect x="120" y="414" width="96" height="8" rx="4" fill="{SEC}" fill-opacity="0.15"/>

<!-- desk terminal approving the pass -->
<g>
  <rect x="330" y="238" width="150" height="96" rx="8" fill="{BG}" stroke="{SEC}" stroke-opacity="0.35" stroke-width="2"/>
  <path d="M348 262h114M348 280h74M348 298h96" stroke="{SEC}" stroke-opacity="0.28" stroke-width="4" stroke-linecap="round"/>
  <circle cx="462" cy="252" r="5" fill="{PRI}"/>
</g>

<!-- visitor pass on a phone: a QR made of blocks -->
<g transform="translate(566 214)">
  <rect x="0" y="0" width="168" height="256" rx="22" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.4" stroke-width="2.5"/>
  <rect x="16" y="30" width="136" height="196" rx="10" fill="{BG}" stroke="{PRI}" stroke-opacity="0.35"/>
  <g fill="url(#teal)">
    <rect x="34" y="52" width="34" height="34" rx="4"/>
    <rect x="100" y="52" width="34" height="34" rx="4"/>
    <rect x="34" y="118" width="34" height="34" rx="4"/>
    <rect x="78" y="96" width="16" height="16"/>
    <rect x="100" y="118" width="16" height="16"/>
    <rect x="122" y="140" width="16" height="16"/>
    <rect x="78" y="140" width="16" height="16"/>
    <rect x="100" y="162" width="34" height="16"/>
    <rect x="34" y="170" width="16" height="16"/>
    <rect x="56" y="192" width="16" height="16"/>
  </g>
  <rect x="44" y="10" width="80" height="6" rx="3" fill="{SEC}" fill-opacity="0.25"/>
</g>

<!-- turnstile lane behind, holding for the pass -->
<rect x="96" y="180" width="60" height="150" rx="14" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.24" stroke-width="2" opacity="0.7"/>
<rect x="110" y="198" width="32" height="18" rx="4" fill="{BG}" stroke="{PRI}" stroke-opacity="0.4" opacity="0.8"/>

{floor()}
{indicator(112, 512)}
'''

# ----------------------------------------------------------- maintenance
IMAGES["mirembajtje"] = f'''
<g stroke="{SEC}" stroke-opacity="0.09" stroke-width="1.4">
  <path d="M0 110h800M0 500h800"/>
</g>

<!-- opened control cabinet -->
<rect x="130" y="90" width="470" height="420" rx="12" fill="{SURF}" fill-opacity="0.7" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2.5"/>
<rect x="600" y="110" width="86" height="380" rx="8" fill="{SURF2}" fill-opacity="0.7" stroke="{SEC}" stroke-opacity="0.22" stroke-width="2"/>
<circle cx="614" cy="300" r="5" fill="{SEC}" fill-opacity="0.4"/>

<!-- DIN rail with controllers -->
<rect x="160" y="140" width="410" height="12" rx="4" fill="{SEC}" fill-opacity="0.16"/>
<g>
  <rect x="170" y="152" width="88" height="96" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
  <rect x="270" y="152" width="88" height="96" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
  <rect x="370" y="152" width="88" height="96" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
  <rect x="470" y="152" width="88" height="96" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.34" stroke-width="2"/>
</g>
<g fill="{PRI}">
  <circle cx="188" cy="172" r="5"/><circle cx="288" cy="172" r="5"/><circle cx="388" cy="172" r="5"/>
</g>
<circle cx="488" cy="172" r="5" fill="{SEC}" fill-opacity="0.35"/>
<g stroke="{SEC}" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round">
  <path d="M186 226h56M286 226h56M386 226h56M486 226h56"/>
</g>

<!-- terminal blocks -->
<rect x="170" y="288" width="388" height="40" rx="6" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.26"/>
<g stroke="{SEC}" stroke-opacity="0.3" stroke-width="2">
  <path d="M196 288v40M228 288v40M260 288v40M292 288v40M324 288v40M356 288v40M388 288v40M420 288v40M452 288v40M484 288v40M516 288v40"/>
</g>

<!-- organised looms leaving the cabinet -->
<g fill="none" stroke="url(#teal)" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round">
  <path d="M196 328v46q0 22 22 22h300"/>
  <path d="M260 328v70q0 22 22 22h236"/>
  <path d="M324 328v94q0 22 22 22h172"/>
</g>
<g fill="none" stroke="{SEC}" stroke-opacity="0.25" stroke-width="3" stroke-linecap="round">
  <path d="M228 328v58q0 22 22 22h268"/>
  <path d="M292 328v82q0 22 22 22h204"/>
</g>
<rect x="516" y="376" width="14" height="96" rx="7" fill="{SEC}" fill-opacity="0.18"/>

<!-- meter on the bench -->
<rect x="640" y="400" width="118" height="90" rx="10" fill="{SURF2}" stroke="{SEC}" stroke-opacity="0.3" stroke-width="2"/>
<rect x="656" y="416" width="86" height="34" rx="5" fill="{BG}" stroke="{PRI}" stroke-opacity="0.4"/>
<path d="M666 434h30" stroke="{PRI}" stroke-width="3" stroke-linecap="round"/>
<g fill="{SEC}" fill-opacity="0.22">
  <rect x="656" y="460" width="24" height="16" rx="3"/>
  <rect x="688" y="460" width="24" height="16" rx="3"/>
  <rect x="720" y="460" width="22" height="16" rx="3"/>
</g>

{floor(510)}
{indicator(150, 552)}
'''


def main():
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "images")
    os.makedirs(out, exist_ok=True)
    for name, body in IMAGES.items():
        path = os.path.join(out, name + ".svg")
        with open(path, "w", encoding="utf-8") as handle:
            handle.write(HEAD + body + FOOT)
        print("wrote", path)


if __name__ == "__main__":
    main()
