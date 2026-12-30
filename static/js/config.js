// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23371784599',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'finlegends.tech_reward',
        interstitial: 'finlegends.tech_inter',
        anchor: 'finlegends.tech_anchor', // sticks to the bottom of the screen
        bfg_top: 'finlegends.tech_d1',
        bfg_quiz_home: 'finlegends.tech_d2',
        bfg_quiz_start: 'finlegends.tech_d2',
        bfg_result: 'finlegends.tech_d3',
        bfg_content: 'finlegends.tech_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
