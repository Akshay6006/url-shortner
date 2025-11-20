import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import prisma from "@/lib/prisma";

export async function POST(request) {
  const { url } = await request.json();

  // Generate short code
  const slug = nanoid(6);

  // Save to database
  await prisma.link.create({
    data: {
      slug,
      url,
    },
  });

  return NextResponse.json({
    shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${slug}`,
  });
}
