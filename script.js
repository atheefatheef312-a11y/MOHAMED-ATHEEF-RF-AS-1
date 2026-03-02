document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('regForm');
    const participantTable = document.getElementById('participantTable').getElementsByTagName('tbody')[0];

    regForm.addEventListener('submit', function(e) {
        // 1. Prevent the default form submission (so page doesn't reload)
        e.preventDefault();

        // 2. Capture form data
        const name = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const event = document.getElementById('eventSelect').value;
        
        // Get selected radio button for Mode
        const mode = document.querySelector('input[name="mode"]:checked')?.value || "N/A";

        // 3. Create a new row in the table
        const newRow = participantTable.insertRow();

        // 4. Insert cells into the row
        newRow.innerHTML = `
            <td>${name}</td>
            <td>${email}</td>
            <td>${phone}</td>
            <td>${event}</td>
            <td>${mode}</td>
        `;

        // 5. Success feedback and clear form
        alert("Registration Successful!");
        regForm.reset();
    });
});
