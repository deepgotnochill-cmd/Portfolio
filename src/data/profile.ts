export const profile = {
 name:"Deep Datta Chaudhury", github:"https://github.com/deepgotnochill-cmd",
 spotify:"https://open.spotify.com/user/bjpgwhzk99bmjs697z0xp0q6r", linkedin:"https://www.linkedin.com/in/deep-datta-chaudhury-99a7743a1/", youtube:"https://www.youtube.com/channel/UCpAsa2RpG9uIiXG6BPauzsQ", instagram:"https://www.instagram.com/deep.logarithm/", email:"dattachaudhurydeep17@gmail.com",
 duolingo:{username:"",url:"",streakDays:0,totalXp:0,learning:"Japanese"},
 birthDate:"2008-02-01", hometown:"Siliguri, West Bengal", bio:"Code. Learn. Improve. Repeat.", stats:{repos:8,stars:8,contributions:352,badge:"Quickdraw",followers:846,connections:"500+"}, rank:187, goal:8.5, available:true,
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
export const filters=['AI & ML','Full-Stack','Hardware & IoT','Games & CV','Coursework'] as const
export type Project=Entry & {slug:string,category:typeof filters[number],field:string,problem:string,solution:string,architecture:string[],live?:string,stars?:number}
export type Video=Entry & {videoId:string,duration:string}
