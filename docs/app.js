const state = {
  student: {
    name: 'Aisha Khan',
    course: '12th Grade | Computer Science',
    email: 'aisha.khan@campus.edu',
    phone: '+1 (555) 712-9841',
    badges: ['Event Champion', 'Volunteer Leader', 'STEM Explorer'],
    points: 320,
    about: 'Passionate student leader who loves building tech projects and organizing campus events.',
  },
  activities: [
    {
      id: 1,
      title: 'Robotics Workshop',
      category: 'Tech',
      date: '2026-06-12',
      time: '14:00',
      location: 'Engineering Lab A',
      organizer: 'STEM Club',
      seats: 14,
      description: 'Learn how to design, program, and test autonomous robots in a hands-on lab session.',
      eligibility: 'Open to all students with an interest in robotics and engineering.',
      schedule: ['Intro to robotics', 'Circuit assembly', 'Coding challenge', 'Demo presentations'],
    },
    {
      id: 2,
      title: 'Inter-school Debate',
      category: 'Academics',
      date: '2026-05-29',
      time: '10:00',
      location: 'Auditorium',
      organizer: 'Debate Society',
      seats: 24,
      description: 'Compete with peer teams from nearby schools on current topics and public speaking skills.',
      eligibility: 'Members of Debate Society or students approved by coach.',
      schedule: ['Team briefing', 'Practice rounds', 'Final debates', 'Awards ceremony'],
    },
    {
      id: 3,
      title: 'Art Exhibition',
      category: 'Arts',
      date: '2026-06-05',
      time: '16:30',
      location: 'Creative Studio',
      organizer: 'Visual Arts Club',
      seats: 50,
      description: 'Showcase original paintings, digital art, and sculptures with gallery-style displays.',
      eligibility: 'Open to everyone. Artists can submit works before June 2.',
      schedule: ['Gallery walkthrough', 'Artist talk', 'Live mural painting', 'Networking'],
    },
    {
      id: 4,
      title: 'Community Clean-Up',
      category: 'Volunteering',
      date: '2026-05-27',
      time: '09:00',
      location: 'Campus Green Zone',
      organizer: 'Eco Circle',
      seats: 30,
      description: 'Join a volunteer team to refresh campus grounds and promote sustainable stewardship.',
      eligibility: 'All students welcome. Bring comfortable shoes and a water bottle.',
      schedule: ['Group briefing', 'Area assignments', 'Cleanup rounds', 'Reflection circle'],
    },
    {
      id: 5,
      title: 'Cultural Night',
      category: 'Cultural',
      date: '2026-06-18',
      time: '18:00',
      location: 'Main Hall',
      organizer: 'Cultural Council',
      seats: 120,
      description: 'Celebrate music, dance, and cuisine from across campus communities in an evening festival.',
      eligibility: 'Open to attendees and performers. Performers register by June 10.',
      schedule: ['Opening ceremony', 'Stage performances', 'Food stalls', 'Closing parade'],
    },
    {
      id: 6,
      title: 'Soccer Tryouts',
      category: 'Sports',
      date: '2026-06-02',
      time: '17:00',
      location: 'Sports Complex',
      organizer: 'Athletics Department',
      seats: 40,
      description: 'Try out for the campus soccer team and train with coaches in drills and scrimmage play.',
      eligibility: 'Students in good academic standing. Dress in athletic gear.',
      schedule: ['Warm-up drills', 'Skill assessment', 'Scrimmage match', 'Coach feedback'],
    },
  ],
  clubs: [
    {
      id: 1,
      name: 'STEM Club',
      tagline: 'Build, code, and innovate.',
      members: 86,
      upcomingEvents: ['Robotics Workshop', 'AI Jam Session'],
      announcements: ['Sponsor visit next Wednesday', 'New mentor hours every Friday'],
    },
    {
      id: 2,
      name: 'Debate Society',
      tagline: 'Speak with confidence.',
      members: 34,
      upcomingEvents: ['Inter-school Debate', 'Weekly practice'],
      announcements: ['Debate prep materials uploaded', 'Workshop on persuasive speech'],
    },
    {
      id: 3,
      name: 'Eco Circle',
      tagline: 'Protect our campus and community.',
      members: 52,
      upcomingEvents: ['Community Clean-Up', 'Recycling campaign'],
      announcements: ['Green carnival planning meeting', 'Tree planting drive next month'],
    },
    {
      id: 4,
      name: 'Cultural Council',
      tagline: 'Celebrate diversity through events.',
      members: 67,
      upcomingEvents: ['Cultural Night', 'Fusion dance workshop'],
      announcements: ['Volunteer roles available for Cultural Night', 'Costume rehearsal schedule posted'],
    },
  ],
  registrations: [
    { id: 1, activityId: 1, status: 'Approved' },
    { id: 2, activityId: 5, status: 'Pending' },
    { id: 3, activityId: 4, status: 'Approved' },
  ],
  clubMemberships: [1, 3],
  notifications: [
    { id: 1, type: 'Reminder', title: 'Robotics Workshop starts tomorrow', message: 'Prepare your laptop and arrive 10 minutes early.', date: '2026-06-11' },
    { id: 2, type: 'Announcement', title: 'New club announcement from Eco Circle', message: 'Monthly sustainability meetup scheduled for Friday.', date: '2026-05-25' },
    { id: 3, type: 'Update', title: 'Cultural Night performer registration', message: 'Enroll before June 10 to secure your spot.', date: '2026-05-26' },
  ],
  filters: new Set(['All']),
  search: '',
  currentCalendarView: 'month',
  activeView: 'dashboard',
  activeDetails: null,
  activeClub: null,
};

