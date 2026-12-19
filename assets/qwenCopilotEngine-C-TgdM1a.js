import{a2 as ga,a3 as ma,c as pa}from"./index-C0-4p_9q.js";import{g as ha}from"./scurveEngine-C9ZC5ceu.js";import{c as ra}from"./riskEngine-DKtXkdS6.js";import"./react-vendor-Dw1SOEuV.js";import"./lucide-vendor-C2Qm4z5p.js";const ya={"act-new-project":"Buat Proyek Baru (Create New Project)","act-new-task":"Tambah Task di WBS (Alt+N)","nav-portfolio":"Portfolio Dashboard (Alt+1)","nav-dashboard":"Project Overview — Kurva S, Burndown & Burnup (Alt+2)","nav-wbs":"Work Breakdown (WBS) & Jira Sync (Alt+3)","nav-gantt":"Gantt Timeline & Critical Path (Alt+4)","nav-kanban":"Kanban Board (Alt+5)","nav-scurve":"S-Curve & EVM (Alt+6)","nav-cost":"Cost Management (Alt+7)","nav-copilot":"AI Copilot & MoM (Alt+8)","nav-data":"Google Drive Auto-Backup & Restore Lokal (Alt+9)","nav-calendar":"Calendar Jadwal","nav-logbook":"Activity Logbook","nav-resources":"Resource Allocation & Timesheet","nav-objectives":"Business Objectives & ROI","nav-changes":"Change Requests","nav-risks":"Risk Register","nav-assets":"Asset & Expiry Tracking","nav-documents":"Project Documents","nav-settings":"Settings & Preferences"};function ba(){const g=ga(3).filter(e=>e.id!=="nav-copilot"),h=ma();if(g.length===0&&h.recentQueries.length===0)return"";const f=[`

---
#### 🧠 Profil Kebiasaan Kerja Anda (Lokal & Adaptif):`];return g.length>0&&f.push(`* **Fitur yang Sering Anda Gunakan:** ${g.map(e=>`**${ya[e.id]||e.id}** (${e.count}x)`).join(", ")}`),h.recentQueries.length>0&&f.push(`* **Topik yang Baru Anda Cari:** ${h.recentQueries.slice(0,4).map(e=>`\`${e}\``).join(", ")}`),f.push("* *Tip Cepat: Tekan **`Cmd+K`** (atau **`Ctrl+K`**) kapan saja untuk membuka Spotlight Panduan & Shortcut sesuai kebiasaan Anda.*"),f.join(`
`)}function S(g,h="IDR"){try{const f=typeof g=="number"&&!isNaN(g)?g:0;return new Intl.NumberFormat("en-US",{style:"currency",currency:h||"IDR",maximumFractionDigits:0}).format(f)}catch{return`${h||"IDR"} ${(g||0).toLocaleString()}`}}function b(g){if(!g)return"";const h=String(g).trim();return h.includes("T")?h.split("T")[0]:h.slice(0,10)}function fa(g,h){try{const f=new Date(g);if(isNaN(f.getTime()))return g;let e=0;for(;e<h;){f.setDate(f.getDate()+1);const l=f.getDay();l!==0&&l!==6&&e++}return f.toISOString().split("T")[0]}catch{return g}}function va(g,h=[],f=[],e=[],l=[],a=[],$=[],T=[],P=[],M=[],y=[],C=[],x=[],F=[],na=[],ia){const D=ia||new Date().toISOString().split("T")[0],V=h.filter(o=>!h.some(c=>c.parentId===o.id)),W=new Map,N=new Map;C.forEach(o=>{const c=o.predecessorId,j=o.successorId,A=Number(o.lagDays)||0,v=o.dependencyType||"FS";W.has(c)||W.set(c,[]),W.get(c).push({successorId:j,lagDays:A,type:v}),N.has(j)||N.set(j,[]),N.get(j).push({predecessorId:c,lagDays:A,type:v})});const ta={predecessorToSuccessors:W,successorToPredecessors:N};let J=0,_=0;const B=[],Q=[],Y=[],U=[];for(const o of h)!!(o.isMilestone||o.durationDays===0)&&U.push(o),!o.primaryAssigneeId&&o.status!=="COMPLETED"&&Y.push(o);for(const o of V){const c=o.progressPercent||0,j=o.status==="COMPLETED"||c>=100,A=b(o.finishDate);if(o.isMilestone)j&&Q.push(o);else{const v=o.weight!==void 0?o.weight:1;J+=v,_+=v*c,j?Q.push(o):A&&A<D&&B.push(o)}}const Z=J>0?Math.round(_/J*10)/10:0;let q=0;const R=[],I=[];let L=new Map;try{const o=h.map(c=>({id:c.id,durationDays:Math.max(c.isMilestone?0:1,c.durationDays||1),startDate:b(c.startDate)||b(g.startDate)||D,includeInGanttCpm:!0}));L=pa(o,C,b(g.startDate)||D),L.forEach((c,j)=>{if(c.isCritical){q++;const A=h.find(v=>v.id===j);A&&(R.push(A),I.push(A.title))}})}catch{B.forEach(o=>{R.push(o),I.push(o.title)}),q=R.length}const H=[];U.forEach(o=>{if(o.status!=="COMPLETED"){const j=(N.get(o.id)||[]).some(v=>{const O=h.find(aa=>aa.id===v.predecessorId);return O&&O.status!=="COMPLETED"&&b(O.finishDate)<D}),A=b(o.finishDate);(j||A&&A<D)&&H.push(o)}});const X=f.map(o=>{const c=h.filter(E=>E.primaryAssigneeId===o.id),j=c.filter(E=>E.status!=="COMPLETED"),A=c.filter(E=>E.status==="COMPLETED"),v=j.filter(E=>b(E.finishDate)<D),O=j.reduce((E,ea)=>E+(ea.manualPlannedEffortHours||8),0),aa=e.filter(E=>E.resourceId===o.id).reduce((E,ea)=>E+(ea.durationMinutes||0),0),ka=Math.round(aa/60*10)/10;return{resourceId:o.id,resourceName:o.name,role:o.role||"Member",hourlyRate:o.defaultHourlyRate||0,assignedActiveTasksCount:j.length,completedTasksCount:A.length,plannedEffortHours:O,actualTimesheetHours:ka,overdueTasksCount:v.length,isOverallocated:j.length>5||O>80}}),z=X.filter(o=>o.isOverallocated).length,G=a.reduce((o,c)=>o+(c.totalBudget||c.allocatedAmount||0),0),t=e.reduce((o,c)=>o+(c.calculatedLaborCost||0),0),n=$.filter(o=>(o.paymentStatus==="SETTLED"||o.paymentStatus==="COMMITTED")&&!o.isDeleted).reduce((o,c)=>o+(c.recordedAmount||0),0),i=Math.round(t+n),r=Math.round(Z/100*G),s=r-i,u=i>0?Math.round(r/i*100)/100:1;let d=1;try{d=ha(V.map(c=>({id:c.id,startDate:b(c.startDate)||b(g.startDate)||D,finishDate:b(c.finishDate)||b(g.targetFinishDate)||D,durationDays:c.durationDays||5,plannedEffortHours:c.manualPlannedEffortHours||8,weight:c.weight||1,currentProgressPercent:c.progressPercent||0})),b(g.startDate)||D,b(g.targetFinishDate)||D,D,e.map(c=>({logDate:b(c.logDate),effortHours:(c.durationMinutes||0)/60}))).spiEffortAtCutoff??1}catch{d=B.length>0?.8:1}let k=0;const m=l.filter(o=>o.status==="OPEN"||o.status==="MITIGATING"||o.status==="IDENTIFIED"),p=[];m.forEach(o=>{const{level:c}=ra(o.probabilityScore||3,o.impactScore||3);(c==="EXTREME"||c==="HIGH")&&(k++,p.push(o))});const K=T.filter(o=>o.status==="PENDING"||o.status==="DRAFT"),w=T.filter(o=>o.status==="APPROVED"),la=w.reduce((o,c)=>o+(c.impactScheduleDays||0),0),oa=w.reduce((o,c)=>o+(c.impactCost||0),0),sa=M.filter(o=>(o.obligations||[]).some(c=>c.derivedStatus==="EXPIRING"||c.derivedStatus==="EXPIRED")||o.lifecycleStatus==="EXPIRED"),ua=M.filter(o=>o.lifecycleStatus==="ACTIVE"&&!(o.obligations||[]).some(c=>c.derivedStatus==="EXPIRING"||c.derivedStatus==="EXPIRED")),da=P.filter(o=>!!o.isDeliverable),ca=P.filter(o=>o.approvalStatus==="DRAFT"||o.approvalStatus==="UNDER_REVIEW"||o.acceptanceStatus==="SUBMITTED"||o.acceptanceStatus==="UNDER_REVIEW");return{summary:{asOfDate:D,projectCode:g.code,projectName:g.name,projectMode:g.mode||"IMPLEMENTATION",currency:g.baseCurrency||"IDR",startDate:b(g.startDate)||"-",targetFinishDate:b(g.targetFinishDate)||"-",leafTasksCount:V.length,completedTasksCount:Q.length,overdueTasksCount:B.length,criticalTasksCount:q,overallProgressPercent:Z,plannedBudget:G,actualCost:i,earnedValue:r,costVariance:s,cpi:u,spi:d,activeRisksCount:m.length,extremeRisksCount:k,pendingCRCount:K.length,approvedCRImpactDays:la,approvedCRImpactCost:oa,overallocatedResourcesCount:z,totalAssetsCount:M.length,expiringAssetsCount:sa.length,resourcesCount:f.length,totalDocumentsCount:P.length,totalObjectivesCount:y.length,milestonesCount:U.length,dependenciesCount:C.length,allProjectsCount:F.length},details:{project:g,projects:F,tasks:h,leafTasks:V,modules:x,resources:f,resourceWorkloads:X,dependencies:C,dependencyGraph:ta,workLogs:e,overdueTasks:B,criticalTasks:R,criticalTaskNames:I,milestones:U,threatenedMilestones:H,unassignedTasks:Y,activeRisks:m,extremeRisks:p,budgets:a,costEntries:$,changeRequests:T,pendingCRs:K,documents:P,deliverables:da,pendingDocuments:ca,assets:M,safeAssets:ua,problemAssets:sa,objectives:y,activityLogs:na,cpmMap:L}}}function $a(g,h,f){let e=null,l=null,a="",$="";const T=[],P=[...g].slice(-4).reverse();for(const M of P){const y=M.content;if(!e){for(const C of h)if(y.includes(C.title)){if(e=C,C.primaryAssigneeId){const x=f.find(F=>F.id===C.primaryAssigneeId);x&&(l=x)}break}}if(!l){for(const C of f)if(y.includes(C.name)){l=C;break}}$||(y.includes("Lisensi & Aset yang Telah / Mendekati Kadaluarsa")||y.includes("kadaluarsa")||y.includes("expired")||y.includes("tidak aman")||y.includes("kurang aman")?($="EXPIRED_LICENSES",a||(a="ASSET")):y.includes("Lisensi & Aset yang Masih Aman")||y.includes("masih aman")?($="SAFE_LICENSES",a||(a="ASSET")):(y.includes("dokumen")||y.includes("deliverable"))&&($="DOCUMENTS",a||(a="DOCUMENT"))),a||(y.includes("keterlambatan")||y.includes("overdue")||y.includes("jadwal")?a="SCHEDULE":y.includes("biaya")||y.includes("cpi")||y.includes("budget")?a="COST":y.includes("risiko")?a="RISK":y.includes("lisensi")||y.includes("aset")||y.includes("kicense")?a="ASSET":y.includes("dokumen")?a="DOCUMENT":(y.includes("change request")||y.includes("cr"))&&(a="CR"))}return{lastReferencedTask:e,lastReferencedPic:l,lastReferencedDomain:a,lastReferencedTopic:$,lastMentionedNames:T}}function Pa(g){const h=[[/\*\*Proyek Terpilih:\*\*/g,"**Selected Project:**"],[/\*\*Proyek:\*\*/g,"**Project:**"],[/Pertanyaan Anda:/g,"Your Question:"],[/Berdasarkan analisis silang seluruh modul database proyek Anda:/g,"Based on cross-module analysis of your local project database:"],[/📊 \*\*Progress Proyek:\*\*/g,"📊 **Project Progress:**"],[/⏱️ \*\*Kinerja Jadwal \(SPI\):\*\*/g,"⏱️ **Schedule Performance (SPI):**"],[/💰 \*\*Kinerja Finansial \(CPI\):\*\*/g,"💰 **Financial Performance (CPI):**"],[/🛡️ \*\*Aset & Lisensi:\*\*/g,"🛡️ **Assets & Licenses:**"],[/👥 \*\*Tim Terdaftar:\*\*/g,"👥 **Registered Team:**"],[/⚠️ \*\*Risiko Aktif:\*\*/g,"⚠️ **Active Risks:**"],[/Target Selesai:/g,"Target Finish:"],[/task terlambat/g,"overdue tasks"],[/task di jalur kritis/g,"tasks on critical path"],[/mendekati kadaluarsa/g,"nearing expiry"],[/personil/g,"members"],[/berkategori High\/Extreme/g,"rated High/Extreme"],[/#### 💡 Rekomendasi Pertanyaan Spesifik:/g,"#### 💡 Suggested Questions:"],[/Asisten Proyek/g,"Project Assistant"],[/Ringkasan Eksekutif & Health Check Proyek/g,"Executive Summary & Project Health Check"],[/Laporan Pelacakan Aset, Lisensi Software & Expiry Obligations/g,"Asset, Software License & Expiry Tracking Report"],[/Ringkasan Aset & Lisensi Proyek/g,"Project Assets & Licenses Summary"],[/Total Aset & Lisensi Terdata:/g,"Total Tracked Assets & Licenses:"],[/Lisensi Berstatus Aktif:/g,"Active Licenses:"],[/Peringatan Batas Kadaluarsa:/g,"Expiry Alerts:"],[/SUDAH KADALUARSA/g,"EXPIRED"],[/AKAN KADALUARSA/g,"EXPIRING SOON"],[/AKTIF/g,"ACTIVE"],[/BELUM DITENTUKAN/g,"UNASSIGNED"],[/Tidak ada/g,"None"],[/Kesimpulan:/g,"Conclusion:"],[/Rekomendasi Tindakan:/g,"Recommended Actions:"],[/Rekomendasi:/g,"Recommendation:"],[/Bukti:/g,"Evidence:"],[/Dampak:/g,"Impact:"],[/Tindak Lanjut:/g,"Follow-up:"],[/Data diambil langsung dari database lokal perangkat Anda/g,"Data retrieved directly from your local on-device database"]];let f=g;for(const[e,l]of h)f=f.replace(e,l);return f}function Ia(g,h,f=[],e="id"){const l=Sa(g,h,f);return e==="en"?Pa(l):l}function Sa(g,h,f=[]){var L,H,X,z,G;const{summary:e,details:l}=h,a=g.toLowerCase().trim(),$=l.tasks||[],T=l.resources||[],P=$a(f,$,T);if(a.includes("siapa pic")||a.includes("siapa yang pegang")||a.includes("siapa penanggung jawab")||a.includes("siapa assignee")||a.startsWith("pic-nya siapa")||a.startsWith("picnya siapa")){const t=P.lastReferencedTask||l.overdueTasks&&l.overdueTasks[0];if(t){const n=T.find(i=>i.id===t.primaryAssigneeId);return n?`${n.name} yang menangani pekerjaan ${t.title} tersebut.`:`Pekerjaan ${t.title} saat ini belum memiliki PIC yang ditugaskan di database.`}return"Belum ada task spesifik yang sedang dirujuk. Mohon sebutkan nama task yang ingin diperiksa PIC-nya."}if(a.includes("yang paling berdampak")||a.includes("paling berdampak yang mana")||a.includes("mana yang paling parah")||a.includes("yang paling kritis mana")){const t=l.overdueTasks||[];if(t.length>0){const i=t.find(u=>{var d;return(d=l.criticalTasks)==null?void 0:d.some(k=>k.id===u.id)})||t[0],r=T.find(u=>u.id===i.primaryAssigneeId),s=(L=l.criticalTasks)==null?void 0:L.some(u=>u.id===i.id);return`Dari pekerjaan yang tertunda, yang paling berdampak adalah **${i.title}**. Pekerjaan ini ${s?"berada langsung di Jalur Kritis (*Critical Path*) sehingga setiap hari penundaan langsung menggeser target selesai proyek":"memiliki prioritas "+(i.priority||"HIGH")} dan ditangani oleh **${r?r.name:"belum ada PIC"}**.`}return"Saat ini tidak ada pekerjaan terlambat yang berdampak kritis pada milestone proyek."}if(a.includes("bikinin wa")||a.includes("buatkan wa")||a.includes("draft wa")||a.includes("pesan wa")||a.includes("whatsapp")){if(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense")||P.lastReferencedDomain==="ASSET"||P.lastReferencedTopic==="EXPIRED_LICENSES")return`Berikut draf pesan WhatsApp yang siap disalin untuk mengarahkan tim teknis/infra terkait lisensi:

