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
    },
    {
      "key": "scholars",
      "zh": "AI 安全学者",
      "en": "Scholars",
      "color": "#3A86FF",
      "desc": "把研究方向和代表工作对上号的人。按方向索引，顺着论文和项目找到源头。",
      "desc_en": "The people behind the work, indexed by research direction, so a paper or project leads back to its source."
    },
    {
      "key": "journals",
      "zh": "期刊",
      "en": "Journals",
      "color": "#FFBE0B",
      "desc": "发 AI 安全论文的期刊。投稿、审稿和追进展之前，先认准这几本。",
      "desc_en": "Journals that publish AI security work — know the venues before you submit, review or follow the field."
    },
    {
      "key": "conferences",
      "zh": "会议",
      "en": "Conferences",
      "color": "#2A9D8F",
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
      "name": "Dawn Song",
      "url": "https://dawnsong.io/",
      "section": "scholars",
      "desc": "加州大学伯克利分校计算机科学教授，研究 AI 安全、对抗机器学习与隐私，近年重点转向智能体安全和大模型攻防。",
      "desc_en": "Professor of Computer Science at UC Berkeley working on AI security, adversarial machine learning and privacy, with recent focus on agentic AI security and LLM attacks.",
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
      "name": "IEEE Transactions on Dependable and Secure Computing (TDSC)",
      "url": "https://www.computer.org/csdl/journal/tq",
      "section": "journals",
      "desc": "IEEE Computer Society 旗下的可靠与安全计算汇刊，覆盖系统可靠性、安全与隐私保护，是系统安全方向的重要期刊。",
      "desc_en": "IEEE Computer Society's transactions on dependable and secure computing, covering system dependability, security and privacy.",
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
      "tags": [
        "期刊",
        "系统安全",
        "网络攻防"
      ],
      "added": "2026-12-11"
    },
    {
      "name": "IEEE Symposium on Security and Privacy (S&P)",
      "url": "https://www.ieee-security.org/TC/SP-Index.html",
      "section": "conferences",
      "desc": "IEEE 计算机学会安全与隐私技术委员会主办的旗舰学术会议，覆盖系统安全、隐私、密码与 AI 安全，是安全领域四大顶会之一。",
      "desc_en": "IEEE Computer Society's flagship security and privacy symposium, covering systems security, privacy, cryptography and AI security; one of the four top security conferences.",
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
      "tags": [
        "会议",
        "研讨会",
        "网络攻防"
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
