import { Show, SignInButton } from "@clerk/nextjs";
import { getMyImages } from "../server/queries";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function Images() {
    const images = await getMyImages();
    return (
        <div className="flex flex-wrap place-items-center justify-center gap-2 text-center">
            {images.map((image) => (
                <div key={image.id} className="flex w-48 flex-col bg-green-50">
                    <Link href={`/img/${image.id}`}>
                        <Image
                            src={image.url}
                            alt={image.name}
                            objectFit="fill"
                            width={480}
                            height={480}
                        />
                    </Link>
                    <div>{image.name}</div>
                </div>
            ))}
        </div>
    );
}

export default async function HomePage() {
    return (
        <main className="mt-4 flex flex-col items-center justify-center gap-4 text-center">
            <div>gallery in work</div>
            <Show when="signed-in" fallback={<SignInButton />}>
                <Images />
            </Show>
        </main>
    );
}
