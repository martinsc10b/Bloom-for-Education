// Sample data. Every student is invented. Replace with a real roster and schedule later.
const ROSTER=[
 {id:'jr',first:'Jayden',last:'Rivera',grade:'Grade 7 · Advisory 7B',family:'Rivera'},
 {id:'jb',first:'Jayden',last:'Brooks',grade:'Grade 8 · Advisory 8A',family:'Brooks'},
 {id:'ms',first:'Maria',last:'Santos',grade:'Grade 7 · Advisory 7B',family:'Santos'},
 {id:'lo',first:'Luis',last:'Ortega',grade:'Grade 7 · Advisory 7B',family:'Ortega'},
 {id:'an',first:'Ana',last:'Nguyen',grade:'Grade 8 · Advisory 8A',family:'Nguyen'}];
const S=Object.fromEntries(ROSTER.map(r=>[r.id,r]));
const DAY=['Arrival','Advisory','1st period · Math','2nd period · ELA','3rd period · Science','Lunch','4th period · Social Studies','5th period · Spanish','6th period · PE','Dismissal'];
const KINDS={hw:'Homework & materials',bh:'Behavior',gd:'Good news',at:'Attendance',ot:'Other'};
const GOALS={hw:'Check the planner together every Monday, at school and at home.',bh:'A short check-in with the advisor after lunch, twice a week.',at:'A morning routine plan with the family, reviewed in two weeks.',ot:'A conversation between the advisor and the family this week.'};
let log=[
 {id:1,sid:'jr',what:'did not bring his math homework',kind:'hw',when:'1st period · Math',date:'Mon, Nov 30',by:'Ms. Daniels',status:'sent'},
 {id:2,sid:'jr',what:'helped a classmate understand fractions',kind:'gd',when:'1st period · Math',date:'Wed, Dec 2',by:'Ms. Daniels',status:'sent'},
 {id:3,sid:'jr',what:'forgot his science notebook',kind:'hw',when:'3rd period · Science',date:'Fri, Dec 4',by:'Mr. Okafor',status:'sent'},
 {id:4,sid:'ms',what:'led her group’s presentation with confidence',kind:'gd',when:'2nd period · ELA',date:'Thu, Dec 3',by:'Ms. Lee',status:'sent'},
 {id:5,sid:'an',what:'arrived after the first bell',kind:'at',when:'Arrival',date:'Tue, Dec 8',by:'Front office',status:'pending'}];
let nid=10, view=0, pick='jr';
const today='Wed, Dec 9';
const SOFT=[[/\b(was\s+)?(really\s+|very\s+|so\s+)?rude(\s+to\s+\w+)?\b/i,'was disrespectful'],[/\bargued\b/i,'had an argument with a classmate'],[/\b(got into a fight|fought)\b/i,'had a physical conflict with a classmate'],[/\bforgot\b/i,'did not bring'],[/\bwas (acting )?(crazy|wild|out of control)\b/i,'had trouble following class expectations'],[/\s+again\b/i,'']];
function soft(w){let s=w;for(const [a,b] of SOFT)s=s.replace(a,b);return s.replace(/\s{2,}/g,' ').trim();}