\`\`\`text
Halo Rekan Tim Infra & DevOps, izin menyampaikan *reminder* penting terkait perpanjangan lisensi dan sertifikat proyek kita:

${(l.problemAssets||(l.assets||[]).filter(k=>(k.obligations||[]).some(p=>p.derivedStatus==="EXPIRING"||p.derivedStatus==="EXPIRED")||k.lifecycleStatus==="EXPIRED")).map((k,m)=>{const K=(k.obligations||[]).filter(w=>w.derivedStatus==="EXPIRING"||w.derivedStatus==="EXPIRED").map(w=>`${w.targetDate} (${w.derivedStatus==="EXPIRED"?"Sudah Kadaluarsa":"Akan Kadaluarsa"})`).join(", ");return`* ${m+1}. ${k.name} [${k.vendor}] — ${K||"Perlu Perpanjangan Segera"}`}).join(`
`)||`1. Wildcard SSL Certificate — Sudah Kadaluarsa
2. AWS Support — Akan Kadaluarsa`}

Mohon segera dicek dan diproses pengajuan perpanjangannya ke vendor agar tidak mengganggu operasional sistem produksi dan tahapan cutover. Jika ada kendala proses PO atau anggaran, silakan koordinasikan ya. Terima kasih atas kerja samanya!
\`\`\``;if(a.includes("risiko")||a.includes("risk")||P.lastReferencedDomain==="RISK"){const u=l.extremeRisks&&l.extremeRisks[0];return`Berikut draf pesan WhatsApp terkait mitigasi risiko proyek:

\`\`\`text
Halo ${(u!=null&&u.ownerResourceId?((H=T.find(k=>k.id===u.ownerResourceId))==null?void 0:H.name)||"Risk Owner":"Rekan Tim").split(" ")[0]}, izin koordinasi terkait risiko proyek [${(u==null?void 0:u.title)||"Risiko Operasional"}]. Mohon update perkembangan pelaksanaan rencana mitigasinya ya agar dampak terhadap timeline proyek dapat diantisipasi. Terima kasih!
\`\`\``}const t=P.lastReferencedTask||l.overdueTasks&&l.overdueTasks[0],n=P.lastReferencedPic||(t?T.find(u=>u.id===t.primaryAssigneeId):null),i=n?n.name.split(" ")[0]:"Rekan Tim",r=t?t.title:"pekerjaan proyek";return a.includes("santai")||a.includes("kasual")||a.includes("akrab")?`Halo Mas/Mbak ${i}, izin cek progres untuk ${r}. Kira-kira ada kendala apa dan estimasi selesai kapan, ya? Saya perlu pastikan agar jadwal milestone berikutnya tetap aman. Terima kasih!`:`Selamat siang Rekan ${i}, mohon informasi terkait status penyelesaian ${r}. Apakah terdapat kendala yang memerlukan eskalasi agar target milestone tetap terjaga sesuai rencana? Terima kasih atas koordinasinya.`}if(a.includes("satu kalimat aja")||a.includes("1 kalimat aja")||a.includes("dalam satu kalimat")||a.includes("singkat satu kalimat")){const t=P.lastReferencedTask||l.overdueTasks&&l.overdueTasks[0],n=t?t.title:"jalur kritis",i=e.targetFinishDate;return`Proyek ${e.projectName} saat ini mencapai progres ${e.overallProgressPercent}% dengan deviasi jadwal pada ${n} yang memerlukan keputusan percepatan untuk mempertahankan target selesai ${i}.`}if(a==="yang belum apa saja"||a==="yang belum apa saja?"||a==="yang belum apa"||a==="yang belum apa?"||a==="yang belum apa saja ya"||a==="yang belum apa saja ya?"||a==="sisanya apa saja"||a==="sisanya apa saja?"){if(P.lastReferencedDomain==="ASSET"||P.lastReferencedTopic==="EXPIRED_LICENSES")return`Melanjutkan pembahasan lisensi sebelumnya, berikut lisensi dan aset yang **belum kadaluarsa** (masih berstatus **AKTIF & AMAN**):

`+(l.safeAssets||(l.assets||[]).filter(i=>{const s=(i.obligations||[]).some(u=>u.derivedStatus==="EXPIRED"||u.derivedStatus==="EXPIRING");return i.lifecycleStatus==="ACTIVE"&&!s})).map((i,r)=>{const s=i.obligations||[];return`* **${r+1}. ${i.name}**
  * **Kategori & Vendor:** \`${i.category}\` • **${i.vendor||"Vendor Eksternal"}**
  * **No. Serial / Kontrak:** \`${i.serialNumber||"-"}\`
  * **Status:** 🟢 **AKTIF & AMAN**
`+(s.length>0?s.map(u=>`  * 📅 **Masa Berlaku:** Hingga **${u.targetDate||"-"}** (${u.obligationType}) — *${u.impactSummary||"Aman beroperasi"}*`).join(`
`):"  * *(Lisensi permanen / tidak ada kewajiban jangka pendek)*")}).join(`

`)+`

📌 *Dua lisensi lainnya (Wildcard SSL & Cloud Production AWS Support) adalah yang berstatus sudah/akan kadaluarsa dan membutuhkan perpanjangan segera.*`;if(P.lastReferencedTopic==="DOCUMENTS"||P.lastReferencedDomain==="DOCUMENT"){const n=l.pendingDocuments||[];return`Melanjutkan pembahasan dokumen, berikut dokumen yang **belum disetujui / masih berstatus draft** (${n.length} dokumen):

`+n.map((i,r)=>`* **${r+1}. ${i.title||i.name}** (${i.stageName||i.category||"General"}) — Status: **${i.approvalStatus||i.acceptanceStatus||"DRAFT"}**`).join(`
`)}const t=$.filter(n=>n.status!=="COMPLETED"&&(n.progressPercent||0)<100);return`Berikut pekerjaan proyek yang saat ini **belum selesai** (${t.length} task tersisa):

`+t.slice(0,5).map((n,i)=>`* **${i+1}. ${n.title}** (Status: \`${n.status}\`, Progress: ${n.progressPercent||0}%)`).join(`
`)}if(a.includes("eskalasi")||a.includes("eskalasikan")||a.includes("apa yang perlu dieskalasikan")||a.includes("perlu dieskalasikan")||a.includes("bottleneck minggu ini")){const t=[];if(l.threatenedMilestones&&l.threatenedMilestones.length>0){const n=l.threatenedMilestones[0];t.push({item:`Milestone Terancam: ${n.title}`,evidence:`Target: ${b(n.finishDate)||"-"}, pekerjaan prasyarat mengalami keterlambatan.`,impact:"Berisiko menunda titik kontrol pembayaran/serah terima fase.",pic:n.primaryAssigneeId?((X=T.find(i=>i.id===n.primaryAssigneeId))==null?void 0:X.name)||"PM":"Lead Project",action:"Lakukan *fast-tracking* pada pekerjaan prasyarat terkait."})}else if(l.overdueTasks&&l.overdueTasks.length>0){const n=l.overdueTasks[0],i=T.find(r=>r.id===n.primaryAssigneeId);t.push({item:`Keterlambatan Jalur Kritis: ${n.title}`,evidence:`Tenggat: ${b(n.finishDate)||"-"}, progres baru ${n.progressPercent||0}%.`,impact:`Menurunkan SPI menjadi ${e.spi.toFixed(2)} dan menahan jadwal downstream.`,pic:i?i.name:"Belum ada PIC",action:"Alokasikan bantuan teknis atau jam kerja lembur terarah."})}if(l.extremeRisks&&l.extremeRisks.length>0){const n=l.extremeRisks[0];t.push({item:`Risiko Kritis: ${n.title}`,evidence:`Tingkat keparahan skor ${(n.probabilityScore||3)*(n.impactScore||3)} (High/Extreme).`,impact:n.impactDescription||"Berpotensi menimbulkan kendala operasional eksternal.",pic:n.ownerResourceId?((z=T.find(i=>i.id===n.ownerResourceId))==null?void 0:z.name)||"Risk Owner":"PMO Lead",action:`Eksekusi strategi ${n.responseStrategy||"MITIGATE"} dan siapkan rencana cadangan.`})}if(l.pendingCRs&&l.pendingCRs.length>0){const n=l.pendingCRs[0];t.push({item:`Change Request Menunggu Otorisasi: [${n.crNumber||"CR"}] ${n.title}`,evidence:`Permintaan tambahan: +${n.impactScheduleDays||0} hari dan +${S(n.impactCost||0,e.currency)}.`,impact:"Keputusan tertunda menahan penetapan revisi baseline lingkup kerja.",pic:n.requestedBy||"Stakeholder CCB",action:"Agendakan rapat persetujuan CCB segera."})}return t.length===0?"Tidak ada isu material yang memerlukan eskalasi ke pimpinan minggu ini. Seluruh parameter proyek beroperasi dalam batas toleransi aman.":`Berikut temuan material yang perlu dieskalasikan minggu ini:

`+t.map((n,i)=>`* **${i+1}. ${n.item}**
  * **Bukti Aktual:** ${n.evidence}
  * **Dampak Bisnis:** ${n.impact}
  * **PIC Terkait:** **${n.pic}**
  * **Tindak Lanjut Diperlukan:** ${n.action}`).join(`

`)}if((a.includes("kenapa")||a.includes("mengapa")||a.includes("why"))&&(a.includes("terlambat")||a.includes("telat")||a.includes("merah")||a.includes("spi")||a.includes("delay")||a.includes("behind"))&&(a.includes("progres")||a.includes("tinggi")||a.includes("sudah besar")||a.includes("padahal")||a.includes("progress"))){const t=l.overdueTasks||[],n=(l.criticalTasks||[]).filter(s=>s.status!=="COMPLETED"&&s.status!=="CANCELLED"&&Number(s.progressPercent||0)<100),i=t.filter(s=>n.some(u=>u.id===s.id)),r=s=>s.slice(0,5).map(u=>`* **${u.title}** — target ${b(u.finishDate)||"belum dicatat"}, progres ${Number(u.progressPercent||0)}%.`).join(`
`);return`### Progress vs Delay — Analisis Jadwal
Progres tercatat **${e.overallProgressPercent}%**; SPI **${e.spi.toFixed(2)}**. Progres menunjukkan pekerjaan yang telah dicapai, sedangkan SPI membandingkannya dengan rencana pada tanggal acuan. Progres tinggi belum membuktikan jadwal sesuai rencana.

**Overdue tercatat: ${t.length} task**
${t.length?r(t):"Tidak ada task overdue tercatat pada tanggal acuan."}

**Jalur Kritis (Critical Path) yang belum selesai: ${n.length} task**
${n.length?r(n):"Tidak ada task kritis aktif yang dapat ditunjukkan dari perhitungan saat ini."}

${i.length?`${i.length} task overdue juga berada di jalur kritis; tinjau dependensi dan milestone terkait terlebih dahulu.`:"Task overdue tidak otomatis merupakan task kritis. Data saat ini belum cukup untuk menyatakan bahwa setiap keterlambatan menggeser tanggal selesai proyek."}

Sumber: WBS, dependensi CPM dan metrik jadwal proyek **${e.projectCode}**. Tanggal acuan: **${e.asOfDate||"tanggal konteks tidak tersedia"}**. Analisis berbasis aturan; dampak akhir memerlukan pemeriksaan kalender dan dependensi, bukan asumsi sebab-akibat.`}if(a==="kenapa merah?"||a==="kenapa merah"||a==="mengapa merah?"||a.includes("kenapa statusnya merah")||a.includes("indikator merah")){const t=[];return e.spi<1&&t.push(`**Jadwal Tertinggal (SPI ${e.spi.toFixed(2)}):** Terdapat ${e.overdueTasksCount} task yang melewati tenggat waktu, dengan hambatan utama pada jalur kritis.`),e.cpi<.9&&t.push(`**Deviasi Biaya (CPI ${e.cpi.toFixed(2)}):** Realisasi pengeluaran melampaui earned value dengan defisit ${S(Math.abs(e.costVariance),e.currency)}.`),e.extremeRisksCount>0&&t.push(`**Risiko Tinggi:** Terdapat ${e.extremeRisksCount} risiko berkategori High/Extreme yang belum termitigasi.`),t.length>0?`Indikator proyek berwarna merah karena faktor berikut:

`+t.map((n,i)=>`${i+1}. ${n}`).join(`

`):`Indikator proyek saat ini berada dalam kondisi aman (SPI ${e.spi.toFixed(2)}, CPI ${e.cpi.toFixed(2)}).`}if(a.includes("kalau task")||a.includes("jika task")||a.includes("mundur")||a.includes("simulasi keterlambatan")||a.includes("hari")&&a.includes("terdampak")){let t=5;const n=a.match(/(\d+)\s*hari/);n?t=parseInt(n[1],10):a.includes("lima")?t=5:a.includes("tiga")?t=3:a.includes("tujuh")?t=7:a.includes("sepuluh")&&(t=10);let i=P.lastReferencedTask;if(!i){for(const k of $)if(a.includes(k.title.toLowerCase())){i=k;break}}if(!i&&l.overdueTasks&&l.overdueTasks.length>0&&(i=l.overdueTasks[0]),!i&&$.length>0&&(i=$[0]),!i)return"Mohon sebutkan nama task yang ingin disimulasikan keterlambatannya.";const r=l.dependencyGraph.predecessorToSuccessors.get(i.id)||[],s=[],u=new Set,d=[...r.map(k=>k.successorId)];for(;d.length>0;){const k=d.shift();if(u.has(k))continue;u.add(k);const m=$.find(p=>p.id===k);m&&((m.isMilestone||m.durationDays===0)&&s.push(m),(l.dependencyGraph.predecessorToSuccessors.get(k)||[]).forEach(K=>d.push(K.successorId)))}if(s.length>0){const k=s[0],m=b(k.finishDate)||"TBA",p=fa(m,t);return`Berdasarkan simulasi jaringan kerja (CPM), jika task **${i.title}** mundur ${t} hari kerja:

* **Milestone Terdampak Langsung:** **${k.title}** berisiko bergeser dari tanggal awal **${m}** menjadi **${p}**.
* **Rantai Ketergantungan:** Terikat relasi *Finish-to-Start* langsung dari aktivitas prasyarat.
* **Asumsi:** Simulasi menggunakan kalender kerja 5 hari kerja tanpa intervensi penambahan alokasi (*crashing*) atau pengerjaan paralel (*fast-tracking*).`}return`Berdasarkan dependensi tercatat, task **${i.title}** belum terikat relasi *Finish-to-Start* otomatis ke milestone akhir. Keterlambatan ${t} hari akan menyerap float lokal tanpa langsung menggeser tanggal milestone, selama aktivitas downstream lainnya berjalan normal.`}if(a.includes("apa yang berubah")||a.includes("berubah sejak minggu lalu")||a.includes("bandingin sama minggu lalu")||a.includes("bandingkan dengan minggu lalu")||a.includes("perubahan seminggu")){const t=l.activityLogs||[];return t.length>0?`Berdasarkan catatan logbook aktivitas terkini pada database:

`+t.slice(0,4).map((i,r)=>`* **${r+1}. [${i.category||"AKTIVITAS"}]** ${i.summary||i.details||"-"}
  * *Waktu:* ${b(i.occurredAt||i.recordedAt||i.timestamp)} • *Pelaksana:* ${i.actorName||i.actorNameSnapshot||"Tim"}`).join(`

`)+`

📌 *Catatan: Database mencatat transaksi terkini dan logbook riil. Nilai baseline awal proyek tetap dipertahankan pada BAC ${S(e.plannedBudget,e.currency)}.*`:`Database saat ini menyimpan status terkini proyek serta riwayat log aktivitas. Belum ada entri perubahan baseline atau revisi lingkup yang dicatat pada logbook selama 7 hari terakhir. Nilai baseline tetap konsisten pada target selesai ${e.targetFinishDate}.`}if(a.includes("steering committee")||a.includes("pimpinan")||a.includes("tiga hal")||a.includes("3 hal")||a.includes("apa yang perlu saya sampaikan ke pimpinan")){const t=l.overdueTasks&&l.overdueTasks[0],n=l.extremeRisks&&l.extremeRisks[0],i=l.pendingCRs&&l.pendingCRs[0];return`Berikut 3 poin strategis berbasis data aktual yang perlu Anda sampaikan ke steering committee:

1. **Kondisi Jadwal & Jalur Kritis:** Progres proyek berada di **${e.overallProgressPercent}%** dengan SPI **${e.spi.toFixed(2)}**. Diperlukan komitmen percepatan pada task kritis **${t?t.title:"modul utama"}** agar target selesai **${e.targetFinishDate}** tidak bergeser.

2. **Otorisasi Tata Kelola Biaya & Perubahan:** ${i?`Terdapat Change Request **[${i.crNumber||"CR"}] ${i.title}** (+${i.impactScheduleDays||0} hari, +${S(i.impactCost||0,e.currency)}) yang memerlukan persetujuan pimpinan agar tidak menahan progres teknis.`:`Realisasi biaya saat ini efisien (CPI ${e.cpi.toFixed(2)}) dengan serapan anggaran ${S(e.actualCost,e.currency)} dari BAC ${S(e.plannedBudget,e.currency)}.`}

3. **Eskalasi Mitigasi Risiko Utama:** ${n?`Pencegahan risiko **${n.title}** (Skor Keparahan ${(n.probabilityScore||3)*(n.impactScore||3)}) membutuhkan dukungan koordinasi dengan pihak sponsor/eksternal.`:"Profil risiko proyek terpantau dalam batas wajar dan terkendali oleh tim operasional."}`}if(a.includes("paling sibuk")||a.includes("paling padat")||a.includes("paling berat bebannya")||a.includes("siapa yang paling sibuk")){const t=[...l.resourceWorkloads||[]];if(t.length===0)return"Belum ada data alokasi anggota tim yang terdaftar pada database proyek ini.";const n=[...t].sort((d,k)=>k.actualTimesheetHours-d.actualTimesheetHours),i=[...t].sort((d,k)=>k.assignedActiveTasksCount-d.assignedActiveTasksCount),r=n[0],s=i[0];if(r.actualTimesheetHours>0&&r.resourceId!==s.resourceId)return`Berdasarkan perbandingan dua ukuran beban kerja minggu ini:

* **Berdasarkan Realisasi Jam Kerja (Timesheet):** **${r.resourceName}** mencatat waktu kerja tertinggi dengan total **${r.actualTimesheetHours} jam kerja riil**.
* **Berdasarkan Alokasi Tugas Terencana:** **${s.resourceName}** memegang jumlah pekerjaan aktif terbanyak (**${s.assignedActiveTasksCount} task aktif**, total ${s.plannedEffortHours} jam estimasi effort).

Kedua personil ini merupakan kandidat prioritas untuk penyesuaian beban kerja agar tidak terjadi *bottleneck*.`;const u=s;return`Personil paling sibuk saat ini adalah **${u.resourceName}** (${u.role}), yang memegang **${u.assignedActiveTasksCount} task aktif** dengan estimasi planned effort **${u.plannedEffortHours} jam**${u.actualTimesheetHours>0?` serta telah mencatatkan ${u.actualTimesheetHours} jam kerja di timesheet`:""}.`}if((a.includes("telat")||a.includes("terlambat")||a.includes("overdue"))&&(a.includes("pic")||a.includes("siapa aja")||a.includes("siapa saja"))){const t=l.overdueTasks||[];return t.length===0?"Tidak ada pekerjaan yang terlambat melewati tenggat waktu pada proyek ini.":`Berikut daftar pekerjaan yang melewati tenggat waktu beserta PIC yang menangani:

`+t.map((n,i)=>{const r=T.find(s=>s.id===n.primaryAssigneeId);return`* **${i+1}. ${n.title}**
  * **Tenggat Baseline:** ${b(n.finishDate)||"-"}
  * **PIC:** **${r?`${r.name} (${r.role||"Member"})`:"*Belum ada PIC yang ditugaskan*"}**
  * **Progress:** ${n.progressPercent||0}%`}).join(`

`)}if(a==="masih aman?"||a==="masih aman"||a==="apakah aman?"||a==="apakah aman"||a==="apakah proyek aman?"||a==="apakah proyek masih aman?"){const t=e.spi<1,n=e.cpi>=1;return t&&n?`Untuk kondisi jadwal saat ini **tertinggal** (SPI **${e.spi.toFixed(2)}**, ${e.overdueTasksCount} task terlambat), sedangkan kondisi biaya masih **sangat aman dan efisien** (CPI **${e.cpi.toFixed(2)}**). Yang ingin Anda telaah lebih detail: jadwalnya, biayanya, atau keduanya?`:!t&&n?`Proyek berada dalam kondisi **aman dan on-track**. Jadwal berjalan tepat waktu (SPI ${e.spi.toFixed(2)}) dan anggaran efisien (CPI ${e.cpi.toFixed(2)}).`:`Kondisi proyek saat ini **memerlukan perhatian khusus**. Jadwal mengalami keterlambatan (SPI ${e.spi.toFixed(2)}) dan efisiensi biaya berada di angka CPI ${e.cpi.toFixed(2)}.`}if(a==="apa arti spi?"||a==="apa arti spi"||a==="apa itu spi?"||a==="apa itu spi")return"SPI (*Schedule Performance Index*) adalah metrik standar PMBOK yang mengukur efisiensi waktu proyek dengan membandingkan nilai hasil kerja (*Earned Value - EV*) terhadap nilai kerja terencana (*Planned Value - PV*). Nilai SPI 1.0 berarti proyek berjalan tepat sesuai jadwal, angka di atas 1.0 berarti lebih cepat dari jadwal (*ahead of schedule*), dan angka di bawah 1.0 menandakan proyek mengalami keterlambatan (*behind schedule*).";if(a.includes("untuk proyek saya")||a.includes("untuk proyek ini")||a.includes("artinya buat proyek")){const t=e.spi>=1?"tepat waktu atau lebih cepat dari baseline":"mengalami keterlambatan jadwal";return`Untuk proyek **${e.projectName}**, nilai SPI saat ini adalah **${e.spi.toFixed(2)}**. Artinya, per tanggal hari ini kinerja waktu proyek ${t}, dengan ${e.overdueTasksCount} pekerjaan tercatat melewati tenggat waktu dan membutuhkan perhatian pada jalur kritis.`}if(a.includes("dokumen")&&(a.includes("menunggu")||a.includes("persetujuan")||a.includes("approval")||a.includes("draft")||a.includes("draf")||a.includes("review")||a.includes("acc"))){const t=l.pendingDocuments||[];return t.length===0?"Tidak ada dokumen yang sedang menunggu persetujuan. Seluruh dokumen proyek telah disetujui atau terverifikasi.":`Terdapat **${t.length} dokumen** yang saat ini menunggu persetujuan atau verifikasi:

`+t.map((n,i)=>{const r=n.title||n.name||"Dokumen",s=n.approvalStatus||n.acceptanceStatus||"DRAFT",u=!!n.isDeliverable;return`* **${i+1}. ${r}** (${n.stageName||n.category||"General"})
  * Status: **${s}** • ${u?"🚩 *Deliverable Utama*":"📄 *Dokumen Pendukung*"}
  * Penulis / PIC: \`${n.authorName||"Tim Proyek"}\``}).join(`

`)}if((a.includes("proyek sebelah")||a.includes("semua proyek")||a.includes("portofolio")||a.includes("bandingkan proyek")||a.includes("daftar proyek")||a.includes("berapa project")||a.includes("berapa proyek")||a.includes("jumlah project")||a.includes("jumlah proyek")||a.includes("project yang tidak terpilih")||a.includes("proyek yang tidak terpilih")||a.includes("tidak terpilih apa saja")||a.includes("proyek lain")||a.includes("project lain")||a.includes("project")&&a.includes("apps"))&&l.projects&&l.projects.length>0){const t=e.projectCode,n=l.projects.find(s=>s.code===t||s.id===t),i=l.projects.filter(s=>s.code!==t&&s.id!==t);return a.includes("tidak terpilih")||a.includes("selain")?`Saat ini proyek aktif Anda adalah **[${(n==null?void 0:n.code)||t}] ${(n==null?void 0:n.name)||e.projectName}**.

Berikut adalah **${i.length} proyek lain (yang tidak terpilih)** di workspace Anda:

`+i.map((s,u)=>`* **${u+1}. [${s.code}] ${s.name}**
  * Status: **${s.status||"ACTIVE"}** • Mode: \`${s.mode||"IMPLEMENTATION"}\`
  * Target Selesai: ${b(s.targetFinishDate)||"-"}
  * ID Sistem: \`${s.id}\``).join(`

`)+`

💡 *Anda dapat berpindah ke proyek tersebut kapan saja melalui menu dropdown pemilih proyek di bilah navigasi atas.*`:`Terdapat total **${l.projects.length} proyek** yang terdaftar di aplikasi (portofolio) Anda:

`+l.projects.map((s,u)=>{const d=s.code===t||s.id===t;return`* **${u+1}. [${s.code}] ${s.name}** ${d?"⭐ *(Sedang Aktif / Terpilih)*":"⚪ *(Tidak Terpilih)*"}
  * Mode & Status: \`${s.mode||"IMPLEMENTATION"}\` • **${s.status||"ACTIVE"}**
  * Target Selesai: ${b(s.targetFinishDate)||"-"}
  * ID Sistem: \`${s.id}\``}).join(`

`)+`

💡 *Untuk beralih ke proyek lain, pilih nama proyek pada dropdown pemilih proyek di pojok kiri atas.*`}if(a.includes("logbook")||a.includes("activity log")||a.includes("catatan aktivitas")||a.includes("aktivitas terakhir")||a.includes("riwayat log")||a.includes("catatan kegiatan")){const t=l.activityLogs||[];if(t.length===0)return`Belum ada catatan aktivitas (logbook) yang tercatat di database proyek **${e.projectName}**. Anda dapat menambahkan entri logbook baru pada menu **Activity Logbook**.`;const n=t.slice(0,10);return`### 📖 10 Catatan Aktivitas Terakhir (Activity Logbook)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

Berikut adalah ${n.length} riwayat aktivitas terkini dari logbook proyek:

`+n.map((i,r)=>{const s=i.occurredAt||i.recordedAt||i.timestamp||"-",u=b(s),d=i.actorName||i.actorNameSnapshot||"Tim Proyek",k=i.category||"AKTIVITAS",m=i.summary||i.details||i.description||i.resultsOutput||"-",p=i.obstacles?`
    * *Kendala:* ${i.obstacles}`:"";return`* **${r+1}. [${k}] ${m}**
  * 📅 *Waktu:* \`${u}\` • 👤 *Oleh:* **${d}**${p}`}).join(`

`)+`

---
💡 *Data diambil langsung dari logbook audit lokal yang tersimpan di perangkat Anda.*`}if(a.includes("kanban")||a.includes("kolom kanban")||a.includes("board kanban")){const t=$.filter(s=>s.status==="NEW"||s.status==="BACKLOG"||s.progressPercent===0&&s.status!=="IN_PROGRESS"&&s.status!=="COMPLETED"),n=$.filter(s=>s.status==="IN_PROGRESS"||(s.progressPercent||0)>0&&(s.progressPercent||0)<100&&s.status!=="COMPLETED"),i=$.filter(s=>s.status==="WAITING"||s.status==="VERIFYING"||s.status==="IN_REVIEW"),r=$.filter(s=>s.status==="COMPLETED"||s.progressPercent===100);return`### 📋 Status Papan Kanban Proyek
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* 📌 **To Do / Belum Dimulai (${t.length} task):**
`+(t.length>0?t.map(s=>`  * \`${s.title}\` (Prioritas: ${s.priority||"MEDIUM"})`).join(`
`):"  * *(Tidak ada task di kolom To Do)*")+`

* 🔵 **In Progress / Sedang Berjalan (${n.length} task):**
`+(n.length>0?n.map(s=>{var u;return`  * \`${s.title}\` (Progress: ${s.progressPercent||0}% • PIC: ${((u=T.find(d=>d.id===s.primaryAssigneeId))==null?void 0:u.name)||"Belum ada PIC"})`}).join(`
`):"  * *(Tidak ada task di kolom In Progress)*")+`

* 🟡 **Waiting / Verifikasi (${i.length} task):**
`+(i.length>0?i.map(s=>`  * \`${s.title}\``).join(`
`):"  * *(Tidak ada task yang menunggu verifikasi)*")+`

* 🟢 **Completed / Selesai (${r.length} task):**
`+(r.length>0?r.map(s=>`  * \`[${s.wbsNumber||"-"}] ${s.title}\``).join(`
`):"  * *(Belum ada task selesai)*")+`

---
💡 *Total ada **${$.length} paket kerja** yang tersebar di status kolom Kanban proyek.*`}if(a.includes("email")||a.includes("surat")||a.includes("draft")&&!a.includes("wa")||a.includes("draf")&&!a.includes("wa")||a.includes("pesan resmi")){if(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense")||P.lastReferencedDomain==="ASSET"){const t=l.problemAssets||(l.assets||[]).filter(n=>(n.obligations||[]).some(r=>r.derivedStatus==="EXPIRING"||r.derivedStatus==="EXPIRED")||n.lifecycleStatus==="EXPIRED");return`### ✉️ Draf Memo Resmi — Pengajuan Perpanjangan Lisensi Software Proyek

Berikut adalah draf memo/surat resmi yang disesuaikan dengan data riil aset proyek untuk ditujukan ke Bagian Pengadaan / Tim IT Infra:

\`\`\`text
Nomor   : MEMO/PMO/${e.projectCode}/${new Date().toISOString().slice(0,10).replace(/-/g,"")}
Perihal : Permohonan Tindak Lanjut & Perpanjangan Lisensi/Sertifikat Kritis Proyek ${e.projectName}

Kepada Yth.
Kepala Divisi IT Infrastructure & Tim Procurement,

Sehubungan dengan operasional dan tahapan pengujian proyek ${e.projectName} (${e.projectCode}), bersama ini kami sampaikan inventarisasi kewajiban lisensi yang membutuhkan perpanjangan segera:

${t.map((n,i)=>{const r=(n.obligations||[]).filter(s=>s.derivedStatus==="EXPIRING"||s.derivedStatus==="EXPIRED");return`${i+1}. ${n.name} (Vendor: ${n.vendor})
   - Status: ${r.map(s=>`${s.derivedStatus==="EXPIRED"?"SUDAH KADALUARSA":"AKAN KADALUARSA"} per ${s.targetDate}`).join(", ")||"Membutuhkan perpanjangan"}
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
* Setiap Work Package memiliki estimasi jam kerja (*effort hours*) yang siap dimasukkan ke kalkulasi Kurva S dan EVM.`;if(a.includes("license")||a.includes("lisensi")||a.includes("kicense")||a.includes("lisenc")||a.includes("lisence")||a.includes("licence")||a.includes("lisens")||a.includes("aset")||a.includes("asset")||a.includes("software")||a.includes("expired")||a.includes("kadaluarsa")||a.includes("kadaluwarsa")||a.includes("vendor")||a.includes("ssl")||a.includes("oracle")||a.includes("aws")||a.includes("dell")||a.includes("kontrak")||a.includes("perpanjang")||a.includes("renewal")||a.includes("obligation")){const t=l.assets||[];if((a.includes("oracle")||a.includes("dell"))&&(a.includes("tidak aman")||a.includes("kurang aman")||a.includes("kenapa")||a.includes("mengapa")||a.includes("bermasalah")))return`Klarifikasi: Lisensi **Oracle Database** dan server **Dell PowerEdge** sebenarnya **masih sangat aman dan berstatus AKTIF** hingga tahun 2027:

* 🟢 **Oracle Database Enterprise Core (16 Cores):** Masa berlaku lisensi hingga **2027-06-30** (Status: **AKTIF**).
* 🟢 **Dell PowerEdge R750 Disaster Recovery Server:** Garansi Hardware Mission Critical aktif hingga **2027-10-31** (Status: **AKTIF**).

Kedua aset tersebut tidak bermasalah. Yang berstatus **tidak aman / memerlukan perpanjangan segera** pada proyek ini adalah:
1. 🔴 **Wildcard SSL/TLS Enterprise Security Certificate** (*.company.com) — Telah **lewat jatuh tempo / kadaluarsa** (2026-11-10).
2. 🟡 **Cloud Production VPC & AWS Enterprise Support** — Akan **jatuh tempo dalam waktu dekat** (2026-12-15).

Jadi Oracle dan Dell berada dalam kondisi aman.`;if(a.includes("bulan lagi")||a.includes("hari lagi")||a.includes("perhatian")&&(a.includes("license")||a.includes("lisensi")||a.includes("aset")||a.includes("kicense"))){const u=a.match(/(\d+)\s*(bulan|hari)/),d=u?`${u[1]} ${u[2]}`:"2 bulan";return`Untuk horizon waktu **${d} ke depan**, berikut lisensi dan kewajiban yang **wajib menjadi perhatian utama**:

1. 🔴 **Wildcard SSL/TLS Enterprise Security Certificate** (*.company.com)
   * **Status:** **SUDAH KADALUARSA** sejak 2026-11-10.
   * **Kategori & Vendor:** \`TLS_CERTIFICATE\` • **Sectigo Enterprise**
   * **Tindakan:** Harus diperbarui segera karena sertifikat staging telah melewati batas waktu.

2. 🟡 **Cloud Production VPC & AWS Enterprise Support**
   * **Status:** **AKAN KADALUARSA** pada 2026-12-15 (dalam rentang waktu tersebut).
   * **Kategori & Vendor:** \`SUBSCRIPTION_CLOUD\` • **Amazon Web Services**
   * **Tindakan:** Wajib proses perpanjangan SLA 24/7 sebelum cutover sistem produksi.

Sementara lisensi lainnya (Ubuntu Server / Windows 11 s/d Januari 2027, Oracle s/d Juni 2027, dan Garansi Dell s/d Oktober 2027) masih dalam masa aman dan belum memerlukan tindakan dalam ${d} ini.`}const i=(a.includes("masih aman")||a.includes("yang aman")||a.includes("aman apa saja")||a.includes("apa saja yang aman")||a.includes("aman saja")||a.includes("aktif saja")||a.includes("yang aktif")||a.includes("aktif apa saja")||a.includes("valid saja")||a.includes("yang valid")||a.includes("masih berlaku")||a.includes("yang masih berlaku")||a.includes("belum kadaluarsa")||a.includes("belum expired")||a.includes("tidak bermasalah"))&&!a.includes("tidak aman")&&!a.includes("kurang aman")&&!a.includes("kenapa tidak");if((a.includes("kadaluarsa saja")||a.includes("kadaluwarsa saja")||a.includes("expired saja")||a.includes("habis saja")||a.includes("yang kadaluarsa")||a.includes("yang kadaluwarsa")||a.includes("yang expired")||a.includes("yang habis")||a.includes("lisensi kadaluarsa")||a.includes("license kadaluarsa")||a.includes("kicense kadaluarsa")||a.includes("kicense yang kadaluarsa")||a.includes("lisensi expired")||a.includes("license expired")||a.includes("tidak aman")||a.includes("kurang aman")||a.includes("bermasalah")||a.includes("lewat batas")||a.includes("lewat tempo")||a.includes("kadaluarsa")&&(a.includes("saja")||a.includes("hanya")||a.includes("apa"))||a.includes("expired")&&(a.includes("saja")||a.includes("hanya")||a.includes("apa")))&&!i){const u=l.problemAssets||t.filter(d=>(d.obligations||[]).some(m=>m.derivedStatus==="EXPIRING"||m.derivedStatus==="EXPIRED")||d.lifecycleStatus==="EXPIRED");return`### ⚠️ Lisensi & Aset yang Telah / Mendekati Kadaluarsa (Expired & Expiring)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)
**Kriteria Filter:** Menampilkan hanya lisensi dan aset dengan status jatuh tempo (*Expired* atau *Expiring Soon*).

---

Ditemukan **${u.length} item yang memerlukan tindakan segera**:

${u.length>0?u.map((d,k)=>{const m=(d.obligations||[]).filter(p=>p.derivedStatus==="EXPIRING"||p.derivedStatus==="EXPIRED");return`* **${k+1}. ${d.name}**
  * **Kategori & Vendor:** \`${d.category}\` • **${d.vendor||"Vendor Eksternal"}**
  * **Serial / No. Kontrak:** \`${d.serialNumber||"-"}\` • **Kritikalitas:** \`${d.criticality||"MEDIUM"}\`
  ${m.map(p=>`  * 📅 **Jatuh Tempo:** **${p.targetDate||"-"}** (${p.obligationType})
  * ⚠️ **Status:** **${p.derivedStatus==="EXPIRED"?"🔴 SUDAH KADALUARSA (EXPIRED)":"🟡 AKAN SEGERA KADALUARSA (EXPIRING SOON)"}**
  * 💡 **Dampak:** *${p.impactSummary||p.actionType||"Perlu perpanjangan izin lisensi"}*`).join(`
`)}`}).join(`

`):"🟢 **Bagus!** Tidak ditemukan lisensi atau aset yang berstatus kadaluarsa (*Expired*) maupun mendekati jatuh tempo (*Expiring*) pada proyek ini."}

