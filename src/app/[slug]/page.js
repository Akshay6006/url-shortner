import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function RedirectPage({ params }) {
  const slug = params.slug;

  const link = await prisma.link.findUnique({
    where: { slug },
  });

  if (!link) {
    return <h1 className="text-center mt-20">Link Not Found</h1>;
  }

  // Store the click
  await prisma.click.create({
    data: { linkId: link.id },
  });

  redirect(link.url);
}
