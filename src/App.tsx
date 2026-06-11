import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import "./assets/globals.scss";
import Navbar from "./components/hero/Navbar";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import MouseGradient from "./components/MouseGradient";
import { debounce } from "lodash";
import BackgroundSVG from "./components/hero/BackgroundSVG";
import About from "./components/about";
import { useColorAnimation } from "./hooks/useColorAnimation";
import Experience from "./components/experience";
import Education from "./components/education";
import Skills from "./components/skills";
import OpenSource from "./components/opensource";
import Contact from "./components/contact";
import Projects from "./components/projects";
import SectionSpacer from "./components/SectionSpacer";
import { useIsTouchDevice } from "./hooks/useIsTouchDevice";
import Loader from "./components/Loader";
import { ReactLenis } from "@studio-freight/react-lenis";

function App() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const dimensionsRef = useRef({ width: 0, height: 0 });
  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const openSourceRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const isMobile = useMemo(() => window.innerWidth <= 768, []);

  const isTouchDevice = useIsTouchDevice();

  // ----- Dimension update ----- //
  const updateDimensions = useCallback(
    debounce(() => {
      const newDimensions = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      dimensionsRef.current = newDimensions;
      setDimensions(newDimensions);
    }, 200),
    [],
  );

  useEffect(() => {
    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => window.removeEventListener("resize", updateDimensions);
  }, [updateDimensions]);

  // ----- Scroll animations ----- //
  const { scrollYProgress } = useScroll();
  const backgroundGradient = useMotionValue(
    "radial-gradient(circle, #111111 0%, #000000 65%)",
  );
  const textColor = useMotionValue("#FFFFFF");
  const svgOpacity = useMotionValue(1);

  // Pre-compute scroll transforms unconditionally (Rules of Hooks)
  // Finish translating/fading the hero text by the time background is white (7% scroll)
  const heroTranslateY = useTransform(
    scrollYProgress,
    [0, 0.12],
    ["translateY(0px)", "translateY(-200px)"]
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const handleScroll = useCallback(
    (latest: number) => {
      requestAnimationFrame(() => {
        // Transition starts at 2% scroll and is fully white by 7% scroll.
        // This ensures the background is white before the About section enters view,
        // regardless of how long the total page is.
        const progress = !isMobile
          ? Math.max(0, Math.min((latest - 0.02) / 0.05, 1))
          : Math.max(0, Math.min((latest - 0.01) / 0.04, 1));

        const startColor = [0, 0, 0];
        const endColor = [255, 255, 255]; // #FFFFFF

        const interpolateColor = (start: number[], end: number[]): string =>
          start
            .map((channel, i) =>
              Math.round(channel + (end[i] - channel) * progress),
            )
            .join(", ");

        const newGradient = `radial-gradient(circle, rgb(${interpolateColor(
          [17, 17, 17],
          endColor,
        )}) 0%, rgb(${interpolateColor(startColor, endColor)}) 65%)`;
        backgroundGradient.set(newGradient);

        if (progress < 0.1) {
          document.body.style.backgroundColor = "#000000";
          document.getElementById("root")!.style.backgroundColor = "#000000";
          document.documentElement.style.backgroundColor = "#000000";
        } else if (progress > 0.3) {
          document.body.style.backgroundColor = "#ffffff";
          document.getElementById("root")!.style.backgroundColor = "#ffffff";
          document.documentElement.style.backgroundColor = "#ffffff";
        }

        const txtColor = `rgb(${255 - Math.round(255 * progress)}, ${255 - Math.round(255 * progress)
          }, ${255 - Math.round(255 * progress)})`;
        textColor.set(txtColor);
        const newOpacity = 1 - progress * 3;
        svgOpacity.set(newOpacity);
      });
    },
    [isMobile],
  );

  useMotionValueEvent(scrollYProgress, "change", handleScroll);

  // ----- Color Animation ----- //
  const { hue1, hue2 } = useColorAnimation();

  // Animated gradient for hero span (unconditional)
  const heroGradientBg = useTransform(
    [hue1, hue2],
    ([h1, h2]) =>
      `linear-gradient(90deg, hsl(${h1}, 100%, 50%), hsl(${h2}, 100%, 50%))`
  );

  // ----- Loading Animation ----- //
  const [isLoading, setIsLoading] = useState(true);

  const landingSectionVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.1,
        delay: 0.5,
        type: "tween",
        useNativeDriver: true
      },
    },
  };

  const initialState = isMobile ? "visible" : "hidden";

  return (
    <ReactLenis root>
      <Loader onLoadingComplete={() => setIsLoading(false)} />

      <div style={{ visibility: isLoading ? "hidden" : "visible" }}>
        <MouseGradient isMobile={isMobile} />
        <motion.div
          style={{ background: backgroundGradient }}
          className="w-screen overflow-hidden h-screen flex flex-col justify-center items-center "
        >
          <BackgroundSVG
            width={dimensions.width}
            height={dimensions.height}
            isMobile={isMobile}
            svgOpacity={svgOpacity}
            isLoading={isLoading}
          />
          <Navbar />
          <motion.div
            initial={initialState}
            animate={isLoading ? "hidden" : "visible"}
            variants={landingSectionVariants}
            className="flex justify-center items-center relative z-10 flex-col mt-8"
          >
            <motion.h1
              className="md:text-[80px] max-sm:text-[10vw] sm:text-[10vw] max-sm:max-w-sm max-sm:leading-tight text-light khula-extrabold w-[732px] text-center leading-[85px]"
              style={{
                transform: isMobile ? "none" : heroTranslateY,
                opacity: heroOpacity,
                textShadow: "0px 0px 6px rgba(255,255,255,0.25)",
              }}
            >
              Building robust{" "}
              <motion.span
                style={{
                  backgroundImage: heroGradientBg,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                scalable
              </motion.span>{" "}
              systems.
            </motion.h1>
            <motion.p
              className="poppins-regular text-lg mt-4 max-w-[500px] text-gray-2 max-sm:text-[4vw] px-4 text-center leading-[123%]"
              style={{
                transform: isMobile ? "none" : heroTranslateY,
                opacity: heroOpacity,
              }}
            >
              Full-Stack Developer specializing in Java, Spring Boot, React, and
              cloud-native solutions.
            </motion.p>
          </motion.div>
        </motion.div>
        <div ref={aboutRef} id="about">
          <About
            isAboutInView={useInView(aboutRef, { amount: 0.3 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <SectionSpacer height={100} backgroundGradient={backgroundGradient} />

        <div ref={experienceRef} id="experience">
          <Experience
            isExperienceInView={useInView(experienceRef, { amount: 0.3 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <div ref={educationRef} id="education">
          <Education
            isEducationInView={useInView(educationRef, { amount: 0.3 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <div ref={skillsRef} id="skills">
          <Skills
            isSkillsInView={useInView(skillsRef, { amount: 0.3 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <div ref={openSourceRef} id="opensource">
          <OpenSource
            isOpenSourceInView={useInView(openSourceRef, { amount: 0.3 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <SectionSpacer height={300} backgroundGradient={backgroundGradient} />

        <div ref={projectsRef} id="projects" className="relative">
          <Projects
            isProjectsInView={useInView(projectsRef, {
              amount: isTouchDevice ? 0.1 : 0.3,
            })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>

        <div ref={contactRef} id="contact" className="relative">
          <Contact
            isContactInView={useInView(contactRef, { amount: 0.5 })}
            isMobile={isMobile}
            backgroundGradient={backgroundGradient}
          />
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
