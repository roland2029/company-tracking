const growth = document.getElementById("growthChart");
const industry = document.getElementById("industryChart");
const foundedYear = document.getElementById("foundedYearChart");

fetch("https://script.google.com/macros/s/AKfycbzunL5BgDX-chQwfVPXfI-RhLCSoHjX-of1J5XkSlEIm66fsQUdpo7tIZZZpESUs2ln/exec")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        // Bar chart
        const companyNames = data.map(row => row.name);
        const employees = data.map(row => row.number_of_employees_currently);

        new Chart(growth, {
            type: "bar",
            data: {
                labels: companyNames,
                datasets: [{
                    label: "Employees",
                    data: employees
                }]
            },
            options: {
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const companyName = companyNames[index];
                        window.location.href = `company.html?name=${encodeURIComponent(companyName)}`;
                    }
                }
            }
        });

        // Pie chart
        const industries = data.map(row => row.industry);

        // Count companies in each industry
        const counts = {};

        industries.forEach(industry => {
            counts[industry] = (counts[industry] || 0) + 1;
        });

        new Chart(industry, {
            type: "pie",
            data: {
                labels: Object.keys(counts),
                datasets: [{
                    label: "Companies by Industry",
                    data: Object.values(counts),
                    backgroundColor: [
                        '#FF6384',
                        '#36A2EB',
                        '#FFCE56',
                        '#4BC0C0',
                        '#9966FF',
                        '#FF9F40',
                        '#FF6384',
                        '#C9CBCF',
                        '#E7E9ED',
                        '#76D7C4'
                    ]
                }]
            },
            options: {
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const industryName = Object.keys(counts)[index];
                        const firstCompany = data.find(company => company.industry === industryName);
                        if (firstCompany) {
                            window.location.href = `sources.html`;
                        }
                    }
                }
            }
        });

        // Founded year chart
        const foundedYears = data.map(row => row.founded_year);
        const foundedYearCounts = {};
        foundedYears.forEach(year => {
            foundedYearCounts[year] = (foundedYearCounts[year] || 0) + 1;
        });

        new Chart(foundedYear, {
            type: "bar",
            data: {
                labels: Object.keys(foundedYearCounts),
                datasets: [{
                    label: "Companies by Founded Year",
                    data: Object.values(foundedYearCounts)
                }]
            },
            options: {
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const foundedYear = Object.keys(foundedYearCounts)[index];
                        window.location.href = `sources.html?year=${encodeURIComponent(foundedYear)}`;
                    }
                }
            }
        });

    })
    .catch(error => console.error(error));