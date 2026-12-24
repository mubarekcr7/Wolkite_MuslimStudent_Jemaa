CREATE TABLE `site_gallery` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(180) NOT NULL,
	`title` varchar(255) NOT NULL,
	`titleAmharic` varchar(255),
	`galleryMediaType` enum('image','video','memory') NOT NULL DEFAULT 'image',
	`mediaUrl` varchar(500),
	`thumbnailUrl` varchar(500),
	`description` text NOT NULL,
	`descriptionAmharic` text,
	`dateLabel` varchar(80) NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`isPublished` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_gallery_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_gallery_slug_unique` UNIQUE(`slug`)
);
