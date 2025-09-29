import express from "express"
import rectangulosRouter from "./routes/rectangulos.js"

const app = express();
const port = 3000

app.use(express.json())

app.get("/",(req, res) => {
  res.send("Hola mundo")
})

app.use("/rectangulos", rectangulosRouter)

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`)
})

