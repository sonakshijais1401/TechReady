
import DailyChallenge from "../models/DailyChallenge.js";
import ChallengeCompletion from "../models/ChallengeCompletion.js";
import Question from "../models/Question.js";

// Get today's date in YYYY-MM-DD format (UTC)
const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

// Get the previous date
const getPreviousDate = (dateString) => {
  const date = new Date(`${dateString}T00:00:00.000Z`);

  date.setUTCDate(date.getUTCDate() - 1);

  return date.toISOString().split("T")[0];
};

// Calculate current streak
const calculateStreak = (completedDates) => {
  const uniqueDates = [...new Set(completedDates)].sort().reverse();

  if (uniqueDates.length === 0) {
    return 0;
  }

  const today = getTodayDate();
  const yesterday = getPreviousDate(today);

  // Streak can continue from today or yesterday
  let expectedDate = uniqueDates.includes(today) ? today : yesterday;

  let streak = 0;

  for (const date of uniqueDates) {
    if (date === expectedDate) {
      streak++;

      expectedDate = getPreviousDate(expectedDate);
    } else if (date < expectedDate) {
      break;
    }
  }

  return streak;
};

// GET Today's Daily Challenge
export const getTodayChallenge = async (req, res) => {
  try {
    const today = getTodayDate();

    let challenge = await DailyChallenge.findOne({
      challengeDate: today
    }).populate("question");

    // Create today's challenge if it doesn't exist
    if (!challenge) {
      const questionCount = await Question.countDocuments();

      if (questionCount === 0) {
        return res.status(404).json({
          message: "No questions available for Daily Challenge."
        });
      }

      const randomIndex = Math.floor(Math.random() * questionCount);

      const randomQuestion = await Question.findOne().skip(randomIndex);

      try {
        challenge = await DailyChallenge.create({
          challengeDate: today,
          question: randomQuestion._id
        });
      } catch (error) {
        // Another request may have created today's challenge
        if (error.code === 11000) {
          challenge = await DailyChallenge.findOne({
            challengeDate: today
          });
        } else {
          throw error;
        }
      }

      if (!challenge) {
        throw new Error("Unable to create today's challenge.");
      }

      challenge = await challenge.populate("question");
    }

    // Check whether current user completed today's challenge
    const completion = await ChallengeCompletion.findOne({
      user: req.user._id,
      challenge: challenge._id
    });

    // Get user's completion history for streak calculation
    const history = await ChallengeCompletion.find({
      user: req.user._id
    }).populate("challenge");

    const completedDates = history
      .filter((item) => item.challenge)
      .map((item) => item.challenge.challengeDate);

    const currentStreak = calculateStreak(completedDates);

    res.status(200).json({
      success: true,
      challenge,
      completed: !!completion,
      currentStreak,
      totalCompleted: history.length
    });

  } catch (error) {
    console.error("Daily challenge error:", error);

    res.status(500).json({
      message: "Unable to load daily challenge."
    });
  }
};

// POST Complete Today's Challenge
export const completeTodayChallenge = async (req, res) => {
  try {
    const today = getTodayDate();

    const challenge = await DailyChallenge.findOne({
      challengeDate: today
    });

    if (!challenge) {
      return res.status(404).json({
        message: "Today's challenge was not found."
      });
    }

    // Check if already completed
    const existingCompletion = await ChallengeCompletion.findOne({
      user: req.user._id,
      challenge: challenge._id
    });

    if (existingCompletion) {
      return res.status(409).json({
        message: "You have already completed today's challenge."
      });
    }

    await ChallengeCompletion.create({
      user: req.user._id,
      challenge: challenge._id
    });

    res.status(201).json({
      success: true,
      message: "Daily challenge completed successfully!"
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already completed today's challenge."
      });
    }

    console.error("Challenge completion error:", error);

    res.status(500).json({
      message: "Unable to complete daily challenge."
    });
  }
};

// GET Challenge History
export const getChallengeHistory = async (req, res) => {
  try {
    const history = await ChallengeCompletion.find({
      user: req.user._id
    })
      .populate({
        path: "challenge",
        populate: {
          path: "question"
        }
      })
      .sort({ completedAt: -1 });

    res.status(200).json({
      success: true,
      history
    });

  } catch (error) {
    console.error("Challenge history error:", error);

    res.status(500).json({
      message: "Unable to load challenge history."
    });
  }
};
