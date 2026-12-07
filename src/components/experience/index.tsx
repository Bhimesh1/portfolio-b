import { MotionValue, motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

type ExperienceProps = {
    isExperienceInView: boolean;
    isMobile: boolean;
    backgroundGradient: MotionValue<string>;
};

const Experience: React.FC<ExperienceProps> = ({
    isExperienceInView,
    isMobile,
    backgroundGradient,
}) => {
    const controls = useAnimationControls();
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (isExperienceInView && !hasAnimated) {
            controls.start("visible");
            setHasAnimated(true);
        } else if (!isExperienceInView && hasAnimated) {
            controls.start("hidden");
            setHasAnimated(false);
        }
    }, [isExperienceInView, controls, hasAnimated]);

    const experiences = [
        {
            role: "Software Engineer (Master Thesis)",
            company: "Hochschule für Technik Stuttgart",
            period: "10/2024 – 10/2025",
            location: "Stuttgart, Germany",
            description:
                "Designed and developed a blockchain-based platform for secure geospatial data sharing using AES-256 encryption, RSA key wrapping and Ethereum smart contracts, minimizing on-chain storage through 32-byte SHA-256 hashes. Built REST APIs with FastAPI (Python) and Web3.py, with a React frontend for geospatial visualization and access control. Automated deployment using Docker, NGINX and GitHub Actions CI/CD, publishing images to Docker Hub for single-command Docker Compose deployment.",
        },
        {
            role: "Full-Stack Developer (Working Student)",
            company: "KNIGHT Project, HFT Stuttgart",
            period: "04/2024 – 09/2024",
            location: "Stuttgart, Germany",
            description:
                "Designed and implemented a data ingestion pipeline between Amazon S3 and MongoDB Atlas, automating data transfers and reducing manual effort by 75%. Developed Python scripts to standardize student learning data from multiple departments into a unified MongoDB schema, and built Grafana dashboards for student performance analysis, laying the foundation for AI/ML predictive modeling.",
        },
        {
            role: "Software Developer",
            company: "Tata Consultancy Services",
            period: "05/2022 – 02/2023",
            location: "Mumbai, India",
            description:
                "Developed and maintained Java Spring Boot microservices and REST APIs for reservations, pricing and ancillary services in a large-scale car rental platform. Contributed to the incremental modernization of a legacy mainframe system into cloud-native services on Azure, implemented Spring Batch jobs for revenue distribution and accounting workflows, and maintained Jenkins CI/CD pipelines across microservices.",
        },
        {
            role: "Cloud Engineer (Internship)",
            company: "Verzeo",
            period: "02/2021 – 05/2021",
            location: "Remote, India",
            description:
                "Provisioned Azure test environments (VMs, VNets, BlobStorage) and configured disaster recovery using Azure Recovery Services. Monitored performance and resolved CPU threshold issues to optimize resource allocation.",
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
                    Work Experience
                </motion.h2>

                <div className="flex flex-col gap-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUpVariants}
                            custom={index + 1}
                            className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-gray-1 pb-8 last:border-0"
                        >
                            <div className="md:w-1/3">
                                <h3 className="khula-semibold text-2xl">{exp.company}</h3>
                                <p className="poppins-regular text-gray-3">{exp.period}</p>
                                <p className="poppins-light text-sm text-gray-4">{exp.location}</p>
                            </div>
                            <div className="md:w-2/3">
                                <h4 className="poppins-medium text-xl mb-2 text-gray-2">{exp.role}</h4>
                                <p className="poppins-light text-base text-gray-3 leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Experience;
