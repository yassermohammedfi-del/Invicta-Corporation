import { relations } from 'drizzle-orm';
import { boolean, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const surveyResponses = pgTable('survey_responses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  respondentRole: text('respondent_role').notNull(),
  dailyCloudHours: integer('daily_cloud_hours').notNull(),
  aiToolsFrequency: text('ai_tools_frequency').notNull(),
  connectedDevices: integer('connected_devices').notNull(),
  primaryDigitalService: text('primary_digital_service').notNull(),
  energyAwareness: integer('energy_awareness').notNull(),
  prefersEfficiencyOverSpeed: boolean('prefers_efficiency_over_speed').notNull().default(true),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const siteCmsState = pgTable('site_cms_state', {
  id: serial('id').primaryKey(),
  configKey: text('config_key').notNull().unique(),
  configJson: text('config_json').notNull(),
  updatedByUid: text('updated_by_uid'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  surveyResponses: many(surveyResponses),
}));

export const surveyResponsesRelations = relations(surveyResponses, ({ one }) => ({
  author: one(users, {
    fields: [surveyResponses.userId],
    references: [users.id],
  }),
}));
