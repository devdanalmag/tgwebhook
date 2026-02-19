document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('webhookForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.loader');
    const statusMsg = document.getElementById('statusMessage');
    const statusTitle = statusMsg.querySelector('.status-title');
    const statusText = statusMsg.querySelector('.status-text');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const token = document.getElementById('botToken').value.trim();
        const url = document.getElementById('webhookUrl').value.trim();

        if (!token || !url) return;

        // Reset UI
        setLoading(true);
        statusMsg.className = 'status-message hidden';

        try {
            const response = await fetch('set_webhook.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token, url })
            });

            const data = await response.json();

            if (data.ok) {
                showStatus('Success!', data.description || 'Webhook has been set successfully.', 'success');
            } else {
                showStatus('Operation Failed', data.description || 'Telegram API returned an error.', 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showStatus('Network Error', 'Could not connect to the proxy script. Make sure set_webhook.php exists.', 'error');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        submitBtn.disabled = isLoading;
        if (isLoading) {
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
        } else {
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function showStatus(title, text, type) {
        statusMsg.className = `status-message ${type}`;
        statusTitle.textContent = title;
        statusText.textContent = text;
        
        // Simple entry animation trigger
        statusMsg.style.display = 'flex';
    }
});
