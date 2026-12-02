import { revalidatePath } from "next/cache";
import { getVideo, markSeen } from "@/lib/videos";

// POST { slug } marks a video as watched. With the sample data nothing is stored.
export async function POST(request) {
  let slug;
  try {
    ({ slug } = await request.json());
  } catch {
    return Response.json({ error: "Send JSON with a slug." }, { status: 400 });
  }
  if (typeof slug !== "string" || !slug) {
    return Response.json({ error: "Send JSON with a slug." }, { status: 400 });
  }
  if (!(await getVideo(slug))) {
    return Response.json({ error: "No video with that slug." }, { status: 404 });
  }
  try {
    const result = await markSeen(slug);
    if (result.stored) {
      revalidatePath("/");
      revalidatePath(`/video/${slug}`);
    }
    return Response.json(result);
  } catch {
    return Response.json({ error: "Couldn't update the video." }, { status: 502 });
  }
}
