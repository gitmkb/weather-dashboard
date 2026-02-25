document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const cityInput = document.getElementById('city-input');
    const weatherCard = document.getElementById('weather-card');
    const errorMessage = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');
    const loadingOverlay = document.getElementById('loading');

    // UI Elements for Data
    const elCityName = document.getElementById('city-name');
    const elWeatherDesc = document.getElementById('weather-description');
    const elTemperature = document.getElementById('temperature');
    const elIcon = document.getElementById('weather-icon');
    const elHumidity = document.getElementById('humidity');
    const elWindSpeed = document.getElementById('wind-speed');
    const elFeelsLike = document.getElementById('feels-like');

    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const city = cityInput.value.trim();
        if (!city) return;

        await fetchWeatherData(city);
    });

    async function fetchWeatherData(city) {
        // Show loading, hide previous errors, ensure card is visible for loading state
        hideError();
        weatherCard.classList.remove('hidden');
        loadingOverlay.classList.remove('hidden');

        try {
            // Target the relative /api/weather/ endpoint we built in FastAPI
            const response = await fetch(`/api/weather/${encodeURIComponent(city)}`);

            if (!response.ok) {
                const errData = await response.json();
                throw new Error(errData.detail || 'Failed to fetch weather data');
            }

            const data = await response.json();
            updateUI(data);

        } catch (error) {
            console.error('Weather API Error:', error);
            weatherCard.classList.add('hidden'); // Hide card on error
            showError(error.message);
        } finally {
            loadingOverlay.classList.add('hidden');
        }
    }

    function updateUI(data) {
        // Update text
        elCityName.textContent = data.city;
        elWeatherDesc.textContent = data.description;
        elTemperature.textContent = Math.round(data.temperature);
        elHumidity.textContent = `${data.humidity}%`;
        elWindSpeed.textContent = `${data.wind_speed} m/s`;
        elFeelsLike.textContent = Math.round(data.feels_like);

        // Update Icon (Using OpenWeatherMap's icon service, bypassing the need to store them locally)
        elIcon.src = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;
        elIcon.classList.remove('hidden');

        // Update dynamic theme based on condition
        updateTheme(data.condition);

        // Clear input
        cityInput.value = '';
        cityInput.blur();
    }

    function updateTheme(condition) {
        // Reset old themes
        document.body.className = '';

        // Define known themes from CSS
        const validThemes = ['Clear', 'Clouds', 'Rain', 'Drizzle', 'Thunderstorm', 'Snow'];

        if (validThemes.includes(condition)) {
            document.body.classList.add(`theme-${condition}`);
        } else {
            // Default fallback
            document.body.classList.add('theme-default');
        }
    }

    function showError(msg) {
        errorText.textContent = msg;
        errorMessage.classList.remove('hidden');

        // Auto hide after 4 seconds
        setTimeout(() => {
            hideError();
        }, 4000);
    }

    function hideError() {
        errorMessage.classList.add('hidden');
    }

    // For Demo: Fetch a default city on load
    fetchWeatherData('Paris');
});
