import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

function SignUpPage() {
  return (
    <section className="bg-white">
      <div 
      className=" mx-auto max-lg:px-4 py-12"
      >
        <div className="flex flex-col lg:flex-row items-center">
          {/* Image container: remove padding & rounded corners so it touches the edge */}
          <div className="flex items-center justify-center w-[54%]">
            <img
              src="src/assets/sideimage.svg"
              alt="Shopping app illustration"
              className="w-full object-contain"
            />
          </div>

          <div className="mx-auto max-w-md">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Create an account</h1>
            <p className="mt-2 text-gray-600">Enter your details below</p>

            <form className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Name"
                className="w-full px-0 py-3 border-b border-gray-300 focus:outline-none focus:border-gray-500"
              />
              <input
                type="text"
                placeholder="Email or Phone Number"
                className="w-full px-0 py-3 border-b border-gray-300 focus:outline-none focus:border-gray-500"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-0 py-3 border-b border-gray-300 focus:outline-none focus:border-gray-500"
              />

              <button
                type="submit"
                className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-md transition"
              >
                Create Account
              </button>

              <button
                type="button"
                className="w-full py-3 border border-gray-300 rounded-md flex items-center justify-center gap-2 hover:bg-gray-50 transition"
              >
                <FcGoogle className="h-5 w-5" />
                <span className="text-gray-900">Sign up with Google</span>
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-600">
              Already have account?{" "}
              <Link to="/login" className="text-gray-900 underline">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default SignUpPage;
  