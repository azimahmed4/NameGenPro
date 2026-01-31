const genBtn = document.getElementById('generate-btn');
const nameDisplay = document.getElementById('current-name');
const copyBtn = document.getElementById('copy-btn');
const historyList = document.getElementById('history-list');
const displayArea = document.getElementById('display-area');

async function generateName() {
    // Get selected gender value
    const gender = document.querySelector('input[name="gender"]:checked').value;
    
    // UI Feedback
    nameDisplay.innerText = "Fetching...";
    genBtn.disabled = true;
    genBtn.style.opacity = "0.7";
    
    try {
        const response = await fetch(`https://randomuser.me/api/?gender=${gender}`);
        const data = await response.json();
        const user = data.results[0];
        const finalName = `${user.name.first} ${user.name.last}`;
        
        // Display name and trigger animation
        nameDisplay.innerText = finalName;
        displayArea.classList.remove('pop-up-anim');
        void displayArea.offsetWidth; // Force reflow
        displayArea.classList.add('pop-up-anim');

        // Update Recent History
        updateHistory(finalName, user.gender);
    } catch (error) {
        nameDisplay.innerText = "Error Occurred!";
        console.error("API Fetch Error:", error);
    } finally {
        genBtn.disabled = false;
        genBtn.style.opacity = "1";
    }
}

function updateHistory(name, gender) {
    const li = document.createElement('li');
    const genderIcon = gender === 'male' ? '<i class="fas fa-mars" style="color:#3b82f6"></i>' : '<i class="fas fa-venus" style="color:#ec4899"></i>';
    
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    li.innerHTML = `<span>${genderIcon} ${name}</span> <small>${time}</small>`;
    
    historyList.prepend(li);
    // Keep only last 5 entries
    if (historyList.children.length > 5) {
        historyList.removeChild(historyList.lastChild);
    }
}

// Copy to Clipboard Functionality
copyBtn.addEventListener('click', () => {
    const text = nameDisplay.innerText;
    if (text && text !== "Click to Generate" && text !== "Fetching...") {
        navigator.clipboard.writeText(text);
        
        // Visual feedback for copy
        const originalIcon = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check" style="color: #10b981;"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
        }, 1500);
    }
});

genBtn.addEventListener('click', generateName);