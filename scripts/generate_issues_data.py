"""
generate_issues_data.py — Genera issues-data.js a partir de HTMLs de HCDN.

Este script NO descarga las paginas automaticamente. Hay que guardarlas
en /tmp/ antes de ejecutar. Archivos necesarios:

  /tmp/hcdn_votaciones_home.html
      Tabla de votaciones recientes de https://votaciones.hcdn.gob.ar/
      (guardar la pagina completa como HTML).

  /tmp/diputados_nomina.html
      Nomina de diputados de https://www.hcdn.gob.ar/diputados/
      (guardar HTML completo, incluye fotos y links a perfiles).

  /tmp/diputados_nomina.csv
      CSV oficial de diputados, descargable desde:
      https://www.diputados.gov.ar/.../generar-lista-diputados.csv

  /tmp/topic_vote_{ID}.html (uno por cada votacion matcheada)
      Detalle de cada votacion nominal, desde:
      https://votaciones.hcdn.gob.ar/votacion/{ID}

Uso:
    python3 scripts/generate_issues_data.py

Salida:
    issues-data.js (modulo ES6 con export const issueTopics = [...])
"""

import csv
import html
import json
import re
import unicodedata
from datetime import datetime
from pathlib import Path


ROOT = Path("/home/gaston/argen-monitor-prototype")
TMP = Path("/tmp")

HOME_HTML = TMP / "hcdn_votaciones_home.html"
ROSTER_HTML = TMP / "diputados_nomina.html"
ROSTER_CSV = TMP / "diputados_nomina.csv"
OUTPUT = ROOT / "issues-data.js"

# Cada tema tiene un id, label visible, y un regex que matchea contra
# el titulo de las votaciones de HCDN para asociar votos a temas.
TOPICS = [
    {"id": "modernizacion_laboral", "label": "Modernización laboral", "keywords": r"modernizaci[oó]n laboral"},
    {"id": "mercosur_ue", "label": "Acuerdo Mercosur-UE", "keywords": r"mercosur\s*-\s*uni[oó]n europea"},
    {"id": "penal_juvenil", "label": "Régimen penal juvenil", "keywords": r"penal juvenil"},
    {"id": "inocencia_fiscal", "label": "Inocencia fiscal", "keywords": r"inocencia fiscal"},
    {"id": "presupuesto_2026", "label": "Presupuesto 2026", "keywords": r"presupuesto general"},
    {"id": "dnu_facultades", "label": "DNU y facultades delegadas", "keywords": r"ley 26\.122|decreto|dnu|facultades delegadas"},
    {"id": "libra", "label": "Caso $LIBRA", "keywords": r"\$libra|criptomoneda"},
    {"id": "universidades", "label": "Financiamiento universitario", "keywords": r"universitaria|universitario|salario docente"},
    {"id": "jubilaciones", "label": "Jubilaciones y pensiones", "keywords": r"jubil|pensi"},
    {"id": "discapacidad", "label": "Emergencia en discapacidad", "keywords": r"discapacidad"},
    {"id": "pediatrica", "label": "Emergencia pediátrica", "keywords": r"pedi[aá]tr"},
    {"id": "bahia_blanca", "label": "Emergencia Bahía Blanca", "keywords": r"bah[ií]a blanca"},
    {"id": "ficha_limpia", "label": "Ficha limpia", "keywords": r"ficha limpia"},
    {"id": "juicio_ausencia", "label": "Juicio en ausencia", "keywords": r"juicio en ausencia"},
    {"id": "paso", "label": "Suspensión PASO 2025", "keywords": r"paso"},
]

HOME_PATTERN = re.compile(
    r'<tr id="(?P<id>\d+)" class="row-acta"[^>]*>.*?<td[^>]*>\s*(?P<date>\d{2}/\d{2}/\d{4})\s*<br>\s*<span class="text-muted">(?P<time>[^<]+)</span>\s*</td>\s*<td[^>]*>\s*(?P<title>.*?)\s*</td>\s*<td[^>]*>\s*(?P<type>.*?)\s*</td>\s*<td[^>]*>.*?<span class="label [^"]+">(?P<result>[^<]+)</span>',
    re.S,
)
ROSTER_PATTERN = re.compile(
    r'<tr>\s*<td><img src="([^"]*)" /></td>\s*<td>\s*(?:<[^>]+>\s*)*<a href="([^"]+)">\s*([^<]+?)\s*</a>',
    re.S,
)
DETAIL_ROW_PATTERN = re.compile(
    r'data-lightbox="([^"]+)".*?<span class="label [^"]+">([^<]+)</span>',
    re.S,
)

# Mapeo de los labels que usa HCDN a los labels normalizados del tablero.
STATUS_MAP = {
    "AFIRMATIVO": "A favor",
    "NEGATIVO": "En contra",
    "ABSTENCION": "Abstencion",
    "AUSENTE": "Ausente",
}

AGGREGATED_BUCKETS = [
    "A favor",
    "En contra",
    "Mixto",
    "Abstencion",
    "Ausente",
    "No integraba",
    "Sin registro",
]


def normalize(value: str) -> str:
    value = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode("ascii")
    value = value.lower().replace('"', " ")
    value = re.sub(r"[^a-z0-9]+", " ", value)
    return " ".join(value.split())


