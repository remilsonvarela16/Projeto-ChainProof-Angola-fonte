CREATE TABLE `activityLog` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`action` varchar(100) NOT NULL,
	`documentId` int,
	`description` text,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `activityLog_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documentCategories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `documentCategories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documentVerifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`documentId` int NOT NULL,
	`verifiedBy` int NOT NULL,
	`status` enum('pendente','verificado','rejeitado') NOT NULL,
	`reason` text,
	`verificationHash` varchar(256),
	`blockchainHash` varchar(256),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `documentVerifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`categoryId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`fileKey` varchar(255) NOT NULL,
	`fileUrl` varchar(512) NOT NULL,
	`mimeType` varchar(100),
	`fileSize` int,
	`documentHash` varchar(256) NOT NULL,
	`status` enum('pendente','verificado','rejeitado') NOT NULL DEFAULT 'pendente',
	`verificationNotes` text,
	`verifiedBy` int,
	`verifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `documents_id` PRIMARY KEY(`id`)
);
