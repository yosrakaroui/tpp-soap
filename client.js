const soap = require('soap');

const WSDL_URL = 'http://localhost:8000/calculator?wsdl';

async function main() {
    try {
        const client = await soap.createClientAsync(WSDL_URL);
        console.log('✅ Client SOAP connecté !');
        console.log('\n--- Tests des opérations ---\n');

        const addResult = await client.AddAsync({ a: 10, b: 5 });
        console.log(`Addition: 10 + 5 = ${addResult[0].result}`);

        const subResult = await client.SubtractAsync({ a: 10, b: 3 });
        console.log(`Soustraction: 10 - 3 = ${subResult[0].result}`);

        const mulResult = await client.MultiplyAsync({ a: 4, b: 7 });
        console.log(`Multiplication: 4 × 7 = ${mulResult[0].result}`);

        const divResult = await client.DivideAsync({ a: 20, b: 4 });
        console.log(`Division: 20 ÷ 4 = ${divResult[0].result}`);

        const modResult = await client.ModuloAsync({ a: 10, b: 3 });
        console.log(`Modulo: 10 % 3 = ${modResult[0].result}`);

        const powResult = await client.PowerAsync({ a: 2, b: 8 });
        console.log(`Puissance: 2 ^ 8 = ${powResult[0].result}`);

        console.log('\n--- Tests erreurs ---');
        try {
            await client.DivideAsync({ a: 10, b: 0 });
        } catch (error) {
            console.log('❌ Division par zéro:',
                error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
        }

        try {
            await client.ModuloAsync({ a: 10, b: 0 });
        } catch (error) {
            console.log('❌ Modulo par zéro:',
                error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message);
        }

    } catch (error) {
        console.error('Erreur de connexion:', error.message);
    }
}

main();