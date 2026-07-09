document.addEventListener('DOMContentLoaded', () => {
    const userImage = document.getElementById('userImage');
    const toggleBorderBtn = document.getElementById('toggleBorderBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');

    // Heerka Zoom-ka, 1.0 = 100%
    let zoomLevel = 1.0;
    const zoomStep = 0.1; // 10%

    /**
     * Beddesha qaabka border-ka sawirka (Wareegsan/Caadi).
     */
    toggleBorderBtn.addEventListener('click', () => {
        userImage.classList.toggle('rounded-border');
        
        // Beddel qoraalka badhanka
        if (userImage.classList.contains('rounded-border')) {
            toggleBorderBtn.textContent = 'Ka Noqo Border Caadi ah';
        } else {
            toggleBorderBtn.textContent = 'Beddel Border-ka';
        }
    });

    /**
     * Cusboonaysii cabbirka sawirka iyadoo la isticmaalayo CSS transform: scale().
     */
    const updateZoom = () => {
        // Xaddid heerka zoom-ka inta u dhaxaysa 0.5 (50%) iyo 2.0 (200%)
        zoomLevel = Math.max(0.5, Math.min(2.0, zoomLevel));
        userImage.style.transform = `scale(${zoomLevel})`;
        
        // Cusboonaysii qoraalka badhamada
        zoomInBtn.textContent = `Zoom In (+10%) - ${Math.round(zoomLevel * 100)}%`;
        zoomOutBtn.textContent = `Zoom Out (-10%) - ${Math.round(zoomLevel * 100)}%`;
    };

    /**
     * Kordhi heerka Zoom-ka.
     */
    zoomInBtn.addEventListener('click', () => {
        zoomLevel += zoomStep;
        updateZoom();
    });

    /**
     * Hoos u dhig heerka Zoom-ka.
     */
    zoomOutBtn.addEventListener('click', () => {
        zoomLevel -= zoomStep;
        updateZoom();
    });

    // U yeer bilowga si loo dhigo qoraalka badhamada
    updateZoom();
});