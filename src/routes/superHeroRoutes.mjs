import express from 'express';

import { ObtenerSuperHeroePorIdController, obtenerTodosLosSuperHeroesController, buscarSuperHeroesPorAtributoController, obtenerSuperHeroesMayoresDe30Controller, crearSuperheroeController, actualizarSuperHeroeController, eliminarSuperPorIdController, eliminarSuperPorNombreController } from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes', obtenerTodosLosSuperHeroesController);
router.get('/heroes/:id', ObtenerSuperHeroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperHeroesPorAtributoController);
router.get('/heroes/mayor/mayores-30', obtenerSuperHeroesMayoresDe30Controller);

//post
router.post('/heroes', crearSuperheroeController);

//put
router.put('/actualizarHeroe/:id', actualizarSuperHeroeController);

//delete por id
router.delete('/eliminarSuperID/:id', eliminarSuperPorIdController);

//delete por nombre
router.delete('/eliminarSuperNombre/:nombreSuperHeroe', eliminarSuperPorNombreController);




export default router;