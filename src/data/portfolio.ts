export const profile = {
 degrees:[
   {title:'B.Sc. (Hons.) in Electronics',focus:'Semiconductor physics, embedded systems and hardware-software co-design.',school:'Deen Dayal Upadhyaya College, University of Delhi'},
   {title:'B.Sc. (Hons.) in Data Science & AI',focus:'Machine learning, statistical modeling and Python/C++ systems.',school:'IIT Guwahati'}
 ],
 telemetry:'NEW DELHI ↔ IIT GUWAHATI · B.SC. ELECTRONICS & DS/AI',
 focus:[
   {title:'Reading code',body:'I’m building Revlyth so I can trace an AI explanation back to the exact lines of code behind it.',slug:'revlyth'},
   {title:'Reading signals',body:'With Team Aqua, I’m exploring how changes in flow and pressure can help locate a leak along a water pipeline.',slug:'aquanova'}
 ],
 name:"Deep Datta Chaudhury", github:"https://github.com/deepgotnochill-cmd",
 spotify:"https://open.spotify.com/user/bjpgwhzk99bmjs697z0xp0q6r", linkedin:"https://www.linkedin.com/in/deep-datta-chaudhury-99a7743a1", youtube:"https://www.youtube.com/channel/UCpAsa2RpG9uIiXG6BPauzsQ", instagram:"https://instagram.com/deep.logarithm", email:"dattachaudhurydeep17@gmail.com",
 duolingo:{username:"",url:"",streakDays:0,totalXp:0,learning:"Japanese"},
 age:18, location:"New Delhi, India", githubHandle:"deepgotnochill-cmd", instagramHandle:"@deep.logarithm", spotifyHandle:"Deepx69", status:"Open to AI, Systems & Research Collaborations — DM or Email", hometown:"Siliguri, West Bengal", bio:"Code. Learn. Improve. Repeat.", stats:{repos:8,stars:8,contributions:352,badge:"Quickdraw",followers:846,connections:"500+"}, goal:"Building Revlyth, Bahi Atlas & The Deep Archive", available:true,
 description:"Deep Datta Chaudhury (@deepgotnochill-cmd) builds Revlyth, Bahi Atlas and AquaNova. Explore his AI, software and robotics projects at IIT Guwahati and the University of Delhi."
}
export const socials=Object.entries({GitHub:profile.github,LinkedIn:profile.linkedin,YouTube:profile.youtube,Duolingo:profile.duolingo.url,Instagram:profile.instagram}).filter(([,url])=>url.startsWith("https://"))
export const skills={
 Languages:"C, C++ (DSA, LeetCode, HackerRank), Python, JavaScript, TypeScript",
 "Frontend & 3D":"React, Next.js, Tailwind CSS, Framer Motion, Three.js, WebGL",
 "Backend & data":"FastAPI, Node.js, REST APIs, PostgreSQL, Prisma, pgvector",
 "AI & vision":"LLMs, RAG, Gemini API, OpenCV, MediaPipe",
 "Hardware & robotics":"ESP32, Microcontrollers, Sensors, CoppeliaSim, PID, LQR",
 "Design & tools":"Figma-style UI, Canva, SVG, Unity, Git, GitHub, PowerShell, GitHub Pages, Cloudflare Workers"
}
export type Entry={title:string,summary:string,tags:string[],url?:string,image?:string,year?:string}
export const filters=['AI & ML','Full-Stack','Embedded & IoT','AI & Computer Vision','Robotics','Games & CV','Coursework'] as const
export type Project=Entry & {id?:string,subtitle?:string,repoUrl?:string,liveUrl?:string,slug:string,category:typeof filters[number],field:string,problem:string,solution:string,architecture:string[],live?:string,stars?:number}
export type Video=Entry & {videoId:string,duration:string}


