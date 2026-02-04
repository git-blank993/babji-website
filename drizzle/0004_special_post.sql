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
	`about_bio` text NOT NULL,
	`profile_photo_url` text,
	`about_image` text,
	`linkedin_url` text,
	`google_scholar_url` text,
	`cv_link` text,
	`last_updated` integer DEFAULT '"2025-12-18T02:17:30.012Z"'
);
--> statement-breakpoint
INSERT INTO `__new_profile`("id", "full_name", "email", "designation", "department", "instituition", "phone", "short_bio", "about_bio", "profile_photo_url", "about_image", "linkedin_url", "google_scholar_url", "cv_link", "last_updated") SELECT "id", "full_name", "email", "designation", "department", "instituition", "phone", "short_bio", "about_bio", "profile_photo_url", "about_image", "linkedin_url", "google_scholar_url", "cv_link", "last_updated" FROM `profile`;--> statement-breakpoint
DROP TABLE `profile`;--> statement-breakpoint
ALTER TABLE `__new_profile` RENAME TO `profile`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text DEFAULT 'user' NOT NULL,
	`created_at` integer DEFAULT '"2025-12-18T02:17:30.012Z"'
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "username", "password_hash", "role", "created_at") SELECT "id", "username", "password_hash", "role", "created_at" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);--> statement-breakpoint
ALTER TABLE `courses` ADD `category` text;--> statement-breakpoint
ALTER TABLE `education` ADD `display_order` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD `featured` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `publications` ADD `featured` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `research_areas` ADD `featured` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `work_experience` ADD `display_order` integer DEFAULT 0 NOT NULL;