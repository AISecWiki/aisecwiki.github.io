/* 站点侧补充目录：AISecDB 快照（data/entries.js）之外，由本站策展维护的条目。
 *
 * 这份文件只服务 aisecwiki.github.io 的展示，不写回 AISecDB：
 *   - 新增标准/框架，以及带有 kind:"product" 的 AI 红队产品。
 *   - scripts/gen-static.js 在构建时把它合并进 entries.js 的 sections / entries，
 *     再统一预渲染；浏览器端只读取 updated 字段填页脚日期。
 *   - 同步逻辑：pull-data.js 覆盖 entries.js 后，这份补充目录仍然独立存在，
 *     下一次 gen-static.js 会再次合并，不会被 AISecDB 的更新冲掉。
 *
 * 所有 URL 均为官方来源；产品简介依据官方产品页整理，未收录无法核实的信息。
 */
window.AISECWIKI_CATALOG = {
  "updated": "2026-12-11",
  "sections": [
    {
      "key": "resources",
      "desc": "评测集、攻击实现与可引用的标准框架 —— 写红队报告和治理材料时绕不开的那几份。",
      "desc_en": "Eval sets, attack implementations and citable standards — the references you can't skip in a red-team report or a governance memo."
    },
    {
      "key": "redteam",
      "zh": "AI 红队产品",
      "en": "AI red-team products",
      "color": "#8a5a3a",
      "desc": "把 AI 红队从一次性服务变成持续能力的商业产品 —— 官方页面可查，定位各有侧重。",
      "desc_en": "Commercial products that turn AI red teaming into a repeatable capability — official pages checked, each with a different focus."
    }
  ],
  "entries": [
    {
      "name": "OWASP Top 10 for LLM Applications",
      "section": "resources",
      "url": "https://genai.owasp.org/llm-top-10/",
      "publisher": "OWASP GenAI Security Project",
      "logo": "assets/logos/owasp-org.svg",
      "desc": "生成式 AI 应用最常被引用的风险清单，2025 版覆盖提示注入、敏感信息泄露、供应链与智能体过度授权等十类风险。",
      "desc_en": "The most cited risk list for LLM applications; the 2025 edition covers ten categories, from prompt injection and sensitive-information disclosure to supply chain and excessive agency.",
      "tags": ["标准", "清单"],
      "added": "2026-12-11",
      "status": "featured"
    },
    {
      "name": "MITRE ATLAS",
      "section": "resources",
      "url": "https://atlas.mitre.org/",
      "publisher": "MITRE",
      "logo": "assets/logos/atlas-mitre-org.png",
      "desc": "以 ATT&CK 风格整理的 AI 对抗战术与技术知识库，附真实攻击案例与缓解建议。",
      "desc_en": "An ATT&CK-style knowledge base of adversarial tactics and techniques against AI systems, with real-world case studies and mitigations.",
      "tags": ["标准", "威胁矩阵", "框架"],
      "added": "2026-12-11",
      "status": "featured"
    },
    {
      "name": "NIST AI Risk Management Framework",
      "section": "resources",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework",
      "publisher": "NIST",
      "logo": "assets/logos/nist-gov.ico",
      "desc": "美国 NIST 的 AI 风险管理框架，以治理、映射、度量、管理四个职能组织风险工作。",
      "desc_en": "NIST's AI Risk Management Framework, organised around four functions: govern, map, measure and manage.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11",
      "status": "featured"
    },
    {
      "name": "ISO/IEC 42001:2023",
      "section": "resources",
      "url": "https://www.iso.org/standard/81230.html",
      "publisher": "ISO/IEC",
      "desc": "首个 AI 管理体系国际标准，规定组织建立、运行并持续改进 AI 管理体系的要求。",
      "desc_en": "The first international management-system standard for AI, specifying requirements to establish, run and continually improve an AI management system.",
      "tags": ["标准", "合规", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "TC260-003 生成式人工智能服务安全基本要求",
      "name_en": "TC260-003 Basic Security Requirements for Generative AI Services",
      "section": "resources",
      "url": "https://www.tc260.org.cn/front/postDetail.html?id=20240301164054",
      "publisher": "全国网络安全标准化技术委员会（TC260）",
      "publisher_en": "TC260 (China)",
      "logo": "assets/logos/tc260-org-cn.ico",
      "desc": "从语料来源、模型输出、安全措施到评估方法，给出生成式 AI 服务应满足的基本安全要求。",
      "desc_en": "Basic security requirements for generative AI services, covering corpus sources, model output, security measures and evaluation methods.",
      "tags": ["标准", "合规", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "EU AI Act（Regulation (EU) 2024/1689）",
      "section": "resources",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      "publisher": "European Union",
      "desc": "欧盟具有法律约束力的 AI 监管条例，按风险等级规定禁止性用途、透明度与合规义务。",
      "desc_en": "The EU's binding AI regulation, setting prohibited practices, transparency duties and compliance obligations according to risk level.",
      "tags": ["标准", "合规", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "NIST AI 600-1 Generative AI Profile",
      "section": "resources",
      "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
      "publisher": "NIST",
      "logo": "assets/logos/nist-gov.ico",
      "desc": "配合 AI RMF 使用的生成式 AI 专项画像，列出 12 类风险并给出对应建议动作。",
      "desc_en": "The Generative AI Profile that accompanies the AI RMF, listing 12 risk categories with suggested actions.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "NIST AI 100-2 Adversarial Machine Learning",
      "section": "resources",
      "url": "https://csrc.nist.gov/pubs/ai/100/2/e2025/final",
      "publisher": "NIST",
      "logo": "assets/logos/nist-gov.ico",
      "desc": "对抗机器学习的概念分类与术语，系统梳理预测时攻击、训练时投毒与隐私攻击。",
      "desc_en": "A taxonomy and terminology for adversarial machine learning, covering evasion, poisoning and privacy attacks.",
      "tags": ["标准", "框架"],
      "added": "2026-12-11"
    },
    {
      "name": "ISO/IEC 23894:2023",
      "section": "resources",
      "url": "https://www.iso.org/standard/77304.html",
      "publisher": "ISO/IEC",
      "desc": "AI 风险管理指南，把风险管理流程落到 AI 系统全生命周期的具体实践。",
      "desc_en": "Guidance on AI risk management, translating the risk process into concrete practice across the AI system lifecycle.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "人工智能安全治理框架 1.0",
      "name_en": "AI Safety Governance Framework 1.0",
      "section": "resources",
      "url": "https://www.tc260.org.cn/front/postDetail.html?id=20240906174148",
      "publisher": "全国网络安全标准化技术委员会（TC260）",
      "publisher_en": "TC260 (China)",
      "logo": "assets/logos/tc260-org-cn.ico",
      "desc": "面向 AI 全生命周期的治理框架，按风险来源分级并给出技术、管理与综合治理措施。",
      "desc_en": "A governance framework for the AI lifecycle, classifying risks by source and setting out technical, management and governance responses.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "Google Secure AI Framework (SAIF)",
      "section": "resources",
      "url": "https://saif.google/",
      "publisher": "Google",
      "logo": "assets/logos/saif-google.ico",
      "desc": "Google 的安全 AI 框架，用风险地图、控制措施与参考实现把安全要求落到开发流程。",
      "desc_en": "Google's Secure AI Framework, with a risk map, controls and reference implementations for embedding security into AI development.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "CSA AI Controls Matrix v1.1",
      "section": "resources",
      "url": "https://cloudsecurityalliance.org/artifacts/ai-controls-matrix-v1-1",
      "publisher": "Cloud Security Alliance",
      "desc": "面向 AI 的云安全控制矩阵，按控制域组织安全目标，并提供与主流 AI 框架的对照。",
      "desc_en": "A cloud-security control matrix for AI, organising objectives by control domain with mappings to major AI frameworks.",
      "tags": ["标准", "清单", "合规"],
      "added": "2026-12-11"
    },
    {
      "name": "Guidelines for Secure AI System Development",
      "section": "resources",
      "url": "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development",
      "publisher": "UK NCSC / CISA 等",
      "publisher_en": "UK NCSC / CISA et al.",
      "desc": "多国网络安全机构联合发布的 AI 系统开发指引，按设计、开发、部署、运维四个阶段组织。",
      "desc_en": "Joint guidance from international cyber agencies, organised around secure design, development, deployment, and operation and maintenance.",
      "tags": ["标准", "框架", "合规"],
      "added": "2026-12-11"
    },
    {
      "name": "OWASP AI Exchange",
      "section": "resources",
      "url": "https://owaspai.org/",
      "publisher": "OWASP",
      "logo": "assets/logos/owasp-org.svg",
      "desc": "开放协作的 AI 安全控制知识库，围绕威胁、控制措施与标准映射持续更新。",
      "desc_en": "An open, collaborative knowledge base of AI security controls, continuously updated around threats, mitigations and standards mapping.",
      "tags": ["标准", "框架", "治理"],
      "added": "2026-12-11"
    },
    {
      "name": "RedAgents",
      "section": "redteam",
      "kind": "product",
      "url": "https://redagents.cn/",
      "vendor": "微步在线 ThreatBook",
      "vendor_en": "ThreatBook",
      "desc": "多智能体并发的 AI 渗透测试平台，把红队工作流交给自主 Agent 执行。",
      "desc_en": "A multi-agent AI penetration-testing platform that hands red-team workflows to autonomous agents.",
      "intro": "RedAgents 是微步在线推出的 AI 渗透测试平台，由多个智能体组成红队并发执行侦察、漏洞验证与利用链构建。用户用自然语言描述目标与范围，平台自动编排测试流程并保留过程记录供复核。它适合把重复性的渗透测试工作前置到日常安全运营中。",
      "intro_en": "RedAgents is ThreatBook's AI penetration-testing platform, where multiple agents form red teams that run reconnaissance, vulnerability validation and exploit chaining concurrently. Operators describe the target and scope in natural language, and the platform orchestrates the workflow while keeping a reviewable record. It is aimed at moving repetitive pentest work into day-to-day security operations.",
      "tags": ["红队产品", "AI 渗透", "自主渗透"],
      "added": "2026-12-11",
      "status": "featured"
    },
    {
      "name": "AI-PTS",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.nsfocus.com.cn/html/2026/651_0528/289.html",
      "vendor": "绿盟科技 NSFOCUS",
      "vendor_en": "NSFOCUS",
      "desc": "以安全大模型 SecLLM 与多智能体驱动的自动化渗透测试系统，用自然语言下达测试任务。",
      "desc_en": "An automated penetration-testing system driven by the SecLLM security model and multiple agents, with natural-language tasking.",
      "intro": "AI-PTS 是绿盟科技推出的智能渗透测试系统，以安全大模型 SecLLM 为核心调度多个智能体协同完成信息收集、漏洞发现与验证。测试人员用自然语言下达目标与范围，系统自动编排测试链路并生成可复核的结果。它面向 Web 应用等场景，强调从任务下发到报告输出的闭环。",
      "intro_en": "AI-PTS is NSFOCUS's intelligent penetration-testing system, using its SecLLM security model to orchestrate multiple agents across reconnaissance, vulnerability discovery and validation. Testers state the target and scope in natural language, and the system assembles the testing chain and produces reviewable results. It targets web applications and other scenarios, with a closed loop from tasking to reporting.",
      "tags": ["红队产品", "AI 渗透", "多智能体"],
      "added": "2026-12-11"
    },
    {
      "name": "XBOW",
      "section": "redteam",
      "kind": "product",
      "url": "https://xbow.com/",
      "vendor": "XBOW",
      "desc": "用自主 Agent 大规模测试 Web 应用与 API，并给出可复现利用链的渗透测试平台。",
      "desc_en": "A penetration-testing platform that uses autonomous agents to test web apps and APIs at scale and produce reproducible exploit chains.",
      "intro": "XBOW 用大量自主智能体并行测试 Web 应用与 API，把单点漏洞串成可工作的攻击链，而不只停留在扫描告警。每个结论都附带可复现的利用过程，修复后平台会自动复测。它主打按需发起、结果可验证的自主渗透测试。",
      "intro_en": "XBOW runs many autonomous agents in parallel against web applications and APIs, chaining individual flaws into working attacks rather than stopping at scanner alerts. Every finding comes with a reproducible exploitation path, and the platform re-tests automatically after fixes. It is built for on-demand autonomous pentesting with verifiable results.",
      "tags": ["红队产品", "自主渗透", "AI 渗透"],
      "added": "2026-12-11",
      "status": "featured"
    },
    {
      "name": "HiddenLayer",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.hiddenlayer.com/platform/",
      "vendor": "HiddenLayer",
      "logo": "assets/logos/hiddenlayer-com.png",
      "desc": "覆盖 AI 资产发现、攻击模拟、模型供应链与运行时防护的 AI 安全平台。",
      "desc_en": "An AI security platform spanning AI discovery, attack simulation, model supply-chain security and runtime protection.",
      "intro": "HiddenLayer 的 AI 安全平台包含 AI Discovery、AI Attack Simulation、AI Supply Chain Security 与 AI Runtime Security 等模块，并单独提供红队服务。攻击模拟用自动化红队评估模型与 AI 应用，运行时模块对推理请求与模型行为做检测和阻断。平台面向需要同时管理模型资产、供应链与线上推理的企业。",
      "intro_en": "HiddenLayer's platform includes AI Discovery, AI Attack Simulation, AI Supply Chain Security and AI Runtime Security modules, plus a separate red-teaming offering. Attack simulation uses automated red teaming to assess models and AI applications, while the runtime module detects and blocks issues in inference traffic and model behaviour. It targets organisations that need to manage model assets, the supply chain and live inference together.",
      "tags": ["红队产品", "AI 安全平台", "攻击模拟"],
      "added": "2026-12-11"
    },
    {
      "name": "Cisco AI Defense",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.cisco.com/site/us/en/products/security/ai-defense/index.html",
      "vendor": "Cisco",
      "logo": "assets/logos/org-cisco-ai-defense.png",
      "desc": "基于收购的 Robust Intelligence 技术，提供 AI 资产发现、算法红队与运行时护栏。",
      "desc_en": "Built on the acquired Robust Intelligence technology, combining AI asset discovery, algorithmic red teaming and runtime guardrails.",
      "intro": "Cisco AI Defense 建立在收购的 Robust Intelligence 团队与技术之上，覆盖 AI 应用与模型的发现、验证和运行时防护。平台用算法化红队持续探测模型与 AI 应用的安全问题，并在生产流量上施加护栏策略。它面向把 AI 安全纳入既有网络安全体系的企业。",
      "intro_en": "Cisco AI Defense builds on the acquired Robust Intelligence team and technology, covering discovery, validation and runtime protection for AI applications and models. Algorithmic red teaming continuously probes models and AI apps for security issues, while guardrail policies apply to production traffic. It is aimed at enterprises folding AI security into their existing cybersecurity programme.",
      "tags": ["红队产品", "AI 安全平台", "运行时防护"],
      "added": "2026-12-11"
    },
    {
      "name": "Mindgard",
      "section": "redteam",
      "kind": "product",
      "url": "https://mindgard.ai/",
      "vendor": "Mindgard",
      "desc": "以攻击为先的 AI 安全平台，把 AI 红队、风险评估与修复验证串成闭环。",
      "desc_en": "An attack-led AI security platform that connects AI red teaming, risk assessment and remediation validation in one loop.",
      "intro": "Mindgard 源自兰卡斯特大学的研究成果，平台围绕 Recon、Attack、Remediate、Assure 四个阶段组织 AI 安全评估。它用自动化红队测试模型与 AI 应用，给出可复现的风险证据并跟踪修复。适合在模型上线前后持续做安全验证的团队。",
      "intro_en": "Mindgard grew out of research at Lancaster University and organises AI security assessment around four stages: Recon, Attack, Remediate and Assure. Automated red teaming tests models and AI applications, produces reproducible evidence of risk and tracks remediation. It suits teams that need continuous security validation before and after model release.",
      "tags": ["红队产品", "AI 安全平台", "模型评测"],
      "added": "2026-12-11"
    },
    {
      "name": "Lakera",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.lakera.ai/",
      "vendor": "Lakera（Check Point）",
      "vendor_en": "Lakera (Check Point)",
      "logo": "assets/logos/lakera-ai.png",
      "desc": "面向生成式 AI 与 Agent 的安全平台，提供 AI 红队与运行时防护。",
      "desc_en": "A security platform for generative AI and agents, offering AI red teaming and runtime protection.",
      "intro": "Lakera 提供 AI 红队、AI 应用防护与 Agent 安全能力，帮助团队在部署前发现提示注入、越狱与数据泄露等问题。运行时防护对输入输出做检测与拦截，红队能力则用持续更新的攻击集验证防御效果。Lakera 现属 Check Point。",
      "intro_en": "Lakera provides AI red teaming, AI application protection and agent security, helping teams find prompt injection, jailbreaks and data leakage before deployment. Runtime protection inspects and blocks inputs and outputs, while red teaming uses a continuously updated attack set to validate defences. Lakera is now part of Check Point.",
      "tags": ["红队产品", "运行时防护", "Agent 安全"],
      "added": "2026-12-11"
    },
    {
      "name": "Gray Swan",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.grayswan.ai/",
      "vendor": "Gray Swan",
      "desc": "以对抗测试网络与运行时防护为核心的 AI 安全平台。",
      "desc_en": "An AI security platform built around an adversarial testing network and runtime enforcement.",
      "intro": "Gray Swan 提供 Shade 与 Cygnal 两款产品：Shade 对模型和 Agent 做主动行为评估，Cygnal 在生产环境中执行安全策略。其 Arena 平台组织外部研究者持续开展对抗性红队测试。团队由 AI 安全研究者组成，强调用真实攻击验证模型的行为边界。",
      "intro_en": "Gray Swan offers Shade for active behaviour assessment of models and agents, and Cygnal for enforcing security policy in production. Its Arena platform organises external researchers for continuous adversarial red teaming. The team comes from the AI security research community and emphasises validating model behaviour with real attacks.",
      "tags": ["红队产品", "攻击模拟", "运行时防护"],
      "added": "2026-12-11"
    },
    {
      "name": "Promptfoo",
      "section": "redteam",
      "kind": "product",
      "url": "https://www.promptfoo.dev/",
      "vendor": "Promptfoo",
      "desc": "开源的 LLM 红队与评测工具，把安全测试接进 CI/CD。",
      "desc_en": "An open-source LLM red-teaming and evaluation tool that puts security testing into CI/CD.",
      "intro": "Promptfoo 是开源的 LLM 应用评测与红队工具，用声明式配置定义攻击集、断言与评分器。它覆盖提示注入、越狱、数据泄露等 50 多种漏洞类型，可在 CI/CD 中自动运行并对比不同模型与提示版本。除命令行外，也提供团队协作的云端平台。",
      "intro_en": "Promptfoo is an open-source evaluation and red-teaming tool for LLM applications, defining attack sets, assertions and graders in declarative config. It covers more than 50 vulnerability types including prompt injection, jailbreaking and data leakage, and can run in CI/CD to compare models and prompt versions. Beyond the CLI, it also offers a cloud platform for team collaboration.",
      "tags": ["红队产品", "开源", "模型评测"],
      "added": "2026-12-11"
    }
  ]
};
