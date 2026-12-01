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
export async function getImage(id: number) {
    const { userId } = await auth();

    const image = await db.query.images.findFirst({
        where: (model, { eq }) => eq(model.id, id),
    });
    if (!image) throw new Error("Image not found");

    if (image.userId !== userId) throw new Error("Unauthorized");

    return image;
}
