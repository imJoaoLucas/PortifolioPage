// 9.1 - Create and call a JavaScript function that keeps track of the current day and time
refresh();
//9.4 - Delay one command or run a command at a specified interval
setInterval("refresh()", 1000);

function refresh() {
	var currentDay = new Date();
	var dateString = currentDay.toLocaleDateString();
	var timeString = currentDay.toLocaleTimeString();

	document.getElementById("date").innerHTML = dateString + " - " + timeString;
}


//9.6 - Include a countdown function
function countdown(start) {
  let current = start;

  const timer = setInterval(() => {
    document.getElementById("countdown").innerHTML = "Page restarting in: " + current + " be fast!";
    current--;

    if (current < 0) {
      document.getElementById("reset").click();
	  clearInterval(timer);
	  location.reload();
    }
  }, 1000);
}

countdown(60);
