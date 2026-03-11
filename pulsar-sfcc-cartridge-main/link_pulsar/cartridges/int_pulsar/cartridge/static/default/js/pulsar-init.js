(function () {
    "use strict";

    function initPulsar() {
        const setup = document.getElementById('pulsar-setup');
        if (!setup) return;

        const config = {
            clientId: setup.getAttribute('data-client-id'),
            context: JSON.parse(setup.getAttribute('data-context') || '{}')
        };

        // Initialize global context object for other templates to populate
        window.__pulsar_context = window.__pulsar_context || {};
        Object.assign(window.__pulsar_context, config.context);

        if (window.Pulsar) {
            window.Pulsar.init({
                clientId: config.clientId,
                beforeSend: async (event) => {
                    // Enrich every event with latest SFCC context, merging global context
                    Object.assign(event.metadata, window.__pulsar_context);
                    return event;
                }
            });
        }

        if (window.PulsarAgent) {
            window.PulsarAgent.init({
                clientId: config.clientId
            });
        }
    }

    if (document.readyState === 'complete') {
        initPulsar();
    } else {
        window.addEventListener('load', initPulsar);
    }
})();
