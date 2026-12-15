/* ============================================================
   Droplet Paths — all content lives here.
   To add a course: copy one object in `courses`, change the fields,
   save, then run `node tools/capture.mjs` to make its two pictures
   (assets/stills/<id>.jpg and <id>-s.jpg). The 3D river, the course
   list, the stage, search, totals, the menu and the footer all
   rebuild from this list. Order here = order on the page.

   Copy rules (same as dropletlabs.xyz): plain words, no full stop
   after a heading or a short line, 智能体 (never "agent") in Chinese,
   nothing about plans or progress.
   ============================================================ */
window.PATHS = {
  site: {
    home: 'https://dropletlabs.xyz/',
    about: 'https://dropletlabs.xyz/about',
    base: 'https://dropletlabs.xyz/community',
    privacy: 'https://dropletlabs.xyz/privacy',   // privacy policy (covers the courses too)
    terms: 'https://dropletlabs.xyz/terms',
    email: 'support@dropletlabs.xyz'
  },

  courses: [
    {
      id: 'satoshi',
      color: '#F7931A',
      name: { en: 'Satoshi Path', zh: '聪之路' },
      subject: { en: 'Bitcoin', zh: '比特币' },
      line: {
        en: 'Follow one real payment through every layer, from zero to reading raw bytes, running your own node and signing a transaction in code',
        zh: '跟着一笔真实的付款穿过每一层：从零到读懂原始字节、跑自己的节点、用代码亲手签名一笔交易'
      },
      ask: { en: 'Understand Bitcoin from first principles', zh: '从第一性原理看懂比特币' },
      stages: 13, lessons: 72, demos: 173,
      tags: { en: ['secp256k1', 'Proof of work', 'Taproot', 'Lightning'], zh: ['secp256k1', '工作量证明', 'Taproot', '闪电网络'] },
      keywords: 'bitcoin btc satoshi hash sha ecdsa schnorr secp256k1 elliptic curve signature mining proof of work difficulty node mempool utxo transaction script taproot segwit wallet bip39 hd psbt multisig lightning privacy covenant quantum 比特币 聪 哈希 椭圆曲线 签名 挖矿 工作量证明 难度 节点 交易 脚本 钱包 助记词 多签 闪电 隐私 量子 blockchain crypto cryptocurrency onchain 区块链 加密 加密货币 链上',
      url: 'https://evidex-cloud.github.io/nextdawn-satoshi-path/'
    },
    {
      id: 'finance',
      color: '#8FE070',
      name: { en: 'New Finance Path', zh: '新金融之路' },
      subject: { en: 'New-era finance', zh: '新金融' },
      line: {
        en: 'The whole picture from zero: bonds and stocks, Bitcoin, DeFi, tokenization and digital asset treasury companies',
        zh: '从零看懂全景：债券与股票、比特币、DeFi、代币化，以及数字资产财库公司'
      },
      ask: { en: 'Read MSTR’s preferreds like an analyst', zh: '像分析师一样看懂 MSTR 优先股' },
      stages: 22, lessons: 115, demos: 115,
      tags: { en: ['30-year yield', 'DeFi', 'mNAV', 'BTC Rating'], zh: ['30 年期国债', 'DeFi', 'mNAV', 'BTC 评级'] },
      keywords: 'finance economy bond bonds yield treasury 30-year stock stocks equity capital stack preferred convertible defi stablecoin tokenization dat treasury company mstr strategy strive asst mnav btc rating strc sata macro fed inflation ai 金融 经济 债券 收益率 国债 股票 优先股 可转债 稳定币 代币化 财库 微策略 宏观 美联储 通胀 crypto blockchain onchain 加密 区块链 链上',
      url: 'https://evidex-cloud.github.io/droplet-labs-finance-path/'
    },
    {
      id: 'austrian',
      color: '#F2C14E',
      name: { en: 'Austrian Path', zh: '奥派之路' },
      subject: { en: 'Austrian economics', zh: '奥地利学派' },
      line: {
        en: 'Learn to think like an Austrian economist, then apply it to network effects, social media, Bitcoin and AI',
        zh: '学会像奥派经济学家一样思考，再用它看懂网络效应、社交媒体、比特币与 AI'
      },
      ask: { en: 'Think like an Austrian economist', zh: '像奥派经济学家一样思考' },
      stages: 19, lessons: 96, demos: 96,
      tags: { en: ['Subjective value', 'Money', 'Business cycles', 'Network effects'], zh: ['主观价值', '货币', '商业周期', '网络效应'] },
      keywords: 'austrian economics mises hayek value money price business cycle inflation human action network 奥派 经济 米塞斯 哈耶克 货币 周期 通胀 价值',
      url: 'https://evidex-cloud.github.io/droplet-labs-austrian-path/'
    },
    {
      id: 'strategy',
      color: '#FB7F9C',
      name: { en: 'Strategy Path', zh: '博弈之路' },
      subject: { en: 'Game theory & mechanism design', zh: '博弈论与机制设计' },
      line: {
        en: 'Game theory, auctions and behavioral economics for founders who design the rules',
        zh: '写给要设计规则的创业者：博弈论、拍卖与行为经济学'
      },
      ask: { en: 'Design an auction that actually works', zh: '设计一场真正有效的拍卖' },
      stages: 21, lessons: 106, demos: 106,
      tags: { en: ['Nash equilibrium', 'Auctions', 'Mechanism design', 'Behavioral'], zh: ['纳什均衡', '拍卖', '机制设计', '行为经济学'] },
      keywords: 'game theory strategy nash equilibrium prisoner dilemma auction mechanism design incentive behavioral platform 博弈 纳什 囚徒 拍卖 机制 激励 行为 crypto crypto-economics tokenomics ai agents 加密经济 智能体',
      url: 'https://evidex-cloud.github.io/droplet-labs-strategy-path/'
    },
    {
      id: 'options',
      color: '#34D6C0',
      name: { en: 'Options Path', zh: '期权之路' },
      subject: { en: 'Options & perpetuals', zh: '期权与永续合约' },
      line: {
        en: 'From payoff shapes to Black-Scholes, volatility and the Greeks, strategies and risk management, then crypto options and perpetuals',
        zh: '从损益形状到 Black-Scholes、波动率与希腊字母、策略与风险管理，再到加密期权与永续'
      },
      ask: { en: 'Price an option by hand', zh: '亲手给一张期权定价' },
      stages: 17, lessons: 99, demos: 207,
      tags: { en: ['Greeks', 'Black–Scholes', 'Volatility', 'Perpetuals'], zh: ['希腊字母', 'Black–Scholes', '波动率', '永续合约'] },
      keywords: 'options call put greeks delta gamma theta vega black scholes volatility smile skew vix 0dte spread straddle iron condor perpetual perps futures funding python deep hedging ai crypto 期权 希腊 波动率 永续 期货 定价 0DTE 加密',
      url: 'https://evidex-cloud.github.io/droplet-labs-options-path/'
    },
    {
      id: 'rwa',
      color: '#6AA8FF',
      name: { en: 'RWA Path', zh: 'RWA 之路' },
      subject: { en: 'Real-world assets', zh: '现实世界资产' },
      line: {
        en: 'Bring real-world assets on-chain: SPVs, NAV oracles, proof of reserve and global regulation, then design a project of your own',
        zh: '把现实世界上链：SPV、NAV 预言机、储备证明、全球监管，并亲手设计一个项目'
      },
      ask: { en: 'Tokenize a real-world asset', zh: '把一项现实资产代币化' },
      stages: 15, lessons: 66, demos: 66,
      tags: { en: ['ERC-3643', 'SPV', 'Proof of reserve', 'Regulation'], zh: ['ERC-3643', 'SPV', '储备证明', '监管'] },
      keywords: 'rwa real world asset tokenization token treasury bond spv nav oracle proof of reserve erc-3643 regulation compliance 现实资产 代币化 国债 预言机 储备 监管 合规 blockchain onchain crypto 区块链 链上 上链',
      url: 'https://evidex-cloud.github.io/droplet-labs-rwa-path/'
    },
    {
      id: 'agent',
      color: '#A393FF',
      name: { en: 'Agent Path', zh: '智能体之路' },
      subject: { en: 'Agents × crypto', zh: '智能体 × 加密' },
      line: {
        en: 'How agents think and act, and how crypto gives them keys, money, identity and verifiable trust',
        zh: '智能体怎样思考和行动，加密怎样给它钥匙、钱、身份与可验证的信任'
      },
      ask: { en: 'Design for the agent economy', zh: '为智能体经济做设计' },
      stages: 17, lessons: 91, demos: 208,
      tags: { en: ['LLMs & agents', 'MCP · x402', 'ERC-8004', 'TEE · ZK'], zh: ['大模型与智能体', 'MCP · x402', 'ERC-8004', 'TEE · ZK'] },
      keywords: 'seo geo generative engine optimization aeo aco agentic commerce optimization ai visibility ai agent agents llm transformer attention tool calling context memory evals prompt injection mcp a2a agent card x402 ap2 eip-3009 erc-8004 kya did verifiable credentials smart account erc-4337 eip-7702 session key wallet tee remote attestation zk zkml reputation sybil escrow auction mechanism design defi intents bittensor regulation design 智能体 大模型 注意力 工具 提示词注入 协议 支付 身份 钱包 会话密钥 信誉 零知识 可信执行环境 托管 拍卖 机制设计 监管 系统设计 blockchain onchain 区块链 链上',
      url: 'https://evidex-cloud.github.io/droplet-labs-agent-path/'
    },
    {
      id: 'crypto',
      color: '#E879F9',
      name: { en: 'Crypto Path', zh: '加密之路' },
      subject: { en: 'Ethereum, EVM & crypto', zh: '以太坊、EVM 与加密' },
      line: {
        en: 'From your first wallet to Ethereum, the EVM and Solidity, then a token of your own',
        zh: '从第一个钱包到以太坊与 EVM、Solidity，再亲手发一枚自己的代币'
      },
      ask: { en: 'Build and launch your own token', zh: '亲手发行自己的代币' },
      stages: 23, lessons: 116, demos: 285,
      tags: { en: ['Ethereum · EVM', 'Solidity', 'DeFi · L2s', 'ZK · privacy'], zh: ['以太坊 · EVM', 'Solidity', 'DeFi · L2', '零知识 · 隐私'] },
      keywords: 'crypto blockchain web3 ethereum eth evm solidity smart contract erc-20 erc-721 token nft wallet seed phrase gas eip-1559 foundry deploy l2 rollup layer 2 base arbitrum optimism blob solana xrp tron zcash hyperliquid chainlink near cosmos polkadot consensus proof of stake defi amm uniswap lending aave oracle perps mev stablecoin usdc tokenomics airdrop dao governance prediction market polymarket zk zero knowledge snark stark privacy bridge restaking account abstraction eip-7702 ai agents regulation 加密 区块链 以太坊 智能合约 代币 钱包 助记词 燃料费 二层 卷叠 共识 权益证明 去中心化金融 预言机 稳定币 代币经济 空投 治理 预测市场 零知识 隐私 跨链桥 账户抽象 监管 bitcoin btc onchain 比特币 链上',
      url: 'https://evidex-cloud.github.io/droplet-labs-crypto-path/'
    },
    {
      id: 'ai',
      color: '#FF6F61',
      name: { en: 'AI Path', zh: 'AI 通识之路' },
      subject: { en: 'How AI works', zh: '人工智能通识' },
      line: {
        en: 'From a single neuron to reasoning models and agents that get work done, then world models, compute and safety',
        zh: '从一个神经元讲到会推理的大模型、会干活的智能体，再到世界模型、算力与安全'
      },
      ask: { en: 'Understand how AI really works', zh: '真正看懂 AI 是怎么回事' },
      stages: 12, lessons: 59, demos: 141,
      tags: { en: ['Transformers', 'Reasoning and RL', 'Agents', 'Safety'], zh: ['Transformer', '推理与强化学习', '智能体', '安全'] },
      keywords: 'ai artificial intelligence machine learning deep learning neural network neuron gradient descent backpropagation transformer attention embeddings tokens llm large language model gpt claude gemini deepseek qwen pretraining post-training rlhf reinforcement learning reasoning scaling laws interpretability hallucination prompt context engineering rag retrieval tool calling agent agents harness mcp skills computer use evals prompt injection local models diffusion image generation video world model multimodal robotics embodied vla open weights inference compute gpu energy rsi recursive self-improvement agi alignment safety governance eu ai act jobs work society 人工智能 机器学习 深度学习 神经网络 神经元 梯度下降 反向传播 注意力 嵌入向量 大模型 预训练 后训练 强化学习 推理 规模定律 可解释性 幻觉 提示词 上下文工程 检索 工具调用 智能体 外壳程序 评估 提示词注入 本地模型 扩散模型 图像生成 视频 世界模型 多模态 机器人 具身智能 开放权重 算力 芯片 能源 递归自我改进 通用人工智能 对齐 安全 治理 监管 工作 社会',
      url: 'https://evidex-cloud.github.io/droplet-labs-ai-path/'
    }
  ]
};

