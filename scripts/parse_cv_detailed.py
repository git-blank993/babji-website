import re
import json


def parse_cv_text(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()

    data = {
        "projects": [],
        "publications": [],
        "research_areas": [],
        "people": [],
        "courses": [],
        "patents": [],
        "awards": [],
    }

    # helper to clean whitespace
    def clean(s):
        if not s:
            return None
        return re.sub(r"\s+", " ", s).strip()

    # --- 1. PROJECTS ---
    # Look for "Sponsored & Consultancy Projects" table-like structure
    # This is tricky in text. We'll look for lines starting with numbers followed by PI/Co-PI
    # Pattern: Digit. -> PI: Title -> Funding Agency -> Amount -> Duration

    # We will use a state machine approach for sections
    lines = text.split("\n")
    current_section = None

    # Buffers for multi-line items
    item_buffer = {}

    for i, line in enumerate(lines):
        line = line.strip()
        if not line:
            continue

        # Detect Section Headers (heuristics based on CV format)
        if "Sponsored & Consultancy Projects" in line:
            current_section = "projects"
            continue
        elif "Graduate Theses Supervision" in line:
            current_section = "people"
            continue
        elif "Journal Publication" in line and "Selected" not in line:
            current_section = "publications"
            continue
        elif "Patents" in line and len(line) < 20:  # Short header
            current_section = "patents"
            continue
        elif "Teaching Highlights" in line:
            current_section = "courses"
            continue
        elif "Awards and Honors" in line:
            current_section = "awards"
            continue
        elif "Research Interests" in line:
            current_section = "research_areas"
            continue

        # Parse based on section
        if current_section == "projects":
            # Heuristic: Start of project often has "PI:" or "Co-PI:" or is numbered
            if "PI:" in line or "Co-PI:" in line:
                role_match = re.search(r"(PI|Co-PI):\s*(.*)", line)
                if role_match:
                    # Look ahead/behind for title?
                    # In text file, the title often flows.
                    # We will just grab this line and maybe the next if it doesn't look like a metadata line (Funding Agency etc)
                    title_candidate = role_match.group(2)

                    # Simple lookahead for next line if it exists and looks like continuation
                    if i + 1 < len(lines):
                        next_line = lines[i + 1].strip()
                        # If next line doesn't start with known keys/numbers
                        if next_line and not any(
                            k in next_line
                            for k in [
                                "Funding",
                                "Agency",
                                "Amount",
                                "Duration",
                                "PI:",
                                "Co-PI:",
                            ]
                        ):
                            title_candidate += " " + next_line

                    data["projects"].append(
                        {
                            "title": clean(title_candidate),
                            "role": role_match.group(1),
                            "raw_line": line,
                        }
                    )

        elif current_section == "people":
            # Heuristic: <Number>. <Name> <Role>
            # 395: 1. V. Thasnimol
            # 397: PhD,
            if re.match(r"^\d+\.\s+", line):
                name = re.sub(r"^\d+\.\s+", "", line)
                # Expect role on next lines usually
                role = "Student"  # Default
                if i + 1 < len(lines) and "PhD" in lines[i + 1]:
                    role = "PhD"
                elif i + 1 < len(lines) and "M.Tech" in lines[i + 1]:
                    role = "M.Tech"

                data["people"].append({"name": clean(name), "role": role})

        elif current_section == "publications":
            # Format: Number. Authors (Year). Title.
            # We want to capture the full citation which might span lines.
            if re.match(r"^\d+\.\s+", line):
                # Start of new pub
                full_citation = line
                # Look ahead for more lines until next number or empty line
                j = i + 1
                while j < len(lines):
                    nl = lines[j].strip()
                    if (
                        not nl
                        or re.match(r"^\d+\.\s+", nl)
                        or "Books" in nl
                        or "Book Chapters" in nl
                    ):
                        break
                    full_citation += " " + nl
                    j += 1

                # Now parse full_citation
                match = re.search(r"^\d+\.\s+(.*?)\((\d{4})\)\.?\s+(.*)", full_citation)
                if match:
                    data["publications"].append(
                        {
                            "authors": clean(match.group(1)),
                            "year": match.group(2),
                            "raw_rest": clean(match.group(3)),
                        }
                    )
                else:
                    data["publications"].append({"raw": clean(full_citation)})

        elif current_section == "patents":
            if re.match(r"^\d+\.\s+", line):
                # Capture full text similar to publications
                full_pat = line
                j = i + 1
                while j < len(lines):
                    nl = lines[j].strip()
                    if (
                        not nl
                        or re.match(r"^\d+\.\s+", nl)
                        or "Journal Publication" in nl
                    ):
                        break
                    full_pat += " " + nl
                    j += 1
                data["patents"].append({"citation": clean(full_pat)})

        elif current_section == "awards":
            if line.startswith("•"):
                data["awards"].append({"title": clean(line.strip("• "))})

        elif current_section == "research_areas":
            if line.startswith("•"):
                data["research_areas"].append({"title": clean(line.strip("• "))})

    return data


def main():
    # Process both files
    cv_data = parse_cv_text("documents/cv_new.txt")

    # We can also look at academic profile for more details (Teaching)
    # But let's verify what we got first.

    # Create Staging Markdown
    with open("cv_data_staging.md", "w", encoding="utf-8") as f:
        f.write("# CV Data Staging Area\n\n")
        f.write(
            "> Please review the extracted data below. This will be used to populate the website.\n\n"
        )

        f.write("## Patents\n")
        f.write("| Raw Citation |\n|---|\n")
        for p in cv_data["patents"]:
            f.write(f"| {p.get('citation')} |\n")
        f.write("\n")

        f.write("## Awards\n")
        seen_awards = set()
        for a in cv_data["awards"]:
            title = a.get("title")
            # Filter None, empty, or "None" strings if they sneaked in
            if (
                title
                and title != "None"
                and len(title) > 2
                and title not in seen_awards
            ):
                f.write(f"- {title}\n")
                seen_awards.add(title)
        f.write("\n")

        f.write("## Publications (Sample)\n")
        for pub in cv_data["publications"][:10]:  # Validating first 10
            if "raw" in pub:
                f.write(f"- {pub['raw']}\n")
            else:
                f.write(f"- **{pub['year']}**: {pub['authors']}, {pub['raw_rest']}\n")
        f.write("\n")

        f.write("## Projects (Sample)\n")
        for proj in cv_data["projects"]:
            f.write(f"- **{proj['role']}**: {proj['title']}\n")


if __name__ == "__main__":
    main()
