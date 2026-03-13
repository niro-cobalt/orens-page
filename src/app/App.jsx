"use client";
// @ts-nocheck
import { useState } from "react";

const eam = [
  {id:"leanix",name:"SAP LeanIX",tagline:"The EAM Incumbent",logo:"🟦",color:"#0070D2",category:"EAM",founded:2012,hq:"Bonn, Germany",employees:"600–800",revenue:"$120–150M+ ARR",financing:"Acquired by SAP ~$1.5B (2023)",threatLevel:5,aiMaturity:3,closestToCobalt:3,
    products:[{name:"Application Portfolio Mgmt",desc:"Core app catalog — all apps with metadata, lifecycle, dependencies."},{name:"SaaS Management Platform",desc:"SaaS discovery — shadow IT, license optimization."},{name:"Cloud Intelligence",desc:"AWS/Azure/GCP resource usage."}],
    whatSetsApart:"Market leader. SAP sales force + Signavio process mining. Default for risk-averse buyers.",
    aiStrategy:"AI chat on catalog. Signavio process mining for SAP-ecosystem event logs. Closest EAM vendor to runtime, but SAP-bounded.",aiGap:"Signavio covers ~10–15% of a bank's landscape (SAP only). Non-SAP, vendor platforms, mainframes invisible.",
    pricing:"Per-user + module. Entry ~$24–30K. Enterprise $100–300K+. Post-SAP: 15–25% hikes.",pricingModel:"Per-user + module",
    geo:{primary:["DE","AT","CH","NO","SE","DK","NL","BE"],secondary:["US","GB","FR"]},geoNote:"DACH fortress. SAP = global distribution.",
    industries:{"Manufacturing":5,"Automotive":5,"Financial Services":3,"Pharma":4,"Retail":4,"Telecom":3,"Energy":2},
    icp:"5K–100K+. CIO, Head of EA. Top-down. 6–12 mo. Large enterprises with SAP footprint.",
    gtm:"SAP distribution. Gartner MQ leader. EA Connect Days. Bundled with SAP deals.",
    counterPosition:"\"Manual catalog that decays in weeks. Post-SAP: price hikes + narrowing to SAP use cases.\"",
    recentMoves:"SAP Signavio/BTP integration. Price hikes. 'SAP transformation platform.'",events:"Gartner IT Symposium, SAP Sapphire, EA Connect Days"},
  {id:"ardoq",name:"Ardoq",tagline:"Modern EAM Challenger",logo:"🟩",color:"#00B67A",category:"EAM",founded:2013,hq:"Oslo, Norway",employees:"250–350",revenue:"$30–50M ARR",financing:"~$100M+ (EQT Growth)",threatLevel:4,aiMaturity:3,closestToCobalt:4,
    products:[{name:"Ardoq Platform",desc:"Graph-based architecture — discover, model, analyze, govern."},{name:"Integration Hub",desc:"20+ integrations: Jira, GitHub, Terraform, AWS/Azure/GCP, ServiceNow."}],
    whatSetsApart:"Best UX. Most API integrations. Graph-based. Most aggressive on automated ingestion.",
    aiStrategy:"AI data quality. NLP surveys. Graph analytics. AI copilot. 20+ live API integrations.",aiGap:"Integrations reach tools with APIs only (~40–60% of a bank). Metadata, not runtime behavior.",
    pricing:"Per-user. Entry ~$15–25K. Enterprise $75–150K+. 20–40% below LeanIX.",pricingModel:"Per-user",
    geo:{primary:["NO","SE","DK","FI","GB"],secondary:["US","NL","DE"]},geoNote:"Nordic → UK → US East Coast.",
    industries:{"Financial Services":4,"Insurance":3,"Technology":3,"Telecom":2},
    icp:"2K–50K. CTO, VP Eng. Bottom-up. 3–9 mo. Engineering-heavy orgs frustrated with manual EA.",
    gtm:"Product-led growth. Developer community. Webinars, podcast. Growing US team.",
    counterPosition:"\"Pulls metadata from tool APIs. We observe actual production behavior — including vendor black boxes Ardoq can't reach.\"",
    recentMoves:"Expanding integrations. 'Continuous architecture.' Most likely to attempt runtime discovery.",events:"Gartner EA Summit, EA Conference Europe"},
  {id:"bizzdesign",name:"BiZZdesign",tagline:"Standards Purist",logo:"🟧",color:"#E67E22",category:"EAM",founded:2000,hq:"Enschede, Netherlands",employees:"250–350",revenue:"$30–50M ARR",financing:"Main Capital Partners (PE)",threatLevel:2,aiMaturity:1,closestToCobalt:1,
    products:[{name:"Enterprise Studio",desc:"Desktop modeler — formal ArchiMate. AutoCAD for EA."},{name:"HoriZZon",desc:"Cloud platform — web access, dashboards."}],
    whatSetsApart:"Strongest ArchiMate/TOGAF compliance. Gold standard for governance-heavy orgs.",
    aiStrategy:"AI model generation from text. Pattern detection. Conservative — 'architect accelerator.'",aiGap:"AI models are interpretations, not observations. Won't pivot to discovery.",
    pricing:"Desktop + cloud. Entry ~$50K+. Enterprise $150–400K+.",pricingModel:"Per-user (hybrid)",
    geo:{primary:["NL","DE","AT","CH","NO","SE"],secondary:["GB","US","AU"]},geoNote:"Follows ArchiMate adoption.",
    industries:{"Public Sector":5,"Financial Services":3,"Insurance":3,"Defense":3,"Healthcare":2},
    icp:"5K–50K+. Chief Architect. TOGAF mandates. 6–12+ mo.",
    gtm:"ArchiMate/Open Group sponsor. Academic content. Consulting partnerships.",
    counterPosition:"\"Manual ArchiMate modeling forever. We automate from production — zero manual effort.\"",
    recentMoves:"HoriZZon cloud. PE driving transition.",events:"Open Group, Gartner EA Summit"},
  {id:"orbus",name:"Orbus Software",tagline:"The Microsoft Play",logo:"🔷",color:"#2471A3",category:"EAM",founded:2004,hq:"London, UK",employees:"150–250",revenue:"$20–40M ARR",financing:"Apax Partners (PE)",threatLevel:1,aiMaturity:1,closestToCobalt:1,
    products:[{name:"OrbusInfinity",desc:"Cloud EA in Microsoft ecosystem."},{name:"iServer (legacy)",desc:"On-prem Visio plugin. Sunset."}],
    whatSetsApart:"Deepest Microsoft integration — Visio, Azure DevOps, Power BI.",
    aiStrategy:"AI NL queries. Azure imports. Fast follower.",aiGap:"No meaningful AI differentiation.",
    pricing:"Per-user. Entry ~$40K+. Enterprise $75–200K.",pricingModel:"Per-user",
    geo:{primary:["GB","IE"],secondary:["US","DE","AU"]},geoNote:"Follows Microsoft density.",
    industries:{"Public Sector":5,"Healthcare":3,"Financial Services":2},
    icp:"3K–30K. Microsoft-centric. 3–6 mo.",
    gtm:"Microsoft ecosystem marketing. Limited sales force.",
    counterPosition:"\"Works if stack is 100% Microsoft. Banks run 50+ vendor platforms.\"",
    recentMoves:"iServer → OrbusInfinity. Apax PE.",events:"EA Conference Europe, Microsoft events"}
];

