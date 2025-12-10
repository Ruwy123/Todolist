"use client";
import Image from "next/image";
import { FaGoogle, FaEye } from "react-icons/fa";
import { signIn, getProviders } from "next-auth/react";
import { useState, useEffect } from "react";
import Link from "next/link";

const LoginPage = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [providers, setProviders] = useState(null);
  const [error, setError] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter email and password");
    }
    await signIn("credentials", {
      email,
      password,

      redirect: true,
      callbackUrl: "/dashboard",
    });
  };

  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders();
      setProviders(res);
    };
    setAuthProviders();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[50%_50%] h-screen   ">
      <div>
        <h1 className="text-amber-950 ml-10 text-3xl mt-20 text-center">
          tODO LIST
        </h1>
        <div className="flex flex-col justify-center items-center m-4">
          <form onSubmit={handleLogin}>
            <div className=" max-w-md lg:max-w-xl mb-4 px-4  w-screen text-amber-950">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@gmail.com"
                className="w-full px-4 py-3 mt-2 text-grey-300 border border-[#D6AC8E] focus:outline-none rounded-md focus:ring-2 focus:ring-[#D6AC8E]"
              />
            </div>
            <div className=" max-w-md lg:max-w-xl mb-4 px-4  w-screen text-amber-950">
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
            </div>
            <div className="flex justify-center items-center mt-10">
              <button
                type="submit"
                className="px-20 py-4 rounded-2xl border-2 border-amber-950 hover:bg-amber-900 hover:text-white hover:border-amber-900 hover:transform hover:scale-105 text-[#502D14]"
              >
                Sign In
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
              Don't have an account?{" "}
              <Link href="/signup" className="font-bold">
                Sign Up
              </Link>
            </p>
            {error && <p className="text-center mt-7 text-red-600">{error}</p>}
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

export default LoginPage;
