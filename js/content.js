/* ===================================================================
   content.js : ALL the site's content lives in this file.
   Add / hide (visible:false) / reorder (order) anything here and every
   page rebuilds itself. Image paths are relative to the site root.
   =================================================================== */

/* ---------- PROJECTS ----------
   One object per project. Each project page is projects/<slug>.html, and every page is built from the SAME template.
   head   = the project header block (title, picture, Role / Client / Sector / Year (the Sector line is the `category` entry), caption)
   blocks = the content blocks, shown in order. Three kinds:
     {type:"text",  title, text}                          one column of text (e.g. the overview)
     {type:"split", title, text, src?, tall?}             text on the left, one large image on the right
     {type:"grid",  title, sub, items:[{t,d,src?}]}       a heading, then a two-column grid of image cards
   Leave src out to show a grey placeholder box. The "Other projects" block at the bottom builds itself. */
var L1="Lorem ipsum dolor sit amet consectetur. Sit pellentesque nunc ut arcu feugiat nisi. Dui donec arcu suspendisse quam massa adipiscing nunc ultricies. Consectetur quisque interdum a dolor massa libero. Quis id donec sed in. Ultricies enim aliquam nisl cras vestibulum nisi. Tellus erat at dignissim leo duis consequat. Tortor hac bibendum urna facilisis ultrices tristique.";
var L2="Lorem ipsum dolor sit amet consectetur. Ac amet dignissim elit vitae nulla odio leo. Cursus amet fermentum augue tempor blandit in facilisi.";
var L3="Lorem ipsum dolor sit amet consectetur.";
var L4="Lorem ipsum dolor sit amet consectetur. In pulvinar habitasse nibh nulla purus aliquam dui. Aliquam in eget viverra sed. Tincidunt ipsum auctor scelerisque ligula ut vitae amet hendrerit suspendisse.";
var PROJECTS=[
{slug:"digital-advertising",order:10,visible:true,title:"Digital advertising",tag:"Ad campaigns",cardTag:["Ad design","UI design"],thumb:"images/digital-advertising.webp",
 head:{src:"images/digital-advertising.webp",role:"Midweight Designer · Ozone",client:"Various",category:"Various",year:"2024-26",caption:L4},
 blocks:[
 {type:"text",title:"Overview",text:L1},
 {type:"grid",title:"P&O Ferries",sub:L3,items:[{t:"Reactive desktop Skin",d:L2},{t:"Mobile Interscroller",d:L2}]},
 {type:"split",title:"Gamification that serves the brand",text:L1},
 {type:"grid",title:"Jet2 Holidays",sub:L3,items:[{t:"Interactive Video Wrap",d:L2},{t:"Pannable Billboard",d:L2}]},
 {type:"split",title:"Wella Nice‘N Easy",text:L1}
 ]},
{slug:"virgin-money",order:20,visible:true,title:"Virgin Money: Brighter Future Zone",tag:"Website UI",cardTag:["Web design","UI design"],thumb:"images/vm-thumbnail.webp",
 head:{src:"images/vm-hero.webp",role:"Digital Product Designer · Life Moments",client:"Virgin Money",category:"Financial services",year:"2022",caption:"Main dashboard where users can find links to all of the tools and content within the site, and the digital coach, Brightly, to direct them into their next task"},
 blocks:[
 {type:"text",title:"Overview",text:"Brighter Future Zone is a digital investment readiness coach offering targeted guidance for first-time investors, through personalised content, quizzes, tools and next best actions. Designed to support customers to better understand investing and improve their financial capability.|The Brighter Future Zone web app was developed for Virgin Money by Life Moments. As part of the design team on the project I was responsible for UX from early concept stage through to developer hand-off."},
 {type:"split",title:"Digital Coach ‘Brightly’",text:L1,src:"images/vm-digital-coach.webp"},
 {type:"grid",title:"Coaching tools",sub:L3,items:[
  {t:"Financial health check",d:"A simple quiz designed to assess the user’s current financial situation and provide a set of actions for them to address before they should consider investing, with links providing guidance on how to do this."},
  {t:"Inflation poll",d:L2},{t:"Investor quiz",d:L2},{t:"Brighter future goals",d:L2}]},
 {type:"split",title:"Making inflation tangible",text:L1},
 {type:"split",title:"A robust design system",text:L1}
 ]},
{slug:"firsthomecoach",order:30,visible:true,title:"FirstHomeCoach",tag:"Brand & UI",cardTag:["UI design","Brand design"],thumb:"images/firsthomecoach.webp",
 head:{src:"images/firsthomecoach.webp",role:"Digital Product Designer · Life Moments",client:"FirstHomeCoach",category:"Financial services",year:"2021-22",caption:L4},
 blocks:[
 {type:"text",title:"Overview",text:L1},
 {type:"grid",title:"App + website UI",sub:L3,items:[{t:"Personalised content carousel",d:L2},{t:"App onboarding tour",d:L2}]},
 {type:"split",title:"The road to home ownership",text:L1},
 {type:"grid",title:"Digital marketing",sub:L3,items:[{t:"Instagram grid content",d:L2},{t:"Email newsletter",d:L2}]},
 {type:"grid",title:"Printed media",sub:L3,items:[{t:"Flyers",d:L2},{t:"Roller banners",d:L2,src:"images/fhc-roller-banners.webp"}]},
 {type:"split",title:"London Home Show",text:L1,src:"images/fhc-london-home-show.webp"}
 ]},
{slug:"ollyrav-design",order:40,visible:false,title:"ollyravdesign",tag:"Branding",cardTag:["Brand design","Web design"],thumb:"images/ollyrav-design.webp",
 head:{src:"images/ollyrav-design.webp",role:"",client:"",category:"",year:"",caption:""},blocks:[]}
];

