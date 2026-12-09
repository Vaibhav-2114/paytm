"use client"

import { useBalance } from "@repo/store/useBalance";

const Home = () => {
    const balance = useBalance();
  return (   
    <>
      Hii { balance }
    </>
  )
}

export default Home;