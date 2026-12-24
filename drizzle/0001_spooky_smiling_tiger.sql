CREATE TABLE `site_news` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(180) NOT NULL,
	`title` varchar(255) NOT NULL,
	`titleAmharic` varchar(255),
	`excerpt` text NOT NULL,
	`excerptAmharic` text,
	`imageUrl` varchar(500),
	`dateLabel` varchar(80) NOT NULL,
	`publishedAt` timestamp NOT NULL DEFAULT (now()),
	`isPublished` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_news_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_news_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `site_programs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(180) NOT NULL,
	`title` varchar(255) NOT NULL,
	`titleAmharic` varchar(255),
	`category` varchar(120) NOT NULL,
	`categoryAmharic` varchar(120),
	`description` text NOT NULL,
	`descriptionAmharic` text,
	`schedule` varchar(180) NOT NULL,
	`scheduleAmharic` varchar(180),
	`location` varchar(180) NOT NULL,
	`locationAmharic` varchar(180),
	`icon` varchar(60) NOT NULL DEFAULT 'book-open',
	`sortOrder` int NOT NULL DEFAULT 0,
	`isPublished` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_programs_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_programs_slug_unique` UNIQUE(`slug`)
);
