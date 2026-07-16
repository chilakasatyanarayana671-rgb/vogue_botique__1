"use server";

import db from "@/lib/db";
import { auth } from "@/lib/auth";
import { AddressSchema } from "@/schemas";

export async function getUserAddresses() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return [];

  try {
    return await db.address.findMany({
      where: { userId },
      orderBy: { isDefault: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch user addresses:", error);
    return [];
  }
}

export async function addUserAddress(values: any) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return { error: "Unauthorized access." };

  const validatedFields = AddressSchema.safeParse(values);
  if (!validatedFields.success) return { error: "Invalid address parameters." };

  const addressData = validatedFields.data;

  try {
    // If setting as default, unset other defaults
    if (addressData.isDefault) {
      await db.address.updateMany({
        where: { userId, type: addressData.isDefault ? undefined : "SHIPPING" },
        data: { isDefault: false },
      });
    }

    const newAddress = await db.address.create({
      data: {
        userId,
        type: "SHIPPING", // Default type
        ...addressData,
      },
    });

    return { success: "Address saved successfully!", address: newAddress };
  } catch (error) {
    console.error("Failed to save address:", error);
    return { error: "An unexpected error occurred while saving the address." };
  }
}

export async function deleteUserAddress(id: string) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return { error: "Unauthorized access." };

  try {
    await db.address.delete({
      where: { id, userId },
    });
    return { success: "Address deleted successfully!" };
  } catch (error) {
    console.error("Failed to delete address:", error);
    return { error: "Failed to delete the address record." };
  }
}
