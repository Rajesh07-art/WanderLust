function scrollFilters(offset) {
    const filters = document.getElementById('filters');
    if(filters) {
        filters.scrollBy({ left: offset, behavior: 'smooth' });
    }
}

let taxSwitch = document.getElementById("flexSwitchCheckDefault");
if(taxSwitch) {
    taxSwitch.addEventListener("click", () => {
        let taxInfo = document.getElementsByClassName("tax-info");
        for (let info of taxInfo) {
            if (info.style.display !== "inline") {
                info.style.display = "inline";
            } else {
                info.style.display = "none";
            }
        }
    });
}

// 1. Popup Toggle Logic
function togglePopup(popupId, event) {
  if (event) event.stopPropagation();
  
  // Baaki sabhi popups ko close kar do
  document.querySelectorAll('.search-popup').forEach(p => {
    if (p.id !== popupId) {
      p.classList.remove('active');
    }
  });

  // Target popup ko toggle karo
  let targetPopup = document.getElementById(popupId);
  if (targetPopup) {
    targetPopup.classList.toggle('active');
  }
}

// 2. Close popups when clicking outside safely
window.addEventListener('click', (e) => {
  if (!e.target.closest('.search-section') && !e.target.closest('.search-popup')) {
    document.querySelectorAll('.search-popup').forEach(p => {
      p.classList.remove('active');
    });
  }
});

// 3. Where destination selector
function selectDestination(place) {
  let whereInput = document.getElementById('where-input');
  if (whereInput) {
    whereInput.value = place;
  }
  let popup = document.getElementById('where-popup');
  if (popup) popup.classList.remove('active');
}