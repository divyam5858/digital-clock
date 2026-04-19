setInterval(() => {
  let date = new Date();
  let hrs = document.getElementById("hours");
  let min = document.getElementById("minutes");
  let seconds = document.getElementById("seconds");
  let milliseconds = document.getElementById("milliseconds");
  let timeline = document.getElementById("timeline");

  hour = date.getHours();
//   hour = 13;
  minute = date.getMinutes();
  sec = date.getSeconds();
  ms = date.getMilliseconds();

  if (hour >= 0 && hour < 12) {
    timeline.innerHTML = "AM";
  } else {
    hour -= 12;
    timeline.innerHTML = "PM";
  }

  hrs.innerHTML = hour;
  min.innerHTML = minute;
  seconds.innerHTML = sec;
  milliseconds.innerHTML = ms;
}, 1000);
