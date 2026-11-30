# Alea Kim Tipay — Personal IT Portfolio

My personal portfolio website as a BS Information Technology student at Cavite State University – Bacoor City Campus and aspiring **UI/UX Designer**. It shows my projects, technical skills, resume, certificates, and contact details.

- **Live site:** https://argetekim-argte.github.io/2026portfolio/
- **GitHub:** https://github.com/argetekim-argte
- **LinkedIn:** https://www.linkedin.com/in/alea-kim-tipay-5001a1453

## Sections

| Section | What it shows |
| --- | --- |
| Home (Hero) | Name, target role, short bio, links to GitHub, LinkedIn, and resume |
| Skills | Technical skills grouped by Design, Languages, Frameworks, Databases, and Tools |
| Projects | Selected school projects with problem, tech stack, role, live demo, and source code |
| Resume | Education, work experience, skills, coursework, and a downloadable CV (PDF) |
| Achievements | Certificates from Cisco Networking Academy, Udacity, and webinars |
| Contact | Email link |

## Tech Stack

- **React 19** — components for each section
- **Vite** — development server and build tool
- **Tailwind CSS 4** — styling and responsive layout
- **ESLint** — code linting

## Project Structure

```
portfolio/
├── public/
│   ├── certificates/      # certificate images shown in Achievements
│   └── Tipay_Resume.pdf   # downloadable CV
├── src/
│   ├── assets/            # profile photos
│   ├── components/
│   │   ├── Header.jsx     # sticky navigation with mobile menu
│   │   ├── Hero.jsx       # intro, role, and links
│   │   ├── Skills.jsx     # grouped technical skills
│   │   ├── Projects.jsx   # project cards
│   │   ├── Resume.jsx     # resume page + achievements
│   │   ├── Contact.jsx    # contact section
│   │   ├── Footer.jsx
│   │   └── StripeBand.jsx # decorative striped band
│   ├── App.jsx            # switches between the home page and resume page
│   ├── main.jsx
│   └── index.css
└── index.html
```

**Navigation:** The site uses links that start with `#`. `#resume` and `#achievements` open the Resume page. Every other link (`#about`, `#skills`, `#projects`, `#contact`) opens the home page and scrolls to that section. This works on GitHub Pages without extra server setup.

## Run Locally

Requires [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm run dev
```

Then open the `localhost` link shown in the terminal.

## Build

```bash
npm run build     # creates the dist/ folder
npm run preview   # previews the built site
```

## Security

This project has no API keys, passwords, or `.env` files. The public resume PDF has the phone number, home address, and references' contact details removed.
