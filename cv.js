function format(command, value = null) {
    document.execCommand(command, false, value);
}

const skillsInput = document.getElementById("cv-skills");
const skillsContainer = document.getElementById("skills-container");
let skills = [];

skillsInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const skill = skillsInput.value.trim();
        if (skill !== "") {
            skills.push(skill);
            renderSkills();
            skillsInput.value = "";
        }
    }
});

function renderSkills() {
    skillsContainer.innerHTML = "";
    skills.forEach((skill, index) => {
        skillsContainer.innerHTML += `
            <span class="badge bg-primary me-1">
                ${skill}
                <span style="cursor:pointer" onclick="removeSkill(${index})"> ×</span>
            </span>
        `;
    });
}

function removeSkill(index) {
    skills.splice(index, 1);
    renderSkills();
}

const langInput = document.getElementById("cv-languages");
const langContainer = document.getElementById("languages-container");
let languages = [];

langInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        const lang = langInput.value.trim();
        if (lang !== "") {
            languages.push(lang);
            renderLanguages();
            langInput.value = "";
        }
    }
});

function renderLanguages() {
    langContainer.innerHTML = "";
    languages.forEach((lang, index) => {
        langContainer.innerHTML += `
            <span class="badge bg-success me-1">
                ${lang}
                <span style="cursor:pointer" onclick="removeLanguage(${index})"> ×</span>
            </span>
        `;
    });
}

function removeLanguage(index) {
    languages.splice(index, 1);
    renderLanguages();
}

const imgInput = document.getElementById("imgInput");
const previewImg = document.getElementById("previewImg");

imgInput.addEventListener("change", function () {
    const file = this.files[0];
    const reader = new FileReader();
    reader.onload = () => previewImg.src = reader.result;
    reader.readAsDataURL(file);
});

document.querySelector(".btn").addEventListener("click", function () {

    localStorage.setItem("name",
        document.getElementById("name").value);

    localStorage.setItem("phone",
        document.getElementById("phone").value);

    localStorage.setItem("email",
        document.getElementById("email").value);

    localStorage.setItem("education",
        document.getElementById("education").value);

    localStorage.setItem("experience",
        document.getElementById("experience").value);

    localStorage.setItem("about",
        document.getElementById("about").innerHTML);

});
document.getElementById("cvForm").addEventListener("submit", function(e){
    e.preventDefault();

    const cvData = {
        id: Date.now(), 
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        education: document.getElementById("education").value,
        experience: document.getElementById("experience").value,
        about: document.getElementById("about").innerHTML, 
        skills, 
        languages, 
        image: previewImg.src,
        createdAt: new Date().toLocaleString()
    };

    const loggedInEmail = localStorage.getItem("loggedInUser");
    if(!loggedInEmail){
        Swal.fire("Error","No logged in user found","error");
        return;
    }

    
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userIndex = users.findIndex(u => u.email === loggedInEmail);

    if(userIndex === -1){
        users.push({email: loggedInEmail, resumes: [cvData]});
    } else {
        if(!users[userIndex].resumes) users[userIndex].resumes = [];
        users[userIndex].resumes.push(cvData);
    }

    localStorage.setItem("cvData", JSON.stringify(cvData));
    Swal.fire("Saved!","CV data saved successfully","success")
        .then(()=> window.location.href = "template.html");
});

const modeBtn = document.getElementById('modeBtn');
const body = document.body;
const navbar = document.querySelector('.navbar');

modeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        modeBtn.textContent = 'Light Mode';
    } else {
        modeBtn.textContent = 'Dark Mode';
    }
});