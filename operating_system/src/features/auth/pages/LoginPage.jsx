import React, { useEffect, useState } from "react";
import { FaAngleRight } from "react-icons/fa";
import useAuthUsers from "../../store/useAuthUsers";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import useUser from "../../store/setUser";

function LoginPage() {
  const { authUsers } = useAuthUsers();
  const [displayUser, setDisplayUser] = useState(authUsers[0]);

  const { register, handleSubmit, reset, watch } = useForm();
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [error, setError] = useState();

  useEffect(() => {
    watch("password") && setError("");
  }, [watch("password")]);

  const submit = (data) => {
    const userInput = data.password;
    if (displayUser.password == userInput) {
      setUser(displayUser);
      navigate("/home");
    } else {
      setError("Password is not correct! please try again");
      reset({
        password: "",
      });
    }
  };
  return (
    <main className="h-screen w-full bg-cover  bg-[url(assets/images/lockscreen1.png)]">
      <div className="h-screen w-full flex justify-center items-center backdrop-blur-sm">
        <section className="w-4/12 h-8/12">
          <div className="h-1/2  flex justify-center">
            <img
              src={displayUser.profilePic}
              className="h-full rounded-full aspect-square object-cover"
            />
          </div>
          <div className="h-1/7  justify-center items-center flex text-white text-3xl">
            {displayUser.username}
          </div>
          <div className="h-1/7 flex justify-center items-center">
            <section className="w-6/8  h-6/10 flex gap-1">
              <div className="w-full">
                <input
                  {...register("password", {
                    require: "this field is require",
                  })}
                  type="password"
                  className="bg-[#bdb8b82e] backdrop-blur-2xl outline-none rounded p-2 text-[14px]  w-full text-white"
                />

                {error && (
                  <h4 className="text-red-700 text-sm font-bold">{error}</h4>
                )}
              </div>
              <div
                onClick={handleSubmit(submit)}
                className="bg-gray-300 aspect-square rounded w-10 flex justify-center items-center"
              >
                <FaAngleRight />
              </div>
            </section>
          </div>
        </section>

        <div className="fixed flex justify-between items-center rounded-xl p-1 gap-1 bg-[#878787837] backdrop-blur-3xl h-12 bottom-10 right-10">
          {authUsers.map((element) => (
            <div
              onClick={() => {
                setDisplayUser(element);
              }}
              className="w-10 h-10 aspect-square bg-amber-500 rounded-xl overflow-hidden "
            >
              <img
                src={element.profilePic}
                className="w-full h-full object-cover cursor-pointer"
                alt=""
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
