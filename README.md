<div align="center">
  <img src="assets/logo.png" alt="BUDH India logo" width="180">

# BUDH India

### India's Free Educational Search Engine

Discover NCERT textbooks, scholarships, previous-year question papers,
Olympiads, courses, and other learning resources — all in one place.

[Visit Website](https://budh-india.netlify.app/) ·
[Report a Problem](https://github.com/BUDH-india/BUDH/issues) ·
[Contribute](pages/contribute.html)

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)

</div>

## About BUDH

**BUDH India** is a free, student-focused educational search engine built to help
learners find reliable study resources quickly.

Instead of visiting dozens of websites, students can search BUDH for:

- NCERT textbooks in multiple languages
- School and college textbooks
- Scholarships
- Previous-year question papers
- Olympiad resources
- Free courses and learning tools
- Educational updates

> **Our mission:** Make quality educational resources accessible to every student.

---

## Features

- **Fast local search** with weighted title, subject, class, board, language,
  provider, tag, and description matching
- **Multilingual NCERT support** for edition selection
- **Open Library fallback** when a query has no matching local result
- **Structured educational data** stored as JSON
- **Automated NCERT catalogue extraction**
- **URL auditing and maintenance scripts**
- **Responsive, lightweight interface**
- **No framework or build step required**

---

## Search Example

Try searching for:

```text
NCERT Class 10 Science
NCERT Mathematics Hindi
Joyful Mathematics
Class 12 Physics
English textbooks
```

BUDH automatically normalizes common abbreviations and terms:

| Input | Normalized |
|---|---|
| `phy` | `physics` |
| `maths` | `mathematics` |
| `chem` | `chemistry` |
| `10th` | `10` |

---

## How It Works

1. `index.html` provides the search interface.
2. `js/app.js` loads the local JSON datasets.
3. `js/app.js` creates an in-browser search index.
4. Search terms are normalized and scored.
5. Matching local resources are grouped and displayed.
6. Open Library is used only when local data produces no results.
7. Python utilities retrieve and validate NCERT textbook information.

```text
index.html
    │
    ├── js/app.js
    │     ├── Loads data/*.json
    │     ├── Normalizes search queries
    │     ├── Scores and ranks resources
    │     └── Groups language editions
    │
    └── js/providers/openLibrary.js
          └── External fallback provider
```

---

## Repository Structure

```text
assets/       Logos and favicon
css/          Website styling
data/         Educational resource datasets
js/           Search logic and provider integrations
pages/        About, sources, and contribution pages
providers/    Python-based NCERT catalogue provider
scripts/      Data maintenance and NCERT audit utilities
tests/        Automated Python tests
index.html    Main educational search interface
complaints.html
              Problem-reporting form
sitemap.xml   Search-engine sitemap
```

---

## Running Locally

BUDH is a static website and does not require npm or a framework.

```bash
git clone https://github.com/BUDH-india/BUDH.git
cd BUDH
```

Serve it with Python:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

Python utilities require these packages:

```bash
pip install requests beautifulsoup4
```

---

## Maintaining the NCERT Catalogue

Run the NCERT URL updater in dry-run mode:

```bash
python scripts/update_books.py --dry-run
```

Update verified URLs:

```bash
python scripts/update_books.py
```

Remove records marked dead:

```bash
python scripts/update_books.py --remove-dead
```

The updater creates `data/books.json.backup` before writing changes.

---

## Running Tests

```bash
pytest
```

The current test suite checks command imports and text-command resolution.

---

## Contributing

Contributions are welcome.

You can help by:

- Adding or correcting educational resources
- Reporting broken links
- Improving search quality
- Improving accessibility and responsive design
- Adding tests
- Translating content
- Improving the NCERT data-maintenance tools

Please open an issue before making major changes.

When submitting a change:

1. Fork the repository
2. Create a focused feature branch
3. Test your changes locally
4. Submit a pull request with a clear description

---

## Source Verification

BUDH does not claim ownership of the linked educational material.

Resources are discovered from or linked to their original publishers and providers,
including official NCERT sources. See the [Sources](pages/sources.html) page for
more information.

---

## Live Website

**https://budh-india.netlify.app/**

---

## Creator

Created with care by **Prince Verma**.

> Knowledge belongs to everyone.

## License

No license is currently specified. If you plan to reuse or distribute this project,
please contact the repository owner for permission.
