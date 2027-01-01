# Portfolio content

Every fact on the site comes from this file. `src/data/*.ts` mirrors it in typed form, so update this first and the data files second.

**Sources:**
- [Portfolio Plan — Frontend Developer](https://claude.ai/artifact/14tbGSgzDojF9aFGk6ivJZ) (6 Dec 2026): positioning, page structure, copy, education.
- GitHub profile, profile README and public repos at [github.com/uzairahmedkayani](https://github.com/uzairahmedkayani) (fetched 2026-12-31): everything in the reference section.
- LinkedIn ([linkedin.com/in/uzairahmedkayani](https://www.linkedin.com/in/uzairahmedkayani/)) blocks automated access, so anything marked `TODO(linkedin)` still has to be copied over by hand.

## Rules for version 1

- **Types of work, not projects.** The job work was for clients abroad. Never show product names, client names, screenshots, recordings, links, source code, internal URLs or client designs from the job, and never claim credit for specific client features or tasks.
- **No projects section.** Add one when there are personal projects to show.
- **No separate Skills, Experience, Approach, testimonials, blog or services sections.** Tools appear as chips next to the work that used them. No skill bars, percentages or star ratings.
- **Title is "Frontend Developer".** Avoid "Full-stack", "UI/UX Designer" or slash titles in the hero.
- Everything below "Reference" stays off the site in version 1.

---

## Identity

| Field | Value |
|---|---|
| Name | Uzair Ahmed Kayani |
| Short name | Uzair |
| Primary title | Frontend Developer |
| Supporting title | Software Engineer |
| Job title at Uforia | `TODO`: confirm exact title and dates (previously listed as Software Engineer I) |
| Company | Uforia Infotech Solutions |
| Location | Islamabad, Pakistan (PKT, UTC+5, `Asia/Karachi`) |
| Availability | `TODO`: remote or on-site, role types, start date |
| Email | `TODO` |
| GitHub | https://github.com/uzairahmedkayani |
| LinkedIn | https://www.linkedin.com/in/uzairahmedkayani/ |
| Resume | `TODO`: drop the PDF at `public/resume.pdf`, served at `/resume.pdf` |

**Core message:** I build the interactive, canvas-based parts of web apps, and my eye for design makes them easier to use.

**Audience (to confirm):** engineering hiring managers first, recruiters second, clients third.

---

## Page order

1. **Header and nav:** name; links to Development, Education, Contact; Résumé button
2. **Hero:** who and what
3. **Development:** the kinds of work I do (the largest section, but short)
4. **Education and certifications**
5. **Contact and footer**

## Hero

- **Name:** Uzair Ahmed Kayani
- **Title:** Frontend Developer
- **Headline:** the first draft is on the site for now. `TODO`: confirm or switch
  - "I build canvas-based web apps that people design inside."
  - "Frontend developer for interactive, canvas-based interfaces, with a designer's eye for usability."
- **Supporting line (draft):** "Working on canvas-based products with Vue.js at Uforia Infotech Solutions. Software Engineering graduate, CUST."
- **Meta line:** Islamabad, Pakistan, plus availability (`TODO`)
- **Primary action:** "Email me" (mail link plus a copy-email button)
- **Secondary actions:** résumé PDF, LinkedIn, GitHub
- **In-page action:** go to the Development section

## Development

**Intro:** "Here's the kind of work I do at Uforia Infotech Solutions."

`TODO`: decide whether the intro should say this is client work or stay general.

### 1. Canvas-based interfaces
- **Copy:** "I've worked on several canvas-based products with Vue.js and Moveable/Selecto: interfaces where people click, drag, resize and arrange things on a canvas."
- **Chips:** Vue.js, JavaScript, Moveable/Selecto

### 2. Shopify theme development
- **Copy:** "I've also done some custom Shopify theme development in Liquid."
- **Chips:** Shopify, Liquid, HTML, CSS

### 3. Design and usability
- **Copy:** "I have an eye for design and usability, and I back it with the Google UX Design Certificate."
- **Chips:** Figma, wireframing, prototyping

## Education and certifications

### Education
- **Degree:** BS Software Engineering
- **Institution:** CUST
- **Result:** CGPA 3.82/4.00, top 10% of the batch
- **When:** `TODO`

### Certifications
Three to five in total, each with issuer, year and a verification link.

| Certificate | Issuer | Year | Verify |
|---|---|---|---|
| Google UX Design Certificate | Google | `TODO` | `TODO` |
| `TODO`: pick two to four more | | | |

## Contact

- **Invitation line:** `TODO`
- **Email:** `TODO` (shown as text, with a mail link and a copy button)
- **LinkedIn:** https://www.linkedin.com/in/uzairahmedkayani/
- **GitHub:** https://github.com/uzairahmedkayani
- **Resume:** `/resume.pdf`
- **Location and time zone:** Islamabad, Pakistan (PKT, UTC+5)

## SEO

- **Title:** Uzair Ahmed Kayani — Frontend Developer
- **Description (draft):** "Frontend developer in Islamabad working on canvas-based web apps with Vue.js at Uforia Infotech Solutions. Software Engineering graduate, CUST."
- **Person structured data:** name, job title, alumni of CUST, GitHub and LinkedIn links
- **Domain:** `TODO`

---

# Reference: not on the site in version 1

Facts collected earlier, mostly from GitHub, kept for the résumé and for later versions.

## Career history

Dates still need confirming from LinkedIn.

### Software Engineer I, Uforia Infotech Solutions
- **Where:** Islamabad
- **When:** `TODO(linkedin)` → present
- **Type:** `TODO(linkedin)` (full-time?)
- **Added:** `TODO(linkedin)`: responsibilities and what you've shipped at work
- **Changed:** Promoted from trainee to Software Engineer I

### Software Engineer Trainee, Uforia Infotech Solutions
- **Where:** Islamabad
- **When:** `TODO(linkedin)`. GitHub puts trainee work around Oct 2025.
- **Added:** Built a Canva-style design editor in React with Fabric.js and Redux Toolkit as an assigned training project (see Projects)
- **Added:** `TODO(linkedin)`: anything else from the traineeship

### Other LinkedIn sections
- **Certifications:** `TODO(linkedin)`
- **Volunteering:** `TODO(linkedin)`
- **Languages spoken:** `TODO(linkedin)`
- **Honors and awards:** `TODO(linkedin)`

---

## GitHub projects

Dates are when the GitHub repo was created.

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

### Archive (exercises and coursework)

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

## Skills

From the GitHub profile README, plus libraries that show up in the repos.

### Used to build things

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

### Tools

Git, GitHub, npm, Yarn, Vite, Jest, Postman, Figma, WordPress, VS Code, Visual Studio, PhpStorm, WebStorm

### Other languages

C++, C, C#, Java, Python, Prolog (coursework)
