const TARGET = 75;

function calculateAttendance(total, attended) {
  const percentage = (attended / total) * 100;

  if (percentage >= TARGET) {
    const safeBunks = Math.floor(attended / (TARGET / 100) - total);
    return { percentage, status: "safe", count: Math.max(0, safeBunks) };
  }

  const recoveryClasses = Math.ceil(
    (TARGET * total - 100 * attended) / (100 - TARGET)
  );
  return { percentage, status: "recovery", count: Math.max(0, recoveryClasses) };
}

const form = document.getElementById("attendance-form");
const totalInput = document.getElementById("total");
const attendedInput = document.getElementById("attended");
const error = document.getElementById("error");
const resultBox = document.getElementById("result");

function showError(message) {
  error.textContent = message;
  resultBox.innerHTML = `<div class="empty"><b>!</b><strong>Let's fix those numbers first.</strong><span>Enter valid class counts to see your result.</span></div>`;
}

function showResult(total, attended, result) {
  const percentage = result.percentage.toFixed(2);
  const progress = Math.min(result.percentage, 100);
  const isSafe = result.status === "safe";
  const countWord = result.count === 1 ? "class" : "classes";
  const advice = isSafe
    ? `<div class="advice"><div class="advice-icon">✓</div><div><h3>${result.count === 0 ? "No bunks available right now" : "You're in the safe zone"}</h3><p>You can safely bunk <strong>${result.count} ${countWord}</strong> in a row and still keep attendance at or above 75%.</p></div></div>`
    : `<div class="advice recovery"><div class="advice-icon">↑</div><div><h3>Time for an attendance comeback</h3><p>Attend the next <strong>${result.count} ${countWord} in a row</strong> without missing any to reach at least 75%.</p></div></div>`;

  resultBox.innerHTML = `<div class="result-panel"><div class="result-top"><span class="result-label">CURRENT ATTENDANCE</span><strong class="percentage">${percentage}%</strong></div><div class="track" role="progressbar" aria-label="Attendance percentage" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><div class="fill" style="width:${progress}%"></div></div><div class="meta"><span>${attended} attended out of ${total} held</span><span>75% target</span></div>${advice}</div>`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  const totalRaw = totalInput.value.trim();
  const attendedRaw = attendedInput.value.trim();

  if (totalRaw === "" || attendedRaw === "") return showError("Please fill in both fields.");
  const total = Number(totalRaw);
  const attended = Number(attendedRaw);

  if (!Number.isInteger(total) || !Number.isInteger(attended)) return showError("Please enter whole numbers only. Partial classes don't count!");
  if (total <= 0 || attended < 0) return showError("Total classes must be at least 1, and attended classes cannot be negative.");
  if (attended > total) return showError("Classes attended cannot be greater than total classes held.");

  showResult(total, attended, calculateAttendance(total, attended));
});

function calculateFromCurrentInputs() {
  error.textContent = "";
  const totalRaw = totalInput.value.trim();
  const attendedRaw = attendedInput.value.trim();

  if (totalRaw === "" || attendedRaw === "") {
    resultBox.innerHTML = `<div class="empty"><b>%</b><strong>Your attendance breakdown will appear here.</strong><span>Enter both class counts to see your result.</span></div>`;
    return;
  }

  const total = Number(totalRaw);
  const attended = Number(attendedRaw);
  if (!Number.isInteger(total) || !Number.isInteger(attended) || total <= 0 || attended < 0 || attended > total) {
    return;
  }

  showResult(total, attended, calculateAttendance(total, attended));
}

[totalInput, attendedInput].forEach((input) => input.addEventListener("input", calculateFromCurrentInputs));
