import { fetchWeatherApi } from "openmeteo";
export default async function OpenMeteo() {

const params = {
	latitude: 52.52,
	longitude: 13.41,
	start_date: "2025-12-31",
	end_date: "2026-01-03",
	models: ["CMCC_CM2_VHR4", "FGOALS_f3_H", "HiRAM_SIT_HR", "MRI_AGCM3_2_S", "EC_Earth3P_HR", "MPI_ESM1_2_XR", "NICAM16_8S"],
	daily: ["temperature_2m_max", "wind_speed_10m_mean", "precipitation_sum", "relative_humidity_2m_mean"],
};
const url = "https://climate-api.open-meteo.com/v1/climate";
const responses = await fetchWeatherApi(url, params);

// Process 1 location and 7 models
for (const response of responses) {
	// Attributes for timezone and location
	const latitude = response.latitude();
	const longitude = response.longitude();
	const elevation = response.elevation();
	const utcOffsetSeconds = response.utcOffsetSeconds();
	
	console.log(
		`\nCoordinates: ${latitude}°N ${longitude}°E`,
		`\nElevation: ${elevation}m asl`,
		`\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
		`\nModel Nº: ${response.model()}`,
	);
	
	const daily = response.daily()!;
	
	// Note: The order of weather variables in the URL query and the indices below need to match!
	const weatherData = {
		daily: {
			time: Array.from(
				{ length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() }, 
				(_, i) => new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000)
			),
			temperature_2m_max: daily.variables(0)!.valuesArray(),
			wind_speed_10m_mean: daily.variables(1)!.valuesArray(),
			precipitation_sum: daily.variables(2)!.valuesArray(),
			relative_humidity_2m_mean: daily.variables(3)!.valuesArray(),
		},
	};
	
	// The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
	console.log("\nDaily data:\n", weatherData.daily)
}}