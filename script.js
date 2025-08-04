// === QUIZ SECTION ===
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Saturn", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answer: "Pacific"
    },
    {
        question: "what is the part of OOP's?",
        options: ["Extend", "Implement", "polyMorphism", "HashSet"],
        answer: "polyMorphism"
    },
    {
        question: "which language is mostly used in backend?",
        options: ["C", "HTML", "NodeJs", "C#"],
        answer: "NodeJs"
    }
];

let currentQuestionIndex = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
    const current = questions[currentQuestionIndex];
    questionEl.textContent = current.question;
    optionsEl.innerHTML = "";

    current.options.forEach(option => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        optionsEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = questions[currentQuestionIndex].answer;
    if (selected === correct) {
        alert("✅ Correct!");
    } else {
        alert("❌ Wrong! Correct answer is " + correct);
    }
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
    loadQuestion();
});

loadQuestion();

// === WEATHER SECTION ===
async function getWeather() {
    const city = document.getElementById("city-input").value.trim();
    const apiKey = "5504e5cdadd0375a57b0e863837ea325"; // Replace with your OpenWeatherMap API key
    const resultDiv = document.getElementById("weather-result");

    if (!city) {
        resultDiv.innerHTML = "❗ Please enter a city name.";
        return;
    }

    try {
        resultDiv.innerHTML = "🔄 Loading...";
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await res.json();

        if (data.cod === 200) {
            resultDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 Temp: ${data.main.temp}°C</p>
        <p>🌥 Weather: ${data.weather[0].description}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
        } else {
            resultDiv.innerHTML = `❗ City not found.`;
        }
    } catch (error) {
        resultDiv.innerHTML = "❌ Failed to fetch weather.";
    }
}