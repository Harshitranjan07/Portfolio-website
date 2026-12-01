# Harshit Ranjan — Interactive 3D Developer Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Three.js-0.182-black?style=for-the-badge&logo=threedotjs" alt="Three.js" />
  <img src="https://img.shields.io/badge/R3F-9.4-purple?style=for-the-badge&logo=react" alt="React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP-3.14-green?style=for-the-badge&logo=greensock" alt="GSAP" />
  <img src="https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite" alt="Vite" />
</div>

<br/>

Interactive 3D portfolio website for **Harshit Ranjan** — 2nd-year B.Tech Computer Science (AI/ML) student at **Mirai School of Technology** based in **Delhi NCR, India**, focused on full-stack web engineering (Node.js, Express, MongoDB, React), native Android development in Kotlin, and Data Structures & Algorithms in C++.

> [!NOTE]
> Ensure hardware acceleration is enabled in your browser for 60 FPS WebGL rendering. Includes keyboard navigation, `prefers-reduced-motion` support, and a full semantic accessibility DOM fallback (`#seo-content` & `ScreenReaderOverlay`).

---

## Scene Structure & Resume Mapping

- **Infinite Corridor**: Walkable hand-drawn corridor featuring **HARSHIT** (`HeroText`), interactive animated character avatar, doodles, and doors to four 3D rooms.
- **Gallery (`/gallery`) — Projects**: **ORAEL** (Time Growth Companion), **BRIO** (Kotlin Android App), **BuyWise** (AI Shopping Comparison), **Shop Inventory Stock Management System** (MERN), and **MeterRead** with tech tags and click-to-open detail panel.
- **Studio (`/studio`) — Experience, Skills, Education & Certifications**: Interactive rotating screen tower highlighting technical skills, Mirai School of Technology / NIOS / CBSE education, competitive programming profiles (LeetCode, CodeChef, Codeforces), and placeholders for Experience & Certifications (`TODO_CONTENT.md`).
- **About (`/about`) — Bio & Tech Stack**: Sky flight featuring professional summary bio, engineering milestones, interactive skill balloons, and an awards placeholder.
- **Contact (`/contact`) — Email, Links & Resume**: Direct email (`ara.harshitraj@gmail.com`), phone (`+91 97981 68389`), GitHub, LinkedIn, LeetCode, CodeChef, Codeforces, and downloadable `Harshit_Ranjan_Resume.pdf`.

---

## Local Development Setup

1. **Install dependencies** (Node.js v20+):
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build & preview production bundle**:
   ```bash
   npm run build
   npm run preview
   ```

---

## Attribution & License

The underlying 3D scene codebase is licensed under the [MIT License](LICENSE) (original template authored by Tomasz Szmajda). Customized and authored for Harshit Ranjan using personal resume content and assets in `src/data/portfolioData.js`.
