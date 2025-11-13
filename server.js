import express from "express";
import { Caught, Fish } from "./models.js";

const app = express();
app.use(express.json());

app.get("/fish", async (req, res) => {
  res.json(await Fish.findAll({ attributes: { exclude: ["location"] } }));
});

app.post("/fish", async (req, res) => {
  const { species, avgLength, avgWeight, food, location } = req.body;
  if (!(species && avgLength && avgWeight && food && location))
    return res.status(400).json({ msg: "You didn't specify all properties!" });
  if (
    await Fish.findOne({
      where: { species, avgLength, avgWeight, food, location },
    })
  )
    return res
      .status(409)
      .json({ msg: "A fish with these exact details already exists!" });
  await Fish.create({ species, avgLength, avgWeight, food, location });
  res.status(201).json({ msg: "Success!" });
});

app.delete("/fish/:id", async (req, res) => {
  const fish = await Fish.findByPk(req.params.id);
  if (!fish) return res.status(404).json({ msg: "Fish not found" });
  await fish.destroy();
  res.json({ msg: "Success!" });
});

app.get("/caught", async (req, res) => {
  res.json(await Caught.findAll({ attributes: { exclude: ["caughtBy"] } }));
});

app.post("/caught", async (req, res) => {
  const { length, weight, dateOfCatch, caughtBy, FishId } = req.body;
  if (!(length && weight && dateOfCatch && caughtBy, FishId))
    return res.status(400).json({ msg: "You didn't specify all properties!" });
  if (
    await Caught.findOne({
      where: {
        length,
        weight,
        dateOfCatch: new Date(dateOfCatch),
        caughtBy,
        FishId,
      },
    })
  )
    return res
      .status(409)
      .json({ msg: "A catch with these exact details already exists!" });
  const fish = await Fish.findByPk(FishId);
  if (!fish) return res.status(404).json({ msg: "Referenced fish not found" });
  await Caught.create({ length, weight, dateOfCatch, caughtBy, FishId });
  res.status(201).json({ msg: "Success!" });
});

app.delete("/caught/:id", async (req, res) => {
  const caught = await Caught.findByPk(req.params.id);
  if (!caught) return res.status(404).json({ msg: "Catch not found" });
  await caught.destroy();
  res.json({ msg: "Success!" });
});

const port = 3000;
app.listen(port, () => console.log(`Listening: http://localhost:${port}`));
