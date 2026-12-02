// Everything on the page, from the PhD CV. Short lines show first; the full detail sits behind "More".
export const statement = 'I am interested in interpretability and trustworthy AI, especially causal analysis of what language models and robot policies learn in context.';
export const education = [
  { school: 'New York University', degree: 'M.S. in Computer Science', grade: 'GPA 3.87/4.0', date: 'May 2026', place: 'New York, NY' },
  { school: 'Indian Institute of Engineering Science and Technology (IIEST), Shibpur', degree: 'B.Tech. in Computer Science and Technology', grade: 'GPA 8.8/10.0', date: 'June 2024', place: 'Shibpur, India' },
];

// refs point at entries of `papers` (1-based)
export const research = [
  { title: 'Function Vectors for In-Context Robot Policies', org: 'New York University', advisor: 'Prof. Mengye Ren', date: 'Feb 2026 – Present', status: 'Preparing for ICML 2027',
    summary: 'Can a robot policy’s ability to learn from demonstrations be compressed into a single “function vector,” as it can in language models?',
    stats: [['0.070', 'action error with the vector alone, no demonstrations'], ['0.058', 'with full demonstrations'], ['0.16', 'with neither']],
    points: [
      ['Studied in-context learning in the In-Context Robot Transformer (ICRT).'],
      ['Built prompts that mixed demonstrations of several tasks in scenes where more than one task was valid, and ran spectral clustering on the policy’s attention at every layer. The policy grouped demonstrations by shared motion, such as poking or pick-and-place, rather than by task or object.'],
      ['Extracted function vectors from the attention heads with the largest causal effect on actions and injected them with no demonstrations. Offline on ICRT’s released trajectories, mean absolute error on unseen tasks sharing the vector’s motion was 0.070, against 0.058 with full demonstrations and 0.16 with neither.'],
      ['Found much weaker transfer to tasks that shared only objects (0.098), suggesting the policy encodes how to move more than what it is moving.'],
    ] },
  { title: 'Neutralizing Ideological Bias in Multimodal News', org: 'IIEST Shibpur', advisor: 'Prof. Jaya Sil', date: 'Sep 2023 – Jun 2024', status: 'Published in ACM TKDD, co-first author',
    summary: 'Finding the slanted sentences in a news article and rewriting only those, using both the text and the photograph beside it.',
    stats: [['4–13 pts', 'neutralization accuracy over prior methods'], ['58.4%', 'less lexical bias on average'], ['≈7 pts', 'lost when the image is removed']],
    points: [
      ['Built a text-only system for detecting and rewriting biased news with domain-adaptive pre-training and multi-task learning, raising RoBERTa’s bias-classification F1 from 0.62 to 0.66, with a GPT-2 rewriter further trained on the Wiki Neutrality Corpus. Presented at FTC 2024.', 2],
      ['Extended it into CANDOR, a multimodal framework that finds the slanted sentences and rewrites only those, using the text and the photograph beside it.', 1],
      ['Designed its Vision-Text Context Transformer (VT-CT), which mixes image features into the keys and values of a language model’s attention through a learned per-token gate.', 1],
      ['Co-developed BIASLENS, ideology-aware pre-training with a story-level objective that keeps the model from identifying outlets by their phrasing.', 1],
    ] },
  { title: 'Deep Learning for RSA Side-Channel Analysis', org: 'IIEST Shibpur', advisor: 'Prof. Malay Kule', date: 'Jan – May 2023',
    summary: 'Can learned representations catch adversarial behavior and hidden leakage in cryptographic systems that rule-based defenses and standard statistical tests miss?',
    stats: [['64%', 'fewer errors than the strongest classical baseline']],
    points: [
      ['Framed attack detection on an RSA decryption oracle as sequence modeling over adaptive adversaries who blend into benign traffic. Transformers made 64% fewer errors than the strongest classical baseline and caught attacks earlier in the session.'],
      ['Trained CNN side-channel attacks that outperformed classical template attacks against protected implementations, confirming that passing standard leakage certification (TVLA) does not imply resistance to learned adversaries.'],
      ['Built a learned cost model that generalizes to unseen key sizes and selects near-optimal exponentiation configurations.'],
    ] },
];

