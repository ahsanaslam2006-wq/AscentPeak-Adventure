// Footer Live Pakistan Date & Time Ticker
function updateLiveTicker() {
    const now = new Date();
    const options = {
        timeZone: 'Asia/Karachi',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };
    const pakistanDateTime = now.toLocaleString('en-US', options);
    const tickerElement = document.getElementById('live-ticker');
    if (tickerElement) {
        tickerElement.innerText = `CURRENT DATE & TIME: ${pakistanDateTime} | Pakistan Standard Time`;
    }
}

updateLiveTicker();
setInterval(updateLiveTicker, 1000);
function updateNavVisitorCount() {
    let count = localStorage.getItem("ascentPeakVisits");
    if (!count) {
        count = 1;
    } else {
        count = parseInt(count, 10) + 1;
    }
    localStorage.setItem("ascentPeakVisits", count);

    const navVisitors = document.getElementById("navVisitorCount");
    if (navVisitors) {
        const baseCount = 10233 + count;
        navVisitors.textContent = baseCount.toLocaleString();
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updatePakistanClock();
    setInterval(updatePakistanClock, 1000);
    updateNavVisitorCount();
});