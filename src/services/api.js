
const API_BASE_URL = "https://techready-backend-l6pc.onrender.com";

// Fetch all questions with optional filters
export const getQuestions = async (subject = "", difficulty = "") => {
    try {
        const params = new URLSearchParams();

        if (subject) {
            params.append("subject", subject);
        }

        if (difficulty) {
            params.append("difficulty", difficulty);
        }

        const response = await fetch(
            `${API_BASE_URL}/questions?${params.toString()}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch questions");
        }

        const data = await response.json();

        return data.questions;

    } catch (error) {
        console.error("Error fetching questions:", error);
        throw error;
    }
};


// Register User
export const registerUser = async (userData) => {

    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Registration failed");
    }

    return data;
};


// Login User
export const loginUser = async (userData) => {

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
};


// Get Logged-in User Profile
export const getUserProfile = async (token) => {

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch profile");
    }

    return data;
};

// Get user's favorite questions
export const getFavorites = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch favorites");
    }

    return data.favorites;
};


// Add a favorite question
export const addFavorite = async (question) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ question })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to add favorite");
    }

    return data;
};


// Remove a favorite question
export const removeFavorite = async (id) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/favorites/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to remove favorite");
    }

    return data;
};

 
// Get Today's Daily Challenge
export const getTodayChallenge = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/daily-challenge/today`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch daily challenge");
    }

    return data;
};


// Mark Today's Challenge as Completed
export const completeTodayChallenge = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/daily-challenge/complete`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to complete daily challenge");
    }

    return data;
};


// Get Daily Challenge History
export const getChallengeHistory = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/daily-challenge/history`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch challenge history");
    }

    return data.history;
};

 
// Record a question attempt
export const recordAttempt = async (questionId, isCorrect) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/analytics/attempt`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            questionId,
            isCorrect
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to record attempt");
    }

    return data;
};


// Get performance analytics
export const getAnalytics = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_BASE_URL}/analytics`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to fetch analytics");
    }

    return data;
};