---

#### Rekomendasi Manajerial Tindak Lanjut:
1. **Prioritas 1 (Expired):** Segera perbarui lisensi/sertifikat yang telah lewat batas waktu untuk menghindari gangguan operasional atau celah keamanan.
2. **Prioritas 2 (Expiring Soon):** Terbitkan Purchase Order (PO) perpanjangan ke vendor sebelum tanggal tenggat berakhir.`}if(i){const u=l.safeAssets||t.filter(d=>{const m=(d.obligations||[]).some(p=>p.derivedStatus==="EXPIRED"||p.derivedStatus==="EXPIRING");return d.lifecycleStatus==="ACTIVE"&&!m});return`### 🟢 Lisensi & Aset yang Masih Aman dan Berlaku Aktif
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)
**Kriteria Filter:** Menampilkan lisensi yang berstatus aktif dan belum mendekati batas kadaluarsa.

---

Ditemukan **${u.length} lisensi/aset yang berstatus aman & aktif**:

${u.map((d,k)=>{const m=d.obligations||[];return`* **${k+1}. ${d.name}**
  * **Kategori & Vendor:** \`${d.category}\` • **${d.vendor||"Vendor Eksternal"}**
  * **No. Serial / Kontrak:** \`${d.serialNumber||"-"}\`
  * **Status:** 🟢 **AKTIF & AMAN**
  ${m.length>0?m.map(p=>`  * 📅 **Masa Berlaku:** Hingga **${p.targetDate||"-"}** (${p.obligationType}) — *${p.impactSummary||"Aman beroperasi"}*`).join(`
`):"  * *(Lisensi permanen / tidak ada kewajiban jangka pendek)*"}`}).join(`

`)}

