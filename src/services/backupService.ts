import { dbService } from './db';

export async function exportBackupJson(): Promise<string> {
  const profile = await dbService.getProfile();
  const units = await dbService.getUnitsWithProgress();
  const flashcards = await dbService.getFlashcards();
  const history = await dbService.getQuizHistory();

  return JSON.stringify(
    {
      app: 'koreanGo',
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      profile,
      progress: units.flatMap((u) =>
        u.nodes.map((n) => ({
          nodeId: n.id,
          unlocked: n.unlocked,
          completedSteps: n.completedSteps,
          stars: n.stars
        }))
      ),
      flashcards,
      history
    },
    null,
    2
  );
}
