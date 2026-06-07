const slots = document.querySelectorAll(".slot");
const availableCount = document.getElementById("available-count");
const occupiedCount = document.getElementById("occupied-count");

// Load saved slot data
let slotData = JSON.parse(localStorage.getItem("smSlots"));

if (!slotData) {
    slotData = [
        true, false, true, false, true,
        true, false, true, false, true
    ];
}

// Apply saved status to slots
slots.forEach((slot, index) => {

    if (slotData[index]) {
        slot.classList.add("available");
        slot.classList.remove("occupied");
        slot.textContent = `A${index + 1} Available`;
    } else {
        slot.classList.add("occupied");
        slot.classList.remove("available");
        slot.textContent = `A${index + 1} Occupied`;
    }
});

// Update counters
function updateCounts() {
    availableCount.textContent =
        document.querySelectorAll(".slot.available").length;

    occupiedCount.textContent =
        document.querySelectorAll(".slot.occupied").length;
}

// Slot click event
slots.forEach((slot, index) => {

    slot.addEventListener("click", () => {

        // Reserve slot
        if (slot.classList.contains("available")) {

            if (confirm("Reserve this parking slot?")) {

                slot.classList.remove("available");
                slot.classList.add("occupied");

                slot.textContent = `A${index + 1} Occupied`;

                slotData[index] = false;

                localStorage.setItem(
                    "smSlots",
                    JSON.stringify(slotData)
                );

                updateCounts();
            }

        }

        // Cancel reservation
        else {

            if (confirm("Cancel reservation for this slot?")) {

                slot.classList.remove("occupied");
                slot.classList.add("available");

                slot.textContent = `A${index + 1} Available`;

                slotData[index] = true;

                localStorage.setItem(
                    "smSlots",
                    JSON.stringify(slotData)
                );

                updateCounts();
            }

        }

    });

});

updateCounts();