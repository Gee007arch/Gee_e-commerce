import Header from "../Components/header";
import Navbar2 from "../Components/navbar2";
import SignUpPage from "../Components/signup_page";
import Footer from "../Components/footer";
 function SignUp() {
    return (
        <>
            <Header />
            <Navbar2 />
            <div className="border-b border-gray-300"></div>
            <SignUpPage />
            <Footer />
        </>
    )
}
export default SignUp;