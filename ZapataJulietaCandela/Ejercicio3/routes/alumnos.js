import express from "express";
import {db} from "../config/db.js";
import {validarAlumno,validarId,validarInscripciones,validarNotas,validarValidaciones} from "../middlewares/validaciones.js";

const router = express.Router();

// Obtener todos los alumnos
router.get("/", async (req, res) => {
    const sql = "SELECT am.id AS inscripcion_id, a.id AS idAlumno, a.nombre AS alumno, m.nombre AS materia, am.nota1, am.nota2, am.nota3 FROM alumnos_materias am JOIN alumnos a ON am.idAlumno = a.id JOIN materias m ON am.idMateria = m.id";
    const [rows] = await db.execute(sql);

    res.json({
        success: true,
        data: rows
    });
});

// Crear un nuevo alumno
router.post("/", validarAlumno, validarValidaciones, async (req, res) => {
    const {nombre} = req.body;
    const sql = "INSERT INTO alumnos (nombre) VALUES (?)";
    const [result] = await db.execute(sql, [nombre]);

    res.status(201).json({
        success: true,
        data: {id: result.insertId, nombre}
    });
});

// Inscribir un alumno en una materia
router.post("/inscripcion", validarInscripciones, validarValidaciones, async (req, res) => {
    const {idAlumno, idMateria, nota1, nota2, nota3} = req.body;
    const sql = "INSERT INTO alumnos_materias (idAlumno, idMateria, nota1, nota2, nota3) VALUES (?, ?, ?, ?, ?)";
    const [result] = await db.execute(sql, [idAlumno, idMateria, nota1, nota2, nota3]);

    res.json({ 
        success: true,
        data: {id: result.insertId, idAlumno, idMateria, nota1, nota2, nota3} 
    });
});

// Actualizar el nombre de un alumno 
router.put("/:id", validarId, validarAlumno, validarValidaciones, async (req, res) => {
    const id = Number(req.params.id);
    const { nombre } = req.body;
    const sql = "UPDATE alumnos SET nombre = ? WHERE id = ?";
    const [result] = await db.execute(sql, [nombre, id]);

    if (result.affectedRows === 0) {
        return res.status(404).json({ 
                 success: false, 
                 message: "Alumno no encontrado" }); 
    }

    res.json({ 
        success: true, 
        data: { id, nombre } 
    });
});

// Actualizar las notas de un alumno 
router.put("/notas/:id", validarId, validarNotas, validarInscripciones, async (req, res) => {
    const id = Number(req.params.id);
    const { nota1, nota2, nota3 } = req.body;
    const sql = "UPDATE alumnos_materias SET nota1 = ?, nota2 = ?, nota3 = ? WHERE idAlumno = ?";
    const [result] = await db.execute(sql, [nota1, nota2, nota3, id]);

    if (result.affectedRows === 0) {
        return res.status(404).json({ 
                 success: false, 
                 message: "Alumno no encontrado" }); 
    }

    res.json({ 
        success: true, 
        data: { id, nota1, nota2, nota3 } 
    });
});

// Eliminar un alumno
router.delete("/:id", validarId, validarValidaciones, async (req, res) => {
    const id = Number(req.params.id);
    const sql = "DELETE FROM alumnos WHERE id = ?";
    const [result] = await db.execute(sql, [id]);

    if (result.affectedRows === 0) {
        return res.status(404).json({ 
                 success: false, 
                 message: "Alumno no encontrado" }); 
    }

    res.json({ 
        success: true, 
        message: "Alumno eliminado" 
    });
});

export default router;

