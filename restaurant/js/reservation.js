

'use strict';

// STATE 
const resState = {
  month: new Date().getMonth(),
  year: new Date().getFullYear(),
  selectedDate: null,
  selectedTime: null,
  guests: 2,
  seating: 'indoor',
  occasion: '',
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKDAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const TIME_SLOTS = [
  '12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM',
  '6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM'
];

// Randomly unavailable slots (simulate real booking)
const UNAVAILABLE = new Set(['1:00 PM','7:00 PM','8:00 PM']);

// DOM REFS 
const calendarDays   = document.getElementById('calendar-days');
const calendarMonth  = document.getElementById('calendar-month');
const calPrev        = document.getElementById('cal-prev');
const calNext        = document.getElementById('cal-next');
const timeSlotsEl    = document.getElementById('time-slots');
const guestValue     = document.getElementById('guest-value');
const guestMinus     = document.getElementById('guest-minus');
const guestPlus      = document.getElementById('guest-plus');
const seatingBtns    = document.querySelectorAll('.seating-btn');
const occasionSelect = document.getElementById('occasion-select');
const resForm        = document.getElementById('reservation-form');
const confirmModal   = document.getElementById('confirm-modal');
const confirmDate    = document.getElementById('confirm-date');
const confirmTime    = document.getElementById('confirm-time');
const confirmGuests  = document.getElementById('confirm-guests');
const confirmSeating = document.getElementById('confirm-seating');

// CALENDAR 
function renderCalendar() {
  if (!calendarDays || !calendarMonth) return;

  calendarMonth.textContent = `${MONTHS[resState.month]} ${resState.year}`;

  const firstDay = new Date(resState.year, resState.month, 1).getDay();
  const daysInMonth = new Date(resState.year, resState.month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0,0,0,0);

  let html = '';

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-day empty" aria-hidden="true"></div>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(resState.year, resState.month, d);
    const isPast = date < today;
    const isToday = date.getTime() === today.getTime();
    const isSel = resState.selectedDate?.getTime() === date.getTime();

    let cls = 'calendar-day';
    if (isPast) cls += ' disabled';
    if (isToday) cls += ' today';
    if (isSel) cls += ' selected';

    const formatted = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    html += `<div class="${cls}" 
      data-date="${date.toISOString()}"
      role="button"
      tabindex="${isPast ? -1 : 0}"
      aria-label="${formatted}${isPast ? ' - unavailable' : ''}"
      aria-pressed="${isSel}"
      ${isPast ? 'aria-disabled="true"' : ''}>${d}</div>`;
  }

  calendarDays.innerHTML = html;

  calendarDays.querySelectorAll('.calendar-day:not(.disabled):not(.empty)').forEach(day => {
    day.addEventListener('click', () => selectDate(new Date(day.dataset.date)));
    day.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectDate(new Date(day.dataset.date));
      }
    });
  });
}

function selectDate(date) {
  resState.selectedDate = date;
  renderCalendar();
  renderTimeSlots();
  updateSummary();
}

calPrev?.addEventListener('click', () => {
  resState.month--;
  if (resState.month < 0) { resState.month = 11; resState.year--; }
  resState.selectedDate = null;
  renderCalendar();
  renderTimeSlots();
});

calNext?.addEventListener('click', () => {
  resState.month++;
  if (resState.month > 11) { resState.month = 0; resState.year++; }
  resState.selectedDate = null;
  renderCalendar();
  renderTimeSlots();
});

// TIME SLOTS
function renderTimeSlots() {
  if (!timeSlotsEl) return;

  if (!resState.selectedDate) {
    timeSlotsEl.innerHTML = `<p style="color:var(--text-muted);font-size:var(--text-sm)">Please select a date first.</p>`;
    return;
  }

  timeSlotsEl.innerHTML = TIME_SLOTS.map(slot => {
    const unavailable = UNAVAILABLE.has(slot);
    const selected = resState.selectedTime === slot;
    let cls = 'time-slot';
    if (unavailable) cls += ' unavailable';
    if (selected) cls += ' selected';

    return `<button type="button" class="${cls}" 
      ${unavailable ? 'disabled aria-disabled="true"' : ''}
      aria-pressed="${selected}"
      aria-label="${slot}${unavailable ? ' - fully booked' : ''}"
      data-time="${slot}">${slot}</button>`;
  }).join('');

  timeSlotsEl.querySelectorAll('.time-slot:not(.unavailable)').forEach(btn => {
    btn.addEventListener('click', () => {
      resState.selectedTime = btn.dataset.time;
      renderTimeSlots();
      updateSummary();
    });
  });
}

