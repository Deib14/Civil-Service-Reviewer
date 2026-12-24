window.languagePractice=({topic,question,rows})=>{
 const vocabulary=(title,block,fil=false)=>{
  topic(fil?'Filipino':'English',title,fil?'Hanapin ang kilos o bunga na nagpapaliwanag sa salita.':'Use the action or consequence in the sentence to predict the meaning before reading the choices.',fil?'Subukang ipalit ang sagot sa orihinal na pahayag.':'Check that the replacement preserves the direction of the action.')
  const lines=block.trim().split('\n').map(s=>s.split('|'))
  lines.forEach(([word,meaning,context,clue],i)=>{
   const alternatives=[1,4,7].map(k=>lines[(k+i)%lines.length][1])
   question(context+(fil?' Ano ang kahulugan ng ':' What does ')+ '“'+word+'”'+(fil?' dito?':' mean here?'),meaning,alternatives,clue+(fil?' Sa kontekstong ito, ang “'+word+'” ay nangangahulugang “'+meaning+'”.':' Here “'+word+'” means “'+meaning+'”.'))
  })
 }
 vocabulary('Decisions and deadlines',`
defer|postpone|The board will defer the vote until the missing figures arrive.|The vote will still take place, but at a later time. A permanent cancellation would rule it out entirely.
rescind|withdraw|Officials voted to rescind the order, which will no longer have any force.|The order had been in effect. Ending its force reverses the earlier decision.
ratify|formally approve|After negotiators signed a draft, the members met to ratify it by a binding vote.|The negotiators already agreed on a draft. The members supply the final formal consent.
expedite|speed up|To expedite payment, staff now check invoices on arrival instead of waiting a week.|Removing a week of waiting reduces the processing time.
allocate|assign for a purpose|The treasurer will allocate half the fund to repairs and half to training.|The two shares are each given a specific use. No new money is being raised.
amend|revise|The committee will amend the policy by replacing just its second paragraph.|Most of the policy survives. A limited change to its wording is a revision.
waive|give up the right to require|The clinic will waive the fee for children, who may enter without paying.|The charge normally applies, but the clinic chooses to forgo collecting it for this group.
retain|keep|Please retain the original and send us only the duplicate.|The duplicate leaves your possession. The original stays with you.
disclose|make known|The panel will disclose the rankings by publishing them tomorrow.|Publication makes previously unavailable information visible to others.
suspend|temporarily halt|The office will suspend processing during repairs and resume it on Tuesday.|Resume signals that an activity already underway will stop for a limited period.
`)
 vocabulary('Reading an audit report',`
discrepancy|mismatch|A discrepancy appeared when the ledger showed 95 bags but the warehouse held 89.|The two counts should agree. The six-bag difference is what the auditor noticed.
surplus|excess|After all 40 desks received a lamp, the remaining five formed a surplus.|The requirement was fully met and five items were left over.
deficit|shortfall|With ₱800 on hand and ₱950 due, the unit faced a deficit.|Subtract the available amount from the amount owed. The unit lacks ₱150.
estimate|approximation|Our estimate was 500 visitors, though the exact count later came to 487.|The first figure was a prediction made before an exact tally was available.
anomaly|unusual observation|One reading of 900 was an anomaly among readings between 10 and 15.|The isolated value falls far outside the usual range. Its cause still needs investigation.
liability|financial obligation|The unpaid loan appears as a liability on the balance sheet.|The borrower still owes money. Repayment is an obligation of the borrower.
inventory|itemized stock list|The inventory names every tool and gives the quantity on each shelf.|The document describes what is held and how many units are available.
variance|difference|The budget report shows a variance of ₱60 between planned and actual spending.|The report compares two amounts. In this budget context the amount measures their gap.
remittance|money sent|The family received a remittance when their daughter transferred part of her salary home.|The transfer moves funds from the daughter to her family.
receipt|proof of payment|The cashier issued a receipt showing the date and amount paid.|The payment has already taken place. The document is evidence of that transaction.
`)
 vocabulary('Qualifying a claim',`
tentative|subject to change|Our tentative date is June 3, but the venue has yet to confirm.|An unresolved booking means the date may still move.
mandatory|required|The briefing is mandatory, so every recruit must attend.|The phrase “must attend” removes individual choice.
redundant|unnecessarily repetitive|A second identical paragraph made the memo redundant.|The second paragraph repeats information without adding anything.
ambiguous|open to more than one interpretation|The phrase was ambiguous because readers could reasonably understand it in two different ways.|Two plausible readings prevent a single clear interpretation.
impartial|unbiased|The impartial judge applied the same standards to both teams despite knowing one captain.|The personal connection did not influence the criteria used.
obsolete|no longer in use|These forms became obsolete when a new system permanently replaced them.|A permanent replacement puts the old forms out of current use.
feasible|practical to carry out|With enough staff, time and funds, the proposal is now feasible.|The resources needed to implement the proposal are available.
scarce|in short supply|Clean water was scarce and each household received only one pail.|Rationing indicates a limited amount relative to demand.
negligible|too small to matter|The one-cent change was negligible in a million-peso budget.|Scale matters. One cent has almost no effect on a total that large.
uniform|consistent across cases|Fees were uniform, with every branch charging the same amount.|The amount does not vary by location. The word describes consistency.
`)
 vocabulary('Records and evidence',`
corroborate|support with additional evidence|Two independent logs corroborate the witness account by placing the truck there at noon.|Both records agree with the witness on the key detail of time.
redact|conceal sensitive parts of|Staff redact the report by blacking out personal numbers before release.|The report is released while particular details are hidden.
compile|collect into one work|Researchers compile local surveys into a single national report.|Several separate inputs become one document.
authenticate|verify the genuineness of|Experts authenticate the seal by comparing it with a known original.|The comparison establishes whether the seal is genuine.
retrieve|bring back|Use the tracking number to retrieve a box from storage.|The box is already stored. The number helps locate it and bring it out.
classify|group by category|Clerks classify letters as complaints, requests or suggestions.|Each letter is assigned to a group based on its purpose.
rectify|correct|Please rectify the entry by replacing the wrong birth year with the right one.|The instruction fixes an existing error.
circulate|distribute|The secretary will circulate the memo by sending a copy to every branch.|The action puts the document into the hands of multiple readers.
condense|shorten|Editors will condense the lengthy report into a one-page brief.|The page limit requires a shorter version preserving the main points.
archive|store for future reference|We archive old minutes so researchers can consult them years later.|Later access depends on preserving records over time.
`)
 vocabulary('Working with the public',`
accommodate|make room for|The hall can accommodate 80 visitors because it has 80 seats.|The seating capacity limits the number of people the hall can hold.
delegate|entrust to another person|The chief will delegate the inspection to her deputy while she is away.|Responsibility for performing the task passes to the deputy.
resolve|settle|The parties met to resolve their dispute and left with a signed settlement.|The agreement brings the disagreement to an end.
clarify|make easier to understand|Please clarify the rule by giving an example for first-time applicants.|An example can remove confusion about how the rule works.
solicit|ask for|We will solicit feedback by inviting residents to send suggestions.|Residents are being invited to provide something voluntarily.
acknowledge|confirm receipt of|Kindly acknowledge this message with a brief reply that it reached you.|The sender wants evidence of delivery. Agreement with the contents is unnecessary.
reimburse|pay back|The office will reimburse Lea for the fare she paid from her own pocket.|Lea advanced her own funds. The payment returns that expense to her.
accompany|go with|An aide will accompany the visitor from the lobby to the interview room.|Both people travel to the room together.
notify|inform|We will notify applicants of the result by text message.|The text communicates a decision to those concerned.
deter|discourage|The posted penalty aims to deter littering by making people think twice.|The intended effect is fewer violations because of a possible consequence.
`)
 vocabulary('Planning and risk',`
mitigate|reduce the severity of|Sandbags helped mitigate flood damage even though some water entered.|Some damage remained, so the measure reduced the impact without eliminating it.
anticipate|expect in advance|Planners anticipate a crowd and have arranged extra seating before registration opens.|Preparations occur before the predicted visitors arrive.
monitor|track over time|Nurses monitor room temperature by recording it every hour.|Repeated measurements allow staff to follow changes.
prioritize|give first attention to|The crew will prioritize blocked roads before repainting signs.|The order of tasks gives road clearance greater urgency.
assess|evaluate|Inspectors assess the damage by rating each structure against a checklist.|The checklist gives inspectors a basis for judgment.
exacerbate|make worse|A second leak could exacerbate the shortage by draining the last tank.|The original shortage becomes more severe if the remaining supply is lost.
avert|prevent|Timely repairs helped avert a collapse that would otherwise have occurred.|The collapse never took place because the intervention came in time.
isolate|separate|Technicians isolate the faulty unit by disconnecting it from the rest of the network.|Disconnection removes the unit from contact with the other components.
replenish|refill|Staff replenish the empty shelves with supplies from the warehouse.|The shelves regain the stock that was used up.
sustain|maintain over time|A reserve fund helped sustain operations throughout the long closure of the main building.|Operations continued for the entire period because resources remained available.
`)
 topic('English','Parallel structure and modifiers','Find matching roles in a list or comparison. Read each part with the shared opening words.','The noun following an introductory action should usually perform that action.')
 rows(`
The clerk checks names, stamps forms and ___ copies.|files|filing|to file|file|The singular clerk performs three present-tense actions. Match checks and stamps with files.
The new process is faster ___ the old one.|than|then|that|as|Faster signals a comparison, which takes than. Then would indicate a point in time or the next event.
She prefers walking ___ driving.|to|than|over to|from|The standard pattern is prefer one activity to another. Both activities here are expressed as gerunds.
After reading the letter, ___.|Mila called the sender|the phone rang|a reply was necessary|the deadline seemed close|Mila can perform the opening action of reading. The other subjects would leave the modifier without a suitable reader.
The goal is to reduce delays and ___ accuracy.|improve|improving|improved|improves|The two verbs share the infinitive marker to. Read them separately as to reduce and to improve.
The forms are easy to read but difficult ___.|to complete|completed|completes|completion|The second adjective needs an infinitive like the first. Pair easy to read with difficult to complete.
The team worked both quickly and ___.|carefully|care|careful|carefulness|Both words modify worked. The adverb carefully matches the adverb quickly.
The new printer uses less ink and ___ sheets per job.|fewer|fewest|little|least|Sheets are countable, so use the comparative fewer. Ink is measured as a mass and takes less.
The cost of the new route exceeds ___ of the old route.|that|those|them|these|The comparison is between two costs. That stands for the singular noun cost and avoids comparing a cost with a route.
While inspecting the roof, ___.|the engineer spotted a crack|a crack appeared|the ladder slipped|the rain stopped|The engineer performs the inspection. Placing that person immediately after the introductory phrase makes the actor clear.
`)
 topic('English','Reading limits and exceptions','Distinguish the stated rule from a guess about what usually happens.','Test the boundary case whenever a notice says at least, before or only.')
 rows(`
The gate opens at 8 and closes at noon. Entry ends 15 minutes before closing. When does entry end?|11:45 AM|11:15 AM|12:15 PM|8:15 AM|Count back 15 minutes from 12 noon. The opening time is irrelevant to the entry cutoff.
Only registered delegates may vote. Toni voted in compliance with the rule. What follows?|Toni registered|Toni won|All delegates voted|Toni chaired the meeting|Registration is required for a valid vote. The rule says nothing about turnout, roles or results.
A grant covers tuition only. Which charge is covered?|Tuition|Board|Transport|Books|Only restricts coverage to the named charge. The other expenses may support study but fall outside that category.
The office accepts up to three attachments. Which submission exceeds the limit?|Four files|Three files|Two files|One file|Up to includes the endpoint of three. Four is the first count above the maximum.
The first workshop was canceled. The second went ahead online. Which statement is accurate?|One workshop took place online|Both were canceled|Both moved online|Neither was scheduled|The second workshop occurred in a different format. Cancellation applies solely to the first event.
The room is reserved from 2 PM until 4 PM. Which time falls strictly inside the reservation?|3 PM|1 PM|4 PM|5 PM|Three falls between two and four. Four marks the end and the question excludes endpoints.
Applicants need at least two references. Which number is insufficient?|One|Two|Three|Four|At least sets an inclusive lower bound. Two meets it exactly and only one falls below it.
The service operates daily except Wednesday. Which day has no service?|Wednesday|Tuesday|Thursday|Sunday|The exception removes one day from the daily schedule. The text gives no separate weekend restriction.
A receipt proves payment but does not guarantee admission. Jo has a valid receipt. What is established?|Jo paid|Jo entered|Jo received a refund|Jo reserved a seat|The first clause defines what the document proves. The second explicitly limits what can be inferred about entry.
The survey sampled only night workers. Which group was directly studied?|Night workers in the sample|All residents|All daytime workers|Every employed person|The sample identifies who answered the survey. Extending its results to everyone would require further evidence.
`)
 vocabulary('Mga kilos sa tanggapan',`
ilakip|isama|Pakilakip ang resibo sa ulat upang magkasama ang dalawang dokumento.|Dapat na magkasama ang ulat at resibo sa pagsusumite.
ipagpaliban|itakda sa ibang araw|Napagpasiyahang ipagpaliban ang pulong mula Lunes hanggang Biyernes.|May bago nang araw para sa pulong kaya hindi ito tuluyang kinansela.
suriin|tingnang mabuti|Bago pumirma, suriin ang bawat halaga upang makita ang maling bilang.|Kailangang busisiin ang mga bilang para matuklasan ang pagkakamali.
ipamahagi|ibigay sa marami|Inatasan siyang ipamahagi ang tig-isang kopya sa mga kalahok.|Maraming tatanggap at bawat isa ay bibigyan ng kopya.
isauli|ibalik|Dapat isauli sa aklatan ang hiniram na aklat sa takdang araw.|Sa aklatan muling mapupunta ang bagay na pansamantalang hiniram.
itama|iwasto|Gumamit ng bagong tala upang itama ang maling baybay ng pangalan.|May mali sa dating tala na kailangang palitan ng wastong baybay.
itago|ingatan para magamit muli|Itago ang katibayan dahil kailangan ito sa susunod na pagbisita.|May paggagamitan pa ng dokumento kaya dapat itong maingatan.
itala|isulat sa rekord|Pakitala sa logbook ang oras ng pagdating ng bisita.|Ang logbook ang paglalagyan ng impormasyong nais matandaan.
ipabatid|ipaalam|Kailangang ipabatid sa mga residente ang bagong iskedyul sa pamamagitan ng radyo.|Sa radyo maririnig ng mga residente ang impormasyong dapat nilang malaman.
aprubahan|pagtibayin|Matapos ang botohan, nagpasiya ang lupon na aprubahan ang panukala upang maipatupad ito.|Ang pagsang-ayon ng lupon ang nagbigay-daan sa pagpapatupad.
`,true)
 vocabulary('Paglalarawan sa serbisyo',`
masinop|maingat at maayos|Masinop si Nena sa mga papeles kaya madaling makita ang bawat kasulatan sa tamang lalagyan.|Ang paglalagay sa tamang lugar ang dahilan kung bakit madaling mahanap ang mga papel.
agarang|kailangang gawin kaagad|Humingi ng agarang tulong ang mga nasalanta dahil hindi na sila makapaghihintay.|Ipinakikita ng sitwasyon na mahalaga ang bawat sandali.
kusang-loob|walang pamimilit|Kusang-loob ang pagtulong ni Ben kahit walang nag-utos sa kaniya.|Sariling pasiya ni Ben ang pagkilos at walang nagpilit sa kaniya.
pansamantala|may hangganan ang bisa|Pansamantala ang paglipat sa silid na ito habang inaayos ang dating tanggapan.|May tiyak na pangyayaring magtatapos sa paggamit ng bagong silid.
salat|kapos|Salat sa tubig ang lugar kaya mahigpit ang rasyon sa bawat pamilya.|Kailangang limitahan ang hatian dahil kakaunti ang suplay.
hayag|bukas sa kaalaman ng lahat|Hayag ang resulta dahil nakapaskil ito sa plaza para mabasa ng sinuman.|Ang resulta ay makikita ng publiko at walang itinakdang piling mambabasa.
pantay|pare-pareho|Pantay ang hatian dahil tiglilimang kilo ang natanggap ng bawat pamilya.|Iisa ang dami ng natanggap ng lahat ng pamilya.
masalimuot|komplikado|Masalimuot ang proseso dahil maraming hakbang at magkakaugnay na tuntunin.|Ang dami at ugnayan ng mga hakbang ang nagpapahirap sa proseso.
maaasahan|mapagkakatiwalaan|Maaasahan si Lita dahil lagi niyang tinutupad ang kaniyang pangako.|Ang palagiang pagtupad sa pangako ang batayan ng tiwala sa kaniya.
mabisa|nakakamit ang layunin|Mabisa ang bagong paraan dahil nabawasan ang pila gaya ng inaasahan.|Ang inaasahang bunga ay aktuwal na nakamit sa bagong paraan.
`,true)
 topic('Filipino','Pag-unawa sa mga tuntunin','Tukuyin kung sino ang sakop ng tuntunin at kung kailan ito umiiral.','Bigyang-pansin ang lamang, maliban at hindi bababa.')
 rows(`
Bukas ang tanggapan tuwing Lunes hanggang Biyernes maliban sa mga pista opisyal. Alin ang tiyak na sarado?|Sabado|Karaniwang Lunes|Karaniwang Martes|Karaniwang Huwebes|Hanggang Biyernes lamang ang regular na serbisyo. Wala sa saklaw ang Sabado kahit walang pista opisyal.
Tatanggap ng hindi bababa sa limang kalahok bawat pangkat. Ano ang pinakamaliit na bilang na maaari?|Lima|Apat|Anim|Pito|Ang limang kalahok ay pasok na sa tuntunin. Mas kaunti rito ang hindi tatanggapin.
Dalawang sipi lamang ang kailangan. Ilang sipi ang sobra kung lima ang dala?|Tatlo|Dalawa|Apat|Lima|Ibawas ang dalawang kailangan sa limang dala. Ang natitirang tatlo ang lampas sa hinihingi.
Bago kunin ang kard, ipakita ang resibo. Ano ang dapat mauna sa dalawang kilos?|Pagpapakita ng resibo|Pagkuha ng kard|Pag-uwi|Pagpunit ng resibo|Ang salitang bago ang nagpapakita ng pagkakasunod. Kailangang maipakita muna ang resibo upang makuha ang kard.
Libre ang sakay para sa mga batang wala pang pitong taon. Sino ang pasok sa tuntunin?|Anim na taong gulang|Pitong taong gulang|Walong taong gulang|Siyam na taong gulang|Ang wala pang pito ay mas bata sa pitong taon. Hindi sakop ang batang sumapit na sa ikapitong kaarawan.
Ililipat sa silid B ang pulong kung uulan. Umulan at sinunod ang abiso. Saan ang pulong?|Silid B|Silid A|Plaza|Pasilyo|Natupad ang kondisyon na pag-ulan kaya susundin ang nakasaad na paglipat sa silid B.
Mula alas-diyes, magpapahinga nang tatlumpung minuto. Kailan babalik sa trabaho?|Alas-diyes y medya|Alas-onse|Alas-nuwebe|Alas-dose|Kalahating oras ang tatlumpung minuto. Idagdag ito sa alas-diyes upang makuha ang oras ng pagbabalik.
Tanging may tiket ang makapapasok. Nakapasok si Rosa ayon sa patakaran. Ano ang tiyak?|May tiket si Rosa|Libre ang tiket|Unang dumating si Rosa|May kasama si Rosa|Kailangan ang tiket sa pagpasok. Walang datos tungkol sa halaga, kasama o oras ng pagdating ni Rosa.
Hanggang dalawang aklat ang maaaring hiramin ng bawat isa. Alin ang lampas sa limitasyon?|Tatlong aklat|Dalawang aklat|Isang aklat|Walang aklat|Kasama sa pinapayagan ang mismong bilang na dalawa. Tatlo lamang sa mga pagpipilian ang higit dito.
Dahil sa baha, kinansela ang biyahe sa umaga. Walang anunsiyo para sa hapon. Ano ang tiyak?|Walang biyahe sa umaga|Tuloy ang biyahe sa hapon|Walang biyahe buong araw|Sa gabi lamang bumaha|Ang pagkansela ay para lamang sa umaga ayon sa teksto. Hindi sapat ang katahimikan tungkol sa hapon upang matiyak ang mangyayari.
`)
}