export const scholar = 'https://scholar.google.com/citations?user=bbjo5McAAAAJ&hl=en';
// figures are taken from the papers themselves
export const papers = [
  { year: '2026', venue: 'ACM Transactions on Knowledge Discovery from Data, 20(3), 1–69', doi: '10.1145/3789258', note: 'Full-length Transactions article · co-first author',
    title: 'Breaking Bias: A Context-Aware Multimodal Framework for Detecting and Neutralizing Ideological Bias in News',
    authors: ['A. Mitra*', 'R. Majumdar*', 'R. Das*', 'A. Saha*', 'J. Paul', 'S. Mondal', 'J. Sil'],
    image: '/publications/candor-architecture.webp', w: 1100, h: 1363, fig: 'Fig. 9 from the paper: the CANDOR architecture. BIASLENS ideology features and ViT image features meet the news text in cross-modality attention before the LLM rewrites it.',
    alt: 'Architecture diagram of CANDOR: biased news text, BIASLENS ideology output and an image feed linear layers and two context-aware cross-modality attention blocks, joined in an information aggregator, then a bias detector, a large language model and a second bias detector' },
  { year: '2024', venue: 'Proceedings of the Future Technologies Conference (FTC 2024), Springer, 424–443', doi: '10.1007/978-3-031-73125-9_27',
    title: 'A Deep Learning Framework for Classifying and Mitigating Bias in News Reporting',
    authors: ['A. Mitra', 'R. Das', 'J. Paul', 'R. Majumder', 'A. Saha', 'N. Sengupta', 'J. Sil'],
    image: '/publications/ftc-gpt2-debiasing.webp', w: 1400, h: 889, fig: 'Fig. 3 from the paper: the fine-tuned GPT-2 that rewrites an extracted news article without its bias.',
    alt: 'Diagram of a fine-tuned GPT-2: an extracted news article is tokenized, passed with positional encoding and a look-ahead mask through N decoder layers, and an unbiased news generation head produces the output tokens' },
];

export const projects = [
  { title: 'JEPA World Model', org: 'New York University', course: 'Deep Learning, Prof. Yann LeCun', date: 'Jan – May 2025', status: '4th of 40 teams', links: [['Code', 'https://github.com/rivu-nyu/NYU-DL-Course-Competition']],
    summary: 'An action-conditioned JEPA world model, built in a team of three, that predicts future latent states from one starting frame and a sequence of actions, without reconstructing pixels.',
    points: [
      'Designed a dual-stream CNN encoder that processes the agent and the walls separately, and a GRU predictor unrolled on its own predictions in training and evaluation (1.9M parameters).',
      'Prevented representation collapse with VICReg at every predicted timestep, using one shared encoder for inputs and targets instead of a separate target network.',
      'Probed the latents for agent position with a 2-layer MLP: MSE 2.04 on familiar trajectories, rising 2.8–3.6× when the agent hit walls, met unseen wall positions or followed long expert rollouts.',
    ] },
  { title: 'CuriosityWM: How Data Coverage Shapes World Models', org: 'New York University', course: 'Reinforcement Learning, Prof. Lerrel Pinto', date: 'Sep – Dec 2025', status: '78% PushT success', links: [['Project page', 'https://rivu-nyu.github.io/curiosity-wm/'], ['Code', 'https://github.com/rivu-nyu/curiosity-wm']],
    summary: 'Do world models need more experience, or the right experience? A study of how collected data shapes latent dynamics and planning in DINO-WM and DreamerV3.',
    points: [
      'Built a contact-aware online exploration pipeline that reaches 78% PushT planning success with no offline data, 2.2× a random-data baseline.',
      'At a fixed 25k transitions, raising contact coverage lifted success from 44% to 71%, beating a dataset twice the size and roughly halving contact-dynamics prediction error.',
      'Separated the data that learns dynamics from the data that learns the policy in DreamerV3, improving Breakout return by 21%.',
    ] },
];

