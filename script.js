function addExam() {
    let exam = {
        name: document.getElementById("examName").value,
        date: document.getElementById("examDate").value,
        topics: document.getElementById("topics").value.split(",").map(t => t.trim()),
        subTopics: document.getElementById("subTopics").value.split(",").map(s => s.trim()),
        topicTime: document.getElementById("topicTime").value,
        subTopicTime: document.getElementById("subTopicTime").value
    };

    if (!exam.name || !exam.date) {
        alert("Please fill in exam name and date.");
        return;
    }

    let plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");
    plans.push(exam);
    localStorage.setItem("studyPlans", JSON.stringify(plans));

    alert("Study Plan Added!");
}

function showPlans() {
    let plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");
    let plansDiv = document.getElementById("plans");
    plansDiv.innerHTML = "";

    if (plans.length === 0) {
        plansDiv.innerHTML = "<p>No plans found.</p>";
        return;
    }

    plans.forEach((plan, index) => {
        let planDiv = document.createElement("div");
        planDiv.className = "plan";

        let examInfo = `<h3>${plan.name} - ${plan.date}</h3>`;
        let flowchart = `<div class="flowchart">`;

        plan.topics.forEach(topic => {
            flowchart += `<p>Topic: ${topic} (${plan.topicTime} hrs)</p>`;
            plan.subTopics.forEach(sub => {
                flowchart += `<p> &nbsp; ➜ Sub-topic: ${sub} (${plan.subTopicTime} hrs)</p>`;
            });
        });

        flowchart += `</div>`;

        let deleteBtn = `<button class="delete-btn" onclick="deletePlan(${index})">Delete</button>`;

        planDiv.innerHTML = examInfo + flowchart + deleteBtn;
        plansDiv.appendChild(planDiv);
    });
}

function deletePlan(index) {
    let plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");
    plans.splice(index, 1);
    localStorage.setItem("studyPlans", JSON.stringify(plans));
    alert("Plan Deleted!");
    showPlans();
}