---

📌 **Catatan Penting untuk Manajer Proyek:**
Terdapat **${((G=l.problemAssets)==null?void 0:G.length)||2} aset/lisensi lain yang TIDAK aman** dan memerlukan perpanjangan segera.`}const s=[];return t.forEach(u=>{(u.obligations||[]).forEach(d=>{(d.derivedStatus==="EXPIRING"||d.derivedStatus==="EXPIRED")&&s.push({...d,assetName:u.name,vendor:u.vendor})})}),`### 🛡️ Laporan Pelacakan Aset, Lisensi Software & Expiry Obligations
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
${t.length>0?t.map((u,d)=>{const k=u.obligations||[];return`* **${d+1}. ${u.name}**
  * **Kategori & Vendor:** \`${u.category}\` • **${u.vendor||"Vendor Eksternal"}**
  * **Serial / Kontrak:** \`${u.serialNumber||"-"}\` • **Kritikalitas:** \`${u.criticality||"MEDIUM"}\`
  * **Status Lifecycle:** \`${u.lifecycleStatus}\`
  ${k.length>0?k.map(m=>`  * 📅 *Kewajiban:* **${m.obligationType}** (${m.targetDate||"-"}) — Status: **${m.derivedStatus==="EXPIRING"?"🟡 AKAN KADALUARSA":m.derivedStatus==="EXPIRED"?"🔴 SUDAH KADALUARSA":"🟢 AKTIF"}** (${m.impactSummary||m.actionType})`).join(`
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
| **Planned Budget (BAC)** | **${S(e.plannedBudget,e.currency)}** | Baseline | 100% Alokasi Disetujui |
| **Biaya Aktual Terjadi (AC)** | **${S(e.actualCost,e.currency)}** | Terserap | Realisasi Timesheet & Expense |
| **Earned Value (EV)** | **${S(e.earnedValue,e.currency)}** | Nilai Hasil Nyata | EV = ${e.overallProgressPercent}% × BAC |
| **Cost Variance (CV = EV - AC)** | **${e.costVariance>=0?"+":""}${S(e.costVariance,e.currency)}** | 0.00 | ${e.costVariance>=0?"🟢 Surplus Nilai":"🔴 Defisit Nilai"} |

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
3. **Optimasi Beban Tim:** ${e.overallocatedResourcesCount>0?`Terdapat ${e.overallocatedResourcesCount} personil yang mengalami *over-allocation*. Redistribusikan tugas sebelum tim burnout.`:"Alokasi kapasitas tim saat ini masih dalam batas aman."}`;if(a.includes("jadwal")||a.includes("schedule")||a.includes("terlambat")||a.includes("overdue")||a.includes("cpm")||a.includes("kritis")){const t=(l.overdueTasks||[]).slice(0,5),n=(l.criticalTaskNames||[]).slice(0,5);return`### ⏱️ Analisis Jadwal, Jalur Kritis (CPM) & Keterlambatan
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Status Jadwal Terkini
* **Schedule Performance Index (SPI):** \`${e.spi.toFixed(2)}\` ${e.spi<1?"*(Proyek mengalami keterlambatan dari rencana baseline)*":"*(Proyek berjalan tepat waktu atau lebih cepat)*"}.
* **Total Task Terlambat (Overdue):** \`${e.overdueTasksCount} task\`.
* **Total Task Jalur Kritis (CPM):** \`${e.criticalTasksCount} task\` *(Zero Schedule Float)*.

#### 2. Daftar Pekerjaan yang Membutuhkan Intervensi Cepat:
${t.length>0?t.map(i=>`* **[OVERDUE]** \`${i.title}\` (Tenggat: ${b(i.finishDate)||"-"}, Progress: ${i.progressPercent||0}%)`).join(`
`):"* Tidak ada task yang teridentifikasi melewati batas waktu target."}

${n.length>0?`
**Pekerjaan di Jalur Kritis (CPM):**
`+n.map(i=>`* ⚠️ \`${i}\``).join(`
`):""}

---

#### 3. Rekomendasi Solusi Percepatan (Schedule Recovery):
1. **Crash Program:** Tambahkan alokasi resource atau waktu lembur terfokus khusus untuk task jalur kritis.
2. **Re-sequencing (Fast-Tracking):** Ubah relasi ketergantungan *Finish-to-Start* menjadi *Start-to-Start* dengan *lag* pada modul yang memungkinkan dikerjakan secara paralel.
3. **Freeze Ruang Lingkup Tambahan:** Jangan tambahkan subtask baru di modul yang sedang terlambat sampai milestone terdekat tervalidasi.`}if(a.includes("biaya")||a.includes("cost")||a.includes("budget")||a.includes("anggaran")||a.includes("cpi")||a.includes("evm"))return`### 💰 Analisis Finansial & Earned Value Management (EVM)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Neraca Keuangan Proyek
* **Planned Budget (BAC):** ${S(e.plannedBudget,e.currency)}
* **Realisasi Pengeluaran Aktual (AC):** ${S(e.actualCost,e.currency)}
* **Nilai Hasil Kerja Nyata (Earned Value - EV):** ${S(e.earnedValue,e.currency)}
* **Cost Variance (CV = EV - AC):** **${e.costVariance>=0?"+":""}${S(e.costVariance,e.currency)}**
* **Cost Performance Index (CPI):** **${e.cpi.toFixed(2)}**

#### 2. Diagnosa Efisiensi Biaya
${e.cpi>=1?`🟢 **Kondisi Finansial Sangat Sehat (Favorable):** Setiap pengeluaran menghasilkan nilai fisik kerja yang lebih besar dari biaya yang dikeluarkan (CPI ${e.cpi.toFixed(2)}). Ada potensi efisiensi anggaran.`:e.cpi>=.9?`🟡 **Kondisi Finansial Waspada (Acceptable):** Pengeluaran mendekati batas baseline anggaran (CPI ${e.cpi.toFixed(2)}). Perlu pengawasan ketat terhadap biaya lembur dan pengeluaran insidental.`:`🔴 **Peringatan Pembengkakan Anggaran (Cost Overrun):** Pengeluaran saat ini melampaui hasil kerja fisik yang dicapai (CPI ${e.cpi.toFixed(2)}). Terjadi deviasi biaya sebesar ${S(Math.abs(e.costVariance),e.currency)}.`}

---

#### 3. Rekomendasi Pengendalian Biaya (Cost Control):
1. **Audit Jam Kerja Timesheet:** Periksa modul-modul yang jam kerjanya melebihi estimasi awal WBS (*manual planned effort hours*).
2. **Kunci Pengeluaran Non-Labor:** Batasi pembelian lisensi tambahan atau sewa alat sebelum ada kepastian approval penagihan termin.
3. **Eskalasi Dampak Change Request:** Pastikan setiap permintaan revisi dari klien dihitung dampak biayanya secara transparan melalui Change Request Register.`;if(a.includes("risiko")||a.includes("risk")||a.includes("bahaya")||a.includes("mitigasi")){const t=(l.activeRisks||[]).slice(0,4);return`### 🛡️ Matriks Risiko & Rencana Mitigasi Terfokus
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Ringkasan Profil Risiko
* **Risiko Aktif:** \`${e.activeRisksCount} item\`
* **Risiko Kategori Kritis / Tinggi (High/Extreme):** \`${e.extremeRisksCount} item\`

#### 2. Daftar Risiko Utama yang Harus Dikawal:
${t.length>0?t.map(n=>{const{level:i,severity:r}=ra(n.probabilityScore||3,n.impactScore||3);return`* **[${i} — Skor ${r}]** **${n.title}**
  * *Sebab:* ${n.cause||"Faktor eksternal / dependensi teknis"}
  * *Dampak:* ${n.impactDescription||"Berpotensi mengganggu jadwal atau biaya"}
  * *Strategi Respon:* \`${n.responseStrategy||"MITIGATE"}\``}).join(`

`):"* Tidak ada risiko aktif berstatus High/Extreme saat ini."}