export const experience = [
  { org: 'Blue Flame Labs', role: 'AI Engineer', date: 'Sep 2026 – Present', result: '88% task success; 95% of outputs pass schema validation.', points: [
    'Built LLM orchestration pipelines on GPT-4o-mini that turn natural-language requests into multi-step business workflows, reaching 88% task success on an internal evaluation set.',
    'Developed generative-UI and structured-output modules that turn user queries into interactive pages and tables, with 90% of generated UIs rated correct.',
  ] },
  { org: 'Arya.ai', role: 'Machine Learning Research Scientist Intern', date: 'May – Aug 2024', result: '60% less peak GPU memory and 20% more throughput than FP16.', points: [
    'Compared GPTQ, AWQ, LLM.int8 and NF4 quantization on Llama-2-7B and Mistral-7B to find configurations that cut peak GPU memory by 60% and raised generation throughput by 20%.',
    'Fine-tuned with LoRA and QLoRA across MedQA, PubMedQA, LEDGAR and SQuAD 2.0, benchmarking against five open-source LLMs.',
    'Ablations showed 4-bit QLoRA within 1 point of FP16 LoRA on MedQA (55% vs. 56%), up from 47% for the quantized pretrained model.',
  ] },
  { org: 'PricewaterhouseCoopers', role: 'Machine Learning Intern', date: 'May – Aug 2023', result: '91% accuracy across eight languages; misrouted queries cut from 9% to 4%.', points: [
    'Compared translation-based and native multilingual intent classification with BERT and mBERT on 20,000 tax queries in eight languages and 15 intents: 91% accuracy, 0.89 macro F1.',
    'Raised topic coherence from 0.42 to 0.61 with BERTopic over LDA, at 0.84 topic diversity.',
    'Confidence-based rejection and sentiment-aware escalation cut misclassification among routed queries from 9% to 4% while keeping 85% coverage.',
  ] },
  { org: 'Presto Automation', role: 'Data and Analytics Intern', date: 'May – Aug 2022', result: 'Forecast error (sMAPE) down from 18.4% to 12.6%.', points: [
    'Segmented restaurant customers with K-means, DBSCAN and Gaussian mixtures on RFM features, settling on five segments (silhouette 0.61).',
    'Forecast 14-day demand with ARIMA, SARIMA and exponential smoothing under rolling-window validation, cutting sMAPE from 18.4% to 12.6% and peak-period RMSE by 24%.',
  ] },
];

export const teaching = [
  ['New York University', [['Deep Learning', 'DS-GA 1008', 'Prof. Yann LeCun and Prof. Alfredo Canziani'], ['Fundamentals of Natural Language Processing', 'DS-GA 1011', 'Prof. Eunsol Choi'], ['Reinforcement Learning', 'DS-GA 3001', 'Prof. Jeremy Curuksu'], ['Data Structures and Algorithms', 'CSCI-UA 102', 'Prof. Anasse Bari']]],
  ['IIEST Shibpur', [['Nature Inspired Algorithms', 'CSC3221', 'Prof. Malay Kule']]],
];

export const achievements = [
  ['Top 3 of 40+ teams', 'Qualcomm AI Hackathon: PaperCAD Edge, on-device sketch-to-CAD', 'Dec 2025'],
  ['4th of 40 teams', 'NYU Deep Learning Research Competition (JEPA world model)', 'May 2025'],
  ['Top 3 of cohort', 'Merit-based branch transfer to Computer Science and Technology, IIEST Shibpur', 'Sep 2021'],
  ['Scholarship', 'Central Government of India Scholarship for academic excellence', '2020 – 2024'],
];

