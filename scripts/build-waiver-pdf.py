"""Vyrobí PDF vyhlásení na tlač z WAIVERS v data.js.
Použitie: node --input-type=module -e "import('./data.js').then(m=>console.log(JSON.stringify(m.WAIVERS)))" > /tmp/waivers.json
          python3 scripts/build-waiver-pdf.py /tmp/waivers.json"""
import json, re, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle

F = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('Sans', F + 'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('Sans-Bold', F + 'DejaVuSans-Bold.ttf'))
pdfmetrics.registerFontFamily('Sans', normal='Sans', bold='Sans-Bold')
BLUE = HexColor('#1f6fc5'); INK = HexColor('#1a1a1a')
W, H = A4; M = 22 * mm

body = ParagraphStyle('b', fontName='Sans', fontSize=10.5, leading=15, alignment=TA_JUSTIFY, textColor=INK, spaceAfter=10)
title = ParagraphStyle('t', parent=body, fontName='Sans-Bold', fontSize=14, leading=18, textColor=BLUE, spaceAfter=14, alignment=0)
caps = ParagraphStyle('c', parent=body, textColor=BLUE, fontSize=10.5, leading=15)
head = ParagraphStyle('h', parent=body, fontName='Sans-Bold', spaceBefore=6, spaceAfter=6)

def md(s):
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)

def fields(names):
    rows = [[n + ':', ''] for n in names]
    t = Table(rows, colWidths=[80 * mm, W - 2 * M - 80 * mm], rowHeights=9 * mm)
    t.setStyle(TableStyle([('FONT', (0, 0), (-1, -1), 'Sans', 10.5), ('TEXTCOLOR', (0, 0), (-1, -1), INK),
        ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'), ('LINEBELOW', (1, 0), (1, -1), .6, INK), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
    return t

def sign():
    t = Table([['Dátum:', '', '', 'Podpis:', '']], colWidths=[16 * mm, 55 * mm, 12 * mm, 18 * mm, W - 2 * M - 101 * mm], rowHeights=12 * mm)
    t.setStyle(TableStyle([('FONT', (0, 0), (-1, -1), 'Sans', 10.5), ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
        ('LINEBELOW', (1, 0), (1, 0), .6, INK), ('LINEBELOW', (4, 0), (4, 0), .6, INK), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
    return t

def build(w, out, guardian):
    def deco(c, doc):
        c.saveState()
        c.setFillColor(BLUE); c.setFont('Sans-Bold', 20); c.drawString(M, H - 24 * mm, 'HANGAIR')
        c.setFillColor(INK); c.setFont('Sans', 8.5); c.drawRightString(W - M, H - 23 * mm, 'Prepis tlačiva, verzia pre ' + ('zákonného zástupcu' if guardian else 'dospelého'))
        c.setFillColor(BLUE); c.rect(0, 0, W, 22 * mm, stroke=0, fill=1)
        c.setFillColor(white); c.setFont('Sans', 8.5)
        for i, line in enumerate(['Hangair s.r.o., Pri starom letisku 3b, Vajnory, 831 07 Bratislava, IČO: 50788221',
                                  'Tel.: +421 903 408 371  ·  E-mail: info@hangair.sk  ·  Web: www.hangair.sk']):
            c.drawString(M, 13 * mm - i * 5 * mm, line)
        c.drawRightString(W - M, 8 * mm, f'{doc.page}/2')
        c.restoreState()
    doc = BaseDocTemplate(out, pagesize=A4, title=w['title'] + (' (zákonný zástupca)' if guardian else ' (dospelý)'), author=w['owner'])
    doc.addPageTemplates([PageTemplate(frames=[Frame(M, 28 * mm, W - 2 * M, H - 64 * mm, id='f')], onPage=deco)])
    s = [Paragraph(w['title'].upper(), title)] + [Paragraph(md(p), body) for p in w['text']] + [PageBreak()]
    s += [Paragraph(md(w['privacy']), body), Spacer(1, 4), Paragraph(md(w['declaration']), caps), Spacer(1, 8)]
    if guardian:
        L = '_' * 46
        s += [Paragraph('Údaje zákonného zástupcu:', head),
              Paragraph(f'Ja, dolupodpísaný {L},', ParagraphStyle('l', parent=body, alignment=0, leading=20)),
              Paragraph(f'trvale bytom {L}{"_" * 6},', ParagraphStyle('l2', parent=body, alignment=0, leading=20)),
              Paragraph(f'čestne prehlasujem, že ako zákonný zástupca mladistvého {"_" * 30} som si vedomý/á možného zdravotného rizika a beriem na vedomie všetky možné okolnosti súvisiace s účasťou uvedeného mladistvého na športovaní v rámci Areálu. Oboznámil/a som sa s textom vyhlásenia uvedeným vyššie a týmto podpisom dávam súhlas, aby sa mladistvý tejto aktivity mohol zúčastniť. Možné riziko zranenia beriem na svoju zodpovednosť.', ParagraphStyle('l3', parent=body, alignment=0, leading=19)),
              Paragraph('Údaje mladistvého:', head)]
    s += [fields(w['fields']), Spacer(1, 14), sign()]
    doc.build(s)

W_ = json.load(open(sys.argv[1]))
for key, w in W_.items():
    build(w, w['pdf']['adult'], False)
    build(w, w['pdf']['guardian'], True)
    print('ok', key)
