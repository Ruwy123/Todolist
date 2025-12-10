"use client";
import Image from "next/image";
import { FaGoogle, FaEye } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getProviders } from "next-auth/react";
const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();
  const [error, setError] = useState(null);

  const [providers, setProvider] = useState(null);

  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders();
      setProvider(res);
    };
    setAuthProviders();
  }, []);
  const handleSignUp = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    });
    const data = await res.json();

    if (res.ok) {
      alert("User created Successfully");
      router.push("/dashboard");
    } else {
      alert(data.error || "something is wrong");
    }
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-[50%_50%] h-screen   ">
      <div>
        <h1 className="text-amber-950 ml-10 text-3xl mt-20 text-center">
          tODO LIST
        </h1>
        <div className="flex flex-col justify-center items-center m-5">
          <form onSubmit={handleSignUp}>
            <div className=" max-w-md lg:max-w-xl mb-6 px-4  w-screen text-amber-950">
              <label htmlFor="name">Name</label>
              <input
                type="name"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 mt-2 mb-4 text-grey-300 border border-[#D6AC8E] focus:outline-none rounded-md focus:ring-2 focus:ring-[#D6AC8E]"
              />
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@gmail.com"
                className="w-full px-4 py-3 mb-4 mt-2 text-grey-300 border border-[#D6AC8E] focus:outline-none rounded-md focus:ring-2 focus:ring-[#D6AC8E]"
              />

              <label htmlFor="email">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="**********"
                className="w-full px-4 py-3 mt-2 text-grey-300 border border-[#D6AC8E] focus:outline-none rounded-md focus:ring-2 focus:ring-[#D6AC8E]
                "
              />
              <div className="flex justify-center items-center mt-10">
                <button
                  type="submit"
                  className=" px-20 py-4 rounded-2xl border-2 border-amber-950  hover:bg-amber-900 hover:text-white hover:border-amber-900 hover:transform hover:scale-105 text-[#502D14]"
                >
                  Sign Up
                </button>
              </div>

              <p className="text-center mt-7">Or</p>

              <div className="flex justify-center items-center mt-10">
                {providers &&
                  Object.values(providers).map((provider) => {
                    if (provider.id === "credentials") return null;
                    return (
                      <button
                        key={provider.id}
                        className=" px-24 py-3 rounded-2xl border-2 border-amber-950  hover:bg-amber-900 hover:text-white text-[#502D14]"
                        onClick={() => signIn(provider.id)}
                      >
                        <FaGoogle className="inline mb-0.5 " /> Sign In with
                        Google
                      </button>
                    );
                  })}
              </div>
              <p className="text-center mt-7 text-[#502D14]">
                Already have an account?{" "}
                <Link href="/login" className="font-bold">
                  Sign In
                </Link>
              </p>
              {error && (
                <p className="text-center mt-7 text-red-500">{error}</p>
              )}
            </div>
          </form>
        </div>
      </div>

      <div>
        <Image
          className="w-full h-full object-cover "
          src="/photo-1667418624689-540f55015c39.jpg"
          alt="image"
          width={400}
          height={700}
        />
      </div>
    </div>
  );
};

export default SignUp;
