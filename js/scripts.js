/* /js/scripts.js of github Silus-Counter-Romy for Silus-Counter-Romy.bauska.org */
/* 1st Friday of Feb, 2027 = 0 (0 hours approx)
*/
let counter = 1000;
/* 1st 1,000 12/25/2026
  all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('clicker').onclick = count;
})