const pm = [
  {id:"celonis",name:"Celonis",tagline:"Process Mining Leader",logo:"🔴",color:"#E5243B",category:"Process Mining",founded:2011,hq:"Munich & New York",employees:"3,000–3,500",revenue:"$500M+ ARR",financing:"$1B+ raised. ~$13B valuation (2022). SoftBank, Durable Capital",threatLevel:4,aiMaturity:4,closestToCobalt:4,
    products:[{name:"Execution Management System",desc:"Core: ingest event logs, reconstruct process flows, identify bottlenecks."},{name:"Process Intelligence",desc:"Visual process maps from transactional data. Conformance checking."},{name:"Action Engine",desc:"Automated remediation — triggers workflows in connected systems."},{name:"Process Copilot",desc:"NL queries over process data. AI-driven root cause analysis."}],
    whatSetsApart:"Invented modern cloud process mining. ~40–50% market share. 200+ connectors. Action Engine differentiates from pure analysis. 1,500+ enterprises.",
    aiStrategy:"Process Copilot NL. Predictive analytics. ML conformance. GenAI for automation creation. Positioning as 'AI-powered process intelligence.'",aiGap:"Requires structured event logs. Works for ERP (SAP, Oracle, Salesforce) but not mainframes, custom middleware, vendor SaaS internals, file-based integrations. Discovers how documented processes execute, not undocumented dependencies.",
    pricing:"Platform + per-process. Entry ~$100–200K. Enterprise $500K–$2M+. Implementation adds 50–100%.",pricingModel:"Platform + per-process",
    geo:{primary:["DE","AT","CH","US","GB"],secondary:["FR","NL","JP","AU"]},geoNote:"German roots, strong US (NYC HQ). Follows SAP footprint.",
    industries:{"Manufacturing":5,"Automotive":5,"Financial Services":4,"Pharma":4,"Retail":4,"Telecom":3,"Energy":3,"Insurance":3},
    icp:"10K–200K+. VP Ops, Chief Process Officer, COO. Process excellence teams. 6–12 mo.",
    gtm:"Enterprise sales (600+ sellers). Big 4 partners. Celosphere (own event, 3K+). Academic program. Gartner/Forrester leader.",
    counterPosition:"\"Celonis shows how documented processes execute inside systems with event logs. We discover what runs across all vendors — including systems Celonis can't see.\"",
    recentMoves:"Heavy AI pivot. Expanding beyond SAP connectors. 'Process intelligence' rebrand. IPO reportedly planned.",events:"Celosphere, Gartner BPM Summit, SAP events"},
  {id:"sap_signavio",name:"SAP Signavio",tagline:"SAP Ecosystem Play",logo:"🔶",color:"#F0AB00",category:"Process Mining",founded:2009,hq:"Berlin (now SAP)",employees:"500–700",revenue:"Est. $100–150M ARR",financing:"Acquired by SAP ~$1.2B (2021)",threatLevel:3,aiMaturity:3,closestToCobalt:3,
    products:[{name:"Process Intelligence",desc:"Process mining from SAP and non-SAP event logs."},{name:"Process Manager",desc:"Collaborative process modeling and design."},{name:"Process Governance",desc:"Change management workflows."}],
    whatSetsApart:"Deepest SAP integration. Combined with LeanIX = unique 'process mining + architecture' story. SAP distribution.",
    aiStrategy:"AI process insights. ML conformance. NLP. Connecting mining to LeanIX architecture data.",aiGap:"Strongest in SAP ecosystem. Non-SAP connectors less mature. Bounded by event logs like all PM.",
    pricing:"SAP BTP or standalone. Entry ~$100–150K. Enterprise $300K–$1M+. Often bundled with SAP deals.",pricingModel:"SAP bundle",
    geo:{primary:["DE","AT","CH","US","GB"],secondary:["FR","NL","AU","JP"]},geoNote:"Follows SAP footprint.",
    industries:{"Manufacturing":5,"Automotive":5,"Financial Services":3,"Pharma":4,"Retail":4},
    icp:"SAP customers. VP Ops, SAP CoE. S/4HANA migration orgs. Bundled into SAP projects.",
    gtm:"SAP enterprise sales. SAP partners. SAP Sapphire/TechEd.",
    counterPosition:"\"Signavio shows how SAP processes execute. Banks run 50+ vendor platforms — most aren't SAP.\"",
    recentMoves:"Deepening LeanIX integration. Tighter SAP BTP embedding.",events:"SAP Sapphire, SAP TechEd"},
  {id:"uipath_pm",name:"UiPath PM",tagline:"RPA-to-Mining Pipeline",logo:"🟧",color:"#FA4616",category:"Process Mining",founded:2005,hq:"New York, NY",employees:"4,000+",revenue:"$1.3B+ overall",financing:"Public (NYSE: PATH)",threatLevel:2,aiMaturity:3,closestToCobalt:2,
    products:[{name:"Process Mining",desc:"Event log analysis (acquired ProcessGold 2019)."},{name:"Task Mining",desc:"Desktop recording — captures user actions."},{name:"Autopilot",desc:"GenAI — NL-to-automation."}],
    whatSetsApart:"Discover → identify automation → build RPA bots → monitor. End-to-end. Largest RPA installed base.",
    aiStrategy:"Autopilot GenAI. AI task mining. Process mining is secondary to RPA platform.",aiGap:"Mining is a feature, not the core product. Same event log limits. Desktop actions ≠ system architecture.",
    pricing:"Bundled with UiPath Platform. Mining add-on ~$50–150K/yr.",pricingModel:"Platform + add-on",
    geo:{primary:["US","GB","DE","JP"],secondary:["FR","AU","IN"]},geoNote:"Global. Strong US + Japan.",
    industries:{"Financial Services":4,"Insurance":4,"Manufacturing":3,"Healthcare":3,"Public Sector":3},
    icp:"Orgs using/evaluating RPA. VP Ops, Automation CoE. 3–9 mo.",
    gtm:"Cross-sell to RPA base. Big 4 + Cognizant/Wipro. UiPath Forward (5K+).",
    counterPosition:"\"UiPath mining = pipeline for RPA. Optimizes known processes. We discover unknown cross-system dependencies.\"",
    recentMoves:"Autopilot launch. Deeper mining-RPA integration.",events:"UiPath Forward"},
  {id:"microsoft_pm",name:"Microsoft PM",tagline:"Platform Bundler",logo:"🔵",color:"#00A4EF",category:"Process Mining",founded:2022,hq:"Redmond, WA",employees:"N/A",revenue:"Bundled in Power Automate",financing:"Microsoft ($3T+)",threatLevel:3,aiMaturity:3,closestToCobalt:2,
    products:[{name:"Process Mining in Power Automate",desc:"Built on Minit acquisition. Discover → automate in same platform."},{name:"Copilot for Process Mining",desc:"NL queries. 'Where are bottlenecks in PO process?'"},{name:"Task Mining",desc:"Desktop recorder for Windows apps."}],
    whatSetsApart:"Bundled with M365/Power Platform — near-zero cost for Microsoft customers. Copilot native. Massive distribution.",
    aiStrategy:"Copilot NL. Azure AI. OpenAI partnership. Native AI. Less mature than Celonis but more integrated.",aiGap:"Fewer connectors, less depth than Celonis. Strongest within Microsoft data sources. Mining is a feature, not a platform.",
    pricing:"Included in Power Automate Premium (~$15/user/mo). Dramatically cheaper than Celonis.",pricingModel:"Bundled/per-user",
    geo:{primary:["US","GB","DE","AU","JP"],secondary:["FR","NL","SE","SG"]},geoNote:"Global — wherever Microsoft.",
    industries:{"Technology":4,"Manufacturing":4,"Financial Services":3,"Public Sector":3,"Healthcare":3},
    icp:"Power Platform orgs. VP IT, citizen developers. Bottom-up adoption.",
    gtm:"Bundled with Power Platform. Microsoft sales. Ignite/Build conferences.",
    counterPosition:"\"Microsoft PM is a feature, not a platform. Cobalt provides deep cross-vendor dependency intelligence a Power Automate add-on can't touch.\"",
    recentMoves:"Acquired Minit (2022). Copilot integration. Rapidly improving.",events:"Microsoft Ignite, Build"}
];

