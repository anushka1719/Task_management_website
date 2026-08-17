import { useState } from "react";
import "./App.css";
function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedProject, setSelectedProject] = useState(null);
  const [taskFilter, setTaskFilter] = useState("All");
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1));
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const [newProject, setNewProject] = useState({
  name: "",
  description: "",
});
  const [newPerson, setNewPerson] = useState({
  name: "",
  email: "",
  role: "Member",
});
  const [newTask, setNewTask] = useState({
  name: "",
  description: "",
  project: "Website Redesign",
  assignee: "Anushka",
  status: "Scheduled",
  dueDate: "",
});
const [people, setPeople] = useState([
  {
    id: 1,
    name: "Anushka",
    role: "Member",
    email: "anushka@example.com",
  },
  {
    id: 2,
    name: "Rahul",
    role: "Member",
    email: "rahul@example.com",
  },
  {
    id: 3,
    name: "Priya",
    role: "Member",
    email: "priya@example.com",
  },
]);

  const [notes, setNotes] = useState([
  {
    id: 1,
    title: "Project Ideas",
    content: "Ideas and planning notes for upcoming projects.",
  },
  {
    id: 2,
    title: "Meeting Notes",
    content: "Discuss project progress and upcoming deadlines.",
  },
]);

const [newNote, setNewNote] = useState({
  title: "",
  content: "",
});
  const [tasks, setTasks] = useState([
  {
    id: 1,
    name: "Design Homepage",
    project: "Website Redesign",
    assignee: "Anushka",
    dueDate: "Aug 18, 2026",
    status: "In Progress",
  },
  {
    id: 2,
    name: "Create Navigation",
    project: "Website Redesign",
    assignee: "Rahul",
    dueDate: "Aug 20, 2026",
    status: "Scheduled",
  },
  {
    id: 3,
    name: "Design Login Screen",
    project: "Mobile App",
    assignee: "Rahul",
    dueDate: "Aug 19, 2026",
    status: "Completed",
  },
  {
    id: 4,
    name: "Implement Authentication",
    project: "Mobile App",
    assignee: "Anushka",
    dueDate: "Aug 24, 2026",
    status: "In Progress",
  },
  {
    id: 5,
    name: "Create Campaign Strategy",
    project: "Marketing Campaign",
    assignee: "Priya",
    dueDate: "Aug 21, 2026",
    status: "Scheduled",
  },
]);
  const [projects, setProjects] = useState([
  {
    id: 1,
    name: "Website Redesign",
    description: "Redesign and improve the company website",
    tasks: [
      {
        id: 1,
        name: "Design Homepage",
        assignee: "Anushka",
        dueDate: "Aug 18, 2026",
        status: "In Progress",
      },
      {
        id: 2,
        name: "Create Navigation",
        assignee: "Rahul",
        dueDate: "Aug 20, 2026",
        status: "Scheduled",
      },
      {
        id: 3,
        name: "Test Responsive Design",
        assignee: "Priya",
        dueDate: "Aug 23, 2026",
        status: "Scheduled",
      },
    ],
  },

  {
    id: 2,
    name: "Mobile App",
    description: "Development of the company mobile application",
    tasks: [
      {
        id: 4,
        name: "Design Login Screen",
        assignee: "Rahul",
        dueDate: "Aug 19, 2026",
        status: "Completed",
      },
      {
        id: 5,
        name: "Implement Authentication",
        assignee: "Anushka",
        dueDate: "Aug 24, 2026",
        status: "In Progress",
      },
    ],
  },

  {
    id: 3,
    name: "Marketing Campaign",
    description: "Plan and execute the upcoming marketing campaign",
    tasks: [
      {
        id: 6,
        name: "Create Campaign Strategy",
        assignee: "Priya",
        dueDate: "Aug 21, 2026",
        status: "Scheduled",
      },
      {
        id: 7,
        name: "Design Social Media Posts",
        assignee: "Rahul",
        dueDate: "Aug 25, 2026",
        status: "In Progress",
      },
    ],
  },
]);
if (!isLoggedIn) {
  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-logo">
          BORDIO
        </div>

        <h1>Welcome back</h1>

        <p className="login-subtitle">
          Sign in to continue to your workspace.
        </p>

        <form
          className="login-form"
          onSubmit={(e) => {
            e.preventDefault();
            setIsLoggedIn(true);
          }}
        >

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>

          <div className="password-input-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Enter your password"
    required
  />

  <button
    type="button"
    className="password-toggle"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"}
  </button>
</div>
          <div className="login-options">

            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>

            <button
  type="button"
  className="forgot-password"
  onClick={() => setShowForgotPassword(true)}
>
  Forgot password?
</button>

          </div>

          <button
            type="submit"
            className="login-button"
          >
            Log In
          </button>

        </form>

        <p className="signup-text">
          Don't have an account?
          <button className="signup-button">
            Sign up
          </button>
        </p>

      </div>
      {showForgotPassword && (
  <div className="forgot-password-overlay">
    <div className="forgot-password-card">

      <button
        className="close-button"
        onClick={() => setShowForgotPassword(false)}
      >
        ×
      </button>

      <h2>Reset your password</h2>

      <p>
        Enter your email address and we'll send you
        instructions to reset your password.
      </p>

      <input
        type="email"
        placeholder="Enter your email"
        required
      />

      <button
        className="login-button"
        onClick={() => setShowForgotPassword(false)}
      >
        Send Reset Link
      </button>

    </div>
  </div>
)}

    </div>
  );
}
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">BORDIO clone</div>

      <div className="search-container">

  <input
    className="search"
    type="text"
    placeholder="Search tasks or projects..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
  />

  {searchQuery.trim() && (
    <div className="search-results">

      {projects
        .filter((project) =>
          project.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
        )
        .map((project) => (
          <div
            className="search-result"
            key={`project-${project.id}`}
            onClick={() => {
              setSelectedProject(project);
              setActivePage("Projects");
              setSearchQuery("");
            }}
          >
            <strong>{project.name}</strong>
            <span>Project</span>
          </div>
        ))}

      {tasks
        .filter(
          (task) =>
            task.name
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            task.project
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            task.assignee
              .toLowerCase()
              .includes(searchQuery.toLowerCase())
        )
        .map((task) => (
          <div
            className="search-result"
            key={`task-${task.id}`}
            onClick={() => {
              setActivePage("Tasks");
              setSearchQuery("");
            }}
          >
            <strong>{task.name}</strong>
            <span>Task · {task.project}</span>
          </div>
        ))}

      {projects.filter((project) =>
        project.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      ).length === 0 &&
      tasks.filter(
        (task) =>
          task.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          task.project
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          task.assignee
            .toLowerCase()
            .includes(searchQuery.toLowerCase())
      ).length === 0 && (
        <div className="no-search-results">
          No results found
        </div>
      )}

    </div>
  )}

