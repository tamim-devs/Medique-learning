import { authClient } from "@/lib/auth-client";
import { baseUrl } from "@/lib/server/server";

export const getTutor = async (search = "") => {
  const url = search
    ? `${baseUrl}/api/tutor?search=${encodeURIComponent(search)}`
    : `${baseUrl}/api/tutor`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tutors");
  }

  const result = await res.json();

  return result;
};


export const getTutorById = async (id) => {
  const res = await fetch(`${baseUrl}/api/tutor/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tutor");
  }

  const result = await res.json();

  return result;
};

export const getMyBookings = async (studentId) => {
  if (!studentId) {
    throw new Error("Student ID is required");
  }

  const { data: tokenData, error } = await authClient.token();

  if (error || !tokenData?.token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(
    `${baseUrl}/api/bookings/student/${studentId}`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${tokenData.token}`,
      },
    }
  );

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result?.message || "Failed to fetch bookings"
    );
  }

  return result;
};

export const cancelBooking = async (id) => {
  const { data: tokenData, error } = await authClient.token();

  if (error || !tokenData?.token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(`${baseUrl}/api/booking/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${tokenData.token}`,
    },
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result?.message || "Failed to cancel booking"
    );
  }

  return result;
};

export const getFeaturedTutor = async () => {
  const res = await fetch(`${baseUrl}/api/featured`, {
    cache: "no-store",
  });

  console.log("Featured API URL:", `${baseUrl}/api/featured`);
  console.log("Featured API status:", res.status); 

  if (!res.ok) {
    const errorText = await res.text();
    console.log("Featured API error:", errorText);

    throw new Error(`Failed to fetch featured tutors: ${res.status}`);
  }

  return res.json();
};;