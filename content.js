// English: Main function to initialize the extension features
function initTracker() {
    createStatusMenu();
    highlightAppliedJobs();
    setupApplyButtonListener();
}

// English: Creates the floating status menu in the top right corner
function createStatusMenu() {
    if (document.getElementById('yuval-tracker-status-menu')) return;

    const menu = document.createElement('div');
    menu.id = 'yuval-tracker-status-menu';
    
    const textSpan = document.createElement('span');
    textSpan.innerText = 'תוסף הגשת המועמדות שלי פעיל 🟢';
    
    const closeBtn = document.createElement('button');
    closeBtn.id = 'yuval-tracker-close-btn';
    closeBtn.innerText = '×';
    closeBtn.title = 'סגור תפריט';
    closeBtn.onclick = () => menu.remove();

    menu.appendChild(textSpan);
    menu.appendChild(closeBtn);
    document.body.appendChild(menu);
}

// English: Extracts the unique job ID from a URL string
function getJobIdFromUrl(url) {
    if (!url) return null;
    // Matches the pattern /job/XXXXXX
    const match = url.match(/\/job\/([A-Z0-9]+)/i);
    return match ? match[1] : null;
}

// English: Highlights jobs that have already been applied to
function highlightAppliedJobs() {
    chrome.storage.local.get({ appliedJobs: {} }, (result) => {
        const appliedJobs = result.appliedJobs;

        // English: Loop through all job list items on the page
        document.querySelectorAll('li.media').forEach(jobElement => {
            const linkElement = jobElement.querySelector('a[href*="/job/"]');
            if (!linkElement) return;

            const jobId = getJobIdFromUrl(linkElement.getAttribute('href'));
            
            // English: If this job ID exists in storage and hasn't been visually marked yet
            if (jobId && appliedJobs[jobId] && !jobElement.classList.contains('job-applied-highlight')) {
                jobElement.classList.add('job-applied-highlight');
                
                // English: Append the success badge with the submission date
                const badge = document.createElement('div');
                badge.className = 'applied-badge';
                badge.innerText = `Applied ✅ - ${appliedJobs[jobId].date}`;
                
                const mediaBody = jobElement.querySelector('.media-body');
                if (mediaBody) {
                    mediaBody.appendChild(badge);
                }
            }
        });
    });
}

// English: Listens for clicks on "Apply" buttons to save the job state
function setupApplyButtonListener() {
    document.addEventListener('click', (event) => {
        // English: Check if the clicked element is an Apply button (handling potential different selectors)
        const target = event.target;
        const isApplyButton = target.textContent.trim().toLowerCase() === 'apply' || 
                              target.closest('.btn-apply') || 
                              target.id === 'btn-apply';

        if (isApplyButton) {
            let jobId = getJobIdFromUrl(window.location.href);

            // English: If clicked from the main list, try to find the context job ID
            if (!jobId) {
                const jobCard = target.closest('li.media');
                if (jobCard) {
                    const link = jobCard.querySelector('a[href*="/job/"]');
                    jobId = link ? getJobIdFromUrl(link.getAttribute('href')) : null;
                }
            }

            if (jobId) {
                chrome.storage.local.get({ appliedJobs: {} }, (result) => {
                    const appliedJobs = result.appliedJobs;
                    const today = new Date().toLocaleDateString('he-IL'); // English: Format date as DD/MM/YYYY
                    
                    // English: Save job details
                    appliedJobs[jobId] = {
                        date: today,
                        timestamp: Date.now()
                    };

                    chrome.storage.local.set({ appliedJobs }, () => {
                        // English: Re-run highlight to immediately show changes
                        highlightAppliedJobs();
                    });
                });
            }
        }
    });
}

// English: Run tracker on page load
initTracker();

// English: Monitor dynamic content changes (SPA navigation or lazy loading)
const observer = new MutationObserver(() => {
    highlightAppliedJobs();
});
observer.observe(document.body, { childList: true, subtree: true });