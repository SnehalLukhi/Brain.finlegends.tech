// No account server yet: block submission so nothing typed leaves the page.
document.querySelectorAll('form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        form.reset();
        alert('Accounts are not open yet. You can play as a guest.');
    });
});

// These pages show no ads, but a visitor can land here with the campaign tag.
if (new URLSearchParams(location.search).get('utm_campaign') === 'allcountry') {
    try { sessionStorage.setItem('bfg_utm', '1'); } catch (error) {}
}
