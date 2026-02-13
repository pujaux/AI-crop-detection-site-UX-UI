function toggleChat(){
    document.getElementById("chatbox").classList.toggle("hidden");
}

function sendMessage(){
    let input = document.getElementById("userInput");
    let message = input.value.trim();
    if(message === "") return;

    let chatBody = document.getElementById("chatBody");

    // Show user message
    chatBody.innerHTML += `<div class="message user">${message}</div>`;

    let reply = getBotReply(message.toLowerCase());

    // Show bot reply
    chatBody.innerHTML += `<div class="message bot">${reply}</div>`;

    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotReply(message){

    if(message.includes("crop")){
        return "For crop disease detection 🌿, upload a clear leaf image in the Crop Service section.";
    }
    else if(message.includes("livestock") || message.includes("cow") || message.includes("wound")){
        return "For livestock health 🐄, upload wound image and describe symptoms.";
    }
    else if(message.includes("scheme")){
        return "Popular schemes: PM-KISAN, Fasal Bima Yojana, Kisan Credit Card.";
    }
    else if(message.includes("market")){
        return "Marketplace allows you to sell directly to buyers without middlemen.";
    }
    else if(message.includes("fertilizer") || message.includes("pesticide")){
        return "Use pesticides carefully. Follow recommended dosage and safety instructions.";
    }
    else{
        return "I am here to help with farming support. Please ask about crops, livestock, schemes or marketplace.";
    }
}
