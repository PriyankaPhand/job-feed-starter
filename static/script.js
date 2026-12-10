
const keywordInput = document.getElementById("keyword");
const cityInput = document.getElementById("city");
const fresherCheckbox = document.getElementById("fresherOnly");

const searchButton = document.getElementById("searchBtn");
const jobList = document.getElementById("jobList");
const jobCount = document.getElementById("jobCount");


// Load jobs from Flask API
async function loadJobs() {

    jobList.innerHTML = '<p class="message">Loading jobs...</p>';
    jobCount.textContent = "Loading...";

    const keyword = keywordInput.value.trim();
    const city = cityInput.value.trim();
    const fresherOnly = fresherCheckbox.checked;

    const params = new URLSearchParams();

    if (keyword) {
        params.append("q", keyword);
    }

    if (city) {
        params.append("city", city);
    }

    params.append("fresher_only", fresherOnly);

    try {

        const response = await fetch(`/jobs?${params.toString()}`);

        if (!response.ok) {
            throw new Error("Unable to fetch jobs");
        }

        const data = await response.json();

        displayJobs(data.jobs);

    } catch (error) {

        jobList.innerHTML =
            '<p class="message">Unable to load jobs. Please try again.</p>';

        jobCount.textContent = "Error";

        console.error(error);
    }
}


// Display job cards
function displayJobs(jobs) {

    jobList.innerHTML = "";

    jobCount.textContent = `${jobs.length} jobs found`;

    if (jobs.length === 0) {

        jobList.innerHTML =
            '<p class="message">No jobs found. Try different search filters.</p>';

        return;
    }

    jobs.forEach(job => {

        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title || "Untitled Job";

        const company = document.createElement("p");
        company.className = "company";
        company.textContent = job.company || "Company not specified";

        const details = document.createElement("div");
        details.className = "job-details";

        const location = document.createElement("p");
        location.textContent = `Location: ${job.city || "Not specified"}`;

        const experience = document.createElement("p");
        experience.textContent =
            `Experience: ${job.experience || "Not specified"}`;

        const posted = document.createElement("p");
        posted.textContent =
            `Posted on: ${job.posted_on || "Not specified"}`;

        details.append(location, experience, posted);

        card.append(title, company, details);

        if (job.url) {

            try {
                const url = new URL(job.url);

                if (url.protocol === "https:" || url.protocol === "http:") {
                    const applyButton = document.createElement("a");

                    applyButton.className = "apply-btn";
                    applyButton.textContent = "Apply Now";
                    applyButton.href = url.href;
                    applyButton.target = "_blank";
                    applyButton.rel = "noopener noreferrer";

                    card.appendChild(applyButton);
                }

            } catch (error) {
                console.warn("Invalid job URL:", job.url);
            }
        }

        jobList.appendChild(card);

    });
}


// Search button
searchButton.addEventListener("click", loadJobs);


// Enter key search
keywordInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        loadJobs();
    }
});

cityInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        loadJobs();
    }
});


// Fresher filter
fresherCheckbox.addEventListener("change", loadJobs);


// Load jobs when page opens
loadJobs();
