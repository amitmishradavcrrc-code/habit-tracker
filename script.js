let habits = JSON.parse(localStorage.getItem("habits")) || [];

let barChart;
let pieChart;

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function addHabit() {

  const input = document.getElementById("habitInput");

  if (!input) return;

  const name = input.value.trim();

  if (name === "") {
    alert("Please enter a habit name");
    return;
  }

  habits.push({
    name: name,
    completed: false,
    streak: 0,
    lastCompleted: null
  });

  saveHabits();

  input.value = "";

  alert("Habit Added Successfully!");
}

function toggleHabit(index) {

  const today = new Date().toDateString();

  let habit = habits[index];

  if (habit.lastCompleted === today) {

    habit.completed = false;

    if (habit.streak > 0) {
      habit.streak--;
    }

  } else {

    habit.completed = true;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (habit.lastCompleted === yesterday.toDateString()) {
      habit.streak++;
    } else {
      habit.streak = 1;
    }

    habit.lastCompleted = today;
  }

  saveHabits();

  renderHabits();
}

function deleteHabit(index) {

  habits.splice(index, 1);

  saveHabits();

  renderHabits();
}

function renderHabits() {

  const habitList = document.getElementById("habitList");

  if (!habitList) return;

  habitList.innerHTML = "";

  habits.forEach((habit, index) => {

    const habitDiv = document.createElement("div");

    habitDiv.className = "habit";

    habitDiv.innerHTML = `
      <div class="habit-left">

        <div class="habit-name ${habit.completed ? 'done' : ''}">
          ${habit.name}
        </div>

        <div class="streak">
          🔥 Streak: ${habit.streak}
        </div>

      </div>

      <div class="btn-group">

        <button
          class="complete-btn"
          onclick="toggleHabit(${index})"
        >
          ✔
        </button>

        <button
          class="delete-btn"
          onclick="deleteHabit(${index})"
        >
          ✖
        </button>

      </div>
    `;

    habitList.appendChild(habitDiv);

  });

  renderBarChart();

  renderPieChart();
}

function renderBarChart() {

  const ctx = document.getElementById("habitChart");

  if (!ctx) return;

  if (barChart) {
    barChart.destroy();
  }

  const labels = habits.map(habit => habit.name);

  const streakData = habits.map(habit => habit.streak);

  barChart = new Chart(ctx, {

    type: 'bar',

    data: {
      labels: labels,

      datasets: [{
        label: 'Habit Streak',
        data: streakData
      }]
    },

    options: {
      responsive: true
    }

  });
}

function renderPieChart() {

  const ctx = document.getElementById("pieChart");

  if (!ctx) return;

  if (pieChart) {
    pieChart.destroy();
  }

  const completed = habits.filter(h => h.completed).length;

  const missed = habits.length - completed;

  pieChart = new Chart(ctx, {

    type: 'pie',

    data: {

      labels: ['Completed', 'Missed'],

      datasets: [{
        data: [completed, missed]
      }]
    },

    options: {
      responsive: true,

      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }

  });
}

renderHabits();