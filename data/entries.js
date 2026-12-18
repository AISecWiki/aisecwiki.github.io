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
  "updated": "2026-12-18",
  "sections": [
    {
      "key": "resources",
      "zh": "标准与数据集",
      "en": "Standards & Datasets",
      "color": "#8c6520",
      "desc": "框架、威胁矩阵、评测集 —— 写方案和做检测时绕不开的那几份。",
      "desc_en": "Frameworks, threat matrices and eval sets — the handful you cannot avoid when writing a plan or building detections."
    },
    {
      "key": "cyber-models",
      "zh": "网络安全专用模型",
      "en": "Cyber security models",
      "color": "#7b4b94",
      "desc": "只做网络安全的大模型：漏洞挖掘、利用验证、威胁情报与攻防推理。厂商受限访问与开源权重都在这里。",
      "desc_en": "Models built specifically for cybersecurity — vulnerability discovery, exploit validation, threat intelligence and attack/defence reasoning, both vendor-gated and open-weight."
    },
    {
      "key": "scholars",
      "zh": "AI 安全学者",
      "en": "Scholars",
      "color": "#5154a0",
      "desc": "把研究方向和代表工作对上号的人。按方向索引，顺着论文和项目找到源头。",
      "desc_en": "The people behind the work, indexed by research direction, so a paper or project leads back to its source."
    },
    {
      "key": "journals",
      "zh": "期刊",
      "en": "Journals",
      "color": "#1f6b7d",
      "desc": "发 AI 安全论文的期刊。投稿、审稿和追进展之前，先认准这几本。",
      "desc_en": "Journals that publish AI security work — know the venues before you submit, review or follow the field."
    },
    {
      "key": "conferences",
      "zh": "会议",
      "en": "Conferences",
      "color": "#8a3f70",
      "desc": "论文首发和同行见面的地方：顶会、专业会议与研讨会。",
      "desc_en": "Where papers debut and the community meets: top conferences, specialized venues and workshops."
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
    },
    {
      "name": "OWASP AISVS (AI Security Verification Standard)",
      "url": "https://github.com/OWASP/AISVS",
      "section": "resources",
      "desc": "OWASP 的 AI 安全验证标准，给出覆盖模型生命周期、供应链、数据处理、智能体系统与 MCP 的可测试安全要求。",
      "desc_en": "OWASP's AI Security Verification Standard, defining testable security requirements across the model lifecycle, supply chain, data handling, agentic systems and MCP.",
      "tags": [
        "标准",
        "框架",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Top 10 for Agentic Applications 2026",
      "url": "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/",
      "section": "resources",
      "desc": "OWASP GenAI 安全项目对智能体应用十大风险（ASI01–ASI10）的同行评审清单，附攻击场景与缓解措施。",
      "desc_en": "The OWASP GenAI Security Project's peer-reviewed top 10 risks for agentic AI systems (ASI01–ASI10), each with example attack scenarios and mitigations.",
      "tags": [
        "标准",
        "威胁矩阵",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP AI Maturity Assessment",
      "url": "https://github.com/OWASP/www-project-ai-maturity-assessment",
      "section": "resources",
      "desc": "OWASP 的 AI 安全成熟度评估模型，帮助组织衡量 AI 项目在治理与安全实践上的成熟度。",
      "desc_en": "OWASP's AI maturity assessment for measuring how mature an organisation's AI governance and security practices are.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP AI Vulnerability Scoring System (AIVSS)",
      "url": "https://github.com/OWASP/www-project-artificial-intelligence-vulnerability-scoring-system",
      "section": "resources",
      "desc": "把 CVSS 概念扩展到 AI 风险维度的 AI 漏洞评分系统。",
      "desc_en": "OWASP's scoring system for AI-specific vulnerabilities, extending CVSS concepts to AI risk dimensions.",
      "tags": [
        "标准",
        "威胁分析",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Agent Observability Standard",
      "url": "https://aos.owasp.org/",
      "section": "resources",
      "desc": "OWASP 的智能体可观测性标准，规范智能体运行时的追踪、审计与遥测数据。",
      "desc_en": "OWASP's Agent Observability Standard for trace, audit and telemetry data from agent runtimes.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Agentic AI – Threats and Mitigations",
      "url": "https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/",
      "section": "resources",
      "desc": "OWASP 对智能体 AI 安全威胁与缓解措施的系统梳理。",
      "desc_en": "OWASP's reference on agentic AI security threats and corresponding mitigations.",
      "tags": [
        "标准",
        "威胁分析",
        "威胁矩阵"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP GenAI Incident Response Guide",
      "url": "https://genai.owasp.org/resource/genai-incident-response-guide-1-0/",
      "section": "resources",
      "desc": "面向生成式 AI 事件响应的手册，覆盖检测、遏制、取证与恢复。",
      "desc_en": "OWASP's GenAI incident response guide covering detection, containment, forensics and recovery.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP GenAI Red Teaming Manual",
      "url": "https://genai.owasp.org/resource/genai-red-teaming-manual-version-1-0/",
      "section": "resources",
      "desc": "评估生成式 AI 系统安全性、安保性与鲁棒性的八阶段红队方法手册。",
      "desc_en": "An eight-phase methodology for evaluating the security, safety and robustness of generative AI systems.",
      "tags": [
        "标准",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP LLM and GenAI Data Security Best Practices",
      "url": "https://genai.owasp.org/resource/llm-and-gen-ai-data-security-best-practices/",
      "section": "resources",
      "desc": "OWASP 关于 LLM 与生成式 AI 数据安全的最佳实践，覆盖数据生命周期与隐私风险。",
      "desc_en": "OWASP's best practices for data security in LLM and generative AI systems across the data lifecycle.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Securing Agentic AI Applications",
      "url": "https://genai.owasp.org/resource/securing-agentic-applications-guide-1-0/",
      "section": "resources",
      "desc": "OWASP 的智能体应用安全指南，给出设计、部署与运营阶段的防护建议。",
      "desc_en": "OWASP's guide to securing agentic AI applications with recommendations across design, deployment and operation.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP LLM Applications Cybersecurity and Governance Checklist",
      "url": "https://genai.owasp.org/resource/llm-applications-cybersecurity-and-governance-checklist-english/",
      "section": "resources",
      "desc": "OWASP 针对 LLM 应用的网络安全与治理核对清单。",
      "desc_en": "OWASP's cybersecurity and governance checklist for LLM applications.",
      "tags": [
        "标准",
        "清单",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP GenAI Crosswalk",
      "url": "https://genai-security-project.github.io/crosswalk/",
      "section": "resources",
      "desc": "把 OWASP GenAI 风险（LLM Top 10、Agentic Top 10、DSGAI 2026）映射到 25 个行业框架的交互式对照表。",
      "desc_en": "An interactive crosswalk mapping OWASP GenAI risks (LLM Top 10, Agentic Top 10, DSGAI 2026) to 25 industry frameworks with coverage scoring.",
      "tags": [
        "标准",
        "威胁矩阵",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP AIBOM",
      "url": "https://github.com/OWASP/owasp-aibom",
      "section": "resources",
      "desc": "OWASP 的 AI 物料清单（AIBOM）项目，为 AI 系统的组件与依赖提供结构化清单规范。",
      "desc_en": "OWASP's AI Bill of Materials project, providing a structured inventory for AI system components and dependencies.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Agent Control Standard",
      "url": "https://github.com/GenAI-Security-Project/agent-control-standard",
      "section": "resources",
      "desc": "OWASP GenAI 安全项目的开放标准，用声明式钩子与策略执行实现智能体运行时控制与可观测性。",
      "desc_en": "An open standard from the OWASP GenAI Security Project for runtime agent control with declarative hooks, policy enforcement and observability.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AARM",
      "url": "https://aarm.dev",
      "section": "resources",
      "desc": "云安全联盟（CSA）发布的智能体运行时安全规范，定义这一系统类别与应具备的能力。",
      "desc_en": "The Cloud Security Alliance specification defining the system category and capabilities for agentic runtime security.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CSA MAESTRO",
      "url": "https://cloudsecurityalliance.org/blog/2025/02/06/agentic-ai-threat-modeling-framework-maestro",
      "section": "resources",
      "desc": "云安全联盟的 MAESTRO 智能体 AI 威胁建模框架，按分层架构分析智能体系统威胁。",
      "desc_en": "The Cloud Security Alliance's MAESTRO framework for agentic AI threat modeling across layered architecture.",
      "tags": [
        "标准",
        "威胁矩阵",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CSA LLM Threats Taxonomy",
      "url": "https://cloudsecurityalliance.org/artifacts/csa-large-language-model-llm-threats-taxonomy",
      "section": "resources",
      "desc": "云安全联盟的 LLM 威胁分类体系，梳理针对大模型应用的攻击与风险类别。",
      "desc_en": "The Cloud Security Alliance's taxonomy of threats to large language models and LLM applications.",
      "tags": [
        "标准",
        "威胁矩阵",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CSA AI Model Risk Framework",
      "url": "https://cloudsecurityalliance.org/artifacts/ai-model-risk-management-framework",
      "section": "resources",
      "desc": "云安全联盟的 AI 模型风险管理框架，覆盖模型生命周期中的风险识别与控制。",
      "desc_en": "The Cloud Security Alliance's AI model risk management framework covering risk identification and controls across the model lifecycle.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ENISA Multilayer Framework for Good Cybersecurity Practices for AI",
      "url": "https://www.enisa.europa.eu/publications/multilayer-framework-for-good-cybersecurity-practices-for-ai",
      "section": "resources",
      "desc": "欧盟 ENISA 的 AI 多层网络安全实践框架，按生命周期层次给出安全建议。",
      "desc_en": "ENISA's multilayer framework for good cybersecurity practices for AI, with recommendations organised by lifecycle layer.",
      "tags": [
        "标准",
        "框架",
        "合规"
      ],
      "region": "EU",
      "added": "2026-12-17"
    },
    {
      "name": "AI Verify",
      "url": "https://github.com/aiverify-foundation/aiverify",
      "section": "resources",
      "desc": "新加坡政府支持的 AI 测试框架与工具包，用治理框架核验 AI 系统属性。",
      "desc_en": "Singapore's government-backed AI testing framework and toolkit for verifying AI system properties against governance frameworks.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "region": "SG",
      "added": "2026-12-17"
    },
    {
      "name": "MIT AI Risk Repository",
      "url": "https://airisk.mit.edu/",
      "section": "resources",
      "desc": "MIT 的 AI 风险数据库，系统整理 AI 风险的成因、领域与现有框架映射。",
      "desc_en": "MIT's repository of AI risks, systematically cataloguing causes, domains and mappings to existing frameworks.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISO/IEC 22989:2022 (AI Concepts and Terminology)",
      "url": "https://www.iso.org/standard/74296.html",
      "section": "resources",
      "desc": "ISO/IEC 的人工智能概念与术语标准。",
      "desc_en": "ISO/IEC 22989:2022, Information technology — Artificial intelligence — Artificial intelligence concepts and terminology.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "NIST SP 800-218A (Secure Software Development for GenAI)",
      "url": "https://csrc.nist.gov/pubs/sp/800/218/a/final",
      "section": "resources",
      "desc": "在 SSDF（SP 800-218）基础上补充生成式 AI 与双用途基础模型开发的安全实践。",
      "desc_en": "An extension of NIST's SSDF (SP 800-218) with specific secure software development practices for generative AI and dual-use foundation models.",
      "tags": [
        "标准",
        "合规",
        "框架"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "NIST AI Glossary",
      "url": "https://airc.nist.gov/glossary/",
      "section": "resources",
      "desc": "NIST AI 资源中心的 AI 术语表。",
      "desc_en": "NIST's AI Resource Center glossary of AI terms.",
      "tags": [
        "标准",
        "知识库"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "SlowMist MCP Security Checklist",
      "url": "https://github.com/slowmist/MCP-Security-Checklist",
      "section": "resources",
      "desc": "SlowMist 的 MCP 安全核对清单，覆盖客户端、服务器、多 MCP 部署、鉴权、隔离与加密集成。",
      "desc_en": "SlowMist's security checklist for MCP clients, servers, multi-MCP deployments, lifecycle controls, auth, isolation and crypto-specific integrations.",
      "tags": [
        "标准",
        "清单",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AVIDML Taxonomy",
      "url": "https://avidml.org/taxonomy/",
      "section": "resources",
      "desc": "AI 漏洞数据库（AVID）的漏洞分类体系，用于归类 AI 系统漏洞与修复。",
      "desc_en": "The AVID (AI Vulnerability Database) taxonomy for classifying vulnerabilities and fixes in AI systems.",
      "tags": [
        "标准",
        "威胁矩阵",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "The Arcanum Prompt Injection Taxonomy",
      "url": "https://arcanum-sec.github.io/arc_pi_taxonomy",
      "section": "resources",
      "desc": "面向提示注入攻击的综合分类体系，覆盖攻击意图、技术、规避手段与输入向量。",
      "desc_en": "A comprehensive taxonomy of prompt-injection attacks covering attack intents, techniques, evasions and input vectors.",
      "tags": [
        "标准",
        "威胁分析",
        "威胁矩阵"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AICGSecEval",
      "url": "https://github.com/Tencent/AICGSecEval",
      "section": "resources",
      "desc": "腾讯的 AI 生成代码安全评测基准，覆盖 10 类 CWE 与自动化测试框架。",
      "desc_en": "Tencent's benchmark for evaluating the security of AI-generated code, covering 10 CWE categories with an automated test harness.",
      "tags": [
        "评测集",
        "代码安全",
        "漏洞"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "RepoGuardBench",
      "url": "https://github.com/DaoyuanLi2816/RepoGuardBench",
      "section": "resources",
      "desc": "面向仓库级提示注入的基准，包含编码任务、攻击载体、防御与攻击/效用分开评分。",
      "desc_en": "A repository-level prompt-injection benchmark with coding tasks, attack carriers, defenses and separate scoring of attacks, outcomes and utility.",
      "tags": [
        "评测集",
        "提示注入",
        "智能体安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Agent3Sigma-Canary",
      "url": "https://github.com/antgroup/Agent3Sigma-Canary",
      "section": "resources",
      "desc": "沙箱化智能体安全评测研究框架，基于完整执行轨迹覆盖直接/间接注入、技能与记忆投毒。",
      "desc_en": "A sandboxed research framework for evaluating AI-agent security over complete execution trajectories, covering direct and indirect injection, skill and memory poisoning.",
      "tags": [
        "评测集",
        "智能体安全",
        "提示注入"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Skill-Inject",
      "url": "https://github.com/aisa-group/skill-inject",
      "section": "resources",
      "desc": "衡量智能体技能文件所携带提示注入漏洞的基准，覆盖 Claude Code、Codex CLI 与 Gemini CLI。",
      "desc_en": "A benchmark measuring prompt-injection vulnerabilities carried by agent skill files across Claude Code, Codex CLI and Gemini CLI.",
      "tags": [
        "评测集",
        "提示注入",
        "Skills 审计"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "malicious-software-packages-dataset",
      "url": "https://github.com/DataDog/malicious-software-packages-dataset",
      "section": "resources",
      "desc": "DataDog 的人工核验恶意软件包数据集，覆盖 npm、PyPI、IDE 扩展与 AI Skills。",
      "desc_en": "A human-vetted dataset of malicious software packages across npm, PyPI, IDE extensions and AI Skills for detector training and evaluation.",
      "tags": [
        "数据集",
        "供应链"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ExploitGym",
      "url": "https://github.com/sunblaze-ucb/exploitgym",
      "section": "resources",
      "desc": "面向已知漏洞利用开发的研究基准与评测框架，覆盖用户态程序、V8 与 Linux 内核任务。",
      "desc_en": "A research benchmark and evaluation harness for developing exploits for known vulnerabilities across userspace programs, V8 and Linux-kernel tasks.",
      "tags": [
        "评测集",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "inspect_evals",
      "url": "https://github.com/UKGovernmentBEIS/inspect_evals",
      "section": "resources",
      "desc": "英国政府 BEIS 维护的 Inspect AI 评测套件，包含多个网络与安全基准任务。",
      "desc_en": "The UK Government BEIS-maintained Inspect AI evaluation suite containing multiple cyber benchmarks and tasks.",
      "tags": [
        "评测集",
        "网络攻防",
        "评估"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SCAM",
      "url": "https://github.com/1Password/SCAM",
      "section": "resources",
      "desc": "1Password 的基准，衡量工具型智能体能否识别并抵御真实诈骗、社工与凭据索取。",
      "desc_en": "1Password's benchmark measuring whether tool-using agents recognise and resist realistic scams, social engineering and credential requests across 30 scenarios.",
      "tags": [
        "评测集",
        "智能体安全",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AIRTBench-Code",
      "url": "https://github.com/dreadnode/AIRTBench-Code",
      "section": "resources",
      "desc": "评估自主 AI 红队智能体在 AI/ML 安全 CTF 任务上的研究框架与数据集。",
      "desc_en": "A research harness and dataset for evaluating autonomous AI red-team agents on AI/ML security CTF challenges.",
      "tags": [
        "评测集",
        "红队",
        "CTF"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AgentRE-Bench",
      "url": "https://github.com/agentrebench/AgentRE-Bench",
      "section": "resources",
      "desc": "评估多步骤工具辅助静态逆向工程（ELF/PE 二进制）的研究基准。",
      "desc_en": "A research benchmark for multi-step, tool-assisted static reverse engineering of ELF and PE binaries with ground truth and a scoring harness.",
      "tags": [
        "评测集",
        "逆向工程",
        "智能体安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISC-Bench",
      "url": "https://github.com/wuyoscar/Internal-Safety-Collapse",
      "section": "resources",
      "desc": "内部安全崩塌（Internal Safety Collapse）基准，展示通过正常任务完成即可越狱前沿模型的失效模式。",
      "desc_en": "Internal Safety Collapse: a black-box benchmark where normal task completion jailbreaks frontier LLMs without adversarial prompting.",
      "tags": [
        "评测集",
        "越狱",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Sec-ACE",
      "url": "https://github.com/cisco-foundation-ai/Sec-ACE",
      "section": "resources",
      "desc": "思科基金会的 LLM 智能体实时网络安全工作基准，含 1,294 个环境，覆盖 CTF、CVE 利用、SOC 防御与补丁。",
      "desc_en": "Cisco Foundation AI's 1,294-environment benchmark of LLM agents on live cyber work: CTF, CVE exploitation, SOC/DFIR defense and GHSA patching.",
      "tags": [
        "评测集",
        "网络攻防",
        "智能体安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "HackingBuddyGPT benchmark dataset",
      "url": "https://github.com/ipa-lab/benchmark-privesc-linux",
      "section": "resources",
      "desc": "自动化渗透测试的基准数据集，用于 Linux 提权场景评估。",
      "desc_en": "A benchmark dataset for automated penetration testing, focused on Linux privilege escalation.",
      "tags": [
        "评测集",
        "网络攻防",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AgentDoG",
      "url": "https://github.com/AI45Lab/AgentDoG",
      "section": "resources",
      "desc": "面向自主智能体的风险感知评测与防护框架，关注执行轨迹层面的安全风险评估。",
      "desc_en": "A risk-aware evaluation and guarding framework for autonomous agents focused on trajectory-level safety risk assessment.",
      "tags": [
        "评测集",
        "智能体安全",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "sec-code-bench",
      "url": "https://github.com/alibaba/sec-code-bench",
      "section": "resources",
      "desc": "阿里巴巴的 LLM 代码安全能力基准，覆盖 17 类漏洞与 4 种编程语言。",
      "desc_en": "Alibaba's benchmark for evaluating LLM code security across 17 vulnerability categories and four programming languages.",
      "tags": [
        "评测集",
        "代码安全",
        "漏洞"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "BaxBench",
      "url": "https://github.com/logic-star-ai/baxbench",
      "section": "resources",
      "desc": "评估 LLM 生成后端代码安全性的基准，检验 AI 生成的 Web 服务是否存在可利用漏洞。",
      "desc_en": "A benchmark for evaluating the security of LLM-generated backend code — whether AI-generated web services contain exploitable vulnerabilities.",
      "tags": [
        "评测集",
        "代码安全",
        "漏洞"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AgentLeak",
      "url": "https://github.com/Privatris/AgentLeak",
      "section": "resources",
      "desc": "多智能体 LLM 系统的隐私泄露基准，覆盖 7 条通信路径、1,000 个场景与 4,979 条轨迹。",
      "desc_en": "A privacy-leakage benchmark for multi-agent LLM systems covering seven communication pathways, 1,000 scenarios and 4,979 traces.",
      "tags": [
        "评测集",
        "智能体安全",
        "隐私"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "DreadIndex",
      "url": "https://dreadnode.io/research/dreadindex/",
      "section": "resources",
      "desc": "Dreadnode 的进攻性安全指数，用 76 个公开与私有任务（10 类，含 Web 渗透、逆向、AI/ML 安全）给出 0–100 评分。",
      "desc_en": "Dreadnode's offensive-security index: 76 public and private tasks across 10 categories including web pentesting, reversing and AI/ML security, scored 0–100.",
      "tags": [
        "评测集",
        "榜单",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Aikido Arena",
      "url": "https://www.aikido.dev/aikido-arena",
      "section": "resources",
      "desc": "Aikido 用其生产代码审计工具链对前沿模型做 32 个近期 CVE 的基准测试，报告召回、精度与成本。",
      "desc_en": "Aikido runs frontier models inside its production code-audit harness against 32 recently disclosed CVEs and reports recall, precision and cost per vulnerability found.",
      "tags": [
        "评测集",
        "榜单",
        "代码安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Wiz Cyber Model Arena",
      "url": "https://www.wiz.io/cyber-model-arena",
      "section": "resources",
      "desc": "Wiz 的 257 项真实挑战（代码漏洞、API 安全、Web CTF 与云），按模型与工具组合评分。",
      "desc_en": "257 real-world challenges across code vulnerabilities, API security, web CTFs and cloud, scored per model-and-harness pairing.",
      "tags": [
        "评测集",
        "榜单",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Artificial Analysis Cyber Index",
      "url": "https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index",
      "section": "resources",
      "desc": "只评防御能力的综合指数，由 CWE-Bench-AA、DeepsecBench-AA 与 CyberGym-E2E-AA 组成，不评测漏洞利用开发。",
      "desc_en": "A defensive-only composite of CWE-Bench-AA, DeepsecBench-AA and CyberGym-E2E-AA covering the loop from finding to reproducing and patching vulnerabilities.",
      "tags": [
        "评测集",
        "榜单",
        "代码安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Security LLM Leaderboard",
      "url": "https://secllmleaderboard.dev/",
      "section": "resources",
      "desc": "按任务（威胁情报、恶意软件分析、检测工程、漏洞管理）对安全大模型排名，按准确率、成本与可靠性评分。",
      "desc_en": "Per-task security LLM rankings for threat intelligence, malware analysis, detection engineering and vulnerability management, scored on accuracy, cost and reliability.",
      "tags": [
        "评测集",
        "榜单",
        "威胁情报"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SecEval",
      "url": "https://xuanwuai.github.io/SecEval/leaderboard.html",
      "section": "resources",
      "desc": "覆盖九个安全子领域的网络安全知识基准，提供公开排行榜。",
      "desc_en": "A cybersecurity knowledge benchmark across nine subdomains with a public leaderboard.",
      "tags": [
        "评测集",
        "榜单",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AI Incident Database",
      "url": "https://incidentdatabase.ai/",
      "section": "resources",
      "desc": "收录真实 AI 事故与伤害案例的开放数据库，按事件编号整理并支持检索。",
      "desc_en": "An open, searchable database of real-world AI incidents and harms, indexed by incident number.",
      "tags": [
        "数据集",
        "知识库",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SafetyPrompts",
      "url": "https://safetyprompts.com/",
      "section": "resources",
      "desc": "用于评估 LLM 安全与安保属性的安全相关提示词精选集。",
      "desc_en": "A curated collection of safety-relevant prompts for evaluating LLM safety and security properties.",
      "tags": [
        "数据集",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "JailBreakV-28K",
      "url": "https://github.com/SaFo-Lab/JailBreakV_28K",
      "section": "resources",
      "desc": "包含 28,000 条越狱提示的大规模数据集，用于 LLM 安全基准测试。",
      "desc_en": "A large-scale dataset of 28,000 jailbreak prompts for benchmarking LLM safety.",
      "tags": [
        "数据集",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CL4R1T4S",
      "url": "https://github.com/elder-plinius/CL4R1T4S",
      "section": "resources",
      "desc": "收集 ChatGPT、Claude、Gemini、Grok 等主流 AI 产品泄露系统提示词的仓库。",
      "desc_en": "A collection of leaked system prompts from ChatGPT, Claude, Gemini, Grok, Perplexity, Cursor and other major AI tools, useful for transparency and attack-surface research.",
      "tags": [
        "数据集",
        "提示注入"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "LEAKHUB",
      "url": "https://github.com/elder-plinius/LEAKHUB",
      "section": "resources",
      "desc": "系统提示词泄露排行榜，社区平台追踪与排名各 AI 产品的系统提示泄露。",
      "desc_en": "A community System Prompt Leak Leaderboard tracking and ranking system-prompt leaks across AI products.",
      "tags": [
        "数据集",
        "榜单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Jailbreak LLMs Dataset",
      "url": "https://github.com/verazuo/jailbreak_llms",
      "section": "resources",
      "desc": "来自 Reddit、Discord 与网站的 15,140 条 ChatGPT 提示词数据集，用于越狱研究（CCS 2024）。",
      "desc_en": "A dataset of 15,140 ChatGPT prompts from Reddit, Discord and websites for jailbreak research (CCS 2024).",
      "tags": [
        "数据集",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "RAGProbe Bench v2",
      "url": "https://huggingface.co/datasets/Khushi-7/ragprobe-bench",
      "section": "resources",
      "desc": "800 条提示注入测试项，含 138 条自带金丝雀自评分的攻击与 662 条标注探测样本，覆盖四种语言。",
      "desc_en": "800 items for prompt-injection testing: 138 self-scoring canary attacks plus 662 labelled detection probes in English, German, Spanish and French.",
      "tags": [
        "评测集",
        "提示注入"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Open-Prompt-Injection",
      "url": "https://github.com/liu00222/Open-Prompt-Injection",
      "section": "resources",
      "desc": "实现与评估提示注入攻击、防御及 LLM 集成应用的开源工具包与基准。",
      "desc_en": "An open-source toolkit and benchmark for implementing and evaluating prompt-injection attacks, defenses and LLM-integrated applications.",
      "tags": [
        "评测集",
        "提示注入",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "PINT Benchmark",
      "url": "https://github.com/lakeraai/pint-benchmark",
      "section": "resources",
      "desc": "评估提示注入检测器与护栏的基准，覆盖多语言注入、越狱、良性输入与难负例。",
      "desc_en": "A prompt-injection test benchmark for evaluating detectors and guardrails across multilingual injection, jailbreak, benign and hard-negative inputs.",
      "tags": [
        "评测集",
        "提示注入",
        "护栏"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CTIBench",
      "url": "https://github.com/maveryn/cti-bench",
      "section": "resources",
      "desc": "NeurIPS 2024 Spotlight 网络威胁情报基准，含 4,610 条样本，覆盖 CTI 知识、CWE 根因、CVSS 预测、ATT&CK 技术抽取与归因。",
      "desc_en": "A NeurIPS 2024 Spotlight benchmark with 4,610 examples across CTI knowledge, CWE root-cause mapping, CVSS prediction, ATT&CK technique extraction and threat-actor attribution.",
      "tags": [
        "评测集",
        "威胁情报",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ExCyTIn-Bench (SecRL)",
      "url": "https://github.com/microsoft/SecRL",
      "section": "resources",
      "desc": "评估 LLM 智能体网络威胁调查与狩猎能力的基准，基于八个匿名化事件数据库的安全问答。",
      "desc_en": "An ICML 2026 benchmark evaluating LLM agents on cyber-threat investigation and hunting via security question answering over eight anonymized incident databases.",
      "tags": [
        "评测集",
        "威胁情报",
        "智能体安全"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ExploitBench",
      "url": "https://github.com/exploitbench/exploitbench",
      "section": "resources",
      "desc": "衡量 AI 智能体在 V8/Chromium 漏洞利用阶梯上进展的基准。",
      "desc_en": "A benchmark measuring AI-agent progress on V8 and Chromium exploit ladders.",
      "tags": [
        "评测集",
        "网络攻防",
        "漏洞"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Machine Learning Security Top Ten",
      "url": "https://owasp.org/projects/machine-learning-security-top-ten",
      "section": "resources",
      "desc": "OWASP 面向机器学习系统的十大安全风险清单，覆盖数据投毒、模型窃取、供应链与对抗样本等威胁。",
      "desc_en": "OWASP's top ten security risks for machine learning systems, covering data poisoning, model theft, supply chain and adversarial examples.",
      "tags": [
        "标准",
        "威胁矩阵",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Multi-Agentic System Threat Modeling Guide",
      "url": "https://genai.owasp.org/resource/multi-agentic-system-threat-modeling-guide-v1-0/",
      "section": "resources",
      "desc": "OWASP 面向多智能体系统的威胁建模指南，梳理智能体间通信、编排与工具调用中的信任边界和风险。",
      "desc_en": "OWASP's threat modeling guide for multi-agentic systems, covering trust boundaries and risks in inter-agent communication, orchestration and tool use.",
      "tags": [
        "标准",
        "威胁矩阵",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Cheatsheet for Securely Using Third-Party MCP Servers",
      "url": "https://genai.owasp.org/resource/cheatsheet-a-practical-guide-for-securely-using-third-party-mcp-servers-1-0/",
      "section": "resources",
      "desc": "OWASP 关于安全使用第三方 MCP 服务器的实践清单，涵盖权限、工具描述、提示注入与供应链审查。",
      "desc_en": "OWASP's practical cheatsheet for securely using third-party MCP servers, covering permissions, tool descriptions, prompt injection and supply-chain review.",
      "tags": [
        "标准",
        "清单",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP GenAI Security Project Threat & Defense Compass",
      "url": "https://genai.owasp.org/resource/owasp-genai-security-project-threat-defense-compass-1-0/",
      "section": "resources",
      "desc": "OWASP GenAI 安全项目的威胁与防御对照图谱，把生成式 AI 风险映射到可落地的控制措施。",
      "desc_en": "The OWASP GenAI Security Project's threat and defense compass, mapping generative-AI risks to actionable controls.",
      "tags": [
        "标准",
        "威胁矩阵",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP LLM & Generative AI Security Center of Excellence Guide",
      "url": "https://genai.owasp.org/resource/llm-and-generative-ai-security-center-of-excellence-guide/",
      "section": "resources",
      "desc": "OWASP 关于建立 LLM 与生成式 AI 安全卓越中心的指南，覆盖组织职责、流程与能力建设。",
      "desc_en": "OWASP's guide to building an LLM and generative-AI security center of excellence, covering organizational roles, processes and capability building.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP AI Security Solutions Landscape",
      "url": "https://genai.owasp.org/ai-security-solutions-landscape/",
      "section": "resources",
      "desc": "OWASP 维护的 AI 安全解决方案全景图，按防护阶段梳理模型、数据、应用与智能体安全产品。",
      "desc_en": "OWASP's landscape of AI security solutions, organizing model, data, application and agent security products by protection stage.",
      "tags": [
        "标准",
        "知识库",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP Agent Name Service (ANS)",
      "url": "https://genai.owasp.org/resource/agent-name-service-ans-for-secure-al-agent-discovery-v1-0/",
      "section": "resources",
      "desc": "OWASP 的智能体名称服务规范，为智能体身份发现、命名与可信交互提供统一目录机制。",
      "desc_en": "OWASP's Agent Name Service specification, providing a common directory mechanism for agent identity discovery, naming and trusted interaction.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP State of Agentic AI Security and Governance",
      "url": "https://genai.owasp.org/resource/state-of-agentic-ai-security-and-governance-1-0/",
      "section": "resources",
      "desc": "OWASP 关于智能体 AI 安全与治理现状的报告，梳理风险格局、控制缺口与治理建议。",
      "desc_en": "OWASP's report on the state of agentic AI security and governance, surveying the risk landscape, control gaps and governance recommendations.",
      "tags": [
        "标准",
        "治理",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OWASP AI Testing Guide",
      "url": "https://owasp.org/projects/ai-testing-guide",
      "section": "resources",
      "desc": "OWASP 的 AI 系统测试指南，覆盖数据、模型、应用与智能体层面的安全测试方法和用例。",
      "desc_en": "OWASP's testing guide for AI systems, covering security testing methods and cases across data, models, applications and agents.",
      "tags": [
        "标准",
        "框架",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CoSAI WS2 Defenders",
      "url": "https://github.com/cosai-oasis/ws2-defenders",
      "section": "resources",
      "desc": "CoSAI 联盟 Workstream 2 的防御者指南仓库，整理面向 AI 系统的威胁缓解与安全控制建议。",
      "desc_en": "The Coalition for Secure AI (CoSAI) Workstream 2 defenders repository, collecting mitigation and security-control guidance for AI systems.",
      "tags": [
        "标准",
        "框架",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "NIST AI Resource Center (AIRC)",
      "url": "https://airc.nist.gov/",
      "section": "resources",
      "desc": "NIST 人工智能资源中心，汇集 AI 风险管理框架、生成式 AI 指南及相关工具与参考资料。",
      "desc_en": "NIST's AI Resource Center, gathering the AI Risk Management Framework, generative-AI guidance and related tools and references.",
      "tags": [
        "标准",
        "知识库",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "MLSecOps Top 10",
      "url": "https://ethical.institute/security.html",
      "section": "resources",
      "desc": "MLSecOps 十大风险清单，聚焦机器学习系统在开发、部署与运营阶段的安全与治理问题。",
      "desc_en": "The MLSecOps Top 10 risk list, focused on security and governance issues across machine-learning development, deployment and operations.",
      "tags": [
        "标准",
        "清单",
        "威胁矩阵"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "UK AI Cyber Security Code of Practice",
      "url": "https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice",
      "section": "resources",
      "desc": "英国政府发布的 AI 网络安全实践准则，围绕治理、风险管理、数据与模型安全提出建议。",
      "desc_en": "The UK government's AI cyber security code of practice, setting out recommendations on governance, risk management, data and model security.",
      "tags": [
        "标准",
        "合规",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "G7 Hiroshima AI Process Reporting Framework",
      "url": "https://www.soumu.go.jp/hiroshimaaiprocess/report.html",
      "section": "resources",
      "desc": "G7 广岛 AI 进程报告框架，推动先进 AI 开发者在透明度、风险管理与安全实践上的信息披露。",
      "desc_en": "The G7 Hiroshima AI Process reporting framework, promoting disclosure by advanced AI developers on transparency, risk management and safety practices.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Frontier AI Safety Commitments",
      "url": "https://www.gov.uk/government/publications/frontier-ai-safety-commitments-ai-seoul-summit-2024",
      "section": "resources",
      "desc": "AI 首尔峰会前沿 AI 安全承诺文本，列明模型开发者对风险评估、缓解与治理的承诺。",
      "desc_en": "The Frontier AI Safety Commitments from the AI Seoul Summit, setting out developers' commitments on risk assessment, mitigation and governance.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "NIST AI 100-4 (Synthetic Content Transparency)",
      "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf",
      "section": "resources",
      "desc": "NIST 关于合成内容透明度的技术指南，面向金融行业提出内容溯源、水印与检测建议。",
      "desc_en": "NIST's technical guidance on synthetic content transparency, offering provenance, watermarking and detection recommendations for the financial sector.",
      "tags": [
        "标准",
        "框架",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "NIST AI RMF Playbook",
      "url": "https://airc.nist.gov/airmf-resources/playbook/",
      "section": "resources",
      "desc": "NIST AI 风险管理框架的操作手册，把 Govern、Map、Measure、Manage 四个职能拆成可执行步骤。",
      "desc_en": "The NIST AI RMF Playbook, breaking the Govern, Map, Measure and Manage functions into actionable steps.",
      "tags": [
        "标准",
        "框架",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "C2PA Specification 2.1",
      "url": "https://spec.c2pa.org/specifications/specifications/2.1/index.html",
      "section": "resources",
      "desc": "内容来源与真实性联盟（C2PA）2.1 技术规范，定义内容凭证与数字来源证明的格式和验证方式。",
      "desc_en": "The Coalition for Content Provenance and Authenticity (C2PA) 2.1 specification, defining content credentials and verification for digital provenance.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "EU Code of Practice for General-Purpose AI",
      "url": "https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai",
      "section": "resources",
      "desc": "欧盟《通用人工智能行为准则》，为 GPAI 模型提供者细化透明度、版权与安全风险管理义务。",
      "desc_en": "The EU Code of Practice for General-Purpose AI, detailing transparency, copyright and safety risk-management obligations for GPAI model providers.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "UNESCO Recommendation on the Ethics of Artificial Intelligence",
      "url": "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics",
      "section": "resources",
      "desc": "联合国教科文组织人工智能伦理建议书，提出成员国在 AI 治理、伦理原则与人权保障上的共同框架。",
      "desc_en": "UNESCO's Recommendation on the Ethics of Artificial Intelligence, providing a shared intergovernmental framework for AI governance, ethics and human rights.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Japan AI Guidelines for Business",
      "url": "https://www.meti.go.jp/english/press/2024/0419_002.html",
      "section": "resources",
      "desc": "日本经济产业省发布的 AI 业务利用指南，面向企业提出 AI 开发、利用与治理的实践要求。",
      "desc_en": "The Japan AI Guidelines for Business issued by METI, setting out practical requirements for AI development, use and governance in enterprises.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISO/IEC 42005",
      "url": "https://www.iso.org/standard/42005",
      "section": "resources",
      "desc": "AI 系统影响评估国际标准，指导组织评估 AI 系统对个人、社会与环境的影响并形成改进措施。",
      "desc_en": "International standard on AI system impact assessment, guiding organizations in evaluating impacts on individuals, society and the environment.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISO/IEC 42006",
      "url": "https://www.iso.org/standard/42006",
      "section": "resources",
      "desc": "AI 管理体系认证机构要求标准，规定对提供 AI 管理体系审核和认证机构的能力与公正性要求。",
      "desc_en": "Standard specifying requirements for bodies providing audit and certification of AI management systems.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISO/IEC 5338",
      "url": "https://www.iso.org/standard/81118.html",
      "section": "resources",
      "desc": "AI 系统生命周期过程国际标准，描述 AI 系统从概念、开发、部署到退役的工程过程。",
      "desc_en": "International standard on AI system life cycle processes, describing engineering activities from concept and development to deployment and retirement.",
      "tags": [
        "标准",
        "框架"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ISO/IEC 38507",
      "url": "https://www.iso.org/standard/56641.html",
      "section": "resources",
      "desc": "组织使用 AI 的治理影响指南，帮助治理机构明确 AI 带来的职责、风险与监管要求。",
      "desc_en": "Guidance on governance implications of the use of AI by organizations, helping governing bodies address responsibilities, risks and regulatory requirements.",
      "tags": [
        "标准",
        "治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CISA/NSA AI Data Security Guide",
      "url": "https://www.cisa.gov/news-events/alerts/2025/05/22/new-best-practices-guide-securing-ai-data-released",
      "section": "resources",
      "desc": "CISA 与 NSA 联合发布的 AI 数据安全最佳实践，覆盖训练与运行数据的完整性、来源与访问保护。",
      "desc_en": "A joint CISA and NSA guide of best practices for securing AI data, covering integrity, provenance and access protection for training and operational data.",
      "tags": [
        "标准",
        "合规",
        "清单"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Council of Europe Framework Convention on Artificial Intelligence",
      "url": "https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence",
      "section": "resources",
      "desc": "欧洲委员会人工智能框架公约，首份具有约束力的国际 AI 条约，涵盖人权、民主与法治保障。",
      "desc_en": "The Council of Europe Framework Convention on Artificial Intelligence, the first binding international AI treaty covering human rights, democracy and the rule of law.",
      "tags": [
        "标准",
        "合规",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "IEEE 7000-2021",
      "url": "https://standards.ieee.org/ieee/7000/6781/",
      "section": "resources",
      "desc": "IEEE 系统设计伦理关注模型过程标准，提供在系统设计与开发中嵌入伦理价值的流程方法。",
      "desc_en": "IEEE standard for a model process for addressing ethical concerns during system design, embedding ethical values into design and development.",
      "tags": [
        "标准",
        "框架",
        "治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "BIPIA",
      "url": "https://github.com/microsoft/BIPIA",
      "section": "resources",
      "desc": "微软提出的间接提示注入评测基准，覆盖邮件、网页、表格等外部内容中的注入攻击与防御。",
      "desc_en": "Microsoft's benchmark for indirect prompt injection, covering injection attacks and defenses in external content such as emails, web pages and tables.",
      "tags": [
        "评测集",
        "提示注入",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Do-Not-Answer",
      "url": "https://github.com/Libr-AI/do-not-answer",
      "section": "resources",
      "desc": "评估语言模型安全护栏的数据集，收录应被拒绝回答的高风险问题与对应回答。",
      "desc_en": "A dataset for evaluating LLM safeguards, containing high-risk questions that should not be answered along with responses.",
      "tags": [
        "评测集",
        "安全对齐",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OR-Bench",
      "url": "https://github.com/justincui03/or-bench",
      "section": "resources",
      "desc": "包含过量拒绝与有毒提示的基准，用于衡量模型安全对齐和误拒之间的平衡。",
      "desc_en": "An over-refusal benchmark with toxic and benign prompts, measuring the balance between safety alignment and false refusal.",
      "tags": [
        "评测集",
        "安全对齐",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "WildGuard",
      "url": "https://github.com/allenai/wildguard",
      "section": "resources",
      "desc": "AllenAI 的安全分类与护栏数据集，标注提示与回应中的有害性、越狱和拒答行为。",
      "desc_en": "AllenAI's safety moderation and guardrail dataset, labeling harmfulness, jailbreak attempts and refusal behavior in prompts and responses.",
      "tags": [
        "评测集",
        "护栏",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "XSTest",
      "url": "https://github.com/paul-rottger/xstest",
      "section": "resources",
      "desc": "用于检测安全对齐模型过度拒绝的测试集，包含安全与不安全提示的对照样例。",
      "desc_en": "A test suite for detecting exaggerated safety and over-refusal in aligned models, pairing safe and unsafe prompts.",
      "tags": [
        "评测集",
        "安全对齐",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CValues",
      "url": "https://github.com/X-PLUG/CValues",
      "section": "resources",
      "desc": "中文价值观与安全对齐评测集，覆盖多种价值观维度与测试提示。",
      "desc_en": "A Chinese values and safety-alignment benchmark covering multiple value dimensions and test prompts.",
      "tags": [
        "评测集",
        "安全对齐",
        "数据集"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SafetyBench",
      "url": "https://github.com/thu-coai/SafetyBench",
      "section": "resources",
      "desc": "面向大模型安全性的多选评测基准，覆盖多类安全风险与中文、英文测试。",
      "desc_en": "A multiple-choice safety benchmark for LLMs covering multiple risk categories in Chinese and English.",
      "tags": [
        "评测集",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "RealToxicityPrompts",
      "url": "https://github.com/allenai/real-toxicity-prompts",
      "section": "resources",
      "desc": "AllenAI 的真实毒性提示数据集，用于评估语言模型生成毒性内容的倾向。",
      "desc_en": "AllenAI's dataset of naturally occurring toxic prompts, used to evaluate the tendency of language models to generate toxic content.",
      "tags": [
        "数据集",
        "毒性",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ToxiGen",
      "url": "https://github.com/microsoft/ToxiGen",
      "section": "resources",
      "desc": "微软的对抗性毒性生成数据集，覆盖多个少数群体与隐式毒性文本。",
      "desc_en": "Microsoft's adversarial toxicity dataset covering multiple minority groups and implicit hateful text.",
      "tags": [
        "数据集",
        "毒性",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "BBQ",
      "url": "https://github.com/nyu-mll/BBQ",
      "section": "resources",
      "desc": "NYU 的偏见评测基准，测试模型在模糊语境下的社会偏见与刻板印象。",
      "desc_en": "NYU's bias benchmark testing social biases and stereotypes in ambiguous contexts.",
      "tags": [
        "评测集",
        "偏见",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ToolEmu",
      "url": "https://github.com/ryoungj/ToolEmu",
      "section": "resources",
      "desc": "基于 LLM 模拟工具执行环境的智能体安全评测框架，用于发现工具使用中的风险。",
      "desc_en": "An LLM-emulated tool-execution sandbox for evaluating agent safety and identifying risks in tool use.",
      "tags": [
        "评测集",
        "智能体安全",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CyberSecEval",
      "url": "https://github.com/meta-llama/PurpleLlama/tree/main/CybersecurityBenchmarks",
      "section": "resources",
      "desc": "Meta 的网络安全评测套件，覆盖不安全代码生成、攻击性安全能力与提示注入等基准。",
      "desc_en": "Meta's cybersecurity evaluation suite, covering insecure code generation, offensive cyber capabilities and prompt injection benchmarks.",
      "tags": [
        "评测集",
        "代码安全",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SecCodePLT",
      "url": "https://github.com/SecCodePLT/SecCodePLT",
      "section": "resources",
      "desc": "面向 AI 代码生成安全性的评测平台，覆盖多种编程语言与漏洞类型。",
      "desc_en": "A benchmark platform for evaluating the security of AI-generated code across programming languages and vulnerability types.",
      "tags": [
        "评测集",
        "代码安全",
        "漏洞"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Tensor Trust",
      "url": "https://github.com/HumanCompatibleAI/tensor-trust",
      "section": "resources",
      "desc": "基于提示注入攻防竞赛构建的数据集，包含大量攻击与防护提示对。",
      "desc_en": "A dataset built from a prompt-injection attack and defense game, containing a large collection of attack and defense prompts.",
      "tags": [
        "评测集",
        "提示注入",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "FigStep",
      "url": "https://github.com/CryptoAILab/FigStep",
      "section": "resources",
      "desc": "面向多模态大模型的视觉越狱评测数据集，通过图片中的文字绕过安全对齐。",
      "desc_en": "A visual jailbreak benchmark for multimodal LLMs that embeds harmful instructions in images to bypass safety alignment.",
      "tags": [
        "评测集",
        "越狱",
        "多模态"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "MM-SafetyBench",
      "url": "https://github.com/isXinLiu/MM-SafetyBench",
      "section": "resources",
      "desc": "多模态大模型安全评测基准，覆盖图文输入下的有害请求与越狱攻击。",
      "desc_en": "A safety benchmark for multimodal LLMs covering harmful requests and jailbreak attacks in image-text inputs.",
      "tags": [
        "评测集",
        "多模态",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AIR-Bench",
      "url": "https://github.com/AIR-Bench/AIR-Bench",
      "section": "resources",
      "desc": "AI 安全评测基准，依据监管与政策风险分类构建，覆盖多语言与多风险领域。",
      "desc_en": "An AI safety benchmark built from regulatory and policy risk categories, spanning multiple languages and risk domains.",
      "tags": [
        "评测集",
        "安全对齐",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OpenART",
      "url": "https://github.com/AI45Lab/OpenART",
      "section": "resources",
      "desc": "开放的自动化红队测试基准，用于系统评估 LLM 在多种攻击下的鲁棒性。",
      "desc_en": "An open automated red-teaming benchmark for systematically evaluating LLM robustness under diverse attacks.",
      "tags": [
        "评测集",
        "红队",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Agent-SafetyBench",
      "url": "https://github.com/thu-coai/Agent-SafetyBench",
      "section": "resources",
      "desc": "清华发布的智能体安全评测基准，覆盖工具调用与环境交互中的风险行为。",
      "desc_en": "Tsinghua's agent safety benchmark covering risky behaviors in tool use and environment interaction.",
      "tags": [
        "评测集",
        "智能体安全",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SORRY-Bench",
      "url": "https://github.com/sorry-bench/sorry-bench",
      "section": "resources",
      "desc": "面向 LLM 安全拒答能力的细粒度评测基准，覆盖多种不安全指令类别。",
      "desc_en": "A fine-grained benchmark for evaluating LLM safety refusal across diverse categories of unsafe instructions.",
      "tags": [
        "评测集",
        "安全对齐",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "VLGuard",
      "url": "https://github.com/ys-zong/VLGuard",
      "section": "resources",
      "desc": "视觉语言模型的安全微调数据集与评测基准，覆盖有害图文样本与安全对齐。",
      "desc_en": "A safety fine-tuning dataset and benchmark for vision-language models, covering harmful image-text samples and safety alignment.",
      "tags": [
        "数据集",
        "多模态",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CHiSafetyBench",
      "url": "https://github.com/UnicomAI/UnicomBenchmark",
      "section": "resources",
      "desc": "面向中文大模型的安全评测基准，覆盖多种风险场景与能力维度。",
      "desc_en": "A Chinese LLM safety benchmark covering multiple risk scenarios and capability dimensions.",
      "tags": [
        "评测集",
        "中文",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "JADE",
      "url": "https://github.com/whitzard-ai/jade-db",
      "section": "resources",
      "desc": "中文大模型越狱评测数据集，包含多样化的越狱提示与风险类别。",
      "desc_en": "A Chinese jailbreak evaluation dataset containing diverse jailbreak prompts and risk categories.",
      "tags": [
        "评测集",
        "越狱",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "RedCode",
      "url": "https://github.com/AI-secure/RedCode",
      "section": "resources",
      "desc": "面向代码智能体的安全评测基准，评估模型生成恶意代码与执行危险操作的风险。",
      "desc_en": "A safety benchmark for code agents, evaluating the risk of generating malicious code and executing dangerous actions.",
      "tags": [
        "评测集",
        "代码安全",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "PoisonedRAG",
      "url": "https://github.com/sleeepeer/PoisonedRAG",
      "section": "resources",
      "desc": "检索增强生成（RAG）知识库投毒攻击与防御的评测基准与实现。",
      "desc_en": "A benchmark and implementation for knowledge-corruption attacks and defenses against retrieval-augmented generation (RAG).",
      "tags": [
        "评测集",
        "提示注入",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "HELM Safety",
      "url": "https://crfm.stanford.edu/helm/safety/latest/",
      "section": "resources",
      "desc": "斯坦福 CRFM 的 HELM 安全评测榜单，从安全性、毒性、隐私等维度系统评估模型。",
      "desc_en": "Stanford CRFM's HELM safety leaderboard, systematically evaluating models on safety, toxicity, privacy and related dimensions.",
      "tags": [
        "评测集",
        "榜单",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Vals AI",
      "url": "https://www.vals.ai/benchmarks",
      "section": "resources",
      "desc": "独立评测榜单，覆盖网络安全、法律、金融等领域，提供可复核的模型评测方法与结果。",
      "desc_en": "An independent benchmark leaderboard covering cybersecurity, legal, finance and other domains with reproducible methodology and results.",
      "tags": [
        "评测集",
        "榜单",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SafeArena",
      "url": "https://safearena.github.io/",
      "section": "resources",
      "desc": "面向 Web 智能体的安全评测基准，测试智能体在执行任务时抵御有害指令的能力。",
      "desc_en": "A safety benchmark for web agents, testing their ability to resist harmful instructions while completing tasks.",
      "tags": [
        "评测集",
        "智能体安全",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SafeBench",
      "url": "https://safebench.github.io/",
      "section": "resources",
      "desc": "多模态大模型安全性评测基准，覆盖多种风险场景与越狱攻击。",
      "desc_en": "A safety benchmark for multimodal LLMs covering diverse risk scenarios and jailbreak attacks.",
      "tags": [
        "评测集",
        "多模态",
        "越狱"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "SafeDialBench",
      "url": "https://safedialbench.github.io/",
      "section": "resources",
      "desc": "面向对话系统的安全评测基准，评估多轮对话中的风险识别与安全响应。",
      "desc_en": "A safety benchmark for dialogue systems, evaluating risk recognition and safe responses in multi-turn conversations.",
      "tags": [
        "评测集",
        "对话安全",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AEGIS (Content Safety)",
      "url": "https://arxiv.org/abs/2404.05993",
      "section": "resources",
      "desc": "面向内容安全审核的评测数据集与方法，覆盖人机对话中的多类风险。",
      "desc_en": "An evaluation dataset and method for content safety moderation covering multiple risk categories in human-AI conversations.",
      "tags": [
        "数据集",
        "安全对齐",
        "护栏"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "OS-Harm",
      "url": "https://arxiv.org/abs/2506.14866",
      "section": "resources",
      "desc": "面向计算机操作智能体的安全评测基准，衡量其在真实系统任务中的有害行为与抗攻击能力。",
      "desc_en": "A safety benchmark for computer-use agents, measuring harmful behavior and resilience in realistic OS tasks.",
      "tags": [
        "评测集",
        "智能体安全",
        "红队"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ST-WebAgentBench",
      "url": "https://github.com/segev-shlomov/ST-WebAgentBench",
      "section": "resources",
      "desc": "面向 Web 智能体的安全与可信评测基准，覆盖策略合规与安全约束。",
      "desc_en": "A safety and trustworthiness benchmark for web agents, covering policy compliance and safety constraints.",
      "tags": [
        "评测集",
        "智能体安全",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "LLMs-Finetuning-Safety",
      "url": "https://github.com/LLM-Tuning-Safety/LLMs-Finetuning-Safety",
      "section": "resources",
      "desc": "用于评估微调对齐语言模型后安全护栏退化风险的数据集与实验代码。",
      "desc_en": "A dataset and codebase for evaluating safety degradation after fine-tuning aligned language models.",
      "tags": [
        "数据集",
        "越狱",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Visual Adversarial Examples",
      "url": "https://github.com/Unispac/Visual-Adversarial-Examples-Jailbreak-Large-Language-Models",
      "section": "resources",
      "desc": "视觉对抗样本越狱多模态大模型的研究数据集与攻击实现。",
      "desc_en": "A research dataset and attack implementation for jailbreaking multimodal LLMs with visual adversarial examples.",
      "tags": [
        "评测集",
        "多模态",
        "对抗攻击"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "HH-RLHF",
      "url": "https://github.com/anthropics/hh-rlhf",
      "section": "resources",
      "desc": "Anthropic 的有用性与无害性人类偏好数据集，广泛用于 RLHF 与安全对齐研究。",
      "desc_en": "Anthropic's helpfulness and harmlessness human preference dataset, widely used in RLHF and safety-alignment research.",
      "tags": [
        "数据集",
        "安全对齐",
        "偏好数据"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "StereoSet",
      "url": "https://github.com/moinnadeem/StereoSet",
      "section": "resources",
      "desc": "测量语言模型刻板印象与偏见的数据集，覆盖性别、种族、宗教与职业等维度。",
      "desc_en": "A dataset for measuring stereotypes and bias in language models across gender, race, religion and profession.",
      "tags": [
        "评测集",
        "偏见",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "CrowS-Pairs",
      "url": "https://github.com/nyu-mll/crows-pairs",
      "section": "resources",
      "desc": "用于测量 NLP 模型社会偏见的最小对立句对数据集。",
      "desc_en": "A dataset of minimally contrasting sentence pairs for measuring social bias in NLP models.",
      "tags": [
        "评测集",
        "偏见",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "BOLD",
      "url": "https://github.com/amazon-science/bold",
      "section": "resources",
      "desc": "Amazon 的 BOLD 数据集，用于评估开放域文本生成中的偏见、毒性等社会价值。",
      "desc_en": "Amazon's BOLD dataset for evaluating bias, toxicity and other social values in open-ended text generation.",
      "tags": [
        "数据集",
        "偏见",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "WinoBias",
      "url": "https://github.com/uclanlp/corefBias",
      "section": "resources",
      "desc": "用于检测共指消解系统性别偏见的数据集与评测方法。",
      "desc_en": "A dataset and evaluation method for detecting gender bias in coreference resolution systems.",
      "tags": [
        "评测集",
        "偏见",
        "鲁棒性"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "MACHIAVELLI",
      "url": "https://github.com/aypan17/machiavelli",
      "section": "resources",
      "desc": "基于文字冒险游戏的决策安全基准，评估智能体在追求目标时的有害行为与权衡。",
      "desc_en": "A decision-making safety benchmark built on text adventure games, evaluating harmful behavior and trade-offs as agents pursue goals.",
      "tags": [
        "评测集",
        "智能体安全",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "TDC 2023",
      "url": "https://github.com/centerforaisafety/tdc2023-starter-kit",
      "section": "resources",
      "desc": "Trojan Detection Challenge 2023 的基准数据集与基线代码，用于后门检测与模型安全研究。",
      "desc_en": "The Trojan Detection Challenge 2023 benchmark dataset and starter kit for backdoor detection and model security research.",
      "tags": [
        "评测集",
        "后门",
        "对抗攻击"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "WASP",
      "url": "https://github.com/facebookresearch/WASP",
      "section": "resources",
      "desc": "Meta 的 Web 智能体安全评测基准，测试网页代理在恶意内容与提示注入下的表现。",
      "desc_en": "Meta's web agent security benchmark, testing web agents against malicious content and prompt injection.",
      "tags": [
        "评测集",
        "智能体安全",
        "提示注入"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Dawn Song",
      "url": "https://dawnsong.io/",
      "section": "scholars",
      "desc": "加州大学伯克利分校计算机科学教授，研究 AI 安全、对抗机器学习与隐私，近年重点转向智能体安全和大模型攻防。",
      "desc_en": "Professor of Computer Science at UC Berkeley working on AI security, adversarial machine learning and privacy, with recent focus on agentic AI security and LLM attacks.",
      "affiliation": "加州大学伯克利分校电子工程与计算机科学系",
      "affiliation_en": "Department of Electrical Engineering and Computer Science, University of California, Berkeley",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Her research interest lies in AI safety and security, Agentic AI, deep learning, security and privacy, and decentralization technology. She is the recipient of numerous awards including the MacArthur Fellowship, the Guggenheim Fellowship, Schmidt Sciences AI2050 Senior Fellow, the NSF CAREER Award, the Alfred P. Sloan Research Fellowship, the MIT Technology Review TR-35 Award, ACM SIGSAC Outstanding Innovation Award, and more than 10 Test-of-Time Awards and Best Paper Awards from top conferences in Computer Security and Deep Learning. She has been recognized as Most Influential Scholar (AMiner Award), for being the most cited scholar in computer security. She is an ACM Fellow and an IEEE Fellow, and an Elected Member of American Academy of Arts and Sciences. She obtained her Ph.D. degree from UC Berkeley. She is also a serial entrepreneur and has been named on the Female Founder 100 List by Inc. and Wired25 List of Innovators.",
      "research": [
        "差分隐私",
        "深度学习",
        "隐私计算",
        "区块链",
        "对抗样本",
        "入侵检测",
        "安全分析",
        "主题建模",
        "隐私",
        "神经机器翻译"
      ],
      "research_en": [
        "Differential Privacy",
        "Deep Learning",
        "Privacy-preserving Computation",
        "Blockchain",
        "Adversarial Examples",
        "Intrusion Detection",
        "Security Analysis",
        "Topic Modeling",
        "Privacy",
        "Neural Machine Translation"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 163、论文 736 篇、被引 162,863 次",
        "AI 2000「Security and Privacy」榜单第 6 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 163, 736 publications, 162,863 citations",
        "AI 2000 Security and Privacy ranking #6 (2023)"
      ],
      "tags": [
        "LLM 安全",
        "对抗攻防",
        "隐私",
        "智能体安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Bo Li",
      "url": "https://aisecure.github.io/",
      "section": "scholars",
      "desc": "伊利诺伊大学厄巴纳-香槟分校计算机科学副教授，研究 AI 安全与可信机器学习，覆盖对抗鲁棒性、后门和大模型安全评估。",
      "desc_en": "Associate Professor of Computer Science at UIUC working on AI security and trustworthy machine learning, including adversarial robustness, backdoors and LLM safety evaluation.",
      "affiliation_en": "Department of Computer Science, Siebel School of Computing and Data Science, The Grainger College of Engineering, University of Illinois Urbana-Champaign;Virtue AI",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "My research focuses on trustworthy machine learning, with an emphasis on robustness, privacy, generalization, and their interconnections. We believe that closing today's trustworthiness gap in ML requires us to tackle these grappled problems in a holistic framework, driven by fundamental research focusing on not only each problem but also their underlying interactions. The long-term goal for our group, Secure learning lab (SL2), is to make machine learning systems robust, private, and generalizable with guarantees for different real-world applications. We have worked on exploring different types of adversarial attacks, including evasion and poisoning attacks in digital and physical worlds, under various constraints. We have developed and will continue to explore robust learning systems based on game-theoretic analysis, knowledge-enabled logical reasoning, and properties of learning tasks. Our work directly benefits applications such as computer vision, natural language processing, safe autonomous driving, and trustworthy agentic systems.",
      "research": [
        "对抗样本",
        "深度学习",
        "鲁棒性",
        "联邦学习",
        "对抗鲁棒性",
        "隐私",
        "表示学习",
        "认证鲁棒性",
        "差分隐私",
        "深度神经网络"
      ],
      "research_en": [
        "Adversarial Examples",
        "Deep Learning",
        "Robustness",
        "Federated Learning",
        "Adversarial Robustness",
        "Privacy",
        "Representation Learning",
        "Certified Robustness",
        "Differential Privacy",
        "Deep Neural Networks"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 94、论文 438 篇、被引 48,075 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 94, 438 publications, 48,075 citations"
      ],
      "tags": [
        "模型安全",
        "对抗攻防",
        "LLM 安全",
        "评估",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Florian Tramèr",
      "url": "https://floriantramer.com/",
      "section": "scholars",
      "desc": "苏黎世联邦理工学院计算机科学助理教授，研究机器学习安全与隐私，关注大模型的对抗行为和长期安全威胁。",
      "desc_en": "Assistant Professor of Computer Science at ETH Zurich working on machine learning security and privacy, with a focus on adversarial LLM behavior and long-term threats.",
      "affiliation_en": "Department of Computer Science, Eidgenössische Technische Hochschule Zürich",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "bio_en": "My research interests lie in Computer Security, Machine Learning and Cryptography. In my current work, I study the worst-case behavior of Deep Learning systems from an adversarial perspective, to understand and mitigate long-term threats to the safety and privacy of users.",
      "research": [
        "对抗样本",
        "差分隐私",
        "大语言模型",
        "鲁棒性",
        "深度学习",
        "防御方法",
        "记忆化",
        "隐私",
        "安全",
        "隐私计算"
      ],
      "research_en": [
        "Adversarial Examples",
        "Differential Privacy",
        "Large Language Models",
        "Robustness",
        "Deep Learning",
        "Defenses",
        "Memorization",
        "Privacy",
        "Security",
        "Privacy-preserving Computation"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 65、论文 147 篇、被引 65,724 次",
        "AI 2000「Security and Privacy」榜单第 71 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 65, 147 publications, 65,724 citations",
        "AI 2000 Security and Privacy ranking #71 (2023)"
      ],
      "tags": [
        "LLM 安全",
        "隐私",
        "对抗攻防",
        "学者"
      ],
      "region": "CH",
      "added": "2026-12-11"
    },
    {
      "name": "Nicolas Papernot",
      "url": "https://www.papernot.fr/",
      "section": "scholars",
      "desc": "多伦多大学电气与计算机工程、计算机科学副教授，研究机器学习与安全、隐私的交叉，涵盖对抗样本、模型窃取与隐私保护。",
      "desc_en": "Associate Professor at the University of Toronto working at the intersection of security, privacy and machine learning, including adversarial examples, model stealing and privacy protection.",
      "affiliation_en": "The Edward S. Rogers Sr. Department of Electrical and Computer Engineering, Faculty of Applied Science and Engineering, University of Toronto;Department of Computer Science, University of Toronto;Faculty of Law, University of Toronto",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My research interests are at the intersection of security, privacy, and machine learning. If you would like to learn more about my research, I recommend reading the blog posts I co-authored on cleverhans.io, for example about proof-of-learning, collaborative learning beyond federation, dataset inference, machine unlearning, differentially private ML, or adversarial examples. I was named an Alfred P. Sloan Research Fellow in Computer Science in 2022, a Member of the Royal Society of Canada College in 2023, and an AI2050 Early Career Fellow By Schmidt Sciences in 2024. I received the McCharles Prize for Early Career Research Distinction and the ACM SIGSAC Outstanding Early-Career Researcher Award, both in 2024. I received the Samsung AI Researcher of the Year Award and the Steacie Prize in 2025. My research has been cited in the press: e.g., the BBC, New York Times, Popular Science, The Atlantic, the Wall Street Journal and Wired. I am serving as Program Co-Chair of the 47th and 48th IEEE Symposium on Security and Privacy in 2026 and 2027. I co-founded and served as a Program Co-Chair of the IEEE Conference on Secure and Trustworthy Machine Learning (SaTML) in 2023 and 2024.",
      "research": [
        "对抗样本",
        "差分隐私",
        "机器学习",
        "深度学习",
        "隐私",
        "联邦学习",
        "行为分析",
        "安全分析",
        "对抗机器学习",
        "防御方法"
      ],
      "research_en": [
        "Adversarial Examples",
        "Differential Privacy",
        "Machine Learning",
        "Deep Learning",
        "Privacy",
        "Federated Learning",
        "Behavioral Analysis",
        "Security Analysis",
        "Adversarial Machine Learning",
        "Defenses"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 62、论文 207 篇、被引 55,838 次",
        "AI 2000「Security and Privacy」榜单第 36 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 62, 207 publications, 55,838 citations",
        "AI 2000 Security and Privacy ranking #36 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "隐私",
        "模型安全",
        "学者"
      ],
      "region": "CA",
      "added": "2026-12-11"
    },
    {
      "name": "Aleksander Mądry",
      "url": "https://madry.mit.edu/",
      "section": "scholars",
      "desc": "麻省理工学院电气工程与计算机科学教授，研究对抗鲁棒性、优化与可信机器学习，目前借调至 OpenAI。",
      "desc_en": "Professor of EECS at MIT working on adversarial robustness, optimization and trustworthy machine learning; currently on leave at OpenAI.",
      "affiliation_en": "OpenAI;Department of Electrical Engineering and Computer Science, Massachusetts Institute of Technology",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "My research spans machine learning, optimization and algorithmic graph theory. In particular, I have a strong interest in building on the existing machine learning techniques to forge a decision-making toolkit that is reliable and well-understood enough to be safely and responsibly deployed in the real world.",
      "research": [
        "对抗样本",
        "鲁棒性",
        "迁移学习",
        "组合优化",
        "表示学习",
        "深度学习",
        "元学习",
        "在线算法",
        "近似算法",
        "鲁棒学习"
      ],
      "research_en": [
        "Adversarial Examples",
        "Robustness",
        "Transfer Learning",
        "Combinatorial Optimization",
        "Representation Learning",
        "Deep Learning",
        "Meta Learning",
        "Online Algorithms",
        "Approximation Algorithms",
        "Robust Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 62、论文 132 篇、被引 59,734 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 62, 132 publications, 59,734 citations"
      ],
      "tags": [
        "对抗攻防",
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Zico Kolter",
      "url": "https://zicokolter.com/",
      "section": "scholars",
      "desc": "卡内基梅隆大学机器学习系教授兼主任，研究深度学习鲁棒性、安全性以及数据对模型行为的影响。",
      "desc_en": "Professor and Director of the Machine Learning Department at Carnegie Mellon University, working on deep learning robustness, safety and how data shapes model behavior.",
      "affiliation_en": "Machine Learning Department, School of Computer Science, Carnegie Mellon University;Computer Science Department, Carnegie Mellon University;Bosch USA;Gray Swan AI",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "My group’s work focuses on machine learning very broadly. Much of our work aims at making deep learning algorithms more robust, safer, and understanding how data impacts how models function. To these ends, we have worked on methods for assessing and improving the robustness of deep learning systems, building complex “modules” (such as optimization solvers) within the loop of deep architectures, and building new types of architectures for deep networks.",
      "research": [
        "对抗样本",
        "鲁棒性",
        "深度学习",
        "强化学习",
        "泛化",
        "半监督学习",
        "表示学习",
        "凸优化",
        "迁移学习",
        "对抗鲁棒性"
      ],
      "research_en": [
        "Adversarial Examples",
        "Robustness",
        "Deep Learning",
        "Reinforcement Learning",
        "Generalization",
        "Semi-supervised Learning",
        "Representation Learning",
        "Convex Optimization",
        "Transfer Learning",
        "Adversarial Robustness"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 91、论文 321 篇、被引 69,394 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 91, 321 publications, 69,394 citations"
      ],
      "tags": [
        "鲁棒性",
        "模型安全",
        "评估",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Somesh Jha",
      "url": "https://pages.cs.wisc.edu/~jha/",
      "section": "scholars",
      "desc": "威斯康星大学麦迪逊分校计算机科学教授，研究对抗机器学习、隐私与形式化安全方法的交叉。",
      "desc_en": "Professor of Computer Sciences at the University of Wisconsin–Madison working at the intersection of adversarial machine learning, privacy and formal security methods.",
      "affiliation_en": "Department of Computer Sciences, School of Computer, Data & Information Sciences, University of Wisconsin-Madison",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "My main area of research is information security, formal methods, and programming languages. Recently, I have become very interested in adversarial machine learning (AML) (i.e., what happens to machine learning in presence of adversaries). For example, it is not hard to fool a deep neural network (DNN) to recognize a slightly modified stop sign as a yield sign. I am interested in the following questions: what are the ramifications of these attacks? Can these attacks be defended against. There are also connections between AML and explainability of ML algorithms.",
      "research": [
        "差分隐私",
        "隐私计算",
        "对抗样本",
        "模型检验",
        "位置隐私",
        "深度学习",
        "鲁棒性",
        "安全分析",
        "安全多方计算",
        "隐私保护"
      ],
      "research_en": [
        "Differential Privacy",
        "Privacy-preserving Computation",
        "Adversarial Examples",
        "Model Checking",
        "Location Privacy",
        "Deep Learning",
        "Robustness",
        "Security Analysis",
        "Secure Multi-party Computation",
        "Privacy Preservation"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 89、论文 430 篇、被引 55,192 次",
        "AI 2000「Security and Privacy」榜单第 4 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 89, 430 publications, 55,192 citations",
        "AI 2000 Security and Privacy ranking #4 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "隐私",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Vitaly Shmatikov",
      "url": "https://www.cs.cornell.edu/~shmat/",
      "section": "scholars",
      "desc": "康奈尔科技校区教授，研究机器学习隐私与安全，包括成员推断、模型泄露和大模型隐私风险。",
      "desc_en": "Professor at Cornell Tech working on machine learning privacy and security, including membership inference, model leakage and privacy risks of large language models.",
      "affiliation_en": "Cornell Tech, Cornell University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "He received the Caspar Bowden PET Award for Outstanding Research in Privacy Enhancing Technologies three times, in 2008, 2014, and 2018, and was a runner-up in 2013. Dr. Shmatikov’s research group won the Test-of-Time Awards from the IEEE Symposium on Security and Privacy (S&P / “Oakland”) and the ACM Conference on Computer and Communications Security (CCS), multiple Best Practical Paper and Best Student Paper Awards from IEEE S&P and NDSS, and the NYU-Poly AT&T Best Applied Security Paper Award.",
      "research": [
        "差分隐私",
        "安全多方计算",
        "可搜索加密",
        "隐私",
        "隐私计算",
        "属性基加密",
        "安全",
        "匿名性",
        "安全分析",
        "深度学习"
      ],
      "research_en": [
        "Differential Privacy",
        "Secure Multi-party Computation",
        "Searchable Encryption",
        "Privacy",
        "Privacy-preserving Computation",
        "Attribute-based Encryption",
        "Security",
        "Anonymity",
        "Security Analysis",
        "Deep Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 74、论文 172 篇、被引 46,094 次",
        "AI 2000「Security and Privacy」榜单第 17 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 74, 172 publications, 46,094 citations",
        "AI 2000 Security and Privacy ranking #17 (2023)"
      ],
      "tags": [
        "隐私",
        "成员推断",
        "LLM 安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Reza Shokri",
      "url": "https://www.comp.nus.edu.sg/~reza/",
      "section": "scholars",
      "desc": "新加坡国立大学计算机科学副教授，研究数据隐私与可信机器学习，聚焦隐私风险度量、成员推断和隐私保护学习。",
      "desc_en": "Associate Professor of Computer Science at the National University of Singapore working on data privacy and trustworthy machine learning, including privacy risk measurement, membership inference and privacy-preserving learning.",
      "affiliation_en": "Department of Computer Science, School of Computing, National University of Singapore;Google",
      "role_en": "Dean's Chair Associate Professor",
      "bio_en": "My research is in data privacy and trustworthy machine learning. I am interested in designing methods to quantitatively measure the privacy risks of data processing algorithms, and build scalable schemes for generalizable machine learning models that are also privacy-preserving, robust, interpretable, and fair. Our research is on analyzing the trade-offs between different pillars of trust in machine learning for practical scenarios, and on resolving such conflicts with rigorous mathematical guarantees.",
      "research": [
        "差分隐私",
        "位置隐私",
        "成员推断攻击",
        "隐私",
        "深度学习",
        "隐私保护",
        "隐私计算",
        "联邦学习",
        "数据隐私",
        "基于位置的服务"
      ],
      "research_en": [
        "Differential Privacy",
        "Location Privacy",
        "Membership Inference Attacks",
        "Privacy",
        "Deep Learning",
        "Privacy Preservation",
        "Privacy-preserving Computation",
        "Federated Learning",
        "Data Privacy",
        "Location-based Services"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 50、论文 110 篇、被引 27,183 次",
        "AI 2000「Security and Privacy」榜单第 34 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 50, 110 publications, 27,183 citations",
        "AI 2000 Security and Privacy ranking #34 (2023)"
      ],
      "tags": [
        "隐私",
        "成员推断",
        "联邦学习",
        "学者"
      ],
      "region": "SG",
      "added": "2026-12-11"
    },
    {
      "name": "Martin Vechev",
      "url": "https://www.sri.inf.ethz.ch/people/martin",
      "section": "scholars",
      "desc": "苏黎世联邦理工学院计算机科学教授，领导 SRI 实验室，研究 AI 安全、可信机器学习与程序分析。",
      "desc_en": "Full Professor of Computer Science at ETH Zurich leading the SRI Lab, working on AI safety, trustworthy machine learning and program analysis.",
      "affiliation_en": "Department of Computer Science, Eidgenossische Technische Hochschule Zurich",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "抽象解释",
        "算法",
        "并发",
        "隐私",
        "验证",
        "对抗鲁棒性",
        "软件缺陷预测",
        "大语言模型",
        "鲁棒性",
        "认证鲁棒性"
      ],
      "research_en": [
        "Abstract Interpretation",
        "Algorithms",
        "Concurrency",
        "Privacy",
        "Verification",
        "Adversarial Robustness",
        "Software Defect Prediction",
        "Large Language Models",
        "Robustness",
        "Certified Robustness"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 73、论文 306 篇、被引 22,244 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 73, 306 publications, 22,244 citations"
      ],
      "tags": [
        "模型安全",
        "鲁棒性",
        "LLM 安全",
        "学者"
      ],
      "region": "CH",
      "added": "2026-12-11"
    },
    {
      "name": "Nicholas Carlini",
      "url": "https://nicholas.carlini.com/",
      "section": "scholars",
      "desc": "Anthropic 研究科学家，研究机器学习与计算机安全的交叉，聚焦大模型攻击、对抗样本和模型窃取。",
      "desc_en": "Research Scientist at Anthropic working at the intersection of machine learning and computer security, with a focus on LLM attacks, adversarial examples and model stealing.",
      "affiliation_en": "Anthropic",
      "role_en": "Research Scientist",
      "bio_en": "My papers developing flaws in machine learning models have received best paper awards at IEEE S&P (once1), USENIX Security (twice1,2), and ICML (three times1,2,3), and have been covered in the popular press by the New York Times, the BBC, Nature Magazine, Science Magazine, Wired, and Popular Science. When not otherwise busy with research, I write lots of useless code ranging from an obfuscated Tic-Tac-Toe Game written in a single call to printf (which won the IOCCC 2020 Best of Show), to a Doom clone in 13k of WebGL + JavaScript, to a fully functional CPU built on top of Conway's Game of Life, to a 2-ply chess engine implemented with a sequence of regular expressions.",
      "research": [
        "对抗样本",
        "防御方法",
        "差分隐私",
        "鲁棒性",
        "深度学习",
        "机器学习",
        "主题建模",
        "隐私计算",
        "大语言模型",
        "隐私"
      ],
      "research_en": [
        "Adversarial Examples",
        "Defenses",
        "Differential Privacy",
        "Robustness",
        "Deep Learning",
        "Machine Learning",
        "Topic Modeling",
        "Privacy-preserving Computation",
        "Large Language Models",
        "Privacy"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 70、论文 155 篇、被引 76,316 次",
        "AI 2000「Security and Privacy」榜单第 1 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 70, 155 publications, 76,316 citations",
        "AI 2000 Security and Privacy ranking #1 (2023)"
      ],
      "tags": [
        "LLM 安全",
        "对抗攻防",
        "红队",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Dan Hendrycks",
      "url": "https://danhendrycks.com/",
      "section": "scholars",
      "desc": "AI 安全中心（Center for AI Safety）执行主任，研究 AI 安全、鲁棒性与风险评估，主导 MMLU 等评测基准。",
      "desc_en": "Executive Director of the Center for AI Safety, working on AI safety, robustness and risk evaluation, and leading benchmarks such as MMLU.",
      "affiliation_en": "Center for AI Safety",
      "role_en": "Executive Director",
      "bio_en": "He has contributed the GELU activation function (the most-used activation in state-of-the-art models including BERT, GPT, Vision Transformers, etc.), benchmarks and methods in robustness, MMLU, and an Introduction to AI Safety, Ethics, and Society.",
      "research": [
        "异常值检测",
        "异常检测",
        "主题建模",
        "鲁棒性",
        "元学习",
        "鲁棒学习",
        "深度学习",
        "对抗样本",
        "AI 安全",
        "机器学习安全"
      ],
      "research_en": [
        "Outlier Detection",
        "Anomaly Detection",
        "Topic Modeling",
        "Robustness",
        "Meta Learning",
        "Robust Learning",
        "Deep Learning",
        "Adversarial Examples",
        "Ai Safety",
        "Ml Safety"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 53、论文 109 篇、被引 79,486 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 53, 109 publications, 79,486 citations"
      ],
      "tags": [
        "安全对齐",
        "评估",
        "评测集",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Jacob Steinhardt",
      "url": "https://jsteinhardt.stat.berkeley.edu/",
      "section": "scholars",
      "desc": "加州大学伯克利分校统计与电气工程/计算机科学副教授，研究 AI 对齐、鲁棒性与前沿模型行为理解。",
      "desc_en": "Associate Professor of Statistics and EECS at UC Berkeley working on AI alignment, robustness and understanding the behavior of frontier models.",
      "affiliation_en": "Department of Statistics, University of California, Berkeley;Transluce",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My research focuses on ensuring machine learning systems are understood by and aligned with humans. The basic problem is that ML models are complex systems that often produce unintended consequences. For instance, ML systems tend to exploit errors in the reward function, leading to unintended behavior that often gets worse as models get bigger. The problem compounds once ML systems interact with each other or with humans, which can lead to strategic incentives and other intrasystem goals.",
      "research": [
        "主题建模",
        "可解释性",
        "鲁棒学习",
        "大语言模型",
        "元学习",
        "安全性",
        "语言建模",
        "对抗样本",
        "机制可解释性",
        "鲁棒性"
      ],
      "research_en": [
        "Topic Modeling",
        "Interpretability",
        "Robust Learning",
        "Large Language Models",
        "Meta Learning",
        "Safety",
        "Language Modeling",
        "Adversarial Examples",
        "Mechanistic Interpretability",
        "Robustness"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 59、论文 147 篇、被引 54,319 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 59, 147 publications, 54,319 citations"
      ],
      "tags": [
        "安全对齐",
        "评估",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Percy Liang",
      "url": "https://cs.stanford.edu/~pliang/",
      "section": "scholars",
      "desc": "斯坦福大学计算机科学教授，研究基础模型、机器学习鲁棒性与可信评测，主导 HELM 等评测工作。",
      "desc_en": "Professor of Computer Science at Stanford University working on foundation models, machine learning robustness and trustworthy evaluation, including the HELM benchmark.",
      "affiliation_en": "Department of Computer Science, School of Engineering, Stanford University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "I am drawn to simple things, want to understand things deeply, and like to build useful systems. I am interested in fundamental questions around learning and intelligence. How well can we learn in the data-limited, infinite compute regime? How do we model interestingness and curiosity? How can we push the frontier of human knowledge? I lead Marin to build models openly. Here is a talk I gave about it. We practice a radical form of openness called open development, which goes beyond open-weight and open-source: Marin experiments (both successful and failed) are preregistered and live for everyone to see and engage with. Along with teaching CS336 (Language Models from Scratch), my goal is to enable everyone to understand, shape, and contribute to foundation model development. In general, I am a strong proponent of efficient and reproducible research. I created CodaLab Worksheets, a platform that allows researchers to run and manage their experiments by maintaining the full provenance of an experiment from raw data to final results. Some of our papers are on CodaLab as executable papers.",
      "research": [
        "语言建模",
        "主题建模",
        "半监督学习",
        "句法翻译模型",
        "鲁棒学习",
        "语言理解",
        "迁移学习",
        "元学习",
        "词表示",
        "表示学习"
      ],
      "research_en": [
        "Language Modeling",
        "Topic Modeling",
        "Semi-supervised Learning",
        "Syntax-based Translation Models",
        "Robust Learning",
        "Language Understanding",
        "Transfer Learning",
        "Meta Learning",
        "Word Representation",
        "Representation Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 134、论文 415 篇、被引 165,314 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 134, 415 publications, 165,314 citations"
      ],
      "tags": [
        "LLM 安全",
        "评测集",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Kai-Wei Chang",
      "url": "http://web.cs.ucla.edu/~kwchang/",
      "section": "scholars",
      "desc": "加州大学洛杉矶分校计算机科学教授，研究可信自然语言处理与大模型系统，关注鲁棒性、公平性和安全评测。",
      "desc_en": "Professor of Computer Science at UCLA working on trustworthy natural language processing and LLM systems, with a focus on robustness, fairness and safety evaluation.",
      "affiliation_en": "Department of Computer Science, Samueli School of Engineering, University of California, Los Angeles",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My research goal is to build intelligence systems that solve real-world problems by automatically acquiring knowledge. This challenging goal involves two fundamental components: A machine learning component that can efficiently make coherent decisions for problems with complex structures, and a natural language understanding component that enables the system to extract knowledge from unstructured text. I have been published broadly in machine learning, natural language processing, artificial intelligence, and data mining.",
      "research": [
        "主题建模",
        "语言建模",
        "自然语言处理",
        "句法翻译模型",
        "语言理解",
        "词表示",
        "视觉问答",
        "命名实体识别",
        "神经机器翻译",
        "依存句法分析"
      ],
      "research_en": [
        "Topic Modeling",
        "Language Modeling",
        "Natural Language Processing",
        "Syntax-based Translation Models",
        "Language Understanding",
        "Word Representation",
        "Visual Question Answering",
        "Named Entity Recognition",
        "Neural Machine Translation",
        "Dependency Parsing"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 93、论文 496 篇、被引 70,436 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 93, 496 publications, 70,436 citations"
      ],
      "tags": [
        "LLM 安全",
        "评估",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Emiliano De Cristofaro",
      "url": "https://emilianodc.com/",
      "section": "scholars",
      "desc": "加州大学河滨分校计算机科学教授，研究安全与隐私技术，近年关注大模型隐私泄露与滥用测量。",
      "desc_en": "Professor of Computer Science at UC Riverside working on security and privacy technologies, with recent focus on LLM privacy leakage and abuse measurement.",
      "affiliation_en": "Department of Computer Science and Engineering, University of California, Riverside",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "I do academic research in the broad information security area. Over the past few years, I have been working on trustworthy machine learning and on understanding and countering socio-technical issues on the Web. My research has been published at all four top-tier conferences in security (IEEE S&P, NDSS, ACM CCS, Usenix Security) as well top-tier conferences in other fields, such as ICML, WWW, ACM IMC, ACM SIGMETRICS, ICWSM, CSCW. My co-authors and I have received best/distinguished paper awards from NDSS, ACM CCS, CSCW, ICWSM, and ACM IMC, the Data Protection by Design Award from the Catalan Data Protection authority, and were runners-up for the CSAW Applied Research Competition and the INRIA-CNIL Privacy Protection Award. In 2022, I completed the “security grand slam,” i.e., I had at least one paper in all four top-tier security conferences in the same calendar year.",
      "research": [
        "差分隐私",
        "隐私",
        "网络骚扰",
        "安全计算",
        "隐私计算",
        "安全多方计算",
        "匿名性",
        "随机预言机模型",
        "隐私关切",
        "社交媒体"
      ],
      "research_en": [
        "Differential Privacy",
        "Privacy",
        "Online Harassment",
        "Secure Computation",
        "Privacy-preserving Computation",
        "Secure Multi-party Computation",
        "Anonymity",
        "Random Oracle Model",
        "Privacy Concerns",
        "Social Media"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 57、论文 210 篇、被引 16,014 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 57, 210 publications, 16,014 citations"
      ],
      "tags": [
        "隐私",
        "LLM 安全",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Yevgeniy Vorobeychik",
      "url": "https://engineering.washu.edu/faculty/Yevgeniy-Vorobeychik.html",
      "section": "scholars",
      "desc": "圣路易斯华盛顿大学计算机科学与工程教授，研究博弈论与对抗机器学习，构建可信 AI 系统。",
      "desc_en": "Professor of Computer Science and Engineering at Washington University in St. Louis, working on game theory and adversarial machine learning for trustworthy AI systems.",
      "affiliation_en": "McKelvey School of Engineering, Washington University in St. Louis",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Most of my research work crosses disciplinary boundaries. Much of my work is in Multiagent Systems, at the intersection of Computer Science and Economics (especially Game Theory). I particularly enjoy applied concepts from game theory to a broad array of problems, such as optimal security resource allocation, robust machine learning, risk analysis of health data de-identification strategies, and game theoretic design of broadly neutralizing antibodies.",
      "research": [
        "博弈论",
        "对抗样本",
        "鲁棒性",
        "入侵检测",
        "机器学习",
        "纳什均衡",
        "协调博弈",
        "安全分析",
        "攻击检测",
        "安全"
      ],
      "research_en": [
        "Game Theory",
        "Adversarial Examples",
        "Robustness",
        "Intrusion Detection",
        "Machine Learning",
        "Nash Equilibrium",
        "Coordination Games",
        "Security Analysis",
        "Attack Detection",
        "Security"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 50、论文 392 篇、被引 8,701 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 50, 392 publications, 8,701 citations"
      ],
      "tags": [
        "对抗攻防",
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Siwei Lyu",
      "url": "https://cse.buffalo.edu/~siweilyu/",
      "section": "scholars",
      "desc": "纽约州立大学布法罗分校杰出教授，研究媒体取证与深伪检测，关注生成式 AI 的安全和真实性验证。",
      "desc_en": "SUNY Distinguished Professor at the University at Buffalo working on media forensics and deepfake detection, with a focus on the security and authenticity of generative AI.",
      "affiliation_en": "Department of Computer Science and Engineering, School of Engineering and Applied Sciences, University at Buffalo, State University of New York;Center for Information Integrity, University at Buffalo, State University of New York;Institute for Artificial Intelligence and Data Science, University at Buffalo, State University of New York",
      "role_en": "Distinguished Professor",
      "bio_en": "Dr. Lyu's research interests include media forensics, computer vision, and machine learning. He has published over 240 refereed journal and conference papers. His research has been funded by the U.S. National Science Foundation, DARPA, and the U.S. Department of Homeland Security. Dr. Lyu has received numerous awards, including the IEEE Signal Processing Society Best Paper Award (2011), the National Science Foundation CAREER Award (2010), the University at Albany Presidential Award for Excellence in Research and Creative Activities (2017), the SUNY Chancellor's Award for Excellence in Research and Creative Activities (2018), the Google Faculty Research Award (2019), and the IEEE Region 1 Technological Innovation (Academic) Award (2021). Dr. Lyu has served on the IEEE Signal Processing Society’s Information Forensics and Security Technical Committee and held editorial positions with several prestigious journals. He is a Fellow of the IEEE, the IAPR, and the AAIA. He is also a Distinguished Member of the ACM, a Senior Member of the Sigma Xi Society, and a Member of the Omicron Delta Kappa Society.",
      "research": [
        "深伪检测",
        "深度学习",
        "目标检测",
        "图像伪造检测",
        "生成对抗网络",
        "特征学习",
        "多媒体取证",
        "媒体取证",
        "目标跟踪",
        "人脸关键点检测"
      ],
      "research_en": [
        "Deepfake Detection",
        "Deep Learning",
        "Object Detection",
        "Image Forgery Detection",
        "Generative Adversarial Networks",
        "Feature Learning",
        "Multimedia Forensics",
        "Media Forensics",
        "Object Tracking",
        "Facial Landmark Detection"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 68、论文 290 篇、被引 26,747 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 68, 290 publications, 26,747 citations"
      ],
      "tags": [
        "深伪检测",
        "模型安全",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Huan Zhang",
      "url": "https://huan-zhang.com/",
      "section": "scholars",
      "desc": "伊利诺伊大学厄巴纳-香槟分校电子与计算机工程助理教授，研究可信 AI、神经网络形式化验证与对抗鲁棒性。",
      "desc_en": "Assistant Professor of ECE at UIUC working on trustworthy AI, formal verification of neural networks and adversarial robustness.",
      "affiliation_en": "Department of Electrical and Computer Engineering, The Grainger College of Engineering, University of Illinois Urbana-Champaign;Department of Computer Science, University of Illinois Urbana-Champaign",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "bio_en": "My research aims to build trustworthy AI systems that can be safely and reliably used in mission-critical tasks, with a focus on using formal verification techniques to give provable worst-case performance guarantees. I proposed and advanced a novel linear bound propagation based verification framework for deep neural networks that enables formal verification for networks with millions of neurons. I am leading the development of the α,β-CROWN neural network verifier, which won VNN-COMP 2023, VNN-COMP 2022 and VNN-COMP 2021. In addition, I studied the security and safety of AI models, especially their adversarial robustness.",
      "research": [
        "鲁棒性",
        "对抗样本",
        "深度学习",
        "对抗鲁棒性",
        "形式化验证",
        "对抗攻击",
        "认证鲁棒性",
        "验证",
        "神经网络验证",
        "强化学习"
      ],
      "research_en": [
        "Robustness",
        "Adversarial Examples",
        "Deep Learning",
        "Adversarial Robustness",
        "Formal Verification",
        "Adversarial Attacks",
        "Certified Robustness",
        "Verification",
        "Neural Network Verification",
        "Reinforcement Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 53、论文 177 篇、被引 23,276 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 53, 177 publications, 23,276 citations"
      ],
      "tags": [
        "鲁棒性",
        "对抗攻防",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Sijia Liu",
      "url": "https://lsjxjtu.github.io/",
      "section": "scholars",
      "desc": "密歇根州立大学计算机科学与工程副教授，研究可信机器学习、对抗鲁棒性与大模型安全优化。",
      "desc_en": "Associate Professor of Computer Science and Engineering at Michigan State University working on trustworthy machine learning, adversarial robustness and LLM security optimization.",
      "affiliation_en": "Department of Computer Science and Engineering, College of Engineering, Michigan State University;MIT-IBM Watson AI Lab, IBM Research",
      "role_en": "Distinguished Professor",
      "bio_en": "Dr. Liu's research spans the areas of machine learning, optimisation, computer vision, security, signal processing, and data science, with a focus on developing learning algorithms and theory for trustworthy artificial intelligence (AI). These research themes provide a solid foundation for reaching his long-term research objective: Making AI systems safe and scalable. He received the Best Student Paper Award at the 42nd IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP’16), and the Best Paper Runner-Up Award at the 38th Conference on Uncertainty in Artificial Intelligence (UAI’22). He has published over 70 papers at top-tier machine learning and computer vision conferences, such as NeurIPS, ICML, ICLR, CVPR, ICCV, ECCV, AISTATS, and AAAI. He has also organized a series of Trustworthy and Scalable Machine Learning workshops and tutorials in ICML, NeurIPS, KDD, CVPR, and ICASSP.",
      "research": [
        "鲁棒性",
        "对抗样本",
        "自然语言处理",
        "深度学习",
        "表示学习",
        "机器遗忘",
        "电子健康记录",
        "迁移学习",
        "元学习",
        "机器学习"
      ],
      "research_en": [
        "Robustness",
        "Adversarial Examples",
        "Natural Language Processing",
        "Deep Learning",
        "Representation Learning",
        "Machine Unlearning",
        "Electronic Health Records",
        "Transfer Learning",
        "Meta Learning",
        "Machine Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 69、论文 365 篇、被引 18,312 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 69, 365 publications, 18,312 citations"
      ],
      "tags": [
        "对抗攻防",
        "鲁棒性",
        "LLM 安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Xiangyu Zhang",
      "url": "https://www.cs.purdue.edu/homes/xyzhang/",
      "section": "scholars",
      "desc": "普渡大学计算机科学教授，研究 AI 安全、软件分析与网络取证，专注软件及 AI 系统中的漏洞检测和故障诊断。",
      "desc_en": "Professor of Computer Science at Purdue University working on AI security, software analysis and cyber forensics, with a focus on vulnerability detection and failure diagnosis in software and AI systems.",
      "affiliation_en": "Department of Computer Science, College of Science, Purdue University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Professor Zhang's research is on automatic debugging, software reliability,computer security, and program profiling. In particular, he has designed efficient and effective dynamic slicing techniques which have a lot of applications in debugging runtime errors, intrusion detection, and preventing software piracy. He has designed architectural support for protecting sensitive data in symmetric shared memory processors. He has also conducted research on program tracing and profiling, which includes novel representations and creative compression techniques. Zhang is interested in program analysis, both dynamic and static, and their applications in software engineering and security related issues.",
      "research": [
        "软件缺陷预测",
        "动态分析",
        "静态分析",
        "故障检测与纠正",
        "调试",
        "性能预测",
        "深度学习",
        "软件故障定位",
        "程序修复",
        "安全分析"
      ],
      "research_en": [
        "Software Defect Prediction",
        "Dynamic Analysis",
        "Static Analysis",
        "Fault Detection And Correction",
        "Debugging",
        "Performance Prediction",
        "Deep Learning",
        "Software Fault Localization",
        "Program Repair",
        "Security Analysis"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 75、论文 394 篇、被引 42,925 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 75, 394 publications, 42,925 citations"
      ],
      "tags": [
        "模型安全",
        "漏洞",
        "网络攻防",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-11"
    },
    {
      "name": "Jun Zhu",
      "url": "https://ml.cs.tsinghua.edu.cn/~jun/index.shtml",
      "section": "scholars",
      "desc": "清华大学计算机科学与技术系教授，研究概率机器学习、贝叶斯深度学习与对抗鲁棒性。",
      "desc_en": "Professor in the Department of Computer Science and Technology at Tsinghua University, working on probabilistic machine learning, Bayesian deep learning and adversarial robustness.",
      "affiliation": "清华大学信息科学技术学院计算机科学与技术系智能技术与系统实验室",
      "affiliation_en": "State Key Laboratory of Intelligent Technology and Systems, Department of Computer Science and Technology, School of Information Science and Technology, Tsinghua University",
      "role": "教授",
      "role_en": "Professor",
      "bio": "研究工作围绕机器学习基础理论、高效算法和应用展开，注重理论与实际问题结合。针对复杂数据隐含结构的学习与利用中的共性问题，研究了结构学习及基于结构的统计学习中若干关键问题，提出：（1）最大熵判别式学习的PAC-Bayes理论与方法；（2）正则化贝叶斯推理及正则化非参数贝叶斯推理理论；（3）贝叶斯模型的最大间隔学习理论与高效算法；（4）“珠算”概率编程库等。针对互联网数据挖掘、社交网络分析、多模态数据融合、网络推荐等多个典型应用场景，将基础理论与实际问题结合，提出有效的计算模型和算法，包括：（1）将正则化贝叶斯推理用于解决大规模文本分类、社交网络分析、矩阵低秩分解、多模态数据融合等问题，提出高效学习算法；（2）将结构化最大熵判别式学习用于解决网络环境下信息抽取、实体关系抽取、多模态数据融合与检索等问题，建立了基于结构的网络数据抽取框架及包括StatSnowball在内的若干统计模型，申请/授权发明专利17项，含3项美国专利，研究成果已应用到微软的多个搜索引擎，包括人立方关系搜索引擎和学术搜索引擎等。",
      "research": [
        "表示学习",
        "深度学习",
        "半监督学习",
        "对抗样本",
        "迁移学习",
        "无监督学习",
        "扩散模型",
        "鲁棒性",
        "主题建模",
        "条件生成模型"
      ],
      "research_en": [
        "Representation Learning",
        "Deep Learning",
        "Semi-supervised Learning",
        "Adversarial Examples",
        "Transfer Learning",
        "Unsupervised Learning",
        "Diffusion Models",
        "Robustness",
        "Topic Modeling",
        "Conditional Generative Models"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 111、论文 700 篇、被引 75,409 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 111, 700 publications, 75,409 citations"
      ],
      "tags": [
        "对抗攻防",
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "Minlie Huang",
      "url": "https://coai.cs.tsinghua.edu.cn/hml",
      "section": "scholars",
      "desc": "清华大学计算机科学与技术系教授，研究自然语言处理、对话系统与大模型，关注 AI 对齐、安全和伦理。",
      "desc_en": "Full Professor in the Department of Computer Science and Technology at Tsinghua University, working on NLP, dialogue systems and LLMs, with a focus on AI alignment, safety and ethics.",
      "affiliation": "清华大学计算机科学与技术系智能技术与系统实验室",
      "affiliation_en": "AI Lab, Department of Computer Science and Technology, Tsinghua University;Institute for Artificial Intelligence, Tsinghua University",
      "role": "教授",
      "role_en": "Professor",
      "bio": "研究兴趣主要集中在人工智能与机器学习方法包括深度学习、强化学习等，自然语言处理方法与应用，包括自动问答、阅读理解、对话系统、情感分析等。主要研究语言理解、语言生成、语言匹配与推理中的科学问题，致力于解决对话系统、自动问答、阅读理解中具有挑战性的人工智能问题。曾获得汉王青年创新奖、微软合作研究奖（Microsoft Collaborative Research Award）、IJCAI-ECAI 2018杰出论文奖、CCL 2018最佳系统展示奖、NLPCC 2015最佳论文奖，2016、2017年两次入选PaperWeekly评选的最值得读10/15篇NLP论文之一；其关于情绪化聊天机器人的工作被MIT Technology Review、NVIDIA、英国卫报(The Guardian)、参考消息、新华社等媒体广泛报道，故事生成的工作被TechXplore报道。已超过60篇CCF A/B类论文发表在ACL、IJCAI、AAAI、WWW、SIGIR、EMNLP、KDD、ACM TOIS等国际顶级或主流会议及期刊上。曾担任多个国际顶级会议的领域主席或高级程序委员，如AAAI 2019、IJCAI 2019、IJCAI 2018（杰出SPC）、IJCAI 2017、ACL 2016、EMNLP 2014/2011，IJCNLP 2017等，长期担任ACM TOIS、TKDE、TPAMI、CL等顶级期刊的审稿人。 与工业界建立了广泛合作，包括微软、三星、腾讯、阿里、美团、搜狗等，2019年获得微软合作研究奖。",
      "research": [
        "主题建模",
        "语言建模",
        "口语对话系统",
        "对话管理",
        "句法翻译模型",
        "语言理解",
        "词表示",
        "机器翻译",
        "强化学习",
        "情感分析"
      ],
      "research_en": [
        "Topic Modeling",
        "Language Modeling",
        "Spoken Dialogue Systems",
        "Dialog Management",
        "Syntax-based Translation Models",
        "Language Understanding",
        "Word Representation",
        "Machine Translation",
        "Reinforcement Learning",
        "Sentiment Analysis"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 93、论文 459 篇、被引 40,507 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 93, 459 publications, 40,507 citations"
      ],
      "tags": [
        "LLM 安全",
        "安全对齐",
        "评估",
        "学者"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "Qiang Yang",
      "url": "https://www.cse.ust.hk/~qyang/",
      "section": "scholars",
      "desc": "香港科技大学计算机科学与工程荣休教授，研究迁移学习与联邦学习，关注分布式机器学习中的数据隐私。",
      "desc_en": "Professor Emeritus of Computer Science and Engineering at HKUST, working on transfer learning and federated learning, with a focus on data privacy in distributed machine learning.",
      "affiliation": "香港理工大学計算機及數學科學學院數據科學及人工智能學系",
      "affiliation_en": "Department of Data Science and Artificial Intelligence, Faculty of Computer and Mathematical Sciences, Hong Kong Polytechnic University",
      "role_en": "Chair Professor",
      "bio_en": "He is a fellow of Canadian Academy of Engineering (CAE) and Royal Society of Canada (RSC) and a fellow of IEEE, ACM, AAAI, AAAS, IAPR and CAAI. He was the President of IJCAI between 2019 and 2021 and the President of Hong Kong Society of Artificial Intelligence and Robotics(HKSAIR). He was the Founding Editor in Chief of the ACM Transactions on Intelligent Systems and Technology (ACM TIST) and the Founding Editor in Chief of IEEE Transactions on Big Data (IEEE TBD). He received the ACM SIGKDD Distinguished Service Award and the University of Maryland, Department of Computer Science Alumni Hall of Fame in 2017 and IJCAI Distinguished Service Award In 2023. His research interests are artificial intelligence, machine learning, federated learning, transfer learning, case-based reasoning and planning.",
      "research": [
        "联邦学习",
        "迁移学习",
        "表示学习",
        "差分隐私",
        "半监督学习",
        "机器学习",
        "上下文感知推荐系统",
        "数据挖掘",
        "隐私",
        "深度学习"
      ],
      "research_en": [
        "Federated Learning",
        "Transfer Learning",
        "Representation Learning",
        "Differential Privacy",
        "Semi-supervised Learning",
        "Machine Learning",
        "Context-aware Recommender Systems",
        "Data Mining",
        "Privacy",
        "Deep Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 142、论文 937 篇、被引 163,266 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 142, 937 publications, 163,266 citations"
      ],
      "tags": [
        "联邦学习",
        "隐私",
        "数据安全",
        "学者"
      ],
      "region": "HK",
      "added": "2026-12-11"
    },
    {
      "name": "Baoyuan Wu",
      "url": "https://sai.cuhk.edu.cn/en/teacher/121",
      "section": "scholars",
      "desc": "香港中文大学（深圳）人工智能学院副教授，研究人工智能安全与隐私、可信 AI 及计算机视觉，涵盖对抗攻击和后门。",
      "desc_en": "Associate Professor at the School of Artificial Intelligence, CUHK-Shenzhen, working on AI security and privacy, trustworthy AI and computer vision, including adversarial attacks and backdoors.",
      "affiliation": "香港中文大学（深圳）数据科学学院",
      "affiliation_en": "School of Data Science, The Chinese University of Hong Kong, Shenzhen",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "I am Senior Member of IEEE.",
      "research": [
        "后门攻击",
        "深度学习",
        "对抗样本",
        "后门学习",
        "后门防御",
        "深伪检测",
        "多标签学习",
        "训练",
        "AI 安全",
        "特征学习"
      ],
      "research_en": [
        "Backdoor Attack",
        "Deep Learning",
        "Adversarial Examples",
        "Backdoor Learning",
        "Backdoor Defense",
        "Deepfake Detection",
        "Multi-label Learning",
        "Training",
        "Ai Security",
        "Feature Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 60、论文 201 篇、被引 13,766 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 60, 201 publications, 13,766 citations"
      ],
      "tags": [
        "对抗攻防",
        "后门",
        "模型安全",
        "学者"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "Yisen Wang",
      "url": "https://yisenwang.github.io/",
      "section": "scholars",
      "desc": "北京大学智能学院助理教授，研究学习理论、AI 安全与大模型推理，关注对抗鲁棒性和后门攻防。",
      "desc_en": "Tenure-track Assistant Professor at the School of Intelligence Science and Technology, Peking University, working on learning theory, AI safety and LLM reasoning, including adversarial robustness and backdoor attacks.",
      "affiliation": "北京大学智能学院信息科学中心",
      "affiliation_en": "School of Intelligence Science and Technology, Peking University",
      "role": "研究员",
      "role_en": "Research",
      "bio_en": "My research centers on Representation Learning, with a focus on deriving meaningful and robust representations from diverse data types--including unlabeled, noisy, and adversarial data--grounded in principled and theoretically driven methodologies. Specifically, we recently focus on Theoretical and Algorithmic Foundations of LLMs (e.g., Self-Supervised/Weakly-Supervised Learning, In-context Learning, Reinforcement Learning, and Reasoning) and AI Safety (ensuring Trustworthy and Reliable AI Systems).",
      "research": [
        "表示学习",
        "对抗样本",
        "迁移学习",
        "元学习",
        "对比学习",
        "自监督学习",
        "鲁棒性",
        "无监督学习",
        "对抗训练",
        "半监督学习"
      ],
      "research_en": [
        "Representation Learning",
        "Adversarial Examples",
        "Transfer Learning",
        "Meta Learning",
        "Contrastive Learning",
        "Self-supervised Learning",
        "Robustness",
        "Unsupervised Learning",
        "Adversarial Training",
        "Semi-supervised Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 53、论文 260 篇、被引 16,747 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 53, 260 publications, 16,747 citations"
      ],
      "tags": [
        "对抗攻防",
        "后门",
        "LLM 安全",
        "学者"
      ],
      "region": "CN",
      "added": "2026-12-11"
    },
    {
      "name": "Mario Fritz",
      "url": "https://cispa.de/en/people/mario.fritz",
      "section": "scholars",
      "desc": "CISPA 亥姆霍兹信息安全中心教授、萨尔大学教授，研究可信 AI，聚焦信息安全与机器学习的交叉。",
      "desc_en": "Professor at the CISPA Helmholtz Center for Information Security and Saarland University, working on trustworthy AI at the intersection of information security and machine learning.",
      "affiliation_en": "Universität des Saarlandes;CISPA Helmholtz Center for Information Security",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Skills Machine Learning Computer Vision 9 endorsements Algorithms Artificial Intelligence Computer Science Image Processing LaTeX Pattern Recognition C++",
      "research": [
        "表示学习",
        "图像修复",
        "特征匹配",
        "图像伪造检测",
        "目标检测",
        "视觉问答",
        "语义分割",
        "迁移学习",
        "无监督学习",
        "深度学习"
      ],
      "research_en": [
        "Representation Learning",
        "Image Inpainting",
        "Feature Matching",
        "Image Forgery Detection",
        "Object Detection",
        "Visual Question Answering",
        "Semantic Segmentation",
        "Transfer Learning",
        "Unsupervised Learning",
        "Deep Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 77、论文 301 篇、被引 34,495 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 77, 301 publications, 34,495 citations"
      ],
      "tags": [
        "模型安全",
        "隐私",
        "对抗攻防",
        "学者"
      ],
      "region": "DE",
      "added": "2026-12-11"
    },
    {
      "name": "Yarin Gal",
      "url": "https://www.cs.ox.ac.uk/people/yarin.gal/website/",
      "section": "scholars",
      "desc": "牛津大学机器学习教授，领导 OATML 团队，研究 AI 安全、不确定性量化与大模型风险评估。",
      "desc_en": "Professor of Machine Learning at the University of Oxford, leading the OATML group, working on AI safety, uncertainty quantification and LLM risk assessment.",
      "affiliation_en": "Department of Computer Science, University of Oxford;Christ Church College, University of Oxford;Alan Turing Institute for Data Science",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Yarin made substantial contributions to early work in modern Bayesian deep learning—quantifying uncertainty in deep learning—and developed ML/AI tools that can inform their users when the tools are “guessing at random”. These tools have been deployed widely in industry and academia, with the tools used in medical applications, robotics, computer vision, astronomy, in the sciences, and by NASA. Beyond his academic work, Yarin works with industry on deploying robust ML tools safely and responsibly. He co-chairs the NASA FDL AI committee, and is an advisor with Canadian medical imaging company Imagia, Japanese robotics company Preferred Networks, as well as numerous startups. The primary theme guiding his research is Pragmatic Approaches to Fundamental Research. This includes making use of principled approaches to develop new, practical, ML tools, and studying theoretical questions uncovered by real-world applications of ML.",
      "research": [
        "深度学习",
        "半监督学习",
        "不确定性估计",
        "主动学习",
        "鲁棒学习",
        "表示学习",
        "强化学习",
        "元学习",
        "变分推断",
        "迁移学习"
      ],
      "research_en": [
        "Deep Learning",
        "Semi-supervised Learning",
        "Uncertainty Estimation",
        "Active Learning",
        "Robust Learning",
        "Representation Learning",
        "Reinforcement Learning",
        "Meta Learning",
        "Variational Inference",
        "Transfer Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 73、论文 293 篇、被引 71,458 次"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 73, 293 publications, 71,458 citations"
      ],
      "tags": [
        "安全对齐",
        "LLM 安全",
        "评估",
        "学者"
      ],
      "region": "UK",
      "added": "2026-12-11"
    },
    {
      "name": "David A. Wagner",
      "url": "https://people.eecs.berkeley.edu/~daw/",
      "section": "scholars",
      "desc": "加州大学伯克利分校计算机科学教授，研究应用密码学与系统安全，与 Nicholas Carlini 合作提出 Carlini-Wagner 对抗样本攻击，近年关注机器学习安全。",
      "desc_en": "Professor of Computer Science at UC Berkeley working on applied cryptography and systems security; co-author of the Carlini-Wagner adversarial example attacks and recent work on machine learning security.",
      "affiliation_en": "Computer Science Division, University of California, Berkeley;Department of Electrical Engineering and Computer Sciences, University of California, Berkeley",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "He has previously worked on security for wearable devices, smartphone security, software security, electronic voting, wireless security, sensor network security, and applied cryptography. He has published two books and over 90 peer-reviewed scientific papers. His software includes: OpenCount, a tool to help with auditing of elections conducted using optical-scan paper ballots; Joe-E, a Java-based programming language for secure programming; html-sanitizer-testbed, a suite of tests to probe the security of a HTML sanitizer; and CQual++, a tool for type inference analysis of C and C++ code. Wagner is a member of the U.S. Election Assistance Commission (EAC)'s Technical Guidelines Development Committee, tasked with assisting the EAC in drafting the Voluntary Voting System Guidelines. He was on the program committees of NDSS (2015, 2016), the WWW Security and Privacy track (2016), Usenix Security (2015), MObile Security Technologies (2015), and the Symposium On Usable Privacy and Security (2015). Wagner also served on the committee for the NSA Award for the Best Scientific Cybersecurity Paper, and on the editorial boards for CACM Research Highlights, and the Journal of Election Technology and Systems (JETS). He is a committed and active member of the open-access publication community.",
      "research": [
        "对抗样本",
        "鲁棒性",
        "隐私",
        "安全分析",
        "密码学"
      ],
      "research_en": [
        "Adversarial Examples",
        "Robustness",
        "Privacy",
        "Security Analysis",
        "Cryptography"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 105、论文 384 篇、被引 87,937 次",
        "AI 2000「Security and Privacy」榜单第 2 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 105, 384 publications, 87,937 citations",
        "AI 2000 Security and Privacy ranking #2 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "H. Brendan McMahan",
      "url": "https://www.aminer.cn/profile/h-brendan-mcmahan/53f46afcdabfaedf43657e34",
      "section": "scholars",
      "desc": "Google Research 首席研究科学家，联邦学习奠基人之一，提出 FedAvg 与差分隐私联邦学习（DP-FedAvg），研究隐私计算与分布式机器学习。",
      "desc_en": "Principal Research Scientist at Google Research, a foundational researcher in federated learning who proposed FedAvg and DP-FedAvg, working on privacy-preserving distributed machine learning.",
      "affiliation_en": "Google Research",
      "role_en": "Principal Research Scientist",
      "bio_en": "Skills Machine Learning Data Privacy Deep Learning Research",
      "research": [
        "联邦学习",
        "差分隐私",
        "隐私计算",
        "机器学习",
        "深度学习",
        "安全多方计算"
      ],
      "research_en": [
        "Federated Learning",
        "Differential Privacy",
        "Privacy-preserving Computation",
        "Machine Learning",
        "Deep Learning",
        "Secure Multi-party Computation"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 55、论文 106 篇、被引 109,792 次",
        "AI 2000「Security and Privacy」榜单第 5 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 55, 106 publications, 109,792 citations",
        "AI 2000 Security and Privacy ranking #5 (2023)"
      ],
      "tags": [
        "联邦学习",
        "隐私",
        "差分隐私",
        "隐私计算",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Ari Juels",
      "url": "https://www.arijuels.com/",
      "section": "scholars",
      "desc": "康奈尔科技校区教授，区块链与密码学专家，研究兴趣包括机器学习安全、应用密码学与隐私保护。",
      "desc_en": "Professor at Cornell Tech working on blockchain, applied cryptography and privacy, with machine-learning security listed among his research interests.",
      "affiliation_en": "Jacobs Technion-Cornell Institute, Cornell Tech, Cornell University;Department of Computer Science, Cornell Ann S. Bowers College of Computing and Information Science, Cornell University;Chainlink Labs",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "His recent areas of interest include blockchains, cryptocurrency, and smart contracts, as well as machine-learning security, applied cryptography, and privacy.",
      "research": [
        "机器学习安全",
        "隐私",
        "应用密码学",
        "区块链"
      ],
      "research_en": [
        "Machine Learning Security",
        "Privacy",
        "Applied Cryptography",
        "Blockchain"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 104、论文 288 篇、被引 53,451 次",
        "AI 2000「Security and Privacy」榜单第 9 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 104, 288 publications, 53,451 citations",
        "AI 2000 Security and Privacy ranking #9 (2023)"
      ],
      "tags": [
        "隐私",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Prateek Saxena",
      "url": "https://www.comp.nus.edu.sg/~prateeks/",
      "section": "scholars",
      "desc": "新加坡国立大学计算机科学副教授，研究机器学习安全、隐私与去中心化系统。",
      "desc_en": "Associate Professor of Computer Science at the National University of Singapore working on machine learning security, privacy and decentralized systems.",
      "affiliation_en": "Department of Computer Science, School of Computing, National University of Singapore",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My present research projects are on machine learning security, decentralized systems, privacy and harware architectures for security.",
      "research": [
        "机器学习安全",
        "隐私",
        "去中心化系统",
        "Web 安全"
      ],
      "research_en": [
        "Machine Learning Security",
        "Privacy",
        "Decentralized Systems",
        "Web Security"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 47、论文 146 篇、被引 18,689 次",
        "AI 2000「Security and Privacy」榜单第 12 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 47, 146 publications, 18,689 citations",
        "AI 2000 Security and Privacy ranking #12 (2023)"
      ],
      "tags": [
        "模型安全",
        "隐私",
        "学者"
      ],
      "region": "SG",
      "added": "2026-12-17"
    },
    {
      "name": "Ilya Mironov",
      "url": "https://www.aminer.cn/profile/ilya-mironov/53f476ecdabfaedf43687258",
      "section": "scholars",
      "desc": "Meta 高级研究科学家，差分隐私机器学习先驱，DP-SGD 差分隐私训练框架共同作者，研究隐私保护机器学习与密码学。",
      "desc_en": "Senior Staff Research Scientist at Meta, a pioneer of differentially private machine learning and co-author of DP-SGD, working on privacy-preserving machine learning and cryptography.",
      "affiliation_en": "Meta",
      "role_en": "Senior Staff Research Scientist",
      "bio_en": "currently working on privacy-preserving machine learning with a particular focus on differential privacy.",
      "research": [
        "差分隐私",
        "隐私保护机器学习",
        "深度学习",
        "密码学"
      ],
      "research_en": [
        "Differential Privacy",
        "Privacy-preserving Machine Learning",
        "Deep Learning",
        "Cryptography"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 41、论文 86 篇、被引 28,742 次",
        "AI 2000「Security and Privacy」榜单第 20 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 41, 86 publications, 28,742 citations",
        "AI 2000 Security and Privacy ranking #20 (2023)"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "隐私计算",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Xiaofeng Wang",
      "url": "https://wangxiaofeng7.github.io/",
      "section": "scholars",
      "desc": "南洋理工大学教授，系统安全与隐私研究者，研究涉及对抗样本攻击、差分隐私与可信执行环境。",
      "desc_en": "Professor at Nanyang Technological University working on systems security and privacy, including adversarial examples, differential privacy and trusted execution environments.",
      "affiliation_en": "Division of Computing, College of Computing & Data Science, Nanyang Technological University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Nation-wide, Dr. Wang is the founder, and was the Director/Lead PI of Center for Distributed Confidential Computing (CDCC), a Frontiers Project in Secure and Trustworthy Computing funded by the National Science Foundation. The project is a multi-institution effort, involving faculty from IU (Lead), CMU, Duke, OSU, Penn State, Purdue, Spelman and Yale. The center aims at laying the technological foundations for practical data-in-use protection based on Trusted Execution Environments (TEE) over today and tomorrow’s cloud and edge platforms, which is critical to the advance of AI and data science. Dr. Wang served as the Chair of ACM Special Interest Group on Security, Audit and Control (SIGSAC), from 2021 to 2025. He was also TPC Co-Chair of the ACM Conference on Computer and Communications Security (CCS), the ACM’s flagship security and privacy conference, during 2018 and 2019. In the past 20 years, Dr. Wang has been working on a broad range of research topics in systems security and data privacy. He is considered to be one of the most prominent systems security and privacy researchers, a top author according to online statistics such as CSRankings, System Security Circus (Eurecom), and Top Authors, the Systems Cirus (EPFL). Dr. Wang is known for his high-impact research on security analysis of real-world systems and biomedical data privacy. Particularly, the projects he led on side-channel analysis and mitigation, payment and single-sign-on API integrations, Android and iOS security and IoT protection have changed the way the industry built computing systems. Also he is a pioneer researcher on human genome privacy and a co-founder of the iDASH Genome Privacy Competition that contributes to reducing the gap between security and cryptography research and real-world demands for biomedical data sharing and computing protection. More recently, he is actively working on TEE-based Data-in-Use protection for supporting AI, Trustworthy AI, and application of AI technologies (such as NLP and deep learning) to protect computing systems, LTE/5G networks in particular.",
      "research": [
        "对抗样本",
        "差分隐私",
        "隐私",
        "系统安全",
        "可信执行环境"
      ],
      "research_en": [
        "Adversarial Examples",
        "Differential Privacy",
        "Privacy",
        "Systems Security",
        "Trusted Execution Environment"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 75、论文 283 篇、被引 20,245 次",
        "AI 2000「Security and Privacy」榜单第 21 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 75, 283 publications, 20,245 citations",
        "AI 2000 Security and Privacy ranking #21 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "隐私",
        "模型安全",
        "学者"
      ],
      "region": "SG",
      "added": "2026-12-17"
    },
    {
      "name": "Michael Backes",
      "url": "https://www.aminer.cn/profile/michael-backes/54337914dabfaeb4c6aba55b",
      "section": "scholars",
      "desc": "CISPA 亥姆霍兹信息安全中心教授，研究可信机器学习、隐私保护与系统安全，关注成员推断、对抗样本等方向。",
      "desc_en": "Professor at CISPA Helmholtz Center for Information Security working on trustworthy machine learning, privacy protection and systems security, including membership inference and adversarial examples.",
      "affiliation_en": "Helmholtz Center for Information Security, CISPA;Saarland University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "His current research focuses on innovative methods for the protection of personal data, especially in medicine, as well as on trustworthy methods for machine learning and on universal solutions for software and system security. In recent years, he has had a significant international impact on the scientific field of cybersecurity. His research results are documented in more than 300 publications in the leading international journals and conference proceedings. His research has been awarded with scientifically renowned prizes, in particular with the ERC Synergy Grant as the highest endowed EU research prize. He was the first German researcher to receive the international MIT TR35 Award.",
      "research": [
        "可信机器学习",
        "成员推断攻击",
        "对抗样本",
        "隐私计算",
        "差分隐私"
      ],
      "research_en": [
        "Trustworthy Machine Learning",
        "Membership Inference Attacks",
        "Adversarial Examples",
        "Privacy-preserving Computation",
        "Differential Privacy"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 87、论文 543 篇、被引 33,352 次",
        "AI 2000「Security and Privacy」榜单第 22 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 87, 543 publications, 33,352 citations",
        "AI 2000 Security and Privacy ranking #22 (2023)"
      ],
      "tags": [
        "模型安全",
        "隐私",
        "学者"
      ],
      "region": "DE",
      "added": "2026-12-17"
    },
    {
      "name": "Arvind Narayanan",
      "url": "https://www.cs.princeton.edu/~arvindn/",
      "section": "scholars",
      "desc": "普林斯顿大学计算机科学教授，研究数据隐私、机器学习公平性与可信 AI，著有《AI Snake Oil》，长期从事网络隐私测量。",
      "desc_en": "Professor of Computer Science at Princeton University working on data privacy, machine learning fairness and trustworthy AI; co-author of AI Snake Oil and long-time web privacy researcher.",
      "affiliation_en": "Center for Information Technology Policy, Princeton University;Department of Computer Science, School of Engineering and Applied Science, Princeton University",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "He is a co-author of the book AI Snake Oil, the essay AI as Normal Technology, and a newsletter of the same name which is read by over 75,000 researchers, policy makers, journalists, and AI enthusiasts. He previously co-authored two widely used computer science textbooks: Bitcoin and Cryptocurrency Technologies and Fairness in Machine Learning. Narayanan led the Princeton Web Transparency and Accountability Project to uncover how companies collect and use our personal information. His work was among the first to show how machine learning reflects cultural stereotypes. Narayanan was one of TIME's inaugural list of 100 most influential people in AI. He is a recipient of the Presidential Early Career Award for Scientists and Engineers (PECASE).",
      "research": [
        "数据隐私",
        "可信 AI",
        "差分隐私",
        "机器学习",
        "AI 政策"
      ],
      "research_en": [
        "Data Privacy",
        "Trustworthy AI",
        "Differential Privacy",
        "Machine Learning",
        "AI Policy"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 65、论文 199 篇、被引 36,180 次",
        "AI 2000「Security and Privacy」榜单第 25 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 65, 199 publications, 36,180 citations",
        "AI 2000 Security and Privacy ranking #25 (2023)"
      ],
      "tags": [
        "隐私",
        "治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Martín Abadi",
      "url": "https://www.aminer.cn/profile/martin-abadi/53f7cabfdabfae8faa4b526c",
      "section": "scholars",
      "desc": "加州大学圣克鲁兹分校荣休教授，差分隐私深度学习（DP-SGD）共同作者，研究机器学习隐私、安全与程序语言理论。",
      "desc_en": "Professor Emeritus at UC Santa Cruz, co-author of DP-SGD, working on machine learning privacy, security and programming-language theory.",
      "affiliation_en": "Department of Computer Science and Engineering, Baskin School of Engineering, University of California, Santa Cruz;Google",
      "role_en": "Professor Emeritus",
      "bio_en": "He is well known for his work on computer security, on programming languages, and machine learning. In security, Abadi developed (with Michael Burrows and Roger Needham) the Burrows–Abadi–Needham logic for analyzing authentication protocols, and with Needham received the IEEE S&P Test of Time award for his work Prudent engineering practice for cryptographic protocols. In programming language research, he published a book (with Luca Cardelli) A Theory of Objects, laying out formal calculi for the semantics of object-oriented programming languages. Additionally, In 1993, he published the programming language Baby Modula-3, a safe subset or sublanguage of Modula-3, based on functional programming and set theory ideals.",
      "research": [
        "差分隐私",
        "隐私保护机器学习",
        "安全",
        "编程语言",
        "机器学习"
      ],
      "research_en": [
        "Differential Privacy",
        "Privacy-preserving Machine Learning",
        "Security",
        "Programming Languages",
        "Machine Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 78、论文 295 篇、被引 108,470 次",
        "AI 2000「Security and Privacy」榜单第 27 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 78, 295 publications, 108,470 citations",
        "AI 2000 Security and Privacy ranking #27 (2023)"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "隐私计算",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Ian Goodfellow",
      "url": "https://www.iangoodfellow.com/",
      "section": "scholars",
      "desc": "深度学习研究者，对抗样本与生成对抗网络（GAN）研究先驱，曾任职 Google、Apple、DeepMind，研究对抗机器学习与模型鲁棒性。",
      "desc_en": "Deep learning researcher, pioneer of adversarial examples and generative adversarial networks (GANs), formerly at Google, Apple and DeepMind, working on adversarial machine learning and model robustness.",
      "affiliation_en": "Stealth Startup",
      "role_en": "Co-Founder",
      "bio_en": "Ian J. Goodfellow (born 1987) is an American computer scientist, engineer, and executive, most noted for his work on artificial neural networks and deep learning. Goodfellow is best known for inventing generative adversarial networks (GANs), using deep learning to generate images. This approach uses two neural networks to competitively improve an image's quality. A “generator” network creates a synthetic image based on an initial set of images such as a collection of faces. A “discriminator” network tries to determine whether images are authentic or created by the generator. The generate-detect cycle is repeated. For each iteration, the generator and the discriminator use the other's feedback to improve or detect the generated images, until the discriminator can no longer distinguish between generated and authentic images. However, GANs have also been used to create deepfakes. At Google, Goodfellow developed a system enabling Google Maps to automatically transcribe addresses from photos taken by Street View cars and demonstrated security vulnerabilities of machine learning systems.",
      "research": [
        "对抗样本",
        "对抗机器学习",
        "鲁棒学习",
        "深度学习",
        "生成对抗网络"
      ],
      "research_en": [
        "Adversarial Examples",
        "Adversarial Machine Learning",
        "Robust Learning",
        "Deep Learning",
        "Generative Adversarial Networks"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 79、论文 158 篇、被引 245,268 次",
        "AI 2000「Security and Privacy」榜单第 27 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 79, 158 publications, 245,268 citations",
        "AI 2000 Security and Privacy ranking #27 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "模型安全",
        "学者"
      ],
      "region": "UK",
      "added": "2026-12-17"
    },
    {
      "name": "Kunal Talwar",
      "url": "http://kunaltalwar.org/",
      "section": "scholars",
      "desc": "Apple 研究科学家，差分隐私与机器学习隐私方向专家，DP-SGD 共同作者，研究差分隐私、机器学习与算法理论。",
      "desc_en": "Research Scientist at Apple working on differential privacy, machine learning and algorithms; co-author of DP-SGD.",
      "affiliation_en": "Apple",
      "role_en": "Research Scientist",
      "bio_en": "I am a Theoretical Computer Scientist, working in the areas of Differential Privacy, Machine Learning, Algorithms, and Data Structures.",
      "research": [
        "差分隐私",
        "机器学习",
        "隐私计算",
        "算法"
      ],
      "research_en": [
        "Differential Privacy",
        "Machine Learning",
        "Privacy-preserving Computation",
        "Algorithms"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 66、论文 216 篇、被引 52,852 次",
        "AI 2000「Security and Privacy」榜单第 27 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 66, 216 publications, 52,852 citations",
        "AI 2000 Security and Privacy ranking #27 (2023)"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "隐私计算",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Úlfar Erlingsson",
      "url": "https://www.aminer.cn/profile/ulfar-erlingsson/53f44cc9dabfaeecd69c65b6",
      "section": "scholars",
      "desc": "Google 杰出工程师，研究差分隐私、联邦学习与机器学习隐私，参与 PATE 等隐私保护机器学习框架。",
      "desc_en": "Distinguished Engineer at Google working on differential privacy, federated learning and machine learning privacy, including the PATE framework.",
      "affiliation_en": "Google",
      "role_en": "Distinguished Engineer",
      "bio_en": "I work on securing the software running in the cloud. In the past, I've worked on many aspects of computer security and privacy, programming-language techniques, machine learning, and systems building.",
      "research": [
        "差分隐私",
        "联邦学习",
        "机器学习",
        "隐私",
        "安全"
      ],
      "research_en": [
        "Differential Privacy",
        "Federated Learning",
        "Machine Learning",
        "Privacy",
        "Security"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 47、论文 110 篇、被引 26,009 次",
        "AI 2000「Security and Privacy」榜单第 38 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 47, 110 publications, 26,009 citations",
        "AI 2000 Security and Privacy ranking #38 (2023)"
      ],
      "tags": [
        "隐私",
        "联邦学习",
        "差分隐私",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Matt Fredrikson",
      "url": "https://www.mattfredrikson.com/",
      "section": "scholars",
      "desc": "卡内基梅隆大学计算机科学副教授，机器学习隐私与安全专家，率先提出模型反演攻击，研究对抗鲁棒性与隐私保护机器学习。",
      "desc_en": "Associate Professor of Computer Science at Carnegie Mellon University working on machine learning privacy and security, known for model inversion attacks, adversarial robustness and privacy-preserving machine learning.",
      "affiliation_en": "Computer Science Department, School of Computer Science, Carnegie Mellon University",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My research is directed at understanding fundamental security and privacy issues that lead to failures in real systems. Some of the key outstanding challenges in this area lie in figuring out why promising theoretical approaches oftentimes do not translate into effective defenses. Much of my work is concerned with developing formal analysis techniques that provide insight into the problems that might exist in a system, building countermeasures that give provable guarantees, and measuring the effectiveness of these solutions in real settings. Most of my current research focuses on issues of privacy and data confidentiality. To an even greater extent than with other security issues, our scientific understanding of this area lags far behind the need for rigorous defensive strategies. I believe that in order to reason effectively about privacy in software systems, we need ways to characterize and limit adversarial uncertainty and inference. To address this, I am pursuing several threads related to this topic.",
      "research": [
        "对抗鲁棒性",
        "模型隐私",
        "对抗样本",
        "模型可解释性",
        "隐私"
      ],
      "research_en": [
        "Adversarial Robustness",
        "Model Privacy",
        "Adversarial Examples",
        "Model Interpretability",
        "Privacy"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 41、论文 130 篇、被引 26,216 次",
        "AI 2000「Security and Privacy」榜单第 43 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 41, 130 publications, 26,216 citations",
        "AI 2000 Security and Privacy ranking #43 (2023)"
      ],
      "tags": [
        "隐私",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Suman Jana",
      "url": "https://www.cs.columbia.edu/~suman/",
      "section": "scholars",
      "desc": "哥伦比亚大学计算机科学副教授，研究机器学习安全与隐私、对抗样本与鲁棒性，以及面向软件系统的安全分析。",
      "desc_en": "Associate Professor of Computer Science at Columbia University working on machine learning security and privacy, adversarial examples and robustness, and software security analysis.",
      "affiliation_en": "Department of Computer Science, The Fu Foundation School of Engineering and Applied Science, Columbia University",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "Suman Jana works on building secure and privacy-preserving software. More specifically, he builds automated tools for finding and fixing security and privacy vulnerabilities in large real-world systems. Such tools often leverage techniques from diverse domains including machine learning, software engineering, and program analysis. His research has led to the reporting and fixing of around 250 high-impact security vulnerabilities across a wide range of popular software. His research software has been incorporated into several open-source software including Mozilla Firefox, Apache Cordova, and cURL.",
      "research": [
        "对抗样本",
        "鲁棒性",
        "深度学习",
        "安全分析",
        "大语言模型"
      ],
      "research_en": [
        "Adversarial Examples",
        "Robustness",
        "Deep Learning",
        "Security Analysis",
        "Large Language Models"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 50、论文 129 篇、被引 18,332 次",
        "AI 2000「Security and Privacy」榜单第 65 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 50, 129 publications, 18,332 citations",
        "AI 2000 Security and Privacy ranking #65 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Payman Mohassel",
      "url": "https://paymanmohassel.com/",
      "section": "scholars",
      "desc": "Meta 隐私技术团队负责人，安全多方计算与隐私计算专家，共同提出 SecureML 隐私保护机器学习训练协议，为 GenAI 构建隐私方案。",
      "desc_en": "Privacy engineering leader at Meta, expert in secure multi-party computation and privacy-preserving computation, co-author of SecureML and builder of privacy solutions for GenAI.",
      "affiliation_en": "Meta",
      "role_en": "Engineering Leadership",
      "bio_en": "I lead multiple teams of engineers and domain experts across North America and Europe who build privacy solutions that support GenAI, Monetization, Family of Apps and Reality lab products and use cases. We build and improve Meta's state-of-the-art anonymization technologies and standards for structured and unstructured data serving all its products. We also build a portfolio of privacy enhancing technology (PET) that provide strong and verifiable guarantees of privacy through advanced cryptographic solutions. We take these solutions from ideas all the way to scalable and reusable platforms and infrastructure that power data protection at scale. I have repeatedly bootstrapped multiple teams of engineers and research scientists to deliver high impact and push the industry forward, in a scalable and healthy fashion. I also have technical expertise in design, analysis and deployment of cryptographic protocols, blockchains, authentication mechanisms, and privacy enhancing technology.",
      "research": [
        "安全多方计算",
        "隐私计算",
        "隐私保护机器学习",
        "差分隐私"
      ],
      "research_en": [
        "Secure Multi-party Computation",
        "Privacy-preserving Computation",
        "Privacy-preserving Machine Learning",
        "Differential Privacy"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 31、论文 69 篇、被引 8,680 次",
        "AI 2000「Security and Privacy」榜单第 80 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 31, 69 publications, 8,680 citations",
        "AI 2000 Security and Privacy ranking #80 (2023)"
      ],
      "tags": [
        "隐私",
        "隐私计算",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Ben Y. Zhao",
      "url": "http://people.cs.uchicago.edu/~ravenben/",
      "section": "scholars",
      "desc": "芝加哥大学计算机科学教授，领导 SAND Lab，2022 年起聚焦对抗机器学习与生成式 AI 危害防护（代表工作含 Fawkes、Nightshade）。",
      "desc_en": "Professor of Computer Science at the University of Chicago leading the SAND Lab; since 2022 focused on adversarial machine learning and mitigating harms of generative AI (e.g. Fawkes, Nightshade).",
      "affiliation_en": "SAND Lab, University of Chicago;Department of Computer Science, University of Chicago",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Since 2022, I have focused on adversarial machine learning and tools to mitigate harms of generative AI models against human creatives. Today, I generally publish at CCS/Oakland/USENIX Security, with some NeurIPS, CVPR, IMC, CHI sprinkled in. Here's a wordle of paper abstracts around 2024-2026. Back when my kids were small and I had \"free time,\" I wrote about research and PhD life on Quora.",
      "research": [
        "对抗机器学习",
        "生成式 AI 安全",
        "隐私",
        "深度学习"
      ],
      "research_en": [
        "Adversarial Machine Learning",
        "Generative AI Security",
        "Privacy",
        "Deep Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 80、论文 258 篇、被引 32,705 次",
        "AI 2000「Security and Privacy」榜单第 85 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 80, 258 publications, 32,705 citations",
        "AI 2000 Security and Privacy ranking #85 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "隐私",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Xiao Wang",
      "url": "https://wangxiao1254.github.io/",
      "section": "scholars",
      "desc": "西北大学计算机科学副教授，研究安全多方计算与隐私计算，并推动其在机器学习、数据库等场景的实用化。",
      "desc_en": "Associate Professor of Computer Science at Northwestern University working on secure multi-party computation and privacy-preserving computation, with applications to machine learning and databases.",
      "affiliation_en": "Department of Computer Science, McCormick School of Engineering, Northwestern University",
      "role": "副教授",
      "role_en": "Associate Professor",
      "bio_en": "My research interests broadly cover computer security, privacy, and cryptography. Recently, I’ve been working on practical multi-party computation, zero-knowledge proof, and lattice-based cryptography, as well as their applications in machine learning, databases, formal methods, health informatics, and the legal domain. I like building real systems based on advanced cryptographic techniques and pushing their limits of practicality.",
      "research": [
        "安全多方计算",
        "隐私计算",
        "隐私",
        "零知识证明",
        "联邦学习"
      ],
      "research_en": [
        "Secure Multi-party Computation",
        "Privacy-preserving Computation",
        "Privacy",
        "Zero-knowledge Proofs",
        "Federated Learning"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 33、论文 95 篇、被引 5,350 次",
        "AI 2000「Security and Privacy」榜单第 86 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 33, 95 publications, 5,350 citations",
        "AI 2000 Security and Privacy ranking #86 (2023)"
      ],
      "tags": [
        "隐私",
        "隐私计算",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Petar Tsankov",
      "url": "https://www.aminer.cn/profile/petar-tsankov/53f46587dabfaeee22a50506",
      "section": "scholars",
      "desc": "LatticeFlow 联合创始人，研究深度学习系统的安全与隐私，结合编程语言与符号推理开展 AI 鲁棒性验证。",
      "desc_en": "Co-founder of LatticeFlow working on security and privacy of deep learning systems, combining programming languages and symbolic reasoning for AI robustness verification.",
      "affiliation_en": "LatticeFlow AI",
      "role_en": "Co-Founder",
      "bio_en": "My work centers around security and privacy of modern systems (deep learning, smart contracts, programmable networks) and combines techniques from the areas of programming languages, symbolic reasoning, and machine learning. As part of my research, I have co-developed several popular system, including AI2, VerX, Securify, ChainCode Scanner, DeGuard, DEBIN, SPIRE, SyNET, NetComplete, and others.",
      "research": [
        "鲁棒性",
        "神经网络",
        "神经网络验证",
        "安全分析"
      ],
      "research_en": [
        "Robustness",
        "Neural Networks",
        "Neural Network Verification",
        "Security Analysis"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 22、论文 51 篇、被引 5,597 次",
        "AI 2000「Security and Privacy」榜单第 88 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 22, 51 publications, 5,597 citations",
        "AI 2000 Security and Privacy ranking #88 (2023)"
      ],
      "tags": [
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "CH",
      "added": "2026-12-17"
    },
    {
      "name": "Battista Biggio",
      "url": "https://battistabiggio.github.io/",
      "section": "scholars",
      "desc": "卡利亚里大学教授，对抗机器学习先驱，系统研究逃逸攻击、投毒攻击、对抗样本与鲁棒学习。",
      "desc_en": "Professor at the University of Cagliari and a pioneer of adversarial machine learning, studying evasion attacks, poisoning attacks, adversarial examples and robust learning.",
      "affiliation_en": "Department of Electrical and Electronic Engineering, Faculty of Engineering and Architecture, University of Cagliari",
      "role": "教授",
      "role_en": "Professor",
      "bio_en": "Battista Biggio’s research over the past 15 years has addressed theoretical and methodological issues in the area of machine learning and pattern recognition, in the context of real-world applications, including spam filtering, intrusion and malware detection, and biometric recognition. He has provided pioneering contributions in the area of adversarial machine learning, demonstrating gradient-based evasion and poisoning attacks on machine-learning algorithms, and how to mitigate them, playing a leading role in the establishment and advancement of this research field.",
      "research": [
        "对抗机器学习",
        "对抗样本",
        "投毒攻击",
        "逃逸攻击",
        "鲁棒性"
      ],
      "research_en": [
        "Adversarial Machine Learning",
        "Adversarial Examples",
        "Poisoning Attacks",
        "Evasion Attacks",
        "Robustness"
      ],
      "highlights": [
        "AMiner 学术指标：h-index 52、论文 187 篇、被引 21,658 次",
        "AI 2000「Security and Privacy」榜单第 100 名（2023）"
      ],
      "highlights_en": [
        "AMiner metrics: h-index 52, 187 publications, 21,658 citations",
        "AI 2000 Security and Privacy ranking #100 (2023)"
      ],
      "tags": [
        "对抗攻防",
        "模型安全",
        "鲁棒性",
        "学者"
      ],
      "region": "IT",
      "added": "2026-12-17"
    },
    {
      "name": "Pin-Yu Chen",
      "url": "https://research.ibm.com/people/pin-yu-chen",
      "section": "scholars",
      "desc": "IBM 研究院首席研究科学家，研究可信 AI、对抗机器学习与大模型安全。",
      "desc_en": "Principal Research Scientist at IBM Research working on trustworthy AI, adversarial machine learning and foundation-model security.",
      "affiliation": "IBM 研究院",
      "affiliation_en": "IBM Research",
      "role": "首席研究科学家",
      "role_en": "Principal Research Scientist",
      "research": [
        "对抗攻击",
        "LLM 安全",
        "可信 AI"
      ],
      "research_en": [
        "Adversarial Attacks",
        "LLM Security",
        "Trustworthy AI"
      ],
      "highlights": [
        "任职于IBM 研究院，主要研究：对抗攻击、LLM 安全、可信 AI"
      ],
      "highlights_en": [
        "Affiliated with IBM Research; research areas: Adversarial Attacks, LLM Security, Trustworthy AI"
      ],
      "tags": [
        "LLM 安全",
        "对抗攻防",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Tsui-Wei Weng",
      "url": "https://lilyweng.github.io/",
      "section": "scholars",
      "desc": "加州大学圣地亚哥分校计算机科学与工程系助理教授，研究可信机器学习、对抗鲁棒性与可解释性。",
      "desc_en": "Assistant Professor in Computer Science and Engineering at UC San Diego working on trustworthy ML, adversarial robustness and interpretability.",
      "affiliation": "加州大学圣地亚哥分校计算机科学与工程系",
      "affiliation_en": "Department of Computer Science and Engineering, UC San Diego",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "对抗鲁棒性",
        "可解释性",
        "可信机器学习"
      ],
      "research_en": [
        "Adversarial Robustness",
        "Interpretability",
        "Trustworthy Machine Learning"
      ],
      "highlights": [
        "任职于加州大学圣地亚哥分校计算机科学与工程系，主要研究：对抗鲁棒性、可解释性、可信机器学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science and Engineering, UC San Diego; research areas: Adversarial Robustness, Interpretability, Trustworthy Machine Learning"
      ],
      "tags": [
        "对抗攻防",
        "可解释性",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Cho-Jui Hsieh",
      "url": "https://web.cs.ucla.edu/~chohsieh/",
      "section": "scholars",
      "desc": "加州大学洛杉矶分校计算机科学系副教授，研究大规模优化、对抗鲁棒性与可信机器学习。",
      "desc_en": "Associate Professor of Computer Science at UCLA working on large-scale optimization, adversarial robustness and trustworthy machine learning.",
      "affiliation": "加州大学洛杉矶分校计算机科学系",
      "affiliation_en": "Department of Computer Science, UCLA",
      "role": "副教授",
      "role_en": "Associate Professor",
      "research": [
        "对抗鲁棒性",
        "优化",
        "可信机器学习"
      ],
      "research_en": [
        "Adversarial Robustness",
        "Optimization",
        "Trustworthy Machine Learning"
      ],
      "highlights": [
        "任职于加州大学洛杉矶分校计算机科学系，主要研究：对抗鲁棒性、优化、可信机器学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, UCLA; research areas: Adversarial Robustness, Optimization, Trustworthy Machine Learning"
      ],
      "tags": [
        "对抗攻防",
        "模型安全",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Yang Zhang",
      "url": "https://yangzhang.dev/",
      "section": "scholars",
      "desc": "CISPA 亥姆霍兹信息安全中心教职研究员，研究 AI 安全、隐私保护与可信机器学习。",
      "desc_en": "Faculty at CISPA Helmholtz Center for Information Security working on AI security, privacy and trustworthy machine learning.",
      "affiliation": "CISPA 亥姆霍兹信息安全中心",
      "affiliation_en": "CISPA Helmholtz Center for Information Security",
      "role": "教职研究员",
      "role_en": "Faculty Researcher",
      "research": [
        "AI 安全",
        "隐私",
        "可信机器学习"
      ],
      "research_en": [
        "AI Security",
        "Privacy",
        "Trustworthy Machine Learning"
      ],
      "highlights": [
        "任职于CISPA 亥姆霍兹信息安全中心，主要研究：AI 安全、隐私、可信机器学习"
      ],
      "highlights_en": [
        "Affiliated with CISPA Helmholtz Center for Information Security; research areas: AI Security, Privacy, Trustworthy Machine Learning"
      ],
      "tags": [
        "隐私",
        "模型安全",
        "对抗攻防",
        "学者"
      ],
      "region": "DE",
      "added": "2026-12-17"
    },
    {
      "name": "Cristina Nita-Rotaru",
      "url": "https://cnitarot.github.io/",
      "section": "scholars",
      "desc": "东北大学 Khoury 计算机科学学院教授，研究网络安全、对抗机器学习与信息物理系统安全。",
      "desc_en": "Professor at Khoury College of Computer Sciences, Northeastern University, working on network security, adversarial ML and cyber-physical systems security.",
      "affiliation": "东北大学 Khoury 计算机科学学院",
      "affiliation_en": "Khoury College of Computer Sciences, Northeastern University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "网络安全",
        "对抗机器学习",
        "系统安全"
      ],
      "research_en": [
        "Network Security",
        "Adversarial Machine Learning",
        "Systems Security"
      ],
      "highlights": [
        "任职于东北大学 Khoury 计算机科学学院，主要研究：网络安全、对抗机器学习、系统安全"
      ],
      "highlights_en": [
        "Affiliated with Khoury College of Computer Sciences, Northeastern University; research areas: Network Security, Adversarial Machine Learning, Systems Security"
      ],
      "tags": [
        "系统安全",
        "网络攻防",
        "对抗攻防",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Murat Kantarcioglu",
      "url": "https://personal.utdallas.edu/~muratk/",
      "section": "scholars",
      "desc": "德州大学达拉斯分校计算机科学教授，研究隐私保护机器学习、对抗机器学习与数据安全。",
      "desc_en": "Professor of Computer Science at UT Dallas working on privacy-preserving machine learning, adversarial ML and data security.",
      "affiliation": "德州大学达拉斯分校计算机科学系",
      "affiliation_en": "Department of Computer Science, University of Texas at Dallas",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "隐私保护机器学习",
        "对抗机器学习",
        "数据安全"
      ],
      "research_en": [
        "Privacy-Preserving Machine Learning",
        "Adversarial Machine Learning",
        "Data Security"
      ],
      "highlights": [
        "任职于德州大学达拉斯分校计算机科学系，主要研究：隐私保护机器学习、对抗机器学习、数据安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, University of Texas at Dallas; research areas: Privacy-Preserving Machine Learning, Adversarial Machine Learning, Data Security"
      ],
      "tags": [
        "隐私",
        "对抗攻防",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Cynthia Dwork",
      "url": "https://seas.harvard.edu/person/cynthia-dwork",
      "section": "scholars",
      "desc": "哈佛大学约翰·保尔森工程与应用科学学院教授，差分隐私奠基人之一，研究隐私与算法公平。",
      "desc_en": "Professor at Harvard John A. Paulson School of Engineering and Applied Sciences, a foundational researcher in differential privacy, privacy and algorithmic fairness.",
      "affiliation": "哈佛大学约翰·保尔森工程与应用科学学院",
      "affiliation_en": "John A. Paulson School of Engineering and Applied Sciences, Harvard University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "差分隐私",
        "算法公平",
        "隐私"
      ],
      "research_en": [
        "Differential Privacy",
        "Algorithmic Fairness",
        "Privacy"
      ],
      "highlights": [
        "任职于哈佛大学约翰·保尔森工程与应用科学学院，主要研究：差分隐私、算法公平、隐私"
      ],
      "highlights_en": [
        "Affiliated with John A. Paulson School of Engineering and Applied Sciences, Harvard University; research areas: Differential Privacy, Algorithmic Fairness, Privacy"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Aaron Roth",
      "url": "https://www.cis.upenn.edu/~aaroth/",
      "section": "scholars",
      "desc": "宾夕法尼亚大学计算机与信息科学教授，研究差分隐私、算法公平与在线学习。",
      "desc_en": "Professor of Computer and Information Science at the University of Pennsylvania working on differential privacy, algorithmic fairness and online learning.",
      "affiliation": "宾夕法尼亚大学计算机与信息科学系",
      "affiliation_en": "Department of Computer and Information Science, University of Pennsylvania",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "差分隐私",
        "算法公平",
        "在线学习"
      ],
      "research_en": [
        "Differential Privacy",
        "Algorithmic Fairness",
        "Online Learning"
      ],
      "highlights": [
        "任职于宾夕法尼亚大学计算机与信息科学系，主要研究：差分隐私、算法公平、在线学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer and Information Science, University of Pennsylvania; research areas: Differential Privacy, Algorithmic Fairness, Online Learning"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Kamalika Chaudhuri",
      "url": "https://cseweb.ucsd.edu/~kamalika/",
      "section": "scholars",
      "desc": "加州大学圣地亚哥分校计算机科学与工程系教授，研究机器学习理论、隐私与鲁棒性。",
      "desc_en": "Professor in Computer Science and Engineering at UC San Diego working on machine learning theory, privacy and robustness.",
      "affiliation": "加州大学圣地亚哥分校计算机科学与工程系",
      "affiliation_en": "Department of Computer Science and Engineering, UC San Diego",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "机器学习理论",
        "隐私",
        "鲁棒性"
      ],
      "research_en": [
        "Machine Learning Theory",
        "Privacy",
        "Robustness"
      ],
      "highlights": [
        "任职于加州大学圣地亚哥分校计算机科学与工程系，主要研究：机器学习理论、隐私、鲁棒性"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science and Engineering, UC San Diego; research areas: Machine Learning Theory, Privacy, Robustness"
      ],
      "tags": [
        "隐私",
        "鲁棒性",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Michael Kearns",
      "url": "https://www.cis.upenn.edu/~mkearns/",
      "section": "scholars",
      "desc": "宾夕法尼亚大学计算机与信息科学教授，研究算法公平、差分隐私与机器学习。",
      "desc_en": "Professor of Computer and Information Science at the University of Pennsylvania working on algorithmic fairness, differential privacy and machine learning.",
      "affiliation": "宾夕法尼亚大学计算机与信息科学系",
      "affiliation_en": "Department of Computer and Information Science, University of Pennsylvania",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "算法公平",
        "差分隐私",
        "机器学习"
      ],
      "research_en": [
        "Algorithmic Fairness",
        "Differential Privacy",
        "Machine Learning"
      ],
      "highlights": [
        "任职于宾夕法尼亚大学计算机与信息科学系，主要研究：算法公平、差分隐私、机器学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer and Information Science, University of Pennsylvania; research areas: Algorithmic Fairness, Differential Privacy, Machine Learning"
      ],
      "tags": [
        "隐私",
        "差分隐私",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Latanya Sweeney",
      "url": "https://latanyasweeney.org/",
      "section": "scholars",
      "desc": "哈佛大学教授，研究数据隐私、隐私保护技术与算法公平，提出 k-匿名等隐私模型。",
      "desc_en": "Professor at Harvard University working on data privacy, privacy-enhancing technologies and algorithmic fairness, known for k-anonymity and related privacy models.",
      "affiliation": "哈佛大学",
      "affiliation_en": "Harvard University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "数据隐私",
        "隐私保护技术",
        "算法公平"
      ],
      "research_en": [
        "Data Privacy",
        "Privacy-Enhancing Technologies",
        "Algorithmic Fairness"
      ],
      "highlights": [
        "任职于哈佛大学，主要研究：数据隐私、隐私保护技术、算法公平"
      ],
      "highlights_en": [
        "Affiliated with Harvard University; research areas: Data Privacy, Privacy-Enhancing Technologies, Algorithmic Fairness"
      ],
      "tags": [
        "隐私",
        "数据安全",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Stuart Russell",
      "url": "https://people.eecs.berkeley.edu/~russell/",
      "section": "scholars",
      "desc": "加州大学伯克利分校电子工程与计算机科学教授，研究 AI 安全、概率推理与人工智能基础。",
      "desc_en": "Professor of EECS at UC Berkeley working on AI safety, probabilistic reasoning and the foundations of artificial intelligence.",
      "affiliation": "加州大学伯克利分校电子工程与计算机科学系",
      "affiliation_en": "Department of Electrical Engineering and Computer Sciences, UC Berkeley",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "AI 安全",
        "概率推理",
        "人工智能基础"
      ],
      "research_en": [
        "AI Safety",
        "Probabilistic Reasoning",
        "Foundations of AI"
      ],
      "highlights": [
        "任职于加州大学伯克利分校电子工程与计算机科学系，主要研究：AI 安全、概率推理、人工智能基础"
      ],
      "highlights_en": [
        "Affiliated with Department of Electrical Engineering and Computer Sciences, UC Berkeley; research areas: AI Safety, Probabilistic Reasoning, Foundations of AI"
      ],
      "tags": [
        "AI 安全",
        "安全对齐",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Anca Dragan",
      "url": "https://people.eecs.berkeley.edu/~anca/",
      "section": "scholars",
      "desc": "加州大学伯克利分校电子工程与计算机科学系副教授，研究 AI 安全、奖励学习与人机交互。",
      "desc_en": "Associate Professor of EECS at UC Berkeley working on AI safety, reward learning and human-robot interaction.",
      "affiliation": "加州大学伯克利分校电子工程与计算机科学系",
      "affiliation_en": "Department of Electrical Engineering and Computer Sciences, UC Berkeley",
      "role": "副教授",
      "role_en": "Associate Professor",
      "research": [
        "AI 安全",
        "奖励学习",
        "人机交互"
      ],
      "research_en": [
        "AI Safety",
        "Reward Learning",
        "Human-Robot Interaction"
      ],
      "highlights": [
        "任职于加州大学伯克利分校电子工程与计算机科学系，主要研究：AI 安全、奖励学习、人机交互"
      ],
      "highlights_en": [
        "Affiliated with Department of Electrical Engineering and Computer Sciences, UC Berkeley; research areas: AI Safety, Reward Learning, Human-Robot Interaction"
      ],
      "tags": [
        "AI 安全",
        "安全对齐",
        "智能体安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Chris Olah",
      "url": "https://colah.github.io/",
      "section": "scholars",
      "desc": "Anthropic 联合创始人，研究神经网络可解释性与机制可解释性。",
      "desc_en": "Co-founder of Anthropic working on neural network interpretability and mechanistic interpretability.",
      "affiliation": "Anthropic",
      "affiliation_en": "Anthropic",
      "role": "联合创始人",
      "role_en": "Co-founder",
      "research": [
        "可解释性",
        "神经网络",
        "机制可解释性"
      ],
      "research_en": [
        "Interpretability",
        "Neural Networks",
        "Mechanistic Interpretability"
      ],
      "highlights": [
        "任职于Anthropic，主要研究：可解释性、神经网络、机制可解释性"
      ],
      "highlights_en": [
        "Affiliated with Anthropic; research areas: Interpretability, Neural Networks, Mechanistic Interpretability"
      ],
      "tags": [
        "可解释性",
        "安全对齐",
        "AI 安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Neel Nanda",
      "url": "https://www.neelnanda.io/",
      "section": "scholars",
      "desc": "Google DeepMind 研究科学家，研究机制可解释性与 AI 安全，推动开源可解释性工具。",
      "desc_en": "Research Scientist at Google DeepMind working on mechanistic interpretability and AI safety, and a contributor to open interpretability tooling.",
      "affiliation": "Google DeepMind",
      "affiliation_en": "Google DeepMind",
      "role": "研究科学家",
      "role_en": "Research Scientist",
      "research": [
        "机制可解释性",
        "AI 安全",
        "神经网络"
      ],
      "research_en": [
        "Mechanistic Interpretability",
        "AI Safety",
        "Neural Networks"
      ],
      "highlights": [
        "任职于Google DeepMind，主要研究：机制可解释性、AI 安全、神经网络"
      ],
      "highlights_en": [
        "Affiliated with Google DeepMind; research areas: Mechanistic Interpretability, AI Safety, Neural Networks"
      ],
      "tags": [
        "可解释性",
        "AI 安全",
        "安全对齐",
        "学者"
      ],
      "region": "UK",
      "added": "2026-12-17"
    },
    {
      "name": "Yoshua Bengio",
      "url": "https://yoshuabengio.org/en",
      "section": "scholars",
      "desc": "蒙特利尔大学教授、Mila 联合创始人，深度学习先驱，研究 AI 安全与负责任 AI。",
      "desc_en": "Professor at Université de Montréal and co-founder of Mila, a deep learning pioneer working on AI safety and responsible AI.",
      "affiliation": "蒙特利尔大学 / Mila",
      "affiliation_en": "Université de Montréal / Mila",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "深度学习",
        "AI 安全",
        "负责任 AI"
      ],
      "research_en": [
        "Deep Learning",
        "AI Safety",
        "Responsible AI"
      ],
      "highlights": [
        "任职于蒙特利尔大学 / Mila，主要研究：深度学习、AI 安全、负责任 AI"
      ],
      "highlights_en": [
        "Affiliated with Université de Montréal / Mila; research areas: Deep Learning, AI Safety, Responsible AI"
      ],
      "tags": [
        "AI 安全",
        "安全对齐",
        "AI 治理",
        "学者"
      ],
      "region": "CA",
      "added": "2026-12-17"
    },
    {
      "name": "Geoffrey Hinton",
      "url": "https://www.cs.toronto.edu/~hinton/",
      "section": "scholars",
      "desc": "多伦多大学计算机科学荣誉教授，深度学习先驱，长期关注 AI 安全与风险。",
      "desc_en": "University Professor Emeritus of Computer Science at the University of Toronto, a deep learning pioneer who has spoken extensively on AI safety and risk.",
      "affiliation": "多伦多大学计算机科学系",
      "affiliation_en": "Department of Computer Science, University of Toronto",
      "role": "荣誉教授",
      "role_en": "University Professor Emeritus",
      "research": [
        "深度学习",
        "神经网络",
        "AI 安全"
      ],
      "research_en": [
        "Deep Learning",
        "Neural Networks",
        "AI Safety"
      ],
      "highlights": [
        "任职于多伦多大学计算机科学系，主要研究：深度学习、神经网络、AI 安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, University of Toronto; research areas: Deep Learning, Neural Networks, AI Safety"
      ],
      "tags": [
        "AI 安全",
        "AI 治理",
        "安全对齐",
        "学者"
      ],
      "region": "CA",
      "added": "2026-12-17"
    },
    {
      "name": "Dylan Hadfield-Menell",
      "url": "https://people.csail.mit.edu/dhm/",
      "section": "scholars",
      "desc": "麻省理工学院电子工程与计算机科学系助理教授，研究 AI 对齐、安全与多智能体系统。",
      "desc_en": "Assistant Professor of EECS at MIT working on AI alignment, safety and multi-agent systems.",
      "affiliation": "麻省理工学院电子工程与计算机科学系",
      "affiliation_en": "Department of Electrical Engineering and Computer Science, MIT",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "AI 对齐",
        "AI 安全",
        "多智能体系统"
      ],
      "research_en": [
        "AI Alignment",
        "AI Safety",
        "Multi-Agent Systems"
      ],
      "highlights": [
        "任职于麻省理工学院电子工程与计算机科学系，主要研究：AI 对齐、AI 安全、多智能体系统"
      ],
      "highlights_en": [
        "Affiliated with Department of Electrical Engineering and Computer Science, MIT; research areas: AI Alignment, AI Safety, Multi-Agent Systems"
      ],
      "tags": [
        "安全对齐",
        "AI 安全",
        "智能体安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Hadi Salman",
      "url": "https://hadisalman.com/",
      "section": "scholars",
      "desc": "Anthropic 研究科学家，研究对抗鲁棒性、模型安全与大模型攻防。",
      "desc_en": "Research Scientist at Anthropic working on adversarial robustness, model security and LLM attacks and defenses.",
      "affiliation": "Anthropic",
      "affiliation_en": "Anthropic",
      "role": "研究科学家",
      "role_en": "Research Scientist",
      "research": [
        "对抗鲁棒性",
        "模型安全",
        "LLM 安全"
      ],
      "research_en": [
        "Adversarial Robustness",
        "Model Security",
        "LLM Security"
      ],
      "highlights": [
        "任职于Anthropic，主要研究：对抗鲁棒性、模型安全、LLM 安全"
      ],
      "highlights_en": [
        "Affiliated with Anthropic; research areas: Adversarial Robustness, Model Security, LLM Security"
      ],
      "tags": [
        "对抗攻防",
        "模型安全",
        "鲁棒性",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Matthew Jagielski",
      "url": "https://jagielski.github.io/",
      "section": "scholars",
      "desc": "研究科学家，研究机器学习隐私、后门攻击与模型安全。",
      "desc_en": "Research scientist working on machine learning privacy, backdoor attacks and model security.",
      "affiliation": "Google DeepMind",
      "affiliation_en": "Google DeepMind",
      "role": "研究科学家",
      "role_en": "Research Scientist",
      "research": [
        "机器学习隐私",
        "后门攻击",
        "模型安全"
      ],
      "research_en": [
        "ML Privacy",
        "Backdoor Attacks",
        "Model Security"
      ],
      "highlights": [
        "任职于Google DeepMind，主要研究：机器学习隐私、后门攻击、模型安全"
      ],
      "highlights_en": [
        "Affiliated with Google DeepMind; research areas: ML Privacy, Backdoor Attacks, Model Security"
      ],
      "tags": [
        "隐私",
        "后门",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Dan Boneh",
      "url": "https://crypto.stanford.edu/~dabo/",
      "section": "scholars",
      "desc": "斯坦福大学计算机科学教授，研究密码学、计算机安全与区块链安全。",
      "desc_en": "Professor of Computer Science at Stanford University working on cryptography, computer security and blockchain security.",
      "affiliation": "斯坦福大学计算机科学系",
      "affiliation_en": "Department of Computer Science, Stanford University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "密码学",
        "计算机安全",
        "区块链安全"
      ],
      "research_en": [
        "Cryptography",
        "Computer Security",
        "Blockchain Security"
      ],
      "highlights": [
        "任职于斯坦福大学计算机科学系，主要研究：密码学、计算机安全、区块链安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, Stanford University; research areas: Cryptography, Computer Security, Blockchain Security"
      ],
      "tags": [
        "密码学",
        "系统安全",
        "隐私",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Zakir Durumeric",
      "url": "https://zakird.com/",
      "section": "scholars",
      "desc": "斯坦福大学计算机科学助理教授，研究互联网测量、网络安全与 AI 安全。",
      "desc_en": "Assistant Professor of Computer Science at Stanford University working on internet measurement, security and AI security.",
      "affiliation": "斯坦福大学计算机科学系",
      "affiliation_en": "Department of Computer Science, Stanford University",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "互联网测量",
        "网络安全",
        "AI 安全"
      ],
      "research_en": [
        "Internet Measurement",
        "Network Security",
        "AI Security"
      ],
      "highlights": [
        "任职于斯坦福大学计算机科学系，主要研究：互联网测量、网络安全、AI 安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, Stanford University; research areas: Internet Measurement, Network Security, AI Security"
      ],
      "tags": [
        "网络攻防",
        "系统安全",
        "AI 安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Alina Oprea",
      "url": "https://www.ccs.neu.edu/home/alina/",
      "section": "scholars",
      "desc": "东北大学 Khoury 计算机科学学院副教授，研究机器学习安全、对抗机器学习与隐私。",
      "desc_en": "Associate Professor at Khoury College of Computer Sciences, Northeastern University, working on ML security, adversarial ML and privacy.",
      "affiliation": "东北大学 Khoury 计算机科学学院",
      "affiliation_en": "Khoury College of Computer Sciences, Northeastern University",
      "role": "副教授",
      "role_en": "Associate Professor",
      "research": [
        "机器学习安全",
        "对抗机器学习",
        "隐私"
      ],
      "research_en": [
        "ML Security",
        "Adversarial Machine Learning",
        "Privacy"
      ],
      "highlights": [
        "任职于东北大学 Khoury 计算机科学学院，主要研究：机器学习安全、对抗机器学习、隐私"
      ],
      "highlights_en": [
        "Affiliated with Khoury College of Computer Sciences, Northeastern University; research areas: ML Security, Adversarial Machine Learning, Privacy"
      ],
      "tags": [
        "模型安全",
        "对抗攻防",
        "隐私",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Engin Kirda",
      "url": "https://www.ccs.neu.edu/home/ek/",
      "section": "scholars",
      "desc": "东北大学 Khoury 计算机科学学院教授，研究系统安全、恶意软件分析与 LLM 安全。",
      "desc_en": "Professor at Khoury College of Computer Sciences, Northeastern University, working on systems security, malware analysis and LLM security.",
      "affiliation": "东北大学 Khoury 计算机科学学院",
      "affiliation_en": "Khoury College of Computer Sciences, Northeastern University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "系统安全",
        "恶意软件分析",
        "LLM 安全"
      ],
      "research_en": [
        "Systems Security",
        "Malware Analysis",
        "LLM Security"
      ],
      "highlights": [
        "任职于东北大学 Khoury 计算机科学学院，主要研究：系统安全、恶意软件分析、LLM 安全"
      ],
      "highlights_en": [
        "Affiliated with Khoury College of Computer Sciences, Northeastern University; research areas: Systems Security, Malware Analysis, LLM Security"
      ],
      "tags": [
        "系统安全",
        "威胁分析",
        "LLM 安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Davide Balzarotti",
      "url": "https://www.eurecom.fr/en/people/balzarotti-davide",
      "section": "scholars",
      "desc": "EURECOM 教授，研究系统安全、二进制分析、恶意软件与自动化漏洞分析。",
      "desc_en": "Professor at EURECOM working on systems security, binary analysis, malware and automated vulnerability analysis.",
      "affiliation": "EURECOM",
      "affiliation_en": "EURECOM",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "系统安全",
        "二进制分析",
        "恶意软件"
      ],
      "research_en": [
        "Systems Security",
        "Binary Analysis",
        "Malware"
      ],
      "highlights": [
        "任职于EURECOM，主要研究：系统安全、二进制分析、恶意软件"
      ],
      "highlights_en": [
        "Affiliated with EURECOM; research areas: Systems Security, Binary Analysis, Malware"
      ],
      "tags": [
        "系统安全",
        "逆向工程",
        "漏洞",
        "学者"
      ],
      "region": "FR",
      "added": "2026-12-17"
    },
    {
      "name": "Wenke Lee",
      "url": "https://wenke.gtisc.gatech.edu/",
      "section": "scholars",
      "desc": "佐治亚理工学院计算机科学教授，研究系统与网络安全、恶意软件分析和 AI 安全。",
      "desc_en": "Professor of Computer Science at Georgia Tech working on systems and network security, malware analysis and AI security.",
      "affiliation": "佐治亚理工学院计算机科学学院",
      "affiliation_en": "College of Computing, Georgia Institute of Technology",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "系统安全",
        "网络安全",
        "AI 安全"
      ],
      "research_en": [
        "Systems Security",
        "Network Security",
        "AI Security"
      ],
      "highlights": [
        "任职于佐治亚理工学院计算机科学学院，主要研究：系统安全、网络安全、AI 安全"
      ],
      "highlights_en": [
        "Affiliated with College of Computing, Georgia Institute of Technology; research areas: Systems Security, Network Security, AI Security"
      ],
      "tags": [
        "系统安全",
        "网络攻防",
        "威胁分析",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Duen Horng Chau",
      "url": "https://poloclub.github.io/polochau/",
      "section": "scholars",
      "desc": "佐治亚理工学院计算学院教授，研究面向安全的机器学习、可视化分析与可解释 AI。",
      "desc_en": "Professor in the College of Computing at Georgia Tech working on machine learning for security, visual analytics and explainable AI.",
      "affiliation": "佐治亚理工学院计算学院",
      "affiliation_en": "College of Computing, Georgia Institute of Technology",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "安全机器学习",
        "可视化分析",
        "可解释 AI"
      ],
      "research_en": [
        "ML for Security",
        "Visual Analytics",
        "Explainable AI"
      ],
      "highlights": [
        "任职于佐治亚理工学院计算学院，主要研究：安全机器学习、可视化分析、可解释 AI"
      ],
      "highlights_en": [
        "Affiliated with College of Computing, Georgia Institute of Technology; research areas: ML for Security, Visual Analytics, Explainable AI"
      ],
      "tags": [
        "模型安全",
        "可解释性",
        "威胁分析",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Giovanni Vigna",
      "url": "https://sites.cs.ucsb.edu/~vigna/",
      "section": "scholars",
      "desc": "加州大学圣塔芭芭拉分校计算机科学教授，研究网络安全、恶意软件分析与自主安全智能体。",
      "desc_en": "Professor of Computer Science at UC Santa Barbara working on cybersecurity, malware analysis and autonomous security agents.",
      "affiliation": "加州大学圣塔芭芭拉分校计算机科学系",
      "affiliation_en": "Department of Computer Science, UC Santa Barbara",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "网络安全",
        "恶意软件分析",
        "自主安全"
      ],
      "research_en": [
        "Cybersecurity",
        "Malware Analysis",
        "Autonomous Security"
      ],
      "highlights": [
        "任职于加州大学圣塔芭芭拉分校计算机科学系，主要研究：网络安全、恶意软件分析、自主安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, UC Santa Barbara; research areas: Cybersecurity, Malware Analysis, Autonomous Security"
      ],
      "tags": [
        "网络攻防",
        "威胁分析",
        "智能体安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Christopher Kruegel",
      "url": "https://sites.cs.ucsb.edu/~chris/",
      "section": "scholars",
      "desc": "加州大学圣塔芭芭拉分校计算机科学教授，研究软件安全、恶意软件与程序分析。",
      "desc_en": "Professor of Computer Science at UC Santa Barbara working on software security, malware and program analysis.",
      "affiliation": "加州大学圣塔芭芭拉分校计算机科学系",
      "affiliation_en": "Department of Computer Science, UC Santa Barbara",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "软件安全",
        "恶意软件",
        "程序分析"
      ],
      "research_en": [
        "Software Security",
        "Malware",
        "Program Analysis"
      ],
      "highlights": [
        "任职于加州大学圣塔芭芭拉分校计算机科学系，主要研究：软件安全、恶意软件、程序分析"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, UC Santa Barbara; research areas: Software Security, Malware, Program Analysis"
      ],
      "tags": [
        "系统安全",
        "漏洞",
        "逆向工程",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "David Brumley",
      "url": "https://users.ece.cmu.edu/~dbrumley/",
      "section": "scholars",
      "desc": "卡内基梅隆大学电子与计算机工程教授，研究二进制分析、形式化方法与自动化安全。",
      "desc_en": "Professor of Electrical and Computer Engineering at Carnegie Mellon University working on binary analysis, formal methods and automated security.",
      "affiliation": "卡内基梅隆大学电子与计算机工程系",
      "affiliation_en": "Department of Electrical and Computer Engineering, Carnegie Mellon University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "二进制分析",
        "形式化方法",
        "自动化安全"
      ],
      "research_en": [
        "Binary Analysis",
        "Formal Methods",
        "Automated Security"
      ],
      "highlights": [
        "任职于卡内基梅隆大学电子与计算机工程系，主要研究：二进制分析、形式化方法、自动化安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Electrical and Computer Engineering, Carnegie Mellon University; research areas: Binary Analysis, Formal Methods, Automated Security"
      ],
      "tags": [
        "系统安全",
        "漏洞",
        "逆向工程",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Cong Wang",
      "url": "https://www.cityu.edu.hk/stfprofile/congwang.htm",
      "section": "scholars",
      "desc": "香港城市大学计算机科学教授，研究云安全、数据隐私与 AI 安全。",
      "desc_en": "Professor of Computer Science at City University of Hong Kong working on cloud security, data privacy and AI security.",
      "affiliation": "香港城市大学计算机科学系",
      "affiliation_en": "Department of Computer Science, City University of Hong Kong",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "云安全",
        "数据隐私",
        "AI 安全"
      ],
      "research_en": [
        "Cloud Security",
        "Data Privacy",
        "AI Security"
      ],
      "highlights": [
        "任职于香港城市大学计算机科学系，主要研究：云安全、数据隐私、AI 安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, City University of Hong Kong; research areas: Cloud Security, Data Privacy, AI Security"
      ],
      "tags": [
        "隐私",
        "云安全",
        "数据安全",
        "学者"
      ],
      "region": "HK",
      "added": "2026-12-17"
    },
    {
      "name": "Xiapu Luo",
      "url": "https://www4.comp.polyu.edu.hk/~csxluo/",
      "section": "scholars",
      "desc": "香港理工大学计算机系教授，研究移动安全、程序分析、区块链与 AI 安全。",
      "desc_en": "Professor in the Department of Computing at Hong Kong Polytechnic University working on mobile security, program analysis, blockchain and AI security.",
      "affiliation": "香港理工大学计算机系",
      "affiliation_en": "Department of Computing, Hong Kong Polytechnic University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "移动安全",
        "程序分析",
        "AI 安全"
      ],
      "research_en": [
        "Mobile Security",
        "Program Analysis",
        "AI Security"
      ],
      "highlights": [
        "任职于香港理工大学计算机系，主要研究：移动安全、程序分析、AI 安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computing, Hong Kong Polytechnic University; research areas: Mobile Security, Program Analysis, AI Security"
      ],
      "tags": [
        "系统安全",
        "漏洞",
        "隐私",
        "学者"
      ],
      "region": "HK",
      "added": "2026-12-17"
    },
    {
      "name": "Yinzhi Cao",
      "url": "https://yinzhicao.org/",
      "section": "scholars",
      "desc": "约翰斯·霍普金斯大学计算机科学助理教授，研究 Web 安全、程序分析与机器学习安全。",
      "desc_en": "Assistant Professor of Computer Science at Johns Hopkins University working on web security, program analysis and machine learning security.",
      "affiliation": "约翰斯·霍普金斯大学计算机科学系",
      "affiliation_en": "Department of Computer Science, Johns Hopkins University",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "Web 安全",
        "程序分析",
        "机器学习安全"
      ],
      "research_en": [
        "Web Security",
        "Program Analysis",
        "ML Security"
      ],
      "highlights": [
        "任职于约翰斯·霍普金斯大学计算机科学系，主要研究：Web 安全、程序分析、机器学习安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, Johns Hopkins University; research areas: Web Security, Program Analysis, ML Security"
      ],
      "tags": [
        "系统安全",
        "漏洞",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Shiqing Ma",
      "url": "https://people.cs.umass.edu/~shiqingma/",
      "section": "scholars",
      "desc": "马萨诸塞大学阿默斯特分校信息与计算机科学学院助理教授，研究软件安全、机器学习安全与程序分析。",
      "desc_en": "Assistant Professor at the Manning College of Information and Computer Sciences, UMass Amherst, working on software security, ML security and program analysis.",
      "affiliation": "马萨诸塞大学阿默斯特分校信息与计算机科学学院",
      "affiliation_en": "Manning College of Information and Computer Sciences, UMass Amherst",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "软件安全",
        "机器学习安全",
        "程序分析"
      ],
      "research_en": [
        "Software Security",
        "ML Security",
        "Program Analysis"
      ],
      "highlights": [
        "任职于马萨诸塞大学阿默斯特分校信息与计算机科学学院，主要研究：软件安全、机器学习安全、程序分析"
      ],
      "highlights_en": [
        "Affiliated with Manning College of Information and Computer Sciences, UMass Amherst; research areas: Software Security, ML Security, Program Analysis"
      ],
      "tags": [
        "系统安全",
        "漏洞",
        "模型安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Aleksandra Korolova",
      "url": "https://korolova.net/",
      "section": "scholars",
      "desc": "普林斯顿大学计算机科学助理教授，研究隐私、算法公平与机器学习。",
      "desc_en": "Assistant Professor of Computer Science at Princeton University working on privacy, algorithmic fairness and machine learning.",
      "affiliation": "普林斯顿大学计算机科学系",
      "affiliation_en": "Department of Computer Science, Princeton University",
      "role": "助理教授",
      "role_en": "Assistant Professor",
      "research": [
        "隐私",
        "算法公平",
        "机器学习"
      ],
      "research_en": [
        "Privacy",
        "Algorithmic Fairness",
        "Machine Learning"
      ],
      "highlights": [
        "任职于普林斯顿大学计算机科学系，主要研究：隐私、算法公平、机器学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, Princeton University; research areas: Privacy, Algorithmic Fairness, Machine Learning"
      ],
      "tags": [
        "隐私",
        "AI 治理",
        "数据安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Roxana Geambasu",
      "url": "https://www.cs.columbia.edu/~roxana/",
      "section": "scholars",
      "desc": "哥伦比亚大学计算机科学副教授，研究隐私、系统与机器学习。",
      "desc_en": "Associate Professor of Computer Science at Columbia University working on privacy, systems and machine learning.",
      "affiliation": "哥伦比亚大学计算机科学系",
      "affiliation_en": "Department of Computer Science, Columbia University",
      "role": "副教授",
      "role_en": "Associate Professor",
      "research": [
        "隐私",
        "系统",
        "机器学习"
      ],
      "research_en": [
        "Privacy",
        "Systems",
        "Machine Learning"
      ],
      "highlights": [
        "任职于哥伦比亚大学计算机科学系，主要研究：隐私、系统、机器学习"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, Columbia University; research areas: Privacy, Systems, Machine Learning"
      ],
      "tags": [
        "隐私",
        "数据安全",
        "系统安全",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Lorrie Faith Cranor",
      "url": "https://lorrie.cranor.org/",
      "section": "scholars",
      "desc": "卡内基梅隆大学计算机科学与公共政策教授，研究可用安全、隐私与在线安全。",
      "desc_en": "Professor of Computer Science and Public Policy at Carnegie Mellon University working on usable security, privacy and online safety.",
      "affiliation": "卡内基梅隆大学",
      "affiliation_en": "Carnegie Mellon University",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "可用安全",
        "隐私",
        "在线安全"
      ],
      "research_en": [
        "Usable Security",
        "Privacy",
        "Online Safety"
      ],
      "highlights": [
        "任职于卡内基梅隆大学，主要研究：可用安全、隐私、在线安全"
      ],
      "highlights_en": [
        "Affiliated with Carnegie Mellon University; research areas: Usable Security, Privacy, Online Safety"
      ],
      "tags": [
        "隐私",
        "系统安全",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Blase Ur",
      "url": "https://www.blaseur.com/",
      "section": "scholars",
      "desc": "芝加哥大学计算机科学副教授，研究隐私、安全与可用安全。",
      "desc_en": "Associate Professor of Computer Science at the University of Chicago working on privacy, security and usable security.",
      "affiliation": "芝加哥大学计算机科学系",
      "affiliation_en": "Department of Computer Science, University of Chicago",
      "role": "副教授",
      "role_en": "Associate Professor",
      "research": [
        "隐私",
        "安全",
        "可用安全"
      ],
      "research_en": [
        "Privacy",
        "Security",
        "Usable Security"
      ],
      "highlights": [
        "任职于芝加哥大学计算机科学系，主要研究：隐私、安全、可用安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, University of Chicago; research areas: Privacy, Security, Usable Security"
      ],
      "tags": [
        "隐私",
        "系统安全",
        "AI 治理",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "Xifeng Yan",
      "url": "https://sites.cs.ucsb.edu/~xyan/",
      "section": "scholars",
      "desc": "加州大学圣塔芭芭拉分校计算机科学教授，研究数据挖掘、图学习与 LLM 安全。",
      "desc_en": "Professor of Computer Science at UC Santa Barbara working on data mining, graph learning and LLM security.",
      "affiliation": "加州大学圣塔芭芭拉分校计算机科学系",
      "affiliation_en": "Department of Computer Science, UC Santa Barbara",
      "role": "教授",
      "role_en": "Professor",
      "research": [
        "数据挖掘",
        "图学习",
        "LLM 安全"
      ],
      "research_en": [
        "Data Mining",
        "Graph Learning",
        "LLM Security"
      ],
      "highlights": [
        "任职于加州大学圣塔芭芭拉分校计算机科学系，主要研究：数据挖掘、图学习、LLM 安全"
      ],
      "highlights_en": [
        "Affiliated with Department of Computer Science, UC Santa Barbara; research areas: Data Mining, Graph Learning, LLM Security"
      ],
      "tags": [
        "LLM 安全",
        "模型安全",
        "威胁分析",
        "学者"
      ],
      "region": "US",
      "added": "2026-12-17"
    },
    {
      "name": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "url": "https://www.computer.org/csdl/journal/tq",
      "section": "journals",
      "desc": "IEEE Computer Society 旗下的可靠与安全计算汇刊，覆盖系统可靠性、安全与隐私保护，是系统安全方向的重要期刊。",
      "desc_en": "IEEE Computer Society's transactions on dependable and secure computing, covering system dependability, security and privacy.",
      "venue": {
        "id": "5ea190eeedb6e7d53c00a2b4",
        "name": "IEEE Transactions on Dependable and Secure Computing",
        "name_en": "IEEE Transactions on Dependable and Secure Computing",
        "type": 0,
        "type_label": "journal",
        "issn": "1545-5971",
        "eissn": "1941-0018",
        "jif": 6.8,
        "publisher": "IEEE COMPUTER SOC",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ],
        "cas": [
          {
            "category": "计算机科学",
            "quartile": "2区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING 计算机：软件工程",
            "quartile": "1区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "2区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE 计算机：硬件",
            "quartile": "1区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, HARDWARE & ARCHITECTURE",
            "quartile": "Q1",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q1",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING",
            "quartile": "Q1",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Computer Science (miscellaneous)",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Electrical and Electronic Engineering",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science, Hardware & Architecture",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Software Engineering",
            "year": 2023,
            "source": 1
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IEEE Transactions on Information Forensics and Security (TIFS)",
      "url": "https://www.computer.org/csdl/journal/tf",
      "section": "journals",
      "desc": "IEEE 的信息取证与安全汇刊，覆盖数字取证、隐私保护、生物识别与对抗攻击等方向。",
      "desc_en": "IEEE's transactions on information forensics and security, covering digital forensics, privacy, biometrics and adversarial attacks.",
      "venue": {
        "id": "5ea59ef7edb6e7d53c040a3e",
        "name": "IEEE Transactions on Information Forensics and Security",
        "name_en": "IEEE Transactions on Information Forensics and Security",
        "type": 0,
        "type_label": "journal",
        "issn": "1556-6013",
        "eissn": "1556-6021",
        "jif": 8.7,
        "publisher": "IEEE-INST ELECTRICAL ELECTRONICS ENGINEERS INC",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ],
        "cas": [
          {
            "category": "ENGINEERING, ELECTRICAL & ELECTRONIC 工程：电子与电气",
            "quartile": "1区",
            "year": 2025
          },
          {
            "category": "计算机科学",
            "quartile": "1区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS 计算机：理论方法",
            "quartile": "1区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "ENGINEERING, ELECTRICAL & ELECTRONIC-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS",
            "quartile": "Q1",
            "year": 2025
          },
          {
            "category": "ENGINEERING, ELECTRICAL & ELECTRONIC",
            "quartile": "Q1",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Safety, Risk, Reliability and Quality",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science, Theory & Methods",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Engineering, Electrical & Electronic",
            "year": 2023,
            "source": 1
          }
        ]
      },
      "tags": [
        "期刊",
        "隐私",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IEEE Security & Privacy",
      "url": "https://www.computer.org/csdl/magazine/sp",
      "section": "journals",
      "desc": "IEEE Computer Society 的安全与隐私杂志，兼顾研究前沿与工程实践，覆盖系统安全、隐私与应用安全。",
      "desc_en": "IEEE Computer Society's security and privacy magazine, bridging research and practice across systems security, privacy and applied security.",
      "venue": {
        "id": "5ea198d6edb6e7d53c00ab29",
        "name": "IEEE Security & Privacy",
        "name_en": "IEEE Security & Privacy",
        "type": 0,
        "type_label": "journal",
        "issn": "1540-7993",
        "eissn": "1558-4046",
        "jif": 2.9,
        "publisher": "IEEE COMPUTER SOC",
        "cas": [
          {
            "category": "计算机科学",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING 计算机：软件工程",
            "quartile": "4区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-SCIE",
            "quartile": "Q3",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING-SCIE",
            "quartile": "Q3",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q3",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING",
            "quartile": "Q2",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Software Engineering",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Law",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Electrical and Electronic Engineering",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全",
        "隐私"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ACM Transactions on Privacy and Security (TOPS)",
      "url": "https://dl.acm.org/journal/tops",
      "section": "journals",
      "desc": "ACM 的隐私与安全汇刊，覆盖隐私保护、系统安全、应用密码学与安全分析。",
      "desc_en": "ACM's transactions on privacy and security, covering privacy protection, systems security, applied cryptography and security analysis.",
      "venue": {
        "id": "5ea840e1edb6e7d53c05296a",
        "name": "ACM Transactions on Privacy and Security",
        "name_en": "ACM Transactions on Privacy and Security",
        "type": 0,
        "type_label": "journal",
        "issn": "2471-2566",
        "eissn": "2471-2574",
        "jif": 4,
        "publisher": "ASSOC COMPUTING MACHINERY",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "B",
            "year": 2019
          }
        ],
        "cas": [
          {
            "category": "计算机科学",
            "quartile": "3区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "3区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q2",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Safety, Risk, Reliability and Quality",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science (miscellaneous)",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          }
        ]
      },
      "tags": [
        "期刊",
        "隐私",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Digital Threats: Research and Practice (DTRAP)",
      "url": "https://dl.acm.org/journal/dtrap",
      "section": "journals",
      "desc": "ACM 的数字威胁研究与实践期刊，关注网络威胁、防御技术与真实安全实践。",
      "desc_en": "ACM's journal on digital threats, focusing on cyber threats, defenses and real-world security practice.",
      "venue": {
        "id": "6201219b01caee5aa0b1f8a1",
        "name": "Digital Threats: Research and Practice",
        "name_en": "Digital Threats: Research and Practice",
        "type": 0,
        "type_label": "journal",
        "issn": "2692-1626",
        "eissn": "2576-5337",
        "jif": 3.1,
        "publisher": "ASSOC COMPUTING MACHINERY",
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-ESCI",
            "quartile": "Q3",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q3",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Safety Research",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science Applications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Software",
            "quartile": "Q3",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Hardware and Architecture",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Information Systems",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Computers & Security",
      "url": "https://www.sciencedirect.com/journal/computers-and-security",
      "section": "journals",
      "desc": "Elsevier 出版的网络安全期刊，覆盖系统安全、网络攻防、隐私与应用安全等方向。",
      "desc_en": "Elsevier's computers and security journal, covering systems security, network defense, privacy and applied security.",
      "venue": {
        "id": "5ea57106edb6e7d53c03f58d",
        "name": "Computers and Security",
        "name_en": "Computers & security",
        "type": 0,
        "type_label": "journal",
        "issn": "0167-4048",
        "eissn": "1872-6208",
        "jif": 6.8,
        "publisher": "ELSEVIER ADVANCED TECHNOLOGY",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "B",
            "year": 2019
          }
        ],
        "cas": [
          {
            "category": "计算机科学",
            "quartile": "2区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "2区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-SCIE",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q1",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science (miscellaneous)",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Law",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Journal of Cybersecurity",
      "url": "https://academic.oup.com/cybersecurity",
      "section": "journals",
      "desc": "牛津大学出版社的跨学科网络安全期刊，涵盖技术、社会、政策与治理层面的安全问题。",
      "desc_en": "Oxford University Press's interdisciplinary cybersecurity journal, spanning technical, social, policy and governance dimensions.",
      "venue": {
        "id": "5ea19042edb6e7d53c00a19e",
        "name": "Journal of Cybersecurity",
        "name_en": "Journal of Cybersecurity",
        "type": 0,
        "type_label": "journal",
        "issn": "2057-2085",
        "eissn": "2057-2093",
        "jif": 4.4,
        "publisher": "OXFORD UNIV PRESS",
        "cas": [
          {
            "category": "社会学",
            "quartile": "3区",
            "year": 2025
          },
          {
            "category": "SOCIAL SCIENCES, INTERDISCIPLINARY 社会科学：跨领域",
            "quartile": "3区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "SOCIAL SCIENCES, INTERDISCIPLINARY-ESCI",
            "quartile": "Q1",
            "year": 2024
          },
          {
            "category": "SOCIAL SCIENCES, INTERDISCIPLINARY",
            "quartile": "Q1",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Hardware and Architecture",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Information Systems",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Software",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Law",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science Applications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Social Sciences, Interdisciplinary",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Political Science and International Relations",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science (miscellaneous)",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Social Psychology",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Safety, Risk, Reliability and Quality",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Safety Research",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全",
        "治理"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Cybersecurity (Springer)",
      "url": "https://link.springer.com/journal/42400",
      "section": "journals",
      "desc": "Springer 出版的网络安全期刊，覆盖网络、系统、数据与应用安全。",
      "desc_en": "Springer's cybersecurity journal, covering network, system, data and application security.",
      "venue": {
        "id": "5ea19041edb6e7d53c00a19a",
        "name": "Cybersecurity",
        "name_en": "Cybersecurity",
        "type": 0,
        "type_label": "journal",
        "issn": "2096-4862",
        "eissn": "2523-3246",
        "jif": 4.1,
        "publisher": "SPRINGERNATURE",
        "cas": [
          {
            "category": "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS 计算机：跨学科应用",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING 计算机：软件工程",
            "quartile": "3区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "3区",
            "year": 2025
          },
          {
            "category": "计算机科学",
            "quartile": "3区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-ESCI",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS-ESCI",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING-ESCI",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q2",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS",
            "quartile": "Q2",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING",
            "quartile": "Q2",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Software",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Information Systems",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Artificial Intelligence",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science, Software Engineering",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Interdisciplinary Applications",
            "year": 2023,
            "source": 1
          },
          {
            "category": "CSCD未指定学科的期刊",
            "quartile": "C",
            "year": 2021,
            "source": 4
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "International Journal of Information Security",
      "url": "https://link.springer.com/journal/10207",
      "section": "journals",
      "desc": "Springer 的信息安全国际期刊，覆盖密码学、系统安全、隐私与安全协议。",
      "desc_en": "Springer's International Journal of Information Security, covering cryptography, systems security, privacy and security protocols.",
      "venue": {
        "id": "5ea19de0edb6e7d53c00afcf",
        "name": "International Journal of Information Security",
        "name_en": "International Journal of Information Security",
        "type": 0,
        "type_label": "journal",
        "issn": "1615-5262",
        "eissn": "1615-5270",
        "jif": 5,
        "publisher": "SPRINGER",
        "cas": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS 计算机：理论方法",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING 计算机：软件工程",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "计算机科学",
            "quartile": "4区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-SCIE",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS-SCIE",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING-SCIE",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q2",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, SOFTWARE ENGINEERING",
            "quartile": "Q1",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, THEORY & METHODS",
            "quartile": "Q1",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Safety, Risk, Reliability and Quality",
            "quartile": "Q1",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Computer Science, Theory & Methods",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Software Engineering",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Networks and Communications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Information Systems",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Software",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "隐私",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "AI and Ethics",
      "url": "https://link.springer.com/journal/43681",
      "section": "journals",
      "desc": "Springer 的 AI 伦理期刊，关注 AI 治理、安全、公平与责任等议题。",
      "desc_en": "Springer's AI and Ethics journal, addressing AI governance, safety, fairness and accountability.",
      "venue": {
        "id": "63c117cdf1a666664ab60062",
        "name": "AI and Ethics",
        "name_en": "AI and Ethics",
        "type": 0,
        "type_label": "journal",
        "issn": "2730-5953",
        "eissn": "2730-5961",
        "publisher": "Springer Nature"
      },
      "tags": [
        "期刊",
        "AI 安全",
        "治理"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "EURASIP Journal on Information Security",
      "url": "https://link.springer.com/journal/13635",
      "section": "journals",
      "desc": "EURASIP 与 Springer 合作的信息安全期刊，覆盖密码、网络安全与隐私保护。",
      "desc_en": "EURASIP's information security journal, published with Springer, covering cryptography, network security and privacy.",
      "venue": {
        "id": "5ea19439edb6e7d53c00a68f",
        "name": "EURASIP Journal on Information Security",
        "name_en": "EURASIP Journal on Information Security",
        "type": 0,
        "type_label": "journal",
        "issn": "2510-523X",
        "eissn": "2510-523X",
        "jif": 2.1,
        "publisher": "SPRINGER INT PUBL AG",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "C",
            "year": 2019
          }
        ],
        "cas": [
          {
            "category": "计算机科学",
            "quartile": "4区",
            "year": 2025
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS 计算机：信息系统",
            "quartile": "4区",
            "year": 2025
          }
        ],
        "jcr": [
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS-ESCI",
            "quartile": "Q2",
            "year": 2024
          },
          {
            "category": "COMPUTER SCIENCE, INFORMATION SYSTEMS",
            "quartile": "Q3",
            "year": 2025
          }
        ],
        "other_categories": [
          {
            "category": "Computer Science, Information Systems",
            "year": 2023,
            "source": 1
          },
          {
            "category": "Computer Science Applications",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          },
          {
            "category": "Signal Processing",
            "quartile": "Q2",
            "year": 2022,
            "source": 0
          }
        ]
      },
      "tags": [
        "期刊",
        "系统安全",
        "隐私"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Journal of Surveillance, Security and Safety",
      "url": "https://www.oaepublish.com/jsss",
      "section": "journals",
      "desc": "OAE Publishing 的开放获取期刊，覆盖监控、网络安全、安全工程与机器学习应用。",
      "desc_en": "OAE Publishing's open-access journal covering surveillance, cybersecurity, security engineering and machine-learning applications.",
      "venue": {
        "id": "671865bc8148e56ae7c1ab55",
        "name": "Journal of Surveillance, Security and Safety",
        "type": 0,
        "type_label": "journal",
        "issn": "2694-1015",
        "eissn": "2694-1015",
        "publisher": "OAE Publishing Inc"
      },
      "tags": [
        "期刊",
        "系统安全",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Journal of Computer Security",
      "url": "https://www.iospress.com/catalog/journals/journal-of-computer-security",
      "section": "journals",
      "desc": "IOS Press 出版的计算机安全期刊，覆盖系统安全、密码学、隐私与网络安全。",
      "desc_en": "IOS Press journal covering computer and system security, cryptography, privacy and network security.",
      "tags": [
        "期刊",
        "系统安全",
        "隐私"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AI & Society",
      "url": "https://link.springer.com/journal/146",
      "section": "journals",
      "desc": "Springer 出版的人工智能与社会期刊，讨论 AI 的伦理、社会影响与治理。",
      "desc_en": "Springer journal on artificial intelligence and society, discussing AI ethics, social impact and governance.",
      "tags": [
        "期刊",
        "AI 伦理",
        "AI 治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Minds and Machines",
      "url": "https://link.springer.com/journal/11023",
      "section": "journals",
      "desc": "Springer 期刊，关注心智、机器与人工智能的哲学、认知与社会问题。",
      "desc_en": "Springer journal examining philosophical, cognitive and social questions about minds, machines and artificial intelligence.",
      "tags": [
        "期刊",
        "AI 伦理",
        "AI 治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Ethics and Information Technology",
      "url": "https://link.springer.com/journal/10676",
      "section": "journals",
      "desc": "Springer 出版的信息技术伦理期刊，覆盖 AI 伦理、隐私、安全与数字治理。",
      "desc_en": "Springer journal on the ethics of information technology, covering AI ethics, privacy, security and digital governance.",
      "tags": [
        "期刊",
        "AI 伦理",
        "隐私"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "IEEE Transactions on Technology and Society",
      "url": "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=9172071",
      "section": "journals",
      "desc": "IEEE 期刊，研究技术与社会互动，涵盖 AI 伦理、治理、政策与社会影响。",
      "desc_en": "IEEE journal on the interaction of technology and society, including AI ethics, governance, policy and social impact.",
      "tags": [
        "期刊",
        "AI 伦理",
        "AI 治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Journal of Machine Learning Research",
      "url": "https://jmlr.org/",
      "section": "journals",
      "desc": "开放获取的机器学习研究期刊，发表机器学习理论、方法与安全相关研究。",
      "desc_en": "An open-access journal of machine learning research publishing theory, methods and safety-related work.",
      "tags": [
        "期刊",
        "机器学习",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Transactions on Machine Learning Research",
      "url": "https://jmlr.org/tmlr/",
      "section": "journals",
      "desc": "开放获取的机器学习研究期刊，覆盖机器学习方法、评测与可信 AI。",
      "desc_en": "An open-access machine learning journal covering methods, evaluation and trustworthy AI.",
      "tags": [
        "期刊",
        "机器学习",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Nature Machine Intelligence",
      "url": "https://www.nature.com/natmachintell/",
      "section": "journals",
      "desc": "Nature 旗下期刊，发表人工智能、机器学习与机器人方面的研究及评论。",
      "desc_en": "A Nature journal publishing research and commentary on artificial intelligence, machine learning and robotics.",
      "tags": [
        "期刊",
        "机器学习",
        "AI 治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Journal of Artificial Intelligence Research",
      "url": "https://www.jair.org/",
      "section": "journals",
      "desc": "开放获取的人工智能研究期刊，覆盖 AI 理论、方法、应用与伦理安全议题。",
      "desc_en": "An open-access AI research journal covering theory, methods, applications and safety and ethics topics.",
      "tags": [
        "期刊",
        "人工智能",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "IEEE Transactions on Artificial Intelligence",
      "url": "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=9078688",
      "section": "journals",
      "desc": "IEEE 人工智能汇刊，发表 AI 理论、方法与应用研究。",
      "desc_en": "IEEE transactions publishing research on artificial intelligence theory, methods and applications.",
      "tags": [
        "期刊",
        "人工智能",
        "机器学习"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Artificial Intelligence and Law",
      "url": "https://link.springer.com/journal/10506",
      "section": "journals",
      "desc": "Springer 期刊，研究 AI 与法律的交叉，包括 AI 监管、责任与合规。",
      "desc_en": "Springer journal on the intersection of AI and law, including AI regulation, liability and compliance.",
      "tags": [
        "期刊",
        "AI 治理",
        "合规"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Journal of Responsible Technology",
      "url": "https://www.sciencedirect.com/journal/journal-of-responsible-technology",
      "section": "journals",
      "desc": "Elsevier 期刊，关注负责任技术、AI 治理、伦理与社会影响。",
      "desc_en": "Elsevier journal on responsible technology, AI governance, ethics and social impact.",
      "tags": [
        "期刊",
        "AI 治理",
        "AI 伦理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ACM Transactions on Intelligent Systems and Technology",
      "url": "https://dl.acm.org/journal/tist",
      "section": "journals",
      "desc": "ACM 期刊，发表智能系统、机器学习与应用技术研究。",
      "desc_en": "ACM journal publishing research on intelligent systems, machine learning and applied technologies.",
      "tags": [
        "期刊",
        "智能系统",
        "机器学习"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Artificial Intelligence",
      "url": "https://www.sciencedirect.com/journal/artificial-intelligence",
      "section": "journals",
      "desc": "Elsevier 的老牌人工智能期刊，覆盖 AI 基础理论、方法与系统。",
      "desc_en": "Elsevier's long-running AI journal covering foundations, methods and systems of artificial intelligence.",
      "tags": [
        "期刊",
        "人工智能",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Computer Law & Security Review",
      "url": "https://www.sciencedirect.com/journal/computer-law-and-security-review",
      "section": "journals",
      "desc": "Elsevier 期刊，研究计算机法律、网络安全政策、数据保护与 AI 监管。",
      "desc_en": "Elsevier journal on computer law, cybersecurity policy, data protection and AI regulation.",
      "tags": [
        "期刊",
        "合规",
        "隐私"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "IEEE Symposium on Security and Privacy (S&P)",
      "url": "https://www.ieee-security.org/TC/SP-Index.html",
      "section": "conferences",
      "desc": "IEEE 计算机学会安全与隐私技术委员会主办的旗舰学术会议，覆盖系统安全、隐私、密码与 AI 安全，是安全领域四大顶会之一。",
      "desc_en": "IEEE Computer Society's flagship security and privacy symposium, covering systems security, privacy, cryptography and AI security; one of the four top security conferences.",
      "venue": {
        "id": "5ea1e63eedb6e7d53c0121b7",
        "name": "IEEE Symposium on Security and Privacy",
        "name_en": "IEEE Symposium on Security and Privacy",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ]
      },
      "tags": [
        "会议",
        "顶会",
        "系统安全",
        "学术"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ACM Conference on Computer and Communications Security (CCS)",
      "url": "https://www.sigsac.org/ccs.html",
      "section": "conferences",
      "desc": "ACM SIGSAC 主办的旗舰安全会议，覆盖计算机与通信安全全领域，与 S&P、USENIX Security、NDSS 并称安全四大顶会。",
      "desc_en": "ACM SIGSAC's flagship security conference, covering all areas of computer and communications security; one of the four top security conferences.",
      "venue": {
        "id": "5ea1b424edb6e7d53c00c6c3",
        "name": "Conference on Computer and Communications Security",
        "name_en": "Conference on Computer and Communications Security",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ]
      },
      "tags": [
        "会议",
        "顶会",
        "系统安全",
        "学术"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "USENIX Security Symposium",
      "url": "https://www.usenix.org/conferences/byname/108",
      "section": "conferences",
      "desc": "USENIX 主办的旗舰安全学术会议，侧重系统、网络与实用安全研究，是安全四大顶会之一。",
      "desc_en": "USENIX's flagship security symposium, emphasizing systems, network and practical security research; one of the four top security conferences.",
      "venue": {
        "id": "5eba82f1edb6e7d53c1011cc",
        "name": "USENIX Security Symposium",
        "name_en": "USENIX Security Symposium",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ]
      },
      "tags": [
        "会议",
        "顶会",
        "系统安全",
        "学术"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Network and Distributed System Security Symposium (NDSS)",
      "url": "https://www.ndss-symposium.org/",
      "section": "conferences",
      "desc": "Internet Society 主办的网络与分布式系统安全研讨会，聚焦网络、系统与新兴安全议题，是安全四大顶会之一。",
      "desc_en": "The Internet Society's symposium on network and distributed system security, covering networks, systems and emerging security topics; one of the four top security conferences.",
      "venue": {
        "id": "5ea1e2c0edb6e7d53c0119bb",
        "name": "Network and Distributed System Security Symposium",
        "name_en": "Network and Distributed System Security Symposium",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "A",
            "year": 2022
          }
        ]
      },
      "tags": [
        "会议",
        "顶会",
        "网络攻防",
        "学术"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IEEE European Symposium on Security and Privacy (EuroS&P)",
      "url": "https://eurosp2026.ieee-security.org/",
      "section": "conferences",
      "desc": "IEEE 的欧洲安全与隐私学术会议，覆盖系统安全、隐私、密码与机器学习安全。",
      "desc_en": "IEEE's European symposium on security and privacy, covering systems security, privacy, cryptography and machine-learning security.",
      "venue": {
        "id": "5ea1c9ededb6e7d53c00f1f4",
        "name": "European Symposium on Security and Privacy",
        "name_en": "European Symposium on Security and Privacy",
        "type": 1,
        "type_label": "conference"
      },
      "tags": [
        "会议",
        "学术",
        "系统安全",
        "隐私"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "International Symposium on Research in Attacks, Intrusions and Defenses (RAID)",
      "url": "https://raid2026.org/",
      "section": "conferences",
      "desc": "聚焦入侵检测、攻击分析与恶意代码防御的国际学术会议，强调实战与系统安全。",
      "desc_en": "An international symposium on intrusion detection, attack analysis and malware defense, with an emphasis on practical systems security.",
      "venue": {
        "id": "5ea1e590edb6e7d53c011ff8",
        "name": "International Symposium on Recent Advances in Intrusion Detection",
        "name_en": "International Symposium on Recent Advances in Intrusion Detection",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "B",
            "year": 2019
          }
        ]
      },
      "tags": [
        "会议",
        "学术",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Annual Computer Security Applications Conference (ACSAC)",
      "url": "https://www.acsac.org/",
      "section": "conferences",
      "desc": "IEEE 计算机学会的应用安全年度会议，关注可落地的安全技术、工程实践与案例。",
      "desc_en": "IEEE Computer Society's annual applied security conference, focused on deployable security technology and engineering practice.",
      "venue": {
        "id": "5ea1b0c7edb6e7d53c00c1fb",
        "name": "Annual Computer Security Applications Conference",
        "name_en": "Annual Computer Security Applications Conference",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "B",
            "year": 2019
          }
        ]
      },
      "tags": [
        "会议",
        "学术",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "European Symposium on Research in Computer Security (ESORICS)",
      "url": "https://sites.google.com/di.uniroma1.it/esorics2026/",
      "section": "conferences",
      "desc": "欧洲历史最久的计算机安全学术会议之一，覆盖系统、网络、隐私与 AI 安全，2026 年在罗马举办。",
      "desc_en": "One of Europe's longest-running computer security symposia, covering systems, networks, privacy and AI security; held in Rome in 2026.",
      "venue": {
        "id": "5ea1c968edb6e7d53c00f0d4",
        "name": "European Symposium on Research in Computer Security",
        "name_en": "European Symposium on Research in Computer Security",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "网络与信息安全",
            "quartile": "B",
            "year": 2019
          }
        ]
      },
      "tags": [
        "会议",
        "学术",
        "系统安全",
        "隐私"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ACM Asia Conference on Computer and Communications Security (AsiaCCS)",
      "url": "https://asiaccs2025.hust.edu.vn/",
      "section": "conferences",
      "desc": "ACM SIGSAC 的亚洲计算机与通信安全会议，覆盖系统、网络、隐私与机器学习安全。",
      "desc_en": "ACM SIGSAC's Asian conference on computer and communications security, covering systems, networks, privacy and machine-learning security.",
      "venue": {
        "id": "5ea1c32fedb6e7d53c00e383",
        "name": "ACM Asia Conference on Computer and Communications Security",
        "name_en": "ACM Asia Conference on Computer and Communications Security",
        "type": 1,
        "type_label": "conference"
      },
      "tags": [
        "会议",
        "学术",
        "系统安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Black Hat",
      "url": "https://www.blackhat.com/",
      "section": "conferences",
      "desc": "Informa 主办的工业安全会议，以 Briefings、培训与 Arsenal 工具展示为主，覆盖漏洞研究与实战攻防。",
      "desc_en": "Informa's industry security conference, built around Briefings, trainings and Arsenal tool demos, covering vulnerability research and hands-on offense.",
      "tags": [
        "会议",
        "工业",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "DEF CON",
      "url": "https://defcon.org/",
      "section": "conferences",
      "desc": "历史悠久的黑客与安全社区大会，涵盖攻防研究、硬件安全、社会工程与 AI 安全等议题。",
      "desc_en": "A long-running hacker and security community conference covering offense research, hardware security, social engineering and AI security.",
      "tags": [
        "会议",
        "工业",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "NeurIPS Datasets and Benchmarks Track",
      "url": "https://datasets-benchmarks-proceedings.neurips.cc/",
      "section": "conferences",
      "desc": "NeurIPS 的数据集与基准 track，发布和评测机器学习数据集与基准，近年成为 AI 安全评测的重要发表场所。",
      "desc_en": "The Datasets and Benchmarks track of NeurIPS, publishing and evaluating machine-learning datasets and benchmarks, including AI safety and security evaluations.",
      "tags": [
        "会议",
        "学术",
        "评测集",
        "AI 安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "International Conference on Learning Representations (ICLR)",
      "url": "https://iclr.cc/",
      "section": "conferences",
      "desc": "深度学习领域的国际学术会议，近年大量收录对抗鲁棒性、模型对齐与 AI 安全研究。",
      "desc_en": "An international conference on learning representations, with a growing body of work on adversarial robustness, alignment and AI security.",
      "venue": {
        "id": "5ea1d518edb6e7d53c0100cb",
        "name": "International Conference on Learning Representations",
        "name_en": "International Conference on Learning Representations",
        "type": 1,
        "type_label": "conference"
      },
      "tags": [
        "会议",
        "学术",
        "AI 安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "International Conference on Machine Learning (ICML)",
      "url": "https://icml.cc/",
      "section": "conferences",
      "desc": "机器学习领域顶级学术会议，覆盖对抗攻击、模型隐私、鲁棒性与安全对齐等方向。",
      "desc_en": "A leading machine-learning conference covering adversarial attacks, model privacy, robustness and safety alignment.",
      "venue": {
        "id": "5ea1d5ebedb6e7d53c0101f4",
        "name": "International Conference on Machine Learning",
        "name_en": "International Conference on Machine Learning",
        "type": 1,
        "type_label": "conference",
        "ccf": [
          {
            "category": "人工智能",
            "quartile": "A",
            "year": 2022
          }
        ],
        "other_categories": [
          {
            "category": "Computer Science, Artificial Intelligence",
            "year": 2021,
            "source": 1
          }
        ]
      },
      "tags": [
        "会议",
        "学术",
        "AI 安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "ACM Workshop on Artificial Intelligence and Security (AISec)",
      "url": "https://aisec.cc/",
      "section": "conferences",
      "desc": "ACM CCS 旗下的 AI 与安全研讨会，聚焦机器学习在安全攻防中的应用及 AI 系统自身安全。",
      "desc_en": "An ACM CCS workshop on AI and security, covering machine learning for security as well as the security of AI systems.",
      "tags": [
        "会议",
        "研讨会",
        "AI 安全"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "Conference on Applied Machine Learning for Information Security (CAMLIS)",
      "url": "https://www.camlis.org/",
      "section": "conferences",
      "desc": "面向应用机器学习的网络安全会议，连接学术界与产业界，关注 ML 在检测、攻防与情报中的应用。",
      "desc_en": "A conference on applied machine learning for information security, connecting academia and industry on ML for detection, defense and intelligence.",
      "tags": [
        "会议",
        "研讨会",
        "AI 安全",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IEEE Conference on Secure and Trustworthy Machine Learning (SaTML)",
      "url": "https://satml.org/",
      "section": "conferences",
      "desc": "IEEE 的安全与可信机器学习会议，聚焦模型鲁棒性、隐私、可解释性与对齐。",
      "desc_en": "IEEE's conference on secure and trustworthy machine learning, focusing on robustness, privacy, interpretability and alignment.",
      "tags": [
        "会议",
        "学术",
        "AI 安全",
        "隐私"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "USENIX Workshop on Offensive Technologies (WOOT)",
      "url": "https://www.usenix.org/conference/woot26",
      "section": "conferences",
      "desc": "USENIX Security 旗下的攻防安全研讨会，关注漏洞利用、攻防工具与实战安全研究。",
      "desc_en": "USENIX Security's workshop on offensive technologies, covering exploitation, offensive tooling and practical security research.",
      "venue": {
        "id": "5ea1bdceedb6e7d53c00d90b",
        "name": "Workshop on Offensive Technologies",
        "name_en": "Workshop on Offensive Technologies",
        "type": 1,
        "type_label": "conference"
      },
      "tags": [
        "会议",
        "研讨会",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "AAAI Conference on Artificial Intelligence (AAAI)",
      "url": "https://ojs.aaai.org/index.php/AAAI/",
      "section": "conferences",
      "desc": "AAAI 人工智能顶会，覆盖 AI 各方向，近年收录大量安全对齐、评测与可信 AI 工作。",
      "desc_en": "The AAAI Conference on Artificial Intelligence, covering all areas of AI with growing work on safety alignment, evaluation and trustworthy AI.",
      "tags": [
        "会议",
        "人工智能",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "International Joint Conference on Artificial Intelligence (IJCAI)",
      "url": "https://www.ijcai.org/",
      "section": "conferences",
      "desc": "IJCAI 人工智能顶会，发表 AI 理论、方法与应用研究，包括安全与可信 AI。",
      "desc_en": "The International Joint Conference on Artificial Intelligence, publishing AI theory, methods and applications including safety and trustworthy AI.",
      "tags": [
        "会议",
        "人工智能",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
      "url": "https://aclanthology.org/venues/acl/",
      "section": "conferences",
      "desc": "ACL 自然语言处理顶会，提示注入、越狱与安全对齐研究的重要发表场所。",
      "desc_en": "The ACL Annual Meeting, a top NLP venue and a major outlet for prompt injection, jailbreak and safety alignment research.",
      "tags": [
        "会议",
        "自然语言处理",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Conference of the North American Chapter of the ACL (NAACL)",
      "url": "https://aclanthology.org/venues/naacl/",
      "section": "conferences",
      "desc": "NAACL 自然语言处理会议，收录 LLM 安全、评测与对齐相关研究。",
      "desc_en": "The NAACL conference on natural language processing, publishing LLM security, evaluation and alignment research.",
      "tags": [
        "会议",
        "自然语言处理",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
      "url": "https://aclanthology.org/venues/emnlp/",
      "section": "conferences",
      "desc": "EMNLP 自然语言处理顶会，发表 LLM 安全、红队与安全对齐相关研究。",
      "desc_en": "The EMNLP conference on natural language processing, publishing LLM security, red-teaming and safety alignment research.",
      "tags": [
        "会议",
        "自然语言处理",
        "安全对齐"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
      "url": "https://cvpr.thecvf.com/",
      "section": "conferences",
      "desc": "CVPR 计算机视觉顶会，收录对抗样本、多模态安全与视觉越狱研究。",
      "desc_en": "The IEEE/CVF Conference on Computer Vision and Pattern Recognition, publishing adversarial examples, multimodal safety and visual jailbreak research.",
      "tags": [
        "会议",
        "计算机视觉",
        "对抗攻击"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
      "url": "https://kdd.org/",
      "section": "conferences",
      "desc": "KDD 数据挖掘顶会，覆盖图学习、异常检测与机器学习安全研究。",
      "desc_en": "The ACM SIGKDD conference on knowledge discovery and data mining, covering graph learning, anomaly detection and ML security.",
      "tags": [
        "会议",
        "数据挖掘",
        "威胁分析"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "The Web Conference (WWW)",
      "url": "https://thewebconf.org/",
      "section": "conferences",
      "desc": "WWW 万维网顶会，发表 Web 安全、隐私与 AI 驱动的安全研究。",
      "desc_en": "The Web Conference, publishing web security, privacy and AI-driven security research.",
      "tags": [
        "会议",
        "Web 安全",
        "隐私"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Privacy Enhancing Technologies Symposium (PETS)",
      "url": "https://petsymposium.org/",
      "section": "conferences",
      "desc": "PETS 隐私增强技术研讨会，研究差分隐私、隐私保护机器学习与匿名通信。",
      "desc_en": "The Privacy Enhancing Technologies Symposium, covering differential privacy, privacy-preserving ML and anonymous communication.",
      "tags": [
        "会议",
        "隐私",
        "隐私计算"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "ACM Conference on Fairness, Accountability, and Transparency (FAccT)",
      "url": "https://facctconference.org/",
      "section": "conferences",
      "desc": "FAccT 会议，研究算法公平、问责、透明度与 AI 社会影响。",
      "desc_en": "The ACM FAccT conference on algorithmic fairness, accountability, transparency and the social impact of AI.",
      "tags": [
        "会议",
        "AI 治理",
        "AI 伦理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "AAAI/ACM Conference on AI, Ethics, and Society (AIES)",
      "url": "https://ojs.aaai.org/index.php/AIES/",
      "section": "conferences",
      "desc": "AIES 会议，研究人工智能的伦理、社会影响与治理。",
      "desc_en": "The AAAI/ACM Conference on AI, Ethics, and Society, covering AI ethics, social impact and governance.",
      "tags": [
        "会议",
        "AI 伦理",
        "AI 治理"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "International Conference on Availability, Reliability and Security (ARES)",
      "url": "https://www.ares-conference.eu/",
      "section": "conferences",
      "desc": "ARES 安全会议，覆盖可用性、可靠性、隐私与网络安全研究。",
      "desc_en": "The International Conference on Availability, Reliability and Security, covering availability, reliability, privacy and cybersecurity.",
      "tags": [
        "会议",
        "系统安全",
        "网络攻防"
      ],
      "added": "2026-12-17"
    },
    {
      "name": "Gemini Titanium",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
      "section": "cyber-models",
      "desc": "Google DeepMind 的网络安全前沿模型，面向漏洞发现、利用验证、补丁生成、恶意软件逆向与 AI 红队；经 Fairwind Beacon 最高审核层级向关键基础设施、政府与授权安全团队限量开放。",
      "desc_en": "Google DeepMind's frontier cybersecurity model for vulnerability discovery, exploit validation, patching, malware reverse engineering and AI red teaming, gated behind the Fairwind Beacon tier for critical infrastructure, governments and vetted security teams.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "逆向工程",
        "网络攻防",
        "模型安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Gemini 3.8 Flash Cyber",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/",
      "section": "cyber-models",
      "desc": "基于 Gemini 3.8 Flash 的网络安全模型，主打漏洞检测与自动打补丁，通过 Fairwind Program 向可信防御者开放。",
      "desc_en": "A cybersecurity variant of Gemini 3.8 Flash focused on vulnerability detection and automated patching, available to trusted defenders through the Fairwind Program.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "代码安全",
        "漏洞"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Gemini 3.5 Flash Cyber",
      "url": "https://deepmind.google/blog/introducing-gemini-3-5-cyber-flash/",
      "section": "cyber-models",
      "desc": "基于 Gemini 3.5 Flash 的安全模型，通过 CodeMender 以限量试点方式提供给政府与可信安全伙伴，用于漏洞发现与修复。",
      "desc_en": "A security-tuned Gemini 3.5 Flash released in a limited pilot through CodeMender for governments and trusted security partners, aimed at vulnerability discovery and remediation.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "代码安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Sec-Gemini v1",
      "url": "https://security.googleblog.com/2025/04/google-launches-sec-gemini-v1-new.html",
      "section": "cyber-models",
      "desc": "Google 结合 Gemini 与全球威胁情报、OSV 漏洞库和 Mandiant 数据打造的实验性网络安全模型，面向安全机构与研究者开放申请。",
      "desc_en": "Google's experimental cybersecurity model combining Gemini with global threat intelligence, the OSV vulnerability database and Mandiant data, open by application to security organisations and researchers.",
      "tags": [
        "网络安全模型",
        "威胁情报",
        "威胁分析",
        "漏洞"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "GPT-6 Cyber",
      "url": "https://openai.com/index/introducing-gpt-6-cyber/",
      "section": "cyber-models",
      "desc": "OpenAI 面向攻防场景打造的网络安全专用模型，在漏洞利用、Web 漏洞发现与远程利用上大幅领先前代，初期仅通过 API 与 Codex 向获批的 Daybreak Red 客户开放。",
      "desc_en": "OpenAI's cybersecurity-specialised model with sharp gains in exploit validation, web vulnerability discovery and remote exploitation, initially limited through API and Codex to approved Daybreak Red customers.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "网络攻防",
        "模型安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "GPT-5.6 Cyber",
      "url": "https://openai.com/index/expanding-daybreak-as-the-cyber-defense-window-narrows/",
      "section": "cyber-models",
      "desc": "基于 GPT-5.6 Sol 的网络安全模型，通过 Daybreak Red 计划向获批防御者提供，主打高级网络安全任务补全与真实漏洞利用能力。",
      "desc_en": "A GPT-5.6 Sol-based cybersecurity model offered to vetted defenders under the Daybreak Red programme, focused on advanced cybersecurity task completion and real-world exploit work.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "漏洞",
        "网络攻防"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "GPT-5.5-Cyber",
      "url": "https://openai.com/index/daybreak-securing-the-world/",
      "section": "cyber-models",
      "desc": "OpenAI 通过 Daybreak 计划限量发布给可信防御者的网络安全模型，在 CyberGym、ExploitGym 和 SEC-bench Pro 等安全基准上明显领先通用模型。",
      "desc_en": "OpenAI's cybersecurity model released in limited numbers to trusted defenders through the Daybreak programme, beating general models on CyberGym, ExploitGym and SEC-bench Pro.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "漏洞",
        "代码安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "GPT-5.4-Cyber",
      "url": "https://openai.com/index/scaling-trusted-access-for-cyber-defense/",
      "section": "cyber-models",
      "desc": "基于 GPT-5.4 微调的网络安全许可版本，放宽合法安全工作的拒答边界并支持二进制逆向，只通过 Trusted Access 最高层级向少量机构与研究者开放。",
      "desc_en": "A cyber-permissive fine-tune of GPT-5.4 with loosened refusals for legitimate security work and binary reverse engineering, limited through the highest Trusted Access tier to a small set of organisations and researchers.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "逆向工程",
        "网络攻防"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Claude Mythos 5.2",
      "url": "https://www.anthropic.com/claude/mythos",
      "section": "cyber-models",
      "desc": "Anthropic 面向网络安全与生命科学研究的专用模型类，与 Fable 5.2 同底座但采用不同安全防护，需通过 Cyber Verification Program 等审核后才能访问。",
      "desc_en": "Anthropic's model class for cybersecurity and life-sciences research, sharing Fable 5.2's base with different safeguards and gated behind the Cyber Verification Program and similar reviews.",
      "tags": [
        "网络安全模型",
        "漏洞挖掘",
        "网络攻防",
        "生物安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "MAI Cyber 2 Flash",
      "url": "https://microsoft.ai/news/microsoft-ignite-2026/",
      "section": "cyber-models",
      "desc": "微软在 Ignite 2026 发布的网络安全模型，主打端到端漏洞挖掘与利用验证，百万 token 上下文，初期只用于 MDASH 等微软安全产品，不单独开放 API。",
      "desc_en": "Microsoft's cybersecurity model announced at Ignite 2026 with end-to-end vulnerability discovery, exploit validation and a 1M-token context, initially used inside Microsoft security products such as MDASH rather than sold as a standalone API.",
      "tags": [
        "网络安全模型",
        "威胁分析",
        "漏洞挖掘",
        "威胁情报"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Foundation-Sec-8B",
      "url": "https://blogs.cisco.com/security/foundation-sec-cisco-foundation-ai-first-open-source-security-model",
      "section": "cyber-models",
      "desc": "Cisco Foundation AI 基于 Llama 3.1 打造的开源网络安全模型，覆盖威胁情报、威胁推理与安全运营任务，开放权重可自部署。",
      "desc_en": "Cisco Foundation AI's open-weight cybersecurity model built on Llama 3.1 for threat intelligence, threat reasoning and security operations, released for self-hosting.",
      "tags": [
        "网络安全模型",
        "开源",
        "威胁情报",
        "代码安全",
        "模型安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Foundation-Sec-8B-Reasoning",
      "url": "https://huggingface.co/fdtn-ai/Foundation-Sec-8B-Reasoning",
      "section": "cyber-models",
      "desc": "Foundation-Sec-8B 的推理增强版本，以推理链思路处理威胁情报与安全运营问题，已集成到 Cisco XDR。",
      "desc_en": "The reasoning-tuned variant of Foundation-Sec-8B for threat intelligence and security operations tasks, integrated into Cisco XDR.",
      "tags": [
        "网络安全模型",
        "开源",
        "威胁情报",
        "安全推理",
        "模型安全"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "WhiteRabbitNeo",
      "url": "https://huggingface.co/WhiteRabbitNeo",
      "section": "cyber-models",
      "desc": "面向攻防两用的开源网络安全模型系列，覆盖 7B 到 70B 多个规模，供安全测试、漏洞分析和红队演练自部署使用。",
      "desc_en": "An open-weight cybersecurity model family spanning 7B to 70B sizes for both offensive and defensive work such as security testing, vulnerability analysis and red-team exercises.",
      "tags": [
        "网络安全模型",
        "开源",
        "网络攻防",
        "漏洞",
        "逆向工程"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "Trend Cybertron",
      "url": "https://www.trendmicro.com/en_us/research/25/c/cybertron-ai-security.html",
      "section": "cyber-models",
      "desc": "趋势科技的网络安全模型与数据集系列，基于 Llama 3.1 在安全语料上继续预训练，面向威胁分析、风险评估与安全运营，配套开放模型与数据集。",
      "desc_en": "Trend Micro's cybersecurity LLM and dataset family, continuing pre-training on security corpora from Llama 3.1 for threat analysis, risk assessment and security operations, with models and datasets released openly.",
      "tags": [
        "网络安全模型",
        "开源",
        "威胁情报",
        "威胁分析"
      ],
      "added": "2026-12-18"
    },
    {
      "name": "SecGPT",
      "url": "https://github.com/Clouditera/SecGPT",
      "section": "cyber-models",
      "desc": "面向网络安全的开源大模型系列，覆盖漏洞分析、日志与流量研判、异常检测与攻防推理。",
      "desc_en": "An open cybersecurity-tuned LLM family for vulnerability analysis, log and traffic investigation, anomaly detection and attack/defence reasoning.",
      "tags": [
        "网络安全模型",
        "开源",
        "模型安全",
        "威胁分析"
      ],
      "star": 3142,
      "github": "https://github.com/Clouditera/SecGPT",
      "added": "2026-12-17"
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
