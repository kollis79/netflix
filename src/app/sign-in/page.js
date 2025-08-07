export default function SignInpage() {
  return (
    <div className=" h-screen bg-[url('/netflix.jpg')] bg-cover bg-center flex items-center flex-col">
      <img src="/logo.png" className="w-30 lg:w-60 self-start"></img>

      <div className=" w-min bg-black/80 flex flex-col gap-3 justify-center p-4  ">
        <h1 className="text-white px-4 py-8 ">Sign In</h1>
        <form className="w-100 flex flex-col gap-3 ">
          <input
            className="text-white border rounded h-8 py-6 p-2"
            placeholder="email or mobile number"
          ></input>
          <input
            className="text-white border h-8 py-6 p-2 rounded"
            placeholder="password"
          ></input>
          <button className="bg-red-600 h-9">Sign In</button>
        </form>
        <p className="text-white text-center">OR</p>
        <p className="text-white border text-center">Use a Sign-In Code</p>
        <a className="underline text-white text-center">Forgot password?</a>
        <div className="text-white flex">
            <input type="checkbox"></input>
            <p>Remember me</p>
        </div>
        <p className="text-white/60">New to Netflix?<a className="text-white hover:underline">Sign up Now.</a></p>
        <p className="text-white/60">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>

      </div>
    </div>
  );
}
