# Joyce’s portfolio

## Current home banner

The opening section of index.html pairs Joyce’s greeting, GIS experience and career goal with her Northern Virginia street map. What I Do follows the first screen, before Featured Projects. Each .work-links group in index.html links to relevant case studies using the same URLs as the project cards.

Keep assets/banner2.png as the full-resolution source. When replacing the map, also refresh assets/banner2-800.webp and assets/banner2-1600.webp at their named widths. The picture element chooses a size for the display. In style.css, .hero sets the warm paper gradient and .hero-location img softens the perimeter. Below 48rem the figure follows the introduction.

## Previous meadow design

The design is a quiet, forest-inspired editorial page. Joyce’s name is the
primary heading, followed immediately by “GIS developer and researcher.”
The introduction is compact, left aligned and green, with an original meadow
SVG across its lower edge and right side. About uses an asymmetric heading and content
layout with simple rows for areas of experience.

The reference image supplied by Joyce informs the continuous green backdrop,
layered leaf colors and occasional pink, red and blue accents. The original
artwork is not reproduced, traced or embedded. The SVG is decorative, not a
portrait, project image or illustration of Joyce’s professional work.

### Organic visual hierarchy

Joyce requested that the entire page feel like a garden, with important content
acting as its flowers. Short directional SVG marks create a field of grass across
the introduction’s lower edge and right side, while an irregular painted edge connects the
green introduction to the cream About section. A faint leafy branch grows along
the desktop About margin; small colored buds mark the three areas of expertise.
The career goal has a restrained pink underline. These details guide the eye
toward the name, role and supplied experience without adding decorative wording.

Adjust `--grass-opacity` and `--edge-opacity` in `style.css` to change texture
strength. Keep the center of the reading area quiet. The strokes are abstract,
original paths, not copies of the supplied painting.

### Meadow and clouds refinement

The latest reference guides a simpler open landscape: layered green meadow,
short curved grass strokes, two warm-white clouds and seven tiny wildflowers.
The previous large flowering plant and long background strokes are removed.
The clouds and flowers are deliberately simple; no photo texture, complex filter
or copy of the supplied painting is used. All artwork remains inline SVG.
The desktop grass rises at the right and continues across the bottom. On phones
it becomes a shallow ground strip beneath the text, with small clouds above it.
The name, role and paragraphs keep a plain dark-green reading background.

## Palette and typography

| CSS variable | Color | Purpose |
| --- | --- | --- |
| `--primary` | `#204D20` | Headings and dark green text |
| `--secondary` | `#628548` | Decorative foliage |
| `--surface` | `#AFBA91` | Decorative foliage and button borders |
| `--background` | `#F8F6EB` | Page background and banner edges |
| `--accent-blue` | `#4B5478` | Expertise marker and keyboard focus |
| `--accent-red` | `#982F30` | Small floral details and section rule |
| `--accent-pink` | `#EDD1C3` | Decorative flower |
| `--highlight` | `#F3E5B4` | Decorative flower centers |

Body text uses `--text` (`#253B29`) and `--text-muted` (`#4E604C`) on cream.
Pale colors and secondary green are not used for body text on cream.
Georgia is used for the name and headings; the operating system’s sans-serif
font is used for body text, buttons and navigation. No fonts are downloaded.
Body text and supporting text are at least 1rem; browser zoom remains enabled.

## Files and editing

- `index.html`: all visible wording and page structure. Edit the paragraphs,
  headings and experience rows here. The botanical SVG is inline and decorative.
- `style.css`: all styling. The `:root` block at the top contains shared colors,
  fonts, page width and spacing. Responsive rules are near the end.
- `assets/` holds project materials and the future public CV.
- `portfolio-notes.md`: these design decisions, editing guidance and pending work.

The projects page uses vanilla JavaScript to display a case study from the project query parameter. Fragment links also work without JavaScript.
Optional movement includes smooth anchor scrolling, short button color/arrow
transitions.
There is no looping animation or moving background. All motion is limited to
users who have not requested reduced motion; the default decoration is static.

Open `index.html` in a browser from Windows File Explorer. No local server,
installation or build is needed. Relative links also support GitHub Pages.
Keep filenames and link capitalization identical and use forward slashes.

## 后续补充指南

