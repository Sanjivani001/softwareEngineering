// script.js - JavaScript for Software Engineering Q&A Website

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const searchInput = document.getElementById('searchInput');
    const questionsList = document.getElementById('questionsList');
    const questionItems = questionsList.querySelectorAll('.question-item');

    // Search Functionality
    let searchTimeout; // For debouncing
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(function() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            questionItems.forEach(function(item) {
                const keywords = item.getAttribute('data-keywords') || '';
                if (searchTerm === '' || keywords.toLowerCase().includes(searchTerm)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        }, 300); // Debounce: Wait 300ms after typing stops
    });

    // Optional: Clear search on Enter or focus (enhance UX)
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            // Trigger search immediately
            const event = new Event('input', { bubbles: true });
            searchInput.dispatchEvent(event);
        }
    });

    // Optional: Show all on clear (X button in input, if supported)
    searchInput.addEventListener('search', function() {
        if (searchInput.value === '') {
            questionItems.forEach(function(item) {
                item.classList.remove('hidden');
            });
        }
    });
});

// Accordion Toggle Function (called from onclick in HTML)
function toggleAnswer(headerElement) {
    const questionItem = headerElement.closest('.question-item');
    const answer = questionItem.querySelector('.answer');
    const toggleIcon = headerElement.querySelector('.toggle-icon');
    const header = headerElement;

    // Toggle expanded class on answer and header
    answer.classList.toggle('expanded');
    header.classList.toggle('expanded');

    // Rotate icon
    if (answer.classList.contains('expanded')) {
        toggleIcon.style.transform = 'rotate(45deg)';
    } else {
        toggleIcon.style.transform = 'rotate(0deg)';
    }

    // Optional: Close other accordions (uncomment if you want only one open at a time)
    // const allHeaders = document.querySelectorAll('.question-header');
    // allHeaders.forEach(function(otherHeader) {
    //     if (otherHeader !== header) {
    //         const otherAnswer = otherHeader.closest('.question-item').querySelector('.answer');
    //         const otherIcon = otherHeader.querySelector('.toggle-icon');
    //         otherAnswer.classList.remove('expanded');
    //         otherHeader.classList.remove('expanded');
    //         otherIcon.style.transform = 'rotate(0deg)';
    //     }
    // });
}

// Optional: Add keyboard support (e.g., Enter to toggle on focus)
document.addEventListener('DOMContentLoaded', function() {
    const headers = document.querySelectorAll('.question-header');
    headers.forEach(function(header) {
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleAnswer(this);
            }
        });
    });
});
