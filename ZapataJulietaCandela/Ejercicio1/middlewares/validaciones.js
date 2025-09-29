import { body,param, validationResult} from "express-validator";

export const validarLados = [
  body("lado1").isFloat({ min: 0.1 }).withMessage("El 'lado1' debe ser un número mayor a 0"),
  body("lado2").isFloat({ min: 0.1 }).withMessage("El 'lado2' debe ser un número mayor a 0")]

export const validarId = [param("id").isInt({ min: 1 }).withMessage("El 'id' debe ser un número positivo mayor a 0")]

export const validarValidaciones = (req, res, next) => {
  const validacion = validationResult(req); 
  if (!validacion.isEmpty()) {
    return res.status(400).json({
        success: false,
        message: "Error en la validación",
        errors: validacion.array(),
  }
    )};
    next();
};