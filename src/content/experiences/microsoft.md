---
company: Microsoft Research Cambridge
companyUrl: https://www.microsoft.com/en-us/research/lab/microsoft-research-cambridge/
role: Senior Software Engineer
team: Intelligent Networked Systems (formerly Azure for Operators)
teamUrl: https://www.microsoft.com/en-us/research/group/ins/
location: Cambridge, UK
start: '2021-07'
end: '2026-12'
summary: AI/ML tooling, GPU inference infrastructure, robotics, eBPF and 5G/6G research platforms for Microsoft Research.
tech:
  - C
  - C++
  - Python
  - C#
  - Linux
  - eBPF
  - Azure
  - Kubernetes
  - AI/ML Infrastructure
  - GPU Inference
  - Compute Platforms
  - GitHub CI/CD
  - Research
---

I helped researchers turn ideas into working prototypes. My work spanned eBPF in C, performance-critical C++, C#, Android, ROS2 robotics, and Embedded Rust on ESP32.

I built tools for submitting experiments and managing infrastructure across Microsoft compute platforms. These tools helped researchers iterate faster and reproduce their machine learning experiments at scale.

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

### Selected open-source contributions

GitHub: [doctorlai-msrc](https://github.com/doctorlai-msrc)

- [microsoft/jbpf](https://github.com/microsoft/jbpf)
- [microsoft/jrt-controller](https://github.com/microsoft/jrt-controller)
- [microsoft/jbpf-protobuf](https://github.com/microsoft/jbpf-protobuf)
- [microsoft/exekias](https://github.com/microsoft/exekias)

### Hackathons

- **2026** — Spirit of Hackathon Award
- **2025** — Societal Impact Award
