// app.js - E6-M7 Modelado de Relaciones en un Blog Básico
const sequelize = require('./database');
const Usuario = require('./models/Usuario');
const Publicacion = require('./models/Publicacion');

// Establecer las relaciones (One-to-Many)
Usuario.hasMany(Publicacion, {
    foreignKey: 'usuarioId',
    onDelete: 'CASCADE'     // Si se borra el usuario, se borran sus publicaciones
});

Publicacion.belongsTo(Usuario, {
    foreignKey: 'usuarioId'
});

async function main() {
    try {
        console.log('🚀 Iniciando ejercicio E6-M7 - Relaciones con Sequelize\n');

        // Sincronizar modelos (crea las tablas y la clave foránea)
        await sequelize.sync({ force: true });   // force: true para desarrollo (borra datos cada vez)
        console.log('✅ Tablas "usuarios" y "publicaciones" sincronizadas\n');

        // 1. Crear un usuario
        const nuevoUsuario = await Usuario.create({
            nombre: 'Carlos Rodríguez',
            email: 'carlos.rodriguez@example.com'
        });

        console.log('✅ Usuario creado:');
        console.table(nuevoUsuario.toJSON());

        // 2. Crear publicaciones asociadas al usuario
        await nuevoUsuario.createPublicacion({
            titulo: 'Mi primera publicación con Sequelize',
            contenido: 'Este es el contenido de mi primer post. Estoy aprendiendo relaciones en Sequelize.'
        });

        await nuevoUsuario.createPublicacion({
            titulo: 'Ventajas de usar un ORM',
            contenido: 'Los ORMs como Sequelize permiten escribir código más limpio y seguro.'
        });

        console.log('✅ Publicaciones creadas y asociadas al usuario\n');

        // 3. Consultar usuario con sus publicaciones (Eager Loading)
        const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
            include: [{
                model: Publicacion,
                attributes: ['id', 'titulo', 'contenido', 'createdAt']
            }]
        });

        console.log('📄 Usuario con sus publicaciones:');
        console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

        console.log('\n🎉 Ejercicio E6-M7 completado exitosamente!');

    } catch (error) {
        console.error('❌ Error durante la ejecución:', error.message);
    } finally {
        await sequelize.close();
    }
}

// Ejecutar
main();