"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const roles = ["compute platforms", "distributed systems", "reliable infrastructure", "performance at scale"];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer · Infrastructure / AI Compute Platform",
    meta: "Chicago, IL · Mar 2025 — Present",
    bullets: [
      "Improved throughput 40% and reduced tail latency for compute-intensive workloads, as measured by p99 latency and requests per second, by designing high-performance compute infrastructure in modern C++ using multithreading, asynchronous execution, lock-free communication patterns, and cache-aware, memory-efficient data structures.",
      "Sustained sub-second inference latency for AI and accelerator-backed workloads, as measured by serving benchmarks, by building model-serving pipelines with request batching, asynchronous inference, and CPU/GPU workload coordination, with architectural exposure to TPU-based distributed training and inference.",
      "Cut incident resolution time 35%, as measured by alert-to-diagnosis time, by instrumenting distributed compute services on GCP (GKE, Compute Engine, Cloud Storage, Cloud Build, Cloud Trace) with OpenTelemetry metrics, structured logging, and distributed tracing to surface scheduling delays and resource-saturation bottlenecks.",
      "Improved cluster resource utilization, as measured by CPU and memory efficiency, by leading design reviews with peers and stakeholders on Borg-style scheduling concepts applied through Kubernetes: declarative workload specs, resource-aware placement, bin packing, and priority-based scheduling.",
      "Reduced support tickets 25% by contributing to technical documentation and educational content for infrastructure components, adapting content based on product updates and user feedback.",
    ],
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer · Backend Infrastructure / Data Platform",
    meta: "Chicago, IL · Aug 2023 — Mar 2025",
    bullets: [
      "Sustained 99.99% uptime for products serving 1M to 10M users, as measured by availability SLOs, by architecting and launching horizontally scalable microservices, distributed processing pipelines, event-driven systems, caching layers, and fault-tolerant APIs across cloud environments.",
      "Improved system reliability 30% and enabled rapid multi-zone failure recovery, as measured by MTTR, by applying data-center and hyperscale design principles: workload partitioning, service discovery, retries with exponential backoff, circuit breakers, backpressure, and autoscaling.",
      "Enabled zero-downtime releases, as measured by deployment success rate, by operating containerized workloads on Kubernetes with tuned resource requests and limits, pod scheduling, horizontal autoscaling, workload isolation, and rolling and canary deployments.",
      "Raised team code quality, as measured by review turnaround and test coverage, by leading design reviews on database sharding, caching, and load balancing, and reviewing infrastructure code for style, accuracy, testability, and efficiency.",
    ],
  },
  {
    company: "Tata Steel",
    role: "Software Engineer · Infrastructure / Enterprise Platform",
    meta: "Apr 2018 — Aug 2023",
    bullets: [
      "Designed, developed, tested, and launched large-scale enterprise infrastructure in Java, Python, and C, supporting thousands of daily transactions across distributed microservices, compute clusters, and storage systems.",
      "Reduced CPU and memory overhead of performance-sensitive services, as measured by perf profiles and allocation traces, by profiling with Linux perf, flame graphs, and thread analysis, and applying CPU affinity, NUMA awareness, and cache-locality improvements.",
      "Sustained 99.99% uptime, as measured by service availability, by triaging and debugging critical production issues across hardware, network, and service layers and implementing monitoring, alerting, and automated recovery.",
      "Optimized compute efficiency, storage cost, and network throughput by leading design reviews on hardware provisioning, network topology, and storage tiering, reviewing code across teams, and authoring technical documentation.",
    ],
  },
];