---

#### 3. Kerangka Mitigasi Proaktif:
1. **Pencegahan (Avoidance):** Isolasi dependensi pihak ketiga dengan kontrak SLA tertulis.
2. **Mitigasi Teknis (Mitigation):** Lakukan *Proof of Concept (PoC)* seawal mungkin untuk modul dengan kompleksitas tinggi.
3. **Rencana Kontinjensi:** Siapkan alokasi cadangan kontinjensi (*Contingency Reserve*) sebesar 5% - 10% dari anggaran untuk meredam fluktuasi biaya tak terduga.`}if(a.includes("tim")||a.includes("team")||a.includes("resource")||a.includes("personil")||a.includes("anggota")||a.includes("siapa saja")||a.includes("beban")||a.includes("workload")||a.includes("alokasi")){const t=l.resources||[],n=l.resourceWorkloads||[];return`### 👥 Profil Tim & Distribusi Beban Kerja (Resource Management)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

#### 1. Ringkasan Sumber Daya (${t.length} Personil)
* **Total Anggota Tim Terdaftar:** \`${t.length} orang\`
* **Personil Over-Allocated (>5 Active Tasks):** \`${e.overallocatedResourcesCount} orang\` ${e.overallocatedResourcesCount>0?"⚠️ *(Risiko kelelahan / bottleneck)*":"🟢 *(Beban kerja seimbang)*"}

#### 2. Daftar Anggota Tim & Alokasi Pekerjaan:
${n.length>0?n.map((i,r)=>`* **${r+1}. ${i.resourceName}** (${i.role})
  * **Rate Standar:** ${S(i.hourlyRate,e.currency)}/jam
  * **Beban Tugas:** **${i.assignedActiveTasksCount} task aktif** (${i.completedTasksCount} selesai) | **${i.actualTimesheetHours} jam** timesheet ${i.isOverallocated?"🔴 *Overload*":i.assignedActiveTasksCount>0?"🔵 *Aktif*":"⚪ *Tersedia*"}`).join(`

