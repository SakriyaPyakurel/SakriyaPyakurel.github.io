/*
   ANIMATIONS: Interactive Dashboard Elements
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Progress Bar Fill Animation
    // We delay this slightly so it starts moving right as the card fades into view.
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.dashboard-progress-fill');
        
        progressBars.forEach(bar => {
            const targetProgress = bar.getAttribute('data-progress');
            if (targetProgress) {
                // The CSS transition handles the smooth sliding effect
                bar.style.width = `${targetProgress}%`;
            }
        });
    }, 1000); // 1-second delay from page load

    // 2. System Stats Counter Animation
    // Animates the Memory Nodes and Knowledge Edges from 0 to their target values.
    setTimeout(() => {
        const statCounters = document.querySelectorAll('.stat-value');
        
        statCounters.forEach(counter => {
            // Grab the target number from the HTML data attribute
            const target = +counter.getAttribute('data-counter');
            
            // Set starting point to 0
            counter.innerText = '0';
            
            // Determine how fast it counts (lower is faster)
            const speed = 60; 
            
            const updateCount = () => {
                // Removing any existing commas for the math
                const count = +counter.innerText.replace(/,/g, '');
                
                // Calculating the increment step
                const increment = target / speed;

                if (count < target) {
                    // Adding the increment, round it, and add commas back
                    counter.innerText = Math.ceil(count + increment).toLocaleString();
                    // Calling the function again in 20ms
                    setTimeout(updateCount, 20);
                } else {
                    // Ensuring the final number is perfectly exact
                    counter.innerText = target.toLocaleString();
                }
            };

            updateCount();
        });
    }, 800); // Starts slightly before the progress bar
});