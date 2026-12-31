# Portfolio content

Every fact on the site comes from this file. `src/data/*.ts` mirrors it in typed form, so update this first and the data files second.

**Sources (fetched 2026-12-31):** GitHub profile, profile README and public repos at [github.com/uzairahmedkayani](https://github.com/uzairahmedkayani). LinkedIn ([linkedin.com/in/uzairahmedkayani](https://www.linkedin.com/in/uzairahmedkayani/)) blocks automated access, so anything marked `TODO(linkedin)` still has to be copied over by hand.

---

## Identity

| Field | Value |
|---|---|
| Name | Uzair Ahmed Kayani |
| Short name | Uzair |
| Role | Software Engineer I |
| Company | Uforia Infotech Solutions |
| Location | Islamabad, Pakistan (PKT, UTC+5, `Asia/Karachi`) |
| Focus | Frontend engineering, mostly React |
| Package name (site concept) | `uzair-ahmed-kayani` |
| Current version (site concept) | `2.0.0` |
| Headline | `TODO(linkedin)`. Draft: "Frontend engineer building React apps at Uforia Infotech Solutions." |
| Email | `TODO` |
| GitHub | https://github.com/uzairahmedkayani |
| LinkedIn | https://www.linkedin.com/in/uzairahmedkayani/ |
| Resume | `TODO`: drop the PDF at `public/resume.pdf` |

## About

`TODO(linkedin)`: replace with the LinkedIn About section. Draft written from GitHub activity:

> I'm a frontend engineer in Islamabad. I work as a Software Engineer I at Uforia Infotech Solutions, where I started as a trainee.
>
> Most of what I build is in React. That ranges from small state-management exercises to a design editor on top of Fabric.js and a recipe generator that runs on Gemini. I like knowing what happens on the other side of the API too, so a lot of my projects ship with an Express backend.
>
> I write my code in PhpStorm and WebStorm, and I'm happiest when a UI feels obvious to use.

---

## Release map (experience and education)

The site's "Releases" section shows career history as version tags, newest first. Dates still need confirming from LinkedIn.

### v2.0.0 · `latest` — Software Engineer I, Uforia Infotech Solutions
- **Where:** Islamabad
- **When:** `TODO(linkedin)` → present
- **Type:** `TODO(linkedin)` (full-time?)
- **Added:** `TODO(linkedin)`: responsibilities and what you've shipped at work
- **Changed:** Promoted from trainee to Software Engineer I

### v1.0.0 — Software Engineer Trainee, Uforia Infotech Solutions
- **Where:** Islamabad
- **When:** `TODO(linkedin)`. GitHub puts trainee work around Oct 2025.
- **Added:** Built a Canva-style design editor in React with Fabric.js and Redux Toolkit as an assigned training project (see Projects)
- **Added:** `TODO(linkedin)`: anything else from the traineeship

### v0.x — Education
- **Degree:** `TODO(linkedin)`
- **Institution:** `TODO(linkedin)`
- **When:** `TODO(linkedin)`
- **Notes:** Coursework projects on GitHub from June 2023 cover machine learning (SMOTE for imbalanced data) and a Prolog expert system, which suggests a computer science degree. Confirm before publishing.

### Other LinkedIn sections
- **Certifications:** `TODO(linkedin)`
- **Volunteering:** `TODO(linkedin)`
- **Languages spoken:** `TODO(linkedin)`
- **Honors and awards:** `TODO(linkedin)`

---

## Projects ("Shipped")

Ordered as they should appear. Dates are when the GitHub repo was created.

### Featured

#### 01 · Canva Clone
- **Repo:** https://github.com/uzairahmedkayani/canva-clone
- **When:** Oct 2025
- **Context:** Assigned project during the traineeship at Uforia Infotech Solutions
- **Pitch:** A browser design editor with text, shapes, images and layers on a Fabric.js canvas.
- **Stack:** React 19, Fabric.js, Redux Toolkit, React Redux, @scena/react-ruler, Create React App
- **What it does:**
  - Text: add, edit and delete text; font family, size and color; bold, italic, underline; shadows, outlines and alignment
  - Shapes: circles, squares and rectangles with fill and outline colors; resize and delete
  - Images: upload, resize, opacity, and filters (brightness, contrast, saturation, blur, sepia, grayscale)
  - Layers: reorder, lock and hide
  - Canvas: solid, gradient, pattern and image backgrounds; zoom; grid and rulers; snap-to-grid
  - Groups: group and ungroup, lock, align and distribute, group opacity

#### 02 · FridgeGPT
- **Repo:** https://github.com/uzairahmedkayani/FridgeGPT
- **When:** Aug 2025
- **Pitch:** Type in what's in your fridge and get a recipe back.
- **Stack:** React 19, Vite, Tailwind CSS, Express, Node.js, Gemini API
- **What it does:**
  - Takes comma-separated ingredients and generates a recipe with Gemini through a `POST /api/generate` Express endpoint
  - User registration, plus saving recipes and fetching them later
  - Loading and error states in the UI; API key kept server-side in `.env`
  - Planned: dietary preferences and prompt tuning

#### 03 · Student Portal
- **Repo:** https://github.com/uzairahmedkayani/student-portal-login-system
- **When:** Jun 2025
- **Pitch:** A full-stack student portal with JWT login and protected routes.
- **Stack:** React, Express, JWT
- **What it does:** Secure login, personalized welcome messages, and route protection on the frontend

### More

#### 04 · Movie Island
- **Repo:** https://github.com/uzairahmedkayani/movie-island
- **When:** Jul 2025
- **Pitch:** A movie browsing frontend with swipeable carousels.
- **Stack:** React, React Router, Tailwind CSS, SwiperJS, Vite
- **Note:** Backend not built yet

#### 05 · The Almost Final Countdown
- **Repo:** https://github.com/uzairahmedkayani/almost-final-countdown-game
- **When:** Oct 2025
- **Pitch:** A small game built with advanced React concepts.
- **Stack:** React

#### 06 · User Dashboard
- **Repo:** https://github.com/uzairahmedkayani/user-dashboard-using-react-and-redux
- **When:** Jun 2025
- **Pitch:** A user dashboard with API calls handled through Redux Thunk.
- **Stack:** React, Redux, Redux Thunk

#### 07 · Ronin, an e-commerce landing page
- **Repo:** https://github.com/uzairahmedkayani/Ecommerce-Landing-Page
- **When:** Apr 2025
- **Pitch:** Landing page for a fictional store called Ronin.
- **Stack:** HTML, CSS, Bootstrap

### Archive (exercises and coursework; show as a compact list, if at all)

| Project | When | Stack | Repo |
|---|---|---|---|
| Tic-tac-toe | Sep 2025 | React | https://github.com/uzairahmedkayani/tic-tac-toe |
| To-do app | Jul 2025 | React | https://github.com/uzairahmedkayani/to-do-app |
| CRUD lab (CRUD from a frontend against an Express server) | Jun 2025 | JavaScript, Express | https://github.com/uzairahmedkayani/crud-lab |
| Product dashboard | Jun 2025 | jQuery | https://github.com/uzairahmedkayani/product-dashboard-using-jquery |
| Interactive FAQ | Jun 2025 | jQuery, HTML | https://github.com/uzairahmedkayani/interactive-faq-using-jquery |
| Material UI task | Jun 2025 | React, Material UI | https://github.com/uzairahmedkayani/material-ui-task |
| Handling imbalanced datasets with SMOTE | Jun 2023 | Python | https://github.com/uzairahmedkayani/Handling-Imbalanced-dataset-using-SMOTE-and-Model-training |
| Laptop troubleshooting expert system | Jun 2023 | Prolog | https://github.com/uzairahmedkayani/LaptopTroubleshootingSystemUsingProlog-ExpertSystem |

---

## Skills ("dependencies")

From the GitHub profile README, plus libraries that show up in the repos. The "Where it shows up" column is the only qualifier the site should use: no percentages, no proficiency bars.

### dependencies (used to build things)

| Skill | Where it shows up |
|---|---|
| React | Work and most projects |
| JavaScript | Everything |
| HTML / CSS | Everything |
| Tailwind CSS | FridgeGPT, Movie Island |
| Redux / Redux Toolkit / Redux Thunk | Canva Clone, User Dashboard |
| Node.js / Express | FridgeGPT, Student Portal, CRUD lab |
| Fabric.js | Canva Clone |
| Vue | Profile README |
| Material UI | Material UI task |
| Bootstrap | Ronin |
| jQuery | Product dashboard, Interactive FAQ |
| SwiperJS | Movie Island |
| MySQL, MongoDB | Profile README |
| JWT auth | Student Portal |
| Gemini API | FridgeGPT |

### devDependencies (tools)

Git, GitHub, npm, Yarn, Vite, Jest, Postman, Figma, WordPress, VS Code, Visual Studio, PhpStorm, WebStorm

### peerDependencies (other languages)

C++, C, C#, Java, Python, Prolog (coursework)

---

## Contact ("Open an issue")

- Email: `TODO`
- GitHub: https://github.com/uzairahmedkayani
- LinkedIn: https://www.linkedin.com/in/uzairahmedkayani/
- Open to: `TODO` (e.g. frontend roles, freelance work)