const cmdb = [
  {id:"sn_cmdb",name:"ServiceNow CMDB",tagline:"The CMDB Market Leader",logo:"🟪",color:"#6C3483",category:"CMDB",founded:2004,hq:"Santa Clara, CA",employees:"22,000+",revenue:"ITOM/CMDB segment est. $1B+. Company $10B+",financing:"Public (NYSE: NOW). ~$180B mkt cap",threatLevel:4,aiMaturity:4,closestToCobalt:3,
    products:[{name:"CMDB",desc:"Configuration Management Database — all IT assets (servers, DBs, apps, network) and relationships. The foundation of ServiceNow ITSM."},{name:"ITOM Discovery",desc:"Agent-based + agentless scanning. Discovers servers, databases, cloud instances, network devices automatically. Real automated discovery at infrastructure layer."},{name:"Service Mapping",desc:"Maps infrastructure → IT services. 'E-commerce service depends on these 3 servers, this DB, this load balancer.'"},{name:"ITOM Visibility",desc:"Unified view of discovered infrastructure. Health dashboards."},{name:"Now Assist (AI)",desc:"Platform-wide AI — NLP querying, incident summaries, change impact suggestions."}],
    whatSetsApart:"Undisputed CMDB market leader. Massive installed base (80%+ of Fortune 500 use ServiceNow ITSM). Only vendor with real automated infrastructure discovery at scale. Billions in AI R&D. Platform consolidation play.",
    aiStrategy:"Now Assist platform AI. AI-powered Service Mapping (better auto-discovery accuracy). Predictive Intelligence (flags stale CMDB records). Health Log Analytics. Largest AI budget of any competitor across all categories.",aiGap:"All AI stays at infrastructure layer. No business processes, capabilities, or org context. Discovers what servers/cloud resources exist, not what business workflows run across them. Can't see vendor-managed platform internals.",
    pricing:"Platform + per-user/per-node. Basic CMDB in ITSM license. Full ITOM stack $300K–$1M+.",pricingModel:"Platform + per-node",
    geo:{primary:["US","GB","DE","AU"],secondary:["FR","NL","JP","SG","CA"]},geoNote:"Global — wherever ITSM is deployed (everywhere in Fortune 500).",
    industries:{"Technology":5,"Financial Services":5,"Healthcare":4,"Public Sector":4,"Manufacturing":3,"Telecom":4,"Energy":3,"Insurance":3,"Retail":3},
    icp:"10K–200K+. VP IT Ops, CIO, ServiceNow Platform Owner. Budget: IT Ops. Trigger: 'We already have ServiceNow — use CMDB for architecture.'",
    gtm:"Massive enterprise sales. Knowledge conference (20K+ attendees). Big 4 all have ServiceNow practices. Land-expand within ITSM accounts.",
    counterPosition:"\"ServiceNow discovers infrastructure — servers, DBs, cloud. Cobalt discovers business processes — what workflows run across that infrastructure and what breaks at the business level. We're the layer above.\"",
    recentMoves:"Now Assist AI. Improving Service Mapping. If they acquire process mining/business arch → existential threat.",events:"ServiceNow Knowledge, Gartner IT Symposium"},
  {id:"bmc_cmdb",name:"BMC Helix CMDB",tagline:"The Legacy CMDB Challenger",logo:"⬛",color:"#7B8794",category:"CMDB",founded:1980,hq:"Houston, TX",employees:"6,000+",revenue:"$2B+ overall. CMDB/ITOM est. $400–600M",financing:"Private. Owned by KKR since 2018 (~$8.5B take-private)",threatLevel:2,aiMaturity:3,closestToCobalt:2,
    products:[{name:"BMC Helix CMDB",desc:"Enterprise CMDB — asset inventory, relationship mapping, change tracking. Multi-cloud support."},{name:"BMC Helix Discovery",desc:"Agentless infrastructure discovery. Scans networks, cloud, containers to populate CMDB automatically."},{name:"BMC Helix ITSM",desc:"IT Service Management platform — incident, change, problem management."},{name:"BMC Helix AIOps",desc:"AI-driven IT operations — event correlation, anomaly detection, predictive alerting."}],
    whatSetsApart:"Second-largest CMDB after ServiceNow. Strong in very large, complex enterprises (mega-banks, telcos, govt). Helix Discovery is comparable to ServiceNow ITOM Discovery. Multi-cloud and hybrid cloud strength. More flexible for non-ServiceNow shops.",
    aiStrategy:"Helix AIOps for event correlation and anomaly detection. AI-driven CMDB data quality (auto-reconciliation, duplicate detection). ML-based impact analysis. Less advanced than ServiceNow's Now Assist but solid for infrastructure intelligence.",aiGap:"Same limitations as ServiceNow — infrastructure discovery only. No business process layer. No cross-vendor application dependency mapping beyond what network scanning reveals.",
    pricing:"Per-node + platform. Competitive with ServiceNow. Enterprise $200K–$800K+ for ITOM stack. Often chosen as ServiceNow alternative for cost or flexibility reasons.",pricingModel:"Per-node + platform",
    geo:{primary:["US","GB","DE"],secondary:["FR","AU","JP","IN","BR"],weak:["NO","SE","NL"]},geoNote:"Strong in US enterprise and emerging markets. Second choice when ServiceNow is too expensive or too rigid.",
    industries:{"Financial Services":5,"Telecom":5,"Public Sector":4,"Healthcare":3,"Manufacturing":3,"Technology":3,"Energy":3},
    icp:"20K–200K+. VP IT Ops, CTO. Very large enterprises with complex hybrid environments. Often legacy BMC customers upgrading from Remedy/ADDM. 6–12 mo cycle.",
    gtm:"Enterprise field sales. Long-standing customer relationships (some 20+ years). Partner ecosystem (Accenture, DXC, Wipro). BMC Exchange conference. Competes on flexibility and TCO vs. ServiceNow.",
    counterPosition:"\"BMC Helix = infrastructure discovery, same as ServiceNow but for non-ServiceNow shops. Same gap: sees servers, not business processes. Cobalt adds the business layer regardless of which CMDB you use.\"",
    recentMoves:"AIOps investment. Multi-cloud discovery improvements. KKR ownership pushing modernization. Cloud transition from on-prem legacy.",events:"BMC Exchange, Gartner IT Ops events"},
  {id:"device42",name:"Device42",tagline:"Hybrid IT Discovery Specialist",logo:"🟢",color:"#4CAF50",category:"CMDB",founded:2012,hq:"Shelton, CT",employees:"200–300",revenue:"$20–40M ARR (est.)",financing:"Freshworks acquired Device42 (2024). Previously VC-backed.",threatLevel:1,aiMaturity:2,closestToCobalt:2,
    products:[{name:"Device42 CMDB",desc:"Auto-discovery-first CMDB — discovers and maps IT infrastructure, applications, and dependencies."},{name:"Application Dependency Mapping",desc:"Agentless discovery of application connections, network flows, and communication patterns. Goes deeper than basic CMDB into app-level dependencies."},{name:"Cloud Migration Planning",desc:"Uses discovered dependencies to plan cloud migrations — shows what connects to what before you move."},{name:"IP Address Management",desc:"Network-level IP and subnet management."}],
    whatSetsApart:"Discovery-first approach — built to auto-populate rather than be manually maintained. Application Dependency Mapping (ADM) goes slightly beyond pure infrastructure into application-level connections. Focused specifically on data center migration and cloud transformation use cases. Now part of Freshworks.",
    aiStrategy:"ML for dependency correlation. Some AI for network pattern analysis. Less AI investment than ServiceNow or BMC but more focused on discovery accuracy. Freshworks acquisition may bring AI resources.",aiGap:"Discovers infrastructure and some application-level network connections (what talks to what at TCP/IP level). Does not understand business processes, business context, or vendor-managed platform internals. Network flow analysis shows 'App A connects to App B on port 443' — not 'App A sends payment data to App B as part of the settlement process.'",
    pricing:"Per-device/per-IP. Entry ~$15–30K. Enterprise $50–150K. Significantly cheaper than ServiceNow/BMC.",pricingModel:"Per-device",
    geo:{primary:["US"],secondary:["GB","DE","AU"],weak:["FR","JP","NO"]},geoNote:"US-centric. Growing internationally post-Freshworks acquisition.",
    industries:{"Technology":4,"Financial Services":3,"Healthcare":2,"Manufacturing":2},
    icp:"1K–30K employees. IT Director, Infra Manager. Data center migration and cloud transformation projects. 2–6 mo cycle.",
    gtm:"Product-led growth. Free trial. Mid-market focused. Less enterprise-heavy than ServiceNow/BMC. Freshworks distribution adds SMB/mid-market reach.",
    counterPosition:"\"Device42 maps infrastructure connections — what talks to what at the network level. Cobalt maps business process dependencies — what business workflows run across systems and what breaks when you change them.\"",
    recentMoves:"Freshworks acquisition (2024). Expanding ADM capabilities. Cloud-first positioning.",events:"Freshworks events, cloud migration conferences"},
  {id:"flexera",name:"Flexera (CMDB/ITAM)",tagline:"IT Asset Intelligence",logo:"🟤",color:"#8B5E3C",category:"CMDB",founded:1988,hq:"Itasca, IL",employees:"1,300+",revenue:"$300–400M overall",financing:"Private. Thoma Bravo (PE) ownership.",threatLevel:1,aiMaturity:2,closestToCobalt:1,
    products:[{name:"Flexera One IT Visibility",desc:"IT asset discovery and CMDB — discovers hardware, software, cloud across hybrid environments."},{name:"Technopedia",desc:"Massive technology catalog — 13M+ product records. Maps discovered assets to lifecycle, EoL, vulnerability data."},{name:"SaaS Management",desc:"SaaS discovery and optimization — competes with LeanIX SMP."},{name:"Cloud Cost Optimization",desc:"FinOps — cloud spend analysis and rightsizing."}],
    whatSetsApart:"Strongest technology intelligence database (Technopedia). ITAM + CMDB hybrid — uniquely combines asset management, license compliance, and discovery. Strong in software license optimization and FinOps.",
    aiStrategy:"AI for asset normalization and classification. ML for license compliance risk detection. Less focused on infrastructure dependency discovery, more on asset intelligence.",aiGap:"Asset-centric, not dependency-centric. Knows what assets exist but doesn't deeply map how they connect or what business processes they support.",
    pricing:"Per-asset/per-module. Entry ~$50–100K. Enterprise $200–500K+.",pricingModel:"Per-asset/module",
    geo:{primary:["US","GB"],secondary:["DE","AU","FR"],weak:["NO","JP"]},geoNote:"US/UK focused. PE ownership driving growth.",
    industries:{"Technology":4,"Financial Services":3,"Manufacturing":3,"Public Sector":3,"Healthcare":2},
    icp:"5K–100K+. IT Asset Manager, VP IT Ops, CIO. License compliance and FinOps buyers. 6–12 mo.",
    gtm:"Enterprise sales. Strong partner ecosystem for ITAM/SAM. Gartner MQ leader for ITAM.",
    counterPosition:"\"Flexera tells you what assets you own and what licenses you need. Cobalt tells you what business processes run across those assets and what breaks when you change them. Different question entirely.\"",
    recentMoves:"FinOps/cloud cost focus. SaaS management expansion (competes with LeanIX SMP). Thoma Bravo pushing growth.",events:"Flexera events, Gartner ITAM events"}
];

