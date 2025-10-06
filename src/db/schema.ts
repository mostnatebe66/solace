import { sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  timestamp,
  varchar,
  index,
  uniqueIndex,
  check,
  uuid,
} from "drizzle-orm/pg-core";

type SpecialtyList = string[];

export const advocates = pgTable(
  "advocates",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .primaryKey(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName:  varchar("last_name",  { length: 100 }).notNull(),
    city: varchar("city", { length: 100 }).notNull(),
    state: varchar("state", { length: 2 }).notNull(),
    degree: text("degree").notNull(),
    specialties: jsonb("specialties").$type<SpecialtyList>().default(
      sql`'[]'::jsonb`
    ).notNull(),
    yearsOfExperience: integer("years_of_experience").notNull(),
    phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => {
    return {
      idIdx: index("advocates_id_idx").on(t.id),
      lastNameIdx: index("advocates_last_name_idx").on(t.lastName),
      cityIdx: index("advocates_city_idx").on(t.city),
      phoneUnique: uniqueIndex("advocates_phone_unique").on(t.phoneNumber),
      yoeNonNegative: check(
        "advocates_yoe_non_negative",
        sql`${t.yearsOfExperience} >= 0`
      ),
    };
  }
);