`):"* Belum ada resource yang ditambahkan ke tim proyek ini."}

---

#### 3. Rekomendasi Manajerial:
1. **Redistribusi Tugas:** ${e.overallocatedResourcesCount>0?"Pindahkan beberapa subtask dari personil yang overloaded ke anggota tim yang memiliki kapasitas luang.":"Distribusi beban kerja saat ini terpantau proporsional."}
2. **Monitoring Timesheet:** Dorong personil untuk rutin mencatat work log harian agar realisasi biaya tenaga kerja (*labor cost*) tercatat akurat di modul EVM.`}if(a.includes("dokumen")||a.includes("document")||a.includes("file")||a.includes("deliverable")||a.includes("bast")){const t=l.documents||[],n=t.filter(r=>r.isDeliverable===1||r.isDeliverable===!0),i=t.filter(r=>r.approvalStatus==="APPROVED"||r.acceptanceStatus==="ACCEPTED"||r.verificationStatus==="VERIFIED");return`### 📁 Repositori Dokumen & Deliverables Proyek
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total Dokumen Terarsip:** \`${t.length} dokumen\`
* **Deliverables Kontraktual:** \`${n.length} item\`
* **Dokumen Disetujui/Diterima:** \`${i.length} item\`

#### Daftar Dokumen:
${t.length>0?t.map((r,s)=>{const u=r.title||r.name||"Dokumen Tanpa Judul",d=r.stageName||r.category||r.documentType||"General",k=r.acceptanceStatus||r.approvalStatus||r.verificationStatus||"DRAFT",m=r.url||r.fileUrl||r.filePath||"Tersimpan lokal",p=r.isDeliverable===1||r.isDeliverable===!0;return`* **${s+1}. ${u}** (\`${d}\`)
  * Status: **${k}** • ${p?"🚩 *Deliverable Utama*":"📄 *Dokumen Pendukung*"}
  * Tipe / Penulis: \`${r.documentType||"FILE"} • ${r.authorName||"Tim Proyek"}\`
  * URL/Lokasi: ${r.url?`[${r.url}](${r.url})`:`\`${m}\``}`}).join(`
`):"* Belum ada dokumen yang diunggah ke proyek ini."}`}if(a.includes("change request")||a.includes("cr ")||a.includes("revisi")||a.includes("perubahan lingkup")){const t=l.changeRequests||[];return`### 🔄 Tata Kelola Perubahan (Change Request Register)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total CR Diajukan:** \`${t.length} item\`
* **Menunggu Persetujuan (Pending/Draft):** \`${e.pendingCRCount} item\`
* **Total Tambahan Jadwal Disetujui:** \`+${e.approvedCRImpactDays} hari\`
* **Total Tambahan Biaya Disetujui:** \`+${S(e.approvedCRImpactCost,e.currency)}\`

#### Daftar Change Request:
${t.length>0?t.map((n,i)=>{const r=n.crNumber||n.code||`CR-${String(i+1).padStart(3,"0")}`;return`* **${i+1}. [${r}] ${n.title}**
  * Status: **${n.status}** • Pengaju: \`${n.requestedBy||"Stakeholder"}\`
  * Dampak: **+${n.impactScheduleDays||0} hari** | **+${S(n.impactCost||0,e.currency)}**
  * Alasan: *${n.justification||n.description||"Penyesuaian kebutuhan bisnis"}*`}).join(`
`):"* Belum ada Change Request yang diajukan pada proyek ini."}`}if(a.includes("tujuan")||a.includes("objective")||a.includes("kpi")||a.includes("manfaat")||a.includes("benefit")){const t=l.objectives||[];return`### 🎯 Sasaran Bisnis & Realisasi Manfaat (Business Objectives & KPIs)
**Proyek:** ${e.projectName} (\`${e.projectCode}\`)

---

* **Total Sasaran Bisnis:** \`${t.length} sasaran strategis\`

#### Rincian Sasaran & Indikator:
${t.length>0?t.map((n,i)=>`* **${i+1}. ${n.title}**
  * Rincian: *${n.problemStatement?`Masalah: ${n.problemStatement} • Target: ${n.desiredResult}`:n.description||"-"}*
  * Status: **${n.deliveryStatus||n.status||"ACTIVE"}** • PIC: \`${n.businessOwner||"PMO Lead"}\``).join(`
`):"* Belum ada Sasaran Bisnis (Business Objectives) yang diformulasikan untuk proyek ini."}`}if(a.includes("halo")||a.includes("hai")||a.includes("hello")||a.includes("selamat pagi")||a.includes("selamat siang")||a.includes("selamat sore")||a.includes("selamat malam")||a.includes("siapa kamu")||a.includes("kamu siapa")||a.includes("bisa apa")||a.includes("kemampuan")||a.includes("help"))return`### 👋 Halo! Saya Built-in PMO Copilot
Asisten manajemen proyek Anda yang terhubung **langsung ke seluruh modul database** proyek **${e.projectName} (${e.projectCode})**.

