document.addEventListener('DOMContentLoaded', () => {
    const therapistListContainer = document.getElementById('therapist-list-container');

    const therapists = [
        {
            name: 'Dr. Evelyn Reed',
            specialty: 'Cognitive Behavioral Therapy (CBT)',
            bio: 'Dr. Reed specializes in helping clients with anxiety and depression using evidence-based CBT techniques.',
            image: 'https://i0.wp.com/picjumbo.com/wp-content/uploads/woman-listening-to-music-on-a-sofa.jpg?w=600&quality=80'
        },
        {
            name: 'Dr. Samuel Chen',
            specialty: 'Mindfulness-Based Stress Reduction (MBSR)',
            bio: 'Dr. Chen is a certified MBSR instructor who helps clients manage stress and improve their overall well-being.',
            image: 'https://i0.wp.com/picjumbo.com/wp-content/uploads/man-in-red-shoes-standing-in-front-of-ferrari-red-bmw-free-photo.jpg?w=600&quality=80'
        },
        {
            name: 'Dr. Isabella Rossi',
            specialty: 'Trauma and PTSD',
            bio: 'Dr. Rossi has extensive experience working with clients who have experienced trauma and PTSD.',
            image: 'https://i0.wp.com/picjumbo.com/wp-content/uploads/business-woman-entrepreneur-working-in-the-office.jpg?w=600&quality=80'
        },
        {
            name: 'Dr. Marcus Cole',
            specialty: 'Relationship Counseling',
            bio: 'Dr. Cole helps couples and individuals navigate relationship challenges and build healthier connections.',
            image: 'https://i0.wp.com/picjumbo.com/wp-content/uploads/young-beautiful-blonde-portrait-on-a-train-free-photo.jpeg?w=600&quality=80'
        }
    ];

    function displayTherapists(therapistData) {
        therapistListContainer.innerHTML = '';
        therapistData.forEach(therapist => {
            const card = document.createElement('div');
            card.classList.add('therapist-card');
            card.innerHTML = `
                <img src="${therapist.image}" alt="${therapist.name}">
                <div class="therapist-card-content">
                    <h3>${therapist.name}</h3>
                    <p><strong>Specialty:</strong> ${therapist.specialty}</p>
                    <p>${therapist.bio}</p>
                    <a href="#" class="view-profile-btn">View Profile</a>
                </div>
            `;
            therapistListContainer.appendChild(card);
        });
    }

    // Initial display of all therapists
    displayTherapists(therapists);

    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    function filterTherapists() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTherapists = therapists.filter(therapist => {
            return (
                therapist.name.toLowerCase().includes(searchTerm) ||
                therapist.specialty.toLowerCase().includes(searchTerm) ||
                therapist.bio.toLowerCase().includes(searchTerm)
            );
        });
        displayTherapists(filteredTherapists);
    }

    searchBtn.addEventListener('click', filterTherapists);
    searchInput.addEventListener('keyup', event => {
        if (event.key === 'Enter') {
            filterTherapists();
        }
    });
});
