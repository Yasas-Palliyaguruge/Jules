document.addEventListener('DOMContentLoaded', () => {
    const saveJournalBtn = document.getElementById('save-journal-btn');
    const journalEntryInput = document.getElementById('journal-entry');

    saveJournalBtn.addEventListener('click', () => {
        const entryText = journalEntryInput.value;
        if (entryText.trim() === '') {
            alert('Please write something in your journal before saving.');
            return;
        }

        const entry = {
            text: entryText,
            date: new Date().toISOString()
        };

        saveJournalEntry(entry);
        alert('Journal entry saved!');
        journalEntryInput.value = '';
    });

    function saveJournalEntry(entry) {
        const entries = getJournalHistory();
        entries.push(entry);
        localStorage.setItem('journalHistory', JSON.stringify(entries));
    }

    function getJournalHistory() {
        return JSON.parse(localStorage.getItem('journalHistory')) || [];
    }
});
