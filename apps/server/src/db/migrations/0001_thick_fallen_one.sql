ALTER TABLE `student` ADD `department_id` integer REFERENCES department(id);--> statement-breakpoint
ALTER TABLE `student` ADD `created_at` integer;--> statement-breakpoint
ALTER TABLE `student` ADD `updated_at` integer;