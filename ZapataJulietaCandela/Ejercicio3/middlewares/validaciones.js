import {body, param, validationResult} from "express-validator";

export const validarId = [
    param("id").isInt().withMessage("El id debe ser un número entero"),];

export const validarMateria = [
    body("nombre")
        .isString().withMessage("El nombre debe ser una cadena de texto").notEmpty().withMessage("El nombre no puede estar vacío"),
]

export const validarAlumno = [
    body("nombre")
        .isString().withMessage("El nombre debe ser una cadena de texto").notEmpty().withMessage("El nombre no puede estar vacío"),
]

export const validarInscripciones = [
    body("alumnoId")
        .isInt({min: 1}).withMessage("El id del alumno debe ser un número entero"),
    body("materiaId")
        .isInt({min: 1}).withMessage("El id de la materia debe ser un número entero"),
    body("nota1")
        .isFloat({min: 0, max: 10}).withMessage("La nota1 debe ser un número entre 0 y 10"),
    body("nota2")
        .isFloat({min: 0, max: 10}).withMessage("La nota2 debe ser un número entre 0 y 10"),
    body("nota3")
        .isFloat({min: 0, max: 10}).withMessage("La nota3 debe ser un número entre 0 y 10"),
]

export const validarNotas = [
    body("nota1")
        .isFloat({min: 0, max: 10}).withMessage("La nota1 debe ser un número entre 0 y 10"),
    body("nota2")
        .isFloat({min: 0, max: 10}).withMessage("La nota2 debe ser un número entre 0 y 10"),
    body("nota3")
        .isFloat({min: 0, max: 10}).withMessage("La nota3 debe ser un número entre 0 y 10"),
]

export const validarValidaciones = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }
    next();
}
