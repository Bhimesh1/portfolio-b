import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  MotionValue,
  motion,
  AnimatePresence,
  useSpring,
  useAnimationControls,
} from "framer-motion";
import { useIsTouchDevice } from "../../hooks/useIsTouchDevice";
import Curve from "./Curve";
import Overlay from "./Overlay";
import { X } from "lucide-react";
import { useLenis } from "@studio-freight/react-lenis";

type ProjectsSectionProps = {
  isProjectsInView: boolean;
  isMobile: boolean;
  backgroundGradient: MotionValue<string>;
};

export type Project = {
  number: string;
  title: string;
  category: string;
  year: string;
  image: string;
  imageDetail: string;
  description: string;
  technologies: { frontend: string; backend: string };
  color: string;
  link: string;
};

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: custom * 0.2,
      type: "tween",
      useNativeDriver: true
    },
  }),
  exit: {
    opacity: 0,
    y: 50,
    transition: {
      duration: 0.4,
      ease: "easeIn",
      type: "tween",
      useNativeDriver: true
    },
  },
};

const Projects: React.FC<ProjectsSectionProps> = ({
  isProjectsInView,
  isMobile,
  backgroundGradient,
}) => {
  const itemsRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isScrolling, setIsScrolling] = useState(false);

  const isTouchDevice = useIsTouchDevice();

  const projectsControls = useAnimationControls();
  const [hasAnimated, setHasAnimated] = useState(false);

  const PREVIEW_HEIGHT = 200;
  const PREVIEW_WIDTH = 385;

  const cursorX = useSpring(0, { stiffness: 200, damping: 50 });
  const cursorY = useSpring(0, { stiffness: 200, damping: 50 });

  const updateCursorPosition = useCallback(
    (clientX: number, clientY: number) => {
      cursorX.set(clientX);
      cursorY.set(clientY);
    },
    [cursorX, cursorY],
  );

  const projects: Project[] = [
    {
      number: "01",
      title: "PartyOrder",
      category: "Event Menu & Order Platform",
      year: "2026",
      image: "./img/partyOrder/landingPage.png",
      imageDetail: "./img/partyOrder/app.png",
      description:
        "Built and deployed a full-stack system to streamline group food ordering through a centralized, shareable workflow. Implemented AI-assisted menu ingestion to convert PDFs/images into editable menu data, reducing manual setup effort. Developed responsive ordering and admin workflows for guest order management and PDF-based restaurant summaries. Built a responsive landing page enabling users to explore the product and directly access the live ordering system.",
      technologies: {
        frontend: "Next.js, TypeScript, Tailwind CSS",
        backend: "Prisma, PostgreSQL, NextAuth",
      },
      color: "249, 115, 22",
      link: "https://menurelay-landing-page.onrender.com/",
    },
    {
      number: "02",
      title: "Portfolio Website",
      category: "Web Development",
      year: "2025",
      image: "./img/portfolio/landing.webp",
      imageDetail: "./img/portfolio/about.webp",
      description:
        "Created a responsive, user-friendly portfolio in React.js, structured to clearly present skills, experience, and projects with GitHub links and smooth navigation across devices. Built with Framer Motion animations, Tailwind CSS, and a scroll-driven color transition system.",
      color: "255, 255, 255",
      technologies: {
        frontend: "React, TailwindCSS, Framer Motion",
        backend: "N/A",
      },
      link: "https://github.com/Bhimesh1/Portfolio_web",
    },
    {
      number: "03",
      title: "Tic-Tac-Toe",
      category: "Game Development",
      year: "2025",
      image: "./img/tictactoe/landing.svg",
      imageDetail: "./img/tictactoe/gameplay.svg",
      description:
        "Built a modular, UI-independent game engine in Java that cleanly separates core logic from interfaces, enabling the same functionality to be reused across multiple platforms with minimal changes. Delivered three independent frontends (CLI, Swing GUI, and Web UI) demonstrating platform flexibility and reducing development effort by eliminating duplicate business logic. Strengthened reliability through automated unit testing, Docker-based packaging, and structured technical documentation.",
      technologies: {
        frontend: "Java Swing, Web UI",
        backend: "Java, Maven, JUnit, Docker, Docker Compose",
      },
      color: "121, 35, 208",
      link: "https://github.com/Bhimesh1/tictactoe",
    },
    {
      number: "04",
      title: "RedKart",
      category: "E-Commerce Platform",
      year: "2025",
      image: "./img/redkart/landing.svg",
      imageDetail: "./img/redkart/dashboard.svg",
      description:
        "Built a full-stack e-commerce system featuring product management, shopping cart, and secure checkout flow. Automated CI/CD pipelines using Jenkins and Docker, reducing deployment time by 70%. Designed a responsive UI using Thymeleaf and modularized backend services for scalability.",
      technologies: {
        frontend: "Thymeleaf, HTML/CSS",
        backend: "Java, Spring Boot, H2 DB, Jenkins, Docker",
      },
      color: "239, 68, 68",
      link: "https://github.com/Bhimesh1/RedKart",
    },
    {
      number: "05",
      title: "Personal Finance Tracker",
      category: "Fintech",
      year: "2024",
      image: "./img/financetracker/landing.svg",
      imageDetail: "./img/financetracker/dashboard.svg",
      description:
        "Developed a full-stack finance management app with multi-account tracking, budgeting, and analytics dashboard. Built REST APIs with JWT authentication and integrated automated updates and threshold alerts. Deployed via Docker and GitHub Actions CI/CD, achieving consistent, zero-downtime releases.",
      technologies: {
        frontend: "React",
        backend: "Java, Spring Boot, Spring Security, PostgreSQL, Docker",
      },
      color: "0, 122, 255",
      link: "https://github.com/Bhimesh1/finance-tracker",
    },
    {
      number: "06",
      title: "AI FacePoint",
      category: "AI / Machine Learning",
      year: "2023",
      image: "./img/AiFacePoint/image_1.png",
      imageDetail: "./img/AiFacePoint/image_2.png",
      description:
        "Developed an AI-powered face detection system with real-time face tracking from webcam. Implemented Haar Cascade object detection algorithm with OpenCV library for live video processing and face detection, developed using Python and JavaScript in a Google Colab environment.",
      technologies: {
        frontend: "JavaScript",
        backend: "Python, OpenCV, Haar Cascade, Google Colab, Jupyter Notebook",
      },
      color: "200, 200, 200",
      link: "https://github.com/Bhimesh1/AI-FacePoint",
    },
    {
      number: "07",
      title: "DeBallot",
      category: "Blockchain",
      year: "2022",
      image: "./img/deballot/landing.svg",
      imageDetail: "./img/deballot/voting.svg",
      description:
        "Built a blockchain-based e-voting platform using NEAR Protocol to ensure tamper-proof, transparent, and decentralized vote tracking. Developed smart contracts in TypeScript with a React Bootstrap frontend and Node.js backend, focusing on security and verifiable results. Published research on the project at Shaastrarth 2022 (7th International Conference, EasyChair).",
      technologies: {
        frontend: "React Bootstrap, HTML, CSS, JavaScript",
        backend: "NEAR Protocol, TypeScript, Node.js",
      },
      color: "100, 100, 100",
      link: "https://github.com/Bhimesh1/Deballot",
    },
  ];

  useEffect(() => {
    if (isProjectsInView && !hasAnimated) {
      projectsControls.start("visible");
      setTimeout(() => {
        setHasAnimated(true);
      }, 500);
    } else if (!isProjectsInView && hasAnimated) {
      projectsControls.start("hidden");
      setHasAnimated(false);
    }
  }, [isProjectsInView, projectsControls, hasAnimated, setHasAnimated]);

  // ----- Hover effect ----- //

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      updateCursorPosition(e.clientX, e.clientY);
    },
    [updateCursorPosition],
  );

  const handleScroll = useCallback(() => {
    setIsScrolling(true);
    setTimeout(() => setIsScrolling(false), 100); // Debounce scrolling state
  }, []);

  useEffect(() => {
    if (isMobile) return;

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    const items = itemsRef.current;
    const onItemsLeave = () => setActiveIndex(-1);
    items?.addEventListener("mouseleave", onItemsLeave);

    const checkHover = () => {
      if (!items || !isScrolling) return;

      const hoverItem = document.elementFromPoint(
        cursorX.get(),
        cursorY.get(),
      );
      const projectItem = hoverItem?.closest(".project-item");
      if (projectItem) {
        const index = Array.from(items.children).indexOf(
          projectItem as Element,
        );
        setActiveIndex(index);
      } else {
        setActiveIndex(-1);
      }
    };

    const scrollCheckInterval = setInterval(checkHover, 100);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      items?.removeEventListener("mouseleave", onItemsLeave);
      clearInterval(scrollCheckInterval);
    };
  }, [isMobile, handleMouseMove, handleScroll, cursorX, cursorY, isScrolling]);

  // ----- Overlay ----- //

  const [isOverlayVisible, setIsOverlayVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContentVisible, setIsContentVisible] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsOverlayVisible(true);
  };

  const closeOverlay = () => {
    setIsContentVisible(false);
    setTimeout(() => {
      setIsOverlayVisible(false);
    }, 800);
  };

  const lenis = useLenis();

  useEffect(() => {
    if (isOverlayVisible) {
      lenis?.stop();
      document.documentElement.style.overflowY = "hidden";
      const timer = setTimeout(() => {
        setIsContentVisible(true);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      lenis?.start();
      document.documentElement.style.overflowY = "auto";
    }
  }, [isOverlayVisible]);

  // ----- Image Preloading ----- //

  useEffect(() => {
    projects.map((project: Project) => {
      const img = new Image();
      img.src = project.image;

      const img2 = new Image();
      img2.src = project.imageDetail;
    });
  }, []);

  const initialState = isMobile ? "visible" : "hidden";

  return (
    <motion.div
      style={{
        background: backgroundGradient,
        zIndex: isOverlayVisible ? 20 : 10,
      }}
      initial={initialState}
      animate={projectsControls}
      className="w-screen min-h-screen flex justify-center flex-col items-center relative z-10"
    >
      {isTouchDevice || (!isTouchDevice && isMobile) ? (
        <motion.div>
          <motion.h2
            custom={0}
            variants={fadeInUpVariants}
            className="poppins-light text-3xl tracking-[calc(3rem * 0.02)] text-center mb-10"
          >
            Selected Projects
          </motion.h2>

          {/* Mobile Version: Card like design */}
          <div className="grid grid-cols-2 grid-flow-row max-sm:grid-cols-1 gap-6 gap-y-32 px-4">
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                className="w-80 max-sm:w-[80vw] flex flex-col gap-y-4 items-center"
                variants={fadeInUpVariants}
                onClick={() => handleProjectClick(project)}
                custom={index + 1}
              >
                <div
                  className="w-80 aspect-[77/44] max-sm:w-[80vw] max-w-full bg-cover bg-center rounded-xl"
                  style={{ backgroundImage: `url('${project.image}')` }}
                ></div>
                <h1 className="khula-regular text-4xl mt-8">{project.title}</h1>
                <hr />
                <div className="flex flex-row justify-between items-center w-full">
                  <p className="poppins-extralight text-lg">
                    {project.category}
                  </p>
                  <p className="poppins-extralight text-lg">{project.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate={projectsControls}
          className="max-w-[1000px] w-full flex justify-center flex-col items-center px-4"
        >
          <motion.h2
            custom={0}
            variants={fadeInUpVariants}
            className="poppins-light text-3xl tracking-[calc(3rem * 0.02)] mb-10"
          >
            Selected Projects
          </motion.h2>

          {hasAnimated && (
            <AnimatePresence>
              {activeIndex !== -1 && (
                <motion.div
                  className="fixed overflow-hidden pointer-events-none z-40 rounded-xl"
                  style={{
                    width: PREVIEW_WIDTH,
                    height: PREVIEW_HEIGHT,
                    left: cursorX,
                    top: cursorY,
                    x: "-50%",
                    y: "-50%",
                  }}
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.2 }}
                  transition={{
                    duration: 0.3,
                    ease: "easeOut",
                  }}
                >
                  <motion.div
                    className="w-full flex flex-col"
                    style={{ height: projects.length * PREVIEW_HEIGHT }}
                    animate={{ y: -PREVIEW_HEIGHT * activeIndex }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    {projects.map((project) => (
                      <img
                        key={project.number}
                        className="w-full shrink-0 object-cover object-top"
                        style={{ height: PREVIEW_HEIGHT }}
                        src={project.image}
                        alt=""
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          <div
            ref={itemsRef}
            className="flex justify-center items-center flex-col w-full"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                className="flex flex-col w-full group project-item cursor-pointer"
                style={{ willChange: "transform, opacity" }}
                onMouseEnter={(e) => {
                  updateCursorPosition(e.clientX, e.clientY);
                  setActiveIndex(index);
                }}
                onMouseMove={(e) => {
                  updateCursorPosition(e.clientX, e.clientY);
                }}
                onClick={() => handleProjectClick(project)}
                variants={fadeInUpVariants}
                custom={index + 1}
              >
                <div className="w-full flex justify-between items-center h-[200px]">
                  <div className="flex justify-start items-start h-fit gap-x-4">
                    <p className="poppins-extralight text-2xl leading-none group-hover:text-gray-2 text-gray-3 transition-colors">
                      {project.number}
                    </p>
                    <h1 className="khula-regular text-6xl tracking-[calc(3.75rem * 0.03)] group-hover:text-gray-2 transition-all group-hover:ml-2">
                      {project.title}
                    </h1>
                  </div>
                  <p className="poppins-extralight text-lg pr-2 group-hover:text-gray-2 group-hover:pr-4 transition-all">
                    {project.category}
                  </p>
                </div>
                <hr className="w-full border-gray-1 group-hover:border-gray-4 transition-colors"></hr>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {(isOverlayVisible || selectedProject) && (
          <>
            <Curve isVisible={isOverlayVisible} />
            <motion.div
              className="fixed inset-0 w-full z-[999] flex items-center justify-center"
              style={{ pointerEvents: isContentVisible ? "auto" : "none" }}
              initial="hidden"
              animate={isOverlayVisible ? "visible" : "exit"}
              exit="exit"
              onTouchStart={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                {isContentVisible && selectedProject && (
                  <Overlay project={selectedProject} isMobile={isMobile} />
                )}
              </AnimatePresence>
            </motion.div>
            {isContentVisible && (
              <button
                onClick={closeOverlay}
                className="fixed z-[9999] top-6 right-6 px-4 py-2 text-light text-xl poppins-regular flex flex-row gap-x-2 items-center"
              >
                <X size={32} />
              </button>
            )}
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Projects;