export const skills = [
  ['Methods', ['Interpretability (function vectors, causal analysis of attention heads)', 'self-supervised learning (JEPA, VICReg)', 'world models (DINO-WM, DreamerV3)', 'multimodal transformers', 'LoRA and QLoRA', 'LLM quantization (GPTQ, AWQ, LLM.int8, NF4)', 'time-series forecasting']],
  ['Programming', ['Python', 'C/C++ (C++17)', 'Java', 'MATLAB', 'JavaScript', 'HTML']],
  ['ML frameworks', ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'XGBoost']],
  ['Data and plotting', ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn']],
  ['Systems and databases', ['Linux', 'PostgreSQL', 'MySQL']],
];

export const hobbies = ['Birding', 'Hiking', 'Graphic and web design'];

const plain = (x) => JSON.stringify(x);
export const knowledge = `Rivujit Das is an AI researcher. Research interests: ${statement} Education: ${plain(education)} Research experience: ${plain(research.map(({ points, ...r }) => ({ ...r, points: points.map((p) => p[0]) })))} Publications: ${plain(papers.map(({ year, venue, title, doi, authors, note }) => ({ year, venue, title, doi, authors, note })))} Selected projects: ${plain(projects)} Industry experience: ${plain(experience)} Teaching assistant for: ${plain(teaching)} Achievements: ${plain(achievements)} Skills: ${plain(skills)} Hobbies: birding, hiking, graphic and web design. GitHub: rivu-nyu. LinkedIn: drivujit. Email: rd3681@nyu.edu.`;

