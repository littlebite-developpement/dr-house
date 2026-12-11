import { Hono } from 'hono';
import { TacheUseCases } from 'dr-house-shared/application/cas-d-utilisation/tache-use-cases.js';
import {
  createSuccessResponse,
  createErrorResponse,
  HttpStatusCode,
} from 'dr-house-shared/application/dto/api-response.js';
import { TacheService } from 'dr-house-shared/domaine/services/tache-service.js';
import { TacheRepository } from '../../repositories/tache-repository.js';

function parsePositiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function createTacheRoutes() {
  const tacheRepo = new TacheRepository();
  const tacheService = new TacheService(tacheRepo);
  const tacheUseCases = new TacheUseCases(tacheRepo, tacheService);

  const router = new Hono();

  router.post('/', async (c) => {
    try {
      const body = await c.req.json();
      const result = await tacheUseCases.create(body);
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.BAD_REQUEST, [result], c.req.path),
          HttpStatusCode.BAD_REQUEST,
        );
      }
      return c.json(
        createSuccessResponse(result, 'Tâche créée avec succès', HttpStatusCode.CREATED, c.req.path),
        HttpStatusCode.CREATED,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors de la création de la tâche',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  router.get('/patient/:patientId', async (c) => {
    try {
      const patientId = c.req.param('patientId');
      const page = parsePositiveInt(c.req.query('page'), 1);
      const limit = Math.min(parsePositiveInt(c.req.query('limit'), 20), 100);
      const result = await tacheUseCases.findByPatient(patientId, { page, limit });
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.NOT_FOUND, [result], c.req.path),
          HttpStatusCode.NOT_FOUND,
        );
      }
      return c.json(
        createSuccessResponse(result, 'Tâches du patient récupérées avec succès', HttpStatusCode.OK, c.req.path),
        HttpStatusCode.OK,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors de la récupération des tâches',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  router.get('/:id', async (c) => {
    try {
      const id = c.req.param('id');
      const result = await tacheUseCases.findById(id);
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.NOT_FOUND, [result], c.req.path),
          HttpStatusCode.NOT_FOUND,
        );
      }
      return c.json(
        createSuccessResponse(result, 'Tâche récupérée avec succès', HttpStatusCode.OK, c.req.path),
        HttpStatusCode.OK,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors de la récupération de la tâche',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  router.put('/:id', async (c) => {
    try {
      const id = c.req.param('id');
      const body = await c.req.json();
      const result = await tacheUseCases.update(id, body);
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.BAD_REQUEST, [result], c.req.path),
          HttpStatusCode.BAD_REQUEST,
        );
      }
      return c.json(
        createSuccessResponse(result, 'Tâche mise à jour avec succès', HttpStatusCode.OK, c.req.path),
        HttpStatusCode.OK,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors de la mise à jour de la tâche',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  router.patch('/:id/fait', async (c) => {
    try {
      const id = c.req.param('id');
      const body = await c.req.json<{ fait?: unknown }>();
      if (typeof body.fait !== 'boolean') {
        const message = 'Le champ "fait" doit être un booléen';
        return c.json(
          createErrorResponse(message, HttpStatusCode.BAD_REQUEST, [message], c.req.path),
          HttpStatusCode.BAD_REQUEST,
        );
      }
      const result = await tacheUseCases.setFait(id, body.fait);
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.NOT_FOUND, [result], c.req.path),
          HttpStatusCode.NOT_FOUND,
        );
      }
      return c.json(
        createSuccessResponse(result, 'État de la tâche mis à jour', HttpStatusCode.OK, c.req.path),
        HttpStatusCode.OK,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors du marquage de la tâche',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  router.delete('/:id', async (c) => {
    try {
      const id = c.req.param('id');
      const result = await tacheUseCases.delete(id);
      if (typeof result === 'string') {
        return c.json(
          createErrorResponse(result, HttpStatusCode.BAD_REQUEST, [result], c.req.path),
          HttpStatusCode.BAD_REQUEST,
        );
      }
      return c.json(
        createSuccessResponse(null, 'Tâche supprimée avec succès', HttpStatusCode.OK, c.req.path),
        HttpStatusCode.OK,
      );
    } catch {
      return c.json(
        createErrorResponse(
          'Erreur interne lors de la suppression de la tâche',
          HttpStatusCode.INTERNAL_SERVER_ERROR,
          null,
          c.req.path,
        ),
        HttpStatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  });

  return router;
}
