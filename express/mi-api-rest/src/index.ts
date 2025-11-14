import express, { Express, Request, Response } from 'express';

const app: Express = express();
app.use(express.json());

interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  available: boolean;
}

let vehicles: Vehicle[] = [
  { id: 1, brand: "Toyota", model: "Hilux", year: 2020, available: true },
  { id: 2, brand: "Chevrolet", model: "Spark", year: 2018, available: false }
];

app.get('/vehicles', (req: Request, res: Response) => {
  res.json(vehicles);
});

app.get('/available-vehicles', (req: Request, res: Response) => {
  res.json(vehicles.filter(v => v.available));
});

app.post('/vehicles', (req: Request, res: Response) => {
  const id = vehicles.length + 1;
  const vehicle = { id, available: true, ...req.body };
  vehicles.push(vehicle);
  res.json({ message: "Vehicle added successfully", vehicle });
});

app.put('/vehicles', (req: Request, res: Response) => {
  const index = vehicles.findIndex(v => v.id === req.body.id);

  return index === -1
    ? res.json({
        message: "Vehicle added successfully",
        vehicle: vehicles[vehicles.push({ ...req.body }) - 1]
      })
    : res.json({
        message: "Vehicle updated successfully",
        vehicle: (vehicles[index] = { ...req.body })
      });
});

app.patch('/vehicles', (req: Request, res: Response) => {
  const vehicle = vehicles.find(v => v.id === req.body.id);

  if (!vehicle) {
    return res.status(404).json({ error: "Vehicle not found" });
  }

  Object.assign(vehicle, req.body);

  res.json({
    message: "Vehicle partially updated",
    vehicle
  });
});

app.delete('/vehicles', (req: Request, res: Response) => {
  vehicles = vehicles.filter(v => v.id !== req.body.id);
  res.json({ message: "Vehicle deleted successfully" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
