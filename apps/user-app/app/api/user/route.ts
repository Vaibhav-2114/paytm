import { db } from "@repo/db"
import { NextResponse } from "next/server"

export const GET = async () => {
  // await db.orm.public.User.create({
  //   email: "asdfasf",
  //   name: "adsasdfasdfsafasdfsa"
  // })
  return NextResponse.json({
    message: "hii there 2"
  })
}
