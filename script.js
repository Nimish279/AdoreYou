const noBtn = document.getElementById('noBtn');
        const yesBtn = document.getElementById('yesBtn');
        const mainContent = document.getElementById('mainContent');
        const successMessage = document.getElementById('successMessage');

        // Function to move the 'No' button
        const moveButton = () => {
            // Change position to 'fixed' on first move to allow viewport-relative positioning
            if (window.getComputedStyle(noBtn).position === 'absolute') {
                noBtn.style.position = 'fixed';
            }

            const mainContainer = document.getElementById('mainContent');
            if (!mainContainer) return;

            const containerRect = mainContainer.getBoundingClientRect();
            const btnRect = noBtn.getBoundingClientRect();
            
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            let newLeft, newTop;
            let attempts = 0;
            const maxAttempts = 100;

            // Loop until we find a position that doesn't overlap with the main container
            do {
                newLeft = Math.floor(Math.random() * (viewportWidth - btnRect.width));
                newTop = Math.floor(Math.random() * (viewportHeight - btnRect.height));
                attempts++;

                if (attempts > maxAttempts) {
                    // Failsafe if a suitable position is not found quickly
                    newLeft = 0;
                    newTop = 0;
                    break;
                }
            } while (
                // Collision detection: true if the button overlaps the container
                newLeft < containerRect.right &&
                newLeft + btnRect.width > containerRect.left &&
                newTop < containerRect.bottom &&
                newTop + btnRect.height > containerRect.top
            );
            
            // Apply the new, non-overlapping position
            noBtn.style.left = `${newLeft}px`;
            noBtn.style.top = `${newTop}px`;
            noBtn.style.right = 'auto'; // Clear the original 'right' property
        };

        // Add event listener for mouseover (hover)
        noBtn.addEventListener('mouseover', moveButton);
        
        // Add event listener for click as a fallback for touch devices
        noBtn.addEventListener('click', moveButton);

        // Add event listener for the 'Yes' button click
        yesBtn.addEventListener('click', () => {
            mainContent.style.display = 'none';
            successMessage.style.display = 'block';
        });