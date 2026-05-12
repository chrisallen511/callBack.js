
// Variables
let intervalID; // To store the interval ID
let counter = 0; // To keep track of the counter value

// Start Counter Function
function startCounter() {
  if (!intervalID) {
    intervalID = setInterval(function () {
      counter++;
      console.log("Counter:", counter);
    }, 1000);
  }
}

// Stop Counter Function
function stopCounter() {
  clearInterval(intervalID);
  intervalID = null;
  console.log("Counter stopped.");
}
 
// Button References
let startButton = document.getElementById("start");
let stopButton = document.getElementById("stop");

// Event Listeners
startButton.addEventListener("click", startCounter);
stopButton.addEventListener("click", stopCounter);
