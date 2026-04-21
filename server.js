const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 8000;

const calculatorService = {
    CalculatorService: {
        CalculatorPort: {

            Add: function(args) {
                const result = parseFloat(args.a) + parseFloat(args.b);
                console.log(`Add: ${args.a} + ${args.b} = ${result}`);
                return { result: result };
            },

            Subtract: function(args) {
                const result = parseFloat(args.a) - parseFloat(args.b);
                console.log(`Subtract: ${args.a} - ${args.b} = ${result}`);
                return { result: result };
            },

            Multiply: function(args) {
                const result = parseFloat(args.a) * parseFloat(args.b);
                console.log(`Multiply: ${args.a} * ${args.b} = ${result}`);
                return { result: result };
            },

            Divide: function(args) {
                if (parseFloat(args.b) === 0) {
                    throw {
                        Fault: {
                            Code: { Value: 'DIVIDE_BY_ZERO' },
                            Reason: { Text: 'Division par zéro impossible' }
                        }
                    };
                }
                const result = parseFloat(args.a) / parseFloat(args.b);
                console.log(`Divide: ${args.a} / ${args.b} = ${result}`);
                return { result: result };
            },

            Modulo: function(args) {
                if (parseFloat(args.b) === 0) {
                    throw {
                        Fault: {
                            Code: { Value: 'MODULO_BY_ZERO' },
                            Reason: { Text: 'Modulo par zéro impossible' }
                        }
                    };
                }
                const result = parseFloat(args.a) % parseFloat(args.b);
                console.log(`Modulo: ${args.a} % ${args.b} = ${result}`);
                return { result: result };
            },

            Power: function(args) {
                const result = Math.pow(parseFloat(args.a), parseFloat(args.b));
                console.log(`Power: ${args.a} ^ ${args.b} = ${result}`);
                return { result: result };
            }

        }
    }
};

const wsdlPath = path.join(__dirname, 'calculator.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

app.listen(PORT, function() {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    soap.listen(app, '/calculator', calculatorService, wsdl);
    console.log(`📄 WSDL disponible sur http://localhost:${PORT}/calculator?wsdl`);
});