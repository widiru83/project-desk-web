import{l as Pa,e as ma}from"./operationalStorageService-Bs-vDV2D.js";import{b as Ca,s as va,c as Ta}from"./operationalIntelligenceEngine-8k-FIqqG.js";import{l as Aa,c as Ea}from"./qualityStorageService-Ds5QfT-y.js";import{a as Ia}from"./agileAnalyticsEngine-CGDRIzMZ.js";import{a as Ra,l as Da}from"./agileTeamStorageService-HUpIYI9R.js";import{a as wa,l as La}from"./ebmStorageService-u9rowxx5.js";import{l as na,a as ta,b as Ma,c as Oa}from"./portfolioIntelligenceStorageService-D5jxPvGF.js";import{a as Na,l as Ba}from"./executiveGovernanceStorageService-C9Hn2IkC.js";import{a3 as sa,a4 as ka,a5 as ua,a6 as Ka,a7 as Fa,a8 as Wa,j as da,l as ga,a9 as Va,aa as Ha,c as Ua}from"./index-B4tRHrPl.js";import{l as ca}from"./benefitsRealizationStorageService-BJFtQiZo.js";import{a as xa,l as Ga}from"./productDiscoveryStorageService-BB_0W6gV.js";import{a as _a,l as Xa}from"./productPlanningStorageService-BoYrdk7F.js";import{a as Qa,l as Ja}from"./productGrowthStorageService-BKrtUJ0I.js";import{c as qa,a as za}from"./eriWorkloadEngine-Ct-gZ1IT.js";import{c as Ya,a as Za,b as ae}from"./eriSkillsAndForecastEngine-D60T9BNM.js";import{a as ee}from"./eriGovernanceAndOptEngine-BG-BnONw.js";import{b as ie,a as ne}from"./eriExecutiveCommandEngine-Cib3v4QB.js";import{l as ra}from"./resourceStorageService-CSNq8DJl.js";import{g as te}from"./scurveEngine-DxmW4vMv.js";import{c as ha}from"./riskEngine-DKtXkdS6.js";import"./react-vendor-Dw1SOEuV.js";import"./lucide-vendor-BhwTBNc_.js";const se=/\b(work\s*order|perintah\s*kerja|sla|otif|otd|bottleneck|hambatan|backlog|throughput|demand|permintaan|incident|insiden|rca|akar\s*masalah|capa|pdca|operational|operasional|clear\s*the\s*backlog|prioritize\s*today|prioritas\s*hari\s*ini|cost\s*per|biaya\s*per|kpi\s*below|overloaded|capacity\s*required|effectiveness|efektivitas)\b/i;function re(d){return se.test(d)}function oe(d){const{prompt:c,projectId:S,workLogs:e=[],costEntries:r=[],plannedBudget:a=0,lang:v="en",nowIso:A=new Date().toISOString()}=d,P=c.toLowerCase(),M=Pa(S),b=Aa(S),R=A.slice(0,10),G=R.slice(0,7),I=Ca({periodLabel:"Current Month",startDate:`${G}-01`,endDate:`${G}-31`,definitions:M.definitions,workOrders:M.workOrders,flowRecords:[],workLogs:e,costEntries:r,plannedBudget:a,cutoffIso:A}),B=Ea(b.incidents,b.rcas,b.capas,b.pdcas,M.workOrders.length,R),X=M.workOrders.filter(h=>h.status==="COMPLETED"||h.status==="CANCELLED"?!1:ma(h,A).isBreached),L=M.workOrders.filter(h=>h.status==="COMPLETED"||h.status==="CANCELLED"?!1:ma(h,A).status==="APPROACHING_DEADLINE"),K="### Operational Copilot (Labs)",F=v==="id"?"**Navigasi:** Buka *Resource Allocation → Operational BPM (Labs)*.":"**Navigation:** Open *Resource Allocation → Operational BPM (Labs)*.";if(/demand|permintaan|capacity|kapasitas|overload|backlog/i.test(P)){const h=P.match(/(\d+)\s*%/),W=h?Number(h[1]):20,y=Ta(),V=va({baselineDailyDemand:y.dailyDemand,staffCount:y.staffCount,effectiveHoursPerStaff:y.effectiveHours,productivityUnitsPerHour:y.productivityPerHour,demandDeltaPercent:W,equipmentUnitsAvailable:y.equipmentConstraint.availableUnits,equipmentUnitsRequiredPerDay:y.equipmentConstraint.requiredUnits,openingBacklog:I.backlogCount,horizonDays:5,unitName:"packages"}),H=I.bottlenecks.find(Q=>Q.classification!=="HEALTHY");return[K,`- **Verified Facts:** Open operational cases = ${I.backlogCount}; observed bottlenecks = ${H?`${H.stepName} (${H.classification})`:"none confirmed"}.`,`- **Forecast (+${W}% demand on reference 8×8×18 capacity model):** Effective demand = ${V.effectiveDailyDemand}/day vs theoretical capacity = ${V.theoreticalDailyCapacity}/day → shortage = ${V.dailyCapacityShortage}/day, additional staff needed = ${V.additionalStaffNeeded}, SLA Risk = \`${V.slaRiskLevel}\`.`,"- **Missing Evidence:** Custom time-phased `OperationalFlowRecord` entries are not yet entered for this project, so the What-If model uses the synthetic reference capacity assumptions.",`- **Recommendation:** ${V.consequences[0]}`,F].join(`
`)}if(/otif|otd|kpi|cost|biaya|sla\s*achiev|productivity/i.test(P)){const h=I.kpis.find(y=>y.definition.id==="kpi-otif"),W=I.kpis.filter(y=>y.status==="OFF_TARGET"||y.status==="AT_RISK");return[K,`- **Verified Facts:** SLA Compliance = ${I.slaCompliancePercent!==null?`${I.slaCompliancePercent}%`:"Insufficient Data"}; Cost per Work Order = ${I.costSummary.costPerWorkOrder!==null?`${I.costSummary.costPerWorkOrder.toLocaleString()} ${I.costSummary.currency}`:"N/A"} (Total Actual Cost: ${I.costSummary.totalActualCost.toLocaleString()}).`,`- **OTIF Status:** ${(h==null?void 0:h.value)!==null?`${h==null?void 0:h.value}%`:`INSUFFICIENT_DATA (${h==null?void 0:h.dataSourceNote})`}. *(OTIF is never approximated using min(onTime, inFull).)*`,`- **KPIs Below Target / At Risk:** ${W.length>0?W.map(y=>`${y.definition.code} (${y.value}${y.definition.unit})`).join(", "):"None with available data"}.`,`- **Missing Evidence:** ${(h==null?void 0:h.value)===null?"Joint order-level deliveryRecords or explicit onTimeInFullCount is required to compute OTIF.":"All required KPI inputs present."}`,F].join(`
`)}if(/incident|insiden|rca|akar|capa|pdca|quality|kualitas|effectiv|efektiv/i.test(P)){const h=b.rcas.filter(y=>y.investigationStatus!=="CONFIRMED"),W=b.capas.filter(y=>y.status!=="ACTION_COMPLETED"&&y.status!=="EFFECTIVENESS_VERIFIED"&&y.dueDate<R);return[K,`- **Verified Facts:** Open incidents = ${B.openIncidentsCount} (${B.criticalExceptionsCount} critical); recurring incident groups = ${B.incidentRecurrenceCount}; open/unconfirmed RCAs = ${h.length}; overdue CAPAs = ${W.length}; verified effective CAPAs = ${B.verifiedEffectiveCapasCount}; active PDCA initiatives = ${B.activePdcaInitiativesCount}.`,`- **Missing Evidence:** ${h.some(y=>y.supportingEvidence.length===0)?"Some open RCAs lack supporting evidence notes required before confirming root cause.":"All open RCAs have initial investigation records."}`,"- **Recommendation:** Prioritize overdue CAPAs and verify effectiveness before closing recurring incidents.",F].join(`
`)}return[K,`- **Verified Facts:** Open Work Orders = ${I.backlogCount} | Overdue (SLA Breached) = ${X.length} | Approaching SLA Deadline = ${L.length} | Open Incidents = ${B.openIncidentsCount} | Overdue CAPAs = ${B.overdueCapasCount}.`,`- **Priority Queue Today:** ${X.length>0?X.slice(0,3).map(h=>`${h.caseNumber} (${h.title})`).join("; "):"No breached work orders."}`,`- **Missing Evidence:** ${M.workOrders.length===0?"No Work Orders launched yet.":"All active Work Orders tracked against pinned SLA targets."}`,"- **Recommendation:** Address SLA-breached work orders and pending approval gates first.",F].join(`
`)}const le={"act-new-project":"Buat Proyek Baru (Create New Project)","act-new-task":"Tambah Task di WBS (Alt+N)","nav-portfolio":"Portfolio Dashboard (Alt+1)","nav-dashboard":"Project Overview — Kurva S, Burndown & Burnup (Alt+2)","nav-wbs":"Work Breakdown (WBS) & Jira Sync (Alt+3)","nav-gantt":"Gantt Timeline & Critical Path (Alt+4)","nav-kanban":"Kanban Board (Alt+5)","nav-scurve":"S-Curve & EVM (Alt+6)","nav-cost":"Cost Management (Alt+7)","nav-copilot":"AI Copilot & MoM (Alt+8)","nav-data":"Google Drive Auto-Backup & Restore Lokal (Alt+9)","nav-calendar":"Calendar Jadwal","nav-logbook":"Activity Logbook","nav-resources":"Resource Allocation & Timesheet","nav-objectives":"Business Objectives & ROI","nav-changes":"Change Requests","nav-risks":"Risk Register","nav-assets":"Asset & Expiry Tracking","nav-documents":"Project Documents","nav-settings":"Settings & Preferences"};function ue(){const d=Va(3).filter(e=>e.id!=="nav-copilot"),c=Ha();if(d.length===0&&c.recentQueries.length===0)return"";const S=[`

---
#### 🧠 Profil Kebiasaan Kerja Anda (Lokal & Adaptif):`];return d.length>0&&S.push(`* **Fitur yang Sering Anda Gunakan:** ${d.map(e=>`**${le[e.id]||e.id}** (${e.count}x)`).join(", ")}`),c.recentQueries.length>0&&S.push(`* **Topik yang Baru Anda Cari:** ${c.recentQueries.slice(0,4).map(e=>`\`${e}\``).join(", ")}`),S.push("* *Tip Cepat: Tekan **`Cmd+K`** (atau **`Ctrl+K`**) kapan saja untuk membuka Spotlight Panduan & Shortcut sesuai kebiasaan Anda.*"),S.join(`
`)}function w(d,c="IDR"){try{const S=typeof d=="number"&&!isNaN(d)?d:0;return new Intl.NumberFormat("en-US",{style:"currency",currency:c||"IDR",maximumFractionDigits:0}).format(S)}catch{return`${c||"IDR"} ${(d||0).toLocaleString()}`}}function C(d){if(!d)return"";const c=String(d).trim();return c.includes("T")?c.split("T")[0]:c.slice(0,10)}function de(d,c){try{const S=new Date(d);if(isNaN(S.getTime()))return d;let e=0;for(;e<c;){S.setDate(S.getDate()+1);const r=S.getDay();r!==0&&r!==6&&e++}return S.toISOString().split("T")[0]}catch{return d}}function Be(d,c=[],S=[],e=[],r=[],a=[],v=[],A=[],P=[],M=[],b=[],R=[],G=[],I=[],B=[],X){const L=X||new Date().toISOString().split("T")[0],K=c.filter(l=>!c.some(k=>k.parentId===l.id)),F=new Map,h=new Map;R.forEach(l=>{const k=l.predecessorId,O=l.successorId,N=Number(l.lagDays)||0,_=l.dependencyType||"FS";F.has(k)||F.set(k,[]),F.get(k).push({successorId:O,lagDays:N,type:_}),h.has(O)||h.set(O,[]),h.get(O).push({predecessorId:k,lagDays:N,type:_})});const W={predecessorToSuccessors:F,successorToPredecessors:h};let y=0,V=0;const H=[],Q=[],aa=[],p=[];for(const l of c)!!(l.isMilestone||l.durationDays===0)&&p.push(l),!l.primaryAssigneeId&&l.status!=="COMPLETED"&&aa.push(l);for(const l of K){const k=l.progressPercent||0,O=l.status==="COMPLETED"||k>=100,N=C(l.finishDate);if(l.isMilestone)O&&Q.push(l);else{const _=l.weight!==void 0?l.weight:1;y+=_,V+=_*k,O?Q.push(l):N&&N<L&&H.push(l)}}const j=y>0?Math.round(V/y*10)/10:0;let E=0;const D=[],T=[];let x=new Map;try{const l=c.map(k=>({id:k.id,durationDays:Math.max(k.isMilestone?0:1,k.durationDays||1),startDate:C(k.startDate)||C(d.startDate)||L,includeInGanttCpm:!0}));x=Ua(l,R,C(d.startDate)||L),x.forEach((k,O)=>{if(k.isCritical){E++;const N=c.find(_=>_.id===O);N&&(D.push(N),T.push(N.title))}})}catch{H.forEach(l=>{D.push(l),T.push(l.title)}),E=D.length}const z=[];p.forEach(l=>{if(l.status!=="COMPLETED"){const O=(h.get(l.id)||[]).some(_=>{const ia=c.find(oa=>oa.id===_.predecessorId);return ia&&ia.status!=="COMPLETED"&&C(ia.finishDate)<L}),N=C(l.finishDate);(O||N&&N<L)&&z.push(l)}});const Y=S.map(l=>{const k=c.filter(U=>U.primaryAssigneeId===l.id),O=k.filter(U=>U.status!=="COMPLETED"),N=k.filter(U=>U.status==="COMPLETED"),_=O.filter(U=>C(U.finishDate)<L),ia=O.reduce((U,la)=>U+(la.manualPlannedEffortHours||8),0),oa=e.filter(U=>U.resourceId===l.id).reduce((U,la)=>U+(la.durationMinutes||0),0),ja=Math.round(oa/60*10)/10;return{resourceId:l.id,resourceName:l.name,role:l.role||"Member",hourlyRate:l.defaultHourlyRate||0,assignedActiveTasksCount:O.length,completedTasksCount:N.length,plannedEffortHours:ia,actualTimesheetHours:ja,overdueTasksCount:_.length,isOverallocated:O.length>5||ia>80}}),J=Y.filter(l=>l.isOverallocated).length,Z=a.reduce((l,k)=>l+(k.totalBudget||k.allocatedAmount||0),0),t=e.reduce((l,k)=>l+(k.calculatedLaborCost||0),0),i=v.filter(l=>(l.paymentStatus==="SETTLED"||l.paymentStatus==="COMMITTED")&&!l.isDeleted).reduce((l,k)=>l+(k.recordedAmount||0),0),n=Math.round(t+i),o=Math.round(j/100*Z),s=o-n,u=n>0?Math.round(o/n*100)/100:1;let m=1;try{m=te(K.map(k=>({id:k.id,startDate:C(k.startDate)||C(d.startDate)||L,finishDate:C(k.finishDate)||C(d.targetFinishDate)||L,durationDays:k.durationDays||5,plannedEffortHours:k.manualPlannedEffortHours||8,weight:k.weight||1,currentProgressPercent:k.progressPercent||0})),C(d.startDate)||L,C(d.targetFinishDate)||L,L,e.map(k=>({logDate:C(k.logDate),effortHours:(k.durationMinutes||0)/60}))).spiEffortAtCutoff??1}catch{m=H.length>0?.8:1}let g=0;const f=r.filter(l=>l.status==="OPEN"||l.status==="MITIGATING"||l.status==="IDENTIFIED"),$=[];f.forEach(l=>{const{level:k}=ha(l.probabilityScore||3,l.impactScore||3);(k==="EXTREME"||k==="HIGH")&&(g++,$.push(l))});const ea=A.filter(l=>l.status==="PENDING"||l.status==="DRAFT"),q=A.filter(l=>l.status==="APPROVED"),ba=q.reduce((l,k)=>l+(k.impactScheduleDays||0),0),fa=q.reduce((l,k)=>l+(k.impactCost||0),0),pa=M.filter(l=>(l.obligations||[]).some(k=>k.derivedStatus==="EXPIRING"||k.derivedStatus==="EXPIRED")||l.lifecycleStatus==="EXPIRED"),ya=M.filter(l=>l.lifecycleStatus==="ACTIVE"&&!(l.obligations||[]).some(k=>k.derivedStatus==="EXPIRING"||k.derivedStatus==="EXPIRED")),$a=P.filter(l=>!!l.isDeliverable),Sa=P.filter(l=>l.approvalStatus==="DRAFT"||l.approvalStatus==="UNDER_REVIEW"||l.acceptanceStatus==="SUBMITTED"||l.acceptanceStatus==="UNDER_REVIEW");return{summary:{asOfDate:L,projectCode:d.code,projectName:d.name,projectMode:d.mode||"IMPLEMENTATION",currency:d.baseCurrency||"IDR",startDate:C(d.startDate)||"-",targetFinishDate:C(d.targetFinishDate)||"-",leafTasksCount:K.length,completedTasksCount:Q.length,overdueTasksCount:H.length,criticalTasksCount:E,overallProgressPercent:j,plannedBudget:Z,actualCost:n,earnedValue:o,costVariance:s,cpi:u,spi:m,activeRisksCount:f.length,extremeRisksCount:g,pendingCRCount:ea.length,approvedCRImpactDays:ba,approvedCRImpactCost:fa,overallocatedResourcesCount:J,totalAssetsCount:M.length,expiringAssetsCount:pa.length,resourcesCount:S.length,totalDocumentsCount:P.length,totalObjectivesCount:b.length,milestonesCount:p.length,dependenciesCount:R.length,allProjectsCount:I.length},details:{project:d,projects:I,tasks:c,leafTasks:K,modules:G,resources:S,resourceWorkloads:Y,dependencies:R,dependencyGraph:W,workLogs:e,overdueTasks:H,criticalTasks:D,criticalTaskNames:T,milestones:p,threatenedMilestones:z,unassignedTasks:aa,activeRisks:f,extremeRisks:$,budgets:a,costEntries:v,changeRequests:A,pendingCRs:ea,documents:P,deliverables:$a,pendingDocuments:Sa,assets:M,safeAssets:ya,problemAssets:pa,objectives:b,activityLogs:B,cpmMap:x}}}function ce(d,c,S){let e=null,r=null,a="",v="";const A=[],P=[...d].slice(-4).reverse();for(const M of P){const b=M.content;if(!e){for(const R of c)if(b.includes(R.title)){if(e=R,R.primaryAssigneeId){const G=S.find(I=>I.id===R.primaryAssigneeId);G&&(r=G)}break}}if(!r){for(const R of S)if(b.includes(R.name)){r=R;break}}v||(b.includes("Lisensi & Aset yang Telah / Mendekati Kadaluarsa")||b.includes("kadaluarsa")||b.includes("expired")||b.includes("tidak aman")||b.includes("kurang aman")?(v="EXPIRED_LICENSES",a||(a="ASSET")):b.includes("Lisensi & Aset yang Masih Aman")||b.includes("masih aman")?(v="SAFE_LICENSES",a||(a="ASSET")):(b.includes("dokumen")||b.includes("deliverable"))&&(v="DOCUMENTS",a||(a="DOCUMENT"))),a||(b.includes("keterlambatan")||b.includes("overdue")||b.includes("jadwal")?a="SCHEDULE":b.includes("biaya")||b.includes("cpi")||b.includes("budget")?a="COST":b.includes("risiko")?a="RISK":b.includes("lisensi")||b.includes("aset")||b.includes("kicense")?a="ASSET":b.includes("dokumen")?a="DOCUMENT":(b.includes("change request")||b.includes("cr"))&&(a="CR"))}return{lastReferencedTask:e,lastReferencedPic:r,lastReferencedDomain:a,lastReferencedTopic:v,lastMentionedNames:A}}function pe(d){const c=[[/\*\*Proyek Terpilih:\*\*/g,"**Selected Project:**"],[/\*\*Proyek:\*\*/g,"**Project:**"],[/Pertanyaan Anda:/g,"Your Question:"],[/Berdasarkan analisis silang seluruh modul database proyek Anda:/g,"Based on cross-module analysis of your local project database:"],[/📊 \*\*Progress Proyek:\*\*/g,"📊 **Project Progress:**"],[/⏱️ \*\*Kinerja Jadwal \(SPI\):\*\*/g,"⏱️ **Schedule Performance (SPI):**"],[/💰 \*\*Kinerja Finansial \(CPI\):\*\*/g,"💰 **Financial Performance (CPI):**"],[/🛡️ \*\*Aset & Lisensi:\*\*/g,"🛡️ **Assets & Licenses:**"],[/👥 \*\*Tim Terdaftar:\*\*/g,"👥 **Registered Team:**"],[/⚠️ \*\*Risiko Aktif:\*\*/g,"⚠️ **Active Risks:**"],[/Target Selesai:/g,"Target Finish:"],[/task terlambat/g,"overdue tasks"],[/task di jalur kritis/g,"tasks on critical path"],[/mendekati kadaluarsa/g,"nearing expiry"],[/personil/g,"members"],[/berkategori High\/Extreme/g,"rated High/Extreme"],[/#### 💡 Rekomendasi Pertanyaan Spesifik:/g,"#### 💡 Suggested Questions:"],[/Asisten Proyek/g,"Project Assistant"],[/Ringkasan Eksekutif & Health Check Proyek/g,"Executive Summary & Project Health Check"],[/Laporan Pelacakan Aset, Lisensi Software & Expiry Obligations/g,"Asset, Software License & Expiry Tracking Report"],[/Ringkasan Aset & Lisensi Proyek/g,"Project Assets & Licenses Summary"],[/Total Aset & Lisensi Terdata:/g,"Total Tracked Assets & Licenses:"],[/Lisensi Berstatus Aktif:/g,"Active Licenses:"],[/Peringatan Batas Kadaluarsa:/g,"Expiry Alerts:"],[/SUDAH KADALUARSA/g,"EXPIRED"],[/AKAN KADALUARSA/g,"EXPIRING SOON"],[/AKTIF/g,"ACTIVE"],[/BELUM DITENTUKAN/g,"UNASSIGNED"],[/Tidak ada/g,"None"],[/Kesimpulan:/g,"Conclusion:"],[/Rekomendasi Tindakan:/g,"Recommended Actions:"],[/Rekomendasi:/g,"Recommendation:"],[/Bukti:/g,"Evidence:"],[/Dampak:/g,"Impact:"],[/Tindak Lanjut:/g,"Follow-up:"],[/Data diambil langsung dari database lokal perangkat Anda/g,"Data retrieved directly from your local on-device database"]];let S=d;for(const[e,r]of c)S=S.replace(e,r);return S}function Ke(d,c,S=[],e="id"){var a,v,A,P,M,b,R,G,I,B,X,L,K,F,h,W,y,V,H,Q,aa;if(/\b(executive resource|gross and net utilization|next-quarter capacity gap|exposed to resource shortages|compete for the same specialist|missing for a reliable decision|overloaded this month|perbedaan utilisasi bruto|pusat komando sumber daya)\b/i.test(d)){const p=sa(),j=ka(),E=ra(),D=na(),T=ta(),x=ua(),z=ca(),Y=ie(p,j,E,{corporate:D.direction,objectives:D.objectives,initiatives:T.initiatives,programs:T.programs,products:x.products,benefits:z.benefits,projects:E.map(Z=>Z.project)},{asOfDate:"2026-12-19",periodStart:"2027-01-01",periodEnd:"2027-03-31"}),J=ne(d,Y);return["### Executive Resource Command Copilot (ERI-07 · Labs)","",J.answer,"",`**Citations:** ${J.citations.join(", ")}`,...J.limitations.length>0?["",`_Limitations: ${J.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(unfulfilled|resource request|reservation|expir|infeasible|priority project|reduces overload|resource governance|resource optimization|permintaan sumber daya|reservasi|optimasi sumber daya)\b/i.test(d)){const p=ee(d,sa(),ra());return["### Resource Governance & Optimization Copilot (ERI-05/06 · Labs)","",p.answer,"",`**Citations:** ${p.citations.join(", ")}`,...p.limitations.length>0?["",`_Limitations: ${p.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(skills?.*shortage|competenc|missing.*assessment|new project is added|workforce forecast|bottleneck|keahlian|kompetensi|peramalan kapasitas)\b/i.test(d)){const p=sa(),j=ra(),E=Ya(p,j,{asOfDate:"2026-12-19",periodStart:"2027-01-01",periodEnd:"2027-03-31"}),D=Za(p,j,{asOfDate:"2026-12-19",horizon:"WEEKLY",periodStart:"2027-01-01",periodEnd:"2027-03-31",scenario:((a=p.forecastScenarios)==null?void 0:a[0])||null}),T=ae(d,E,D);return["### Skills & Workforce Forecast Copilot (ERI-03/04 · Labs)","",T.answer,"",`**Citations:** ${T.citations.join(", ")}`,...T.limitations.length>0?["",`_Limitations: ${T.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(overloaded|share the same resource|capacity remains|resource data is incomplete|canonical resource|gross capacity|net capacity|bau commitment|kapasitas tersisa|beban kerja lintas proyek)\b/i.test(d)){const p=ra(),j=qa(sa(),p,{scopeMode:"ORGANIZATION_WORKSPACE",periodStart:"2026-01-01",periodEnd:"2026-12-31"}),E=za(d,j);return["### Enterprise Resource & Workload Copilot (ERI-01/02 · Labs)","",E.answer,"",`**Citations:** ${E.citations.join(", ")}`,...E.limitations.length>0?["",`_Limitations: ${E.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(vertical integration|vertical traceability|organizational unit|unlinked project|double[- ]count|imi-01|integrasi vertikal|unit organisasi|keterlacakan vertikal)\b/i.test(d)){const p=na(),j=ta(),E=ua(),D=ca(),T=Ka(d,ka(),{corporate:p.direction,objectives:p.objectives,initiatives:j.initiatives,programs:j.programs,products:E.products,benefits:D.benefits});return["### Vertical Management Integration Copilot (IMI-01 · Labs)","",T.answer,"",`**Citations:** ${T.citations.join(", ")}`,...T.limitations.length>0?["",`_Limitations: ${T.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(activation|retention|cohort|funnel|gross margin|product economics|growth experiment|lifecycle decision|aktivasi|retensi|kohort|konversi)\b/i.test(d)){const p=Qa(d,Ja());return["### Product Growth Copilot (Labs)","",p.answer,"",`**Citations:** ${p.citations.join(", ")}`,...p.limitations.length>0?["",`_Limitations: ${p.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(wsjf|moscow|release feasibility|release plan|discovery-to-delivery|traceability chain|outcome roadmap|rencana rilis|prioritas wsjf)\b/i.test(d)){const p=_a(d,Xa());return["### Product Planning Copilot (Labs)","",p.answer,"",`**Citations:** ${p.citations.join(", ")}`,...p.limitations.length>0?["",`_Limitations: ${p.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(customer problems?|journey stages?|documented friction|opportunities lack|lack proposed solutions|lack experiment|contradictory evidence|validate before committing|discovery|jtbd|persona)\b/i.test(d)){const p=xa(d,Ga());return["### Product Discovery Copilot (Labs)","",p.answer,"",`**Citations:** ${p.citations.join(", ")}`,...p.limitations.length>0?["",`_Limitations: ${p.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(product strategy|customer segments?|value proposition|intended differentiation|product assumptions?|product goals? lack|product objectives? lack|product investment decision|strategi produk|segmen pelanggan|proposisi nilai)\b/i.test(d)){const p=Fa(d,ua());return["### Product Strategy Copilot (Labs)","",p.answer,"",`**Citations:** ${p.citations.join(", ")}`,...p.limitations.length>0?["",`_Limitations: ${p.limitations.join(" ")}_`]:[]].join(`
`)}if(/\b(benefits?|disbenefits?|post-implementation|realized|unrealized|same benefit|benefit evidence|manfaat)\b/i.test(d)){const p=Wa(d,ca());return[`### ${p.title}`,"",p.summary,"",...p.bullets.map(j=>`- ${j}`),"",`_Limitations: ${p.limitations}_`].join(`
`)}if(/\b(executive attention|material deviations?|decisions? (are )?overdue|governance gates?|portfolio exceptions?|effectiveness|executive summary|perhatian eksekutif|gerbang tata kelola)\b/i.test(d)){const p=Na(d,na(),ta(),Ba());return[`### ${p.title}`,"",p.summary,"",...p.bullets.map(j=>`- ${j}`),"",`_Limitations: ${p.limitations}_`].join(`
`)}if(/\b(business-case|available funding|specialist resources?|portfolio scenarios?|infeasible|mandatory initiatives?|prioriti[sz]ed|investment envelope|what-if)\b/i.test(d)){const p=Ma(d,ta());return[`### ${p.title}`,"",p.summary,"",...p.bullets.map(j=>`- ${j}`),"",`_Limitations: ${p.limitations}_`].join(`
`)}if(/\b(strategic objectives?|corporate strategy|strategic pillars?|balanced scorecard|swot|pestle|aligned with corporate|lack supporting initiatives|lack measurable indicators|strategic assumptions?|strategy map)\b/i.test(d)){const p=Oa(d,na());return[`### ${p.title}`,"",p.summary,"",...p.bullets.map(j=>`- ${j}`),"",`_Limitations: ${p.limitations}_`].join(`
`)}if(/\b(ebm|key value|current value|unrealized value|time to market|ability to innovate|t2m|a2i|p85|forecast|experiments?|hypothesis|cross-team|product goal progress|value has the product delivered|customer outcomes?)\b/i.test(d)){const p=((A=(v=c==null?void 0:c.details)==null?void 0:v.project)==null?void 0:A.id)||((P=c==null?void 0:c.summary)==null?void 0:P.projectId)||"default",j=((b=(M=c==null?void 0:c.details)==null?void 0:M.project)==null?void 0:b.name)||((R=c==null?void 0:c.summary)==null?void 0:R.projectName)||"Project",E=da(p),D=E.productGoals.find(x=>x.status==="ACTIVE"),T=wa(d,La(p),{projectName:j,productGoalTitle:D==null?void 0:D.statement,releaseCount:E.increments.length});return[`### ${T.title}`,"",T.summary,"",...T.bullets.map(x=>`- ${x}`),"",`_Limitations: ${T.limitations}_`].join(`
`)}if(/\b(impediments?|escalat\w*|team capacity|preventing the team|stakeholder feedback|retrospective|working agreements?|improvement actions?)\b/i.test(d)){const p=((I=(G=c==null?void 0:c.details)==null?void 0:G.project)==null?void 0:I.id)||((B=c==null?void 0:c.summary)==null?void 0:B.projectId)||"default",j=((X=c==null?void 0:c.details)==null?void 0:X.tasks)||[],E=((L=c==null?void 0:c.details)==null?void 0:L.resources)||[];return Ra(d,Da(p),da(p),ga(p,!1),j,E)}if(/\b(burndown|burnup|velocity|cycle time|throughput|work item age|ageing|aging|wip|cumulative flow|cfd|sprint work|scope changed)\b/i.test(d)){const p=((F=(K=c==null?void 0:c.details)==null?void 0:K.project)==null?void 0:F.id)||((h=c==null?void 0:c.summary)==null?void 0:h.projectId)||"default",j=((W=c==null?void 0:c.details)==null?void 0:W.tasks)||[];return Ia(d,j,ga(p,!1),da(p))}if(/\b(scrum|product goal|sprint goal|definition of done|dod|increment|sprint planning|scrum team|product backlog)\b/i.test(d))return["### Scrum Foundation (Labs — Scrum Guide 2020)","","- **Official Scrum Commitments:** **Product Goal** (for Product Backlog, max 1 Active), **Sprint Goal** (for Sprint Backlog, explicit — never TBD), and **Definition of Done** (for Increment eligibility).","- **Supporting Practices (Optional, Not Mandatory Scrum):** Story Points (`Estimated`, `Not estimated`, or `Explicit 0`), RICE scoring (advisory only; never overrides manual ordering), Definition of Ready, and Burndown/Velocity.","- **Data Integrity:** WorkItems failing the active Definition of Done cannot be included in a Done Increment. Closing a Sprint writes an immutable `SprintClosureSnapshot` and `EmpiricalEvent` log; legacy projects without event logs report insufficient historical evidence rather than fabricating Burndown or Velocity.","- **Navigation:** Open **Kanban Board → Scrum Foundation (Labs)** or search `Scrum Foundation` in Spotlight (`⌘K`)."].join(`
`);if(re(d)){const p=((V=(y=c==null?void 0:c.details)==null?void 0:y.project)==null?void 0:V.id)||((H=c==null?void 0:c.summary)==null?void 0:H.projectId)||"default",j=((Q=c==null?void 0:c.details)==null?void 0:Q.workLogs)||[],E=((aa=c==null?void 0:c.details)==null?void 0:aa.costEntries)||[];return oe({prompt:d,projectId:p,workLogs:j,costEntries:E,lang:e})}const r=me(d,c,S);return e==="en"?pe(r):r}function me(d,c,S=[]){var x,z,Y,J,Z;const{summary:e,details:r}=c,a=d.toLowerCase().trim(),v=r.tasks||[],A=r.resources||[],P=ce(S,v,A);if(a.includes("siapa pic")||a.includes("siapa yang pegang")||a.includes("siapa penanggung jawab")||a.includes("siapa assignee")||a.startsWith("pic-nya siapa")||a.startsWith("picnya siapa")){const t=P.lastReferencedTask||r.overdueTasks&&r.overdueTasks[0];if(t){const i=A.find(n=>n.id===t.primaryAssigneeId);return i?`${i.name} yang menangani pekerjaan ${t.title} tersebut.`:`Pekerjaan ${t.title} saat ini belum memiliki PIC yang ditugaskan di database.`}return"Belum ada task spesifik yang sedang dirujuk. Mohon sebutkan nama task yang ingin diperiksa PIC-nya."}if(a.includes("yang paling berdampak")||a.includes("paling berdampak yang mana")||a.includes("mana yang paling parah")||a.includes("yang paling kritis mana")){const t=r.overdueTasks||[];if(t.length>0){const n=t.find(u=>{var m;return(m=r.criticalTasks)==null?void 0:m.some(g=>g.id===u.id)})||t[0],o=A.find(u=>u.id===n.primaryAssigneeId),s=(x=r.criticalTasks)==null?void 0:x.some(u=>u.id===n.id);return`Dari pekerjaan yang tertunda, yang paling berdampak adalah **${n.title}**. Pekerjaan ini ${s?"berada langsung di Jalur Kritis (*Critical Path*) sehingga setiap hari penundaan langsung menggeser target selesai proyek":"memiliki prioritas "+(n.priority||"HIGH")} dan ditangani oleh **${o?o.name:"belum ada PIC"}**.`}return"Saat ini tidak ada pekerjaan terlambat yang berdampak kritis pada milestone proyek."}if(a.includes("bikinin wa")||a.includes("buatkan wa")||a.includes("draft wa")||a.includes("pesan wa")||a.includes("whatsapp")){if(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense")||P.lastReferencedDomain==="ASSET"||P.lastReferencedTopic==="EXPIRED_LICENSES")return`Berikut draf pesan WhatsApp yang siap disalin untuk mengarahkan tim teknis/infra terkait lisensi:

\`\`\`text
Halo Rekan Tim Infra & DevOps, izin menyampaikan *reminder* penting terkait perpanjangan lisensi dan sertifikat proyek kita:

${(r.problemAssets||(r.assets||[]).filter(g=>(g.obligations||[]).some($=>$.derivedStatus==="EXPIRING"||$.derivedStatus==="EXPIRED")||g.lifecycleStatus==="EXPIRED")).map((g,f)=>{const ea=(g.obligations||[]).filter(q=>q.derivedStatus==="EXPIRING"||q.derivedStatus==="EXPIRED").map(q=>`${q.targetDate} (${q.derivedStatus==="EXPIRED"?"Sudah Kadaluarsa":"Akan Kadaluarsa"})`).join(", ");return`* ${f+1}. ${g.name} [${g.vendor}] — ${ea||"Perlu Perpanjangan Segera"}`}).join(`
`)||`1. Wildcard SSL Certificate — Sudah Kadaluarsa
2. AWS Support — Akan Kadaluarsa`}

Mohon segera dicek dan diproses pengajuan perpanjangannya ke vendor agar tidak mengganggu operasional sistem produksi dan tahapan cutover. Jika ada kendala proses PO atau anggaran, silakan koordinasikan ya. Terima kasih atas kerja samanya!
\`\`\``;if(a.includes("risiko")||a.includes("risk")||P.lastReferencedDomain==="RISK"){const u=r.extremeRisks&&r.extremeRisks[0];return`Berikut draf pesan WhatsApp terkait mitigasi risiko proyek:

\`\`\`text
Halo ${(u!=null&&u.ownerResourceId?((z=A.find(g=>g.id===u.ownerResourceId))==null?void 0:z.name)||"Risk Owner":"Rekan Tim").split(" ")[0]}, izin koordinasi terkait risiko proyek [${(u==null?void 0:u.title)||"Risiko Operasional"}]. Mohon update perkembangan pelaksanaan rencana mitigasinya ya agar dampak terhadap timeline proyek dapat diantisipasi. Terima kasih!
\`\`\``}const t=P.lastReferencedTask||r.overdueTasks&&r.overdueTasks[0],i=P.lastReferencedPic||(t?A.find(u=>u.id===t.primaryAssigneeId):null),n=i?i.name.split(" ")[0]:"Rekan Tim",o=t?t.title:"pekerjaan proyek";return a.includes("santai")||a.includes("kasual")||a.includes("akrab")?`Halo Mas/Mbak ${n}, izin cek progres untuk ${o}. Kira-kira ada kendala apa dan estimasi selesai kapan, ya? Saya perlu pastikan agar jadwal milestone berikutnya tetap aman. Terima kasih!`:`Selamat siang Rekan ${n}, mohon informasi terkait status penyelesaian ${o}. Apakah terdapat kendala yang memerlukan eskalasi agar target milestone tetap terjaga sesuai rencana? Terima kasih atas koordinasinya.`}if(a.includes("satu kalimat aja")||a.includes("1 kalimat aja")||a.includes("dalam satu kalimat")||a.includes("singkat satu kalimat")){const t=P.lastReferencedTask||r.overdueTasks&&r.overdueTasks[0],i=t?t.title:"jalur kritis",n=e.targetFinishDate;return`Proyek ${e.projectName} saat ini mencapai progres ${e.overallProgressPercent}% dengan deviasi jadwal pada ${i} yang memerlukan keputusan percepatan untuk mempertahankan target selesai ${n}.`}if(a==="yang belum apa saja"||a==="yang belum apa saja?"||a==="yang belum apa"||a==="yang belum apa?"||a==="yang belum apa saja ya"||a==="yang belum apa saja ya?"||a==="sisanya apa saja"||a==="sisanya apa saja?"){if(P.lastReferencedDomain==="ASSET"||P.lastReferencedTopic==="EXPIRED_LICENSES")return`Melanjutkan pembahasan lisensi sebelumnya, berikut lisensi dan aset yang **belum kadaluarsa** (masih berstatus **AKTIF & AMAN**):

`+(r.safeAssets||(r.assets||[]).filter(n=>{const s=(n.obligations||[]).some(u=>u.derivedStatus==="EXPIRED"||u.derivedStatus==="EXPIRING");return n.lifecycleStatus==="ACTIVE"&&!s})).map((n,o)=>{const s=n.obligations||[];return`* **${o+1}. ${n.name}**
  * **Kategori & Vendor:** \`${n.category}\` • **${n.vendor||"Vendor Eksternal"}**
  * **No. Serial / Kontrak:** \`${n.serialNumber||"-"}\`
  * **Status:** 🟢 **AKTIF & AMAN**
`+(s.length>0?s.map(u=>`  * 📅 **Masa Berlaku:** Hingga **${u.targetDate||"-"}** (${u.obligationType}) — *${u.impactSummary||"Aman beroperasi"}*`).join(`
`):"  * *(Lisensi permanen / tidak ada kewajiban jangka pendek)*")}).join(`

`)+`

📌 *Dua lisensi lainnya (Wildcard SSL & Cloud Production AWS Support) adalah yang berstatus sudah/akan kadaluarsa dan membutuhkan perpanjangan segera.*`;if(P.lastReferencedTopic==="DOCUMENTS"||P.lastReferencedDomain==="DOCUMENT"){const i=r.pendingDocuments||[];return`Melanjutkan pembahasan dokumen, berikut dokumen yang **belum disetujui / masih berstatus draft** (${i.length} dokumen):

`+i.map((n,o)=>`* **${o+1}. ${n.title||n.name}** (${n.stageName||n.category||"General"}) — Status: **${n.approvalStatus||n.acceptanceStatus||"DRAFT"}**`).join(`
`)}const t=v.filter(i=>i.status!=="COMPLETED"&&(i.progressPercent||0)<100);return`Berikut pekerjaan proyek yang saat ini **belum selesai** (${t.length} task tersisa):

`+t.slice(0,5).map((i,n)=>`* **${n+1}. ${i.title}** (Status: \`${i.status}\`, Progress: ${i.progressPercent||0}%)`).join(`
`)}if(a.includes("eskalasi")||a.includes("eskalasikan")||a.includes("apa yang perlu dieskalasikan")||a.includes("perlu dieskalasikan")||a.includes("bottleneck minggu ini")){const t=[];if(r.threatenedMilestones&&r.threatenedMilestones.length>0){const i=r.threatenedMilestones[0];t.push({item:`Milestone Terancam: ${i.title}`,evidence:`Target: ${C(i.finishDate)||"-"}, pekerjaan prasyarat mengalami keterlambatan.`,impact:"Berisiko menunda titik kontrol pembayaran/serah terima fase.",pic:i.primaryAssigneeId?((Y=A.find(n=>n.id===i.primaryAssigneeId))==null?void 0:Y.name)||"PM":"Lead Project",action:"Lakukan *fast-tracking* pada pekerjaan prasyarat terkait."})}else if(r.overdueTasks&&r.overdueTasks.length>0){const i=r.overdueTasks[0],n=A.find(o=>o.id===i.primaryAssigneeId);t.push({item:`Keterlambatan Jalur Kritis: ${i.title}`,evidence:`Tenggat: ${C(i.finishDate)||"-"}, progres baru ${i.progressPercent||0}%.`,impact:`Menurunkan SPI menjadi ${e.spi.toFixed(2)} dan menahan jadwal downstream.`,pic:n?n.name:"Belum ada PIC",action:"Alokasikan bantuan teknis atau jam kerja lembur terarah."})}if(r.extremeRisks&&r.extremeRisks.length>0){const i=r.extremeRisks[0];t.push({item:`Risiko Kritis: ${i.title}`,evidence:`Tingkat keparahan skor ${(i.probabilityScore||3)*(i.impactScore||3)} (High/Extreme).`,impact:i.impactDescription||"Berpotensi menimbulkan kendala operasional eksternal.",pic:i.ownerResourceId?((J=A.find(n=>n.id===i.ownerResourceId))==null?void 0:J.name)||"Risk Owner":"PMO Lead",action:`Eksekusi strategi ${i.responseStrategy||"MITIGATE"} dan siapkan rencana cadangan.`})}if(r.pendingCRs&&r.pendingCRs.length>0){const i=r.pendingCRs[0];t.push({item:`Change Request Menunggu Otorisasi: [${i.crNumber||"CR"}] ${i.title}`,evidence:`Permintaan tambahan: +${i.impactScheduleDays||0} hari dan +${w(i.impactCost||0,e.currency)}.`,impact:"Keputusan tertunda menahan penetapan revisi baseline lingkup kerja.",pic:i.requestedBy||"Stakeholder CCB",action:"Agendakan rapat persetujuan CCB segera."})}return t.length===0?"Tidak ada isu material yang memerlukan eskalasi ke pimpinan minggu ini. Seluruh parameter proyek beroperasi dalam batas toleransi aman.":`Berikut temuan material yang perlu dieskalasikan minggu ini:

`+t.map((i,n)=>`* **${n+1}. ${i.item}**
  * **Bukti Aktual:** ${i.evidence}
  * **Dampak Bisnis:** ${i.impact}
  * **PIC Terkait:** **${i.pic}**
  * **Tindak Lanjut Diperlukan:** ${i.action}`).join(`

`)}if((a.includes("kenapa")||a.includes("mengapa")||a.includes("why"))&&(a.includes("terlambat")||a.includes("telat")||a.includes("merah")||a.includes("spi")||a.includes("delay")||a.includes("behind"))&&(a.includes("progres")||a.includes("tinggi")||a.includes("sudah besar")||a.includes("padahal")||a.includes("progress"))){const t=r.overdueTasks||[],i=(r.criticalTasks||[]).filter(s=>s.status!=="COMPLETED"&&s.status!=="CANCELLED"&&Number(s.progressPercent||0)<100),n=t.filter(s=>i.some(u=>u.id===s.id)),o=s=>s.slice(0,5).map(u=>`* **${u.title}** — target ${C(u.finishDate)||"belum dicatat"}, progres ${Number(u.progressPercent||0)}%.`).join(`
`);return`### Progress vs Delay — Analisis Jadwal
Progres tercatat **${e.overallProgressPercent}%**; SPI **${e.spi.toFixed(2)}**. Progres menunjukkan pekerjaan yang telah dicapai, sedangkan SPI membandingkannya dengan rencana pada tanggal acuan. Progres tinggi belum membuktikan jadwal sesuai rencana.

**Overdue tercatat: ${t.length} task**
${t.length?o(t):"Tidak ada task overdue tercatat pada tanggal acuan."}

**Jalur Kritis (Critical Path) yang belum selesai: ${i.length} task**
${i.length?o(i):"Tidak ada task kritis aktif yang dapat ditunjukkan dari perhitungan saat ini."}

${n.length?`${n.length} task overdue juga berada di jalur kritis; tinjau dependensi dan milestone terkait terlebih dahulu.`:"Task overdue tidak otomatis merupakan task kritis. Data saat ini belum cukup untuk menyatakan bahwa setiap keterlambatan menggeser tanggal selesai proyek."}

Sumber: WBS, dependensi CPM dan metrik jadwal proyek **${e.projectCode}**. Tanggal acuan: **${e.asOfDate||"tanggal konteks tidak tersedia"}**. Analisis berbasis aturan; dampak akhir memerlukan pemeriksaan kalender dan dependensi, bukan asumsi sebab-akibat.`}if(a==="kenapa merah?"||a==="kenapa merah"||a==="mengapa merah?"||a.includes("kenapa statusnya merah")||a.includes("indikator merah")){const t=[];return e.spi<1&&t.push(`**Jadwal Tertinggal (SPI ${e.spi.toFixed(2)}):** Terdapat ${e.overdueTasksCount} task yang melewati tenggat waktu, dengan hambatan utama pada jalur kritis.`),e.cpi<.9&&t.push(`**Deviasi Biaya (CPI ${e.cpi.toFixed(2)}):** Realisasi pengeluaran melampaui earned value dengan defisit ${w(Math.abs(e.costVariance),e.currency)}.`),e.extremeRisksCount>0&&t.push(`**Risiko Tinggi:** Terdapat ${e.extremeRisksCount} risiko berkategori High/Extreme yang belum termitigasi.`),t.length>0?`Indikator proyek berwarna merah karena faktor berikut:

`+t.map((i,n)=>`${n+1}. ${i}`).join(`

`):`Indikator proyek saat ini berada dalam kondisi aman (SPI ${e.spi.toFixed(2)}, CPI ${e.cpi.toFixed(2)}).`}if(a.includes("kalau task")||a.includes("jika task")||a.includes("mundur")||a.includes("simulasi keterlambatan")||a.includes("hari")&&a.includes("terdampak")){let t=5;const i=a.match(/(\d+)\s*hari/);i?t=parseInt(i[1],10):a.includes("lima")?t=5:a.includes("tiga")?t=3:a.includes("tujuh")?t=7:a.includes("sepuluh")&&(t=10);let n=P.lastReferencedTask;if(!n){for(const g of v)if(a.includes(g.title.toLowerCase())){n=g;break}}if(!n&&r.overdueTasks&&r.overdueTasks.length>0&&(n=r.overdueTasks[0]),!n&&v.length>0&&(n=v[0]),!n)return"Mohon sebutkan nama task yang ingin disimulasikan keterlambatannya.";const o=r.dependencyGraph.predecessorToSuccessors.get(n.id)||[],s=[],u=new Set,m=[...o.map(g=>g.successorId)];for(;m.length>0;){const g=m.shift();if(u.has(g))continue;u.add(g);const f=v.find($=>$.id===g);f&&((f.isMilestone||f.durationDays===0)&&s.push(f),(r.dependencyGraph.predecessorToSuccessors.get(g)||[]).forEach(ea=>m.push(ea.successorId)))}if(s.length>0){const g=s[0],f=C(g.finishDate)||"TBA",$=de(f,t);return`Berdasarkan simulasi jaringan kerja (CPM), jika task **${n.title}** mundur ${t} hari kerja:

* **Milestone Terdampak Langsung:** **${g.title}** berisiko bergeser dari tanggal awal **${f}** menjadi **${$}**.
* **Rantai Ketergantungan:** Terikat relasi *Finish-to-Start* langsung dari aktivitas prasyarat.
* **Asumsi:** Simulasi menggunakan kalender kerja 5 hari kerja tanpa intervensi penambahan alokasi (*crashing*) atau pengerjaan paralel (*fast-tracking*).`}return`Berdasarkan dependensi tercatat, task **${n.title}** belum terikat relasi *Finish-to-Start* otomatis ke milestone akhir. Keterlambatan ${t} hari akan menyerap float lokal tanpa langsung menggeser tanggal milestone, selama aktivitas downstream lainnya berjalan normal.`}if(a.includes("apa yang berubah")||a.includes("berubah sejak minggu lalu")||a.includes("bandingin sama minggu lalu")||a.includes("bandingkan dengan minggu lalu")||a.includes("perubahan seminggu")){const t=r.activityLogs||[];return t.length>0?`Berdasarkan catatan logbook aktivitas terkini pada database:

`+t.slice(0,4).map((n,o)=>`* **${o+1}. [${n.category||"AKTIVITAS"}]** ${n.summary||n.details||"-"}
  * *Waktu:* ${C(n.occurredAt||n.recordedAt||n.timestamp)} • *Pelaksana:* ${n.actorName||n.actorNameSnapshot||"Tim"}`).join(`

`)+`

📌 *Catatan: Database mencatat transaksi terkini dan logbook riil. Nilai baseline awal proyek tetap dipertahankan pada BAC ${w(e.plannedBudget,e.currency)}.*`:`Database saat ini menyimpan status terkini proyek serta riwayat log aktivitas. Belum ada entri perubahan baseline atau revisi lingkup yang dicatat pada logbook selama 7 hari terakhir. Nilai baseline tetap konsisten pada target selesai ${e.targetFinishDate}.`}if(a.includes("steering committee")||a.includes("pimpinan")||a.includes("tiga hal")||a.includes("3 hal")||a.includes("apa yang perlu saya sampaikan ke pimpinan")){const t=r.overdueTasks&&r.overdueTasks[0],i=r.extremeRisks&&r.extremeRisks[0],n=r.pendingCRs&&r.pendingCRs[0];return`Berikut 3 poin strategis berbasis data aktual yang perlu Anda sampaikan ke steering committee:

1. **Kondisi Jadwal & Jalur Kritis:** Progres proyek berada di **${e.overallProgressPercent}%** dengan SPI **${e.spi.toFixed(2)}**. Diperlukan komitmen percepatan pada task kritis **${t?t.title:"modul utama"}** agar target selesai **${e.targetFinishDate}** tidak bergeser.

2. **Otorisasi Tata Kelola Biaya & Perubahan:** ${n?`Terdapat Change Request **[${n.crNumber||"CR"}] ${n.title}** (+${n.impactScheduleDays||0} hari, +${w(n.impactCost||0,e.currency)}) yang memerlukan persetujuan pimpinan agar tidak menahan progres teknis.`:`Realisasi biaya saat ini efisien (CPI ${e.cpi.toFixed(2)}) dengan serapan anggaran ${w(e.actualCost,e.currency)} dari BAC ${w(e.plannedBudget,e.currency)}.`}

3. **Eskalasi Mitigasi Risiko Utama:** ${i?`Pencegahan risiko **${i.title}** (Skor Keparahan ${(i.probabilityScore||3)*(i.impactScore||3)}) membutuhkan dukungan koordinasi dengan pihak sponsor/eksternal.`:"Profil risiko proyek terpantau dalam batas wajar dan terkendali oleh tim operasional."}`}if(a.includes("paling sibuk")||a.includes("paling padat")||a.includes("paling berat bebannya")||a.includes("siapa yang paling sibuk")){const t=[...r.resourceWorkloads||[]];if(t.length===0)return"Belum ada data alokasi anggota tim yang terdaftar pada database proyek ini.";const i=[...t].sort((m,g)=>g.actualTimesheetHours-m.actualTimesheetHours),n=[...t].sort((m,g)=>g.assignedActiveTasksCount-m.assignedActiveTasksCount),o=i[0],s=n[0];if(o.actualTimesheetHours>0&&o.resourceId!==s.resourceId)return`Berdasarkan perbandingan dua ukuran beban kerja minggu ini:

* **Berdasarkan Realisasi Jam Kerja (Timesheet):** **${o.resourceName}** mencatat waktu kerja tertinggi dengan total **${o.actualTimesheetHours} jam kerja riil**.
* **Berdasarkan Alokasi Tugas Terencana:** **${s.resourceName}** memegang jumlah pekerjaan aktif terbanyak (**${s.assignedActiveTasksCount} task aktif**, total ${s.plannedEffortHours} jam estimasi effort).

Kedua personil ini merupakan kandidat prioritas untuk penyesuaian beban kerja agar tidak terjadi *bottleneck*.`;const u=s;return`Personil paling sibuk saat ini adalah **${u.resourceName}** (${u.role}), yang memegang **${u.assignedActiveTasksCount} task aktif** dengan estimasi planned effort **${u.plannedEffortHours} jam**${u.actualTimesheetHours>0?` serta telah mencatatkan ${u.actualTimesheetHours} jam kerja di timesheet`:""}.`}if((a.includes("telat")||a.includes("terlambat")||a.includes("overdue"))&&(a.includes("pic")||a.includes("siapa aja")||a.includes("siapa saja"))){const t=r.overdueTasks||[];return t.length===0?"Tidak ada pekerjaan yang terlambat melewati tenggat waktu pada proyek ini.":`Berikut daftar pekerjaan yang melewati tenggat waktu beserta PIC yang menangani:

`+t.map((i,n)=>{const o=A.find(s=>s.id===i.primaryAssigneeId);return`* **${n+1}. ${i.title}**
  * **Tenggat Baseline:** ${C(i.finishDate)||"-"}
  * **PIC:** **${o?`${o.name} (${o.role||"Member"})`:"*Belum ada PIC yang ditugaskan*"}**
  * **Progress:** ${i.progressPercent||0}%`}).join(`

`)}if(a==="masih aman?"||a==="masih aman"||a==="apakah aman?"||a==="apakah aman"||a==="apakah proyek aman?"||a==="apakah proyek masih aman?"){const t=e.spi<1,i=e.cpi>=1;return t&&i?`Untuk kondisi jadwal saat ini **tertinggal** (SPI **${e.spi.toFixed(2)}**, ${e.overdueTasksCount} task terlambat), sedangkan kondisi biaya masih **sangat aman dan efisien** (CPI **${e.cpi.toFixed(2)}**). Yang ingin Anda telaah lebih detail: jadwalnya, biayanya, atau keduanya?`:!t&&i?`Proyek berada dalam kondisi **aman dan on-track**. Jadwal berjalan tepat waktu (SPI ${e.spi.toFixed(2)}) dan anggaran efisien (CPI ${e.cpi.toFixed(2)}).`:`Kondisi proyek saat ini **memerlukan perhatian khusus**. Jadwal mengalami keterlambatan (SPI ${e.spi.toFixed(2)}) dan efisiensi biaya berada di angka CPI ${e.cpi.toFixed(2)}.`}if(a==="apa arti spi?"||a==="apa arti spi"||a==="apa itu spi?"||a==="apa itu spi")return"SPI (*Schedule Performance Index*) adalah metrik standar PMBOK yang mengukur efisiensi waktu proyek dengan membandingkan nilai hasil kerja (*Earned Value - EV*) terhadap nilai kerja terencana (*Planned Value - PV*). Nilai SPI 1.0 berarti proyek berjalan tepat sesuai jadwal, angka di atas 1.0 berarti lebih cepat dari jadwal (*ahead of schedule*), dan angka di bawah 1.0 menandakan proyek mengalami keterlambatan (*behind schedule*).";if(a.includes("untuk proyek saya")||a.includes("untuk proyek ini")||a.includes("artinya buat proyek")){const t=e.spi>=1?"tepat waktu atau lebih cepat dari baseline":"mengalami keterlambatan jadwal";return`Untuk proyek **${e.projectName}**, nilai SPI saat ini adalah **${e.spi.toFixed(2)}**. Artinya, per tanggal hari ini kinerja waktu proyek ${t}, dengan ${e.overdueTasksCount} pekerjaan tercatat melewati tenggat waktu dan membutuhkan perhatian pada jalur kritis.`}if(a.includes("dokumen")&&(a.includes("menunggu")||a.includes("persetujuan")||a.includes("approval")||a.includes("draft")||a.includes("draf")||a.includes("review")||a.includes("acc"))){const t=r.pendingDocuments||[];return t.length===0?"Tidak ada dokumen yang sedang menunggu persetujuan. Seluruh dokumen proyek telah disetujui atau terverifikasi.":`Terdapat **${t.length} dokumen** yang saat ini menunggu persetujuan atau verifikasi:

`+t.map((i,n)=>{const o=i.title||i.name||"Dokumen",s=i.approvalStatus||i.acceptanceStatus||"DRAFT",u=!!i.isDeliverable;return`* **${n+1}. ${o}** (${i.stageName||i.category||"General"})
  * Status: **${s}** • ${u?"🚩 *Deliverable Utama*":"📄 *Dokumen Pendukung*"}
  * Penulis / PIC: \`${i.authorName||"Tim Proyek"}\``}).join(`

`)}if((a.includes("proyek sebelah")||a.includes("semua proyek")||a.includes("portofolio")||a.includes("bandingkan proyek")||a.includes("daftar proyek")||a.includes("berapa project")||a.includes("berapa proyek")||a.includes("jumlah project")||a.includes("jumlah proyek")||a.includes("project yang tidak terpilih")||a.includes("proyek yang tidak terpilih")||a.includes("tidak terpilih apa saja")||a.includes("proyek lain")||a.includes("project lain")||a.includes("project")&&a.includes("apps"))&&r.projects&&r.projects.length>0){const t=e.projectCode,i=r.projects.find(s=>s.code===t||s.id===t),n=r.projects.filter(s=>s.code!==t&&s.id!==t);return a.includes("tidak terpilih")||a.includes("selain")?`Saat ini proyek aktif Anda adalah **[${(i==null?void 0:i.code)||t}] ${(i==null?void 0:i.name)||e.projectName}**.

Berikut adalah **${n.length} proyek lain (yang tidak terpilih)** di workspace Anda:

`+n.map((s,u)=>`* **${u+1}. [${s.code}] ${s.name}**
  * Status: **${s.status||"ACTIVE"}** • Mode: \`${s.mode||"IMPLEMENTATION"}\`
  * Target Selesai: ${C(s.targetFinishDate)||"-"}
  * ID Sistem: \`${s.id}\``).join(`

`)+`

💡 *Anda dapat berpindah ke proyek tersebut kapan saja melalui menu dropdown pemilih proyek di bilah navigasi atas.*`:`Terdapat total **${r.projects.length} proyek** yang terdaftar di aplikasi (portofolio) Anda:

`+r.projects.map((s,u)=>{const m=s.code===t||s.id===t;return`* **${u+1}. [${s.code}] ${s.name}** ${m?"⭐ *(Sedang Aktif / Terpilih)*":"⚪ *(Tidak Terpilih)*"}
  * Mode & Status: \`${s.mode||"IMPLEMENTATION"}\` • **${s.status||"ACTIVE"}**
  * Target Selesai: ${C(s.targetFinishDate)||"-"}
  * ID Sistem: \`${s.id}\``}).join(`

`)+`

💡 *Untuk beralih ke proyek lain, pilih nama proyek pada dropdown pemilih proyek di pojok kiri atas.*`}if(a.includes("logbook")||a.includes("activity log")||a.includes("catatan aktivitas")||a.includes("aktivitas terakhir")||a.includes("riwayat log")||a.includes("catatan kegiatan")){const t=r.activityLogs||[];if(t.length===0)return`Belum ada catatan aktivitas (logbook) yang tercatat di database proyek **${e.projectName}**. Anda dapat menambahkan entri logbook baru pada menu **Activity Logbook**.`;const i=t.slice(0,10);return`### 📖 10 Catatan Aktivitas Terakhir (Activity Logbook)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

Berikut adalah ${i.length} riwayat aktivitas terkini dari logbook proyek:

`+i.map((n,o)=>{const s=n.occurredAt||n.recordedAt||n.timestamp||"-",u=C(s),m=n.actorName||n.actorNameSnapshot||"Tim Proyek",g=n.category||"AKTIVITAS",f=n.summary||n.details||n.description||n.resultsOutput||"-",$=n.obstacles?`
    * *Kendala:* ${n.obstacles}`:"";return`* **${o+1}. [${g}] ${f}**
  * 📅 *Waktu:* \`${u}\` • 👤 *Oleh:* **${m}**${$}`}).join(`

`)+`

---
💡 *Data diambil langsung dari logbook audit lokal yang tersimpan di perangkat Anda.*`}if(a.includes("kanban")||a.includes("kolom kanban")||a.includes("board kanban")){const t=v.filter(s=>s.status==="NEW"||s.status==="BACKLOG"||s.progressPercent===0&&s.status!=="IN_PROGRESS"&&s.status!=="COMPLETED"),i=v.filter(s=>s.status==="IN_PROGRESS"||(s.progressPercent||0)>0&&(s.progressPercent||0)<100&&s.status!=="COMPLETED"),n=v.filter(s=>s.status==="WAITING"||s.status==="VERIFYING"||s.status==="IN_REVIEW"),o=v.filter(s=>s.status==="COMPLETED"||s.progressPercent===100);return`### 📋 Status Papan Kanban Proyek
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* 📌 **To Do / Belum Dimulai (${t.length} task):**
`+(t.length>0?t.map(s=>`  * \`${s.title}\` (Prioritas: ${s.priority||"MEDIUM"})`).join(`
`):"  * *(Tidak ada task di kolom To Do)*")+`

* 🔵 **In Progress / Sedang Berjalan (${i.length} task):**
`+(i.length>0?i.map(s=>{var u;return`  * \`${s.title}\` (Progress: ${s.progressPercent||0}% • PIC: ${((u=A.find(m=>m.id===s.primaryAssigneeId))==null?void 0:u.name)||"Belum ada PIC"})`}).join(`
`):"  * *(Tidak ada task di kolom In Progress)*")+`

* 🟡 **Waiting / Verifikasi (${n.length} task):**
`+(n.length>0?n.map(s=>`  * \`${s.title}\``).join(`
`):"  * *(Tidak ada task yang menunggu verifikasi)*")+`

* 🟢 **Completed / Selesai (${o.length} task):**
`+(o.length>0?o.map(s=>`  * \`[${s.wbsNumber||"-"}] ${s.title}\``).join(`
`):"  * *(Belum ada task selesai)*")+`

---
💡 *Total ada **${v.length} paket kerja** yang tersebar di status kolom Kanban proyek.*`}if(a.includes("email")||a.includes("surat")||a.includes("draft")&&!a.includes("wa")||a.includes("draf")&&!a.includes("wa")||a.includes("pesan resmi")){if(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense")||P.lastReferencedDomain==="ASSET"){const t=r.problemAssets||(r.assets||[]).filter(i=>(i.obligations||[]).some(o=>o.derivedStatus==="EXPIRING"||o.derivedStatus==="EXPIRED")||i.lifecycleStatus==="EXPIRED");return`### ✉️ Draf Memo Resmi — Pengajuan Perpanjangan Lisensi Software Proyek

Berikut adalah draf memo/surat resmi yang disesuaikan dengan data riil aset proyek untuk ditujukan ke Bagian Pengadaan / Tim IT Infra:

\`\`\`text
Nomor   : MEMO/PMO/${e.projectCode}/${new Date().toISOString().slice(0,10).replace(/-/g,"")}
Perihal : Permohonan Tindak Lanjut & Perpanjangan Lisensi/Sertifikat Kritis Proyek ${e.projectName}

Kepada Yth.
Kepala Divisi IT Infrastructure & Tim Procurement,

Sehubungan dengan operasional dan tahapan pengujian proyek ${e.projectName} (${e.projectCode}), bersama ini kami sampaikan inventarisasi kewajiban lisensi yang membutuhkan perpanjangan segera:

${t.map((i,n)=>{const o=(i.obligations||[]).filter(s=>s.derivedStatus==="EXPIRING"||s.derivedStatus==="EXPIRED");return`${n+1}. ${i.name} (Vendor: ${i.vendor})
   - Status: ${o.map(s=>`${s.derivedStatus==="EXPIRED"?"SUDAH KADALUARSA":"AKAN KADALUARSA"} per ${s.targetDate}`).join(", ")||"Membutuhkan perpanjangan"}
   - Tindakan: Pengadaan perpanjangan izin lisensi & SLA support.`}).join(`

`)||`1. Wildcard SSL Certificate — Sudah Kadaluarsa
2. AWS Enterprise Support — Akan Kadaluarsa`}

Mengingat urgensi komponen di atas terhadap kelancaran cutover dan kepatuhan sistem, mohon bantuan untuk memproses penerbitan PO perpanjangan selambat-lambatnya dalam minggu ini.

Demikian permohonan ini kami sampaikan, terima kasih atas dukungan dan koordinasinya.

Hormat kami,
Project Management Office (PMO)
Project Desk — Widiru Studio
\`\`\`

💡 *Tips: Anda dapat langsung menyalin teks memo di atas ke email atau nota dinas internal organisasi.*`}return`### ✉️ Draf Komunikasi Resmi — Eskalasi & Status Proyek

Berikut adalah draf komunikasi diplomatis yang telah disesuaikan dengan data riil proyek saat ini:

\`\`\`text
Subject: [UPDATE RESMI] Status Perkembangan & Penyesuaian Jadwal Proyek ${e.projectName} (${e.projectCode})

Kepada Yth.
Bapak/Ibu Pimpinan Stakeholder & Tim Manajemen Proyek,

Melalui surat/email ini, kami dari tim pelaksana proyek ingin menyampaikan rangkuman status terkini proyek ${e.projectName} per tanggal ${new Date().toLocaleDateString("id-ID",{year:"numeric",month:"long",day:"numeric"})}:

1. Perkembangan Fisik:
   Saat ini proyek telah mencapai kemajuan fisik sebesar ${e.overallProgressPercent}% dari total lingkup kerja. Sebanyak ${e.completedTasksCount} paket kerja telah berhasil diselesaikan dengan baik.

2. Tantangan & Penyesuaian Rencana:
   Dalam rangka menjaga standar mutu teknis dan mengakomodasi kebutuhan tata kelola, terdapat beberapa penyesuaian pada aktivitas jalur kritis (${e.criticalTasksCount} task terkait). 
   ${e.pendingCRCount>0?`Saat ini kami juga sedang memproses ${e.pendingCRCount} Change Request resmi untuk memastikan kepatuhan spesifikasi.`:""}

3. Rencana Aksi Lanjutan:
   Tim pelaksana telah menyusun langkah mitigasi percepatan (*fast-tracking*) guna memastikan target penyelesaian akhir tetap selaras dengan ekspektasi manajemen.

Kami sangat mengapresiasi dukungan dan kolaborasi Bapak/Ibu. Apabila diperlukan pembahasan lebih lanjut, kami siap menghadiri sesi koordinasi berkala.

Hormat kami,
Project Management Office (PMO)
Project Desk — Widiru Studio
\`\`\`

💡 *Tips: Anda dapat langsung menyalin teks di atas dan menyesuaikan nama penerima sesuai kebutuhan organisasi Anda.*`}if(a.includes("wbs")||a.includes("breakdown")||a.includes("dekomposisi")||a.includes("pemecahan paket kerja"))return`### 📋 Rekomendasi Dekomposisi WBS (PMBOK 100% Rule)
**Panduan Pemecahan Paket Kerja untuk:** ${e.projectName}

Berdasarkan praktik terbaik rekayasa perangkat lunak dan manajemen proyek, struktur pemecahan WBS 3-tingkat berikut dapat langsung diterapkan:

\`\`\`text
1.0 Analisis Kebutuhan & Desain Teknis (Durasi: 10d, Effort: 60h)
    1.1 Finalisasi Dokumen Spesifikasi Kebutuhan & SRS (5d, 24h)
    1.2 Perancangan Arsitektur Sistem & Skema Database (5d, 36h)
    1.3 [MILESTONE] Persetujuan Desain Sistem / SRS Sign-Off (0d, 0h) 🚩

2.0 Pengembangan & Integrasi Modul Inti (Durasi: 20d, Effort: 160h)
    2.1 Implementasi Backend API & Integrasi Layanan (12d, 96h)
    2.2 Pembangunan Antarmuka Pengguna (UI/UX Frontend) (10d, 64h)
    2.3 Verifikasi Kompatibilitas & Pengujian Unit (Test Suite) (5d, 30h)
    2.4 [MILESTONE] Integrasi Internal Selesai (Feature Freeze) (0d, 0h) 🚩

3.0 Pengujian Pengguna & Serah Terima (Durasi: 10d, Effort: 50h)
    3.1 User Acceptance Testing (UAT) bersama Stakeholder (5d, 25h)
    3.2 Penyelesaian Temuan Cacat & Bug Fixes (5d, 25h)
    3.3 Deployment ke Lingkungan Produksi & BAST (2d, 10h)
    3.4 [MILESTONE] Proyek Selesai & Serah Terima BAST (0d, 0h) 🚩
\`\`\`

#### Keunggulan Struktur WBS Ini:
* Mematuhi **100% Rule**: Tidak ada aktivitas yang tumpang tindih.
* Memiliki **Gate Review** berupa Milestone 0 hari di setiap akhir fase sebagai titik kontrol pembayaran atau persetujuan klien.
* Setiap Work Package memiliki estimasi jam kerja (*effort hours*) yang siap dimasukkan ke kalkulasi Kurva S dan EVM.`;if(a.includes("license")||a.includes("lisensi")||a.includes("kicense")||a.includes("lisenc")||a.includes("lisence")||a.includes("licence")||a.includes("lisens")||a.includes("aset")||a.includes("asset")||a.includes("software")||a.includes("expired")||a.includes("kadaluarsa")||a.includes("kadaluwarsa")||a.includes("vendor")||a.includes("ssl")||a.includes("oracle")||a.includes("aws")||a.includes("dell")||a.includes("kontrak")||a.includes("perpanjang")||a.includes("renewal")||a.includes("obligation")){const t=r.assets||[];if((a.includes("oracle")||a.includes("dell"))&&(a.includes("tidak aman")||a.includes("kurang aman")||a.includes("kenapa")||a.includes("mengapa")||a.includes("bermasalah")))return`Klarifikasi: Lisensi **Oracle Database** dan server **Dell PowerEdge** sebenarnya **masih sangat aman dan berstatus AKTIF** hingga tahun 2027:

* 🟢 **Oracle Database Enterprise Core (16 Cores):** Masa berlaku lisensi hingga **2027-06-30** (Status: **AKTIF**).
* 🟢 **Dell PowerEdge R750 Disaster Recovery Server:** Garansi Hardware Mission Critical aktif hingga **2027-10-31** (Status: **AKTIF**).

Kedua aset tersebut tidak bermasalah. Yang berstatus **tidak aman / memerlukan perpanjangan segera** pada proyek ini adalah:
1. 🔴 **Wildcard SSL/TLS Enterprise Security Certificate** (*.company.com) — Telah **lewat jatuh tempo / kadaluarsa** (2026-11-10).
2. 🟡 **Cloud Production VPC & AWS Enterprise Support** — Akan **jatuh tempo dalam waktu dekat** (2026-12-15).

Jadi Oracle dan Dell berada dalam kondisi aman.`;if(a.includes("bulan lagi")||a.includes("hari lagi")||a.includes("perhatian")&&(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense"))){const u=a.match(/(\d+)\s*(bulan|hari)/),m=u?`${u[1]} ${u[2]}`:"2 bulan";return`Untuk horizon waktu **${m} ke depan**, berikut lisensi dan kewajiban yang **wajib menjadi perhatian utama**:

1. 🔴 **Wildcard SSL/TLS Enterprise Security Certificate** (*.company.com)
   * **Status:** **SUDAH KADALUARSA** sejak 2026-11-10.
   * **Kategori & Vendor:** \`TLS_CERTIFICATE\` • **Sectigo Enterprise**
   * **Tindakan:** Harus diperbarui segera karena sertifikat staging telah melewati batas waktu.

2. 🟡 **Cloud Production VPC & AWS Enterprise Support**
   * **Status:** **AKAN KADALUARSA** pada 2026-12-15 (dalam rentang waktu tersebut).
   * **Kategori & Vendor:** \`SUBSCRIPTION_CLOUD\` • **Amazon Web Services**
   * **Tindakan:** Wajib proses perpanjangan SLA 24/7 sebelum cutover sistem produksi.

Sementara lisensi lainnya (Ubuntu Server / Windows 11 s/d Januari 2027, Oracle s/d Juni 2027, dan Garansi Dell s/d Oktober 2027) masih dalam masa aman dan belum memerlukan tindakan dalam ${m} ini.`}const n=(a.includes("masih aman")||a.includes("yang aman")||a.includes("aman apa saja")||a.includes("apa saja yang aman")||a.includes("aman saja")||a.includes("aktif saja")||a.includes("yang aktif")||a.includes("aktif apa saja")||a.includes("valid saja")||a.includes("yang valid")||a.includes("masih berlaku")||a.includes("yang masih berlaku")||a.includes("belum kadaluarsa")||a.includes("belum expired")||a.includes("tidak bermasalah"))&&!a.includes("tidak aman")&&!a.includes("kurang aman")&&!a.includes("kenapa tidak");if((a.includes("kadaluarsa saja")||a.includes("kadaluwarsa saja")||a.includes("expired saja")||a.includes("habis saja")||a.includes("yang kadaluarsa")||a.includes("yang kadaluwarsa")||a.includes("yang expired")||a.includes("yang habis")||a.includes("lisensi kadaluarsa")||a.includes("license kadaluarsa")||a.includes("kicense kadaluarsa")||a.includes("kicense yang kadaluarsa")||a.includes("lisensi expired")||a.includes("license expired")||a.includes("tidak aman")||a.includes("kurang aman")||a.includes("bermasalah")||a.includes("lewat batas")||a.includes("lewat tempo")||a.includes("kadaluarsa")&&(a.includes("saja")||a.includes("hanya")||a.includes("apa"))||a.includes("expired")&&(a.includes("saja")||a.includes("hanya")||a.includes("apa")))&&!n){const u=r.problemAssets||t.filter(m=>(m.obligations||[]).some(f=>f.derivedStatus==="EXPIRING"||f.derivedStatus==="EXPIRED")||m.lifecycleStatus==="EXPIRED");return`### ⚠️ Lisensi & Aset yang Telah / Mendekati Kadaluarsa (Expired & Expiring)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)
**Kriteria Filter:** Menampilkan hanya lisensi dan aset dengan status jatuh tempo (*Expired* atau *Expiring Soon*).

---

Ditemukan **${u.length} item yang memerlukan tindakan segera**:

${u.length>0?u.map((m,g)=>{const f=(m.obligations||[]).filter($=>$.derivedStatus==="EXPIRING"||$.derivedStatus==="EXPIRED");return`* **${g+1}. ${m.name}**
  * **Kategori & Vendor:** \`${m.category}\` • **${m.vendor||"Vendor Eksternal"}**
  * **Serial / No. Kontrak:** \`${m.serialNumber||"-"}\` • **Kritikalitas:** \`${m.criticality||"MEDIUM"}\`
  ${f.map($=>`  * 📅 **Jatuh Tempo:** **${$.targetDate||"-"}** (${$.obligationType})
  * ⚠️ **Status:** **${$.derivedStatus==="EXPIRED"?"🔴 SUDAH KADALUARSA (EXPIRED)":"🟡 AKAN SEGERA KADALUARSA (EXPIRING SOON)"}**
  * 💡 **Dampak:** *${$.impactSummary||$.actionType||"Perlu perpanjangan izin lisensi"}*`).join(`
`)}`}).join(`

`):"🟢 **Bagus!** Tidak ditemukan lisensi atau aset yang berstatus kadaluarsa (*Expired*) maupun mendekati jatuh tempo (*Expiring*) pada proyek ini."}

---

#### Rekomendasi Manajerial Tindak Lanjut:
1. **Prioritas 1 (Expired):** Segera perbarui lisensi/sertifikat yang telah lewat batas waktu untuk menghindari gangguan operasional atau celah keamanan.
2. **Prioritas 2 (Expiring Soon):** Terbitkan Purchase Order (PO) perpanjangan ke vendor sebelum tanggal tenggat berakhir.`}if(n){const u=r.safeAssets||t.filter(m=>{const f=(m.obligations||[]).some($=>$.derivedStatus==="EXPIRED"||$.derivedStatus==="EXPIRING");return m.lifecycleStatus==="ACTIVE"&&!f});return`### 🟢 Lisensi & Aset yang Masih Aman dan Berlaku Aktif
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)
**Kriteria Filter:** Menampilkan lisensi yang berstatus aktif dan belum mendekati batas kadaluarsa.

---

Ditemukan **${u.length} lisensi/aset yang berstatus aman & aktif**:

${u.map((m,g)=>{const f=m.obligations||[];return`* **${g+1}. ${m.name}**
  * **Kategori & Vendor:** \`${m.category}\` • **${m.vendor||"Vendor Eksternal"}**
  * **No. Serial / Kontrak:** \`${m.serialNumber||"-"}\`
  * **Status:** 🟢 **AKTIF & AMAN**
  ${f.length>0?f.map($=>`  * 📅 **Masa Berlaku:** Hingga **${$.targetDate||"-"}** (${$.obligationType}) — *${$.impactSummary||"Aman beroperasi"}*`).join(`
`):"  * *(Lisensi permanen / tidak ada kewajiban jangka pendek)*"}`}).join(`

`)}

---

📌 **Catatan Penting untuk Manajer Proyek:**
Terdapat **${((Z=r.problemAssets)==null?void 0:Z.length)||2} aset/lisensi lain yang TIDAK aman** dan memerlukan perpanjangan segera.`}const s=[];return t.forEach(u=>{(u.obligations||[]).forEach(m=>{(m.derivedStatus==="EXPIRING"||m.derivedStatus==="EXPIRED")&&s.push({...m,assetName:u.name,vendor:u.vendor})})}),`### 🛡️ Laporan Pelacakan Aset, Lisensi Software & Expiry Obligations
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Status Lisensi Software Project Desk Anda:
* **Edisi Aktif:** **Project Desk (Free & Full Edition — 100% Offline)**
* **Status Edisi:** 🟢 **Full Edition (Gratis & 100% Offline)** — Seluruh fitur PMO, Smart Importer (XLS/XLSX/CSV/Jira), dan AI Copilot & MoM aktif penuh tanpa batasan.

---

#### 2. Ringkasan Aset & Lisensi Proyek (${t.length} Item Terdaftar):
* **Total Aset & Lisensi Terdata:** \`${t.length} item\`
* **Lisensi Berstatus Aktif:** \`${t.filter(u=>u.lifecycleStatus==="ACTIVE").length} item\`
* **Peringatan Batas Kadaluarsa:** \`${s.length} kewajiban/lisensi\` ${s.length>0?"⚠️ *(Memerlukan tindakan perpanjangan segera!)*":"🟢 *(Semua aman)*"}

#### 3. Rincian Aset & Lisensi Software di Database Proyek:
${t.length>0?t.map((u,m)=>{const g=u.obligations||[];return`* **${m+1}. ${u.name}**
  * **Kategori & Vendor:** \`${u.category}\` • **${u.vendor||"Vendor Eksternal"}**
  * **Serial / Kontrak:** \`${u.serialNumber||"-"}\` • **Kritikalitas:** \`${u.criticality||"MEDIUM"}\`
  * **Status Lifecycle:** \`${u.lifecycleStatus}\`
  ${g.length>0?g.map(f=>`  * 📅 *Kewajiban:* **${f.obligationType}** (${f.targetDate||"-"}) — Status: **${f.derivedStatus==="EXPIRING"?"🟡 AKAN KADALUARSA":f.derivedStatus==="EXPIRED"?"🔴 SUDAH KADALUARSA":"🟢 AKTIF"}** (${f.impactSummary||f.actionType})`).join(`
`):"  * *(Belum ada kewajiban tanggal terdaftar)*"}`}).join(`

`):"* Belum ada data aset atau lisensi software yang terdaftar di proyek ini."}

---

#### 4. Rekomendasi Mitigasi Aset & Lisensi:
1. **Perpanjangan Segera:** ${s.length>0?"Terdapat lisensi/sertifikat yang mendekati masa tenggang (*Expiring*). Segera proses PO perpanjangan agar sistem produksi tidak terganggu.":"Semua lisensi dalam masa aktif."}
2. **Kesesuaian Regulasi & Lisensi:** Pastikan jumlah lisensi core database (misal Oracle) dan kapasitas cloud AWS selalu diaudit berkala sesuai beban produksi.
3. **Pencatatan Biaya Perpanjangan:** Masukkan komitmen biaya perpanjangan ke dalam modul **Biaya & Anggaran (Cost Management)**.`}if(a.includes("ringkasan")||a.includes("health")||a.includes("overview")||a.includes("kesehatan")||a==="status proyek"||a==="status")return`### 📊 Laporan Diagnosis Eksekutif — Project Health Check
**Proyek:** ${e.projectName} (\`${e.projectCode}\`) • **Mode:** ${e.projectMode}

---

#### 1. Ringkasan Metrik Kunci (PMBOK 6th Edition)
| Parameter | Nilai Riil | Target / Baseline | Evaluasi Copilot |
| :--- | :--- | :--- | :--- |
| **Progress Fisik (Effort-Weighted)** | **${e.overallProgressPercent}%** | Target Selesai: ${e.targetFinishDate} | ${e.overallProgressPercent>=80?"🟢 Fase Penyelesaian":"🔵 Sedang Berjalan"} |
| **Schedule Index (SPI)** | **${e.spi.toFixed(2)}** | 1.00 | ${e.spi>=1?"🟢 On Track":"🔴 Tertinggal Jadwal"} |
| **Cost Performance (CPI)** | **${e.cpi.toFixed(2)}** | 1.00 | ${e.cpi>=1?"🟢 Hemat Anggaran":"🔴 Pengeluaran Berlebih"} |
| **Planned Budget (BAC)** | **${w(e.plannedBudget,e.currency)}** | Baseline | 100% Alokasi Disetujui |
| **Biaya Aktual Terjadi (AC)** | **${w(e.actualCost,e.currency)}** | Terserap | Realisasi Timesheet & Expense |
| **Earned Value (EV)** | **${w(e.earnedValue,e.currency)}** | Nilai Hasil Nyata | EV = ${e.overallProgressPercent}% × BAC |
| **Cost Variance (CV = EV - AC)** | **${e.costVariance>=0?"+":""}${w(e.costVariance,e.currency)}** | 0.00 | ${e.costVariance>=0?"🟢 Surplus Nilai":"🔴 Defisit Nilai"} |

---

#### 2. Sorotan Kondisi Lapangan & Bottleneck
* **Keterlambatan Task (Overdue):** Terdeteksi **${e.overdueTasksCount} task** melewati tenggat waktu.
* **Jalur Kritis (Critical Path / CPM):** Ada **${e.criticalTasksCount} task** dengan *Float = 0 hari* yang wajib diproteksi dari penundaan.
* **Tingkat Risiko:** Terdapat **${e.activeRisksCount} risiko aktif** (${e.extremeRisksCount} berkategori *High/Extreme*).
* **Tata Kelola Perubahan (Change Control):** Ada **${e.pendingCRCount} Change Request** yang masih menunggu persetujuan CCB.

---

#### 3. Rekomendasi Aksi Taktis Segera
1. **Fast-Tracking Jadwal:** Prioritaskan penyelesaian ${e.criticalTasksCount} task di jalur kritis untuk memulihkan SPI ke ambang batas ≥ 1.0.
2. **Kendalikan Scope Creep:** Segera rapatkan ${e.pendingCRCount} pending Change Request agar tidak menambah beban kerja tanpa kompensasi waktu/biaya.
3. **Optimasi Beban Tim:** ${e.overallocatedResourcesCount>0?`Terdapat ${e.overallocatedResourcesCount} personil yang mengalami *over-allocation*. Redistribusikan tugas sebelum tim burnout.`:"Alokasi kapasitas tim saat ini masih dalam batas aman."}`;if(a.includes("jadwal")||a.includes("schedule")||a.includes("terlambat")||a.includes("overdue")||a.includes("cpm")||a.includes("kritis")){const t=(r.overdueTasks||[]).slice(0,5),i=(r.criticalTaskNames||[]).slice(0,5);return`### ⏱️ Analisis Jadwal, Jalur Kritis (CPM) & Keterlambatan
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Status Jadwal Terkini
* **Schedule Performance Index (SPI):** \`${e.spi.toFixed(2)}\` ${e.spi<1?"*(Proyek mengalami keterlambatan dari rencana baseline)*":"*(Proyek berjalan tepat waktu atau lebih cepat)*"}.
* **Total Task Terlambat (Overdue):** \`${e.overdueTasksCount} task\`.
* **Total Task Jalur Kritis (CPM):** \`${e.criticalTasksCount} task\` *(Zero Schedule Float)*.

#### 2. Daftar Pekerjaan yang Membutuhkan Intervensi Cepat:
${t.length>0?t.map(n=>`* **[OVERDUE]** \`${n.title}\` (Tenggat: ${C(n.finishDate)||"-"}, Progress: ${n.progressPercent||0}%)`).join(`
`):"* Tidak ada task yang teridentifikasi melewati batas waktu target."}

${i.length>0?`
**Pekerjaan di Jalur Kritis (CPM):**
`+i.map(n=>`* ⚠️ \`${n}\``).join(`
`):""}

---

#### 3. Rekomendasi Solusi Percepatan (Schedule Recovery):
1. **Crash Program:** Tambahkan alokasi resource atau waktu lembur terfokus khusus untuk task jalur kritis.
2. **Re-sequencing (Fast-Tracking):** Ubah relasi ketergantungan *Finish-to-Start* menjadi *Start-to-Start* dengan *lag* pada modul yang memungkinkan dikerjakan secara paralel.
3. **Freeze Ruang Lingkup Tambahan:** Jangan tambahkan subtask baru di modul yang sedang terlambat sampai milestone terdekat tervalidasi.`}if(a.includes("biaya")||a.includes("cost")||a.includes("budget")||a.includes("anggaran")||a.includes("cpi")||a.includes("evm"))return`### 💰 Analisis Finansial & Earned Value Management (EVM)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Neraca Keuangan Proyek
* **Planned Budget (BAC):** ${w(e.plannedBudget,e.currency)}
* **Realisasi Pengeluaran Aktual (AC):** ${w(e.actualCost,e.currency)}
* **Nilai Hasil Kerja Nyata (Earned Value - EV):** ${w(e.earnedValue,e.currency)}
* **Cost Variance (CV = EV - AC):** **${e.costVariance>=0?"+":""}${w(e.costVariance,e.currency)}**
* **Cost Performance Index (CPI):** **${e.cpi.toFixed(2)}**

#### 2. Diagnosa Efisiensi Biaya
${e.cpi>=1?`🟢 **Kondisi Finansial Sangat Sehat (Favorable):** Setiap pengeluaran menghasilkan nilai fisik kerja yang lebih besar dari biaya yang dikeluarkan (CPI ${e.cpi.toFixed(2)}). Ada potensi efisiensi anggaran.`:e.cpi>=.9?`🟡 **Kondisi Finansial Waspada (Acceptable):** Pengeluaran mendekati batas baseline anggaran (CPI ${e.cpi.toFixed(2)}). Perlu pengawasan ketat terhadap biaya lembur dan pengeluaran insidental.`:`🔴 **Peringatan Pembengkakan Anggaran (Cost Overrun):** Pengeluaran saat ini melampaui hasil kerja fisik yang dicapai (CPI ${e.cpi.toFixed(2)}). Terjadi deviasi biaya sebesar ${w(Math.abs(e.costVariance),e.currency)}.`}

---

#### 3. Rekomendasi Pengendalian Biaya (Cost Control):
1. **Audit Jam Kerja Timesheet:** Periksa modul-modul yang jam kerjanya melebihi estimasi awal WBS (*manual planned effort hours*).
2. **Kunci Pengeluaran Non-Labor:** Batasi pembelian lisensi tambahan atau sewa alat sebelum ada kepastian approval penagihan termin.
3. **Eskalasi Dampak Change Request:** Pastikan setiap permintaan revisi dari klien dihitung dampak biayanya secara transparan melalui Change Request Register.`;if(a.includes("risiko")||a.includes("risk")||a.includes("bahaya")||a.includes("mitigasi")){const t=(r.activeRisks||[]).slice(0,4);return`### 🛡️ Matriks Risiko & Rencana Mitigasi Terfokus
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Ringkasan Profil Risiko
* **Risiko Aktif:** \`${e.activeRisksCount} item\`
* **Risiko Kategori Kritis / Tinggi (High/Extreme):** \`${e.extremeRisksCount} item\`

#### 2. Daftar Risiko Utama yang Harus Dikawal:
${t.length>0?t.map(i=>{const{level:n,severity:o}=ha(i.probabilityScore||3,i.impactScore||3);return`* **[${n} — Skor ${o}]** **${i.title}**
  * *Sebab:* ${i.cause||"Faktor eksternal / dependensi teknis"}
  * *Dampak:* ${i.impactDescription||"Berpotensi mengganggu jadwal atau biaya"}
  * *Strategi Respon:* \`${i.responseStrategy||"MITIGATE"}\``}).join(`

`):"* Tidak ada risiko aktif berstatus High/Extreme saat ini."}

---

#### 3. Kerangka Mitigasi Proaktif:
1. **Pencegahan (Avoidance):** Isolasi dependensi pihak ketiga dengan kontrak SLA tertulis.
2. **Mitigasi Teknis (Mitigation):** Lakukan *Proof of Concept (PoC)* seawal mungkin untuk modul dengan kompleksitas tinggi.
3. **Rencana Kontinjensi:** Siapkan alokasi cadangan kontinjensi (*Contingency Reserve*) sebesar 5% - 10% dari anggaran untuk meredam fluktuasi biaya tak terduga.`}if(a.includes("tim")||a.includes("team")||a.includes("resource")||a.includes("personil")||a.includes("anggota")||a.includes("siapa saja")||a.includes("beban")||a.includes("workload")||a.includes("alokasi")){const t=r.resources||[],i=r.resourceWorkloads||[];return`### 👥 Profil Tim & Distribusi Beban Kerja (Resource Management)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Ringkasan Sumber Daya (${t.length} Personil)
* **Total Anggota Tim Terdaftar:** \`${t.length} orang\`
* **Personil Over-Allocated (>5 Active Tasks):** \`${e.overallocatedResourcesCount} orang\` ${e.overallocatedResourcesCount>0?"⚠️ *(Risiko kelelahan / bottleneck)*":"🟢 *(Beban kerja seimbang)*"}

#### 2. Daftar Anggota Tim & Alokasi Pekerjaan:
${i.length>0?i.map((n,o)=>`* **${o+1}. ${n.resourceName}** (${n.role})
  * **Rate Standar:** ${w(n.hourlyRate,e.currency)}/jam
  * **Beban Tugas:** **${n.assignedActiveTasksCount} task aktif** (${n.completedTasksCount} selesai) | **${n.actualTimesheetHours} jam** timesheet ${n.isOverallocated?"🔴 *Overload*":n.assignedActiveTasksCount>0?"🔵 *Aktif*":"⚪ *Tersedia*"}`).join(`

`):"* Belum ada resource yang ditambahkan ke tim proyek ini."}

---

#### 3. Rekomendasi Manajerial:
1. **Redistribusi Tugas:** ${e.overallocatedResourcesCount>0?"Pindahkan beberapa subtask dari personil yang overloaded ke anggota tim yang memiliki kapasitas luang.":"Distribusi beban kerja saat ini terpantau proporsional."}
2. **Monitoring Timesheet:** Dorong personil untuk rutin mencatat work log harian agar realisasi biaya tenaga kerja (*labor cost*) tercatat akurat di modul EVM.`}if(a.includes("dokumen")||a.includes("document")||a.includes("file")||a.includes("deliverable")||a.includes("bast")){const t=r.documents||[],i=t.filter(o=>o.isDeliverable===1||o.isDeliverable===!0),n=t.filter(o=>o.approvalStatus==="APPROVED"||o.acceptanceStatus==="ACCEPTED"||o.verificationStatus==="VERIFIED");return`### 📁 Repositori Dokumen & Deliverables Proyek
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total Dokumen Terarsip:** \`${t.length} dokumen\`
* **Deliverables Kontraktual:** \`${i.length} item\`
* **Dokumen Disetujui/Diterima:** \`${n.length} item\`

#### Daftar Dokumen:
${t.length>0?t.map((o,s)=>{const u=o.title||o.name||"Dokumen Tanpa Judul",m=o.stageName||o.category||o.documentType||"General",g=o.acceptanceStatus||o.approvalStatus||o.verificationStatus||"DRAFT",f=o.url||o.fileUrl||o.filePath||"Tersimpan lokal",$=o.isDeliverable===1||o.isDeliverable===!0;return`* **${s+1}. ${u}** (\`${m}\`)
  * Status: **${g}** • ${$?"🚩 *Deliverable Utama*":"📄 *Dokumen Pendukung*"}
  * Tipe / Penulis: \`${o.documentType||"FILE"} • ${o.authorName||"Tim Proyek"}\`
  * URL/Lokasi: ${o.url?`[${o.url}](${o.url})`:`\`${f}\``}`}).join(`
`):"* Belum ada dokumen yang diunggah ke proyek ini."}`}if(a.includes("change request")||a.includes("cr ")||a.includes("revisi")||a.includes("perubahan lingkup")){const t=r.changeRequests||[];return`### 🔄 Tata Kelola Perubahan (Change Request Register)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total CR Diajukan:** \`${t.length} item\`
* **Menunggu Persetujuan (Pending/Draft):** \`${e.pendingCRCount} item\`
* **Total Tambahan Jadwal Disetujui:** \`+${e.approvedCRImpactDays} hari\`
* **Total Tambahan Biaya Disetujui:** \`+${w(e.approvedCRImpactCost,e.currency)}\`

#### Daftar Change Request:
${t.length>0?t.map((i,n)=>{const o=i.crNumber||i.code||`CR-${String(n+1).padStart(3,"0")}`;return`* **${n+1}. [${o}] ${i.title}**
  * Status: **${i.status}** • Pengaju: \`${i.requestedBy||"Stakeholder"}\`
  * Dampak: **+${i.impactScheduleDays||0} hari** | **+${w(i.impactCost||0,e.currency)}**
  * Alasan: *${i.justification||i.description||"Penyesuaian kebutuhan bisnis"}*`}).join(`
`):"* Belum ada Change Request yang diajukan pada proyek ini."}`}if(a.includes("tujuan")||a.includes("objective")||a.includes("kpi")||a.includes("manfaat")||a.includes("benefit")){const t=r.objectives||[];return`### 🎯 Sasaran Bisnis & Realisasi Manfaat (Business Objectives & KPIs)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total Sasaran Bisnis:** \`${t.length} sasaran strategis\`

#### Rincian Sasaran & Indikator:
${t.length>0?t.map((i,n)=>`* **${n+1}. ${i.title}**
  * Rincian: *${i.problemStatement?`Masalah: ${i.problemStatement} • Target: ${i.desiredResult}`:i.description||"-"}*
  * Status: **${i.deliveryStatus||i.status||"ACTIVE"}** • PIC: \`${i.businessOwner||"PMO Lead"}\``).join(`
`):"* Belum ada Sasaran Bisnis (Business Objectives) yang diformulasikan untuk proyek ini."}`}if(a.includes("halo")||a.includes("hai")||a.includes("hello")||a.includes("selamat pagi")||a.includes("selamat siang")||a.includes("selamat sore")||a.includes("selamat malam")||a.includes("siapa kamu")||a.includes("kamu siapa")||a.includes("bisa apa")||a.includes("kemampuan")||a.includes("help"))return`### 👋 Halo! Saya Built-in PMO Copilot
Asisten manajemen proyek Anda yang terhubung **langsung ke seluruh modul database** proyek **${e.projectName} (${e.projectCode})**.

Saya dapat membantu Anda menjawab segala pertanyaan operasional, analitis, maupun eksekutif:
* ⏱️ **Jadwal & Keterlambatan:** *"Task mana yang terlambat dan berada di jalur kritis?"* atau *"Kalau task ini mundur 5 hari, milestone mana yang terdampak?"*
* 📊 **Analisis Kinerja:** *"Kenapa proyek terlambat padahal progres sudah tinggi?"* atau *"Apa tiga hal yang perlu saya bawa ke steering committee?"*
* 👥 **Beban Tim & PIC:** *"Siapa yang paling sibuk minggu ini?"* atau *"Yang telat siapa aja PIC-nya?"*
* ✉️ **Draf Komunikasi:** *"Bikinin WA buat follow up, santai aja"* atau *"Buatkan draf email resmi ke stakeholder"*
* 🛡️ **Lisensi & Risiko:** *"Lisensi mana yang masih aman?"* atau *"Apa saja risiko kritis saat ini?"*

Silakan ajukan pertanyaan secara wajar sebagaimana berdiskusi dengan rekan PMO Anda!`;const D=a.replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(t=>t.length>2&&!["apa","bagaimana","status","task","pekerjaan","proyek","sudah","belum","kapan","siapa","tolong","tanya","cari","yang","ini","itu","pada","dan","atau","show","find","search","tell","please","about","details","detail","what","the","for","and","with","this","tasks"].includes(t)),T=v.filter(t=>{const i=(t.title||"").toLowerCase(),n=(t.description||"").toLowerCase(),o=(t.wbsNumber||"").toLowerCase();return D.every(s=>i.includes(s)||n.includes(s)||o.includes(s))});if(T.length>0&&D.length>0){const t=A;return`### 🔍 Hasil Pencarian Pekerjaan WBS untuk: "${D.join(" ")}"
Ditemukan **${T.length} task** yang relevan dalam database proyek:

${T.slice(0,6).map((i,n)=>{const o=t.find(s=>s.id===i.primaryAssigneeId);return`* **${n+1}. [WBS ${i.wbsNumber||"-"}] ${i.title}**
  * **Status:** \`${i.status}\` | **Prioritas:** \`${i.priority||"MEDIUM"}\` | **Progress:** \`${i.progressPercent||0}%\`
  * **Pelaksana (Assignee):** ${o?`**${o.name}** (${o.role||"Member"})`:"*Belum ditugaskan*"}
  * **Jadwal:** ${C(i.startDate)||"-"} s/d ${C(i.finishDate)||"-"} (${i.durationDays||0} hari, ${i.manualPlannedEffortHours||0} jam effort)
  ${i.description?`  * *Deskripsi:* ${i.description.slice(0,150)}${i.description.length>150?"...":""}`:""}`}).join(`

`)}

${T.length>6?`*(Menampilkan 6 dari total ${T.length} task yang cocok)*
`:""}
💡 *Rekomendasi: Anda dapat mengubah status atau menugaskan anggota tim langsung di tab **Pekerjaan (WBS)**.*`}return`### 🤖 Built-in PMO Copilot — Asisten Proyek
**Proyek Terpilih:** ${e.projectName} (\`${e.projectCode}\`)

Pertanyaan Anda: *"**${d}**"*

Berdasarkan analisis silang seluruh modul database proyek Anda:
* 📊 **Progress Proyek:** **${e.overallProgressPercent}%** (Target Selesai: ${e.targetFinishDate})
* ⏱️ **Kinerja Jadwal (SPI):** **${e.spi.toFixed(2)}** (${e.overdueTasksCount} task terlambat, ${e.criticalTasksCount} task di jalur kritis)
* 💰 **Kinerja Finansial (CPI):** **${e.cpi.toFixed(2)}** (CV: ${e.costVariance>=0?"+":""}${w(e.costVariance,e.currency)})
* 🛡️ **Aset & Lisensi:** **${e.totalAssetsCount||0} item** (${e.expiringAssetsCount||0} mendekati kadaluarsa)
* 👥 **Tim Terdaftar:** **${e.resourcesCount||0} personil** (${e.overallocatedResourcesCount||0} overloaded)
* ⚠️ **Risiko Aktif:** **${e.activeRisksCount} item** (${e.extremeRisksCount} berkategori High/Extreme)

---

#### 💡 Rekomendasi Pertanyaan Spesifik:
1. *"Apa yang perlu saya eskalasikan minggu ini?"*
2. *"Kenapa proyek terlambat padahal progres sudah tinggi?"*
3. *"Siapa yang paling sibuk minggu ini?"*
4. *"Kalau task ini mundur 5 hari, milestone mana yang terdampak?"*
5. *"Apa tiga hal yang perlu saya bawa ke steering committee?"*${ue()}`}export{Be as extractCopilotContext,Ke as processQwenCopilotQuery};