/* Interface copy. Live totals: {N} / {n} = number of courses as a word (capitalised / not),
   {count} {lessons} {demos} {stages} = numbers. *…* marks the emphasised part of a headline. */
window.COPY = {
  en: {
    meta: {
      title: 'Droplet Paths · Free bilingual interactive courses',
      desc: 'Droplet Paths: free, bilingual, interactive courses from Droplet Labs on Bitcoin, finance, economics, game theory, options, real-world assets, crypto, agents and AI.'
    },
    nav: { courses: 'Courses', how: 'How it works', base: 'Droplet Base', labs: 'Droplet Labs', menu: 'Menu', close: 'Close', main: 'Main', lang: '中文', offline: 'Save an offline copy' },
    hero: {
      kicker: 'Droplet Paths · Free bilingual interactive courses',
      title: '{N} courses, *free forever*',
      lede: 'Bitcoin, finance, economics, game theory, options, real-world assets, crypto, agents and AI. Each course goes from first principles to depth, every lesson has a hands-on demo, and all of it runs in your browser.',
      /* [label, value, short label, short value]: the short ones are used on a phone */
      facts: [['Courses', '{count}'], ['Lessons', '{lessons}'], ['Interactive demos', '{demos}', 'Demos'], ['Languages', '中文 · English', '', '中文 · EN']]
    },
    courses: {
      label: 'Courses',
      title: 'Start with any course',
      search: 'Search topics',
      ph: 'e.g. bitcoin, auctions, agents',
      all: '{count} courses',
      results: '{n} courses match',
      one: '1 course matches',
      none: 'No course matches “{q}”. Try another topic',
      matched: 'Matched',
      stages: 'stages', lessons: 'lessons', demos: 'demos',
      enter: 'Open course',
      saved: 'saved'
    },
    promise: {
      label: 'Promise',
      title: 'Every course is free forever, *with nothing to pay for*',
      items: [
        { k: 'Cost', h: 'All free', p: 'Everything in all {n} courses is open. No paid chapters and no membership tiers' },
        { k: 'Account', h: 'No sign-up', p: 'No account and no email. Your progress is kept only in your own browser' },
        { k: 'Language', h: 'Chinese and English', p: 'Every lesson comes in both languages, and you can switch at any time' },
        /* alt is shown where the courses are served from another address, so saving for offline use is not possible */
        { k: 'Offline', h: 'Save to your device', p: 'Add the site to your phone’s Home Screen, save all of it, and study without a connection',
          alt: { k: 'Devices', h: 'Phone and desktop', p: 'Every course runs in a phone or desktop browser, with nothing to install' } }
      ]
    },
    how: {
      label: 'How it works',
      rows: [
        { h: 'Shallow to deep', p: 'One main line per course. Each lesson builds on the last, from first intuition to professional depth', f: '{count} main lines · {stages} stages' },
        { h: 'Hands-on demos', p: 'Every lesson has an interactive demo in the browser. Hashes, signatures, payoffs and auctions are computed for real', f: '{demos} demos' },
        { h: 'Local first', p: 'Courses run in the browser with nothing to install. Progress stays on your device and is never uploaded', f: 'No account · Works offline', fAlt: 'No account · Nothing to install' }
      ]
    },
    more: {
      label: 'Community and company',
      base: { k: 'Community', name: 'Droplet Base', line: 'A free membership community for learning frontier AI' },
      labs: { k: 'Company', name: 'Droplet Labs', line: 'An AI-native research and deployment company' }
    },
    offline: {
      label: 'Offline',
      save: 'Save all courses for offline use',
      saving: 'Saving for offline use…',
      updating: 'Checking for updates…',
      saved: 'Saved for offline use',
      update: 'Check for updates',
      remove: 'Remove',
      confirmRemove: 'Tap again to remove',
      removed: 'Offline copy removed',
      upToDate: 'Everything is up to date',
      failed: '{n} files could not be saved. Tap “Check for updates” on a steady connection',
      error: 'Saving stopped. Check your connection and try again',
      needNet: 'Connect to the internet to save',
      iosHint: 'On iPhone: tap Share, then Add to Home Screen, open the site from there, then save',
      paths: '{n} courses'
    },
    foot: {
      courses: 'Courses', community: 'Community', company: 'Company', legal: 'Legal',
      base: 'Droplet Base', paths: 'Droplet Paths', about: 'About', contact: 'Contact',
      privacy: 'Privacy policy', terms: 'Terms of use',
      rights: '© 2026 Droplet Technology Limited',
      note: 'For education only. Not investment advice',
      top: 'Back to top'
    }
  },
  zh: {
    meta: {
      title: 'Droplet Paths · 免费双语互动课程',
      desc: 'Droplet Paths 是 Droplet Labs 的免费双语互动课程，涵盖比特币、金融、经济学、博弈论、期权、现实世界资产、加密、智能体与人工智能。'
    },
    nav: { courses: '课程', how: '学习方式', base: '水滴基地', labs: 'Droplet Labs', menu: '菜单', close: '关闭', main: '主导航', lang: 'EN', offline: '保存离线副本' },
    hero: {
      kicker: 'Droplet Paths · 免费双语互动课程',
      title: '{N}门课程，*永久免费*',
      lede: '比特币、金融、经济学、博弈论、期权、现实世界资产、加密、智能体与人工智能。每门课由浅入深，每节课都配有可以动手的演示，在浏览器里即可学习。',
      facts: [['课程', '{count} 门'], ['课时', '{lessons} 节'], ['互动演示', '{demos} 个', '演示'], ['语言', '中文 · English', '', '中文 · EN']]
    },
    courses: {
      label: '课程',
      title: '从任意一门开始',
      search: '搜索主题',
      ph: '例如 比特币、拍卖、智能体',
      all: '共 {count} 门课程',
      results: '{n} 门课程相关',
      one: '1 门课程相关',
      none: '没有与「{q}」相关的课程，换一个主题试试',
      matched: '命中',
      stages: '个阶段', lessons: '节课', demos: '个演示',
      enter: '进入课程',
      saved: '已离线保存'
    },
    promise: {
      label: '承诺',
      title: '课程永久免费，*没有任何付费项目*',
      items: [
        { k: '费用', h: '全部免费', p: '{N}门课程的全部内容免费开放，没有付费章节，也没有会员等级' },
        { k: '账号', h: '无需注册', p: '不需要账号和邮箱，学习进度只保存在你自己的浏览器里' },
        { k: '语言', h: '中文与英文', p: '每节课都有两种语言版本，可以随时切换' },
        { k: '离线', h: '可保存到设备', p: '添加到手机主屏幕后可整体保存，没有网络也能学习',
          alt: { k: '设备', h: '手机与电脑通用', p: '所有课程在手机和电脑的浏览器里都能学习，无需安装' } }
      ]
    },
    how: {
      label: '学习方式',
      rows: [
        { h: '由浅入深', p: '每门课一条主线，每节课建立在上一节之上，从第一直觉走到专业水平', f: '{count} 条主线 · {stages} 个阶段' },
        { h: '动手演示', p: '每节课配有浏览器内的互动演示，哈希、签名、盈亏与拍卖都是真实计算', f: '{demos} 个演示' },
        { h: '本地优先', p: '课程在浏览器里运行，无需安装。进度留在本机，不上传', f: '无需账号 · 可离线', fAlt: '无需账号 · 无需安装' }
      ]
    },
    more: {
      label: '社区与公司',
      base: { k: '社区', name: '水滴基地', line: '面向公众的免费会员制 AI 社区' },
      labs: { k: '公司', name: 'Droplet Labs', line: 'AI 原生的研究与部署公司' }
    },
    offline: {
      label: '离线',
      save: '保存全部课程，供离线使用',
      saving: '正在保存离线副本…',
      updating: '正在检查更新…',
      saved: '已可离线使用',
      update: '检查更新',
      remove: '删除',
      confirmRemove: '再点一次确认删除',
      removed: '离线副本已删除',
      upToDate: '已是最新版本',
      failed: '有 {n} 个文件没有保存成功，请在网络稳定时点「检查更新」',
      error: '保存中断了，请检查网络后重试',
      needNet: '请先连上网络再保存',
      iosHint: 'iPhone 上：点「分享」，选「添加到主屏幕」，从主屏幕打开后再保存',
      paths: '{n} 门课程'
    },
    foot: {
      courses: '课程', community: '社区', company: '公司', legal: '法律条款',
      base: '水滴基地', paths: 'Droplet Paths', about: '关于', contact: '联系我们',
      privacy: '隐私政策', terms: '使用条款',
      rights: '© 2026 Droplet Technology Limited',
      note: '仅供教育，不构成投资建议',
      top: '返回顶部'
    }
  }
};
