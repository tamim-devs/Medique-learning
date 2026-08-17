'use client'

import { authClient } from "@/lib/auth-client";
import { baseUrl } from "@/lib/server/server"

export const addTutor = async (data) => {
  try {
    const { data: tokenData, error } = await authClient.token();

    if (error || !tokenData?.token) {
      throw new Error("Authentication token not found");
    }

    const token = tokenData.token;

    console.log("TOKEN:", token);

    const res = await fetch(`${baseUrl}/api/add-tutor`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      throw new Error(result?.message || "Failed to add tutor");
    }

    return result;
  } catch (error) {
    console.error("addTutor error:", error);
    throw error;
  }
};;





export const updateTutor = async (id, data) => {
  const res = await fetch(`${baseUrl}/api/tutor/${id}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  console.log(result);

  return result;
};

export const deleteTutor = async (id) => {
  const res = await fetch(`${baseUrl}/api/tutor/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result?.message || "Failed to delete tutor");
  }

  return result;
};

export const addBooking = async (data) => {
  const { data: tokenData, error } = await authClient.token();

  if (error || !tokenData?.token) {
    throw new Error("Authentication token not found");
  }

  const res = await fetch(`${baseUrl}/api/booking`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${tokenData.token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(
      result?.message || "Failed to create booking"
    );
  }

  return result;
};