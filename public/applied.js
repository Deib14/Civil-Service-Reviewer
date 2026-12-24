// Append only. Existing question numbers and the diagnostic must stay stable.
window.appliedPractice=({topic,question})=>{
 const units=['permits','reports','labels','brochures','tickets','forms','cards','folders','notices','receipts']
 const names='Alon Bituin Coral Dalisay Elm Flora Grove Harbor Island Jade Kubo Lake Mabini Narra Opal Pearl'.split(' ')
 const add=(stem,n,others,why)=>question(stem,n,others,why)
 for(let i=0;i<10;i++){
  const u=units[i],a=6+i,b=3+i,c=20+i,t=a*b
  topic('Numerical','Operations • '+u,'Write down the quantity requested. Keep the units on each line until only the requested unit remains.','Check the result by reversing the last operation.')
  add(`A printer packs ${t+2} ${u} in bundles of up to ${a}. How many bundles are needed for all of them?`,b+1,[b,b+2,a],`${t+2} = ${b} × ${a} + 2. The first ${b} bundles are full. The two loose items require one more bundle, for ${b+1} in all.`)
  add(`After a 20% price cut, a batch of ${u} costs ₱${8*c}. What was the original price in pesos?`,10*c,[8*c,12*c,9*c],`The sale price represents 80% of the original. Divide ${8*c} by 8 to get ${c} per tenth. Ten tenths cost ₱${10*c}. Adding 20% of the sale price uses the wrong base.`)
  add(`Three counters issued ${a}, ${b} and an unknown number of ${u}. Their average was ${c}. Find the missing count.`,3*c-a-b,[c,3*c,c-a],`Three counters must total 3 × ${c} = ${3*c}. The known counts total ${a+b}, leaving ${3*c-a-b}. The mean alone is not the missing count.`)
  add(`One machine prints a batch of ${u} in ${3*a} minutes, another in ${6*a}. Working independently at constant rates, how many minutes do they need together for one batch?`,2*a,[3*a,9*a,a],`In ${6*a} minutes the faster machine prints two batches and the slower one prints one. Divide ${6*a} minutes by 3 batches to get ${2*a} minutes per batch.`)
  add(`Of ${12*c} ${u}, one third are issued on Monday and one quarter of the remainder on Tuesday. How many are left?`,6*c,[5*c,8*c,3*c],`Monday leaves 2/3 × ${12*c} = ${8*c}. Tuesday uses ${2*c} of those, leaving ${6*c}. The quarter applies to the smaller stock.`)
  add(`Counts of ${u} over five days were ${c+4}, ${b}, ${a+1}, ${c}, ${a}. Find the median.`,a+1,[a,b,c],`Sort first: ${[b,a,a+1,c,c+4].join(', ')}. With five observations, the third value has two on each side, so the median is ${a+1}.`)
  add(`A courier charges ₱${c} plus ₱${b} per box of ${u}. With ₱${c+t+1}, how many whole boxes can you send at most?`,a,[a+1,a-1,t],`Set aside the flat fee first. The remaining ₱${t+1} pays for ${a} boxes at ₱${b} each with ₱1 left. That balance cannot pay for another box.`)
  add(`A supply of ${u} lasts ${2*c} days at ${a} per day. At ${2*a} per day, how many days will the same stock last?`,c,[2*c,4*c,a],`The fixed stock is ${2*c} × ${a} = ${2*c*a}. Divide by ${2*a} per day to get ${c} days. Doubling consumption halves the duration.`)
  add(`Of ${5*c} ${u}, ${2*c} are stamped and ${3*c} are dated. Exactly ${a} have both marks. How many have neither?`,a,[0,2*a,5*c-a],`Adding both groups counts ${a} twice. The union is ${2*c} + ${3*c} − ${a} = ${5*c-a}. Subtract that from ${5*c} to get ${a} unmarked items.`)
  add(`A roll for printing ${u} is ${a}.5 meters long. How many complete 25 cm strips can be cut without waste?`,4*a+2,[4*a,4*a+1,4*a+4],`Convert to centimeters first. ${a}.5 m equals ${100*a+50} cm. Each meter gives four strips and the final half meter gives two, totaling ${4*a+2}.`)
 }
 for(let i=0;i<10;i++){
  const [a,b,c,d]=names.slice(i,i+4),u=units[i],n=8+i,h=3+i
  topic('Analytical','Evidence desk • '+a,'Distinguish what must follow from what could happen. Test a proposed rule against every observation.','For a conditional, ask whether its reverse was actually given.')
  add(`Among four offices, ${a} is east of ${b}. ${c} is west of ${b}. ${d} is between ${a} and ${b}. Which is second from the east?`,d,[a,b,c],`West to east, place ${c} before ${b}, then insert ${d} between ${b} and ${a}. Reading from the east gives ${a}, ${d}, ${b}, ${c}.`)
  add(`At ${a}, a request can close only if logged. A request was logged. What follows about closure?`,'It remains uncertain',['It must be closed','It cannot be closed','It closed before logging'],`Logging is necessary for closure at ${a}. A newly logged request could still be pending, and a completed one could also be logged. Both cases fit.`)
  add(`Continue by adding successive integers: ${n}, ${n+h}, ${n+2*h+1}, ${n+3*h+3}, …`,n+4*h+6,[n+4*h+5,n+4*h+7,n+3*h+4],`Subtract adjacent terms to get ${h}, ${h+1}, ${h+2}. The next jump is ${h+3}. Adding it to ${n+3*h+3} yields ${n+4*h+6}.`)
  add(`Alternate ×2 and −${h}, starting with ×2. What follows ${n}, ${2*n}, ${2*n-h}, ${4*n-2*h}?`,4*n-3*h,[8*n-4*h,4*n-h,2*n-h],`The last step doubled ${2*n-h}. Switch back to subtraction: ${4*n-2*h} − ${h} = ${4*n-3*h}. Doubling again skips a turn.`)
  add(`${a} cleared ${3*n} of ${4*n} cases. ${b} cleared ${4*n} of ${6*n}. Which office cleared a greater fraction?`,a,[b,'Same fraction','Cannot compare'],`Cancel ${n} from both fractions. ${a} cleared 3/4 or 9/12, while ${b} cleared 4/6 or 8/12. A higher count alone does not mean a higher rate.`)
  add(`Exactly one of ${a} and ${b} will open. If ${a} opens, ${c} must open. ${c} will close for repairs all day. Which office must open?`,b,[a,c,'Neither'],`Opening ${a} would require ${c}, which is closed. That rules out ${a}. Exactly one of the pair must open, leaving ${b}.`)
  add(`Every item in tray ${a} is signed. Some ${u} are in that tray. What must follow?`,`Some ${u} are signed`,[`All ${u} are signed`,'The tray is empty','All signed items are in that tray'],`The ${u} known to be inside inherit the signature rule. The premises say nothing about those outside or about where other signed items are kept.`)
  add(`From ${a}, walk ${2*n} m north, ${h} m west, ${n} m south and ${h} m east. Where are you relative to the start?`,n+' m north',[n+' m south',2*n+' m north',h+' m west'],`The two ${h} m horizontal movements cancel. North minus south gives ${2*n} − ${n} = ${n} m north. Total walking distance would answer a different question.`)
  add(`In a line of ${3*n} people at ${b}, Ana is number ${n} from the front. What is her position from the back?`,2*n+1,[2*n,2*n-1,n],`There are ${3*n} − ${n} = ${2*n} people behind Ana. Count Ana as well when numbering from the back, giving position ${2*n+1}.`)
  add(`At ${c}, inspections repeat every ${h} days and deliveries every ${2*h+1} days. Both occur today. After how many days will they next coincide?`,h*(2*h+1),[3*h+1,2*h+1,2*h*h],`The longer interval is twice ${h} plus one. A common divisor would have to divide 1, so the intervals are coprime. Their least common multiple is ${h} × ${2*h+1} = ${h*(2*h+1)}.`)
 }
 for(let i=0;i<10;i++){
  const prefix=names[i].toUpperCase(),year=2020+i
  topic('Clerical','Register audit • '+names[i],'Apply the filing instruction before comparing records. Check dates and serials in separate passes.','For an inclusive range, count both endpoints.')
  for(let k=0;k<2;k++){
   const n=104+i*51+k*19,m=11+i+k*10,tag=prefix+'-'+n
   const date=(month,day)=>year+'-'+String(month).padStart(2,'0')+'-'+day
   const list=[date(2*k+1,m),date(2*k+1,m+1),date(2*k+5,m-1),date(2*k+5,m)]
   const j=(i+2*k)%4
   add(`File ${tag} dates from earliest to latest. Which date belongs in position ${j+1} (YYYY-MM-DD)?`,list[j],list.filter((_,p)=>p!==j),`The years match. Compare months first, then days within each month. The order is ${list.join(', ')}. Count from one to reach ${list[j]}.`)
   add(`Register ${prefix} uses serials ${n} through ${n+m}, inclusive. Two are void. How many valid serials remain?`,m-1,[m,m+1,m-2],`There are ${n+m} − ${n} + 1 = ${m+1} serials including both endpoints. Remove the two void entries to leave ${m-1}.`)
   const code=prefix.slice(0,3)+'-'+n+'-'+m
   add(`Reformat ${tag}/${m} as first three letters, serial and suffix separated by hyphens. Which is correct?`,code,[prefix.slice(0,3)+'-'+m+'-'+n,prefix.slice(0,3)+'-'+(n+1)+'-'+m,prefix.slice(0,3)+'-'+n+'-'+(m+1)],`Keep ${prefix.slice(0,3)} from ${prefix}. Copy serial ${n} before suffix ${m} without changing either number. Joining the three fields gives ${code}.`)
   const digits=String(n)+m,sum=[...digits].reduce((s,v)=>s+Number(v),0)
   add(`For ${prefix} receipt ${digits}, the check digit is the last digit of the sum of its digits. Find it.`,sum%10,[1,5,9].map(x=>(sum+x)%10),`Add the individual digits: ${[...digits].join(' + ')} = ${sum}. Keep only the units digit, ${sum%10}. Do not add the digits of the total again.`)
   const raw=[n,n+1,n+2,n+3],missing=raw[j]
   add(`Which serial is absent from ${prefix} batch ${n}–${n+3}? Logged in reverse order: ${raw.filter(v=>v!==missing).reverse().join(', ')}.`,missing,raw.filter(v=>v!==missing),`Write out the expected sequence ${raw.join(', ')}. Cross off each logged entry once. Only ${missing} remains unchecked.`)
  }
 }
}
