const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");

const date = new Date();
const currentMonth = date.getMonth();
const currentYear = date.getFullYear();
const today = date.getDate();

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function renderCalendar() {
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

  monthYear.textContent = `${months[currentMonth]} ${currentYear}`;
  calendarDays.innerHTML = "";

  
  for (let i = 0; i < firstDay; i++) {
    calendarDays.innerHTML += "<span></span>";
  }


  for (let i = 1; i <= lastDate; i++) {
    const isToday = i === today ? "today" : "";
    calendarDays.innerHTML += `<span class="${isToday}">${i}</span>`;
  }
}

renderCalendar();
