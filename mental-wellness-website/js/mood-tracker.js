document.addEventListener('DOMContentLoaded', () => {
    const moodOptions = document.querySelectorAll('.mood-option');
    const notesInput = document.getElementById('mood-notes');
    const saveBtn = document.getElementById('save-mood-btn');
    const historyContainer = document.getElementById('mood-history-container');

    let selectedMood = null;

    function selectMood(option) {
        moodOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.setAttribute('aria-checked', 'false');
        });
        option.classList.add('selected');
        option.setAttribute('aria-checked', 'true');
        selectedMood = option.dataset.mood;
    }

    moodOptions.forEach(option => {
        option.addEventListener('click', () => selectMood(option));
        option.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                selectMood(option);
            }
        });
    });

    saveBtn.addEventListener('click', () => {
        if (!selectedMood) {
            alert('Please select a mood.');
            return;
        }

        const entry = {
            mood: selectedMood,
            notes: notesInput.value,
            date: new Date().toISOString()
        };

        saveMoodEntry(entry);
        displayMoodHistory();
        resetInput();
    });

    function saveMoodEntry(entry) {
        const entries = getMoodHistory();
        entries.push(entry);
        localStorage.setItem('moodHistory', JSON.stringify(entries));
    }

    function getMoodHistory() {
        return JSON.parse(localStorage.getItem('moodHistory')) || [];
    }

    function displayMoodHistory() {
        historyContainer.innerHTML = '';
        const entries = getMoodHistory();

        entries.forEach(entry => {
            const entryElement = document.createElement('div');
            entryElement.classList.add('mood-entry');

            const moodEmoji = getMoodEmoji(entry.mood);

            entryElement.innerHTML = `
                <div class="mood">${moodEmoji}</div>
                <div class="date">${new Date(entry.date).toLocaleDateString()}</div>
            `;
            historyContainer.appendChild(entryElement);
        });
    }

    function getMoodEmoji(mood) {
        switch (mood) {
            case 'Happy': return '😊';
            case 'Calm': return '😌';
            case 'Okay': return '😐';
            case 'Sad': return '😢';
            case 'Anxious': return '😟';
            default: return '❓';
        }
    }

    function resetInput() {
        selectedMood = null;
        moodOptions.forEach(opt => opt.classList.remove('selected'));
        notesInput.value = '';
    }

    // Initial display of mood history
    displayMoodHistory();
});
