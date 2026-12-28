const certificateForm = document.getElementById("certificateForm");
const result = document.getElementById("result");

certificateForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const organization = document.getElementById("organization").value.trim();
  const eventName = document.getElementById("event").value.trim();
  const date = document.getElementById("date").value;

  const participants = document
    .getElementById("participants")
    .value
    .split(/\r?\n/)
    .map(name => name.trim())
    .filter(name => name.length > 0);

  if (participants.length === 0) {
    result.textContent = "Please enter at least one participant.";
    return;
  }

  if (participants.length > 500) {
    result.textContent = "Maximum 500 participants allowed.";
    return;
  }

  result.textContent = "Generating individual certificates... Please wait.";

  const button = certificateForm.querySelector("button");
  button.disabled = true;

  try {
    const response = await fetch("/api/certificates/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        organization,
        event: eventName,
        date,
        participants
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Certificate generation failed.");
    }

    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "CertiNest-Certificates.zip";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(downloadUrl);

    result.textContent =
      `Success! ${participants.length} individual certificates generated. ZIP download started.`;

  } catch (error) {
    result.textContent = error.message || "Something went wrong.";
  } finally {
    button.disabled = false;
  }
});