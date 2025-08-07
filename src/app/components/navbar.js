
import Link from "next/link";

export default function NavBar ({isHome}){
    return(
        <div className="flex items center justify-between px-10 lg:px-60 ">
          <img src="logo.png" className="w-30 lg:w-60"></img>
          <Link href="/sign-in">
          <button className="bg-red-700 text-white px-4 py-2 rounded-lg h-10 font-bold">Sign In

          </button>
          </Link>
        </div>
    )
}