/* ---------- ROLES (about section accordion) ---------- */
var ROLES=[
{order:10,visible:true,img:["images/about-ozone.webp"],label:"",role:"Midweight Designer",org:"Ozone | London, UK",years:"2024-present",desc:"As an integral part of Ozone’s in-house creative team, Studiozone, I craft engaging campaigns that connect audiences with content and drive measurable impact for global brands."},
{order:20,visible:true,img:["images/about-life-moments.webp"],label:"",role:"Digital Product Designer",org:"Life Moments | London, UK",years:"2021-2023",desc:"Working in the Design & Ethics team of a fast-paced fintech startup, delivering UX/UI across web and app products, alongside graphic design for B2B marketing collateral."},
{order:30,visible:true,img:["images/about-ollyrav-design.webp"],label:"",role:"Freelance Graphic Designer",org:"ollyravdesign | Remote",years:"2020-2024",desc:"Delivering a wide variety of design solutions spanning web design, logo and brand identity, print collateral, social media content, motion graphics, and video editing."},
{order:40,visible:true,img:["images/about-made.webp"],label:"",role:"Product Design Intern",org:"Made | Antwerp, BE",years:"2020",desc:"A six month internship at one of Belgium's leading strategic product and digital design agencies."},
{order:50,visible:true,img:["images/about-mormedi.webp"],label:"",role:"Industrial Design Intern",org:"Mormedi | Madrid, ES",years:"2018",desc:"A six month internship at a global business innovation and strategic design consultancy based in Madrid."}
];

/* ---------- TESTIMONIALS ---------- */
var QUOTES=[
{order:10,visible:true,text:"Olly is an <b>exceptional collaborator</b>, consistently willing to work closely with cross-functional teams to achieve project goals.",name:"Ben Leonard",role:"CEO, Life Moments"},
{order:20,visible:true,text:"People often talk about <b>attention to detail</b>, but Olly takes it to another level. That pride in his work shows in everything he delivers.",name:"Gwen Glynn",role:"Creative Director, Ozone"},
{order:30,visible:true,text:"Olly made an immediate impact, not only with his <b>excellent attitude</b> and application, but also his capabilities as a designer.",name:"Nick Lendon",role:"Industrial Design Lead, Mormedi"}
];
