// src/routes/shifts.ts
import { Router, Request, Response } from 'express';
import {
    listShifts,
    getShiftById,
    createShift,
    updateShift,
    deleteShift,
} from '../services/shiftsService';

const router = Router();

// GET /shifts
// Permite filtros: ?fromDate=YYYY-MM-DD&toDate=YYYY-MM-DD&engineer_id=...
router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const { fromDate, toDate, engineer_id } = req.query;

        // Validación de formato de fechas si están presentes
        if (fromDate && typeof fromDate === 'string') {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(fromDate)) {
                res.status(400).json({ message: 'fromDate debe tener formato YYYY-MM-DD' });
                return;
            }
        }

        if (toDate && typeof toDate === 'string') {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(toDate)) {
                res.status(400).json({ message: 'toDate debe tener formato YYYY-MM-DD' });
                return;
            }
        }

        const shifts = await listShifts({
            fromDate: fromDate as string,
            toDate: toDate as string,
            engineer_id: engineer_id as string,
        });


        res.json(shifts);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error interno';
        res.status(500).json({ message });
    }
});

// GET /shifts/:id
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        if (!id) {
            res.status(400).json({ message: 'ID es requerido' });
            return;
        }

        const shift = await getShiftById(id);

        if (!shift) {
            res.status(404).json({ message: 'Turno no encontrado' });
            return;
        }

        res.json(shift);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error interno';
        res.status(500).json({ message });
    }
});

// POST /shifts
router.post('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const { engineer_id, date, shift_type, notes } = req.body;

        // Validación de campos obligatorios
        if (!engineer_id || !date || !shift_type) {
            res.status(400).json({
                message: 'engineer_id, date y shift_type son obligatorios',
            });
            return;
        }

        // Validación de formato de fecha
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(date)) {
            res.status(400).json({ message: 'date debe tener formato YYYY-MM-DD' });
            return;
        }

        // Validación de shift_type (ajusta según tus tipos válidos)
        const validShiftTypes = ['morning', 'afternoon', 'night', 'full'];
        if (!validShiftTypes.includes(shift_type)) {
            res.status(400).json({
                message: `shift_type debe ser uno de: ${validShiftTypes.join(', ')}`
            });
            return;
        }

        const shift = await createShift({ engineer_id, date, shift_type, notes });
        res.status(201).json(shift);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error interno';
        res.status(500).json({ message });
    }
});

// PUT /shifts/:id
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { engineer_id, date, shift_type, notes } = req.body;

        if (!id) {
            res.status(400).json({ message: 'ID es requerido' });
            return;
        }

        // Validación de que al menos un campo venga en el body
        if (!engineer_id && !date && !shift_type && notes === undefined) {
            res.status(400).json({
                message: 'Debe proporcionar al menos un campo para actualizar'
            });
            return;
        }

        // Validación de formato de fecha si se proporciona
        if (date) {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(date)) {
                res.status(400).json({ message: 'date debe tener formato YYYY-MM-DD' });
                return;
            }
        }

        // Validación de shift_type si se proporciona
        if (shift_type) {
            const validShiftTypes = ['morning', 'afternoon', 'night', 'full'];
            if (!validShiftTypes.includes(shift_type)) {
                res.status(400).json({
                    message: `shift_type debe ser uno de: ${validShiftTypes.join(', ')}`
                });
                return;
            }
        }

        const shift = await updateShift(id, {
            engineer_id,
            date,
            shift_type,
            notes,
        });

        res.json(shift);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error interno';
        res.status(500).json({ message });
    }
});

// DELETE /shifts/:id
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        console.log('DELETE /shifts/:id - id recibido:', id);

        await deleteShift(id);

        // En vez de 204, devolvemos un JSON simple
        res.status(200).json({ success: true });
    } catch (error: any) {
        console.error('Error en DELETE /shifts/:id:', error);
        res
            .status(500)
            .json({ message: error.message || 'Error interno al eliminar turno' });
    }
});

export default router;