import { MotionValue, motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

type SkillsProps = {
    isSkillsInView: boolean;
    isMobile: boolean;
    backgroundGradient: MotionValue<string>;
};

const Skills: React.FC<SkillsProps> = ({
    isSkillsInView,
    isMobile,
    backgroundGradient,
}) => {
    const controls = useAnimationControls();
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (isSkillsInView && !hasAnimated) {
            controls.start("visible");
            setHasAnimated(true);
        } else if (!isSkillsInView && hasAnimated) {
            controls.start("hidden");
            setHasAnimated(false);
        }
    }, [isSkillsInView, controls, hasAnimated]);

    const skillCategories = [
        {
            title: "Programming Languages",
            items: ["Java", "Python", "Go", "JavaScript", "TypeScript", "C++"],
        },
        {
            title: "Frameworks & Libraries",
            items: [
                "Spring Boot",
                "Spring Security",
                "Spring Data JPA",
                "Spring Batch",
                "Hibernate",
                "FastAPI",
                "Node.js",
                "React",
                "Next.js",
                "Prisma",
            ],
        },
        {
            title: "Databases",
            items: ["PostgreSQL", "MySQL", "MongoDB"],
        },
        {
            title: "Cloud, DevOps & Tools",
            items: [
                "Azure",
                "AWS S3",
                "Docker",
                "Kubernetes",
                "Jenkins",
                "GitHub Actions",
                "NGINX",
                "Prometheus",
                "Grafana",
                "Linux",
                "Git",
                "Maven",
                "JUnit",
            ],
        },
        {
            title: "Practices",
            items: [
                "Agile / Scrum",
                "REST API Design",
                "Code Reviews",
                "Unit Testing (JUnit)",
                "CI/CD",
            ],
        },
    ];

    const certificates = [
        "Microsoft Certified: SC-900 (Security, Compliance, and Identity Fundamentals)",
        "Microsoft Certified: AZ-900 (Azure Fundamentals)",
        "NVIDIA DLI: Fundamentals of Deep Learning (Machine Learning)",
        "Cisco Networking Academy: Introduction to Cybersecurity",
    ];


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
                useNativeDriver: true,
            },
        }),
    };

    return (
        <motion.div
            style={{ background: backgroundGradient }}
            className="w-screen min-h-screen flex justify-center items-center relative z-10 py-20"
        >
            <motion.div
                initial={isMobile ? "visible" : "hidden"}
                animate={controls}
                className="max-w-[1000px] px-4 w-full"
            >
                <motion.h2
                    custom={0}
                    variants={fadeInUpVariants}
                    className="khula-bold text-5xl mb-12 text-center"
                >
                    Skills & Certificates
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Skills Column */}
                    <motion.div
                        variants={fadeInUpVariants}
                        custom={1}
                        className="flex flex-col gap-8"
                    >
                        <h3 className="khula-semibold text-3xl mb-4">Technical Skills</h3>
                        {skillCategories.map((category, index) => (
                            <div key={index}>
                                <h4 className="poppins-medium text-xl text-gray-2 mb-3">
                                    {category.title}
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {category.items.map((item, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-gray-1/10 border border-gray-1 rounded-full poppins-light text-sm text-gray-3 hover:border-gray-3 transition-colors cursor-default"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Certificates & Languages Column */}
                    <motion.div
                        variants={fadeInUpVariants}
                        custom={2}
                        className="flex flex-col gap-8"
                    >
                        <div>
                            <h3 className="khula-semibold text-3xl mb-4">Certificates</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-3 poppins-light">
                                {certificates.map((cert, index) => (
                                    <li key={index} className="leading-relaxed">
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="khula-semibold text-3xl mb-4">Languages</h3>
                            <ul className="space-y-2 text-gray-3 poppins-light">
                                <li>
                                    <span className="poppins-medium text-gray-2">English:</span>{" "}
                                    CEFR - C1
                                </li>
                                <li>
                                    <span className="poppins-medium text-gray-2">German:</span> A2, currently improving toward B1
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Skills;
