import { db } from "@repo/db"
import { NextResponse } from "next/server"

export const GET = async () => {
  await db.orm.public.User.create({
    email: "asd",
    name: "adssa"
  })
  return NextResponse.json({
    message: "hii there"
  })
}
