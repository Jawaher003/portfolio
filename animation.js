//Alert Message Logic
const hiBtn = document.getElementById('hiBtn');
hiBtn.addEventListener('click', () => {
    alert("Welcome to my portfolio!");
});

//Skills and Certificates Data
const skillsHTML = `
    <ul class="info-list">
        <li>
            <strong><i class="fas fa-code"></i> Frontend:</strong> 
            <i class="fab fa-html5" style="color: #E34F26;"></i> HTML5, 
            <i class="fab fa-css3-alt" style="color: #1572B6;"></i> CSS3, 
            <i class="fab fa-js-square" style="color: #F7DF1E;"></i> JavaScript
        </li>
        <li>
            <strong><i class="fas fa-brain"></i> Logic:</strong> 
            First Principles Thinking, Problem Solving
        </li>
        <li>
            <strong><i class="fas fa-tools"></i> Tools:</strong> 
            <i class="fab fa-git-alt" style="color: #F05032;"></i> Git, 
            <i class="fab fa-github"></i> GitHub, 
            <i class="fas fa-laptop-code" style="color: #007ACC;"></i> VS Code
        </li>
    </ul>
`;

const certsHTML = `
    <ul class="info-list">
        <li>Fundamentals of Artificial Intelligence- [SDAIA]</li>
        <li>Artificial Intelligence Concepts and Advanced Application - [SDAIA]</li>
        <li>UX design Fundemental</li>
    </ul>
`;


const contentDisplay = document.getElementById('contentDisplay');
const showSkillsBtn = document.getElementById('showSkills');
const showCertsBtn = document.getElementById('showCerts');

function toggleDetails(id) {
    const detailPane = document.getElementById(id);

    if (detailPane.style.display === "none" || detailPane.style.display === "") {
        detailPane.style.display = "block";
        detailPane.style.opacity = "0";
        setTimeout(() => {
            detailPane.style.opacity = "1";
            detailPane.style.transition = "opacity 0.4s ease";
        }, 10);
    } else {
        detailPane.style.display = "none";
    }
}

// Set initial content
contentDisplay.innerHTML = skillsHTML;

showSkillsBtn.addEventListener('click', () => {
    contentDisplay.innerHTML = skillsHTML;
    showSkillsBtn.classList.add('active');
    showCertsBtn.classList.remove('active');
});

showCertsBtn.addEventListener('click', () => {
    contentDisplay.innerHTML = certsHTML;
    showCertsBtn.classList.add('active');
    showSkillsBtn.classList.remove('active');
});


const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
});