function initApp() {
  renderView(state.activeView);
  bindNavButtons();
  bindSearch();
  renderDashboard();
  renderActivities();
  renderClubs();
  renderNotifications();
  renderProfile();
  renderAdmin();
  updateViewButtons();
}

function bindNavButtons() {
  document.querySelectorAll('.main-nav button').forEach((button) => {
    button.addEventListener('click', () => {
      const view = button.dataset.view;
      state.activeView = view;
      renderView(view);
      updateViewButtons();
      if (view === 'calendar') renderCalendar();
      if (view === 'activities') renderActivities();
      if (view === 'notifications') renderNotifications();
      if (view === 'profile') renderProfile();
      if (view === 'admin') renderAdmin();
    });
  });
}

function updateViewButtons() {
  document.querySelectorAll('.main-nav button').forEach((button) => {
    button.classList.toggle('active', button.dataset.view === state.activeView);
  });
}

function renderView(viewId) {
  document.querySelectorAll('.view').forEach((section) => {
    section.classList.toggle('active', section.id === `view-${viewId}`);
  });
}

function bindSearch() {
  const searchInput = document.getElementById('activity-search');
  if (!searchInput) return;
  searchInput.addEventListener('input', (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderActivities();
  });
}

function renderDashboard() {
  const upcoming = state.activities.filter((activity) =>
    state.registrations.some((reg) => reg.activityId === activity.id && reg.status !== 'Canceled')
  );

  const upcomingHtml = upcoming
    .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
    .slice(0, 3)
    .map((activity) => {
      const reg = state.registrations.find((entry) => entry.activityId === activity.id);
      return `
      <li class="activity-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${activity.title}</h3>
            <p class="card-subtitle">${activity.organizer} • ${activity.location}</p>
          </div>
          <span class="badge ${reg.status === 'Approved' ? 'success' : reg.status === 'Pending' ? 'warning' : ''}">${reg.status}</span>
        </div>
        <div class="card-meta">
          <span>${formatDate(activity.date)} • ${activity.time}</span>
          <span>${activity.category}</span>
        </div>
      </li>`;
    })
    .join('') || '<li class="activity-card"><p class="card-subtitle">No registered activities yet. Explore the Activities tab.</p></li>';

  const joinedClubs = state.clubs.filter((club) => state.clubMemberships.includes(club.id));
  const clubHtml = joinedClubs
    .map(
      (club) => `<li class="small-card"><div><strong>${club.name}</strong><span>${club.tagline}</span></div><span>${club.members} members</span></li>`
    )
    .join('') || '<li class="small-card"><p class="card-subtitle">You are not a member of any clubs yet.</p></li>';

  const announcementsHtml = state.notifications
    .slice(0, 3)
    .map((note) => `
      <li class="small-card">
        <div>
          <strong>${note.title}</strong>
          <p class="card-subtitle">${note.message}</p>
        </div>
        <span class="badge">${note.type}</span>
      </li>`)
    .join('');

  const dashboardHtml = `
    <div class="grid-3">
      <div class="panel">
        <h2>Welcome back, ${state.student.name}</h2>
        <p>${state.student.about}</p>
        <div class="stats-grid" style="margin-top: 20px;">
          <div class="small-card"><strong>${state.activities.length}</strong><span>Available activities</span></div>
          <div class="small-card"><strong>${joinedClubs.length}</strong><span>Joined clubs</span></div>
          <div class="small-card"><strong>${state.registrations.filter((r) => r.status === 'Approved').length}</strong><span>Approved registrations</span></div>
          <div class="small-card"><strong>${state.student.points}</strong><span>Participation points</span></div>
        </div>
      </div>
      <div class="panel">
        <div class="card-header"><h2>Upcoming activities</h2><button class="outline" onclick="renderView('activities'); state.activeView='activities'; updateViewButtons();">Browse all</button></div>
        <ul class="border-list">${upcomingHtml}</ul>
      </div>
      <div class="panel">
        <div class="card-header"><h2>Reminders & announcements</h2><button class="outline" onclick="renderView('notifications'); state.activeView='notifications'; updateViewButtons();">See all</button></div>
        <ul class="border-list">${announcementsHtml}</ul>
      </div>
    </div>
    <div class="grid-2" style="margin-top: 22px;">
      <div class="panel">
        <h2>Joined clubs</h2>
        <ul class="border-list">${clubHtml}</ul>
      </div>
      <div class="panel">
        <h2>Badges earned</h2>
        <p class="card-subtitle">Your achievements and recognition for activity engagement.</p>
        <div class="button-group" style="margin-top: 16px;">
          ${state.student.badges.map((badge) => `<span class="badge">${badge}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('dashboard-content').innerHTML = dashboardHtml;
}

