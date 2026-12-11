# Resume & Bio-data Website

A clean, responsive, multi-page Resume and Bio-data website built using **HTML5**, **CSS3**, **JavaScript**, and **jQuery** (without any frontend frameworks).

## Folder Structure

```text
Resume_Biodata_Website/
├── index.html          # Home page with introduction, education summary, and interests
├── resume.html         # Resume page with qualifications, skills, projects, certifications
├── biodata.html        # Bio-data page with personal details and declaration
├── contact.html        # Contact page with links and validated message form
├── css/
│   └── style.css       # External stylesheet (navy, white, and light grey theme)
├── js/
│   └── script.js       # External JavaScript & jQuery interactions
├── images/
│   └── profile.jpg     # Profile photograph placeholder
└── README.md           # Project overview and setup instructions
```

## Technologies Used

- **HTML5**: Semantic elements (`header`, `nav`, `main`, `section`, `article`, `table`, `footer`).
- **CSS3**: Responsive Flexbox & Grid layouts, CSS variables, subtle hover transitions, print media rules.
- **JavaScript**: Dynamic footer year, Print button, Copy-to-Clipboard email button, Contact form validation.
- **jQuery**: Mobile menu `slideToggle`, fade-in transitions, expandable project details, skill category filtering, declaration toggle, and smooth back-to-top scroll.

## Running Locally

Open `index.html` directly in a web browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/index.html`.
