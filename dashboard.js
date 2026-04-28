let startTime = null;
let endTime = null;

// START BUTTON
function startTask() {
  startTime = new Date();
  document.getElementById("startTime").innerText = startTime.toLocaleString();
}

// END BUTTON
function endTask() {
  endTime = new Date();
  document.getElementById("endTime").innerText = endTime.toLocaleString();

  const diff = (endTime - startTime) / 1000 / 60;
  document.getElementById("duration").innerText = diff.toFixed(2) + " mins";
}

// ✅ THIS IS WHERE YOU PASTE YOUR SUBMIT CODE
async function submitTask() {
  const customer = document.getElementById("customer").value;
  const channel = document.getElementById("channel").value;
  const queryType = document.getElementById("queryType").value;
  const remarks = document.getElementById("remarks").value;

  if (!customer || !channel || !queryType || !startTime || !endTime) {
    alert("Please complete all fields and timer.");
    return;
  }

  const diff = (endTime - startTime) / 1000 / 60;

  const data = {
    customer,
    channel,
    queryType,
    remarks,
    startTime: startTime.toISOString(),
    endTime: endTime.toISOString(),
    durationMinutes: parseFloat(diff.toFixed(2)),
    createdAt: new Date()
  };

  try {
    await addDoc(collection(db, "time_tracking"), data);

    alert("Saved to Firebase successfully!");

    // reset
    startTime = null;
    endTime = null;

    document.getElementById("startTime").innerText = "--";
    document.getElementById("endTime").innerText = "--";
    document.getElementById("duration").innerText = "--";

  } catch (error) {
    console.error(error);
    alert("Error saving data");
  }
}