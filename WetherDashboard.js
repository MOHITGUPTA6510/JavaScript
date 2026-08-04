async function getWeatherDashboard(cityName ,lat , lon){
    try{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);

        if(!response.ok){
            throw new Error(`Invalid longitude ${lon} and latitude ${lat}`);
        }

        const data = await response.json();

        const  { current_weather:{temperature : temp ,  windspeed : wind}} = data;

        console.log("City name   : ", cityName);
        console.log("Temperature : ",temp ," 'C");
        console.log("Windspeed   : " , wind , " km/h");


    }catch(error){
        console.log("Error Message : ", error.message);
    }
}
getWeatherDashboard("Tokyo",35.6895,139.6917);