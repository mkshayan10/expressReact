import express from "express";
import Connection from "./Connection.js";
import router from "./router.js";
import cors from "cors"


const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors())
app.use("/api", router);


Connection().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}).catch(err => console.error(err));
