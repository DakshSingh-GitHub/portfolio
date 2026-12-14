"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const projectDetails = {
    hotelManagement: [
        "Developed a console-based application using Python to manage hotel operations.",
        "Implemented features such as room booking, customer management, and billing.",
        "Utilized file handling for data storage and retrieval.",
    ],
    libraryManagement: [
        "Created a command-line interface (CLI) application / Also Web Based application in Python for library management.",
        "Implemented functionalities like book issuance, return, and inventory management.",
        "Used data structures to efficiently manage and search for books.",
    ],
    mathematicsHelper: [
        "Developed a Java library to assist students with mathematical computations.",
        "Included classes for various mathematical concepts such as algebra, and geometry.",
        "Provided methods for solving equations, calculating derivatives, and performing matrix operations.",
    ],
    portfolio: [
        "A personal portfolio website built with Next.js and Tailwind CSS.",
        "Showcases my skills and projects in an organized manner.",
        "Features a responsive design for optimal viewing on all devices.",
    ],
    vlyxir: [
        "Industrial-grade coding platform with sub-millisecond Python judging pool across 295+ challenges.",
        "Dual-experience paradigm featuring LeetCode-familiar Classic view and immersive Modern Design Experience (MDE).",
        "Built-in Pyodide WebAssembly in-browser sandbox, real-time 1v1 code duels, mock interviews, and multi-model AI code intelligence (Groq & Gemini).",
    ],
    aiAssist: [
        "Building an AI-powered desktop assistant to automate tasks and enhance productivity.",
        "Implemented voice command processing, system-level controls, and modular skill execution.",
        "Advanced contextual understanding, learning-based responses, and deeper system integration are planned next.",
    ],
    codeCartofy: [
        "Interactive browser-native codebase cartography and abstract syntax tree (AST) dependency graphing platform.",
        "Parses JS/TS/JSX directly in the client with @babel/parser into a directed graph with d3-force real-time physics.",
        "Features AI Architectural Copilot calculating codebase health (0-100), single points of failure (SPOFs), and O(V + E) DFS circular loop detection.",
    ],
    coalMeLater: [
        "Autonomous governance & statutory compliance monitoring infrastructure engineered for India's coal mining ecosystem.",
        "Zero-data-loss subterranean edge persistence via IndexedDB (MineSafetyDB) with automated multipart surface sync.",
        "Predictive geotechnical slope stability (FOS < 1.20) & methane risk AI with live 12-subsidiary DGMS command radar.",
    ],
    docsDrive: [
        "Automated CI/CD documentation drift detection system developed for Hacktoberfest 2026 (Hack Day Sonipat - Team HisenBugs).",
        "AST semantic change extraction (Python/TS) coupled with hybrid retrieval (BM25 + nomic-embed-text dense embeddings via RRF) and local LLM verification (gemma4:e4b).",
        "Dockerized GitHub Action with inline PR suggestions, bi-directional code-to-doc sentence mapping, and Next.js + retro 3D CRT workstation dashboard.",
    ],
    tinydb: [
        "Embedded, ACID-compliant, SQLite-style relational CLI database engine built from scratch in C++23 with zero external runtime dependencies.",
        "4KB slotted-page storage, Clock buffer pool with RAII page guards, CRC32 binary WAL with 3-phase ARIES crash recovery, and disk-backed B+ tree indexes.",
        "Pull-based Volcano SQL pipeline, interactive REPL with dot-commands, and TinyDB-Net Java 25+ FFM virtual-thread TCP server & JDBC driver.",
    ]
};

