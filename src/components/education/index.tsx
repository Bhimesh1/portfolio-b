import { MotionValue, motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

type EducationProps = {
    isEducationInView: boolean;
    isMobile: boolean;
    backgroundGradient: MotionValue<string>;
};

const Education: React.FC<EducationProps> = ({
    isEducationInView,
    isMobile,
    backgroundGradient,
}) => {
    const controls = useAnimationControls();
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (isEducationInView && !hasAnimated) {
            controls.start("visible");
            setHasAnimated(true);
        } else if (!isEducationInView && hasAnimated) {
            controls.start("hidden");
            setHasAnimated(false);
        }
    }, [isEducationInView, controls, hasAnimated]);

    const education = [
        {
            degree: "Masters of Science in Software Technology",
            school: "Hochschule für Technik Stuttgart",
            period: "2023 – 2025",
            location: "Stuttgart, Germany",
            details:
                "Key Subjects: DSA, Software Architecture, Middleware Technology, Software Project Management, Software V&V.",
        },
        {
            degree: "Bachelor of Science in Computer Science",
            school: "University Of Mumbai",
            period: "2019 – 2022",
            location: "Mumbai, India",
            details:
                "Key Subjects: OOP, C++, Python, Java, Linux, AI, Database Systems, .NET, C#, Business Intelligence.",
        },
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
            className="w-screen min-h-[50vh] flex justify-center items-center relative z-10 py-20"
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
                    Education
                </motion.h2>

                <div className="flex flex-col gap-12">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUpVariants}
                            custom={index + 1}
                            className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-gray-1 pb-8 last:border-0"
                        >
                            <div className="md:w-1/3">
                                <h3 className="khula-semibold text-2xl">{edu.school}</h3>
                                <p className="poppins-regular text-gray-3">{edu.period}</p>
                                <p className="poppins-light text-sm text-gray-4">{edu.location}</p>
                            </div>
                            <div className="md:w-2/3">
                                <h4 className="poppins-medium text-xl mb-2 text-gray-2">{edu.degree}</h4>
                                <p className="poppins-light text-base text-gray-3 leading-relaxed">
                                    {edu.details}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Education;
