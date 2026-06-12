import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import "./styles.css";

const navItems = [
  { label: "Home", href: "home.html" },
  { label: "Research", href: "research.html" },
  { label: "Teaching", href: "teaching.html" },
  { label: "Practice", href: "practic2.html" },
  { label: "News", href: "news.html" },
  { label: "Contact", href: "home.html#contact" },
];

const publications = [
  {
    title: "Peer-reviewed Journals:",
    items: [
      {
        year: "2023",
        text: "\"Contextualized Computations: Multi-Objective Optimization Approach for Designing Contextually Responsive Building Envelopes.\" Open House International (Scopas Cite Score 1.5). Mostafa Alani, Akel Kahera.",
        href: "https://doi.org/10.1108/OHI-04-2023-0074",
      },
      {
        year: "2021",
        text: "\"The Re-Establishment of Mosul's City Fabric: An Approach to Computational Hybridization.\" International Journal of Architectural Research (Scopus Cite Score 2.1) Mostafa Alani, Akel Kahera.",
        href: "https://doi.org/10.1108/ARCH-04-2021-0103",
      },
      {
        year: "2018",
        text: "\"Algorithmic investigation of the actual and virtual design space of historic hexagonal based Islamic patterns.\" International Journal of Architectural Computing (Scopus Cite Score 1.3). Mostafa Alani.",
        href: "https://doi.org/10.1177/1478077118763237",
      },
    ],
  },
  {
    title: "Book Chapters:",
    items: [
      {
        year: "2025",
        text: "\"Emerging Residential Typologies in Instable Urban Environment: Lessons from Baghdad, Iraq,\" Book title: \"Strategic Rebuilding and Affordable Housing in the Muslim World.\" Lexington Books. Mostafa Alani, Dhirgham Alobaydi.",
        href: "https://www.bloomsbury.com/us/strategic-rebuilding-and-affordable-housing-in-the-muslim-world-9781666962833/",
      },
    ],
  },
  {
    title: "Conference Proceedings (Scopus Indexed):",
    items: [
      {
        year: "2026",
        text: "\"Form Ambiguity and Spatial Intelligence: An Approach to Spatial Computing with Large Language Models,\" 14th Computing Conference. Mostafa Alani, Michael Kleiss, and Sida Dai (forthcoming).",
        href: "https://www.linkedin.com/posts/mostafaalani_ai-llm-architecture-activity-7418317435088322560-rrpK",
      },
      {
        year: "2024",
        text: "\"Leveraging AI Language Models for Designing Contextually Responsive Built Environments,\" 12th Computing Conference. Sam Sabah, Mostafa Alani, and Bilal Muiassar M. Salih.",
        href: "https://doi.org/10.1007/978-3-031-62273-1_32",
      },
      {
        year: "2022",
        text: "\"Dynamic Environmental Plugins: Programmable Artifacts Reactive to Socio-Environmental Conditions\" 24th International Conference on Human-Computer Interaction. Mostafa Alani, Michael Kleiss, Muwafaq Shyaa Alwan, and Sida Dai.",
        href: "https://dblp.org/rec/conf/hci/AlaniKAD22",
      },
      {
        year: "2020",
        text: "\"Responsive Origami: A Modular Approach to Fabricate Dynamic Surfaces Reactive to Socio-Environmental Conditions\" 22nd International Conference on Human-Computer Interaction (proceedings published in Lecture Notes in Computer Science, Scopus Cite Score 1.9). Mostafa Alani, Michael C. Kleiss, Arash Soleimani.",
        href: "https://doi.org/10.1007/978-3-030-50344-4_1",
      },
      {
        year: "2019",
        text: "\"reTESSELLATE: Modular Dynamic Surfaces Reactive to Socio-Environmental Conditions.\" 21st International Conference on Human-Computer Interaction (proceedings published in Lecture Notes in Computer Science, Scopus Cite Score 1.9). Mostafa Alani, Arash Soleimani.",
        href: "https://doi.org/10.1007/978-3-030-21935-2_10",
      },
      {
        year: "2018",
        text: "\"The Reconfigurable Wall System: Designing an Interactive, Responsive Structure Reactive to Socio-Environmental Conditions.\" 20th Human-computer Interaction (HCI) Conference, 2018 (proceedings published in Lecture Notes in Computer Science, Scopus Cite Score 1.9). Mostafa Alani, Arash Soleimani, Anthony Bah, Adam Leicht, Salman Sajwani, Evan Murray.",
        href: "https://doi.org/10.1007/978-3-319-91131-1_13",
      },
      {
        year: "2015",
        text: "\"A Parametric Description for Metamorphosis of Islamic Geometric Patterns.\" Emerging Experience in Past, Present, and Future of Digital Architecture: The Association for Computer-Aided Architectural Design Research in Asia (CAADRIA) conference. Mostafa Alani, Carlos Barrios.",
        href: "http://papers.cumincad.org/data/works/att/caadria2015_111.content.pdf",
      },
    ],
  },
  {
    title: "Indexed Conference Proceedings:",
    items: [
      {
        year: "2025",
        text: "\"Revisiting the City Tower Project: Geometric Principles and Structural Integrity in the Works of Louis I. Kahn and Anne Tyng,\" Architectural Research Centers Consortium Conference (ARCC). Seyedehaysan Mokhtarimousavi, Michael Kleiss, Mostafa Alani, Sida Dai.",
        href: "https://arxiv.org/abs/2508.08561",
      },
      {
        year: "2024",
        text: "\"Contextualizing Computational Design Through Machine Learning: A Study on Integrating an Intelligent Dynamic System to Socio-Cultural Design\" 12th International conference of the Arab Society for Computation in Architecture, Art and Design. Mostafa Alani, Arash Soleimani, Michael Kleiss, And Sida Dai.",
        href: "https://www.ascaad.org/conference/2024/docs/ASCAAD%202024%20Program_Final.pdf",
      },
      {
        year: "2024",
        text: "\"Bio-Generative Design Morphology with Radiolaria: An application of a Nature-Based Generative Shape Grammar for Geometrical Design of Space Frames\" XXVIII International Conference of the Ibero-American Society of Digital Graphics. Michael Kleiss, Seyedehaysan Mokhtarimousavi, Sida Dai, and Mostafa Alani.",
        href: "https://arxiv.org/abs/2508.08572",
      },
      {
        year: "2023",
        text: "\"Manufacturing Methodology for Precast Concrete Tiles with Morphing Shapes\" Accelerated Landscapes XXVII International Conference of the Iberoamerican Society of Digital Graphics (SIGraDi). Yiyun Liu, Sida Dai, Carlos Barrios, Mostafa Alani, Nyoman Pebryani.",
        href: "https://doi.org/10.5151/sigradi2023-189",
      },
      {
        year: "2022",
        text: "\"Beyond Flat Surfaces: Parametric Derivations of Historical Islamic Geometric Designs.\" The International Conference of the Arab Society for Computer-Aided Architectural Design (ASCAAD). Mostafa Alani. Sema Alacam.",
        href: "https://digitalcommons.bau.edu.lb/apj/vol28/iss3/30/",
      },
      {
        year: "2022",
        text: "\"Reinforcement Learning-Based Generative Design Methodology for Kinetic Facade.\" Post-Carbon, the 27th International Conference of the Association for Computer-Aided Architectural Design Research in Asia. Sida Dai, Michael Kleiss, Mostafa Alani, Nyoman Pebryani.",
        href: "https://doi.org/10.52842/conf.caadria.2022.1.151",
      },
      {
        year: "2021",
        text: "\"Performatively Shaped, Traditionally Inspired Contemporary Houses: The Case of Courtyard Houses in Baghdad\" Design Computation Input/Output Conference. Mostafa Alani, Zuhair Nassar.",
        href: "https://static1.squarespace.com/static/59347b01bf629a72e0565e71/t/615f5ff5a55a6c470b0047e9/1633640438110/DC%2BIO%2B2021%2BProgramme%2B%28rev.3%29.pdf",
      },
      {
        year: "2021",
        text: "\"Fill in the Blanks: Deep Convolutional Generative Adversarial Network to Investigate the Virtual Design Space of Historical Islamic Patterns.\" The International Conference of the Arab Society for Computer-Aided Architectural Design (ASCAAD). Mostafa Alani. Bilal Al-Kaseem.",
        href: "https://ascaad.org/conference/2021/docs/proceedings.pdf",
      },
      {
        year: "2018",
        text: "\"Heritage at Stake: Computational Design Processes for Rescuing Mosul's Architectural Identity.\" Technopolitics. XXII International Conference of the Iberoamerican Society of Digital Graphics (SIGraDi). Mostafa Alani.",
        href: "https://doi.org/10.5151/sigradi2018-1277",
      },
      {
        year: "2018",
        text: "\"Chronological Examination of the Morphology of Hexagonal Based Islamic Geometric Patterns.\" Virtual + Actual: Process and Product of Design. Design Communication Association. Mostafa Alani, Michael Kleiss and Joseph Choma.",
      },
      {
        year: "2016",
        text: "\"Morphological Code of Historical Geometric Patterns: The Digital Age of Islamic Architecture.\" Parametricism and Materialism: The International Conference of the Arab Society for Computer-Aided Architectural Design (ASCAAD). Mostafa Alani.",
        href: "https://www.semanticscholar.org/paper/Morphological-Code-of-Historical-Geometric-Patterns-Alani/5f963eba0fe8838923c9bd9350dc3666dfc605d3",
      },
      {
        year: "2015",
        text: "\"Parametric analysis in Islamic geometric designs.\" The next city - New technologies and the future of the built environment. 16th International Conference CAAD Futures 2015. Carlos Barrios. Mostafa Alani.",
      },
      {
        year: "2015",
        text: "\"A Parametric Metamorphosis of Islamic Geometric Patterns: The Extraction of New from Traditional.\" Future of Architectural Research: Architectural Research Centers Consortium (ARCC) conference. Mostafa Alani, Carlos Barrios.",
      },
    ],
  },
  {
    title: "Online Magazines:",
    items: [
      {
        year: "2023",
        text: "\"Computations in Architecture: Advancing Architectural Education in Iraq's Curricula.\" Round City Magazine. Mostafa Alani, Zuhair A. Nasar.",
      },
    ],
  },
];

