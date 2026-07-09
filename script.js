document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('space-slider');
    const afterImg = document.querySelector('.after-img');

    if (slider && afterImg) {
        slider.addEventListener('input', (e) => {
            const value = e.target.value;
            // Controls the clipping width of the pristine "after" panel
            afterImg.style.width = `${value}%`;
        });
    }
});