</div>

        <div className="navbar-right">
          <div
  className="notification-wrapper"
  onClick={() => setShowNotifications(!showNotifications)}
>
  <span className="notification-button">
    Notifications
  </span>

  {showNotifications && (
    <div className="notification-dropdown">
      <div className="notification-header">
        <h3>Notifications</h3>
      </div>

      <div className="notification-item">
        <strong>Task due soon</strong>
        <p>Design Homepage is due on Aug 18, 2026.</p>
      </div>

      <div className="notification-item">
        <strong>Task in progress</strong>
        <p>Implement Authentication is currently in progress.</p>
      </div>

      <div className="notification-item">
        <strong>New project</strong>
        <p>You have been added to a project.</p>
      </div>
    </div>
  )}
</div>
          <div
  className="profile-wrapper"
  onClick={() => setShowProfile(!showProfile)}
>
  <span className="profile-button">Profile</span>

  {showProfile && (
    <div className="profile-dropdown">
      <div className="profile-info">
        <div className="profile-avatar">A</div>

        <div>
          <strong>Anushka</strong>
          <p>anushka@example.com</p>
        </div>
      </div>

      <div
        className="profile-menu-item"
        onClick={() => setActivePage("Settings")}
      >
        Account Settings
      </div>

      <button className="logout-button">
        Log Out
      </button>
    </div>
  )}
