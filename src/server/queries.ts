import "server-only";
import { auth } from "@clerk/nextjs/server";
import { db } from "./db";

export async function getMyImages() {
    const { userId } = await auth();
    if (!userId) return [];
    return db.query.images.findMany({
        orderBy: (model, { desc }) => desc(model.id),
        where: (model, { eq }) => eq(model.userId, userId),
    });
}