在 VS Code 打开 index.html，按 Ctrl+F 搜索 TODO。模板保留在 HTML 注释中，访客看不到。
填好后，删除对应代码两端的 <!-- 和 -->，保留 TODO 提示本身的注释。按 Ctrl+S 保存，再在浏览器按 Ctrl+R 刷新。

- TODO CV — 将确认公开的 PDF 放在 assets/cv.pdf，启用下一行 Download CV。文件名不同就同步修改链接。项目素材中的旧文件未用作下载。
- TODO Dissertation — 用论文题目替换 TITLE 并启用该行。
- TODO Capstone — Spatio Analysis 按原文显示，直接修改这行即可。
- 在 index.html 搜索 id="patents"、id="publications" 或 id="presentations"，在对应列表内复制一行 <li>…</li> 并替换引文。
- TODO Contact — 把两个 EMAIL 都换成公开邮箱，启用该行和顶部 Contact 链接。电话可选，两个 PHONE 分别填拨号号码和显示号码。
## Projects

GEOG 5540 stays on one card. Its five visualization links follow finalProject.html in order. Two open Observable notebooks. Three open iowa-*.html copies using the existing online libraries and data/iowa-maps.js for direct file access. PNG previews work offline. The shared map uses IA_SVI_tract3.json boundaries and sensitivity variables.json. All 825 tract IDs, counties and three risk values match the original risk dataset. Edit the list inside #groundwater in projects.html.

Home features three research cards. Keep their previews in index.html and projects.html in sync. Edit full stories in projects.html. The abbreviated publication and presentation lists use titles and venues from About. Keep both sections in sync. CAMSA draws on the NIH role and screenshot. NYC uses the capstone README and its poster link. Iowa uses the final paper and five visualizations. Bookstore Map uses the introduction, README and a shop photo. Reading Search uses the GEOG 655 report. The two Word reports are linked directly. Keep legacy database configuration and source examples containing passwords out of public uploads.

- **CAMSA Narrative** (Aim 2) — From Map Patterns to Map Interpretation. The screenshot is extracted from CAMSA narrative.pdf.
- **CAMSA** (NIH-Funded Research) — An interactive cancer mapping application designed to support public health professionals and researchers. Web GIS Developer & UX Researcher.
- **NYC Public Sentiment Map** (Master’s Capstone Project) — A Web GIS application exploring spatial and temporal patterns of public sentiment in New York City using Twitter data and statistical modeling. Design, Development, Data & Modelling.
- **Groundwater Contamination Exposure, Social Vulnerability and Health Impact in Iowa** (GEOG 5540 · Geographic Visualization) — An interactive geovisualization project exploring nitrate exposure, social vulnerability and health risks in Iowa. Geovisualization Designer & Developer.
- **Bookstore Map** (GEOG 657 · Web Programming) — An interactive map for finding independent bookstores and exploring cultural activities. GIS Application Developer.
- **Reading Search Application** (GEOG 655 · Spatial Database) — A search application for finding libraries and cultural activities by district and type. GIS Application Developer.

Each card links directly to its full case study. Update the year beside its title and in its detail header. CAMSA uses the 2024 NIH development appointment, Aim 2 the 2026 dissertation start, and Groundwater the 2024 final paper. Earlier Work dates come from the NYC capstone poster, Bookstore footer and Reading Search report, all from 2019. Reading Search and Bookstore Map are separate projects.

Card images use -card.webp or -preview.webp. Full screenshots and project materials load on the selected detail page.

## Public content

Home keeps Joyce’s approved GIS introduction, career goal, three areas of expertise and hiking note.
About contains the full supplied CV. The public entries below follow the source text with the editing marker removed.

SKILLS

- GIS & Spatial Analytics: ArcGIS Pro, ArcMap, QGIS, ENVI, GeoDa; Python (ArcPy, PyQGIS, PySAL, multiprocessing), R; spatial regression, spatial interpolation, suitability modeling, kernel density estimation, hot spot analysis

- WebGIS & Software Development: JavaScript (ArcGIS API for JavaScript, Mapbox GL JS, Leaflet, D3.js), Vue.js, Angular, Git, Observable notebook, 3D visualization and BIM integration (glTF, 3D Tiles)

- Product Design & Software Quality: Requirements analysis, prototyping, user-centered design (UCD), usability evaluation; software testing, debugging, technical documentation

- Generative AI: Large language models (LLMs), prompt engineering, retrieval augmented generation (RAG)

