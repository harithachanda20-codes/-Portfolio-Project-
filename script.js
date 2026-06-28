document.getElementById("contactForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {

        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        const data = await response.json();

        alert(data.message);

        document.getElementById("contactForm").reset();

    } catch (error) {

        console.error(error);
        alert("Error sending message");

    }
});
const text = "Java Full Stack Developer";
let index = 0;

function typeEffect() {
    if(index < text.length) {

        document.querySelector(".typing").textContent += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}
typeEffect();
