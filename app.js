const allSections = document.getElementById("all-sections");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");


const sections = [
  { id: "user-info", title: "User Info", desc: "Details about the user" },
  { id: "repos", title: "Repositories", desc: "Top repositories" },
  { id: "followers", title: "Followers", desc: "People following this user" }
];

searchBtn.addEventListener("click", () => {
  const username = searchInput.value.trim();
  if (username) fetchGitHubUser(username);
});

searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") searchBtn.click();
});

async function fetchGitHubUser(username) {
  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error("User not found");
    const user = await userRes.json();

    const reposRes = await fetch(user.repos_url);
    const repos = await reposRes.json();

    const followersRes = await fetch(user.followers_url);
    const followers = await followersRes.json();

    allSections.innerHTML = "";

   
    allSections.innerHTML += renderSection(sections[0], [user], "user");

  
    allSections.innerHTML += renderSection(sections[1], repos.slice(0,4), "repo");


    allSections.innerHTML += renderSection(sections[2], followers.slice(0,4), "follower");

  } catch (err) {
    allSections.innerHTML = `<p class="text-center text-danger py-5">User not found</p>`;
  }
}


function renderSection(section, data, type) {
  return `
    <div class="section-wrapper mb-5" id="${section.id}">
      <div class="section-header">
        <h2>${section.title}</h2>
        <p>${section.desc}</p>
      </div>
      <div class="row g-4">
        ${data.map(d => renderCard(d, type)).join("")}
      </div>
    </div>
  `;
}


function renderCard(d, type) {
  if(type === "user") {
    return `
      <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="github-card">
          <img src="${d.avatar_url}" alt="${d.login}">
          <h5>${d.name || d.login}</h5>
          <p>${d.bio || "No bio available"}</p>
          <p>Followers: ${d.followers} | Following: ${d.following}</p>
          <a href="${d.html_url}" target="_blank">View Profile</a>
        </div>
      </div>
    `;
  } else if(type === "repo") {
    return `
      <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="github-card">
          <h5>${d.name}</h5>
          <p>${d.description ? d.description.slice(0,60) + "..." : "No description"}</p>
          <p>⭐ ${d.stargazers_count} | Forks: ${d.forks_count}</p>
          <a href="${d.html_url}" target="_blank">View Repo</a>
        </div>
      </div>
    `;
  } else if(type === "follower") {
    return `
      <div class="col-lg-3 col-md-4 col-sm-6">
        <div class="github-card">
          <img src="${d.avatar_url}" alt="${d.login}">
          <h5>${d.login}</h5>
          <a href="${d.html_url}" target="_blank">View Profile</a>
        </div>
      </div>
    `;
  }
}
