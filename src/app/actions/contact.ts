"use server";

import { prisma } from "@/lib/prisma";

export interface ContactFormData {
  name: string;
  email: string;
  regarding?: string;
  message: string;
}

export async function submitContactMessage(data: ContactFormData) {
  try {
    if (!data.name || !data.email || !data.message) {
      return { success: false, error: "Missing required fields" };
    }

    const record = await prisma.contactMessage.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim(),
        regarding: data.regarding ? data.regarding.trim() : null,
        message: data.message.trim(),
      },
    });

    return { success: true, id: record.id };
  } catch (error) {
    console.error("Error saving contact message:", error);
    return { success: false, error: "Failed to submit message" };
  }
}
