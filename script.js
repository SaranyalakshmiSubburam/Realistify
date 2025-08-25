let step = 1;

function nextStep(currentStep) {
    // Hide the current step and show the next one
    document.getElementById(`step-${currentStep}`).style.display = 'none';
    step++;
    document.getElementById(`step-${step}`).style.display = 'block';
}

function generatePrompt() {
    const productType = document.getElementById("product-type").value;
    const material = document.getElementById("material").value;
    const lighting = document.getElementById("lighting").value;
    const color = "#1c3c5d";  // Example color, can be user input
    const prompt = `Create a hyper-realistic mockup of a ${productType} in ${color} (hex: ${color}). The product should have a ${material} finish, showcasing realistic details like texture, stitching, and reflections. Lighting setup: ${lighting}.`;

    document.getElementById("final-prompt").textContent = prompt;
    document.getElementById("generated-prompt").style.display = 'block';
}

function approve() {
    document.getElementById("loading-screen").style.display = 'block';
    setTimeout(() => {
        // Simulate the loading process and show final mockup
        document.getElementById("loading-screen").style.display = 'none';
        alert("Mockup is ready!");
    }, 3000);  // Simulated loading time
}
