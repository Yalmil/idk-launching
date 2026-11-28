// Advertencia antes de leer el código: este código es probable que no entiendas nada, ya que ni yo lo entiendo, así que si quieres leerlo hazlo bajo tú propio riesgo.


// Importación de varas
async function main() {
    const { select, input, search } = require('@inquirer/prompts'); // Inquierer Prompts
    const { Client, Authenticator } = require('minecraft-launcher-core'); // Minecraft Launcher Core
// ---------------------------------------------------------

const geometryDash = "ES-MX"

if (geometryDash == "ES-MX") {
console.log("Al usar IDK Launching aceptas los terminos de servicio: https://idk-launching.pages.dev")

// Preguntas
// let version = await select({
//     message: '¿Que versión de Minecraft quieres jugar?',
//     choices: [
// {"value": "1.21.1","name": "1.21.1"},
// {"value": "1.21","name": "1.21"},
// {"value": "1.20.6", "name": "1.20.6"},
// {"value": "1.20.1", "name": "1.20.1"},
//     ],
// })

let version = await input({ message: '¿Que versión quieres jugar?', })

// segunda pregunta

let name = await input({ message: '¿Con que nombre quieres jugar?' });

const modloader = await select({
  message: '¿Con que modloader quieres jugar?',
  choices: [
    { name: 'Forge', value: 'forge', disabled: true },
    { name: 'Vanilla', value: 'vanilla'},
  ],
});

let ram = await input({ message: '¿Cuanta RAM máxima quieres asignar? (Si lo dejas en blanco usarás el por defecto: 4GB) ' });



if (ram == "") {
    ram = "4G"
} // 47:17
else if (ram.endsWith("B")) {
    ram = parseInt(ram) + "G"
} // 49:7

if (version == version)
{
    value_forge = "forge-" + version
}
if (name == "") {
name = "Peri"
}

// --------------------------------------------------

// Forge
if (modloader == "forge") {
const launcher = new Client();

let opts = {
        url: {
mavenForge: 'https://yalmil.pages.dev/texturas/versions.json'
    },
    authorization: Authenticator.getAuth(name),
    root: "./minecraft",
    version: {
        number: value_forge,
        type: "release"
    },
    memory: {
        max: ram,
        min: "1G"
    }
}


launcher.launch(opts);
launcher.on('debug', (e) => console.log(e));
launcher.on('data', (e) => console.log(e));
console.log("[IDK Lauching]: Iniciando Minecraft con Forge " + version)
} // 39:27

// ---------------------------------------
// Vanilla

else if (modloader == "vanilla") {
const launcher = new Client();

let opts = {
    authorization: Authenticator.getAuth(name),
    root: "./minecraft",
    version: {
        number: version,
        type: "release"
    },
    memory: {
        max: ram,
        min: "1G"
    }
}

launcher.launch(opts);
launcher.on('debug', (e) => console.log(e));
launcher.on('data', (e) => console.log(e));
console.log("[IDK Lauching]: Iniciando Minecraft " + version)


} // 62:35
} // 32:62

};
main().catch(console.error);

