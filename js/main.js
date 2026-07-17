/*
CORE APPLICATION LOGIC
*/

document.addEventListener('DOMContentLoaded', () => {
    // Console log confirming the terminal aesthetic is active
    console.log("System initialized. AI Developer dashboard active.");
    
    // Settingup interactive logic for the dashboard cards
    initializeProjectExpansions();
});

function initializeProjectExpansions() {
    /* 
      Future Architecture Placeholder 
    */
    
    const projectCards = document.querySelectorAll('.dashboard-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Preventing default link behavior if clicking inside the card
            // Placeholder for future expand/collapse logic
            console.log(`Expansion requested for: ${card.id}`);
            
            // card.classList.toggle('expanded-view');
        });
    });
}