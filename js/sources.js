fetch("https://script.google.com/macros/s/AKfycbzunL5BgDX-chQwfVPXfI-RhLCSoHjX-of1J5XkSlEIm66fsQUdpo7tIZZZpESUs2ln/exec")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("sources-container");
        const searchInput = document.getElementById("search-input");
        const searchResults = document.getElementById("search-results");

        // Get year from URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const yearFilter = urlParams.get('year');

        // Filter by year if parameter exists
        let filteredData = data;
        if (yearFilter) {
            filteredData = data.filter(company => company.founded_year == yearFilter);
        }

        // Function to display companies
        function displayCompanies(companies) {
            container.innerHTML = '';
            companies.forEach(company => {
                const card = document.createElement("div");
                card.className = "card";

                const name = document.createElement("h2");
                name.textContent = company.name;

                const industry = document.createElement("p");
                industry.textContent = company.industry;

                const description = document.createElement("p");
                description.textContent = company.description || "incoming";

                const source = document.createElement("p");
                source.className = "source-link";
                source.innerHTML = `<a href="${company.source_url}" target="_blank">Source</a>`;

                card.appendChild(name);
                card.appendChild(industry);
                card.appendChild(description);
                card.appendChild(source);
                container.appendChild(card);
            });
        }

        // Initial display
        displayCompanies(filteredData);

        // Search autocomplete
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            searchResults.innerHTML = '';

            if (query.length < 2) {
                return;
            }

            const matches = data.filter(company =>
                company.name.toLowerCase().includes(query)
            );

            matches.forEach(company => {
                const result = document.createElement("div");
                result.className = "search-result-item";
                result.textContent = company.name;
                result.addEventListener('click', function() {
                    searchInput.value = company.name;
                    searchResults.innerHTML = '';
                    displayCompanies([company]);
                });
                searchResults.appendChild(result);
            });
        });

        // Close search results when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.innerHTML = '';
            }
        });
    })
    .catch(error => console.error(error));
