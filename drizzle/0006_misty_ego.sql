ALTER TABLE `site_gallery` ADD `titleOromo` varchar(255);--> statement-breakpoint
ALTER TABLE `site_gallery` ADD `descriptionOromo` text;--> statement-breakpoint
ALTER TABLE `site_news` ADD `titleOromo` varchar(255);--> statement-breakpoint
ALTER TABLE `site_news` ADD `excerptOromo` text;--> statement-breakpoint
ALTER TABLE `site_programs` ADD `titleOromo` varchar(255);--> statement-breakpoint
ALTER TABLE `site_programs` ADD `categoryOromo` varchar(120);--> statement-breakpoint
ALTER TABLE `site_programs` ADD `descriptionOromo` text;--> statement-breakpoint
ALTER TABLE `site_programs` ADD `scheduleOromo` varchar(180);--> statement-breakpoint
ALTER TABLE `site_programs` ADD `locationOromo` varchar(180);