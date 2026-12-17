/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
(function () {
    function ensureLegendVisible() {
        var ctrl = document.querySelector('.leaflet-control-layers');
        var list = document.querySelector('.leaflet-control-layers-list');
        var toggle = document.querySelector('.leaflet-control-layers-toggle');
        if (!ctrl || !list) return;

        // If qgis2web small-screen check collapsed it, click toggle once to re-expand and keep state in sync
        if (!ctrl.classList.contains('leaflet-control-layers-expanded') && toggle) {
            toggle.click();
        }
        list.style.height = 'auto';

        if (toggle) {
            toggle.title = 'Tampilkan / Sembunyikan Panel Legenda';
        }

        // Add clean header above layers/legend tree once
        if (!list.querySelector('.q2w-legend-header')) {
            var header = document.createElement('div');
            header.className = 'q2w-legend-header';
            header.textContent = 'Legenda & Kontrol Layer';
            list.insertBefore(header, list.firstChild);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(ensureLegendVisible, 60);
            setTimeout(ensureLegendVisible, 600);
        });
    } else {
        setTimeout(ensureLegendVisible, 60);
        setTimeout(ensureLegendVisible, 600);
    }
})();
