const apiKey = '8a580d2e432149bb95641d31bd42e3f6';
const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('newsContainer');
        container.innerHTML = '';
        data.articles.forEach(article => {
            const card = document.createElement('div');
            card.classList.add('news-card');
            card.innerHTML = `
        <h3><a href="${article.url}" target="_blank">${article.title}</a></h3>
        <p>${article.description || 'No description available.'}</p>
        ${article.urlToImage ? `<img src="${article.urlToImage}" alt="News Image">` : ''}
        <p><small>Source: ${article.source.name}</small></p>
      `;
            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('newsContainer').innerHTML =
            `<p>Failed to load news. Please try again later.</p>`;
    });
