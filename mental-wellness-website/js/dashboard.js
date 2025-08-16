document.addEventListener('DOMContentLoaded', () => {
    const moodChartCanvas = document.getElementById('moodChart');
    const activityList = document.getElementById('activity-list');

    // --- Mood Chart ---
    function getMoodHistory() {
        return JSON.parse(localStorage.getItem('moodHistory')) || [];
    }

    function renderMoodChart() {
        const moodHistory = getMoodHistory();
        const labels = moodHistory.map(entry => new Date(entry.date).toLocaleDateString());
        const data = moodHistory.map(entry => {
            switch (entry.mood) {
                case 'Happy': return 5;
                case 'Calm': return 4;
                case 'Okay': return 3;
                case 'Anxious': return 2;
                case 'Sad': return 1;
                default: return 0;
            }
        });

        new Chart(moodChartCanvas, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Your Mood',
                    data: data,
                    borderColor: '#56ab2f',
                    backgroundColor: 'rgba(86, 171, 47, 0.1)',
                    tension: 0.3,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                const moods = ['', 'Sad', 'Anxious', 'Okay', 'Calm', 'Happy'];
                                return moods[value];
                            }
                        }
                    }
                }
            }
        });
    }

    // --- Recent Activity ---
    function getJournalHistory() {
        return JSON.parse(localStorage.getItem('journalHistory')) || [];
    }

    function displayRecentActivity() {
        const moodHistory = getMoodHistory().slice(-2); // Get last 2 mood entries
        const journalHistory = getJournalHistory().slice(-1); // Get last journal entry

        activityList.innerHTML = '';

        moodHistory.reverse().forEach(entry => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>Mood tracked:</strong> ${entry.mood} on ${new Date(entry.date).toLocaleDateString()}`;
            activityList.appendChild(li);
        });

        journalHistory.forEach(entry => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>Journal entry saved</strong> on ${new Date(entry.date).toLocaleDateString()}`;
            activityList.appendChild(li);
        });

        if (activityList.innerHTML === '') {
            activityList.innerHTML = '<li>No recent activity.</li>';
        }
    }

    // --- AI Suggestions ---
    function displayAiSuggestions() {
        const suggestionsContainer = document.getElementById('suggestions-container');
        const moodHistory = getMoodHistory();
        const lastMood = moodHistory.length > 0 ? moodHistory[moodHistory.length - 1].mood : null;

        let suggestionHtml = '';

        if (lastMood === 'Anxious') {
            suggestionHtml = '<p>Feeling anxious? Try this <a href="meditate.html">5-minute breathing exercise</a> to find calm.</p>';
        } else if (lastMood === 'Sad') {
            suggestionHtml = '<p>It\'s okay to feel sad. Consider writing down your thoughts in your <a href="meditate.html">journal</a> or connecting with others on the <a href="forum.html">forum</a>.</p>';
        } else if (lastMood === 'Happy' || lastMood === 'Calm') {
            suggestionHtml = '<p>Glad you\'re feeling well! Keep up the great work on your mental wellness journey.</p>';
        } else {
            suggestionHtml = '<p>Track your mood daily to get personalized suggestions.</p>';
        }

        suggestionsContainer.innerHTML = suggestionHtml;
    }

    // Initial render
    renderMoodChart();
    displayRecentActivity();
    displayAiSuggestions();
});
