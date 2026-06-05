function initiateSequence() {
    const btn = document.querySelector('.btn');
    
    // Change button text and styling on click
    btn.textContent = "LINK ESTABLISHED...";
    btn.style.backgroundColor = "#ff003c";
    btn.style.boxShadow = "0 0 25px #ff003c";
    btn.style.color = "#fff";
    
    // Trigger system alert after a short delay
    setTimeout(() => {
        alert("System Override: Neural Handshake Complete.");
    }, 800);
}