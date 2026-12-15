"""Build the downloadable resume from docs/resume.json. Requires reportlab."""
import json
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Flowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "docs/resume.json").read_text(encoding="utf-8"))
DESTINATION = ROOT / "public/kalyantar.pdf"
WIDTH = letter[0] - 68
INK = colors.HexColor("#202226")
LINK = "#244b70"

styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=24, alignment=TA_CENTER, textColor=INK),
    "contacts": ParagraphStyle("contacts", fontName="Helvetica", fontSize=9, leading=12, alignment=TA_CENTER),
    "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=10, leading=13, spaceBefore=7, spaceAfter=3, textColor=INK),
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=INK),
    "repo": ParagraphStyle("repo", fontName="Helvetica", fontSize=8.5, leading=12, alignment=TA_RIGHT),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.1, leading=11.5, textColor=INK),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9.1, leading=11.5, leftIndent=9, firstLineIndent=0, bulletIndent=0, spaceAfter=2.4, textColor=INK),
    "skill": ParagraphStyle("skill", fontName="Helvetica", fontSize=8.9, leading=11.4, textColor=INK),
}


def link(label, url):
    return f'<link href="{escape(url, {chr(34): "&quot;"})}" color="{LINK}">{escape(label)}</link>'


class Rule(Flowable):
    def __init__(self):
        super().__init__()
        self.width, self.height = WIDTH, 4

    def draw(self):
        self.canv.setStrokeColor(colors.HexColor("#c9cbd0"))
        self.canv.setLineWidth(.5)
        self.canv.line(0, 3, self.width, 3)


def section(title):
    return [Paragraph(title, styles["section"]), Rule()]


story = [Paragraph(escape(DATA["name"]), styles["name"]), Spacer(1, 3)]
contacts = [link(DATA["email"], "mailto:" + DATA["email"]), link("LinkedIn", DATA["linkedin"]), link("Portfolio", DATA["portfolio"]), link("GitHub", DATA["github"])]
story += [Paragraph(" &nbsp;|&nbsp; ".join(contacts), styles["contacts"])]
story += section("ABOUT") + [Paragraph(escape(DATA["about"]), styles["body"])]
story += section("PROJECTS")

for project in DATA["projects"]:
    title = escape(project["title"])
    if project.get("status"):
        title += f' <font name="Helvetica-Oblique" size="8.5">({escape(project["status"])})</font>'
    destinations = ([link("Live", project["live"])] if project.get("live") else []) + [link("GitHub (private)" if project.get("source_private") else "GitHub", project["github"])]
    link_width = 120 if project.get("live") else 42
    heading = Table([[Paragraph(title, styles["title"]), Paragraph(" | ".join(destinations), styles["repo"])]], colWidths=[WIDTH - link_width, link_width])
    heading.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 3), ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    bullets = [Paragraph(escape(text), styles["bullet"], bulletText="-") for text in project["bullets"]]
    story += [KeepTogether([heading, *bullets]), Spacer(1, 3)]

story += section("EDUCATION")
education = DATA["education"]
edu = Table([
    [Paragraph(f'<b>{escape(education["institution"])}</b>', styles["body"]), Paragraph(escape(education["dates"]), styles["repo"])],
    [Paragraph(f'<i>{escape(education["degree"])}</i>', styles["body"]), Paragraph(escape(education["location"]), styles["repo"])],
], colWidths=[WIDTH - 160, 160])
edu.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
story.append(edu)
story += section("SKILLS")
for label, items in DATA["skills"]:
    story.append(Paragraph(f"<b>{escape(label)}:</b> {escape(items)}", styles["skill"]))

document = SimpleDocTemplate(str(DESTINATION), pagesize=letter, leftMargin=34, rightMargin=34, topMargin=25, bottomMargin=24, title="Kalyan Kumar Reddy Challa - Resume", author=DATA["name"], subject="Backend systems, applied AI, developer tools and local-first applications")
document.build(story)
print(DESTINATION)
