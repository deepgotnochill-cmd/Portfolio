import type {Entry} from './profile'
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
