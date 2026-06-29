const targetSkills = ["html", "css", "javascript", "python", "java", "sql", "git", "aws"];

function analyze() {
    const nameVal = document.getElementById("name").value;
    const fieldVal = document.getElementById("field").value;
    const inputVal = document.getElementById("txt").value.toLowerCase();
    const skillsDiv = document.getElementById("skills");
    let matches = 0;

    skillsDiv.innerHTML = ""; // Reset old badges

    targetSkills.forEach(skill => {
        if (inputVal.includes(skill)) {
            matches++;
            skillsDiv.innerHTML += `<span class="badge">${skill.toUpperCase()}</span>`;
        }
    });

    // Update visible text labels
    document.getElementById("outName").innerText = nameVal || "Anonymous";
    document.getElementById("outField").innerText = fieldVal || "Not Specified";
    document.getElementById("score").innerText = Math.round((matches / targetSkills.length) * 100) + "%";
    document.getElementById("out").style.display = "block";
}
