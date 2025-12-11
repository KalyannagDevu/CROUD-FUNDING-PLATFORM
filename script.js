let projects = [];

// Load from localStorage
if (localStorage.getItem("projects")) {
    projects = JSON.parse(localStorage.getItem("projects"));
    displayProjects();
}

document.getElementById("projectForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const goal = parseFloat(document.getElementById("goal").value);

    const newProject = {
        id: Date.now(),
        title,
        description,
        goal,
        raised: 0,
        updates: []
    };

    projects.push(newProject);
    saveProjects();
    displayProjects();

    e.target.reset();
});

function displayProjects() {
    const container = document.getElementById("projects");
    container.innerHTML = "";

    projects.forEach(project => {
        const percent = Math.min((project.raised / project.goal) * 100, 100);

        container.innerHTML += `
            <div class="project">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p><strong>Goal:</strong> $${project.goal}</p>
                <p><strong>Raised:</strong> $${project.raised}</p>

                <div class="progress-bar">
                    <div class="progress" style="width: ${percent}%"></div>
                </div>

                <input type="number" id="contribute-${project.id}" placeholder="Amount ($)">
                <button onclick="contribute(${project.id})">Contribute</button>

                <h4>Updates</h4>
                <div id="updates-${project.id}">
                    ${project.updates.map(u => `<p>- ${u}</p>`).join("")}
                </div>

                <input type="text" id="updateText-${project.id}" placeholder="Add update">
                <button onclick="addUpdate(${project.id})">Post Update</button>
            </div>
        `;
    });
}

function contribute(id) {
    const input = document.getElementById(`contribute-${id}`);
    const amount = parseFloat(input.value);

    if (!amount || amount <= 0) {
        alert("Enter a valid amount!");
        return;
    }

    // mock payment (real payment APIs below)
    alert(`Processing payment of $${amount}...`);

    const project = projects.find(p => p.id === id);
    project.raised += amount;

    saveProjects();
    displayProjects();
}

function addUpdate(id) {
    const input = document.getElementById(`updateText-${id}`);
    const text = input.value.trim();
    if (!text) return;

    const project = projects.find(p => p.id === id);
    project.updates.push(text);

    saveProjects();
    displayProjects();
}

function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}
