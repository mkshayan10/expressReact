import { Router } from "express";
import * as rh from "./reqhandler.js";

const router = Router();

router.post("/adddata", rh.TestFunction);
router.get("/getdata", rh.GetFunction);
router.get("/getsingleuser/:id",rh.getsingleemployee)


router.get("/finddata", rh.FindFunction);
router.put("/updatedata", rh.UpdateFunction);
router.delete("/deletedata/:id", rh.DeleteFunction);

export default router;
