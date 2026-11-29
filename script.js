const screens = [...document.querySelectorAll(".screen")];
const visitor = { name: "", vibe: "", reason: "" };

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function chooseFrom(containerId, buttonSelector, nextButtonId, property) {
  const container = document.getElementById(containerId);
  const nextButton = document.getElementById(nextButtonId);

  container.querySelectorAll(buttonSelector).forEach(button => {
    button.addEventListener("click", () => {
      container.querySelectorAll(buttonSelector).forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      visitor[property] = button.dataset.choice;
      nextButton.disabled = false;
    });
  });
}

chooseFrom("vibe-choices", ".choice", "vibe-next", "vibe");
chooseFrom("activity-choices", ".activity", "activity-next", "reason");

document.getElementById("enter-btn").addEventListener("click", () => showScreen("vibe-screen"));
document.getElementById("vibe-next").addEventListener("click", () => showScreen("activity-screen"));
document.getElementById("activity-next").addEventListener("click", () => showScreen("name-screen"));

const nicknameIdeas = [
  "Captain Unsupervised",
  "The CEO of Side Quests",
  "Professor Plot Twist",
  "Lord of the Unnecessary",
  "The Human Loading Screen",
  "Chief Vibe Disturber"
];

document.getElementById("name-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("visitor-name");
  const name = input.value.trim();

  if (!name) {
    input.focus();
    return;
  }

  visitor.name = name;
  document.getElementById("loading-message").textContent = `Preparing a highly questionable experience for ${name}...`;
  showScreen("loading-screen");

  window.setTimeout(() => {
    const nickname = nicknameIdeas[Math.floor(Math.random() * nicknameIdeas.length)];
    document.getElementById("reveal-title").textContent = `Oh. It's you, ${visitor.name}.`;
    document.getElementById("nickname").textContent = nickname;
    document.getElementById("roast-copy").textContent =
      `${visitor.name}, you walked into a website called Njabs' Space, selected "${visitor.vibe}", announced "${visitor.reason}", and still trusted the process. Your confidence is impressive. Your judgement, however, is currently being investigated.`;
    document.getElementById("receipt-vibe").textContent = visitor.vibe;
    document.getElementById("receipt-reason").textContent = visitor.reason;
    document.getElementById("appeal-copy").textContent =
      `${visitor.name}, your appeal has been reviewed by three imaginary experts. All three agreed that you need to log off and reflect on your decisions.`;
    document.body.classList.add("revealed");
    showScreen("reveal-screen");
  }, 2600);
});

document.getElementById("more-btn").addEventListener("click", () => showScreen("appeal-screen"));

document.getElementById("restart-btn").addEventListener("click", () => {
  visitor.name = "";
  visitor.vibe = "";
  visitor.reason = "";
  document.body.classList.remove("revealed");
  document.getElementById("name-form").reset();
  document.querySelectorAll(".selected").forEach(item => item.classList.remove("selected"));
  document.getElementById("vibe-next").disabled = true;
  document.getElementById("activity-next").disabled = true;
  showScreen("welcome-screen");
});

document.getElementById("year").textContent = new Date().getFullYear();