- Databases & Geospatial Services: PostgreSQL(PostGIS), GeoServer, TileServer, WMS, WFS, WMTS, vector tiles, MBTiles

EDUCATION

Ph.D. in Geographic Information Science and Cartography Sep. 2023 – Dec. 2027 (expected)

University of Iowa, School of Earth, Environment and Sustainability, Iowa City, IA

M.S. in Geospatial Information Science Sep. 2018 – Dec. 2019

University of Maryland, Department of Geographical Sciences, College Park, MD

Capstone project: Spatio Analysis

B.S. in Physical Geography, Resources and Environment Sep. 2014 – May 2018

Guangzhou University, School of Geographical Sciences, Guangzhou, China

B.A. in English, Dual Degree Sep. 2015 – May 2017

Guangzhou University, School of Foreign Studies, Guangzhou, China

EXPERIENCES

Doctoral Researcher (Dissertation) Jul. 2026 – present

School of Earth, Environment and Sustainability, University of Iowa, Iowa City, IA

- Developed a design framework based on UCD to guide the interactive map design for small-area cancer estimates for public health professionals and researchers

- Developing an agentic LLM workflow using RAG to generate map summaries in plain language

Graduate Consultant (Spatial Statistics) Sep. 2026 – present

Center for Social Science Innovation, University of Iowa, Iowa City, IA

- Designed and delivered a spatial data science workshop using Python notebooks and environmental health case studies

- Provided statistical consulting and conducted sensitivity analyses to assess research findings and support quality assurance

Research Assistant (Spatial Data Analysis) May. 2026 – Aug. 2026; Aug. 2024 – Dec. 2025; Aug. 2023 – Dec. 2023

Center for Health Effects of Environmental Contamination, University of Iowa, Iowa City, IA

- Applied spatial statistical and GeoAI methods, including spatial autocorrelation, MGWR, XGBoost with SHAP and Self-Organizing Map to examine relationships between social vulnerability and environmental exposure

- Developed spatial analysis workflows in Python to investigate associations between the application of 85 pesticide compounds and cancer incidence rate

- Authored 2 first-author manuscripts for peer-reviewed journals and presented research findings at 3 academic conferences

- Collaborated with researchers and experts in environmental science, epidemiology, and cancer surveillance

Teaching Assistant (GIS & Geovisualization)

School of Earth, Environment, and Sustainability, University of Iowa, Iowa City, IA

- Foundations of GIS Aug. 2026 – Dec 2026; Jan. 2024 – May 2024

- Taught ArcGIS Pro lab sessions for 30–50 students, covering cartographic design, spatial data processing, raster analysis, and suitability modeling

- Validated and updated tutorials for new ArcGIS Pro functionality, evaluated assignments, and provided map design feedback

- Geographic Visualization Jan. 2026 – May 2026

- Developed and updated Observable notebook tutorials in D3.js for thematic mapping and led lab sessions for 25 students

Research Assistant (WebGIS Development & UCD), NIH-Funded Project May 2024 – Aug. 2024

Department of Biostatistics, University of Iowa, Iowa City, IA

- Developed an interactive cancer mapping application to address the needs of public health professionals and researchers

- Participated in 3 focus groups and refined application functionality and usability based on user feedback

- Assisted in deploying the application on the Iowa Cancer Registry and New Mexico Tumor Registry website, with the Iowa deployment recording approximately 6,700 active users in 2026

Research Assistant (AI Education Curriculum Design) Apr. 2023 – Aug. 2023

Institute of Space and Earth Information Science, Chinese University of Hong Kong, Hong Kong

- Designed AI and sustainability curriculum for an education program targeting 238 secondary schools in Hong Kong

- Developed Python tutorials integrating satellite imagery and GeoAI for practical learning activities

GIS Developer May 2020 – Apr. 2023

Augur Intelligence Technology Ltd., Guangzhou, China

- WebGIS Development & Software Testing

- Collaborated with product managers to analyze client requirements and design application functionality

- Developed the front end of 7 geospatial applications, including web and mobile interfaces, 2D and 3D dashboards, and system administration portals, using Git for version control

- Collaborated with QA engineers to reproduce, diagnose, and fix software bugs

- Geospatial Data Processing & Analytics

- Automated the generation of synthetic geospatial datasets to support system performance and scalability testing

- Optimized Python geospatial workflows (IDW interpolation, hot spot analysis, KDE) with parallel computing to process 10 million building features.

