
//Content section references

const experience = document.getElementById("experience");
const projects = document.getElementById("projects");
const placeholder = document.getElementById("content-placeholder");

// Current application state
let activeSection =  "idle";

//Navigation element references
const navigationLinks = document.querySelectorAll(
    'a[href="#experience"], a[href="#projects"]'
);
//Home element references
const homeLinks = document.querySelectorAll(
    'a[href="#home"]'
)

function showSection(sectionName) {
    activeSection = sectionName;

    experience.hidden = activeSection !== "experience";
    projects.hidden = activeSection !== "projects";
    placeholder.hidden = activeSection !== "idle";

    navigationLinks.forEach(function(link) {
    
        const destination = link.getAttribute("href");
        const targetSection = destination.slice(1);

        link.classList.toggle("is-active", activeSection === targetSection);
    
    });
    
}

//Navigation event listeners
navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {


        const destination = link.getAttribute("href");

        const sectionName = destination.slice(1);

        showSection(sectionName);

    });

});

//Home event listerners
homeLinks.forEach(function(link) {

    link.addEventListener("click", function() {

    showSection("idle");

    });

});
  
showSection("idle");
