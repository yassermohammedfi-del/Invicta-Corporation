import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { siteCmsState } from './schema.ts';

export async function getSiteCmsConfigFromDb(): Promise<string | null> {
  try {
    const rows = await db
      .select({ configJson: siteCmsState.configJson })
      .from(siteCmsState)
      .where(eq(siteCmsState.configKey, 'default'))
      .limit(1);

    return rows[0]?.configJson ?? null;
  } catch (error) {
    console.error('Database query failed in getSiteCmsConfigFromDb:', error);
    return null;
  }
}

export async function saveSiteCmsConfigToDb(configJson: string, updatedByUid: string) {
  try {
    const [saved] = await db
      .insert(siteCmsState)
      .values({
        configKey: 'default',
        configJson,
        updatedByUid,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: siteCmsState.configKey,
        set: {
          configJson,
          updatedByUid,
          updatedAt: new Date(),
        },
      })
      .returning();

    return saved;
  } catch (error) {
    console.error('Database save failed in saveSiteCmsConfigToDb:', error);
    throw new Error('Failed to save CMS configuration.', { cause: error });
  }
}
