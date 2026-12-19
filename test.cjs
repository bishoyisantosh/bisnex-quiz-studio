const {parseBank,shuffle}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=parseBank("Q|A|B|C|D|4|Explanation");check(a[0].correct===3&&a[0].options.length===4);check(shuffle([1,2,3],()=>0).join() === "2,3,1");
console.log("Passed "+count+" assertions.");