export const projects:Project[]=[
  {
    slug: "revlyth",
    title: "Revlyth",
    stars: 4,
    year: "2026",
    category: "AI & ML",
    field: "AI & Developer Tools",
    summary: "An AI-powered GitHub repository intelligence platform. Explore commit history and interactive file maps, then follow each source citation to the exact revision it references.",
    problem: "A list of commits tells you which files changed. It takes more digging to see what those changes mean for a project.",
    solution: "Revlyth, formerly DevLens AI, pairs AI explanations with repository structure, maintenance signals and branch or commit comparisons in a monochrome workspace.",
    architecture: [
      "GitHub repository and comparison data",
      "FastAPI analysis and retrieval with PostgreSQL and pgvector",
      "Next.js interface for exploring findings and changes"
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "pgvector"
    ],
    url: "https://github.com/deepgotnochill-cmd/Revlyth",
    live: "https://deepgotnochill-cmd.github.io/Revlyth/",
    subtitle: "AI-Powered GitHub Repository Intelligence Platform"
  },
  {
    slug: "bahi-atlas",
    title: "BahiAtlas",
    live: "https://deepgotnochill-cmd.github.io/BahiAtlas/",
    stars: 1,
    year: "2026",
    category: "Full-Stack",
    field: "FinTech & full-stack",
    summary: "A personal finance ledger inspired by the Indian bahi-khata, with decisions calculated down to the paise.",
    problem: "Rounding errors can creep into totals when software treats rupees as floating-point values.",
    solution: "Both editions represent money in integer paise. The ledger connects each transaction to the financial decisions it affects.",
    architecture: [
      "Transaction entry in Next.js",
      "Integer-paise calculations shared across editions",
      "Browser storage or authenticated persistence with NextAuth, Prisma and PostgreSQL",
      "Recharts ledger views"
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Framer Motion"
    ],
    url: "https://github.com/deepgotnochill-cmd/BahiAtlas",
    subtitle: "Neo-Bahi-Khata Indian Personal Finance Platform"
  },
  {
    slug: "aquanova",
    title: "AquaNova",
    url: "https://github.com/deepgotnochill-cmd/32BASED-Water-Leak-Detection-System",
    year: "2026",
    category: "Embedded & IoT",
    field: "Embedded & IoT",
    summary: "Smart ESP32-based water pipeline leak detection and localization system featuring real-time flow/pressure anomaly logic and an interactive 3D pipeline simulation dashboard.",
    problem: "A change in water flow at one point gives little information about where a leak might be.",
    solution: "Compare readings across ESP32 nodes to narrow the search to a section of pipe and highlight it on a 3D simulation dashboard.",
    architecture: [
      "ESP32 edge sensor polling & differential pressure threshold localization",
      "Real-time 3D pipeline twin rendering node-level leak coordinates",
      "Designed for municipal & campus distribution fault prevention (IIC-DDUC SIH Ideathon)"
    ],
    tags: [
      "ESP32",
      "C++",
      "IoT Telemetry",
      "3D Web Dashboard",
      "Signal Processing"
    ],
    subtitle: "ESP32 Water Pipeline Leak Detection & 3D Telemetry Dashboard",
    live: "https://deepgotnochill-cmd.github.io/32BASED-Water-Leak-Detection-System/"
  },
  {
    slug: "hand-frame-ar-studio",
    title: "Hand Frame AR Studio",
    year: "2026",
    category: "AI & Computer Vision",
    field: "AI & Computer Vision",
    summary: "Low-latency browser-based augmented reality studio that tracks 21-point hand landmarks in real time to frame, manipulate, and composite spatial overlays without native installs.",
    problem: "Animated text needs a stable reference in the camera image as your hands move.",
    solution: "Use the thumb and index landmarks to define a frame for the lettering on each update.",
    architecture: [
      "Real-time webcam landmark inference with gesture-state debouncing",
      "Zero-install WebGL/Canvas spatial framing pipeline",
      "Sub-frame coordinate smoothing for jitter-free AR manipulation"
    ],
    tags: [
      "Computer Vision",
      "Hand Landmark Tracking",
      "WebGL / Canvas",
      "JavaScript"
    ],
    url: "https://github.com/deepgotnochill-cmd/hand-frame-ar-studio",
    subtitle: "Browser-Native Computer Vision & Spatial AR Canvas",
    live: "https://deepgotnochill-cmd.github.io/hand-frame-ar-studio/"
  },
  {
    slug: "e-yantra",
    title: "e-Yantra Robotics (eYRC 2026-27)",
    image: "/e-yantra.png",
    year: "2026–27",
    category: "Robotics",
    field: "IIT Bombay · Robotics",
    subtitle: "IIT Bombay Autonomous Robotics & CoppeliaSim Control Pipeline",
    summary: "As a participant in IIT Bombay’s e-Yantra Robotics Competition, I study how to balance a rotary inverted pendulum in CoppeliaSim.",
    problem: "The pendulum tips away from vertical even after a small disturbance. The rotating arm has to correct the motion without driving it into a larger swing.",
    solution: "I compare PID and LQR control in simulation and tune the response using the angle and velocity of the pendulum.",
    architecture: [
      "Read joint positions and angular velocities from CoppeliaSim",
      "Compute a corrective motor command with PID or state feedback",
      "Compare settling time and overshoot across simulation runs"
    ],
    tags: [
      "CoppeliaSim",
      "Python",
      "PID",
      "LQR"
    ]
  },
  {
    slug: "the-mask-within",
    title: "The Mask Within",
    image: "/the-mask-within.png",
    year: "2024–2025",
    stars: 3,
    url: "https://github.com/deepgotnochill-cmd/the-mask-within",
    category: "Games & CV",
    field: "Game development",
    summary: "A school survival horror game with state-machine enemy AI in Unity.",
    problem: "How can an interactive environment sustain tension while giving the player control?",
    solution: "I explored that question through a school game project, building a playable survival horror experience in Unity.",
    architecture: [
      "Player input",
      "C# enemy state machine and gameplay logic",
      "On-screen feedback"
    ],
    tags: [
      "Unity",
      "C#",
      "Survival horror"
    ],
    subtitle: "Unity & C# Survival-Horror Game"
  },
  {
    slug: "cs50-python",
    title: "CS50 Python & Smart Expense CLI",
    year: "2026",
    category: "Coursework",
    field: "Programming",
    url: "https://github.com/deepgotnochill-cmd/cs50-python",
    tags: [
      "Python"
    ],
    summary: "Harvard CS50P solutions and my command-line expense tracker.",
    problem: "How can I keep track of spending from a terminal?",
    solution: "I used Python to turn expense entries into a spending summary.",
    architecture: [
      "Command-line input",
      "Expense processing",
      "Spending summary"
    ]
  },
  {
    slug: "cpp-practice",
    title: "C++ DSA & Problem Solving",
    year: "2026",
    category: "Coursework",
    field: "Programming",
    url: "https://github.com/deepgotnochill-cmd/cpp-practice",
    tags: [
      "C++",
      "STL"
    ],
    summary: "Competitive programming practice using the C++ Standard Template Library.",
    problem: "How can I turn a problem statement into a suitable algorithm?",
    solution: "I practise matching data structures and STL operations to the input constraints.",
    architecture: [
      "Problem constraints",
      "Container selection and algorithm",
      "Computed output"
    ]
  },
  {
    slug: "c-programming-practice-iitg",
    title: "C Programming — IIT Guwahati",
    year: "2026",
    category: "Coursework",
    field: "Programming",
    url: "https://github.com/deepgotnochill-cmd/c-programming-practice-iitg",
    tags: [
      "C"
    ],
    summary: "My C lab coursework for Data Science & AI at IIT Guwahati.",
    problem: "How do I turn lab requirements into working C programs?",
    solution: "I break each exercise into inputs, processing steps and expected outputs.",
    architecture: [
      "Lab specification",
      "C implementation",
      "Output checks"
    ]
  }
]


