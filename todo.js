
document.addEventListener("DOMContentLoaded", function () {

    let list = JSON.parse(localStorage.getItem("list")) || [];
    let selectedColor = "#000000";

    const taskInput = document.querySelector("#task");
    const taskList = document.querySelector("#list");
    const form = document.querySelector("#form");
    const addButton = document.querySelector("#button");
    const colorButtons = document.querySelectorAll("[data-color]");
    const limitMessage = document.querySelector("#limit");

    // Save tasks in localStorage
    function saveList() {
        localStorage.setItem("list", JSON.stringify(list));
    }

    // Display tasks
    function showTasks() {

        taskList.innerHTML = "";

        if (list.length === 0) {
            taskList.innerHTML = `
                <li class="text-center text-sm text-[#A5A5A0] py-6">
                    No tasks yet. Add one!
                </li>
            `;
        }

        list.forEach(function (item, index) {

            const li = document.createElement("li");

            li.className = `
                                flex justify-between items-center gap-3
                                text-sm border border-[#EAE9E5]
                                rounded-lg
                                bg-[#FDFDFC]
                                hover:bg-[#FAFBFC]
                                hover:border-[#C5D0D9]
                                transition-colors duration-200
                                px-3 py-2
                                max-h-[15vh] overflow-hidden
                            `;

            li.dataset.index = index;

            const taskText = document.createElement("span");
            taskText.textContent = item.text;
            taskText.style.color = item.color;
            taskText.className = "break-words min-w-0 flex-1";

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.className = `
                remove text-red-500 hover:text-red-700
                text-xs shrink-0 transition-colors
            `;

            li.appendChild(taskText);
            li.appendChild(removeButton);

            taskList.appendChild(li);
        });

        checkLimit();
    }

    // Check task limit
    function checkLimit() {

        if (list.length >= 10) {

            taskInput.disabled = true;
            addButton.disabled = true;

            colorButtons.forEach(function (button) {
                button.disabled = true;
            });

            limitMessage.classList.remove("hidden");
            taskInput.placeholder = "Task limit reached";

        } else {

            taskInput.disabled = false;
            addButton.disabled = taskInput.value.trim() === "";

            colorButtons.forEach(function (button) {
                button.disabled = false;
            });

            limitMessage.classList.add("hidden");
            taskInput.placeholder = "Enter task name...";

        }
    }

    // Check input
    taskInput.addEventListener("input", function () {
        checkLimit();
    });

    // Select task colour
    colorButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            colorButtons.forEach(function (btn) {
                btn.classList.remove("ring-2", "ring-offset-2", "ring-[#587795]");
            });

            button.classList.add("ring-2", "ring-offset-2", "ring-[#587795]");

            selectedColor = button.dataset.color;
        });
    });

    // Add task
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const taskName = taskInput.value.trim();

        if (taskName === "") {
            alert("Please enter a task name.");
            return;
        }

        if (list.length >= 10) {
            checkLimit();
            return;
        }

        list.push({
            text: taskName,
            color: selectedColor
        });

        saveList();
        showTasks();

        taskInput.value = "";
        selectedColor = null;

        colorButtons.forEach(function (button) {
            button.classList.remove("ring-2", "ring-offset-2", "ring-[#587795]");
        });

        checkLimit();
    });

    // Remove a task
    taskList.addEventListener("click", function (event) {

        if (event.target.classList.contains("remove")) {

            const index = Number(event.target.parentElement.dataset.index);

            list.splice(index, 1);

            saveList();
            showTasks();
        }
    });

    // Clear all tasks
    document.querySelector("#clear").addEventListener("click", function () {

        if (list.length === 0) {
            return;
        }

        if (confirm("Are you sure you want to clear all tasks?")) {

            list = [];

            saveList();
            showTasks();

            taskInput.value = "";
            selectedColor = null;

            colorButtons.forEach(function (button) {
                button.classList.remove("ring-2", "ring-offset-2", "ring-[#587795]");
            });

            checkLimit();
        }
    });

    // Refresh page
    document.querySelector("#refresh").addEventListener("click", function () {
        location.reload();
    });

    // Reloading page
    showTasks();

});
