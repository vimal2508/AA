/**
 * Home Page JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    initHomePageCtaButton();
});

function initHomePageCtaButton() {
    const ctaBtn = document.getElementById('ctaBtn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            alert('Thank you for exploring! Welcome aboard.');
        });
    }
}