export const topics=['AI & GenAI','Cloud & Low-Code','Core CS & Finance'] as const
type Topic=typeof topics[number]
export type Credential=Entry & {topic?:Topic,credential?:string,archive?:boolean}
const [ai,cloud,core]=topics
const academy='https://academy.openai.com/public/certificate/'
export const certificates:Credential[]=[
 {title:'AI for All: From Basics to GenAI Practice',summary:'NVIDIA',year:'Dec 2026',topic:ai,tags:['Generative AI','Artificial Intelligence (AI)'],archive:false},
 {title:'Academy Accreditation - Generative AI Fundamentals',summary:'Databricks',year:'Dec 2026',topic:ai,credential:'203093650',tags:['Generative AI'],archive:false},
 {title:"CS50's Introduction to Programming with Python",summary:'Harvard University',year:'Nov 2026',topic:core,credential:'0eaf891c-6f32-4ce5-8cfa-d349eb9acd11',tags:['Python','OOP','APIs']},
 {title:'Embedded 101 Workshop',summary:'Robotics Club, DDUC',year:'Sep 2026',topic:core,tags:['Embedded Systems'],archive:false},
 {title:'AI for Modern Data Analytics: From Generative AI to Agentic AI',summary:'Deen Dayal Upadhyaya College, University of Delhi',topic:ai,tags:['Generative AI','AI','Data Analytics'],archive:false},
 {title:'IIT Guwahati BSc (Hons.) DS & AI Orientation Course',summary:'IIT Guwahati (Coursera)',year:'Sep 2026',topic:core,credential:'CTY1FZZOYGZ4',tags:['DS & AI'],archive:false},
 {title:'Computer Engineering and Technology',summary:'Nestlé',year:'Jul 2026',topic:core,credential:'certificate_2396261784867770.pdf',tags:['Emerging Technologies','Computer Engineering']},
 {title:'NESTGEN 2026 Finance & Entrepreneurship',summary:'Nestlé',year:'Jul 2026',topic:core,credential:'certificate_24009751784867776.pdf',tags:['Finance','Business Analysis','Auditing']},
 {title:'App Building with AppSheet',summary:'Google',year:'Jul 2026',topic:cloud,credential:'25537754',tags:['AppSheet No-Code App Development']},
 {title:'Arcade Trail: Google Workspace Administration',summary:'Google',year:'Jul 2026',topic:cloud,credential:'25318702',tags:['Google Workspace']},
 {title:'Arcade Adventure: Low-Code Development',summary:'Google',year:'Jul 2026',topic:cloud,credential:'25282705',tags:['Cloud Computing']},
 {title:'Agents and Workflows',summary:'OpenAI',year:'Jun 2026',topic:ai,credential:'un4focpnsi',url:academy+'un4focpnsi',tags:['OpenAI Codex']},
 {title:'Applied AI Foundations',summary:'OpenAI',year:'Jun 2026',topic:ai,credential:'3lc6azmm3t',url:academy+'3lc6azmm3t',tags:['AI Workflows']},
 {title:'AI Foundations',summary:'OpenAI',year:'Jun 2026',topic:ai,credential:'5c4ujxgo80',url:academy+'5c4ujxgo80',tags:['LLMs','AI Problem Solving']},
 {title:'Gemini Certified University Student',summary:'Google for Education',year:'Dec 2025',topic:ai,credential:'168156616',tags:['Gemini']},
 {title:'Tata — GenAI Powered Data Analytics Job Simulation',summary:'Forage',year:'Dec 2025',topic:ai,credential:'9M9wyz26LPcPuTwfP',tags:['GenAI','Analytics']}
]
export const coursework:Credential[]=[
 {title:'Leadership Development',summary:'Oxford Saïd · Audit track',tags:['Leadership']},
 {title:'C++ DSA',summary:'PW · Coursework',tags:['C++','DSA']}
]


