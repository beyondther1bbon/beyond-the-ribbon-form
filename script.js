const form = document.getElementById("ambassadorForm");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = form.querySelector(".submit-button");

    // Change button while submitting
    submitButton.textContent = "Submitting...";
    submitButton.disabled = true;

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        if (response.ok) {
            form.innerHTML = `
                <div class="success-message">
                    <div class="success-icon">🎉</div>

                    <h2>Application Received!</h2>

                    <p>
                        Thank you for applying to become a
                        Beyond the Ribbon Ambassador.
                    </p>

                    <p>
                        We've received your application and will
                        carefully review your responses. If you are
                        selected, we'll contact you using the email
                        address you provided.
                    </p>
                </div>
            `;
        } else {
            throw new Error("Submission failed");
        }

    } catch (error) {

        submitButton.textContent = "Submit Application →";
        submitButton.disabled = false;

        alert(
            "Something went wrong while submitting your application. Please try again."
        );
    }
});