function getPage() {
  const name = window.location.pathname.split("/").pop() || "index.html";
  if (name === "about.html") return "home";
  if (name === "research.html") return "research";
  if (name === "practice.html") return "practic2";
  if (name === "practic2.html") return "practic2";
  if (name === "teaching.html") return "teaching";
  if (name === "news.html") return "news";
  return "home";
}

function useAutoplayVideos(page) {
  useEffect(() => {
    const videos = document.querySelectorAll("[data-autoplay-video]");

    if (!("IntersectionObserver" in window)) {
      videos.forEach((video) => video.play().catch(() => {}));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [page]);
}

function Shell() {
  const [page, setPage] = useState(getPage);
  const year = new Date().getFullYear();

  useAutoplayVideos(page);

  useEffect(() => {
    const onPopState = () => setPage(getPage());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(window.location.hash);
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    }
  }, [page]);

  useEffect(() => {
    document.title =
      page === "research"
        ? "Research | Mostafa Alani"
        : page === "practice"
          ? "Professional Practice | Mostafa Alani"
          : page === "practic2"
            ? "Practice | Mostafa Alani"
          : page === "teaching"
            ? "Teaching | Mostafa Alani"
            : page === "news"
              ? "News | Mostafa Alani"
            : page === "about"
              ? "About | Mostafa Alani"
              : "Mostafa Alani";
  }, [page]);

  return (
    <>
      <Header onNavigate={setPage} />
      <AnimatePresence mode="wait">
        <PageTransition key={page}>
          {page === "research" && <ResearchPage />}
          {page === "practice" && <PracticePage />}
          {page === "practic2" && <Practic2Page />}
          {page === "teaching" && <TeachingPage />}
          {page === "news" && <NewsPage />}
          {page === "about" && <AboutPage />}
          {page === "home" && <HomePage />}
        </PageTransition>
      </AnimatePresence>
      <Footer year={year} />
    </>
  );
}

function Header({ onNavigate }) {
  function handleNavigate(event, href) {
    const url = new URL(href, window.location.href);

    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
    onNavigate(getPage());
  }

  return (
    <motion.header
      className="site-header"
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <motion.a
            key={item.label}
            href={item.href}
            onClick={(event) => handleNavigate(event, item.href)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            {item.label}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  );
}

function PageTransition({ children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="page-shell"
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985, filter: "blur(10px)" }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99, filter: "blur(8px)" }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Shared viewport reveal. Stagger is applied by wrapping children in a motion container.
function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(12px)" }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

function Stagger({ children, className = "", as = "div" }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: reduceMotion ? {} : { staggerChildren: 0.08, delayChildren: 0.05 },
        },
      }}
    >
      {children}
    </Component>
  );
}

