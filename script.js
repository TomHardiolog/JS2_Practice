async function getCurrentWeatherByCity(city) {
    const data = await fetch(`http://api.weatherapi.com/v1/current.json?key=6dd8b281c33b4303b6f213112252911&q=${city}&aqi=no`)
    const currentWeather = await data.json()
    return currentWeather
}

async function getForecastByCity(city) {
    const data = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=6dd8b281c33b4303b6f213112252911&q=${city}&aqi=no&days=2`)
    const forecast = await data.json()
    return forecast
}


const locationInput = document.querySelector('.location-input')
const locationButton = document.querySelector('.location-button')

locationButton.addEventListener('click', async () => {
    const locationInputValue = locationInput.value.trim()
    if (!locationInputValue) return

    const currentWeather = await getCurrentWeatherByCity(locationInputValue)
    const forecast = await getForecastByCity(locationInputValue)

    const currentWeatherIcon = `http:${currentWeather.current.condition.icon}`
    const currentWeatherTemperature = currentWeather.current.temp_c
    const currentWeatherStatus = currentWeather.current.condition.text

    resetWeatherApp()

    renderCurrentWeather(currentWeatherIcon, currentWeatherTemperature, currentWeatherStatus)

    renderForecast(forecast)
})


function renderCurrentWeather(iconSrc, temperature, status) {
    const currentWeatherIconEl = document.createElement('img')
    currentWeatherIconEl.setAttribute('class', 'current-weather-icon')
    currentWeatherIconEl.setAttribute('src', iconSrc)

    const currentWeatherTemperatureEl = document.createElement('p')
    currentWeatherTemperatureEl.setAttribute('class', 'current-weather-temperature')
    currentWeatherTemperatureEl.innerHTML = `${Math.round(temperature)}°C`

    const currentWeatherStatusEl = document.createElement('p')
    currentWeatherStatusEl.setAttribute('class', 'current-weather-status')
    currentWeatherStatusEl.innerHTML = status

    const currentWeather = document.querySelector('.current-weather')
    currentWeather.appendChild(currentWeatherIconEl)
    currentWeather.appendChild(currentWeatherTemperatureEl)
    currentWeather.appendChild(currentWeatherStatusEl)
}

function createForecastElement(iconSrc, label, temperature) {
    const forecastElement = document.createElement('div')
    forecastElement.setAttribute('class', 'forecast-element')

    const forecastTime = document.createElement('p')
    forecastTime.setAttribute('class', 'forecast-time')
    forecastTime.innerHTML = label

    const forecastIcon = document.createElement('img')
    forecastIcon.setAttribute('class', 'forecast-icon')
    forecastIcon.setAttribute('src', `http:${iconSrc}`)

    const forecastTemperature = document.createElement('p')
    forecastTemperature.setAttribute('class', 'forecast-temperature')
    forecastTemperature.innerHTML = `${Math.round(temperature)}°C`

    forecastElement.appendChild(forecastTime)
    forecastElement.appendChild(forecastIcon)
    forecastElement.appendChild(forecastTemperature)

    return forecastElement
}

function renderForecast(forecast) {
    const forecastContainer = document.querySelector('.forecast')

    const allHours = forecast.forecast.forecastday
        .flatMap(day => day.hour)

    const now = new Date(
        forecast.location.localtime.replace(' ', 'T')
    )

    const startIndex = allHours.findIndex(h => {
        const t = new Date(h.time.replace(' ', 'T'))
        return t >= now
    })

    const safeStartIndex = startIndex === -1 ? 0 : startIndex

    const slice = allHours.slice(safeStartIndex, safeStartIndex + 24)

    slice.forEach((forecastItem, index) => {
        const dateObj = new Date(forecastItem.time.replace(' ', 'T'))

        const hourStr = String(dateObj.getHours()).padStart(2, '0') + ':00'

        const label = index === 0 ? 'Сейчас' : hourStr

        const forecastElement = createForecastElement(forecastItem.condition.icon, label, forecastItem.temp_c)

        forecastContainer.appendChild(forecastElement)
    })
}

function resetWeatherApp() {
    const currentWeather = document.querySelector('.current-weather')
    currentWeather.innerHTML = ''

    const forecastContainer = document.querySelector('.forecast')
    forecastContainer.innerHTML = ''
}