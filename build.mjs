import {readFileSync, writeFileSync} from 'node:fs';

const here = new URL('.', import.meta.url);
const json = name => JSON.parse(readFileSync(new URL('data/' + name + '.json', here), 'utf8').replace(/^\uFEFF/, ''));
const maps = json('curriculum');
const lessons = json('lessons');
const rules = json('flight-rules');
const gear = json('equipment');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link = (label, href, cls='') => '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(href) + '">' + esc(label) + '</a>';
const button = (label, href, secondary=false) => link(label,href,'button'+(secondary?' secondary':''));
const list = (items, cls='') => '<ul'+(cls?' class="'+cls+'"':'')+'>'+items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>';
const money = n => '$' + n.toLocaleString('en-US',{maximumFractionDigits:2});
const range = (low,high) => money(low)+(high===low?'':'–'+money(high));
const totals = idx => gear.items.reduce(([lo,hi],r)=>[lo+r[idx]*r[4],hi+r[idx]*r[5]],[0,0]);
const pilot = range(...totals(2));
const full = range(...totals(3));
const photoUrl = 'https://www.pexels.com/photo/aerial-view-of-river-in-between-green-trees-8678359/';
const official = {
  mission:'https://www.svsd.net/our-district/about-seneca-valley/about-seneca-valley',
  lead:'https://www.svsd.net/academics/lead/overview',
  plan:'https://www.svsd.net/academics/future-ready-comprehensive-plan',
  pathway:'https://www.svsd.net/academics/program-of-studies/grades-9-12',
  projects:'https://shs.svsd.net/programs/graduation-project/industry-engineering-and-technology-pathway',
  studies:'https://www.svsd.net/academics/program-of-studies/grades-9-12',
  media:'https://www.svsd.net/departments/communications/media-consent',
  constru:'https://www.svsd.net/ihs-construction-pac/overview',
  voTech:'https://www.svsd.net/academics/program-of-studies/grades-7-8/more/butler-county-area-vocational-technical-school',
  steels:'https://www.pa.gov/content/dam/copapwp-pagov/en/education/documents/instruction/assessment-and-accountability/pssa/assessment-anchors/k-12%20steels%20standards_2023.pdf'
};
const nav = [['Overview','./'],['Presentation','presentation.html'],['Semester','semester.html'],['Full year','year.html'],['Sample lessons','lessons.html'],['Handouts','handouts.html'],['Flight safety','flight.html'],['Budget','equipment.html']];
function page(title,file,body,desc='Grades 9–12 curriculum proposal for Seneca Valley.'){
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+esc(desc)+'"><meta name="theme-color" content="#13161d"><title>'+esc(title)+' | Drone Flight Lab</title><link rel="stylesheet" href="assets/site.css">'+(file==='presentation.html'?'<link rel="stylesheet" href="assets/presentation.css">':'')+'</head><body>'+
    '<a class="skip" href="#main">Skip to content</a><header class="header"><div class="shell header-inner"><a class="brand" href="./"><span class="brand-mark" aria-hidden="true">⨁</span> Drone Flight Lab</a><nav class="nav" aria-label="Main">'+nav.map(([label,href])=>'<a href="'+href+'"'+((file==='index.html'&&href==='./')||href===file?' aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav></div></header>'+
    '<main id="main">'+body+'</main><footer class="footer '+(file==='index.html'?'overview-footer':'')+'"><div class="shell"><span>Kenneth Macek · <a href="mailto:macekkw@svsd.net">macekkw@svsd.net</a> · Proposed Seneca Valley elective · 2026–2027</span><span>'+link('Meeting brief','brief.html')+' · '+link('References','references.html')+'</span></div></footer></body></html>\n';
  writeFileSync(new URL(file, here), html);
}
const top = (label,title,sub) => '<header class="subhead"><p class="eyebrow">'+esc(label)+'</p><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></header>';
const section = (label,title,body,id='')=>'<section class="section"'+(id?' id="'+id+'"':'')+'><p class="eyebrow">'+esc(label)+'</p><h2>'+esc(title)+'</h2>'+body+'</section>';
const wrapped = (body,cls='')=>'<div class="shell '+cls+'">'+body+'</div>';
const card=(tag,title,body)=>'<article class="card"><p class="eyebrow">'+tag+'</p><h3>'+title+'</h3>'+body+'</article>';
const grid=(content,cls='')=>'<div class="grid '+cls+'">'+content+'</div>';
const P=s=>'<p>'+s+'</p>';
const callout=s=>'<div class="callout">'+P(s)+'</div>';
const links=pairs=>'<p class="link-row">'+pairs.map(([name,url])=>link(name,url)).join(' ')+'</p>';
const table=(cols,rows,cls='')=>'<div class="table-wrap" tabindex="0" role="region" aria-label="'+esc(cols.join(', '))+'"><table class="'+cls+'"><thead><tr>'+cols.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
const tr=(cells)=>'<tr>'+cells.map((c,i)=>i===0?'<th scope="row">'+c+'</th>':'<td>'+c+'</td>').join('')+'</tr>';
const catalog = 'Students learn how small unmanned aircraft work through flight simulation, supervised hands-on flight, electronics, mechanical assembly, repair and aerial photography. Crews build and test a guarded microdrone and plan a camera mission. Students document decisions, demonstrate individual safety and technical skills, and present a portfolio that connects technical work to a career pathway.';
const evidence = [
  ['Safety and decision-making','25%','Preflight, go/no-go case, clear abort and handoff. Every critical item is required to advance to live controls.'],
  ['Flight and crew skills','20%','A controlled takeoff, hover, turn and landing or an approved accessible performance option. Record individual skills and crew communications.'],
  ['Engineering and electronics','30%','Individual system diagram plus team assembly, fault isolation, test record and revision.'],
  ['Photography and capstone','25%','Approved shot plan, three captioned images or teacher-provided backup frames, privacy review, one documented revision and an individual explanation.']
];
const outcomes = ['Identify how the battery, motors, controller, radio and sensors work together.','Use checklists, weather and airspace information to make and communicate a flight decision.','Demonstrate flight control and complete each crew role with clear communication.','Assemble or rebuild a guarded microdrone, diagnose a fault and document a repeatable test.','Plan, capture or select, edit and defend an aerial photo story with a privacy review.','Connect one project artifact to a career and identify an appropriate next step.'];
const mission = section('District alignment','Why this belongs at Seneca Valley',
  P('Seneca Valley’s mission calls for a safe, nurturing environment, academic challenge, digital citizenship, innovation and global awareness in partnership with families and the community. In my class, that starts with a simple expectation. A student who sees a problem can stop a flight, and the whole crew listens. ' + link('District mission statement',official.mission))+
  grid(
    card('Safe and challenging','Flight privileges follow demonstrated skill',P('Every learner rehearses a stop, earns a safety signoff and collects engineering evidence. Rotating roles and documented accommodations give students different ways to contribute.'))+
    card('Digital citizenship','Privacy is part of the assignment',P('Students explain what they chose to exclude from a shot, protect school media and review exports before any approved sharing. Compare two jurisdictions’ drone norms as a full-year research extension.'))+
    card('Innovation and community','Make the project useful',P('Offer a district-approved photo story of an outdoor learning feature. Students can invite family or a vetted community expert to an indoor portfolio showcase if approved.'))+
    card('Career readiness','Use the same habits in class and at work',P('Students conduct a crew briefing, write a fault report and defend a design choice. These tasks give concrete evidence of the collaboration, critical thinking and accountability emphasized by LEAD.')))+
  '<h3 style="margin-top:1.5rem">Where students can take it</h3>'+
  table(['Seneca Valley pathway','Course evidence','Career example'],[
    tr(['Industry and Engineering Technology','Guarded microdrone build, parts diagram and fault log','Electronics technician, engineering technician, construction documentation']),
    tr(['Arts, Communication, and Media','Storyboard, three edited aerial photos and critique','Photographer, video producer, broadcast technician']),
    tr(['Business, Management, and Information Technology','Flight inventory, data workflow and year-course coding lab','GIS technician, software or IT support']),
    tr(['Education, Public Safety, and Law','Simulated site-safety brief and coordination plan','Emergency management or parks staff'])
  ])+
  P('I’d place the course in Applied Engineering and Technology. A student interested in going further could take the portfolio to counseling to discuss the Engineering Certification Program or Butler County Area Vocational-Technical School. Graduation-project credit, ECP recognition and outside credentials have separate approval requirements.')+
  callout('<strong>PA STEELS, FAA TRUST &amp; Act 158 Career Readiness:</strong> Directly aligned to Pennsylvania STEELS Technology &amp; Engineering standards (<code>3.5.9–12.L, N, O, W, X, AA</code>). I hold an <strong>FAA TRUST Certificate</strong>, which covers K–12 educational instruction under federal law (<code>49 U.S.C. §44809</code> &amp; FAA AC 91-57D) for both indoor flight labs and supervised outdoor school-campus missions with zero district licensing cost. Every student also earns their own free <strong>FAA TRUST</strong> safety certificate in class and leaves with documented safety signoffs, bench fault logs, and a defended capstone portfolio supporting Future Ready PA / Act 158 career artifacts. '+link('Pennsylvania K–12 STEELS standards',official.steels))+
  links([['Grade 9–12 program of studies & pathways',official.studies],['Engineering project pathway',official.projects],['LEAD',official.lead],['Future Ready plan',official.plan],['Vo-Tech information',official.voTech]])+
  callout('<strong>Local scheduling consideration:</strong> The district is publishing active updates about secondary-campus construction and changing campus access. Select and walk the outdoor site with Buildings and Grounds before the term, and recheck access before each mission. Keep an enclosed indoor option on the schedule. '+link('District construction updates',official.constru)), 'sv-fit');

page('Curriculum proposal','index.html',
  '<section class="hero"><div class="shell hero-inner"><div class="intro"><p class="eyebrow">Kenneth Macek · High school proposal · Grades 9–12</p><h1>Drone<br> Flight <span>Lab</span></h1><p class="lede">I want my students to be able to explain how their drone works, fix a problem with their crew, and bring back three photos that tell a story.</p><div class="button-row">'+button('Start meeting presentation','presentation.html')+button('Compare course options','#course-options',true)+'</div></div><figure class="hero-media"><img src="assets/sv-stadium-aerial.webp" width="1800" height="1350" alt="Overhead aerial drone photograph of Seneca Valley Stadium and track captured by Kenneth Macek"><figcaption>Seneca Valley Stadium · Captured by Kenneth Macek</figcaption></figure></div></section>'+
  '<div class="stats"><div class="shell">'+[['9–12','Open to new learners'],['18 or 36 weeks','Two course options'],['Six student crews','24-seat planning model'],['One capstone','Build, fly and tell a story']].map(([x,y])=>'<div class="stat"><strong>'+x+'</strong><span>'+y+'</span></div>').join('')+'</div></div>'+
  wrapped(section('Course design','Why I’d start with a semester',
    P('Before teaching grades 5–6 CIRC, I taught high school programming, animation, and 3D design. Both rooms showed me how much changes when every student has a real job and the team has a problem worth solving. I want to bring that back into high school. One student might notice a loose connection. Another might ask how the crew will know the repair worked. I want both of them to be able to explain the answer.')+grid(card('Recommended first offering','Semester · 18 weeks',P('A complete introductory elective. Students earn flight privileges, build a guarded microdrone and finish a three-image photo story.')+button('View semester outline','semester.html'))+
    card('Expanded offering','Full year · 36 weeks',P('The same foundation with more flight practice, deeper electronics, engineering iteration, crew leadership, programming and an expanded capstone.')+button('View full-year outline','year.html')))+
    P('<strong>Proposed placement &amp; math elective credit:</strong> Grades 9–12, no prerequisite, one assumed 45–50 minute period per day (half-credit semester or one-credit year). During COVID, PDE and Seneca Valley granted approval so students enrolled in a programming-integrated course I teach are eligible for a math elective credit, helping more students meet graduation requirements. I’d work with curriculum and counseling to carry that eligibility forward here alongside scheduling.'),'course-options')+
  section('Class materials','Inside the flight lab',
    grid(card('01 · Teach','Three complete sample lessons',P('A go/no-go drill, a drone build and repair lab, and a three-day aerial photo mission. Each comes with objectives, timing, access supports and a teacher key.')+link('Open the sample lessons','lessons.html'))+
    card('02 · Print','Classroom and field handouts',P('Flight cards, a bench log, a shot planner, an individual skills checklist, and a grading rubric.')+link('Open the handouts','handouts.html'))+
    card('03 · Operate','Flight safety and launch plan',P('A practical division between guarded indoor trainers and a teacher-supervised outdoor camera fleet.')+link('Review flight safety','flight.html'))+
    card('04 · Equip','Recommended fleet and budget',P('Start with the '+pilot+' pilot, then expand to '+full+' for a complete lab. The budget page shows what is included and what still needs a quote.')+link('See the price list','equipment.html'))))+
  mission+
  section('Teaching bridge','What connects it to Residential Electronics?',
    P('Students use a low-voltage doorbell or LED trainer to practice reading a wiring diagram, checking continuity with power isolated and documenting a single change. Then they follow the same sequence to find a fault in a drone harness. Classroom drone work uses only the manufacturer’s battery and electrical procedures.')+
    P('<strong>Evidence to show:</strong> Put the doorbell schematic beside a drone power and signal diagram. Ask the student to identify a source, conductor, control and load, then explain how an intermittently seated connector would change the test plan.'))));

function schedule(rows, word){
  const groups = Map.groupBy(rows, r=>r[0]);
  let count=0;
  return Array.from(groups,([unit,entries])=>'<section class="unit"><h2>'+esc(unit)+'</h2>'+
    table([word,'Lesson focus','What students do','Evidence'],entries.map(([,title,act,proof])=>tr([word+' '+(++count),esc(title),esc(act),esc(proof)])),'schedule')+'</section>').join('');
}
function openingWeek(){
  return table(['Day','Lesson focus','What students do','Evidence'],maps.launch.map(([day,t,a,e])=>tr([esc(day),esc(t),esc(a),esc(e)])),'schedule');
}
const standards=[
  ['3.5.9–12.L','Interpret rules and policies','Compare an approved and a no-go flight plan using regulations and site procedure.'],
  ['3.5.9–12.N / O','Design and diagnose','Build, isolate a fault, repair it and document the test.'],
  ['3.5.9–12.W / X','Evaluate designs and trade-offs','Compare battery endurance, guard durability or framing results using agreed criteria.'],
  ['3.5.9–12.AA','Use tools safely','Demonstrate de-energized assembly and log a teacher-approved bench check.']
];
for(const [kind,file,rows] of [['Semester','semester.html',maps.semester],['Full year','year.html',maps.year]]){
  const year=kind==='Full year';
  page(kind+' course',file,wrapped(top('Course outline · Grades 9–12',kind+' curriculum',year?'I’d use the second semester for the work students need time to repeat: test a design, change some code, or reshoot a photo after a critique.':'I’d give students 18 weeks to go from their first safety call to a working trainer they can explain and a photo story they can defend.')+
    links([['First five days','#first-week'],['Weekly pacing','#weekly-map'],['Assessment and standards','#assessment'],['Sample lessons','lessons.html'],['Student handouts','handouts.html']])+
    section('Proposed catalog entry','Drone Engineering & Aerial Photography',P(catalog)+P('<strong>Prerequisites:</strong> None. <strong>Proposed credit:</strong> '+(year?'1.0':'0.5')+' elective (eligible for math elective credit review under the PDE and Seneca Valley COVID-era approval for programming-integrated courses I teach, helping students meet graduation requirements). <strong>Planning estimate:</strong> '+(year?'180':'90')+' class meetings before calendar adjustments.')+
      P(year?'Use the additional time for measured design iterations, programming and repeatable camera missions. The year capstone includes a client-style brief, presentation and portfolio defense.':'Keep the schedule to one build and repair cycle and one camera mission. Use approval windows and weather backup days without skipping flight safety signoffs.')+'<h3>Learning outcomes</h3>'+list(outcomes))+
    section('Opening week','The first five days',openingWeek(),'first-week')+
    section('Scope and sequence','Weekly pacing',schedule(rows,'Week'),'weekly-map')+
    section('Assessment','How students demonstrate learning',
      table(['Category','Weight','Evidence'],evidence.map(tr))+
      P('Use an individual safety checklist and practical checkoff, independent diagram and individual capstone defense alongside team artifacts. Reteach and reassess missed safety items before controls are released. Use picture checklists, controller setup accommodations, spoken or written briefings and accessible camera/editor roles.')+
      '<h3>Selected Pennsylvania STEELS connections</h3>'+table(['Standard','Target','Course evidence'],standards.map(tr))+
      P(link('Pennsylvania K–12 STEELS standards',official.steels)), 'assessment')));
}

page('Sample lessons','lessons.html',wrapped(top('Teacher edition','Three complete sample lessons','These are three lessons I’d teach. Each includes what I’d set out, what the crew would do and what I’d collect from each student.')+
  links(lessons.map(l=>[l.title,'#'+l.id]))+
  lessons.map((l,i)=>'<article class="lesson" id="'+l.id+'"><p class="eyebrow">'+(i+1)+' · '+esc(l.level)+' · '+esc(l.duration)+'</p><h2>'+esc(l.title)+'</h2>'+callout('<strong>Learning target.</strong> '+esc(l.target))+
    grid(card('Teacher setup','Before class',P(esc(l.setup)))+card('Materials','What to put out',P(esc(l.materials))))+
    '<div class="agenda">'+table(['Time','Teaching move','What happens'],l.agenda.map(r=>tr(r.map(esc))))+'</div>'+
    (i===2?'<figure class="media-example"><img src="assets/aerial-river.webp" loading="lazy" alt="Oblique aerial view with a curving river guiding the eye through forest"><figcaption><strong>Notice the leading line.</strong> The river gives the viewer a path through the frame. Where would the eye go if you cropped away the curved section? '+link('Tom Fisk / Pexels',photoUrl)+'</figcaption></figure>':'')+
    '<h3>Student task</h3>'+P(esc(l.scenario))+list(l.prompts)+
    '<h3>Teacher key</h3>'+P(esc(l.key))+
    '<h3>Access and extension</h3>'+P(esc(l.access))+
    '<h3>Collect as evidence</h3>'+P(esc(l.evidence))+
    link('Print the matching student handout','handouts.html#'+l.id)+'</article>').join('')));

const blanks=(labels)=>labels.map(label=>'<p><strong>'+esc(label)+'</strong><span class="blank" aria-hidden="true"></span></p>').join('');
const sheet=(id,title,content)=>'<section class="worksheet" id="'+id+'"><h2>'+title+'</h2>'+P('Name or crew ________________________ &nbsp; Date ____________')+content+'</section>';
const rubric = [
  ['Flight safety','Finds each blocking hazard, uses stop and handoff without prompting and logs the decision.','Identifies critical hazards and demonstrates the required checklist, stop and handoff.','Needs prompts for a noncritical detail or accurate evidence.','Misses a critical item or cannot safely stop. Reteach before live flight.'],
  ['Flight and crew','Executes the practiced sequence and explains a recovery decision.','Controls launch, hover, turn and landing or demonstrates the approved equivalent.','Requires coaching or needs another rehearsal.','Sequence or role cannot yet be completed safely.'],
  ['Engineering','Isolates a fault, repeats the test and explains a trade-off from evidence.','Maps the system, assembles safely and documents a valid before/after test.','Build or test is present with incomplete evidence.','Power, assembly or testing habits require a reset.'],
  ['Media and reflection','Three distinct frames serve the story, privacy is checked and revision is justified.','Three captioned frames and a privacy check support a clear idea.','Story, captions or revision need development.','Missing required work or an unresolved privacy issue.']
];
page('Print-ready handouts','handouts.html',wrapped(top('Student materials','Field cards and lab sheets','Use these pages with your crew. Record what you see, what you change and how you know it worked.')+
  '<div class="no-print">'+links([['Download printable packet','downloads/student-handouts.pdf'],...lessons.map(l=>[l.title,'#'+l.id]),['Preflight card','#preflight'],['Skills check','#skills'],['Capstone rubric','#rubric']])+'</div>'+
  sheet('go-no-go','Would you launch?',P(esc(lessons[0].scenario))+blanks(['GO or NO-GO. List your reasons.','What has to change before the crew rebriefs?','What exact stop call will you use?','What will you do immediately after the stop call?']))+
  sheet('bench-lab','Build and repair log',P(esc(lessons[1].scenario))+blanks(['Airframe and parts revision. Sketch the power and signal paths.','Symptom and two possible causes','Power-off check and instructor initials','One change made and why','Retest setup and result','Where would you use this process in Residential Electronics?']))+
  sheet('photo-mission','Aerial photo storyboard',P(esc(lessons[2].scenario))+
    table(['Frame','Purpose / angle / light','Privacy exclusion','File / caption'],[tr(['1. Establish','&nbsp;','&nbsp;','&nbsp;']),tr(['2. Pattern','&nbsp;','&nbsp;','&nbsp;']),tr(['3. Detail','&nbsp;','&nbsp;','&nbsp;'])])+
    blanks(['Crew roles and approved subject','Go/no-go and data source','Peer feedback and one change','Export review: faces, plates, private spaces and location metadata']))+
  sheet('preflight','Crew flight card',list(['Instructor approval, aircraft ID, class flight limits and approved location.','Airspace and any authorization, restrictions, weather and visible boundaries checked.','Roles named, people clear, landing zone and emergency plan agreed.','Frame, guards or props, battery, controls, applicable Remote ID and link behavior checked.','GO only after instructor signoff. Anyone may call STOP. Log the flight or no-go decision.','Land, disarm, inspect, log and put equipment away under teacher supervision.'],'check-list')+blanks(['Date / model / weather / site','Decision and signoff','Battery or aircraft notes / follow-up']))+
  sheet('skills','Individual flight readiness',list(['Power check and safe handling.','Clear go/no-go reasoning.','Identify flight boundary and planned landing area.','Call STOP and demonstrate teacher handoff.','Takeoff, hover, controlled turn, landing or approved equivalent.','Postflight disarm, condition check and debrief.'],'check-list')+blanks(['Demonstrated / reteach and reassess','Next supervised step and instructor initials']))+
  sheet('rubric','Portfolio rubric',table(['Criterion','4 · Extends','3 · Meets','2 · Developing','1 · Revisit'],rubric.map(r=>tr(r.map(esc))))+
    P('Use this rubric to check your work before you turn it in. I’ll look at the crew’s records and ask each of you to explain a decision. If you miss a critical safety step, we’ll practice it and check it again before you fly.')), 'packet'));

const operatingChecks = [
  'Before the term: approve the enclosed room and outdoor location, curriculum placement, class size, adult supervision, insurance, storage, incident procedures, IT apps, and image capture and retention rules.',
  'Before hardware goes to students: confirm manufacturer compatibility, policy eligibility, charging and storage practices, maintenance log, aircraft control and stop behavior. Rehearse containment and a safe landing without students present.',
  'Before each live rotation: record operator, airspace, weather, aircraft status, class boundaries, roles and the emergency landing plan. Leave enough time to disarm, inspect and log.',
  'After a stop or fault: safely land or follow the aircraft emergency procedure under instructor control, then disarm when safe. Keep others clear, treat injuries per building protocol, document and ground equipment pending signoff.',
  'If the outdoor site or weather is unavailable: run simulator work, camera framing from ground level, enclosed trainer practice or an approved image editing lab. Keep outdoor checkoffs pending until demonstrated.'
];
page('Flight safety and operations','flight.html',wrapped(top('Instructor operating guide','Flight safety and rules','I’d start indoors with guarded trainers. Before I take a crew outdoors, the district and I need to agree on the site, the supervision and the flight plan.')+
  links([['Class flight process','#class-process'],['FAA and privacy rules','#rules'],['Printable preflight card','handouts.html#preflight']])+
  section('Operating plan','How one section runs',
    callout('Six crews of four rotate through the simulator, bench, image editing and flight station. Only one aircraft is in flight at a time. I stay with the flight crew. If the layout keeps me from supervising the other stations safely, I pause flight until the room or approved adult coverage solves that problem.')+
    table(['Role','Responsibility'],[
      tr(['Student at the controls','Runs checklists and carries out the instructor-approved maneuver.']),
      tr(['Spotter','Calls people, obstacles and boundary changes, maintaining clear communication with the student pilot and instructor throughout every flight.']),
      tr(['Systems lead','Tracks aircraft condition and battery status from the safe area.']),
      tr(['Mission recorder','Logs decisions and evidence, and can act as camera director.'])
    ])+'<h3>Flight progression</h3>'+list([
      'Rehearse with unpowered equipment and prove STOP and handoff.',
      'Pass the knowledge and individual safety check. Practice controlled movement in the simulator.',
      'Fly a guarded microdrone inside an approved, contained space. Use a marked boundary and protect students and observers.',
      'Complete a site brief and teacher-supervised outdoor camera session. If immediate direct takeover cannot be guaranteed, the instructor flies and the student directs the camera mission.'
    ])+'<h3>Class procedures</h3>'+list(operatingChecks)+
    P('Use manufacturer limits and district-approved classroom limits, choosing the more restrictive requirement. Keep outdoor lessons in daylight, maintain visual line of sight, and exclude crowds, uninvolved people, moving vehicles, construction activity and neighboring homes from flight plans. Any participant can call STOP.'), 'class-process')+
  section('Rules and references','Federal rules and student privacy',
    grid(rules.items.map(([h,copy,source,url])=>card('Operating reference',esc(h),P(esc(copy))+P(link(source,url)))).join(''),'broad')+
    callout('For school projects, use district-approved storage and approved sharing channels. Default to recording locations without identifying details. Have the instructor check for faces, plates, addresses and sensitive location data before release. '+link('Seneca Valley media consent',official.media)), 'rules')));

const gearRows = gear.items.map(([cat,name,pilotQty,fullQty,lo,hi,detail,source,url])=>tr([
  esc(name)+'<span class="table-note">'+esc(cat)+' · '+esc(detail)+(url?' · '+link(source,url):'')+'</span>',
  '<span class="money">'+range(lo,hi)+'</span>',
  pilotQty+'<span class="table-note">'+range(lo*pilotQty,hi*pilotQty)+'</span>',
  fullQty+'<span class="table-note">'+range(lo*fullQty,hi*fullQty)+'</span>'
]));
page('Fleet and budget','equipment.html',wrapped(top('Purchasing proposal','Fleet and budget','I’d buy trainers my students can take apart and repair. They can share one outdoor camera drone once purchasing confirms the model qualifies for the funding we use.')+
  grid(card('Recommended first purchase','Pilot · '+pilot,P('Three guarded indoor trainers run six crews on staggered rotations. Add one outdoor camera drone once the model, funding source and stock are cleared.'))+
    card('Expansion option','Full lab · '+full,P('Six indoor trainers give each crew a bench aircraft. Keep the single outdoor camera drone and one-aircraft-in-flight rule.')))+
  section('What to order','Itemized price list',
    P('USD planning figures checked December 2026. Posted prices are marked separately from allowances. Columns show quantity and extended cost. Tax, shipping and staff time are excluded.')+
    table(['Item and source','Unit cost','Pilot','Full lab'],gearRows,'money-table')+
    list(gear.notes)+
    (gear.sources?.length?links(gear.sources):'')+
    callout('<strong>Purchase sequence.</strong> Inventory what the school already has, clear the equipment with the district, and obtain written quotes. Order one trainer first if feasible and verify charging, repair, programming and controls on a district device before buying the balance.'))));

const slides = [
  {
    id:'pitch', topic:'The idea', title:'What I want students to learn', time:'30 seconds',
    summary:'A hands-on elective for grades 9–12 that connects Residential Electronics, safe flight, and aerial photography.',
    say:'I’d like to propose a semester Drone Flight Lab. Students would learn how a drone works, earn the chance to fly it under supervision, and use aerial photography to tell a story. It builds on the same troubleshooting habits I’d teach in Residential Electronics.'
  },
  {
    id:'student-work', topic:'The student experience', title:'What each student takes away', time:'40 seconds',
    points:[
      ['Flight record','Make a go/no-go decision, practice a stop call, and demonstrate controlled flight.'],
      ['Build and repair log','Trace power and signal, rebuild a guarded drone, and verify one repair.'],
      ['Three-image photo story','Plan the shots, edit and caption a short sequence, and check what can be shared.']
    ],
    say:'The district talks about safety, digital citizenship, and innovation. Here’s what that looks like in class. Students earn flight privileges by demonstrating safe decisions. They use evidence to explain a repair. Before sharing a photo, they explain what they chose to keep out of the frame. That gives students a real connection to both engineering and media pathways.'
  },
  {
    id:'demo', topic:'The classroom demonstration', title:'Inside a two-day repair lab', time:'90 seconds',
    materials:[
      ['Start here','Build it. Find the fault.','lessons.html#bench-lab','I give the crew a trainer with the battery disconnected and a record of what I saw during the bench check.'],
      ['Then show','Build and repair log','handouts.html#bench-lab','Students record the symptom, make one change, and explain what the next test tells them.'],
      ['Finish with','Aerial photo storyboard','handouts.html#photo-mission','For the photography project, each student plans a wide shot, a pattern and a detail.']
    ],
    say:'Here’s a lesson I could teach. One motor didn’t respond during a prop-off check. The students get the observation and a powered-off trainer. They trace the wiring, make one safe check, and write down how they’ll prove the repair. This is what I’d collect from them. Then here’s the storyboard that takes the class from the bench to purposeful photography.',
    cue:'The question I’d ask the crew is “What did you see the second time that makes you think the repair worked?”'
  },
  {
    id:'operations', topic:'The first offering', title:'Start with one semester', time:'45 seconds',
    points:[
      ['18 weeks','One section of up to 24 students, using six crews of four.'],
      ['One aircraft in flight','Guarded trainers indoors. Use the shared camera drone outdoors only with district approval and direct supervision.'],
      [pilot,'Equipment planning estimate. Existing equipment, written quotes, and district approval will determine the actual cost.']
    ],
    say:'I’d start with one semester and one section. Crews rotate through flight, the bench, and editing, with one aircraft in flight at a time. We start indoors. Outdoor camera missions happen only after the site and operating plan are approved. I’ve built the full-year option too, so we know what expansion would look like.',
    resources:[['Semester outline','semester.html#weekly-map'],['Itemized budget','equipment.html']]
  },
  {
    id:'ask', topic:'The decision', title:'My request for one pilot section', time:'35 seconds',
    summary:'I’m asking for one 18-week section and a curriculum review before equipment is purchased.',
    say:'Would you support moving forward with one semester pilot for up to 24 students? If so, what’s the next step to get it into the approval process, and who should I work with on scheduling, the flight spaces, and the equipment quote?',
    cue:'What else would you need from me to decide whether the pilot is ready?',
    resources:[['One-page brief (PDF)','downloads/meeting-brief.pdf']]
  }
];
const slideMarkup = slides.map((s,i)=>'<section class="meeting-slide" id="'+s.id+'" aria-labelledby="title-'+s.id+'"><div class="slide-card"><div class="slide-kicker"><p class="eyebrow">'+esc(s.topic)+'</p><span aria-hidden="true">'+String(i+1).padStart(2,'0')+' / 05</span></div>'+
  '<h2 id="title-'+s.id+'" tabindex="-1">'+esc(s.title)+'</h2>'+
  (s.summary?'<p class="slide-lede">'+esc(s.summary)+'</p>':'')+
  (s.points?'<ul class="slide-points">'+s.points.map(([label,desc])=>'<li><strong>'+esc(label)+'</strong><span>'+esc(desc)+'</span></li>').join('')+'</ul>':'')+
  (s.materials?'<ol class="slide-materials">'+s.materials.map(([step,label,url,desc])=>'<li><span class="eyebrow">'+esc(step)+'</span>'+link(label,url)+P(esc(desc))+'</li>').join('')+'</ol>':'')+
  (s.resources?'<div class="slide-resources">'+s.resources.map(([label,url])=>link(label,url)).join('')+'</div>':'')+
  '</div><details class="speaker"><summary>Speaker notes<span>'+esc(s.time)+'</span></summary><div class="speaker-copy"><p class="speaker-quote">“'+esc(s.say)+'”</p>'+(s.cue?P(esc(s.cue)):'')+'</div></details></section>').join('');
page('Meeting presentation','presentation.html',wrapped(top('Meeting presentation','Drone Flight Lab','My proposal for one high school section, with a classroom example and the student work I’d use to evaluate the pilot.')+
  '<div class="deck" data-deck><nav class="deck-controls no-print" aria-label="Slideshow" hidden><div><button type="button" class="button secondary" data-prev>Previous</button><button type="button" class="button" data-next>Next slide</button></div><p data-progress role="status" aria-live="polite"></p></nav>'+slideMarkup+'</div>'+
  '<p class="small deck-hint no-print" hidden>Use the arrow keys to move between slides. Open Speaker notes for my classroom examples.</p>'+
  '<script src="assets/presentation.js" defer></script>','meeting-deck'));
page('Meeting brief','brief.html',wrapped(top('Kenneth Macek · Grades 9–12','Drone Flight Lab','My proposal for a high school Applied Engineering and Technology elective at Seneca Valley.')+
  '<div class="no-print">'+links([['Start meeting presentation','presentation.html'],['Download one-page PDF','downloads/meeting-brief.pdf'],['Course outlines','./#course-options'],['Sample lessons','lessons.html'],['Itemized budget','equipment.html']])+'</div>'+
  callout('<strong>My request:</strong> I’d like to pilot one 18-week section for up to 24 students. At the end of the semester, I’d bring back their work, our equipment costs and their interest in a second semester.')+
  '<section class="section"><h2>What a student walks away with</h2>'+P('A safety and flight skills record, a guarded microdrone build and repair log, and a three-image aerial photo story. The year course adds repeated design tests, a programming lab and a client-style portfolio defense.')+'</section>'+
  '<section class="section"><h2>Standards, credentials &amp; credit</h2>'+P('<strong>Instructor FAA TRUST &amp; PA STEELS ready:</strong> I hold an <strong>FAA TRUST Certificate</strong>, authorizing K–12 educational drone instruction indoors (outside FAA airspace jurisdiction) and outdoors under federal law (<code>49 U.S.C. §44809</code> &amp; FAA AC 91-57D) with zero extra licensing cost to the district. Aligned to PA STEELS standards (<code>3.5.9–12.L, N, O, W, X, AA</code>), every student completes the free <strong>FAA TRUST</strong> safety certificate and builds Act 158 career-readiness portfolio artifacts. <strong>Math elective credit:</strong> Eligible for math elective credit review under PDE and Seneca Valley’s prior approval for programming-integrated courses I teach.')+'</section>'+
  '<section class="section"><h2>Why it fits Seneca Valley</h2>'+P('From teaching high school programming, animation, and 3D design to running CIRC today, I ask students to work as a team and explain their thinking. When a crew stops a flight or leaves someone out of a photo to protect their privacy, they can explain why. That matters in engineering and in media.')+'</section>'+
  '<section class="section"><h2>What it takes to start</h2>'+P('Pilot equipment estimate '+pilot+' for three guarded indoor trainers (non-DJI Robolink CoDrone EDU), parts and safety equipment, and one shared NDAA/grant-eligible outdoor camera drone. Full lab estimate '+full+'. Confirm approved spaces, scheduling, supervised operations, IT and purchasing before launch.')+'</section>'+
  '<section class="section"><h2>What I’d need from the district</h2>'+P('I’d like a curriculum contact and a chance to walk the proposed flight space with facilities and safety staff. With IT and purchasing, I’d confirm what we already own, which equipment the funding allows and what still needs a written quote.')+'</section>'+
  '<section class="section"><h2>What I’d bring back after the pilot</h2>'+P('I’d show the individual flight records, the crews’ repair logs and the finished photo stories. We could review student interest, equipment reliability and any safety incidents before deciding whether to offer the full year.')+'</section>'+
  P('<span class="small">Contact: Kenneth Macek · <a href="mailto:macekkw@svsd.net">macekkw@svsd.net</a> · Curriculum, lessons and price list: '+link('percycodesios.github.io/drone-flight-lab','https://percycodesios.github.io/drone-flight-lab/')+'</span>'),'packet'));

page('References','references.html',wrapped(top('Source notes','References and credits','District, aviation and product references used in this proposal.')+
  section('District and standards','Seneca Valley and Pennsylvania',links([
    ['District mission statement',official.mission],['Grade 9–12 program of studies & pathways',official.studies],
    ['LEAD overview',official.lead],['Future Ready Comprehensive Plan',official.plan],
    ['Engineering project pathway',official.projects],['Secondary campus construction',official.constru],['Media consent',official.media],
    ['Pennsylvania STEELS standards',official.steels]
  ]))+
  section('Flight operations','Aviation rules and guidance',links([...rules.items.map(r=>r.slice(2,4)),...rules.sources].filter((r,i,a)=>a.findIndex(v=>v[1]===r[1])===i)))+
  section('Photo credits','Aerial photography',P('Overview hero photograph of Seneca Valley Stadium captured by Kenneth Macek. Lesson 3 framing example: '+link('Aerial landscape photograph by Tom Fisk',photoUrl)+' · '+link('Pexels license','https://www.pexels.com/license/')+'.'))));
