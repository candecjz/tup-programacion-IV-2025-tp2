import express from 'express';
import {db} from "../config/db.js";
import {validarId, validarMateria, validarValidaciones} from "../middlewares/validaciones.js"

const router = express.Router();

// Obtener todas las materias
router.get("/", async (req, res) => {
    const sql = "SELECT * FROM materias";
    const [rows] = await db.execute(sql)

    res.json({
        success: true,
        data: rows
    });
});

// Crear una nueva materia
router.post("/", validarMateria, validarValidaciones, async (req, res) => {
    const { nombre } = req.body;
    const sql = "INSERT INTO materias (nombre) VALUES (?)";
    const [result] = await db.execute(sql, [nombre]);

    res.status(201).json({
        success: true,
        data: {id: result.insertId, nombre }
    });
});

// Actualizar el nombre de una materia
router.put("/:id", validarMateria, validarValidaciones, async (req, res) => {
    const id = Number(req.params.id);
    const { nombre } = req.body;
    const sql = "UPDATE materias SET nombre = ? WHERE id = ?";
    const [result] = await db.execute(sql, [nombre, id]);

    if (result.affectedRows === 0) {
        return res.status(404).json({ 
                 success: false, 
                 message: "Materia no encontrada" }); 
    }

    res.json({ 
        success: true, 
        data: { id, nombre } 
    });
});

// Eliminar una materia
router.delete("/:id", validarId, validarValidaciones, async (req, res) => {
    const id = Number(req.params.id);
    const sql = "DELETE FROM materias WHERE id = ?";
    const [result] = await db.execute(sql, [id]);

    if (result.affectedRows === 0) {
        return res.status(404).json({ 
                 success: false, 
                 message: "Materia no encontrada" }); 
    }

    res.json({ 
        success: true, 
        message: "Materia eliminada" 
    });
});

export default router;