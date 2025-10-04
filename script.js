// ---------- CLOCK + GREETING SYSTEM ----------

function updateTimeAndGreeting() {
  const timeElement = document.getElementById("time");
  const greetElement = document.getElementById("greet");

  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Format time in HH:MM:SS AM/PM
  const formattedTime = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  timeElement.textContent = formattedTime;

  // Greeting logic
  let greeting = "";
  let emoji = "";
  let bgColor = "";

  if (hours < 12) {
    greeting = "Good Morning";
    emoji = "☀️";
    bgColor = "linear-gradient(135deg, #a1c4fd, #c2e9fb)";
  } else if (hours < 17) {
    greeting = "Good Afternoon";
    emoji = "🌤️";
    bgColor = "linear-gradient(135deg, #f6d365, #fda085)";
  } else if (hours < 20) {
    greeting = "Good Evening";
    emoji = "🌙";
    bgColor = "linear-gradient(135deg, #667db6, #0082c8)";
  } else {
    greeting = "Good Night";
    emoji = "🌌";
    bgColor = "linear-gradient(135deg, #a8b6d0ff, #759ccaff)";
  }

  greetElement.textContent = `${greeting} Asim ${emoji}`;
  document.body.style.background = bgColor;
}

// Update every second
setInterval(updateTimeAndGreeting, 1000);

// Run immediately on page load
updateTimeAndGreeting();
// ---------- TO-DO LIST FUNCTIONALITY ----------

// Get elements
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add new task
addBtn.addEventListener("click", () => {
  const taskText = todoInput.value.trim();
  if (taskText === "") return; // ignore empty
  const task = { text: taskText, id: Date.now() };
  tasks.push(task);
  saveTasks();
  renderTasks();
  todoInput.value = "";
});

// Delete task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render all tasks
function renderTasks() {
  todoList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => deleteTask(task.id);

    li.appendChild(delBtn);
    todoList.appendChild(li);
  });
}
// ---------- WEATHER WIDGET ----------

const apiKey = "aeae61b64f4690ba6680f45c35ca4436"; 
const locationEl = document.getElementById("location");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");

function getWeather(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const city = data.name;
      const temp = Math.round(data.main.temp);
      const condition = data.weather[0].main;

      locationEl.textContent = city;
      tempEl.textContent = `${temp}°C`;
      conditionEl.textContent = condition;
    })
    .catch((err) => {
      console.error("Error fetching weather:", err);
      locationEl.textContent = "Unavailable";
      tempEl.textContent = "--°";
      conditionEl.textContent = "Error";
    });
}

// Get user location
function detectLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        getWeather(lat, lon);
      },
      (error) => {
        console.error("Location access denied:", error);
        locationEl.textContent = "Permission denied";
      }
    );
  } else {
    locationEl.textContent = "No GPS Support";
  }
}

// Run on load
detectLocation();
// ---------- QUOTE GENERATOR ----------

const quoteEl = document.getElementById("quote");
const newQuoteBtn = document.getElementById("new-quote");

async function fetchQuote() {
  try {
    // Fetch quote from DummyJSON API (works globally)
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    const quote = data.quote;
    const author = data.author;

    // Display the quote and author
    quoteEl.textContent = `"${quote}" — ${author}`;
  } catch (error) {
    console.error("Error fetching quote:", error);
    quoteEl.textContent = "Could not load quote. Try again!";
  }
}

// Add click listener for new quote button
newQuoteBtn.addEventListener("click", fetchQuote);

// Fetch one quote automatically when page loads
fetchQuote();



// Event listener for button
newQuoteBtn.addEventListener("click", fetchQuote);

// Fetch first quote on load
fetchQuote();
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  // User message
  addMessage(message, "user");
  userInput.value = "";

  // Bot reply with typing delay
  setTimeout(() => {
    const reply = getBotReply(message.toLowerCase());
    simulateTyping(reply);
  }, 600);
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Typing effect
function simulateTyping(replyText) {
  const typingMsg = document.createElement("div");
  typingMsg.classList.add("message", "bot");
  typingMsg.textContent = "Typing...";
  chatBox.appendChild(typingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;

  setTimeout(() => {
    typingMsg.remove();
    addMessage(replyText, "bot");
  }, 1000);
}

function getBotReply(input) {
  if (input.includes("hello") || input.includes("hi")) 
    return "Hey there! 👋 How's your day going?";
  if (input.includes("how are you")) 
    return "I'm just a bunch of JavaScript code, but I'm feeling awesome 😄";
  if (input.includes("html")) 
    return "HTML (HyperText Markup Language) builds the structure of webpages 🧱";
  if (input.includes("css")) 
    return "CSS (Cascading Style Sheets) adds beauty, colors, and layout 🎨";
  if (input.includes("javascript") || input.includes("js")) 
    return "JavaScript adds interactivity to webpages ⚡ — like me!";
  if (input.includes("react")) 
    return "React is a JavaScript library for building user interfaces.";
  if (input.includes("weather")) 
    return "You can check today's weather in the Weather section above.";
  if (input.includes("motivation")) 
    return "“Push yourself, because no one else is going to do it for you.” ";
  if (input.includes("joke")) 
    return "Why did the developer go broke? Because he used up all his cache ";
  if (input.includes("time")) 
    return `Right now it's ${new Date().toLocaleTimeString()}`;
  if (input.includes("bye") || input.includes("goodbye")) 
    return "Goodbye! Come back anytime!";
  return "Hmm... I’m not sure about that. Try asking about HTML, CSS, JS, or motivation!";
}

