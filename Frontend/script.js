
const API_URL = "http://localhost:1000/api/Job-applications";

const form = document.getElementById("jobForm");

const jobTable = document.getElementById("jobTable");

async function getAllJobs() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch job applications");
        }

        const jobs = await response.json();

        displayJobs(jobs);

    } catch (error) {
        alert("Error: " + error.message);
    }
}

function displayJobs(jobs) {

    jobTable.innerHTML = "";

    if (jobs.length === 0) {
        jobTable.innerHTML =
            "<tr><td colspan='10'>No Applications Found</td></tr>";
        return;
    }

    jobs.forEach(job => {

        const row = document.createElement("tr");

        const values = [
            job.applicationId,
            job.candidateName,
            job.email,
            job.phone,
            job.jobTitle,
            job.qualification,
            job.experienceYears,
            job.applicationDate,
            job.applicationStatus
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 8) {
                const status = document.createElement("span");
                status.className = "status status-" + value;
                status.textContent = value;
                cell.appendChild(status);
            } else {
                cell.textContent = value ?? "";
            }

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editJob(job);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteJob(job.applicationId);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        jobTable.appendChild(row);
    });
}

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("applicationId").value;

    const job = {
        candidateName: document.getElementById("candidateName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        jobTitle: document.getElementById("jobTitle").value,
        qualification: document.getElementById("qualification").value,
        experienceYears: Number(document.getElementById("experienceYears").value),
        applicationDate: document.getElementById("applicationDate").value,
        applicationStatus: document.getElementById("applicationStatus").value
    };

    try {

        let response;

        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(job)
            });
        } else {
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(job)
            });
        }

        if (!response.ok) {
            throw new Error("Unable to save application");
        }

        alert(id ? "Application Updated Successfully" :
            "Application Added Successfully");

        resetForm();
        getAllJobs();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

function editJob(job) {

    document.getElementById("applicationId").value = job.applicationId;
    document.getElementById("candidateName").value = job.candidateName;
    document.getElementById("email").value = job.email;
    document.getElementById("phone").value = job.phone;
    document.getElementById("jobTitle").value = job.jobTitle;
    document.getElementById("qualification").value = job.qualification;
    document.getElementById("experienceYears").value = job.experienceYears;
    document.getElementById("applicationDate").value = job.applicationDate;
    document.getElementById("applicationStatus").value = job.applicationStatus;

    document.getElementById("formTitle").textContent = "Update Job Application";
    document.getElementById("submitBtn").textContent = "Update Application";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteJob(id) {

    if (!confirm("Are you sure you want to delete this application?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete application");
        }

        alert("Application Deleted Successfully");

        getAllJobs();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

async function searchJob() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please enter Application ID");
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Application Not Found");
        }

        const job = await response.json();

        displayJobs([job]);

    } catch (error) {
        alert(error.message);
    }
}

function resetForm() {

    form.reset();

    document.getElementById("applicationId").value = "";

    document.getElementById("formTitle").textContent =
        "Add Job Application";

    document.getElementById("submitBtn").textContent =
        "Add Application";
}

getAllJobs();