- Published and maintained geospatial web services using GeoServer and TileServer

- Developed BIM data processing workflows for web visualization using glTF and 3D Tiles

- Technical Documentation & Innovation

- Documented software functionality and configuration procedures

- Led and supported the preparation of 4 software patent applications

PATENTS

- **Cai, J.**, Chen, S., Chen, M., Li, D., Su, J., Xie, Q., & Deng, M. (2026). Method for Lightweight Construction and Rendering of BIM Models through Level of Detail for Web-Based Visualization. Chinese Patent Publication No. [CN114283231A](https://patents.google.com/patent/CN114283231A/en?oq=CN114283231A).

- Li, D., Deng, M., **Cai, J.**, Xie, Q., Fang, Y., Chen, M. (2026). 3D Building Model Rendering and Geospatial Positioning in Web GIS. Chinese Patent Publication No. CN115496847B.

- Chen, M., Kong, X., Deng, M., **Cai, J.**, Liang, N., & Huang, G. (2026). Method and System for Visualizing and Assessing Risks and Hazards in Large Numbers of Buildings. Chinese Invention Patent No. [CN116523378A](https://patents.google.com/patent/CN116523378A/en?oq=CN116523378A).

- Wang, J., Deng, M., **Cai, J.**, Fang, Y., Chen, M., Su, J., & Xie, Q. (2025). Method, System, and Storage Medium for Generating Hierarchical Level-of-Detail Models Based on Semantic Segmentation of BIM Components. Chinese Invention Patent No. [CN115270237B](https://patents.google.com/patent/CN115270237B/en?oq=CN115270237B).

PUBLICATIONS

- Gerdes, E. O. W., **Cai, J.**, Mahoney, C., Brown, G. D., Clark, J., Charlton, M. E., Koylu, C., Roberts, E. K., McKelvey, B. A., Wiggins, C. L., Meisner, A. W., Christian, W. J., Huang, B., Smith, M. J., Oleson, J. J., & Nash, S. H. (2026). Estimating Small Area Statistics and Developing a Novel Mapping Tool to Display Them Using a User-Centered Design Process. *JCO Clinical Cancer Informatics*, 10(2), e2500139. https://doi.org/10.1200/CCI-25-00139

- **Cai, J.**, Wissler Gerdes, E. O., Mahoney, C., Brown, G. D., Clark, J., Charlton, M. E., Roberts, E. K., McKelvey, B. A., Wiggins, C. L., Meisner, A. W., Christian, W. J., Huang, B., Oleson, J. J., Nash, S. H., & Koylu, C. (2025). Understanding Users in Small Area Cancer Mapping: Insights from the Early Stages of a User-Centered Design Process. *Advances in Cartography and GIScience of the ICA*, 5, 1–8. https://doi.org/10.5194/ica-adv-5-7-2025

- **Cai, J.**, Kwan, M.-P., Hou, C., Liu, D., & Yam, Y. (2023). Curriculum Design of Artificial Intelligence and Sustainability in Secondary School. *I-GUIDE Forum*. https://doi.org/10.5703/1288284317666

- Nwajiaku, C., Koylu, C., & **Cai, J.** (2026). Roots & Migrants: A user-centered design of an interactive mapping platform for teaching and learning historical population dynamics in the U.S. *Cartography and Geographic Information Science*, *0*(0), 1–16. https://doi.org/10.1080/15230406.2026.2729303

CONFERENCE PRESENTATIONS

- **Cai, J.**, & Koylu, C. (October 2025). A User-Centered Design Process for Small Area Cancer Mapping. North American Cartographic Information Society Annual Meeting, Louisville, KY.

- **Cai, J.**, Wissler Gerdes, E. O., Mahoney, C., Brown, G. D., Clark, J., Charlton, M. E., Roberts, E. K., McKelvey, B. A., Wiggins, C. L., Meisner, A. W., Christian, W. J., Huang, B., Oleson, J. J., Nash, S. H., & Koylu, C. (August 2025). Understanding Users in Small Area Cancer Mapping: Insights from the Early Stages of a User-Centered Design Process. 32nd International Cartographic Conference, Vancouver, Canada.

- **Cai, J.**, Koylu, C., Tate, E., Cwiertny, D. (September 2024). Social Vulnerability and Exposure to Private Well Nitrate Contamination in Iowa. Iowa Water Conference, Iowa City, IA.

- **Cai, J.**, Koylu, C., Tate, E., & Cwiertny, D. (June 2024). Social Vulnerability and Health Impact of Well Nitrate Contamination Exposure in Iowa: An Interpretable Machine Learning Approach. CaGIS and UCGIS Symposium, Columbus, OH.

- **Cai, J.**, Kwan, M.-P., Hou, C., Liu, D., & Yam, Y. (October 2023). Curriculum Design of Artificial Intelligence and Sustainability in Secondary School. I-GUIDE Forum, New York, NY.

HONORS & AWARDS

North American Cartographic Information Society Student Travel Grant Oct. 2025

Cartography and Geographic Information Science International Conference Grant Mar. 2025

Center for Global and Regional Environmental Research Graduate Student Conference Travel Award Sep. 2024

I-GUIDE Summer School Travel Grant and Winning Team Aug. 2024

International Cartographic Association Scholarship Jun. 2024

Graduate College Scholarship, University of Iowa Aug. 2023

Outstanding Employee Award, Augur Intelligence Technology Ltd. Jan. 2022

College Scholarship, Guangzhou University 2015, 2016, 2017

VOLUNTEER EXPERIENCE

Open Science Team Member Dec. 2023 – Aug. 2024

Science Core Heuristics for Open Science Outcomes in Learning, NASA Transform to Open Science Training Initiative

- Reviewed curriculum materials and provided feedback to improve their clarity and usability for students and researchers learning reproducible data science workflows.

- Completed open science training and participated in workshops supporting NASA's Transform to Open Science initiative.

Mentor

Secondary Student Training Program, University of Iowa Jun. 2024 – Aug. 2024

- Mentored two high school students in applying spatial analysis methods and contributing to ongoing research projects

Peer Mentorship Program, School of Earth, Environment and Sustainability, University of Iowa Sep. 2026 – present

- Mentored two new graduate students in navigating graduate school, and accessing research resources

## Responsive and accessible behavior

- The header is sticky with an opaque cream background and wrapping navigation.
- A keyboard-visible Skip to content link moves focus to the main content.
- All interactive links have visible focus and comfortable touch areas.
- Anchor and focus offsets leave room below the sticky header.
- The name can use the available width; it has no forced line break.
- The hero fills the viewport below the header and can grow to fit larger text or stacked content.
- Below 56rem the summary uses one column and hides the margin plant. The banner stacks below 48rem.
- Experience rows stack below 40rem. Longer text grows naturally.
- Decorative SVGs are hidden from assistive technology and cannot receive focus.
- Future meaningful images need alt text; decorative images should use empty alt.
- The page has no third-party libraries, trackers, remote assets or network calls.

## Browser review

1. Open `index.html` directly in Edge, Chrome or Firefox on Windows.
2. Check the name, role and experience wording, then scroll through About.
3. Try Home, About, About me and Back to top; headings should remain visible.
4. Press Tab to reveal Skip to content and continue through all links.
5. Narrow the window to a phone width and check for horizontal scrolling.
6. Increase browser zoom to 200% and check that text and navigation still fit.
7. Review the page with reduced motion enabled in your system settings.

Publishing and Git actions remain Joyce’s responsibility. Nothing is committed,
pushed or published by this implementation.

## First-version checks

Verified in Chrome on Windows by opening the local HTML file: desktop layout,
375px phone preview, Home and About navigation, sticky header and visible keyboard
focus. Checked that all current links resolve and that the site loads no remote
resources. Text/background color pairs have calculated contrast ratios from
6.25:1 to 11.16:1, above the 4.5:1 body-text target. Safari, Firefox, other operating
systems and a published GitHub Pages deployment have not been directly tested.

## Background browser checks

Joyce prefers all browser verification to run in the background without taking
over the mouse, keyboard, active tabs or visible browser windows. Use a separate
headless browser session by default. The installed Chrome and existing test
tooling support this; the website itself still has no dependencies or build step.

The meadow version was checked in headless Chrome at widths of 320, 375, 768,
896 and 1366 pixels. No horizontal overflow, page errors or external requests were
found. The name fits, clouds avoid the role and description, and About navigation
leaves its heading below the sticky header. Keyboard skip navigation works and
has visible focus. Reduced motion disables the cloud animation; otherwise it
runs once for four seconds. Desktop and phone screenshots were visually reviewed.
