<style>
.markdown-body > h1:first-of-type {
  display: none;
}
</style>

# Zhihua Lai, PhD

**Senior Software Engineer** | **Distributed Systems** | **Platform & DevOps Engineering** | **C/C++/C#** | **Linux & Kubernetes** | **Cloud & AI Infrastructure**

🏠 Cambridge, UK | 📧 dr.zhihua.lai [AT] gmail.com | 📞 +44 (0)7939 518997 | **UK ILR**

- **Version:** 31 December 2026 · **Latest:** [https://doctorlai.github.io](https://doctorlai.github.io)
- **LinkedIn:** [https://www.linkedin.com/in/doctorlai](https://www.linkedin.com/in/doctorlai)
- **Microsoft Research Profile:** [Archived on 12 December 2026](https://web.archive.org/web/20261212065000/https://www.microsoft.com/en-us/research/people/zhihualai/)
- **ORCID iD:** [https://orcid.org/0009-0005-6429-7194](https://orcid.org/0009-0005-6429-7194)

---

## PROFESSIONAL SUMMARY

- Senior Software Engineer on the **Physical AI Team** at **[CoreWeave](https://www.coreweave.com/)** in London, UK, from **4 January 2027**
- Senior Software Engineer at **Microsoft Research Cambridge** (2021–2026): **AI/ML infrastructure, high-performance systems, robotics, cloud infrastructure, and 5G/6G networking**
- Former **AWS engineer** and Day-1 contributor to **Amazon S3 Object Lambda**
- Former **General Electric Staff Software Engineer**, contributing to the Smallworld GIS platform and **Magik** programming language
- **PhD in Computer Science**, with research and publications in wireless systems and algorithms
- **Top-3 Witness (Block Producer)** on the **Steem blockchain**

Proven track record of delivering **low-latency, production-grade systems** across **C/C++, Linux, eBPF, distributed cloud infrastructure, large-scale storage systems, and AI/ML platforms**.

---

## CORE SKILLS

- **Systems & Networking:** C, C++, Python, Linux, eBPF, low-latency systems
- **Cloud & Distributed Systems:** AWS, Azure, Kubernetes, cloud infrastructure
- **AI/ML Infrastructure:** GPU inference, ML tooling, compute platforms, robotics
- **Research & Engineering:** Algorithms, performance optimisation, rapid prototyping (0→1)
- **Blockchain:** Infrastructure, APIs, dApps, block production

---

## PROFESSIONAL EXPERIENCE

### **CoreWeave — Senior Software Engineer**
**Physical AI Team, London, UK**\
*From 4 January 2027*

### **Microsoft Research Cambridge — Senior Software Engineer**
**Intelligent Networked Systems (formerly Azure for Operators)**\
[https://www.microsoft.com/en-us/research/group/ins/](https://www.microsoft.com/en-us/research/group/ins/)  
*July 2021 – December 2026*

- Contributed to **AI tooling and standardised development images for Microsoft Research**, enabling researchers to build, run, and experiment with AI workloads more efficiently.
- Built and improved the **ML Proxy**, a core infrastructure component for **load balancing and routing inference requests across GPU backends**, improving scalability and accelerator utilisation.
- Built components of the **data flywheel and model-training pipeline for robotics applications**, supporting continuous data ingestion, processing, training, and model improvement.
- Contributed extensively to a **CLI for submitting, monitoring, and managing ML experiments** across Microsoft compute platforms, simplifying researchers' interaction with large-scale compute infrastructure.
- Contributed extensively to **Project Janus**, a userspace **eBPF-based instrumentation and control framework** for securely deploying monitoring and control functions.
- Developed Embedded Rust firmware on **ESP32-C6** and integrated a robotic gripper with **ROS2**, bridging CAN-based robot commands to **UART/RS485** hardware control and publishing device status back into the ROS2 stack.
- Evaluated power efficiency and throughput of **ROS2** communication on Android, comparing a **Kotlin** bridge against native **C++ CycloneDDS** under controlled, equivalent traffic rates; implemented deadline-based pacing to prevent cumulative timing drift and ensure reproducible measurements.
- Designed and developed a **C#/.NET-based** Open RAN base station provisioning framework, leveraging **Azure Functions**, **Azure Service Bus**, and **MySQL** to automate provisioning workflows and enable scalable, reliable cloud-based orchestration.
- Designed and implemented a **sandbox** environment enabling agents to submit ML experiments to compute platforms.
- Designed and implemented a comprehensive integration testing framework for the Robotics application, improving test automation, reliability, and validation efficiency.

I helped researchers turn ideas into working prototypes. My work spanned eBPF in C, performance-critical C++, C#, Android, ROS2 robotics, and Embedded Rust on ESP32.

I built tools for submitting experiments and managing infrastructure across Microsoft compute platforms. These tools helped researchers iterate faster and reproduce their machine learning experiments at scale.

**Technical areas:**  
C, C++, Python, C#, Linux, eBPF, Azure, Kubernetes, AI/ML Infrastructure, GPU Inference, Compute Platforms, GitHub CI/CD, Research

### Selected Microsoft Open-Source Contributions

GitHub username: **doctorlai-msrc**

- [https://github.com/microsoft/jbpf](https://github.com/microsoft/jbpf)
- [https://github.com/microsoft/jrt-controller](https://github.com/microsoft/jrt-controller)
- [https://github.com/microsoft/jbpf-protobuf](https://github.com/microsoft/jbpf-protobuf)
- [https://github.com/microsoft/exekias](https://github.com/microsoft/exekias)

### Hackathons

- **2026 — Spirit of Hackathon Award**
- **2025 — Societal Impact Award**

### Selected Publications

- *Distributed AI Platform for the 6G RAN* — Open-AI RAN'25  
  [https://doi.org/10.48550/arXiv.2410.03747](https://doi.org/10.48550/arXiv.2410.03747)

- *Taking 5G RAN Analytics and Control to a New Level* — ACM MobiCom'23  
  [https://dl.acm.org/doi/10.1145/3570361.3592493](https://dl.acm.org/doi/10.1145/3570361.3592493)

- *Programmable RAN Platform for Flexible Real-Time Control and Telemetry* — ACM MobiCom'23  
  **Best Demo Award Runner-Up**  
  [https://dl.acm.org/doi/10.1145/3570361.3614065](https://dl.acm.org/doi/10.1145/3570361.3614065)

### Previous Publications

- *Radio Propagation Modelling*, Chapter 2 in **Heterogeneous Cellular Networks: Theory, Simulation and Deployment**, Cambridge University Press, 2012
- *Outdoor-Indoor Channel*, Chapter 5 in **LTE-Advanced and Next Generation Wireless Networks: Channel Modelling and Propagation**, John Wiley & Sons, 2012
- *Intelligent Ray Launching Algorithm for Indoor Scenarios* — Radioengineering / Towards EUCAP 2012

---

### **Amazon Web Services — Software Development Engineer (L5)**
**AWS S3, Cambridge, UK**  
*January 2020 – July 2021*

Core contributor to **Amazon S3 Object Lambda**.

- Contributed to the design, development, and global launch of **Amazon S3 Object Lambda**, a new AWS S3 capability serving customers at global cloud scale.  
  [https://aws.amazon.com/s3/features/object-lambda/](https://aws.amazon.com/s3/features/object-lambda/)
- Built internal performance-analysis tooling to identify system bottlenecks, investigate latency, and improve operational visibility across highly distributed storage infrastructure.
- Supported production operations through an **on-call rotation** for business-critical AWS services, including S3 Object Lambda, troubleshooting live issues and maintaining service reliability.
- Worked across service development, infrastructure, diagnostics, performance analysis, and operational readiness in a large-scale distributed-systems environment.

**Technical areas:**  
Java, Amazon S3, AWS Lambda, Distributed Systems, Performance Analysis, Cloud Infrastructure, Production Operations, On-Call

---

### **General Electric — Staff Software Engineer**
**Smallworld GIS, Cambridge, UK**  
*December 2018 – January 2020*

Core contributor to the **Smallworld GIS platform and Magik programming language**.

- Identified missing language capabilities in Magik and independently designed and implemented **native `while` loop and regular-expression support**.
- Took both features from prototype through technical review, implementation, testing, backward-compatibility validation, and product approval.
- Worked across engineering and product teams to safely introduce language changes into a platform with **millions of lines of production code**.
- Both capabilities were accepted and shipped as part of the **Smallworld 5.x** release.

[https://en.wikipedia.org/wiki/Magik_(programming_language)](https://en.wikipedia.org/wiki/Magik_(programming_language))

**Technical areas:**  
C, C++, Java, Magik, Programming Languages, Compiler/Language Development, Testing Frameworks, CI/CD

---

### **Ranplan Wireless — Principal Algorithm Engineer**
**Cambridgeshire, UK**  
*September 2010 – November 2018*  
[https://ranplanwireless.com/](https://ranplanwireless.com/)

Led the research, design, and implementation of radio-propagation algorithms for **Ranplan's Radio Propagation Model (RPM)**, one of the company's core intellectual-property assets and a key component of its commercial wireless-network planning products.

- **Lead developer of Ranplan's radio-wave propagation engine**, one of the company's core commercial IP platforms.
- Designed and implemented **ray-tracing, diffraction, and wireless channel-modelling algorithms** used in commercial indoor and outdoor network-planning tools.
- Designed and implemented radio wave propagation calibration algorithms to tune environment-specific material parameters.
- Led a major **C++ rewrite and performance optimisation** of the propagation engine, including **OpenCL GPU acceleration and performance-critical inline assembly**.
- Researched and prototyped **machine-learning algorithms for wireless modelling**, e.g. KNN-based geolocation.
- Developed high-performance **32-bit and 64-bit propagation components and extensibility APIs** using C++, Delphi, C#, and low-level optimisation techniques.
- Designed algorithms for processing and converting **GIS, clutter, terrain, and building data** into representations used by propagation simulations.
- Led development of supporting products and components including **GeoConverter** and **GLS licensing services**.
- Designed and implemented **1,500+ Win32/64 COM APIs** in Delphi and built extensive unit and integration test suites.
- Developed internal engineering tooling for **performance analysis, statistics, code quality, CI, and automated validation**.
- Provided **Level 3 technical support and customer consulting** for complex wireless-planning and propagation-modelling scenarios.
- Contributed to **Ranplan patents and technical research** in radio propagation, channel modelling, and indoor positioning.
- Contributed extensively to the development of a commercial **C#/.NET** radio network planning application i.e. iBuildNet, implementing core functionality, enhancing performance, and maintaining a complex, production-grade software platform.

**Technical areas:**  
C++, C#, Delphi, Win32 Assembly, OpenCL, GPU Computing, Ray Tracing, Ray Casting/Launching, Radio Propagation, Wireless Channel Modelling, GIS, Machine Learning, KNN, Performance Optimisation, CI/CD (Jenkins), Testing, Research

---

## EDUCATION

### **PhD, Computer Science — Wireless & Algorithms**
**University of Bedfordshire, UK** · 2006–2010  

Thesis: *The Development of an Intelligent Ray Launching Algorithm for Wireless Network Planning*

### **BSc, Computer Science — First Class Honours**
**University of Luton, UK** · 2004–2006  

Final Project: *[Chinese Chess](https://steakovercooked.com/Application/delphi.chess)*

---

## PATENTS — SELECTED

- *Method for Predicting Outdoor 3D Signal Field Strength* — PCT/GB2015/053224
- *Method for Predicting Indoor 3D Signal Field Strength* — PCT/GB2015/053223
- *WiFi Multi-Band Fingerprint-Based Indoor Positioning* — WO/2018/167500

---

## BLOCKCHAIN & OPEN-SOURCE LEADERSHIP

- **Top-3 Witness (Block Producer)** on the **Steem blockchain**
- Architect and operator of **Steem infrastructure, APIs, explorers, and services**
- Maintainer of open-source blockchain tooling and load-balancing infrastructure

---

## HONOURS & AWARDS

- **1999 — Zu Chongzhi Cup Mathematics Invitational**, [Second Prize, Xiamen division](https://doctorlai.github.io/images/zu-chongzhi-cup-1999)
- **2002 — ACM National Olympiad in Informatics**, [Third Prize, Advanced Group, 8th NOIP Competition](https://doctorlai.github.io/images/noip-2002)
- **2009 — Marie Curie Fellowship for Transfer of Knowledge**, EU/Switzerland · Feb/2009~Dec/2009 · EIA-FR Grid Group @ [University of Applied Sciences of Western Switzerland, Fribourg](https://www.heia-fr.ch/)

---

## SELECTED MICROSOFT CERTIFICATIONS

- **[AI-500 — Multi-Agent AI Solutions [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/275a755486a5615c)**
- **[AZ-305 — Azure Solutions Architect [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/175fea2345b64cbc)**
- **[SC-100 — Cybersecurity Architect [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/96fdec261f1b4304)**
- **[AZ-400 — DevOps Engineer [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/510e848d686f15ce)**
- **[AZ-401 — Agentic DevOps Engineer [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/6a0e1014b5edbe22)**
- **[MS-102 — Microsoft 365 Administrator [Expert]](https://learn.microsoft.com/en-us/users/zhihualai/credentials/6d03220147720411)**
- **[AZ-104 — Azure Administrator Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/265ff2a66b4af88f)**
- **[AZ-204 — Azure Developer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/7f88b726d3e912c3)**
- **[AZ-500 — Azure Security Engineer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/5d04bd884696ada4)**
- **[AZ-700 — Azure Network Engineer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/75eeb643b0d98a99)**
- **[SC-200 — Security Operations Analyst Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/ece995a7fc5e1d68)**
- **[SC-300 — Identity and Access Administrator Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/bde9e682aaa316bc)**
- **[SC-500 — Cloud and AI Security Engineer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/2f6f5b37a9effda3)**
- **[AB-100 — Agentic AI Business Solutions Architect](https://learn.microsoft.com/en-us/users/zhihualai/credentials/54ea77333c601c1f)**
- **[AB-620 — AI Agent Builder Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/2b3b61b828c8249b)**
- **[AI-102 — Azure AI Engineer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/272a443f697946e0)**
- **[AI-103 — Azure AI Apps and Agents Developer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/8ea8289f33cb583e)**
- **[AI-200 — Azure AI Cloud Developer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/cf63639c66f72d2b)**
- **[AI-300 — Machine Learning Operations Engineer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/4fe7a610f45e5584)**
- **[DP-300 — Azure Database Administrator Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/5d25717b9d1a24e9)**
- **[DP-800 — SQL AI Developer Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/1884008cab53d2e2)**
- **[GH-500 — GitHub Advanced Security](https://learn.microsoft.com/en-us/users/zhihualai/credentials/d69bc092596eb053)**
- **[GH-600 — Agentic AI Developer](https://learn.microsoft.com/en-us/users/zhihualai/credentials/ab15b09480d02a35)**
- **[PL-300 — Power BI Data Analyst Associate](https://learn.microsoft.com/en-us/users/zhihualai/credentials/8007abf0a3707ebf)**

Additional Microsoft certifications include Azure, AI, security, GitHub, Power Platform, and data credentials.

**Full list of 37 Microsoft certifications (by exam code):**

[https://doctorlai.github.io/microsoft-certifications](https://doctorlai.github.io/microsoft-certifications)

---

## AMD AND GOOGLE CLOUD CERTIFICATIONS

- **[AMD ROCm Certified Associate](https://www.credly.com/badges/3ceda343-f48b-483e-8230-fcf346e06b82)** — December 2026
- **[Generative AI Leader](https://www.credly.com/badges/501acfa5-9745-4f0f-bdbb-b0021a9322c0)** — Google Cloud Certified, March 2026

---

## MISCELLANEOUS

- **Full UK driving licence** — 14+ years
- [Teaching my sons](https://doctorlai.github.io/teaching-kids) **Python, data structures, and algorithms** through **700+ documented sessions since November 2020**\
  [https://www.youtube.com/playlist?list=PL0tRUxz8YTPSnMC2Rc17zE8DcQcyOlc4A](https://www.youtube.com/playlist?list=PL0tRUxz8YTPSnMC2Rc17zE8DcQcyOlc4A) · [https://zhihua-lai.com/teaching/](https://zhihua-lai.com/teaching/)
- Taught [JavaScript with the BBC micro:bit](https://doctorlai.github.io/posts/2026/teaching-microbit-at-chesterton) to children aged 8–12 at **Chesterton Community College**, Cambridge (November–December 2019)