function StaggerItem({ children, className = "", as = "div" }) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      variants={{
        hidden: reduceMotion ? {} : { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </Component>
  );
}

function MotionImage({ className = "", src, alt, parallax = false }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax && !reduceMotion ? [26, -26] : [0, 0]);

  return (
    <motion.img
      ref={ref}
      className={`motion-media ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={{ y }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97, filter: "blur(14px)" }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      whileHover={reduceMotion ? undefined : { scale: 1.018 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

function MotionVideo({ className = "", src, label, poster, parallax = false }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax && !reduceMotion ? [20, -20] : [0, 0]);

  return (
    <motion.video
      ref={ref}
      className={`motion-media ${className}`}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      autoPlay
      aria-label={label}
      poster={poster || undefined}
      data-autoplay-video
      style={{ y }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.985, filter: "blur(12px)" }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      whileHover={reduceMotion ? undefined : { scale: 1.01 }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
    >
      Your browser does not support the video tag.
    </motion.video>
  );
}

function HomePage() {
  return (
    <main>
      <section id="about" className="intro" aria-labelledby="site-title">
        <Reveal>
          <MotionImage className="pattern" src="assets/home/pattern-hero.jpg" alt="" />
        </Reveal>
        <Stagger className="intro-text">
          <StaggerItem>
            <h1 id="site-title">Mostafa Alani</h1>
            <p className="subtitle">portfolio 25</p>
          </StaggerItem>
          <StaggerItem as="p" className="statement">
            This website presents selected work in research, practice, and teaching. It also serves as a point of contact for scholarly, professional, and institutional collaboration.
          </StaggerItem>
        </Stagger>
      </section>

      <section className="bio-section">
        <Reveal className="bio-card">
          <div className="bio-copy">
            <p><strong>Mostafa Alani, Ph.D.,</strong> is an Associate Professor of Architecture and Design Program Coordinator at The Robert R. Taylor School of Architecture and Construction Science at Tuskegee University. His academic work sits at the intersection of computation, artificial intelligence, and the built environment, asking how emerging digital tools can expand the ways architects think, analyze, and design. With a particular interest in tessellations, advanced geometry, and responsive systems, Alani examines how computational and intelligent systems can advance architectural exploration while engaging climate, culture, and social context. An award-winning educator and scholar, Alani is the current President of ASCAAD. He is also a licensed architect in Iraq and a LEED Green Associate, with professional experience in residential, commercial, and educational projects. His practice includes architectural design, design leadership, consulting, and renovation work, and his work has been recognized for design excellence.</p>
          </div>
          <img className="signature" src="assets/home/signature.jpg" alt="Mostafa Alani signature" />
        </Reveal>
        <MotionImage className="portrait" src="assets/home/portrait.png" alt="Portrait of Mostafa Alani" parallax />
      </section>

      <FeatureSection id="research" title="Research" media="video" src="assets/home/research-preview.mp4">
        Research examines the role of computation in architecture through studies in artificial intelligence, architectural geometry, responsive systems, and context-aware design methods. The work brings together formal inquiry, environmental performance, and emerging technologies to explore how architecture can become more adaptive, more intelligent, and more grounded in cultural and spatial context.
      </FeatureSection>
      <FeatureSection id="practice" title="Practice" media="video" src="assets/home/practice-preview.mp4" large>
        Practice includes architectural design, consulting, and competition work across residential, commercial, institutional, and public projects. The work is shaped by an interest in clarity, proportion, spatial order, and the relationship between architectural expression, function, and context.
      </FeatureSection>
      <FeatureSection id="teaching" title="Teaching" media="video" src="assets/home/teaching-preview.mp4" reverse>
        Teaching spans design studios, computational methods, digital fabrication, theory, and research-driven architectural inquiry. It emphasizes critical thinking, iterative experimentation, and the development of rigorous design processes that connect conceptual investigation with material and spatial outcomes.
      </FeatureSection>

      <ContactSection />
    </main>
  );
}

const newsImageBase = "assets/news/";

const olderNewsItemsByOriginalOrder = [
  {
    title: "Dewan Award for Architecture 2025",
    summary: "Honorable Mention received for a proposal reimagining Baghdad's Central Station as a civic space connected to urban memory.",
    article: "Dr. Mostafa Alani and his team received an Honorable Mention in the Tamayouz Excellence Award - Dewan Award for Architecture 2025 for their proposal reimagining Baghdad's Central Station. Developed with Dr. Zaki Mallasi and Autumn Dickerson, the project responds to the station's urban and functional challenges while engaging the memory of place and the demands of contemporary mobility. The recognition highlights the team's vision for transforming Baghdad's Central Station into a vibrant civic space connected to the city's collective memory.",
    image: `${newsImageBase}Dewan Award for Architecture.jpg`,
    href: "https://tamayouz-award.com/tamayouz-excellence-award-announces-the-winners-of-its-dewan-award-for-architecture-2025/",
    linkLabel: "Read Tamayouz announcement",
  },
  {
    title: "NASA MUREP Materials Research",
    summary: "Student researchers presented work on PVA-fiber-reinforced cementitious materials for simulated 3D-printed lunar habitats.",
    article: "Dr. Heshmat Aglan and Dr. Mostafa Alani worked with a group of student researchers through the Drake State and Tuskegee University partnership on NASA MUREP-supported research investigating PVA-fiber-reinforced cementitious materials for simulated 3D-printed lunar habitats. The team presented the project at a symposium organized by Drake State, highlighting their work on specimen preparation, mechanical testing, and fracture analysis.",
    image: `${newsImageBase}Fracture and morphological Analysis .jpg`,
  },
  {
    title: "ACADIA 2025 Conference",
    summary: "Reflections from the 2025 ACADIA Conference in Miami, where research sessions, keynotes, and panels opened conversations on computational design.",
    article: "Mostafa Alani participated in the 2025 ACADIA Conference in Miami, joining a community of scholars and practitioners in conversations about the future of computational design. The gathering brought together research presentations, keynote lectures, and panel discussions that emphasized collaboration, emerging methods, and the continuing role of computation in shaping architectural inquiry.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7379881360569757697/",
    image: `${newsImageBase}Screenshot 2026-06-09 170550.jpg`,
  },
  {
    title: "Computing Conference 2026 Paper Accepted",
    summary: "The paper on form ambiguity, spatial intelligence, and large language models was accepted to Computing Conference 2026 in London.",
    article: "A research paper titled \"Form Ambiguity and Spatial Intelligence: An Approach to Spatial Computing with Large Language Models\" has been accepted to the Computing Conference 2026 in London. The study examines how large language models can support spatial reasoning and how representational choices influence design intelligence in computational workflows.",
    href: "https://www.linkedin.com/posts/mostafaalani_ai-llm-architecture-activity-7418317435088322560-rrpK",
    image: `${newsImageBase}Screenshot 2026-06-09 170641.jpg`,
  },
  {
    title: "Lexington Books Chapter",
    summary: "Author copy received for a co-authored chapter on residential typologies in Baghdad, published by Lexington Books.",
    article: "Alani received the author copy of a co-authored chapter, \"Emerging Residential Typologies in Instable Urban Environment: Lessons from Baghdad, Iraq,\" written with Dhirgham Alobaydi. The chapter appears in Strategic Rebuilding and Affordable Housing in the Muslim World and reflects on housing transformations and urban change in Baghdad.",
    href: "https://www.bloomsbury.com/us/strategic-rebuilding-and-affordable-housing-in-the-muslim-world-9781666962833/",
    linkLabel: "View book page",
    image: `${newsImageBase}Screenshot 2026-06-09 170704.jpg`,
  },
  {
    title: "Outstanding Faculty Performance Award",
    summary: "Received the Outstanding Faculty Performance Award for Research from Tuskegee University's Robert R. Taylor School.",
    article: "Alani received the Outstanding Faculty Performance Award for Research from the Robert R. Taylor School of Architecture and Construction Science at Tuskegee University for the 2025-2026 academic year. The recognition highlights research, scholarship, and sustained academic inquiry within the school.",
    href: "https://www.linkedin.com/posts/mostafaalani_acadia2025-acadia-tuskegeeuniversity-activity-7393533428849328128-Bkbi",
    image: `${newsImageBase}Screenshot 2026-06-09 170718.jpg`,
    modalImage: `${newsImageBase}Award.jpg`,
  },
  {
    title: "World CAAD Ph.D. Workshop",
    summary: "ASCAAD concluded the 5th World CAAD Ph.D. Workshop with students, panelists, and board members from around the world.",
    article: "The 5th World CAAD Ph.D. Workshop concluded with international participation from doctoral students, panelists, and board members across the CAAD community. The event created a forum for discussing architecture, computation, and design innovation while strengthening dialogue among emerging researchers and senior scholars.",
    href: "https://ascaad.org/2025caadphd/",
    linkLabel: "View World CAAD Ph.D. Workshop",
    image: `${newsImageBase}Screenshot 2026-06-09 170755.jpg`,
  },
  {
    title: "MIT-Tuskegee Collaborative Workshop",
    summary: "Tuskegee students and faculty visited MIT as part of a collaborative workshop connecting history, culture, and innovation.",
    article: "Mostafa Alani participated in the MIT-Tuskegee Collaborative Workshop in 2024 and 2026, joining Tuskegee students and faculty in an educational exchange with the Massachusetts Institute of Technology. The workshop explored connections between architectural education, archival history, innovation, and the legacy of Robert R. Taylor, strengthening the relationship between Tuskegee and MIT through shared learning, research, and design-focused engagement.",
    image: `${newsImageBase}Screenshot 2026-06-09 170827.jpg`,
  },
  {
    title: "AIA Middle East Conference",
    summary: "Reflections from the AIA Middle East conference in Riyadh and conversations on architecture, context, and regional practice.",
    article: "Alani attended the AIA Middle East conference in Riyadh, where discussions focused on architecture, regional context, and contemporary practice. The conference featured a strong lineup of speakers and provided an opportunity to engage with architectural conversations across the Middle East and beyond.",
    image: `${newsImageBase}Screenshot 2026-06-09 170852.jpg`,
  },
  {
    title: "Architecture, Computations, and Context",
    summary: "The University of Baghdad hosted a workshop on architecture, computation, and context with Alani as one of the speakers.",
    article: "The Architecture Department at the University of Baghdad, in collaboration with the Continuing Education Unit at the College of Engineering, hosted the workshop \"Architecture, Computations, and Context.\" The program introduced conversations on computation, architectural thinking, and contextual design for students and faculty.",
    image: `${newsImageBase}Screenshot 2026-06-09 170906.jpg`,
    href: "https://www.linkedin.com/posts/department-of-architecture-ub-a37334250_workshop-departmentabrmediaabrteam-share-7136680678405857280-i_jM/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAA_OQKEBB7uruE1EmCL6AHjC2N6t-6fQehw",
    linkLabel: "Open LinkedIn post",
  },
  {
    title: "ASCAAD President 2025-2027",
    summary: "Alani began service as ASCAAD President for the 2025-2027 term, continuing work with the computational design community.",
    article: "Alani began service as President of ASCAAD for the 2025-2027 term, following years of participation in the computational design community. The announcement highlights continued collaboration with ASCAAD board members, sister organizations, and researchers working across architecture, computation, and digital design.",
    href: "https://ascaad.org/currentbod/",
    linkLabel: "View current ASCAAD Board",
    image: `${newsImageBase}Screenshot 2026-06-09 170927.jpg`,
  },
  {
    title: "Rethinking The Future Awards 2026 Jury",
    summary: "Alani joined the jury panel for the Rethinking The Future Awards 2026.",
    article: "Mostafa Alani participated as a jury panel member for the 20th edition of the Rethinking The Future Awards, in alignment with his goal of supporting innovative, forward-looking, and context-responsive architectural practice. His participation reflects his growing international engagement in architectural education, research, and professional practice, while contributing to the recognition of design excellence across diverse global contexts.",
    href: "https://awards.re-thinkingthefuture.com/jury-members-3/",
    linkLabel: "View jury panel",
    image: `${newsImageBase}Jury.jpg`,
  },
];

const featuredNewsItem = {
  title: "Outstanding Faculty Performance Award for Research",
  summary: "Mostafa Alani received the Outstanding Faculty Performance Award for Research from Tuskegee University's Robert R. Taylor School.",
  article: "Mostafa Alani received the Outstanding Faculty Performance Award for Research from the Robert R. Taylor School of Architecture and Construction Science for the 2025-2026 academic year. The recognition highlights research, scholarship, and sustained academic inquiry.",
  image: "assets/news/featured-award.jpeg",
};

const olderNewsItems = [
  featuredNewsItem,
  ...[8, 12, 1, 11, 3, 4, 2, 6, 5, 7, 9, 10].map(
    (itemNumber) => olderNewsItemsByOriginalOrder[itemNumber - 1]
  ),
];

function NewsArticleModal({ article, onClose }) {
  if (!article) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="news-article-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="news-article-title"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.button
          type="button"
          className="practic2-lightbox-close"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Close
        </motion.button>
        <motion.article
          className="news-article"
          onClick={(event) => event.stopPropagation()}
          initial={{ opacity: 0, y: 28, scale: 0.98, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 16, scale: 0.98, filter: "blur(8px)" }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <img className="news-article-image" src={article.modalImage || article.image} alt={`${article.title} news image`} />
          <div className="news-article-copy">
            <h2 id="news-article-title">{article.title}</h2>
            <p>{article.article}</p>
            {article.href && (
              <a href={article.href} target="_blank" rel="noreferrer">
                {article.linkLabel || "Open original post"}
              </a>
            )}
          </div>
        </motion.article>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

function NewsPage() {
  const [activeArticle, setActiveArticle] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  const featuredNewsItems = olderNewsItems.slice(0, 4);
  const featuredItem = featuredNewsItems[featuredIndex];
  const showPreviousFeaturedNews = () => {
    setFeaturedIndex((currentIndex) =>
      (currentIndex - 1 + featuredNewsItems.length) % featuredNewsItems.length
    );
  };
  const showNextFeaturedNews = () => {
    setFeaturedIndex((currentIndex) => (currentIndex + 1) % featuredNewsItems.length);
  };

  useEffect(() => {
    if (!activeArticle) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveArticle(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeArticle]);

  useEffect(() => {
    if (isFeaturedPaused) return undefined;

    const switchFeaturedNews = window.setInterval(() => {
      showNextFeaturedNews();
    }, 5000);

    return () => window.clearInterval(switchFeaturedNews);
  }, [featuredNewsItems.length, isFeaturedPaused]);

  return (
    <main className="news-page">
      <section className="news-hero" aria-labelledby="news-page-title">
        <Reveal className="news-hero-media">
          <button
            type="button"
            className="news-feature-button news-feature-image-button"
            onClick={() => setActiveArticle(featuredItem)}
            aria-label={`Read featured news: ${featuredItem.title}`}
          >
            <MotionImage
              className="news-hero-image"
              src={featuredItem.image}
              alt={`${featuredItem.title} featured image`}
              parallax
            />
          </button>
        </Reveal>

        <Reveal className="news-feature-copy">
          <button
            type="button"
            className="news-feature-button news-feature-copy-button"
            onClick={() => setActiveArticle(featuredItem)}
            aria-label={`Read featured news: ${featuredItem.title}`}
          >
            <p id="news-page-title" className="page-kicker">Featured News</p>
            <h1>{featuredItem.title}</h1>
            <p>{featuredItem.summary}</p>
          </button>
          <div className="news-feature-controls" aria-label="Featured news controls">
            <button type="button" onClick={showPreviousFeaturedNews} aria-label="Previous featured news">
              ‹
            </button>
            <button
              type="button"
              onClick={() => setIsFeaturedPaused((isPaused) => !isPaused)}
              aria-label={isFeaturedPaused ? "Play featured news" : "Pause featured news"}
            >
              {isFeaturedPaused ? "▶" : "Ⅱ"}
            </button>
            <button type="button" onClick={showNextFeaturedNews} aria-label="Next featured news">
              ›
            </button>
          </div>
        </Reveal>
      </section>

      <section className="news-archive" aria-labelledby="older-news-title">
        <Reveal as="h2" id="older-news-title" className="page-kicker news-archive-title">
          N E W S
        </Reveal>
        <Stagger className="news-grid">
          {olderNewsItems.map((item, index) => (
            <StaggerItem as="article" className="news-card" key={item.title}>
              <motion.button
                type="button"
                className="news-card-button"
                onClick={() => setActiveArticle(item)}
                aria-label={`Read news article: ${item.title}`}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="news-card-media">
                  <img src={item.image} alt={`${item.title} thumbnail`} loading="lazy" decoding="async" />
                  <span>{index + 1}</span>
                </div>
                <div className="news-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="news-card-read">Read brief article</span>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <NewsArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-page-title">
        <Reveal className="about-intro">
          <p className="page-kicker">A B O U T</p>
          <h1 id="about-page-title">Mostafa Alani</h1>
          <p className="about-lede">Architect, educator, and researcher working across professional practice, computational design, digital fabrication, and culturally grounded architectural inquiry.</p>
        </Reveal>
        <MotionImage className="about-portrait" src="assets/home/about-portrait.jpeg" alt="Portrait of Mostafa Alani" parallax />
      </section>

      <section className="about-bio-grid" aria-label="Extended biography">
        <Reveal className="about-bio-main">
          <p>Mostafa Alani is a licensed architect in Iraq with more than sixteen years of experience in residential, commercial, and public architecture. His professional work spans independent practice, collaborative design development, and the leadership of architectural and engineering teams across institutional, consultancy-based, and competition-driven projects.</p>
          <p>His work connects architectural practice with research in computational design, architectural geometry, digital fabrication, and responsive spatial systems. Across professional and academic contexts, he is interested in how design processes can become more adaptive, precise, and culturally meaningful while remaining connected to material practice and environmental performance.</p>
          <p>As an educator, Alani teaches design studios, digital manufacturing, computational design methods, and research-driven architectural thinking. His teaching emphasizes hands-on experimentation, iterative making, and the translation of abstract design systems into physical prototypes, buildings, and public-facing spatial proposals.</p>
          <p>His research and creative work investigate generative design, algorithmic methods, geometric pattern systems, fabrication workflows, and socio-environmental performance. Alongside teaching and scholarship, he has participated in international architectural competitions, with work recognized for design quality, conceptual strength, and spatial clarity.</p>
        </Reveal>

        <Stagger className="about-bio-side">
          <StaggerItem>
            <h2>Focus</h2>
            <p>Architecture, computational design, digital fabrication, residential and civic work, research methods, and architectural education.</p>
          </StaggerItem>
          <StaggerItem>
            <h2>Teaching</h2>
            <p>Design studios, digital manufacturing workshops, visual communication, and seminars connecting theory, software, fabrication, and physical models.</p>
          </StaggerItem>
          <StaggerItem>
            <h2>Practice</h2>
            <p>Professional experience across residential, commercial, public, and institutional projects, including design leadership and collaborative project development.</p>
          </StaggerItem>
        </Stagger>
      </section>
    </main>
  );
}

function FeatureSection({ id, title, media, src, children, large = false, reverse = false, imageClass = "" }) {
  const visual =
    media === "video" ? (
      <MotionVideo className="work-video" src={src} label={`${title} preview`} parallax />
    ) : (
      <MotionImage className={`${imageClass} teaching-image`} src={src} alt={`${title} preview`} parallax />
    );

  if (large) {
    return (
      <Reveal as="section" id={id} className="feature feature-large" aria-labelledby={`${id}-title`}>
        <figure>
          {visual}
          <figcaption>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{children}</p>
          </figcaption>
        </figure>
      </Reveal>
    );
  }

  return (
    <section id={id} className={`feature feature-split ${reverse ? "reverse" : ""}`} aria-labelledby={`${id}-title`}>
      {reverse && (
        <Reveal className="feature-copy">
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{children}</p>
        </Reveal>
      )}
      {visual}
      {!reverse && (
        <Reveal className="feature-copy">
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{children}</p>
        </Reveal>
      )}
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <Reveal className="contact-intro">
        <p className="contact-kicker">C O N T A C T</p>
        <h2 id="contact-title">Start a conversation</h2>
        <p>For academic collaborations, lectures, workshops, professional inquiries, or general correspondence.</p>
      </Reveal>

      <Stagger as="form" className="contact-form" aria-label="Contact form">
        <StaggerItem className="form-grid">
          <label><span>Name *</span><input name="name" type="text" autoComplete="name" required /></label>
          <label><span>Email *</span><input name="email" type="email" autoComplete="email" required /></label>
        </StaggerItem>
        <StaggerItem className="form-grid">
          <label><span>Affiliation</span><input name="affiliation" type="text" autoComplete="organization" /></label>
          <label>
            <span>Inquiry Type *</span>
            <select name="inquiry" required defaultValue="">
              <option value="" disabled>Select one</option>
              <option>Academic collaboration</option>
              <option>Lecture or speaking invitation</option>
              <option>Teaching or workshop</option>
              <option>Professional practice inquiry</option>
              <option>Media or publication</option>
              <option>General message</option>
            </select>
          </label>
        </StaggerItem>
        <StaggerItem as="label"><span>Subject</span><input name="subject" type="text" /></StaggerItem>
        <StaggerItem as="label"><span>Message *</span><textarea name="message" rows="7" required /></StaggerItem>
        <StaggerItem as="p" className="form-note">Your message will be used only to respond to your inquiry. Backend delivery will be connected later.</StaggerItem>
        <StaggerItem>
          <motion.button type="submit" whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            Submit
          </motion.button>
        </StaggerItem>
      </Stagger>
    </section>
  );
}

const research2GalleryItems = [
  ["R 1.jpg", "R 1 - Large.jpg"],
  ["R 2.jpg", "R 2 - Large.jpg"],
  ["R 6.jpg", "R 6 - Large.jpg"],
  ["R 4.jpg", "R 4 - Large.jpg"],
  ["R 5.jpg", "R 5 - Large.jpg"],
  ["R 3.jpg", "R 3 - Large.jpg"],
  ["R 7.jpg", "R 7 - Large.jpg"],
  ["R 8.png", "R 8 - Large.jpg"],
].map(([thumbName, largeName], index) => ({
  src: `assets/research/gallery/${thumbName}`,
  fullSrc: `assets/research/gallery/${largeName}`,
  alt: `Research gallery image ${index + 1}`,
}));

function ImageLightbox({ activeImage, onClose }) {
  if (!activeImage) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="practic2-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={activeImage.alt}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.button
          type="button"
          className="practic2-lightbox-close"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Close
        </motion.button>
        <motion.img
          src={activeImage.fullSrc}
          alt={activeImage.alt}
          onClick={(event) => event.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

function ResearchPage() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveImage(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeImage]);

  return (
    <main className="research-page">
      <section className="research-hero" aria-labelledby="research-page-title">
        <MotionVideo className="research-hero-video" src="assets/research/hero.mp4" label="Animated research work preview" parallax />
        <Reveal className="research-focus">
          <div>
            <h1 id="research-page-title" className="page-kicker">R E S E A R C H</h1>
            <p>Dr. Alani’s research focuses on computational design, artificial intelligence, and digital tools as methods for expanding architectural exploration, analysis, and decision-making. His work examines tessellations through a computational lens, using them to investigate geometric logic, generative design processes, and new possibilities for architectural form and spatial organization. He also investigates responsive and reconfigurable architectural systems, including adaptive components that respond to social, environmental, and spatial conditions. Across these areas, his research explores how computational and intelligent systems can engage climate, culture, and social context while informing context-responsive architectural design.</p>
          </div>
        </Reveal>
      </section>

      <section className="research-gallery-section" aria-labelledby="selected-research-title">
        <Reveal as="h2" id="selected-research-title" className="page-kicker research-gallery-title">
          Selected Research
        </Reveal>
        <div className="practic2-gallery research-gallery" aria-label="Research image gallery">
          {research2GalleryItems.map((item) => (
            <motion.button
              key={item.src}
              type="button"
              className="practic2-gallery-item"
              onClick={() => setActiveImage(item)}
              aria-label={`Open enlarged image: ${item.alt}`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </motion.button>
          ))}
        </div>
      </section>

      <ImageLightbox activeImage={activeImage} onClose={() => setActiveImage(null)} />

      <section className="publications" aria-labelledby="publications-title">
        <Reveal as="p" className="page-kicker">P U B L I C A T I O N S</Reveal>
        <h1 id="publications-title">Publications</h1>
        {publications.map((group) => (
          <PublicationGroup key={group.title} group={group} />
        ))}
      </section>
    </main>
  );
}

function PublicationGroup({ group }) {
  return (
    <Reveal as="section" className="publication-group">
      <h2>{group.title}</h2>
      <ol className="publication-list">
        {group.items.map((item) => (
          <motion.li key={`${item.year}-${item.text}`} whileHover={{ x: 4 }}>
            <time>{item.year}</time>
            <p>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer">{item.text}</a>
              ) : (
                item.text
              )}
            </p>
          </motion.li>
        ))}
      </ol>
    </Reveal>
  );
}

const teachingGalleryItems = [
  ["A - L.jpg", "A.jpg", "Selected teaching work image 1"],
  ["B - L.jpg", "B.jpg", "Selected teaching work image 2"],
  ["C - L.jpg", "C.jpg", "Selected teaching work image 3"],
  ["D - L.jpg", "D.jpg", "Selected teaching work image 4"],
  ["E - L.jpg", "E.jpg", "Selected teaching work image 5"],
  ["F - L.jpg", "F.jpg", "Selected teaching work image 6"],
  ["G - L.jpg", "G.jpg", "Selected teaching work image 7"],
  ["H - L.jpg", "H.jpg", "Selected teaching work image 8"],
].map(([thumbName, fullName, alt]) => ({
  src: `assets/teaching/gallery/${thumbName}`,
  fullSrc: `assets/teaching/gallery/${fullName}`,
  alt,
}));

function TeachingPage() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveImage(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeImage]);

  return (
    <main className="teaching-page teaching-editorial" aria-label="Teaching">
      <section className="teaching-hero" aria-labelledby="teaching-page-title">
        <MotionVideo className="teaching-hero-video" src="assets/teaching/hero.mp4" label="Teaching work preview" parallax />

        <Reveal className="teaching-focus">
          <div className="teaching-intro-grid">
            <div>
            <h1 id="teaching-page-title" className="page-kicker">T E A C H I N G</h1>
            <p>Dr. Alani’s teaching bridges architectural design, computational thinking, computer applications, digital fabrication, structures, and theory. His pedagogy emphasizes connecting students’ prior experiences to new knowledge, helping them understand the larger logic of a course while developing the skills to move from research and analysis into design experimentation. In studio and technology-based courses, he encourages students to identify constraints, establish rules, test design variations, and use analytics as a generative design method. His teaching approach combines interactive lectures, discussion, problem-based projects, and constructive feedback to help students clarify the “why” and “how” of their design work.</p>
            </div>
            <MotionImage className="teaching-intro-side-image" src="assets/teaching/intro.jpg" alt="Workshop instruction with students and digital fabrication tools" />
          </div>
        </Reveal>
      </section>

      <section className="teaching-gallery-section" aria-labelledby="selected-teaching-title">
        <Reveal as="h2" id="selected-teaching-title" className="page-kicker teaching-gallery-title">
          Selected Teaching
        </Reveal>
        <div className="practic2-gallery teaching-gallery" aria-label="Teaching image gallery">
          {teachingGalleryItems.map((item) => (
            <motion.button
              key={item.src}
              type="button"
              className="practic2-gallery-item"
              onClick={() => setActiveImage(item)}
              aria-label={`Open enlarged image: ${item.alt}`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </motion.button>
          ))}
        </div>
      </section>

      <ImageLightbox activeImage={activeImage} onClose={() => setActiveImage(null)} />
    </main>
  );
}

const practic2GalleryItems = [
  ["1.jpg", "1 - Large.jpg"],
  ["2.jpg", "2 - Large.jpg"],
  ["3.jpg", "3 - Large.jpg"],
  ["4 - Large - Copy.jpg", "4 - Large.jpg"],
  ["5.jpg", "5 - Large.jpg"],
  ["6.jpg", "6 - Large.jpg"],
  ["7.jpg", "7 - Large.jpg"],
  ["8.png", "8 - Large.jpg"],
  ["9.png", "9 - Large.jpg"],
  ["10.jpg", "10 - Large.jpg"],
  ["11.jpg", "11 - Large.jpg"],
  ["12.jpg", "12 - Large.jpg"],
  ["13.png", "13 - Large.jpg"],
  ["14.jpeg", "14 - Large.jpg"],
  ["15.jpg", "15 - Large.jpg"],
  ["16.jpg", "16 - Large.jpg"],
  ["17.jpg", "17 - Large.jpg"],
  ["18.png", "18 - Large.jpg"],
  ["19.png", "19 - Large.jpg"],
  ["20.png", "20 - Large.jpg"],
].map(([thumbName, largeName], index) => ({
  src: `assets/practice/gallery/${thumbName}`,
  fullSrc: `assets/practice/gallery/${largeName}`,
  alt: `Practice gallery image ${index + 1}`,
}));

function Practic2Page() {
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveImage(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeImage]);

  return (
    <main className="practice-page practice-editorial practic2-page">
      <h1 id="practic2-page-title">Practice</h1>

      <Reveal as="section" className="practice-portfolio-hero practic2-hero" aria-label="Practic2 hero video">
        <MotionVideo className="practice-hero-video" src="assets/practice/Practice.mp4" label="Practice project video" />
      </Reveal>

      <Reveal className="practice-copy practice-intro-copy practic2-intro-copy">
        <p className="page-kicker">P R O F E S S I O N A L&nbsp;&nbsp;P R A C T I C E</p>
        <p>Mostafa Alani is a licensed architect in Iraq and a LEED Green Associate with professional experience in residential, commercial, and educational projects. His practice background includes architectural design, design leadership, consulting work, and participation in renovation and building development projects in Iraq. Alani has participated in several architectural competitions, both individually and collaboratively, and his work has been recognized for design excellence.</p>
      </Reveal>

      <section className="practic2-gallery" aria-label="Practice image gallery">
        {practic2GalleryItems.map((item) => (
          <motion.button
            key={item.src}
            type="button"
            className="practic2-gallery-item"
            onClick={() => setActiveImage(item)}
            aria-label={`Open enlarged image: ${item.alt}`}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </motion.button>
        ))}
      </section>

      <ImageLightbox activeImage={activeImage} onClose={() => setActiveImage(null)} />
    </main>
  );
}

function PracticePage() {
  return (
    <main className="practice-page practice-editorial">
      <h1 id="practice-page-title">Professional Practice</h1>

      <Reveal as="section" className="practice-portfolio-hero" aria-label="Commercial practice hero">
        <MotionVideo className="practice-hero-video" src="assets/practice/Practice.mp4" label="Practice project video" />
      </Reveal>

      <Reveal className="practice-copy practice-intro-copy">
        <p>Mostafa Alani is a licensed architect in Iraq with more than sixteen years of experience in residential, commercial, and public architecture. His professional work spans independent practice, collaborative design development, and the leadership of architectural and engineering teams across a range of institutional and consultancy-based projects. Alongside practice, he has participated in international architectural competitions, with work recognized for its design quality and conceptual strength.</p>
      </Reveal>

      <section className="practice-story practice-two-column practice-commercial-lead" aria-labelledby="maxi-title">
        <div>
          <MotionImage className="practice-isometric-image" src="assets/practice/maxi-mall.jpg" alt="Maxi Mall architectural massing model" />
          <Reveal className="practice-copy practice-tight-copy">
            <h2 id="maxi-title">Maxi Mall Commercial Study</h2>
            <p>A commercial frontage study focused on massing clarity, active street edges, and a direct relationship between retail visibility and pedestrian movement.</p>
          </Reveal>
        </div>
        <MotionImage className="practice-tall-image" src="assets/practice/1.jpg" alt="Maxi Mall exterior rendering" />
      </section>

      <section className="practice-story practice-two-column practice-iraqia-block" aria-labelledby="iraqia-title">
        <MotionImage className="practice-square-image" src="assets/practice/Iraqia.jpg" alt="Iraqia architectural facade rendering" />
        <div>
          <Reveal className="practice-copy practice-tight-copy">
            <h2 id="iraqia-title">Iraqia Civic Facade Study</h2>
            <p>A civic architectural study exploring vertical rhythm, ceremonial entry, and facade depth through rendered views and isometric massing.</p>
          </Reveal>
          <MotionImage className="practice-iraqia-iso-image" src="assets/practice/Iraqia iso.jpg" alt="Iraqia isometric architectural model" />
        </div>
      </section>

      <section className="practice-story practice-full-width" aria-labelledby="pedestrian-bridge-title">
        <Reveal className="practice-copy practice-wide-copy">
          <h2 id="pedestrian-bridge-title">Pedestrian Bridge Design</h2>
          <p>A bridge concept developed as both infrastructure and urban object, combining continuous pedestrian movement with elevated views, shaded circulation, and a clear structural identity across a major roadway.</p>
        </Reveal>
        <MotionImage className="practice-bridge-image" src="assets/practice/Pedestrian Bridge Design 02_4.jpg" alt="Pedestrian bridge design over roadway" />
        <div className="practice-bridge-pair">
          <MotionImage src="assets/practice/Pedestrian Bridge Design 02_6.jpg" alt="Pedestrian bridge components diagram" />
          <MotionImage src="assets/practice/Pedestrian Bridge Design 02_7.jpg" alt="Pedestrian bridge crossing plan diagram" />
        </div>
      </section>

      <section className="practice-story practice-two-column practice-parliament-block" aria-labelledby="parliament-title">
        <MotionImage className="practice-parliament-image" src="assets/practice/P.png" alt="Iraqi Parliament facade rendering" />
        <Reveal className="practice-copy practice-tight-copy">
          <h2 id="parliament-title">Iraqi Parliament Facade Study</h2>
          <p>A formal facade study that uses layered screens, civic scale, and a pronounced entry sequence to establish a strong public presence while referencing regional geometric language.</p>
        </Reveal>
      </section>

      <PracticeFullProject
        title="Landscape Cultural Complex"
        id="landscape-complex-title"
        text="A landscape-driven civic proposal that uses water, planted edges, and flowing circulation to shape arrival, public gathering, and movement around a sculptural architectural form."
        lead={<MotionImage className="practice-landscape-image" src="assets/practice/ChatGPT Image May 28, 2026, 09_09_04 AM.png" alt="Aerial architectural complex in a landscaped water setting" />}
      >
        <div className="practice-landscape-pair">
          <MotionImage src="assets/practice/ChatGPT Image May 28, 2026, 09_09_48 AM.png" alt="Close aerial view of landscaped waterfront architecture" />
          <MotionImage src="assets/practice/Screenshot 2026-05-28 at 9.49.23ΓÇ»AM.png" alt="Annotated site plan for landscaped waterfront architecture" />
        </div>
      </PracticeFullProject>

      <section className="practice-story practice-veiled-section" aria-labelledby="veiled-cube-title">
        <MotionVideo className="practice-veiled-hero" src="assets/practice/veiled-cube.mp4" label="The Veiled Cube residence video" />
        <div className="practice-veiled-copy-row">
          <Reveal className="practice-copy practice-tight-copy">
            <h2 id="veiled-cube-title">The Veiled Cube</h2>
            <p>This compact single-family residence was designed to maximize spatial efficiency while enhancing fluidity, privacy, and environmental integration. A distinctive facade screen filters views to the street, balancing privacy with natural light and ventilation.</p>
          </Reveal>
          <MotionImage className="practice-drawing-image" src="assets/practice/2.jpg" alt="Axonometric drawing of The Veiled Cube residence" />
        </div>
        <MotionImage className="practice-plans-image" src="assets/practice/Plans.jpg" alt="The Veiled Cube floor plans from first to fourth floor" />
      </section>

      <section className="practice-story practice-story-grid" aria-label="El Mosawi Residence">
        <MotionImage className="practice-replacement-image" src="assets/practice/portfolio/placeholder-3-residence.jpeg" alt="El Mosawi residence facade rendering" />
        <Reveal as="article" className="practice-side-card">
          <MotionImage className="practice-plan-image" src="assets/practice/portfolio/placeholder-4-plan.jpeg" alt="Residential floor plan" />
          <MotionImage className="practice-side-image" src="assets/practice/portfolio/placeholder-5-render.jpeg" alt="Residential exterior rendering" />
          <div className="practice-copy">
            <h2>El Mosawi Residence</h2>
            <p>A compact single-family residence focused on spatial efficiency, facade clarity, privacy, and carefully controlled relationships between street, threshold, and interior life.</p>
          </div>
        </Reveal>
      </section>

      <section className="practice-story practice-reference-section" aria-labelledby="al-faris-title">
        <Reveal className="practice-reference-left">
          <div className="practice-copy practice-reference-copy">
            <h2 id="al-faris-title">Al-Faris Residential Spine</h2>
            <p>This high-density residential complex organizes eight residential towers around a central landscaped spine. The proposal balances efficient unit planning, communal green space, and visual relief within a dense urban housing environment.</p>
          </div>
        </Reveal>
        <div className="practice-reference-video-frame">
          <MotionVideo className="practice-reference-video" src="assets/practice/practice 2.mp4" label="Al-Faris residential spine video preview" />
        </div>
      </section>

      <Reveal as="section" className="practice-story practice-full-width" aria-label="Al-Faris residential plans and video">
        <div className="practice-plan-stack" aria-label="Al-Faris residential unit plans">
          <MotionImage src="assets/practice/All Plans.png" alt="Al-Faris residential unit plans" />
        </div>
      </Reveal>
    </main>
  );
}

function PracticeFullProject({ title, id, text, lead, children }) {
  return (
    <section className="practice-story practice-full-width" aria-labelledby={id}>
      <Reveal className="practice-copy practice-wide-copy">
        <h2 id={id}>{title}</h2>
        <p>{text}</p>
      </Reveal>
      {lead}
      {children}
    </section>
  );
}

function Footer({ year }) {
  return (
    <footer id="contact" className="site-footer">
      <p>&copy; {year} Mostafa Alani</p>
      <div className="footer-links" aria-label="Contact links">
        <a href="mailto:hello@example.com">Email</a>
        <a href="https://www.linkedin.com/" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Shell />
  </React.StrictMode>
);