def load_recent_votes() -> list[dict]:
    text = HOME_HTML.read_text(encoding="utf-8")
    rows = []
    for match in HOME_PATTERN.finditer(text):
        date_value = datetime.strptime(match.group("date"), "%d/%m/%Y")
        if date_value < datetime(2024, 3, 13):
            continue
        title = " ".join(html.unescape(re.sub(r"<.*?>", " ", match.group("title"))).split())
        rows.append(
            {
                "id": match.group("id"),
                "date": match.group("date"),
                "date_iso": date_value.strftime("%Y-%m-%d"),
                "title": title,
                "result": match.group("result").strip(),
            }
        )
    return rows


def build_roster_index() -> tuple[dict, dict]:
    roster_rows = ROSTER_PATTERN.findall(ROSTER_HTML.read_text(encoding="utf-8"))
    roster_csv = list(csv.DictReader(ROSTER_CSV.open(encoding="utf-8-sig", newline="")))
    if len(roster_rows) != 257 or len(roster_csv) != 257:
        raise RuntimeError("La nómina local no tiene 257 diputados.")

    name_to_slug = {}
    mandate_start = {}
    for csv_row, (_, href, display) in zip(roster_csv, roster_rows):
        slug = href.strip("/").split("/")[-1]
        name_to_slug[normalize(display)] = slug
        mandate_start[slug] = datetime.strptime(csv_row["IniciaMandato"], "%d/%m/%Y").strftime("%Y-%m-%d")
    return name_to_slug, mandate_start


def parse_vote_positions(vote_id: str, name_to_slug: dict) -> dict:
    html_text = (TMP / f"topic_vote_{vote_id}.html").read_text(encoding="utf-8", errors="ignore")
    positions = {}
    for match in DETAIL_ROW_PATTERN.finditer(html_text):
        display_name = " ".join(match.group(1).split())
        slug = name_to_slug.get(normalize(display_name))
        if not slug:
            continue
        raw_status = " ".join(match.group(2).split()).upper()
        positions[slug] = STATUS_MAP.get(raw_status, "Sin registro")
    return positions


def aggregate_position(status_counts: dict, relevant_votes: int) -> str:
    """Determina la postura general de un diputado sobre un tema,
    agregando todos sus votos en las votaciones relacionadas.
    Regla: gana la posicion con mas votos (favor vs contra).
    Empate → Mixto. Solo abstenciones → Abstencion. Solo ausencias → Ausente."""
    if relevant_votes == 0:
        return "No integraba"

    positive = status_counts["A favor"]
    negative = status_counts["En contra"]
    abstention = status_counts["Abstencion"]
    absent = status_counts["Ausente"]
    evidence = positive + negative + abstention + absent

    if evidence == 0:
        return "Sin registro"
    if positive > negative:
        return "A favor"
    if negative > positive:
        return "En contra"
    if positive == negative and positive > 0:
        return "Mixto"
    if abstention > 0 and abstention >= absent:
        return "Abstencion"
    if absent > 0:
        return "Ausente"
    return "Sin registro"


def main() -> None:
    rows = load_recent_votes()
    name_to_slug, mandate_start = build_roster_index()
    current_slugs = set(mandate_start)
    issues = []

    for topic in TOPICS:
        matched_votes = [row for row in rows if re.search(topic["keywords"], row["title"], re.I)]
        if not matched_votes:
            continue

        representative = matched_votes[-1]
        latest_vote = matched_votes[0]
        per_vote_positions = {vote["id"]: parse_vote_positions(vote["id"], name_to_slug) for vote in matched_votes}
        final_positions = {}
        aggregate_counts = {bucket: 0 for bucket in AGGREGATED_BUCKETS}
        evidence_by_member = {}

        for slug in current_slugs:
            status_counts = {
                "A favor": 0,
                "En contra": 0,
                "Abstencion": 0,
                "Ausente": 0,
                "Sin registro": 0,
            }
            relevant_votes = 0
            for vote in matched_votes:
                if vote["date_iso"] < mandate_start[slug]:
                    continue
                relevant_votes += 1
                status = per_vote_positions[vote["id"]].get(slug, "Sin registro")
                status_counts[status] = status_counts.get(status, 0) + 1

            aggregate = aggregate_position(status_counts, relevant_votes)
            final_positions[slug] = aggregate
            aggregate_counts[aggregate] += 1
            evidence_by_member[slug] = {
                "relevantVotes": relevant_votes,
                "aFavor": status_counts["A favor"],
                "enContra": status_counts["En contra"],
                "abstencion": status_counts["Abstencion"],
                "ausente": status_counts["Ausente"],
                "sinRegistro": status_counts["Sin registro"],
            }

        issues.append(
            {
                "id": topic["id"],
                "label": topic["label"],
                "representativeDate": representative["date_iso"],
                "representativeTitle": representative["title"],
                "officialUrl": f"https://votaciones.hcdn.gob.ar/votacion/{representative['id']}",
                "latestVoteId": latest_vote["id"],
                "latestVoteDate": latest_vote["date_iso"],
                "latestVoteTitle": latest_vote["title"],
                "result": representative["result"],
                "recentVoteCount": len(matched_votes),
                "counts": aggregate_counts,
                "evidenceByMember": evidence_by_member,
                "sampleVotes": [
                    {
                        "id": vote["id"],
                        "date": vote["date_iso"],
                        "title": vote["title"],
                        "url": f"https://votaciones.hcdn.gob.ar/votacion/{vote['id']}",
                    }
                    for vote in matched_votes[:6]
                ],
                "positions": final_positions,
            }
        )

    OUTPUT.write_text("export const issueTopics = " + json.dumps(issues, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"wrote {OUTPUT} with {len(issues)} issues")


if __name__ == "__main__":
    main()
