
//Content section references

const experience = document.getElementById("experience");
const projects = document.getElementById("projects");
const placeholder = document.getElementById("content-placeholder");

const navigationAnnouncement = document.getElementById("navigation-announcement");

// Current application state
let activeSection =  "idle";

//Navigation element references
const navigationLinks = document.querySelectorAll(
    'a[href="#experience"], a[href="#projects"]'
);
//Home element references
const homeLinks = document.querySelectorAll(
    'a[href="#home"]'
);

const staticLinks = document.querySelectorAll(
    'a[href="#about"], a[href="#resume"]'
);

function showSection(sectionName) {

    const sectionChanged = activeSection !== sectionName;

    activeSection = sectionName;

    experience.hidden = activeSection !== "experience";
    projects.hidden = activeSection !== "projects";
    placeholder.hidden = activeSection !== "idle";

    navigationLinks.forEach(function(link) {
    
        const destination = link.getAttribute("href");
        const targetSection = destination.slice(1);

        link.classList.toggle("is-active", activeSection === targetSection);
    
    });

    if (sectionChanged) {
    if (activeSection === "experience") {
        navigationAnnouncement.textContent = "Experience section displayed.";
    } else if (activeSection === "projects") {
        navigationAnnouncement.textContent = "Projects section displayed.";
    } else {
        navigationAnnouncement.textContent = "Work selection cleared.";
    }
}
    
}

//Navigation event listeners
navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {


        event.preventDefault();

        const destination = link.getAttribute("href");
        const sectionName = destination.slice(1);


        if(window.location.hash !== destination)
        {
            history.pushState(null,"",destination);
        }

         showSection(sectionName);


    });

});

//Home event listerners
homeLinks.forEach(function(link) {

    link.addEventListener("click", function() {

    showSection("idle");

    });

});

staticLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const destination = link.getAttribute("href");

        if(window.location.hash !== destination) {
            history.pushState(
                { activeSection: activeSection}, "", destination
            );
        }



        document.querySelector(destination).scrollIntoView();

    });


});

function restoreSectionFromURL(){

    const requestedSection = window.location.hash.slice(1);

    if(requestedSection === "experience" || 
       requestedSection === "projects") {

        showSection(requestedSection);
    }
    else if(requestedSection === "about" ||
            requestedSection === "resume")
    {
        const savedSection = history.state?.activeSection;

        if(savedSection === "experience" ||
           savedSection === "projects") {

            showSection(savedSection);

        }
        else {
            showSection("idle");
        }


    }
    else{

        showSection("idle");
    }

}

window.addEventListener("popstate", function(){

    restoreSectionFromURL();

});
  
//Application initialization
restoreSectionFromURL();


document.getElementById("dynamic-content")
    .classList.add("is-ready");