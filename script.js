const adviceId = document.getElementById("advice-id");
const adviceDisplay = document.getElementById("advice-display");

async function fetchData() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    adviceId.innerHTML = `#${data.slip.id}`;
    adviceDisplay.innerHTML = `" ${data.slip.advice} "`;
  } catch (error) {
    throw new Error("error");
  }
}
document
  .getElementById("generate-quote-btn")
  .addEventListener("click", fetchData);
