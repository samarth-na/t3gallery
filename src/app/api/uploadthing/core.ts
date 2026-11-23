import { auth } from "@clerk/nextjs/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { url } from "zod/v4";
import { db } from "~/server/db";
import { images } from "~/server/db/schema";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
    // Define as many FileRoutes as you like, each with a unique routeSlug
    imageUploader: f({
        image: {
            // https://docs.uploadthing.com/file-routes#route-config
            maxFileSize: "4MB",
            maxFileCount: 10,
        },
    })
        // Set permissions and file types for this FileRoute
        .middleware(async ({ req }) => {
            const { userId } = await auth();

            if (!userId) throw new UploadThingError("Not authenticated");

            return { userId };
        })
        .onUploadComplete(async ({ metadata, file }) => {
            await db.insert(images).values({
                name: file.name,
                url: file.ufsUrl,
                userId: metadata.userId,
            });
            // This code RUNS ON YOUR SERVER after upload
            console.log("Upload complete for userId:", metadata.userId);

            console.log("file url", file.ufsUrl);

            // !!! Whatever is returned here is sent to the clientside `onClientUploadComplete` callback
            return { uploadedBy: metadata.userId };
        }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
