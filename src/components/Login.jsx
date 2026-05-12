import NavBar from "../components/NavBar";

function Login() {
    return(
        <>
        <header>
            <NavBar />
        </header>
        <main>
            <h1>Login</h1>
            <form>
                <label htmlFor="username">Username: <input type="text" name='username' placeholder="Username" /></label>
                <button type="submit">Submit</button>
            </form>
        </main>
        </>
    );
}
export default Login;
