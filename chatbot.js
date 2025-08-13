const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotInput = document.getElementById("chatbot-input");

chatbotInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        const userMsg = chatbotInput.value;
        appendMessage("You", userMsg);
        chatbotInput.value = "";
        setTimeout(() => {
            appendMessage("Bot", getBotResponse(userMsg));
        }, 500);
    }
});

function appendMessage(sender, text) {
    const msg = document.createElement("div");
    msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotResponse(input) {
    input = input.toLowerCase();
    if (input.includes("cheesesteak") && input.includes("hoagy")) {
        return "Cheesesteak has mayo, cheese, and grilled onions; Hoagy Steak adds lettuce and tomato.";
    }
    if (input.includes("mini") && input.includes("regular")) {
        return "Mini is around 3-4 inches; regular is around 6-7 inches.";
    }
    return "Sorry, I’m not sure. Please call us at (510) 881-1558.";
}
