window.onTurstilePass = () => {
    const form = document.getElementById('gate')
    if (form.hasAttribute('data-auto')) form.requestSubmit();
};