// GUEST STEPPER
function updateGuests() {
  if (guestValue) guestValue.textContent = resState.guests;
  if (guestMinus) guestMinus.disabled = resState.guests <= 1;
  if (guestPlus)  guestPlus.disabled  = resState.guests >= 12;
  updateSummary();
}

guestMinus?.addEventListener('click', () => {
  if (resState.guests > 1) { resState.guests--; updateGuests(); }
});

guestPlus?.addEventListener('click', () => {
  if (resState.guests < 12) { resState.guests++; updateGuests(); }
});

// SEATING
seatingBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    seatingBtns.forEach(b => {
      b.classList.remove('active', 'btn--primary');
      b.classList.add('btn--ghost');
    });
    btn.classList.add('active', 'btn--primary');
    btn.classList.remove('btn--ghost');
    resState.seating = btn.dataset.seating;
    updateSummary();
  });
});

// OCCASION
occasionSelect?.addEventListener('change', () => {
  resState.occasion = occasionSelect.value;
  updateSummary();
});

// SUMMARY
function updateSummary() {
  const sumDate    = document.getElementById('sum-date');
  const sumTime    = document.getElementById('sum-time');
  const sumGuests  = document.getElementById('sum-guests');
  const sumSeating = document.getElementById('sum-seating');

  if (sumDate) sumDate.textContent = resState.selectedDate
    ? resState.selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
    : '—';
  if (sumTime)    sumTime.textContent    = resState.selectedTime || '—';
  if (sumGuests)  sumGuests.textContent  = `${resState.guests} Guest${resState.guests !== 1 ? 's' : ''}`;
  if (sumSeating) sumSeating.textContent = resState.seating.charAt(0).toUpperCase() + resState.seating.slice(1);
}

// FORM SUBMIT
resForm?.addEventListener('submit', e => {
  e.preventDefault();

  const firstName = document.getElementById('res-first')?.value.trim() || '';
  const lastName  = document.getElementById('res-last')?.value.trim() || '';
  const email     = document.getElementById('res-email')?.value.trim() || '';

  if (!resState.selectedDate) {
    window.showToast?.('Please select a date', 'error'); return;
  }
  if (!resState.selectedTime) {
    window.showToast?.('Please select a time slot', 'error'); return;
  }
  if (!firstName || !lastName) {
    window.showToast?.('Please enter your first and last name', 'error'); return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    window.showToast?.('Please enter a valid email address', 'error'); return;
  }

  // Persist reservation locally
  try {
    const saved = JSON.parse(localStorage.getItem('aurelia_reservations')) || [];
    saved.push({
      id: 'RES-' + String(Math.floor(1000 + Math.random() * 9000)),
      name: `${firstName} ${lastName}`,
      email,
      date: resState.selectedDate.toISOString(),
      time: resState.selectedTime,
      guests: resState.guests,
      seating: resState.seating,
      occasion: resState.occasion,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('aurelia_reservations', JSON.stringify(saved));
  } catch { /* ignore storage errors */ }

  // Show confirmation
  if (confirmDate) confirmDate.textContent = resState.selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  if (confirmTime)    confirmTime.textContent    = resState.selectedTime;
  if (confirmGuests)  confirmGuests.textContent  = `${resState.guests} Guest${resState.guests !== 1 ? 's' : ''}`;
  if (confirmSeating) confirmSeating.textContent = resState.seating.charAt(0).toUpperCase() + resState.seating.slice(1);

  if (confirmModal) {
    confirmModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    triggerConfetti();
  }
});

// CONFETTI
function triggerConfetti() {
  const colors = ['#C8A96A','#F8F5F0','#5C6B3A','#C4622D','#722F37'];
  const container = document.body;

  for (let i = 0; i < 60; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed;
      width:${4 + Math.random() * 6}px;
      height:${4 + Math.random() * 6}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      left:${20 + Math.random() * 60}vw;
      top:-10px;
      z-index:9999;
      opacity:1;
      pointer-events:none;
      animation: confettiFall ${1.5 + Math.random() * 2}s ease-in ${Math.random() * 0.8}s forwards;
    `;
    container.appendChild(dot);
    setTimeout(() => dot.remove(), 4000);
  }
}

// Add confetti keyframe
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
  @keyframes confettiFall {
    0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(${Math.random() * 720}deg); opacity: 0; }
  }
`;
document.head.appendChild(confettiStyle);

// Close confirmation
document.getElementById('confirm-close')?.addEventListener('click', () => {
  confirmModal?.classList.remove('open');
  document.body.style.overflow = '';
});

document.querySelector('.confirm-overlay')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    confirmModal?.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// INIT
renderCalendar();
renderTimeSlots();
updateGuests();
updateSummary();