// Offline answers, used when no AI endpoint is configured. The best-scoring topic wins.
const topics = [
  [/\b(interests?|interested|focus|passion\w*|curious|interpretab\w*|trustworthy)\b/g, `Rivujit works on interpretability and trustworthy AI, especially causal analysis of what language models and robot policies learn in context.`],
  [/\b(robot\w*|function vectors?|icrt|in-context|mengye|ren|icml|current\w*|now)\b/g, 'At NYU with Prof. Mengye Ren, Rivujit is asking whether a robot policy’s in-context learning can be compressed into a “function vector,” as in language models. Spectral clustering of the In-Context Robot Transformer’s attention showed it groups demonstrations by shared motion. Injecting function vectors with no demonstrations gave 0.070 action error on unseen tasks, against 0.058 with full demonstrations and 0.16 with neither. The work is being prepared for ICML 2027.'],
  [/\b(papers?|publi\w*|bias\w*|news|tkdd|acm|springer|candor|biaslens|ftc|neutral\w*|jaya|sil)\b/g, 'Two publications on ideological bias in news. “Breaking Bias” (ACM TKDD, 2026, co-first author) introduces CANDOR, which finds slanted sentences and rewrites only those using the article text and its photo; it beat prior methods by 4–13 points in neutralization accuracy and cut lexical bias by 58.4%. The earlier FTC 2024 paper (Springer) classifies and mitigates bias with RoBERTa and a fine-tuned GPT-2.'],
  [/\b(rsa|side-channel|crypto\w*|security|kule|tvla)\b/g, 'With Prof. Malay Kule at IIEST, Rivujit used deep learning for RSA side-channel analysis: transformers made 64% fewer errors than the strongest classical baseline at detecting attacks, and CNN attacks beat classical template attacks even on implementations that pass TVLA certification.'],
  [/\b(jepa|world models?|lecun|curiosity\w*|dreamer\w*|dino-wm|pusht|pinto|projects?|competition)\b/g, 'Two world-model projects at NYU. A JEPA world model for Yann LeCun’s Deep Learning course placed 4th of 40 teams. CuriosityWM, for Lerrel Pinto’s Reinforcement Learning course, showed data coverage matters as much as scale: a contact-aware exploration pipeline reached 78% PushT planning success with no offline data.'],
  [/\b(teach\w*|taught|tas?|assistants?|courses?|class(es)?)\b/g, 'Rivujit has been a teaching assistant at NYU for Deep Learning (Yann LeCun and Alfredo Canziani), Fundamentals of NLP (Eunsol Choi), Reinforcement Learning (Jeremy Curuksu) and Data Structures and Algorithms (Anasse Bari), and at IIEST for Nature Inspired Algorithms (Malay Kule).'],
  [/\b(education|degree|masters?|bachelors?|b\.?tech|college|university|stud(y|ied)|school|iiest|shibpur|gpa)\b/g, 'Rivujit holds an M.S. in Computer Science from New York University (GPA 3.87/4.0, May 2026) and a B.Tech. in Computer Science and Technology from IIEST Shibpur (GPA 8.8/10, June 2024).'],
  [/\b(blue flame|engineer|gpt-4o\w*|orchestration|generative|ui)\b/g, 'Since September 2026 Rivujit has been an AI Engineer at Blue Flame Labs, building GPT-4o-mini orchestration pipelines that turn requests into multi-step workflows (88% task success) and generative-UI modules (90% of UIs rated correct).'],
  [/\b(arya\S*|quanti\w*|gptq|awq|int8|nf4|lora|qlora|compress\w*|inference|llms?)\b/g, 'At Arya.ai, Rivujit compared GPTQ, AWQ, LLM.int8 and NF4 on Llama-2-7B and Mistral-7B, cutting peak GPU memory by 60% and raising throughput by 20%, and showed 4-bit QLoRA comes within a point of FP16 LoRA on MedQA.'],
  [/\b(pwc|pricewaterhouse\w*|tax|multilingual|bert|mbert|intent)\b/g, 'At PwC, Rivujit built multilingual intent classification for 20,000 tax queries in eight languages (91% accuracy) and cut misrouted queries from 9% to 4%.'],
  [/\b(presto\w*|arima|forecast\w*|segment\w*|analytics)\b/g, 'At Presto Automation, Rivujit segmented restaurant customers into five groups and forecast demand, cutting sMAPE from 18.4% to 12.6%.'],
  [/\b(awards?|achievements?|hackathon|qualcomm|scholarship|prizes?)\b/g, 'Top 3 of 40+ teams at the Qualcomm AI Hackathon (Dec 2025), 4th of 40 in the NYU Deep Learning Research Competition (May 2025), a merit-based transfer into Computer Science at IIEST (top 3 of cohort), and a Central Government of India Scholarship (2020–2024).'],
  [/\b(hobb\w*|birds?|birding|hik\w*|design|free time|fun)\b/g, 'Away from research, Rivujit goes birding and hiking, and does graphic and web design, this site included.'],
  [/\b(skills?|languages?|python|pytorch|java|frameworks?|tools?|stack|tech\w*)\b/g, 'Rivujit works in Python, C/C++17, Java, MATLAB and JavaScript, with PyTorch, TensorFlow, Keras, scikit-learn and XGBoost. Methods include interpretability, self-supervised learning, world models, multimodal transformers, LoRA/QLoRA and LLM quantization.'],
  [/\b(contact|e-?mail|hire|hiring|reach|linkedin|github)\b/g, 'You can reach Rivujit at rd3681@nyu.edu, on LinkedIn at linkedin.com/in/drivujit, or on GitHub at github.com/rivu-nyu.'],
  [/\b(experience|jobs?|intern\w*|work(ed)?|career|compan\w*|research(ed)?|nyu)\b/g, 'Research: function vectors for in-context robot policies at NYU (2026–), multimodal news-bias work at IIEST (2023–24, ACM TKDD) and RSA side-channel analysis (2023). Industry: AI Engineer at Blue Flame Labs, and internships at Arya.ai, PwC and Presto Automation. Ask me about any one.'],
  [/\b(who|about|yourself|rivu|rivujit|hello|hi|hey)\b/g, 'I am the phoenix of this valley, an AI guide to the work of Rivujit Das, a researcher in interpretability and trustworthy AI.'],
];
export function localAnswer(q) {
  q = q.toLowerCase(); let best = 0, out = null;
  for (const [re, text] of topics) { const n = (q.match(re) || []).length; if (n > best) { best = n; out = text; } }
  return out || 'I don’t have that one. I can tell you about Rivujit’s research, publications, projects, industry work, teaching, awards, skills or how to get in touch.';
}
