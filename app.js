const mongoose = require('mongoose');

//Conectar a MongoDB
mongoose.connect('mongodb+srv://grupo-24:grupo-24@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')

.then(() => console.log('Conexion exitosa a MongoDB'))
.catch(error => console.error('Error al conectar a MongoDB:', error));

//Definir el esquema
const superHeroSchema = new mongoose.Schema({
    nombreSuperHeroe: { type: String, required: true },
    nombreReal: { type: String, required: true},
    edad: { type: Number, min: 0},
    planetaOrigen: { type: String, default: 'Desconocido' },
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    createdAt: { type: Date, default: Date.now },
    creador: String,
}, { collection: "Grupo-24" });

const SuperHero = mongoose.model('SuperHero', superHeroSchema);

//Metodos CRUD:
//Insertar 
async function insertSuperHero() {
    const hero = new SuperHero({
        nombreSuperHeroe: 'Spiderman',
        nombreReal: 'Peter Parker',
        edad: 25,
        planetaOrigen: 'Tierra',
        debilidad: 'Radioactiva',
        poderes: ['Trepar paredes', 'Sentido aracnido', 'Superfuerza', 'Agilidad'],
        aliados: ['Ironman'],
        enemigos: ['Duende verde'],
        creador: 'Martin'
    });
    await hero.save();
    console.log('Superheroe insertado:', hero);  
}

insertSuperHero();

//Actualizar 
async function updateSuperHero(nombreSuperHeroe) {
    const result = await SuperHero.updateOne(
        { nombreSuperHeroe: nombreSuperHeroe },
        { $set: { edad: 26 } }
    );
    console.log('Resultado de la actualizacion:', result);
}
    
updateSuperHero('Spiderman');

//Eliminar 
async function deleteSuperHero(nombreSuperHeroe) {
    const result = await SuperHero.deleteOne({ nombreSuperHeroe: nombreSuperHeroe });
    console.log('Superheroe eliminado:', result);
}
    
deleteSuperHero('Spiderman');

//Buscar 
async function findSuperHeroes() {
    const heroes = await SuperHero.find({ planetaOrigen: 'Tierra' });
    console.log('Superheroe encontrados:', heroes);
}
    
findSuperHeroes();