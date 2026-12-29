document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const p1Cells = document.querySelectorAll('.col-p1');
    const p2Cells = document.querySelectorAll('.col-p2');
    
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const selected = button.dataset.filter;

            p1Cells.forEach((cell) => {
                cell.style.display = (selected === 'all' || selected === 'p1') ? '' : 'none';
            });
            
            p2Cells.forEach((cell) => {
                cell.style.display = (selected === 'all' || selected === 'p2') ? '' : 'none';
            });
        });
    });
});
