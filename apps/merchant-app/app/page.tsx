"use client"

import { useBalance } from "@repo/store/useBalance"

const Home = () => {

  const balance = useBalance()
  
  return (
    <>
      {balance}
    </>
  )
}

export default Home