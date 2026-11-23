"use client";

import { Show } from "@clerk/nextjs";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { UploadButton } from "../../utils/uploadthing";
import type { OurFileRouter } from "../api/uploadthing/core";
import { useRouter } from "next/navigation";

export function TopNav() {
    const router = useRouter();
    return (
        <nav className="flex items-center justify-between w-full p-4 bg-green-50 text-xl  font-semibold">
            <div>T3gallery</div>
            <div className="flex flex-row gap-4">
                <Show when="signed-in" fallback={<SignInButton />}>
                    <UploadButton
                        endpoint="imageUploader"
                        onClientUploadComplete={() => {
                            router.refresh();
                        }}
                    />
                    <UserButton />
                </Show>
            </div>
        </nav>
    );
}
