document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts-container');

    const posts = [
        {
            title: 'Share a small victory from your week!',
            author: 'Admin',
            replies: 15,
            lastReply: '2 hours ago'
        },
        {
            title: 'Tips for managing anxiety during a busy week?',
            author: 'JaneDoe',
            replies: 8,
            lastReply: '5 hours ago'
        },
        {
            title: 'What are your favorite mindfulness exercises?',
            author: 'JohnSmith',
            replies: 22,
            lastReply: '1 day ago'
        },
        {
            title: 'Feeling lonely, anyone want to chat?',
            author: 'LonelySoul',
            replies: 3,
            lastReply: '1 day ago'
        }
    ];

    function displayPosts(postData) {
        postsContainer.innerHTML = '';
        postData.forEach(post => {
            const postElement = document.createElement('div');
            postElement.classList.add('post-item');
            postElement.innerHTML = `
                <div>
                    <a href="#" class="post-item-title">${post.title}</a>
                    <div class="post-item-meta">by ${post.author} | Last reply: ${post.lastReply}</div>
                </div>
                <div class="post-item-replies">
                    <div class="count">${post.replies}</div>
                    <div>replies</div>
                </div>
            `;
            postsContainer.appendChild(postElement);
        });
    }

    // Initial display of all posts
    displayPosts(posts);
});
