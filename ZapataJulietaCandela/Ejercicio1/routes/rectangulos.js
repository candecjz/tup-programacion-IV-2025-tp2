import express from "express";
import db from "../config/db.js";
import { validarLados, validarId, validarValidaciones } from "../middlewares/validaciones.js";

export const router = express.Router();

const obtenerSuperficie = (lado1, lado2) => {
  return lado1 * lado2
}

const obtenerPerimetro = (lado1, lado2) => {
  return 2 * (lado1 + lado2)
}

router.get("/", async (req, res) => {
  const sql = "SELECT * FROM rectangulos";
  const [rows] = await db.execute(sql);
  res.json({ 
    success: true, 
    data: rows 
  });
})

router.get("/:id", validarId, validarValidaciones, async (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM rectangulos WHERE id = ?";
  const [rows] = await db.execute(sql, [id]);
  if (rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({ 
    success: true, 
    data: rows[0] 
  });
})

router.post("/", validarLados, validarValidaciones, async (req, res) => {
  const { lado1, lado2 } = req.body;
  const perimetro = obtenerPerimetro(lado1, lado2);
  const superficie = obtenerSuperficie(lado1, lado2);
  const sql = "INSERT INTO rectangulos (lado1, lado2, perimetro, superficie) VALUES (?,?,?,?)";
  const [result] = await db.execute(sql, [lado1, lado2, perimetro, superficie]);
  res.status(201).json({
    success: true,
    data: { id: result.insertId, lado1, lado2, perimetro, superficie },
  });
})

router.put("/:id", validarId, validarLados, validarValidaciones, async (req, res) => {
  const { id } = req.params;
  const { lado1, lado2 } = req.body;
  const perimetro = obtenerPerimetro(lado1, lado2);
  const superficie = obtenerSuperficie(lado1, lado2);
  const sql = "UPDATE rectangulos SET lado1=?, lado2=?, perimetro=?, superficie=? WHERE id=?";
  const [result] = await db.execute(sql, [lado1, lado2, perimetro, superficie, id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({
    success: true,
    data: { id, lado1, lado2, perimetro, superficie },
  });
})

router.delete("/:id", validarId, validarValidaciones, async (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM rectangulos WHERE id=?";
  const [result] = await db.execute(sql, [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({ 
    success: true, 
    data: id 
  });
})

export default router;