const ProjectDesc = [
    {
        title: "TinyDB",
        desc: "Embedded, ACID-compliant, SQLite-style relational database engine written from scratch in C++23 with 4KB slotted pages, ARIES WAL crash recovery, B+ tree indexes, Volcano SQL execution, and a Java 25+ JDBC server.",
        href: "/projects/tinydb",
        img: "/projects/tinydb.png",
        key: 9,
        details: projectDetails.tinydb,
    },
    {
        title: "DocsDrive",
        desc: "Automated CI/CD documentation drift detection engine & Python core. Pinpoints exact stale doc sentences caused by PR code changes using AST extraction, hybrid BM25 + dense vector embeddings, and local Ollama LLM verification.",
        href: "/projects/docs-drive",
        img: "/projects/docs_drive.png",
        key: 8,
        details: projectDetails.docsDrive,
    },
    {
        title: "Vlyxir",
        desc: "An industrial-grade full-lifecycle coding ecosystem and cloud development environment featuring a sub-millisecond Python judge, Cloud IDE, real-time duels, and AI code intelligence.",
        href: "/projects/vlyxir",
        img: "/projects/code_judge.png",
        key: 4,
        details: projectDetails.vlyxir,
    },
    {
        title: "CodeCartofy",
        desc: "Interactive codebase cartography, AST dependency graphing & AI architectural copilot. Features in-browser Babel parsing, real-time 2D force physics, O(V+E) DFS circular loop detection, and dual-tier persistence.",
        href: "/projects/code-cartofy",
        img: "/projects/code_cartofy.png",
        key: 7,
        details: projectDetails.codeCartofy,
    },
    {
        title: "Library Management",
        desc: "A simple CLI based Library Management Software, has all the management functionalities.",
        href: "/projects/library-management",
        img: "/projects/library_management.png",
        key: 1,
        details: projectDetails.libraryManagement,
    },
    {
        title: "AI Assist",
        desc: "A simple AI based assistant which has the capability to control basic controls, such as opening browser and websites",
        href: "/projects/ai-assist",
        img: "/projects/ai_assist.png",
        key: 5,
        details: projectDetails.aiAssist,
    },
    {
        title: "Hotel Management",
        desc: "Python Application, Single Filed, for a software of Hotel Management, This was made as my school project during my 12th Grade",
        href: "/projects/hotel-management",
        img: "/projects/hotel_management.png",
        key: 0,
        details: projectDetails.hotelManagement,
    },
    {
        title: "Mathematics Helper",
        desc: "Java Library/Project where, Many of the mathematical objects are compiled to classes for, Help of students of our beloved Mathematics Stream. I'll keep on Adding new classes as I learn.",
        href: "/projects/mathematics-helper",
        img: "/projects/mathshelpjava.png",
        key: 2,
        details: projectDetails.mathematicsHelper,
    },
    {
        title: "Portfolio",
        desc: "This is the website you are currently on. It's my personal portfolio, built with Next.js and Tailwind CSS, showcasing my projects and skills.",
        href: "/projects/portfolio",
        img: "/projects/portfolio.png",
        key: 3,
        details: projectDetails.portfolio,
    },
    {
        title: "Coal-Me-Later (DataMiners)",
        desc: "Mission-critical autonomous compliance monitoring & predictive geotechnical AI platform for India's coal mining ecosystem, featuring offline edge sync and DGMS CMR 2017 governance. My SIH internal hackathon application",
        href: "/projects/coal-me-later",
        img: "/projects/coal_me_later.png",
        key: 6,
        details: projectDetails.coalMeLater,
    }
];

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: "easeOut",
        },
    }),
};

export default function Projects() {
    return (
        <div className="w-full max-w-6xl mx-auto py-12 px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                {ProjectDesc.map((project, i) => (
                    <motion.div
                        key={project.key}
                        variants={cardVariants}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                    >
                        <Link href={project.href} className="block h-full">
                            <motion.div 
                                className="h-full bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 overflow-hidden relative flex flex-col justify-between"
                                whileHover="hover"
                                initial="rest"
                                animate="rest"
                                variants={{
                                    rest: { y: 0, scale: 1, boxShadow: "0 0 0 rgba(0,0,0,0)" },
                                    hover: { 
                                        y: -6, 
                                        scale: 1.01,
                                        boxShadow: "0 20px 40px rgba(168, 85, 247, 0.25)", // Purple shadow
                                        transition: { type: "spring", stiffness: 300, damping: 20 }
                                    }
                                }}
                            >
                                <div className="relative h-56 sm:h-64 overflow-hidden bg-black/50 border-b border-white/5">
                                    <Image
                                        src={project.img}
                                        fill
                                        alt={project.title}
                                        className="object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6 sm:p-8 relative z-10 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-2">
                                        <motion.h3 
                                            className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                                            variants={{
                                                rest: { color: "#ffffff" },
                                                hover: { color: "#d8b4fe" } // purple-300
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {project.title}
                                        </motion.h3>
                                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                            {project.desc}
                                        </p>
                                    </div>
                                    <div className="pt-2 flex items-center text-sm font-semibold text-purple-300 gap-1.5 hover:text-purple-200 transition-colors">
                                        Learn More <span className="text-xs">→</span>
                                    </div>
                                </div>
                                <motion.div
                                    className="absolute inset-0 border border-transparent rounded-3xl pointer-events-none"
                                    variants={{
                                        rest: { borderColor: "rgba(255, 255, 255, 0.1)" },
                                        hover: { borderColor: "rgba(168, 85, 247, 0.4)" } // Purple border
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
