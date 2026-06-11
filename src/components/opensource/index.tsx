import { MotionValue, motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type OpenSourceProps = {
    isOpenSourceInView: boolean;
    isMobile: boolean;
    backgroundGradient: MotionValue<string>;
};

type ContributionLink = {
    label: string;
    url: string;
};

type Contribution = {
    project: string;
    repoUrl: string;
    year: string;
    tag: string;
    highlights: string[];
    links: ContributionLink[];
};

const OpenSource: React.FC<OpenSourceProps> = ({
    isOpenSourceInView,
    isMobile,
    backgroundGradient,
}) => {
    const controls = useAnimationControls();
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (isOpenSourceInView && !hasAnimated) {
            controls.start("visible");
            setHasAnimated(true);
        } else if (!isOpenSourceInView && hasAnimated) {
            controls.start("hidden");
            setHasAnimated(false);
        }
    }, [isOpenSourceInView, controls, hasAnimated]);

    const contributions: Contribution[] = [
        {
            project: "kubevirt/kubevirtci",
            repoUrl: "https://github.com/kubevirt/kubevirtci",
            year: "2026",
            tag: "Go",
            highlights: [
                "Identified missing download progress during make cluster-up and filed the original issue, which maintainers labelled good-first-issue (kubevirt/kubevirt#14242).",
                "Implemented a fix in Go that parsed Docker's JSON pull stream and printed meaningful layer progress with unit tests (kubevirtci#1580). Collaborated with another contributor to combine both approaches and contributed test cases to their branch.",
                "Completed the full contribution process including DCO sign-off, CI checks, code review discussions, and SIG coordination.",
            ],
            links: [
                {
                    label: "Issue #14242",
                    url: "https://github.com/kubevirt/kubevirt/issues/14242",
                },
                {
                    label: "PR #1580",
                    url: "https://github.com/kubevirt/kubevirtci/pull/1580",
                },
            ],
        },
        {
            project: "kubernetes/kubernetes",
            repoUrl: "https://github.com/kubernetes/kubernetes",
            year: "2025",
            tag: "Documentation",
            highlights: [
                "Documented missing OpenAPI vendor extensions (x-kubernetes-list-type, x-kubernetes-list-map-keys, x-kubernetes-unions) in the main Kubernetes repository (PR #135413).",
                "Followed the full contribution process including CLA sign-off, SIG triage, and code review approval.",
            ],
            links: [
                {
                    label: "PR #135413",
                    url: "https://github.com/kubernetes/kubernetes/pull/135413",
                },
            ],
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
                    Open Source Contributions
                </motion.h2>

                <div className="flex flex-col gap-12">
                    {contributions.map((contribution, index) => (
                        <motion.div
                            key={contribution.project}
                            variants={fadeInUpVariants}
                            custom={index + 1}
                            className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-gray-1 pb-8 last:border-0"
                        >
                            <div className="md:w-1/3">
                                <a
                                    href={contribution.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-x-1 khula-semibold text-2xl hover:text-gray-2 transition-colors"
                                >
                                    {contribution.project}
                                    <ArrowUpRight
                                        size={20}
                                        className="opacity-70 group-hover:opacity-100 transition-opacity"
                                    />
                                </a>
                                <p className="poppins-regular text-gray-3">{contribution.year}</p>
                                <p className="poppins-light text-sm text-gray-4">{contribution.tag}</p>
                            </div>
                            <div className="md:w-2/3">
                                <ul className="list-disc list-outside ml-5 space-y-2 poppins-light text-base text-gray-3 leading-relaxed mb-4">
                                    {contribution.highlights.map((highlight) => (
                                        <li key={highlight}>{highlight}</li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap gap-x-4 gap-y-2">
                                    {contribution.links.map((link) => (
                                        <a
                                            key={link.url}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-x-1 poppins-regular text-sm text-gray-2 hover:underline"
                                        >
                                            {link.label}
                                            <ArrowUpRight size={14} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default OpenSource;
