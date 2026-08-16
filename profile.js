/**
 * Profile Dashboard JavaScript
 * Handles interactions for profile page
 */

document.addEventListener('DOMContentLoaded', () => {
    initCopyProfileLink();
    initEditButton();
    initSettingsClick();
    initLogout();
});

/**
 * Initialize copy profile link functionality
 */
function initCopyProfileLink() {
    const copyBtn = document.getElementById('copyBtn');
    const profileLink = document.getElementById('profileLink');
    const copyFeedback = document.getElementById('copyFeedback');

    if (!copyBtn || !profileLink) return;

    copyBtn.addEventListener('click', () => {
        // Select and copy the profile link
        profileLink.select();
        profileLink.setSelectionRange(0, 99999); // For mobile devices

        navigator.clipboard.writeText(profileLink.value).then(() => {
            // Show feedback
            copyFeedback.classList.remove('hidden');

            // Hide feedback after 2 seconds
            setTimeout(() => {
                copyFeedback.classList.add('hidden');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy link:', err);
            alert('Failed to copy link. Try again.');
        });
    });
}

/**
 * Initialize edit profile button
 */
function initEditButton() {
    const editBtn = document.getElementById('editBtn');
    if (!editBtn) return;

    editBtn.addEventListener('click', () => {
        alert('Edit profile functionality would open a modal or form here.');
        // In a real app, this would open an edit profile modal/form
    });
}

/**
 * Initialize settings item clicks
 */
function initSettingsClick() {
    const settingItems = document.querySelectorAll('.setting-item');

    settingItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            const settingTitle = item.querySelector('.setting-title').textContent;
            alert(`Navigating to ${settingTitle} settings...`);
            // In a real app, this would navigate to settings pages
        });
    });
}

/**
 * Initialize logout button
 */
function initLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (!logoutBtn) return;

    logoutBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            alert('Logging out...');
            // In a real app, this would handle actual logout
            window.location.href = '../index.html';
        }
    });
}