const allCompetitors = [...eam, ...pm, ...cmdb];
const cobalt = {name:"Cobalt",color:"#10B981",tagline:"Runtime Architecture Intelligence",pricingModel:"Per business process. Foundation (3): $60K. Professional (8): $120K. Enterprise (20): $200K. Enterprise+: $300K+.",icp:"Mid-to-large financial institutions (3K–50K employees), US/UK/Israel, heterogeneous multi-vendor environments. CTO / VP Engineering buyer."};
const tabs=["Overview","Products & AI","Pricing & GTM","Geography","Industries","Threat Matrix","Our Position"];
const cats=["all","EAM","Process Mining","CMDB"];

function Stars({count,max=5,color="#F59E0B"}){return <span style={{letterSpacing:2}}>{Array.from({length:max},(_,i)=><span key={i} style={{color:i<count?color:"#374151",opacity:i<count?1:0.2,fontSize:12}}>★</span>)}</span>}
function Badge({children,color="#64748B",bg}){return <span style={{display:"inline-block",padding:"1px 7px",borderRadius:99,fontSize:10,fontWeight:600,background:bg||color+"20",color,marginRight:3,marginBottom:3}}>{children}</span>}
function Card({children,style,onClick,selected}){return <div onClick={onClick} style={{background:selected?"#1E293B":"#0F172A",border:selected?"1.5px solid #3B82F6":"1px solid #1E293B",borderRadius:10,padding:13,cursor:onClick?"pointer":"default",transition:"all 0.15s",...style}}>{children}</div>}
function Section({title,children}){return <div style={{marginBottom:22}}><h3 style={{color:"#94A3B8",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:1.2,marginBottom:8,borderBottom:"1px solid #1E293B",paddingBottom:5}}>{title}</h3>{children}</div>}
function CatBadge({cat}){const c=cat==="EAM"?"#3B82F6":cat==="Process Mining"?"#F59E0B":"#A855F7";return <Badge color={c}>{cat}</Badge>}
function FilterBar({filter,setFilter}){return <div style={{display:"flex",gap:4,marginBottom:14,flexWrap:"wrap"}}>{cats.map(f=><button key={f} onClick={()=>setFilter(f)} style={{background:filter===f?"#1E293B":"transparent",border:filter===f?"1px solid #334155":"1px solid transparent",color:filter===f?"#F1F5F9":"#64748B",padding:"3px 12px",borderRadius:99,fontSize:11,fontWeight:600,cursor:"pointer"}}>{f==="all"?"All":f}</button>)}</div>}

function MarketMap(){
  const pos={bizzdesign:[8,55],leanix:[22,50],ardoq:[40,48],orbus:[14,42],sn_cmdb:[82,12],bmc_cmdb:[75,10],device42:[72,20],flexera:[60,8],cobalt:[90,92],sap_signavio:[52,72],celonis:[58,78],microsoft_pm:[42,65],uipath_pm:[48,68]};
  const pad=55;const w=700,h=440;
  const toX=v=>pad+(v/100)*(w-pad*2),toY=v=>h-pad-(v/100)*(h-pad*2);
  const getC=id=>allCompetitors.find(x=>x.id===id)||{color:"#666",name:id};
  return(
    <div style={{background:"#0A0F1A",borderRadius:10,padding:14,border:"1px solid #1E293B",marginBottom:14}}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{width:"100%",height:"auto"}}>
        {[0,25,50,75,100].map(v=><g key={v}><line x1={toX(0)} y1={toY(v)} x2={toX(100)} y2={toY(v)} stroke="#1E293B" strokeWidth="0.5"/><line x1={toX(v)} y1={toY(0)} x2={toX(v)} y2={toY(100)} stroke="#1E293B" strokeWidth="0.5"/></g>)}
        <text x={w/2} y={h-6} textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="sans-serif">Manual ←————————→ Automated discovery</text>
        <text x={10} y={h/2} textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="sans-serif" transform={`rotate(-90,10,${h/2})`}>Infrastructure ←————————→ Business Process</text>
        {/* CMDB zone */}
        <rect x={toX(55)} y={toY(24)} width={toX(88)-toX(55)} height={toY(2)-toY(24)} fill="#A855F7" opacity="0.04" rx="6"/>
        <text x={toX(71)} y={toY(22)} textAnchor="middle" fill="#A855F7" fontSize="8" opacity="0.3" fontFamily="sans-serif">CMDB / ITOM</text>
        <text x={toX(71)} y={toY(19.5)} textAnchor="middle" fill="#A855F7" fontSize="7" opacity="0.2" fontFamily="sans-serif">(infrastructure assets)</text>
        {/* EAM zone */}
        <rect x={toX(2)} y={toY(60)} width={toX(46)-toX(2)} height={toY(38)-toY(60)} fill="#3B82F6" opacity="0.04" rx="6"/>
        <text x={toX(24)} y={toY(58)} textAnchor="middle" fill="#3B82F6" fontSize="8" opacity="0.3" fontFamily="sans-serif">EAM TOOLS</text>
        <text x={toX(24)} y={toY(55.5)} textAnchor="middle" fill="#3B82F6" fontSize="7" opacity="0.2" fontFamily="sans-serif">(app/system catalogs)</text>
        {/* PM zone */}
        <rect x={toX(36)} y={toY(83)} width={toX(64)-toX(36)} height={toY(60)-toY(83)} fill="#F59E0B" opacity="0.04" rx="6"/>
        <text x={toX(50)} y={toY(81)} textAnchor="middle" fill="#F59E0B" fontSize="8" opacity="0.3" fontFamily="sans-serif">PROCESS MINING</text>
        <text x={toX(50)} y={toY(78.5)} textAnchor="middle" fill="#F59E0B" fontSize="7" opacity="0.2" fontFamily="sans-serif">(event-log process flows)</text>
        {/* Cobalt zone */}
        <ellipse cx={toX(90)} cy={toY(92)} rx={38} ry={26} fill={cobalt.color} opacity="0.07"/>
        <rect x={toX(70)} y={toY(100)} width={toX(100)-toX(70)} height={toY(82)-toY(100)} fill={cobalt.color} opacity="0.02" rx="6"/>
        <text x={toX(85)} y={toY(84)} textAnchor="middle" fill={cobalt.color} fontSize="8" opacity="0.4" fontFamily="sans-serif">EMPTY QUADRANT</text>
        {/* Competitors */}
        {Object.entries(pos).filter(([id])=>id!=="cobalt").map(([id,[x,y]])=>{const c=getC(id);const sz=["sn_cmdb","celonis"].includes(id)?13:["bmc_cmdb","sap_signavio","microsoft_pm"].includes(id)?9:7;
          return(<g key={id}><circle cx={toX(x)} cy={toY(y)} r={sz+4} fill={c.color} opacity="0.15"/><circle cx={toX(x)} cy={toY(y)} r={sz} fill={c.color} opacity="0.7"/>
            <text x={toX(x)} y={toY(y)+sz+10} textAnchor="middle" fill={c.color} fontSize="7.5" fontWeight="600" fontFamily="sans-serif">{c.name.replace("SAP ","").replace(" CMDB","").replace(" PM","").replace(" (CMDB/ITAM)","")}</text></g>);
        })}
        {/* Signavio → LeanIX */}
        <line x1={toX(22)} y1={toY(50)} x2={toX(50)} y2={toY(70)} stroke="#0070D2" strokeWidth="1" strokeDasharray="3 2" opacity="0.25"/>
        {/* Cobalt */}
        <circle cx={toX(90)} cy={toY(92)} r={15} fill={cobalt.color} opacity="0.2"/>
        <circle cx={toX(90)} cy={toY(92)} r={10} fill={cobalt.color} opacity="0.9"/>
        <text x={toX(90)} y={toY(92)+4} textAnchor="middle" fill="#000" fontSize="9" fontWeight="800" fontFamily="sans-serif">C</text>
        <text x={toX(90)} y={toY(92)+22} textAnchor="middle" fill={cobalt.color} fontSize="9" fontWeight="700" fontFamily="sans-serif">COBALT</text>
      </svg>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6,justifyContent:"center",fontSize:10}}>
        <Badge color="#3B82F6">EAM</Badge><Badge color="#F59E0B">Process Mining</Badge><Badge color="#A855F7">CMDB/ITOM</Badge><Badge color={cobalt.color}>Cobalt</Badge>
      </div>
    </div>
  );
}

