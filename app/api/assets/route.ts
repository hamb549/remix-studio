import { NextResponse } from "next/server";
import sharp from "sharp";
import { getServiceSupabase } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_BYTES = 20 * 1024 * 1024;
const MAX_WIDTH = 2400;
const BUCKET = "brand-assets";
const SIGNED_URL_SECONDS = 60 * 60 * 24 * 365;

type StorageMode = "local" | "supabase";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Send the image as form data." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image in the request." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "That image is over 20 MB." }, { status: 413 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "That file is not an image." }, { status: 415 });
  }

  // Storage writes need a signed-in user and the service role key.
  const admin = getServiceSupabase();
  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  let userId: string | null = null;
  if (admin && bearer) {
    const { data } = await admin.auth.getUser(bearer);
    userId = data.user?.id ?? null;
  }

  const input = Buffer.from(await file.arrayBuffer());

  try {
    // .rotate() bakes in the EXIF orientation. sharp drops metadata by default.
    const baseBuffer = await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, height: MAX_WIDTH, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toBuffer();

    const baseMeta = await sharp(baseBuffer).metadata();
    const width = baseMeta.width ?? 0;
    const height = baseMeta.height ?? 0;

    const sharpBuffer = await sharp(baseBuffer)
      .resize({ width: width * 2, height: height * 2, kernel: "lanczos3", fit: "fill" })
      .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.4 })
      .webp({ quality: 80, effort: 4 })
      .toBuffer();

    let mode: StorageMode = "local";
    let url = `data:image/webp;base64,${baseBuffer.toString("base64")}`;
    let sharpUrl = `data:image/webp;base64,${sharpBuffer.toString("base64")}`;

    if (admin && userId) {
      const base = `${userId}/${crypto.randomUUID()}`;
      const mainPath = `${base}.webp`;
      const sharpPath = `${base}-2x.webp`;

      const [mainUpload, sharpUpload] = await Promise.all([
        admin.storage.from(BUCKET).upload(mainPath, baseBuffer, {
          contentType: "image/webp",
          upsert: false,
        }),
        admin.storage.from(BUCKET).upload(sharpPath, sharpBuffer, {
          contentType: "image/webp",
          upsert: false,
        }),
      ]);

      if (!mainUpload.error && !sharpUpload.error) {
        const [mainSigned, sharpSigned] = await Promise.all([
          admin.storage.from(BUCKET).createSignedUrl(mainPath, SIGNED_URL_SECONDS),
          admin.storage.from(BUCKET).createSignedUrl(sharpPath, SIGNED_URL_SECONDS),
        ]);
        if (mainSigned.data?.signedUrl && sharpSigned.data?.signedUrl) {
          mode = "supabase";
          url = mainSigned.data.signedUrl;
          sharpUrl = sharpSigned.data.signedUrl;
        }
      }
    }

    return NextResponse.json({
      url,
      sharpUrl,
      width,
      height,
      beforeBytes: input.byteLength,
      afterBytes: baseBuffer.byteLength,
      sharpBytes: sharpBuffer.byteLength,
      storage: mode,
    });
  } catch (error) {
    console.error("[remix-studio] image processing failed:", error);
    return NextResponse.json(
      { error: "This image could not be read. Try another file." },
      { status: 422 },
    );
  }
}
