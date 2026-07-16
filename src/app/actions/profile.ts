"use server";

import db from "@/lib/db";
import { auth } from "@/lib/auth";
import { ProfileSchema } from "@/schemas";
import bcrypt from "bcrypt";

export async function updateProfile(values: any) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { error: "Unauthorized access." };
  }

  const validatedFields = ProfileSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid form fields." };
  }

  const { name, email, currentPassword, newPassword } = validatedFields.data;

  try {
    const user = await db.user.findUnique({ where: { id: userId } });
    if (!user) return { error: "User not found." };

    // Check if email is already taken by someone else
    if (email !== user.email) {
      const emailTaken = await db.user.findUnique({ where: { email } });
      if (emailTaken) return { error: "Email address is already in use." };
    }

    const updateData: any = { name, email };

    // Handle Password Change
    if (newPassword) {
      if (!currentPassword) {
        return { error: "Please enter your current password to change it." };
      }

      if (!user.password) {
        return { error: "Local credentials password not set on this account." };
      }

      const passwordsMatch = await bcrypt.compare(currentPassword, user.password);
      if (!passwordsMatch) {
        return { error: "Incorrect current password." };
      }

      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      updateData.password = hashedNewPassword;
    }

    await db.user.update({
      where: { id: userId },
      data: updateData,
    });

    return { success: "Profile details updated successfully!" };
  } catch (error) {
    console.error("Profile update error:", error);
    return { error: "Failed to update profile details." };
  }
}
