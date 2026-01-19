document.addEventListener('DOMContentLoaded', () => {
    // Add click handlers for product buttons
    const buttons = document.querySelectorAll('.product-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Temporary alert until product pages are created
            alert('Product category page coming soon!');
        });
    });
// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        if (!dropdown.contains(event.target)) {
            dropdown.querySelector('.dropdown-content').style.display = 'none';
        }
    });
});
});