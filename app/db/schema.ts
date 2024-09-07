import {
    pgTable,
    serial,
    text,
    integer, jsonb, boolean,
} from 'drizzle-orm/pg-core';
import {bool} from "prop-types";

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    userId: text('userId').notNull(),
    email: text('email').notNull(),
    username: text('username').notNull(),
    roleId: integer('role').references(() => roles.roleId).notNull()
});

export const roles = pgTable('roles', {
    roleId: serial('roleId').primaryKey(),
    roleName: text('roleName').notNull()
});

export const organizations = pgTable('organizations', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    userId: integer('user_id').notNull().references(() => users.id),
});

export const regionalCampuses = pgTable('regional_campuses', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    cordinates: jsonb('cordinates').notNull(),
    organizationId: integer('organization_id').notNull().references(() => organizations.id),
});

export const employees = pgTable('employees', {
    id: serial('id').primaryKey(),
    name: text('name').notNull().default("Default"),
    employeeId: text('employee_id').unique().notNull(),
    employeeSecret: text('employee_secret').notNull(),
    regionalCampusId: integer('regional_campus_id').notNull().references(() => regionalCampuses.id),
});

export const employeeLocations = pgTable('employee_locations', {
    id: serial('id').primaryKey(),
    employeeId: integer('employee_id').notNull().references(() => employees.id),
    location: jsonb('location').notNull(),
    timestamp: text('timestamp').notNull(),
    status: boolean('status').notNull().default(false)
});