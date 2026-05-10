import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/utils";

export async function POST() {
  const response = NextResponse.redirect(absoluteUrl("/"));
  response.cookies.set("__session", "", {
    maxAge: 0,
    path: "/"
  });
  return response;
}
