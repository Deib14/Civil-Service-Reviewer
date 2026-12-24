// Public guest curriculum. All prompts and examples are composed here.
// No external reviewer files are consulted to build the public edition.
window.starter=(()=>{
 const sets=[],lessons=[],diagnostic=[],formulas=[]
 const constitution='https://lawphil.net/consti/cons1987.html'
 let seed=34027,set
 function sample(list){
  seed=(seed*48271)%2147483647
  return Math.floor(seed/2147483647*list.length)
 }
 function topic(subject,title,rule,tip){
  const id=sets.length+1
  set={subject,title,q:12000+id,key:12000+id,original:true,options:'ABCD',items:[],pages:[],keyPages:[]}
  sets.push(set)
  lessons.push({subject,title,practice:[id],rules:[['Method',rule]],tip,items:[],worked:[]})
 }
 function question(text,correct,others,why,source=''){
  const no=set.items.length+1,choices=others.map(String)
  const at=sample([0,1,2,3])
  choices.splice(at,0,String(correct))
  if(new Set(choices).size!==4)throw Error('Check alternatives for '+text)
  const item={no,extract:text,choices,answer:'ABCD'[at],why,scored:true,page:no,keyPage:no,source,seenIn:[]}
  set.items.push(item);set.pages.push(no);set.keyPages.push(no)
 }
 function rows(block,source=''){
  for(const line of block.trim().split('\n')){
   const [text,correct,b,c,d,why]=line.split('|')
   question(text,correct,[b,c,d],why,source)
  }
 }
 topic('English','Agreement and tense','Find the subject before deciding whether a verb is singular or plural. Then locate the time signal.','A phrase beginning with of often contains a distracting noun.')
 rows(`The list of unpaid accounts ___ on the counter.|is|are|were|have been|Remove “of unpaid accounts” to reveal the subject, list. One list takes is, even when the list contains many accounts.
Neither the supervisor nor the two assistants ___ available yesterday.|were|was|is|has been|The plural subject assistants is nearer the verb. Yesterday requires the past tense.
By the time we arrived, the last ferry ___ already left.|had|has|have|is|The departure was completed before another past event.
If the office closes early tomorrow, we ___ the meeting online.|will hold|held|would have held|holding|Use a present condition followed by a future result.
The manager, together with her aides, ___ the report every Friday.|reviews|review|reviewing|have reviewed|The phrase together with her aides does not change the singular subject.
I have worked at this desk ___ 2022.|since|for|during|until|Since introduces a starting point.
The package was returned because it ___ the required label.|lacked|lack|lacking|has lack|The finite past verb agrees with the narrative time.
The auditors asked whether the team ___ the new system the previous year.|had used|uses|will use|using|The use preceded the past question.
A number of forms ___ missing from the packet.|are|is|has been|was|A number of means several, so the subject takes a plural verb.
The number of missing forms ___ fallen since May.|has|have|are|were|Here the subject is the singular count.`)
 topic('English','Precise office writing','Remove optional words and see whether the basic sentence still works.','When two objects share a preposition, test each separately.')
 rows(`This folder belongs to Mila. It is ___.|hers|her’s|hers’|her|The possessive pronoun hers stands alone and takes no apostrophe.
Please distribute the copies to Lina and ___.|me|I|myself alone|mine|To takes an object. Remove Lina and the correct pronoun is clear.
Of the two procedures, the new one is ___.|simpler|simplest|most simple|more simpler|A comparison between two procedures uses the comparative.
The committee agreed ___ the deadline by one week.|to extend|extending|extend|expanded|Agree takes the infinitive in this construction.
To protect the files, the clerk handled them ___.|carefully|careful|care|more careful|The adverb describes how the clerk handled the files.
The delay affected ___ applicants than expected. Choose the standard count comparison.|fewer|less|little|much|Applicants are individually countable.
The office changed ___ opening hours.|its|it’s|its’|it is|Its shows possession. It’s expands to it is or it has.
Which sentence tells the reader exactly who must act and by when?|Send your signed form by Friday.|Forms are important.|Prompt action is advisable.|The matter will be handled.|An imperative addresses the reader and Friday supplies the deadline.
Which sentence avoids redundancy?|The team returned at noon.|The team returned back at noon.|The team returned at twelve noon at noon.|The team returned back again for the first time.|Returned already expresses coming back.
Choose the complete sentence.|The cashier counted the bills.|After the cashier counted the bills.|Because the cashier was late.|While waiting for the cashier.|Only the independent clause stands on its own.`)
 topic('English','Meaning in context','Cover the choices. Predict a meaning from the second clause or example, then compare your prediction.','A word that fits the topic may still reverse the meaning.')
 rows(`The instructions were explicit. Each step named the person responsible. Explicit means ___.|clearly stated|optional|secret|lengthy|Specific assignments show clarity.
The agency waived the fee, so applicants paid nothing. Waived means ___.|chose not to collect|increased|postponed by a day|collected in advance|The absence of payment shows the fee was set aside.
The old policy became obsolete after the new one replaced it. Obsolete means ___.|no longer in use|recently introduced|expensive|strictly enforced|Replacement explains why the old rule fell out of use.
The figures were provisional pending a final count. They were ___.|subject to revision|permanent|missing|intentionally false|The count is unfinished, so figures may change.
The manager allotted each team an hour. Allotted means ___.|assigned|withdrew|shortened|ignored|An hour was set aside for each team.
The clerk spotted a discrepancy between two totals. What did the clerk find?|A mismatch|An exact match|A receipt|A deadline|The two figures did not agree.
The bridge was impassable, forcing drivers to turn back. Which word fits best?|Blocked|Scenic|Narrow but open|Recently built|Drivers could not get through.
Choose the opposite of mandatory.|Voluntary|Required|Compulsory|Obligatory|A voluntary action is optional.
An impartial reviewer judges applications by the same criteria. Impartial means ___.|fair|inexperienced|indifferent to rules|partly informed|Consistent criteria indicate a lack of bias.
The memo was circulated among all teams. What happened to it?|It was distributed.|It was withdrawn.|It was shredded.|It was signed by everyone.|Circulation tells us it was shared, without proving signatures.`)
 topic('English','Reading and sequence','Draw a line between each claim and the sentence that supports it.','Pronouns usually need an earlier noun. Watch for clues that impose a time order.')
 rows(`The office accepts walk-ins on Tuesdays only. A visitor has no appointment on Monday. What follows?|Monday is outside walk-in hours.|The visitor has an appointment.|Every Tuesday is a holiday.|The office is closed on Monday.|Only walk-ins are restricted by the statement.
In June the library lent 80 books, 15 more than in May. Which statement is supported?|May lending was lower.|The library bought 15 books.|June had 80 members.|Every borrower took one book.|The comparison concerns loans rather than purchases or membership.
A. The staff tested the alarm. B. The test revealed a fault. C. A technician repaired that fault. Choose the logical order.|A, B, C|C, A, B|B, A, C|A, C, B|The test precedes the finding, which precedes repair.
A. It contained a missing signature notice. B. Noel opened an envelope. C. He followed the notice and signed the form. Arrange the events.|B, A, C|A, B, C|C, B, A|B, C, A|It refers to the envelope, and the notice must be introduced before it is followed.
The team added a hotline to shorten queues. Results will be evaluated next month. What is still unknown?|Whether queues became shorter|Why the hotline was added|Whether a hotline was added|When evaluation is planned|A goal is given but results are pending.
Only applicants who passed the written test received interview invitations. Ana received one. What follows?|Ana passed the written test.|Ana was hired.|Everyone passed.|Ana declined the interview.|Passing is a necessary condition for an invitation.
The first bus was full. ___, we waited for the next one.|Therefore|Nevertheless|For example|Similarly|The wait follows as a consequence of the full bus.
The weather was poor. ___, the outdoor event continued as planned.|Nevertheless|Consequently|For example|Likewise|Continuing despite poor weather signals contrast.
A notice reads “Submit a copy and keep the original.” What should remain with the applicant?|The original|Only the copy|Both documents|Neither document|The notice expressly says to retain the original.
A survey of visitors at one branch found most preferred morning hours. Which conclusion stays within the evidence?|Most surveyed visitors preferred mornings.|All branches should close at noon.|Every resident prefers mornings.|No one visits in the afternoon.|The evidence concerns only visitors who answered that survey.`)
 topic('Filipino','Kahulugan sa pangungusap','Basahin muna ang buong pahayag. Tukuyin ang kilos o sitwasyong nagbibigay-linaw sa salitang tinatanong.','Ipalit ang napiling sagot sa pangungusap at tiyaking pareho pa rin ang diwa.')
 rows(`
Maaliwalas na ang silid matapos buksan ang mga bintana. Ano ang kahulugan ng maaliwalas dito?|Maliwanag at maginhawa|Makulimlim|Maingay|Masalimuot|Ang pagpasok ng liwanag at hangin ang pahiwatig.
Masinag ang umaga at walang ulap. Ano ang masinag?|Maliwanag|Maulan|Malamig|Makulog|Ang kawalan ng ulap ay nagpapahiwatig na maliwanag ang paligid.
Taimtim na nakinig si Iya sa bawat salita. Paano siya nakinig?|Buong pansin|Pabiro|Pahapyaw|Pautal-utal|Itinuon niya ang pansin sa bawat salita.
Mababaw ang batis at hanggang bukung-bukong lamang ang tubig. Ano ang ibig sabihin ng mababaw?|Hindi malalim|Hindi malinaw|Mabilis ang agos|Malawak|Ang taas ng tubig ang batayan ng lalim.
Salat sa kagamitan ang pangkat kaya humiram sila. Ano ang salat?|Kulang|Bihasa|Sagana|Maalam|Nanghiram ang pangkat dahil kulang ang gamit.
Sadyang matipid si Roy. Inilalakad niya ang maiikling biyahe upang walang pamasahe. Alin ang inilalarawan?|Maingat sa paggastos|Takot sa tao|Mahilig sa kotse|Palaging huli|Ang layunin ng paglalakad ay makatipid.
Matiwasay ang pulong at walang nagtalo. Ano ang matiwasay?|Mapayapa|Magulo|Maikli|Mabagal|Ang kawalan ng pagtatalo ay tanda ng maayos na pulong.
Binusisi ng editor ang bawat kuwit. Ano ang ginawa niya?|Sinuring mabuti|Binura lahat|Isinantabi|Ipinadala|Ang masusing pagsusuri ay umaabot sa maliliit na detalye.
Pansamantala ang tulay habang ginagawa ang bago. Ano ang pansamantala?|Para sa limitadong panahon|Panghabang-buhay|Para sa sasakyan lamang|Permanenteng sarado|May hangganan ang paggamit sa tulay.
Tahasang sinabi ni May ang kaniyang pagtutol. Paano ito ipinahayag?|Direkta|Palihim|Pabulong lamang|Sa pamamagitan ng hula|Ang tahasang pahayag ay tuwiran.
`)
 topic('Filipino','Ugnayan ng mga ideya','Kilalanin kung ang dalawang diwa ay magkasunod, magkasalungat o may ugnayang sanhi at bunga.','Basahin ang magkabilang panig ng patlang.')
 rows(`
Nagbaon ako ng tubig ___ hindi mauhaw sa daan.|upang|sapagkat|ngunit|habang|Layunin ng pagdadala ng tubig na maiwasan ang uhaw. Ang upang ang nag-uugnay sa kilos at pakay nito.
Nais niyang sumama ___ may nauna na siyang pangako.|ngunit|kaya|upang|dahil dito|Magkasalungat ang nais at ang balakid.
Tumigil ang makina ___ nawalan ito ng gasolina.|dahil|kaya|subalit|upang|Ang pagkawala ng gasolina ang dahilan.
Mataas ang alon ___ hindi tumuloy ang mga bangka.|kaya|bagaman|ngunit|habang|Bunga ng mataas na alon ang hindi pagtuloy.
___ naghihintay si Dina, nagbabasa siya.|Habang|Kaya|Subalit|Upang|Ang pagbabasa ay nangyayari sa mismong oras ng paghihintay. Habang ang pananda ng sabayang kilos.
Maaari kang pumili ng tsaá ___ kape. Isa lamang ang kukunin.|o|at|pati|saka|Isang pagpipilian lamang ang hinihingi.
___ handa ka na, pindutin ang kampana. Alin ang nagsasaad ng kondisyon?|Kung|Dahil|Samantala|Kaya|Kung ang ginagamit sa pagtatakda ng kondisyon.
___ malayo ang pamilihan, nilakad pa rin nila ito.|Bagaman|Kaya|Upang|Samakatuwid|Tumuloy sila sa kabila ng layo.
Isinara niya ang aklat ___ ibinalik sa estante. Alin ang panandang nagsasaad ng kasunod na kilos?|saka|ngunit|sapagkat|bagaman|Ipinakikita ng saka ang pagkakasunod.
Hindi pula ang kulay ng takip ___ bughaw.|kundi|kung di|upang|kaya|Ang kundi ay nagwawasto sa naunang itinanggi.
`)
 topic('Filipino','Pagbasa ng abiso','Bilugan ang mga petsa, limitasyon at taong sakop ng abiso.','Ihiwalay ang nakasaad sa sariling hinuha.')
 rows(`
Bukas ang museo mula Martes hanggang Sabado. Aling araw ang sakop?|Huwebes|Linggo|Lunes|Wala sa mga ito|Ang Huwebes ay nasa pagitan ng mga itinakdang araw.
Hanggang alas-tres ng hapon ang pagtanggap. Alin ang lampas sa oras?|3:15 ng hapon|2:45 ng hapon|Tanghali|10 ng umaga|Labinlimang minuto nang lampas ang 3:15.
Bawat pamilya ay maaaring humiram ng dalawang aklat. Ilan ang pinakamarami para sa tatlong pamilya?|Anim|Dalawa|Apat|Walo|Tatlong pangkat ng tigdalawa ang binibilang.
Ayon sa paalala, magdala ng lapis at papel. Alin ang kumpleto?|Papel at lapis|Lapis lamang|Papel lamang|Bolpen lamang|Kapuwa hinihingi ang dalawang bagay.
Bawal ang pagkain sa bulwagan. Ano ang tiyak na ipinagbabawal?|Pagkain sa loob nito|Pagbabasa sa labas|Pagpasok nang maaga|Pagsusulat sa mesa|Ang saklaw ay kilos at lugar na binanggit.
Libreng sakay para sa mga batang wala pang anim na taon. Sino ang sakop?|Limang taong gulang|Anim na taong gulang|Pitong taong gulang|Walong taong gulang|Ang wala pang anim ay mas bata sa anim.
Ipagpapaliban ang laro dahil sa ulan. Ano ang tiyak?|Hindi matutuloy sa dating oras|Hindi na muling maglalaro|Bukas na agad ang laro|Wala nang manonood|Hindi tinukoy ang bagong oras o petsa.
Pumila ayon sa numero. Alin ang dapat mauna sa 46, 38, 51 at 40 kung pataas ang ayos?|38|40|46|51|Iayos ang mga bilang mula sa pinakamaliit. Mauuna ang 38, kasunod ang 40, 46 at 51.
Magpatala bago pumasok. Ano ang unang gagawin?|Magpatala|Pumasok|Umuwi|Magbayad|Ang bago ay palatandaan ng pagkakasunod.
Sarado ang silid tuwing huling Biyernes ng buwan. Alin ang tiyak?|May isang Biyernes na sarado bawat buwan|Sarado tuwing Biyernes|Sarado tuwing Sabado|Walang pasok buong linggo|Iisa ang huling Biyernes sa bawat buwan.
`)
 topic('General information','The electorate and Congress','Track the chamber, the qualification and the time at which the qualification must be met.','Reference the article and section in each explanation.')
 rows(`
Which constitutional article governs suffrage?|V|II|VIII|X|Suffrage is the right to vote. Article V gives the voter qualifications, while Article VI turns to the legislative branch.
Which minimum voting age is stated in the Constitution?|18|16|21|25|Article V §1 also specifies citizenship and residence requirements.
What residence period in the country is ordinarily specified for voters?|One year|Two months|Two years|Ten years|Article V §1 distinguishes national residence from local residence.
Which test may not be imposed as a substantive requirement to vote?|Literacy test|Citizenship requirement|Minimum age|Residence requirement|Article V §1 disallows a literacy or property qualification.
Which pair makes up Congress?|Senate and House of Representatives|Senate and Cabinet|Cabinet and Judiciary|House and Supreme Court|Article VI §1 identifies the two chambers.
How many seats does the Constitution prescribe for the Senate?|24|12|18|30|Article VI §2 specifies 24 senators elected nationwide. Distinguish the whole chamber from the 12 seats ordinarily contested at a regular election.
At what minimum age on election day may an otherwise qualified person be elected senator?|35|25|30|40|Article VI §3 states the age threshold.
How long is an ordinary Senate term?|Six years|Three years|Four years|Nine years|Article VI §4 gives each senator six years. The three-year interval between regular Senate elections is only half that term.
What is the minimum election-day age for a representative?|25|21|30|35|Article VI §6 sets the age requirement.
How long is an ordinary term in the House of Representatives?|Three years|Two years|Four years|Six years|Article VI §7 gives a representative three years per term. A six-year term belongs to a senator, even though both serve in Congress.
`,constitution)
 topic('General information','Institutions and powers','Identify the verb in the question. An office that proposes a measure may differ from the one that approves it.','Remember the institutional role before memorizing the numbers.')
 rows(`
Who presides as the elected head of the House of Representatives?|Speaker|Chief Justice|President of the Senate|Vice President|Article VI §16 provides for election of the Speaker.
What ordinarily constitutes a quorum to transact business in each chamber?|A majority of its members|One quarter|Every member|One third|Article VI §16 distinguishes a quorum from a smaller group that can adjourn.
Which institution holds executive power under Article VII?|President|Senate|Supreme Court|Commission on Audit|Article VII §1 vests executive power in the President.
What is the minimum presidential age on election day?|40|30|35|45|Article VII §2 sets this threshold.
Which length of Philippine residence immediately before election is required of a presidential candidate?|At least ten years|Six months|Three years|Five years|Article VII §2 distinguishes the presidency from seats in Congress.
Who is elected to a six-year term alongside the office of President under Article VII §4?|Vice President|Speaker|Chief Justice|Senate President|The Vice President is elected directly by the people.
Which chamber must concur in a treaty under Article VII §21?|Senate|House alone|Both chambers jointly|Neither chamber|The rule calls for concurrence by at least two thirds of all senators.
When must the President address Congress under Article VII §23?|Opening of its regular session|Every Friday|Only on inauguration day|After every bill|The constitutional address occurs at the opening of the regular session.
Which article establishes the judicial department?|VIII|II|V|XV|Article VIII §1 addresses judicial power.
How many Associate Justices sit alongside the Chief Justice on the Supreme Court under the Constitution?|14|15|12|10|Article VIII §4 specifies fourteen associates plus the Chief Justice.
`,constitution)
 topic('General information','Public authority and rights','Match a situation to the constitutional protection or public body that addresses it.','Look for qualifiers such as exclusive, all and at least.')
 rows(`
Under Article II, who is the ultimate source of state authority?|The people|The military|The Cabinet|Local executives|Article II §1 locates sovereignty in the people.
What is the constitutional relationship between civilian and military authority?|Civilian authority is supreme|Military authority is supreme|Both alternate yearly|It is set by each city|Article II §3 establishes civilian supremacy.
What right is implicated when peaceful participants gather to petition government for redress?|Peaceable assembly|Search and seizure|Bail|Citizenship|Article III §4 protects peaceful assembly and petition.
Which protection is most directly at issue when a person is compelled to testify against themself?|Protection against self-incrimination|Freedom of travel|Access to public records|Freedom of assembly|Article III §17 concerns compelled self-incrimination.
What does the Constitution presume about a person accused in a criminal prosecution until the contrary is proved?|Innocence|Guilt|Public office|Civil liability|Article III §14 provides the presumption.
Which chamber exercises exclusive initiation of impeachment cases?|House of Representatives|Senate|Both acting jointly|Council of State|Article XI §3 assigns initiation to the House and trial to the Senate. Senators decide cases, but Article XI §2 does not list senators among impeachable officials.
Which institution audits government revenues and expenditures?|Commission on Audit|Commission on Elections|Civil Service Commission|Cabinet Secretariat|Article IX-D §2 describes its authority.
Who chairs the Judicial and Bar Council by virtue of office?|Chief Justice|President|Speaker|Secretary of Finance|Article VIII §8 sets the council’s composition.
Which principle is expressly guaranteed to local government units by Article X §2?|Local autonomy|Sovereign independence|Unlimited borrowing|Exemption from all national laws|Local autonomy operates within the constitutional framework.
Who has general supervision over local governments under Article X §4?|President|Chief Justice|Senate President|Ombudsman|Supervision is distinct from taking over all local decisions.
`,constitution)
 const numeric=(text,n,why)=>question(text,n,[n-2,n+1,n+4],why)
 for(let j=0;j<5;j++){
  topic('Numerical',['Canteen ledger','Community kitchen','Warehouse inventory','Delivery estimates','Project accounting'][j],'Write the units alongside each number. Convert time, prices and fractions to compatible units before computing.','Estimate the answer first and check whether it is close.')
  const n=7+j,k=4+j,p=15+5*j,q=12+j
  const thing=['coffee packs','food boxes','batteries','parcels','folders'][j]
  numeric('If '+n+' '+thing+' cost ₱'+n*p+', how many pesos do '+k+' cost at this unit price?',k*p,'Divide the cost by '+n+', then multiply by '+k+'.')
  numeric('A team uses '+k+'/12 of '+12*q+' '+thing+'. How many remain?',(12-k)*q,'Each twelfth is '+q+'. There are '+(12-k)+' shares left.')
  numeric('A supplier cuts a ₱'+(20*p)+' price by '+(5*k)+'%. Find the new price in pesos.',p*(20-k),'The discount is ₱'+p*k+'. Subtract it from the old price.')
  numeric('A team sorts '+n*k+' '+thing+' in '+k+' hours. At this rate, how many in '+q+' hours?',n*q,'The hourly rate is '+n+'. Multiply by the new length of time.')
  numeric('Solve '+k+'x + '+q+' = '+(k*n+q)+'.',n,'Subtract '+q+' and divide by '+k+'.')
  numeric('A storage area measures '+q+' m by '+n+' m. How many meters of edging surround it?',2*(q+n),'A rectangle has two sides of each length. Add '+q+' + '+n+' and double the sum to obtain '+2*(q+n)+' m. Multiplying the dimensions would give area.')
  numeric('Start at 9:0'+j+' AM. Finish at 11:20 AM. Exclude '+p+' minutes of breaks. How many minutes remain?',140-j-p,'Elapsed time is '+(140-j)+' minutes. Deduct the breaks.')
  numeric('Split '+(5*q)+' '+thing+' in a ratio of 2 to 3. How many in the larger share?',3*q,'Divide by five, then multiply by three.')
  numeric('The mean of '+k+' counts is '+p+'. Another count of '+(p+k+1)+' is added. Find the new mean.',p+1,'The original total was '+k+' × '+p+' = '+k*p+'. Add '+(p+k+1)+' to get '+(k*p+p+k+1)+'. Divide by the new count of '+(k+1)+' to get '+(p+1)+'.')
  numeric('Simple interest on ₱'+100*n+' at '+k+'% annually for two years equals how many pesos?',2*n*k,'One year earns ₱'+100*n+' × '+k+'/100 = ₱'+n*k+'. Double that for two years to get ₱'+2*n*k+'. Simple interest uses the original principal each year.')
 }
 const people=['Lino','Iris','Leo','Angel','Cora','Maya','Rico','Gina','Yasmin','Dino']
 for(let j=0;j<4;j++){
  topic('Analytical',['Scheduling constraints','Order and distance','Interpreting evidence','Rates and rankings'][j],'Sketch positions before selecting an answer. For numerical comparisons, examine the denominator.','Do not turn a one-way condition into a two-way rule.')
  for(let k=0;k<2;k++){
   const n=j*2+k
   const [a,b,c,d]=[...people,...people].slice(n,n+4)
   question(b+' arrives before '+c+' but after '+d+'. '+a+' is last. Who arrives second?',b,[a,c,d],'The order is '+[d,b,c,a].join(', ')+'.')
   question(c+' is directly left of '+a+'. '+a+' sits directly left of '+d+'. '+b+' sits directly right of '+d+'. Who is third from the left?',d,[c,b,a],'Left to right, the order is '+[c,a,d,b].join(', ')+'.')
   const r=40+n*5,v=40+n*20
   question('A chart shows '+v*r/100+' of '+v+' requests finished. Which completion rate fits?',r+'%',[(r+10)+'%',(r-10)+'%',(r+15)+'%'],'The denominator is all '+v+' requests. Compute '+v*r/100+' ÷ '+v+' × 100 = '+r+'%. The remaining '+(100-r)+'% are unfinished.')
   question('Branch '+a+' reduced its queue from '+v+' to '+v*3/4+'. Branch '+b+' reduced its queue by '+(v/4+3+n)+'. Which reduction was greater?',b+' by '+(3+n),[a+' by '+(3+n),'Equal reductions','Insufficient information'],'The reductions were '+v/4+' and '+(v/4+3+n)+'.')
   const [x,y]=['blue signed','red sealed','small checked','large stamped','yellow indexed','green approved','white reviewed','orange tracked'][n].split(' ')
   question('Every '+x+' envelope is '+y+'. Envelope '+(n+1)+' is not '+y+'. What must be true?', 'It is not '+x+'.',['It is '+x+'.','It is missing.','It is empty.'],'A '+x+' envelope would have to be '+y+'.')
  }
 }
 for(let j=0;j<2;j++){
  topic('Clerical',j?'Checking reference codes':'Ordering business records',j?'Check each block of the reference from left to right.':'When records share an opening word, compare the first distinct word.','Inspect similar-looking characters and confirm the final position.')
  for(let i=0;i<20;i++){
   let n=i%4
   if(j){
    let x=271+i*17,y=530+i*9,ref='Q'+x+'-B'+y
    question('Copy exactly from the register — '+ref,ref,['Q'+(x+1)+'-B'+y,'Q'+x+'-B'+(y+10),'Q'+x+'-D'+y],'Read Q'+x+' and B'+y+' separately. Reject the changed first number, the altered tens digit in the second number and the D prefix. Only '+ref+' preserves both blocks.')
   }else{
    const first='Acacia North River South Palm Mountain Green Oak Blue Twin Central Metro City Hill Royal Vista Sky Pacific Maple Sunrise'.split(' ')[i]
    let words='Supply Services Science Survey Studies Station Sales Storage Support Systems School Solutions Studio Safety Shipping'.split(' ')
    let list=Array.from({length:4},()=>first+' '+words.splice(sample(words),1)[0]).sort()
    question('File alphabetically. Which entry comes '+['first','second','third','fourth'][n]+'?',list[n],list.filter((_,k)=>k!==n),'The sorted list is '+list.join(', ')+'.')
   }
  }
 }
 const legacyCount=sets.length
 const api={topic,rows,question,constitution}
 window.appliedPractice(api)
 window.languagePractice(api)
 window.civicsPractice(api)
 const bySubject={}
 sets.forEach((s,i)=>{
  const l=lessons[i],first=s.items[0]
  l.worked=[first.extract+' '+first.choices.join(' / '),first.choices['ABCD'.indexOf(first.answer)]+'. '+first.why]
  l.items=s.items.slice(1,4).map(x=>({...x,stem:x.extract}))
  if(i>=legacyCount)return
  const bucket=bySubject[s.subject]??=[]
  for(const x of s.items.slice(4))bucket.push({subject:s.subject,text:x.extract,opts:x.choices,key:'ABCD'.indexOf(x.answer),why:x.why,num:i+1,lesson:i,url:x.source})
 })
 for(const items of Object.values(bySubject))for(let k=0;k<6;k++)diagnostic.push(items[Math.floor(k*items.length/6)])
 const rules=[
 ['Unit price','total cost ÷ quantity','₱96 for 12 items gives ₱8 each.'],
 ['Percentage','part ÷ whole × 100','27 out of 45 gives 60%.'],
 ['Discount','original price × (1 − decimal rate)','₱600 less 15% gives ₱510.'],
 ['Ratio split','total × chosen shares ÷ all shares','Split 54 in the ratio 4 to 5. The smaller share is 24.'],
 ['Mean','sum ÷ count','The mean of 9, 14 and 16 is 13.'],
 ['Work rate','units finished ÷ hours','84 tasks over 7 hours gives 12 per hour.'],
 ['Distance','speed × time','32 km/h for 1.5 hours gives 48 km.'],
 ['Simple interest','principal × annual rate × years','₱900 at 4% for 3 years earns ₱108.'],
 ['Time conversion','hours × 60 = minutes','1.75 hours equals 105 minutes.'],
 ['Perimeter of a rectangle','2 × (length + width)','9 m by 6 m gives a perimeter of 30 m.'],
 ['Rectangle area','length × width','9 m by 6 m covers 54 m².'],
 ['Triangle area','base × perpendicular height ÷ 2','A 14 cm base and 9 cm height give 63 cm².'],
 ['Volume of a box','length × width × height','5 cm by 4 cm by 8 cm gives 160 cm³.'],
 ['Consecutive terms','next term = current term + fixed step','20, 27, 34, 41 use a step of 7.'],
 ['Linear equations','ax + b = c gives x = (c − b)/a when a ≠ 0','7x + 6 = 41 gives x = 5.'],
 ['Percentage points','later percentage minus earlier percentage','Moving from 36% to 41% adds five percentage points.']
 ]
 rules.forEach(([name,rule,example],i)=>formulas.push({name,rule,example,num:11+i%5,group:i<8?'Money and rates':'Measurement and equations'}))
 return {sets,lessons,diagnostic,formulas,sources:{},examDate:'2027-03-14',examSource:'https://csc.gov.ph/examination-advisories/examination-announcement-no-06-s-2026-career-service-examination-pen-and-paper-test-for-professional-and-sub-professional-levels-14-march-2027'}
})()
