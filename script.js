const dayEl = document.getElementById("day");
const hoursEl = document.getElementById("hours");
const minuteEl = document.getElementById("minute");
const secEl = document.getElementById("second");

const resultDay = new Date("Jul 20, 2026 00:00:00").getTime();

dateUpdate();
function dateUpdate() {
  const now = new Date().getTime();
  const gap = resultDay - now;

  const second = 1000;
  const minute = second * 60;
  const hours = minute * 60;
  const day = hours * 24;

  const d = Math.floor(gap/day);
  const h = Math.floor((gap%day)/hours);
  const m = Math.floor((gap%hours)/minute);
  const s = Math.floor((gap%minute)/second);
  dayEl.innerHTML = d;
  hoursEl.innerHTML = h;
  minuteEl.innerHTML=m;
  secEl.innerHTML = s;
  setTimeout(dateUpdate, 1000)

}