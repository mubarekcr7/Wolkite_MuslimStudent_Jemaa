CREATE TABLE `program_suggestions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`category` varchar(120) NOT NULL,
	`description` text NOT NULL,
	`schedule` varchar(180) NOT NULL,
	`location` varchar(180) NOT NULL,
	`proposerName` varchar(160) NOT NULL,
	`proposerContact` varchar(160) NOT NULL,
	`programSuggestionStatus` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `program_suggestions_id` PRIMARY KEY(`id`)
);
