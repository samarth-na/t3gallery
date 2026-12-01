import { getImage } from "~/server/queries";

export default async function PhotoModal({
    params: { id: photoId },
}: {
    params: { id: string };
}) {
    const idAsNum = Number(photoId);
    const images = await getImage(idAsNum);
    return (
        <div>
            <img src={images.url} />
        </div>
    );
}
