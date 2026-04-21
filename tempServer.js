const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8001; // port différent du calculateur !

const temperatureService = {
    TemperatureService: {
        TemperaturePort: {

            // Celsius → Fahrenheit : F = C × 9/5 + 32
            CelsiusToFahrenheit: function(args) {
                const c = parseFloat(args.value);
                const result = c * 9/5 + 32;
                console.log(`${c}°C = ${result}°F`);
                return { result: result };
            },

            // Fahrenheit → Celsius : C = (F - 32) × 5/9
            FahrenheitToCelsius: function(args) {
                const f = parseFloat(args.value);
                const result = (f - 32) * 5/9;
                console.log(`${f}°F = ${result}°C`);
                return { result: result };
            },

            // Celsius → Kelvin : K = C + 273.15
            CelsiusToKelvin: function(args) {
                const c = parseFloat(args.value);
                const result = c + 273.15;
                console.log(`${c}°C = ${result}K`);
                return { result: result };
            }
        }
    }
};

const wsdlPath = path.join(__dirname, 'temperature.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

app.listen(PORT, function() {
    console.log(`🌡️ Serveur Température démarré sur http://localhost:${PORT}`);
    soap.listen(app, '/temperature', temperatureService, wsdl);
    console.log(`📄 WSDL: http://localhost:${PORT}/temperature?wsdl`);
});