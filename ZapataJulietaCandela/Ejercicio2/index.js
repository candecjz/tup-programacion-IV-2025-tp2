import express from "express"
import {conectarDB} from "./config/db.js"
import tareasRouter from "./routes/tareas.js"

const app = express();
const port = 3000

conectarDB()

app.use(express.json())

app.use("/tareas", tareasRouter)

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
})
