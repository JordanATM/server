// src/routes/engineers.ts
import { Router, Request, Response } from 'express';
import {
  listEngineers,
  getEngineerById,
  createEngineer,
  updateEngineer,
  deleteEngineer,
} from '../services/engineersService';

const router = Router();

// GET /engineers
router.get('/', async (_req: Request, res: Response): Promise<void> => {
  try {
    const engineers = await listEngineers();
    res.json(engineers);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    res.status(500).json({ message });
  }
});

// GET /engineers/:id
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    if (!id) {
      res.status(400).json({ message: 'ID es requerido' });
      return;
    }

    const engineer = await getEngineerById(id);
    
    if (!engineer) {
      res.status(404).json({ message: 'Ingeniero no encontrado' });
      return;
    }
    
    res.json(engineer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    res.status(500).json({ message });
  }
});

// POST /engineers
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, role, active } = req.body;

    if (!name || !email) {
      res.status(400).json({ message: 'name y email son obligatorios' });
      return;
    }

    // Validación adicional de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ message: 'Email inválido' });
      return;
    }

    const engineer = await createEngineer({ name, email, role, active });
    res.status(201).json(engineer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    res.status(500).json({ message });
  }
});

// PUT /engineers/:id
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, email, role, active } = req.body;

    if (!id) {
      res.status(400).json({ message: 'ID es requerido' });
      return;
    }

    // Validación de que al menos un campo venga en el body
    if (!name && !email && role === undefined && active === undefined) {
      res.status(400).json({ message: 'Debe proporcionar al menos un campo para actualizar' });
      return;
    }

    const engineer = await updateEngineer(id, {
      name,
      email,
      role,
      active,
    });

    res.json(engineer);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    res.status(500).json({ message });
  }
});

// DELETE /engineers/:id
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({ message: 'ID es requerido' });
      return;
    }

    await deleteEngineer(id);
    res.status(204).send();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error interno';
    res.status(500).json({ message });
  }
});

export default router;