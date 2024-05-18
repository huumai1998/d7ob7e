import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { getServerSession } from "next-auth/next"; // Correct import path for next-auth
import prisma from "@/libs/prismadb";

// Fetch the current session
export async function getSession() {
  return await getServerSession(authOptions);
}

// Fetch the current user based on the session
export async function getCurrentUser() {
  try {
    const session = await getSession();

    if (!session?.user?.email) {
      return null;
    }

    // Find the user in the database by email
    const currentUser = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (!currentUser) {
      return null;
    }

    return {
      ...currentUser,
      createdAt: currentUser.createAt.toISOString(), // Ensure the correct field names
      updatedAt: currentUser.updateAt.toISOString(), // Ensure the correct field names
      emailVerified: currentUser.emailVerified?.toISOString() || null,
    };
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}
