document.addEventListener('DOMContentLoaded', function() {
  // Get all the links that should open in a new tab
  const linksToOpenInNewTab = document.querySelectorAll('a[id^="openInNewTab"]');

  // Add click event listener to each link
  linksToOpenInNewTab.forEach(function(link) {
      link.addEventListener('click', function(event) {
          event.preventDefault(); // Prevent the default link behavior
          window.open(link.href, '_blank'); // Open the link in a new tab
      });
  });
});
const closeBtn = document.querySelector(".close-btn");
      closeBtn.addEventListener("click", () => {
      closeBtn.classList.toggle("open");
  });
  function toggleNav() {
    var nav = document.getElementById("mySidenav");
    var button = document.querySelector(".navbuttons");
    if (nav.style.bottom === "-100%") {
      nav.style.bottom = "0px"; // Open the menu
      button.innerHTML = '<i class="fas fa-times"></i>'; // Change button to close icon
    } else {
      nav.style.bottom = "-100%"; // Close the menu
      button.textContent = "MENU"; // Change button text back to "MENU"
    }
  }
  document.addEventListener('DOMContentLoaded', function() {
    const micButton = document.getElementById('micButton');
    const languages = document.querySelector('.languages');

    micButton.addEventListener('click', function() {
    languages.classList.toggle('active');
    });
    });
    window.addEventListener('load', function() {
    // Hide the preloader after a delay
    setTimeout(function() {
    document.querySelector('.containerss').style.opacity = '0';
    document.querySelector('.containerss').style.pointerEvents = 'none';
    }, 4000);
    });
  
  