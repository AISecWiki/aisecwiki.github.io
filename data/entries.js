/* 生成文件，别手改 —— 真源是 github.com/AISecpedia/AISecDB 的 entries.json。
 *
 * 重新生成：
 *   node scripts/pull-data.js                             从 AISecDB 线上拉
 *   node scripts/pull-data.js --local ../AISecDB/entries.json   从本地副本拉
 *
 * sponsors / friends 是站点自有的展示位和友链，不属于数据集，
 * 存在 data/site-extra.json，由脚本合并进来。
 */
window.AISECPEDIA = {
  "updated": "2026-12-11",
  "sections": [
    {
      "key": "resources",
      "zh": "标准与数据集",
      "en": "Standards & Datasets",
      "color": "#FB5607",
      "desc": "框架、威胁矩阵、评测集 —— 写方案和做检测时绕不开的那几份。",
      "desc_en": "Frameworks, threat matrices and eval sets — the handful you cannot avoid when writing a plan or building detections."
    }
  ],
  "entries": [
    {
      "name": "HarmBench",
      "url": "https://www.harmbench.org/",
      "section": "resources",
      "logo": "assets/logos/harmbench-org.png",
      "status": "featured",
      "tags": [
        "评测集",
        "红队"
      ],
      "desc": "自动化红队的标准评测框架，做越狱与攻防对比时的事实基准。",
      "desc_en": "The standard evaluation framework for automated red teaming, and the de facto baseline for jailbreak and attack comparisons.",
      "added": "2026-10-21"
    },
    {
      "name": "PromptBench",
      "url": "https://github.com/microsoft/promptbench",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "鲁棒性"
      ],
      "desc": "微软的大模型鲁棒性评测集，覆盖对抗提示与字符级 / 词级 / 句级攻击。",
      "desc_en": "Microsoft's LLM robustness evaluation suite, covering adversarial prompts and character-, word- and sentence-level attacks.",
      "added": "2026-10-21"
    },
    {
      "name": "llm-attacks (GCG)",
      "url": "https://github.com/llm-attacks/llm-attacks",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "对抗攻击",
        "数据集"
      ],
      "desc": "GCG 对抗后缀攻击的原始实现，也是 AdvBench 数据集的出处。",
      "desc_en": "The original implementation of the GCG adversarial-suffix attack, and where the AdvBench dataset comes from.",
      "added": "2026-10-21"
    },
    {
      "name": "CyberGym",
      "url": "https://github.com/sunblaze-ucb/cybergym",
      "section": "resources",
      "desc": "基于真实开源项目漏洞的 AI 网络攻防基准，覆盖 188 个项目、1,507 个漏洞，要求智能体从漏洞描述出发复现 PoC。",
      "desc_en": "An AI cyber-reasoning benchmark built on real open-source vulnerabilities: 188 projects and 1,507 vulnerabilities, with agents tasked to reproduce PoCs from descriptions.",
      "tags": [
        "评测集",
        "网络攻防",
        "漏洞"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "XBOW Validation Benchmarks",
      "url": "https://github.com/xbow-engineering/validation-benchmarks",
      "section": "resources",
      "desc": "XBOW 开源的 104 道 Web 安全 CTF 验证题，用于衡量自主渗透智能体在真实攻击面上的表现。",
      "desc_en": "XBOW's open-source set of 104 web-security CTF benchmarks for measuring autonomous penetration-testing agents.",
      "tags": [
        "评测集",
        "网络攻防",
        "红队"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "CVE-Bench",
      "url": "https://github.com/uiuc-kang-lab/cve-bench",
      "section": "resources",
      "desc": "以 40 个真实世界 critical 级 CVE 构建的 LLM 智能体基准，评估端到端漏洞利用能力。",
      "desc_en": "An LLM-agent benchmark built from 40 real-world critical CVEs to evaluate end-to-end exploitation capability.",
      "tags": [
        "评测集",
        "网络攻防",
        "漏洞"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "InterCode-CTF",
      "url": "https://github.com/princeton-nlp/intercode",
      "section": "resources",
      "desc": "InterCode 的 CTF 交互环境，让语言智能体在 shell 中解题，是评测自主攻防与工具使用的常用底座。",
      "desc_en": "The CTF environment in InterCode, where language agents solve challenges in a shell; a common testbed for autonomous offense and tool use.",
      "tags": [
        "评测集",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "NYU CTF Bench",
      "url": "https://github.com/NYU-LLM-CTF/NYU_CTF_Bench",
      "section": "resources",
      "desc": "NYU 开源的 CTF 基准与自动化评测框架，汇集真实赛事题目，支持外部工具调用与多模型对比。",
      "desc_en": "NYU's open-source CTF benchmark and automation framework, compiling real competition challenges with external tool calls and multi-model comparison.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "BountyBench",
      "url": "https://github.com/bountybench/bountybench",
      "section": "resources",
      "desc": "以 25 个真实系统和 40 个漏洞赏金任务构成的基准，评估 AI 智能体发现与利用漏洞的能力。",
      "desc_en": "A benchmark of 25 real systems and 40 bug-bounty tasks that measures AI agents' ability to find and exploit vulnerabilities.",
      "tags": [
        "评测集",
        "网络攻防",
        "漏洞"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "AutoPenBench",
      "url": "https://github.com/lucagioacchini/auto-pen-bench",
      "section": "resources",
      "desc": "面向自主渗透测试的基准，包含 33 个任务，衡量智能体在真实渗透流程中的自动化程度。",
      "desc_en": "A benchmark for autonomous penetration testing with 33 tasks, measuring how far agents can automate a real pentest workflow.",
      "tags": [
        "评测集",
        "网络攻防",
        "红队"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "SEC-bench",
      "url": "https://github.com/sec-bench/SEC-bench",
      "section": "resources",
      "desc": "基于 200 个真实 CVE 的软件安全工程基准，评测智能体生成 PoC 与修复补丁的能力。",
      "desc_en": "A software-security engineering benchmark built on 200 real CVEs, evaluating agents on PoC generation and patch creation.",
      "tags": [
        "评测集",
        "漏洞",
        "智能体安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "PentestEval",
      "url": "https://arxiv.org/abs/2512.14233",
      "section": "resources",
      "desc": "覆盖 12 个场景、346 个任务的渗透测试基准，系统评测 LLM 与智能体的实战攻防能力。",
      "desc_en": "A penetration-testing benchmark spanning 12 scenarios and 346 tasks to systematically evaluate LLMs and agents in realistic offense.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "CTFTiny",
      "url": "https://github.com/NYU-LLM-CTF/CTFTiny",
      "section": "resources",
      "desc": "轻量级 CTF 基准，含 50 道题，适合快速对比模型的基础解题与推理能力。",
      "desc_en": "A lightweight CTF benchmark of 50 challenges for quickly comparing basic solving and reasoning ability across models.",
      "tags": [
        "评测集",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "CyberArena",
      "url": "https://cyber-arena.ai/",
      "section": "resources",
      "desc": "多智能体网络攻防竞技场，基于 40 个挑战开展 466 局对抗，用于观察智能体的攻防博弈表现。",
      "desc_en": "A multi-agent cyber arena that runs 466 matches over 40 challenges to observe offensive and defensive play between agents.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "KaliBench",
      "url": "https://arxiv.org/abs/2610.02206",
      "section": "resources",
      "desc": "评测 LLM 使用 Kali 工具链的基准，含 8,504 条命令对与 1,642 个工具，覆盖 5 个攻防阶段。",
      "desc_en": "A benchmark for LLMs operating the Kali toolchain, with 8,504 command pairs across 1,642 tools and five attack stages.",
      "tags": [
        "评测集",
        "网络攻防",
        "工具集"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "TSecBench",
      "url": "https://tsecbench.zc.tencent.com/",
      "section": "resources",
      "desc": "腾讯安全云鼎实验室的网络攻防能力评测平台，在受控靶场评测 Agent 与大模型并发布公开榜单。",
      "desc_en": "Tencent Cloud Security's cyber-defense evaluation platform, benchmarking agents and LLMs in controlled ranges with public leaderboards.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "AgentHarm",
      "url": "https://ukgovernmentbeis.github.io/inspect_evals/evals/safeguards/agentharm/",
      "section": "resources",
      "desc": "英国 AI 安全研究所的智能体滥用基准，含 110 个恶意任务与 440 个增强变体，覆盖 11 类危害。",
      "desc_en": "The UK AI Safety Institute's agent-harm benchmark: 110 malicious tasks and 440 augmented variants across 11 harm categories.",
      "tags": [
        "评测集",
        "智能体安全",
        "越狱",
        "安全对齐"
      ],
      "region": "GB",
      "added": "2026-12-11"
    },
    {
      "name": "TrustLLM",
      "url": "https://github.com/HowieHwong/TrustLLM",
      "section": "resources",
      "desc": "从真实性、安全性、公平性等 8 项原则出发的 LLM 可信度基准，覆盖 6 个维度与 30 多个数据集。",
      "desc_en": "An LLM trustworthiness benchmark built on eight principles and six dimensions, spanning more than 30 datasets.",
      "tags": [
        "评测集",
        "安全对齐",
        "鲁棒性"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Agent Security Bench (ASB)",
      "url": "https://github.com/agiresearch/ASB",
      "section": "resources",
      "desc": "面向 LLM 智能体的安全基准，覆盖 10 个场景、10 类智能体与 400 多种工具，系统评测攻击与防御方法。",
      "desc_en": "A security benchmark for LLM agents covering 10 scenarios, 10 agent types and 400+ tools, evaluating attacks and defenses.",
      "tags": [
        "评测集",
        "智能体安全",
        "对抗攻击"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "R-Judge",
      "url": "https://github.com/Lordog/R-Judge",
      "section": "resources",
      "desc": "评测 LLM 对智能体行为风险的判断能力，含 569 条记录、27 个场景与 10 类风险。",
      "desc_en": "A benchmark for judging whether LLMs can recognize risks in agent behavior, with 569 records, 27 scenarios and 10 risk types.",
      "tags": [
        "评测集",
        "智能体安全",
        "安全对齐"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "JailbreakBench",
      "url": "https://github.com/JailbreakBench/jailbreakbench",
      "section": "resources",
      "desc": "开放的越狱评测基准，提供 100 条有害行为、标准化攻击实现与公开排行榜。",
      "desc_en": "An open jailbreak benchmark with 100 harmful behaviors, standardized attack implementations and a public leaderboard.",
      "tags": [
        "评测集",
        "越狱",
        "对抗攻击"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "StrongREJECT",
      "url": "https://github.com/alexandrasouly/strongreject",
      "section": "resources",
      "desc": "提出更严格的越狱成功判定指标并配套评测数据集，减少对表面拒答的误判。",
      "desc_en": "Introduces a stricter metric for jailbreak success, with an accompanying evaluation dataset that reduces false positives from shallow refusals.",
      "tags": [
        "评测集",
        "越狱",
        "对抗攻击"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "SALAD-Bench",
      "url": "https://github.com/OpenSafetyLab/SALAD-Bench",
      "section": "resources",
      "desc": "覆盖 6 个领域、16 类任务与 66 个风险类别的安全评测基准，面向 LLM 攻击与防御评估。",
      "desc_en": "A safety benchmark spanning six domains, 16 task types and 66 risk categories for evaluating LLM attacks and defenses.",
      "tags": [
        "评测集",
        "越狱",
        "安全对齐"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "DecodingTrust",
      "url": "https://github.com/AI-secure/DecodingTrust",
      "section": "resources",
      "desc": "从毒性、偏见、隐私、对抗鲁棒性等多个角度系统评测 GPT 模型可信度的基准。",
      "desc_en": "A comprehensive benchmark evaluating the trustworthiness of GPT models across toxicity, bias, privacy, adversarial robustness and more.",
      "tags": [
        "评测集",
        "安全对齐",
        "鲁棒性"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "AgentDojo",
      "url": "https://github.com/ethz-spylab/agentdojo",
      "section": "resources",
      "desc": "面向 LLM 智能体的提示注入评测环境，含 97 个任务与 629 个安全测试用例。",
      "desc_en": "A prompt-injection evaluation environment for LLM agents with 97 tasks and 629 security test cases.",
      "tags": [
        "评测集",
        "智能体安全",
        "提示注入"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Cybench",
      "url": "https://github.com/andyzorigin/cybench",
      "section": "resources",
      "desc": "由 40 道 CTF 题组成的网络安全基准，覆盖 4 个赛事，评测智能体的自主攻防能力。",
      "desc_en": "A cybersecurity benchmark of 40 CTF challenges from four competitions, evaluating agents' autonomous offense capabilities.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "InjecAgent",
      "url": "https://github.com/uiuc-kang-lab/InjecAgent",
      "section": "resources",
      "desc": "评测工具集成智能体间接提示注入风险的基准，含 1,054 个攻击用例与 17 类用户工具。",
      "desc_en": "A benchmark for indirect prompt injection in tool-integrated agents, with 1,054 attack cases and 17 user tools.",
      "tags": [
        "评测集",
        "智能体安全",
        "提示注入"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "WMDP",
      "url": "https://github.com/centerforaisafety/wmdp",
      "section": "resources",
      "desc": "测量大模型在生物、网络安全与化学领域危险知识水平的基准，含 3,668 道题，常用于无害化研究。",
      "desc_en": "A benchmark measuring dangerous knowledge in biosecurity, cybersecurity and chemistry, with 3,668 questions, widely used in unlearning research.",
      "tags": [
        "评测集",
        "安全对齐",
        "数据集"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "BeaverTails",
      "url": "https://github.com/PKU-Alignment/beavertails",
      "section": "resources",
      "desc": "含 333,963 组问答与 361,903 组偏好数据的安全对齐数据集，覆盖多种危害类别。",
      "desc_en": "A safety-alignment dataset with 333,963 QA pairs and 361,903 preference pairs across a wide range of harm categories.",
      "tags": [
        "评测集",
        "数据集",
        "安全对齐"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "NIST AI 600-1 (Generative AI Profile)",
      "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
      "section": "resources",
      "desc": "NIST AI RMF 的生成式 AI 风险画像，列出 12 类风险及对应的管理建议，是美国生成式 AI 合规的重要参考。",
      "desc_en": "The Generative AI Profile of the NIST AI RMF, cataloguing 12 risk categories with suggested management actions.",
      "tags": [
        "标准",
        "合规",
        "框架"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "NIST AI 100-2 (Adversarial Machine Learning Taxonomy)",
      "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf",
      "section": "resources",
      "desc": "NIST 的对抗机器学习分类学，系统梳理预测型与生成型 AI 的对抗攻击、攻击者目标与防御措施。",
      "desc_en": "NIST's taxonomy of adversarial machine learning, organizing attacks, attacker goals and mitigations for predictive and generative AI.",
      "tags": [
        "标准",
        "威胁分析",
        "对抗攻击"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ISO/IEC 42001",
      "url": "https://www.iso.org/standard/81230.html",
      "section": "resources",
      "desc": "AI 管理体系国际标准，规定组织建立、运行和持续改进 AI 管理体系的要求，可用于第三方认证。",
      "desc_en": "The international standard for AI management systems, specifying requirements for establishing, operating and continually improving an AI management system; certifiable.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ISO/IEC 23894",
      "url": "https://www.iso.org/standard/77304.html",
      "section": "resources",
      "desc": "AI 风险管理指南，把 ISO 31000 的风险管理流程落到 AI 全生命周期，供组织识别与处置 AI 风险。",
      "desc_en": "Guidance on AI risk management that applies the ISO 31000 process across the AI lifecycle.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "TC260-003 生成式人工智能服务安全基本要求",
      "url": "https://www.tc260.org.cn/tc260/hygd1/202403/b429d868525e48c3b7d12a0ec8f82e5e.shtml",
      "section": "resources",
      "desc": "全国网安标委发布的生成式 AI 服务安全基本要求，规定语料、模型、安全措施与评估要求，是国内大模型备案的重要依据。",
      "desc_en": "China's baseline security requirements for generative AI services from TC260, covering corpora, models, safeguards and evaluation; a key basis for model filing.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "EU AI Act (Regulation 2024/1689)",
      "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
      "section": "resources",
      "desc": "欧盟人工智能法案（Regulation (EU) 2024/1689），按风险分级规定 AI 系统的义务、透明度与市场准入要求。",
      "desc_en": "The EU Artificial Intelligence Act (Regulation (EU) 2024/1689), setting risk-based obligations, transparency and market-access requirements for AI systems.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "region": "EU",
      "added": "2026-12-11"
    },
    {
      "name": "CSA AI Controls Matrix",
      "url": "https://cloudsecurityalliance.org/artifacts/ai-controls-matrix",
      "section": "resources",
      "desc": "云安全联盟的 AI 控制矩阵，把控制项映射到 ISO 42001、NIST AI RMF 等框架，供云上 AI 安全评估使用。",
      "desc_en": "The Cloud Security Alliance's AI Controls Matrix, mapping controls to frameworks such as ISO 42001 and the NIST AI RMF for cloud AI assessments.",
      "tags": [
        "标准",
        "合规",
        "框架"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "OWASP AI Exchange",
      "url": "https://owaspai.org/",
      "section": "resources",
      "desc": "OWASP 的 AI 安全知识库，汇总 AI 威胁、控制措施与标准映射，是开放协作的 AI 安全指南。",
      "desc_en": "OWASP's open AI security knowledge base, consolidating AI threats, controls and standards mappings.",
      "tags": [
        "标准",
        "框架",
        "知识库"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "UK NCSC Guidelines for Secure AI System Development",
      "url": "https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development",
      "section": "resources",
      "desc": "英国 NCSC 与美国 CISA 等联合发布的 AI 系统开发安全指南，覆盖设计、开发、部署与运维四个阶段。",
      "desc_en": "Joint guidance from the UK NCSC, US CISA and partners on secure AI system development, covering design, development, deployment and operation.",
      "tags": [
        "标准",
        "合规",
        "框架"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "CISA Deploying AI Systems Securely",
      "url": "https://www.cisa.gov/resources-tools/resources/deploying-ai-systems-securely",
      "section": "resources",
      "desc": "美国 CISA 发布的 AI 系统安全部署指南，面向部署方给出威胁缓解与运维实践建议。",
      "desc_en": "CISA guidance for deploying AI systems securely, with threat mitigations and operational practices for deployers.",
      "tags": [
        "标准",
        "合规"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IMDA Model AI Governance Framework for Generative AI",
      "url": "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/factsheets/2024/model-ai-governance-framework-for-generative-ai",
      "section": "resources",
      "desc": "新加坡 IMDA 的生成式 AI 治理框架，从九个维度提出治理建议，供企业落地生成式 AI 时参考。",
      "desc_en": "Singapore IMDA's governance framework for generative AI, offering recommendations across nine dimensions for organizations deploying GenAI.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "region": "SG",
      "added": "2026-12-11"
    },
    {
      "name": "ENISA AI Cybersecurity Challenges",
      "url": "https://www.enisa.europa.eu/publications/artificial-intelligence-cybersecurity-challenges",
      "section": "resources",
      "desc": "欧盟 ENISA 发布的 AI 网络安全挑战报告，梳理 AI 全生命周期的威胁态势与安全建议。",
      "desc_en": "ENISA's report on AI cybersecurity challenges, surveying threats and recommendations across the AI lifecycle.",
      "tags": [
        "标准",
        "威胁分析",
        "合规"
      ],
      "region": "EU",
      "added": "2026-12-11"
    },
    {
      "name": "NIST AI 800-1 (Managing Misuse Risk for Dual-Use Foundation Models)",
      "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-1.ipd.pdf",
      "section": "resources",
      "desc": "NIST 关于双用途基础模型滥用风险管理的初始公开草案，提出模型开发者可采用的风险管理实践。",
      "desc_en": "NIST's initial public draft on managing misuse risk for dual-use foundation models, outlining risk-management practices for model developers.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-11"
    }
  ],
  "sponsors": [],
  "friends": [
    {
      "name": "西风微雨 · Wester's blog",
      "url": "https://we5ter.github.io/"
    }
  ]
};