export const videos:Video[]=[]


export const extracurriculars:Entry[]=[
{title:"Smart India Hackathon",summary:"Team leader, Team Aqua",year:"2026",tags:["IoT"]},
{...projects.find(p=>p.slug==='e-yantra')!},
{title:"Kalraav",summary:"Selected IT team member, DDUC, University of Delhi",year:"2027",tags:["Web"]},
{title:"The Deep Archive",summary:"Creator · Programming, robotics and university life on YouTube",tags:["Video"]}
]


export const music = [
  {"title":"Can't Hold Us","artist":"Macklemore, Ryan Lewis, Ray Dalton","id":"3bidbhpOYeV4knp8AIu8Xn","art":"98a02fef3a8b1d80a0f164ec"},
  {"title":"Dilhaara","artist":"OutStation","id":"43RMan6JJampgJy3u7Dqjj","art":"526cfac8f8611e98b178cefa"},
  {"title":"Darkhaast","artist":"Mithoon, Arijit Singh, Sunidhi Chauhan","id":"1awtp7rf6ajhGY9BgzCHeZ","art":"e7fe7d656750737e8d369f95"},
  {"title":"One Kiss","artist":"Calvin Harris, Dua Lipa","id":"7ef4DlsgrMEH11cDZd32M6","art":"d09f96d82310d4d77c14c108"},
  {"title":"Yellow","artist":"Coldplay","id":"3AJwUDP919kvQ9QcozQPxg","art":"9164bafe9aaa168d93f4816a"},
  {"title":"Reflections","artist":"The Neighbourhood","id":"2xql0pid3EUwW38AsywxhV","art":"9b6ac98a52f62d5cb473da40"},
  {"title":"Those Eyes","artist":"New West","id":"50x1Ic8CaXkYNvjmxe3WXy","art":"1bb5dc21200bfc56d8f7ef41"},
  {"title":"Line Without a Hook","artist":"Ricky Montgomery","id":"5NvOZCjZaGGGL597exlQWv","art":"5d0b970342518ac22be8e844"},
  {"title":"Car's Outside","artist":"James Arthur","id":"0otRX6Z89qKkHkQ9OqJpKt","art":"f740f5f279648d0a1147e6a6"},
  {"title":"Love Me Not","artist":"Ravyn Lenae","id":"1UNEuG9DYOWiikf00ayr52","art":"33b05d358247bbe9971370f2"},
  {"title":"No Lie","artist":"Sean Paul, Dua Lipa","id":"48QmG1dfvMuYLxMPt7KSRA","art":"2d564195ed3dd7b70d64862c"},
  {"title":"Danza Kuduro","artist":"Lucenzo, Don Omar","id":"0rCxlp7KdpW1JR8uG6Uno0","art":"e735b1d6f3b7d27654794d44"},
  {"title":"Jeno Tomari Kache","artist":"Ash King, Arindom, Prasen","id":"6Q0LyDux0ZBbuxWfCKxg7V","art":"bef9f48f1c15ddeb53348d64"},
  {"title":"Theher Ja","artist":"Garvit - Priyansh","id":"62G4WNFaG4HlsD5it4kgsw","art":"b9b56a91fa328950bc1b05ac"},
  {"title":"Tenu Sang Rakhna","artist":"Achint, Arijit Singh, Anumita Nadesan","id":"67oNO9GjcDn7NO08lg08jj","art":"e461b9dfdf50466bc608a280"},
  {"title":"Samjhawan","artist":"Jawad Ahmad, Shaarib Toshi, Arijit Singh","id":"0rk2X5TAhraBC5aCIXK2Rq","art":"8a7ae7092464f6685355dc3c"},
  {"title":"Dream Lantern (Hindi Version)","artist":"Anny K","id":"01XizpywBhoFOGAjwyeVic","art":"75a6e70c17b0dd2a6fdb2de6"},
  {"title":"Bin Tere","artist":"Vishal-Shekhar, Shafqat Amanat Ali, Sunidhi Chauhan","id":"3bZPdEskcnMdepwCaDSJRl","art":"1992dd7b33baf5887ea4a1ec"},
  {"title":"Safar","artist":"Bayaan, Sherazam","id":"0q4442eIt44kTWEhkoTlh8","art":"b0e468596edd122e283259db"},
  {"title":"Rabba","artist":"Mohit Chauhan","id":"5jOHD4c6UayVZn9Xm7IvyO","art":"2317f776cff461790cba7222"}
] as const



