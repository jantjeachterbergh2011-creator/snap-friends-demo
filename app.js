const chatRows = [...document.querySelectorAll(".chat-row")];
const friendSearch = document.querySelector("#friendSearch");
const searchToggle = document.querySelector("#searchToggle");
const searchBox = document.querySelector("#searchBox");
const chatName = document.querySelector("#chatName");
const chatStatus = document.querySelector("#chatStatus");
const chatAvatar = document.querySelector("#chatAvatar");
const conversationPane = document.querySelector(".conversation-pane");
const conversation = document.querySelector("#conversation");
const composer = document.querySelector("#composer");
const messageInput = document.querySelector("#messageInput");
const sendButton = document.querySelector(".send-button");
const toast = document.querySelector("#toast");
const authScreen = document.querySelector("#authScreen");
const phoneShell = document.querySelector("#phoneShell");
const authForm = document.querySelector("#authForm");
const authTitle = document.querySelector("#authTitle");
const authSubtitle = document.querySelector("#authSubtitle");
const authSubmit = document.querySelector("#authSubmit");
const authSwitch = document.querySelector("#authSwitch");
const switchPrompt = document.querySelector("#switchPrompt");
const switchAction = document.querySelector("#switchAction");
const nameField = document.querySelector("#nameField");
const usernameLabel = document.querySelector("#usernameLabel");
let signupMode = false;

authSwitch.addEventListener("click", () => {
  signupMode = !signupMode;
  authTitle.textContent = signupMode ? "Sign Up" : "Log In";
  authSubtitle.textContent = signupMode ? "to start with Snapchat" : "to continue to Ads Manager";
  authSubmit.textContent = signupMode ? "Sign Up" : "Log In";
  switchPrompt.textContent = signupMode ? "Already have an account?" : "New To Snapchat?";
  switchAction.textContent = signupMode ? "Log In" : "Sign Up";
  nameField.hidden = !signupMode;
  usernameLabel.textContent = signupMode ? "Email" : "Username or Email";
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  authScreen.hidden = true;
  phoneShell.hidden = false;
  showToast(signupMode ? "Account created" : "Welcome back");
});

document.querySelector("#forgotButton").addEventListener("click", () => {
  showToast("Password reset");
});

const avatars = {
  "Maya Chen": ["MC", "avatar-maya"],
  "Liam Wright": ["LW", "avatar-liam"],
  "Sofia Reyes": ["SR", "avatar-sofia"],
  "Noah Kim": ["NK", "avatar-noah"],
  "Ella Brooks": ["EB", "avatar-ella"]
};

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

chatRows.forEach((row) => {
  row.addEventListener("click", () => {
    chatRows.forEach((item) => item.classList.remove("active"));
    row.classList.add("active");

    const name = row.dataset.name;
    const [initials, avatarClass] = avatars[name];
    chatName.textContent = name;
    chatStatus.textContent = row.dataset.status;
    chatAvatar.textContent = initials;
    chatAvatar.className = `header-avatar ${avatarClass}`;
    messageInput.placeholder = `Chat with ${name.split(" ")[0]}`;
    conversationPane.classList.add("open");
  });
});

searchToggle.addEventListener("click", () => {
  searchBox.classList.toggle("open");
  if (searchBox.classList.contains("open")) friendSearch.focus();
});

friendSearch.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  chatRows.forEach((row) => {
    row.hidden = !row.dataset.name.toLowerCase().includes(query);
  });
});

messageInput.addEventListener("input", () => {
  sendButton.classList.toggle("visible", messageInput.value.trim().length > 0);
});

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  const message = document.createElement("div");
  message.className = "message sent";
  message.innerHTML = `<span class="bubble"></span><time>Now</time>`;
  message.querySelector(".bubble").textContent = text;
  conversation.appendChild(message);
  messageInput.value = "";
  sendButton.classList.remove("visible");
  conversation.scrollTop = conversation.scrollHeight;
});

document.querySelector(".back-button").addEventListener("click", () => {
  conversationPane.classList.remove("open");
});

document.querySelectorAll(".nav-icon").forEach((button) => {
  button.addEventListener("click", () => {
    if (!button.dataset.tab) return;
    document.querySelectorAll(".nav-icon").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".story-item").forEach((story) => {
  story.addEventListener("click", () => showToast(`${story.dataset.name} opened`));
});

document.querySelector("#newChat").addEventListener("click", () => showToast("New Chat"));
document.querySelector(".camera-button").addEventListener("click", () => showToast("Camera"));
document.querySelector(".mic-button").addEventListener("click", () => showToast("Hold to record"));
