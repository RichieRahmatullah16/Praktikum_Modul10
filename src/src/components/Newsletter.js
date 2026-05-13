export function Newsletter() {
    const container = document.createElement("section");
    container.className = "newsletter-section";

    const content = document.createElement("div");
    content.className = "newsletter-content";
    content.innerHTML = `
        <h3>Subscribe to our updates</h3>
        <p>Get the latest tech news and offers.</p>
        <form id="newsletter-form">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit" class="btn-primary">Subscribe</button>
        </form>
        <p class="success-message" style="display:none; color: var(--primary); font-weight: 600; margin-top: 16px;">
            Thanks for subscribing!
        </p>
    `;

    container.appendChild(content);
    document.getElementById("app").appendChild(container);

    const form = content.querySelector("#newsletter-form");
    const successMsg = content.querySelector(".success-message");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        form.style.display = "none";
        successMsg.style.display = "block";
    });
}