</div>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h2>MY WORKSPACE</h2>

          <nav>
  <div
    className={activePage === "Dashboard" ? "active" : ""}
    onClick={() => setActivePage("Dashboard")}
  >
    Dashboard
  </div>

  <div
    className={activePage === "Tasks" ? "active" : ""}
    onClick={() => setActivePage("Tasks")}
  >
    Tasks
  </div>

  <div
    className={activePage === "Projects" ? "active" : ""}
    onClick={() => setActivePage("Projects")}
  >
    Projects
  </div>

  <div
    className={activePage === "Calendar" ? "active" : ""}
    onClick={() => setActivePage("Calendar")}
  >
    Calendar
  </div>

  <div
    className={activePage === "Notes" ? "active" : ""}
    onClick={() => setActivePage("Notes")}
  >
    Notes
  </div>

  <div
    className={activePage === "People" ? "active" : ""}
    onClick={() => setActivePage("People")}
  >
    People
  </div>
</nav>

          <div
  className="settings"
  onClick={() => setActivePage("Settings")}
>
  Settings
</div>
        </aside>

        <main className="main-content">

 {activePage === "Dashboard" && (
  <>
    <div className="dashboard-header">
      <div>
        <h1>Dashboard</h1>
        <p>Welcome back, Anushka.</p>
      </div>

      <button
        className="add-task-button"
        onClick={() => {
          setActivePage("Tasks");
          setShowTaskForm(true);
        }}
      >
        + Add Task
      </button>
    </div>

    <div className="dashboard-stats">

      <div className="dashboard-stat-card">
        <span>Total Tasks</span>
        <strong>{tasks.length}</strong>
      </div>

      <div className="dashboard-stat-card">
        <span>In Progress</span>
        <strong>
          {tasks.filter(
            (task) => task.status === "In Progress"
          ).length}
        </strong>
      </div>

      <div className="dashboard-stat-card">
        <span>Completed</span>
        <strong>
          {tasks.filter(
            (task) => task.status === "Completed"
          ).length}
        </strong>
      </div>

      <div className="dashboard-stat-card">
        <span>Projects</span>
        <strong>{projects.length}</strong>
      </div>

    </div>

    <div className="dashboard-section">
      <div className="dashboard-section-header">
        <h2>Recent Tasks</h2>

        <button
          onClick={() => setActivePage("Tasks")}
        >
          View All
        </button>
      </div>

      <div className="dashboard-task-list">

        {tasks.slice(0, 5).map((task) => (
          <div
            className="dashboard-task"
            key={task.id}
          >
            <div>
              <h3>{task.name}</h3>
              <p>{task.project}</p>
            </div>

            <span>{task.dueDate}</span>

            <span
              className={`status ${
                task.status
                  .toLowerCase()
                  .replace(" ", "-")
              }`}
            >
              {task.status}
            </span>
          </div>
        ))}

      </div>
    </div>

    <div className="dashboard-section">
      <div className="dashboard-section-header">
        <h2>Projects</h2>

        <button
          onClick={() => setActivePage("Projects")}
        >
          View All
        </button>
      </div>

      <div className="dashboard-project-list">

        {projects.map((project) => (
          <div
            className="dashboard-project"
            key={project.id}
            onClick={() => {
              setSelectedProject(project);
              setActivePage("Projects");
            }}
          >
            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <span>
              {project.tasks.length} Tasks
            </span>
          </div>
        ))}

      </div>
    </div>
  </>
)}
  {activePage === "Tasks" && (
  <>
    <div className="page-header">
      <div>
        <h1>Tasks</h1>
        <p>Manage all your tasks in one place.</p>
      </div>

      <button
  className="add-task-button"
  onClick={() => setShowTaskForm(true)}
>
  + Add Task
</button>
    </div>

   <div className="task-filters">
  <button
    className={taskFilter === "All" ? "active" : ""}
    onClick={() => setTaskFilter("All")}
  >
    All
  </button>

  <button
    className={taskFilter === "Scheduled" ? "active" : ""}
    onClick={() => setTaskFilter("Scheduled")}
  >
    Scheduled
  </button>

  <button
    className={taskFilter === "In Progress" ? "active" : ""}
    onClick={() => setTaskFilter("In Progress")}
  >
    In Progress
  </button>

  <button
    className={taskFilter === "Completed" ? "active" : ""}
    onClick={() => setTaskFilter("Completed")}
  >
    Completed
  </button>
</div>
    <div className="task-table">

      <div className="task-table-header">
        <span>Task</span>
        <span>Project</span>
        <span>Assignee</span>
        <span>Due Date</span>
        <span>Status</span>
      </div>
      {showTaskForm && (
  <div className="task-form-overlay">
    <div className="task-form">

      <div className="task-form-header">
        <h2>Add Task</h2>

        <button
          className="close-button"
          onClick={() => setShowTaskForm(false)}
        >
          ×
        </button>
      </div>

      <label>Task Name</label>
      <input
  type="text"
  placeholder="Enter task name"
  value={newTask.name}
  onChange={(e) =>
    setNewTask({
      ...newTask,
      name: e.target.value,
    })
  }
/>
      <label>Description</label>
      <textarea
        placeholder="Enter task description"
        value={newTask.description}
        onChange={(e) =>
          setNewTask({
            ...newTask,
            description: e.target.value,
          })
        }
      />

      <label>Project</label>

<select
  value={newTask.project}
  onChange={(e) =>
    setNewTask({
      ...newTask,
      project: e.target.value,
    })
  }
>
  <option>Website Redesign</option>
  <option>Mobile App</option>
  <option>Marketing Campaign</option>
</select>

      <label>Assignee</label>

<select
  value={newTask.assignee}
  onChange={(e) =>
    setNewTask({
      ...newTask,
      assignee: e.target.value,
    })
  }
>
  <option>Anushka</option>
  <option>Rahul</option>
  <option>Priya</option>
</select>

      <label>Status</label>

<select
  value={newTask.status}
  onChange={(e) =>
    setNewTask({
      ...newTask,
      status: e.target.value,
    })
  }
>
  <option>Scheduled</option>
  <option>In Progress</option>
  <option>Completed</option>
</select>
<label>Due Date</label>

<input
  type="date"
  value={newTask.dueDate}
  onChange={(e) =>
    setNewTask({
      ...newTask,
      dueDate: e.target.value,
    })
  }
/>

      <div className="form-buttons">
        <button
          className="cancel-button"
          onClick={() => setShowTaskForm(false)}
        >
          Cancel
        </button>

        <button
  className="create-button"
  onClick={() => {
    if (!newTask.name.trim()) {
      alert("Please enter a task name.");
      return;
    }

    const task = {
      id: Date.now(),
      name: newTask.name,
      description: newTask.description,
      project: newTask.project,
      assignee: newTask.assignee,
      dueDate: newTask.dueDate || "Not set",
      status: newTask.status,
    };

    setTasks([...tasks, task]);

    setShowTaskForm(false);

    setNewTask({
      name: "",
      description: "",
      project: "Website Redesign",
      assignee: "Anushka",
      status: "Scheduled",
      dueDate: "",
    });
  }}
>
  Create Task
</button>
      </div>

    </div>
  </div>
)}

      {tasks
  .filter(
    (task) =>
      (taskFilter === "All" ||
        task.status === taskFilter) &&
      (
        task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.assignee.toLowerCase().includes(searchQuery.toLowerCase())
      )
  )
  .map((task) => (
    <div
  className="task-row"
  key={task.id}
  onClick={() => setSelectedTask(task)}
>
      <span>{task.name}</span>
      <span>{task.project}</span>
      <span>{task.assignee}</span>
      <span>{task.dueDate}</span>
      <span className="status">{task.status}</span>
    </div>
  ))}
  {selectedTask && (
  <div className="task-details-overlay">
    <div className="task-details">

      <div className="task-details-header">
        <div>
          <h2>{selectedTask.name}</h2>
          <p>Task Details</p>
        </div>

        <button
          className="close-button"
          onClick={() => setSelectedTask(null)}
        >
          ×
        </button>
      </div>

      <div className="task-details-info">

        <div className="task-detail-item">
          <span>Project</span>
          <strong>{selectedTask.project}</strong>
        </div>

        <div className="task-detail-item">
          <span>Assignee</span>
          <strong>{selectedTask.assignee}</strong>
        </div>

        <div className="task-detail-item">
          <span>Status</span>
          <strong>{selectedTask.status}</strong>
        </div>

        <div className="task-detail-item">
          <span>Due Date</span>
          <strong>{selectedTask.dueDate}</strong>
        </div>

      </div>

      <div className="task-detail-description">
        <span>Description</span>
        <p>
          {selectedTask.description ||
            "No description added for this task."}
        </p>
      </div>

    </div>
  </div>
)}
    </div>
  </>
)}
  {activePage === "Projects" && (
  <>
  {showProjectForm && (
  <div className="project-form-overlay">
    <div className="project-form">

      <div className="project-form-header">
        <h2>Create Project</h2>

        <button
          className="close-button"
          onClick={() => setShowProjectForm(false)}
        >
          ×
        </button>
      </div>

      <label>Project Name</label>
<input
  type="text"
  placeholder="Enter project name"
  value={newProject.name}
  onChange={(e) =>
    setNewProject({
      ...newProject,
      name: e.target.value,
    })
  }
/>

      <label>Description</label>

      <textarea
        placeholder="Enter project description"
        value={newProject.description}
        onChange={(e) =>
          setNewProject({
            ...newProject,
            description: e.target.value,
          })
        }
      />

      <div className="form-buttons">

        <button
          className="cancel-button"
          onClick={() => setShowProjectForm(false)}
        >
          Cancel
        </button>

       <button
  className="create-button"
  onClick={() => {
    if (!newProject.name.trim()) {
      return;
    }

    const project = {
      id: Date.now(),
      name: newProject.name,
      description: newProject.description,
      tasks: [],
    };

    setProjects([...projects, project]);

    setNewProject({
      name: "",
      description: "",
    });

    setShowProjectForm(false);
  }}
>
  Create Project
</button>

      </div>

    </div>
  </div>
)}
    {!selectedProject ? (
      <>
        <div className="page-header">
          <div>
            <h1>Projects</h1>
            <p>Manage your projects and their tasks.</p>
          </div>

          <button
  className="add-task-button"
  onClick={() => setShowProjectForm(true)}
>
  + New Project
</button>
        </div>

        <div className="project-list">

         {projects
  .filter((project) =>
    project.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
    project.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  )
  .map((project) => (
            <div
              className="project-card"
              key={project.id}
              onClick={() => setSelectedProject(project)}
            >
              <h2>{project.name}</h2>

              <p>{project.description}</p>

              <span>
                {project.tasks.length} Tasks
              </span>
            </div>
          ))}

        </div>
      </>
    ) : (
      <>
        <button
          className="back-button"
          onClick={() => setSelectedProject(null)}
        >
          ← Back to Projects
        </button>

        <div className="project-details-header">
          <h1>{selectedProject.name}</h1>

          <p>{selectedProject.description}</p>
        </div>

        <section className="project-tasks">

          <h2>Tasks</h2>

          <div className="task-table">

            <div className="task-table-header">
              <span>Task</span>
              <span>Assignee</span>
              <span>Due Date</span>
              <span>Status</span>
            </div>

            {selectedProject.tasks.map((task) => (
              <div
                className="task-row"
                key={task.id}
              >
                <span>{task.name}</span>

                <span>{task.assignee}</span>

                <span>{task.dueDate}</span>

                <span className="status">
                  {task.status}
                </span>
              </div>
            ))}

          </div>

        </section>
      </>
    )}
  </>
)}

  {activePage === "Calendar" && (
  <div className="calendar-page">

    <div className="calendar-header">
      <div>
        <h1>Calendar</h1>
        <p>View your tasks and deadlines.</p>
      </div>

      <div className="calendar-navigation">
        <button
          onClick={() =>
            setCurrentDate(
              new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() - 1,
                1
              )
            )
          }
        >
          ←
        </button>

        <h2>
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button
          onClick={() =>
            setCurrentDate(
              new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() + 1,
                1
              )
            )
          }
        >
          →
        </button>
      </div>
    </div>

    <div className="calendar">

      <div className="calendar-weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      <div className="calendar-grid">

        {Array.from({
          length: new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            1
          ).getDay(),
        }).map((_, index) => (
          <div
            className="calendar-day empty"
            key={`empty-${index}`}
          />
        ))}

        {Array.from({
          length: new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() + 1,
            0
          ).getDate(),
        }).map((_, index) => {

          const day = index + 1;

          const dateString = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            day
          ).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });

          const dayTasks = tasks.filter(
            (task) => task.dueDate === dateString
          );

          return (
            <div className="calendar-day" key={day}>

              <div className="calendar-date">
                {day}
              </div>

              {dayTasks.map((task) => (
                <div
                  className="calendar-task"
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                >
                  {task.name}
                </div>
              ))}

            </div>
          );
        })}

      </div>
    </div>

  </div>
)}
  {activePage === "Notes" && (
  <>
    <div className="page-header">
      <div>
        <h1>Notes</h1>
        <p>Create and organize your notes.</p>
      </div>

      <button
        className="add-task-button"
        onClick={() => setShowNoteForm(true)}
      >
        + New Note
      </button>
    </div>

    <div className="notes-list">
      {notes.map((note) => (
        <div
  className="note-card"
  key={note.id}
  onClick={() => setSelectedNote(note)}
>
  <h2>{note.title}</h2>
  <p>{note.content}</p>
</div>
      ))}
    {selectedNote && (
  <div className="task-form-overlay">
    <div className="task-form">

      <div className="task-form-header">
        <h2>Edit Note</h2>

        <button
          className="close-button"
          onClick={() => setSelectedNote(null)}
        >
          ×
        </button>
      </div>

      <label>Title</label>

      <input
        type="text"
        value={selectedNote.title}
        onChange={(e) =>
          setSelectedNote({
            ...selectedNote,
            title: e.target.value,
          })
        }
      />

      <label>Content</label>

      <textarea
        value={selectedNote.content}
        onChange={(e) =>
          setSelectedNote({
            ...selectedNote,
            content: e.target.value,
          })
        }
      />

      <div className="form-buttons">

        <button
          className="cancel-button"
          onClick={() => setSelectedNote(null)}
        >
          Cancel
        </button>

        <button
          className="create-button"
          onClick={() => {
            setNotes(
              notes.map((note) =>
                note.id === selectedNote.id
                  ? selectedNote
                  : note
              )
            );

            setSelectedNote(null);
          }}
        >
          Save Changes
        </button>

      </div>

    </div>
  </div>
)}
    </div>

    {showNoteForm && (
      <div className="task-form-overlay">
        <div className="task-form">

          <div className="task-form-header">
            <h2>New Note</h2>

            <button
              className="close-button"
              onClick={() => setShowNoteForm(false)}
            >
              ×
            </button>
          </div>

          <label>Title</label>

          <input
            type="text"
            placeholder="Enter note title"
            value={newNote.title}
            onChange={(e) =>
              setNewNote({
                ...newNote,
                title: e.target.value,
              })
            }
          />

          <label>Content</label>

          <textarea
            placeholder="Write your note..."
            value={newNote.content}
            onChange={(e) =>
              setNewNote({
                ...newNote,
                content: e.target.value,
              })
            }
          />

          <div className="form-buttons">

            <button
              className="cancel-button"
              onClick={() => setShowNoteForm(false)}
            >
              Cancel
            </button>

            <button
              className="create-button"
              onClick={() => {
                if (!newNote.title.trim()) {
                  alert("Please enter a note title.");
                  return;
                }

                const note = {
                  id: Date.now(),
                  title: newNote.title,
                  content: newNote.content,
                };

                setNotes([...notes, note]);

                setShowNoteForm(false);

                setNewNote({
                  title: "",
                  content: "",
                });
              }}
            >
              Save Note
            </button>

          </div>

        </div>
      </div>
    )}
  </>
)}

  {activePage === "People" && (
  <>
    <div className="page-header">
      <div>
        <h1>People</h1>
        <p>Manage your workspace members.</p>
      </div>

      <button
  className="add-task-button"
  onClick={() => setShowInviteForm(true)}
>
  + Invite Member
</button>
    </div>

    <div className="people-list">
      {people.map((person) => (
        <div className="person-card" key={person.id}>
          <div className="person-avatar">
            {person.name.charAt(0)}
          </div>
          
          <div className="person-info">
            <h2>{person.name}</h2>
            <p>{person.email}</p>
            <span>{person.role}</span>
          </div>
        </div>
      ))}

{showInviteForm && (
  <div className="task-form-overlay">
    <div className="task-form">

      <div className="task-form-header">
        <h2>Invite Member</h2>

        <button
          className="close-button"
          onClick={() => setShowInviteForm(false)}
        >
          ×
        </button>
      </div>

      <label>Name</label>

      <input
        type="text"
        placeholder="Enter member name"
        value={newPerson.name}
        onChange={(e) =>
          setNewPerson({
            ...newPerson,
            name: e.target.value,
          })
        }
      />

      <label>Email</label>

      <input
        type="email"
        placeholder="Enter email address"
        value={newPerson.email}
        onChange={(e) =>
          setNewPerson({
            ...newPerson,
            email: e.target.value,
          })
        }
      />

      <label>Role</label>

      <select
        value={newPerson.role}
        onChange={(e) =>
          setNewPerson({
            ...newPerson,
            role: e.target.value,
          })
        }
      >
        <option>Member</option>
        <option>Admin</option>
        <option>Manager</option>
      </select>

      <div className="form-buttons">

        <button
          className="cancel-button"
          onClick={() => setShowInviteForm(false)}
        >
          Cancel
        </button>

        <button
          className="create-button"
          onClick={() => {
            if (!newPerson.name.trim() || !newPerson.email.trim()) {
              alert("Please enter the member name and email.");
              return;
            }

            const person = {
              id: Date.now(),
              name: newPerson.name,
              email: newPerson.email,
              role: newPerson.role,
            };

            setPeople([...people, person]);

            setShowInviteForm(false);

            setNewPerson({
              name: "",
              email: "",
              role: "Member",
            });
          }}
        >
          Add Member
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  </>
)}
{activePage === "Settings" && (
  <>
    <div className="page-header">
      <div>
        <h1>Settings</h1>
        <p>Manage your workspace preferences.</p>
      </div>
    </div>

    <div className="settings-list">

      <div className="settings-card">
        <div>
          <h2>Workspace</h2>
          <p>Manage your workspace information.</p>
        </div>

        <button className="settings-action">
          Edit
        </button>
      </div>

      <div className="settings-card">
        <div>
          <h2>Notifications</h2>
          <p>Manage your notification preferences.</p>
        </div>

        <button className="settings-action">
          Manage
        </button>
      </div>

      <div className="settings-card">
        <div>
          <h2>Account</h2>
          <p>Manage your account settings.</p>
        </div>

        <button className="settings-action">
          Manage
        </button>
      </div>

    </div>
  </>
)}

</main>
      </div>
    </div>
  );
}

export default App;