function WorldMap(){
  const cc={US:[190,190],CA:[180,140],GB:[440,155],IE:[425,155],FR:[455,195],DE:[478,170],AT:[490,180],CH:[468,185],NL:[462,162],BE:[457,168],NO:[475,120],SE:[490,130],DK:[475,150],FI:[510,120],ES:[435,215],IT:[485,205],AU:[830,380],NZ:[880,410],JP:[855,195],SG:[765,300],BR:[300,340],IL:[540,225],IN:[700,260]};
  let cm={};allCompetitors.forEach(c=>{(c.geo.primary||[]).forEach(g=>{if(!cm[g])cm[g]=[];cm[g].push({color:c.color,level:"primary"})});(c.geo.secondary||[]).forEach(g=>{if(!cm[g])cm[g]=[];cm[g].push({color:c.color,level:"secondary"})})});
  return(
    <div style={{background:"#0A0F1A",borderRadius:10,padding:14,border:"1px solid #1E293B",marginBottom:14}}>
      <svg viewBox="0 0 1000 500" style={{width:"100%",height:"auto"}}>
        <rect width="1000" height="500" fill="#060B14" rx="8"/>
        <path d="M80,80 L100,60 L160,55 L220,70 L260,100 L280,140 L270,180 L250,210 L230,230 L200,250 L170,250 L140,230 L110,260 L90,240 L80,200 L60,160 L70,120Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M170,250 L180,260 L200,275 L210,290 L200,300 L185,295 L175,285 L165,265Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M220,290 L260,280 L300,290 L330,310 L340,340 L335,370 L320,400 L300,420 L280,430 L260,420 L250,390 L260,360 L250,330 L235,310 L220,300Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M420,100 L440,90 L480,85 L520,95 L540,110 L530,130 L540,150 L520,170 L500,180 L480,200 L460,210 L440,220 L425,210 L420,190 L430,170 L420,150 L430,130Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M430,130 L440,120 L445,135 L438,145Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M440,230 L470,225 L510,230 L540,250 L560,280 L560,320 L550,360 L530,390 L500,410 L470,400 L450,380 L440,340 L430,300 L425,260Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M540,80 L600,70 L680,75 L750,90 L800,110 L850,130 L870,160 L860,190 L840,210 L800,230 L760,260 L720,270 L680,260 L640,240 L600,220 L560,200 L540,170 L530,140 L535,110Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M760,260 L780,275 L800,290 L790,310 L770,300 L755,290Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M780,340 L830,330 L870,340 L890,360 L885,390 L860,410 L830,420 L800,410 L785,390 L780,360Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        <path d="M850,155 L860,165 L865,180 L855,190 L845,180 L848,168Z" fill="#111827" stroke="#1E293B" strokeWidth="0.5"/>
        {Object.entries(cc).map(([code,[cx,cy]])=>{const e=cm[code]||[];if(!e.length)return null;const has1=e.some(x=>x.level==="primary");const r=has1?8:5;
          return(<g key={code}>{has1&&<circle cx={cx} cy={cy} r={r+4} fill={e[0].color} opacity="0.1"/>}
            {e.length===1?<circle cx={cx} cy={cy} r={r} fill={e[0].color} opacity={has1?0.8:0.4}/>:
            e.slice(0,8).map((x,i)=>{const a1=((i/Math.min(e.length,8))*360-90)*Math.PI/180;const a2=(((i+1)/Math.min(e.length,8))*360-90)*Math.PI/180;const x1=cx+r*Math.cos(a1),y1=cy+r*Math.sin(a1),x2=cx+r*Math.cos(a2),y2=cy+r*Math.sin(a2);const lg=(((i+1)/Math.min(e.length,8))*360-((i)/Math.min(e.length,8))*360)>180?1:0;return <path key={i} d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${lg} 1 ${x2},${y2} Z`} fill={x.color} opacity={x.level==="primary"?0.75:0.35}/>;})
            }<text x={cx} y={cy+r+10} textAnchor="middle" fill="#475569" fontSize="7" fontFamily="sans-serif">{code}</text></g>);
        })}
        {[["US",190,190],["GB",440,155],["IL",540,225]].map(([l,cx,cy])=><circle key={l} cx={cx} cy={cy} r={12} fill="none" stroke={cobalt.color} strokeWidth="2" strokeDasharray="4 2" opacity="0.7"/>)}
      </svg>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6,justifyContent:"center",fontSize:9}}>
        {allCompetitors.map(c=><div key={c.id} style={{display:"flex",alignItems:"center",gap:2,color:"#475569"}}><div style={{width:7,height:7,borderRadius:"50%",background:c.color}}/>{c.name.replace("SAP ","").replace(" PM","").replace(" (CMDB/ITAM)","")}</div>)}
        <div style={{display:"flex",alignItems:"center",gap:2,color:cobalt.color,fontWeight:600}}><div style={{width:10,height:10,borderRadius:"50%",border:`2px dashed ${cobalt.color}`}}/>Cobalt</div>
      </div>
    </div>
  );
}

function IndustryHeatmap(){
  const industries=["Financial Services","Insurance","Manufacturing","Automotive","Technology","Public Sector","Healthcare","Pharma","Telecom","Energy","Retail","Defense"];
  const cobaltFit={"Financial Services":5,"Insurance":4,"Manufacturing":2,"Automotive":2,"Technology":1,"Public Sector":2,"Healthcare":2,"Pharma":2,"Telecom":3,"Energy":3,"Retail":1,"Defense":1};
  return(
    <div style={{overflowX:"auto"}}><div style={{minWidth:900}}>
      <div style={{display:"flex",marginBottom:2}}>
        <div style={{width:110,flexShrink:0}}/>
        {allCompetitors.map(c=><div key={c.id} style={{flex:1,textAlign:"center",fontSize:7,color:c.color,fontWeight:600,padding:"3px 1px",lineHeight:1.2}}>{c.name.replace("SAP ","").replace(" CMDB","").replace(" PM","").replace(" (CMDB/ITAM)","")}</div>)}
        <div style={{width:45,textAlign:"center",fontSize:8,color:cobalt.color,fontWeight:700,padding:"3px 1px"}}>Cobalt</div>
      </div>
      {industries.map(ind=>(
        <div key={ind} style={{display:"flex",marginBottom:1,alignItems:"center"}}>
          <div style={{width:110,flexShrink:0,fontSize:10,color:"#CBD5E1",paddingRight:4,textAlign:"right"}}>{ind}</div>
          {allCompetitors.map(c=>{const val=c.industries[ind]||0;return(
            <div key={c.id} style={{flex:1,padding:1,textAlign:"center"}}>
              <div style={{background:val>0?c.color:"transparent",opacity:val>0?0.15+(val/5)*0.65:0,borderRadius:3,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:val>=3?"#F1F5F9":"#94A3B8",fontWeight:val>=4?700:400,border:val>=4?`1px solid ${c.color}35`:"1px solid transparent"}}>{val>0?"●".repeat(Math.min(val,5)):"·"}</div>
            </div>);
          })}
          <div style={{width:45,padding:1,textAlign:"center"}}><div style={{background:(cobaltFit[ind]||0)>0?cobalt.color:"transparent",opacity:(cobaltFit[ind]||0)>0?0.15+((cobaltFit[ind]||0)/5)*0.65:0,borderRadius:3,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:(cobaltFit[ind]||0)>=3?"#F1F5F9":"#94A3B8",fontWeight:(cobaltFit[ind]||0)>=4?700:400,border:(cobaltFit[ind]||0)>=4?`1px solid ${cobalt.color}35`:"1px solid transparent"}}>{(cobaltFit[ind]||0)>0?"●".repeat(cobaltFit[ind]):"·"}</div></div>
        </div>
      ))}
    </div></div>
  );
}

function OverviewTab({selected,setSelected,filter,setFilter}){
  const filtered=filter==="all"?allCompetitors:allCompetitors.filter(c=>c.category===filter);
  return(<div><FilterBar filter={filter} setFilter={setFilter}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(240px, 1fr))",gap:8}}>
      {filtered.map(c=>(
        <Card key={c.id} onClick={()=>setSelected(selected===c.id?null:c.id)} selected={selected===c.id}>
          <div style={{marginBottom:3}}><span style={{fontSize:13,marginRight:3}}>{c.logo}</span><span style={{fontWeight:700,color:"#F1F5F9",fontSize:13}}>{c.name}</span><div style={{display:"flex",gap:3,marginTop:2}}><CatBadge cat={c.category}/><span style={{color:c.color,fontSize:9,fontWeight:600}}>{c.tagline}</span></div></div>
          <div style={{fontSize:9,color:"#475569",marginBottom:3}}>{c.hq} · {c.founded} · {c.employees}</div>
          <div style={{fontSize:10,color:"#94A3B8",marginBottom:5,fontWeight:600}}>{c.revenue}</div>
          <div style={{display:"flex",flexDirection:"column",gap:1,fontSize:10}}>
            <span style={{color:"#94A3B8"}}>Threat <Stars count={c.threatLevel} color="#EF4444"/></span>
            <span style={{color:"#94A3B8"}}>AI <Stars count={c.aiMaturity} color="#3B82F6"/></span>
            <span style={{color:"#94A3B8"}}>Proximity <Stars count={c.closestToCobalt} color="#F59E0B"/></span>
          </div>
          {selected===c.id&&(<div style={{marginTop:8,paddingTop:8,borderTop:"1px solid #334155",fontSize:11}}>
            <div style={{color:"#94A3B8",marginBottom:3}}><strong style={{color:"#E2E8F0"}}>Financing:</strong> {c.financing}</div>
            <div style={{color:"#F59E0B",marginTop:6,fontStyle:"italic",lineHeight:1.5,fontSize:11}}>{c.whatSetsApart}</div>
          </div>)}
        </Card>
      ))}
    </div>
    <Section title="Market Map — EAM + Process Mining + CMDB"><MarketMap/><Card style={{borderLeft:`3px solid ${cobalt.color}`}}><p style={{color:"#CBD5E1",fontSize:12,lineHeight:1.7,margin:0}}><strong style={{color:cobalt.color}}>Three categories, one empty quadrant.</strong> CMDB/ITOM tools (purple, bottom-right) automate infrastructure discovery — servers, DBs, cloud. Process mining (yellow, upper-center) analyzes event logs to reconstruct business process flows. EAM tools (blue, left) maintain manual app catalogs. <strong style={{color:"#F1F5F9"}}>Nobody automates cross-vendor business process dependency discovery from runtime. That's Cobalt.</strong></p></Card></Section>
  </div>);
}

function ProductsAITab({filter,setFilter}){
  const [exp,setExp]=useState(null);const filtered=filter==="all"?allCompetitors:allCompetitors.filter(c=>c.category===filter);
  return(<div><FilterBar filter={filter} setFilter={setFilter}/>
    <Section title="How the Three Categories Differ">
      <Card style={{marginBottom:14}}><p style={{color:"#CBD5E1",fontSize:12,lineHeight:1.7,margin:0}}>
        <strong style={{color:"#A855F7"}}>CMDB/ITOM</strong> discovers infrastructure automatically (servers, DBs, cloud) but has no business process layer. <strong style={{color:"#3B82F6"}}>EAM</strong> catalogs applications and relationships manually but covers the business/app layer. <strong style={{color:"#F59E0B"}}>Process Mining</strong> analyzes event logs to show how processes execute within systems that produce logs. <strong style={{color:cobalt.color}}>Cobalt</strong> discovers business process dependencies from runtime across all vendor platforms — the 40–60% of systems that none of these categories can see.</p></Card>
    </Section>
    {filtered.map(c=>(
      <Card key={c.id} style={{marginBottom:6}} onClick={()=>setExp(exp===c.id?null:c.id)} selected={exp===c.id}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><span style={{marginRight:3}}>{c.logo}</span><span style={{fontWeight:700,color:"#F1F5F9",fontSize:12}}>{c.name}</span><CatBadge cat={c.category}/><span style={{color:"#475569",fontSize:10,marginLeft:3}}>AI: <Stars count={c.aiMaturity} color="#3B82F6"/></span></div>
          <span style={{color:"#475569",fontSize:13}}>{exp===c.id?"▾":"▸"}</span>
        </div>
        {exp===c.id&&(<div style={{marginTop:10}}>
          <Section title="Products">{c.products.map((p,i)=><div key={i} style={{marginBottom:6}}><div style={{fontWeight:600,color:c.color,fontSize:11}}>{p.name}</div><div style={{color:"#94A3B8",fontSize:10,lineHeight:1.6}}>{p.desc}</div></div>)}</Section>
          <Section title="AI Strategy"><p style={{color:"#CBD5E1",fontSize:11,lineHeight:1.6,margin:0}}>{c.aiStrategy}</p>
            <div style={{marginTop:6,padding:"5px 8px",background:"#0A1628",borderRadius:5,borderLeft:`3px solid ${cobalt.color}`}}><div style={{color:cobalt.color,fontSize:9,fontWeight:700,marginBottom:2}}>COBALT'S GAP</div><p style={{color:"#94A3B8",fontSize:10,lineHeight:1.5,margin:0}}>{c.aiGap}</p></div>
          </Section>
        </div>)}
      </Card>
    ))}
  </div>);
}

function PricingGTMTab({filter,setFilter}){
  const [exp,setExp]=useState(null);const filtered=filter==="all"?allCompetitors:allCompetitors.filter(c=>c.category===filter);
  return(<div><FilterBar filter={filter} setFilter={setFilter}/>
    <Section title="Pricing Overview">
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:10,minWidth:500}}>
        <thead><tr>{["Vendor","Cat","Model","Pricing"].map((h,i)=><th key={i} style={{textAlign:"left",padding:"5px 6px",borderBottom:"1px solid #334155",color:"#94A3B8",fontWeight:600}}>{h}</th>)}</tr></thead>
        <tbody>{filtered.map(c=>(
          <tr key={c.id} style={{borderBottom:"1px solid #1E293B"}}>
            <td style={{padding:"5px 6px",fontWeight:600,color:c.color,whiteSpace:"nowrap"}}>{c.logo} {c.name.length>18?c.name.slice(0,18)+"…":c.name}</td>
            <td style={{padding:"5px 6px"}}><CatBadge cat={c.category}/></td>
            <td style={{padding:"5px 6px",color:"#CBD5E1"}}>{c.pricingModel}</td>
            <td style={{padding:"5px 6px",color:"#94A3B8",fontSize:10}}>{c.pricing}</td>
          </tr>
        ))}</tbody>
      </table></div>
      <Card style={{marginTop:8,borderLeft:`3px solid ${cobalt.color}`}}>
        <div style={{color:cobalt.color,fontSize:10,fontWeight:700,marginBottom:3}}>COBALT — PER BUSINESS PROCESS (UNIQUE)</div>
        <p style={{color:"#CBD5E1",fontSize:11,margin:0}}>{cobalt.pricingModel}</p>
      </Card>
    </Section>
    <Section title="Go-to-Market & ICP">
      {filtered.map(c=>(
        <Card key={c.id} style={{marginBottom:6}} onClick={()=>setExp(exp===c.id?null:c.id)} selected={exp===c.id}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span><span style={{marginRight:3}}>{c.logo}</span><span style={{fontWeight:600,color:"#F1F5F9",fontSize:12}}>{c.name}</span><CatBadge cat={c.category}/></span>
            <span style={{color:"#475569",fontSize:13}}>{exp===c.id?"▾":"▸"}</span>
          </div>
          {exp===c.id&&(<div style={{marginTop:8}}>
            <Section title="ICP"><p style={{color:"#CBD5E1",fontSize:11,lineHeight:1.7,margin:0}}>{c.icp}</p></Section>
            <Section title="GTM"><p style={{color:"#CBD5E1",fontSize:11,lineHeight:1.7,margin:0}}>{c.gtm}</p></Section>
            <Section title="Events"><p style={{color:"#CBD5E1",fontSize:11,margin:0}}>{c.events}</p></Section>
            <div style={{padding:"5px 8px",background:"#0A1628",borderRadius:5,borderLeft:"3px solid #EF4444"}}><div style={{color:"#EF4444",fontSize:9,fontWeight:700,marginBottom:2}}>COUNTER</div><p style={{color:"#94A3B8",fontSize:10,lineHeight:1.5,margin:0,fontStyle:"italic"}}>{c.counterPosition}</p></div>
          </div>)}
        </Card>
      ))}
    </Section>
  </div>);
}

function GeoTab(){return(<div>
  <Section title="Global Presence — All Categories"><WorldMap/></Section>
  <Section title="Geographic Detail">
    <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
      <thead><tr>{["Vendor","Cat","Primary Markets","Secondary","Note"].map((h,i)=><th key={i} style={{textAlign:"left",padding:"5px 6px",borderBottom:"1px solid #334155",color:"#94A3B8",fontWeight:600}}>{h}</th>)}</tr></thead>
      <tbody>{allCompetitors.map(c=>(
        <tr key={c.id} style={{borderBottom:"1px solid #1E293B"}}>
          <td style={{padding:"5px 6px",fontWeight:600,color:c.color,whiteSpace:"nowrap",fontSize:10}}>{c.logo} {c.name.length>14?c.name.slice(0,14)+"…":c.name}</td>
          <td style={{padding:"5px 6px"}}><CatBadge cat={c.category}/></td>
          <td style={{padding:"5px 6px"}}>{c.geo.primary.slice(0,5).map(g=><Badge key={g} color={c.color}>{g}</Badge>)}</td>
          <td style={{padding:"5px 6px",color:"#64748B",fontSize:9}}>{c.geo.secondary.join(", ")}</td>
          <td style={{padding:"5px 6px",color:"#475569",fontSize:9,fontStyle:"italic"}}>{c.geoNote}</td>
        </tr>
      ))}</tbody>
    </table></div>
  </Section>
  <Card style={{borderLeft:`3px solid ${cobalt.color}`}}>
    <div style={{color:cobalt.color,fontSize:10,fontWeight:700,marginBottom:6}}>COBALT'S GEOGRAPHIC STRATEGY</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:8}}>
      {[{p:"PHASE 1 — NOW",c:"#22C55E",t:"US + UK + Israel. All three categories weakest in banking here. CMDB is everywhere but only ServiceNow; EAM and PM are Europe-heavy."},{p:"PHASE 2",c:"#F59E0B",t:"DACH, Benelux, Nordics. DORA tailwind. But Celonis + LeanIX fortress territory — need logos first."},{p:"PHASE 3",c:"#64748B",t:"APAC, France. Process mining less established in APAC = greenfield opportunity."}].map((x,i)=>(
        <div key={i} style={{background:"#0A1628",borderRadius:6,padding:8}}><div style={{color:x.c,fontSize:9,fontWeight:700,marginBottom:3}}>{x.p}</div><div style={{color:"#CBD5E1",fontSize:10,lineHeight:1.5}}>{x.t}</div></div>
      ))}
    </div>
  </Card>
</div>)}

function IndustryTab(){return(<div>
  <Section title="Industry Heatmap — All Categories"><Card><IndustryHeatmap/></Card></Section>
  <Card style={{borderLeft:`3px solid ${cobalt.color}`,marginTop:14}}>
    <div style={{color:cobalt.color,fontSize:10,fontWeight:700,marginBottom:4}}>ALL THREE CATEGORIES CONVERGE IN BANKING</div>
    <p style={{color:"#CBD5E1",fontSize:11,lineHeight:1.7,margin:0}}>Financial services is a top-3 industry for every CMDB vendor (ServiceNow, BMC), every major process mining vendor (Celonis, IBM), and most EAM vendors (LeanIX, Ardoq). This means banks are buying from all three categories — and getting three partial views of their architecture. <strong style={{color:"#F1F5F9"}}>Cobalt unifies what all three categories provide:</strong> the infrastructure layer (CMDB), the application catalog (EAM), and the process execution layer (process mining) — but discovered automatically from runtime across all vendor platforms.</p>
  </Card>
</div>)}

function ThreatTab(){
  const sorted=[...allCompetitors].sort((a,b)=>b.closestToCobalt-a.closestToCobalt);
  return(<div>
    <Section title="Proximity to Cobalt's Differentiation">
      <p style={{color:"#94A3B8",fontSize:11,marginBottom:12}}>"Proximity" = how close to automated, cross-vendor, business-process-level runtime discovery.</p>
      {sorted.map((c,i)=>(
        <Card key={c.id} style={{marginBottom:6,borderLeft:`3px solid ${i<2?"#EF4444":i<5?"#F59E0B":"#1E293B"}`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
            <div><span style={{marginRight:3}}>{c.logo}</span><span style={{fontWeight:700,color:"#F1F5F9",fontSize:12}}>{c.name}</span><CatBadge cat={c.category}/>{i<2&&<Badge color="#EF4444" bg="#EF444420">WATCH</Badge>}</div>
            <span style={{color:"#94A3B8",fontSize:10}}>Proximity: <Stars count={c.closestToCobalt} color="#F59E0B"/></span>
          </div>
          <p style={{color:"#94A3B8",fontSize:10,lineHeight:1.5,margin:0}}>
            {c.id==="celonis"&&"Most credible adjacent threat. Analyzes process execution via event logs. If they expand beyond logs (network discovery, runtime agents), direct competition. Capital + brand + customers. But event log architecture is fundamental — pivoting is a major technical shift."}
            {c.id==="ardoq"&&"Most aligned EAM vendor. Integration-first, graph-based. 20+ API integrations. Most likely EAM vendor to attempt runtime discovery. Watch acqui-hires."}
            {c.id==="leanix"&&"Signavio integration = 'process mining + architecture' combo. Bounded to SAP ecosystem. Increasingly 'SAP transformation platform.'"}
            {c.id==="sn_cmdb"&&"Real automated infra discovery + billions in AI. If they acquire process mining or business arch company → most existential CMDB-side threat. Position as complementary."}
            {c.id==="sap_signavio"&&"LeanIX+Signavio is the closest competitor combination to Cobalt's full story — but SAP-ecosystem only."}
            {c.id==="microsoft_pm"&&"Bundled distribution. Less mature but Microsoft AI + distribution = low-end disruption risk."}
            {c.id==="bmc_cmdb"&&"Second-largest CMDB. Same infra-only limitation as ServiceNow. Strong in mega-banks but no business process layer."}
            {c.id==="uipath_pm"&&"Mining serves RPA pipeline. Different value prop. Not a direct threat."}
            {c.id==="device42"&&"Discovery-first CMDB with some app-level ADM. Goes slightly beyond infra into network-level app connections. Freshworks acquisition may accelerate."}
            {c.id==="bizzdesign"&&"Standards purist. Won't pivot to discovery. Not a threat."}
            {c.id==="orbus"&&"Niche Microsoft play. Not a threat."}
            {c.id==="flexera"&&"Asset intelligence, not dependency discovery. Different problem."}
          </p>
        </Card>
      ))}
    </Section>
    <Section title="Scenarios">
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:8}}>
        {[
          {l:"HIGH",c:"#EF4444",t:"ServiceNow acquires process mining co",d:"Infra discovery + process mining + installed base + AI budget = existential."},
          {l:"HIGH",c:"#EF4444",t:"Celonis moves beyond event logs",d:"Capital, brand, customers. If they crack non-log discovery, direct competition."},
          {l:"MED",c:"#F59E0B",t:"Ardoq adds runtime discovery",d:"Most technically aligned EAM vendor. Watch product + hiring."},
          {l:"MED",c:"#F59E0B",t:"BMC or ServiceNow adds business process layer",d:"CMDB vendors adding process context would close the gap from the infrastructure side."},
          {l:"MED",c:"#F59E0B",t:"Microsoft PM matures via Copilot",d:"Bundled distribution + AI = low-end disruption."},
          {l:"OPP",c:"#22C55E",t:"Categories stay siloed",d:"If CMDB stays infra, PM stays log-bound, EAM stays manual — Cobalt's cross-category position is uncontested."},
        ].map((s,i)=>(
          <Card key={i} style={{borderLeft:`3px solid ${s.c}`}}>
            <div style={{color:s.c,fontSize:9,fontWeight:700,marginBottom:3}}>{s.l==="OPP"?"OPPORTUNITY":`${s.l} RISK`}</div>
            <div style={{color:"#F1F5F9",fontWeight:600,fontSize:11,marginBottom:3}}>{s.t}</div>
            <p style={{color:"#475569",fontSize:10,lineHeight:1.4,margin:0}}>{s.d}</p>
          </Card>
        ))}
      </div>
    </Section>
  </div>);
}

function PositionTab(){return(<div>
  <Section title="Cobalt vs. Three Categories">
    <Card style={{borderLeft:`4px solid ${cobalt.color}`,marginBottom:14}}>
      <div style={{color:cobalt.color,fontSize:15,fontWeight:800,marginBottom:5}}>Runtime Architecture Intelligence</div>
      <p style={{color:"#E2E8F0",fontSize:12,lineHeight:1.7,margin:"0 0 8px"}}>The first platform that discovers what actually runs in production — replacing manual architecture catalogs (EAM), event-log-bounded process analysis (Process Mining), and infrastructure-only discovery (CMDB) with runtime truth across every vendor platform.</p>
    </Card>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(170px, 1fr))",gap:8,marginBottom:14}}>
      {[
        {t:"vs. EAM",c:"#3B82F6",items:["Manual app catalogs","Data decays in weeks","No runtime visibility","✓ Cobalt: auto-discovers from production"]},
        {t:"vs. Process Mining",c:"#F59E0B",items:["Needs structured event logs","Only sees log-producing systems","Can't see vendor black boxes","✓ Cobalt: discovers across ALL systems"]},
        {t:"vs. CMDB/ITOM",c:"#A855F7",items:["Infrastructure only (servers, DBs)","No business process layer","No cross-vendor visibility","✓ Cobalt: business process layer on top"]},
      ].map((col,i)=>(
        <Card key={i} style={{borderTop:`3px solid ${col.c}`}}>
          <div style={{color:col.c,fontSize:10,fontWeight:700,marginBottom:6}}>{col.t}</div>
          <div style={{fontSize:11,lineHeight:1.8}}>{col.items.map((item,j)=><div key={j} style={{color:item.startsWith("✓")?cobalt.color:"#64748B",fontWeight:item.startsWith("✓")?600:400}}>{item}</div>)}</div>
        </Card>
      ))}
    </div>
  </Section>
  <Section title="Messaging Pillars">
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      <Card style={{borderTop:"3px solid #22C55E"}}>
        <div style={{color:"#22C55E",fontSize:10,fontWeight:700,marginBottom:5}}>DO SAY</div>
        <div style={{color:"#CBD5E1",fontSize:11,lineHeight:1.8}}>• "Runtime production truth"<br/>• "Cross-vendor visibility"<br/>• "Business process dependencies"<br/>• "Beyond event logs"<br/>• "Zero manual effort"<br/>• "Complementary to ServiceNow CMDB"<br/>• "DORA / operational resilience"<br/>• Price at parity or above LeanIX</div>
      </Card>
      <Card style={{borderTop:"3px solid #EF4444"}}>
        <div style={{color:"#EF4444",fontSize:10,fontWeight:700,marginBottom:5}}>DON'T SAY</div>
        <div style={{color:"#CBD5E1",fontSize:11,lineHeight:1.8}}>• "Better EA tool" or "better CMDB"<br/>• "Better process mining"<br/>• "AI-powered" (everyone claims AI)<br/>• TOGAF/ArchiMate language<br/>• Competitive with ServiceNow/Celonis<br/>• Undercut pricing<br/>• "We replace your tools"</div>
      </Card>
    </div>
  </Section>
  <Section title="Key Takeaways">
    <div style={{display:"grid",gap:5}}>
      {[
        {n:"1",t:"Three categories, one empty quadrant",d:"CMDB automates infra discovery. Process mining analyzes event logs. EAM catalogs apps manually. Nobody does cross-vendor runtime business process discovery."},
        {n:"2",t:"Cobalt bridges all three",d:"We provide what banks currently buy from 3 separate categories — but from a single runtime observation point."},
        {n:"3",t:"Celonis is the closest adjacent threat",d:"Process mining is the nearest category. Event log dependency is fundamental but watch for expansion."},
        {n:"4",t:"ServiceNow acquisition risk is existential",d:"If ServiceNow buys up-stack (process mining + business arch), they have infra + process + distribution."},
        {n:"5",t:"Position as complementary, not competitive",d:"Don't compete with ServiceNow CMDB or Celonis. Layer on top. 'We give you the view they can't.'"},
        {n:"6",t:"Banking is where all three converge",d:"Banks buy CMDB + EAM + process mining. Cobalt unifies all three with deeper, broader discovery."},
        {n:"7",t:"The 40–60% gap is the moat",d:"Event logs + network scanning cover 40–60% of systems. Vendor platforms, mainframes, SaaS internals have no logs. That gap is permanent."},
        {n:"8",t:"Price reflects cross-category value",d:"Per-process model ($60K–$300K+) is justified because we deliver value that currently requires 3 separate tool categories."},
      ].map(item=>(
        <Card key={item.n}>
          <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
            <div style={{background:cobalt.color,color:"#000",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:10,flexShrink:0}}>{item.n}</div>
            <div><div style={{fontWeight:700,color:"#F1F5F9",fontSize:11,marginBottom:1}}>{item.t}</div><div style={{color:"#64748B",fontSize:10,lineHeight:1.4}}>{item.d}</div></div>
          </div>
        </Card>
      ))}
    </div>
  </Section>
</div>)}

export default function App(){
  const [tab,setTab]=useState(0),  [selected,setSelected]=useState(null),[filter,setFilter]=useState("all");
  return(
    <div style={{background:"#020617",color:"#E2E8F0",minHeight:"100vh",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"}}>
      <div style={{padding:"14px 18px 0"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{background:cobalt.color,borderRadius:7,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:14,color:"#000"}}>C</div>
          <div><h1 style={{margin:0,fontSize:16,fontWeight:800,color:"#F1F5F9"}}>Competitive Intelligence</h1><p style={{margin:0,fontSize:10,color:"#475569"}}>Cobalt vs. EAM + Process Mining + CMDB — March 2026</p></div>
        </div>
      </div>
      <div style={{padding:"8px 18px",overflowX:"auto",whiteSpace:"nowrap",borderBottom:"1px solid #1E293B"}}>
        {tabs.map((t,i)=><button key={i} onClick={()=>setTab(i)} style={{background:"none",border:"none",color:tab===i?"#F1F5F9":"#475569",fontSize:11,fontWeight:tab===i?700:500,padding:"5px 10px",cursor:"pointer",borderBottom:tab===i?`2px solid ${cobalt.color}`:"2px solid transparent",whiteSpace:"nowrap"}}>{t}</button>)}
      </div>
      <div style={{padding:18,maxWidth:1100}}>
        {tab===0&&<OverviewTab selected={selected} setSelected={setSelected} filter={filter} setFilter={setFilter}/>}
        {tab===1&&<ProductsAITab filter={filter} setFilter={setFilter}/>}
        {tab===2&&<PricingGTMTab filter={filter} setFilter={setFilter}/>}
        {tab===3&&<GeoTab/>}
        {tab===4&&<IndustryTab/>}
        {tab===5&&<ThreatTab/>}
        {tab===6&&<PositionTab/>}
      </div>
    </div>
  );
}
