    const toggleBtn = document.getElementById("toggleMode");
    function applyTheme(theme) {
      document.body.classList.toggle("light", theme === "light");
      toggleBtn.textContent = theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";
      localStorage.setItem("theme", theme);
    }
    toggleBtn.addEventListener("click", () => {
      const current = document.body.classList.contains("light") ? "light" : "dark";
      applyTheme(current === "light" ? "dark" : "light");
    });
    const savedTheme = localStorage.getItem("theme") || "dark";
    applyTheme(savedTheme);

    const nameInput = document.getElementById("nameInput");
    const roleInput = document.getElementById("roleInput");
    const displayName = document.getElementById("displayName");
    const displayRole = document.getElementById("displayRole");
    const timeDisplay = document.getElementById("time");

    function updateTime() {
      const now = new Date();
      const date = now.toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' });
      const time = now.toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' });
      timeDisplay.textContent = `${date} • ${time}`;
    }
    setInterval(updateTime, 1000);
    updateTime();

    function updateProfile() {
      const name = nameInput.value.trim();
      const role = roleInput.value.trim();
      displayName.textContent = name ? `Halo, ${name}` : "Halo,";
      displayRole.textContent = role || "Belum ada Jabatan";
      localStorage.setItem("profile", JSON.stringify({ name, role }));
    
      nameInput.value = "";
      roleInput.value = "";

    }

    const savedProfile = JSON.parse(localStorage.getItem("profile"));
    if (savedProfile) {
      displayName.textContent = savedProfile.name ? `Halo, ${savedProfile.name}` : "Halo,";
      displayRole.textContent = savedProfile.role || "Belum ada Jabatan";
    }

    const todoList = document.getElementById("todoList");
    const doneList = document.getElementById("doneList");
    const taskText = document.getElementById("TaskTextArea");
    const dueDate = document.getElementById("dueDate");
    const priority = document.getElementById("priority");

    const normalCount = document.getElementById("normalCount");
    const mediumCount = document.getElementById("mediumCount");
    const highCount = document.getElementById("highCount");
    const overdueCount = document.getElementById("overdueCount");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function renderTasks() {
      todoList.innerHTML = "";
      doneList.innerHTML = "";
      let normal = 0, medium = 0, high = 0, overdue = 0;

      const now = new Date();

      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "todo-item";
        li.style.borderLeftColor =
          task.priority === "High" ? "#ef4444" :
          task.priority === "Medium" ? "#f59e0b" : "#10b981";

        const header = document.createElement("div");
        header.className = "todo-header";

        const p = document.createElement("p");
        p.textContent = task.text;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
          task.done = !task.done;
          saveTasks();
          renderTasks();
        });

        header.appendChild(p);
        header.appendChild(checkbox);

        li.appendChild(header);

        if (task.dueDate) {
          const due = new Date(task.dueDate);
          if (!task.done && due < now) {
            const overdueLabel = document.createElement("div");
            overdueLabel.textContent = `Overdue: ${due.toLocaleDateString("id-ID")}`;
            overdueLabel.className = "overdue-date";
            li.appendChild(overdueLabel);
            overdue++;
          }
        }

        if (task.done) {
          li.classList.add("done");
          doneList.appendChild(li);
        } else {
          todoList.appendChild(li);
          if (task.priority === "Normal") normal++;
          if (task.priority === "Medium") medium++;
          if (task.priority === "High") high++;
        }
      });

      normalCount.textContent = normal;
      mediumCount.textContent = medium;
      highCount.textContent = high;
      overdueCount.textContent = overdue;
    }

    function addTask() {
      const text = taskText.value.trim();
      const date = dueDate.value;
      const pri = priority.value;

      if (!text) return alert("Masukkan task terlebih dahulu!");
      tasks.push({ text, dueDate: date, priority: pri, done: false });
      saveTasks();
      renderTasks();
      taskText.value = "";
      dueDate.value = "";
      priority.value = "Normal";
    }

    function deleteALL() {
      if (confirm("Yakin ingin menghapus semua task?")) {
        tasks = [];
        saveTasks();
        renderTasks();
      }
    }

    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    renderTasks();