function formatDate(value) {
  const date = new Date(value);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function renderActivities() {
  const activeFilters = Array.from(state.filters).filter((f) => f !== 'All');
  const cards = state.activities
    .filter((activity) => {
      const title = activity.title.toLowerCase();
      const category = activity.category.toLowerCase();
      const matchesSearch = !state.search || title.includes(state.search) || category.includes(state.search) || activity.organizer.toLowerCase().includes(state.search);
      const matchesFilter = activeFilters.length === 0 || activeFilters.includes(activity.category);
      return matchesSearch && matchesFilter;
    })
    .map((activity) => {
      const registration = state.registrations.find((entry) => entry.activityId === activity.id);
      return `
      <li class="activity-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${activity.title}</h3>
            <p class="card-subtitle">${activity.category} • ${activity.organizer}</p>
          </div>
          <span class="badge ${registration ? (registration.status === 'Approved' ? 'success' : 'warning') : ''}">${registration ? registration.status : 'Open'}</span>
        </div>
        <p class="card-detail">${activity.description}</p>
        <div class="card-meta">
          <span>${formatDate(activity.date)} • ${activity.time}</span>
          <span>${activity.location}</span>
          <span>${activity.seats} seats available</span>
        </div>
        <div class="button-group">
          <button class="primary" onclick="showActivityDetails(${activity.id})">View details</button>
          <button class="outline" onclick="toggleActivityRegistration(${activity.id})">${registration ? 'Leave' : 'Join'}</button>
        </div>
      </li>`;
    })
    .join('') || '<li class="activity-card"><p class="card-subtitle">No activities match your filters. Clear search or adjust categories.</p></li>';

  document.getElementById('activity-list').innerHTML = cards;
  renderFilterBar();
}

function renderFilterBar() {
  const categories = ['All', 'Sports', 'Arts', 'Academics', 'Tech', 'Volunteering', 'Cultural'];
  document.getElementById('activity-filters').innerHTML = categories
    .map((category) => `
      <button class="outline ${state.filters.has(category) ? 'active' : ''}" onclick="setActivityFilter('${category}')">${category}</button>
    `)
    .join('');
}

function setActivityFilter(category) {
  if (category === 'All') {
    state.filters = new Set(['All']);
  } else {
    state.filters.delete('All');
    if (state.filters.has(category)) {
      state.filters.delete(category);
    } else {
      state.filters.add(category);
    }
    if (state.filters.size === 0) state.filters.add('All');
  }
  renderActivities();
}

function showActivityDetails(activityId) {
  const activity = state.activities.find((item) => item.id === activityId);
  if (!activity) return;
  state.activeDetails = activityId;
  const registration = state.registrations.find((entry) => entry.activityId === activity.id);
  const detailsHtml = `
    <div class="panel">
      <div class="card-header">
        <div>
          <h2>${activity.title}</h2>
          <p class="card-subtitle">${activity.category} • ${activity.organizer}</p>
        </div>
        <button class="outline" onclick="renderView('activities'); state.activeView='activities'; updateViewButtons();">Back</button>
      </div>
      <div class="small-card">
        <span>${formatDate(activity.date)} • ${activity.time}</span>
        <span>${activity.location}</span>
        <span>${activity.seats} seats</span>
      </div>
      <div class="grid-2" style="margin-top: 18px;">
        <div>
          <h3>Full description</h3>
          <p>${activity.description}</p>
          <h3>Eligibility</h3>
          <p>${activity.eligibility}</p>
        </div>
        <div>
          <h3>Schedule</h3>
          <ul class="border-list">
            ${activity.schedule.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="action-row" style="margin-top: 20px;">
        <button class="primary" onclick="toggleActivityRegistration(${activity.id})">${registration ? 'Leave Activity' : 'Join Activity'}</button>
        <button class="outline" onclick="renderView('dashboard'); state.activeView='dashboard'; updateViewButtons();">Go to Dashboard</button>
      </div>
    </div>`;
  document.getElementById('activity-details').innerHTML = detailsHtml;
  renderView('activity-details');
  state.activeView = 'activity-details';
  updateViewButtons();
}

function toggleActivityRegistration(activityId) {
  const existing = state.registrations.find((entry) => entry.activityId === activityId);
  if (existing) {
    state.registrations = state.registrations.filter((entry) => entry.activityId !== activityId);
    showToast('You left the activity.');
  } else {
    const nextId = state.registrations.length ? Math.max(...state.registrations.map((item) => item.id)) + 1 : 1;
    state.registrations.push({ id: nextId, activityId, status: 'Pending' });
    showToast('Registration submitted. Awaiting approval.');
  }
  renderDashboard();
  renderActivities();
  renderAdmin();
}

function renderClubs() {
  const clubHtml = state.clubs
    .map((club) => {
      const joined = state.clubMemberships.includes(club.id);
      return `
      <li class="club-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${club.name}</h3>
            <p class="card-subtitle">${club.tagline}</p>
          </div>
          <span class="badge">${club.members} members</span>
        </div>
        <p class="card-detail">Upcoming: ${club.upcomingEvents.join(', ')}</p>
        <div class="button-group">
          <button class="primary" onclick="showClubDetails(${club.id})">View club</button>
          <button class="outline" onclick="toggleClubMembership(${club.id})">${joined ? 'Leave club' : 'Join club'}</button>
        </div>
      </li>`;
    })
    .join('');

  document.getElementById('club-list').innerHTML = clubHtml;
}

function showClubDetails(clubId) {
  const club = state.clubs.find((item) => item.id === clubId);
  if (!club) return;
  state.activeClub = clubId;
  const joined = state.clubMemberships.includes(clubId);
  const detailsHtml = `
    <div class="panel">
      <div class="card-header">
        <div>
          <h2>${club.name}</h2>
          <p class="card-subtitle">${club.tagline}</p>
        </div>
        <button class="outline" onclick="renderView('clubs'); state.activeView='clubs'; updateViewButtons();">Back</button>
      </div>
      <div class="small-card" style="margin-bottom: 18px;">
        <span>${club.members} active members</span>
        <span>${joined ? 'Member' : 'Not a member yet'}</span>
      </div>
      <div class="grid-2">
        <div>
          <h3>Announcements</h3>
          <ul class="border-list">
            ${club.announcements.map((note) => `<li>${note}</li>`).join('')}
          </ul>
        </div>
        <div>
          <h3>Upcoming events</h3>
          <ul class="border-list">
            ${club.upcomingEvents.map((event) => `<li>${event}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="action-row" style="margin-top: 20px;">
        <button class="primary" onclick="toggleClubMembership(${club.id})">${joined ? 'Leave club' : 'Join club'}</button>
        <button class="outline" onclick="renderView('dashboard'); state.activeView='dashboard'; updateViewButtons();">Go to Dashboard</button>
      </div>
    </div>`;
  document.getElementById('club-details').innerHTML = detailsHtml;
  renderView('club-details');
}

function toggleClubMembership(clubId) {
  if (state.clubMemberships.includes(clubId)) {
    state.clubMemberships = state.clubMemberships.filter((id) => id !== clubId);
    showToast('You have left the club.');
  } else {
    state.clubMemberships.push(clubId);
    showToast('You joined the club.');
  }
  renderDashboard();
  renderClubs();
}

function renderCalendar() {
  const calendarContainer = document.getElementById('calendar-view');
  const today = new Date('2026-06-01');
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const offset = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push('<div></div>');
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const events = state.activities.filter((activity) => activity.date === dateKey);
    const eventHtml = events.slice(0, 2).map((event) => `<div class="day-event">• ${event.title}</div>`).join('') || '<div class="day-event">No events</div>';
    cells.push(`
      <div class="day-cell">
        <strong>${day}</strong>
        ${eventHtml}
      </div>
    `);
  }
  const calendarHtml = `
    <div class="panel">
      <div class="card-header">
        <div>
          <h2>June 2026 calendar</h2>
          <p class="card-subtitle">A monthly overview of activities and club events.</p>
        </div>
        <div class="button-group">
          <button class="outline ${state.currentCalendarView === 'month' ? 'active' : ''}" onclick="setCalendarView('month')">Monthly</button>
          <button class="outline ${state.currentCalendarView === 'week' ? 'active' : ''}" onclick="setCalendarView('week')">Weekly</button>
        </div>
      </div>
      <div class="calendar-grid">
        ${dayLabels.map((label) => `<div class="day-cell" style="background: transparent; border:none; font-weight:700; color: var(--muted);">${label}</div>`).join('')}
        ${cells.join('')}
      </div>
    </div>
    ${state.currentCalendarView === 'week' ? renderWeeklyPanel() : ''}
  `;
  calendarContainer.innerHTML = calendarHtml;
}

function renderWeeklyPanel() {
  const activeWeek = state.activities
    .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
    .slice(0, 5)
    .map((activity) => `
      <li class="small-card">
        <div>
          <strong>${activity.title}</strong>
          <p class="card-subtitle">${formatDate(activity.date)} • ${activity.time} • ${activity.location}</p>
        </div>
        <span class="badge">${activity.category}</span>
      </li>
    `)
    .join('');
  return `
    <div class="panel" style="margin-top: 18px;">
      <h3>This week’s highlights</h3>
      <ul class="border-list">${activeWeek}</ul>
    </div>
  `;
}

function setCalendarView(view) {
  state.currentCalendarView = view;
  renderCalendar();
}

function renderNotifications() {
  const notificationHtml = state.notifications
    .map((note) => `
      <li class="notification-card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${note.title}</h3>
            <p class="card-subtitle">${note.message}</p>
          </div>
          <span class="badge">${note.type}</span>
        </div>
        <span class="card-detail">${formatDate(note.date)}</span>
      </li>`)
    .join('');
  document.getElementById('notification-list').innerHTML = notificationHtml;
}

function renderProfile() {
  const profileHtml = `
    <div class="grid-2">
      <div class="panel">
        <h2>Student profile</h2>
        <p class="card-subtitle">Update your contact information and review participation history.</p>
        <div class="border-list" style="margin-top: 18px;">
          <li class="small-card"><strong>Name</strong><span>${state.student.name}</span></li>
          <li class="small-card"><strong>Course</strong><span>${state.student.course}</span></li>
          <li class="small-card"><strong>Email</strong><span>${state.student.email}</span></li>
          <li class="small-card"><strong>Phone</strong><span>${state.student.phone}</span></li>
        </div>
      </div>
      <div class="panel">
        <h2>Profile updates</h2>
        <form id="profile-form" onsubmit="event.preventDefault(); saveProfile();">
          <div class="form-row"><label for="profile-name">Full name</label><input id="profile-name" type="text" value="${state.student.name}" /></div>
          <div class="form-row"><label for="profile-course">Class / Course</label><input id="profile-course" type="text" value="${state.student.course}" /></div>
          <div class="form-row"><label for="profile-email">Email</label><input id="profile-email" type="text" value="${state.student.email}" /></div>
          <div class="form-row"><label for="profile-phone">Phone</label><input id="profile-phone" type="text" value="${state.student.phone}" /></div>
          <button class="primary" type="submit">Save profile</button>
        </form>
      </div>
    </div>
    <div class="panel" style="margin-top: 20px;">
      <h2>Activity summary</h2>
      <div class="stats-grid" style="margin-top: 16px;">
        <div class="small-card"><strong>${state.registrations.length}</strong><span>Activities joined</span></div>
        <div class="small-card"><strong>${state.clubMemberships.length}</strong><span>Clubs joined</span></div>
        <div class="small-card"><strong>${state.student.badges.length}</strong><span>Badges earned</span></div>
        <div class="small-card"><strong>${state.student.points}</strong><span>Total points</span></div>
      </div>
    </div>
  `;
  document.getElementById('profile-content').innerHTML = profileHtml;
}

function saveProfile() {
  state.student.name = document.getElementById('profile-name').value.trim();
  state.student.course = document.getElementById('profile-course').value.trim();
  state.student.email = document.getElementById('profile-email').value.trim();
  state.student.phone = document.getElementById('profile-phone').value.trim();
  showToast('Profile updated successfully.');
  renderDashboard();
}

function renderAdmin() {
  const pendingRegistrations = state.registrations.filter((reg) => reg.status === 'Pending');
  const pendingHtml = pendingRegistrations
    .map((reg) => {
      const activity = state.activities.find((activity) => activity.id === reg.activityId);
      return `
        <tr>
          <td>${activity.title}</td>
          <td>${activity.organizer}</td>
          <td>${formatDate(activity.date)}</td>
          <td><button class="primary" onclick="approveRegistration(${reg.id})">Approve</button></td>
        </tr>`;
    })
    .join('') || '<tr><td colspan="4" class="card-subtitle">No pending registrations.</td></tr>';

  const clubRows = state.clubs
    .map((club) => `
      <tr>
        <td>${club.name}</td>
        <td>${club.tagline}</td>
        <td>${club.members}</td>
      </tr>`)
    .join('');

  const participationReport = `
    <div class="panel" style="margin-top: 18px;">
      <h3>Participation report</h3>
      <div class="stats-grid" style="margin-top: 16px;">
        <div class="small-card"><strong>${state.registrations.length}</strong><span>Total registrations</span></div>
        <div class="small-card"><strong>${state.clubMemberships.length}</strong><span>Club memberships</span></div>
        <div class="small-card"><strong>${state.student.points}</strong><span>Total points</span></div>
        <div class="small-card"><strong>${state.activities.length}</strong><span>Active programs</span></div>
      </div>
    </div>
  `;

  const adminHtml = `
    <div class="grid-2">
      <div class="form-card">
        <h2>Create new activity</h2>
        <form id="activity-form" onsubmit="event.preventDefault(); saveActivity();">
          <div class="form-row"><label for="activity-title">Title</label><input id="activity-title" type="text" required /></div>
          <div class="form-row"><label for="activity-category">Category</label><select id="activity-category"><option>Tech</option><option>Sports</option><option>Arts</option><option>Academics</option><option>Volunteering</option><option>Cultural</option></select></div>
          <div class="form-row"><label for="activity-date">Date</label><input id="activity-date" type="text" placeholder="YYYY-MM-DD" required /></div>
          <div class="form-row"><label for="activity-time">Time</label><input id="activity-time" type="text" placeholder="HH:MM" required /></div>
          <div class="form-row"><label for="activity-location">Location</label><input id="activity-location" type="text" required /></div>
          <div class="form-row"><label for="activity-organizer">Organizer</label><input id="activity-organizer" type="text" required /></div>
          <div class="form-row"><label for="activity-seats">Seats</label><input id="activity-seats" type="text" value="20" required /></div>
          <div class="form-row"><label for="activity-description">Description</label><textarea id="activity-description" required>New campus activity description.</textarea></div>
          <button class="primary" type="submit">Save activity</button>
        </form>
      </div>
      <div class="form-card">
        <h2>Manage clubs</h2>
        <div class="table-wrapper" style="max-height: 340px; overflow-y:auto;">
          <table class="table-small">
            <thead><tr><th>Name</th><th>Tagline</th><th>Members</th></tr></thead>
            <tbody>${clubRows}</tbody>
          </table>
        </div>
      </div>
    </div>
    ${participationReport}
    <div class="panel" style="margin-top: 18px;">
      <h3>Pending approvals</h3>
      <div class="table-wrapper">
        <table>
          <thead><tr><th>Activity</th><th>Organizer</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>${pendingHtml}</tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('admin-content').innerHTML = adminHtml;
}

function saveActivity() {
  const newActivity = {
    id: state.activities.length ? Math.max(...state.activities.map((item) => item.id)) + 1 : 1,
    title: document.getElementById('activity-title').value.trim(),
    category: document.getElementById('activity-category').value,
    date: document.getElementById('activity-date').value,
    time: document.getElementById('activity-time').value,
    location: document.getElementById('activity-location').value.trim(),
    organizer: document.getElementById('activity-organizer').value.trim(),
    seats: parseInt(document.getElementById('activity-seats').value, 10) || 25,
    description: document.getElementById('activity-description').value.trim(),
    eligibility: 'Open to all interested students.',
    schedule: ['Introduction', 'Main session', 'Q&A', 'Wrap up'],
  };
  state.activities.push(newActivity);
  renderActivities();
  renderDashboard();
  renderAdmin();
  document.getElementById('activity-form').reset();
  showToast('New activity added to the program.');
}

function approveRegistration(registrationId) {
  const registration = state.registrations.find((entry) => entry.id === registrationId);
  if (registration) {
    registration.status = 'Approved';
    showToast('Registration approved.');
    renderDashboard();
    renderActivities();
    renderAdmin();
  }
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.right = '24px';
    toast.style.padding = '16px 20px';
    toast.style.borderRadius = '18px';
    toast.style.background = 'rgba(15, 23, 42, 0.92)';
    toast.style.color = '#fff';
    toast.style.zIndex = 1000;
    toast.style.boxShadow = '0 20px 40px rgba(15, 23, 42, 0.25)';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
  }, 2800);
}

window.addEventListener('DOMContentLoaded', initApp);