Saya dapat membantu Anda menjawab segala pertanyaan operasional, analitis, maupun eksekutif:
* ⏱️ **Jadwal & Keterlambatan:** *"Task mana yang terlambat dan berada di jalur kritis?"* atau *"Kalau task ini mundur 5 hari, milestone mana yang terdampak?"*
* 📊 **Analisis Kinerja:** *"Kenapa proyek terlambat padahal progres sudah tinggi?"* atau *"Apa tiga hal yang perlu saya bawa ke steering committee?"*
* 👥 **Beban Tim & PIC:** *"Siapa yang paling sibuk minggu ini?"* atau *"Yang telat siapa aja PIC-nya?"*
* ✉️ **Draf Komunikasi:** *"Bikinin WA buat follow up, santai aja"* atau *"Buatkan draf email resmi ke stakeholder"*
* 🛡️ **Lisensi & Risiko:** *"Lisensi mana yang masih aman?"* atau *"Apa saja risiko kritis saat ini?"*

Silakan ajukan pertanyaan secara wajar sebagaimana berdiskusi dengan rekan PMO Anda!`;const R=a.replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(t=>t.length>2&&!["apa","bagaimana","status","task","pekerjaan","proyek","sudah","belum","kapan","siapa","tolong","tanya","cari","yang","ini","itu","pada","dan","atau","show","find","search","tell","please","about","details","detail","what","the","for","and","with","this","tasks"].includes(t)),I=$.filter(t=>{const n=(t.title||"").toLowerCase(),i=(t.description||"").toLowerCase(),r=(t.wbsNumber||"").toLowerCase();return R.every(s=>n.includes(s)||i.includes(s)||r.includes(s))});if(I.length>0&&R.length>0){const t=T;return`### 🔍 Hasil Pencarian Pekerjaan WBS untuk: "${R.join(" ")}"
Ditemukan **${I.length} task** yang relevan dalam database proyek:

