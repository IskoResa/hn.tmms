function loadAdminDashboard() {

  const q = query(collection(db, "time_tracking"));

  onSnapshot(q, (snapshot) => {

    let totalLogs = 0;
    let totalTime = 0;
    let employeesSet = new Set();

    const tableBody = document.getElementById("logsBody");
    tableBody.innerHTML = "";

    snapshot.forEach((doc) => {
      const data = doc.data();

      totalLogs++;

      // employee tracking
      if (data.employee) {
        employeesSet.add(data.employee);
      }

      // handling time
      const time = parseFloat(data.durationMinutes || 0);
      totalTime += time;

      // table row
      const row = `
        <tr>
          <td>${data.employee || ""}</td>
          <td>${data.customer || ""}</td>
          <td>${data.channel || ""}</td>
          <td>${data.queryType || ""}</td>
          <td>${data.startTime || ""}</td>
          <td>${data.endTime || ""}</td>
          <td>${data.durationMinutes || 0}</td>
          <td>${
            data.createdAt?.toDate
              ? data.createdAt.toDate().toLocaleString()
              : ""
          }</td>
        </tr>
      `;

      tableBody.innerHTML += row;
    });

    // 📊 UPDATE ANALYTICS CARDS
    document.getElementById("totalLogs").innerText = totalLogs;
    document.getElementById("totalEmployees").innerText = employeesSet.size;
    document.getElementById("totalTime").innerText = totalTime.toFixed(2) + " mins";

    const avg = totalLogs > 0 ? totalTime / totalLogs : 0;
    document.getElementById("avgTime").innerText = avg.toFixed(2) + " mins";

  });
}

// RUN DASHBOARD
loadAdminDashboard();