for(const p of projects) Object.assign(p,{id:p.slug,repoUrl:p.url,liveUrl:p.live})
export const categories=['Projects','Certificates','Activities','Videos'] as const
export type Kind=typeof categories[number]
export type RecordItem=Entry & {
 kind:Kind
 repoUrl?:string
 liveUrl?:string
 slug?:string
 field?:string
 credential?:string
 demo?:string
}
export const featured=['revlyth','bahi-atlas','aquanova','hand-frame-ar-studio','e-yantra','the-mask-within']
export const highlights=featured.map(slug=>projects.find(p=>p.slug===slug)!)
export const entries:RecordItem[]=[
 ...projects.filter(p=>p.slug!=='e-yantra').map(p=>({...p,kind:'Projects' as const,demo:featured.includes(p.slug)?p.slug:undefined})),
 ...[...certificates.filter(c=>c.archive!==false),...coursework].map(c=>({...c,kind:'Certificates' as const,
  summary:c.summary==='OpenAI'?'OpenAI Academy':c.summary==='Harvard University'?'Harvard CS50P':c.summary,
  title:c.summary==='Harvard University'?'Introduction to Programming with Python':c.title})),
 ...extracurriculars.map((a):RecordItem=>a.title==='The Deep Archive'
  ?{...a,kind:'Videos',url:profile.youtube,demo:'youtube',tags:['YouTube','Programming','Robotics','University life']}
  :{...a,kind:'Activities',demo:'slug' in a && a.slug==='e-yantra'?'e-yantra':undefined}),
 ...videos.map(v=>({...v,kind:'Videos' as const,url:v.url||'https://www.youtube.com/watch?v='+v.videoId}))
]
export function normalize(value:string){
 return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[–—]/g,'-')
}
export const catalog=entries.map((item,index)=>({
 item,index,
 search:normalize([item.title,item.kind,item.summary,item.year,item.field,"subtitle" in item?item.subtitle:"",item.credential,...item.tags,
 'category' in item?item.category:''].join(' '))
}))

export const interests=[
 ['Football','FC Barcelona · Messi','Trophy','I play football and follow Barça and Lionel Messi.'],
 ['Fitness','Consistency','Activity','Running and strength training are part of my routine.'],
 ['Gaming','Story & strategy','Gamepad2','Survival horror led me to build The Mask Within in Unity.'],
 ['Anime','Kimi ni Todoke · Blue Box','Film','Another favourite is The Fragrant Flower Blooms with Dignity.'],
 ['YouTube','The Deep Archive','Youtube','Programming, robotics and university life, from filming to editing.'],
 ['Languages','BN · EN · HI · JP N5','Languages','Native Bengali, professional English and Hindi. I’m studying Japanese for JLPT N5.']
] as const