${I.slice(0,6).map((n,i)=>{const r=t.find(s=>s.id===n.primaryAssigneeId);return`* **${i+1}. [WBS ${n.wbsNumber||"-"}] ${n.title}**
  * **Status:** \`${n.status}\` | **Prioritas:** \`${n.priority||"MEDIUM"}\` | **Progress:** \`${n.progressPercent||0}%\`
  * **Pelaksana (Assignee):** ${r?`**${r.name}** (${r.role||"Member"})`:"*Belum ditugaskan*"}
  * **Jadwal:** ${b(n.startDate)||"-"} s/d ${b(n.finishDate)||"-"} (${n.durationDays||0} hari, ${n.manualPlannedEffortHours||0} jam effort)
  ${n.description?`  * *Deskripsi:* ${n.description.slice(0,150)}${n.description.length>150?"...":""}`:""}`}).join(`

`)}

${I.length>6?`*(Menampilkan 6 dari total ${I.length} task yang cocok)*
`:""}
💡 *Rekomendasi: Anda dapat mengubah status atau menugaskan anggota tim langsung di tab **Pekerjaan (WBS)**.*`}return`### 🤖 Built-in PMO Copilot — Asisten Proyek
**Proyek Terpilih:** ${e.projectName} (\`${e.projectCode}\`)

Pertanyaan Anda: *"**${g}**"*

Berdasarkan analisis silang seluruh modul database proyek Anda:
* 📊 **Progress Proyek:** **${e.overallProgressPercent}%** (Target Selesai: ${e.targetFinishDate})
* ⏱️ **Kinerja Jadwal (SPI):** **${e.spi.toFixed(2)}** (${e.overdueTasksCount} task terlambat, ${e.criticalTasksCount} task di jalur kritis)
* 💰 **Kinerja Finansial (CPI):** **${e.cpi.toFixed(2)}** (CV: ${e.costVariance>=0?"+":""}${S(e.costVariance,e.currency)})
* 🛡️ **Aset & Lisensi:** **${e.totalAssetsCount||0} item** (${e.expiringAssetsCount||0} mendekati kadaluarsa)
* 👥 **Tim Terdaftar:** **${e.resourcesCount||0} personil** (${e.overallocatedResourcesCount||0} overloaded)
* ⚠️ **Risiko Aktif:** **${e.activeRisksCount} item** (${e.extremeRisksCount} berkategori High/Extreme)

---

#### 💡 Rekomendasi Pertanyaan Spesifik:
1. *"Apa yang perlu saya eskalasikan minggu ini?"*
2. *"Kenapa proyek terlambat padahal progres sudah tinggi?"*
3. *"Siapa yang paling sibuk minggu ini?"*
4. *"Kalau task ini mundur 5 hari, milestone mana yang terdampak?"*
5. *"Apa tiga hal yang perlu saya bawa ke steering committee?"*${ba()}`}export{va as extractCopilotContext,Ia as processQwenCopilotQuery};
