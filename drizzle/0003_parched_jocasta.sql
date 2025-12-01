CREATE TABLE `blog` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`profile_id` integer NOT NULL,
	`title` text NOT NULL,
	`date` text NOT NULL,
	`category` text NOT NULL,
	`description` text NOT NULL,
	`slug` text NOT NULL,
	`content` text NOT NULL,
	FOREIGN KEY (`profile_id`) REFERENCES `profile`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `people` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`profile_id` integer NOT NULL,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`year` text NOT NULL,
	`bio` text NOT NULL,
	`link` text,
	`slug` text NOT NULL,
	`image` text,
	`content` text,
	FOREIGN KEY (`profile_id`) REFERENCES `profile`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_profile` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`full_name` text NOT NULL,
	`email` text NOT NULL,
	`designation` text NOT NULL,
	`department` text NOT NULL,
	`instituition` text NOT NULL,
	`phone` text,
	`short_bio` text NOT NULL,
	`long_bio` text NOT NULL,
	`profile_photo_url` text,
	`hero_photo_url` text,
	`linkedin_url` text,
	`google_scholar_url` text,
	`cv_link` text,
	`last_updated` integer DEFAULT '"2025-12-01T05:54:37.606Z"'
);
--> statement-breakpoint
INSERT INTO `__new_profile`("id", "full_name", "email", "designation", "department", "instituition", "phone", "short_bio", "long_bio", "profile_photo_url", "hero_photo_url", "linkedin_url", "google_scholar_url", "cv_link", "last_updated") SELECT "id", "full_name", "email", "designation", "department", "instituition", "phone", "short_bio", "long_bio", "profile_photo_url", "hero_photo_url", "linkedin_url", "google_scholar_url", "cv_link", "last_updated" FROM `profile`;--> statement-breakpoint
DROP TABLE `profile`;--> statement-breakpoint
ALTER TABLE `__new_profile` RENAME TO `profile`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'user' NOT NULL,
	`created_at` integer DEFAULT '"2025-12-01T05:54:37.605Z"'
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "username", "password_hash", "role", "created_at") SELECT "id", "username", "password_hash", "role", "created_at" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);--> statement-breakpoint
ALTER TABLE `courses` ADD `link` text;--> statement-breakpoint
ALTER TABLE `courses` ADD `content` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `category` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `description` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `content` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `date` text;--> statement-breakpoint
ALTER TABLE `projects` ADD `has_content` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `publications` ADD `category` text;--> statement-breakpoint
ALTER TABLE `publications` ADD `date` text;--> statement-breakpoint
ALTER TABLE `publications` ADD `description` text;--> statement-breakpoint
ALTER TABLE `publications` DROP COLUMN `venue`;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `content` text;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `has_content` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `date` text;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `category` text;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `image` text;