const projects = [
  ["oxide-hv", "A Rust hypervisor exploring virtualization, memory management, and low-level compute infrastructure.", "https://github.com/devthedevil/oxide-hv", "https://oxide-hv.vercel.app/", "RUST · VIRTUALIZATION"],
  ["Experimental Operating System", "A ground-up operating system laboratory spanning processes, memory, filesystems, and kernel design.", "https://github.com/devthedevil/EXPOS", "", "OS · SYSTEMS"],
  ["Character Device Driver", "Linux kernel character-device work focused on safe I/O paths and systems-level interfaces.", "https://github.com/devthedevil/Character-Device-Driver", "", "C · LINUX"],
  ["CME MDP 3.0 Feed Handler", "Low-latency C multicast processing for real-time market data and custom wire protocols.", "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-", "", "C · NETWORKING"],
  ["Real-time Stock Pipeline", "Streaming market analysis pipeline engineered for event flow, processing, and timely insight.", "https://github.com/devthedevil/Realtime-Stock-Market-Analysis", "", "STREAMING · DATA"],
  ["16-Bit RISC Processor", "Hardware lab implementing processor fundamentals and a compact instruction architecture.", "https://github.com/devthedevil/Hardware-lab", "", "HARDWARE · ISA"],
  ["Voting App · Kubernetes", "A containerized distributed application deployed and operated through Kubernetes.", "https://github.com/devthedevil/Kubernetes-K8", "", "K8S · CLOUD"],
  ["MCP", "Protocol-driven tools and services for connecting language models to external capabilities.", "https://github.com/devthedevil/MCP", "", "AI · PROTOCOLS"],
  ["TradeSentinel", "An intelligent market-analysis product joining practical AI with a production web experience.", "https://github.com/devthedevil/tradesentinel", "https://tradesentinel.vercel.app/", "AI · FINTECH"],
  ["AskMyStore", "LangGraph orchestration for multi-step, tool-using commerce intelligence.", "https://github.com/devthedevil/AskMyStore", "https://ask-my-store.vercel.app/", "LANGGRAPH · AGENTS"],
  ["AgentFlow", "Composable LangChain and OpenAI agent workflows built around explicit orchestration.", "https://github.com/devthedevil/openAI-Agent-SDK", "", "LANGCHAIN · AI"],
  ["LangChain Search Chat", "Search-grounded conversational application with external retrieval and synthesis.", "https://github.com/devthedevil/LangChain-Chat-with-Search", "", "RAG · SEARCH"],
  ["HireLoop", "A focused recruiting workflow product connecting engineering and user-facing systems.", "https://github.com/devthedevil/hireloop", "", "FULL STACK"],
  ["STRANGERS", "A deployed React experience exploring rich interaction and production frontend delivery.", "https://github.com/devthedevil/Strangers", "https://strangers-react.vercel.app/", "REACT · WEB"],
  ["Pitch Perfect", "An iOS audio application centered on recording, playback, and voice transformation.", "https://github.com/devthedevil/Pitch_Perfect", "", "IOS · AUDIO"],
  ["Tic Tac Toe", "A native Android game demonstrating state management and mobile interaction design.", "https://github.com/devthedevil/TicTacToe-Game", "", "ANDROID · MOBILE"],
];

const layers = [
  ["01", "Accept", "Admission control · load balancing"],
  ["02", "Schedule", "Priority · placement · bin packing"],
  ["03", "Execute", "Async compute · CPU/GPU coordination"],
  ["04", "Persist", "Sharding · caching · storage tiers"],
  ["05", "Observe", "SLIs · traces · saturation signals"],
  ["06", "Recover", "Isolation · failover · safe rollout"],
];

