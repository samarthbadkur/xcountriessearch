import React, { useState, useEffect } from 'react';
import '../Styles/Home.css';

function Home() {
    const [countries, setCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCountries();
    }, []);

    const fetchCountries = async () => {
        try {
            const response = await fetch('https://countries-search-data-prod-812920491762.asia-south1.run.app/countries');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setCountries(data);
            setFilteredCountries(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching countries:', error);
            setLoading(false);
        }
    };

    const handleSearch = (event) => {
        const value = event.target.value;
        setSearchTerm(value);

        if (value.trim() === '') {
            setFilteredCountries(countries);
        } else {
            const filtered = countries.filter(country =>
                country.common.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredCountries(filtered);
        }
    };

    return (
        <div className="container">
            <h1>Country Flags</h1>
            <div className="search-container">
                <input
                    type="text"
                    className="search-bar"
                    placeholder="Search for countries..."
                    value={searchTerm}
                    onChange={handleSearch}
                />
            </div>

            {loading ? (
                <div className="loading">Loading countries...</div>
            ) : (
                <>
                    {filteredCountries.length > 0 ? (
                        <div className="countries-grid">
                            {filteredCountries.map((country, index) => (
                                <div key={`${country.common}-${index}`} className="countryCard">
                                    <img src={country.png} alt={`${country.common}`} />
                                    <p>{country.common}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">No countries found</div>
                    )}
                </>
            )}
        </div>
    );
}

export default Home;
