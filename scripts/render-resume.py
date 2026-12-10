"""Render the portfolio's English résumé with ReportLab 4.4.9."""

import io
import json
import os
import sys
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate


INK = colors.HexColor("#172235")
ACCENT = colors.HexColor("#174C76")
RULE = colors.HexColor("#BBCBD8")
BODY = ParagraphStyle("Body", fontName="LiberationSans", fontSize=11, leading=14,
                      textColor=INK, spaceAfter=7)
NAME = ParagraphStyle("Name", parent=BODY, fontName="LiberationSans-Bold",
                      fontSize=29, leading=33, spaceAfter=4)
ROLE = ParagraphStyle("Role", parent=BODY, fontName="LiberationSans-Bold",
                      fontSize=15, leading=19, textColor=ACCENT, spaceAfter=8)
SECTION = ParagraphStyle("Section", parent=BODY, fontName="LiberationSans-Bold",
                         fontSize=13, leading=17, textColor=ACCENT,
                         spaceBefore=8, spaceAfter=5, keepWithNext=True)
PHASE = ParagraphStyle("Phase", parent=BODY, fontName="LiberationSans-Bold",
                       spaceAfter=2, keepWithNext=True)
LINKS = ParagraphStyle("Links", parent=BODY, fontSize=10, leading=14,
                       spaceAfter=9)


def links(items):
    return "  |  ".join(
        f'<a href={quoteattr(item["url"])} color="#174C76">'
        f'<u>{escape(item["label"])}</u></a>'
        for item in items
    )


class ResumeCanvas(Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **{**kwargs, "invariant": True, "lang": "en"})

    def showPage(self):
        if self.getPageNumber() != 1:
            raise ValueError("The résumé does not fit on one US Letter page.")
        super().showPage()


def render(data, destination):
    font_dir = Path(os.environ.get(
        "RESUME_FONT_DIR", "/usr/share/fonts/truetype/liberation"
    ))
    for style, name in [("Regular", "LiberationSans"), ("Bold", "LiberationSans-Bold")]:
        pdfmetrics.registerFont(TTFont(name, font_dir / f"LiberationSans-{style}.ttf"))

    flow = [
        Paragraph(escape(data["name"]), NAME),
        Paragraph(escape(data["role"]), ROLE),
        Paragraph(escape(data["location"]), LINKS),
        Paragraph(links(data["contact"]), LINKS),
        HRFlowable(width="100%", thickness=0.75, color=RULE, spaceAfter=10),
        Paragraph(escape(data["profile"]), BODY),
        Paragraph("Professional experience", SECTION),
    ]
    for phase in data["career"]:
        period = phase["period"].replace("–", "-")
        flow.extend([
            Paragraph(escape(f'{phase["title"]} | {period}'), PHASE),
            Paragraph(escape(phase["summary"]), BODY),
            Paragraph(links(phase["cases"]), LINKS),
        ])

    flow.append(Paragraph("Selected outcomes", SECTION))
    flow.extend(Paragraph(escape(outcome), BODY) for outcome in data["outcomes"])
    flow.extend([
        Paragraph("Technical skills", SECTION),
        Paragraph(escape(data["skills"]), BODY),
    ])

    output = io.BytesIO()
    doc = SimpleDocTemplate(
        output, pagesize=letter, rightMargin=44, leftMargin=44,
        topMargin=37, bottomMargin=34, title=f'{data["name"]} - Résumé',
        author=data["name"], subject=data["role"], creator="Portfolio résumé",
    )
    doc.build(flow, canvasmaker=ResumeCanvas)
    destination.write_bytes(output.getvalue())


if __name__ == "__main__":
    render(json.load(sys.stdin), Path(sys.argv[1]))
