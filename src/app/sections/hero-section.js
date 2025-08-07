
import NavBar from "../components/navbar";
export default function HeroSection(){
    return(
        <div style={{"backgroundImage":"url('netflix.jpg')"}} className="h-screen">
            <div className="h-screen bg-black/70 flex flex-col">
            <NavBar />
            <div className="text-white flex-1 flex flex-col items-center gap-4 justify-center lg:px-60 text-center">
                <h1 className="text-6x1 font-extrabold">unilmited movies, TV shows, and more</h1>
                <p className="font-bold text-x1">Starts at #2,500. Cancel anytime.</p>
                <p>Ready to watch? Enter your email to create or restart your membership.</p>

                <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-4">
                    <input className="border p-4 w-100 rounded-lg"placeholder="email address"></input>
                    <button className="bg-red-600 p-4 rounded-lg font-bold text-2x1">Get Started &gt;</button>
                </div>
            </div>
            </div>
           
        </div>
    )
}