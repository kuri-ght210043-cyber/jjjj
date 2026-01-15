document.addEventListener('DOMContentLoaded', () => {
    const filterChips = document.querySelectorAll('.filter-chip');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const activeFilterDisplay = document.getElementById('activeFilterDisplay');

    const filterNames = {
        'all': '전체 텍스트',
        'author': '작성자',
        'background': '배경',
        'evidence': '근거',
        'fact': '사실'
    };

    // Filter Selection Logic
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Remove active class from all
            filterChips.forEach(c => c.classList.remove('active'));
            // Add active class to clicked
            chip.classList.add('active');

            // Update display text
            const filterType = chip.getAttribute('data-filter');
            activeFilterDisplay.innerHTML = `검색 기준: <strong>${filterNames[filterType]}</strong>`;
            
            // Animation indication
            searchInput.focus();
            searchInput.placeholder = `${filterNames[filterType]}으로 검색...`;
        });
    });

    // Search Button Interaction
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    function performSearch() {
        const query = searchInput.value.trim();
        const activeFilter = document.querySelector('.filter-chip.active').getAttribute('data-filter');
        
        if (!query) {
            // Simple shake animation for valid feedback
            searchInput.style.borderColor = '#ff6b6b';
            setTimeout(() => {
                searchInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }, 500);
            return;
        }

        // Mock Search Action
        console.log(`Searching for "${query}" in category: ${activeFilter}`);
        
        // In a real app, this would be an API call.
        // For this demo, we can just show an alert or a visual indicator.
        const originalText = searchBtn.innerText;
        searchBtn.innerText = '검색 중...';
        searchBtn.style.opacity = '0.7';
        
        setTimeout(() => {
            searchBtn.innerText = originalText;
            searchBtn.style.opacity = '1';
            alert(`[검색 완료]\n키워드: ${query}\n분류: ${filterNames[activeFilter]}`);
        }, 1000);
    }
});