export default function Home() {
  const [word, setWord] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setWord((value) => (value + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Dev Kumar home"><span>DK</span> / INFRASTRUCTURE</a>
        <div className="nav-links">
          <a href="#systems">Systems</a><a href="#experience">Experience</a><a href="#projects">Projects</a>
        </div>
        <a className="nav-cta" href="mailto:devkumar.dklv@gmail.com">Connect ↗</a>
      </nav>

      <section id="top" className="hero shell">
        <Image className="hero-image" src="/planetary-infrastructure.png" alt="Abstract global compute, storage and networking infrastructure" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" /> SOFTWARE ENGINEER · INFRASTRUCTURE</p>
          <h1>Build the systems<br />everything else<br /><em>depends on.</em></h1>
          <p className="dynamic-line">Engineering <span key={word}>{roles[word]}</span></p>
          <p className="hero-summary">I design, launch, and evolve compute, storage, and networking systems where latency, capacity, and reliability are product features.</p>
          <div className="hero-actions">
            <a className="button primary" href="#systems">Explore my systems <b>↓</b></a>
            <a className="button ghost" href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div className="hero-metrics" aria-label="Career highlights">
          <div><strong>8+</strong><span>years building</span></div>
          <div><strong>40%</strong><span>more throughput</span></div>
          <div><strong>99.99%</strong><span>availability sustained</span></div>
          <div><strong>10M</strong><span>users supported</span></div>
        </div>
        <div className="scroll-mark">SCROLL TO TRACE THE SYSTEM <i /></div>
      </section>

      <section id="systems" className="section shell">
        <div className="section-head">
          <div><p className="eyebrow">01 / SYSTEMS THINKING</p><h2>From request<br />to recovery.</h2></div>
          <p>I care about the full lifecycle: how work enters a platform, where it runs, what it costs, how we know it is healthy, and how it behaves when a region disappears.</p>
        </div>
        <div className="topology">
          <div className="topology-line" />
          {layers.map((layer) => <article className="node" key={layer[0]}><span>{layer[0]}</span><i /><h3>{layer[1]}</h3><p>{layer[2]}</p></article>)}
        </div>
        <div className="principles">
          <p>MY OPERATING MODEL</p>
          <div className="principle-grid">
            <article><b>MEASURE</b><h3>Make reality visible.</h3><p>Start with user-facing SLIs, then trace symptoms through software, network, and hardware layers.</p></article>
            <article><b>SIMPLIFY</b><h3>Remove accidental work.</h3><p>Prefer clear invariants, automation, and designs engineers can reason about under pressure.</p></article>
            <article><b>PROTECT</b><h3>Design for failure.</h3><p>Bound blast radius with isolation, backpressure, graceful degradation, and rehearsed recovery.</p></article>
            <article><b>AMPLIFY</b><h3>Raise the whole system.</h3><p>Use design reviews, code review, documentation, and crisp decisions to multiply engineering impact.</p></article>
          </div>
        </div>
      </section>

      <section id="experience" className="section shell experience-section">
        <div className="section-head"><div><p className="eyebrow">02 / EXPERIENCE</p><h2>Impact,<br />measured.</h2></div><p>Eight years moving between fine-grained performance work and the architecture of distributed production systems.</p></div>
        <div className="timeline">
          {experience.map((job, index) => <article className="job" key={job.company}>
            <div className="job-side"><span>0{index + 1}</span><h3>{job.company}</h3><p>{job.meta}</p></div>
            <div className="job-main"><h4>{job.role}</h4><ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
          </article>)}
        </div>
      </section>

      <section className="section shell toolkit">
        <div className="section-head"><div><p className="eyebrow">03 / TECHNICAL RANGE</p><h2>Deep in the stack.<br />Wide in the system.</h2></div></div>
        <div className="tool-grid">
          <article><span>CORE</span><h3>C++ · C · Python · Java · Rust</h3><p>Multithreading, lock-free design, asynchronous execution, memory management, data structures and algorithms.</p></article>
          <article><span>PLATFORM</span><h3>GCP · GKE · Kubernetes</h3><p>Compute Engine, Cloud Storage, Cloud Build, scheduling, autoscaling, model serving, CPU/GPU/TPU workloads.</p></article>
          <article><span>DISTRIBUTED</span><h3>Compute · Storage · Network</h3><p>Partitioning, service discovery, load balancing, caching, multi-zone recovery, virtualization, backpressure.</p></article>
          <article><span>PRODUCTION</span><h3>SLOs · Traces · Safe releases</h3><p>OpenTelemetry, Linux perf, debugging, integration testing, canaries, rollbacks, documentation and design review.</p></article>
        </div>
      </section>

      <section id="projects" className="section shell project-section">
        <div className="section-head"><div><p className="eyebrow">04 / SELECTED BUILDS</p><h2>Ideas made<br />executable.</h2></div><p>Low-level systems, cloud infrastructure, streaming data, intelligent agents, and complete user-facing products.</p></div>
        <div className="project-grid">
          {projects.map((project, index) => <article className="project" key={project[0]}>
            <div className="project-top"><span>{String(index + 1).padStart(2, "0")}</span><b>{project[4]}</b></div>
            <h3>{project[0]}</h3><p>{project[1]}</p>
            <div className="project-links"><a href={project[2]} target="_blank" rel="noreferrer">SourceCode ↗</a>{project[3] && <a href={project[3]} target="_blank" rel="noreferrer">Technical Demo ↗</a>}</div>
          </article>)}
        </div>
      </section>

      <section className="section shell signal">
        <div className="signal-copy"><p className="eyebrow">05 / RESEARCH & PRACTICE</p><h2>Curiosity is<br />infrastructure, too.</h2><p>My research into recommendation systems complements hands-on systems work: measure the signal, understand the tradeoffs, and build the path from an idea to reliable execution.</p></div>
        <div className="paper-card"><span>IEEE PUBLICATION · 2023</span><h3>Comparative Study of Movie Recommendation Systems using Feature Engineering</h3><div><a href="https://ieeexplore.ieee.org/document/10094480" target="_blank" rel="noreferrer">Read Paper ↗</a><a href="https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb" target="_blank" rel="noreferrer">SourceCode ↗</a><a href="https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view" target="_blank" rel="noreferrer">Certificate ↗</a></div></div>
      </section>

      <section className="section shell education"><p className="eyebrow">06 / EDUCATION</p><div><article><span>ILLINOIS INSTITUTE OF TECHNOLOGY</span><h3>M.S., Computer Science</h3></article><article><span>NATIONAL INSTITUTE OF TECHNOLOGY, CALICUT</span><h3>B.S., Computer Science</h3></article></div></section>

      <section className="contact shell">
        <p className="eyebrow">BUILD WHAT LASTS</p><h2>Let’s engineer<br />the dependable layer.</h2>
        <div className="contact-links"><a href="mailto:devkumar.dklv@gmail.com">devkumar.dklv@gmail.com ↗</a><a href="tel:+13125328223">+1 312 532 8223 ↗</a><a href="https://github.com/devthedevil" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://leetcode.com/u/dev_kumar_dklv/" target="_blank" rel="noreferrer">LeetCode ↗</a></div>
      </section>
    </main>
  );
}
