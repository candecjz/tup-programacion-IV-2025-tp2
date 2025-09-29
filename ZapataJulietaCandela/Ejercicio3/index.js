import express from "express"
import {conectarDB} from "./config/db.js"
import alumnosRouter from "./routes/alumnos.js"
import materiasRouter from "./routes/materias.js"

const app = express();
const port = 3000

conectarDB()

app.use(express.json())

app.use("/alumnos", alumnosRouter)
app.use("/materias", materiasRouter)

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
})
