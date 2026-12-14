"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { staggerContainer, fadeInUp } from "@/components/animations";
import {
    FaDatabase,
    FaTerminal,
    FaShieldAlt,
    FaArrowLeft,
    FaCheckCircle,
    FaLayerGroup,
    FaCogs,
    FaSearch,
    FaTimesCircle,
    FaServer,
    FaBookOpen,
    FaExternalLinkAlt,
    FaDownload,
    FaProjectDiagram,
    FaBolt,
    FaSitemap,
    FaCode,
    FaHdd,
} from "react-icons/fa";

export default function TinyDBPage() {
    const [activeTab, setActiveTab] = useState<"architecture" | "documentation">("architecture");
    const [readmeContent, setReadmeContent] = useState<string>("");
    const [readmeError, setReadmeError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>("");

    const loadingReadme = activeTab === "documentation" && !readmeContent && !readmeError;

    const headerVariants: Variants = {
        hidden: { scale: 0.95, opacity: 0, y: 20 },
        visible: {
            scale: 1,
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
            },
        },
    };

    useEffect(() => {
        let ignore = false;
        if (activeTab === "documentation" && !readmeContent && !readmeError) {
            fetch("/README_tdb.md")
                .then((res) => {
                    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load README_tdb.md`);
                    return res.text();
                })
                .then((data) => {
                    if (!ignore) {
                        setReadmeContent(data);
                    }
                })
                .catch((err) => {
                    if (!ignore) {
                        setReadmeError(err.message || "Failed to load documentation file");
                    }
                });
        }
        return () => {
            ignore = true;
        };
    }, [activeTab, readmeContent, readmeError]);

    const metrics = [
        { label: "Paged Storage", value: "4 KB", detail: "Slotted Heap Pages & Clock Eviction" },
        { label: "PK Point Lookups", value: "4,217 ops/s", detail: "B+ Tree • 230.3 µs p50 Latency" },
        { label: "Txn Point Updates", value: "3,979 ops/s", detail: "ARIES WAL • 244.2 µs p50 Latency" },
        { label: "Runtime Deps", value: "Zero", detail: "Pure C++23 Core + Java 25+ FFM/JDBC" },
    ];

    const pillars = [
        {
            icon: <FaHdd className="text-emerald-400" />,
            title: "4KB Paged Storage Engine",
            tag: "Storage Layer",
            desc: "Slotted heap pages with in-place updates, tombstone deletion, and on-demand page compaction managed by SlottedPage and DiskManager.",
        },
        {
            icon: <FaLayerGroup className="text-teal-400" />,
            title: "Buffer Pool Manager",
            tag: "Memory & Latches",
            desc: "Fixed-size frame pool with Clock (Second-Chance) eviction, RAII ReadPageGuard / WritePageGuard latches, and strict WAL write-ahead enforcement.",
        },
        {
            icon: <FaShieldAlt className="text-amber-400" />,
            title: "ACID & ARIES Crash Recovery",
            tag: "Transactions",
            desc: "CRC32-protected binary Write-Ahead Log (BEGIN, INSERT, UPDATE, DELETE, COMMIT, ABORT, CLR, CHECKPOINT) with 3-phase Analysis / Redo / Undo startup recovery resilient to torn WAL tails.",
        },
        {
            icon: <FaSitemap className="text-cyan-400" />,
            title: "Disk-Backed B+ Tree Indexes",
            tag: "Indexing",
            desc: "Persistent internal and doubly-linked leaf pages supporting INT64, DOUBLE, and VARCHAR keys, recursive splits, underflow borrowing/merges, unique PKs, secondary indexes, and range scans.",
        },
        {
            icon: <FaCogs className="text-lime-400" />,
            title: "SQL Engine & Volcano Pipeline",
            tag: "Query Execution",
            desc: "Case-insensitive SQL lexer/parser, persistent Page-0 catalog, automatic IndexScanExecutor selection for = and range WHERE predicates, and pull-based Volcano executors.",
        },
        {
            icon: <FaServer className="text-emerald-300" />,
            title: "Interactive CLI & TinyDB-Net",
            tag: "CLI & JDBC",
            desc: "Multi-line SQL REPL with Unicode box-drawn result tables, µs/ms timing, --exec mode, plus a Java 25+ FFM virtual-thread TCP server and java.sql.Driver with MVCC sessions.",
        },
    ];

    const benchmarks = [
        {
            workload: "Sequential Inserts (10k rows, batched)",
            ops: "10,000",
            throughput: "979 ops/s",
            p50: "987.2 µs",
            p99: "1,586.4 µs",
        },
        {
            workload: "Indexed Point Lookups (PK B+ Tree)",
            ops: "5,000",
            throughput: "4,217 ops/s",
            p50: "230.3 µs",
            p99: "359.5 µs",
        },
        {
            workload: "Indexed Range Scans (25-row windows)",
            ops: "1,000",
            throughput: "2,523 ops/s",
            p50: "371.5 µs",
            p99: "574.0 µs",
        },
        {
            workload: "Transactional Point Updates",
            ops: "2,000",
            throughput: "3,979 ops/s",
            p50: "244.2 µs",
            p99: "395.5 µs",
        },
    ];

    const dotCommands = [
        { cmd: ".tables", desc: "List all tables in the database" },
        { cmd: ".schema [table]", desc: "Display CREATE TABLE and CREATE INDEX DDL for one or all tables" },
        { cmd: ".checkpoint", desc: "Flush dirty pages to disk and checkpoint the WAL" },
        { cmd: ".stats", desc: "Display page count, WAL size, buffer pool hit ratio, evictions, and disk I/O" },
        { cmd: ".help", desc: "Show REPL help" },
        { cmd: ".exit / .quit", desc: "Cleanly checkpoint and exit" },
    ];

    const techStack = [
        {
            category: "C++23 Storage & Buffer Pool",
            items: [
                "C++23 Core (Zero External Runtime Deps)",
                "4KB Slotted Heap Pages & Compaction",
                "Clock (Second-Chance) Frame Eviction",
                "RAII ReadPageGuard / WritePageGuard",
                "Page-0 Persistent System Catalog",
            ],
        },
        {
            category: "WAL & ARIES Recovery",
            items: [
                "CRC32-Protected Binary WAL Records",
                "BEGIN / COMMIT / ROLLBACK TCL",
                "Compensation Log Records (CLRs)",
                "3-Phase Analysis / Redo / Undo Recovery",
                "Torn WAL Tail Resilience",
            ],
        },
        {
            category: "Indexing & Query Engine",
            items: [
                "Disk-Backed B+ Tree (INT64, DOUBLE, VARCHAR)",
                "Recursive Splits & Underflow Merges",
                "Case-Insensitive SQL Lexer & AST Parser",
                "Volcano Pull-Based Executor Pipeline",
                "3-Valued SQL NULL Logic & Arithmetic",
            ],
        },
        {
            category: "TinyDB-Net (Java 25+ & JDBC)",
            items: [
                "C ABI (libtinydb) & Java FFM Native Bridge",
                "tinydb-protocol Binary Wire Framing",
                "Virtual-Thread TCP Server (tinydb-server)",
                "java.sql.Driver (tinydb-jdbc)",
                "Concurrent Per-Connection MVCC Sessions",
            ],
        },
        {
            category: "Build, Tooling & Sanitizers",
            items: [
                "CMake 3.24+ with Ninja / Make Presets",
                "Clang 17+ / Apple Clang 16+ / GCC 13+",
                "AddressSanitizer + UBSan Preset",
                "Maven Multi-Module Build (tinydb-net)",
                "Embedded C++23 Library API",
            ],
        },
        {
            category: "Testing & Benchmarking",
            items: [
                "GoogleTest Unit, Integration & Recovery Suites",
                "CTest Automated Test Runner",
                "tinydb_bench (10k+ Row Latency Profiler)",
                "p50 / p99 Microsecond Telemetry",
                "Interactive Unicode Box-Drawn SQL REPL",
            ],
        },
    ];

    const filteredMarkdown = useMemo(() => {
        if (!readmeContent) return "";
        if (!searchQuery.trim()) return readmeContent;

        const queryLower = searchQuery.toLowerCase();
        const lines = readmeContent.split("\n");
        const matchingLines: string[] = [];
        let inMatchingSection = false;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.startsWith("#")) {
                inMatchingSection = line.toLowerCase().includes(queryLower);
            }
            if (inMatchingSection || line.toLowerCase().includes(queryLower)) {
                matchingLines.push(line);
            }
        }

        return matchingLines.length > 0
            ? matchingLines.join("\n")
            : `No matching sections found for "${searchQuery}". Try searching for 'ARIES', 'B+ Tree', 'Volcano', 'JDBC', or 'Benchmarks'.`;
    }, [readmeContent, searchQuery]);

    return (
        <motion.div
            className="container mx-auto px-4 sm:px-6 py-10 text-white space-y-16"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            {/* Breadcrumb Navigation Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-300 transition-colors"
                >
                    <FaArrowLeft className="text-xs" />
                    Back to Projects
                </Link>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-xs text-emerald-300 font-mono">
                        C++23 Embedded RDBMS • Zero Runtime Dependencies
                    </span>
                </div>
            </div>

            {/* Hero Header */}
            <motion.div
                className="text-center bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 p-8 sm:p-12 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-emerald-500/30"
                variants={headerVariants}
            >
                <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-6">
                    <span>⚡ Built From Scratch in C++23</span>
                    <span className="text-emerald-400/60">&bull;</span>
                    <span className="text-amber-300">ACID Relational Database Engine</span>
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-4 tracking-tight font-sans">
                    <span className="bg-gradient-to-r from-white via-emerald-200 to-teal-400 bg-clip-text text-transparent">
                        TinyDB
                    </span>
                </h1>

                <p className="text-sm sm:text-lg font-mono text-emerald-300/80 mb-6 max-w-3xl mx-auto">
                    SQLite-Style Embedded Relational Database, ARIES WAL Recovery, B+ Tree Indexes &amp; MVCC JDBC Server
                </p>

                <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-sans mb-8">
                    An embedded, ACID-compliant relational CLI database engine engineered completely from scratch in{" "}
                    <code className="text-emerald-300 font-mono text-sm bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                        C++23
                    </code>{" "}
                    with zero external runtime dependencies. Features a 4KB slotted-page storage engine, Clock buffer pool, CRC32 binary WAL with{" "}
                    <code className="text-amber-300 font-mono text-sm bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20">
                        ARIES
                    </code>{" "}
                    crash recovery, disk-backed B+ tree indexes, a pull-based Volcano SQL pipeline, and{" "}
                    <code className="text-teal-300 font-mono text-sm bg-teal-950/40 px-2 py-0.5 rounded border border-teal-500/20">
                        tinydb-net
                    </code>{" "}
                    for Java 25+ FFM &amp; JDBC connectivity.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                        onClick={() => setActiveTab(activeTab === "architecture" ? "documentation" : "architecture")}
                        className="inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white font-semibold px-7 py-3.5 rounded-full shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(16,185,129,0.6)] cursor-pointer"
                    >
                        <FaBookOpen className="text-sm" />
                        {activeTab === "architecture" ? "Explore Full Specification (README)" : "Switch to Architecture Overview"}
                    </button>
                    <a
                        href="/README_tdb.md"
                        download="TinyDB_README.md"
                        className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-semibold px-6 py-3.5 rounded-full transition-all duration-300 text-sm hover:text-white hover:border-emerald-500/40"
                        title="Download full TinyDB README specification"
                    >
                        <FaDownload className="text-xs text-emerald-300" />
                        Download README_tdb.md
                    </a>
                </div>
            </motion.div>

            {/* Metrics Strip */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {metrics.map((m, idx) => (
                    <div
                        key={idx}
                        className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-6 text-center hover:border-emerald-500/30 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group"
                    >
                        <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent mb-1 group-hover:scale-105 transition-transform duration-300">
                            {m.value}
                        </div>
                        <div className="text-sm font-semibold text-white">{m.label}</div>
                        <div className="text-xs text-gray-400 mt-1">{m.detail}</div>
                    </div>
                ))}
            </motion.div>

            {/* Platform Preview / Image Card */}
            <motion.div variants={itemVariants} className="flex justify-center">
                <motion.div
                    className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)] w-full max-w-5xl group"
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    variants={{
                        rest: { borderColor: "rgba(16, 185, 129, 0.3)" },
                        hover: {
                            borderColor: "rgba(16, 185, 129, 0.7)",
                            transition: { duration: 0.5 },
                        },
                    }}
                >
                    <div className="relative aspect-video w-full bg-black/60">
                        <Image
                            src="/projects/tinydb.png"
                            alt="TinyDB C++23 Embedded Relational Database Engine & B+ Tree Architecture"
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />
                        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-gray-300 bg-black/70 backdrop-blur-md p-4 rounded-xl border border-white/10">
                            <div className="flex items-center gap-3">
                                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                                <span className="font-semibold text-white">TinyDB Storage &amp; Execution Engine</span>
                                <span className="text-gray-400 hidden sm:inline">| 4KB Slotted Pages • ARIES WAL • B+ Tree</span>
                            </div>
                            <div className="flex items-center gap-3 text-emerald-300 font-mono text-xs">
                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30">
                                    C++23 / Java 25+ FFM
                                </span>
                                <span className="text-amber-300">ACID Compliant</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Experience Navigation Tabs */}
            <div className="flex justify-center">
                <div className="bg-black/60 backdrop-blur-2xl p-1.5 rounded-full border border-white/10 flex items-center gap-1 shadow-lg">
                    <button
                        onClick={() => setActiveTab("architecture")}
                        className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                            activeTab === "architecture"
                                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <FaProjectDiagram className="text-xs" />
                        Architecture &amp; Engine Internals
                    </button>
                    <button
                        onClick={() => setActiveTab("documentation")}
                        className={`px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                            activeTab === "documentation"
                                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <FaBookOpen className="text-xs" />
                        Full Specification (README_tdb.md)
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === "architecture" ? (
                    <motion.div
                        key="architecture-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-16"
                    >
                        {/* Six Core Subsystems */}
                        <div className="space-y-8">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                                    Core Engine Subsystems
                                </h2>
                                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
                                    Layered database architecture from raw 4KB disk pages and CRC32 WAL logs up to Volcano SQL execution and Java JDBC networking.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {pillars.map((p, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col justify-between hover:border-emerald-500/40 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)] transition-all duration-300"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <div className="text-2xl p-3 bg-white/5 rounded-xl border border-white/10">
                                                    {p.icon}
                                                </div>
                                                <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                                                    {p.tag}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-bold text-white leading-snug">
                                                {p.title}
                                            </h3>
                                            <p className="text-gray-300 text-sm leading-relaxed">
                                                {p.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* TinyDB-Net Pipeline Flow */}
                        <div className="space-y-8">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                                    TinyDB-Net Client-Server Stack
                                </h2>
                                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
                                    Extends the embedded C++23 engine with concurrent per-connection MVCC sessions over a virtual-thread TCP server and standard JDBC driver.
                                </p>
                            </div>

                            <div className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                                        <div className="text-xs font-mono text-emerald-400 font-bold">LAYER 01</div>
                                        <div className="font-bold text-white text-sm">libtinydb (C ABI)</div>
                                        <div className="text-xs text-gray-400">C++23 Core exposed via stable C ABI</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                                        <div className="text-xs font-mono text-teal-400 font-bold">LAYER 02</div>
                                        <div className="font-bold text-white text-sm">tinydb-native</div>
                                        <div className="text-xs text-gray-400">Java 25+ FFM TinyDBEngine &amp; Session</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                                        <div className="text-xs font-mono text-cyan-400 font-bold">LAYER 03</div>
                                        <div className="font-bold text-white text-sm">tinydb-protocol</div>
                                        <div className="text-xs text-gray-400">Binary wire framing &amp; message codecs</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                                        <div className="text-xs font-mono text-amber-400 font-bold">LAYER 04</div>
                                        <div className="font-bold text-white text-sm">tinydb-server</div>
                                        <div className="text-xs text-gray-400">Virtual-thread TCP server (port 9090)</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                                        <div className="text-xs font-mono text-lime-400 font-bold">LAYER 05</div>
                                        <div className="font-bold text-white text-sm">tinydb-jdbc</div>
                                        <div className="text-xs text-gray-400">Standard java.sql.Driver &amp; Savepoints</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Benchmarks Table */}
                        <div className="space-y-8">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                                    Performance Benchmarks
                                </h2>
                                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
                                    Measured via <code className="text-emerald-300 font-mono text-xs sm:text-sm">./cmake-build-debug/tinydb_bench</code> (10,000 rows, 512-frame buffer pool, Apple Silicon, Debug build).
                                </p>
                            </div>

                            <div className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                        <thead>
                                            <tr className="bg-white/5 border-b border-white/10 text-emerald-300 font-mono">
                                                <th className="p-4 sm:p-5 font-semibold">Workload</th>
                                                <th className="p-4 sm:p-5 font-semibold text-right">Ops</th>
                                                <th className="p-4 sm:p-5 font-semibold text-right">Throughput (Debug)</th>
                                                <th className="p-4 sm:p-5 font-semibold text-right">p50 Latency</th>
                                                <th className="p-4 sm:p-5 font-semibold text-right">p99 Latency</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/10">
                                            {benchmarks.map((row, idx) => (
                                                <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                                                    <td className="p-4 sm:p-5 font-medium text-white">{row.workload}</td>
                                                    <td className="p-4 sm:p-5 text-right font-mono text-gray-300">{row.ops}</td>
                                                    <td className="p-4 sm:p-5 text-right font-mono text-emerald-400 font-semibold">{row.throughput}</td>
                                                    <td className="p-4 sm:p-5 text-right font-mono text-teal-300">{row.p50}</td>
                                                    <td className="p-4 sm:p-5 text-right font-mono text-amber-300">{row.p99}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Embedded API & REPL Dot-Commands */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <motion.div
                                variants={itemVariants}
                                className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 space-y-5"
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                                        <FaCode className="text-emerald-400" />
                                        Embedded C++23 API
                                    </h3>
                                    <span className="text-xs font-mono text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                                        tinydb/database.hpp
                                    </span>
                                </div>
                                <pre className="bg-black/70 border border-white/10 rounded-2xl p-4 text-xs sm:text-sm font-mono text-gray-200 overflow-x-auto leading-relaxed">
{`#include "tinydb/database.hpp"

auto db = tinydb::Database::open("app.db");
(*db)->execute("CREATE TABLE items (id INT PRIMARY KEY, name VARCHAR(64));");
(*db)->execute("INSERT INTO items VALUES (1, 'Widget');");
auto res = (*db)->execute("SELECT id, name FROM items WHERE id = 1;");`}
                                </pre>
                                <div className="text-xs text-gray-400 font-mono">
                                    Supports <span className="text-emerald-300">INT64</span>, <span className="text-teal-300">DOUBLE</span>, <span className="text-amber-300">VARCHAR(N)</span>, <span className="text-cyan-300">BOOL</span>, and <span className="text-gray-300">NULL</span> with 3-valued boolean logic.
                                </div>
                            </motion.div>

                            <motion.div
                                variants={itemVariants}
                                className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-8 space-y-5"
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                                        <FaTerminal className="text-amber-400" />
                                        Interactive REPL Dot-Commands
                                    </h3>
                                    <span className="text-xs font-mono text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                                        --db demo.db
                                    </span>
                                </div>
                                <div className="space-y-2.5">
                                    {dotCommands.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm"
                                        >
                                            <code className="font-mono text-emerald-300 font-semibold shrink-0">{item.cmd}</code>
                                            <span className="text-gray-300 sm:text-right">{item.desc}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>

                        {/* Technology Stack Grid */}
                        <div className="space-y-8">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                                    Complete Technology Stack
                                </h2>
                                <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
                                    Zero-dependency C++23 systems core paired with sanitizer presets, GoogleTest suites, and Java 25+ FFM/JDBC networking.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {techStack.map((stack, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        className="bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 p-6 space-y-4 hover:border-emerald-500/30 transition-all duration-300"
                                    >
                                        <h4 className="text-lg font-bold text-emerald-300 flex items-center gap-2 border-b border-white/10 pb-3">
                                            <FaDatabase className="text-emerald-400 text-sm" />
                                            {stack.category}
                                        </h4>
                                        <ul className="space-y-2">
                                            {stack.items.map((item, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                                    <FaCheckCircle className="text-emerald-400 text-xs shrink-0" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    /* DOCUMENTATION TAB */
                    <motion.div
                        key="documentation-view"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-8"
                    >
                        {/* Doc Search Toolbar */}
                        <div className="bg-black/40 backdrop-blur-2xl rounded-2xl border border-white/10 p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="relative w-full md:w-96">
                                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                                <input
                                    type="text"
                                    placeholder="Search ARIES, B+ Tree, SQL, JDBC, or Benchmarks..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500/50 transition-colors"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
                                <span className="text-xs text-gray-400 font-mono">
                                    {readmeContent ? "Specification Active" : "Loading..."}
                                </span>
                                <a
                                    href="/README_tdb.md"
                                    download="README_tdb.md"
                                    className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 transition-colors"
                                >
                                    <FaDownload />
                                    Download File
                                </a>
                                <a
                                    href="/README_tdb.md"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors"
                                >
                                    <FaExternalLinkAlt />
                                    Open Raw
                                </a>
                            </div>
                        </div>

                        {/* Markdown Reader Body */}
                        <div className="bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 p-6 sm:p-10 md:p-12 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                            {loadingReadme ? (
                                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                                    <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
                                    <p className="text-gray-400 text-sm font-mono">
                                        Loading TinyDB comprehensive specification (README_tdb.md)...
                                    </p>
                                </div>
                            ) : readmeError ? (
                                <div className="text-center py-16 space-y-4">
                                    <FaTimesCircle className="text-4xl text-rose-500 mx-auto" />
                                    <h3 className="text-xl font-bold text-white">Failed to load specification</h3>
                                    <p className="text-gray-400 text-sm">{readmeError}</p>
                                    <a
                                        href="/README_tdb.md"
                                        target="_blank"
                                        className="inline-block mt-4 text-emerald-400 underline text-sm"
                                    >
                                        Open /README_tdb.md directly
                                    </a>
                                </div>
                            ) : (
                                <div className="prose prose-invert max-w-none space-y-4 text-gray-200 leading-relaxed break-words">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        components={{
                                            h1: ({ children }) => (
                                                <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-10 mb-6 pb-3 border-b border-emerald-500/30 tracking-tight">
                                                    {children}
                                                </h1>
                                            ),
                                            h2: ({ children }) => (
                                                <h2 className="text-2xl sm:text-3xl font-bold text-emerald-200 mt-8 mb-4 border-b border-white/10 pb-2">
                                                    {children}
                                                </h2>
                                            ),
                                            h3: ({ children }) => (
                                                <h3 className="text-xl sm:text-2xl font-bold text-white mt-6 mb-3">
                                                    {children}
                                                </h3>
                                            ),
                                            h4: ({ children }) => (
                                                <h4 className="text-lg font-semibold text-emerald-300 mt-4 mb-2">
                                                    {children}
                                                </h4>
                                            ),
                                            p: ({ children }) => (
                                                <p className="text-gray-300 leading-relaxed mb-4 text-sm sm:text-base">
                                                    {children}
                                                </p>
                                            ),
                                            ul: ({ children }) => (
                                                <ul className="list-disc list-inside space-y-1.5 my-4 text-gray-300 text-sm sm:text-base">
                                                    {children}
                                                </ul>
                                            ),
                                            ol: ({ children }) => (
                                                <ol className="list-decimal list-inside space-y-1.5 my-4 text-gray-300 text-sm sm:text-base">
                                                    {children}
                                                </ol>
                                            ),
                                            li: ({ children }) => (
                                                <li className="text-gray-300 leading-relaxed">
                                                    {children}
                                                </li>
                                            ),
                                            code: ({ children, className }) => {
                                                const isInline = !className;
                                                return isInline ? (
                                                    <code className="bg-emerald-950/40 text-emerald-200 font-mono text-xs sm:text-sm px-1.5 py-0.5 rounded border border-emerald-500/20">
                                                        {children}
                                                    </code>
                                                ) : (
                                                    <code className="block bg-black/60 text-gray-200 font-mono text-xs sm:text-sm p-4 rounded-xl border border-white/10 overflow-x-auto my-4">
                                                        {children}
                                                    </code>
                                                );
                                            },
                                            pre: ({ children }) => (
                                                <pre className="bg-black/60 border border-white/10 rounded-xl overflow-x-auto my-4">
                                                    {children}
                                                </pre>
                                            ),
                                            table: ({ children }) => (
                                                <div className="overflow-x-auto my-6">
                                                    <table className="w-full text-left border-collapse border border-white/10 text-xs sm:text-sm">
                                                        {children}
                                                    </table>
                                                </div>
                                            ),
                                            th: ({ children }) => (
                                                <th className="bg-white/5 border border-white/10 p-3 font-semibold text-emerald-300">
                                                    {children}
                                                </th>
                                            ),
                                            td: ({ children }) => (
                                                <td className="border border-white/10 p-3 text-gray-300">
                                                    {children}
                                                </td>
                                            ),
                                            blockquote: ({ children }) => (
                                                <blockquote className="border-l-4 border-emerald-500 pl-4 py-1 my-4 text-gray-400 italic bg-white/5 rounded-r">
                                                    {children}
                                                </blockquote>
                                            ),
                                        }}
                                    >
                                        {filteredMarkdown}
                                    </ReactMarkdown>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
