-- CreateEnum
CREATE TYPE "TripPlanStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "TripPlans" (
    "id" SERIAL NOT NULL,
    "userInput" TEXT NOT NULL,
    "status" "TripPlanStatus" NOT NULL DEFAULT 'PENDING',
    "totalTravelers" INTEGER NOT NULL DEFAULT 1,
    "destinations" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "budget" INTEGER NOT NULL DEFAULT 0,
    "estimatedBudgetMin" INTEGER NOT NULL DEFAULT 0,
    "estimatedBudgetMax" INTEGER NOT NULL DEFAULT 0,
    "recommendedDurationDays" INTEGER NOT NULL DEFAULT 0,
    "preferences" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "tripEvaluatorScore" INTEGER NOT NULL DEFAULT 0,
    "tripEvaluatorFeedback" TEXT NOT NULL DEFAULT '',
    "tripEvaluatorFinalResponse" TEXT NOT NULL DEFAULT '',
    "tripFinalAnswer" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TripPlans_pkey" PRIMARY KEY ("id")
);
