PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_profile` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`full_name` text NOT NULL,
	`title` text NOT NULL,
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
	`last_updated` integer DEFAULT '"2025-11-28T06:17:51.909Z"'
);
--> statement-breakpoint
INSERT INTO `__new_profile`("id", "full_name", "title", "email", "designation", "department", "instituition", "phone", "short_bio", "long_bio", "profile_photo_url", "hero_photo_url", "linkedin_url", "google_scholar_url", "cv_link", "last_updated") SELECT "id", "full_name", "title", "email", "designation", "department", "instituition", "phone", "short_bio", "long_bio", "profile_photo_url", "hero_photo_url", "linkedin_url", "google_scholar_url", "cv_link", "last_updated" FROM `profile`;--> statement-breakpoint
DROP TABLE `profile`;--> statement-breakpoint
ALTER TABLE `__new_profile` RENAME TO `profile`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'user' NOT NULL,
	`created_at` integer DEFAULT '"2025-11-28T06:17:51.909Z"'
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "username", "password_hash", "role", "created_at") SELECT "id", "username", "password_hash", "role", "created_at" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);