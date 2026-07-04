CREATE TYPE "public"."role" AS ENUM('STUDENT', 'TEACHER', 'ADMIN');--> statement-breakpoint
CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"college_id" text,
	"email" text,
	"name" text NOT NULL,
	"role" "role" DEFAULT 'STUDENT' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "users_college_id_unique" UNIQUE("college_id"),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
