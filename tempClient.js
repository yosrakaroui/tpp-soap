const soap = require('soap');

const WSDL_URL = 'http://localhost:8001/temperature?wsdl';

async function main() {
    try {
        const client = await soap.createClientAsync(WSDL_URL);
        console.log('✅ Client Température connecté !\n');

        // 100°C en Fahrenheit (doit donner 212)
        const r1 = await client.CelsiusToFahrenheitAsync({ value: 100 });
        console.log(`100°C = ${r1[0].result}°F`);

        // 32°F en Celsius (doit donner 0)
        const r2 = await client.FahrenheitToCelsiusAsync({ value: 32 });
        console.log(`32°F = ${r2[0].result}°C`);

        // 0°C en Kelvin (doit donner 273.15)
        const r3 = await client.CelsiusToKelvinAsync({ value: 0 });
        console.log(`0°C = ${r3[0].result}K`);

    } catch (error) {
        console.error('Erreur:', error.message);
    }
}

main();