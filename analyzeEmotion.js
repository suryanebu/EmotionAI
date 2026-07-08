function analyzeEmotion() {

    let mood = document.getElementById("mood").value;
    let goal = document.getElementById("goal").value;
    let result = document.getElementById("result");

    if (mood === "" || goal.trim() === "") {
        alert("Please select your mood and enter your goal.");
        return;
    }

    let message = "";

    switch (mood) {

        case "😊 Happy":
            message =
                "😊 You seem happy today!\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Keep your positive energy.\n" +
                "- Complete your most important task first.\n" +
                "- Share your success with others.";
            break;

        case "😔 Sad":
            message =
                "😔 You look a little sad.\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Take a short break.\n" +
                "- Listen to relaxing music.\n" +
                "- Start with a small task to regain confidence.";
            break;

        case "😡 Angry":
            message =
                "😡 You may be feeling frustrated.\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Take deep breaths.\n" +
                "- Drink some water.\n" +
                "- Continue working after calming down.";
            break;

        case "😰 Stressed":
            message =
                "😰 Stress detected.\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Divide your work into smaller tasks.\n" +
                "- Avoid multitasking.\n" +
                "- Take a 10-minute break.";
            break;

        case "😴 Tired":
            message =
                "😴 You seem tired.\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Drink water.\n" +
                "- Stretch for 5 minutes.\n" +
                "- Continue with lighter tasks first.";
            break;

        case "🤩 Excited":
            message =
                "🤩 Great enthusiasm!\n\n" +
                "Goal : " + goal + "\n\n" +
                "Suggestion:\n" +
                "- Use your energy wisely.\n" +
                "- Focus on your biggest goal.\n" +
                "- Celebrate your achievements.";
            break;

        default:
            message = "Please select a mood.";
    }

    result.value = message;

    // Save History
    let history = JSON.parse(localStorage.getItem("emotionHistory")) || [];

    history.push({
        mood: mood,
        goal: goal,
        suggestion: message,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("emotionHistory", JSON.stringify(history));
}
// Copy Result
function copyResult() {

    let result = document.getElementById("result");

    if (result.value == "") {
        alert("Generate a suggestion first.");
        return;
    }

    navigator.clipboard.writeText(result.value);

    alert("Recommendation copied successfully!");
}
