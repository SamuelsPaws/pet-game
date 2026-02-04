export default function Home() {
  return (
    <main>
      <section className="
        w-full h-150 flex"
      >
        <div className="
          w-[60%]
          flex justify-center items-center
          bg-green-400"
        >
          <img src="/assets/duck-idle-1.png" alt="" />
        </div>
        <div className="
          flex-1
          flex justify-center items-center
          bg-blue-600"
        >
          <div className="w-[360px] flex flex-col gap-4">
            <p className="font-bold text-4xl text-white">You're not logged in. Log in to play Pet Game:</p>
            <p className="font-bold text-2xl text-white">E-mail:</p>
            <input type="text" className="p-1 bg-white text-xl rounded-md" />
            <p className="font-bold text-2xl text-white">Password:</p>
            <input type="text" className="p-1 bg-white text-xl rounded-md" />
            <div className="mt-2 flex flex-col gap-2">
              <p className="text-lg text-white">
                Don't have an account?
              </p>
              <button className="
                py-2 self-stretch
                font-bold text-xl bg-amber-500
                rounded-md"
              >Create account</button>
            </div>
          </div>
        </div>
      </section>
      <div className="h-[600px]"></div>
    </main>
  );
}
